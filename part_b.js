// 1
db.movies.insertOne({
    id: 6,
    title: "Avatar",
    genre: "Sci-Fi",
    year: 2009,
    rating: 7.8
});

// 2
db.movies.find();

// 3
db.movies.find({
    genre: "Sci-Fi"
});

// 4
db.movies.find({
    rating: {
        $gte: 8
    }
});

// 5
db.movies.updateOne(
    { id: 3 },
    {
        $set: {
            rating: 8.3
        }
    }
);

// 6
db.movies.deleteOne({
    id: 4
});

// 7
db.movies.countDocuments();

// 8
db.movies.find().sort({
    rating: -1
});
