// Wait until DOM is fully loaded
document.addEventListener("DOMContentLoaded", () => {
  const movieContainer = document.getElementById("movie-container");

  // Sample movie data (can be replaced later with API data)
  const movies = [
    {
      title: "Inception",
      year: 2010,
      rating: 8.8,
      poster: "https://via.placeholder.com/200x300?text=Inception"
    },
    {
      title: "Interstellar",
      year: 2014,
      rating: 8.6,
      poster: "https://via.placeholder.com/200x300?text=Interstellar"
    },
    {
      title: "The Dark Knight",
      year: 2008,
      rating: 9.0,
      poster: "https://via.placeholder.com/200x300?text=Dark+Knight"
    }
  ];

  // Function to create a movie card
  function createMovieCard(movie) {
    const card = document.createElement("div");
    card.classList.add("movie-card");

    card.innerHTML = `
      <img src="${movie.poster}" alt="${movie.title}">
      <h3>${movie.title}</h3>
      <p>Year: ${movie.year}</p>
      <p>⭐ Rating: ${movie.rating}</p>
      <button class="like-btn">❤️ Like</button>
    `;

    // Like button functionality
    const likeBtn = card.querySelector(".like-btn");
    likeBtn.addEventListener("click", () => {
      likeBtn.classList.toggle("liked");
      likeBtn.textContent = likeBtn.classList.contains("liked")
        ? "💖 Liked"
        : "❤️ Like";
    });

    return card;
  }

  // Render all movies
  function renderMovies() {
    movieContainer.innerHTML = "";
    movies.forEach(movie => {
      const movieCard = createMovieCard(movie);
      movieContainer.appendChild(movieCard);
    });
  }

  // Initial render
  renderMovies();
});
