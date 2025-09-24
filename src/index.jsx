import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Routes, Route } from "react-router-dom";

import Home from "./pages/home";
import InternalLesson from "./pages/lessons/internalLesson/internalLesson.component";

const root = createRoot(document.getElementById('root'))

root.render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/lesson/:id" element={<InternalLesson />} />
    </Routes>
  </BrowserRouter>
)