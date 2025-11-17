import { useState } from "react";
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import authService from "../appwrite/auth";
import { login as authlogin } from "../store/authSlice";
import { Button, Logo, Input } from "./index";
import { useDispatch } from "react-redux";
import { useForm } from "react-hook-form";

function Login() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [error, setError] = useState("");
  const { register, handleSubmit } = useForm();

  const login = async (data) => {
    setError("");
    try {
      const session = await authService.login(data);
      if (session) {
        const userData = await authService.getCurrentUser();
        if (userData) dispatch(authlogin(userData));
        navigate("/");
      }
    } catch (error) {
      console.log("error in login form ", error);
      setError(error.message || "Something went wrong");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 p-4">
      <div className="w-full max-w-md bg-white bg-opacity-5 backdrop-blur-lg rounded-2xl p-8 shadow-2xl">
        <div className="flex justify-center mb-6">
          <Logo width={100} />
        </div>
        <h2 className="text-2xl font-bold text-center text-white mb-2">
          Sign in to your account
        </h2>
        <p className="text-center text-gray-400 text-sm mb-6">
          Don't have an account?&nbsp;
          <Link
            to="/signup"
            className="text-purple-400 hover:text-purple-300 transition-colors"
          >
            Sign up
          </Link>
        </p>
        {error && <p className="text-red-400 text-center mb-4">{error}</p>}
        <form onSubmit={handleSubmit(login)} className="space-y-5">
          <Input
            type="email"
            label="Email: "
            placeholder="enter email here"
            {...register("email", {
              required: true,
              validate: {
                matchPattern: (value) =>
                  /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/.test(value) ||
                  "email must be in valid format",
              },
            })}
          />
          <Input
            label="Password: "
            type="password"
            placeholder="type your password"
            {...register("password", { required: true })}
          />
          <Button
            type="submit"
            className="w-full bg-gradient-to-r from-purple-600 to-purple-700 text-white"
          >
            Login
          </Button>
        </form>
      </div>
    </div>
  );
}

export default Login;
