import { Outlet } from "react-router";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import ScrollTo from "../ScrollTo";

function Home() {
  return (
    <main id="home">
      <Navbar />
      <Sidebar />
      <Outlet />
      <ScrollTo />
    </main>
  );
}
export default Home;
