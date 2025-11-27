import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./component/Login";
import Home from "./component/Home";
import Header from "./component/Header";
import ListEmployeeComponent from "./component/ListEmployeeComponent";
import EmployeeComponent from "./component/EmployeeComponent";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* Home should open FIRST */}
        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route 
          path="/employees" 
          element={
            <>
              <Header />
              <ListEmployeeComponent />
            </>
          } 
        />

        <Route 
          path="/add-employee" 
          element={
            <>
              <Header />
              <EmployeeComponent />
            </>
          } 
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;
