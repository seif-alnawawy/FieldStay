import { Outlet } from "react-router";
import Header from "./Header";
import SideBar from "./SideBar";

export default function AppLayout() {
  return (
    <div className="flex">
      <SideBar />
      <div className="w-full h-full flex flex-col">
        <Header />
        <main className="sm:h-[calc(100vh-72px)] h-[calc(100vh-66px)] px-8 py-7">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
