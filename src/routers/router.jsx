import { createBrowserRouter } from "react-router";
import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home/Home";
import Register from "../pages/Register/Register";
import SignIn from "../pages/SignIn/SignIn";
import AllEvents from "../pages/Events/AllEvents";
import CreateEvent from "../pages/Events/CreateEvent";
import EventDetails from "../pages/Events/EventDetails";
import MyBookings from "../pages/MyBookings/MyBookings";
import ManageEvents from "../pages/Events/ManageEvents";
import UpdateEvent from "../pages/Events/UpdateEvent";
import NotFound from "../pages/NotFound/NotFound";

const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "all-events",
        Component: AllEvents,
      },

      // privet route
      {
        path: "create-event",
        element: <CreateEvent />,
      },
      {
        path: "events",
        element: <EventDetails />,
      },
      {
        path: "myBookings",
        element: <MyBookings />,
      },
      {
        path: "manageEvents",
        element: <ManageEvents />,
      },
      {
        path: "updateEvent",
        element: <UpdateEvent />,
      },

      // auth related
      {
        path: "signIn",
        Component: SignIn,
      },
      {
        path: "register",
        Component: Register,
      },
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);

export default router;
