"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function Home() {
  const reviews = [
    {
      name: "Mia Johnson",
      title: "E-commerce Manager",
      content:
        "DeliveryHub slashed our dispatch time by 40%. The tracking map keeps our team in sync across 100+ deliveries per day.",
      rating: 5,
    },
    {
      name: "Carlos Martinez",
      title: "Logistics Coordinator",
      content:
        "Auto-route optimization is a game changer; we reduced fuel spend and driver idle time instantly.",
      rating: 5,
    },
    {
      name: "Sophie Lee",
      title: "Operations Lead",
      content:
        "Our customer satisfaction rose after switching to DeliveryHub. Easy setup and a smooth dispatch dashboard.",
      rating: 4,
    },
  ];

  const [activeReview, setActiveReview] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveReview((prev) => (prev + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [reviews.length]);

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 flex flex-col relative">
      <Navbar />

      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-fade-in"></div>
      <div
        className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-fade-in"
        style={{ animationDelay: "0.2s" }}
      ></div>

      {/* Main content */}
      <div className="flex-1 flex items-center justify-center px-4 pt-24">
        <div className="relative z-10 text-center max-w-6xl mx-auto w-full">
          <section className="relative overflow-hidden rounded-3xl bg-white/70 dark:bg-slate-900/70 p-8 md:p-12 shadow-2xl backdrop-blur-lg transform transition-all duration-700 animate-fade-in">
            <div className="grid gap-y-10 lg:grid-cols-2 lg:gap-x-16 items-center">
              <div>
                <div className="inline-flex items-center gap-2 mb-4 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm text-blue-700 dark:border-blue-900 dark:bg-blue-900/40 dark:text-blue-200 animate-slide-in">
                  <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
                  Live Dashboard & personalized setup
                </div>
                <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 dark:text-white leading-tight">
                  Deliver faster, ship smarter.
                </h1>
                <p className="mt-5 text-lg md:text-xl text-slate-600 dark:text-slate-300 max-w-xl mx-auto lg:mx-0">
                  Experience next-level logistics with real-time tracking,
                  instant updates, and optimized routes for every package.
                </p>
                <div className="mt-8 flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
                  <Link
                    href="/parcel"
                    className="px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg shadow-lg hover:bg-blue-700 transition-all duration-300"
                  >
                    Start Shipping
                  </Link>
                  <button className="px-8 py-4 border border-blue-600 text-blue-600 font-semibold rounded-lg hover:bg-blue-50 dark:hover:bg-white/10 transition-all duration-300">
                    Contact Sales
                  </button>
                </div>
              </div>

              <div className="relative group">
                <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-blue-400/20 to-indigo-500/20 blur-2xl animate-slide-in" />
                <div className="relative overflow-hidden rounded-3xl border border-white/30 dark:border-slate-700 shadow-xl bg-white/40 dark:bg-slate-900/50">
                  <img
                    src="/next.svg"
                    alt="Delivery service hero"
                    className="h-72 w-full object-contain md:h-96 p-6 mx-auto transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-4 right-4 bg-blue-600/80 text-white px-3 py-1 rounded-full text-xs animate-bounce">
                    Fast Delivery
                  </div>
                  <div className="absolute bottom-4 left-4 bg-white/85 dark:bg-slate-800/70 text-slate-900 dark:text-white px-3 py-1 rounded-full text-xs animate-pulse">
                    Real-time tracking
                  </div>
                </div>
                <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
                  Using built-in Next.js placeholder image from /next.svg.
                </p>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
              <div className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-slate-900/70 p-4">
                <p className="text-3xl">🚚</p>
                <h4 className="font-semibold text-slate-900 dark:text-white mt-2">
                  Secure Shipping
                </h4>
                <p className="text-sm text-slate-500 dark:text-slate-300 mt-1">
                  Encrypted tracking and proof of delivery.
                </p>
              </div>
              <div className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-slate-900/70 p-4">
                <p className="text-3xl">⏱️</p>
                <h4 className="font-semibold text-slate-900 dark:text-white mt-2">
                  In-time Delivery
                </h4>
                <p className="text-sm text-slate-500 dark:text-slate-300 mt-1">
                  Guaranteed punctual drop-offs across routes.
                </p>
              </div>
              <div className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-slate-900/70 p-4">
                <p className="text-3xl">📈</p>
                <h4 className="font-semibold text-slate-900 dark:text-white mt-2">
                  Analytics
                </h4>
                <p className="text-sm text-slate-500 dark:text-slate-300 mt-1">
                  Insights to optimize cost and fuel usage.
                </p>
              </div>
            </div>
          </section>

          {/* Additional services section */}
          <section className="mt-16 p-6 rounded-3xl bg-white/70 dark:bg-slate-900/70 backdrop-blur-lg shadow-xl animate-fade-in">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
                More Services for Your Business
              </h2>
              <div className="grid gap-6 md:grid-cols-3">
                <div className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-slate-900 p-5 shadow-sm hover:shadow-lg transition-shadow">
                  <h3 className="font-semibold text-lg text-slate-800 dark:text-white">
                    Warehouse Management
                  </h3>
                  <p className="mt-2 text-sm text-slate-500 dark:text-slate-300">
                    Inventory tracking, batch management, and fulfillment
                    optimization.
                  </p>
                </div>
                <div className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-slate-900 p-5 shadow-sm hover:shadow-lg transition-shadow">
                  <h3 className="font-semibold text-lg text-slate-800 dark:text-white">
                    Route Optimization
                  </h3>
                  <p className="mt-2 text-sm text-slate-500 dark:text-slate-300">
                    Smart route planning with live traffic updates and ETA
                    predictions.
                  </p>
                </div>
                <div className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-slate-900 p-5 shadow-sm hover:shadow-lg transition-shadow">
                  <h3 className="font-semibold text-lg text-slate-800 dark:text-white">
                    Customer Support
                  </h3>
                  <p className="mt-2 text-sm text-slate-500 dark:text-slate-300">
                    24/7 support to keep deliveries seamless and your customers
                    happy.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* How it works section */}
          <section className="mt-16 p-8 bg-white/70 dark:bg-slate-900/70 rounded-3xl backdrop-blur-lg shadow-xl animate-fade-in">
            <div className="max-w-6xl mx-auto text-center">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
                How it works
              </h2>
              <div className="grid gap-6 md:grid-cols-3 text-left">
                <div className="p-5 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-slate-900 shadow-sm hover:shadow-lg transition">
                  <h3 className="text-xl font-semibold text-blue-600">
                    1. Create a Route
                  </h3>
                  <p className="mt-2 text-slate-600 dark:text-slate-300">
                    Enter pickup and delivery points, set priority, and schedule
                    times.
                  </p>
                </div>
                <div className="p-5 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-slate-900 shadow-sm hover:shadow-lg transition">
                  <h3 className="text-xl font-semibold text-blue-600">
                    2. Assign Drivers
                  </h3>
                  <p className="mt-2 text-slate-600 dark:text-slate-300">
                    Match orders with available drivers and optimize with AI
                    routing.
                  </p>
                </div>
                <div className="p-5 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-slate-900 shadow-sm hover:shadow-lg transition">
                  <h3 className="text-xl font-semibold text-blue-600">
                    3. Track in Real Time
                  </h3>
                  <p className="mt-2 text-slate-600 dark:text-slate-300">
                    Monitor progress on a map, send ETA updates, and close
                    orders smoothly.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Comparison section */}
          <section className="mt-12 p-8 bg-white/70 dark:bg-slate-900/70 rounded-3xl backdrop-blur-lg shadow-xl animate-fade-in">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white text-center mb-6">
                Why choose DeliveryHub over others?
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-blue-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
                      <th className="py-3 px-4">Feature</th>
                      <th className="py-3 px-4">DeliveryHub</th>
                      <th className="py-3 px-4">Competitors</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-t border-gray-200 dark:border-gray-700">
                      <td className="py-3 px-4">Real-time Tracking</td>
                      <td className="py-3 px-4 text-green-600 font-semibold">
                        ✔︎ Instant
                      </td>
                      <td className="py-3 px-4 text-red-500">✘ Delayed</td>
                    </tr>
                    <tr className="border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-slate-800">
                      <td className="py-3 px-4">Cost Optimization</td>
                      <td className="py-3 px-4 text-green-600 font-semibold">
                        ✔︎ AI-based
                      </td>
                      <td className="py-3 px-4 text-red-500">✘ Manual</td>
                    </tr>
                    <tr className="border-t border-gray-200 dark:border-gray-700">
                      <td className="py-3 px-4">Driver Dispatch</td>
                      <td className="py-3 px-4 text-green-600 font-semibold">
                        ✔︎ Automated
                      </td>
                      <td className="py-3 px-4 text-red-500">
                        ✘ Email/Messaging
                      </td>
                    </tr>
                    <tr className="border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-slate-800">
                      <td className="py-3 px-4">Analytics Dashboard</td>
                      <td className="py-3 px-4 text-green-600 font-semibold">
                        ✔︎ Built-in
                      </td>
                      <td className="py-3 px-4 text-red-500">✘ Add-on</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Reviews section */}
          <section className="mt-12 p-8 bg-white/70 dark:bg-slate-900/70 rounded-3xl backdrop-blur-lg shadow-xl animate-fade-in">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white text-center mb-6">
                Customer Reviews
              </h2>
              <div className="relative overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-slate-900 p-6 shadow-lg">
                <div className="transition-all duration-700 ease-in-out animate-slide-in">
                  <p className="text-lg text-slate-700 dark:text-slate-200 leading-relaxed mb-4">
                    “{reviews[activeReview].content}”
                  </p>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-slate-900 dark:text-white">
                        {reviews[activeReview].name}
                      </p>
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        {reviews[activeReview].title}
                      </p>
                    </div>
                    <div className="flex items-center gap-1">
                      {Array.from({ length: reviews[activeReview].rating }).map(
                        (_, idx) => (
                          <span key={idx} className="text-yellow-400">
                            ★
                          </span>
                        ),
                      )}
                      {Array.from({
                        length: 5 - reviews[activeReview].rating,
                      }).map((_, idx) => (
                        <span
                          key={idx}
                          className="text-gray-300 dark:text-gray-600"
                        >
                          ★
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex justify-center gap-2">
                  {reviews.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setActiveReview(index)}
                      className={`h-2 w-2 rounded-full transition-all duration-300 ${
                        index === activeReview
                          ? "bg-blue-600 dark:bg-cyan-300"
                          : "bg-gray-300 dark:bg-gray-500"
                      }`}
                      aria-label={`Show review ${index + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Footer */}
          <footer className="mt-16 border-t border-gray-200 dark:border-gray-800 py-8">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
              <div>
                <span className="text-lg font-bold text-slate-900 dark:text-white">
                  DeliveryHub
                </span>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Best delivery network for businesses with real-time insights
                  and fast dispatch.
                </p>
              </div>
              <div className="flex items-center gap-4 text-slate-600 dark:text-slate-300">
                <a
                  href="#"
                  className="hover:text-blue-600 dark:hover:text-blue-300"
                >
                  About
                </a>
                <a
                  href="#"
                  className="hover:text-blue-600 dark:hover:text-blue-300"
                >
                  Pricing
                </a>
                <a
                  href="#"
                  className="hover:text-blue-600 dark:hover:text-blue-300"
                >
                  Terms
                </a>
                <a
                  href="#"
                  className="hover:text-blue-600 dark:hover:text-blue-300"
                >
                  Privacy
                </a>
              </div>
            </div>
            <div className="mt-4 text-center text-xs text-slate-400">
              © {new Date().getFullYear()} DeliveryHub. All rights reserved.
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}
