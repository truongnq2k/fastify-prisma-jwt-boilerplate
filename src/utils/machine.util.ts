import { machineId } from "node-machine-id";

export const getMachineId = async () => {
  try {
    const id = await machineId(); // Lấy machine ID (dựa trên MAC, CPU, disk, v.v.)
    return id;
  } catch (error) {
    console.error("Error getting machine ID:", error);
    return null;
  }
};
