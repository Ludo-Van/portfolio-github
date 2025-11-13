// Attendre que la page soit chargée
document.addEventListener('DOMContentLoaded', function() {
    
    // Récupérer tous les éléments
    const searchInput = document.getElementById('search-input');
    const languageFilter = document.getElementById('language-filter');
    const sortSelect = document.getElementById('sort-select');
    const projectsGrid = document.getElementById('projects-grid');
    const projectCards = document.querySelectorAll('.project-card');
    const projectCount = document.getElementById('project-count');
    const noResults = document.getElementById('no-results');
    const themeToggle = document.getElementById('theme-toggle');
    
    // 1. FILTRE PAR LANGAGE - Remplir le menu déroulant
    const languages = new Set();
    projectCards.forEach(card => {
        const lang = card.dataset.language;
        if (lang && lang !== 'Non spécifié') {
            languages.add(lang);
        }
    });
    
    // Ajouter les langages dans le menu
    languages.forEach(lang => {
        const option = document.createElement('option');
        option.value = lang;
        option.textContent = lang;
        languageFilter.appendChild(option);
    });
    
    // 2. FONCTION POUR FILTRER ET AFFICHER LES PROJETS
    function filterAndDisplayProjects() {
        const searchTerm = searchInput.value.toLowerCase();
        const selectedLanguage = languageFilter.value;
        
        let visibleCount = 0;
        
        projectCards.forEach(card => {
            const name = card.dataset.name;
            const description = card.dataset.description;
            const language = card.dataset.language;
            
            // Vérifier si le projet correspond aux critères
            const matchesSearch = name.includes(searchTerm) || description.includes(searchTerm);
            const matchesLanguage = selectedLanguage === 'all' || language === selectedLanguage;
            
            // Afficher ou cacher la carte
            if (matchesSearch && matchesLanguage) {
                card.style.display = 'flex';
                visibleCount++;
            } else {
                card.style.display = 'none';
            }
        });
        
        // Mettre à jour le compteur
        projectCount.textContent = visibleCount;
        
        // Afficher le message si aucun résultat
        if (visibleCount === 0) {
            noResults.style.display = 'block';
        } else {
            noResults.style.display = 'none';
        }
    }
    
    // 3. TRI DES PROJETS
    function sortProjects() {
        const sortBy = sortSelect.value;
        const cardsArray = Array.from(projectCards);
        
        cardsArray.sort((a, b) => {
            if (sortBy === 'name') {
                return a.dataset.name.localeCompare(b.dataset.name);
            } else if (sortBy === 'stars') {
                return parseInt(b.dataset.stars) - parseInt(a.dataset.stars);
            } else if (sortBy === 'forks') {
                return parseInt(b.dataset.forks) - parseInt(a.dataset.forks);
            }
        });
        
        // Réorganiser les cartes dans le DOM
        cardsArray.forEach(card => projectsGrid.appendChild(card));
    }
    
    // 4. MODE SOMBRE / CLAIR
    function toggleTheme() {
        document.body.classList.toggle('dark-mode');
        
        // Changer le texte du bouton
        if (document.body.classList.contains('dark-mode')) {
            themeToggle.textContent = '☀️ Mode Clair';
            localStorage.setItem('theme', 'dark');
        } else {
            themeToggle.textContent = '🌙 Mode Sombre';
            localStorage.setItem('theme', 'light');
        }
    }
    
    // Charger le thème sauvegardé
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        themeToggle.textContent = '☀️ Mode Clair';
    }
    
    // 5. ÉVÉNEMENTS - Écouter les actions de l'utilisateur
    searchInput.addEventListener('input', filterAndDisplayProjects);
    languageFilter.addEventListener('change', filterAndDisplayProjects);
    sortSelect.addEventListener('change', sortProjects);
    themeToggle.addEventListener('click', toggleTheme);
    
    console.log('✅ Portfolio JavaScript chargé avec succès!');
});