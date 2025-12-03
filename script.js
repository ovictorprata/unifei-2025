/* script.js */
document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Lógica do Tema Escuro (Mantido) ---
    const toggleButton = document.createElement('button');
    toggleButton.id = 'theme-toggle';
    toggleButton.textContent = 'Alternar Tema';
    document.body.appendChild(toggleButton);

    toggleButton.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        // ... (lógica visual do botão) ...
    });

    // --- 2. Highlight Menu (Mantido) ---
    const currentPath = window.location.pathname.split("/").pop();
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        if(link.getAttribute('href') === currentPath || (currentPath === '' && link.getAttribute('href') === 'index.html')) {
            link.style.borderBottom = "2px solid #d9534f";
        }
    });

    // --- 3. SISTEMA DE BUSCA FUNCIONAL ---
    
    // "Banco de Dados" do conteúdo do site
    const siteContent = [
        {
            title: "Home / Equipe",
            url: "index.html",
            keywords: "home inicio equipe alunos patrini victor christiano introdução fotos gifs"
        },
        {
            title: "Exp 1: Constante de Planck",
            url: "planck.html",
            keywords: "planck led diodo difração luz fisica moderna constante h comprimento de onda"
        },
        {
            title: "Exp 2: Pêndulo Simples",
            url: "pendulo.html",
            keywords: "pendulo gravidade tracker oscilação periodo mhs movimento harmonico simples video"
        }
    ];

    const searchInput = document.getElementById('search-input');
    const searchResults = document.getElementById('search-results');

    if(searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            searchResults.innerHTML = ''; // Limpa resultados anteriores

            if (query.length < 2) {
                searchResults.style.display = 'none';
                return;
            }

            // Filtra o conteúdo
            const results = siteContent.filter(item => 
                item.keywords.includes(query) || item.title.toLowerCase().includes(query)
            );

            if (results.length > 0) {
                searchResults.style.display = 'block';
                results.forEach(item => {
                    const div = document.createElement('div');
                    div.className = 'result-item';
                    div.innerHTML = `
                        <a href="${item.url}">${item.title}</a>
                        <small>Encontrado em: ${item.url}</small>
                    `;
                    searchResults.appendChild(div);
                });
            } else {
                searchResults.style.display = 'block';
                searchResults.innerHTML = '<div class="result-item"><small>Nenhum resultado encontrado.</small></div>';
            }
        });

        // Fechar a busca se clicar fora
        document.addEventListener('click', (e) => {
            if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
                searchResults.style.display = 'none';
            }
        });
    }
});