import React, { useState } from "react";
import { MedicalPrescription, PrescriptionItem } from "../../types";
import {
  FileText,
  X,
  Plus,
  Trash2,
  Printer,
  Share2,
  Save,
  Stethoscope,
  Building,
  Phone,
  Check,
} from "lucide-react";

interface PrescriptionGeneratorModalProps {
  isOpen: boolean;
  onClose: () => void;
  patientNameDefault?: string;
  patientAgeDefault?: string | number;
  patientGenderDefault?: string;
  onSavePrescription: (prescription: MedicalPrescription) => void;
}

export const PrescriptionGeneratorModal: React.FC<PrescriptionGeneratorModalProps> = ({
  isOpen,
  onClose,
  patientNameDefault = "",
  patientAgeDefault = 35,
  patientGenderDefault = "ذكر",
  onSavePrescription,
}) => {
  const [patientName, setPatientName] = useState(patientNameDefault || "محمد أحمد علي");
  const [patientAge, setPatientAge] = useState<string | number>(patientAgeDefault || 35);
  const [patientGender, setPatientGender] = useState(patientGenderDefault || "ذكر");
  const [diagnosis, setDiagnosis] = useState("التهاب شعب هوائية حاد مع زكام ورشح");
  const [instructions, setInstructions] = useState(
    "تناول الدواء في مواعيده الدقيقة مع الراحة التامة وشرب السوائل الدافئة بكميات كافية."
  );

  const [medications, setMedications] = useState<PrescriptionItem[]>([
    {
      drugName: "أوجمنتين 1 جم (Augmentin 1g)",
      dose: "قرص واحد",
      frequency: "كل 12 ساعة بعد الأكل",
      duration: "7 أيام",
      notes: "إكمال الكورس كاملاً",
    },
    {
      drugName: "بنادول أدفانس (Panadol Advance)",
      dose: "قرصان",
      frequency: "عند اللزوم / عند ارتفاع الحرارة",
      duration: "5 أيام",
      notes: "بحد أقصى 8 أقراص يومياً",
    },
  ]);

  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);

  if (!isOpen) return null;

  const handleAddMedication = () => {
    setMedications([
      ...medications,
      {
        drugName: "",
        dose: "قرص واحد",
        frequency: "مرتان يومياً",
        duration: "5 أيام",
        notes: "",
      },
    ]);
  };

  const handleRemoveMedication = (index: number) => {
    setMedications(medications.filter((_, idx) => idx !== index));
  };

  const handleMedChange = (index: number, field: keyof PrescriptionItem, value: string) => {
    const updated = [...medications];
    updated[index] = { ...updated[index], [field]: value };
    setMedications(updated);
  };

  const handleSave = () => {
    const rx: MedicalPrescription = {
      id: "pres-" + Date.now(),
      prescriptionNumber: "RX-2026-" + Math.floor(1000 + Math.random() * 9000),
      patientName,
      patientAge,
      patientGender,
      date: new Date().toISOString().split("T")[0],
      doctorName: "د. أشرف عارف",
      doctorSpecialty: "استشاري الأمراض الباطنية والذكاء الاصطناعي الطبي",
      doctorPhone: "01000000000",
      clinicAddress: "مركز المجمع الطبي العالمي - القاهرة / الرياض",
      diagnosis,
      medications,
      instructions,
    };

    onSavePrescription(rx);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleShareText = () => {
    const text = `🩺 روشتة طبية معتمدة من د. أشرف عارف\nالمريض: ${patientName}\nالتشخيص: ${diagnosis}\nالأدوية:\n${medications
      .map((m) => `- ${m.drugName} | الجرعة: ${m.dose} | التكرار: ${m.frequency}`)
      .join("\n")}\nتعليمات الطبيب: ${instructions}`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white w-full max-w-4xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-8">
        {/* Modal Toolbar (Non-printable) */}
        <div className="no-print bg-slate-900 text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
              <Stethoscope className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold font-['Cairo']">منشئ الروشتة الطبية والوصفة الالكترونية</h2>
              <p className="text-xs text-slate-400">إشراف وتوقيع د. أشرف عارف</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleSave}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 transition-colors"
            >
              <Save className="w-4 h-4" />
              <span>{saved ? "✓ تم الحفظ" : "حفظ الوصفة"}</span>
            </button>

            <button
              onClick={handlePrint}
              className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold flex items-center gap-1.5 transition-colors"
            >
              <Printer className="w-4 h-4" />
              <span>طباعة / PDF</span>
            </button>

            <button
              onClick={handleShareText}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition-colors"
              title="نسخ نص الروشتة للمشاركة"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4" />}
            </button>

            <button onClick={onClose} className="p-2 rounded-xl text-slate-400 hover:bg-slate-800">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Prescription Body */}
        <div id="printable-prescription" className="p-8 sm:p-10 space-y-6 bg-white text-slate-900">
          {/* Prescription Header Branding */}
          <div className="border-b-2 border-sky-600 pb-6 flex items-start justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sky-700 font-extrabold text-2xl font-['Cairo']">
                <Stethoscope className="w-7 h-7 text-sky-600" />
                <span>د. أشرف عارف</span>
              </div>
              <p className="text-xs font-bold text-slate-700">
                استشاري الأمراض الباطنية والجهاز الهضمي والذكاء الاصطناعي الطبي
              </p>
              <div className="flex items-center gap-3 text-xs text-slate-500 pt-1">
                <span className="flex items-center gap-1">
                  <Building className="w-3.5 h-3.5 text-sky-600" />
                  <span>مركز المجمع الطبي العالمي</span>
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5 text-emerald-600" />
                  <span>01000000000</span>
                </span>
              </div>
            </div>

            <div className="text-left font-mono space-y-1">
              <div className="text-2xl font-black text-sky-600 font-serif">Rx</div>
              <div className="text-xs text-slate-500 font-bold">
                رقم الوصفة: <span className="text-slate-900">RX-2026-8801</span>
              </div>
              <div className="text-xs text-slate-500">
                التاريخ: <span className="text-slate-900">{new Date().toLocaleDateString("ar-EG")}</span>
              </div>
            </div>
          </div>

          {/* Patient Details Row */}
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-bold text-slate-800">
            <div>
              <span className="text-slate-500 block text-[11px]">اسم المريض:</span>
              <input
                type="text"
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                className="no-print w-full mt-0.5 px-2 py-1 rounded-md border border-slate-300 text-xs font-bold"
              />
              <span className="hidden print:block text-sm font-extrabold text-slate-900">{patientName}</span>
            </div>

            <div>
              <span className="text-slate-500 block text-[11px]">العمر / الجنس:</span>
              <div className="no-print flex items-center gap-2 mt-0.5">
                <input
                  type="text"
                  value={patientAge}
                  onChange={(e) => setPatientAge(e.target.value)}
                  className="w-16 px-2 py-1 rounded-md border border-slate-300 text-xs"
                />
                <select
                  value={patientGender}
                  onChange={(e) => setPatientGender(e.target.value)}
                  className="px-2 py-1 rounded-md border border-slate-300 text-xs"
                >
                  <option value="ذكر">ذكر</option>
                  <option value="أنثى">أنثى</option>
                </select>
              </div>
              <span className="hidden print:block text-sm text-slate-900">
                {patientAge} سنة ({patientGender})
              </span>
            </div>

            <div>
              <span className="text-slate-500 block text-[11px]">التشخيص السريري:</span>
              <input
                type="text"
                value={diagnosis}
                onChange={(e) => setDiagnosis(e.target.value)}
                className="no-print w-full mt-0.5 px-2 py-1 rounded-md border border-slate-300 text-xs font-bold"
              />
              <span className="hidden print:block text-sm font-bold text-sky-800">{diagnosis}</span>
            </div>
          </div>

          {/* Medications Table / List */}
          <div className="space-y-3">
            <div className="flex items-center justify-between no-print">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <FileText className="w-4 h-4 text-sky-600" />
                <span>قائمة العلاج والأدوية الموصوفة:</span>
              </h3>
              <button
                onClick={handleAddMedication}
                className="px-3 py-1.5 rounded-xl bg-sky-100 hover:bg-sky-200 text-sky-800 text-xs font-bold flex items-center gap-1 transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>إضافة دواء جديد</span>
              </button>
            </div>

            <div className="space-y-3">
              {medications.map((med, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl border border-slate-200 bg-white space-y-2 relative group"
                >
                  {/* Interactive inputs in dev view */}
                  <div className="no-print grid grid-cols-1 sm:grid-cols-4 gap-2 text-xs">
                    <input
                      type="text"
                      placeholder="اسم الدواء"
                      value={med.drugName}
                      onChange={(e) => handleMedChange(idx, "drugName", e.target.value)}
                      className="sm:col-span-2 px-3 py-1.5 rounded-lg border border-slate-300 font-bold"
                    />
                    <input
                      type="text"
                      placeholder="الجرعة (مثال: قرص واحد)"
                      value={med.dose}
                      onChange={(e) => handleMedChange(idx, "dose", e.target.value)}
                      className="px-3 py-1.5 rounded-lg border border-slate-300"
                    />
                    <input
                      type="text"
                      placeholder="عدد مرات الاستخدام والتكرار"
                      value={med.frequency}
                      onChange={(e) => handleMedChange(idx, "frequency", e.target.value)}
                      className="px-3 py-1.5 rounded-lg border border-slate-300"
                    />
                  </div>

                  {/* Printable view formatting */}
                  <div className="hidden print:flex items-center justify-between border-b border-slate-100 pb-2">
                    <div className="flex items-center gap-3">
                      <span className="w-6 h-6 rounded-full bg-sky-600 text-white text-xs font-bold flex items-center justify-center font-mono">
                        {idx + 1}
                      </span>
                      <span className="font-bold text-base text-slate-900">{med.drugName}</span>
                    </div>
                    <div className="text-xs font-bold text-slate-700">
                      الجرعة: {med.dose} • {med.frequency} ({med.duration})
                    </div>
                  </div>

                  {/* Delete button in non-print mode */}
                  {medications.length > 1 && (
                    <button
                      onClick={() => handleRemoveMedication(idx)}
                      className="no-print absolute top-3 left-3 p-1 text-slate-400 hover:text-rose-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Doctor Instructions */}
          <div className="space-y-1">
            <span className="text-xs font-bold text-slate-700 block">تعليمات وإرشادات الطبيب:</span>
            <textarea
              rows={2}
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              className="no-print w-full p-3 rounded-2xl border border-slate-300 text-xs"
            />
            <p className="hidden print:block text-xs text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200 font-['Tajawal']">
              {instructions}
            </p>
          </div>

          {/* Footer Doctor Signature */}
          <div className="pt-8 flex items-center justify-between text-xs border-t border-slate-200">
            <div className="text-slate-500">
              <p className="font-bold text-slate-800">ختم المركز الطبي المعتمد</p>
              <p>تاريخ الإصدار: {new Date().toISOString().split("T")[0]}</p>
            </div>

            <div className="text-center space-y-2">
              <p className="font-bold text-slate-900 font-['Cairo'] text-sm">توقيع الطبيب المعالج</p>
              <div className="w-32 h-12 border-b-2 border-slate-800 mx-auto flex items-end justify-center pb-1">
                <span className="font-serif italic font-bold text-sky-800 text-lg">Dr. Ashraf Aref</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
