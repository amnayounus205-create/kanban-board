import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { UserCircle } from "lucide-react";

import DashboardLayout from "../layouts/DashboardLayout";
import Button from "../components/common/Button";
import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user, updateProfile } = useAuth();

  const [preview, setPreview] = useState("");

  const {
    register,
    handleSubmit,
    reset,
  } = useForm();

  useEffect(() => {
    if (!user) return;

    reset({
      name: user.name,
      email: user.email,
    });

    setPreview(user.image || "");
  }, [user, reset]);

  const handleImage = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      setPreview(reader.result);
    };

    reader.readAsDataURL(file);
  };

  const onSubmit = (data) => {
    updateProfile({
      ...data,
      image: preview,
    });

    toast.success("Profile updated successfully!");
  };

  return (
    <DashboardLayout>

      <div className="max-w-3xl mx-auto">

        <div className="bg-white rounded-2xl shadow-lg p-8">

          <h1 className="text-3xl font-bold mb-8">
             Profile
          </h1>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-8"
          >

            <div className="flex flex-col items-center">

              {preview ? (

                <img
                  src={preview}
                  alt="Profile"
                  className="w-32 h-32 rounded-full object-cover border-4 border-blue-500"
                />

              ) : (

                <div className="w-32 h-32 rounded-full bg-slate-200 flex items-center justify-center">

                  <UserCircle
                    size={90}
                    className="text-slate-500"
                  />

                </div>

              )}

              <input
                type="file"
                accept="image/*"
                onChange={handleImage}
                className="mt-5"
              />

            </div>

            <div>

              <label className="font-semibold block mb-2">
                Full Name
              </label>

              <input
                {...register("name")}
                className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none"
              />

            </div>

            <div>

              <label className="font-semibold block mb-2">
                Email Address
              </label>

              <input
                type="email"
                {...register("email")}
                className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none"
              />

            </div>

            <div className="flex justify-end">

              <Button type="submit">
                Save Changes
              </Button>

            </div>

          </form>

        </div>

      </div>

    </DashboardLayout>
  );
}