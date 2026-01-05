export default function handler(req, res) {
  res.status(200).json({
    service: "microservice-vercel",
    status: "UP",
    timestamp: new Date().toISOString()
  });
}
