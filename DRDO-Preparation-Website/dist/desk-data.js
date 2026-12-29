import {isME,isCE} from './desk-profile.js?v=20261218-auth1';
const data=isCE?await import('./ce-data.js?v=ce1'):isME?await import('./me-data.js?v=me-reference1'):await import('./ec-data.js?v=ec-tests7');
const study=isME||isCE?data:await import('./lessons.js?v=20261124-formulas');
export const {topics,papers,questions,drills,interview}=data;
export const {formulaBank,lessons,questionPrep,calculations}=study;
