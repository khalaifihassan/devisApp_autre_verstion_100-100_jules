export interface User {
  uid: string;
  email: string | null;
  name?: string | null;
}

export interface Cv {
  id: string;
  title: string;
  content: any; // Nous affinerons ce type plus tard
  createdAt: Date;
  updatedAt: Date;
}
