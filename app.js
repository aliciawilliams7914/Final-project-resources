const movieWrapper = document.querySelector("#moviesGrid");
const resultsName = document.querySelector("#resultsName");
const searchForm = document.querySelector("#searchForm");
const searchInput = document.querySelector("#searchInput");
const sortSelect = document.querySelector("#sortSelect");

const OMDB_API_URL = "https://www.omdbapi.com/";
const OMDB_API_KEY = "b9e2239";

let currentMovies = [];

async function getMovies(searchTerm) {
  const term = searchTerm.trim();

  if (!term) {
    return;
  }

  resultsName.textContent = term;
  movieWrapper.innerHTML =
    '<div class="movie-card__poster-placeholder">Loading movies...</div>';

  try {
    const url = new URL(OMDB_API_URL);
    url.searchParams.set("s", term);
    url.searchParams.set("apikey", OMDB_API_KEY);

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Movie request failed (${response.status})`);
    }

    const data = await response.json();

    if (data.Response === "False") {
      currentMovies = [];
      movieWrapper.innerHTML =
        '<div class="movie-card__poster-placeholder">No movies found</div>';
      return;
      
    }

    currentMovies = data.Search ?? [];
    renderMovies(currentMovies);
  } catch (error) {
    console.error(error);
    currentMovies = [];
    movieWrapper.innerHTML =
      '<div class="movie-card__poster-placeholder">Unable to load movies</div>';
  }
}

function renderMovies(movies) {
  if (sortSelect.value === "a-z") {
    movies = [...movies].sort((a, b) => a.Title.localeCompare(b.Title));
  } else if (sortSelect.value === "z-a") {
    movies = [...movies].sort((a, b) => b.Title.localeCompare(a.Title));
  } else if (sortSelect.value === "newest") {
    movies = [...movies].sort((a, b) => Number(b.Year) - Number(a.Year));
  } else if (sortSelect.value === "oldest") {
    movies = [...movies].sort((a, b) => Number(a.Year) - Number(b.Year));
  }

  movieWrapper.innerHTML = movies
    .map((movie) => {
      const poster =
        movie.Poster && movie.Poster !== "N/A"
          ? `<img class="movie-card__img" src="${movie.Poster}" alt="${movie.Title} poster" />`
          : '<div class="movie-card__poster-placeholder">Movie Poster<br />Not Available</div>';

      return `
        <article class="movie-card">
          ${poster}
          <h2 class="movie-card__title">${movie.Title}</h2>
          <p class="movie-card__year">${movie.Year}</p>
        </article>
      `;
    })
    .join("");
}

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  getMovies(searchInput.value);
});

sortSelect.addEventListener("change", () => {
  renderMovies(currentMovies);
});

getMovies("Avengers");
