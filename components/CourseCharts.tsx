import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from 'recharts';
import { COURSES } from '../constants';
import { Mode } from '../types';

export const CourseCharts: React.FC = () => {
  // Prepare data for the chart: Comparison of Hours per course
  const data = COURSES.map(course => {
    // For visualization, if a course has multiple modes, we take the max hours (usually offline or same)
    const maxHours = Math.max(...course.options.map(o => o.hours));
    const minPrice = Math.min(...course.options.map(o => o.priceStudent));
    return {
      name: course.title.split(' ')[0] + '...', // Short name
      fullName: course.title,
      hours: maxHours,
      price: minPrice,
    };
  }).sort((a, b) => b.hours - a.hours); // Sort by duration

  const colors = ['#4c1d95', '#5b21b6', '#6d28d9', '#7c3aed', '#8b5cf6', '#a78bfa', '#c4b5fd', '#ddd6fe'];

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 mb-8">
      <h3 className="text-xl font-bold text-gray-800 mb-6 border-r-4 border-primary-500 pr-3">
        مقارنة الساعات التدريبية (Training Hours)
      </h3>
      <div className="h-[300px] w-full" dir="ltr">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{
              top: 5,
              right: 30,
              left: 20,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis 
              dataKey="name" 
              tick={{ fill: '#64748b', fontSize: 12 }} 
              axisLine={false}
              tickLine={false}
            />
            <YAxis 
              tick={{ fill: '#64748b', fontSize: 12 }} 
              axisLine={false}
              tickLine={false}
            />
            <Tooltip 
              cursor={{ fill: '#f8fafc' }}
              contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
            />
            <Bar dataKey="hours" radius={[4, 4, 0, 0]}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={colors[index % 20]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <p className="text-sm text-gray-500 mt-4 text-center">
        يوضح الرسم البياني الفروقات في عدد الساعات التدريبية لكل مسار، حيث يتصدر دبلوم الأمن السيبراني بأعلى عدد ساعات.
      </p>
    </div>
  );
};