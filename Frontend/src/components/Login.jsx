import React from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";

function Login() {
  // ✅ Initialize React Hook Form
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  //  onSubmit function
  const onSubmit = (data) => {
    console.log("Login Data:", data);
    alert(`Logged in as ${data.email}`);
  };

  return (
    <dialog id="my_modal_3" className="modal">
      <div className="modal-box w-80 p-6 relative">
        {/* Close button */}
        <form method="dialog">
          <button
            type="button"
            onClick={() => document.getElementById("my_modal_3").close()}
            className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
          >
            ✕
          </button>
        </form>

        <h3 className="font-bold text-lg text-center mb-4">Login</h3>

        {/*  Form with validation */}
        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Email */}
          <div className="mt-2 space-y-2">
            <span>Email</span>
            <input
              type="email"
              placeholder="Enter your email"
              {...register("email", { required: true })}
              className="w-full px-2 py-1 border rounded-md outline-none"
            />
            {errors.email && (
              <p className="text-red-500 text-sm">{errors.email.message}</p>
            )}
          </div>

          {/* Password */}
          <div className="mt-3 space-y-2">
            <span>Password</span>
            <input
              type="password"
              placeholder="Enter your password"
              {...register("password", {
                required: true,
                minLength: {
                  value: 4,
                  message: "Password must be at least 4 characters",
                },
              })}
              className="w-full px-2 py-1 border rounded-md outline-none"
            />
            {errors.password && (
              <p className="text-red-500 text-sm">{errors.password.message}</p>
            )}
          </div>

          {/* Button */}
          <div className="flex flex-col items-center mt-5 space-y-3">
            <button
              type="submit"
              className="bg-pink-500 text-white rounded-md px-4 py-1 hover:bg-pink-600 transition w-full"
            >
              Login
            </button>

            <p className="text-sm text-center">
              Not registered?{" "}
              <span
                onClick={() => {
                  // Switch modal to Signup
                  document.getElementById("my_modal_3").close();
                  document.getElementById("my_modal_4").showModal();
                }}
                className="underline text-blue-500 hover:text-blue-700 cursor-pointer"
              >
                Sign Up
              </span>
            </p>
          </div>
        </form>
      </div>
    </dialog>
  );
}

export default Login;
