import React, { useState } from "react";
import { LabAnalysisResult, HealthRecordItem } from "../../types";
import {
  Activity,
  Upload,
  FileText,
  AlertCircle,
  CheckCircle2,
  Loader2,
  Sparkles,
  Save,
  AlertTriangle,
  Info,
  X,
  FileImage,
} from "lucide-react";

interface LabAnalyzerViewProps {
  onSaveRecord: (record: HealthRecordItem) => void;
}

export const LabAnalyzerView: React.FC<LabAnalyzerViewProps> = ({ onSaveRecord }) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<string>("image/jpeg");
  const [textInput, setTextInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<LabAnalysisResult | null>(null);
  const [saved, setSaved] = useState(false);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        setError("حجم الصورة كبير جداً. يرجى اختيار صورة أقل من 10 ميجابايت.");
        return;
      }
      setMimeType(file.type || "image/jpeg");
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = (reader.result as string).split(",")[1];
        setSelectedImage(base64);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyzeLab = async () => {
    if (!selectedImage && !textInput.trim()) {
      setError("يرجى رفع صورة التقرير الطبي أو إدخال قيم التحليل نصياً.");
      return;
    }

    setLoading(true);
    setError(null);
    setSaved(false);

    try {
      const response = await fetch("/api/ai/analyze-lab", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageBase64: selectedImage,
          mimeType,
          textInput,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "فشل تحليل تقرير المختبر.");
      }

      setResult(data);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "حدث خطأ أثناء معالجة صورة التحليل.");
    } finally {
      setLoading(false);
    }
  };

  const handleSaveRecord = () => {
    if (!result) return;
    const newRecord: HealthRecordItem = {
      id: "labrec-" + Date.now(),
      type: "lab",
      title: result.testTitle || "تقرير تحليل طبي",
      date: new Date().toISOString().split("T")[0],
      notes: `${result.summary}. هل يحتاج مراجعة طبيب: ${result.doctorReviewNeeded ? "نعم" : "لا"}`,
      tags: ["تحليل طبي", result.doctorReviewNeeded ? "تنبيه" : "طبيعي"],
    };
    onSaveRecord(newRecord);
    setSaved(true);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header Banner */}
      <div className="bg-emerald-600 rounded-3xl p-6 text-white flex items-center justify-between shadow-lg shadow-emerald-100 relative overflow-hidden">
        <div className="relative z-10 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold text-emerald-100">
            <Activity className="w-4 h-4 text-white" />
            <span>تفسير التحاليل بالذكاء الاصطناعي</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-['Cairo']">قراءة التحاليل والأشعة الطبية</h2>
          <p className="text-xs sm:text-sm text-emerald-100 max-w-xl font-['Tajawal'] leading-relaxed">
            ارفع صورة التحليل للحصول على شرح تفصيلي واستخراج القيم المقارنة بالنطاقات الطبيعية.
          </p>
        </div>
        <div className="hidden sm:block opacity-20 relative z-0">
          <FileText className="w-24 h-24 text-white" />
        </div>
      </div>

      {/* Upload and Form Area */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* File Drag and Drop / Selector */}
          <div className="space-y-3">
            <label className="block text-xs font-bold text-slate-800 flex items-center gap-2">
              <FileImage className="w-4 h-4 text-blue-600" />
              <span>رفع صورة التقرير / التحليل الطبي</span>
            </label>

            {!selectedImage ? (
              <label className="border-2 border-dashed border-slate-200 hover:border-blue-500 bg-slate-50 hover:bg-blue-50/50 p-8 rounded-3xl flex flex-col items-center justify-center cursor-pointer transition-all text-center">
                <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-3">
                  <Upload className="w-7 h-7" />
                </div>
                <span className="text-sm font-bold text-slate-800 mb-1">انقر لاختيار صورة التقرير</span>
                <span className="text-xs text-slate-500">يدعم صيغ JPG، PNG، WEBP حتى 10 ميجابايت</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </label>
            ) : (
              <div className="relative rounded-2xl border border-slate-200 overflow-hidden bg-slate-900 group">
                <img
                  src={`data:${mimeType};base64,${selectedImage}`}
                  alt="التقرير الطبي"
                  className="w-full h-48 object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                />
                <button
                  onClick={() => setSelectedImage(null)}
                  className="absolute top-3 right-3 p-2 rounded-xl bg-rose-600 text-white font-bold text-xs shadow-md flex items-center gap-1 hover:bg-rose-700 transition-colors"
                >
                  <X className="w-4 h-4" />
                  <span>إزالة الصورة</span>
                </button>
              </div>
            )}
          </div>

          {/* Text Input Option */}
          <div className="space-y-3">
            <label className="block text-xs font-bold text-slate-800 flex items-center gap-2">
              <FileText className="w-4 h-4 text-indigo-600" />
              <span>أو اكتب قيم التحليل نصياً</span>
            </label>

            <textarea
              rows={6}
              value={textInput}
              onChange={(e) => setTextInput(e.target.value)}
              placeholder="مثال: HbA1c: 7.2%, Fasting Glucose: 135 mg/dL, Hemoglobin: 14.2 g/dL..."
              className="w-full px-4 py-3 rounded-2xl border border-slate-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-sm font-mono"
            />
          </div>
        </div>

        {/* Start Button */}
        <div className="pt-2 flex justify-end">
          <button
            onClick={handleAnalyzeLab}
            disabled={loading}
            className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-md hover:shadow-lg flex items-center justify-center gap-2 transition-all disabled:opacity-50"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>جاري قراءة وتحليل بيانات التقرير الطبي...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 text-amber-300" />
                <span>تحليل نتائج التقرير الذكي</span>
              </>
            )}
          </button>
        </div>

        {error && (
          <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-sm font-bold flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
            <span>{error}</span>
          </div>
        )}
      </div>

      {/* Analysis Results */}
      {result && (
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-xs space-y-6">
          {/* Result Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-slate-100 pb-4 gap-3">
            <div>
              <span className="text-xs font-bold text-indigo-600">نتيجة الفحص الذكي</span>
              <h3 className="text-xl font-bold text-slate-900 font-['Cairo']">
                {result.testTitle || "تقرير تحليل طبي"}
              </h3>
            </div>

            <div
              className={`px-4 py-2 rounded-2xl text-xs font-extrabold flex items-center gap-2 border ${
                result.doctorReviewNeeded
                  ? "bg-rose-50 text-rose-800 border-rose-200"
                  : "bg-emerald-50 text-emerald-800 border-emerald-200"
              }`}
            >
              {result.doctorReviewNeeded ? (
                <>
                  <AlertTriangle className="w-4 h-4 text-rose-600" />
                  <span>توجد قيم تتطلب مراجعة الطبيب</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>النتائج مطمئنة وضمن المعدلات</span>
                </>
              )}
            </div>
          </div>

          {/* Summary Box */}
          <div className="p-4 rounded-2xl bg-indigo-50/70 border border-indigo-100 text-slate-800 space-y-1">
            <h4 className="text-xs font-bold text-indigo-900 flex items-center gap-1.5">
              <Info className="w-4 h-4 text-indigo-600" />
              <span>ملخص التقرير الطبي باللغة العربية</span>
            </h4>
            <p className="text-xs text-slate-700 leading-relaxed font-['Tajawal']">
              {result.summary}
            </p>
          </div>

          {/* Parsed Values Table */}
          {result.parsedResults && result.parsedResults.length > 0 && (
            <div className="overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full text-right text-xs">
                <thead className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                  <tr>
                    <th className="p-3">اسم التحليل (Parameter)</th>
                    <th className="p-3">القيمة المسجلة</th>
                    <th className="p-3">المعدل الطبيعي</th>
                    <th className="p-3">الحالة</th>
                    <th className="p-3">ملاحظات والتفسير</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium">
                  {result.parsedResults.map((item, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                      <td className="p-3 font-bold text-slate-900">{item.parameter}</td>
                      <td className="p-3 font-mono font-bold text-sky-700">{item.value}</td>
                      <td className="p-3 text-slate-500 dir-ltr text-right">{item.referenceRange}</td>
                      <td className="p-3">
                        <span
                          className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                            item.status === "طبيعي"
                              ? "bg-emerald-100 text-emerald-800"
                              : item.status === "مرتفع"
                              ? "bg-rose-100 text-rose-800"
                              : "bg-amber-100 text-amber-800"
                          }`}
                        >
                          {item.status}
                        </span>
                      </td>
                      <td className="p-3 text-slate-600">{item.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Recommendations & Disclaimer */}
          <div className="space-y-3 pt-2">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-700">
              <span className="font-bold text-slate-900 block mb-1">الخطوات والتوصيات القادمة:</span>
              <p>{result.recommendations}</p>
            </div>

            <p className="text-[11px] text-slate-400 text-center">{result.disclaimer}</p>
          </div>

          {/* Action Footer */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
            <span className="text-xs text-slate-500">تم التحليل بواسطة الطبيب الذكي</span>
            <button
              onClick={handleSaveRecord}
              disabled={saved}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
                saved
                  ? "bg-emerald-100 text-emerald-800 border border-emerald-300"
                  : "bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs"
              }`}
            >
              <Save className="w-4 h-4" />
              <span>{saved ? "✓ تم حفظ التحليل بالسجل الصحي" : "حفظ النتيجة بالسجل الصحي"}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
