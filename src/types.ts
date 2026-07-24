export type UserRole = "splash" | "patient" | "doctor";

export interface PatientProfile {
  name: string;
  age: number | string;
  gender: "أنثى" | "ذكر" | "";
  weight: number | string;
  height: number | string;
  bloodType: "A+" | "A-" | "B+" | "B-" | "AB+" | "AB-" | "O+" | "O-" | "غير معروف";
  chronicConditions: string;
  allergies: string;
  medications: string;
  medicalHistory: string;
}

export interface SymptomAnalysisResult {
  followUpQuestions?: string[];
  differentialDiagnoses: Array<{
    condition: string;
    probability: string;
    description: string;
  }>;
  possibleCauses: string;
  suggestedLabTests: string[];
  redFlagSymptoms: string[];
  triageLevel: "طفيف" | "متوسط" | "عاجل" | "طوارئ" | string;
  generalAdvice: string;
  disclaimer: string;
}

export interface ChatMessage {
  id: string;
  sender: "user" | "ai";
  text: string;
  timestamp: string;
}

export interface HealthRecordItem {
  id: string;
  type: "symptom" | "lab" | "visit" | "prescription" | "report";
  title: string;
  date: string;
  notes: string;
  fileUrl?: string;
  doctorName?: string;
  tags?: string[];
}

export interface MedicationReminder {
  id: string;
  drugName: string;
  dose: string;
  time: string;
  frequency: string;
  active: boolean;
  takenToday: boolean;
  type: "medication" | "appointment";
}

export interface PrescriptionItem {
  drugName: string;
  dose: string;
  frequency: string;
  duration: string;
  notes?: string;
}

export interface MedicalPrescription {
  id: string;
  prescriptionNumber: string;
  patientName: string;
  patientAge: string | number;
  patientGender: string;
  date: string;
  doctorName: string;
  doctorSpecialty: string;
  doctorPhone: string;
  clinicAddress: string;
  diagnosis: string;
  medications: PrescriptionItem[];
  instructions: string;
}

export interface PatientVisit {
  id: string;
  date: string;
  chiefComplaint: string;
  diagnosis: string;
  notes: string;
  labResults?: string;
  imageUrl?: string;
}

export interface DoctorPatient {
  id: string;
  name: string;
  age: number | string;
  gender: string;
  phone: string;
  bloodType: string;
  chronicConditions: string;
  allergies: string;
  lastVisitDate: string;
  notes: string;
  prescriptions: MedicalPrescription[];
  visitHistory: PatientVisit[];
}

export interface LabAnalysisResult {
  testTitle: string;
  summary: string;
  parsedResults: Array<{
    parameter: string;
    value: string;
    referenceRange: string;
    status: string;
    note: string;
  }>;
  doctorReviewNeeded: boolean;
  recommendations: string;
  disclaimer: string;
}

export interface FirstAidTopic {
  id: string;
  title: string;
  category: string;
  severity: "عالية" | "متوسطة" | "حرجة";
  iconName: string;
  summary: string;
  steps: string[];
  warnings: string[];
  emergencyCall: string;
}
