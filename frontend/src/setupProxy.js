// Sends /api requests from the dev server to the backend. This replaces the
// "proxy" field in package.json, which stops react-scripts 5 from starting
// with "options.allowedHosts[0] should be a non-empty string".
const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = (app) => {
  app.use(
    '/api',
    createProxyMiddleware({
      target: process.env.API_URL || 'http://localhost:4000',
      changeOrigin: true,
    }),
  );
};
