const db = require("../config/db");

// Get lessons for a specific student
exports.getStudentLessons = (req, res) => {
  const studentId = req.params.studentId;

  const query = `
    SELECT l.id, l.title, l.description, l.video_url, lp.status
    FROM lessons l
    LEFT JOIN lesson_progress lp
      ON l.id = lp.lesson_id AND lp.student_id = ?
  `;

  db.query(query, [studentId], (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};
