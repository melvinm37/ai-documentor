// Router Service - Routes documentation requests to agents
const express = require('express');
const app = express();

app.use(express.json());

// Health check
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'ai-documentor-router',
    timestamp: new Date().toISOString()
  });
});

// Route documentation requests
app.post('/route', (req, res) => {
  const { plane, type, content } = req.body;

  console.log(`[router] Routing documentation request: plane=${plane}, type=${type}`);

  // Route to appropriate agent based on plane
  const agents = {
    suite: 'http://documentation_agent:3000/suite',
    app: 'http://documentation_agent:3000/app',
    modules: 'http://documentation_agent:3000/modules',
    features: 'http://documentation_agent:3000/features',
    pages: 'http://documentation_agent:3000/pages'
  };

  const targetAgent = agents[plane] || agents.pages;

  res.json({
    status: 'routed',
    plane,
    type,
    targetAgent,
    message: `Documentation request routed to ${plane} agent`
  });
});

// Get available planes
app.get('/planes', (req, res) => {
  res.json({
    planes: ['suite', 'app', 'modules', 'features', 'pages'],
    message: 'Available documentation planes'
  });
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`[router] AI Documentor Router listening on port ${port}`);
  console.log(`[router] Planes: suite, app, modules, features, pages`);
});
