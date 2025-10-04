import { useEffect, useRef, useState } from "react";

export default function SortMenu({ onSort }) {
  const [open, setOpen] = useState(false);
  const ref = useRef();

  useEffect(() => {
    const onClick = (e) => {
      if (!ref.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <div className="relative inline-block" ref={ref}>
      <button
        onClick={() => setOpen((v) => !v)}
        className="px-4 py-2 bg-brand text-white rounded-md hover:bg-brand-dark"
      >
        Sort By ▾
      </button>
      {open && (
        <div className="absolute mt-2 w-48 rounded-md border bg-white shadow-lg z-10">
          <button
            className="w-full text-left px-4 py-2 hover:bg-gray-50"
            onClick={() => {
              onSort("rating");
              setOpen(false);
            }}
          >
            Rating
          </button>
          <button
            className="w-full text-left px-4 py-2 hover:bg-gray-50"
            onClick={() => {
              onSort("pages");
              setOpen(false);
            }}
          >
            Number of pages
          </button>
          <button
            className="w-full text-left px-4 py-2 hover:bg-gray-50"
            onClick={() => {
              onSort("year");
              setOpen(false);
            }}
          >
            Publisher year
          </button>
        </div>
      )}
    </div>
  );
}
