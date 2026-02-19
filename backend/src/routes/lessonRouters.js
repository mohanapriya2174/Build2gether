const express = require("express");
const router = express.Router();
const { getStudentLessons } = require("../controllers/lessonController");

router.get("/student/:studentId", getStudentLessons);

module.exports = router;
