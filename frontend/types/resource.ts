export interface Resource {
  name: string;
  type: string;
  latitude: number;
  longitude: number;
  address: string;
  phone: string;
  source: string;
}

export interface ResourceResponse {
  success: boolean;
  city: string;
  state: string;
  country: string;

  latitude: number;
  longitude: number;

  resource_type: string;

  count: number;

  radius: number;

  data: Resource[];
}