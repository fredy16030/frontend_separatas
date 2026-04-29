import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import SeparataList from './pages/SeparataList';
import SeparataForm from './pages/SeparataForm';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <Router>
      <div className="App">
        <nav className="navbar navbar-dark bg-dark mb-4">
          <div className="container">
            <span className="navbar-brand">Kódigo POS - Gestión de Separatas</span>
          </div>
        </nav>
        <Routes>
          <Route path="/" element={<SeparataList />} />
          <Route path="/create" element={<SeparataForm />} />
          <Route path="/edit/:id" element={<SeparataForm />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
