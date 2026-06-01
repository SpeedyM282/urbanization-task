export type ObjectStatus = 'active' | 'inactive';

export interface GeoObject {
  id: string;
  name: string;
  description: string;
  status: ObjectStatus;
  lat: number;
  lng: number;
  createdAt: string;
  isPolygon?: boolean;
}

export interface ObjectFormData {
  name: string;
  description: string;
  status: ObjectStatus;
  lat: string;
  lng: string;
}

export interface FormErrors {
  name?: string;
  description?: string;
  status?: string;
  lat?: string;
  lng?: string;
}
