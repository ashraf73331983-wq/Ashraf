import React, { useState, useEffect } from "react";
import {
  PatientProfile,
  HealthRecordItem,
  MedicationReminder,
  DoctorPatient,
} from "./types";
import {
  getSavedProfile,
  saveProfile,
  getSavedHealthRecords,
  saveHealthRecords,
  getSavedReminders,
  saveReminders,
  getSavedDoctorPatients,
  saveDoctorPatients,
} from "./data/mockData";

import { SplashScreen } from "./components/SplashScreen";
import { HeaderNavbar } from "./components/HeaderNavbar";
import { PatientProfileModal } from "./components/patient/PatientProfileModal";
import { SymptomAnalyzer } from "./components/patient/SymptomAnalyzer";
import { MedicalAssistantChat } from "./components/patient/MedicalAssistantChat";
import { LabAnalyzerView } from "./components/patient/LabAnalyzerView";
import { MedicationManager } from "./components/patient/MedicationManager";
import { HealthRecordList } from "./components/patient/HealthRecordList";
import { FirstAidGuideView } from "./components/patient/FirstAidGuideView";
import { DoctorDashboardView } from "./components/doctor/DoctorDashboardView";
import { SettingsModal } from "./components/SettingsModal";

export default function App() {
  const [showSplash, setShowSplash] = useState<boolean>(true);
  const [userRole, setUserRole] = useState<"patient" | "doctor">("patient");
  const [activeTab, setActiveTab] = useState<string>("symptoms");

  // Modals state
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);

  // App persistent data
  const [patientProfile, setPatientProfile] = useState<PatientProfile>(getSavedProfile());
  const [healthRecords, setHealthRecords] = useState<HealthRecordItem[]>(getSavedHealthRecords());
  const [reminders, setReminders] = useState<MedicationReminder[]>(getSavedReminders());
  const [doctorPatients, setDoctorPatients] = useState<DoctorPatient[]>(getSavedDoctorPatients());

  // Save changes to localStorage
  useEffect(() => {
    saveProfile(patientProfile);
  }, [patientProfile]);

  useEffect(() => {
    saveHealthRecords(healthRecords);
  }, [healthRecords]);

  useEffect(() => {
    saveReminders(reminders);
  }, [reminders]);

  useEffect(() => {
    saveDoctorPatients(doctorPatients);
  }, [doctorPatients]);

  const handleSelectRoleFromSplash = (role: "patient" | "doctor") => {
    setUserRole(role);
    if (role === "patient") {
      setActiveTab("symptoms");
    } else {
      setActiveTab("doctor-dashboard");
    }
    setShowSplash(false);
  };

  const handleSaveHealthRecord = (record: HealthRecordItem) => {
    setHealthRecords((prev) => [record, ...prev]);
  };

  const handleDeleteHealthRecord = (id: string) => {
    setHealthRecords((prev) => prev.filter((r) => r.id !== id));
  };

  const handleAddReminder = (item: MedicationReminder) => {
    setReminders((prev) => [item, ...prev]);
  };

  const handleToggleReminder = (id: string) => {
    setReminders((prev) =>
      prev.map((r) => (r.id === id ? { ...r, takenToday: !r.takenToday } : r))
    );
  };

  const handleDeleteReminder = (id: string) => {
    setReminders((prev) => prev.filter((r) => r.id !== id));
  };

  const handleAddDoctorPatient = (patient: DoctorPatient) => {
    setDoctorPatients((prev) => [patient, ...prev]);
  };

  const handleUpdateDoctorPatient = (updatedPatient: DoctorPatient) => {
    setDoctorPatients((prev) =>
      prev.map((p) => (p.id === updatedPatient.id ? updatedPatient : p))
    );
  };

  if (showSplash) {
    return <SplashScreen onSelectRole={handleSelectRoleFromSplash} />;
  }

  return (
    <div className="min-h-screen bg-[#F0F5FA] text-[#1E293B] font-['Cairo',sans-serif] flex flex-col antialiased selection:bg-blue-600 selection:text-white dir-rtl">
      {/* Top Main Navigation */}
      <HeaderNavbar
        userRole={userRole}
        setUserRole={(role) => {
          setUserRole(role);
          if (role === "doctor") {
            setActiveTab("doctor-dashboard");
          } else if (activeTab === "doctor-dashboard") {
            setActiveTab("symptoms");
          }
        }}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        patientName={patientProfile.name}
        onOpenProfile={() => setShowProfileModal(true)}
        onOpenSettings={() => setShowSettingsModal(true)}
        unreadRemindersCount={reminders.filter((r) => !r.takenToday).length}
      />

      {/* Main View Body */}
      <main className="flex-1 p-4 sm:p-6 md:p-8 max-w-7xl w-full mx-auto">
        {userRole === "patient" ? (
          <>
            {activeTab === "symptoms" && (
              <SymptomAnalyzer
                profile={patientProfile}
                onSaveRecord={handleSaveHealthRecord}
              />
            )}

            {activeTab === "chat" && (
              <MedicalAssistantChat profile={patientProfile} />
            )}

            {activeTab === "lab" && (
              <LabAnalyzerView onSaveRecord={handleSaveHealthRecord} />
            )}

            {activeTab === "medications" && (
              <MedicationManager
                profile={patientProfile}
                reminders={reminders}
                onAddReminder={handleAddReminder}
                onToggleReminder={handleToggleReminder}
                onDeleteReminder={handleDeleteReminder}
              />
            )}

            {activeTab === "records" && (
              <HealthRecordList
                records={healthRecords}
                onAddRecord={handleSaveHealthRecord}
                onDeleteRecord={handleDeleteHealthRecord}
              />
            )}

            {activeTab === "firstaid" && <FirstAidGuideView />}
          </>
        ) : (
          <DoctorDashboardView
            patients={doctorPatients}
            onAddPatient={handleAddDoctorPatient}
            onUpdatePatient={handleUpdateDoctorPatient}
          />
        )}
      </main>

      {/* Footer Branding */}
      <footer className="no-print bg-slate-900 text-slate-400 py-6 px-8 flex flex-col sm:flex-row items-center justify-between text-[10px] uppercase tracking-widest font-bold border-t border-slate-800">
        <div className="flex items-center gap-6 mb-2 sm:mb-0">
          <span>تشفير بيانات المريض: نشط 🔒</span>
          <span>نظام التشخيص: 1.0.4v</span>
        </div>
        <div className="text-emerald-400 flex items-center gap-2">
          <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
          <span>متصل بسحابة الطبيب الذكي • د. أشرف عارف © 2026</span>
        </div>
      </footer>

      {/* Modals */}
      <PatientProfileModal
        isOpen={showProfileModal}
        onClose={() => setShowProfileModal(false)}
        profile={patientProfile}
        onSaveProfile={setPatientProfile}
      />

      <SettingsModal
        isOpen={showSettingsModal}
        onClose={() => setShowSettingsModal(false)}
      />
    </div>
  );
}
