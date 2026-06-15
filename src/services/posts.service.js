const API_URL = "https://jsonplaceholder.typicode.com/posts";

async function handleResponse(response, errorMessage) {
  if (!response.ok) {
    throw new Error(errorMessage);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

export async function obtenerPosts() {
  const response = await fetch(API_URL);
  return handleResponse(response, "No se pudieron obtener los posts.");
}

export async function obtenerPostPorId(id) {
  const response = await fetch(`${API_URL}/${id}`);
  return handleResponse(response, "No se pudo obtener el detalle del post.");
}

export async function crearPost(post) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json; charset=UTF-8"
    },
    body: JSON.stringify(post)
  });

  return handleResponse(response, "No se pudo crear el post.");
}

export async function editarPost(id, post) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json; charset=UTF-8"
    },
    body: JSON.stringify(post)
  });

  return handleResponse(response, "No se pudo editar el post.");
}

export async function eliminarPost(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE"
  });

  await handleResponse(response, "No se pudo eliminar el post.");
  return true;
}