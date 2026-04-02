"use client";

import LoginForm from "@/components/LoginForm";

export default function LoginPage() {
  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2">
      {/* Left */}
      <div className="flex items-center justify-center bg-gray-100 p-10">
        <LoginForm />
      </div>

      {/* Right */}
      <div className="hidden md:flex flex-col justify-center bg-blue-600 text-white p-20">
        <h1 className="text-4xl font-bold mb-4">ticktock</h1>
        <p className="text-lg leading-relaxed">
          Introducing ticktock, our cutting-edge timesheet web application
          designed to revolutionize how you manage employee work hours. With
          ticktock, you can effortlessly track and monitor employee attendance
          and productivity from anywhere, anytime, using any internet-connected
          device.
        </p>
      </div>
    </div>
  );
}