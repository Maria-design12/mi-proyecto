

import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router";
import Root from "./Root";
import HomeSection from "./components/HomeSection";

import AboutSection from "./components/AboutSection";
import TrabajosSection from "./components/TrabajosSection";
import ContactSection from "./components/ContactSection";
import "./index.css";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />, 
    children: [
    
       { index: true, element: <HomeSection /> },
      { path: "sobre-mi", element: <AboutSection /> },  
      { path: "trabajos", element: <TrabajosSection /> }, 
      { path: "contacto", element: <ContactSection /> },  
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
