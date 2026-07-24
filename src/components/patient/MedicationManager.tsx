import React, { useState } from "react";
import { PatientProfile, MedicationReminder } from "../../types";
import { COMMON_MEDICATIONS_DB } from "../../data/mockData";
import {
  HeartPulse,
  Search,
  Bell,
  Plus,
  Pill,
  AlertTriangle,
  Clock,
  CheckCircle2,
  Trash2,
  Calendar,
  Sparkles,
  Loader2,
  ShieldAlert,
} from "lucide-react";

interface MedicationManagerProps {
  profile: PatientProfile;
  reminders: MedicationReminder[];
  onAddReminder: (reminder: MedicationReminder) => void;
  onToggleReminder: (id: string) => void;
  onDeleteReminder: (id: string) => void;
}

export const MedicationManager: React.FC<MedicationManagerProps> = ({
  profile,
  reminders,
  onAddReminder,
  onToggleReminder,
  onDeleteReminder,
}) => {
  const [activeTab, setActiveTab] = useState<"search" | "reminders">("search");
  const [searchQuery, setSearchQuery] = useState("");
  const [loadingAi, setLoadingAi] = useState(false);
  const [aiDrugResult, setAiDrugResult] = useState<any>(null);

  // New Reminder Modal state
  const [showAddModal, setShowAddModal] = useState(false);
  const [newDrugName, setNewDrugName] = useState("");
  const [newDose, setNewDose] = useState("");
  const [newTime, setNewTime] = useState("08:00 ص");
  const [newFrequency, setNewFrequency] = useState("يومياً صباحاً");
  const [reminderType, setReminderType] = useState<"medication" | "appointment">("medication");

  const filteredLocalMedications = COMMON_MEDICATIONS_DB.filter((med) =>
    med.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAiDrugSearch = async (query: string) => {
    if (!query.trim()) return;
    setLoadingAi(true);
    setAiDrugResult(null);

    try {
      const response = await fetch("/api/ai/drug-info", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          drugName: query,
          userProfile: profile,
        }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error("تعذر الحصول على معلومات الدواء");

      setAiDrugResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingAi(false);
    }
  };

  const handleCreateReminder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDrugName.trim()) return;

    const item: MedicationReminder = {
      id: "rem-" + Date.now(),
      drugName: newDrugName,
      dose: newDose || "جرعة واحدة",
      time: newTime,
      frequency: newFrequency,
      active: true,
      takenToday: false,
      type: reminderType,
    };

    onAddReminder(item);
    setNewDrugName("");
    setNewDose("");
    setShowAddModal(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-l from-blue-600 to-blue-500 text-white p-6 sm:p-8 rounded-3xl shadow-xl shadow-blue-100 relative overflow-hidden">
        <div className="relative z-10 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold text-blue-50">
            <Pill className="w-4 h-4 text-white" />
            <span>الدليل الدوائي ونظام المواعيد</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-['Cairo']">جدول الأدوية والمواعيد الطبية</h2>
          <p className="text-xs sm:text-sm text-blue-50 max-w-xl font-['Tajawal'] leading-relaxed">
            ابحث عن الأدوية، تحقق من التداخلات وموانع الاستعمال، واضبط تذكيرات الجرعات والمواعيد.
          </p>
        </div>
      </div>

      {/* View Switcher Tabs */}
      <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-full border border-slate-200 max-w-md mx-auto">
        <button
          onClick={() => setActiveTab("search")}
          className={`flex-1 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-2 ${
            activeTab === "search"
              ? "bg-white text-blue-700 shadow-sm"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <Search className="w-4 h-4 text-blue-600" />
          <span>البحث عن دواء</span>
        </button>
        <button
          onClick={() => setActiveTab("reminders")}
          className={`flex-1 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-2 ${
            activeTab === "reminders"
              ? "bg-white text-blue-700 shadow-sm"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <Bell className="w-4 h-4 text-emerald-600" />
          <span>تذكيرات اليوم ({reminders.length})</span>
        </button>
      </div>

      {/* Tab 1: Drug Search & Safety Information */}
      {activeTab === "search" && (
        <div className="space-y-6">
          {/* Search Box */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
              <Pill className="w-4 h-4 text-rose-600" />
              <span>البحث الشامل بالذكاء الاصطناعي عن الأدوية</span>
            </h3>

            <div className="flex gap-2">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAiDrugSearch(searchQuery)}
                placeholder="ابحث باسم الدواء بالعربي أو بالإنجليزية (مثال: Concor, Panadol, Augmentin...)"
                className="flex-1 px-4 py-3 rounded-2xl border border-slate-300 focus:border-rose-500 text-sm font-medium"
              />
              <button
                onClick={() => handleAiDrugSearch(searchQuery)}
                disabled={loadingAi || !searchQuery.trim()}
                className="px-6 py-3 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-md flex items-center gap-2 transition-all disabled:opacity-50"
              >
                {loadingAi ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-amber-300" />
                    <span>فحص الدواء</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* AI Comprehensive Drug Analysis Result */}
          {aiDrugResult && (
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-rose-200 shadow-md space-y-5 animate-fade-in">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <span className="text-xs font-bold text-rose-600">معلومات الدواء الفورية</span>
                  <h3 className="text-2xl font-extrabold text-slate-900 font-['Cairo']">
                    {aiDrugResult.drugNameAr}
                  </h3>
                  <span className="text-xs text-slate-500 font-mono">
                    {aiDrugResult.drugNameEn} • المادة الفعالة: {aiDrugResult.activeIngredient}
                  </span>
                </div>
                <button
                  onClick={() => {
                    setNewDrugName(aiDrugResult.drugNameAr);
                    setNewDose(aiDrugResult.dosageGuidelines);
                    setShowAddModal(true);
                  }}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span>إضافة للتذكيرات</span>
                </button>
              </div>

              {/* Patient Specific Conflict Warning */}
              {aiDrugResult.patientSpecificWarning && (
                <div className="p-4 rounded-2xl bg-rose-50 border border-rose-300 text-rose-900 text-xs font-bold flex items-start gap-2">
                  <ShieldAlert className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-sm font-extrabold text-rose-700">تنبيه سلامة خاص بملفك الطبي:</span>
                    <p>{aiDrugResult.patientSpecificWarning}</p>
                  </div>
                </div>
              )}

              {/* Structured Info Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                  <h4 className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>الاستخدامات العامة ودواعي الاستعمال</span>
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed">{aiDrugResult.primaryUses}</p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                  <h4 className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-sky-600" />
                    <span>الجرعات وطريقة الاستخدام</span>
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed">{aiDrugResult.dosageGuidelines}</p>
                </div>

                <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200 space-y-1">
                  <h4 className="text-xs font-bold text-amber-900 flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 text-amber-600" />
                    <span>التداخلات الدوائية والتفاعلات المحظورة</span>
                  </h4>
                  <p className="text-xs text-slate-800 leading-relaxed">{aiDrugResult.drugInteractions}</p>
                </div>

                <div className="p-4 rounded-2xl bg-rose-50/80 border border-rose-200 space-y-1">
                  <h4 className="text-xs font-bold text-rose-900 flex items-center gap-1.5">
                    <ShieldAlert className="w-4 h-4 text-rose-600" />
                    <span>موانع الاستعمال والتحذيرات</span>
                  </h4>
                  <p className="text-xs text-slate-800 leading-relaxed">{aiDrugResult.contraindications}</p>
                </div>
              </div>
            </div>
          )}

          {/* Preset Medications Quick Cards */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              الأدوية الشائعة المسجلة بالمكتبة الطبية:
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredLocalMedications.map((drug, idx) => (
                <div
                  key={idx}
                  className="bg-white p-5 rounded-2xl border border-slate-200 hover:border-rose-300 transition-colors space-y-3 shadow-2xs"
                >
                  <div className="flex items-center justify-between">
                    <h5 className="font-bold text-slate-900 text-sm font-['Cairo']">{drug.name}</h5>
                    <button
                      onClick={() => {
                        setNewDrugName(drug.name);
                        setShowAddModal(true);
                      }}
                      className="p-1.5 rounded-lg bg-slate-100 hover:bg-rose-100 text-rose-700 transition-colors"
                      title="إضافة تذكير"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    <strong className="text-slate-800">الاستخدام:</strong> {drug.uses}
                  </p>

                  <div className="pt-2 border-t border-slate-100 text-[11px] space-y-1 text-slate-500">
                    <p className="text-amber-800 font-medium">⚠️ {drug.warnings}</p>
                    <p className="text-rose-800 font-medium">⛔ التداخلات: {drug.interactions}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Reminders & Appointments */}
      {activeTab === "reminders" && (
        <div className="space-y-6">
          <div className="flex items-center justify-between bg-white p-5 rounded-3xl border border-slate-200 shadow-xs">
            <div>
              <h3 className="text-lg font-bold text-slate-900 font-['Cairo']">جدول التذكيرات والمواعيد</h3>
              <p className="text-xs text-slate-500">مواعيد الجرعات الدوائية والمراجعات الطبية القادمة</p>
            </div>
            <button
              onClick={() => setShowAddModal(true)}
              className="px-4 py-2.5 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs flex items-center gap-2 shadow-xs transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>إضافة تذكير جديد</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {reminders.map((rem) => (
              <div
                key={rem.id}
                className={`p-5 rounded-3xl border transition-all ${
                  rem.takenToday
                    ? "bg-slate-50 border-slate-200 opacity-85"
                    : rem.type === "appointment"
                    ? "bg-amber-50/80 border-amber-200"
                    : "bg-white border-slate-200 shadow-xs"
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-2xl flex items-center justify-center text-white ${
                        rem.type === "appointment" ? "bg-amber-500" : "bg-rose-500"
                      }`}
                    >
                      {rem.type === "appointment" ? (
                        <Calendar className="w-5 h-5" />
                      ) : (
                        <Pill className="w-5 h-5" />
                      )}
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-slate-900 font-['Cairo']">
                        {rem.drugName}
                      </h4>
                      <p className="text-xs text-slate-500 font-medium">{rem.dose}</p>
                    </div>
                  </div>

                  <button
                    onClick={() => onDeleteReminder(rem.id)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 text-slate-600 font-bold">
                    <Clock className="w-4 h-4 text-sky-600" />
                    <span>{rem.time}</span>
                    <span className="text-slate-300">•</span>
                    <span>{rem.frequency}</span>
                  </div>

                  <button
                    onClick={() => onToggleReminder(rem.id)}
                    className={`px-3 py-1.5 rounded-xl font-bold flex items-center gap-1.5 transition-colors ${
                      rem.takenToday
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-sky-600 hover:bg-sky-700 text-white shadow-2xs"
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{rem.takenToday ? "تم تناول الدواء" : "تحديد كـ تم"}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add Reminder Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl border border-slate-200 p-6 space-y-4">
            <h3 className="text-lg font-bold text-slate-900 font-['Cairo'] flex items-center gap-2">
              <Bell className="w-5 h-5 text-rose-600" />
              <span>إضافة تذكير دواء أو موعد طبي</span>
            </h3>

            <form onSubmit={handleCreateReminder} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">نوع التذكير</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setReminderType("medication")}
                    className={`p-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 border ${
                      reminderType === "medication"
                        ? "bg-rose-50 border-rose-300 text-rose-700"
                        : "bg-slate-50 border-slate-200 text-slate-700"
                    }`}
                  >
                    <Pill className="w-4 h-4" />
                    <span>جرعة دواء</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setReminderType("appointment")}
                    className={`p-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 border ${
                      reminderType === "appointment"
                        ? "bg-amber-50 border-amber-300 text-amber-700"
                        : "bg-slate-50 border-slate-200 text-slate-700"
                    }`}
                  >
                    <Calendar className="w-4 h-4" />
                    <span>موعد مراجعة</span>
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {reminderType === "medication" ? "اسم الدواء" : "عنوان الموعد العيادي"}
                </label>
                <input
                  type="text"
                  required
                  value={newDrugName}
                  onChange={(e) => setNewDrugName(e.target.value)}
                  placeholder="مثال: بنادول أدفانس، كونكور 5..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">الجرعة / التفاصيل</label>
                <input
                  type="text"
                  value={newDose}
                  onChange={(e) => setNewDose(e.target.value)}
                  placeholder="مثال: قرص واحد، كبسولة بعينها..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">الوقت</label>
                  <input
                    type="text"
                    value={newTime}
                    onChange={(e) => setNewTime(e.target.value)}
                    placeholder="08:00 ص"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">التكرار</label>
                  <input
                    type="text"
                    value={newFrequency}
                    onChange={(e) => setNewFrequency(e.target.value)}
                    placeholder="يومياً صباحاً"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-xs font-bold bg-rose-600 hover:bg-rose-700 text-white shadow-md"
                >
                  حفظ التذكير
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
