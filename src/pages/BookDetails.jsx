// import { useEffect, useState } from "react";
import { useLoaderData, useParams } from "react-router-dom";
import { useBooks } from "../components/BooksContext";
// import { useBooks } from "../components/BooksContext";

export default function BookDetails() {
  const { id } = useParams();
  const bookId = parseInt(id);
  const data = useLoaderData();
  console.log(data)
  const { addToRead, addToWishlist} = useBooks();
  // const [book, setBook] = useState(null);

  // useEffect(() => {
  //   const b = findBook(id);
  //   console.log(b);
  //   if (b) setBook(b);
    
  //   else {
  //     fetch("/booksData.json")
  //       .then((r) => r.json())
  //       .then((list) => setBook(list.find((x) => String(x.id) === String(id))));
  //   }
  // }, [id, findBook]);

const singleBook = data.find(book=> book.bookId === bookId);


  if (!singleBook) return <p>Loading...</p>;

  const { bookName, author, image, category, rating, tags, review, publisher, yearOfPublishing, totalPages } = singleBook;

  return (
    <div className="grid lg:grid-cols-2 gap-10 items-start">
      <div className="rounded-2xl bg-gray-50 p-4">
        <img src={image} alt={bookName} className="w-full rounded-xl object-cover" />
      </div>

      <div>
        <h1 className="text-3xl md:text-4xl font-extrabold">{bookName}</h1>
        <p className="mt-2 text-gray-600">By: {author}</p>

        <div className="mt-4 border-t pt-4 space-y-2">
          <p className="font-medium">{category}</p>
          <p className="text-gray-700">
            <span className="font-semibold">Review:</span> {review}
          </p>
          <div className="flex items-center gap-2 flex-wrap">
            {tags?.map((t) => (
              <span key={t} className="px-2 py-0.5 text-xs rounded-full bg-green-50 text-green-700">
                #{t}
              </span>
            ))}
          </div>

          <dl className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm pt-2">
            <div>
              <dt className="text-gray-500">Number of Pages</dt>
              <dd className="font-medium">{totalPages}</dd>
            </div>
            <div>
              <dt className="text-gray-500">Publisher</dt>
              <dd className="font-medium">{publisher}</dd>
            </div>
            <div>
              <dt className="text-gray-500">Year of Publishing</dt>
              <dd className="font-medium">{yearOfPublishing}</dd>
            </div>
            <div>
              <dt className="text-gray-500">Rating</dt>
              <dd className="font-medium">{rating}</dd>
            </div>
          </dl>

          <div className="flex gap-3 pt-4">
            <button
              onClick={() => addToRead(singleBook)}
              className="px-4 py-2 rounded-md border bg-green-400 hover:bg-green-700 cursor-pointer"
            >
              Read
            </button>
            <button
              onClick={() => addToWishlist(singleBook)}
              className="px-4 py-2 rounded-md bg-green-400  hover:bg-green-700 cursor-pointer"
            >
              Wishlist
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
