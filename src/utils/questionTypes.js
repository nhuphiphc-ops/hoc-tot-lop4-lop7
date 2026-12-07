// Các dạng câu hỏi theo cấu trúc đề thi tốt nghiệp THPT (từ 2025):
//  - 'mcq'   : trắc nghiệm nhiều lựa chọn (4 phương án, 1 đáp án đúng)      -> q.options[4], q.correctIndex
//  - 'tf'    : đúng/sai (1 câu dẫn + 4 ý a,b,c,d)                            -> q.options[4] (4 ý), q.answers[4] (boolean)
//  - 'short' : trả lời ngắn (điền số)                                        -> q.answer (chuỗi số), q.acceptedAnswers? (mảng chuỗi)
// Câu hỏi không có trường `type` được hiểu là 'mcq' để các ngân hàng cũ không bị ảnh hưởng.

export const TF_LABELS = ['a', 'b', 'c', 'd'];

// Điểm cho câu đúng/sai theo số ý đúng (quy định đề thi 2025): 1 ý = 0,1; 2 ý = 0,25; 3 ý = 0,5; 4 ý = 1,0
const TF_CREDIT = [0, 0.1, 0.25, 0.5, 1];

export const getQuestionType = (q) => (q && (q.type === 'tf' || q.type === 'short') ? q.type : 'mcq');

export const QUESTION_TYPE_LABEL = {
  mcq: 'Trắc nghiệm',
  tf: 'Đúng / Sai',
  short: 'Trả lời ngắn'
};

// Chuẩn hoá đáp án nhập tay: bỏ khoảng trắng, đổi dấu phẩy thập phân thành dấu chấm, đổi dấu trừ unicode.
export const normalizeShortAnswer = (raw) =>
  String(raw ?? '')
    .trim()
    .replace(/\s+/g, '')
    .replace(/[−–—]/g, '-')
    .replace(/,/g, '.');

const toNumber = (s) => {
  const n = normalizeShortAnswer(s);
  if (!/^[-+]?(\d+(\.\d*)?|\.\d+)$/.test(n)) return null;
  const v = Number(n);
  return Number.isFinite(v) ? v : null;
};

export const isShortAnswerCorrect = (q, raw) => {
  const given = toNumber(raw);
  const candidates = [q.answer, ...(Array.isArray(q.acceptedAnswers) ? q.acceptedAnswers : [])];
  if (given === null) {
    // cho phép đáp án dạng chữ (hiếm) so khớp chuỗi đã chuẩn hoá
    const g = normalizeShortAnswer(raw).toLowerCase();
    return g !== '' && candidates.some((c) => normalizeShortAnswer(c).toLowerCase() === g);
  }
  return candidates.some((c) => {
    const want = toNumber(c);
    return want !== null && Math.abs(want - given) <= 1e-9 * Math.max(1, Math.abs(want));
  });
};

// Học sinh đã trả lời câu này chưa?
export const isAnswered = (q, a) => {
  const type = getQuestionType(q);
  if (type === 'tf') return Array.isArray(a) && a.some((v) => v === true || v === false);
  if (type === 'short') return typeof a === 'string' && a.trim() !== '';
  return a !== undefined && a !== null;
};

// Chấm một câu. credit nằm trong [0,1]; isCorrect = đúng hoàn toàn.
export const gradeQuestion = (q, a) => {
  const type = getQuestionType(q);
  if (type === 'tf') {
    const key = Array.isArray(q.answers) ? q.answers : [];
    const given = Array.isArray(a) ? a : [];
    let right = 0;
    for (let i = 0; i < 4; i++) if (given[i] === key[i] && (given[i] === true || given[i] === false)) right++;
    return { credit: TF_CREDIT[right], isCorrect: right === 4, right };
  }
  if (type === 'short') {
    const ok = isAnswered(q, a) && isShortAnswerCorrect(q, a);
    return { credit: ok ? 1 : 0, isCorrect: ok, right: ok ? 1 : 0 };
  }
  const ok = a === q.correctIndex;
  return { credit: ok ? 1 : 0, isCorrect: ok, right: ok ? 1 : 0 };
};

// Chuỗi đáp án đúng để hiển thị trong phần lời giải
export const formatCorrectAnswer = (q) => {
  const type = getQuestionType(q);
  if (type === 'tf') return (q.answers || []).map((v, i) => `${TF_LABELS[i]}) ${v ? 'Đúng' : 'Sai'}`).join('   ');
  if (type === 'short') return String(q.answer ?? '');
  return String.fromCharCode(65 + (q.correctIndex ?? 0));
};
