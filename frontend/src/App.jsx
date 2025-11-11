import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

// Auth
import Login from "./pages/Login";
import Register from "./pages/Register";

// Quiz pages
import Dashboard from "./pages/Dashboard";
import CreateQuiz from "./pages/CreateQuiz";
import UpdateQuiz from "./pages/UpdateQuiz";

// Question pages
import ManageQuestions from "./pages/ManageQuestions";
import CreateQuestion from "./pages/CreateQuestion";
import UpdateQuestion from "./pages/UpdateQuestion";

// Result pages
import ResultPage from "./pages/ResultPage";
import UserResults from "./pages/UserResults";

function App() {
  return (
    <div>
      {/* ✅ Navbar now renders safely within the BrowserRouter */}
      <Navbar />

      <main style={{ padding: "20px" }}>
        <Routes>
          {/* Default route */}
          <Route path="/" element={<Navigate to="/login" replace />} />

          {/* Public routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected routes */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/quiz/create"
            element={
              <ProtectedRoute>
                <CreateQuiz />
              </ProtectedRoute>
            }
          />
          <Route
            path="/quiz/update/:id"
            element={
              <ProtectedRoute>
                <UpdateQuiz />
              </ProtectedRoute>
            }
          />
          <Route
            path="/questions"
            element={
              <ProtectedRoute>
                <ManageQuestions />
              </ProtectedRoute>
            }
          />
          <Route
            path="/question/create"
            element={
              <ProtectedRoute>
                <CreateQuestion />
              </ProtectedRoute>
            }
          />
          <Route
            path="/question/update/:id"
            element={
              <ProtectedRoute>
                <UpdateQuestion />
              </ProtectedRoute>
            }
          />
          <Route
            path="/results/:id"
            element={
              <ProtectedRoute>
                <ResultPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/my-results"
            element={
              <ProtectedRoute>
                <UserResults />
              </ProtectedRoute>
            }
          />

          {/* 404 fallback */}
          <Route path="*" element={<div>404 - Page Not Found</div>} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
