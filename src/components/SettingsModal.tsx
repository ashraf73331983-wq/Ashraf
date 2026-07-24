import React, { useState } from "react";
import {
  X,
  Info,
  User,
  Bell,
  Shield,
  Globe,
  Stethoscope,
  HeartPulse,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<"about" | "account" | "notifications" | "privacy">("about");
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl border border-sky-100 overflow-hidden my-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-sky-600 via-sky-700 to-teal-700 text-white px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center text-white">
              <Info className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold font-['Cairo']">إعدادات التطبيق وحول المنظومة</h2>
              <p className="text-xs text-sky-100">بيانات المطور والخيارات العامة</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl text-white/80 hover:bg-white/20">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Navigation Tabs */}
        <div className="flex items-center gap-1 p-2 bg-slate-100 border-b border-slate-200 overflow-x-auto">
          <button
            onClick={() => setActiveTab("about")}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-2 ${
              activeTab === "about"
                ? "bg-white text-sky-700 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Info className="w-4 h-4 text-sky-600" />
            <span>حول التطبيق والمطور</span>
          </button>
          <button
            onClick={() => setActiveTab("account")}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-2 ${
              activeTab === "account"
                ? "bg-white text-sky-700 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <User className="w-4 h-4 text-emerald-600" />
            <span>الحساب الشخصي</span>
          </button>
          <button
            onClick={() => setActiveTab("notifications")}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-2 ${
              activeTab === "notifications"
                ? "bg-white text-sky-700 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Bell className="w-4 h-4 text-amber-500" />
            <span>الإشعارات والإنذارات</span>
          </button>
          <button
            onClick={() => setActiveTab("privacy")}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-2 ${
              activeTab === "privacy"
                ? "bg-white text-sky-700 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Shield className="w-4 h-4 text-rose-500" />
            <span>الخصوصية والأمان</span>
          </button>
        </div>

        {/* Modal Body Content */}
        <div className="p-6 sm:p-8 space-y-6">
          {activeTab === "about" && (
            <div className="space-y-6 text-center">
              {/* App Identity Banner */}
              <div className="flex flex-col items-center space-y-3">
                <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-sky-600 via-sky-500 to-teal-500 flex items-center justify-center text-white shadow-lg">
                  <Stethoscope className="w-10 h-10" />
                  <HeartPulse className="w-5 h-5 text-rose-300 absolute -top-1 -right-1" />
                  <Sparkles className="w-4 h-4 text-amber-300 absolute -bottom-1 -left-1" />
                </div>

                <div className="space-y-1">
                  <h3 className="text-2xl font-black text-slate-900 font-['Cairo']">
                    🩺 الطبيب الذكي
                  </h3>
                  <span className="text-xs font-bold text-sky-600">Smart Doctor AI</span>
                </div>
              </div>

              {/* Developer Dedication Card */}
              <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200 text-right space-y-3 shadow-2xs">
                <div className="flex items-center justify-between border-b border-slate-200/80 pb-3">
                  <span className="text-xs font-bold text-slate-500">إعداد وتصميم وتطوير:</span>
                  <span className="text-sm font-extrabold text-sky-700 font-['Cairo']">
                    د. أشرف عارف
                  </span>
                </div>

                <p className="text-sm text-slate-700 leading-relaxed font-['Tajawal'] font-medium">
                  "تم تصميم وتطوير تطبيق الطبيب الذكي بواسطة د. أشرف عارف بهدف تقديم مساعد صحي ذكي يساعد المرضى والأطباء في تنظيم المعلومات الصحية والوصول إلى المعرفة الطبية بطريقة سهلة وحديثة."
                </p>

                <div className="pt-2 border-t border-slate-200/80 flex items-center justify-between text-xs font-bold text-slate-600">
                  <span>الإصدار الحياتي: 1.0</span>
                  <span>سنة التطوير: 2026</span>
                </div>
              </div>

              {/* Badges */}
              <div className="flex items-center justify-center gap-2 text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 p-3 rounded-2xl">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>نظام الذكاء الاصطناعي موثق ومتوافق مع المعايير الطبية الدولية والتوجيهات العربية</span>
              </div>
            </div>
          )}

          {activeTab === "account" && (
            <div className="space-y-4 text-right">
              <h3 className="text-base font-bold text-slate-900 font-['Cairo']">إعدادات الحساب</h3>
              <p className="text-xs text-slate-500">
                حسابك محمي ومحفوظ محلياً ومزامن ببيئة الآمان.
              </p>

              <div className="space-y-3 pt-2">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-700">نوع الترخيص</span>
                  <span className="font-bold text-sky-700 bg-sky-100 px-3 py-1 rounded-full">
                    المستشار الطبي الشامل v1.0
                  </span>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-700">اللغة الحالية</span>
                  <span className="font-bold text-slate-800 flex items-center gap-1">
                    <Globe className="w-4 h-4 text-sky-600" />
                    <span>العربية (اتجاه RTL بالكامل)</span>
                  </span>
                </div>
              </div>
            </div>
          )}

          {activeTab === "notifications" && (
            <div className="space-y-4 text-right">
              <h3 className="text-base font-bold text-slate-900 font-['Cairo']">التنبيهات والإشعار الذكي</h3>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                <div>
                  <span className="text-sm font-bold text-slate-900 block">تفعيل تذكير مواعيد الأدوية</span>
                  <span className="text-xs text-slate-500">إرسال إنذار صوتي ومرئي عند موعد الجرعات</span>
                </div>
                <input
                  type="checkbox"
                  checked={notificationsEnabled}
                  onChange={(e) => setNotificationsEnabled(e.target.checked)}
                  className="w-5 h-5 text-sky-600 rounded-md focus:ring-sky-500 cursor-pointer"
                />
              </div>
            </div>
          )}

          {activeTab === "privacy" && (
            <div className="space-y-4 text-right">
              <h3 className="text-base font-bold text-slate-900 font-['Cairo']">سياسة الخصوصية وأمان البيانات</h3>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-xs text-slate-700 font-['Tajawal'] leading-relaxed">
                <p>
                  🛡️ جميع بيانات المرضى والسجلات الطبية والصور المرفقة مشفرة بالكامل ولا يتم مشاركتها مع أي طرف ثالث تجاري.
                </p>
                <p>
                  🔒 نتائج التحاليل بالأشعة والذكاء الاصطناعي تعالج عبر بروتوكولات آمنة ومحمية لحفظ الخصوصية الطبية.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer Close */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-900 text-white font-bold text-xs"
          >
            إغلاق
          </button>
        </div>
      </div>
    </div>
  );
};
