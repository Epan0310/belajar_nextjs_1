"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

export default function RootPage() {
  const router = useRouter();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1>Home Page</h1>
      <Link href="/about">Go to About Page</Link>
      <button
        className="p-7 bg-blue-500"
        onClick={() => {
          router.push("/about");
        }}
      >
        Click Me
      </button>
    </div>
  );
}
