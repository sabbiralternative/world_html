import TopHeader from "../components/ui/Header/TopHeader";
import Header from "../components/ui/Header/Header";
import { Outlet } from "react-router-dom";

const ReportLayout = () => {
  return (
    <div className="wrapper">
      <TopHeader />

      <div className="main-container">
        <Header />
        <Outlet />
      </div>
    </div>
  );
};

export default ReportLayout;
