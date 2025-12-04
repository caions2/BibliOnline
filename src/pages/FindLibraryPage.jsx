import { useState } from "react";
import { libraries } from "../data/libraries"; // suas bibliotecas
import getDistance from "../utils/SeedBooksPage/getDistance";

export default function FindLibraryPage() {
  const [closest, setClosest] = useState(null);
  const [error, setError] = useState(null);

  function handleFind() {
    if (!navigator.geolocation) {
      setError("Geolocalização não suportada neste dispositivo.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        let nearest = null;
        let shortest = Infinity;

        libraries.forEach((lib) => {
          const dist = getDistance(
            latitude,
            longitude,
            lib.lat,
            lib.lng
          );

          if (dist < shortest) {
            shortest = dist;
            nearest = { ...lib, distance: dist.toFixed(2) };
          }
        });

        setClosest(nearest);
      },
      () => setError("Não foi possível obter sua localização.")
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Biblioteca mais próxima</h1>

      <button
        onClick={handleFind}
        style={{
          padding: "10px 16px",
          backgroundColor: "#2196F3",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          marginBottom: "20px"
        }}
      >
        Encontrar biblioteca mais próxima
      </button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {closest && (
        <div
          style={{
            border: "1px solid #ccc",
            padding: "12px",
            borderRadius: "8px",
            marginTop: "20px"
          }}
        >
          <h2>{closest.name}</h2>
          <p><strong>Endereço:</strong> {closest.address}</p>
          <p><strong>Distância:</strong> {closest.distance} km</p>
        </div>
      )}
    </div>
  );
}
