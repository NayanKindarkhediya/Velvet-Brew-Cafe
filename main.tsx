import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import "./index.css";
import Store from "./Store";
import { Login, Dashboard } from "./Admin";
const NotFound = () => (
  <main className="grid min-h-screen place-items-center text-center">
    <div>
      <h1 className="font-serif text-5xl">404</h1>
      <p className="my-4">That page isn't on our menu.</p>
      <Link className="btn bg-espresso text-cream" to="/">
        Back home
      </Link>
    </div>
  </main>
);
createRoot(document.getElementById("root")!).render(
  <MotionConfig reducedMotion="user">
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Store />} />
        <Route path="/admin/login" element={<Login />} />
        <Route path="/admin" element={<Dashboard />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  </MotionConfig>,
);
