import React, { useState } from 'react';
import { User, Mail, Phone, MapPin, Calendar, Award, Thermometer, Activity } from 'lucide-react';

function Profil() {
  // Infos utilisateur depuis localStorage
  const storedUsername = localStorage.getItem("username") || "Utilisateur";
  const storedEmail = localStorage.getItem("email") || "email@exemple.com";
  const storedPhone = localStorage.getItem("phone") || "+225 XX XX XX XX XX";
  const storedAddress = localStorage.getItem("address") || "Abidjan, Côte d'Ivoire";

  const storedSpecialty = localStorage.getItem("specialty") || "Pneumologie";
  const storedExperience = localStorage.getItem("experience") || "15 ans";
  const storedPatients = localStorage.getItem("patients") || "245 patients";
  const storedTemperature = localStorage.getItem("temperature") || "36.7°C";
  const storedDiagnostics = localStorage.getItem("diagnostics") || "350";
  const storedSuccessRate = localStorage.getItem("successRate") || "92%";
  const storedCertifications = localStorage.getItem("certifications") || "Board Certified, IA Pneumologie";

  // Etats pour édition
  const [username, setUsername] = useState(storedUsername);
  const [email, setEmail] = useState(storedEmail);
  const [phone, setPhone] = useState(storedPhone);
  const [address, setAddress] = useState(storedAddress);

  const [specialty, setSpecialty] = useState(storedSpecialty);
  const [experience, setExperience] = useState(storedExperience);
  const [patients, setPatients] = useState(storedPatients);
  const [temperature, setTemperature] = useState(storedTemperature);
  const [diagnostics, setDiagnostics] = useState(storedDiagnostics);
  const [successRate, setSuccessRate] = useState(storedSuccessRate);
  const [certifications, setCertifications] = useState(storedCertifications);

  const [editMode, setEditMode] = useState(false);

  const handleSave = () => {
    // Infos personnelles
    localStorage.setItem("username", username);
    localStorage.setItem("email", email);
    localStorage.setItem("phone", phone);
    localStorage.setItem("address", address);

    // Infos professionnelles
    localStorage.setItem("specialty", specialty);
    localStorage.setItem("experience", experience);
    localStorage.setItem("patients", patients);
    localStorage.setItem("temperature", temperature);
    localStorage.setItem("diagnostics", diagnostics);
    localStorage.setItem("successRate", successRate);
    localStorage.setItem("certifications", certifications);

    setEditMode(false);
    alert("Profil mis à jour avec succès !");
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Profil </h1>
        <p className="page-subtitle">Gérez vos informations personnelles et professionnelles</p>
      </div>

      {/* En-tête du profil */}
      <div className="card">
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px', marginBottom: '24px' }}>
          <div style={{
            width: '120px',
            height: '120px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #14b8a6 0%, #0d9488 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontSize: '48px',
            fontWeight: 'bold'
          }}>
            {username.split(' ').map(n => n[0]).join('').toUpperCase()}
          </div>
          <div style={{ flex: 1 }}>
            <h2 style={{ fontSize: '28px', fontWeight: 'bold', color: '#1f2937', marginBottom: '8px' }}>
              {username}
            </h2>
            <p style={{ fontSize: '16px', color: '#6b7280', marginBottom: '16px' }}>
              {specialty} • Centre Hospitalier Universitaire
            </p>
            <div style={{ display: 'flex', gap: '12px' }}>
              <div style={{
                padding: '8px 16px',
                background: '#d1fae5',
                color: '#065f46',
                borderRadius: '20px',
                fontSize: '14px',
                fontWeight: '600'
              }}>
                Actif
              </div>
              <div style={{
                padding: '8px 16px',
                background: '#dbeafe',
                color: '#1e40af',
                borderRadius: '20px',
                fontSize: '14px',
                fontWeight: '600'
              }}>
                Certifié
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bouton pour activer le mode édition */}
      <div style={{ textAlign: 'right', marginBottom: '16px' }}>
        <button
          onClick={() => setEditMode(!editMode)}
          style={{
            padding: '8px 16px',
            background: editMode ? '#ef4444' : '#3b82f6',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: '600'
          }}
        >
          {editMode ? 'Annuler' : 'Modifier le profil'}
        </button>
      </div>

      {/* Informations personnelles */}
      <div className="grid grid-2" style={{ gap: '24px', marginBottom: '24px' }}>
        <div className="card">
          <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '20px', color: '#1f2937' }}>
            Informations personnelles
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {[ 
              { icon: User, label: 'Nom complet', value: username, setter: setUsername },
              { icon: Mail, label: 'Email', value: email, setter: setEmail },
              { icon: Phone, label: 'Téléphone', value: phone, setter: setPhone },
              { icon: MapPin, label: 'Adresse', value: address, setter: setAddress }
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={index} style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  paddingBottom: '16px',
                  borderBottom: index < 3 ? '1px solid #f3f4f6' : 'none'
                }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    background: '#f3f4f6',
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <Icon size={20} color="#6b7280" />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>{item.label}</div>
                    {editMode ? (
                      <input
                        type="text"
                        value={item.value}
                        onChange={(e) => item.setter(e.target.value)}
                        style={{
                          width: '100%',
                          padding: '8px',
                          borderRadius: '6px',
                          border: '1px solid #d1d5db'
                        }}
                      />
                    ) : (
                      <div style={{ fontSize: '14px', fontWeight: '500', color: '#1f2937' }}>{item.value}</div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Informations professionnelles éditables */}
        <div className="card">
          <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '20px', color: '#1f2937' }}>
            Informations professionnelles
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {[
              { icon: Award, label: 'Spécialité', value: specialty, setter: setSpecialty },
              { icon: Calendar, label: 'Années d\'expérience', value: experience, setter: setExperience },
              { icon: User, label: 'Patients suivis', value: patients, setter: setPatients },
              { icon: Thermometer, label: 'Température moyenne suivie', value: temperature, setter: setTemperature },
              { icon: Activity, label: 'Diagnostics réalisés', value: diagnostics, setter: setDiagnostics },
              { icon: Award, label: 'Taux de réussite des traitements', value: successRate, setter: setSuccessRate },
              { icon: Award, label: 'Certifications', value: certifications, setter: setCertifications }
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={index} style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  paddingBottom: '16px',
                  borderBottom: index < 6 ? '1px solid #f3f4f6' : 'none'
                }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    background: '#f3f4f6',
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <Icon size={20} color="#6b7280" />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>{item.label}</div>
                    {editMode ? (
                      <input
                        type="text"
                        value={item.value}
                        onChange={(e) => item.setter(e.target.value)}
                        style={{
                          width: '100%',
                          padding: '8px',
                          borderRadius: '6px',
                          border: '1px solid #d1d5db'
                        }}
                      />
                    ) : (
                      <div style={{ fontSize: '14px', fontWeight: '500', color: '#1f2937' }}>{item.value}</div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bouton Enregistrer */}
      {editMode && (
        <div style={{ textAlign: 'right', marginBottom: '24px' }}>
          <button
            onClick={handleSave}
            style={{
              padding: '10px 20px',
              background: '#10b981',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: '600'
            }}
          >
            Enregistrer les modifications
          </button>
        </div>
      )}
    </div>
  );
}

export default Profil;
