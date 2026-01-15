import React from 'react';
import { Brain, AlertTriangle } from 'lucide-react';

function PredictionIA() {
  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Prédiction IA & Recommandations Personnalisées</h1>
        <p className="page-subtitle">Analyse prédictive basée sur vos données de santé</p>
      </div>

      {/* Résultat principal */}
      <div className="card">
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '24px' }}>
          <div style={{
            width: '80px',
            height: '80px',
            background: 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Brain size={40} color="#2563eb" />
          </div>
          <div>
            <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1f2937', marginBottom: '8px' }}>
              Analyse prédictive par IA
            </h2>
            <p style={{ fontSize: '16px', color: '#6b7280' }}>
              Basée sur vos données personnelles et votre historique médical
            </p>
          </div>
        </div>

        {/* Niveau de risque */}
        <div style={{
          background: 'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)',
          padding: '24px',
          borderRadius: '12px',
          border: '2px solid #10b981',
          marginBottom: '24px'
        }}>
          <div style={{ textAlign: 'center', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: '#065f46', marginBottom: '8px' }}>
              Votre Niveau de Risque Respiratoire IA
            </h3>
            <div style={{ fontSize: '48px', fontWeight: 'bold', color: '#059669' }}>
              Faible
            </div>
            <p style={{ fontSize: '14px', color: '#047857', marginTop: '8px' }}>
              Niveau de risque Faible
            </p>
          </div>
          <div style={{
            background: 'white',
            padding: '16px',
            borderRadius: '8px',
            fontSize: '14px',
            color: '#065f46',
            lineHeight: '1.6'
          }}>
            Notre modèle d'IA estime que votre risque de développer des problèmes respiratoires est
            actuellement <strong>faible</strong>. Continuez à prendre soin de votre santé.
          </div>
        </div>

        {/* Scores */}
        <div className="grid grid-3" style={{ gap: '16px' }}>
          <div style={{ textAlign: 'center', padding: '20px', background: '#f9fafb', borderRadius: '12px' }}>
            <div style={{ fontSize: '36px', fontWeight: 'bold', color: '#10b981', marginBottom: '8px' }}>
              8.5<span style={{ fontSize: '20px' }}>/10</span>
            </div>
            <div style={{ fontSize: '14px', color: '#6b7280' }}>Score de santé</div>
          </div>
          <div style={{ textAlign: 'center', padding: '20px', background: '#f9fafb', borderRadius: '12px' }}>
            <div style={{ fontSize: '36px', fontWeight: 'bold', color: '#3b82f6', marginBottom: '8px' }}>
              12%
            </div>
            <div style={{ fontSize: '14px', color: '#6b7280' }}>Risque relatif</div>
          </div>
          <div style={{ textAlign: 'center', padding: '20px', background: '#f9fafb', borderRadius: '12px' }}>
            <div style={{ fontSize: '36px', fontWeight: 'bold', color: '#8b5cf6', marginBottom: '8px' }}>
              95%
            </div>
            <div style={{ fontSize: '14px', color: '#6b7280' }}>Confiance IA</div>
          </div>
        </div>
      </div>

      {/* Facteurs de risque */}
      <div className="card">
        <h3 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '20px', color: '#1f2937' }}>
          Facteurs de Risque Identifiés
        </h3>
        <div className="grid grid-2" style={{ gap: '16px' }}>
          {[
            'Exposition prolongée à la pollution atmosphérique',
            "Présence d'allergènes ou d'irritants connus dans l'environnement",
            'Historique de tabagisme actif ou passif',
            "Niveau d'activité physique faible",
            'Antécédents familiaux de maladies respiratoires',
            'Conditions météorologiques défavorables'
          ].map((facteur, index) => (
            <div key={index} style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: '12px',
              padding: '16px',
              background: '#fef3c7',
              borderRadius: '8px',
              border: '1px solid #fde68a'
            }}>
              <AlertTriangle size={20} color="#f59e0b" style={{ flexShrink: 0, marginTop: '2px' }} />
              <span style={{ fontSize: '14px', color: '#92400e' }}>{facteur}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Recommandations */}
      <div className="card">
        <h3 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '20px', color: '#1f2937' }}>
          Recommandations Personnalisées
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {[
            {
              icon: '💪',
              title: 'Activité physique',
              description: 'Maintenir une activité physique régulière de 30 minutes par jour, 5 jours par semaine',
              color: '#dbeafe'
            },
            {
              icon: '🌬️',
              title: 'Qualité de l\'air',
              description: 'Surveiller la qualité de l\'air et éviter les sorties lors des pics de pollution',
              color: '#ccfbf1'
            },
            {
              icon: '💊',
              title: 'Traitement régulier',
              description: 'Continuer à prendre vos médicaments comme prescrit. Exercices respiratoires quotidiens.',
              color: '#e9d5ff'
            },
            {
              icon: '📅',
              title: 'Suivi médical',
              description: 'Consultation de suivi recommandée dans 3 mois pour un bilan complet',
              color: '#fef3c7'
            }
          ].map((rec, index) => (
            <div key={index} style={{
              display: 'flex',
              gap: '16px',
              padding: '20px',
              background: rec.color,
              borderRadius: '12px'
            }}>
              <div style={{ fontSize: '32px', flexShrink: 0 }}>{rec.icon}</div>
              <div>
                <div style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', marginBottom: '8px' }}>
                  {rec.title}
                </div>
                <div style={{ fontSize: '14px', color: '#6b7280', lineHeight: '1.5' }}>
                  {rec.description}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default PredictionIA;