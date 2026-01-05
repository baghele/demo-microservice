export default function handler(req, res) {
  if (req.method === "GET") {
    res.status(200).json([
      { id: 1, name: "Alice", email: "alice@example.com" },
      { id: 2, name: "Bob", email: "bob@example.com" },
      { id: 3, name: "Charlie", email: "charlie@example.com" }
    ]);
  } else if (req.method === "POST") {
    const { name, email } = req.body;
    if (!name || !email) {
      return res.status(400).json({ error: "name and email required" });
    }
    res.status(201).json({
      id: Math.floor(Math.random() * 10000),
      name,
      email,
      created_at: new Date().toISOString()
    });
  } else {
    res.status(405).json({ error: "Method not allowed" });
  }
}
