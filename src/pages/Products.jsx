import { useEffect, useState } from "react";
import { getProducts, addProduct } from "../api";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: "", quantity: 0, price: 0 });

  useEffect(() => {
    load();
  }, []);

  async function load() {
    setProducts(await getProducts());
  }

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function submit(e) {
    e.preventDefault();
    await addProduct(form);
    load();
  }

  return (
    <div>
      <h2>Products</h2>

      <form onSubmit={submit}>
        <input name="name" placeholder="Name" onChange={handleChange} />
        <input name="quantity" type="number" placeholder="Quantity" onChange={handleChange} />
        <input name="price" type="number" placeholder="Price" onChange={handleChange} />
        <button>Add Product</button>
      </form>

      <div>
        {products.map(p => (
          <div key={p.product_id}>
            {p.name} — {p.quantity}
          </div>
        ))}
      </div>
    </div>
  );
}
