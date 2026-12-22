// Sends a request to the server and throws an error message if it fails
async function request(url, body, method) {
  let options = {};
  if (body) {
    options = { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) };
  } else if (method) {
    options = { method };
  }
  const res = await fetch(url, options);
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Request failed');
  return data;
}

const api = {
  start: (playerName, difficulty) => request('/api/games', { playerName, difficulty }),
  guess: (id, letter) => request(`/api/games/${id}/guesses`, { letter }),
  hint: (id) => request(`/api/games/${id}/hint`, {}),
  history: () => request('/api/history'),
  clearHistory: () => request('/api/history', null, 'DELETE'),
};

