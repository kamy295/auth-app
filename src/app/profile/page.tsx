"use client";
import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";

export default function Profile() {
  const router = useRouter();
  const [userData, setUserData] = useState();
  const logout = async () => {
    try {
      await axios.get("/api/users/logout");
      toast.success("Logout successfully");
      router.push("./login");
    } catch (error: any) {
      console.log(error.message);
      toast.error(error.message);
    }
  };

  const getUserDetails = async () => {
    const res = await axios.get("/api/users/me");
    console.log(res.data);
    setUserData(res.data.data.user);
  };

  useEffect(() => {
    getUserDetails();
  }, []);
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1>Profile</h1>

      <hr />

      <p>Profile Page</p>

      <hr />

      <div>User: {userData}</div>

      <button
        className="bg-blue-600 px-5 py-2 m-2 rounded-lg cursor-pointer"
        onClick={logout}
      >
        Logout
      </button>
    </div>
  );
}
