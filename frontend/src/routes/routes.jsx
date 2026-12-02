import { lazy } from "react";
import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "../components/ProtectedRoute";

const Home = lazy(() => import("../pages/Home"));
const Section = lazy(() => import("../pages/Section"));
const DishDetail = lazy(() => import("../pages/DishDetail"));
const DishForm = lazy(() => import("../pages/DishForm"));
const Chefs = lazy(() => import("../pages/Chefs"));
const ChefDetail = lazy(() => import("../pages/ChefDetail"));
const ChefForm = lazy(() => import("../pages/ChefForm"));
const Login = lazy(() => import("../pages/Login"));
const Register = lazy(() => import("../pages/Register"));
const Users = lazy(() => import("../pages/Users"));
const ErrorPage = lazy(() => import("../pages/ErrorPage"));

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/sections/:slug" element={<Section />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route
        path="/dishes/new"
        element={<ProtectedRoute><DishForm /></ProtectedRoute>}
      />
      <Route path="/dishes/:id" element={<DishDetail />} />
      <Route
        path="/dishes/:id/edit"
        element={<ProtectedRoute><DishForm /></ProtectedRoute>}
      />
      <Route path="/chefs" element={<Chefs />} />
      <Route path="/chefs/:id" element={<ChefDetail />} />
      <Route
        path="/chefs/new"
        element={<ProtectedRoute><ChefForm /></ProtectedRoute>}
      />
      <Route
        path="/chefs/:id/edit"
        element={<ProtectedRoute><ChefForm /></ProtectedRoute>}
      />
      <Route
        path="/users"
        element={
          <ProtectedRoute roles={["superadmin"]}>
            <Users />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<ErrorPage message="Página no encontrada" />} />
    </Routes>
  );
}
