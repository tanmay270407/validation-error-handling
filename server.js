const express = require("express");
const { z } = require("zod");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Custom error class for predictable API errors
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
  }
}

// Request-body validation middleware using a Zod schema
const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);

  if (!result.success) {
    return next(
      new AppError(
        result.error.issues.map((issue) => issue.message).join(", "),
        400
      )
    );
  }

  req.body = result.data;
  next();
};

// Example schema: a user must have a valid name and email
const userSchema = z.object({
  name: z.string().trim().min(2, "Name must contain at least 2 characters"),
  email: z.string().email("Please provide a valid email address")
});

// Example route with schema validation
app.post("/api/users", validate(userSchema), (req, res) => {
  res.status(201).json({
    success: true,
    message: "User created successfully",
    user: req.body
  });
});

// A route to demonstrate a normal JSON response
app.get("/", (req, res) => {
  res.json({
    message: "Validation and Error Handling API is running"
  });
});

// 404 handler for unknown routes
app.use((req, res, next) => {
  next(new AppError("Route not found", 404));
});

// Central error-handling middleware (must have four parameters)
app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;

  res.status(statusCode).json({
    success: false,
    error: statusCode === 500
      ? "Internal server error"
      : err.message
  });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
