const container = document.getElementById("characters");
const searchInput = document.getElementById("searchInput");

const modal = document.getElementById("modal");
const closeModal = document.getElementById("closeModal");

async function fetchApi(name = "") {
  const url = name
    ? `https://rickandmortyapi.com/api/character/?name=${name}`
    : `https://rickandmortyapi.com/api/character`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    showCharacters(data.results);
  } catch (error) {
    container.innerHTML = "<p>Personagem não encontrado</p>";
  }
}

function showCharacters(characters) {
  container.innerHTML = "";

  characters.forEach((character) => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <img src="${character.image}">
      <div class="card-body">
        <h3>${character.name}</h3>
        <p class="status">${character.status} - ${character.species}</p>
      </div>
    `;

    card.addEventListener("click", () => openModal(character));

    container.appendChild(card);
  });
}

function openModal(character) {
  document.getElementById("modalImage").src = character.image;
  document.getElementById("modalName").textContent = character.name;

  document.getElementById("modalStatus").textContent =
    "Status: " + character.status;

  document.getElementById("modalSpecies").textContent =
    "Species: " + character.species;

  document.getElementById("modalGender").textContent =
    "Gender: " + character.gender;

  document.getElementById("modalOrigin").textContent =
    "Origin: " + character.origin.name;

  document.getElementById("modalEpisodes").textContent =
    "Episodes: " + character.episode.length;

  modal.style.display = "flex";
}

closeModal.onclick = () => {
  modal.style.display = "none";
};

window.onclick = (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
};

searchInput.addEventListener("keyup", (e) => {
  fetchApi(e.target.value);
});

fetchApi();
