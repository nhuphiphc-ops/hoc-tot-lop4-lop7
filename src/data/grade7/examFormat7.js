// Gộp các câu hỏi dạng Đúng/Sai và Trả lời ngắn vào ngân hàng Toán 7 (học kỳ 2).
// Ngân hàng gốc không bị thay đổi.
import { EXAM_FORMAT_MATH7 } from './math/examFormatMath7.js';

const EXTRA = { math: EXAM_FORMAT_MATH7 };

export const withExamFormat7ForWeek = (subject, weekNum, baseQuestions) => {
  const extra = EXTRA[subject];
  if (!extra || extra.length === 0) return baseQuestions;
  const num = parseInt(weekNum, 10);
  return [...baseQuestions, ...extra.filter(q => q.week === num)];
};

// Luyện tập tuỳ chọn: dành khoảng 20% số câu cho dạng đúng/sai và trả lời ngắn (nếu có)
export const withExamFormat7Filtered = (subject, params = {}, baseQuestions = []) => {
  const extra = EXTRA[subject];
  if (!extra || extra.length === 0) return baseQuestions;
  const { week, semester, stage, category, difficulty, count = 10 } = params;
  let list = [...extra];
  if (week && week !== 'all') list = list.filter(q => q.week === parseInt(week, 10));
  if (semester && semester !== 'all') list = list.filter(q => q.semester === parseInt(semester, 10));
  if (stage && stage !== 'all') list = list.filter(q => q.stage === parseInt(stage, 10));
  if (category && category !== 'all') list = list.filter(q => q.category === category);
  if (difficulty && difficulty !== 'all') list = list.filter(q => q.difficulty === difficulty);
  if (list.length === 0) return baseQuestions;
  list = list.map(q => [Math.random(), q]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  const nExtra = Math.min(list.length, Math.max(1, Math.round(count * 0.2)));
  return [...baseQuestions.slice(0, Math.max(0, count - nExtra)), ...list.slice(0, nExtra)];
};
