'use server';

import { serverMutation } from "../core/server";

// const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:5000";

// export const createJob = async(newJobData) => {
//     const res = await fetch(`${baseUrl}/api/jobs`, {
//         method: 'POST',
//         headers: {
//             'content-type': 'application/json',
//         },
//         body: JSON.stringify(newJobData),
//     });

//     return res.json();
// }

export const createJob = async (newJobData) => {
    return serverMutation('/api/jobs', newJobData);
}