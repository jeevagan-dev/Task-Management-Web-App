import axios from "axios";

const API = axios.create({baseURL :"https://YourApi:5001/api"}); //change to you backend Api

API.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if(token){
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
})


export default API;