import express from 'express';
import { db, executions, agents } from '../db/schema.js';
import { eq } from 'drizzle-orm';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

router.post('/:agentId', authMiddleware, async (req, res) => {
    try {
        const { agentId } = req.params;
        const { inputs } = req.body;

        const [agent] = await db.select().from(agents).where(eq(agents.id, agentId)).limit(1);
        if (!agent) {
            return res.status(404).json({ message: 'Agent not found' });
        }

        const startTime = Date.now();

        const [execution] = await db.insert(executions).values({
            agentId,
            userId: req.user.id,
            inputs,
            status: 'running'
        }).returning();

        const output = await simulateExecution(agent, inputs);
        const duration = Date.now() - startTime;

        await db.update(executions)
            .set({
                output,
                status: 'success',
                duration
            })
            .where(eq(executions.id, execution.id));

        await db.update(agents)
            .set({ runs: agent.runs + 1 })
            .where(eq(agents.id, agentId));

        res.json({ output, duration, executionId: execution.id });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.get('/', authMiddleware, async (req, res) => {
    try {
        const history = await db.select().from(executions).where(eq(executions.userId, req.user.id));
        res.json(history);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.get('/:id', authMiddleware, async (req, res) => {
    try {
        const [execution] = await db.select().from(executions).where(eq(executions.id, req.params.id)).limit(1);
        if (!execution) {
            return res.status(404).json({ message: 'Execution not found' });
        }
        res.json(execution);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

async function simulateExecution(agent, inputs) {
    await new Promise(resolve => setTimeout(resolve, 1000));

    return {
        success: true,
        processedInputs: inputs,
        result: "Execution completed successfully",
        metadata: {
            agentName: agent.name,
            version: agent.version
        }
    };
}

export default router;
