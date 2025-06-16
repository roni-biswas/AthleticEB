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
import PrivateRoute from "./PrivateRoute";
import Loading from "../components/Loading";
import BookEvent from "../pages/BookEvent/BookEvent";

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
      // private route
      {
        path: "book-event",
        element: (
          <PrivateRoute>
            <BookEvent />
          </PrivateRoute>
        ),
      },
      {
        path: "create-event",
        element: (
          <PrivateRoute>
            <CreateEvent />
          </PrivateRoute>
        ),
      },
      {
        path: "eventDetails/:id",
        loader: ({ params }) =>
          fetch(`${import.meta.env.VITE_BASE_URL}/events/${params.id}`),
        element: (
          <PrivateRoute>
            <EventDetails />
          </PrivateRoute>
        ),
        hydrateFallbackElement: <Loading />,
      },
      {
        path: "myBookings",
        element: (
          <PrivateRoute>
            <MyBookings />
          </PrivateRoute>
        ),
      },
      {
        path: "manageEvents",
        element: (
          <PrivateRoute>
            <ManageEvents />
          </PrivateRoute>
        ),
      },
      {
        path: "updateEvent/:id",
        loader: ({ params }) =>
          fetch(`${import.meta.env.VITE_BASE_URL}/events/${params.id}`),
        element: (
          <PrivateRoute>
            <UpdateEvent />
          </PrivateRoute>
        ),
        hydrateFallbackElement: <Loading />,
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
