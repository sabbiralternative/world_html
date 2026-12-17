import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Home from "../pages/Home/Home.jsx";
import LogoutHome from "../pages/LogoutHome/LogoutHome.jsx";
import EventDetails from "../pages/EventDetails/EventDetails.jsx";
import ReportLayout from "../layout/ReportLayout.jsx";
import AccountStatement from "../pages/Report/AccountStatement.jsx";
import CurrentBets from "../pages/Report/CurrentBets.jsx";
import CasinoResult from "../pages/Report/CasinoResult.jsx";
import Aviator from "../pages/Aviator/Aviator.jsx";
import LiveCasino from "../pages/LiveCasino/LiveCasino.jsx";
import Slot from "../pages/Slot/Slot.jsx";
import Fantasy from "../pages/Fantasy/Fantasy.jsx";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,

    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "/event-details/:eventId/:eventTypeId",
        element: <EventDetails />,
      },
    ],
  },
  {
    path: "/home",
    element: <LogoutHome />,
  },
  {
    path: "/report",
    element: <ReportLayout />,
    children: [
      {
        path: "/report/accountstatement",
        element: <AccountStatement />,
      },
      {
        path: "/report/currentbets",
        element: <CurrentBets />,
      },
      {
        path: "/report/casinoresult",
        element: <CasinoResult />,
      },
    ],
  },
  {
    path: "/aviator",
    element: <Aviator />,
  },
  {
    path: "/owncasino",
    element: <LiveCasino />,
  },
  {
    path: "/slot",
    element: <Slot />,
  },
  {
    path: "/fantasy",
    element: <Fantasy />,
  },
]);
