import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.js';
import agentRoutes from './routes/agents.js';
import executionRoutes from './routes/execution.js';
import creatorRoutes from './routes/creator.js';
import purchaseRoutes from './routes/purchase.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/agents', agentRoutes);
app.use('/api/execute', executionRoutes);
app.use('/api/creator', creatorRoutes);
app.use('/api/purchase', purchaseRoutes);
app.use('/api/executions', executionRoutes);

app.get('/api/health', (req, res) => {
    res.json({ status: 'ok' });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
