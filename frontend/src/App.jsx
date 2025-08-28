import React from "react";
import Registration from "./components/Registration";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./components/Login";
import Message from "./components/Message";
import Sidebar from "./components/Sidebar";
import SidebarChat from "./components/SidebarChat";

export const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Registration />} />
          <Route path="/login" element={<Login />} />
          <Route path="/message" element={<Message />} />
          <Route path="/sidebar" element={<Sidebar />} />
          <Route path="/sidebarchat/:id" element={<SidebarChat />} />

        </Routes>
      </BrowserRouter>
    </div>
  );
};
