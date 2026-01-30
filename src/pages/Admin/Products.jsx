import React, { useState } from "react";
import { useProducts } from "../../context/ProductContext";
import { useCategories } from "../../context/CategoryContext";
import Title from "../../components/Title";

const emptySizes = {
  S: { enabled: false, price: "", stock: "" },
  M: { enabled: false, price: "", stock: "" },
  L: { enabled: false, price: "", stock: "" },
};

const Products = () => {
  const { products, setProducts } = useProducts();
  const { categories } = useCategories();

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [dishName, setDishName] = useState("");
  const [category, setCategory] = useState("");
  const [orderTypes, setOrderTypes] = useState([]);
  const [image, setImage] = useState(null);
  const [sizes, setSizes] = useState(emptySizes);

  const resetForm = () => {
    setDishName("");
    setCategory("");
    setOrderTypes([]);
    setImage(null);
    setSizes(emptySizes);
    setEditingId(null);
  };

  const handleSave = () => {
    if (!dishName || !category) {
      alert("Dish name & category required");
      return;
    }

    const enabledSizes = Object.entries(sizes)
      .filter(([_, v]) => v.enabled)
      .map(([k, v]) => ({
        size: k,
        price: v.price,
        stock: Number(v.stock || 0),
      }));

    if (!enabledSizes.length) {
      alert("Select at least one size");
      return;
    }

    const totalStock = enabledSizes.reduce((acc, s) => acc + s.stock, 0);

    const productData = {
      id: editingId ?? Date.now(),
      name: dishName,
      category,
      sizes,
      enabledSizes: enabledSizes.map((s) => s.size),
      price: enabledSizes[0].price,
      stock: totalStock,
      orderTypes,
      image,
    };

    if (editingId) {
      setProducts((prev) =>
        prev.map((p) => (p.id === editingId ? productData : p))
      );
    } else {
      setProducts((prev) => [...prev, productData]);
    }

    resetForm();
    setShowModal(false);
  };

  const handleEdit = (product) => {
    setEditingId(product.id);
    setDishName(product.name);
    setCategory(product.category);
    setOrderTypes(product.orderTypes);
    setImage(product.image);
    setSizes(product.sizes);
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this dish?")) {
      setProducts((prev) => prev.filter((p) => p.id !== id));
    }
  };

  return (
    <div className="flex min-h-screen mt-5">
      <main className="flex-1 bg-slate-950 text-white p-6">
        <div className="flex justify-between items-center mb-4">
          <Title text="Dashboard" />
          <h1 className="text-2xl font-bold">Products</h1>
          <button
            className="px-4 py-2 bg-gray-800 text-white rounded"
            onClick={() => setShowModal(true)}
          >
            Add Dish
          </button>
        </div>

        {/* CARDS GRID */}
        {products.length === 0 ? (
          <div className="py-6 text-gray-400 text-center">No dishes added</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-10">
            {products.map((p) => (
              <div
                key={p.id}
                className="bg-slate-900 rounded shadow p-4 flex flex-col"
              >
                {p.image && (
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-full h-40 object-cover rounded mb-4"
                  />
                )}

                <h3 className="text-lg font-semibold mb-1">{p.name}</h3>
                <p className="text-sm text-gray-300 mb-1">
                  <strong>Category:</strong> {p.category}
                </p>
                <p className="text-sm text-gray-300 mb-1">
                  <strong>Stock:</strong> {p.stock}
                </p>
                <p className="text-sm text-gray-300 mb-1">
                  <strong>Sizes:</strong> {p.enabledSizes.join(", ")}
                </p>
                <p className="text-sm text-gray-300 mb-1">
                  <strong>Price:</strong> ₹{p.price}
                </p>
                <p className="text-sm text-gray-300 mb-4">
                  <strong>Order Types:</strong> {p.orderTypes.join(", ")}
                </p>

                <div className="mt-auto flex gap-2 justify-center">
                  <button
                    onClick={() => handleEdit(p)}
                    className="px-3 py-1 bg-blue-500 text-white rounded"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(p.id)}
                    className="px-3 py-1 bg-red-500 text-white rounded"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* MODAL */}
        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <div className="bg-white p-6 rounded-lg w-96">
              <h2 className="font-semibold mb-3">
                {editingId ? "Edit Dish" : "Add Dish"}
              </h2>

              <input
                value={dishName}
                onChange={(e) => setDishName(e.target.value)}
                placeholder="Dish name"
                className="border p-2 w-full mb-2"
              />

              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files[0];
                  if (!file) return;

                  const reader = new FileReader();
                  reader.onloadend = () => {
                    setImage(reader.result); // BASE64 string
                  };
                  reader.readAsDataURL(file);
                }}
                className="border p-2 w-full mb-2"
              />

              {image && (
                <img
                  src={image}
                  className="w-20 h-20 object-cover rounded mb-2"
                />
              )}

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="border p-2 w-full mb-3"
              >
                <option value="">Select Category</option>
                {categories
                  .filter((c) => c.status) // only enabled categories
                  .map((c) => (
                    <option key={c.name} value={c.name}>
                      {c.name.replace(/-/g, " ")}
                    </option>
                  ))}
              </select>

              {/* SIZES */}
              <div className="space-y-2 mb-3">
                {Object.keys(sizes).map((size) => (
                  <div key={size} className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={sizes[size].enabled}
                      onChange={(e) =>
                        setSizes({
                          ...sizes,
                          [size]: { ...sizes[size], enabled: e.target.checked },
                        })
                      }
                    />
                    <span className="w-5">{size}</span>
                    <input
                      type="number"
                      placeholder="Price"
                      disabled={!sizes[size].enabled}
                      value={sizes[size].price}
                      onChange={(e) =>
                        setSizes({
                          ...sizes,
                          [size]: { ...sizes[size], price: e.target.value },
                        })
                      }
                      className="border p-2 w-20 disabled:bg-gray-100"
                    />
                    <input
                      type="number"
                      placeholder="Stock"
                      disabled={!sizes[size].enabled}
                      value={sizes[size].stock}
                      onChange={(e) =>
                        setSizes({
                          ...sizes,
                          [size]: { ...sizes[size], stock: e.target.value },
                        })
                      }
                      className="border p-2 w-20 disabled:bg-gray-100"
                    />
                  </div>
                ))}
              </div>

              {/* ORDER TYPES */}
              <div className="mb-3">
                {["Dine In", "Take Away", "Delivery"].map((type) => (
                  <label key={type} className="mr-3 text-sm">
                    <input
                      type="checkbox"
                      checked={orderTypes.includes(type)}
                      onChange={() =>
                        setOrderTypes((prev) =>
                          prev.includes(type)
                            ? prev.filter((t) => t !== type)
                            : [...prev, type]
                        )
                      }
                    />{" "}
                    {type}
                  </label>
                ))}
              </div>

              <div className="flex justify-end gap-2">
                <button
                  onClick={() => {
                    resetForm();
                    setShowModal(false);
                  }}
                  className="px-3 py-1 bg-gray-300 rounded"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="px-3 py-1 bg-gray-800 text-white rounded"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Products;
