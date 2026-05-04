"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export type Book = {
  id: number;
  accession: string;
  title: string;
  author: string;
  category: string;
  className?: string;
  callNumber: string;
  ebook?: string;
};

type BorrowFormData = {
  issueDate: string;
  returnDate: string;
  agreeTerms: boolean;
};

export default function BorrowConfirmationPage({ book }: { book: Book }) {
  const router = useRouter();

  const today = new Date().toISOString().split("T")[0];

  const [formData, setFormData] = useState<BorrowFormData>({
    issueDate: today,
    returnDate: today,
    agreeTerms: false,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleConfirm = () => {
    if (!formData.agreeTerms) {
      alert("Please agree to the borrowing terms!");
      return;
    }

    alert(`Book "${book.title}" borrowed successfully!`);

    router.push("/student/dashboard");
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-lg max-w-xl w-full p-6">

        <h2 className="text-2xl font-semibold text-center mb-6">
          📚 Borrow Confirmation
        </h2>

        {/* Book Info */}
        <div className="bg-gray-50 p-4 rounded-xl mb-6 space-y-1">
          <p><span className="font-medium">Title:</span> {book.title}</p>
          <p><span className="font-medium">Author:</span> {book.author}</p>
          <p><span className="font-medium">Accession:</span> {book.accession}</p>
          <p>
            <span className="font-medium">Category:</span> {book.category}
            {book.className && (
              <span> (Class: {book.className})</span>
            )}
          </p>
          <p><span className="font-medium">Call Number:</span> {book.callNumber}</p>
        </div>

        {/* Form */}
        <div className="space-y-4">

          {/* Issue Date */}
          <div>
            <label className="block font-medium mb-1">Issue Date</label>
            <input
              type="date"
              name="issueDate"
              min={today}
              value={formData.issueDate}
              onChange={handleChange}
              className="w-full rounded-xl border px-3 py-2 focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Return Date */}
          <div>
            <label className="block font-medium mb-1">Return Date</label>
            <input
              type="date"
              name="returnDate"
              min={today}
              value={formData.returnDate}
              onChange={handleChange}
              className="w-full rounded-xl border px-3 py-2 focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Terms */}
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              name="agreeTerms"
              checked={formData.agreeTerms}
              onChange={handleChange}
            />
            <label>I agree to the borrowing terms.</label>
          </div>

          {/* Button */}
          <button
            onClick={handleConfirm}
            className="w-full bg-blue-600 text-white py-2 rounded-xl hover:bg-blue-700 transition"
          >
            Confirm Borrow
          </button>
        </div>

      </div>
    </div>
  );
}