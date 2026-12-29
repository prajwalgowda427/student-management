import { BrowserRouter as Router, Navigate, Route, Routes } from "react-router-dom";
import Home from "./Home";
import NavBar from "./component/common/NavBar";
import Footer from "./component/common/Footer";
import StudentsView from "./component/student/StudentsView";
import AddStudent from "./component/student/AddStudent";
import EditStudent from "./component/student/EditStudent";
import StudentProfile from "./component/student/StudentProfile";

function App() {
  return (
    <main className="min-h-screen flex flex-col bg-green-400">
      <Router>
        <NavBar />
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/view-students" element={<StudentsView />} />
            <Route path="/add-students" element={<AddStudent />} />
            <Route path="/edit-student/:id" element={<EditStudent />} />
            <Route path="/student-profile/:id" element={<StudentProfile />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
        <Footer />
      </Router>
    </main>
  );
}

export default App;
