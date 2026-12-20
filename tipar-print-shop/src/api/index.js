const BASE_URL = "http://localhost:3001";

async function request(path, { method = "GET", body } = {}) {
  let res;
  try {
    res = await fetch(BASE_URL + path, {
      method,
      headers: body ? { "Content-Type": "application/json" } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error("Нет связи с сервером, проверьте запущен ли он");
  }
  if (!res.ok) throw new Error(`Ошибка сервера: ${res.status}`);
  return method === "DELETE" ? null : res.json();
}

function createResource(name) {
  return {
    getAll: () => request(`/${name}`),
    getOne: (id) => request(`/${name}/${id}`),
    create: (data) => request(`/${name}`, { method: "POST", body: data }),
    update: (id, data) =>
      request(`/${name}/${id}`, { method: "PATCH", body: data }),
    remove: (id) => request(`/${name}/${id}`, { method: "DELETE" }),
  };
}

export const api = {
  products: createResource("products"),
  categories: createResource("categories"),
  orders: createResource("orders"),
  users: {
    ...createResource("users"),
    findByLogin: (login) =>
      request(`/users?login=${encodeURIComponent(login)}`),
  },
};
