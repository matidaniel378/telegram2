"use client";
console.log("Header rendered");
import { SignInButton, UserButton } from "@clerk/clerk-react";
import { Authenticated, Unauthenticated } from "convex/react";
import { usePathname } from "next/navigation";
import Link from "next/link"; // <-- Add this import

const Header: React.FC = () => {
  const pathname = usePathname();
  const isDashboard = pathname === "/dashboard";

  return (
    <header className="flex justify-between px-4 h-15 sm:px-8 py-4 bg-gray-100 w-full items-center">
      <Link href="/dashboard" className="flex items-center gap-2">
        <span className="font-bold">Beam</span>
      </Link>
      <div>
        <Authenticated>
          {!isDashboard && (
            <Link href="/dashboard" className="border px-4 py-2 rounded">
              Dashboard
            </Link>
          )}
          <UserButton />
        </Authenticated>
        
        <Unauthenticated>
          <SignInButton>
            <button className="border px-4 py-2 rounded">Sign In</button>
          </SignInButton>
        </Unauthenticated>
      </div>
      {isDashboard && <p>You are on the dashboard</p>}
    </header>
  );
};

export default Header;