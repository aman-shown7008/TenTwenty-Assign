"use client";

import { signOut, useSession } from "next-auth/react";

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <div className="w-full bg-white border-b px-8 py-4 flex justify-between items-center">
      <div className="flex items-center gap-6">
        <h1 className="text-xl font-bold">ticktock</h1>
        <span className="text-black">Timesheets</span>
      </div>

      <div className="flex items-center gap-4">
        <span>{session?.user?.name}</span>
        <button
          onClick={() => signOut()}
          className="text-sm text-black"
        >
          Logout
        </button>
      </div>
    </div>
  );
}