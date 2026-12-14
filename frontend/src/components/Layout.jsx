import { Outlet } from "react-router-dom";
import SideBar from "../pages/SideBar";

function Layout() {
  return (
    <>
      <SideBar />
      <main className="ml-[230px] min-h-screen bg-[#faf7f1] p-6">
        <Outlet />
      </main>
    </>
  );
}

export default Layout;