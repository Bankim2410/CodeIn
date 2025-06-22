import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "../pages/Login";
import Home from "../pages/Home";
import Signup from "../pages/Signup";
import Dashboard from "../pages/Dashboard";
import Contest from "../pages/CreateContest";
import Leaderboard from "../pages/Leaderboard";
import AddProblem from "@/pages/AddProblem";
import ContestPage from "@/pages/ContestPage";

export default function AppRoutes() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/create-contest" element={<Contest />}/>
        <Route path="/add-problem/:contestId" element={<AddProblem />} />
        <Route path="/contests/:contestid" element={<ContestPage />} />
        <Route path="/leaderboard/:contestid" element={<Leaderboard />} />
      </Routes>
    </Router>
  );
}
