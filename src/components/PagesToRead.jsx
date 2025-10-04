import { useMemo } from "react";
import { useBooks } from "./BooksContext";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  LabelList
} from "recharts";

export default function PagesToRead() {
  const { read } = useBooks();

  const data = useMemo(
    () =>
      read.map((b) => ({
        name: b.bookName.length > 16 ? b.bookName.slice(0, 16) + "…" : b.bookName,
        pages: b.totalPages
      })),
    [read]
  );

  return (
    <div className="rounded-2xl bg-gray-50 p-4 md:p-8">
      <h2 className="text-xl font-bold mb-4">Pages to Read</h2>
      <div className="h-[420px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 30, right: 30, left: 0, bottom: 20 }}>
            <defs>
              <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#16a34a" stopOpacity={0.6} />
                <stop offset="95%" stopColor="#16a34a" stopOpacity={0.05} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Area
              type="monotone"
              dataKey="pages"
              stroke="#16a34a"
              fillOpacity={1}
              fill="url(#g)"
            >
              <LabelList dataKey="pages" position="top" />
            </Area>
          </AreaChart>
        </ResponsiveContainer>
      </div>
      {data.length === 0 && (
        <p className="text-center text-gray-500 py-10">Add books to your Read list to see the chart.</p>
      )}
    </div>
  );
}
