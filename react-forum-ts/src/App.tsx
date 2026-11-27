import "./App.css";
import { Route, Routes } from "react-router";
import RegisterPage from "./pages/RegisterPage/RegisterPage";
import LoginPage from "./pages/LoginPage/LoginPage";
import PublicRoutes from "./routes/PublicRoutes";
import PrivateRoutes from "./routes/PrivateRoutes";
import Dashboard from "./pages/Dashboard/Dashboard";
function App() {
  return (
    <Routes>
      <Route element={<PublicRoutes></PublicRoutes>}>
        <Route index element={<RegisterPage></RegisterPage>}></Route>
        <Route path="/login" element={<LoginPage></LoginPage>}></Route>
      </Route>
      <Route element={<PrivateRoutes></PrivateRoutes>}>
        <Route path="/dashboard" element={<Dashboard></Dashboard>}></Route>
      </Route>
    </Routes>
  );
}

export default App;
