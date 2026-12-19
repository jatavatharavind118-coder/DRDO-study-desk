import {scorePaper} from './cs-scoring.js';
export const attemptExpired = (attempt,now=Date.now()) => !!attempt && now>=attempt.deadline;
export const newAttempt = (now=Date.now(),minutes=180) => {if(!Number.isInteger(minutes)||minutes<1||minutes>1440)throw new Error('Invalid attempt duration');return {started:now,deadline:now+minutes*60*1000,responses:{}};};
export function submitAttempt(attempt,questions,now=Date.now()) {
 if(!attempt)throw new Error('No active attempt');
 const responses=attempt.responses??{};
 return {...attempt,responses:structuredClone(responses),submitted:now,expired:attemptExpired(attempt,now),result:scorePaper(questions,responses)};
}
