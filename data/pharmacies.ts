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

export const pharmacyItems: Pharmacy[] = [
  {
    name: "Sarıyer Eczanesi",
    dist: "Sarıyer",
    address: "Sarıyer Mah. No:1",
    phone: "0212 123 45 67",
    loc: "41.1676,29.0567",
  },
  {
    name: "Tarabya Eczanesi",
    dist: "Sarıyer",
    address: "Tarabya Mah. No:12",
    phone: "0212 234 56 78",
    loc: "41.1186,29.0508",
  },
  {
    name: "Kilyos Eczanesi",
    dist: "Sarıyer",
    address: "Kilyos Mah. No:5",
    phone: "0212 345 67 89",
    loc: "41.1956,29.0890",
  },
  {
    name: "Ayazağa Eczanesi",
    dist: "Sarıyer",
    address: "Ayazağa Mah. No:23/A",
    phone: "0212 456 78 90",
    loc: "41.1153,29.0098",
  },
  {
    name: "Maslak Eczanesi",
    dist: "Sarıyer",
    address: "Maslak Mah. No:45",
    phone: "0212 567 89 01",
    loc: "41.1158,29.0124",
  },
  {
    name: "Yeniköy Eczanesi",
    dist: "Sarıyer",
    address: "Yeniköy Mah. No:8",
    phone: "0212 678 90 12",
    loc: "41.1524,29.0625",
  },
];
