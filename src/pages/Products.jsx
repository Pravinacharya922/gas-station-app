import { useEffect, useState } from "react";
import { getProducts, addProduct, deleteProduct, updateProduct } from "../api";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: "", quantity: "", price: "" });
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [editQty, setEditQty] = useState("");
  const [editPrice, setEditPrice] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    setLoading(true);
    try {
      const data = await getProducts();
      setProducts(data || []);
    } catch (err) {
      console.error("Load error:", err);
      setMessage({ type: "error", text: "Failed to load products." });
    } finally {
      setLoading(false);
    }
  }

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function submit(e) {
    e.preventDefault();
    setSubmitting(true);
    setMessage(null);
    try {
      const qty = parseInt(form.quantity, 10);
      const pr = parseFloat(form.price);
      if (isNaN(qty) || qty < 0 || isNaN(pr) || pr < 0) {
        setMessage({ type: "error", text: "Quantity and price must be valid non-negative numbers." });
        setSubmitting(false);
        return;
      }
      await addProduct({ ...form, quantity: qty, price: pr });
      setForm({ name: "", quantity: "", price: "" });
      setMessage({ type: "success", text: "Product added successfully!" });
      await load();
    } catch (err) {
      console.error("Add error:", err);
      setMessage({ type: "error", text: "Failed to add product." });
    } finally {
      setSubmitting(false);
    }
  }

  function startEdit(product) {
    setEditingId(product.product_id);
    setEditQty(String(product.quantity));
    setEditPrice(String(parseFloat(product.price).toFixed(2)));
  }

  async function saveEdit(productId) {
    setSaving(true);
    setMessage(null);
    try {
      const qty = parseInt(editQty, 10);
      const pr = parseFloat(editPrice);

      if (isNaN(qty) || qty < 0) {
        setMessage({ type: "error", text: "Quantity must be a valid non-negative number." });
        setSaving(false);
        return;
      }
      if (isNaN(pr) || pr < 0) {
        setMessage({ type: "error", text: "Price must be a valid non-negative number." });
        setSaving(false);
        return;
      }

      console.log("[Frontend] Sending update: productId=", productId, "quantity=", qty, "price=", pr);
      
      const response = await updateProduct(productId, qty, pr);
      console.log("[Frontend] Response:", response);

      if (response.success && response.product) {
        setProducts((prev) =>
          prev.map((p) => (p.product_id === productId ? response.product : p))
        );
        setEditingId(null);
        setMessage({ type: "success", text: "Product updated successfully!" });
      } else {
        setMessage({ type: "error", text: "Unexpected server response." });
      }
    } catch (err) {
      console.error("[Frontend] Update error:", err);
      setMessage({ type: "error", text: "Failed to update product." });
    } finally {
      setSaving(false);
    }
  }

  function cancelEdit() {
    setEditingId(null);
    setEditQty("");
    setEditPrice("");
  }

  async function handleDelete(productId) {
    if (!confirm("Delete this product?")) return;
    setMessage(null);
    try {
      await deleteProduct(productId);
      setMessage({ type: "success", text: "Product deleted successfully!" });
      await load();
    } catch (err) {
      console.error("Delete error:", err);
      setMessage({ type: "error", text: "Failed to delete product." });
    }
  }

  return (
    <div>
      <h2>Products Inventory</h2>

      <form onSubmit={submit} className="form-group">
        <input
          name="name"
          placeholder="Product Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          name="quantity"
          type="number"
          placeholder="Quantity"
          value={form.quantity}
          onChange={handleChange}
          required
        />
        <input
          name="price"
          type="number"
          placeholder="Price ($)"
          value={form.price}
          onChange={handleChange}
          required
        />
        <button disabled={submitting}>{submitting ? "Adding…" : "Add Product"}</button>
      </form>

      {message && <div className={`message ${message.type}`}>{message.text}</div>}

      {loading ? (
        <div className="loading">Loading products…</div>
      ) : products.length === 0 ? (
        <div className="empty-state">No products yet. Add one to get started!</div>
      ) : (
        <div className="items-list">
          {products.map((p) => (
            <div key={p.product_id}>
              {editingId === p.product_id ? (
                <div className="item-row" style={{ flexDirection: "column", alignItems: "flex-start" }}>
                  <div style={{ display: "flex", gap: "0.8rem", width: "100%", marginBottom: "0.8rem", flexWrap: "wrap" }}>
                    <input
                      type="number"
                      value={editQty}
                      onChange={(e) => setEditQty(e.target.value)}
                      placeholder="Quantity"
                      style={{ width: "100px" }}
                    />
                    <input
                      type="number"
                      step="0.01"
                      value={editPrice}
                      onChange={(e) => setEditPrice(e.target.value)}
                      placeholder="Price"
                      style={{ width: "100px" }}
                    />
                  </div>
                  <div style={{ display: "flex", gap: "0.6rem" }}>
                    <button
                      type="button"
                      className="secondary"
                      onClick={() => saveEdit(p.product_id)}
                      disabled={saving}
                    >
                      {saving ? "Saving…" : "Save"}
                    </button>
                    <button type="button" className="delete-btn" onClick={cancelEdit}>
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="item-row">
                  <div className="item-info">
                    <strong>{p.name}</strong>
                    <small>
                      Qty: {p.quantity} | Price: ${parseFloat(p.price).toFixed(2)}
                    </small>
                  </div>
                  <div className="item-actions">
                    <button className="secondary" onClick={() => startEdit(p)}>
                      Edit
                    </button>
                    <button className="delete-btn" onClick={() => handleDelete(p.product_id)}>
                      Delete
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
