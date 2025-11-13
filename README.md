# 🎨 Mon Portfolio GitHub

Portfolio web dynamique qui récupère et affiche automatiquement tous mes projets depuis GitHub.

## ✨ Fonctionnalités

- 🔄 **Récupération automatique** des projets via l'API GitHub
- 🔎 **Recherche en temps réel** par nom ou description
- 📝 **Filtrage par langage** de programmation
- ⭐ **Tri dynamique** (nom, étoiles, forks)
- 🌙 **Mode sombre/clair** avec sauvegarde des préférences
- 📊 **Statistiques détaillées** (projets, étoiles, forks, langages)
- 📅 **Dates de mise à jour** pour chaque projet
- 🔗 **Liens sociaux** (GitHub, LinkedIn, Email)
- 📱 **Design responsive** (mobile, tablette, desktop)

## 🛠️ Technologies utilisées

- **Backend** : Python 3, Flask
- **Frontend** : HTML5, CSS3, JavaScript
- **API** : GitHub REST API
- **Bibliothèques** : requests, flask

## 🚀 Installation et lancement

### Prérequis
- Python 3.x installé
- Un compte GitHub

### Étapes

1. **Cloner le repository**
   ```bash
   git clone https://github.com/Ludo-Van/portfolio-github.git
   cd portfolio-github
Créer un environnement virtuel
python -m venv venv
Activer l'environnement virtuel
Windows :
venv\Scripts\activate
Mac/Linux :
source venv/bin/activate
Installer les dépendances
pip install -r requirements.txt
Modifier le nom d'utilisateur GitHub
Ouvrir app.py
Modifier la ligne 8 : GITHUB_USERNAME = "Ton-Username"
Lancer l'application
python app.py
Ouvrir dans le navigateur
Aller sur : http://localhost:5000
📁 Structure du projet
portfolio-github/
├── static/
│   ├── style.css          # Styles CSS
│   └── script.js          # JavaScript interactif
├── templates/
│   └── index.html         # Template HTML
├── data/
│   └── projects.json      # Données GitHub (auto-généré)
├── app.py                 # Application Flask
├── requirements.txt       # Dépendances Python
├── .gitignore            # Fichiers à ignorer
└── README.md             # Documentation
🎨 Captures d'écran
Portfolio (Ajoute une capture d'écran de ton portfolio ici)
🌐 Déploiement
Ce projet peut être déployé sur :
Render.com
PythonAnywhere
Railway.app
Heroku
👨‍💻 Auteur
Ludovic Van Craeyenest
GitHub : @Ludo-Van
LinkedIn : [Ton profil LinkedIn]
📄 Licence
Ce projet est libre d'utilisation pour un usage personnel.
🙏 Remerciements
Projet développé avec passion pour présenter mes réalisations en développement web !