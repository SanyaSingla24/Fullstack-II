import { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import { StudentProvider } from "./context/StudentContext";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Login from "./pages/Login";
import TaskManager from "./pages/TaskManager";
import Profile from "./pages/Profile";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    sessionStorage.getItem("isLoggedIn") === "true"
  );

  return (
    <BrowserRouter>
      <StudentProvider>
        <Navbar isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/login"element={<Login setIsLoggedIn={setIsLoggedIn}/>}/>
          <Route path="/tasks" element={<ProtectedRoute isLoggedIn={isLoggedIn} ><TaskManager /></ProtectedRoute> } />

          <Route path="/profile" element={ <ProtectedRoute isLoggedIn={isLoggedIn} ><Profile /> </ProtectedRoute>  } />

        </Routes>

      </StudentProvider>
    </BrowserRouter>
  );
}

export default App;