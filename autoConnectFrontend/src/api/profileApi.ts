import api from "./api";

export const getProfile=(id:string)=>{
    return api.get(`/profile/${id}`);
}

export const updateProfile=(id:string,data:{
    name: string;
    email: string;
})=>{
    return api.put(`/profile/update/${id}`,data);
}