"use client";
import { useState } from "react";
import { Loader } from "../components/utils/Loader";

interface Plan {
  id: number;
  name: string;
  price: number;
}

const plans: Plan[] = [
  { id: 46, name: "ULTD Intl $39", price: 39 },
  { id: 47, name: "ULTD Intl $59", price: 59 },
  { id: 48, name: "Lyca RTR $19 Unltd", price: 19 },
  { id: 49, name: "Lyca RTR $23 Unltd", price: 23 },
  { id: 50, name: "Lyca RTR $29 Unltd", price: 29 },
  { id: 51, name: "Lyca RTR $33 Unltd", price: 33 },
  { id: 130, name: "Lyca RTR $49 Unlimited", price: 49 },
  { id: 131, name: "Lyca RTR $15 + $1 Fee", price: 16 },
];

const REGULATORY_PERCENT = 5;

export default function EmRecharge() {
  const [mobile, setMobile] = useState("");
  const [planId, setPlanId] = useState(0);
  const [summary, setSummary] = useState<{ mobile?: string; price?: number; regulatory?: number; total?: number }>({});
  const [loading, setLoading] = useState(false);
  const [modalMessage, setModalMessage] = useState("");

  const isValidMobile = (num: string) => /^\d{10}$/.test(num);

  const handleSummary = async () => {
    !isValidMobile(mobile) && setModalMessage("Enter a valid 10-digit mobile number.");
    !planId && setModalMessage("Please select a plan.");
    if (!isValidMobile(mobile) || !planId) return;

    setLoading(true);
    await new Promise((res) => setTimeout(res, 800)); // simulate API

    const plan = plans.find((p) => p.id === planId);
    const price = plan?.price ?? 0;
    const regulatory = price * (REGULATORY_PERCENT / 100);
    const total = price + regulatory;

    setSummary({ mobile, price, regulatory, total });
    setLoading(false);
  };

  const handleReset = () => {
    setMobile("");
    setPlanId(0);
    setSummary({});
  };

  return (
    <div className="relative p-2 bg-gray-50 dark:bg-gray-900 rounded-xl text-gray-900 dark:text-gray-100">
      {/* 🔹 Loader Overlay */}
      {loading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
          <Loader size="lg" variant="inline"  />
        </div>
      )}

      {/* Header */}
      <div className="mb-6 border-b">
        <h2 className="text-2xl font-bold text-[#d2344a] tracking-wide">Emida Recharge</h2>
      </div>

      <div className={`flex flex-col md:flex-row gap-6 items-stretch ${loading ? "pointer-events-none opacity-60" : ""}`}>
        {/* Form Section */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 w-full md:w-1/2 flex flex-col justify-between">
          <div className="flex flex-col gap-5 flex-1">
            <div>
              <label className="block text-sm font-semibold">Mobile Number</label>
              <input
                type="text"
                maxLength={10}
                placeholder="# Mobile No."
                value={mobile}
                onChange={(e) => setMobile(e.target.value.replace(/\D/g, ""))}
                className="w-full rounded-lg border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-100 bg-gray-50 dark:bg-gray-800 px-4 py-3 text-sm shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Choose Plan</label>
              <select
                value={planId}
                onChange={async (e) => {
                  const value = Number(e.target.value);
                  setPlanId(value);
                  value && (setLoading(true), await new Promise((res) => setTimeout(res, 500)), setLoading(false));
                }}
                className="w-full rounded-lg border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-100 bg-gray-50 dark:bg-gray-800 px-4 py-3 text-sm shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200"
              >
                <option value={0}>- Select Plan -</option>
                {plans.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex gap-3 mt-6">
            <button
              onClick={handleSummary}
              className="bg-green-600 hover:bg-green-700 text-white font-semibold px-5 py-2.5 rounded-lg shadow-md transition flex items-center justify-center"
            >
              Get Plan Summary
            </button>
            <button
              onClick={handleReset}
              className="bg-gray-400 hover:bg-gray-500 text-white font-semibold px-5 py-2.5 rounded-lg shadow-md transition"
            >
              Reset
            </button>
          </div>
        </div>

        {/* Summary Section */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 w-full md:w-1/2 flex flex-col justify-between">
          <div className="flex justify-center mb-4">
            <img src="src/assets/images/lyca-mobile.png" alt="Lyca Mobile" className="max-h-14 object-contain" />
          </div>
          <h2 className="text-center text-lg font-bold mb-4 text-gray-800 dark:text-gray-100">Summary</h2>
          <div className="flex-1 flex flex-col gap-3">
            <div className="flex justify-between">
              <p className="text-gray-700 dark:text-gray-200">Mobile Number</p>
              <p className="font-semibold">{summary.mobile ?? "X-X-X-X-X-X-X-X-X-X"}</p>
            </div>

            <div className="flex justify-between">
              <p className="text-gray-700 dark:text-gray-200">Plan Price</p>
              <p className="font-semibold">${summary.price ?? 0}</p>
            </div>

            <div className="flex justify-between">
              <p className="text-gray-700 dark:text-gray-200">Regulatory</p>
              <p className="font-semibold">${summary.regulatory?.toFixed(2) ?? 0}</p>
            </div>

            <div className="flex justify-between border-t pt-2 mt-2">
              <p className="text-[15px] font-bold">Amount To Pay:</p>
              <p className="text-[15px] font-bold text-green-600 dark:text-green-400">${summary.total?.toFixed(2) ?? 0}</p>
            </div>
          </div>

          {summary.mobile && summary.price && (
            <div className="flex justify-end mt-6 gap-3">
              <button className="px-5 py-2.5 rounded-lg bg-green-600 hover:bg-green-700 text-white shadow-md transition font-semibold">
                Submit
              </button>
              <button className="px-5 py-2.5 rounded-lg bg-gray-400 hover:bg-gray-500 text-white shadow-md transition font-semibold">
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Modal Popup */}
      {modalMessage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg w-80 text-center">
            <p className="text-gray-800 dark:text-gray-100 mb-4">{modalMessage}</p>
            <button
              onClick={() => setModalMessage("")}
              className="px-4 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white shadow-md transition font-semibold"
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
