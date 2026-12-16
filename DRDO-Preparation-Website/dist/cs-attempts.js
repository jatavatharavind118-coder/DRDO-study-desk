import {scorePaper} from './cs-scoring.js';
export const attemptExpired = (attempt,now=Date.now()) => !!attempt && now>=attempt.deadline;
export const newAttempt = (now=Date.now()) => ({started:now,deadline:now+180*60*1000,responses:{}});
export function submitAttempt(attempt,questions,now=Date.now()) {
 if(!attempt)throw new Error('No active attempt');
 return {...attempt,responses:structuredClone(attempt.responses),submitted:now,expired:attemptExpired(attempt,now),result:scorePaper(questions,attempt.responses)};
}
