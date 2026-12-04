import api from "./api";

export async function getAllStadiums() {
    const {data}  = await api.get("/stadiums/all");
    return data;
}

export async function getFreeStadiums() {
    const {data}  = await api.get("/stadiums/free");
    return data;
}

export async function createStadium(stadium) {
    const {data} = await api.post("/stadiums/save",stadium);
    return data;
}

export async function updateStadium(id, stadium){
    const{data} = await api.put(`/stadiums/update/${id}`, stadium);
    return data;
} 

export async function deleteStadium(id){
    const {data} = await api.delete(`/stadiums/delete/${id}`);
    return data;
}

