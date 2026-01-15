import React from 'react';
import { Activity, Wind, Droplets, Sun } from 'lucide-react';
import StatCard from '../components/Statcard';

function TableauDeBord() {
  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Aperçu du tableau de bord</h1>
        <p className="page-subtitle">Suivez l'évolution de vos indicateurs respiratoires en temps réel</p>
      </div>

      {/* Statistiques principales */}
      <div className="grid grid-4" style={{ marginBottom: '24px' }}>
        <StatCard
          icon={Activity}
          value="16"
          label="Fréquence respiratoire"
          color="#10b981"
          unit="/min"
          trend="Normale"
        />
        <StatCard
          icon={Wind}
          value="72"
          label="Fréquence cardiaque"
          color="#3b82f6"
          unit=" bpm"
          trend="Normale"
        />
        <StatCard
          icon={Droplets}
          value="98"
          label="SpO2"
          color="#8b5cf6"
          unit="%"
          trend="Excellente"
        />
        <StatCard
          icon={Sun}
          value="35"
          label="Qualité de l'air"
          color="#f59e0b"
          unit=" AQI"
          trend="Bonne"
        />
      </div>

      {/* Tendances de santé */}
      <div className="grid grid-2" style={{ marginBottom: '24px' }}>
        <div className="card">
          <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '20px', color: '#1f2937' }}>
            Tendances de santé sur 7 jours
          </h3>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: '8px', height: '200px' }}>
            {[75, 78, 82, 80, 85, 83, 87].map((height, index) => (
              <div key={index} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div
                  style={{
                    width: '100%',
                    height: `${height}%`,
                    background: 'linear-gradient(to top, #2563eb, #3b82f6)',
                    borderRadius: '4px 4px 0 0',
                    transition: 'all 0.3s',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.opacity = '0.8'}
                  onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
                ></div>
                <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '8px' }}>
                  {['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'][index]}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '20px', color: '#1f2937' }}>
            Mesures récentes
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {[
              { label: 'Fréquence respiratoire', value: '16 /min', color: '#10b981' },
              { label: 'SpO2', value: '98%', color: '#8b5cf6' },
              { label: 'Fréquence cardiaque', value: '72 bpm', color: '#3b82f6' },
              { label: 'Température', value: '36.8°C', color: '#f59e0b' }
            ].map((item, index) => (
              <div key={index} style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingBottom: '16px',
                borderBottom: index < 3 ? '1px solid #f3f4f6' : 'none'
              }}>
                <span style={{ fontSize: '14px', color: '#6b7280' }}>{item.label}</span>
                <span style={{ fontSize: '16px', fontWeight: '600', color: item.color }}>{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Données historiques */}
      <div className="card">
        <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '20px', color: '#1f2937' }}>
          Données historiques
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {[
            { date: "Aujourd'hui 14:30", status: 'Normal', color: '#10b981' },
            { date: "Hier 09:15", status: 'Normal', color: '#10b981' },
            { date: "15 Déc 18:00", status: 'Normal', color: '#10b981' },
            { date: "14 Déc 12:45", status: 'Attention', color: '#f59e0b' }
          ].map((item, index) => (
            <div key={index} style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '16px',
              background: '#f9fafb',
              borderRadius: '8px'
            }}>
              <div>
                <div style={{ fontSize: '14px', fontWeight: '500', color: '#1f2937' }}>Mesure respiratoire</div>
                <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '4px' }}>{item.date}</div>
              </div>
              <div style={{
                padding: '6px 12px',
                background: `${item.color}20`,
                color: item.color,
                borderRadius: '20px',
                fontSize: '12px',
                fontWeight: '600'
              }}>
                {item.status}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default TableauDeBord;