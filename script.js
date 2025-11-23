let cardContainer = document.querySelector(".card-container");
let searchInput = document.querySelector("#input-busca");
let data = [];

// Função para carregar os dados do JSON e renderizar todos os cards inicialmente
async function loadData() {
    let response = await fetch("data.json");
    data = await response.json();
    renderCards(data);
}

// Função principal de busca
function startSearch() {
    const searchTerm = searchInput.value.toLowerCase();
    const filteredData = data.filter(item => {
        const itemName = item.name.toLowerCase();
        const itemDescription = item.description.toLowerCase();
        return itemName.includes(searchTerm) || itemDescription.includes(searchTerm);
    });
    renderCards(filteredData);
}

function renderCards(datas) {
    // Limpa o container antes de renderizar novos cards
    cardContainer.innerHTML = "";

    for (let data of datas) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
        <h2>${data.name}</h2>
        <p>${data.year}</p>
        <p>${data.description}</p>
        <a href="${data.link}" target="_blank">Saiba mais</a>
        `
        cardContainer.appendChild(article);
    } 
}

// Carrega os dados quando o script é executado
loadData();