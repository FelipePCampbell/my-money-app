import _ from "lodash";

export default function errorHandler(err, req, res, next) {
  // Pega erro de ObjectId inválido (CastError)
  if (err.name === "CastError") {
    return res.status(400).json({
      error: "Ivalid ID format",
    });
  }

  // Pega erro de validação do Mongoose
  if (err.name === "validationError") {
    const errors = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ errors });
  }

  // Pega erro genérico
  console.error(err);

  return res.status(500).json({
    error: "Internal server error",
  });
}
