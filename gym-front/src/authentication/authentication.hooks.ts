const token = localStorage.getItem('token');

export const useLoggedIn = () => {
    return !!token;
}

export const useIsAdmin = () => {
    return true;
}
