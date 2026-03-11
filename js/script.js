const global = {
  currentPage: window.location.pathname,
};

// display popular movies
async function displayMovies() {
  const { results } = await fetchApi("./movie/popular");
  results.forEach((movie) => {
    const div = document.createElement("div");
    div.classList.add("card");
    div.innerHTML = `
        <a href="movie-details.html?id=${movie.id}">
          ${
            movie.poster_path
              ? `<img class="card-img-top"
              alt="Show Title" src="https://image.tmdb.org/t/p/w500/${movie.poster_path}">`
              : `<img
              src="images/no-image.jpg"
              class="card-img-top"
              alt="Show Title"
            />`
          }
        </a>
        <div class="card-body">
          <h5 class="card-title">${movie.title}</h5>
          <p class="card-text">
            <small class="text-muted">Release: ${movie.release_date}</small>
          </p>
        </div>
    `;
    document.querySelector("#popular-movies").appendChild(div);
  });
}

// display popular tv shows
async function displayShow() {
  const { results } = await fetchApi("./tv/popular");
  console.log(results);
  results.forEach((show) => {
    const div = document.createElement("div");
    div.classList.add("card");
    div.innerHTML = `
        <a href="tv-details.html?id=${show.id}">
          ${
            show.poster_path
              ? `<img class="card-img-top"
              alt="Show Title" src="https://image.tmdb.org/t/p/w500/${show.poster_path}">`
              : `<img
              src="images/no-image.jpg"
              class="card-img-top"
              alt="Show Title"
            />`
          }
        </a>
        <div class="card-body">
          <h5 class="card-title">${show.name}</h5>
          <p class="card-text">
            <small class="text-muted">Release: ${show.first_air_date}</small>
          </p>
        </div>
    `;
    document.querySelector("#popular-shows").appendChild(div);
  });
}
async function displayMovieDetails() {
  const movieId = window.location.search.split("=")[1];
  const movie = await fetchApi(`movie/${movieId}`);

  // backdrop overlay
  displayBackgroundImage("movie", movie.backdrop_path);
  const div = document.createElement("div");
  div.innerHTML = `
  <div class="details-top">
          <div>
            ${
              movie.poster_path
                ? `<img
              src="https://image.tmdb.org/t/p/w500/${movie.poster_path}"
              class="card-img-top"
              alt="Movie Title"
            />`
                : '<img src="images/no-image.jpg" class="card-img-top" alt="Movie Title" />'
            }
          </div>
          <div>
            <h2>${movie.original_title}</h2>
            <p>
              <i class="fas fa-star text-primary"></i>
              8 / 10
            </p>
            <p class="text-muted">Release Date: ${movie.release_date}</p>
            <p>
              ${movie.overview}
            </p>
            <h5>Genres</h5>
            <ul class="list-group">
              ${movie.genres.map((genre) => `<li>${genre.name}<li>`).join("")}
            </ul>
            <a href="${movie.homepage}" target="_blank" class="btn">Visit Movie Homepage</a>
          </div>
        </div>
        <div class="details-bottom">
          <h2>Movie Info</h2>
          <ul>
            <li><span class="text-secondary">Budget:</span> $${movie.budget}</li>
            <li><span class="text-secondary">Revenue:</span> $${movie.revenue}</li>
            <li><span class="text-secondary">Runtime:</span> ${movie.runtime}</li>
            <li><span class="text-secondary">Status:</span> ${movie.release_date}</li>
          </ul>
          <h4>Production Companies</h4>
          <div class="list-group">${movie.production_companies.map((company) => `<span>${company.name}</span>`).join(", ")}</div>
        </div>
  `;
  document.querySelector("#movie-details").appendChild(div);
}

// display show Details
async function displayShowDetails() {
  const showId = window.location.search.split("=")[1];
  console.log(showId);
  const show = await fetchApi(`tv/${showId}`);

  console.log(show);
  displayBackgroundImage("show", show.backdrop_path);
  const div = document.createElement("div");
  div.innerHTML = `
  <div class="details-top">
          <div>
            ${
              show.poster_path
                ? `<img
              src="https://image.tmdb.org/t/p/w500/${show.poster_path}"
              class="card-img-top"
              alt="show Title"
            />`
                : '<img src="images/no-image.jpg" class="card-img-top" alt="show Title" />'
            }
          </div>
          <div>
            <h2>${show.name}</h2>
            <p>
              <i class="fas fa-star text-primary"></i>
              ${show.vote_average} / 10
            </p>
            <p class="text-muted">Release Date: ${show.first_air_date}</p>
            <p>
              ${show.overview}
            </p>
            <h5>Genres</h5>
            <ul class="list-group">
              ${show.genres.map((genre) => `<li>${genre.name}<li>`).join("")}
            </ul>
            <a href="${show.homepage}" target="_blank" class="btn">Visit show Homepage</a>
          </div>
        </div>
        <div class="details-bottom">
          <h2>show Info</h2>
          <ul>
            <li><span class="text-secondary">Budget:</span> $${show.budget}</li>
            <li><span class="text-secondary">Revenue:</span> $${show.revenue}</li>
            <li><span class="text-secondary">Runtime:</span> ${show.runtime}</li>
            <li><span class="text-secondary">Status:</span> ${show.release_date}</li>
          </ul>
          <h4>Production Companies</h4>
          <div class="list-group">${show.production_companies.map((company) => `<span>${company.name}</span>`).join(", ")}</div>
        </div>
  `;
  document.querySelector("#show-detail").appendChild(div);
}
async function fetchApi(endpoint) {
  const api_key = "f53a9ceaebd6950687ab2c612a33fe48";
  const url = "https://api.themoviedb.org/3/";
  showSpinner();
  const res = await fetch(`${url}${endpoint}?api_key=${api_key}`);
  const data = await res.json();
  hideSpinner();
  return data;
}
function addColor() {
  const links = document.querySelectorAll(".nav-link");
  links.forEach((link) => {
    if (link.getAttribute("href") === global.currentPage) {
      link.classList.add("active");
    }
  });
}

// spinner
function showSpinner() {
  document.querySelector(".spinner").classList.add("spiner");
}
function hideSpinner() {
  document.querySelector(".spinner").classList.remove("spinner");
}

function displayBackgroundImage(type, backgroundPath) {
  const overlay = document.createElement("div");
  overlay.style.backgroundImage = `url(https://image.tmdb.org/t/p/original/${backgroundPath})`;
  overlay.style.backroundSize = "cover";
  overlay.style.backgroundPosition = "center";
  overlay.style.backgroundRepeat = "no-repeat";
  overlay.style.height = "100vh";
  overlay.style.width = "100wh";
  overlay.style.position = "absolute";
  overlay.style.top = "0";
  overlay.style.left = "0";
  overlay.style.zIndex = "0";
  overlay.style.opacity = "0.1";

  if (type === "movie") {
    document.querySelector("#movie-details").appendChild(overlay);
  } else {
    document.querySelector("#show-detail").appendChild(overlay);
  }
}

function init() {
  switch (global.currentPage) {
    case "/":
    case "/index.html":
      displayMovies();
      break;
    case "/shows.html":
      displayShow();
      break;
    case "/movie-details.html":
      displayMovieDetails();
      break;
    case "/tv-details.html":
      displayShowDetails();
      break;
    case "/search.html":
      console.log("search");
      break;
  }
  addColor();
}
document.addEventListener("DOMContentLoaded", init);
