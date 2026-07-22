import { useEffect, useState } from "react";
import api from "../api/api";
import Card from "../components/Card";

export default function Armas() {
  const [armas, setArmas] = useState([]);

  useEffect(() => {
    api.get("/armas").then((res) => setArmas(res.data));
  }, []);

  return (
    <div className="grid">
      {armas.map((a) => (
        <Card
          key={a.id}
          item={a}
          fields={[
            { label: "Tipo", key: "tipoArma" },
            { label: "Elemento", key: "elemento" },
          ]}
        />
      ))}
    </div>
  );
}
