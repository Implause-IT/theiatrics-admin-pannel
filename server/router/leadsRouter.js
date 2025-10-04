const express = require("express");
const { getLeads, addLeads } = require("../controller/leads");

const { authenticateToken } = require("../utils/authMiddleware");
const router = express.Router();

router.get(`/leads/:id`, getLeads);
router.post(`/add`, addLeads);

module.exports = router;
