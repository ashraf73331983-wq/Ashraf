import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "20mb" }));

// Initialize Gemini Client
const getAi = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn("GEMINI_API_KEY environment variable is missing.");
  }
  return new GoogleGenAI({
    apiKey: apiKey || "",
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

// API Health Check
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", appName: "Smart Doctor AI | الطبيب الذكي" });
});

// 1. AI Symptom Analyzer
app.post("/api/ai/analyze-symptoms", async (req, res) => {
  try {
    const { symptoms, duration, age, gender, weight, medicalHistory, allergies, followUpAnswers } = req.body;

    if (!symptoms) {
      return res.status(400).json({ error: "الأعراض مطلوبة لتحليل الحالة" });
    }

    const ai = getAi();
    const prompt = `
أنت مساعدة طبيب ذكي خبير باللغة العربية باسم "الطبيب الذكي".
قم بتحليل الحالة التالية بدقة وعناية واحترافية عالية:

- الأعراض الحالية: ${symptoms}
- مدة الأعراض: ${duration || "غير محددة"}
- عمر المريض: ${age || "غير محدد"} سنة
- الجنس: ${gender || "غير محدد"}
- الوزن: ${weight || "غير محدد"} كجم
- التاريخ المرضي والأمراض المزمنة: ${medicalHistory || "لا يوجد"}
- الحساسية المعروفة: ${allergies || "لا يوجد"}
${followUpAnswers ? `- إجابات الأسئلة التوضيحية الإضافية: ${JSON.stringify(followUpAnswers)}` : ""}

المطلوب: تقديم تقرير طبي مبسط باللغة العربية السليمة بتنسيق JSON يتضمن:
1. followUpQuestions: 2-3 أسئلة توضيحية ذكية إضافية للمريض إذا لزم الأمر.
2. differentialDiagnoses: قائمة بالاحتمالات الطبية الممكنة مع نسبة الشك التقريبية وشرح مبسط لكل احتمال.
3. possibleCauses: الأسباب الشائعة المسببة لهذه الأعراض.
4. suggestedLabTests: الفحوصات والتحاليل أو الأشعة المقترحة للتأكد.
5. redFlagSymptoms: علامات الخطر والأعراض الطارئة التي تتطلب الذهاب الفوري للمستشفى.
6. triageLevel: مستوى الخطورة (إما: 'طفيف', 'متوسط', 'عاجل', 'طوارئ').
7. generalAdvice: نصائح وأرشاد أولية لتخفيف الأعراض بشكل آمن.
8. disclaimer: "تنبيه هام: هذه المعلومات للاسترشاد والتثقيف الطبي فقط، ولا تغني مطلقاً عن زيارة الطبيب المختص أو الفحص السريري المباشر."
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            followUpQuestions: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "أسئلة إضافية للمريض",
            },
            differentialDiagnoses: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  condition: { type: Type.STRING, description: "اسم الحالة أو المرض" },
                  probability: { type: Type.STRING, description: "احتمالية مثل: عالية، متوسطة، منخفضة" },
                  description: { type: Type.STRING, description: "شرح مبسط" },
                },
              },
            },
            possibleCauses: { type: Type.STRING, description: "الأسباب المباشرة والمحتملة" },
            suggestedLabTests: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "التحاليل والفحوصات الموصى بها",
            },
            redFlagSymptoms: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "علامات الخطورة الطارئة",
            },
            triageLevel: { type: Type.STRING, description: "مستوى الخطورة" },
            generalAdvice: { type: Type.STRING, description: "نصائح عامة وإرشادات أولية" },
            disclaimer: { type: Type.STRING, description: "تنويه طبي" },
          },
        },
      },
    });

    const resultText = response.text || "{}";
    const data = JSON.parse(resultText);
    res.json(data);
  } catch (error: any) {
    console.error("Error in symptom analysis:", error);
    res.status(500).json({
      error: "حدث خطأ أثناء تحليل الأعراض. يرجى المحاولة لاحقاً.",
      details: error?.message,
    });
  }
});

// 2. AI Medical Chat Assistant
app.post("/api/ai/chat", async (req, res) => {
  try {
    const { message, history, userProfile } = req.body;

    if (!message) {
      return res.status(400).json({ error: "الرسالة مطلوبة" });
    }

    const ai = getAi();
    const systemInstruction = `
أنت "المساعد الطبي الذكي" لميديكال بلس / الطبيب الذكي، تم إعدادك وتصميمك لتقديم الإرشادات الصحية باللغة العربية الفصحى.
معلومات المريض الحالية (إن وجدت):
- الاسم: ${userProfile?.name || "غير محدد"}
- العمر: ${userProfile?.age || "غير محدد"}
- الأمراض المزمنة: ${userProfile?.chronicConditions || "لا يوجد"}
- الأدوية الحالية: ${userProfile?.medications || "لا يوجد"}
- الحساسية: ${userProfile?.allergies || "لا يوجد"}

تعليمات الرد:
1. أجب بأسلوب طبي راقٍ، مشجع، علمي ودقيق جداً.
2. اشرح الأدوية، الأمراض، التحاليل الطبية والأنظمة الغذائية بأسلوب واضح ومبسط.
3. قم دائماً بالتوكيد على أن نصائحك توعوية وإرشادية ولا تستبدل الطبيب المعالج.
4. استخدم التنسيق المنظم والنقاط الواضحة في إجابتك.
`;

    // Construct conversation history
    const contents: Array<{ role: string; parts: Array<{ text: string }> }> = [];

    if (history && Array.isArray(history)) {
      history.slice(-8).forEach((msg) => {
        contents.push({
          role: msg.sender === "user" ? "user" : "model",
          parts: [{ text: msg.text }],
        });
      });
    }

    contents.push({
      role: "user",
      parts: [{ text: message }],
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Error in AI chat:", error);
    res.status(500).json({
      error: "عذراً، حدث خطأ في التواصل مع المساعد الطبي الذكي.",
      details: error?.message,
    });
  }
});

// 3. AI Lab Test & Medical Image Analyzer
app.post("/api/ai/analyze-lab", async (req, res) => {
  try {
    const { imageBase64, mimeType, textInput } = req.body;

    if (!imageBase64 && !textInput) {
      return res.status(400).json({ error: "يرجى رفع صورة التحليل/الأشعة أو إدخال قيم التقرير" });
    }

    const ai = getAi();
    const parts: any[] = [];

    if (imageBase64) {
      parts.push({
        inlineData: {
          mimeType: mimeType || "image/jpeg",
          data: imageBase64,
        },
      });
    }

    const textPrompt = `
أنت مستشار تحاليل وأشعة طبية ذكي.
قم بفرز وقراءة صورة التحليل الطبي أو التقرير المرفق (أو النص):
${textInput ? `النص المدخل: ${textInput}` : ""}

المطلوب إخراج النتيجة بتنسيق JSON يحتوي على:
1. testTitle: عنوان التحليل أو التقرير (مثال: صورة دم كاملة CBC، وظائف كبد، أشعة سينية...).
2. summary: ملخص شامل ومبسط للنتائج باللغة العربية.
3. parsedResults: مصفوفة بالقيم والتحاليل تحتوي على:
   - parameter: اسم التحليل (مثل Hemoglobin, WBC, Glucose...).
   - value: القيمة المسجلة بالتقرير.
   - referenceRange: النطاق الطبيعي السليم.
   - status: حالة النتيجة ('طبيعي', 'مرتفع', 'منخفض', 'يتطلب متابعة').
   - note: ملاحظة قصيرة عن دلالة هذه القيمة.
4. doctorReviewNeeded: boolean (هل يوجد قيم غير طبيعية تستدعي مراجعة الطبيب عاجلاً أم لا؟).
5. recommendations: توصيات ونصائح للخطوات القادمة.
6. disclaimer: "هذا التحليل بالذكاء الاصطناعي للمساعدة فقط. يجب عرض النتيجة على الطبيب المعالج للتشخيص المعتمد."
`;

    parts.push({ text: textPrompt });

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: { parts },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            testTitle: { type: Type.STRING },
            summary: { type: Type.STRING },
            parsedResults: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  parameter: { type: Type.STRING },
                  value: { type: Type.STRING },
                  referenceRange: { type: Type.STRING },
                  status: { type: Type.STRING },
                  note: { type: Type.STRING },
                },
              },
            },
            doctorReviewNeeded: { type: Type.BOOLEAN },
            recommendations: { type: Type.STRING },
            disclaimer: { type: Type.STRING },
          },
        },
      },
    });

    const resultText = response.text || "{}";
    res.json(JSON.parse(resultText));
  } catch (error: any) {
    console.error("Error in lab analysis:", error);
    res.status(500).json({
      error: "تعذر قراءة التحليل الطبي. يرجى التأكد من وضوح الصورة وتجربة الصورة مجدداً.",
      details: error?.message,
    });
  }
});

// 4. AI Medication Search & Safety Details
app.post("/api/ai/drug-info", async (req, res) => {
  try {
    const { drugName, userProfile } = req.body;

    if (!drugName) {
      return res.status(400).json({ error: "اسم الدواء مطلوب" });
    }

    const ai = getAi();
    const prompt = `
أنت خبير صيدلاني وطبي ذكي.
قدم معلومات تفصيلية ودقيقة وموثوقة عن الدواء التالي باللغة العربية: "${drugName}".
${userProfile ? `مع مراعاة ملف المريض: الأمراض المزمنة: ${userProfile.chronicConditions || "لا يوجد"}، الحساسية: ${userProfile.allergies || "لا يوجد"}.` : ""}

المطلوب إرجاع JSON يحتوي على:
1. drugNameAr: اسم الدواء بالعربية.
2. drugNameEn: الاسم العلمي والأنواع التجارية بالإنجليزية.
3. activeIngredient: المادة الفعالة والتصنيف الدوائي.
4. primaryUses: الاستخدامات العامة ودواعي الاستعمال الرئيسية.
5. dosageGuidelines: الجرعات المعتادة وطريقة الاستخدام العامة.
6. sideEffects: الآثار الجانبية الشائعة والمحتملة.
7. drugInteractions: التداخلات الدوائية والتفاعلات المحظورة مع أدوية أو أطعمة أخرى.
8. contraindications: موانع الاستعمال (الحوامل، الكلى، الكبد، إلخ).
9. warnings: تحذيرات هامة واحتياطات الاستخدام.
10. patientSpecificWarning: تحذير خاص بملف المريض المرفق إن وجد تعارض.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            drugNameAr: { type: Type.STRING },
            drugNameEn: { type: Type.STRING },
            activeIngredient: { type: Type.STRING },
            primaryUses: { type: Type.STRING },
            dosageGuidelines: { type: Type.STRING },
            sideEffects: { type: Type.STRING },
            drugInteractions: { type: Type.STRING },
            contraindications: { type: Type.STRING },
            warnings: { type: Type.STRING },
            patientSpecificWarning: { type: Type.STRING },
          },
        },
      },
    });

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    console.error("Error fetching drug info:", error);
    res.status(500).json({
      error: "حدث خطأ أثناء الحصول على معلومات الدواء.",
      details: error?.message,
    });
  }
});

// Setup Vite Development Middleware or Static Files Production Server
async function start() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Smart Doctor AI Server running on http://0.0.0.0:${PORT}`);
  });
}

start();
