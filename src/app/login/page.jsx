"use client";
import Link from "next/link";
import React from "react";
import { useRouter } from "next/navigation"; //This is a new way to import useRouter
import { Axios } from "axios";

export default function LoginPage() {
  const [user, setUser] = React.useState({
    email: "",
    password: "",
  });

  const onLogin = async () => {};
  return (
    <div className=" flex flex-col items-center justify-center min-h-screen">
      <div className="flex flex-col items-center justify-center py-2 border w-2xs rounded-2xl">
        <h1 className="border-2 p-1 border-orange-500 rounded-2xl bg-orange-500">Log In</h1>
        <br />
        {/* Now for email */}
        <label htmlFor="email">Email</label>
        <input
          className="border-2 bg-amber-50 text-black p-2 border-blue-800 rounded-3xl"
          type="email"
          id="email"
          value={user.email}
          onChange={(e) => setUser({ ...user, email: e.target.value })}
          placeholder="Email here"
        />
        <label htmlFor="password">Password</label>
        <input
          className="border-2 bg-amber-50 text-black p-2 border-blue-800 rounded-3xl"
          type="password"
          id="password"
          value={user.password}
          onChange={(e) => setUser({ ...user, password: e.target.value })}
          placeholder="Username here"
        />
        <button
          className="bg-blue-500 text-white p-2 rounded-3xl mt-4"
          onClick={onLogin}
        >
          Sign Up
        </button>
        <Link href="/signup" className="mt-4 text-blue-700 underline">
          New User ? SignUp Here
        </Link>
      </div>
    </div>
  );
}

//  1. What Does “Client Side” Mean in Next.js?

// In Next.js, code can run in two places:

// Type	Runs On	Example
// Server Side	Node.js (before page loads)	Data fetching, pre-rendering
// Client Side	Browser (after page loads)	UI interactions, state updates

// So when you see this line at the top of a file:

// "use client";

// It means that this component will run entirely in the browser (client-side).
