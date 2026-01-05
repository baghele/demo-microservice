export default function handler(req, res) {
  const { operation, a, b } = req.query;

  if (!operation || !a || !b) {
    return res.status(400).json({
      error: "Missing parameters",
      required: ["operation", "a", "b"],
      example: "/api/math?operation=add&a=10&b=5"
    });
  }

  const numA = parseFloat(a);
  const numB = parseFloat(b);

  if (isNaN(numA) || isNaN(numB)) {
    return res.status(400).json({ error: "a and b must be numbers" });
  }

  let result;
  switch (operation.toLowerCase()) {
    case "add":
      result = numA + numB;
      break;
    case "subtract":
      result = numA - numB;
      break;
    case "multiply":
      result = numA * numB;
      break;
    case "divide":
      if (numB === 0) return res.status(400).json({ error: "Cannot divide by zero" });
      result = numA / numB;
      break;
    default:
      return res.status(400).json({ error: "Invalid operation. Use: add, subtract, multiply, divide" });
  }

  res.status(200).json({
    operation,
    a: numA,
    b: numB,
    result,
    timestamp: new Date().toISOString()
  });
}
