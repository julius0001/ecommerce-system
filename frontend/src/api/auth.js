import api from "./axios";

export const loginUser = async (
    username,
    password
) => {

    const response = await api.post(
        "/auth/login/",
        {
            username,
            password,
        }
    );

    return response.data;
};

export const registerUser = async (
    username,
    email,
    first_name,
    last_name,
    password,
    password_confirmation
) => {

    const response = await api.post(
        "/auth/register/",
        {
            username,
            email,
            first_name,
            last_name,
            password,
            password_confirmation,
        }
    );

    return response.data;
};

export const getProfile = async () => {
    const response = await api.get("/auth/profile/");
    return response.data;
};

export const updateProfile = async (profile) => {
    const response = await api.patch("/auth/profile/", profile);
    return response.data;
};

export const logoutUser = () => {

    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
};