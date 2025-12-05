export interface Course {
  id: string;
  title: string;
  duration: string;
  description: string;
  icon: string;
}

export interface AdmissionFormData {
  name: string;
  fatherName: string;
  phone: string;
  email: string;
  course: string;
  gender: string;
  address: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}