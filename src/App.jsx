import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import AllMembers from "./pages/AllMembers";
import AddMember from "./pages/AddMember";
import ActiveMembers from "./pages/ActiveMembers";
import InactiveMembers from "./pages/InactiveMembers";
import About from "./pages/About";

function App() {
  return (
    <>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/members" element={<AllMembers />} />
          <Route path="/add-member" element={<AddMember />} />
          <Route path="/edit-member/:id" element={<AddMember />} />
          <Route path="/active-members" element={<ActiveMembers />} />
          <Route path="/inactive-members" element={<InactiveMembers />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </div>
    </>
  );
}

export default App;