import express from 'express';
import { db, agents, executions, transactions } from '../db/schema.js';
import { eq, and, sum } from 'drizzle-orm';
import { authMiddleware, creatorOnly } from '../middleware/auth.js';

const router = express.Router();

router.use(authMiddleware, creatorOnly);

router.get('/agents', async (req, res) => {
    try {
        const myAgents = await db.select().from(agents).where(eq(agents.creatorId, req.user.id));
        res.json(myAgents);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.get('/analytics/:agentId', async (req, res) => {
    try {
        const agentExecutions = await db.select()
            .from(executions)
            .where(eq(executions.agentId, req.params.agentId));

        res.json({
            totalRuns: agentExecutions.length,
            successRate: agentExecutions.filter(e => e.status === 'success').length / agentExecutions.length,
            avgDuration: agentExecutions.reduce((acc, e) => acc + (e.duration || 0), 0) / agentExecutions.length
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.get('/revenue', async (req, res) => {
    try {
        const earnings = await db.select()
            .from(transactions)
            .where(eq(transactions.creatorId, req.user.id));

        const totalRevenue = earnings.reduce((acc, t) => acc + parseFloat(t.creatorEarnings || 0), 0);

        const myAgents = await db.select().from(agents).where(eq(agents.creatorId, req.user.id));
        const totalRuns = myAgents.reduce((acc, a) => acc + (a.runs || 0), 0);
        const avgRating = myAgents.reduce((acc, a) => acc + parseFloat(a.rating || 0), 0) / myAgents.length;

        res.json({
            totalRevenue,
            earnings,
            stats: {
                revenue: totalRevenue,
                runs: totalRuns,
                rating: avgRating || 0
            }
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;
