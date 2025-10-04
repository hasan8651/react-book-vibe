import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useBooks } from "./BooksContext.jsx";
import SortMenu from "./SortMenu.jsx";

function Row({ book }) {
  const { bookId, bookName, author, image, tags, yearOfPublishing, rating, totalPages, category, publisher } = book;
  return (
    <div className="p-4 border rounded-xl flex gap-4 items-center">
      <img src={image} alt={bookName} className="w-20 h-24 object-cover rounded-md" />
      <div className="flex-1">
        <h3 className="font-semibold">{bookName}</h3>
        <p className="text-sm text-gray-500">By: {author}</p>
        <div className="mt-1 flex items-center gap-2 flex-wrap">
          {tags?.slice(0, 2).map((t) => (
            <span key={t} className="px-2 py-0.5 text-xs rounded-full bg-green-50 text-green-700">#{t}</span>
          ))}
          <span className="text-xs text-gray-500">Year: {yearOfPublishing}</span>
          <span className="text-xs text-gray-500">Page: {totalPages}</span>
        </div>
        <div className="mt-1 flex items-center gap-3 text-sm text-gray-600">
          <span>Category: <b className="text-gray-800">{category}</b></span>
          <span>Publisher: <b className="text-gray-800">{publisher}</b></span>
          <span>Rating: ⭐ {rating}</span>
        </div>
      </div>
      <Link to={`/books/${bookId}`} className="px-4 py-2 bg-gray-900 text-white rounded-md hover:bg-black">
        View Details
      </Link>
    </div>
  );
}

export default function ListedBooks() {
  const { read, wishlist } = useBooks();
  const [tab, setTab] = useState("read");
  const [sortKey, setSortKey] = useState(null);

  const list = tab === "read" ? read : wishlist;

  const sorted = useMemo(() => {
    const items = [...list];
    if (sortKey === "rating") items.sort((a, b) => b.rating - a.rating);
    if (sortKey === "pages") items.sort((a, b) => b.totalPages - a.totalPages);
    if (sortKey === "year") items.sort((a, b) => b.year - a.year);
    return items;
  }, [list, sortKey]);

  return (
    <div className="space-y-6">
      <div className="rounded-xl bg-gray-50 p-4 text-center font-semibold">Books</div>

      <div className="flex items-center justify-between">
        <div className="inline-flex rounded-md border p-1">
          <button
            onClick={() => setTab("read")}
            className={`px-4 py-2 rounded-md ${tab === "read" ? "bg-gray-900 text-white" : "text-gray-700"}`}
          >
            Read Books
          </button>
          <button
            onClick={() => setTab("wishlist")}
            className={`px-4 py-2 rounded-md ${tab === "wishlist" ? "bg-gray-900 text-white" : "text-gray-700"}`}
          >
            Wishlist Books
          </button>
        </div>

        <SortMenu onSort={setSortKey} />
      </div>

      <div className="space-y-4">
        {sorted.length === 0 && (
          <p className="text-center text-gray-500 py-10">No books yet.</p>
        )}
        {sorted.map((b) => (
          <Row key={b.bookId} book={b} />
        ))}
      </div>
    </div>
  );
}
