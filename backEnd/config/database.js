const mongoose = require('mongoose')
// ↑ Import de Mongoose (bibliothèque pour MongoDB)

const connectDB = async () => {
  // ↑ Fonction asynchrone qui établit la connexion
  
  try {
    await mongoose.connect('mongodb://127.0.0.1:27017/todoDB')
    // ↑ 'mongodb://127.0.0.1' → adresse du serveur MongoDB (ton ordinateur)
    // ↑ ':27017' → port par défaut de MongoDB
    // ↑ '/todoDB' → nom de la base de données
    
    console.log('✅ MongoDB connecté')
  } catch (error) {
    console.error('❌ Erreur:', error)
    process.exit(1)  // Stop le serveur si connexion échoue
  }
}

module.exports = connectDB
// ↑ Exporte la fonction pour l'utiliser dans server.js