import {isME} from './desk-profile.js?v=20261218-auth1';
const data=isME?await import('./me-data.js?v=20261219-speed1'):await import('./ec-data.js?v=ec-tests5');
const study=isME?data:await import('./lessons.js?v=20261124-formulas');
export const {topics,papers,questions,drills,interview}=data;
export const {formulaBank,lessons,questionPrep,calculations}=study;
