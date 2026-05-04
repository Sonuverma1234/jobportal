const express = require("express");
const { body, validationResult } = require("express-validator");

const authController = require("../controllers/auth");
const User = require("../models/user");

const router = express.Router();

// REGISTER
router.post(
  "/register",
  [
    body("name").trim().notEmpty(),
    body("email")
      .isEmail()
      .custom(async (value) => {
        const user = await User.findOne({ email: value });
        if (user) {
          throw new Error("User already exists");
        }
      })
      .normalizeEmail(),

    body("password").isLength({ min: 6, max: 12 }),
    body("age").isInt({ min: 18, max: 60 }),

    body("mobile").custom((value) => {
      const pattern = /^[1-9]{1}[0-9]{9}$/;
      if (!pattern.test(value)) {
        throw new Error("Invalid mobile number");
      }
      return true;
    }),
  ],
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(422).json({ errors: errors.array() });
    }
    next();
  },
  authController.signup
);

// LOGIN
router.post(
  "/login",
  [
    body("email").isEmail().normalizeEmail(),
    body("password").isLength({ min: 6, max: 12 }),
  ],
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(422).json({ errors: errors.array() });
    }
    next();
  },
  authController.login
);

module.exports = router;