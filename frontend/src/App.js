import React, { useState } from "react";
import ItemList from "./components/ItemList";
import ItemForm from "./components/ItemForm";
import "./App.css";

function App() {
  const [editingItem, setEditingItem] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleEdit = (item) => {
    setEditingItem(item);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSuccess = () => {
    setEditingItem(null);
    setRefreshKey((prev) => prev + 1);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>📦 Item Manager</h1>
        <p>Manage your inventory with ease</p>
      </header>

      <main className="app-main">
        <section className="form-section">
          <h2>{editingItem ? "✏️ Edit Item" : "➕ Add New Item"}</h2>
          <ItemForm
            editingItem={editingItem}
            onSuccess={handleSuccess}
            onCancel={() => setEditingItem(null)}
          />
        </section>

        <section className="list-section">
          <h2>📋 All Items</h2>
          <ItemList key={refreshKey} onEdit={handleEdit} />
        </section>
      </main>
    </div>
  );
}

export default App;
