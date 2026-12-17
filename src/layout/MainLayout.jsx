import { Outlet, useNavigate } from "react-router-dom";
import TopHeader from "../components/ui/Header/TopHeader";
import LeftSidebar from "../components/ui/LeftSidebar/LeftSidebar";
import Header from "../components/ui/Header/Header";
import { useEffect } from "react";

const MainLayout = () => {
  const navigate = useNavigate();
  useEffect(() => {
    const isDemo = sessionStorage.getItem("demo");
    if (!isDemo) {
      navigate("/home");
    }
  }, [navigate]);
  return (
    <div className="wrapper">
      <TopHeader />
      <LeftSidebar />
      <div className="main-container">
        <Header />
        <Outlet />
      </div>
    </div>
  );
};

export default MainLayout;
