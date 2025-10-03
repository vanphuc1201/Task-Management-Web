"use client";

import Navbar from "@/components/navbar";
import { useUser } from "@clerk/nextjs";

export default function DashboardPage() {
  const { user } = useUser();

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main>
        <div>
          <h1>Welcome back {user?.firstName} !</h1>
        </div>
      </main>
    </div>
  );
}
