export default function handler(req, res) {
  if (req.method === "POST") {
    const data = req.body || {};
    res.status(200).json({
      message: "echo received",
      echoed_data: data,
      timestamp: new Date().toISOString()
    });
  } else if (req.method === "GET") {
    res.status(200).json({ message: "Send a POST request with JSON data to echo it back" });
  } else {
    res.status(405).json({ error: "Method not allowed" });
  }
}
