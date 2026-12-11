export default function ClientCard({ client, onRemove, onToggle }) {
  return (
    <article className="client-row">
      <div>
        <strong>{client.name}</strong>
        <p className="muted" style={{ margin: "5px 0" }}>{client.email}</p>
        <span className="pill">{client.active ? "Активен" : "Неактивен"}</span>
      </div>
      <div className="client-actions">
        <button className="secondary" onClick={() => onToggle(client.id)}>
          Изменить статус
        </button>
        <button className="danger" onClick={() => onRemove(client.id)}>
          Удалить
        </button>
      </div>
    </article>
  );
}