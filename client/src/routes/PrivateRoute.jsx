import { Navigate, Outlet } from "react-router";
import { useAuth } from "../context/auth.context";
import { Spinner } from "@chakra-ui/react";

export default function PrivateRoute(){
    const { isAuthenticated, loading } = useAuth()

    if (loading) {
        return <Spinner />
    }

    return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />

}