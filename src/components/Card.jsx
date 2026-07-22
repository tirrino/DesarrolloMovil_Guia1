export default function Card({ item, fields }) {
  return (
    <div className="card">
      {item.imagenUrl ? (
        <img src={item.imagenUrl} alt={item.nombre} />
      ) : (
        <div className="card-img-placeholder">{item.nombre?.charAt(0)}</div>
      )}
      <h3>{item.nombre}</h3>
      {fields.map((f) => (
        <p key={f.label}>
          <strong>{f.label}:</strong> {item[f.key]}
        </p>
      ))}
      <p className="descripcion">{item.descripcion}</p>
    </div>
  );
}
