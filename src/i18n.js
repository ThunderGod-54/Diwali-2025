// src/i18n.js
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

i18n.use(initReactI18next).init({
  resources: {
    en: {
      translation: {
        title: "Happy Diwali",
        wishes: "May the divine light of diyas spread into your life, bringing peace, prosperity, happiness, and good health. Wishing you a sparkling celebration!",
        signature: "Warmly,\nRishabh Kinnal and Arun Dandage Family",
        button: "🪔Click for Surprise!🪔",
        footerTitle: "Happy Diwali",
        footerSubtitle: "May the divine light of diyas spread into your life",
        copyright: "© 2025 Rishabh Kinnal. Made with ❤️ for Diwali",
        wishMain: "Wishing you a joyful and prosperous Diwali!\nConnect with me on..",
        github: "GitHub",
        linkedin: "LinkedIn",
        email: "Email"
      }
    },
    hi: {
      translation: {
        title: "दीपावली की हार्दिक शुभकामनाएं",
        wishes: "दीयों की दिव्य रोशनी आपके जीवन में शांति, समृद्धि, खुशी और अच्छे स्वास्थ्य को लेकर आए। आपको एक चमकदार उत्सव की शुभकामनाएं!",
        signature: "शुभकामनाओं सहित,\nऋषभ किन्नल और अरुण दांडगे परिवार",
        button: "🪔सरप्राइज के लिए क्लिक करें!🪔",
        footerTitle: "दीपावली की शुभकामनाएं",
        footerSubtitle: "दीयों की दिव्य रोशनी आपके जीवन में फैले",
        copyright: "© 2025 ऋषभ किन्नल. दीपावली के लिए ❤️ से बनाया गया",
        wishMain: "आपको एक आनंदमय और समृद्ध दीपावली की शुभकामनाएं!\nGitHub और LinkedIn पर मुझसे जुड़ें।",
        github: "गिटहब",
        linkedin: "लिंक्डइन",
        email: "ईमेल"
      }
    },
    mr: {
      translation: {
        title: "दिवाळीच्या हार्दिक शुभेच्छा",
        wishes: "दिव्यांचा दैवी प्रकाश तुमच्या आयुष्यात शांतता, समृद्धी, आनंद आणि चांगले आरोग्य घेऊन येवो. तुम्हाला एक चमकदार सणाच्या शुभेच्छा!",
        signature: "शुभेच्छांसह,\nऋषभ किन्नल आणि अरुण दांडगे कुटुंब",
        button: "🪔सरप्राइजसाठी क्लिक करा!🪔",
        footerTitle: "दिवाळीच्या शुभेच्छा",
        footerSubtitle: "दिव्यांचा दैवी प्रकाश तुमच्या आयुष्यात पसरो",
        copyright: "© 2025 ऋषभ किन्नल. दिवाळीसाठी ❤️ पासून बनवले",
        wishMain: "तुम्हाला एक आनंदी आणि समृद्ध दिवाळीच्या शुभेच्छा!\nGitHub आणि LinkedIn वर माझ्याशी कनेक्ट व्हा.",
        github: "गिटहब",
        linkedin: "लिंक्डइन", 
        email: "ईमेल"
      }
    },
    kn: {
      translation: {
        title: "ದೀಪಾವಳಿ ಹಬ್ಬದ ಹಾರ್ದಿಕ ಶುಭಾಶಯಗಳು",
        wishes: "ದೀಪಗಳ ದಿವ್ಯ ಬೆಳಕು ನಿಮ್ಮ ಜೀವನದಲ್ಲಿ ಶಾಂತಿ, ಸಮೃದ್ಧಿ, ಸಂತೋಷ ಮತ್ತು ಉತ್ತಮ ಆರೋಗ್ಯವನ್ನು ತರಲಿ. ನಿಮಗೆ ಒಂದು ಮಿಂಚುವ ಆಚರಣೆಯ ಶುಭಾಶಯಗಳು!",
        signature: "ಶುಭ ಹಾರೈಕೆಗಳೊಂದಿಗೆ,\nಋಷಭ ಕಿನ್ನಲ್ ಮತ್ತು ಅರುಣ್ ದಾಂಡಗೆ ಕುಟುಂಬ",
        button: "🪔ಸರಪ್ರೈಸ್ ಗಾಗಿ ಕ್ಲಿಕ್ ಮಾಡಿ!🪔",
        footerTitle: "ದೀಪಾವಳಿ ಹಬ್ಬದ ಶುಭಾಶಯಗಳು",
        footerSubtitle: "ದೀಪಗಳ ದಿವ್ಯ ಬೆಳಕು ನಿಮ್ಮ ಜೀವನದಲ್ಲಿ ಹರಡಲಿ",
        copyright: "© 2025 ಋಷಭ ಕಿನ್ನಲ್. ದೀಪಾವಳಿಗಾಗಿ ❤️ ಯಿಂದ ಮಾಡಲಾಗಿದೆ",
        wishMain: "ನಿಮಗೆ ಒಂದು ಸಂತೋಷದಾಯಕ ಮತ್ತು ಸಮೃದ್ಧ ದೀಪಾವಳಿಯ ಶುಭಾಶಯಗಳು!\n GitHub ಮತ್ತು LinkedIn ನಲ್ಲಿ ನನ್ನೊಂದಿಗೆ ಸಂಪರ್ಕಿಸಿ",
        github: "ಗಿಟ್ಹಬ್",
        linkedin: "ಲಿಂಕ್ಡ್ಇನ್",
        email: "ಇಮೇಲ್"
      }
    }
  },
  lng: "en",
  fallbackLng: "en",
  interpolation: {
    escapeValue: false
  }
});

export default i18n;