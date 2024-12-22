import { useState } from 'react';
import './App.css';

function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setName] = useState("");
  const [message, setMessage] = useState(""); // For displaying messages

  const toggleAuthMode = () => {
    setIsLogin(!isLogin);
    setEmail("");
    setPassword("");
    setName("");
    setMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const url = isLogin ? "http://localhost:5000/login" : "http://localhost:5000/signup";
    const payload = isLogin
      ? { email, password }
      : { username, email, password };

    console.log("Payload sent to backend:", payload);
    try {
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      if (response.ok && data.redirectUrl) {
        window.location.href = data.redirectUrl; // Redirect to the provided URL
      } else {
        throw new Error(data.error || "Something went wrong");
      }
    } catch (err) {
      console.error(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-800 to-slate-900">
      <nav className="bg-slate-900/80 backdrop-blur-sm border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <span className="text-2xl font-bold text-white font-roboto">📚 BookByte</span>
            </div>
            <div className="text-2l font-bold text-white font-roboto">
              <a href="/">Home</a>
            </div>
          </div>
        </div>
      </nav>

      <div className="p-8">
        <div className="max-w-lg mx-auto bg-slate-800 rounded-xl shadow-2xl p-10 border border-slate-700">
          <h1 className="text-4xl font-bold mb-8 text-white font-roboto">
            {isLogin ? "Welcome Back" : "Create an Account"}
          </h1>

          {message && (
            <p className={`text-center font-bold ${message.startsWith("Error") ? "text-red-500" : "text-green-500"}`}>
              {message}
            </p>
          )}

          <form className="space-y-6" onSubmit={handleSubmit}>
            {!isLogin && (
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                className="w-full p-4 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-400"
                value={username}
                onChange={(e) => setName(e.target.value)}
              />
            )}

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              className="w-full p-4 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-400"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              className="w-full p-4 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-400"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-6 rounded-lg transition duration-200 shadow-lg"
            >
              {isLogin ? "Log In" : "Sign Up"}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-slate-300">
              {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
              <span
                className="text-blue-500 hover:underline cursor-pointer"
                onClick={toggleAuthMode}
              >
                {isLogin ? "Sign Up" : "Log In"}
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Auth;
