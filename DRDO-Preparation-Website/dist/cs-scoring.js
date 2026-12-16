export function gradeQuestion(q, response, responses = {}, questions = []) {
  const key = q.key;
  if (!key) return {status:'unverified', score:0, possible:0};
  if (q.dependsOn) {
    const previous = questions.find(x => x.id === q.dependsOn);
    if (!previous?.key) return {status:'unverified', score:0, possible:0};
    if (gradeQuestion(previous, responses[previous.id]).status !== 'correct')
      return {status:'dependent', score:0, possible:q.marks};
  }
  if (key.allMarks) return {status:'awarded', score:q.marks, possible:q.marks};
  const values = Array.isArray(response) ? response : response == null ? [] : [String(response).trim()];
  if (!values.length || values.every(x => x === '')) return {status:'unanswered', score:0, possible:q.marks};
  let correct = false;
  if (q.type === 'NAT') {
    const raw = String(values[0]).trim();
    if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(raw))
      return {status:'invalid', score:0, possible:q.marks};
    const number = Number(raw);
    if (!Number.isFinite(number)) return {status:'invalid', score:0, possible:q.marks};
    correct = key.ranges.some(([low, high]) => number >= low - 1e-9 && number <= high + 1e-9);
  } else {
    const chosen = [...new Set(values)].sort();
    correct = q.type === 'MCQ' ? chosen.length === 1 && key.answers.includes(chosen[0])
      : chosen.length === key.answers.length && chosen.every((x,i) => x === [...key.answers].sort()[i]);
  }
  return {status:correct?'correct':'incorrect', score:correct?q.marks:(q.penalty?-q.penalty:0), possible:q.marks};
}
export function scorePaper(questions, responses) {
  const results = Object.fromEntries(questions.map(q => [q.id, gradeQuestion(q,responses[q.id],responses,questions)]));
  const values = Object.values(results);
  return {results, score:Number(values.reduce((n,r)=>n+r.score,0).toFixed(4)),
    possible:values.reduce((n,r)=>n+r.possible,0),
    verified:values.filter(r=>r.status!=='unverified').length,
    unverified:values.filter(r=>r.status==='unverified').length,
    correct:values.filter(r=>r.status==='correct'||r.status==='awarded').length};
}
