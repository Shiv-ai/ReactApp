import axios from "axios";

const BASE_URL = "https://localhost:7126/api";

export const generateToken = async () => {

  const response = await axios.post(

    `${BASE_URL}/TokenGenerate/Token_Generate`

  );

  return response.data;

};
export const checkDuplicateAadhaarService = async (hashList) => {

  const token = localStorage.getItem("token");

  const response = await axios.post(

    `${BASE_URL}/CheckAadhaarAP/Check_DuplicateAadhaar`,

    {

      hashAadhaar: hashList

    },

    {

      headers: {

        Authorization: `Bearer ${token}`,

        "Content-Type": "application/json"

      }

    }

  );

  return response.data;

};