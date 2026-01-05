export default function handler(req, res) {
  res.status(200).json({
    service: "microservice-vercel",
    version: "1.0.0",
    endpoints: [
      "GET /api/health",
      "GET /api/users",
      "POST /api/users",
      "POST /api/echo",
      "GET /api/info"
    ],
    runtime: "Node.js 18.x",
    environment: process.env.NODE_ENV || "production",
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
}
