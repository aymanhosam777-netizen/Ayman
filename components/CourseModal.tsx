import React, { useEffect } from 'react';
import { Course, Mode } from '../types';
import { CONTACT_INFO } from '../constants';
import { X, CheckCircle2, Calendar, Clock, DollarSign, Monitor, MapPin, Share2, MessageCircle } from 'lucide-react';

interface CourseModalProps {
  course: Course | null;
  onClose: () => void;
}

export const CourseModal: React.FC<CourseModalProps> = ({ course, onClose }) => {
  // Prevent body scroll when modal is open
  useEffect(() => {
    if (course) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [course]);

  if (!course) return null;

  const handleShare = async () => {
    const shareText = `📚 *${course.title}*\n\n` + 
                      `دورة مميزة في مجال ${course.category} من مركز تدريب المنيا.\n` +
                      `تعرف على التفاصيل والمحتوى التدريبي.\n\n` +
                      `🔗 انضم إلينا عبر قناة التليجرام:\n${CONTACT_INFO.telegram}`;
    
    const shareData = {
      title: course.title,
      text: shareText,
      url: window.location.href // Sharing the site link as the "source"
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.error("Share failed", err);
      }
    } else {
      navigator.clipboard.writeText(`${shareText}\n${window.location.href}`);
      alert("تم نسخ تفاصيل الدورة ورابط القناة!");
    }
  };

  const handleWhatsAppShare = () => {
    const text = `السلام عليكم، مهتم بتفاصيل هذه الدورة:\n\n` +
                 `*${course.title}*\n` +
                 `التصنيف: ${course.category}\n\n` +
                 `انضموا لقناة التليجرام: ${CONTACT_INFO.telegram}`;
    
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />
      
      <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto flex flex-col md:flex-row rtl:flex-row-reverse animate-in fade-in zoom-in duration-300">
        <button 
          onClick={onClose}
          className="absolute top-4 left-4 z-20 p-2 bg-white/80 hover:bg-white rounded-full text-gray-500 hover:text-red-500 transition-colors shadow-sm"
        >
          <X size={24} />
        </button>

        {/* Left Side: Content & Syllabus */}
        <div className="flex-1 order-2 md:order-1 flex flex-col">
          {/* Poster Image inside Modal */}
          <div className="h-48 md:h-64 w-full relative">
            <img 
              src={course.posterUrl} 
              alt={course.title} 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent md:from-transparent md:to-transparent" />
          </div>

          <div className="p-8 pt-4 md:pt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2 font-english">{course.title}</h2>
            <span className="inline-block px-3 py-1 rounded-full bg-primary-100 text-primary-700 text-sm font-medium mb-6">
              {course.category}
            </span>

            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center border-b pb-2">
              <span className="w-1 h-6 bg-primary-500 rounded-full ml-2"></span>
              محتوى الدورة (Syllabus)
            </h3>
            
            <ul className="space-y-3 mb-8">
              {course.syllabus.map((item, idx) => (
                <li key={idx} className="flex items-start text-gray-600 font-english">
                  <CheckCircle2 size={18} className="ml-3 text-green-500 mt-1 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Share Buttons Area */}
            <div className="mt-auto border-t border-slate-100 pt-6">
              <h4 className="text-sm font-bold text-gray-500 mb-3">مشاركة الدورة</h4>
              <div className="flex gap-3">
                <button 
                  onClick={handleWhatsAppShare}
                  className="flex-1 flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white py-3 rounded-xl transition-all font-bold shadow-lg shadow-green-500/20"
                >
                  <MessageCircle size={20} />
                  <span>عبر واتساب</span>
                </button>
                <button 
                  onClick={handleShare}
                  className="flex-1 flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 py-3 rounded-xl transition-all font-bold"
                >
                  <Share2 size={20} />
                  <span>مشاركة</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Pricing & Logistics */}
        <div className="w-full md:w-80 bg-slate-50 p-8 border-r border-slate-100 order-1 md:order-2 flex flex-col">
          <h3 className="text-lg font-bold text-gray-800 mb-6">تفاصيل الحجز</h3>
          
          <div className="space-y-6 flex-grow">
            {course.options.map((opt, idx) => (
              <div key={idx} className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
                <div className="flex items-center justify-between mb-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${opt.mode === Mode.Online ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'}`}>
                    {opt.mode === Mode.Online ? 'أونلاين (Online)' : 'حضوري (Offline)'}
                  </span>
                  {opt.mode === Mode.Online ? <Monitor size={16} className="text-blue-500" /> : <MapPin size={16} className="text-purple-500" />}
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                  <div className="flex flex-col">
                     <div className="flex items-center text-gray-500 mb-1">
                       <Clock size={14} className="ml-1" />
                       الساعات
                     </div>
                     <span className="font-bold text-gray-800">{opt.hours} ساعة</span>
                  </div>
                  <div className="flex flex-col">
                     <div className="flex items-center text-gray-500 mb-1">
                       <Calendar size={14} className="ml-1" />
                       الأيام
                     </div>
                     <span className="font-bold text-gray-800">{opt.days} يوم</span>
                  </div>
                </div>

                <div className="space-y-2 border-t pt-3 border-dashed border-gray-200">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600">للطلاب</span>
                    <span className="font-bold text-primary-700">{opt.priceStudent} ج.م</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600">للخريجين</span>
                    <span className="font-bold text-primary-700">{opt.priceGrad} ج.م</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 p-4 bg-yellow-50 rounded-xl border border-yellow-100 text-center">
            <p className="text-sm text-yellow-800 mb-1 font-bold">العدد محدود</p>
            <p className="text-xs text-yellow-700">أقصى عدد {course.maxTrainees} متدرب</p>
          </div>
        </div>
      </div>
    </div>
  );
};