import {getStudent,getStudentClient} from './student-auth.js?v=20261218-auth1';
export const studentBranchNames=Object.freeze({ec:'ECE',cs:'CSE',me:'ME',ce:'Civil'});
async function assignment(branch=null){
 const user=getStudent();if(!user)throw Error('Sign in to choose your branch');
 const {data,error}=await getStudentClient().rpc('gateblitzz_student_branch',{p_branch:branch});
 if(error)throw Error(error.message||'Your assigned branch could not load. Reconnect and try again.');
 if(getStudent()?.id!==user.id)throw Error('Student account changed. Reload to continue.');
 if(!data||data.branch!==null&&!Object.hasOwn(studentBranchNames,data.branch))throw Error('Your assigned branch could not be verified. Please contact support.');
 return data;
}
export const loadStudentBranch=()=>assignment();
export function chooseStudentBranch(branch){if(!Object.hasOwn(studentBranchNames,branch))throw Error('Choose ECE, CSE, ME or Civil');return assignment(branch);}
