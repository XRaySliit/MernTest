import React from "react";

const ItemCard = ({ item, onEdit, onDelete }) => {
  return (
    <div className="item-card">
      <div className="item-card-header">
        <h3>{item.name}</h3>
        <span className="item-price">LKR {Number(item.price).toFixed(2)}</span>
      </div>

      <p className="item-description">{item.description}</p>
      <p className="item-category">Category: {item.category}</p>
      <p className="item-quantity">Quantity: {item.quantity}</p>
      <p className="item-inStock">
        {item.inStock ? "✓ In Stock" : "✗ Out of Stock"}
      </p>

      {/* TODO: Display your new field here */}
      {/* Example for 'category':
      <p className="item-category">
        <strong>Category:</strong> {item.category}
      </p>
      */}

      <div className="item-card-footer">
        <small className="item-date">
          Added: {new Date(item.createdAt).toLocaleDateString()}
        </small>
        <div className="item-actions">
          <button className="btn-edit" onClick={() => onEdit(item)}>
            ✏️ Edit
          </button>
          <button className="btn-delete" onClick={() => onDelete(item._id)}>
            🗑️ Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default ItemCard;
