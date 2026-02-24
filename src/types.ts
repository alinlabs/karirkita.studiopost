export type ContactType = 'website' | 'email' | 'phone' | 'whatsapp' | 'other';

export interface ContactItem {
  id: string;
  type: ContactType;
  value: string;
}

export type ApplyMethodType = 'email' | 'whatsapp' | 'walkin' | '';

export interface ApplyMethod {
  type: ApplyMethodType;
  value: string;
}

export interface JobData {
  companyName: string;
  jobTitle: string;
  location: string;
  qualifications: string[];
  terms: string[];
  benefits: string[];
  qrLink: string;
  applyMethod: ApplyMethod;
  logoUrl: string | null;
  contentImageUrl: string | null;
  themeColor: string;
  salary: string;
  paymentMethod: string;
  isLogoWrapped: boolean;
  logoRadius: number;
  showSalary: boolean;
  description: string;
  contacts: ContactItem[];
}

export const INITIAL_DATA: JobData = {
  companyName: "Nama Perusahaan",
  jobTitle: "Staff Administrasi",
  location: "Jakarta Pusat",
  qualifications: [
    "Pria/Wanita",
    "Usia maks 27 tahun",
    "Pendidikan min SMA/SMK",
    "Jujur dan Teliti",
    "Mampu bekerja dalam tim"
  ],
  terms: [
    "Domisili Jakarta",
    "Bersedia lembur jika dibutuhkan",
    "Memiliki laptop pribadi",
    "Sehat jasmani dan rohani"
  ],
  benefits: [
    "Tunjangan",
    "Bonus Tahunan",
    "BPJS"
  ],
  qrLink: "",
  applyMethod: {
    type: '',
    value: ''
  },
  logoUrl: null,
  contentImageUrl: null,
  themeColor: "#2563EB", // blue-600
  salary: "4,500,000",
  paymentMethod: "Bulan",
  isLogoWrapped: true,
  logoRadius: 8,
  showSalary: true,
  description: "Kami mencari kandidat yang berdedikasi dan memiliki semangat tinggi untuk bergabung dengan tim kami. Posisi ini menawarkan kesempatan untuk berkembang dalam lingkungan kerja yang dinamis dan profesional.",
  contacts: [
    { id: '1', type: 'website', value: 'www.perusahaan.com' },
    { id: '2', type: 'email', value: 'hrd@perusahaan.com' },
    { id: '3', type: 'phone', value: '0812-3456-7890' }
  ]
};
