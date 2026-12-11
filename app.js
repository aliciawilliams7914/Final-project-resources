const movieWrapper = document.querySelector("#moviesGrid");
const nameWrapper = document.querySelector(".searchName");
const searchForm = document.querySelector(".search-form");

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
renderMovies(data.Search) 
}



function onSearchChange(event) {
  const searchTerm = event.target.value
<<<<<<< HEAD
  getMovies(searchTerm)  
=======
  getMovies(searchTerm)
>>>>>>> d53279106100e473dce0eedda9a977cfb187fcf3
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
app.js