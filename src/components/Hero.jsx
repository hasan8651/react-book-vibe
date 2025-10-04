import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="rounded-2xl bg-gray-50 p-6 md:p-10 flex flex-col md:flex-row gap-8 items-center">
      <div className="flex-1">
        <h1 className="text-3xl md:text-5xl font-extrabold leading-tight">
          Books to freshen up your bookshelf
        </h1>
        <p className="mt-4 text-gray-600">
          Discover, track, and visualize your next reads.
        </p>
        <Link
          to="/listed-books"
          className="inline-block font-semibold mt-6 px-5 py-3 bg-green-500 text-white rounded-md hover:bg-green-700"
        >
          View The List
        </Link>
      </div>
      <div className="flex-1">
        <img
          className="w-full max-w-md mx-auto"
          src="/src/assets/books.jpg"
          alt="Hero book"
        />
      </div>
    </section>
  );
}
