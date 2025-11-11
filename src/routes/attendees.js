const attendeeDashboard = require("../controllers/attendeesController.js");
const router = require("express").Router();
router.get("/:id/dashboard", attendeeDashboard);

module.exports = router;