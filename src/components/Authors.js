import React, { useState } from 'react';
import { useQuery, useMutation, gql } from '@apollo/client';
import Select from 'react-select';

const ALL_AUTHORS = gql`
  query {
    allAuthors {
      name
      born
      bookCount
    }
  }
`;

const EDIT_AUTHOR = gql`
  mutation editAuthor($name: String!, $setBornTo: Int!) {
    editAuthor(name: $name, setBornTo: $setBornTo) {
      name
      born
    }
  }
`;

const Authors = () => {
    const [selectedOption, setSelectedOption] = useState(null);
    const [born, setBorn] = useState('');

    const { loading, error, data } = useQuery(ALL_AUTHORS);

    const [editAuthor] = useMutation(EDIT_AUTHOR, {
        refetchQueries: [{ query: ALL_AUTHORS }]
    });

    const submit = (event) => {
        event.preventDefault();
        if (selectedOption && born) {
            editAuthor({ variables: { name: selectedOption.value, setBornTo: parseInt(born) } });
            setBorn('');
            setSelectedOption(null);
        }
    };

    if (loading) return <p>Loading authors...</p>;
    if (error) return <p>Error loading authors: {error.message}</p>;

    const authorOptions = data.allAuthors.map(author => ({
        value: author.name,
        label: author.name,
    }));

    return (
        <div>
            <h2>authors</h2>
            <table>
                <tbody>
                    <tr>
                        <th></th>
                        <th>born</th>
                        <th>books</th>
                    </tr>
                    {data.allAuthors.map(a =>
                        <tr key={a.name}>
                            <td>{a.name}</td>
                            <td>{a.born}</td>
                            <td>{a.bookCount}</td>
                        </tr>
                    )}
                </tbody>
            </table>

            <h3>Set birthyear</h3>
            <form onSubmit={submit}>
                <div>
                    name
                    <Select
                        defaultValue={selectedOption}
                        onChange={setSelectedOption}
                        options={authorOptions}
                    />
                </div>
                <div>
                    born
                    <input
                        type="number"
                        value={born}
                        onChange={({ target }) => setBorn(target.value)}
                    />
                </div>
                <button type="submit">update author</button>
            </form>
        </div>
    );
};

export default Authors;