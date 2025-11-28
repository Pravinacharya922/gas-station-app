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

export async function updateProduct(id, quantity, price) {
    const res = await fetch(`${API_URL}/products/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quantity, price })
    });
    if (!res.ok) {
        throw new Error(`Failed to update product: ${res.statusText}`);
    }
    return res.json();
}

export async function deleteProduct(id) {
    return fetch(`${API_URL}/products/${id}`, {
        method: "DELETE"
    });
}

// Associates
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

export async function updateAssociateHours(id, hours) {
    return fetch(`${API_URL}/associates/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ hours_worked: hours })
    });
}

export async function deleteAssociate(id) {
    return fetch(`${API_URL}/associates/${id}`, { method: "DELETE" });
}

// Stations
export async function getStations() {
    return fetch(`${API_URL}/stations`).then(res => res.json());
}

export async function createStation(capacity, current_amount) {
    const resp = await fetch(`${API_URL}/stations/create_station`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({capacity, current_amount})
    });
    const result = await resp.json();
    return result;
}

export async function deleteStation(pumpNumber) {
    const resp = await fetch(`${API_URL}/stations/delete_station/${pumpNumber}`, {method: "DELETE"});
    return resp.json();
}

export async function refillTank(tankNumber, amount) {
    return fetch(`${API_URL}/stations/${tankNumber}/refill`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount })
    });
}

export async function drainTank(tankNumber, amount) {
    const resp = await fetch(`${API_URL}/stations/${tankNumber}/drain`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount })
    });

    return resp.json();
}