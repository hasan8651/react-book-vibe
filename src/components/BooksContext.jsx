import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { load, save } from "../utils/storage";

const BooksContext = createContext();

export function BooksProvider({ children }) {
  const [allBooks, setAllBooks] = useState([]);
  const [read, setRead] = useState(() => load("read", []));
  const [wishlist, setWishlist] = useState(() => load("wishlist", []));

  useEffect(() => {
    fetch("/booksData.json")
      .then((r) => r.json())
      .then(setAllBooks)
      .catch(() => setAllBooks([]));
  }, []);

  useEffect(() => save("read", read), [read]);
  useEffect(() => save("wishlist", wishlist), [wishlist]);

  // helpers
  const findBook = (bookId) => allBooks.find((b) => String(b.bookId) === String(bookId));

  const addToRead = (book) => {
    setRead((prev) => {
      if (prev.some((b) => b.bookId === book.bookId)) return prev;
      // remove from wishlist if exists
      setWishlist((w) => w.filter((b) => b.bookId !== book.bookId));
      return [...prev, book];
    });
  };

  const addToWishlist = (book) => {
    setWishlist((prev) => {
      if (prev.some((b) => b.bookId === book.bookId)) return prev;
      return [...prev, book];
    });
  };

  const removeFromRead = (bookId) => setRead((prev) => prev.filter((b) => b.bookId !== bookId));
  const removeFromWishlist = (bookId) => setWishlist((prev) => prev.filter((b) => b.bookId !== bookId));

  const value = useMemo(
    () => ({ allBooks, read, wishlist, addToRead, addToWishlist, removeFromRead, removeFromWishlist, findBook }),
    [allBooks, read, wishlist]
  );

  return <BooksContext.Provider value={value}>{children}</BooksContext.Provider>;
} 

export function useBooks() {
  return useContext(BooksContext);
}
