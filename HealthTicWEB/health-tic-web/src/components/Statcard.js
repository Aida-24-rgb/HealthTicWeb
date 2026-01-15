import React from 'react';

function StatCard({ icon: Icon, value, label, color, trend, unit }) {
  return (
    <div style={{
      background: 'white',
      padding: '20px',
      borderRadius: '12px',
      boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '16px'
      }}>
        <div style={{
          width: '48px',
          height: '48px',
          borderRadius: '12px',
          background: `${color}20`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <Icon size={24} color={color} />
        </div>
      </div>
      <div style={{
        fontSize: '32px',
        fontWeight: 'bold',
        color: '#1f2937',
        marginBottom: '4px'
      }}>
        {value}{unit && <span style={{ fontSize: '18px', color: '#6b7280' }}>{unit}</span>}
      </div>
      <div style={{ fontSize: '14px', color: '#6b7280' }}>{label}</div>
      {trend && (
        <div style={{ fontSize: '12px', fontWeight: '600', color, marginTop: '8px' }}>
          {trend}
        </div>
      )}
    </div>
  );
}

export default StatCard;