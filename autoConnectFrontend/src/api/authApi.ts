import api from "./api";

export const signup = (data:{
    name: string;
    number: string;
    role: string;
    email: string;
})=>{
    return api.post("/auth/signup",data);
}

export const login = (data:{
    name: string;
    number: string;
    role: string;
})=>{
    return api.post("/auth/login",data);
}