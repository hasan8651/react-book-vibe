import { Link } from "react-router-dom";

export default function BookCard({ book }) {
  const { bookId, bookName, author, image, tags = [], category, rating } = book;

  return (
    <div className="border rounded-xl p-4 hover:shadow-sm transition flex flex-col">
      <div className="aspect-[3/4] rounded-lg overflow-hidden bg-gray-100">
        <img src={image} alt={bookName} className="w-full h-full object-cover" />
      </div>

      <div className="mt-3 flex items-center gap-2 flex-wrap">
        {tags.slice(0, 3).map((t) => (
          <span key={t} className="px-2 py-0.5 text-xs rounded-full bg-green-50 text-green-700">
            #{t}
          </span>
        ))}
      </div>

      <h3 className="mt-2 font-semibold line-clamp-1">{bookName}</h3>
      <p className="text-sm text-gray-500">By: {author}</p>

      <div className="mt-3 flex items-center justify-between text-sm text-gray-600">
        <span>Category: {category}</span>
        <span>⭐ {rating}</span>
      </div>

      <Link
        to={`/books/${bookId}`}
        className="mt-4 inline-flex justify-center items-center px-4 py-2 rounded-md bg-gray-900 text-white hover:bg-black"
      >
        View Details
      </Link>
    </div>

);
}
