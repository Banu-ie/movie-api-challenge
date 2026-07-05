const movies = [
    { title: "Interstellar", year: 2014, rating: 8.7 },
    { title: "Inception", year: 2010, rating: 8.8 }
];

const newMovie = {
    title: "Titanic",
    year: 1997,
    rating: 7.8
};

const updatedMovies = [...movies, newMovie];

const highRatedMovies = updatedMovies.filter(
    movie => movie.rating >= 8
);

updatedMovies.forEach(movie => {
    console.log(`${movie.title} (${movie.year}) - Rating: ${movie.rating}`);
});
