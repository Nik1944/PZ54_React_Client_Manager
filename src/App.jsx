import { useState } from "react";
import ClientCard from "./components/ClientCard";

const initialClients = [
  {
    id: "1",
    name: "Алексей Иванов",
    email: "alexey@example.com",
    active: true,
  },
  {
    id: "2",
    name: "Елена Петрова",
    email: "elena@example.com",
    active: false,
  },
  {
    id: "3",
    name: "Мария Смирнова",
    email: "maria@example.com",
    active: true,
  },
];

export default function App() {
  const [clients, setClients] = useState(initialClients);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [query, setQuery] = useState("");
  const [onlyActive, setOnlyActive] = useState(false);

  const handleAdd = (event) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    if (!trimmedName || !trimmedEmail) return;

    const newClient = {
      id: crypto.randomUUID(),
      name: trimmedName,
      email: trimmedEmail,
      active: true,
    };

    setClients((prev) => [newClient, ...prev]);
    setName("");
    setEmail("");
  };

  const handleRemove = (id) => {
    setClients((prev) => prev.filter((client) => client.id !== id));
  };

  const toggleStatus = (id) => {
    setClients((prev) =>
      prev.map((client) =>
        client.id === id ? { ...client, active: !client.active } : client
      )
    );
  };

  const visibleClients = clients.filter((client) => {
    const matchesName = client.name
      .toLowerCase()
      .includes(query.trim().toLowerCase());
    const matchesActive = onlyActive ? client.active : true;
    return matchesName && matchesActive;
  });

  return (
    <main className="shell">
      <p className="eyebrow"></p>
      <h1>Client Manager</h1>
      <p className="lead">
        Добавляйте клиентов, ищите по имени и управляйте статусом.
      </p>

      <section className="panel">
        <h2>Новый клиент</h2>
        <form className="form-grid" onSubmit={handleAdd}>
          <div className="field">
            <label htmlFor="clientName">Имя</label>
            <input
              id="clientName"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="clientEmail">Email</label>
            <input
              id="clientEmail"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <button type="submit">Добавить</button>
        </form>
      </section>

      <section className="panel">
        <div className="field">
          <label htmlFor="searchQuery">Поиск по имени</label>
          <input
            id="searchQuery"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Введите имя..."
          />
        </div>

        <label style={{ display: "inline-flex", alignItems: "center", gap: "8px", marginTop: "12px" }}>
          <input
            type="checkbox"
            checked={onlyActive}
            onChange={(e) => setOnlyActive(e.target.checked)}
          />
          Только активные
        </label>

        <p className="muted" style={{ marginTop: "12px" }}>
          Показано клиентов: {visibleClients.length} из {clients.length}
        </p>

        {visibleClients.length === 0 ? (
          <p className="muted">Ничего не найдено</p>
        ) : (
          <div className="client-list">
            {visibleClients.map((client) => (
              <ClientCard
                key={client.id}
                client={client}
                onRemove={handleRemove}
                onToggle={toggleStatus}
              />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}