import express from 'express';
import cors from 'cors';
import DramaDash from './api/DramaDash.js';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

let dd = null;

async function initDramaDash() {
    if (!dd) {
        dd = await new DramaDash().init();
    }
    return dd;
}

app.get('/', (req, res) => {
    res.json({
        message: 'DramaK!ta API - Backend for Drama Streaming',
        version: '1.0.0',
        endpoints: {
            home: '/api/home',
            drama: '/api/drama/:id',
            search: '/api/search?q=query',
            episode: '/api/episode/:dramaId/:episodeNumber',
            tabs: '/api/tabs/:tabId'
        }
    });
});

app.get('/api/home', async (req, res) => {
    try {
        const dramaDash = await initDramaDash();
        const data = await dramaDash.getHome();
        res.json(data);
    } catch (error) {
        res.status(500).json({ 
            status: 500, 
            error: 'Failed to fetch home data',
            message: error.message 
        });
    }
});

app.get('/api/tabs/:tabId', async (req, res) => {
    try {
        const { tabId } = req.params;
        const dramaDash = await initDramaDash();
        const data = await dramaDash.getTabs(parseInt(tabId));
        res.json(data);
    } catch (error) {
        res.status(500).json({ 
            status: 500, 
            error: 'Failed to fetch tab data',
            message: error.message 
        });
    }
});

app.get('/api/drama/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const dramaDash = await initDramaDash();
        const data = await dramaDash.getDrama(parseInt(id));
        res.json(data);
    } catch (error) {
        res.status(500).json({ 
            status: 500, 
            error: 'Failed to fetch drama details',
            message: error.message 
        });
    }
});

app.get('/api/search', async (req, res) => {
    try {
        const { q } = req.query;
        if (!q) {
            return res.status(400).json({ 
                status: 400, 
                error: 'Query parameter "q" is required' 
            });
        }
        const dramaDash = await initDramaDash();
        const data = await dramaDash.searchDrama(q);
        res.json(data);
    } catch (error) {
        res.status(500).json({ 
            status: 500, 
            error: 'Failed to search drama',
            message: error.message 
        });
    }
});

app.get('/api/episode/:dramaId/:episodeNumber', async (req, res) => {
    try {
        const { dramaId, episodeNumber } = req.params;
        const dramaDash = await initDramaDash();
        const data = await dramaDash.getEpisode(parseInt(dramaId), parseInt(episodeNumber));
        res.json(data);
    } catch (error) {
        res.status(500).json({ 
            status: 500, 
            error: 'Failed to fetch episode data',
            message: error.message 
        });
    }
});

app.use((req, res) => {
    res.status(404).json({ 
        status: 404, 
        error: 'Endpoint not found' 
    });
});

if (process.env.NODE_ENV !== 'production') {
    app.listen(PORT, '0.0.0.0', () => {
        console.log(`🚀 DramaK!ta API running on http://0.0.0.0:${PORT}`);
    });
}

export default app;
