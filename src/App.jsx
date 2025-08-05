import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Student from "./pages/Student";
import Layout from "./pages/Layout";

const App = () => {
  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index={true} element={<Home />} />
          <Route path="/student" element={<Student />} />
        </Route>
      </Routes>
    </div>
  );
};

export default React.memo(App);
