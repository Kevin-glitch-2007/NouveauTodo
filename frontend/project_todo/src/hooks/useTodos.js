import { useState, useEffect, useCallback } from 'react'
import { todoService } from '../api/todo.service'

// 📌 Un Hook personnalisé = une fonction qui commence par "use"
export const useTodos = () => {
  // 🔹 État local du hook
  const [todos, setTodos] = useState([])      // ← Liste des tâches
  const [loading, setLoading] = useState(true) // ← État de chargement
  const [error, setError] = useState(null)     // ← Messages d'erreur

  // 🔹 Fonction pour charger les données (useCallback = optimisée)
  const loadTodos = useCallback(async () => {
    try {
      setLoading(true)
      const data = await todoService.getAll()  // ← Appelle l'API
      setTodos(data)                            // ← Met à jour l'état
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])  // ← Dépendances vides = fonction stable

  // 🔹 Fonction pour ajouter un todo
  const addTodo = async (text) => {
    const newTodo = await todoService.create(text)
    setTodos(prev => [newTodo, ...prev])  // ← Ajoute en début de liste
    // ↑ prev = l'ancien state, ...prev = spread operator
  }

  // 🔹 Fonction pour modifier un todo
  const updateTodo = async (id, updates) => {
    const updated = await todoService.update(id, updates)
    setTodos(prev => 
      prev.map(todo => todo._id === id ? updated : todo)
      // ↑ Si l'ID correspond, remplace, sinon garde l'original
    )
  }

  // 🔹 Fonction pour supprimer un todo
  const deleteTodo = async (id) => {
    await todoService.delete(id)
    setTodos(prev => prev.filter(todo => todo._id !== id))
    // ↑ filter = garde tous les todos sauf celui supprimé
  }

  // 🔹 Chargement automatique au montage du composant
  useEffect(() => {
    loadTodos()
  }, [loadTodos])

  // 🔹 Retourne tout ce dont les composants ont besoin
  return {
    todos,      // ← Les données
    loading,    // ← État de chargement
    error,      // ← Erreur éventuelle
    addTodo,    // ← Fonctions
    updateTodo,
    deleteTodo
  }
}