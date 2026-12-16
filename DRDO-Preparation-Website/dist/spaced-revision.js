// Calendar dates use UTC arithmetic; callers supply the desk's local study day.
export const reviewIntervals = [1,3,7,14,30];
export function validDay(day) {
  return typeof day==='string' && /^\d{4}-\d{2}-\d{2}$/.test(day) &&
    Number.isFinite(Date.parse(day+'T00:00:00Z')) && new Date(day+'T00:00:00Z').toISOString().slice(0,10)===day;
}
export function addDays(day,count) {
  if (!validDay(day)) throw new Error('Invalid review date');
  const date=new Date(day+'T00:00:00Z');
  date.setUTCDate(date.getUTCDate()+count);
  return date.toISOString().slice(0,10);
}
export function seedReviews(progress,day) {
  progress.reviews??={};
  let changed=false;
  for (const key of new Set([...Object.keys(progress.seen||{}),...Object.keys(progress.scores||{})])) {
    if (!progress.seen?.[key]&&!progress.scores?.[key]) continue;
    if (validDay(progress.reviews[key]?.due)) continue;
    const completed=progress.scores?.[key]?.day;
    progress.reviews[key]={stage:0,due:validDay(completed)?addDays(completed,1):day,lastReviewed:null};
    changed=true;
  }
  return changed;
}
export function scheduleQuiz(progress,key,day) {
  progress.reviews??={};
  const previous=progress.reviews[key];
  // A quiz retake must not postpone an already overdue review or erase its history.
  progress.reviews[key]={stage:0,due:previous?.due&&previous.due<=day?previous.due:addDays(day,1),lastReviewed:previous?.lastReviewed||null};
}
export function recordReview(progress,key,rating,day) {
  const review=progress.reviews?.[key];
  if (!review || !validDay(review.due) || review.due>day || review.lastReviewed===day || !['again','good'].includes(rating)) return false;
  const stage=rating==='again'?0:Math.min((Number.isInteger(review.stage)?review.stage:0)+1,reviewIntervals.length-1);
  progress.reviews[key]={stage,due:addDays(day,reviewIntervals[stage]),lastReviewed:day};
  return true;
}
export function reviewQueue(progress,topics,day) {
  return topics.filter(item=>validDay(progress.reviews?.[item.key]?.due)).map(item=>({...item,...progress.reviews[item.key]}))
    .filter(item=>item.due<=day).sort((a,b)=>a.due.localeCompare(b.due)||a.key.localeCompare(b.key));
}
