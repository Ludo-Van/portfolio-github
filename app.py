import requests
import json
from flask import Flask, render_template

app = Flask(__name__)

# Ludo-van
GITHUB_USERNAME = "Ludo-Van"

def get_github_repos():
    """
    Cette fonction récupère tous tes projets publics depuis GitHub
    """
    url = f"https://api.github.com/users/{GITHUB_USERNAME}/repos"
    print(f"🔍 URL utilisée : {url}")
    
    try:
        # On fait une requête à l'API GitHub
        print("📡 Envoi de la requête à GitHub...")
        response = requests.get(url)
        print(f"✅ Réponse reçue - Code: {response.status_code}")
        
        # Si la requête réussit
        if response.status_code == 200:
            repos = response.json()
            print(f"📦 Nombre de repositories trouvés: {len(repos)}")
            
            # On filtre et organise les informations importantes
            portfolio_data = []
            for repo in repos:
                project = {
                    'name': repo['name'],
                    'description': repo['description'] or 'Pas de description',
                    'url': repo['html_url'],
                    'language': repo['language'] or 'Non spécifié',
                    'stars': repo['stargazers_count'],
                    'forks': repo['forks_count'],
                    'created_at': repo['created_at'],
                    'updated_at': repo['updated_at']
                }
                portfolio_data.append(project)
            
            print(f"💾 Sauvegarde de {len(portfolio_data)} projets...")
            # Sauvegarder dans un fichier JSON
            with open('data/projects.json', 'w', encoding='utf-8') as f:
                json.dump(portfolio_data, f, indent=2, ensure_ascii=False)
            print("✅ Fichier projects.json créé avec succès!")
            
            return portfolio_data
        else:
            print(f"❌ Erreur HTTP: {response.status_code}")
            return []
    
    except Exception as e:
        print(f"❌ Erreur lors de la récupération: {e}")
        import traceback
        traceback.print_exc()
        return []

@app.route('/')
def index():
    """
    cette fonction affiche la page d'accueil du portfolio
    """
    projects =  get_github_repos()

    #Calculer les statistiques
    stats = {
        'total_projects': len(projects),
        'total_stars': sum(p['stars'] for p in projects),
        'total_forks': sum(p['forks'] for p in projects),
        'languages': {}
    }

    # compter les languages
    for project in projects:
        lang = project['language']
        if lang != 'Non spécifié':
            stats['languages'][lang] =  stats['languages'].get(lang, 0) +1

    #Trier les langues par nombre de projects
    stats['languages'] = dict(sorted(stats['languages'].items(), key=lambda x: x[1], reverse=True))

    return render_template('index.html', projects=projects, stats=stats)

if __name__ == '__main__':
    print("Démarage du serveur...")
    print("Récupération des projets Github...")
    app.run(debug=True, port=5000)
