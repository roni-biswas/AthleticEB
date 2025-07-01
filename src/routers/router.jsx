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
import About from "../pages/About/About";
import Contact from "../pages/Contact/Contact";

const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    children: [
      {
        index: true,
        Component: Home,
        handle: { title: "Home" },
      },
      {
        path: "all-events",
        Component: AllEvents,
        handle: { title: "All Events" },
      },
      {
        path: "about",
        Component: About,
        handle: { title: "About Us" },
      },
      {
        path: "contact",
        Component: Contact,
        handle: { title: "Contact Us" },
      },
      // private route
      {
        path: "book-event",
        element: (
          <PrivateRoute>
            <BookEvent />
          </PrivateRoute>
        ),
        handle: { title: "Book Event" },
      },
      {
        path: "create-event",
        element: (
          <PrivateRoute>
            <CreateEvent />
          </PrivateRoute>
        ),
        handle: { title: "Create my event" },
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
        handle: { title: "Event Details" },
      },
      {
        path: "myBookings",
        element: (
          <PrivateRoute>
            <MyBookings />
          </PrivateRoute>
        ),
        handle: { title: "My Bookings" },
      },
      {
        path: "manageEvents",
        element: (
          <PrivateRoute>
            <ManageEvents />
          </PrivateRoute>
        ),
        handle: { title: "Manage your Events" },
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
        handle: { title: "Update your Event" },
      },

      // auth related
      {
        path: "signIn",
        Component: SignIn,
        handle: { title: "Login Page" },
      },
      {
        path: "register",
        Component: Register,
        handle: { title: "Register Page" },
      },
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);

export default router;
