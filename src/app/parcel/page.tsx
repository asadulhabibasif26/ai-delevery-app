"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import Navbar from "@/components/Navbar";

interface ParcelData {
  pickupLocation: string;
  deliveryLocation: string;
  weight: number;
  length: number;
  width: number;
  height: number;
  description: string;
  contactPhone: string;
}

interface PriceResult {
  basePrice: number;
  weightCharge: number;
  distanceCharge: number;
  totalPrice: number;
  estimatedDistance: number;
}

// Pricing Strategy (Bangladesh - BDT)
// Base fee: ৳50 (for local delivery within city)
// Weight-based: ৳15 per kg
// Distance-based: ৳2 per km
// Only estimated distance calculation used (mock)
const calculatePrice = (parcelData: ParcelData): PriceResult => {
  const basePrice = 50; // BDT
  const weightCharge = parcelData.weight * 15; // ৳15 per kg

  // Mock distance calculation (in a real app, use geocoding/mapping API)
  const estimatedDistance = Math.floor(Math.random() * 50) + 5;
  const distanceCharge = estimatedDistance * 2; // ৳2 per km

  const totalPrice = basePrice + weightCharge + distanceCharge;

  return {
    basePrice,
    weightCharge,
    distanceCharge,
    totalPrice: parseFloat(totalPrice.toFixed(2)),
    estimatedDistance,
  };
};

