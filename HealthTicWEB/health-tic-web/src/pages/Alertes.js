// src/pages/Alertes.js
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Bell } from "lucide-react"; // icône pour chaque alerte

function Alertes() {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/alerts/alerts/")
      .then(res => setAlerts(res.data))
      .catch(err => console.error("Erreur récupération alertes :", err));
  }, []);

  // Fonction pour choisir les couleurs selon le niveau
  const getColors = (level) => {
    switch(level) {
      case "danger": return { bg: "#fee2e2", text: "#b91c1c", iconBg: "#f87171" };
      case "warning": return { bg: "#fef3c7", text: "#78350f", iconBg: "#fbbf24" };
      default: return { bg: "#dbeafe", text: "#1e3a8a", iconBg: "#3b82f6" }; // info
    }
  }

  return (
    <div style={{ padding: "24px", background: "#f3f4f6", minHeight: "100vh" }}>
      <h1 style={{ fontSize: "28px", fontWeight: "bold", marginBottom: "24px", color: "#1f2937" }}>
        Alertes
      </h1>

      {alerts.length === 0 && (
        <div style={{
          background: "#e5e7eb",
          color: "#374151",
          padding: "16px",
          borderRadius: "12px",
          textAlign: "center"
        }}>
          Aucune alerte pour le moment
        </div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "16px" }}>
        {alerts.map(alert => {
          const colors = getColors(alert.level);
          return (
            <div key={alert.id} style={{
              display: "flex",
              flexDirection: "column",
              background: colors.bg,
              color: colors.text,
              padding: "20px",
              borderRadius: "12px",
              boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
              cursor: "pointer",
              transition: "transform 0.2s"
            }}
              onMouseEnter={e => e.currentTarget.style.transform = "scale(1.02)"}
              onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
            >
              <div style={{ display: "flex", alignItems: "center", marginBottom: "12px" }}>
                <div style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "8px",
                  background: colors.iconBg,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginRight: "12px"
                }}>
                  <Bell size={20} color="white" />
                </div>
                <h3 style={{ fontSize: "18px", fontWeight: "600", margin: 0 }}>{alert.title}</h3>
              </div>
              <p style={{ fontSize: "14px", marginBottom: "12px" }}>{alert.message}</p>
              <small style={{ color: colors.text, opacity: 0.8 }}>
                Créée le: {new Date(alert.created_at).toLocaleString()}
              </small>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Alertes;
