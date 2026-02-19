const db = require("../config/db");
const bcrypt = require("bcryptjs");

// ====================== LOGIN ======================
exports.loginUser = (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "Please provide email and password" });
  }

  db.query("SELECT * FROM users WHERE email = ?", [email], (err, results) => {
    if (err) return res.status(500).json({ error: err });
    if (results.length === 0)
      return res.status(400).json({ error: "User not found" });

    const user = results[0];
    const isMatch = bcrypt.compareSync(password, user.password);
    if (!isMatch) return res.status(400).json({ error: "Incorrect password" });

    res.json({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    });
  });
};

// ====================== REGISTER ======================
exports.registerUser = (req, res) => {
  const { name, email, password, role, parentId, teacherId } = req.body;

  // Validate required fields
  if (!name || !email || !password || !role) {
    return res.status(400).json({ error: "Please fill all required fields" });
  }

  // Hash password
  const hashedPassword = bcrypt.hashSync(password, 10);

  // Insert user into users table
  db.query(
    "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)",
    [name, email, hashedPassword, role],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });

      const userId = result.insertId;

      // If student, add mapping to parent & teacher
      if (role === "student") {
        db.query(
          "INSERT INTO student_mapping (student_id, parent_id, teacher_id) VALUES (?, ?, ?)",
          [userId, parentId || null, teacherId || null],
          (err2) => {
            if (err2) return res.status(500).json({ error: err2 });
            return res.json({ message: "Student registered successfully" });
          },
        );
      } else {
        return res.json({ message: `${role} registered successfully` });
      }
    },
  );
};
