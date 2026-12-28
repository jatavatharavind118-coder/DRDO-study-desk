import assert from 'node:assert/strict';
import {JSDOM} from 'jsdom';
import {totpQrImage,renderMFA} from '../../DRDO-Preparation-Website/dist/admin-mfa.js';
const svg='<svg xmlns="http://www.w3.org/2000/svg"><rect width="10" height="10"/></svg>';
const documentSvg='<?xml version="1.0" encoding="UTF-8"?>\n<!-- Created with the provider SVG encoder -->\n'+svg+'\n';
for(const document of [svg,documentSvg])for(const input of [document,'data:image/svg+xml;utf-8,'+document,'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(document)]){const result=totpQrImage(input);assert.equal(decodeURIComponent(result.slice(result.indexOf(',')+1)),document);}
assert.throws(()=>totpQrImage('https://example.invalid/qr'),/invalid/);
const dom=new JSDOM('<section id="mfa"></section>'),root=dom.window.document.querySelector('#mfa');let factors=[],enrolls=0,removals=[],verifiedCalls=[];globalThis.confirm=()=>true;
const api={auth:{mfa:{listFactors:async()=>({data:{all:factors,totp:factors.filter(f=>f.status==='verified')}}),enroll:async()=>{enrolls++;factors.push({id:'new',factor_type:'totp',status:'unverified',friendly_name:'GateBlitzz Admin'});return {data:{id:'new',totp:{qr_code:'data:image/svg+xml;utf-8,'+svg}}};},unenroll:async({factorId})=>{removals.push(factorId);factors=factors.filter(f=>f.id!==factorId);return {};},challengeAndVerify:async args=>{verifiedCalls.push(args);return {};}}}};
let completed=0;await renderMFA(root,api,()=>{completed++;});const button=root.querySelector('#mfa-enroll');await button.onclick();assert.equal(enrolls,1);assert.ok(button.hidden);assert.equal(root.querySelector('img').src,totpQrImage('data:image/svg+xml;utf-8,'+svg));assert.equal(removals.length,0);
const form=root.querySelector('form');form.elements.namedItem('code').value='123456';await form.onsubmit({currentTarget:form,preventDefault(){}});assert.equal(completed,1);assert.equal(verifiedCalls[0].factorId,'new');assert.equal(form.elements.namedItem('code').value,'');
await renderMFA(root,api,()=>{});assert.match(root.querySelector('#mfa-enroll').textContent,/Restart/);globalThis.confirm=()=>false;await root.querySelector('#mfa-enroll').onclick();assert.equal(removals.length,0);
globalThis.confirm=()=>true;await root.querySelector('#mfa-enroll').onclick();assert.deepEqual(removals,['new']);assert.equal(enrolls,2);assert.ok(root.querySelector('img'));
// A factor verified in another tab must never be removed by a stale setup screen.
await renderMFA(root,api,()=>{});factors=[{id:'new',factor_type:'totp',status:'verified',friendly_name:'GateBlitzz Admin'}];await root.querySelector('#mfa-enroll').onclick();assert.deepEqual(removals,['new']);assert.ok(root.querySelector('#mfa-challenge'));assert.equal(enrolls,2);
// A second click during a slow enrollment must not create a duplicate factor.
factors=[];let release;api.auth.mfa.enroll=()=>{enrolls++;return new Promise(resolve=>{release=()=>resolve({data:{id:'slow',totp:{qr_code:'data:image/svg+xml;utf-8,'+svg}}});});};await renderMFA(root,api,()=>{});const b=root.querySelector('#mfa-enroll'),first=b.onclick();await new Promise(resolve=>setTimeout(resolve,0));await b.onclick();assert.equal(enrolls,3);release();await first;assert.ok(b.hidden);
dom.window.close();console.log('PASS SDK QR URLs, raw/encoded SVG, unfinished-factor restart confirmation, verification, active-factor preservation and duplicate-click prevention; no real factors changed');