export default function ParcelPage() {
  const router = useRouter();
  const { user, loading } = useAuth();

  const [formData, setFormData] = useState<ParcelData>({
    pickupLocation: "",
    deliveryLocation: "",
    weight: 1,
    length: 10,
    width: 10,
    height: 10,
    description: "",
    contactPhone: "",
  });

  const [priceResult, setPriceResult] = useState<PriceResult | null>(null);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Redirect to login if not authenticated
  if (!loading && !user) {
    router.push("/login");
    return null;
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
        <p className="text-slate-600 dark:text-slate-300">Loading...</p>
      </div>
    );
  }

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]:
        name === "weight" ||
        name === "length" ||
        name === "width" ||
        name === "height"
          ? parseFloat(value) || 0
          : value,
    }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      // Validate form
      if (!formData.pickupLocation.trim()) {
        throw new Error("Pickup location is required.");
      }
      if (!formData.deliveryLocation.trim()) {
        throw new Error("Delivery location is required.");
      }
      if (formData.weight <= 0) {
        throw new Error("Weight must be greater than 0.");
      }
      if (!formData.contactPhone.trim()) {
        throw new Error("Contact phone is required.");
      }

      // Calculate price
      const result = calculatePrice(formData);
      setPriceResult(result);

      // Mock: Save parcel data to localStorage
      const parcels = JSON.parse(
        localStorage.getItem("deliveryhub-parcels") || "[]",
      );
      const newParcel = {
        id: `PRL-${Date.now()}`,
        ...formData,
        estimatedPrice: result.totalPrice,
        createdAt: new Date().toISOString(),
        userEmail: user?.email,
      };
      parcels.push(newParcel);
      localStorage.setItem("deliveryhub-parcels", JSON.stringify(parcels));
    } catch (err: unknown) {
      if (err instanceof Error) setError(err.message);
      else setError("An error occurred.");
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 flex flex-col">
      <Navbar />
      <div className="flex-1 flex items-center justify-center px-4 py-12 pt-24">
        <div className="w-full max-w-4xl">
          {!priceResult ? (
            <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg rounded-3xl shadow-2xl p-8 animate-fade-in">
              <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
                Create Parcel
              </h1>
              <p className="text-slate-600 dark:text-slate-300 mb-6">
                Fill in the details below to get an instant quote.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Pickup and Delivery Locations */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                      Pickup Location
                    </label>
                    <input
                      type="text"
                      name="pickupLocation"
                      placeholder="e.g., 123 Main St, New York"
                      value={formData.pickupLocation}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-slate-800 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                      Delivery Location
                    </label>
                    <input
                      type="text"
                      name="deliveryLocation"
                      placeholder="e.g., 456 Oak Ave, Boston"
                      value={formData.deliveryLocation}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-slate-800 dark:text-white"
                    />
                  </div>
                </div>

                {/* Weight */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                    Weight (kg)
                  </label>
                  <input
                    type="number"
                    name="weight"
                    min="0.1"
                    step="0.1"
                    value={formData.weight}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-slate-800 dark:text-white"
                  />
                </div>

                {/* Dimensions */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                    Dimensions (cm)
                  </label>
                  <div className="grid grid-cols-3 gap-4">
                    <input
                      type="number"
                      name="length"
                      placeholder="Length"
                      min="0"
                      value={formData.length}
                      onChange={handleInputChange}
                      className="px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-slate-800 dark:text-white"
                    />
                    <input
                      type="number"
                      name="width"
                      placeholder="Width"
                      min="0"
                      value={formData.width}
                      onChange={handleInputChange}
                      className="px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-slate-800 dark:text-white"
                    />
                    <input
                      type="number"
                      name="height"
                      placeholder="Height"
                      min="0"
                      value={formData.height}
                      onChange={handleInputChange}
                      className="px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-slate-800 dark:text-white"
                    />
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                    Description
                  </label>
                  <textarea
                    name="description"
                    placeholder="Describe the parcel contents (fragile, perishable, etc.)"
                    value={formData.description}
                    onChange={handleInputChange}
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-slate-800 dark:text-white"
                  />
                </div>

                {/* Contact Phone */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                    Contact Phone
                  </label>
                  <input
                    type="tel"
                    name="contactPhone"
                    placeholder="Your phone number"
                    value={formData.contactPhone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-slate-800 dark:text-white"
                  />
                </div>

                {error && (
                  <div className="p-4 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 rounded-lg text-sm">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-400"
                >
                  {submitting ? "Calculating Price..." : "Get Quote"}
                </button>
              </form>
            </div>
          ) : (
            <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg rounded-3xl shadow-2xl p-8 animate-fade-in">
              <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
                Price Quote
              </h1>
              <p className="text-slate-600 dark:text-slate-300 mb-6">
                Your parcel has been submitted. Here&apos;s your estimated
                price:
              </p>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between items-center p-4 bg-gray-50 dark:bg-slate-800 rounded-lg">
                  <span className="text-slate-700 dark:text-slate-300">
                    Base Fee:
                  </span>
                  <span className="font-semibold text-slate-900 dark:text-white">
                    ৳{priceResult.basePrice.toFixed(0)}
                  </span>
                </div>
                <div className="flex justify-between items-center p-4 bg-gray-50 dark:bg-slate-800 rounded-lg">
                  <span className="text-slate-700 dark:text-slate-300">
                    Weight Charge ({formData.weight} kg @ ৳15/kg):
                  </span>
                  <span className="font-semibold text-slate-900 dark:text-white">
                    ৳{priceResult.weightCharge.toFixed(0)}
                  </span>
                </div>
                <div className="flex justify-between items-center p-4 bg-gray-50 dark:bg-slate-800 rounded-lg">
                  <span className="text-slate-700 dark:text-slate-300">
                    Distance Charge (~{priceResult.estimatedDistance} km @
                    ৳2/km):
                  </span>
                  <span className="font-semibold text-slate-900 dark:text-white">
                    ৳{priceResult.distanceCharge.toFixed(0)}
                  </span>
                </div>
                <div className="flex justify-between items-center p-4 bg-blue-100 dark:bg-blue-900/30 rounded-lg border-2 border-blue-500">
                  <span className="text-lg font-semibold text-slate-900 dark:text-white">
                    Total Price:
                  </span>
                  <span className="text-2xl font-bold text-blue-600 dark:text-blue-300">
                    ৳{priceResult.totalPrice.toFixed(0)}
                  </span>
                </div>
              </div>

              <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 mb-6">
                <p className="text-sm text-slate-700 dark:text-slate-300">
                  <strong>Parcel Details:</strong>
                  <br />
                  From: {formData.pickupLocation}
                  <br />
                  To: {formData.deliveryLocation}
                  <br />
                  Weight: {formData.weight} kg
                  <br />
                  Dimensions: {formData.length} × {formData.width} ×{" "}
                  {formData.height} cm
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => {
                    setPriceResult(null);
                    setFormData({
                      pickupLocation: "",
                      deliveryLocation: "",
                      weight: 1,
                      length: 10,
                      width: 10,
                      height: 10,
                      description: "",
                      contactPhone: "",
                    });
                  }}
                  className="flex-1 px-6 py-3 bg-gray-300 text-slate-900 font-semibold rounded-lg hover:bg-gray-400 transition-colors"
                >
                  Create Another
                </button>
                <button
                  onClick={() => router.push("/")}
                  className="flex-1 px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Confirm Order
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
