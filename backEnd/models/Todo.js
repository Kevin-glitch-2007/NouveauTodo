const mongoose = require('mongoose')

const TodoSchema = new mongoose.Schema({
  // ↑ Définit la structure d'une tâche
  
  text: {
    type: String,           // ← Type de données
    required: [true, 'Le texte est requis'],  // ← Validation
    trim: true              // ← Enlève les espaces inutiles
  },
  
  completed: {
    type: Boolean,
    default: false          // ← Valeur par défaut
  }
}, {
  timestamps: true          // ← Ajoute createdAt et updatedAt automatiquement
})

module.exports = mongoose.model('Todo', TodoSchema)
// ↑ 'Todo' est le nom du modèle (collection 'todos' dans MongoDB)