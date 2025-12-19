import express from 'express';
import { db, agents, reviews } from '../db/schema.js';
import { eq, ilike, and, gte, lte, desc, asc } from 'drizzle-orm';
import { authMiddleware, creatorOnly } from '../middleware/auth.js';

const router = express.Router();

router.get('/', async (req, res) => {
    try {
        const { search, category, minPrice, maxPrice, minRating, sortBy } = req.query;

        let query = db.select().from(agents).where(eq(agents.status, 'active'));

        const conditions = [eq(agents.status, 'active')];

        if (search) {
            conditions.push(ilike(agents.name, `%${search}%`));
        }

        if (category) {
            conditions.push(eq(agents.category, category));
        }

        if (minPrice) {
            conditions.push(gte(agents.price, minPrice));
        }

        if (maxPrice) {
            conditions.push(lte(agents.price, maxPrice));
        }

        if (minRating) {
            conditions.push(gte(agents.rating, minRating));
        }

        query = query.where(and(...conditions));

        const sortOptions = {
            popular: desc(agents.runs),
            rating: desc(agents.rating),
            newest: desc(agents.createdAt),
            price_low: asc(agents.price),
            price_high: desc(agents.price)
        };

        if (sortBy && sortOptions[sortBy]) {
            query = query.orderBy(sortOptions[sortBy]);
        }

        const results = await query;
        res.json(results);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.get('/:id', async (req, res) => {
    try {
        const [agent] = await db.select().from(agents).where(eq(agents.id, req.params.id)).limit(1);
        if (!agent) {
            return res.status(404).json({ message: 'Agent not found' });
        }
        res.json(agent);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.post('/', authMiddleware, creatorOnly, async (req, res) => {
    try {
        const [agent] = await db.insert(agents).values({
            ...req.body,
            creatorId: req.user.id
        }).returning();
        res.json(agent);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.put('/:id', authMiddleware, creatorOnly, async (req, res) => {
    try {
        const [agent] = await db.update(agents)
            .set(req.body)
            .where(and(eq(agents.id, req.params.id), eq(agents.creatorId, req.user.id)))
            .returning();
        res.json(agent);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.delete('/:id', authMiddleware, creatorOnly, async (req, res) => {
    try {
        await db.delete(agents)
            .where(and(eq(agents.id, req.params.id), eq(agents.creatorId, req.user.id)));
        res.json({ message: 'Agent deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.get('/:id/reviews', async (req, res) => {
    try {
        const agentReviews = await db.select().from(reviews).where(eq(reviews.agentId, req.params.id));
        res.json(agentReviews);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.post('/:id/reviews', authMiddleware, async (req, res) => {
    try {
        const [review] = await db.insert(reviews).values({
            agentId: req.params.id,
            userId: req.user.id,
            ...req.body
        }).returning();
        res.json(review);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;
