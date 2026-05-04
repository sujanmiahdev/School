import BorrowConfirmationPage from "./components/BorrowConfirmationPage";

type Book = {
  id: number;
  accession: string;
  title: string;
  author: string;
  category: string;
  callNumber: string;
  status: "available" | "borrowed";
  returnDate?: string;
  ebook?: string;
};

// Data (ideally should be in separate file like /data/books.ts)
const initialBooks: Book[] = [
  {
    id: 1,
    accession: "000001",
    title: "পদার্থবিজ্ঞান",
    author: "মোহাম্মদ আলী",
    category: "বিজ্ঞান",
    callNumber: "530-001 A-2-5",
    status: "available",
    ebook: "/ebooks/physics.pdf",
  },
  {
    id: 2,
    accession: "000002",
    title: "প্রাথমিক গণিত",
    author: "আবদুল করিম",
    category: "একাডেমিক",
    callNumber: "510-002 B-1-3",
    status: "borrowed",
    returnDate: "2025-12-25",
    ebook: "/ebooks/math.pdf",
  },
  {
    id: 3,
    accession: "000003",
    title: "বাংলা গল্প",
    author: "রবীন্দ্রনাথ ঠাকুর",
    category: "সাহিত্য",
    callNumber: "891-003 C-1-7",
    status: "available",
    ebook: "/ebooks/bangla-story.pdf",
  },
];

export default function Page({ params }: { params: { id: string } }) {
  const bookId = Number(params.id);

  if (isNaN(bookId)) {
    return (
      <p className="text-center mt-20 text-red-500">
        Invalid Book ID!
      </p>
    );
  }

  const book = initialBooks.find((b) => b.id === bookId);

  if (!book) {
    return (
      <p className="text-center mt-20 text-red-500">
        Book not found!
      </p>
    );
  }

  return <BorrowConfirmationPage book={book} />;
}