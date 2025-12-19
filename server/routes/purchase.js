import express from 'express';
import { db, userAgentAccess, agents, transactions } from '../db/schema.js';
import { eq, and } from 'drizzle-orm';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

router.use(authMiddleware);

router.post('/', async (req, res) => {
    try {
        const { agentId } = req.body;

        const [agent] = await db.select().from(agents).where(eq(agents.id, agentId)).limit(1);
        if (!agent) {
            return res.status(404).json({ message: 'Agent not found' });
        }

        const [access] = await db.insert(userAgentAccess).values({
            userId: req.user.id,
            agentId,
            accessType: 'purchased'
        }).returning();

        if (agent.price > 0) {
            const platformFee = parseFloat(agent.price) * (parseFloat(process.env.PLATFORM_FEE_PERCENT) / 100);
            const creatorEarnings = parseFloat(agent.price) - platformFee;

            await db.insert(transactions).values({
                buyerId: req.user.id,
                creatorId: agent.creatorId,
                agentId,
                amount: agent.price,
                platformFee,
                creatorEarnings,
                status: 'completed'
            });
        }

        res.json({ message: 'Purchase successful', access });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.get('/my-agents', async (req, res) => {
    try {
        const access = await db.select()
            .from(userAgentAccess)
            .where(eq(userAgentAccess.userId, req.user.id));

        const agentIds = access.map(a => a.agentId);

        if (agentIds.length === 0) {
            return res.json([]);
        }

        const myAgents = await db.select()
            .from(agents)
            .where(eq(agents.id, agentIds[0]));

        res.json(myAgents);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;
