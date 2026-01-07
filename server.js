const express = require("express");
const fs = require("fs");
const crypto = require("crypto");
const nodemailer = require("nodemailer");

const app = express();
app.use(express.json());
app.use(express.static("public"));

const USERS_FILE = "users.json";
if (!fs.existsSync(USERS_FILE)) fs.writeFileSync(USERS_FILE, "[]");

// CONFIG EMAIL (exemple Gmail)
const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: "TON_EMAIL@gmail.com",
        pass: "MOT_DE_PASSE_APPLICATION"
    }
});

// INSCRIPTION
app.post("/register", (req, res) => {
    const { email, password } = req.body;
    const users = JSON.parse(fs.readFileSync(USERS_FILE));

    if (users.find(u => u.email === email)) {
        return res.status(400).send("Email déjà utilisé");
    }

    const token = crypto.randomBytes(32).toString("hex");

    users.push({
        email,
        password,
        verified: false,
        token
    });

    fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));

    const link = `http://localhost:3000/verify/${token}`;

    transporter.sendMail({
        to: email,
        subject: "Validation de ton compte",
        html: `
            <h2>Validation de compte</h2>
            <p>Clique sur ce lien :</p>
            <a href="${link}">${link}</a>
        `
    });

    res.send("Mail envoyé");
});

// VALIDATION EMAIL
app.get("/verify/:token", (req, res) => {
    const users = JSON.parse(fs.readFileSync(USERS_FILE));
    const user = users.find(u => u.token === req.params.token);

    if (!user) return res.send("Lien invalide");

    user.verified = true;
    user.token = null;
    fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));

    res.send("Compte validé. Tu peux revenir te connecter.");
});

// CONNEXION
app.post("/login", (req, res) => {
    const { email, password } = req.body;
    const users = JSON.parse(fs.readFileSync(USERS_FILE));

    const user = users.find(u => u.email === email && u.password === password);

    if (!user) return res.status(401).send("Erreur");
    if (!user.verified) return res.status(403).send("Compte non validé");

    res.send("Connexion OK");
});

app.listen(3000, () => {
    console.log("Serveur lancé sur http://localhost:3000");
});

const seedbox = require('./seedbox');

seedbox.connect();

// exemple : envoyer un fichier
seedbox.upload("local/test.txt", "/home/USER/files/test.txt");

// exemple : récupérer un fichier
seedbox.download("/home/USER/files/film.txt", "local/film.txt");
