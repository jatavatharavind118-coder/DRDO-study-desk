import * as ec from './data.js';
import * as ecLessons from './lessons.js?v=20261124-formulas';
const me=isME?await import('./me-data.js?v=20261130-allpapers1'):null;
import {isME} from './desk-profile.js?v=20261130-allpapers1';
const data=isME?me:ec, study=isME?me:ecLessons;
export const {topics,papers,questions,drills,interview}=data;
export const {formulaBank,lessons,questionPrep,calculations}=study;
