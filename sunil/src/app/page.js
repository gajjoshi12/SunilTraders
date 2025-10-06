"use client";

import React, { useState, useRef } from "react";

export default function Page() {
  const [isOpen, setIsOpen] = useState(false);

  const today = new Date();
  const dateStr = today.toISOString().split("T")[0];
  const timeStr = today.toTimeString().slice(0, 5);

  const formRefs = {
    date: useRef(null),
    time: useRef(null),
    supplier: useRef(null),
    mill: useRef(null),
    broker: useRef(null),
    quality: useRef(null),
    weight: useRef(null),
    bags: useRef(null),
    rateType: useRef(null),
    rate: useRef(null),
    amount: useRef(null),
  };

  const [formData, setFormData] = useState({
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
    return formData.rateType === "rs/kg"
      ? (weight * rate).toFixed(2)
      : (bags * rate).toFixed(2);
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

  const handleKeyDown = (e, currentField) => {
    if (e.key === "Enter") {
      e.preventDefault();
      const fields = [
        "date",
        "time",
        "supplier",
        "mill",
        "broker",
        "quality",
        "weight",
        "bags",
        "rateType",
        "rate",
        "amount",
      ];
      const index = fields.indexOf(currentField);
      if (index < fields.length - 1) {
        const nextField = fields[index + 1];
        formRefs[nextField].current.focus();
      } else {
        setIsOpen(false); // Close modal on Enter in last field
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsOpen(false); // Just close modal on Save
  };

  return (
    <div className="relative min-h-screen bg-gray-50">
      {/* Semi-transparent Circle / Modal */}
      <div
        className={`fixed bottom-6 right-6 bg-gray-800 bg-opacity-80 text-white flex items-center justify-center shadow-md cursor-pointer transition-all duration-500 ease-in-out ${
          isOpen ? "w-full h-full bottom-0 right-0 rounded-none p-10" : "w-14 h-14 rounded-full hover:bg-gray-700"
        }`}
        onClick={() => !isOpen && setIsOpen(true)}
      >
        {!isOpen && <span className="text-2xl font-semibold select-none">+</span>}

        {isOpen && (
          <div
            className="w-full max-w-lg mx-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-2xl font-semibold mb-4 text-gray-900">
              Add Purchase Entry
            </h2>
            <form
              className="space-y-3 text-gray-900 bg-white rounded-lg p-5 shadow-lg"
              onSubmit={handleSubmit}
            >
              <div className="flex gap-2">
                <input
                  type="date"
                  name="date"
                  ref={formRefs.date}
                  value={formData.date}
                  onChange={handleChange}
                  onKeyDown={(e) => handleKeyDown(e, "date")}
                  className="border border-gray-300 p-2 rounded w-1/2 focus:outline-none focus:ring-2 focus:ring-gray-400"
                />
                <input
                  type="time"
                  name="time"
                  ref={formRefs.time}
                  value={formData.time}
                  onChange={handleChange}
                  onKeyDown={(e) => handleKeyDown(e, "time")}
                  className="border border-gray-300 p-2 rounded w-1/2 focus:outline-none focus:ring-2 focus:ring-gray-400"
                />
              </div>

              <input
                type="text"
                name="supplier"
                ref={formRefs.supplier}
                placeholder="Supplier Name"
                value={formData.supplier}
                onChange={handleChange}
                onKeyDown={(e) => handleKeyDown(e, "supplier")}
                className="border border-gray-300 p-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-gray-400"
              />
              <input
                type="text"
                name="mill"
                ref={formRefs.mill}
                placeholder="Mill Name"
                value={formData.mill}
                onChange={handleChange}
                onKeyDown={(e) => handleKeyDown(e, "mill")}
                className="border border-gray-300 p-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-gray-400"
              />
              <input
                type="text"
                name="broker"
                ref={formRefs.broker}
                placeholder="Broker Name"
                value={formData.broker}
                onChange={handleChange}
                onKeyDown={(e) => handleKeyDown(e, "broker")}
                className="border border-gray-300 p-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-gray-400"
              />
              <input
                type="text"
                name="quality"
                ref={formRefs.quality}
                placeholder="Quality"
                value={formData.quality}
                onChange={handleChange}
                onKeyDown={(e) => handleKeyDown(e, "quality")}
                className="border border-gray-300 p-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-gray-400"
              />

              <div className="flex gap-2">
                <input
                  type="number"
                  name="weight"
                  ref={formRefs.weight}
                  placeholder="Weight (kgs)"
                  value={formData.weight}
                  onChange={handleChange}
                  onKeyDown={(e) => handleKeyDown(e, "weight")}
                  className="border border-gray-300 p-2 rounded w-1/2 focus:outline-none focus:ring-2 focus:ring-gray-400"
                />
                <input
                  type="number"
                  name="bags"
                  ref={formRefs.bags}
                  placeholder="Bags"
                  value={formData.bags}
                  onChange={handleChange}
                  onKeyDown={(e) => handleKeyDown(e, "bags")}
                  className="border border-gray-300 p-2 rounded w-1/2 focus:outline-none focus:ring-2 focus:ring-gray-400"
                />
              </div>

              <div className="flex gap-2">
                <select
                  name="rateType"
                  ref={formRefs.rateType}
                  value={formData.rateType}
                  onChange={handleChange}
                  onKeyDown={(e) => handleKeyDown(e, "rateType")}
                  className="border border-gray-300 p-2 rounded w-1/2 focus:outline-none focus:ring-2 focus:ring-gray-400"
                >
                  <option value="rs/kg">Rs/Kg</option>
                  <option value="rs/bag">Rs/Bag</option>
                </select>
                <input
                  type="number"
                  name="rate"
                  ref={formRefs.rate}
                  placeholder="Rate"
                  value={formData.rate}
                  onChange={handleChange}
                  onKeyDown={(e) => handleKeyDown(e, "rate")}
                  className="border border-gray-300 p-2 rounded w-1/2 focus:outline-none focus:ring-2 focus:ring-gray-400"
                />
              </div>

              <input
                type="number"
                name="amount"
                ref={formRefs.amount}
                placeholder="Amount"
                value={calculateAmount()}
                readOnly
                onKeyDown={(e) => handleKeyDown(e, "amount")}
                className="border border-gray-300 p-2 rounded w-full bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-400"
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
                  className="px-4 py-2 rounded bg-gray-800 text-white hover:bg-gray-900 transition"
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
