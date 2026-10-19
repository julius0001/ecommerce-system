import axios from "axios";

const api = axios.create({
    baseURL: "http://127.0.0.1:8000/api",
    headers: {
        "Content-Type": "application/json",
    },
});


/*
|--------------------------------------------------------------------------
| Request Interceptor
|--------------------------------------------------------------------------
| Automatically attaches the access token to every request.
|--------------------------------------------------------------------------
*/

api.interceptors.request.use(
    (config) => {

        const accessToken =
            localStorage.getItem("access");

        if (accessToken) {

            config.headers.Authorization =
                `Bearer ${accessToken}`;
        }

        return config;
    },

    (error) => {
        return Promise.reject(error);
    }
);


/*
|--------------------------------------------------------------------------
| Response Interceptor
|--------------------------------------------------------------------------
| If the access token expires:
|
| 1. Get the refresh token
| 2. Request a new access token
| 3. Save the new access token
| 4. Retry the original request
|--------------------------------------------------------------------------
*/

api.interceptors.response.use(

    (response) => {
        return response;
    },

    async (error) => {

        const originalRequest = error.config;

        /*
        Only attempt refresh when:
        - Server returns 401
        - Request has not already been retried
        */

        if (
            error.response?.status === 401 &&
            !originalRequest._retry
        ) {

            originalRequest._retry = true;

            const refreshToken =
                localStorage.getItem("refresh");

            /*
            No refresh token means
            the user must log in again.
            */

            if (!refreshToken) {

                localStorage.removeItem("access");
                localStorage.removeItem("refresh");

                window.location.href = "/login";

                return Promise.reject(error);
            }

            try {

                /*
                Request a new access token.
                */

                const response = await axios.post(
                    "http://127.0.0.1:8000/api/auth/token/refresh/",
                    {
                        refresh: refreshToken,
                    }
                );

                const newAccessToken =
                    response.data.access;

                /*
                Save the new access token.
                */

                localStorage.setItem(
                    "access",
                    newAccessToken
                );

                /*
                Update the original request.
                */

                originalRequest.headers.Authorization =
                    `Bearer ${newAccessToken}`;

                /*
                Retry the original request.
                */

                return api(originalRequest);

            } catch (refreshError) {

                /*
                Refresh token is also invalid/expired.
                User must log in again.
                */

                localStorage.removeItem("access");
                localStorage.removeItem("refresh");

                window.location.href = "/login";

                return Promise.reject(
                    refreshError
                );
            }
        }

        return Promise.reject(error);
    }
);

export default api;