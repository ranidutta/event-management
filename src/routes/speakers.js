const speakerAttendeesss = require("../controllers/speakersController.js");

const router = require("express").Router();
router.get("/:id/attendees", speakerAttendeesss);

module.exports = router;