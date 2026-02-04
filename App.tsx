import React, { useState, useRef } from 'react';
import { COURSES, CONTACT_INFO } from './constants';
import { CourseCard } from './components/CourseCard';
import { CourseModal } from './components/CourseModal';
import { CourseCharts } from './components/CourseCharts';
import { Course } from './types';
import { Phone, Mail, MapPin, Send, LayoutGrid, Search, Share2, FileDown, Printer, Loader2 } from 'lucide-react';

// Declare html2pdf for TypeScript
declare global {
  interface Window {
    html2pdf: any;
  }
}

const App: React.FC = () => {
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [isPdfGenerating, setIsPdfGenerating] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  const filteredCourses = COURSES.filter(c => 
    c.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.keywords?.some(k => k.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleShare = async () => {
    const url = window.location.href;
    const canShareUrl = url.startsWith('http');
    
    // Updated text to include Telegram link explicitly
    const text = `اطلع على تفاصيل الدورات التدريبية المتاحة في مركز تدريب المنيا.\n\nانضم إلينا عبر قناة التليجرام: ${CONTACT_INFO.telegram}`;

    const shareData: { title: string; text: string; url?: string } = {
      title: 'Minya Training Center Courses',
      text: text,
    };

    if (canShareUrl) {
      shareData.url = url;
    }

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.error('Error sharing:', err);
        if (err instanceof Error && err.name !== 'AbortError') {
          navigator.clipboard.writeText(`${text}\n${url}`);
          alert('تم نسخ رابط الصفحة وقناة التليجرام بنجاح!');
        }
      }
    } else {
      navigator.clipboard.writeText(`${text}\n${url}`);
      alert('تم نسخ رابط الصفحة وقناة التليجرام بنجاح!');
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPdf = () => {
    if (!contentRef.current || !window.html2pdf) {
      alert("خاصية التحميل غير مدعومة حالياً أو جاري تحميل المكتبة.");
      return;
    }

    setIsPdfGenerating(true);

    const element = contentRef.current;
    
    // Configuration for html2pdf
    const opt = {
      margin:       [0.5, 0.2], // [top/bottom, left/right] in inches
      filename:     'MTC-Courses-Interactive.pdf',
      image:        { type: 'jpeg', quality: 0.98 },
      html2canvas:  { 
        scale: 2, 
        useCORS: true, 
        scrollY: 0,
        logging: false
      },
      jsPDF:        { unit: 'in', format: 'a4', orientation: 'portrait' }
    };

    window.html2pdf()
      .set(opt)
      .from(element)
      .toPdf()
      .get('pdf')
      .then((pdf: any) => {
        // MAKE IT INTERACTIVE: Add a transparent link over the footer on the last page
        const totalPages = pdf.internal.getNumberOfPages();
        pdf.setPage(totalPages);
        
        const pageSize = pdf.internal.pageSize;
        const pageWidth = pageSize.getWidth();
        const pageHeight = pageSize.getHeight();
        
        // Assume footer is roughly the bottom 2.5 inches of the last page
        // x, y, w, h
        pdf.link(0, pageHeight - 2.5, pageWidth, 2.5, { url: CONTACT_INFO.telegram });
        
        // Optional: Add a text hint if needed, but the visual button is already there in the image
        // pdf.textWithLink('Click to Join Telegram', 0.5, pageHeight - 0.5, { url: CONTACT_INFO.telegram });
      })
      .save()
      .then(() => {
        setIsPdfGenerating(false);
      })
      .catch((err: any) => {
        console.error(err);
        setIsPdfGenerating(false);
        alert("حدث خطأ أثناء إنشاء ملف PDF.");
      });
  };

  return (
    <div ref={contentRef} className="min-h-screen font-sans text-gray-700 pb-20 print:pb-0 bg-[#f8fafc]">
      
      {/* Header */}
      <header className="bg-primary-900 text-white pt-6 pb-24 relative overflow-hidden print:bg-primary-900 print:text-white print:pb-10">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary-800 rounded-full mix-blend-multiply filter blur-3xl opacity-50 -mr-10 -mt-10 animate-blob"></div>
        <div className="absolute top-0 left-0 w-64 h-64 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-50 -ml-10 -mt-10 animate-blob animation-delay-2000"></div>

        <div className="container mx-auto px-6 relative z-10">
          
          {/* Top Action Bar */}
          <div className="flex justify-between items-center mb-8" data-html2canvas-ignore="true">
             <div className="hidden md:block text-white/50 text-sm font-english tracking-wider font-bold">MTC.</div>
             <div className="flex gap-2 w-full md:w-auto justify-center md:justify-end no-print flex-wrap">
               <button 
                 onClick={handlePrint}
                 className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full transition-all text-sm font-medium shadow-lg shadow-blue-500/30 active:scale-95"
                 title="أفضل خيار: يحتفظ بالنصوص والروابط بشكل كامل"
               >
                 <Printer size={16} />
                 <span>طباعة / PDF تفاعلي</span>
               </button>

               <button 
                 onClick={handleDownloadPdf}
                 disabled={isPdfGenerating}
                 className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 disabled:bg-emerald-400 text-white px-4 py-2 rounded-full transition-all text-sm font-medium shadow-lg shadow-emerald-500/30 active:scale-95"
               >
                 {isPdfGenerating ? (
                   <>
                    <Loader2 size={16} className="animate-spin" />
                    <span>جاري التحميل...</span>
                   </>
                 ) : (
                   <>
                    <FileDown size={16} />
                    <span>تحميل ملف</span>
                   </>
                 )}
               </button>

               <button 
                 onClick={handleShare}
                 className="flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md px-4 py-2 rounded-full transition-all text-sm font-medium border border-white/10 active:scale-95"
               >
                 <Share2 size={16} />
                 <span>مشاركة</span>
               </button>
             </div>
          </div>

          <div className="text-center">
            <span className="inline-block py-1 px-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-sm font-medium mb-4 print:text-black print:bg-white/20">
              Minya Training Center
            </span>
            <h1 className="text-4xl md:text-6xl font-bold mb-4 font-english tracking-tight">
              Training & Development
            </h1>
            <p className="text-primary-100 text-lg md:text-xl max-w-2xl mx-auto mb-8 font-english print:text-gray-200">
              Advanced Technical Courses in Programming, Telecommunication, AI, and Cyber Security.
            </p>
            
            <div 
              className="inline-flex items-center justify-center bg-white/10 backdrop-blur-md rounded-full px-6 py-2 border border-white/20 no-print"
              data-html2canvas-ignore="true"
            >
              <span className="font-english font-bold text-2xl tracking-widest">we</span>
              <span className="mx-3 h-4 w-px bg-white/30"></span>
              <span className="text-sm font-medium tracking-wide">like no other</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 -mt-16 relative z-20 print:mt-4">
        
        {/* Stats & Search Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10 print:grid-cols-1">
          {/* Infographic Chart */}
          <div className="lg:col-span-2 print:col-span-1">
            <CourseCharts />
          </div>

          {/* Quick Stats & Search */}
          <div className="space-y-6">
            <div 
              className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 course-search no-print"
              data-html2canvas-ignore="true"
            >
              <h3 className="text-lg font-bold text-gray-800 mb-4">بحث عن دورة</h3>
              <div className="relative">
                <Search className="absolute right-3 top-3 text-gray-400" size={20} />
                <input 
                  type="text" 
                  placeholder="اسم الدورة أو التخصص..." 
                  className="w-full pl-4 pr-10 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            <div className="bg-gradient-to-br from-primary-700 to-primary-900 text-white p-6 rounded-2xl shadow-lg break-inside-avoid">
              <h3 className="text-lg font-bold mb-4 flex items-center">
                <LayoutGrid className="ml-2" /> إجمالي الدورات
              </h3>
              <div className="flex items-baseline">
                <span className="text-5xl font-bold">{COURSES.length}</span>
                <span className="mr-2 text-primary-200">برامج تدريبية</span>
              </div>
              <p className="mt-4 text-sm text-primary-200 leading-relaxed">
                تغطي مجالات الاتصالات، البرمجة، الذكاء الاصطناعي، الأمن السيبراني، وتحليل البيانات.
              </p>
            </div>
          </div>
        </div>

        {/* Courses Grid */}
        <div className="mb-8 flex items-center justify-between print:mt-8">
           <h2 className="text-2xl font-bold text-gray-800 border-r-4 border-primary-500 pr-4">
             الدورات المتاحة
           </h2>
        </div>

        {filteredCourses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 print-grid">
            {filteredCourses.map(course => (
              <div key={course.id} className="break-inside-avoid">
                <CourseCard 
                  course={course} 
                  onClick={setSelectedCourse} 
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-300">
            <p className="text-gray-500 text-lg">لا توجد دورات مطابقة للبحث</p>
          </div>
        )}

        {/* Contact Footer Banner */}
        <div className="mt-20 bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100 break-inside-avoid relative">
          <div className="grid grid-cols-1 md:grid-cols-2 print:grid-cols-2">
            <div className="p-10 bg-slate-900 text-white flex flex-col justify-center print:bg-slate-900">
              <h2 className="text-3xl font-bold mb-6">تواصل معنا للتسجيل</h2>
              <div className="space-y-6">
                <div className="flex items-center">
                  <div className="bg-slate-800 p-3 rounded-lg ml-4"><Phone className="text-primary-400" /></div>
                  <div className="flex flex-col">
                     <span className="text-xs text-slate-400">رقم الهاتف</span>
                     <span className="font-mono text-lg font-bold dir-ltr">{CONTACT_INFO.phone}</span>
                  </div>
                </div>
                <div className="flex items-center">
                   <div className="bg-slate-800 p-3 rounded-lg ml-4"><Mail className="text-primary-400" /></div>
                   <div className="flex flex-col">
                     <span className="text-xs text-slate-400">البريد الإلكتروني</span>
                     <span className="font-english font-medium">{CONTACT_INFO.email}</span>
                  </div>
                </div>
                <div className="flex items-center">
                   <div className="bg-slate-800 p-3 rounded-lg ml-4"><MapPin className="text-primary-400" /></div>
                   <div className="flex flex-col">
                     <span className="text-xs text-slate-400">العنوان</span>
                     <span className="text-sm leading-relaxed max-w-xs">{CONTACT_INFO.address}</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="p-10 bg-primary-50 flex flex-col justify-center items-center text-center print:bg-gray-100">
              <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mb-6">
                <Send size={40} className="text-primary-600 -ml-1 mt-1" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">قناة التليجرام</h3>
              <p className="text-gray-600 mb-8 max-w-sm">
                تابع آخر أخبار التدريب والمواعيد والتفاصيل عبر قناتنا الرسمية.
              </p>
              <div className="print:hidden">
                <a 
                  href={CONTACT_INFO.telegram} 
                  target="_blank" 
                  rel="noreferrer"
                  className="inline-flex items-center bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 px-8 rounded-xl transition-all shadow-lg hover:shadow-primary-500/30"
                >
                  انضم الآن
                  <Send size={18} className="mr-2 rotate-180" />
                </a>
              </div>
              {/* Visible ONLY in Print/PDF */}
              <div className="hidden print:block text-primary-700 font-bold text-lg font-english dir-ltr">
                {CONTACT_INFO.telegram}
              </div>
              <div className="hidden print:block text-xs text-gray-400 mt-2">
                (Clickable in interactive PDF)
              </div>
            </div>
          </div>
        </div>

      </main>

      <footer className="mt-20 text-center text-gray-400 text-sm pb-8">
        <p>© 2024 Minya Training Center - All Rights Reserved</p>
      </footer>

      {/* Modals */}
      <div className="no-print" data-html2canvas-ignore="true">
        <CourseModal 
          course={selectedCourse} 
          onClose={() => setSelectedCourse(null)} 
        />
      </div>
    </div>
  );
};

export default App;