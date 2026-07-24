import React, { useState } from "react";
import { FIRST_AID_TOPICS } from "../../data/mockData";
import { FirstAidTopic } from "../../types";
import {
  Flame,
  Droplet,
  Wind,
  Activity,
  Thermometer,
  ShieldAlert,
  Search,
  AlertOctagon,
  PhoneCall,
  CheckCircle2,
  ChevronLeft,
} from "lucide-react";

export const FirstAidGuideView: React.FC = () => {
  const [selectedTopic, setSelectedTopic] = useState<FirstAidTopic>(FIRST_AID_TOPICS[0]);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredTopics = FIRST_AID_TOPICS.filter(
    (top) =>
      top.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      top.summary.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getTopicIcon = (iconName: string) => {
    switch (iconName) {
      case "Flame":
        return <Flame className="w-5 h-5 text-amber-500" />;
      case "Droplet":
        return <Droplet className="w-5 h-5 text-rose-500" />;
      case "Wind":
        return <Wind className="w-5 h-5 text-sky-500" />;
      case "Activity":
        return <Activity className="w-5 h-5 text-purple-500" />;
      case "Thermometer":
        return <Thermometer className="w-5 h-5 text-orange-500" />;
      default:
        return <ShieldAlert className="w-5 h-5 text-emerald-500" />;
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header Banner */}
      <div className="bg-red-600 text-white p-6 sm:p-8 rounded-3xl shadow-lg shadow-red-100 relative overflow-hidden flex items-center justify-between">
        <div className="relative z-10 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold text-red-50">
            <AlertOctagon className="w-4 h-4 text-white animate-pulse" />
            <span>دليل الطوارئ والإسعافات الأولية</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-['Cairo']">الإسعافات الأولية الطارئة</h2>
          <p className="text-xs sm:text-sm text-red-50 max-w-xl font-['Tajawal'] leading-relaxed">
            خطوات عمل موثوقة للتعامل الفوري مع الحالات الشائعة (الحروق، النزيف، الاختناق، الإغماء، الكسور).
          </p>
        </div>
      </div>

      {/* Emergency Call Hotline Bar */}
      <div className="bg-rose-50 border border-rose-200 p-4 rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-3 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-red-600 text-white flex items-center justify-center font-bold">
            <PhoneCall className="w-5 h-5 animate-bounce" />
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-rose-950 font-['Cairo']">
              خط الإسعاف والطوارئ الفوري
            </h3>
            <p className="text-xs text-rose-800">
              في الحالات الحرجة المهددة للحياة اتصل مباشرة بالإسعاف الوطني
            </p>
          </div>
        </div>

        <a
          href="tel:123"
          className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-red-600 hover:bg-red-700 text-white text-xs font-black shadow-sm flex items-center justify-center gap-2 transition-all"
        >
          <span>الاتصال بالإسعاف (123)</span>
        </a>
      </div>

      {/* Main Content Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Topic Selector List */}
        <div className="space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-3" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="البحث بالإسعافات..."
              className="w-full pr-10 pl-4 py-2.5 rounded-full border border-slate-200 bg-white text-xs font-medium"
            />
          </div>

          <div className="space-y-2">
            {filteredTopics.map((top) => {
              const isSelected = selectedTopic.id === top.id;
              return (
                <button
                  key={top.id}
                  onClick={() => setSelectedTopic(top)}
                  className={`w-full p-4 rounded-2xl border text-right transition-all flex items-center justify-between ${
                    isSelected
                      ? "bg-red-600 text-white border-red-600 shadow-sm"
                      : "bg-white text-slate-800 border-slate-200 hover:border-red-300 hover:bg-red-50/50"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`p-2 rounded-xl ${
                        isSelected ? "bg-white/20 text-white" : "bg-slate-100"
                      }`}
                    >
                      {getTopicIcon(top.iconName)}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold font-['Cairo']">{top.title}</h4>
                      <span
                        className={`text-[10px] font-medium ${
                          isSelected ? "text-rose-100" : "text-slate-500"
                        }`}
                      >
                        {top.category}
                      </span>
                    </div>
                  </div>

                  <ChevronLeft
                    className={`w-4 h-4 ${isSelected ? "text-white" : "text-slate-400"}`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Topic Detailed Card */}
        <div className="lg:col-span-2 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-xs space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center">
                {getTopicIcon(selectedTopic.iconName)}
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-slate-900 font-['Cairo']">
                  {selectedTopic.title}
                </h3>
                <span className="text-xs text-slate-500 font-medium">
                  التصنيف: {selectedTopic.category}
                </span>
              </div>
            </div>

            <span
              className={`px-3 py-1 rounded-full text-xs font-extrabold ${
                selectedTopic.severity === "حرجة"
                  ? "bg-rose-100 text-rose-800 border border-rose-300"
                  : "bg-amber-100 text-amber-800 border border-amber-300"
              }`}
            >
              درجة الخطر: {selectedTopic.severity}
            </span>
          </div>

          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-['Tajawal'] bg-slate-50 p-4 rounded-2xl border border-slate-100">
            {selectedTopic.summary}
          </p>

          {/* Action Steps */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2 font-['Cairo']">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <span>خطوات الإسعاف الأولي المتسلسلة:</span>
            </h4>

            <div className="space-y-2.5">
              {selectedTopic.steps.map((step, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-100 hover:border-emerald-200 transition-colors"
                >
                  <span className="w-6 h-6 rounded-xl bg-emerald-600 text-white font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-['Tajawal']">
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Warnings Box */}
          {selectedTopic.warnings && selectedTopic.warnings.length > 0 && (
            <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 space-y-2">
              <h4 className="text-xs font-bold text-rose-900 flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 text-rose-600" />
                <span>محاذير وأخطاء شائعة يجب تجنبها:</span>
              </h4>
              <ul className="list-disc list-inside text-xs text-rose-800 space-y-1 font-medium">
                {selectedTopic.warnings.map((warn, idx) => (
                  <li key={idx}>{warn}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
