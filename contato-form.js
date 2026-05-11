const form = document.getElementById("form-contato");

if (form) {
	form.addEventListener("submit", async (event) => {
		event.preventDefault();

		const nome = document.getElementById("nome").value.trim();
		const email = document.getElementById("email").value.trim();
		const mensagem = document.getElementById("mensagem").value.trim();

		if (nome === "" || email === "" || mensagem === "") {
			alert("Por favor, preencha todos os campos.");
			return;
		}

		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		if (!emailRegex.test(email)) {
			alert("Por favor, insira um e-mail válido.");
			return;
		}

		const response = await fetch("https://formspree.io/f/xdabbode", {
			method: "POST",
			body: JSON.stringify({ nome, email, mensagem }),
			headers: { "Content-Type": "application/json" },
		});

		if (response.ok) {
			alert("Mensagem enviada com sucesso!");
			form.reset();
		} else {
			alert("Erro ao enviar. Tente novamente mais tarde.");
		}
	});
}
