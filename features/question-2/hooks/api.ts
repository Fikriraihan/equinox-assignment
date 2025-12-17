import { apiCall } from "@/lib/api";
import { BerryDetail, BerryListResponse } from "../types";

export const fetchAllBerries = async () => {  
  return apiCall<BerryListResponse>({
    baseUrl: "https://pokeapi.co/api/v2/berry?limit=100",
  });
};

export const fetchBerryDetail = async (url: string) => {
  return apiCall<BerryDetail>({
    baseUrl: url,
  });
};
