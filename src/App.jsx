import React, { useState } from 'react';
import { 
  Phone, 
  MessageCircle, 
  Car,
  AlertTriangle,
  Clock,
  Globe,
  Code2 // أيقونة للمطور
} from 'lucide-react';

const App = () => {
  const [lang, setLang] = useState('ar'); 
  const isRtl = lang === 'ar';

  const userData = {
    fullNameEn: "Mohamed Mostafa",
    fullNameAr: "محمد مصطفى",
    phone: "+201061212018",
    emergencyPhone: "+201065756686",
    whatsapp: "https://wa.me/201061212018?text=عفواً، سيارتك تغلق الطريق، يرجى تحريكها",
    developerWhatsapp: "https://wa.me/201026997368?text=مرحباً، أريد الاستفسار عن نظام NFC Car Tag"
  };

  const content = {
    en: {
      alert: "Alert",
      owner: "Car Owner Contact",
      message: "Sorry for the inconvenience! If my car is blocking you, please contact me here:",
      callBtn: "Direct Call",
      emergencyBtn: "Emergency Call",
      waBtn: "WhatsApp Message",
      coming: "I'll be there in 12 minutes",
      status: "ACTIVE NOW",
      devBtn: "Contact Developer"
    },
    ar: {
      alert: "تنبيه",
      owner: "اتصال بصاحب السيارة",
      message: "عذراً على الإزعاج! لو سيارتي تعيق طريقك، برجاء التواصل معي:",
      callBtn: "اتصال مباشر",
      emergencyBtn: "رقم طوارئ بديل",
      waBtn: "مراسلة واتساب",
      coming: "سأكون متواجداً خلال 12 دقيقة",
      status: "متاح الآن",
      devBtn: "تواصل مع المطور"
    }
  };

  const t = content[lang];

  return (
    <div
      className={`min-h-screen bg-[#1a1a1a] text-[#e2e3dc] p-4 flex flex-col items-center justify-center transition-all duration-500 ${
        isRtl ? 'font-arabic' : 'font-sans'
      }`}
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      <div className="max-w-md w-full bg-[#242424] rounded-[3rem] p-6 shadow-2xl border border-white/5 relative overflow-hidden">
        
        {/* Top Navigation Bar */}
        <div className="flex justify-between items-center mb-10 mt-2">
          <div className="flex items-center gap-2 px-4 py-2 bg-[#d34d3d]/20 rounded-full text-xs font-bold text-[#f87171]">
            <AlertTriangle size={16} fill="#f87171" className="text-[#242424]" />
            {t.alert}
          </div>
          
          <div className="flex gap-2">
             <button
              onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
              className="bg-white/10 hover:bg-white/20 text-white px-3 py-2 rounded-full text-[10px] transition-all flex items-center gap-1"
            >
              <Globe size={12} />
              {lang === 'ar' ? 'EN' : 'AR'}
            </button>
            
            {/* زر التواصل مع المطور الجديد */}
            <a
              href={userData.developerWhatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-black px-4 py-2 rounded-full text-[10px] font-black flex items-center gap-1 hover:bg-gray-200 transition-all uppercase"
            >
              <Code2 size={12} />
              {t.devBtn}
            </a>
          </div>
        </div>

        {/* Header Info */}
        <div className="relative mb-8 px-2">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[#f1a34c] font-medium text-lg mb-1 flex items-center gap-2">
                <span className="w-1 h-5 bg-[#f1a34c] inline-block rounded-full"></span>
                {t.owner}
              </p>
              <h1 className="text-3xl font-bold text-white mb-4">
                {isRtl ? userData.fullNameAr : userData.fullNameEn}
              </h1>
            </div>
            <div className="flex items-center gap-2 text-[#4ade80] text-[10px] font-bold mt-2">
              <Clock size={14} />
              {t.status}
            </div>
          </div>
          <p className="text-gray-400 text-sm max-w-[250px] leading-relaxed">
            {t.message}
          </p>
        </div>

        {/* Decorative Car Wireframe */}
        <div className="absolute right-[-20%] top-[25%] opacity-10 pointer-events-none">
           <Car size={300} strokeWidth={0.5} className="rotate-[-10deg] text-white" />
        </div>

        {/* Buttons Stack */}
        <div className="flex flex-col gap-3 relative z-10">
          <a href={`tel:${userData.phone}`} className="flex items-center gap-4 p-5 bg-[#555555] hover:bg-[#666666] text-white rounded-[1.5rem] transition-all group">
            <div className="bg-white/10 p-2 rounded-full group-hover:bg-white/20"><Phone size={20} /></div>
            <span className="font-bold flex-1">{t.callBtn}</span>
          </a>

          <a href={`tel:${userData.emergencyPhone}`} className="flex items-center gap-4 p-5 bg-white text-black rounded-[1.5rem] transition-all hover:bg-gray-100">
            <div className="bg-black/10 p-2 rounded-full"><Phone size={20} /></div>
            <span className="font-bold flex-1">{t.emergencyBtn}</span>
          </a>

          <a href={userData.whatsapp} className="flex items-center gap-4 p-5 bg-[#5cc97c] hover:bg-[#4fb86b] text-white rounded-[1.5rem] transition-all">
            <div className="bg-white/20 p-2 rounded-full"><MessageCircle size={20} /></div>
            <span className="font-bold flex-1">{t.waBtn}</span>
          </a>

          <div className="flex items-center gap-4 p-5 bg-[#444444] text-white/80 rounded-[1.5rem]">
            <div className="bg-white/10 p-2 rounded-full"><Clock size={20} /></div>
            <span className="text-sm">{t.coming}</span>
          </div>
        </div>

        {/* Bottom Metadata */}
        <div className="mt-12 pt-6 border-t border-white/5 flex flex-wrap justify-between items-center text-[9px] text-gray-500 uppercase tracking-widest font-bold">
           <div className="flex flex-col">
              <span>MUT 8</span>
              <span>DEV: 01026997368</span>
           </div>
           <div className="text-center">
              <span>NFC Car Tag System</span>
              <div className="h-[2px] w-8 bg-gray-600 mx-auto mt-1"></div>
           </div>
           <div className="text-right">
              <span>SYSTEM V2.0</span>
              <span className="block text-[#4ade80]">ONLINE</span>
           </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;700;900&family=Inter:wght@400;700;900&display=swap');
        .font-arabic { font-family: 'Cairo', sans-serif; }
        .font-sans { font-family: 'Inter', sans-serif; }
      `}} />
    </div>
  );
};

export default App;