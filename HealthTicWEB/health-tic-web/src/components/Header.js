import React from 'react';
import { Menu, Bell, LogOut } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

const pagesTitles = {
  '/': 'Accueil',
  '/tableau': 'Tableau de bord',
  '/prediction': 'Prédiction IA',
  '/profil': 'Profil',
  '/alertes': 'Alertes',
  '/messagerie': 'Messagerie',
};

function Header({ toggleSidebar }) {
  const location = useLocation();
  const navigate = useNavigate();

  const title = pagesTitles[location.pathname] || 'HEALTH TIC';

  // 🔹 Infos utilisateur
  const username = localStorage.getItem("username") || "Utilisateur";
  const role = localStorage.getItem("role") || "";

  const initials = username
    .split(" ")
    .map(n => n[0])
    .join("")
    .toUpperCase();

  /* ================== DÉCONNEXION ================== */
  const handleLogout = () => {
    // Supprimer les infos utilisateur
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    localStorage.removeItem("role");

    // Redirection vers login
    navigate("/login");
  };

  return (
    <header className="header">
      
      {/* ===== GAUCHE ===== */}
      <div className="header-left">
        <button className="menu-button" onClick={toggleSidebar}>
          <Menu size={24} />
        </button>
        <h1 className="header-title">{title}</h1>
      </div>

      {/* ===== DROITE ===== */}
      <div className="header-right">
        
        {/* Notifications */}
        <button className="notification-button">
          <Bell size={20} />
          <span className="notification-badge"></span>
        </button>

        {/* Utilisateur */}
        <div className="user-info">
          <div className="user-details">
            <div className="user-name">{username}</div>
            <div className="user-role">{role}</div>
          </div>

          {/* ===== AVATAR (CLIQUABLE POUR LOGOUT) ===== */}
          <div
            className="user-avatar"
            onClick={handleLogout}
            title="Se déconnecter"
            style={{ cursor: 'pointer' }}
          >
            {initials}
          </div>

          {/* Icône logout (optionnelle mais pro) */}
          <button
            onClick={handleLogout}
            title="Se déconnecter"
            style={{
              background: 'none',
              border: 'none',
              marginLeft: 8,
              cursor: 'pointer'
            }}
          >
            <LogOut size={18} />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
