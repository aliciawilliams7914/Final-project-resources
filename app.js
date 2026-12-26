const movieWrapper = document.querySelector("#moviesGrid");
const nameWrapper = document.querySelector(".searchName");
const searchForm = document.querySelector(".search-form");
const sortSelect = document.querySelector("#sort");
let currentMovies = []

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
})
console.log(movieWrapper)

async function getMovies(searchTerm) {
  nameWrapper.innerHTML = `${searchTerm}`;
  const promise = await fetch(
  `https://www.omdbapi.com/?s=${searchTerm}&apikey=b9e2239`
 
  );


const data = await promise.json();
currentMovies = data.Search.slice (0, 10)
renderMovies(currentMovies) 
}



function onSearchChange(event) {
  const searchTerm = event.target.value
  getMovies(searchTerm)
}




function renderMovies(movies) {
  console.log(movies)
  movieWrapper.innerHTML = movies.map((movie) => {
    return `<div class="movie-card">
      <img class="movie-card__img" src="${movie.Poster}" alt="${movie.Title}">
      <h3 class="movie-card__title">${movie.Title}</h3>
       <h4 class="movie-card__year">${movie.Year}</h4>
       <button class="learn-more-btn">Learn More</button>
      </div>`
  
  }).join('')
}

sortSelect.addEventListener('change', (event) => {
  sortMovies(event.target.value);

});

function sortMovies(sortType) {
 const sortBy = sortType
 const sorted = [...currentMovies];

 if (sortBy === "A_TO_Z") {
  sorted.sort((a, b) => a.Title.localeCompare(b.Title));
 }else if (sortType === "Z_TO_A") {
  sorted.sort((a, b) => b.Title.localeCompare(a.Title));
 
 
} else if (sortBy === "NEWEST") {
  sorted.sort((a, b) => parseInt(b.Year) - parseInt(a.Year));
} else if (sortBy === "OLDEST") {
  sorted.sort((a, b) => parseInt(a.Year) - parseInt(b.Year));
}
renderMovies(sorted)
}
app.js