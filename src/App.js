import { useState } from "react";
import Login from "./components/Login";
import Register from "./components/Register";

function App() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      {isLogin ? <Login /> : <Register />}

      <button
        className="mt-4 text-blue-500"
        onClick={() => setIsLogin(!isLogin)}
      >
        {isLogin ? "Go to Register" : "Go to Login"}
      </button>
    </div>
  );
}

export default App;