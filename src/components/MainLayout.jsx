import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

export default function MainLayout() {
  return (
    <>
          <Navbar />
      <main className="container py-6 sm:py-10">
        <Outlet />
      </main>
    </>
  );
}
