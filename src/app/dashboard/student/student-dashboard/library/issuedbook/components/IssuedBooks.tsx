"use client";

import { useState } from "react";

type IssuedBook = {
  issueId: string;
  title: string;
  author: string;
  accession: string;
  category: "Academic" | "Non-Academic";
  className?: string;

  issueDate: string;
  returnDate: string;

  status: "issued" | "overdue" | "returned";
  renewCount: number;
};

// Demo issued books
const initialIssuedBooks: IssuedBook[] = [
  {
    issueId: "ISS-001",
    title: "Physics",
    author: "Mohammad Ali",
    accession: "000101",
    category: "Academic",
    className: "Class 10",
    issueDate: "2025-12-10",
    returnDate: "2025-12-25",
    status: "issued",
    renewCount: 0,
  },
  {
    issueId: "ISS-002",
    title: "Mathematics",
    author: "Abdul Karim",
    accession: "000102",
    category: "Academic",
    className: "Class 8",
    issueDate: "2025-12-01",
    returnDate: "2025-12-10",
    status: "overdue",
    renewCount: 1,
  },
];

function calculateDaysLeft(returnDate: string) {
  const today = new Date();
  const due = new Date(returnDate);
  const diff = Math.ceil(
    (due.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
  );
  return diff;
}

export default function IssuedBooks() {
  const [issuedBooks, setIssuedBooks] =
    useState<IssuedBook[]>(initialIssuedBooks);

  const handleRenew = (issueId: string) => {
    setIssuedBooks((prev) =>
      prev.map((book) => {
        if (book.issueId === issueId && book.renewCount < 2) {
          const newReturnDate = new Date(book.returnDate);
          newReturnDate.setDate(newReturnDate.getDate() + 7);

          return {
            ...book,
            returnDate: newReturnDate.toISOString().split("T")[0],
            renewCount: book.renewCount + 1,
            status: "issued",
          };
        }
        return book;
      })
    );
  };

  return (
    <div className="bg-white rounded-2xl shadow p-6">
      <h2 className="text-2xl font-semibold text-center mb-6">
        📚 Issued Books
      </h2>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[800px] text-sm border-collapse">
          <thead className="bg-blue-50">
            <tr>
              {[
                "Book",
                "Accession",
                "Category",
                "Issue Date",
                "Return Date",
                "Days Left",
                "Status",
                "Action",
              ].map((h) => (
                <th
                  key={h}
                  className="py-3 px-4 text-left uppercase tracking-wider text-slate-600"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {issuedBooks.map((book, idx) => {
              const daysLeft = calculateDaysLeft(book.returnDate);

              return (
                <tr
                  key={book.issueId}
                  className={`${
                    idx % 2 === 0 ? "bg-white" : "bg-slate-50"
                  } hover:bg-blue-50`}
                >
                  <td className="py-3 px-4 font-medium">
                    {book.title}
                    <div className="text-xs text-slate-500">
                      {book.author}
                    </div>
                  </td>

                  <td className="py-3 px-4">{book.accession}</td>

                  <td className="py-3 px-4">
                    {book.category}
                    {book.category === "Academic" && (
                      <div className="text-xs text-slate-500">
                        {book.className}
                      </div>
                    )}
                  </td>

                  <td className="py-3 px-4">{book.issueDate}</td>
                  <td className="py-3 px-4">{book.returnDate}</td>

                  <td className="py-3 px-4">
                    {daysLeft >= 0 ? (
                      <span className="text-green-600 font-semibold">
                        {daysLeft} days
                      </span>
                    ) : (
                      <span className="text-red-600 font-semibold">
                        {Math.abs(daysLeft)} days late
                      </span>
                    )}
                  </td>

                  <td className="py-3 px-4">
                    <span
                      className={`px-3 py-1 rounded-full text-white text-xs font-semibold ${
                        book.status === "issued"
                          ? "bg-green-500"
                          : book.status === "overdue"
                          ? "bg-red-500"
                          : "bg-gray-500"
                      }`}
                    >
                      {book.status}
                    </span>
                  </td>

                  <td className="py-3 px-4">
                    {book.status !== "returned" && book.renewCount < 2 ? (
                      <button
                        onClick={() => handleRenew(book.issueId)}
                        className="px-4 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                      >
                        Renew
                      </button>
                    ) : (
                      <span className="text-xs text-slate-400">
                        Renew limit reached
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
