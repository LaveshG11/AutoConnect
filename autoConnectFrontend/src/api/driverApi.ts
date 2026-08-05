import api from "./api";

export const getDriverDashboard=(id:string)=>{
    return api.get(`/driver/dashboard/${id}`);
}