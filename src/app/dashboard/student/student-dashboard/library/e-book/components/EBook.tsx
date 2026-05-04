"use client";

import { useState } from "react";

type Book = {
  id: number;
  accession: string;
  title: string;
  author: string;
  category: string;
  className?: string; // Only for academic books
  callNumber: string;
  ebook?: string;
};

// Demo data
const initialBooks: Book[] = [
  {
    id: 1,
    accession: "000001",
    title: "প্রাথমিক গণিত",
    author: "আবদুল করিম",
    category: "একাডেমিক",
    className: "Class 5",
    callNumber: "510-002 B-1-3",
    ebook: "/ebooks/math.pdf",
  },
  {
    id: 2,
    accession: "000002",
    title: "বাংলা গল্প",
    author: "রবীন্দ্রনাথ ঠাকুর",
    category: "সাহিত্য",
    callNumber: "891-003 C-1-7",
    ebook: "/ebooks/bangla-story.pdf",
  },
  {
    id: 3,
    accession: "000003",
    title: "পদার্থবিজ্ঞান",
    author: "মোহাম্মদ আলী",
    category: "একাডেমিক",
    className: "Class 10",
    callNumber: "530-001 A-2-5",
    ebook: "/ebooks/physics.pdf",
  },
];

export default function EBooksPDF() {
  const [query, setQuery] = useState("");
  const [books] = useState<Book[]>(initialBooks);

  // Filter books based on search (Title, Author, Class if academic)
  const filteredBooks = books.filter((book) => {
    const q = query.toLowerCase();
    const matchesTitle = book.title.toLowerCase().includes(q);
    const matchesAuthor = book.author.toLowerCase().includes(q);
    const matchesClass = book.className?.toLowerCase().includes(q);
    return matchesTitle || matchesAuthor || matchesClass;
  });

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Search Box */}
        <div className="bg-white rounded-2xl shadow p-4 mb-6">
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Academic / Non-Academic Books খুঁজুন (Title / Author / Class)
          </label>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="যেমন: পদার্থবিজ্ঞান, আবদুল করিম, Class 5"
            className="w-full rounded-xl border border-slate-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Book Table */}
        <div className="bg-white rounded-2xl shadow overflow-x-auto">
          <h2 className="text-2xl flex justify-center font-semibold mb-6 pt-2 text-slate-800">
            📄 Books PDF Download
          </h2>
          <table className="w-full min-w-[700px] border-collapse text-sm">
            <thead className="bg-blue-50 sticky top-0 z-10">
              <tr>
                {["Serial", "Title", "Author", "Class", "Action"].map((header) => (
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
                    <td className="py-3 px-4 font-medium text-slate-800">{book.title}</td>
                    <td className="py-3 px-4">{book.author}</td>
                    <td className="py-3 px-4">{book.category === "একাডেমিক" ? book.className : "-"}</td>
                    <td className="py-3 px-4">
                      {book.ebook ? (
                        <a
                          href={book.ebook}
                          download
                          className="px-4 py-1 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition w-full md:w-auto inline-block text-center"
                        >
                          Download PDF
                        </a>
                      ) : (
                        "-"
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="text-center py-6 text-slate-500">
                    কোনো বই পাওয়া যায়নি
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
