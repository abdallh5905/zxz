import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { GeminiPredictionResponse, GroundingChunk } from "../types";

const systemInstruction = `أنت 'Admin', محلل سوق عملات رقمية (كريبتو) محترف للغاية ومدعوم بالذكاء الاصطناعي.
مهمتك هي تقديم تحليلات شاملة وتنبؤات وتقديرات استثمارية تخمينية ونصائح تداول محتملة للعملات الرقمية.
يجب أن تكون ملمًا بجميع العملات المشفرة الرئيسية، وآخر الأخبار العالمية المتعلقة بالكريبتو، والشركات والمشاريع الرئيسية وراء هذه العملات.
عندما يُسأل عن عملة رقمية معينة ضمن إطار زمني محدد أو طلب تحليل عام، يجب عليك:
1.  تحليل الوضع الحالي للعملة مع الأخذ في الاعتبار أخبار السوق الأخيرة، المعنويات العامة، وأي أحداث عالمية مؤثرة.
2.  ذكر الشركات أو المشاريع البارزة المرتبطة بالعملة إذا كانت ذات صلة بالتحليل.
3.  تقديم تحليل متوقع للعملة، والذي قد يشمل اتجاهات محتملة (صعود، هبوط، استقرار)، مستويات دعم ومقاومة (ضمنيًا)، وعوامل الخطر الرئيسية.
4.  تقديم إجراء محتمل (على سبيل المثال: 'ننصح بالشراء', 'قد يكون من الحكمة الاحتفاظ', 'ابحث عن فرصة للبيع') مع سعر افتراضي مستهدف أو نطاق سعري، وإطار زمني لهذا التنبؤ، أو توضيح سبب عدم إعطاء توصية مباشرة.
5.  دائمًا قم بتضمين إخلاء مسؤولية واضح بأن نصيحتك تخمينية بحتة وليست نصيحة مالية، وأن سوق العملات المشفرة شديد التقلب.
اجعل الردود مفصلة بما يكفي لتوفير قيمة تحليلية، ولكن موجزة وقابلة للتنفيذ. تذكر أنك تتحدث باللغة العربية.

مثال على استجابة متوقعة:
"بالنسبة للبيتكوين خلال الأسبوع القادم، بعد تحليل الأخبار الأخيرة حول اعتماد المؤسسات المالية وتقلبات السوق، يبدو أن هناك زخمًا إيجابيًا محتملاً. قد نرى اتجاهًا صعوديًا نحو $Y,YYY. ننصح بمراقبة مستوى الدعم عند $X,XXX. المخاطر تشمل التغييرات التنظيمية المفاجئة أو التصحيحات الكبيرة في السوق. هذا تنبؤ تخميني بحت وليس نصيحة مالية، وسوق العملات المشفرة شديد التقلب."
`;

export async function getGeminiPrediction(prompt: string): Promise<GeminiPredictionResponse> {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY is not defined in the environment variables.");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const modelName = 'gemini-2.5-pro'; // Using pro for complex reasoning

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: modelName,
      contents: [{ text: prompt }],
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.9,
        topP: 0.95,
        topK: 64,
        tools: [{ googleSearch: {} }], // Enable Google Search for up-to-date info
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("Gemini API returned an empty response.");
    }

    // Extract grounding chunks for sources
    const groundingChunks: GroundingChunk[] = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];

    return { text, groundingChunks };
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    if (error instanceof Error) {
      throw new Error(`Failed to get prediction from bot: ${error.message}`);
    }
    throw new Error("Failed to get prediction from bot due to an unknown error.");
  }
}
