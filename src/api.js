export const API_URL = "http://localhost:4000";

export async function getProducts() {
    return fetch(`${API_URL}/products`).then(res => res.json());
}

export async function addProduct(product) {
    return fetch(`${API_URL}/products`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(product)
    });
}
