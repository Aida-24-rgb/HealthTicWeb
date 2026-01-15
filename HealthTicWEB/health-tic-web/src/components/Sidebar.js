import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, BarChart3, Brain, User, Bell, MessageSquare } from 'lucide-react';

const menuItems = [
  { path: '/', icon: Home, label: 'Accueil' },
  { path: '/tableau', icon: BarChart3, label: 'Tableau de bord' },
  { path: '/prediction', icon: Brain, label: 'Prédiction IA' },
  { path: '/profil', icon: User, label: 'Profil' },
  { path: '/alertes', icon: Bell, label: 'Alertes' },
  { path: '/messagerie', icon: MessageSquare, label: 'Messagerie' },
];

function Sidebar({ isOpen }) {
  return (
    <div className={`sidebar ${!isOpen ? 'closed' : ''}`}>
      <div className="sidebar-header">
        <div className="logo">
          <div className="logo-icon">H</div>
          <div className="logo-text">HEALTH TIC</div>
        </div>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
              end={item.path === '/'}
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
}

export default Sidebar;