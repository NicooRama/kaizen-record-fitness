import axios from "axios";
import {config} from "./config";

const token = localStorage.getItem('token');

const apiAxiosConfig: any = {
    baseURL: `${config.apiUrl}/api`,
}

const authAxiosConfig: any = {
    baseURL: `${config.authenticationApiUrl}/api`,
}

const axiosConfigs = [apiAxiosConfig, authAxiosConfig];

const setConfigAuthorizationHeader = (config: any) => {
    config.headers = {
        Authorization: `Bearer ${token}`
    }
};

if(token) {
    axiosConfigs.forEach(axiosConfig => setConfigAuthorizationHeader(axiosConfig));
}

export const fitnessApiAxiosInstance = axios.create(apiAxiosConfig);

export const authAxiosInstance = axios.create(authAxiosConfig);

const axiosInstances = [fitnessApiAxiosInstance, authAxiosInstance];

export const setAuthorizationHeader = (token: string) => {
    axiosInstances.forEach(axiosInstance => axiosInstance.defaults.headers.common.Authorization = `Bearer ${token}`);
}

export const deleteAuthorizationHeader = () => {
    axiosInstances.forEach(axiosInstance => axiosInstance.defaults.headers.common.Authorization = ``);
};
