export class AuthRequest {
  name: string;
  email: string;
  password: string; // frontend sends plain password
  role: string;
  phone: string;
  addresses: AddressRequest[];

  
}

export interface AddressRequest {
  label: string;
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  isDefault: boolean;
}
