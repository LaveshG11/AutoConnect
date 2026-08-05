import api from "./api";

export const getPassengerDashboard=(id:string)=>{
    return api.get(`/passenger/dashboard/${id}`);
}