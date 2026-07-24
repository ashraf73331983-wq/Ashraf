import React, { useState } from "react";
import { PatientProfile, SymptomAnalysisResult, HealthRecordItem } from "../../types";
import {
  Sparkles,
  AlertTriangle,
  FileCheck2,
  Activity,
  HelpCircle,
  Loader2,
  ShieldAlert,
  Save,
  CheckCircle2,
  ArrowRight,
  Info,
} from "lucide-react";

interface SymptomAnalyzerProps {
  profile: PatientProfile;
  onSaveRecord: (record: HealthRecordItem) => void;
}

export const SymptomAnalyzer: React.FC<SymptomAnalyzerProps> = ({ profile, onSaveRecord }) => {
  const [symptoms, setSymptoms] = useState("");
  const [duration, setDuration] = useState("يومان");
  const [medicalHistory, setMedicalHistory] = useState(profile.chronicConditions || "");
  const [age, setAge] = useState(profile.age || 35);
  const [gender, setGender] = useState(profile.gender || "ذكر");
  const [weight, setWeight] = useState(profile.weight || 75);

  const [followUpAnswers, setFollowUpAnswers] = useState<{ [key: string]: string }>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<SymptomAnalysisResult | null>(null);
  const [saved, setSaved] = useState(false);

  const handleAnalyze = async (withFollowUp: boolean = false) => {
    if (!symptoms.trim()) {
      setError("يرجى إدخال وصف الأعراض التي تشعر بها أولاً.");
      return;
    }

    setLoading(true);
    setError(null);
    setSaved(false);

    try {
      const response = await fetch("/api/ai/analyze-symptoms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          symptoms,
          duration,
          age,
          gender,
          weight,
          medicalHistory,
          allergies: profile.allergies,
          followUpAnswers: withFollowUp ? followUpAnswers : undefined,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "حدث خطأ أثناء الاتصال بالنظام الطبي الذكي.");
      }

      setResult(data);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "عذراً، متعذر الوصول للسيرفر. يرجى إعادة المحاولة.");
    } finally {
      setLoading(false);
    }
  };

  const handleSaveToHistory = () => {
    if (!result) return;
    const newRecord: HealthRecordItem = {
      id: "symp-" + Date.now(),
      type: "symptom",
      title: `تحليل أعراض: ${symptoms.slice(0, 30)}...`,
      date: new Date().toISOString().split("T")[0],
      notes: `احتمالات: ${result.differentialDiagnoses.map((d) => d.condition).join("، ")}. النصيحة: ${result.generalAdvice}`,
      tags: ["تحليل أعراض", result.triageLevel],
    };
    onSaveRecord(newRecord);
    setSaved(true);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Section Header */}
      <div className="bg-gradient-to-l from-blue-600 to-blue-500 rounded-3xl p-6 text-white flex justify-between items-center relative overflow-hidden shadow-xl shadow-blue-100">
        <div className="relative z-10 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold text-blue-50">
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>نظام التشخيص المبدئي بالذكاء الاصطناعي</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-['Cairo']">تحليل الأعراض بالذكاء الاصطناعي</h2>
          <p className="text-xs sm:text-sm text-blue-50 max-w-xl font-['Tajawal'] leading-relaxed">
            أجب على الأسئلة للحصول على تقرير طبي أولي وتوجيهات صحية دقيقة وفحوصات موصى بها وعلامات الخطر.
          </p>
        </div>
        <div className="hidden sm:block opacity-20 relative z-0">
          <Activity className="w-24 h-24 text-white" />
        </div>
      </div>

      {/* Main Input Form */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-5">
        <h3 className="text-lg font-bold text-slate-800 border-b border-slate-100 pb-3 flex items-center gap-2">
          <Activity className="w-5 h-5 text-blue-600" />
          <span>بيانات الحالة والأعراض الحالية</span>
        </h3>

        {/* Symptoms Description Input */}
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            وصف الأعراض بالتفصيل <span className="text-rose-500">*</span>
          </label>
          <textarea
            rows={3}
            value={symptoms}
            onChange={(e) => setSymptoms(e.target.value)}
            placeholder="مثال: صداع نصفي شديد في الجهة اليمنى مع زغللة بالعين وزيادة الحساسية للضوء..."
            className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 text-sm font-medium bg-slate-50/50"
          />
        </div>

        {/* Duration & Vital Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">مدة بداية الأعراض</label>
            <input
              type="text"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              placeholder="مثال: 3 أيام، يومان..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 text-sm bg-slate-50/50"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">العمر</label>
            <input
              type="number"
              value={age}
              onChange={(e) => setAge(Number(e.target.value))}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 text-sm bg-slate-50/50"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">الجنس</label>
            <select
              value={gender}
              onChange={(e) => setGender(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 text-sm bg-slate-50/50"
            >
              <option value="ذكر">ذكر</option>
              <option value="أنثى">أنثى</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">الوزن (كجم)</label>
            <input
              type="number"
              value={weight}
              onChange={(e) => setWeight(Number(e.target.value))}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 text-sm bg-slate-50/50"
            />
          </div>
        </div>

        {/* Chronic History */}
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            الأمراض المزمنة والتاريخ الطبي المساعد
          </label>
          <input
            type="text"
            value={medicalHistory}
            onChange={(e) => setMedicalHistory(e.target.value)}
            placeholder="مثال: ضغط، سكري، حساسية أدوية..."
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 text-sm bg-slate-50/50"
          />
        </div>

        {/* Submit Button */}
        <div className="pt-2 flex justify-end">
          <button
            onClick={() => handleAnalyze(false)}
            disabled={loading}
            className="w-full sm:w-auto px-8 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-md hover:shadow-lg flex items-center justify-center gap-2 transition-all disabled:opacity-50"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>جاري تحليل الأعراض بواسطة الذكاء الاصطناعي...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 text-amber-300" />
                <span>بدء الفحص والتحليل الذكي</span>
              </>
            )}
          </button>
        </div>

        {error && (
          <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-sm font-bold flex items-center gap-3">
            <AlertTriangle className="w-5 h-5 shrink-0 text-rose-600" />
            <span>{error}</span>
          </div>
        )}
      </div>

      {/* Analysis Result View */}
      {result && (
        <div className="space-y-6 animate-fade-in">
          {/* Smart Follow-up Questions Card (if any) */}
          {result.followUpQuestions && result.followUpQuestions.length > 0 && (
            <div className="bg-amber-50/90 border-2 border-amber-200/80 p-6 rounded-3xl space-y-4">
              <div className="flex items-center gap-2 text-amber-900 font-bold">
                <HelpCircle className="w-5 h-5 text-amber-600" />
                <span>أسئلة توضيحية إضافية لزيادة دقة التحليل:</span>
              </div>
              <div className="space-y-3">
                {result.followUpQuestions.map((q, idx) => (
                  <div key={idx} className="space-y-1">
                    <p className="text-xs font-bold text-slate-800">{q}</p>
                    <input
                      type="text"
                      placeholder="اكتب إجابتك هنا..."
                      value={followUpAnswers[idx] || ""}
                      onChange={(e) =>
                        setFollowUpAnswers({ ...followUpAnswers, [idx]: e.target.value })
                      }
                      className="w-full px-3.5 py-2 rounded-xl bg-white border border-amber-300 text-sm"
                    />
                  </div>
                ))}
                <button
                  onClick={() => handleAnalyze(true)}
                  disabled={loading}
                  className="px-5 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs flex items-center gap-2 transition-colors mt-2"
                >
                  <ArrowRight className="w-4 h-4" />
                  <span>تحديث التحليل حسب الإجابات</span>
                </button>
              </div>
            </div>
          )}

          {/* Differential Diagnoses (الاحتمالات الطبية) */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-xs space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Activity className="w-5 h-5 text-sky-600" />
                <span>الاحتمالات الطبية والتشخيص المبدئي</span>
              </h3>
              <span
                className={`px-3 py-1 rounded-full text-xs font-extrabold ${
                  result.triageLevel === "طوارئ" || result.triageLevel === "عاجل"
                    ? "bg-rose-100 text-rose-700 border border-rose-300"
                    : "bg-emerald-100 text-emerald-800 border border-emerald-300"
                }`}
              >
                مستوى الخطورة: {result.triageLevel}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {result.differentialDiagnoses.map((diag, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 hover:border-sky-300 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-slate-900">{diag.condition}</span>
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-sky-100 text-sky-800">
                      احتمالية: {diag.probability}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed font-['Tajawal']">
                    {diag.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Possible Causes & General Advice */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-sky-50/80 border border-sky-100 space-y-1">
                <h4 className="text-xs font-bold text-sky-900 flex items-center gap-1.5">
                  <Info className="w-4 h-4 text-sky-600" />
                  <span>الأسباب الشائعة المحتملة</span>
                </h4>
                <p className="text-xs text-slate-700 leading-relaxed">{result.possibleCauses}</p>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-50/80 border border-emerald-100 space-y-1">
                <h4 className="text-xs font-bold text-emerald-900 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>الإرشادات والنصائح الأولية</span>
                </h4>
                <p className="text-xs text-slate-700 leading-relaxed">{result.generalAdvice}</p>
              </div>
            </div>

            {/* Suggested Lab Tests */}
            {result.suggestedLabTests && result.suggestedLabTests.length > 0 && (
              <div className="pt-2">
                <h4 className="text-xs font-bold text-slate-800 mb-2 flex items-center gap-1.5">
                  <FileCheck2 className="w-4 h-4 text-indigo-600" />
                  <span>الفحوصات والتحاليل المقترحة للتأكد</span>
                </h4>
                <div className="flex flex-wrap gap-2">
                  {result.suggestedLabTests.map((test, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-800 text-xs font-bold"
                    >
                      🧪 {test}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Red Flags / Warning Signs */}
            {result.redFlagSymptoms && result.redFlagSymptoms.length > 0 && (
              <div className="p-4 rounded-2xl bg-rose-50 border-2 border-rose-200 space-y-2">
                <h4 className="text-xs font-bold text-rose-900 flex items-center gap-1.5">
                  <ShieldAlert className="w-4 h-4 text-rose-600" />
                  <span>علامات الخطر والأعراض الطارئة (تستدعي الطوارئ):</span>
                </h4>
                <ul className="list-disc list-inside text-xs text-rose-800 space-y-1 font-bold">
                  {result.redFlagSymptoms.map((flag, idx) => (
                    <li key={idx}>{flag}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Prominent Medical Disclaimer */}
            <div className="p-4 rounded-2xl bg-amber-50/90 border border-amber-200 text-amber-900 text-xs font-medium leading-relaxed flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold">تنويه طبي هام:</p>
                <p>{result.disclaimer}</p>
              </div>
            </div>

            {/* Action Buttons: Save Record */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs text-slate-500">تم الفحص الذكي بواسطة موديل Gemini 3.6</span>
              <button
                onClick={handleSaveToHistory}
                disabled={saved}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
                  saved
                    ? "bg-emerald-100 text-emerald-800 border border-emerald-300"
                    : "bg-sky-600 hover:bg-sky-700 text-white shadow-xs"
                }`}
              >
                <Save className="w-4 h-4" />
                <span>{saved ? "✓ تم الحفظ بالسجل الصحي" : "حفظ التقرير بالسجل الصحي"}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
