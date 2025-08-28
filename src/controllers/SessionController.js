const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

module.exports = {
    async createSession(req, res) {
        const { date, room, price, id_movies } = req.body;

        try {
            const newSession = await prisma.sessions.create({
                data: {
                    date:new Date(date),
                    room,
                    price:parseFloat(price),
                    id_movies:parseInt(id_movies),
                },
            });
            res.status(201).json(newSession);
        } catch (error) {
            console.log(error);
            res.status(500).json({ error: 'Failed to create session' });
        }
    },

    async getAllSessions(req, res) {
        try {
            const sessions = await prisma.sessions.findMany();
            res.status(200).json(sessions);
        } catch (error) {
            res.status(500).json({ error: 'Failed to retrieve sessions' });
        }
    },

    async getSessionById(req, res) {
        const { id } = req.params;

        try {
            const session = await prisma.sessions.findUnique({
                where: { id: parseInt(id) },
            });
            if (!session) {
                return res.status(404).json({ error: 'session not found' });
            }
            res.status(200).json(session);
        } catch (error) {
            res.status(500).json({ error: 'Failed to retrieve session' });
        }
    },

    async getSessionsByMovieId(req, res) {
        const { id_movies } = req.params;

        try {
            const session = await prisma.sessions.findMany({
                where: { id_movies: parseInt(id_movies) },
            });
            if (!session) {
                return res.status(404).json({ error: 'session not found' });
            }
            res.status(200).json(session);
        } catch (error) {
            res.status(500).json({ error: 'Failed to retrieve session' });
        }
    },

    async updateSession(req, res) {
        const { id } = req.params;
        const { date, room, price, id_movies } = req.body;

        try {
            const updateSession = await prisma.session.update({
                where: { id: parseInt(id) },
                data: {
                    date:new Date(date),
                    room,
                    price,
                    id_movies,
                },
            });
            res.status(200).json(updateSession);
        } catch (error) {
            res.status(500).json({ error: 'Failed to update session' });
        }
    },

    async deleteSession(req, res) {
        const { id } = req.params;

        try {
            await prisma.sessions.delete({
                where: { id: parseInt(id) },
            });
            res.status(204).send();
        } catch (error) {
            res.status(500).json({ error: 'Failed to delete session' });
        }
    }
}