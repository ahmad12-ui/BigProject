import { useState } from "react";
import { Button, Logo, Input } from "./index";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import authService from "../appwrite/auth";
import { login } from "../store/authSlice";
import { useForm } from "react-hook-form";

function Signup() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { register, handleSubmit } = useForm();
  const [error, setError] = useState("");

  const signUp = async (data) => {
    setError("");
    try {
      const newaccount = await authService.createAccount(data);
      if (newaccount) {
        const userData = await authService.getCurrentUser();
        if (userData) dispatch(login(userData));
        navigate("/");
      }
    } catch (error) {
      console.log("signup error", error);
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
          Create your account
        </h2>
        <p className="text-center text-gray-400 text-sm mb-6">
          Already have an account?&nbsp;
          <Link
            to="/login"
            className="text-purple-400 hover:text-purple-300 transition-colors"
          >
            Sign in
          </Link>
        </p>
        {error && <p className="text-red-400 text-center mb-4">{error}</p>}
        <form onSubmit={handleSubmit(signUp)} className="space-y-5">
          <Input
            label="Name: "
            type="text"
            placeholder="enter your name"
            {...register("name", { required: true })}
          />
          <Input
            type="email"
            label="Email: "
            placeholder="enter your email"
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
            type="password"
            label="Password"
            placeholder="type password here"
            {...register("password", {
              required: true,
              validate: {
                match: (value) =>
                  /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9]).{8,}$/.test(value) ||
                  "password must be 8+ chars with uppercase, lowercase & number",
              },
            })}
          />
          <Button
            type="submit"
            className="w-full bg-gradient-to-r from-purple-600 to-purple-700 text-white hover:shadow-xl hover:shadow-purple-500/30 transition-all duration-300 transform hover:-translate-y-1"
          >
            Sign up
          </Button>
        </form>
      </div>
    </div>
  );
}

export default Signup;
