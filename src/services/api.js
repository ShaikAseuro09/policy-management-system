import axios from "axios";

// Axios instance
const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
});

// Fetch Claims (mapped from users)
export const getClaims = async () => {
  try {
    const response = await api.get("/users");

    // Add mock claim data
    return response.data.map((user) => ({
      ...user,
      policyNumber: `POL-${user.id * 100}`,
      amount: user.id * 1200,
      status: Math.random() > 0.5 ? "Approved" : "Pending",
    }));
  } catch (error) {
    console.error("API Error:", error);
    return [];
  }
};