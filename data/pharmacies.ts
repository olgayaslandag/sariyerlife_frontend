export interface Pharmacy {
  name: string;
  dist: string;
  address: string;
  phone: string;
  loc: string;
}

export type PharmacyApiResponse = {
  success: boolean;
  result: Pharmacy[];
};
