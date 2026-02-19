const db = require("./config/db"); // your db config
const bcrypt = require("bcryptjs");

async function seed() {
  try {
    // 1️⃣ Clear existing tables
    await new Promise((resolve, reject) =>
      db.query("DELETE FROM student_mapping", (err) =>
        err ? reject(err) : resolve(),
      ),
    );
    await new Promise((resolve, reject) =>
      db.query("DELETE FROM users", (err) => (err ? reject(err) : resolve())),
    );

    console.log("Existing users and mappings cleared.");

    // 2️⃣ Users with plain passwords
    const users = [
      {
        name: "Kumar Sir",
        email: "kumar@school.com",
        password: "kumar123",
        role: "teacher",
      },
      {
        name: "Meena",
        email: "meena@gmail.com",
        password: "meena123",
        role: "parent",
      },
      {
        name: "Lakshmi",
        email: "lakshmi@gmail.com",
        password: "lakshmi123",
        role: "parent",
      },
      {
        name: "Anu",
        email: "anu@student.com",
        password: "anu123",
        role: "student",
      },
      {
        name: "Ravi",
        email: "ravi@student.com",
        password: "ravi123",
        role: "student",
      },
      {
        name: "Divya",
        email: "divya@student.com",
        password: "divya123",
        role: "student",
      },
    ];

    // 3️⃣ Insert users with hashed passwords
    const userIdMap = {}; // email -> id
    for (const u of users) {
      const hashedPassword = bcrypt.hashSync(u.password, 10);
      const result = await new Promise((resolve, reject) =>
        db.query(
          "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)",
          [u.name, u.email, hashedPassword, u.role],
          (err, result) => (err ? reject(err) : resolve(result)),
        ),
      );
      userIdMap[u.email] = result.insertId;
    }

    console.log("Users inserted with hashed passwords.");

    // 4️⃣ Insert student mappings
    const mappings = [
      {
        studentEmail: "anu@student.com",
        parentEmail: "meena@gmail.com",
        teacherEmail: "kumar@school.com",
      },
      {
        studentEmail: "ravi@student.com",
        parentEmail: "meena@gmail.com",
        teacherEmail: "kumar@school.com",
      },
      {
        studentEmail: "divya@student.com",
        parentEmail: "lakshmi@gmail.com",
        teacherEmail: "kumar@school.com",
      },
    ];

    for (const m of mappings) {
      await new Promise((resolve, reject) =>
        db.query(
          "INSERT INTO student_mapping (student_id, parent_id, teacher_id) VALUES (?, ?, ?)",
          [
            userIdMap[m.studentEmail],
            userIdMap[m.parentEmail],
            userIdMap[m.teacherEmail],
          ],
          (err) => (err ? reject(err) : resolve()),
        ),
      );
    }

    console.log("Student mappings inserted successfully.");
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seed();
