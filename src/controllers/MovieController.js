const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

module.exports = {
    async createMovie(req, res) {
        const { title, genre, duration} = req.body;

        try {
            const newMovie = await prisma.movies.create({
                data: {
                    title,
                    genre,
                    duration:parseInt(duration),
                },
            });
            res.status(201).json(newMovie);
        } catch (error) {
            console.log(error);
            res.status(500).json({ error: 'Failed to create movie' });
        }
    },

    async getAllMovies(req, res) {
        try {
            const movies = await prisma.movies.findMany();
            res.status(200).json(movies);
        } catch (error) {
            res.status(500).json({ error: 'Failed to retrieve movies' });
        }
    },

    async getMovieById(req, res) {
        const { id } = req.params;

        try {
            const movie = await prisma.movies.findUnique({
                where: { id: parseInt(id) },
            });
            if (!movie) {
                return res.status(404).json({ error: 'Movie not found' });
            }
            res.status(200).json(movie);
        } catch (error) {
            res.status(500).json({ error: 'Failed to retrieve movie' });
        }
    },

    async updateMovie(req, res) {
        const { id } = req.params;
        const { title, genre, duration} = req.body;

        try {
            const updateMovie = await prisma.movies.update({
                where: { id: parseInt(id) },
                data: {
                    title,
                    genre,
                    duration: parseInt(duration),
                },
            });
            res.status(200).json(updateMovie);
        } catch (error) {
            res.status(500).json({ error: 'Failed to update movie' });
        }
    },

    async deleteMovie(req, res) {
        const { id } = req.params;

        try {
            await prisma.movies.delete({
                where: { id: parseInt(id) },
            });
            res.status(204).send();
        } catch (error) {
            res.status(500).json({ error: 'Failed to delete movie' });
        }
    }
}