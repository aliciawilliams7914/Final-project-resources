const movieWrapper = document.querySelector(".movies");
const nameWrapper = document.querySelector(".searchName");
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
  getMovies(searchTerm)
}

function renderMovies(movies) {
  console.log(movies)
  movieWrapper.innerHTML = movies.map((movie) => {
    return `<div class="movie">
        <img src="${movie.Poster}" alt="${movie.Title}">
        <h3>${movie.Title}</h3>
       <h4>${movie.Year}</h4>
       <button>learn More</button>
      </div>`
  
  }).join('')
}
