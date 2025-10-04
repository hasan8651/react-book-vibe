import { Routes, Route } from "react-router-dom";
import MainLayout from "./components/MainLayout.jsx";
import Home from "./pages/Home.jsx";
import BookDetails from "./pages/BookDetails.jsx";
import ListedBooks from "./components/ListedBooks.jsx";
import PagesToRead from "./components/PagesToRead.jsx";
import NotFound from "./components/NotFound.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/books/:id" element={<BookDetails />} />
        <Route path="/listed-books" element={<ListedBooks />} />
        <Route path="/pages-to-read" element={<PagesToRead />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
