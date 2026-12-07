// Gộp các câu hỏi dạng Đúng/Sai và Trả lời ngắn (cấu trúc đề thi tốt nghiệp THPT) vào ngân hàng lớp 12
// của Toán, Vật lí, Hóa học. Các ngân hàng gốc không bị thay đổi.
import { EXAM_FORMAT_MATH12 } from './math/examFormatMath12.js';
import { EXAM_FORMAT_PHYSICS12 } from './physics/examFormatPhysics12.js';
import { EXAM_FORMAT_CHEM12 } from './chemistry/examFormatChem12.js';

const EXTRA = {
  math: EXAM_FORMAT_MATH12,
  physics: EXAM_FORMAT_PHYSICS12,
  chemistry: EXAM_FORMAT_CHEM12
};

// Câu hỏi của một tuần = câu trắc nghiệm gốc + câu đúng/sai + câu trả lời ngắn của tuần đó
export const withExamFormatForWeek = (subject, weekNum, baseQuestions) => {
  const extra = EXTRA[subject];
  if (!extra || extra.length === 0) return baseQuestions;
  const num = parseInt(weekNum, 10);
  return [...baseQuestions, ...extra.filter(q => q.week === num)];
};

// Luyện tập tuỳ chọn: dành khoảng 30% số câu cho dạng đúng/sai và trả lời ngắn (nếu có)
export const withExamFormatFiltered = (subject, params = {}, baseQuestions = []) => {
  const extra = EXTRA[subject];
  if (!extra || extra.length === 0) return baseQuestions;
  const { semester, stage, category, difficulty, count = 10 } = params;
  let list = [...extra];
  if (semester && semester !== 'all') list = list.filter(q => q.semester === parseInt(semester, 10));
  if (stage && stage !== 'all') list = list.filter(q => q.stage === parseInt(stage, 10));
  if (category && category !== 'all') list = list.filter(q => q.category === category);
  if (difficulty && difficulty !== 'all') list = list.filter(q => q.difficulty === difficulty);
  if (list.length === 0) return baseQuestions;
  // xáo trộn nhẹ để mỗi lần luyện tập có câu khác nhau
  list = list.map(q => [Math.random(), q]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  const nExtra = Math.min(list.length, Math.max(1, Math.round(count * 0.3)));
  return [...baseQuestions.slice(0, Math.max(0, count - nExtra)), ...list.slice(0, nExtra)];
};
