import api from "@/services/api";
import { ResourceResponse } from "@/types/resource";

export async function getNearbyResources(
  lat: number,
  lon: number,
  type: string,
  radius = 10000
): Promise<ResourceResponse> {
  const response = await api.get<ResourceResponse>(
    "/resources/nearby",
    {
      params: {
        lat,
        lon,
        type,
        radius,
      },
    }
  );

  return response.data;
}

export interface CitySearchResult {
  city: string;
  state: string;
  country: string;
  lat: number;
  lon: number;
}

export async function searchCity(
  query: string
): Promise<CitySearchResult[]> {
  const response = await api.get<CitySearchResult[]>(
    "/resources/search-city",
    {
      params: {
        q: query,
      },
    }
  );

  return response.data;
}