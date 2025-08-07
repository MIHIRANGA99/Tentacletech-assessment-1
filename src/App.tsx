import { Route, Routes, useNavigate } from "react-router";
import "./App.css";
import Trending from "./pages/Trending";
import Settings from "./pages/Settings";
import BottomNav from "./Components/BottomNav/BottomNav";
import navButtons from "./const/NavButtons";
import { useEffect } from "react";

function App() {
  const navigate = useNavigate();

  useEffect(() => {
    navigate("/trending");
  }, [])
  
  return (
    <>
      <Routes>
        <Route index path="/trending" element={<Trending />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
      <BottomNav navButtons={navButtons} />
    </>
  );
}

export default App;
