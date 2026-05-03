import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Layout from "./components/layout/Layout";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import TaskForm from "./pages/TaskForm";
import TaskDetails from "./pages/TaskDetails";
import Login from "./pages/Login";

const PrivateRoute = ({ children }) => {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
};

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/login" element={<Login />} />
    <Route
      path="/dashboard"
      element={
        <PrivateRoute>
          <Layout>
            <Dashboard />
          </Layout>
        </PrivateRoute>
      }
    />
    <Route
      path="/tasks/new"
      element={
        <PrivateRoute>
          <Layout>
            <TaskForm />
          </Layout>
        </PrivateRoute>
      }
    />
    <Route
      path="/tasks/:id/edit"
      element={
        <PrivateRoute>
          <Layout>
            <TaskForm />
          </Layout>
        </PrivateRoute>
      }
    />
    <Route
      path="/tasks/:id"
      element={
        <PrivateRoute>
          <Layout>
            <TaskDetails />
          </Layout>
        </PrivateRoute>
      }
    />
  </Routes>
);

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
};

export default App;
