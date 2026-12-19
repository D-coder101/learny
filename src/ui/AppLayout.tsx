import { Outlet } from "react-router";
import Header from "./Header";
// grid h-screen grid-rows-[auto_1fr_auto]

export default function AppLayout() {
  return (
    <div>
      <Header />

      <main>
        <Outlet />
      </main>
    </div>
  );
}
