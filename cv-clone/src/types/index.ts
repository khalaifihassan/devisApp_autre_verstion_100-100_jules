export interface User {
  uid: string;
  email: string | null;
  displayName: string | null;
}

export interface Cv {
  id: string;
  title: string;
  template: string;
  data: any; // Remplacez "any" par une interface plus spécifique pour les données de CV
  createdAt: Date;
}
