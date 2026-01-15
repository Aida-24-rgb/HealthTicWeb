import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Accueil from './pages/Accueil';
import TableauDeBord from './pages/TableauDeBord';
import PredictionIA from './pages/PredictionIA';
import Profil from './pages/Profil';
import Alertes from './pages/Alertes';
import Messagerie from './pages/Messagerie';
import AuthForm from './components/AuthForm';
import './App.css';




function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const isAuthenticated = !!localStorage.getItem('token'); // vérifie si l'utilisateur est connecté

  return (
    <Router>
      <div className="app">
        {isAuthenticated && <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />}
        <div className="main-content">
          {isAuthenticated && <Header toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />}
          <div className="page-content">
            <Routes>
              {/* Routes publiques */}
              <Route path="/login" element={<AuthForm />} />
              <Route path="/register" element={<AuthForm register />} />

              {/* Routes protégées */}
              <Route path="/" element={isAuthenticated ? <Accueil /> : <Navigate to="/login" />} />
              <Route path="/tableau" element={isAuthenticated ? <TableauDeBord /> : <Navigate to="/login" />} />
              <Route path="/prediction" element={isAuthenticated ? <PredictionIA /> : <Navigate to="/login" />} />
              <Route path="/profil" element={isAuthenticated ? <Profil /> : <Navigate to="/login" />} />
              <Route path="/alertes" element={isAuthenticated ? <Alertes /> : <Navigate to="/login" />} />
              <Route path="/messagerie" element={isAuthenticated ? <Messagerie /> : <Navigate to="/login" />} />


              {/* Redirection par défaut */}
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </div>
        </div>
      </div>
    </Router>
  );
}

export default App;
