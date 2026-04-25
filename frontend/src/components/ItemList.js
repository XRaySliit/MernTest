import React, { useEffect, useState } from "react";
import { getAllItems, deleteItem } from "../api/itemsApi";
import ItemCard from "./ItemCard";

const ItemList = ({ onEdit }) => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      setLoading(true);
      const data = await getAllItems();
      setItems(data);
    } catch (err) {
      setError("Failed to load items. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this item?")) return;
    try {
      await deleteItem(id);
      setItems(items.filter((item) => item._id !== id));
    } catch (err) {
      alert("Failed to delete item.");
    }
  };

  if (loading) return <div className="loading">Loading items...</div>;
  if (error) return <div className="error-msg">{error}</div>;
  if (items.length === 0) return <div className="empty">No items found. Add one above!</div>;

  return (
    <div className="item-grid">
      {items.map((item) => (
        <ItemCard
          key={item._id}
          item={item}
          onEdit={onEdit}
          onDelete={handleDelete}
        />
      ))}
    </div>
  );
};

export default ItemList;
