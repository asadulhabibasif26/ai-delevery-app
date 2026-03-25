"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/30 dark:bg-slate-900/30 backdrop-blur-xl border border-white/30 dark:border-slate-800/30 shadow-lg animate-slide-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <div className="text-2xl">🚚</div>
            <span className="text-xl font-bold bg-linear-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              DeliveryHub
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8 absolute left-1/2 transform -translate-x-1/2">
            <a
              href="#"
              className="text-white dark:text-white/90 hover:text-blue-200 dark:hover:text-white transition transform duration-200"
            >
              Home
            </a>
            <a
              href="#"
              className="text-white dark:text-white/90 hover:text-blue-200 dark:hover:text-white transition transform duration-200"
            >
              Services
            </a>
            <a
              href="#"
              className="text-white dark:text-white/90 hover:text-blue-200 dark:hover:text-white transition transform duration-200"
            >
              Track
            </a>
            <a
              href="#"
              className="text-white dark:text-white/90 hover:text-blue-200 dark:hover:text-white transition transform duration-200"
            >
              Contact
            </a>
          </div>

          <div className="flex items-center gap-4">
            {user ? (
              <>
                <div className="text-white dark:text-white/90 hidden sm:block">
                  Hi, {user.name}
                </div>
                <Link
                  href="/parcel"
                  className="px-4 py-2 bg-green-600 text-white rounded-lg shadow hover:bg-green-700 transition-colors"
                >
                  Add Parcel
                </Link>
                <button
                  onClick={logout}
                  className="px-4 py-2 bg-red-500 text-white rounded-lg shadow hover:bg-red-600 transition-colors"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <div className="hidden md:flex items-center gap-2">
                  <Link
                    href="/register"
                    className="px-4 py-2 bg-gray-100 text-slate-700 rounded-lg shadow hover:bg-gray-200 transition-colors"
                  >
                    Register
                  </Link>
                  <Link
                    href="/login"
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition-colors"
                  >
                    Login
                  </Link>
                </div>
                <div className="md:hidden flex items-center gap-2">
                  <Link
                    href="/register"
                    className="px-4 py-2 bg-gray-100 text-slate-700 rounded-lg shadow hover:bg-gray-200 transition-colors"
                  >
                    Register
                  </Link>
                  <Link
                    href="/login"
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition-colors"
                  >
                    Login
                  </Link>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
