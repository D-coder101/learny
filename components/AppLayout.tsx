import { Outlet } from "react-router";
import Header from "./Header";
import Footer from "./Footer";
// grid h-screen grid-rows-[auto_1fr_auto]

export default function AppLayout() {
  return (
    <div className="grid grid-cols-1 min-h-screen grid-rows-[auto_1fr_auto]">
      <Header />

      <main>
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
