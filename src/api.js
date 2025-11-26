export const API_URL = "http://localhost:4000";

// Products API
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

export async function updateProduct(id, product) {
    return fetch(`${API_URL}/products/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(product)
    });
}

export async function deleteProduct(id) {
    return fetch(`${API_URL}/products/${id}`, {
        method: "DELETE"
    });
}

// Associates API
export async function getAssociates() {
    return fetch(`${API_URL}/associates`).then(res => res.json());
}

export async function addAssociate(associate) {
    return fetch(`${API_URL}/associates`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(associate)
    });
}

export async function updateAssociate(id, associate) {
    return fetch(`${API_URL}/associates/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(associate)
    });
}

export async function deleteAssociate(id) {
    return fetch(`${API_URL}/associates/${id}`, {
        method: "DELETE"
    });
}

// Stations API
export async function getStations() {
    return fetch(`${API_URL}/stations`).then(res => res.json());
}

export async function refillStation(tankNumber, amount) {
    return fetch(`${API_URL}/stations/${tankNumber}/refill`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount })
    });
}
