import { Routes, Route } from "react-router";

import Dashboard from "../pages/dashboard";
import LoginPage from "../pages/login";
import PrivateRoute from "./PrivateRoute";

export default function AppRoutes(){
    return (
        <Routes>
            {/*<Route path="*" element={<div>404 Pagina nao encontrada</div>} />*/}
            <Route path="/login" element={<LoginPage />} />

            <Route path="/" element={<PrivateRoute />}>
                <Route path="/dashboard" element={<Dashboard />} />
            </Route>

        </Routes>
    )
}