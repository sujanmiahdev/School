"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Book = {
  id: number;
  accession: string;
  title: string;
  author: string;
  category: string;
  callNumber: string;
  status: "available" | "borrowed";
  addedDate: string;
  returnDate?: string;
  ebook?: string;
};

// Demo data with addedDate
const initialBooks: Book[] = [
  {
    id: 1,
    accession: "000010",
    title: "নতুন পদার্থবিজ্ঞান",
    author: "মোহাম্মদ আলী",
    category: "বিজ্ঞান",
    callNumber: "530-010 A-2-5",
    status: "available",
    addedDate: "2025-01-15",
    ebook: "/ebooks/physics-new.pdf",
  },
  {
    id: 2,
    accession: "000011",
    title: "নতুন প্রাথমিক গণিত",
    author: "আবদুল করিম",
    category: "একাডেমিক",
    callNumber: "510-011 B-1-3",
    status: "borrowed",
    returnDate: "2025-12-25",
    addedDate: "2025-05-20",
    ebook: "/ebooks/math-new.pdf",
  },
  {
    id: 3,
    accession: "000012",
    title: "নতুন বাংলা গল্প",
    author: "রবীন্দ্রনাথ ঠাকুর",
    category: "সাহিত্য",
    callNumber: "891-012 C-1-7",
    status: "available",
    addedDate: "2024-11-30",
    ebook: "/ebooks/bangla-story-new.pdf",
  },
];

export default function NewArrivalsPage() {
  const [query, setQuery] = useState("");
  const [books] = useState<Book[]>(initialBooks);
  const router = useRouter();

  // Filter books based on search + last 1 year + sort by latest first
  const filteredBooks = books
    .filter((book) => {
      const q = query.toLowerCase();
      const isRecent =
        new Date(book.addedDate) >=
        new Date(new Date().setFullYear(new Date().getFullYear() - 1));

      const matchesQuery =
        book.title.toLowerCase().includes(q) ||
        book.author.toLowerCase().includes(q) ||
        book.accession.includes(q) ||
        book.callNumber.toLowerCase().includes(q);

      return isRecent && matchesQuery;
    })
    .sort(
      (a, b) =>
        new Date(b.addedDate).getTime() - new Date(a.addedDate).getTime()
    );

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Search Box */}
        <div className="bg-white rounded-2xl shadow p-4 mb-6">
          <label className="block text-sm font-medium text-slate-700 mb-2">
            New Arrivals Books খুঁজুন (Accession / নাম / লেখক / Call Number)
          </label>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="যেমন: 000010, নতুন পদার্থবিজ্ঞান"
            className="w-full rounded-xl border border-slate-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Book Table */}
        <div className="bg-white rounded-2xl shadow overflow-x-auto">
          <h2 className="text-2xl flex justify-center font-semibold mb-6 pt-2 text-slate-800">
            🆕 New Arrivals (Last One Year)
          </h2>
          <table className="w-full min-w-[700px] border-collapse text-sm">
            <thead className="bg-blue-50 sticky top-0 z-10">
              <tr>
                {["Serial", "Accession", "Title", "Author", "Call Number", "Status", "Action"].map((header) => (
                  <th
                    key={header}
                    className="py-3 px-4 text-left text-slate-600 font-medium uppercase tracking-wider"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredBooks.length > 0 ? (
                filteredBooks.map((book, idx) => (
                  <tr
                    key={book.id}
                    className={`${idx % 2 === 0 ? "bg-white" : "bg-slate-50"} hover:bg-blue-50 transition-colors`}
                  >
                    <td className="py-3 px-4">{idx + 1}</td>
                    <td className="py-3 px-4">{book.accession}</td>
                    <td className="py-3 px-4 font-medium text-slate-800">{book.title}</td>
                    <td className="py-3 px-4">{book.author}</td>
                    <td className="py-3 px-4">{book.callNumber}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-3 py-1 rounded-full text-white text-xs font-semibold ${
                          book.status === "available" ? "bg-green-500" : "bg-red-500"
                        }`}
                      >
                        {book.status}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      {book.status === "available" ? (
                        <button
                          onClick={() => router.push(`/borrow/${book.id}`)}
                          className="px-4 py-1 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition w-full md:w-auto"
                        >
                          Borrow
                        </button>
                      ) : (
                        <span className="text-sm text-slate-700">
                          Return by: {book.returnDate}
                        </span>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="text-center py-6 text-slate-500">
                    কোনো নতুন বই পাওয়া যায়নি
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
