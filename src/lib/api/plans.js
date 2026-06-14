import { serverFetch } from "../core/server";

export const getPlanById = async(planId) => {
    // console.log("Planning er pundedi agun" , planId)
    return serverFetch(`/api/plans?plan_id=${planId}`);
}