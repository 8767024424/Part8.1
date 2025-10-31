import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Authors from './components/Authors';

const App = () => {
  const padding = {
    padding: 5
  };
  return (
    <Router>
      <div>
        <Link style={padding} to="/authors">authors</Link>
      </div>
      <Routes>
        <Route path="/authors" element={<Authors />} />
      </Routes>
    </Router>
  );
};

export default App;