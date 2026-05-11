function createNavBar() {
	const path = window.location.pathname;
	const currentPage = path.split("/").pop() || "index.html";
	const header = document.createElement("header");
	const isActive = (link) => (currentPage === link ? 'class="active"' : "");

	header.innerHTML = `
       <nav class="navbar">
            <div class="logo">Meu Portfólio</div>
            <ul class="menu" id="nav-list">
                <li><a href="index.html" ${isActive("index.html")}>Sobre Mim</a></li>
                <li><a href="formacao.html" ${isActive("formacao.html")}>Formação</a></li>
                <li><a href="portfolio.html" ${isActive("portfolio.html")}>Portfólio</a></li>
                <li><a href="contato.html" ${isActive("contato.html")}>Contato</a></li>
                <li><button id="theme-toggle" class="theme-btn">🌓</button></li>
            </ul>
        </nav>
    `;

	// Insere o header no início do body
	document.body.prepend(header);

	const themeBtn = document.getElementById("theme-toggle");
	themeBtn.addEventListener("click", () => {
		const isDark = document.documentElement.getAttribute("data-theme") === "dark";
		const newTheme = isDark ? "light" : "dark";

		document.documentElement.setAttribute("data-theme", newTheme);
		localStorage.setItem("tema", newTheme);
	});
}

// Executa a função ao carregar a página
createNavBar();
