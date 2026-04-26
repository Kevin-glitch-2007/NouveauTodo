const API_BASE_URL = 'http://localhost:5000/todos'
// ↑ Une seule variable pour l'URL (facile à changer)

export const todoService = {
  // GET tous les todos
  getAll: async () => {
    const response = await fetch(API_BASE_URL)
    // ↑ Appel réseau vers le backend
    return response.json()
    // ↑ Transforme la réponse en objet JavaScript
  },
  
  // POST créer un todo
  create: async (text) => {
    const response = await fetch(API_BASE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, completed: false })
    })
    return response.json()
  }
}