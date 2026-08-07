import { api } from "../../api/api";

export async function getOrganizations() {
    const res = await api.get("/organizations");

    return res.data.data;
}