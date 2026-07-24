import React from "react";
import { UserRole } from "../types";
import {
  Stethoscope,
  HeartPulse,
  Sparkles,
  User,
  UserCheck,
  Settings,
  Info,
  CalendarCheck,
  Bell,
  Activity,
  Menu,
  X,
} from "lucide-react";

interface HeaderNavbarProps {
  userRole: "patient" | "doctor" | "splash";
  setUserRole: (role: "patient" | "doctor") => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  patientName?: string;
  onOpenProfile: () => void;
  onOpenSettings: () => void;
  unreadRemindersCount?: number;
}

export const HeaderNavbar: React.FC<HeaderNavbarProps> = ({
  userRole,
  setUserRole,
  activeTab,
  setActiveTab,
  patientName,
  onOpenProfile,
  onOpenSettings,
  unreadRemindersCount = 0,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Branding */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3 text-right">
              <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-200">
                <Stethoscope className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-blue-900 tracking-tight font-['Cairo']">
                  الطبيب الذكي
                </h1>
                <p className="text-xs text-blue-600 font-medium tracking-wide">
                  Smart Doctor AI • مساعدك الصحي الذكي
                </p>
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          {userRole !== "splash" && (
            <div className="hidden md:flex items-center gap-1 bg-slate-100 p-1 rounded-full border border-slate-200">
              {userRole === "patient" ? (
                <>
                  <button
                    onClick={() => setActiveTab("symptoms")}
                    className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all duration-200 flex items-center gap-2 ${
                      activeTab === "symptoms"
                        ? "bg-white text-blue-700 shadow-sm"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    <Sparkles className="w-4 h-4 text-blue-600" />
                    <span>تحليل الأعراض</span>
                  </button>
                  <button
                    onClick={() => setActiveTab("chat")}
                    className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all duration-200 flex items-center gap-2 ${
                      activeTab === "chat"
                        ? "bg-white text-blue-700 shadow-sm"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    <Stethoscope className="w-4 h-4 text-emerald-600" />
                    <span>المساعد الذكي</span>
                  </button>
                  <button
                    onClick={() => setActiveTab("lab")}
                    className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all duration-200 flex items-center gap-2 ${
                      activeTab === "lab"
                        ? "bg-white text-blue-700 shadow-sm"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    <Activity className="w-4 h-4 text-blue-600" />
                    <span>قراءة التحاليل</span>
                  </button>
                  <button
                    onClick={() => setActiveTab("medications")}
                    className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all duration-200 flex items-center gap-2 ${
                      activeTab === "medications"
                        ? "bg-white text-blue-700 shadow-sm"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    <HeartPulse className="w-4 h-4 text-rose-500" />
                    <span>الأدوية والتذكيرات</span>
                  </button>
                  <button
                    onClick={() => setActiveTab("records")}
                    className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all duration-200 flex items-center gap-2 ${
                      activeTab === "records"
                        ? "bg-white text-blue-700 shadow-sm"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    <CalendarCheck className="w-4 h-4 text-slate-600" />
                    <span>السجل الصحي</span>
                  </button>
                  <button
                    onClick={() => setActiveTab("firstaid")}
                    className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all duration-200 flex items-center gap-2 ${
                      activeTab === "firstaid"
                        ? "bg-white text-blue-700 shadow-sm"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    <span className="text-red-500 font-bold">🚨</span>
                    <span>الإسعافات الأولية</span>
                  </button>
                </>
              ) : (
                <div className="px-4 py-1.5 text-xs font-extrabold text-emerald-800 flex items-center gap-2">
                  <UserCheck className="w-4 h-4 text-emerald-600" />
                  <span>لوحة تحكم عيادة الطبيب - د. أشرف عارف</span>
                </div>
              )}
            </div>
          )}

          {/* Right Action Controls */}
          <div className="flex items-center gap-3">
            {/* Role Toggle Switcher */}
            {userRole !== "splash" && (
              <div className="flex bg-slate-100 p-1 rounded-full border border-slate-200">
                <button
                  onClick={() => setUserRole("patient")}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                    userRole === "patient"
                      ? "bg-blue-600 text-white shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  بوابة المريض
                </button>
                <button
                  onClick={() => setUserRole("doctor")}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                    userRole === "doctor"
                      ? "bg-emerald-600 text-white shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  لوحة الطبيب
                </button>
              </div>
            )}

            {/* Profile Button (Patient Only) */}
            {userRole === "patient" && (
              <button
                onClick={onOpenProfile}
                title="الملف الصحي للمريض"
                className="p-2.5 rounded-full text-slate-700 hover:bg-slate-100 border border-slate-200 relative transition-colors flex items-center gap-1.5 text-xs font-bold"
              >
                <User className="w-4 h-4 text-blue-600" />
                <span className="hidden sm:inline text-slate-800">{patientName || "الملف الشخصي"}</span>
              </button>
            )}

            {/* Notifications Button */}
            {userRole === "patient" && (
              <button
                onClick={() => setActiveTab("medications")}
                title="التذكيرات والإشعارات"
                className="p-2.5 rounded-full text-slate-700 hover:bg-slate-100 border border-slate-200 relative transition-colors"
              >
                <Bell className="w-4 h-4 text-amber-600" />
                {unreadRemindersCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 text-white text-[10px] font-extrabold rounded-full flex items-center justify-center animate-bounce">
                    {unreadRemindersCount}
                  </span>
                )}
              </button>
            )}

            {/* Settings & About Button */}
            <button
              onClick={onOpenSettings}
              title="الإعدادات وحول التطبيق"
              className="p-2.5 rounded-full text-slate-700 hover:bg-slate-100 border border-slate-200 transition-colors"
            >
              <Info className="w-4 h-4 text-blue-600" />
            </button>

            {/* Mobile Menu Toggle */}
            {userRole !== "splash" && (
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2.5 rounded-full text-slate-700 hover:bg-slate-100 border border-slate-200"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && userRole !== "splash" && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-4 space-y-2 shadow-lg">
          {userRole === "patient" ? (
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => {
                  setActiveTab("symptoms");
                  setMobileMenuOpen(false);
                }}
                className={`p-3 rounded-xl text-xs font-bold flex items-center gap-2 border ${
                  activeTab === "symptoms"
                    ? "bg-blue-50 text-blue-700 border-blue-300"
                    : "bg-slate-50 text-slate-700 border-slate-200"
                }`}
              >
                <Sparkles className="w-4 h-4 text-blue-600" />
                <span>تحليل الأعراض</span>
              </button>
              <button
                onClick={() => {
                  setActiveTab("chat");
                  setMobileMenuOpen(false);
                }}
                className={`p-3 rounded-xl text-xs font-bold flex items-center gap-2 border ${
                  activeTab === "chat"
                    ? "bg-blue-50 text-blue-700 border-blue-300"
                    : "bg-slate-50 text-slate-700 border-slate-200"
                }`}
              >
                <Stethoscope className="w-4 h-4 text-emerald-600" />
                <span>المساعد الذكي</span>
              </button>
              <button
                onClick={() => {
                  setActiveTab("lab");
                  setMobileMenuOpen(false);
                }}
                className={`p-3 rounded-xl text-xs font-bold flex items-center gap-2 border ${
                  activeTab === "lab"
                    ? "bg-blue-50 text-blue-700 border-blue-300"
                    : "bg-slate-50 text-slate-700 border-slate-200"
                }`}
              >
                <Activity className="w-4 h-4 text-blue-600" />
                <span>قراءة التحاليل</span>
              </button>
              <button
                onClick={() => {
                  setActiveTab("medications");
                  setMobileMenuOpen(false);
                }}
                className={`p-3 rounded-xl text-xs font-bold flex items-center gap-2 border ${
                  activeTab === "medications"
                    ? "bg-blue-50 text-blue-700 border-blue-300"
                    : "bg-slate-50 text-slate-700 border-slate-200"
                }`}
              >
                <HeartPulse className="w-4 h-4 text-rose-600" />
                <span>الأدوية والتذكيرات</span>
              </button>
              <button
                onClick={() => {
                  setActiveTab("records");
                  setMobileMenuOpen(false);
                }}
                className={`p-3 rounded-xl text-xs font-bold flex items-center gap-2 border ${
                  activeTab === "records"
                    ? "bg-blue-50 text-blue-700 border-blue-300"
                    : "bg-slate-50 text-slate-700 border-slate-200"
                }`}
              >
                <CalendarCheck className="w-4 h-4 text-amber-600" />
                <span>السجل الصحي</span>
              </button>
              <button
                onClick={() => {
                  setActiveTab("firstaid");
                  setMobileMenuOpen(false);
                }}
                className={`p-3 rounded-xl text-xs font-bold flex items-center gap-2 border ${
                  activeTab === "firstaid"
                    ? "bg-blue-50 text-blue-700 border-blue-300"
                    : "bg-slate-50 text-slate-700 border-slate-200"
                }`}
              >
                <span className="text-red-500 font-bold">🚨</span>
                <span>الإسعافات الأولية</span>
              </button>
            </div>
          ) : (
            <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-xs font-bold text-emerald-800 text-center">
              عيادة د. أشرف عارف - إدارة المرضى والروشتات
            </div>
          )}
        </div>
      )}
    </header>
  );
};
