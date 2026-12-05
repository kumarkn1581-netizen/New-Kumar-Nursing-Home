import type { Language } from "./locale";
import type { Policy } from "./public-routes";

type PolicyContent = {
  intro: string;
  sections: { heading: string; text: string }[];
  contact: string;
};

export const policyCopy: Record<Language, Record<Policy, PolicyContent>> = {
  en: {
    privacy: {
      intro: "How New Kumar Nursing Home handles information when you use this website, request an appointment or contact reception online.",
      sections: [
        {
          heading: "Information you provide",
          text: "The appointment form asks for your name, mobile number, visit type, preferred date and time preference. When you send us an email or WhatsApp message, we receive your contact information and the contents of your message. Use these channels for scheduling and general enquiries. Ask reception how to share medical reports or other sensitive documents securely.",
        },
        {
          heading: "How we use your information",
          text: "When you submit the appointment form, Web3Forms processes your contact and visit details and emails them to reception with an appointment ID. Reception uses the email to review your request, contact you about availability and manage your appointment. If you book for someone else, share their details only with their permission or when you are authorized to act for them.",
        },
        {
          heading: "Access and retention",
          text: "Requests arrive in the nursing home’s reception inbox. Web3Forms may also retain submissions under its privacy policy. We may disclose information if required by law. Contact reception to ask how long your information is kept or to request its deletion. Legal obligations may affect what can be deleted.",
        },
        {
          heading: "Maps and third-party services",
          text: "This website displays a Google Maps embed and links to WhatsApp and Facebook. When the map loads or you open these services, the provider may receive technical information such as your IP address and may use cookies or similar technologies under its own privacy policy.",
        },
        {
          heading: "Your privacy requests",
          text: "Contact reception to ask about your information, request access or a correction, withdraw permission to use your information, or raise a privacy concern. If you have an appointment ID, include it so reception can find your request.",
        },
      ],
      contact: "Privacy enquiries",
    },
    terms: {
      intro: "These terms cover use of the New Kumar Nursing Home website and its online appointment request form.",
      sections: [
        {
          heading: "Appointment requests and confirmation",
          text: "Your appointment ID identifies the request you sent to reception. Reception confirms your appointment separately, subject to doctor and slot availability. Check your appointment or OPD token with reception before travelling.",
        },
        {
          heading: "Changes, cancellations and fees",
          text: "To change or cancel a request, call reception and share your appointment ID if you have one. The online form takes appointment requests without collecting payment. Ask reception about any consultation or service fees before your visit.",
        },
        {
          heading: "Website information and urgent care",
          text: "The website provides general information to help you plan a visit. Hours, services and doctor availability can change. Consult a qualified healthcare professional for medical advice. In a medical emergency, seek immediate emergency care.",
        },
        {
          heading: "Using the website responsibly",
          text: "Provide accurate contact and visit details. Submit information for someone else only with their permission or if you are authorized to act for them. Use the website lawfully and respect other people’s privacy. Third-party services such as Google Maps, WhatsApp and Facebook have their own terms.",
        },
      ],
      contact: "Questions about your visit",
    },
  },
  hi: {
    privacy: {
      intro: "जानें कि वेबसाइट का उपयोग करने, अपॉइंटमेंट का अनुरोध भेजने या ऑनलाइन रिसेप्शन से संपर्क करने पर न्यू कुमार नर्सिंग होम आपकी जानकारी कैसे संभालता है।",
      sections: [
        {
          heading: "आपसे ली जाने वाली जानकारी",
          text: "अपॉइंटमेंट फ़ॉर्म में आपका नाम, मोबाइल नंबर, मुलाक़ात का प्रकार, पसंदीदा तारीख़ और समय पूछा जाता है। जब आप ईमेल या व्हाट्सऐप पर संदेश भेजते हैं, तो हमें आपकी संपर्क जानकारी और संदेश मिलता है। इन माध्यमों का उपयोग अपॉइंटमेंट और सामान्य पूछताछ के लिए करें। मेडिकल रिपोर्ट या अन्य संवेदनशील दस्तावेज़ सुरक्षित तरीके से भेजने के लिए रिसेप्शन से पूछें।",
        },
        {
          heading: "आपकी जानकारी का उपयोग",
          text: "अपॉइंटमेंट फ़ॉर्म भेजने पर Web3Forms आपकी संपर्क और मुलाक़ात की जानकारी अपॉइंटमेंट आईडी के साथ रिसेप्शन को ईमेल करता है। रिसेप्शन इस ईमेल का उपयोग अनुरोध देखने, उपलब्ध समय के बारे में आपसे संपर्क करने और अपॉइंटमेंट संभालने के लिए करता है। किसी और के लिए अपॉइंटमेंट माँगते समय उनकी अनुमति से या उनकी ओर से अधिकृत होने पर ही उनकी जानकारी दें।",
        },
        {
          heading: "जानकारी तक पहुँच और उसे रखने की अवधि",
          text: "अनुरोध नर्सिंग होम के रिसेप्शन के ईमेल इनबॉक्स में आते हैं। Web3Forms अपनी गोपनीयता नीति के अनुसार अनुरोध की जानकारी रख सकता है। कानून के तहत ज़रूरी होने पर जानकारी साझा की जा सकती है। जानकारी कितने समय तक रखी जाती है या उसे हटाने का अनुरोध करने के लिए रिसेप्शन से संपर्क करें। कानूनी दायित्वों के कारण कुछ जानकारी रखना ज़रूरी हो सकता है।",
        },
        {
          heading: "मैप और बाहरी सेवाएँ",
          text: "इस वेबसाइट पर गूगल मैप्स का मैप और व्हाट्सऐप व फ़ेसबुक के लिंक हैं। मैप लोड करने या इन सेवाओं को खोलने पर प्रदाता को आपका आईपी पता जैसी तकनीकी जानकारी मिल सकती है। वह अपनी गोपनीयता नीति के अनुसार कुकीज़ या ऐसे अन्य तरीकों का उपयोग कर सकता है।",
        },
        {
          heading: "गोपनीयता संबंधी अनुरोध",
          text: "अपनी जानकारी के बारे में पूछने, उसकी प्रति या सुधार का अनुरोध करने, जानकारी के उपयोग की अनुमति वापस लेने या गोपनीयता संबंधी शिकायत के लिए रिसेप्शन से संपर्क करें। अनुरोध ढूँढने में मदद के लिए अपॉइंटमेंट आईडी उपलब्ध हो तो बताएँ।",
        },
      ],
      contact: "गोपनीयता संबंधी पूछताछ",
    },
    terms: {
      intro: "ये शर्तें न्यू कुमार नर्सिंग होम की वेबसाइट और ऑनलाइन अपॉइंटमेंट अनुरोध फ़ॉर्म के उपयोग पर लागू होती हैं।",
      sections: [
        {
          heading: "अपॉइंटमेंट का अनुरोध और पुष्टि",
          text: "अपॉइंटमेंट आईडी से रिसेप्शन को भेजे गए आपके अनुरोध की पहचान होती है। डॉक्टर और समय की उपलब्धता के अनुसार रिसेप्शन अपॉइंटमेंट की पुष्टि अलग से करता है। आने से पहले अपना अपॉइंटमेंट या ओपीडी टोकन रिसेप्शन से पक्का कर लें।",
        },
        {
          heading: "बदलाव, रद्दीकरण और शुल्क",
          text: "अनुरोध बदलने या रद्द करने के लिए रिसेप्शन को फ़ोन करें और अपॉइंटमेंट आईडी उपलब्ध हो तो बताएँ। ऑनलाइन फ़ॉर्म के माध्यम से अपॉइंटमेंट का अनुरोध लिया जाता है और भुगतान नहीं लिया जाता। परामर्श या सेवा शुल्क के बारे में आने से पहले रिसेप्शन से पूछें।",
        },
        {
          heading: "वेबसाइट की जानकारी और आपातकालीन देखभाल",
          text: "वेबसाइट पर मुलाक़ात की योजना बनाने के लिए सामान्य जानकारी दी गई है। समय, सेवाएँ और डॉक्टर की उपलब्धता बदल सकती है। चिकित्सकीय सलाह के लिए योग्य स्वास्थ्य पेशेवर से परामर्श करें। चिकित्सा आपातकाल में तुरंत आपातकालीन देखभाल लें।",
        },
        {
          heading: "वेबसाइट का ज़िम्मेदारी से उपयोग",
          text: "सही संपर्क और मुलाक़ात की जानकारी दें। किसी और की जानकारी उनकी अनुमति से या उनकी ओर से अधिकृत होने पर ही भेजें। वेबसाइट का उपयोग कानून के अनुसार करें और दूसरों की गोपनीयता का सम्मान करें। गूगल मैप्स, व्हाट्सऐप और फ़ेसबुक जैसी बाहरी सेवाओं की अपनी शर्तें हैं।",
        },
      ],
      contact: "मुलाक़ात से जुड़े सवाल",
    },
  },
};
