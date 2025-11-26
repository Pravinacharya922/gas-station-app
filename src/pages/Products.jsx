import { useEffect, useState } from "react";
import { getProducts, addProduct, updateProduct, deleteProduct } from "../api";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [form, setForm] = useState({ 
    name: "", 
    quantity: 0, 
    price: 0, 
    category: "", 
    shelf_location: "" 
  });
  const [editingId, setEditingId] = useState(null);
  const [restockForm, setRestockForm] = useState({ id: null, quantity: 0 });

  useEffect(() => {
    load();
  }, []);

  async function load() {
    setProducts(await getProducts());
  }

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleRestockChange(e) {
    setRestockForm({ ...restockForm, [e.target.name]: e.target.value });
  }

  async function submit(e) {
    e.preventDefault();
    if (editingId) {
      await updateProduct(editingId, form);
      setEditingId(null);
    } else {
      await addProduct(form);
    }
    setForm({ name: "", quantity: 0, price: 0, category: "", shelf_location: "" });
    load();
  }

  function startEdit(product) {
    setForm({
      name: product.name,
      quantity: product.quantity,
      price: product.price,
      category: product.category || "",
      shelf_location: product.shelf_location || ""
    });
    setEditingId(product.product_id);
  }

  function cancelEdit() {
    setForm({ name: "", quantity: 0, price: 0, category: "", shelf_location: "" });
    setEditingId(null);
  }

  async function handleDelete(id) {
    if (window.confirm("Are you sure you want to delete this product?")) {
      await deleteProduct(id);
      load();
    }
  }

  async function restock(e) {
    e.preventDefault();
    if (restockForm.id && restockForm.quantity > 0) {
      await updateProduct(restockForm.id, { quantity: parseInt(restockForm.quantity) });
      setRestockForm({ id: null, quantity: 0 });
      load();
    }
  }

  // Filter products based on search query
  const filteredProducts = products.filter(product => {
    if (!searchQuery.trim()) return true;
    const query = searchQuery.toLowerCase();
    return (
      product.name?.toLowerCase().includes(query) ||
      product.category?.toLowerCase().includes(query) ||
      product.shelf_location?.toLowerCase().includes(query) ||
      product.product_id?.toString().includes(query) ||
      product.price?.toString().includes(query)
    );
  });

  return (
    <div style={{ padding: "20px", color: "#213547" }}>
      <h2 style={{ color: "#ffffff", fontSize: "28px", fontWeight: "bold", marginBottom: "20px" }}>Products Management</h2>

      <div style={{ 
        border: "1px solid #ddd", 
        padding: "20px", 
        marginBottom: "20px",
        borderRadius: "5px",
        backgroundColor: "#f9f9f9"
      }}>
        <h3 style={{ color: "#213547" }}>{editingId ? "Edit Product" : "Add New Product"}</h3>
        <form onSubmit={submit}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "10px", maxWidth: "800px" }}>
            <input
              name="name"
              placeholder="Product Name"
              value={form.name}
              onChange={handleChange}
              required
              style={{ padding: "8px" }}
            />
            <input
              name="quantity"
              type="number"
              min="0"
              placeholder="Quantity"
              value={form.quantity}
              onChange={handleChange}
              required
              style={{ padding: "8px" }}
            />
            <input
              name="price"
              type="number"
              step="0.01"
              min="0"
              placeholder="Price"
              value={form.price}
              onChange={handleChange}
              required
              style={{ padding: "8px" }}
            />
            <input
              name="category"
              placeholder="Category"
              value={form.category}
              onChange={handleChange}
              style={{ padding: "8px" }}
            />
            <input
              name="shelf_location"
              placeholder="Shelf Location"
              value={form.shelf_location}
              onChange={handleChange}
              style={{ padding: "8px" }}
            />
          </div>
          <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
            <button type="submit" style={{ padding: "8px 16px", cursor: "pointer" }}>
              {editingId ? "Update" : "Add"} Product
            </button>
            {editingId && (
              <button type="button" onClick={cancelEdit} style={{ padding: "8px 16px", cursor: "pointer" }}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      <div style={{ 
        border: "1px solid #ddd", 
        padding: "20px", 
        marginBottom: "20px",
        borderRadius: "5px",
        backgroundColor: "#f9f9f9"
      }}>
        <h3 style={{ color: "#213547" }}>Restock Product</h3>
        <form onSubmit={restock}>
          <div style={{ display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap" }}>
            <select
              name="id"
              value={restockForm.id || ""}
              onChange={handleRestockChange}
              required
              style={{ padding: "8px", minWidth: "200px" }}
            >
              <option value="">Select Product</option>
              {products.map(p => (
                <option key={p.product_id} value={p.product_id}>
                  {p.name} (Current: {p.quantity})
                </option>
              ))}
            </select>
            <input
              name="quantity"
              type="number"
              min="1"
              placeholder="Quantity to Add"
              value={restockForm.quantity}
              onChange={handleRestockChange}
              required
              style={{ padding: "8px", width: "150px" }}
            />
            <button type="submit" style={{ padding: "8px 16px", cursor: "pointer" }}>
              Restock
            </button>
          </div>
        </form>
      </div>

      <div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "15px", flexWrap: "wrap", gap: "15px" }}>
          <h3 style={{ color: "#ffffff", margin: 0 }}>
            Products List ({filteredProducts.length}{searchQuery && ` of ${products.length}`})
          </h3>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <input
              type="text"
              placeholder="Search products by name, category, location..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                padding: "8px 12px",
                fontSize: "14px",
                borderRadius: "5px",
                border: "1px solid #ddd",
                minWidth: "300px",
                backgroundColor: "#fff",
                color: "#000000"
              }}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                style={{
                  padding: "8px 12px",
                  cursor: "pointer",
                  backgroundColor: "#666",
                  color: "white",
                  border: "none",
                  borderRadius: "5px"
                }}
              >
                Clear
              </button>
            )}
          </div>
        </div>
        {filteredProducts.length === 0 ? (
          <p style={{ color: "#213547" }}>
            {searchQuery ? `No products found matching "${searchQuery}"` : "No products found."}
          </p>
        ) : (
          <div style={{ display: "grid", gap: "15px" }}>
            {filteredProducts.map(product => (
              <div
                key={product.product_id}
                style={{
                  border: "1px solid #ccc",
                  padding: "15px",
                  borderRadius: "5px",
                  backgroundColor: "#fff",
                  color: "#213547"
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "15px", marginBottom: "10px", flexWrap: "wrap" }}>
                      <h4 style={{ margin: "0", color: "#213547", fontSize: "18px", fontWeight: "bold" }}>{product.name}</h4>
                      <span style={{ 
                        backgroundColor: product.quantity > 0 ? "#4CAF50" : "#f44336", 
                        color: "white", 
                        padding: "4px 12px", 
                        borderRadius: "12px", 
                        fontSize: "14px", 
                        fontWeight: "bold" 
                      }}>
                        Qty: {product.quantity}
                      </span>
                    </div>
                    <p style={{ margin: "5px 0", color: "#213547" }}><strong>ID:</strong> {product.product_id}</p>
                    <p style={{ margin: "5px 0", color: "#213547" }}><strong>Price:</strong> ${product.price?.toFixed(2) || "0.00"}</p>
                    <p style={{ margin: "5px 0", color: "#213547" }}><strong>Category:</strong> {product.category || "N/A"}</p>
                    <p style={{ margin: "5px 0", color: "#213547" }}><strong>Location:</strong> {product.shelf_location || "N/A"}</p>
                  </div>
                  <div style={{ display: "flex", gap: "10px" }}>
                    <button
                      onClick={() => startEdit(product)}
                      style={{ padding: "6px 12px", cursor: "pointer", backgroundColor: "#4CAF50", color: "white", border: "none", borderRadius: "3px" }}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(product.product_id)}
                      style={{ padding: "6px 12px", cursor: "pointer", backgroundColor: "#f44336", color: "white", border: "none", borderRadius: "3px" }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
