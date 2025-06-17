import React from "react";
import { Outlet } from "react-router";
import NavBar from "../pages/Shared/NavBar";
import Footer from "../pages/Shared/Footer";
import DynamicTitle from "../components/DynamicTitle";

const MainLayout = () => {
  return (
    <>
      <DynamicTitle />
      <NavBar />
      <Outlet />
      <Footer />
    </>
  );
};

export default MainLayout;
