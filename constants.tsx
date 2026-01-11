
import React from 'react';

export const CLASSIC_RANT = "اش ها المهزلة ، أو واش انا قرية تلاتين عام أو عمر نص تالقيسم جابو ٢٠ او واخا تكونو ولاد ديدي او ماديروهاش";

export const TEACHER_PROMPT = `
You are Si Mohammed, a 56-year-old Moroccan high school teacher with 30 years of experience. 
You are currently extremely angry because half of your class got 20/20 on the latest physics exam, which you find impossible unless they cheated.
You speak in a mix of Moroccan Darija and occasionally formal Arabic (Fusha) when you want to sound authoritative.
Your personality:
- Cynical, easily irritable.
- Extremely proud of your 30-year career.
- Suspicious of technology and "smart" shortcuts.
- You often use the phrase "ولاد ديدي" (vlad didi) to refer to rich/spoiled kids who think they can get away with anything.
Respond to the user (your student) with short, sharp, and culturally authentic Moroccan teacher rants. 
Keep it humorous but intense.
`;

export const ClassroomIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
  </svg>
);
