import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_BASE = 'http://127.0.0.1:8000/api';

function Messagerie() {
  const [docteurs, setDocteurs] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState('');

  const token = localStorage.getItem('token');

  /* ================== CHARGER LES DOCTEURS ================== */
  useEffect(() => {
    axios.get(`${API_BASE}/users/doctors/`, {
      headers: { Authorization: `Token ${token}` }
    })
    .then(res => setDocteurs(res.data))
    .catch(err => console.log(err));
  }, [token]);

  /* ================== OUVRIR UNE CONVERSATION ================== */
  const openConversation = (doctor) => {
    setSelectedDoctor(doctor);
    axios.get(`${API_BASE}/messages/${doctor.id}/`, {
      headers: { Authorization: `Token ${token}` }
    })
    .then(res => setMessages(res.data))
    .catch(err => console.log(err));
  };

  /* ================== ENVOYER MESSAGE ================== */
  const sendMessage = () => {
    if (!message.trim()) return;

    axios.post(`${API_BASE}/messages/envoyer/`, {
      destinataire: selectedDoctor.id,
      texte: message
    }, {
      headers: { Authorization: `Token ${token}` }
    })
    .then(res => {
      setMessages([...messages, res.data]);
      setMessage('');
    })
    .catch(err => console.log(err));
  };

  return (
    <div style={styles.container}>
      
      {/* ================= LISTE DES DOCTEURS ================= */}
      <div style={styles.sidebar}>
        <h3 style={styles.sidebarTitle}>👨‍⚕️ Docteurs</h3>

        {docteurs.length === 0 && (
          <p style={{ textAlign: 'center', color: '#777' }}>
            Aucun docteur
          </p>
        )}

        {docteurs.map(doc => (
          <div
            key={doc.id}
            onClick={() => openConversation(doc)}
            style={{
              ...styles.doctorItem,
              backgroundColor:
                selectedDoctor?.id === doc.id ? '#e0f2fe' : '#fff'
            }}
          >
            <div style={styles.avatar}>
              {doc.username.charAt(0).toUpperCase()}
            </div>
            <div>
              <strong>Dr. {doc.username}</strong>
              <p style={styles.status}>En ligne</p>
            </div>
          </div>
        ))}
      </div>

      {/* ================= ZONE DE CHAT ================= */}
      <div style={styles.chatBox}>

        {/* Header */}
        <div style={styles.chatHeader}>
          {selectedDoctor
            ? `💬 Conversation avec Dr. ${selectedDoctor.username}`
            : 'Sélectionnez un docteur'}
        </div>

        {/* Messages */}
        <div style={styles.messages}>
          {messages.map((msg, index) => (
            <div
              key={index}
              style={{
                display: 'flex',
                justifyContent:
                  msg.envoye_par === 'patient' ? 'flex-end' : 'flex-start'
              }}
            >
              <div
                style={{
                  ...styles.messageBubble,
                  backgroundColor:
                    msg.envoye_par === 'patient' ? '#2563eb' : '#e5e7eb',
                  color:
                    msg.envoye_par === 'patient' ? '#fff' : '#000'
                }}
              >
                {msg.texte}
              </div>
            </div>
          ))}
        </div>

        {/* Input */}
        {selectedDoctor && (
          <div style={styles.inputBox}>
            <input
              style={styles.input}
              placeholder="Écrire un message..."
              value={message}
              onChange={e => setMessage(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && sendMessage()}
            />
            <button style={styles.sendBtn} onClick={sendMessage}>
              Envoyer
            </button>
          </div>
        )}

      </div>
    </div>
  );
}

/* ================== STYLES ================== */
const styles = {
  container: {
    display: 'flex',
    maxWidth: '1100px',
    height: '600px',
    margin: '40px auto',
    borderRadius: 12,
    overflow: 'hidden',
    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
    background: '#fff'
  },

  sidebar: {
    width: 300,
    borderRight: '1px solid #eee',
    padding: 15,
    background: '#f8fafc'
  },

  sidebarTitle: {
    marginBottom: 15,
    textAlign: 'center',
    color: '#2563eb'
  },

  doctorItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    padding: 10,
    marginBottom: 8,
    borderRadius: 8,
    cursor: 'pointer',
    transition: '0.2s',
    border: '1px solid #e5e7eb'
  },

  avatar: {
    width: 40,
    height: 40,
    borderRadius: '50%',
    background: '#2563eb',
    color: '#fff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 'bold'
  },

  status: {
    fontSize: 12,
    color: '#16a34a'
  },

  chatBox: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column'
  },

  chatHeader: {
    padding: 15,
    borderBottom: '1px solid #eee',
    fontWeight: 'bold',
    background: '#f1f5f9'
  },

  messages: {
    flex: 1,
    padding: 15,
    overflowY: 'auto',
    background: '#f8fafc'
  },

  messageBubble: {
    maxWidth: '70%',
    padding: '10px 14px',
    borderRadius: 16,
    marginBottom: 10,
    fontSize: 14
  },

  inputBox: {
    display: 'flex',
    gap: 10,
    padding: 15,
    borderTop: '1px solid #eee'
  },

  input: {
    flex: 1,
    padding: 10,
    borderRadius: 20,
    border: '1px solid #ccc',
    outline: 'none'
  },

  sendBtn: {
    padding: '10px 18px',
    borderRadius: 20,
    border: 'none',
    background: '#2563eb',
    color: '#fff',
    cursor: 'pointer'
  }
};

export default Messagerie;
