import { useEffect, useState, useRef } from "react";
import * as signalR from "@microsoft/signalr";
import 'maplibre-gl/dist/maplibre-gl.css';
import Map from "./Map";
import FuelChart from "./FuelChart";

function App() {
  const [vehicles, setVehicles] = useState([]);
  const [history, setHistory] = useState([]);
  const connectionRef = useRef(null);
  const [isAdmin, setIsAdmin] = useState(true);

  useEffect(() => {
    const connection = new signalR.HubConnectionBuilder()
      .withUrl("http://localhost:5113/hub/vehicles")
      .withAutomaticReconnect()
      .build();

    connectionRef.current = connection;

    connection.start()
      .then(() => console.log("Conectado a SignalR"))
      .catch(err => console.error("Error conexión:", err));

    connection.on("vehicle:update", (data) => {
      console.log("DATA:", data);

      setVehicles(prev => {
        const filtered = prev.filter(v => v.deviceId !== data.deviceId);
        const updated = [...filtered, data];

        localStorage.setItem("vehicles", JSON.stringify(updated));

        return updated;
      });

      setHistory(prev => [
        ...prev,
        {
          time: new Date().toLocaleTimeString(),
          fuel: data.fuel,
          temperature: data.temperature
        }
      ]);
    });

    return () => connection.stop();
  }, []);

  useEffect(() => {
    if (!navigator.onLine) {
      const data = JSON.parse(localStorage.getItem("vehicles"));
      setVehicles(data || []);
    }
  }, []);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("vehicles"));
    if (stored) setVehicles(stored);
  }, []);

  const simulate = () => {
    fetch("http://localhost:5113/api/sensor", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjoiYWRtaW4ifQ==.N4dAedeQcqwvYbnX34XkGmCvHrn7fLX7zXgHQB1G44s="
      },
      body: JSON.stringify({
        deviceId: Math.floor(Math.random() * 3) + 1,
        fuel: Math.random() * 100,
        temperature: Math.random() * 40,
        lat: 4.6 + Math.random() * 0.1,
        lng: -74.08 + Math.random() * 0.1
      })
    });
  };

  function maskId(id) {
    if (!id) return "DEV-****-XX";
    return "DEV-****-" + id.toString().slice(-2);
  }

  return (
    <div style={{ 
      background: "#121212", 
      minHeight: "100vh", 
      color: "white", 
      padding: "20px",
      fontFamily: "Arial"
    }}>
      
      <h1 style={{ marginBottom: "20px" }}>Monitor</h1>

      {!navigator.onLine && (
        <p style={{ color: "orange" }}>Modo offline</p>
      )}

      <button
        onClick={() => setIsAdmin(!isAdmin)}
        style={{
          marginBottom: "10px",
          padding: "8px 12px",
          borderRadius: "6px",
          border: "none",
          cursor: "pointer"
        }}
      >
        Cambiar a {isAdmin ? "Admin" : "Usuario"}
      </button>

      <button
        onClick={simulate}
        style={{
          marginBottom: "20px",
          padding: "10px 20px",
          borderRadius: "8px",
          border: "none",
          background: "#00c49f",
          color: "black",
          cursor: "pointer"
        }}
      >
        Simular datos
      </button>

      <div style={{
        background: "#1e1e1e",
        padding: "15px",
        borderRadius: "10px",
        marginBottom: "20px"
      }}>
        <FuelChart data={history} />
      </div>

      <div style={{
        borderRadius: "10px",
        overflow: "hidden",
        marginBottom: "20px"
      }}>
        <Map vehicles={vehicles} />
      </div>

      <div>
        {vehicles.map(v => (
          <div key={v.deviceId} style={{
            background: "#1e1e1e",
            padding: "10px",
            marginBottom: "10px",
            borderRadius: "10px"
          }}>
            <p>ID: {isAdmin ? v.deviceId : maskId(v.deviceId)}</p>
            <p>⛽ Fuel: {v.fuel}</p>

            {isAdmin && v.alert && (
              <p style={{ color: "red" }}>ALERTA</p>
            )}

            {!v.alert && (
              <p style={{ color: "green" }}>OK</p>
            )}
          </div>
        ))}
      </div>

    </div>
  );
}

export default App;
