const container = document.getElementById("characters");
const input = document.getElementById("searchInput");

async function fetchCharacters(name = "") {
  const url = name
    ? `https://rickandmortyapi.com/api/character/?name=${name}`
    : `https://rickandmortyapi.com/api/character`;

  const response = await fetch(url);
  const data = await response.json();

  renderCharacters(data.results);
}

function renderCharacters(characters) {
  container.innerHTML = "";

  characters.forEach((character) => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <img src="${character.image}" />
      <div class="card-body">
        <h3>${character.name}</h3>
        <p class="status">${character.status} - ${character.species}</p>
      </div>
    `;

    container.appendChild(card);
  });
}

input.addEventListener("keyup", (e) => {
  fetchCharacters(e.target.value);
});

fetchCharacters();
