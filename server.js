const express = require('express');
const path = require('path');
const app = express();

const PORT = process.env.PORT || 3000;

// Middleware pour parser le JSON (utile si on veut gérer la soumission du formulaire)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Servir les fichiers statiques depuis le dossier "public"
app.use(express.static(path.join(__dirname, 'public')));

// Route pour gérer la soumission du formulaire de contact
app.post('/api/contact', (req, res) => {
    const { name, email, message } = req.body;
    console.log(`Nouveau message de ${name} (${email}): ${message}`);
    // Ici, vous pourriez intégrer nodemailer pour envoyer un vrai email
    res.status(200).json({ success: true, message: 'Message envoyé avec succès !' });
});

// Toutes les autres routes redirigent vers l'index
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Serveur démarré sur http://localhost:${PORT}`);
    });
}

module.exports = app;
