import React from "react";
import { Login as LoginComponent } from "../components/index";

function Login() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 py-12 flex items-center justify-center">
      <LoginComponent />
    </div>
  );
}

export default Login;
