const { body, validationResult } = require("express-validator");

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      message: "Error de validación",
      errors: errors.array(),
    });
  }
  next();
};

exports.validateLogin = [
  body("email").isEmail().withMessage("Email inválido").normalizeEmail(),
  body("password").notEmpty().withMessage("La contraseña es requerida"),
  handleValidationErrors,
];

exports.validateRegister = [
  body("email").isEmail().withMessage("Email inválido").normalizeEmail(),
  body("password")
    .isLength({ min: 6 })
    .withMessage("La contraseña debe tener al menos 6 caracteres"),
  body("firstName").notEmpty().withMessage("El nombre es requerido").trim(),
  body("lastName").notEmpty().withMessage("El apellido es requerido").trim(),
  body("dni").notEmpty().withMessage("El DNI es requerido").trim(),
  handleValidationErrors,
];

exports.validateEmployee = [
  body("firstName").notEmpty().withMessage("El nombre es requerido").trim(),
  body("lastName").notEmpty().withMessage("El apellido es requerido").trim(),
  body("email").isEmail().withMessage("Email inválido").normalizeEmail(),
  body("dni").notEmpty().withMessage("El DNI es requerido").trim(),
  handleValidationErrors,
];

exports.validateCustomer = [
  body("firstName").notEmpty().withMessage("El nombre es requerido").trim(),
  body("lastName").notEmpty().withMessage("El apellido es requerido").trim(),
  body("dni").notEmpty().withMessage("El DNI es requerido").trim(),
  handleValidationErrors,
];

exports.validateComplex = [
  body("title").notEmpty().withMessage("El título es requerido").trim(),
  handleValidationErrors,
];
