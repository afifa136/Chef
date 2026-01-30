import React, { useMemo, useState } from "react";
import { useProducts } from "../../context/ProductContext";
import { useCategories } from "../../context/CategoryContext";

function Category() {
  const { products } = useProducts();
  const { categories, setCategories } = useCategories();
  const [newCategory, setNewCategory] = useState("");

  const categoryStats = useMemo(() => {
    const stats = {};
    products.forEach((p) => {
      if (!stats[p.category]) stats[p.category] = { products: 0, stock: 0 };
      stats[p.category].products += 1;
      stats[p.category].stock += p.stock;
    });
    return stats;
  }, [products]);

  const addCategory = () => {
    if (!newCategory) return;
    setCategories([
      ...categories,
      { name: newCategory.toLowerCase().replace(/\s+/g, "-"), status: true },
    ]);
    setNewCategory("");
  };

  const deleteCategory = (index) => {
    setCategories(categories.filter((_, i) => i !== index));
  };

  const toggleStatus = (index) => {
    const updated = [...categories];
    updated[index].status = !updated[index].status;
    setCategories(updated);
  };

  return (
    <div>
      
      <div className="flex mb-4 gap-2">
        <input
          value={newCategory}
          onChange={(e) => setNewCategory(e.target.value)}
          placeholder="New category"
          className="p-2 border rounded bg-slate-900"
        />
        <div className="flex flex-row gap-20">
            <button
          onClick={addCategory}
          className="bg-orange-500 text-white px-4 py-2 rounded"
        >
          Add Category
        </button><br />
        <h1 className="text-2xl font-bold">Category</h1>
        </div>
      </div>

      <table className="w-full bg-slate-950 rounded shadow ">
        <thead className="bg-slate-950">
          <tr >
            <th className="p-2 text-left">Category</th>
            <th className="p-2 text-left">Products</th>
            <th className="p-2 text-left">Stock</th>
            <th className="p-2 text-left">Status</th>
            <th className="p-2 text-left">Actions</th>
          </tr>
        </thead>

        <tbody>
          {categories.map((cat, index) => {
            const stats = categoryStats[cat.name] || { products: 0, stock: 0 };
            return (
              <tr key={index} className="border-t">
                <td className="p-2">{cat.name.replace(/-/g, " ")}</td>
                <td className="p-2">{stats.products}</td>
                <td className="p-2">{stats.stock}</td>
                <td className="p-2">
                  <input
                    type="checkbox"
                    checked={cat.status}
                    onChange={() => toggleStatus(index)}
                  />
                </td>
                <td className="p-2">
                  <button
                    onClick={() => deleteCategory(index)}
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default Category;
