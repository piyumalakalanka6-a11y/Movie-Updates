// TELLER: Me file eka edit karala aluth movies danna puluwan.
// ID eka wadi karala aluth object ekak 'movies' array ekata ekathu karanna.
// Example:
// {
//     id: 7,
//     title: "Aluth Movie Eka",
//     year: 2024,
//     ...
// }

const movies = [
    {
        id: 1,
        title: "Midnight Chase",
        year: 2024,
        genre: "Action",
        rating: 8.5,
        image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=1000&auto=format&fit=crop",
        description: "A high-octane thriller where a rogue detective races against time to save the city from a midnight catastrophe."
    },
    {
        id: 2,
        title: "The Lost Kingdom",
        year: 2023,
        genre: "Fantasy",
        rating: 9.1,
        image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1000&auto=format&fit=crop",
        description: "An epic journey into a forgotten world where magic still exists and dragons roam the skies."
    },
    {
        id: 3,
        title: "Cyber Horizon",
        year: 2025,
        genre: "Sci-Fi",
        rating: 8.8,
        image: "https://images.unsplash.com/photo-1535295972055-1c762f4483e5?q=80&w=1000&auto=format&fit=crop",
        description: "In a future dominated by AI, one human fights to keep the spark of humanity alive."
    },
    {
        id: 4,
        title: "Silent Echoes",
        year: 2024,
        genre: "Horror",
        rating: 7.9,
        image: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?q=80&w=1000&auto=format&fit=crop",
        description: "A family moves into a quiet house, only to realize the silence screams louder than words."
    },
    {
        id: 5,
        title: "Velocity",
        year: 2024,
        genre: "Action",
        rating: 8.2,
        image: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?q=80&w=1000&auto=format&fit=crop",
        description: "Underground racing meets international espionage in this fast-paced adrenaline stick."
    },
    {
        id: 6,
        title: "Deep Blue",
        year: 2023,
        genre: "Documentary",
        rating: 9.5,
        image: "https://images.unsplash.com/photo-1582967788606-a171f1080ca8?q=80&w=1000&auto=format&fit=crop",
        description: "Explore the uncharted depths of the ocean and the mysterious creatures that dwell within."
    }
];

// Export for usage if using modules, but for simple HTML import we usually just let it handle global scope or return it.
// We'll keep it simple for a non-build setup.
window.movieData = movies;
