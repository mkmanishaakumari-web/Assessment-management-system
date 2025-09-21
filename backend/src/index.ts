import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import authRoutes from './auth';
import { generatePdfForSession } from './generateReport';

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use('/auth', authRoutes);
app.use('/reports', express.static('reports'));


app.post('/generate-report', async (req, res) => {
  try {
    const { session_id } = req.body;
    if (!session_id) return res.status(400).json({ error: 'session_id required' });
    const out = await generatePdfForSession(session_id);
    res.json({ success: true, path: out });
  } catch (e: any) {
    console.error(e);
    res.status(500).json({ error: e.message });
  }
});

const port = Number(process.env.PORT || 4000);
app.listen(port, () => console.log('Backend listening on', port));
