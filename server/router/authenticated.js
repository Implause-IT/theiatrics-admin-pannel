const express = require("express");
const { authenticateToken } = require("../utils/authMiddleware");
const { getAdmin } = require("../controller/authenticate");
const router = express.Router();

router.get("/admin", authenticateToken, getAdmin);

module.exports = router;
