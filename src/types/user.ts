export interface User {
  id: string;
  name: string;
  zipcode: string | number;
  createdAt?: string;
  updatedAt?: string;
  latitude?: number;
  longitude?: number;
  timezone?: number;
}

export type UserFormValues = {
  name: string;
  zipcode: string;
};
