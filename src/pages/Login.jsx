import { HiOutlineClipboardDocumentList } from "react-icons/hi2";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { useAuth } from "../context/AuthContext";

export default function Login() {
  const navigate = useNavigate();

  const { login } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = (data) => {
    const result = login(data.email, data.password);

    if (result.success) {
      toast.success(result.message);

      navigate("/dashboard");
    } else {
      toast.error(result.message);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-5">

      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">

        <div className="flex justify-center mb-5">
          <div className="bg-blue-600 p-4 rounded-full">
            <HiOutlineClipboardDocumentList
              size={40}
              className="text-white"
            />
          </div>
        </div>

        <h1 className="text-3xl font-bold text-center text-slate-800">
          Kanban Board
        </h1>

        <p className="text-center text-gray-500 mt-2 mb-8">
          Sign in to manage your tasks
        </p>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5"
        >
          <div>
            <label className="block mb-2 font-medium">
              Email
            </label>

            <input
              type="email"
              placeholder="admin@gmail.com"
              className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-600"
              {...register("email", {
                required: "Email is required",
              })}
            />

            {errors.email && (
              <p className="text-red-500 text-sm mt-2">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Password
            </label>

            <input
              type="password"
              placeholder="123456"
              className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-600"
              {...register("password", {
                required: "Password is required",
              })}
            />

            {errors.password && (
              <p className="text-red-500 text-sm mt-2">
                {errors.password.message}
              </p>
            )}
          </div>

          <button
            disabled={isSubmitting}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition"
          >
            {isSubmitting ? "Logging In..." : "Login"}
          </button>
        </form>

        <div className="mt-8 bg-slate-100 rounded-lg p-4">

          <p className="font-semibold">
            Dummy Login
          </p>

          <p>Email : admin@gmail.com</p>

          <p>Password : 123456</p>

        </div>

      </div>

    </div>
  );
}