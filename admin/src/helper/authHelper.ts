export function isLoggedIn() {
  const token = localStorage.getItem("token");
  if (token) return true;
  return false;
}

export function getToken() {
  return localStorage.getItem("token");
}

export async function checkAuthentication() {
  const response = await fetch(`${import.meta.env.VITE_BASE_URL}/admin`, {
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
  });
  return response.ok;
}
