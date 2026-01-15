import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Activity,
  Wind,
  Droplets,
  Sun,
  Brain,
  BarChart3,
  Calendar,
  MessageSquare
} from 'lucide-react';
import StatCard from '../components/Statcard';

function Accueil() {
  const navigate = useNavigate();
  const username = localStorage.getItem("username") || "Utilisateur";

  return (
    <div>

      {/* ================= HERO IA ================= */}
      <section style={{
        background: '#f4f9ff',
        padding: '80px 24px',
        borderRadius: '20px',
        marginBottom: '32px'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: 'auto',
          display: 'flex',
          alignItems: 'center',
          gap: '40px',
          flexWrap: 'wrap'
        }}>
          <div style={{ flex: 1 }}>
            <h1 style={{
              fontSize: '42px',
              fontWeight: '800',
              lineHeight: '1.3',
              color: '#0a2540',
              marginBottom: '20px'
            }}>
              HEALTH TIC :<br />
              L’IA au service de<br />
              votre santé respiratoire
            </h1>

            <p style={{
              fontSize: '16px',
              color: '#555',
              maxWidth: '520px',
              marginBottom: '30px'
            }}>
              Découvrez une nouvelle ère de la prévention et du suivi des maladies
              respiratoires grâce à l’intelligence artificielle.
              <strong> E-Santé 4.0</strong> vous aide à analyser vos données,
              anticiper les risques et recevoir des alertes intelligentes.
            </p>

            <button
              onClick={() => navigate('/prediction')}
              style={{
                background: '#2563eb',
                color: 'white',
                padding: '12px 28px',
                borderRadius: '8px',
                border: 'none',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              Démarrer l’analyse IA
            </button>
          </div>

          <div style={{ flex: 1, textAlign: 'center' }}>
            <img
              src="/healthia.jpg"
              alt="IA santé respiratoire"
              style={{ width: '100%', maxWidth: '420px' }}
            />
          </div>
        </div>
      </section>
      {/* =============== FIN HERO IA =============== */}


      {/* Bannière de bienvenue */}
      <div style={{
        background: 'linear-gradient(135deg, #2563eb 0%, #1e40af 100%)',
        padding: '32px',
        borderRadius: '16px',
        color: 'white',
        marginBottom: '24px'
      }}>
        <h1 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '12px' }}>
          Bienvenue {username} 👋
        </h1>
        <p style={{ fontSize: '16px', opacity: 0.9, marginBottom: '24px' }}>
          Votre plateforme de suivi et de prévention des maladies respiratoires propulsée par l'IA
        </p>
        <div style={{ display: 'flex', gap: '16px' }}>
          <button
            onClick={() => navigate('/prediction')}
            style={{
              background: 'white',
              color: '#2563eb',
              padding: '12px 24px',
              borderRadius: '8px',
              border: 'none',
              fontWeight: '600',
              cursor: 'pointer'
            }}
          >
            Analyse IA
          </button>
          <button
            onClick={() => navigate('/tableau')}
            style={{
              background: 'rgba(255, 255, 255, 0.2)',
              color: 'white',
              padding: '12px 24px',
              borderRadius: '8px',
              border: 'none',
              fontWeight: '600',
              cursor: 'pointer'
            }}
          >
            Voir détails
          </button>
        </div>
      </div>

      {/* Statistiques rapides */}
      <div className="grid grid-4" style={{ marginBottom: '24px' }}>
        <StatCard icon={Activity} value="16" label="Fréquence respiratoire" color="#10b981" unit="/min" />
        <StatCard icon={Wind} value="72" label="Fréquence cardiaque" color="#3b82f6" unit=" bpm" />
        <StatCard icon={Droplets} value="98" label="Saturation en oxygène" color="#8b5cf6" unit="%" />
        <StatCard icon={Sun} value="Bonne" label="Qualité de l'air" color="#f59e0b" trend="AQI: 35" />
      </div>

      {/* Actions rapides */}
      <div style={{
        background: 'white',
        padding: '24px',
        borderRadius: '12px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        marginBottom: '24px'
      }}>
        <h2 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '16px' }}>
          Actions rapides
        </h2>

        <div className="grid grid-2" style={{ gap: '16px' }}>
          {/* Analyse IA */}
          <div onClick={() => navigate('/prediction')} style={cardStyle('#dbeafe', '#2563eb')}>
            <Brain size={28} color="white" />
            <div>
              <strong>Analyse IA</strong>
              <div style={{ fontSize: '14px' }}>Prédiction des risques respiratoires</div>
            </div>
          </div>

          {/* Tableau */}
          <div onClick={() => navigate('/tableau')} style={cardStyle('#ccfbf1', '#14b8a6')}>
            <BarChart3 size={28} color="white" />
            <div>
              <strong>Tableau de bord</strong>
              <div style={{ fontSize: '14px' }}>Données détaillées</div>
            </div>
          </div>

          {/* Messagerie */}
          <div onClick={() => navigate('/messagerie')} style={cardStyle('#e9d5ff', '#8b5cf6')}>
            <MessageSquare size={28} color="white" />
            <div>
              <strong>Messagerie</strong>
              <div style={{ fontSize: '14px' }}>Messages patients</div>
            </div>
          </div>

          {/* Profil */}
          <div onClick={() => navigate('/profil')} style={cardStyle('#fef3c7', '#f59e0b')}>
            <Calendar size={28} color="white" />
            <div>
              <strong>Rendez-vous</strong>
              <div style={{ fontSize: '14px' }}>Consultations</div>
            </div>
          </div>
        </div>
      </div>

      {/* Patients récents */}
      <div style={{
        background: 'white',
        padding: '24px',
        borderRadius: '12px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '16px' }}>
          Patients récents
        </h2>

        {[
          { nom: 'Yasmine', statut: 'Stable', color: '#10b981' },
          { nom: 'Ahmed', statut: 'Suivi', color: '#3b82f6' },
          { nom: 'Fatou', statut: 'Attention', color: '#f59e0b' },
        ].map((p, i) => (
          <div key={i} style={{
            display: 'flex',
            alignItems: 'center',
            padding: '16px',
            background: '#f9fafb',
            borderRadius: '8px',
            marginBottom: '12px'
          }}>
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              background: p.color,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontWeight: 'bold',
              marginRight: '16px'
            }}>
              {p.nom[0]}
            </div>
            <div>
              <strong>{p.nom}</strong>
              <div style={{ fontSize: '14px' }}>Statut : {p.statut}</div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}

/* Carte action helper */
const cardStyle = (bg, iconBg) => ({
  display: 'flex',
  alignItems: 'center',
  gap: '16px',
  padding: '20px',
  background: bg,
  borderRadius: '12px',
  cursor: 'pointer'
});

export default Accueil;
