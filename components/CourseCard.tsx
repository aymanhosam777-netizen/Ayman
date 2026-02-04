import React from 'react';
import { Course } from '../types';
import { Clock, Users, ChevronLeft, RadioTower, Code, ShieldCheck, BarChart, BrainCircuit, Cloud, Smartphone, Cable } from 'lucide-react';

interface CourseCardProps {
  course: Course;
  onClick: (course: Course) => void;
}

const iconMap: Record<string, React.FC<any>> = {
  RadioTower, Code, ShieldCheck, BarChart, BrainCircuit, Cloud, Smartphone, Cable
};

export const CourseCard: React.FC<CourseCardProps> = ({ course, onClick }) => {
  const Icon = iconMap[course.iconName] || Code;
  
  // Find min price for display "Starts from"
  const minPrice = Math.min(...course.options.map(o => o.priceStudent));
  const maxHours = Math.max(...course.options.map(o => o.hours));

  return (
    <div 
      onClick={() => onClick(course)}
      className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 cursor-pointer relative overflow-hidden flex flex-col justify-between h-full"
    >
      {/* Poster Image */}
      <div className="relative h-48 w-full overflow-hidden print:h-40">
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
        <img 
          src={course.posterUrl} 
          alt={course.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute bottom-3 right-3 z-20 flex items-center">
           <div className="p-2 bg-white/90 backdrop-blur-sm text-primary-700 rounded-lg shadow-sm">
             <Icon size={20} />
           </div>
           <span className="text-white text-xs font-bold mr-2 drop-shadow-md">
             {course.category}
           </span>
        </div>
      </div>
      
      <div className="p-5 flex-grow flex flex-col">
        <h3 className="font-bold text-lg text-gray-800 mb-2 font-english leading-tight line-clamp-2 min-h-[3.5rem]">
          {course.title}
        </h3>

        <div className="space-y-2 mt-2">
          <div className="flex items-center text-gray-500 text-sm">
            <Clock size={16} className="ml-2 text-primary-500" />
            <span>تصل إلى <span className="font-bold text-gray-800">{maxHours}</span> ساعة</span>
          </div>
          <div className="flex items-center text-gray-500 text-sm">
            <Users size={16} className="ml-2 text-primary-500" />
            <span>عدد المتدربين: {course.maxTrainees}</span>
          </div>
        </div>
      </div>

      <div className="px-5 pb-5 pt-3 mt-auto border-t border-slate-50 flex items-center justify-between">
        <div className="text-primary-700 font-bold text-lg">
          <span className="text-xs text-gray-400 font-normal ml-1">تبدأ من</span>
          {minPrice} <span className="text-xs">ج.م</span>
        </div>
        <button className="flex items-center text-sm font-semibold text-gray-600 group-hover:text-primary-700 transition-colors no-print">
          التفاصيل
          <ChevronLeft size={16} className="mr-1 transform group-hover:-translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
};