# Movie API Challenge

## Description

This project is a practice assignment covering Python, MongoDB, and modern JavaScript (ES6). The goal is to implement a simple Movie API backend, perform basic MongoDB operations, and review essential ES6 features.

## Objectives

### Part A – Backend (Python)

Implement pagination for a movie collection.

Tasks include:

* Retrieve movies using page-based pagination.
* Return paginated data with metadata.
* Understand the limitations of offset-based pagination when data changes.

### Part B – MongoDB

Practice basic CRUD operations:

* Insert a movie.
* Retrieve all movies.
* Retrieve movies by genre.
* Filter movies by rating.
* Update a movie.
* Delete a movie.
* Count documents.
* Sort movies by rating (bonus).

### Part C – ES6 Review (JavaScript)

Review modern JavaScript features by:

* Adding a new movie using the spread operator.
* Filtering movies using an arrow function.
* Displaying movie information using template literals.

## Technologies

* Python 3
* MongoDB
* JavaScript (ES6)

## Project Structure

```text
movie-api-challenge/
│
├── backend.py
├── mongodb_queries.js
├── es6_review.js
└── README.md
```

## Example Movie Data

```python
movies = [
    {"id": 1, "title": "Interstellar", "genre": "Sci-Fi", "year": 2014, "rating": 8.7},
    {"id": 2, "title": "Inception", "genre": "Sci-Fi", "year": 2010, "rating": 8.8},
    {"id": 3, "title": "The Batman", "genre": "Action", "year": 2022, "rating": 7.9},
    {"id": 4, "title": "Titanic", "genre": "Drama", "year": 1997, "rating": 7.8},
    {"id": 5, "title": "Oppenheimer", "genre": "Biography", "year": 2023, "rating": 8.5},
]
```

## Learning Outcomes

After completing this project, you should be able to:

* Implement pagination in Python.
* Return paginated API responses with metadata.
* Understand the drawbacks of simple offset-based pagination.
* Perform MongoDB CRUD operations.
* Use MongoDB filtering, updating, deleting, counting, and sorting.
* Apply ES6 features including:

  * `const` and `let`
  * Spread operator (`...`)
  * Arrow functions
  * Template literals

## Author
  
Holberton School – Movie API Challenge