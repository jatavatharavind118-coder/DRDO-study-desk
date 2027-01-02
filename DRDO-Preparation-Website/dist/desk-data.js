import {isME,isCE} from './desk-profile.js?v=20261218-auth1';
const dataReady=isCE?import('./ce-data.js?v=ce1'):isME?import('./me-data.js?v=me-reference1'):import('./ec-data.js?v=ec-tests7');
const [data,study]=await Promise.all([dataReady,isME||isCE?dataReady:import('./lessons.js?v=20261124-formulas')]);
export const {topics,papers,questions,drills,interview}=data;
export const {formulaBank,lessons,questionPrep,calculations}=study;
