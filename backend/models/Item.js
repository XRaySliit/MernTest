const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Item name is required"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
    },
    price: {
      type: Number,
      required: [true, "Price is required"],
      min: [0, "Price cannot be negative"],
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      trim: true
    },
    quantity: {
      type: Number,
      required: [true, "Quantity is required"],
      min: [0, "Quantity cannot be negative"]
    },
    inStock: {
      type: Boolean,
      default: false
    }

    // TODO: Add a new field here
    // Example fields you could add:
    // - category (String)
    // - quantity (Number)
    // - inStock (Boolean)
    // - imageUrl (String)

  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Item", itemSchema);
