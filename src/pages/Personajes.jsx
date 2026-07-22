import { useEffect, useState } from "react";
import api from "../api/api";
import Card from "../components/Card";

export default function Personajes() {
  const [personajes, setPersonajes] = useState([]);

  useEffect(() => {
    api.get("/personajes").then((res) => setPersonajes(res.data));
  }, []);

  return (
    <div className="grid">
      {personajes.map((p) => (
        <Card
          key={p.id}
          item={p}
          fields={[
            { label: "Rol", key: "rol" },
            { label: "Poder", key: "nivelPoder" },
          ]}
        />
      ))}
    </div>
  );
}
