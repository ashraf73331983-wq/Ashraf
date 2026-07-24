import React, { useState } from "react";
import { HealthRecordItem } from "../../types";
import {
  CalendarCheck,
  Plus,
  FileText,
  Activity,
  Tag,
  Search,
  Trash2,
  Calendar,
  X,
} from "lucide-react";

interface HealthRecordListProps {
  records: HealthRecordItem[];
  onAddRecord: (record: HealthRecordItem) => void;
  onDeleteRecord: (id: string) => void;
}

export const HealthRecordList: React.FC<HealthRecordListProps> = ({
  records,
  onAddRecord,
  onDeleteRecord,
}) => {
  const [filterType, setFilterType] = useState<string>("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);

  // Modal form state
  const [title, setTitle] = useState("");
  const [type, setType] = useState<HealthRecordItem["type"]>("visit");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [doctorName, setDoctorName] = useState("");
  const [notes, setNotes] = useState("");
  const [tagsInput, setTagsInput] = useState("");

  const filtered = records.filter((rec) => {
    const matchesType = filterType === "all" || rec.type === filterType;
    const matchesSearch =
      rec.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rec.notes.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (rec.doctorName && rec.doctorName.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesType && matchesSearch;
  });

  const handleCreateRecord = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newRec: HealthRecordItem = {
      id: "rec-" + Date.now(),
      type,
      title,
      date,
      doctorName: doctorName || undefined,
      notes,
      tags: tagsInput ? tagsInput.split(",").map((t) => t.trim()) : [],
    };

    onAddRecord(newRec);
    setTitle("");
    setNotes("");
    setDoctorName("");
    setTagsInput("");
    setShowAddModal(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-l from-blue-600 to-blue-500 text-white p-6 sm:p-8 rounded-3xl shadow-xl shadow-blue-100 relative overflow-hidden">
        <div className="relative z-10 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold text-blue-50">
            <CalendarCheck className="w-4 h-4 text-white" />
            <span>السجل الطبي الرقمي</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-['Cairo']">الملف الصحي الشامل</h2>
          <p className="text-xs sm:text-sm text-blue-50 max-w-xl font-['Tajawal'] leading-relaxed">
            جميع التقارير السابقة، الفحوصات والتحاليل، واستشارات الذكاء الاصطناعي محفوظة في مكان واحد.
          </p>
        </div>
      </div>

      {/* Controls & Search */}
      <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-3" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="البحث بالتقارير والحالات..."
              className="w-full pr-10 pl-4 py-2 rounded-full border border-slate-200 text-xs font-medium bg-slate-50"
            />
          </div>

          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="px-3 py-2 rounded-full border border-slate-200 text-xs font-semibold text-slate-700 bg-slate-50"
          >
            <option value="all">كل السجلات</option>
            <option value="symptom">تحليل أعراض</option>
            <option value="lab">فحوصات وتحاليل</option>
            <option value="visit">زيارات واستشارات</option>
            <option value="prescription">روشتات طبية</option>
          </select>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>+ إضافة بيانات طبية</span>
        </button>
      </div>

      {/* Record Timeline Cards */}
      <div className="space-y-4">
        {filtered.length === 0 ? (
          <div className="bg-white p-10 rounded-3xl border border-slate-200 text-center space-y-2">
            <FileText className="w-12 h-12 text-slate-300 mx-auto" />
            <h3 className="text-base font-bold text-slate-700 font-['Cairo']">لا توجد سجلات طبية متطابقة</h3>
            <p className="text-xs text-slate-500">
              قم بإجراء تحليل للأعراض، قراءة للتحاليل، أو أضف تقريراً طبيًا يدويًا ليتم حفظه هنا.
            </p>
          </div>
        ) : (
          filtered.map((item) => (
            <div
              key={item.id}
              className="bg-white p-6 rounded-3xl border border-slate-200/80 hover:border-amber-300 transition-colors shadow-2xs space-y-3"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-11 h-11 rounded-2xl flex items-center justify-center text-white ${
                      item.type === "lab"
                        ? "bg-indigo-600"
                        : item.type === "symptom"
                        ? "bg-sky-600"
                        : item.type === "prescription"
                        ? "bg-teal-600"
                        : "bg-amber-600"
                    }`}
                  >
                    {item.type === "lab" ? (
                      <Activity className="w-5 h-5" />
                    ) : item.type === "symptom" ? (
                      <FileText className="w-5 h-5" />
                    ) : (
                      <CalendarCheck className="w-5 h-5" />
                    )}
                  </div>

                  <div>
                    <h4 className="text-base font-bold text-slate-900 font-['Cairo']">{item.title}</h4>
                    <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{item.date}</span>
                      {item.doctorName && (
                        <>
                          <span>•</span>
                          <span className="text-sky-700 font-bold">{item.doctorName}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => onDeleteRecord(item.id)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <p className="text-xs text-slate-700 leading-relaxed font-['Tajawal'] bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
                {item.notes}
              </p>

              {item.tags && item.tags.length > 0 && (
                <div className="flex items-center gap-1.5 pt-1">
                  <Tag className="w-3.5 h-3.5 text-slate-400" />
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((tg, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[11px] font-bold"
                      >
                        #{tg}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Add Manual Record Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl border border-slate-200 p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-lg font-bold text-slate-900 font-['Cairo'] flex items-center gap-2">
                <FileText className="w-5 h-5 text-amber-600" />
                <span>إضافة حالة أو تقرير طبي للسجل</span>
              </h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-1.5 rounded-xl text-slate-400 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateRecord} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">نوع المستند/التقرير</label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value as any)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                >
                  <option value="visit">زيارة أو استشارة عيادية</option>
                  <option value="lab">نتيجة تحليل أو أشعة</option>
                  <option value="symptom">تقرير حالة أو أعراض</option>
                  <option value="prescription">رووشتة طبية</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">عنوان التقرير</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="مثال: استشارة باطنة، تحليل وظائف كبد..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">تاريخ المستند</label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">الطبيب/المختبر</label>
                  <input
                    type="text"
                    value={doctorName}
                    onChange={(e) => setDoctorName(e.target.value)}
                    placeholder="اسم الطبيب المعالج"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">الملاحظات والتفاصيل</label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="اكتب ملاحظات ونتائج التشخيص أوالعلاج..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">الوسوم (مفصولة بفاصلة)</label>
                <input
                  type="text"
                  value={tagsInput}
                  onChange={(e) => setTagsInput(e.target.value)}
                  placeholder="باطنة، تحاليل، عاجل"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-xs font-bold bg-amber-600 hover:bg-amber-700 text-white shadow-md"
                >
                  حفظ بالسجل
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
