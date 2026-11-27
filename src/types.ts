export type Language = 'de' | 'ru';

export interface ServiceItem {
  id: string;
  iconName: string;
  title: string;
  subtitle: string;
  description: string;
  details: string[];
  duration: string;
  costCoverage: string;
}

export interface AreaInfo {
  plz: string;
  name: string;
  region: 'Hamburg' | 'Geesthacht / Umland';
  available: boolean;
}

export interface BookingFormData {
  fullName: string;
  phone: string;
  email: string;
  dueDate: string;
  plz: string;
  city: string;
  insuranceType: 'gesetzlich' | 'privat';
  insuranceName: string;
  preferredLanguage: 'de' | 'ru' | 'both';
  services: string[];
  message: string;
}
