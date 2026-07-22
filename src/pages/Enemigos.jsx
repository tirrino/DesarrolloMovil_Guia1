import { useEffect, useState } from "react";
import api from "../api/api";
import Card from "../components/Card";

export default function Enemigos() {
  const [enemigos, setEnemigos] = useState([]);

  useEffect(() => {
    api.get("/enemigos").then((res) => setEnemigos(res.data));
  }, []);

  return (
    <div className="grid">
      {enemigos.map((e) => (
        <Card
          key={e.id}
          item={e}
          fields={[
            { label: "Tipo", key: "tipoEnemigo" },
            { label: "Vida", key: "vidaMaxima" },
          ]}
        />
      ))}
    </div>
  );
}
