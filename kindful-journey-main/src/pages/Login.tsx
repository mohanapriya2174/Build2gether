import { useState } from "react";
import { useNavigate } from "react-router-dom";

interface AuthPageProps {
  onLogin: (role: "student" | "teacher" | "parent") => void;
}

const AuthPage = ({ onLogin }: AuthPageProps) => {
  const [isRegister, setIsRegister] = useState(false); // toggle form
  const navigate = useNavigate();

  // Login state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Registration state
  const [name, setName] = useState("");
  const [role, setRole] = useState<"student" | "teacher" | "parent">("student");
  const [parentId, setParentId] = useState<number | null>(null);
  const [teacherId, setTeacherId] = useState<number | null>(null);

  // --------- LOGIN HANDLER ---------
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        onLogin(data.role);
        navigate("/"); // go to dashboard
      } else {
        alert(data.error);
      }
    } catch (err) {
      console.error(err);
      alert("Login failed");
    }
  };

  // --------- REGISTER HANDLER ---------
  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          password,
          role,
          parentId,
          teacherId,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        alert("Registration successful! Please login.");
        setIsRegister(false); // go back to login
        setEmail("");
        setPassword("");
      } else {
        alert(data.error || "Registration failed");
      }
    } catch (err) {
      console.error(err);
      alert("Registration failed");
    }
  };

  return (
    <div className="flex items-center justify-center h-screen">
      {!isRegister ? (
        <form
          onSubmit={handleLogin}
          className="p-8 bg-card rounded shadow-lg w-full max-w-sm"
        >
          <h2 className="mb-4 text-xl font-bold">Login</h2>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="block w-full mb-2 p-2 border rounded"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="block w-full mb-4 p-2 border rounded"
          />
          <button
            type="submit"
            className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
          >
            Login
          </button>
          <p className="mt-4 text-center text-sm">
            Don't have an account?{" "}
            <button
              type="button"
              onClick={() => setIsRegister(true)}
              className="text-blue-500 underline"
            >
              Register
            </button>
          </p>
        </form>
      ) : (
        <form
          onSubmit={handleRegister}
          className="p-8 bg-card rounded shadow-lg w-full max-w-sm"
        >
          <h2 className="mb-4 text-xl font-bold">Register</h2>
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="block w-full mb-2 p-2 border rounded"
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="block w-full mb-2 p-2 border rounded"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="block w-full mb-2 p-2 border rounded"
          />
          <select
            value={role}
            onChange={(e) =>
              setRole(e.target.value as "student" | "teacher" | "parent")
            }
            className="block w-full mb-2 p-2 border rounded"
          >
            <option value="student">Student</option>
            <option value="teacher">Teacher</option>
            <option value="parent">Parent</option>
          </select>

          {role === "student" && (
            <>
              <input
                type="number"
                placeholder="Parent ID"
                value={parentId || ""}
                onChange={(e) => setParentId(Number(e.target.value))}
                className="block w-full mb-2 p-2 border rounded"
              />
              <input
                type="number"
                placeholder="Teacher ID"
                value={teacherId || ""}
                onChange={(e) => setTeacherId(Number(e.target.value))}
                className="block w-full mb-2 p-2 border rounded"
              />
            </>
          )}

          <button
            type="submit"
            className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600"
          >
            Register
          </button>
          <p className="mt-4 text-center text-sm">
            Already have an account?{" "}
            <button
              type="button"
              onClick={() => setIsRegister(false)}
              className="text-blue-500 underline"
            >
              Login
            </button>
          </p>
        </form>
      )}
    </div>
  );
};

export default AuthPage;
