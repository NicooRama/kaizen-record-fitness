const token = localStorage.getItem('token');

export const useLoggedIn = () => {
    return !!token;
}
