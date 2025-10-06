"use client";

import React, { useState } from "react";

export default function Page() {
  const [isOpen, setIsOpen] = useState(false);

  // Prefill date and time
  const today = new Date();
  const dateStr = today.toISOString().split("T")[0]; // YYYY-MM-DD
  const timeStr = today.toTimeString().slice(0, 5); // HH:MM

  const [formData, setFormData] = React.useState({
    date: dateStr,
    time: timeStr,
    supplier: "",
    mill: "",
    broker: "",
    quality: "",
    weight: "",
    rateType: "rs/kg",
    rate: "",
    bags: "",
    amount: "",
  });

  const calculateAmount = () => {
    const weight = parseFloat(formData.weight) || 0;
    const rate = parseFloat(formData.rate) || 0;
    const bags = parseFloat(formData.bags) || 0;

    if (formData.rateType === "rs/kg") return (weight * rate).toFixed(2);
    else return (bags * rate).toFixed(2);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
      amount:
        name === "weight" || name === "rate" || name === "bags"
          ? calculateAmount()
          : prev.amount,
    }));
  };

  return (
    <div className="relative min-h-screen bg-gray-100">
      {/* Morphing Circle / Modal */}
      <div
        className={`fixed bottom-6 right-6 bg-gradient-to-tr from-purple-500 to-pink-500 text-white flex items-center justify-center shadow-xl cursor-pointer transition-all duration-500 ease-in-out ${
          isOpen ? "w-full h-full bottom-0 right-0 rounded-none p-10" : "w-16 h-16 rounded-full"
        }`}
        onClick={() => setIsOpen(!isOpen)}
      >
        {!isOpen && (
          <span className="text-3xl font-bold select-none">+</span>
        )}

        {isOpen && (
          <div className="w-full max-w-lg mx-auto">
            <h2 className="text-3xl font-bold mb-4 text-white">Add Purchase Entry</h2>
            <form className="space-y-3 text-black bg-white rounded-xl p-5 shadow-lg">
              <div className="flex gap-2">
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className="border p-2 rounded w-1/2"
                />
                <input
                  type="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  className="border p-2 rounded w-1/2"
                />
              </div>
              <input
                type="text"
                name="supplier"
                placeholder="Supplier Name"
                value={formData.supplier}
                onChange={handleChange}
                className="border p-2 rounded w-full"
              />
              <input
                type="text"
                name="mill"
                placeholder="Mill Name"
                value={formData.mill}
                onChange={handleChange}
                className="border p-2 rounded w-full"
              />
              <input
                type="text"
                name="broker"
                placeholder="Broker Name"
                value={formData.broker}
                onChange={handleChange}
                className="border p-2 rounded w-full"
              />
              <input
                type="text"
                name="quality"
                placeholder="Quality"
                value={formData.quality}
                onChange={handleChange}
                className="border p-2 rounded w-full"
              />
              <div className="flex gap-2">
                <input
                  type="number"
                  name="weight"
                  placeholder="Weight (kgs)"
                  value={formData.weight}
                  onChange={handleChange}
                  className="border p-2 rounded w-1/2"
                />
                <input
                  type="number"
                  name="bags"
                  placeholder="Bags"
                  value={formData.bags}
                  onChange={handleChange}
                  className="border p-2 rounded w-1/2"
                />
              </div>
              <div className="flex gap-2">
                <select
                  name="rateType"
                  value={formData.rateType}
                  onChange={handleChange}
                  className="border p-2 rounded w-1/2"
                >
                  <option value="rs/kg">Rs/Kg</option>
                  <option value="rs/bag">Rs/Bag</option>
                </select>
                <input
                  type="number"
                  name="rate"
                  placeholder="Rate"
                  value={formData.rate}
                  onChange={handleChange}
                  className="border p-2 rounded w-1/2"
                />
              </div>
              <input
                type="number"
                name="amount"
                placeholder="Amount"
                value={calculateAmount()}
                readOnly
                className="border p-2 rounded w-full bg-gray-100"
              />
              <div className="flex justify-end gap-2 mt-3">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-2 rounded bg-gray-300 hover:bg-gray-400 transition"
                >
                  Close
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded bg-purple-600 text-white hover:bg-purple-700 transition"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
