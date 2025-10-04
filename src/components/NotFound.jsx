import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 text-center">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="text-gray-600">The page you are looking for does not exist.</p>
      <Link to="/" className="px-4 py-2 rounded-md bg-brand text-white">Go Home</Link>
    </div>
  );
}
