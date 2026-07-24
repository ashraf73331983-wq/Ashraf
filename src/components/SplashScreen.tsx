import React from "react";
import { UserRole } from "../types";
import {
  Stethoscope,
  HeartPulse,
  Sparkles,
  User,
  UserCheck,
  ShieldCheck,
  Activity,
  FileSpreadsheet,
  BrainCircuit,
  ArrowLeft,
  CheckCircle2,
} from "lucide-react";

interface SplashScreenProps {
  onSelectRole: (role: UserRole) => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onSelectRole }) => {
  return (
    <div className="min-h-[calc(100vh-80px)] bg-gradient-to-b from-sky-50/60 via-slate-50 to-sky-100/40 flex flex-col items-center justify-between py-8 px-4 sm:px-6">
      <div className="w-full max-w-4xl mx-auto flex flex-col items-center text-center space-y-8 my-auto">
        {/* Animated App Hero Logo */}
        <div className="relative group cursor-default">
          <div className="absolute -inset-1 bg-gradient-to-r from-sky-500 via-teal-400 to-emerald-500 rounded-3xl blur-xl opacity-30 group-hover:opacity-50 transition duration-500 animate-tilt"></div>
          <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-3xl bg-gradient-to-br from-sky-600 via-sky-500 to-teal-500 flex items-center justify-center text-white shadow-2xl border-2 border-white/80">
            <Stethoscope className="w-14 h-14 sm:w-16 sm:h-16 text-white transform -rotate-6" />
            <HeartPulse className="w-8 h-8 text-rose-300 absolute -top-2 -right-2 animate-bounce" />
            <Sparkles className="w-7 h-7 text-amber-300 absolute -bottom-2 -left-2 animate-spin-slow" />
            <BrainCircuit className="w-6 h-6 text-sky-200 absolute top-2 left-2 opacity-80" />
          </div>
        </div>

        {/* Title & Tagline */}
        <div className="space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-100/90 border border-sky-200 text-sky-800 text-xs sm:text-sm font-bold shadow-2xs">
            <ShieldCheck className="w-4 h-4 text-sky-600" />
            <span>منظومة الرعاية الصحية الذكية المعتمدة</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight font-['Cairo'] leading-tight">
            🩺 الطبيب الذكي
            <span className="block text-xl sm:text-2xl text-sky-600 font-bold mt-1">
              Smart Doctor AI
            </span>
          </h1>

          <p className="text-base sm:text-xl text-slate-600 font-medium leading-relaxed font-['Tajawal']">
            "مساعدك الصحي الذكي"
          </p>

          <p className="text-xs sm:text-sm text-slate-500 max-w-xl mx-auto">
            تطبيق طبي عالمي يجمع بين أحدث تقنيات الذكاء الاصطناعي وخبرات الرعاية الطبية الفائقة لتسهيل التشخيص المبدئي وإدارة الملفات الصحية بين المريض والطبيب.
          </p>
        </div>

        {/* Role Selection Cards */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-5 mt-6 max-w-2xl">
          {/* Patient Login Card */}
          <button
            onClick={() => onSelectRole("patient")}
            className="group relative bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 hover:border-blue-500 shadow-sm hover:shadow-lg transition-all duration-300 text-right flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all">
                  <User className="w-7 h-7" />
                </div>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-100">
                  بوابة المريض
                </span>
              </div>

              <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-blue-600 transition-colors">
                دخول كمريض
              </h3>

              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-['Tajawal']">
                تحليل الأعراض بالذكاء الاصطناعي، الاستشارة الطبية المباشرة، تذكير الجرعات، وتفسير نتائج التحاليل.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-blue-600">
              <span>بدء الاستشارة</span>
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            </div>
          </button>

          {/* Doctor Login Card */}
          <button
            onClick={() => onSelectRole("doctor")}
            className="group relative bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 hover:border-emerald-500 shadow-sm hover:shadow-lg transition-all duration-300 text-right flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-all">
                  <UserCheck className="w-7 h-7" />
                </div>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100">
                  لوحة الطبيب
                </span>
              </div>

              <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-emerald-600 transition-colors">
                دخول كطبيب
              </h3>

              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-['Tajawal']">
                إدارة ملفات المرضى، تسجيل الزيارات والملاحظات السريرية، وإنشاء الروشتات الطبية المعتمدة.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-emerald-600">
              <span>لوحة التحكم العيادية</span>
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            </div>
          </button>
        </div>

        {/* Feature Pill Highlights */}
        <div className="w-full max-w-2xl bg-white/80 p-5 rounded-2xl border border-sky-100 shadow-2xs mt-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-semibold text-slate-700">
            <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-50 border border-slate-100">
              <BrainCircuit className="w-4 h-4 text-sky-500 shrink-0" />
              <span>تحليل أعراض ذكي</span>
            </div>
            <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-50 border border-slate-100">
              <FileSpreadsheet className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>رووشتة طبية PDF</span>
            </div>
            <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-50 border border-slate-100">
              <Activity className="w-4 h-4 text-indigo-500 shrink-0" />
              <span>قراءة التحاليل</span>
            </div>
            <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-50 border border-slate-100">
              <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0" />
              <span>إسعافات أولية</span>
            </div>
          </div>
        </div>
      </div>

      {/* Developer Credits */}
      <footer className="w-full text-center text-xs text-slate-500 border-t border-slate-200/60 pt-4 mt-6">
        <p className="font-bold text-slate-700">
          إعداد وتصميم وتطوير: <span className="text-sky-700 font-extrabold">د. أشرف عارف</span>
        </p>
        <p className="text-[11px] text-slate-400 mt-0.5">
          الإصدار 1.0 • عام 2026 • جميع الحقوق محفوظة
        </p>
      </footer>
    </div>
  );
};
