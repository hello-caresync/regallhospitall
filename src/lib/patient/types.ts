export type FamilyProfile = "self" | "parents" | "children";

export type PatientTab = "vault" | "queue" | "symptoms" | "discharge";

export type QueueToken = {
  id: string;
  token_number: string;
  profile_scope: FamilyProfile;
  status: string;
  current_serving_number: number | null;
  patients_ahead: number | null;
  estimated_wait_minutes: number | null;
  created_at: string;
};

export type Prescription = {
  id: string;
  medication_name: string;
  dosage: string;
  frequency: string;
  profile_scope: FamilyProfile;
  active: boolean;
};

export type MedicalRecord = {
  id: string;
  title: string;
  source: string;
  record_date: string;
  profile_scope: FamilyProfile;
};

export type DischargeProgress = {
  id: string;
  profile_scope: FamilyProfile;
  doctor_signoff: boolean;
  pharmacy_clearance: boolean;
  insurance_approval: boolean;
  ready_to_go: boolean;
};

export type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

export const FAMILY_PROFILE_LABELS: Record<FamilyProfile, string> = {
  self: "Self",
  parents: "Parents",
  children: "Children",
};

export function routeSymptomToDepartment(symptoms: string): string {
  const text = symptoms.toLowerCase();

  if (
    /chest|heart|palpitation|cardiac|bp|blood pressure|cholesterol/.test(text)
  ) {
    return "Cardiology";
  }

  if (/skin|rash|acne|eczema|dermat|itch|mole/.test(text)) {
    return "Dermatology";
  }

  if (/headache|migraine|seizure|numbness|stroke|neuro/.test(text)) {
    return "Neurology";
  }

  if (/cough|asthma|breath|lung|respiratory|wheez/.test(text)) {
    return "Pulmonology";
  }

  if (/stomach|abdom|nausea|digest|bowel|liver/.test(text)) {
    return "Gastroenterology";
  }

  if (/bone|joint|fracture|arthritis|ortho|knee|back pain/.test(text)) {
    return "Orthopedics";
  }

  return "General Medicine";
}

export function generateQueueTokenNumber(): string {
  return `Q-${Date.now().toString().slice(-6)}`;
}
