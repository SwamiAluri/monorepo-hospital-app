import React from "react";
import { useForm } from "react-hook-form";
import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";

type FormValues = { email: string; password: string };

export const LoginPage: React.FC = () => {
  const { register, handleSubmit } = useForm<FormValues>();
  const auth = useAuth();
  const nav = useNavigate();

  async function onSubmit(data: FormValues) {
    try {
      await auth.login(data.email, data.password);
      nav("/dashboard");
    } catch (err) {
      alert("Login failed: " + (err as Error).message);
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-4">
      <h1 className="text-4xl font-bold text-blue-600 mb-6">Sign in</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4 bg-white p-6 rounded shadow w-full max-w-md mx-auto">
        <div>
          <label className="text-sm font-medium">Email</label>
          <input {...register("email")} type="email" required className="border rounded px-3 py-2 w-full" />
        </div>
        <div>
          <label className="text-sm font-medium">Password</label>
          <input {...register("password")} type="password" required className="border rounded px-3 py-2 w-full" />
        </div>
        <button type="submit" className="bg-blue-600 text-white py-2 rounded font-semibold hover:bg-blue-700 transition">Sign in</button>
      </form>
      <a href="/forgot" className="text-blue-600 hover:underline mt-4 block">Forgot password?</a>
      <div className="mt-4 text-sm">
        <div>Seeded: <b>admin@example.com</b> / <b>Admin@123456</b></div>
        <div>Seeded: <b>patient@example.com</b> / <b>Patient@1234</b></div>
      </div>
    </div>
  );
}
