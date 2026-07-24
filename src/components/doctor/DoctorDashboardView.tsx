import React, { useState } from "react";
import { DoctorPatient, PatientVisit, MedicalPrescription } from "../../types";
import { PrescriptionGeneratorModal } from "./PrescriptionGeneratorModal";
import {
  UserCheck,
  Search,
  Plus,
  User,
  Calendar,
  Activity,
  FileText,
  Upload,
  Stethoscope,
  X,
  PlusCircle,
  Phone,
  Clock,
  ShieldAlert,
} from "lucide-react";

interface DoctorDashboardViewProps {
  patients: DoctorPatient[];
  onAddPatient: (patient: DoctorPatient) => void;
  onUpdatePatient: (patient: DoctorPatient) => void;
}

export const DoctorDashboardView: React.FC<DoctorDashboardViewProps> = ({
  patients,
  onAddPatient,
  onUpdatePatient,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPatient, setSelectedPatient] = useState<DoctorPatient | null>(patients[0] || null);

  // Modals state
  const [showAddPatientModal, setShowAddPatientModal] = useState(false);
  const [showAddVisitModal, setShowAddVisitModal] = useState(false);
  const [showRxModal, setShowRxModal] = useState(false);

  // New Patient Form
  const [newPatName, setNewPatName] = useState("");
  const [newPatAge, setNewPatAge] = useState<number | string>(30);
  const [newPatGender, setNewPatGender] = useState("ذكر");
  const [newPatPhone, setNewPatPhone] = useState("");
  const [newPatBlood, setNewPatBlood] = useState("O+");
  const [newPatChronic, setNewPatChronic] = useState("");
  const [newPatAllergies, setNewPatAllergies] = useState("");

  // New Visit Form
  const [visitComplaint, setVisitComplaint] = useState("");
  const [visitDiagnosis, setVisitDiagnosis] = useState("");
  const [visitNotes, setVisitNotes] = useState("");
  const [visitLabResults, setVisitLabResults] = useState("");
  const [visitImage, setVisitImage] = useState<string | null>(null);

  const filteredPatients = patients.filter(
    (p) =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.phone.includes(searchTerm) ||
      p.chronicConditions.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCreatePatient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPatName.trim()) return;

    const newPat: DoctorPatient = {
      id: "pat-" + Date.now(),
      name: newPatName,
      age: newPatAge,
      gender: newPatGender,
      phone: newPatPhone || "0500000000",
      bloodType: newPatBlood,
      chronicConditions: newPatChronic || "لا يوجد",
      allergies: newPatAllergies || "لا يوجد",
      lastVisitDate: new Date().toISOString().split("T")[0],
      notes: "مريض جديد تم تسجيله بالعيادة",
      prescriptions: [],
      visitHistory: [],
    };

    onAddPatient(newPat);
    setSelectedPatient(newPat);
    setShowAddPatientModal(false);

    // reset
    setNewPatName("");
    setNewPatPhone("");
    setNewPatChronic("");
  };

  const handleCreateVisit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPatient || !visitComplaint.trim()) return;

    const newVisit: PatientVisit = {
      id: "vis-" + Date.now(),
      date: new Date().toISOString().split("T")[0],
      chiefComplaint: visitComplaint,
      diagnosis: visitDiagnosis,
      notes: visitNotes,
      labResults: visitLabResults,
      imageUrl: visitImage || undefined,
    };

    const updated: DoctorPatient = {
      ...selectedPatient,
      lastVisitDate: newVisit.date,
      visitHistory: [newVisit, ...selectedPatient.visitHistory],
    };

    onUpdatePatient(updated);
    setSelectedPatient(updated);
    setShowAddVisitModal(false);

    // reset
    setVisitComplaint("");
    setVisitDiagnosis("");
    setVisitNotes("");
    setVisitLabResults("");
    setVisitImage(null);
  };

  const handleSaveRx = (rx: MedicalPrescription) => {
    if (!selectedPatient) return;
    const updated: DoctorPatient = {
      ...selectedPatient,
      prescriptions: [rx, ...selectedPatient.prescriptions],
    };
    onUpdatePatient(updated);
    setSelectedPatient(updated);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setVisitImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header Banner */}
      <div className="bg-emerald-600 text-white p-6 sm:p-8 rounded-3xl shadow-lg shadow-emerald-100 relative overflow-hidden">
        <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold text-emerald-100">
              <UserCheck className="w-4 h-4 text-white" />
              <span>لوحة التحكم الطبية الشاملة</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-['Cairo']">عيادة د. أشرف عارف</h2>
            <p className="text-xs sm:text-sm text-emerald-100 max-w-xl font-['Tajawal']">
              إدارة ملفات المرضى، تسجيل الزيارات، تدوين الملاحظات والتشخيصات، وإنشاء الروشتات الطبية.
            </p>
          </div>

          <button
            onClick={() => setShowAddPatientModal(true)}
            className="px-6 py-2.5 rounded-full bg-white text-emerald-700 font-extrabold text-xs shadow-md hover:shadow-lg flex items-center gap-2 transition-all shrink-0"
          >
            <Plus className="w-4 h-4 text-emerald-600" />
            <span>تسجيل مريض جديد</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Patient List & Patient Record Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Patient Directory */}
        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-800 font-['Cairo'] flex items-center gap-2">
              <User className="w-4 h-4 text-emerald-600" />
              <span>قائمة المرضى ({filteredPatients.length})</span>
            </h3>
          </div>

          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-3" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="البحث بالاسم، الهاتف..."
              className="w-full pr-10 pl-3 py-2 rounded-full border border-slate-200 text-xs font-medium bg-slate-50"
            />
          </div>

          <div className="space-y-2 max-h-[550px] overflow-y-auto pr-1">
            {filteredPatients.map((pat) => {
              const isSelected = selectedPatient?.id === pat.id;
              return (
                <button
                  key={pat.id}
                  onClick={() => setSelectedPatient(pat)}
                  className={`w-full p-4 rounded-2xl border text-right transition-all flex items-center justify-between ${
                    isSelected
                      ? "bg-emerald-50 border-emerald-500 shadow-2xs"
                      : "bg-slate-50/60 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-2xl flex items-center justify-center font-bold text-xs ${
                        isSelected
                          ? "bg-emerald-600 text-white"
                          : "bg-slate-200 text-slate-700"
                      }`}
                    >
                      {pat.name.slice(0, 2)}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 font-['Cairo']">{pat.name}</h4>
                      <p className="text-[11px] text-slate-500 font-medium">
                        {pat.age} سنة • {pat.gender} • {pat.phone}
                      </p>
                    </div>
                  </div>

                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-200 text-slate-700">
                    {pat.bloodType}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column: Selected Patient Workspace */}
        <div className="lg:col-span-2 space-y-6">
          {selectedPatient ? (
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-xs space-y-6">
              {/* Patient Record Header */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-slate-100 pb-5 gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center text-xl font-extrabold font-['Cairo']">
                    {selectedPatient.name.slice(0, 2)}
                  </div>
                  <div>
                    <h3 className="text-2xl font-extrabold text-slate-900 font-['Cairo']">
                      {selectedPatient.name}
                    </h3>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-medium mt-1">
                      <span>العمر: {selectedPatient.age} سنة</span>
                      <span>•</span>
                      <span>الجنس: {selectedPatient.gender}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1 text-slate-700 font-bold">
                        <Phone className="w-3 h-3 text-emerald-600" />
                        <span>{selectedPatient.phone}</span>
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <button
                    onClick={() => setShowAddVisitModal(true)}
                    className="flex-1 sm:flex-initial px-4 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xs flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <PlusCircle className="w-4 h-4" />
                    <span>تسجيل زيارة عيادية</span>
                  </button>

                  <button
                    onClick={() => setShowRxModal(true)}
                    className="flex-1 sm:flex-initial px-4 py-2.5 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-xs flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Stethoscope className="w-4 h-4" />
                    <span>رووشتة طبية</span>
                  </button>
                </div>
              </div>

              {/* Patient Medical Specs Card */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                  <span className="text-slate-400 block mb-1">فصيلة الدم</span>
                  <span className="font-extrabold text-slate-900 text-sm">{selectedPatient.bloodType}</span>
                </div>
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                  <span className="text-slate-400 block mb-1">الأمراض المزمنة</span>
                  <span className="font-bold text-amber-800">{selectedPatient.chronicConditions}</span>
                </div>
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                  <span className="text-slate-400 block mb-1">الحساسية</span>
                  <span className="font-bold text-rose-800">{selectedPatient.allergies}</span>
                </div>
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                  <span className="text-slate-400 block mb-1">آخر زيارة</span>
                  <span className="font-bold text-slate-800">{selectedPatient.lastVisitDate}</span>
                </div>
              </div>

              {/* Visit History Timeline & Clinical Notes */}
              <div className="space-y-4">
                <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2 font-['Cairo']">
                  <Activity className="w-4 h-4 text-emerald-600" />
                  <span>سجل الزيارات والفحوصات السريرة للمريض</span>
                </h4>

                {selectedPatient.visitHistory.length === 0 ? (
                  <div className="p-8 text-center bg-slate-50 rounded-2xl border border-slate-200 text-xs text-slate-500">
                    لا توجد زيارات سابقة مسجلة. اضغط على "تسجيل زيارة عيادية" لتسجيل الأعراض والتشخيص وتدوين الملاحظات.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {selectedPatient.visitHistory.map((vis) => (
                      <div
                        key={vis.id}
                        className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3"
                      >
                        <div className="flex items-center justify-between border-b border-slate-200/60 pb-2">
                          <span className="text-xs font-bold text-emerald-700 flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5" />
                            <span>بتاريخ: {vis.date}</span>
                          </span>
                          {vis.diagnosis && (
                            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-800">
                              التشخيص: {vis.diagnosis}
                            </span>
                          )}
                        </div>

                        <div className="space-y-1.5 text-xs text-slate-800 font-['Tajawal']">
                          <p>
                            <strong className="text-slate-900">شكوى المريض:</strong> {vis.chiefComplaint}
                          </p>
                          <p>
                            <strong className="text-slate-900">ملاحظات الطبيب:</strong> {vis.notes}
                          </p>
                          {vis.labResults && (
                            <p className="text-indigo-900 font-medium">
                              <strong>نتائج التحاليل المرفقة:</strong> {vis.labResults}
                            </p>
                          )}
                        </div>

                        {vis.imageUrl && (
                          <div className="pt-2">
                            <span className="text-[11px] font-bold text-slate-500 block mb-1">
                              صورة الأشعة/الفحص المرفقة:
                            </span>
                            <img
                              src={vis.imageUrl}
                              alt="الأشعة"
                              className="h-32 rounded-xl border border-slate-300 object-cover"
                            />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Prescriptions History */}
              {selectedPatient.prescriptions.length > 0 && (
                <div className="space-y-3 pt-2">
                  <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2 font-['Cairo']">
                    <FileText className="w-4 h-4 text-sky-600" />
                    <span>الروشتات الطبية السابقة للمريض</span>
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedPatient.prescriptions.map((rx) => (
                      <div
                        key={rx.id}
                        className="p-4 rounded-2xl bg-sky-50/80 border border-sky-200 space-y-2 text-xs"
                      >
                        <div className="flex items-center justify-between font-bold text-sky-900">
                          <span>{rx.prescriptionNumber}</span>
                          <span>{rx.date}</span>
                        </div>
                        <p className="text-slate-700 font-medium">التشخيص: {rx.diagnosis}</p>
                        <p className="text-slate-500 text-[11px]">
                          عدد الأدوية الموصوفة: {rx.medications.length}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-white p-12 rounded-3xl border border-slate-200 text-center space-y-2">
              <User className="w-12 h-12 text-slate-300 mx-auto" />
              <h3 className="text-base font-bold text-slate-700">اختر مريضاً من القائمة الجانبية</h3>
            </div>
          )}
        </div>
      </div>

      {/* Modal 1: Add Patient */}
      {showAddPatientModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl border border-slate-200 p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-lg font-bold text-slate-900 font-['Cairo'] flex items-center gap-2">
                <UserCheck className="w-5 h-5 text-emerald-600" />
                <span>تسجيل مريض جديد بالمركز الطبي</span>
              </h3>
              <button
                onClick={() => setShowAddPatientModal(false)}
                className="p-1.5 rounded-xl text-slate-400 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreatePatient} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">اسم المريض بالكامل</label>
                <input
                  type="text"
                  required
                  value={newPatName}
                  onChange={(e) => setNewPatName(e.target.value)}
                  placeholder="مثال: عبد الرحمن محمود"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">العمر</label>
                  <input
                    type="number"
                    value={newPatAge}
                    onChange={(e) => setNewPatAge(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">الجنس</label>
                  <select
                    value={newPatGender}
                    onChange={(e) => setNewPatGender(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                  >
                    <option value="ذكر">ذكر</option>
                    <option value="أنثى">أنثى</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">فصيلة الدم</label>
                  <select
                    value={newPatBlood}
                    onChange={(e) => setNewPatBlood(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                  >
                    <option value="O+">O+</option>
                    <option value="A+">A+</option>
                    <option value="B+">B+</option>
                    <option value="AB+">AB+</option>
                    <option value="O-">O-</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">رقم الهاتف</label>
                <input
                  type="text"
                  value={newPatPhone}
                  onChange={(e) => setNewPatPhone(e.target.value)}
                  placeholder="0501234567"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">الأمراض المزمنة</label>
                <input
                  type="text"
                  value={newPatChronic}
                  onChange={(e) => setNewPatChronic(e.target.value)}
                  placeholder="ضغط، سكري..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAddPatientModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-md"
                >
                  حفظ المريض
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal 2: Register Clinic Visit */}
      {showAddVisitModal && selectedPatient && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl border border-slate-200 p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-lg font-bold text-slate-900 font-['Cairo'] flex items-center gap-2">
                <Calendar className="w-5 h-5 text-emerald-600" />
                <span>تسجيل زيارة عيادية للمريض: {selectedPatient.name}</span>
              </h3>
              <button
                onClick={() => setShowAddVisitModal(false)}
                className="p-1.5 rounded-xl text-slate-400 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateVisit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">شكوى المريض الأوليّة</label>
                <input
                  type="text"
                  required
                  value={visitComplaint}
                  onChange={(e) => setVisitComplaint(e.target.value)}
                  placeholder="مثال: ألم بالجهة اليمنى مع ارتفاع الحرارة"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">التشخيص الطبي النهائي</label>
                <input
                  type="text"
                  value={visitDiagnosis}
                  onChange={(e) => setVisitDiagnosis(e.target.value)}
                  placeholder="مثال: نزلة معوية حادة"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-bold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">ملاحظات ونتائج الفحص السريري</label>
                <textarea
                  rows={3}
                  value={visitNotes}
                  onChange={(e) => setVisitNotes(e.target.value)}
                  placeholder="تدوين قياسات الضغط، النبض والملاحظات..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">نتائج التحاليل المرفقة</label>
                <input
                  type="text"
                  value={visitLabResults}
                  onChange={(e) => setVisitLabResults(e.target.value)}
                  placeholder="مثال: هيموجلوبين 13.5، وظائف الكبد سليمة"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1.5">
                  <Upload className="w-4 h-4 text-emerald-600" />
                  <span>رفع صورة الأشعة / التقرير الطبي</span>
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-emerald-50 file:text-emerald-700 hover:file:bg-emerald-100 cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAddVisitModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-md"
                >
                  تسجيل الزيارة
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Prescription Generator Modal Trigger */}
      {selectedPatient && (
        <PrescriptionGeneratorModal
          isOpen={showRxModal}
          onClose={() => setShowRxModal(false)}
          patientNameDefault={selectedPatient.name}
          patientAgeDefault={selectedPatient.age}
          patientGenderDefault={selectedPatient.gender}
          onSavePrescription={handleSaveRx}
        />
      )}
    </div>
  );
};
