import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function StaffRoute({ children }) {
    const { isAuthenticated, profileLoading, user } = useAuth();

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    if (profileLoading) {
        return (
            <div className="mx-auto max-w-7xl px-6 py-16 text-center text-gray-600">
                Checking staff access...
            </div>
        );
    }

    if (!user) {
        return (
            <div className="mx-auto max-w-7xl px-6 py-16 text-center text-red-700">
                We could not verify your account permissions. Please sign in
                again and try once more.
            </div>
        );
    }

    if (!user.is_staff) {
        return <Navigate to="/" replace />;
    }

    return children;
}

export default StaffRoute;
