(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))s(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&s(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function s(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();const ha=""+new URL("logo-bangplama-DRAUGwP9.jpg",import.meta.url).href;function d(n,e={},...t){const s=document.createElement(n);for(const[i,r]of Object.entries(e||{}))if(!(r==null||r===!1))if(i==="class"||i==="className")s.className=r;else if(i==="dataset"&&typeof r=="object")for(const[a,l]of Object.entries(r))l!=null&&(s.dataset[a]=String(l));else i.startsWith("on")&&typeof r=="function"?s.addEventListener(i.slice(2).toLowerCase(),r):r===!0?s.setAttribute(i,""):s.setAttribute(i,String(r));for(const i of t.flat())i==null||i===!1||(typeof i=="string"||typeof i=="number"?s.appendChild(document.createTextNode(String(i))):i instanceof Node&&s.appendChild(i));return s}function ze(n){for(;n.firstChild;)n.removeChild(n.firstChild)}function Ot(n){return String(n||"").replace(/\D/g,"")}function Fo(n){const e=Ot(n).slice(0,13),t=[];return e.length>0&&t.push(e.slice(0,1)),e.length>1&&t.push(e.slice(1,5)),e.length>5&&t.push(e.slice(5,10)),e.length>10&&t.push(e.slice(10,12)),e.length>12&&t.push(e.slice(12,13)),t.join("-")}function Nt(n){return String(n||"").replace(/\D/g,"")}function Hn(n){const e=Nt(n).slice(0,10);return e.length===10?`${e.slice(0,2)} ${e.slice(2,6)} ${e.slice(6)}`:n||""}function wn(n){if(!n)return"-";let e;return typeof n?.toDate=="function"?e=n.toDate():e=new Date(n),Number.isNaN(e.getTime())?String(n):new Intl.DateTimeFormat("th-TH",{year:"numeric",month:"short",day:"numeric",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1}).format(e)}async function ds(n){const e=new TextEncoder().encode(n),t=await crypto.subtle.digest("SHA-256",e);return Array.from(new Uint8Array(t)).map(s=>s.toString(16).padStart(2,"0")).join("")}async function xf(n,e=900,t=.72){return new Promise((s,i)=>{const r=new FileReader;r.onerror=()=>i(new Error(`ไม่สามารถอ่านไฟล์ ${n.name} ได้`)),r.onload=()=>{const a=new Image;a.onerror=()=>i(new Error(`ไฟล์ ${n.name} ไม่ใช่รูปภาพที่รองรับ`)),a.onload=()=>{let{width:l,height:u}=a;(l>e||u>e)&&(l>=u?(u=Math.round(u*e/l),l=e):(l=Math.round(l*e/u),u=e));const f=document.createElement("canvas");f.width=l,f.height=u;const p=f.getContext("2d");p.fillStyle="#ffffff",p.fillRect(0,0,l,u),p.drawImage(a,0,0,l,u);const m=f.toDataURL("image/jpeg",t);s({name:n.name,dataUrl:m,sizeBytes:Math.round(m.length*3/4),uploadedAt:new Date().toISOString()})},a.src=r.result},r.readAsDataURL(n)})}const Ff={nationalId:"เลขบัตรประชาชน",fullName:"ชื่อ-นามสกุล",nickname:"ชื่อเล่น",age:"อายุ",startYearBE:"ปี พ.ศ. ที่เริ่มเป็น",colorGroup:"กลุ่มสี",addressNo:"บ้านเลขที่",moo:"หมู่",subdistrict:"ตำบล",district:"อำเภอ",province:"จังหวัด",note:"หมายเหตุ",diagnosis:"วินิจฉัยโรค",diagnosisCode:"รหัสโรค",isDeceased:"สถานะเสียชีวิต",isIncarcerated:"สถานะติดคุก",isOutsideArea:"สถานะนอกพื้นที่"},Mf=new Set(["isDeceased","isIncarcerated","isOutsideArea"]);function en(n){const e=String(n?.note||""),t=typeof n?.isDeceased=="boolean"?n.isDeceased:e.includes("เสียชีวิต"),s=typeof n?.isIncarcerated=="boolean"?n.isIncarcerated:e.includes("จำคุก")||e.includes("ติดคุก"),i=typeof n?.isOutsideArea=="boolean"?n.isOutsideArea:e.includes("นอกพื้นที่");return{isDeceased:t,isIncarcerated:s,isOutsideArea:i,isActiveLivingInArea:!t&&!s&&!i}}function fs(n){const e=en(n),t=[];return e.isDeceased&&t.push({key:"deceased",text:"⚰️ เสียชีวิตแล้ว"}),e.isIncarcerated&&t.push({key:"incarcerated",text:"⛓️ ติดคุกอยู่"}),e.isOutsideArea&&t.push({key:"outside",text:"📍 นอกพื้นที่ สภ.บางปลาม้า"}),t}function Bf(n,e){const t={},s=[],i=en(n);for(const[f,p]of Object.entries(Ff)){let m,_;Mf.has(f)?(m=i[f]?"ใช่":"ไม่ใช่",_=e?.[f]?"ใช่":"ไม่ใช่"):(m=String(n?.[f]??"").trim(),_=String(e?.[f]??"").trim()),m!==_&&(t[f]={from:m,to:_},s.push(`${p}: "${m||"-"}" → "${_||"-"}"`))}const r=Array.isArray(n?.photos)?n.photos.length:0,a=Array.isArray(e?.photos)?e.photos.length:0;r!==a&&(t.photosCount={from:r,to:a},s.push(`ภาพถ่าย: ${r} → ${a} ภาพ`));const l=n?.gps?`${n.gps.lat.toFixed(5)},${n.gps.lng.toFixed(5)}`:"",u=e?.gps?`${e.gps.lat.toFixed(5)},${e.gps.lng.toFixed(5)}`:"";return l!==u&&(t.gps={from:l,to:u},s.push(u?`อัปเดตพิกัด GPS (${u})`:"ลบพิกัด GPS")),{changes:t,summary:s.length?s.join(", "):"บันทึกข้อมูลซ้ำโดยไม่มีฟิลด์เปลี่ยนแปลง"}}function ar(n){switch(String(n||"").trim()){case"แดง":return{key:"red",label:"แดง (อันตรายสูง)",short:"แดง"};case"ส้ม":return{key:"orange",label:"ส้ม (เฝ้าระวัง)",short:"ส้ม"};case"เหลือง":return{key:"yellow",label:"เหลือง (ติดตาม)",short:"เหลือง"};case"เขียว":return{key:"green",label:"เขียว (ทั่วไป)",short:"เขียว"};case"ทดสอบ":return{key:"test",label:"ทดสอบ",short:"ทดสอบ"};default:return{key:"none",label:"ยังไม่ระบุสี",short:"ไม่ระบุ"}}}const Fu=["ต.โคกคราม","ต.บางปลาม้า","ต.ตะค่า","ต.บางใหญ่","ต.สาลี","ต.ไผ่กองดิน","ต.องครักษ์","ต.จรเข้ใหญ่","ต.บ้านแหลม","ต.มะขามล้ม","ต.วังน้ำเย็น","ต.วัดโบสถ์","ต.วัดดาว","ต.กฤษณา"],qf=()=>{};var ec={};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Mu=function(n){const e=[];let t=0;for(let s=0;s<n.length;s++){let i=n.charCodeAt(s);i<128?e[t++]=i:i<2048?(e[t++]=i>>6|192,e[t++]=i&63|128):(i&64512)===55296&&s+1<n.length&&(n.charCodeAt(s+1)&64512)===56320?(i=65536+((i&1023)<<10)+(n.charCodeAt(++s)&1023),e[t++]=i>>18|240,e[t++]=i>>12&63|128,e[t++]=i>>6&63|128,e[t++]=i&63|128):(e[t++]=i>>12|224,e[t++]=i>>6&63|128,e[t++]=i&63|128)}return e},Uf=function(n){const e=[];let t=0,s=0;for(;t<n.length;){const i=n[t++];if(i<128)e[s++]=String.fromCharCode(i);else if(i>191&&i<224){const r=n[t++];e[s++]=String.fromCharCode((i&31)<<6|r&63)}else if(i>239&&i<365){const r=n[t++],a=n[t++],l=n[t++],u=((i&7)<<18|(r&63)<<12|(a&63)<<6|l&63)-65536;e[s++]=String.fromCharCode(55296+(u>>10)),e[s++]=String.fromCharCode(56320+(u&1023))}else{const r=n[t++],a=n[t++];e[s++]=String.fromCharCode((i&15)<<12|(r&63)<<6|a&63)}}return e.join("")},Bu={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();const t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,s=[];for(let i=0;i<n.length;i+=3){const r=n[i],a=i+1<n.length,l=a?n[i+1]:0,u=i+2<n.length,f=u?n[i+2]:0,p=r>>2,m=(r&3)<<4|l>>4;let _=(l&15)<<2|f>>6,A=f&63;u||(A=64,a||(_=64)),s.push(t[p],t[m],t[_],t[A])}return s.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(Mu(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):Uf(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();const t=e?this.charToByteMapWebSafe_:this.charToByteMap_,s=[];for(let i=0;i<n.length;){const r=t[n.charAt(i++)],l=i<n.length?t[n.charAt(i)]:0;++i;const f=i<n.length?t[n.charAt(i)]:64;++i;const m=i<n.length?t[n.charAt(i)]:64;if(++i,r==null||l==null||f==null||m==null)throw new $f;const _=r<<2|l>>4;if(s.push(_),f!==64){const A=l<<4&240|f>>2;if(s.push(A),m!==64){const R=f<<6&192|m;s.push(R)}}}return s},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}};class $f extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const Gf=function(n){const e=Mu(n);return Bu.encodeByteArray(e,!0)},_r=function(n){return Gf(n).replace(/\./g,"")},qu=function(n){try{return Bu.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function jf(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const zf=()=>jf().__FIREBASE_DEFAULTS__,Hf=()=>{if(typeof process>"u"||typeof ec>"u")return;const n=ec.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},Wf=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=n&&qu(n[1]);return e&&JSON.parse(e)},Br=()=>{try{return qf()||zf()||Hf()||Wf()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},Uu=n=>{var e,t;return(t=(e=Br())===null||e===void 0?void 0:e.emulatorHosts)===null||t===void 0?void 0:t[n]},Yf=n=>{const e=Uu(n);if(!e)return;const t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);const s=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),s]:[e.substring(0,t),s]},$u=()=>{var n;return(n=Br())===null||n===void 0?void 0:n.config},Gu=n=>{var e;return(e=Br())===null||e===void 0?void 0:e[`_${n}`]};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Kf{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,s)=>{t?this.reject(t):this.resolve(s),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,s))}}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ss(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function ju(n){return(await fetch(n,{credentials:"include"})).ok}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Qf(n,e){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const t={alg:"none",type:"JWT"},s=e||"demo-project",i=n.iat||0,r=n.sub||n.user_id;if(!r)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const a=Object.assign({iss:`https://securetoken.google.com/${s}`,aud:s,iat:i,exp:i+3600,auth_time:i,sub:r,user_id:r,firebase:{sign_in_provider:"custom",identities:{}}},n);return[_r(JSON.stringify(t)),_r(JSON.stringify(a)),""].join(".")}const si={};function Xf(){const n={prod:[],emulator:[]};for(const e of Object.keys(si))si[e]?n.emulator.push(e):n.prod.push(e);return n}function Jf(n){let e=document.getElementById(n),t=!1;return e||(e=document.createElement("div"),e.setAttribute("id",n),t=!0),{created:t,element:e}}let tc=!1;function zu(n,e){if(typeof window>"u"||typeof document>"u"||!Ss(window.location.host)||si[n]===e||si[n]||tc)return;si[n]=e;function t(_){return`__firebase__banner__${_}`}const s="__firebase__banner",r=Xf().prod.length>0;function a(){const _=document.getElementById(s);_&&_.remove()}function l(_){_.style.display="flex",_.style.background="#7faaf0",_.style.position="fixed",_.style.bottom="5px",_.style.left="5px",_.style.padding=".5em",_.style.borderRadius="5px",_.style.alignItems="center"}function u(_,A){_.setAttribute("width","24"),_.setAttribute("id",A),_.setAttribute("height","24"),_.setAttribute("viewBox","0 0 24 24"),_.setAttribute("fill","none"),_.style.marginLeft="-6px"}function f(){const _=document.createElement("span");return _.style.cursor="pointer",_.style.marginLeft="16px",_.style.fontSize="24px",_.innerHTML=" &times;",_.onclick=()=>{tc=!0,a()},_}function p(_,A){_.setAttribute("id",A),_.innerText="Learn more",_.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",_.setAttribute("target","__blank"),_.style.paddingLeft="5px",_.style.textDecoration="underline"}function m(){const _=Jf(s),A=t("text"),R=document.getElementById(A)||document.createElement("span"),k=t("learnmore"),D=document.getElementById(k)||document.createElement("a"),F=t("preprendIcon"),G=document.getElementById(F)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(_.created){const z=_.element;l(z),p(D,k);const W=f();u(G,F),z.append(G,R,D,W),document.body.appendChild(z)}r?(R.innerText="Preview backend disconnected.",G.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(G.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,R.innerText="Preview backend running in this workspace."),R.setAttribute("id",A)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",m):m()}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ot(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function Zf(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(ot())}function ep(){var n;const e=(n=Br())===null||n===void 0?void 0:n.forceEnvironment;if(e==="node")return!0;if(e==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function tp(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function np(){const n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function sp(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function ip(){const n=ot();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function rp(){return!ep()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function op(){try{return typeof indexedDB=="object"}catch{return!1}}function ap(){return new Promise((n,e)=>{try{let t=!0;const s="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(s);i.onsuccess=()=>{i.result.close(),t||self.indexedDB.deleteDatabase(s),n(!0)},i.onupgradeneeded=()=>{t=!1},i.onerror=()=>{var r;e(((r=i.error)===null||r===void 0?void 0:r.message)||"")}}catch(t){e(t)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const lp="FirebaseError";class un extends Error{constructor(e,t,s){super(t),this.code=e,this.customData=s,this.name=lp,Object.setPrototypeOf(this,un.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,vi.prototype.create)}}class vi{constructor(e,t,s){this.service=e,this.serviceName=t,this.errors=s}create(e,...t){const s=t[0]||{},i=`${this.service}/${e}`,r=this.errors[e],a=r?cp(r,s):"Error",l=`${this.serviceName}: ${a} (${i}).`;return new un(i,l,s)}}function cp(n,e){return n.replace(up,(t,s)=>{const i=e[s];return i!=null?String(i):`<${s}?>`})}const up=/\{\$([^}]+)}/g;function dp(n){for(const e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}function Xn(n,e){if(n===e)return!0;const t=Object.keys(n),s=Object.keys(e);for(const i of t){if(!s.includes(i))return!1;const r=n[i],a=e[i];if(nc(r)&&nc(a)){if(!Xn(r,a))return!1}else if(r!==a)return!1}for(const i of s)if(!t.includes(i))return!1;return!0}function nc(n){return n!==null&&typeof n=="object"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ii(n){const e=[];for(const[t,s]of Object.entries(n))Array.isArray(s)?s.forEach(i=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(i))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(s));return e.length?"&"+e.join("&"):""}function Qs(n){const e={};return n.replace(/^\?/,"").split("&").forEach(s=>{if(s){const[i,r]=s.split("=");e[decodeURIComponent(i)]=decodeURIComponent(r)}}),e}function Xs(n){const e=n.indexOf("?");if(!e)return"";const t=n.indexOf("#",e);return n.substring(e,t>0?t:void 0)}function hp(n,e){const t=new fp(n,e);return t.subscribe.bind(t)}class fp{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(s=>{this.error(s)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,s){let i;if(e===void 0&&t===void 0&&s===void 0)throw new Error("Missing Observer.");pp(e,["next","error","complete"])?i=e:i={next:e,error:t,complete:s},i.next===void 0&&(i.next=_o),i.error===void 0&&(i.error=_o),i.complete===void 0&&(i.complete=_o);const r=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?i.error(this.finalError):i.complete()}catch{}}),this.observers.push(i),r}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(s){typeof console<"u"&&console.error&&console.error(s)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function pp(n,e){if(typeof n!="object"||n===null)return!1;for(const t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function _o(){}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function De(n){return n&&n._delegate?n._delegate:n}class Jn{constructor(e,t,s){this.name=e,this.instanceFactory=t,this.type=s,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Wn="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class gp{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){const s=new Kf;if(this.instancesDeferred.set(t,s),this.isInitialized(t)||this.shouldAutoInitialize())try{const i=this.getOrInitializeService({instanceIdentifier:t});i&&s.resolve(i)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){var t;const s=this.normalizeInstanceIdentifier(e?.identifier),i=(t=e?.optional)!==null&&t!==void 0?t:!1;if(this.isInitialized(s)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:s})}catch(r){if(i)return null;throw r}else{if(i)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(yp(e))try{this.getOrInitializeService({instanceIdentifier:Wn})}catch{}for(const[t,s]of this.instancesDeferred.entries()){const i=this.normalizeInstanceIdentifier(t);try{const r=this.getOrInitializeService({instanceIdentifier:i});s.resolve(r)}catch{}}}}clearInstance(e=Wn){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Wn){return this.instances.has(e)}getOptions(e=Wn){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:t={}}=e,s=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(s))throw Error(`${this.name}(${s}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const i=this.getOrInitializeService({instanceIdentifier:s,options:t});for(const[r,a]of this.instancesDeferred.entries()){const l=this.normalizeInstanceIdentifier(r);s===l&&a.resolve(i)}return i}onInit(e,t){var s;const i=this.normalizeInstanceIdentifier(t),r=(s=this.onInitCallbacks.get(i))!==null&&s!==void 0?s:new Set;r.add(e),this.onInitCallbacks.set(i,r);const a=this.instances.get(i);return a&&e(a,i),()=>{r.delete(e)}}invokeOnInitCallbacks(e,t){const s=this.onInitCallbacks.get(t);if(s)for(const i of s)try{i(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let s=this.instances.get(e);if(!s&&this.component&&(s=this.component.instanceFactory(this.container,{instanceIdentifier:mp(e),options:t}),this.instances.set(e,s),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(s,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,s)}catch{}return s||null}normalizeInstanceIdentifier(e=Wn){return this.component?this.component.multipleInstances?e:Wn:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function mp(n){return n===Wn?void 0:n}function yp(n){return n.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _p{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const t=new gp(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var re;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(re||(re={}));const vp={debug:re.DEBUG,verbose:re.VERBOSE,info:re.INFO,warn:re.WARN,error:re.ERROR,silent:re.SILENT},Ip=re.INFO,Ep={[re.DEBUG]:"log",[re.VERBOSE]:"log",[re.INFO]:"info",[re.WARN]:"warn",[re.ERROR]:"error"},bp=(n,e,...t)=>{if(e<n.logLevel)return;const s=new Date().toISOString(),i=Ep[e];if(i)console[i](`[${s}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class fa{constructor(e){this.name=e,this._logLevel=Ip,this._logHandler=bp,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in re))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?vp[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,re.DEBUG,...e),this._logHandler(this,re.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,re.VERBOSE,...e),this._logHandler(this,re.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,re.INFO,...e),this._logHandler(this,re.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,re.WARN,...e),this._logHandler(this,re.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,re.ERROR,...e),this._logHandler(this,re.ERROR,...e)}}const wp=(n,e)=>e.some(t=>n instanceof t);let sc,ic;function Tp(){return sc||(sc=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function Ap(){return ic||(ic=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const Hu=new WeakMap,Mo=new WeakMap,Wu=new WeakMap,vo=new WeakMap,pa=new WeakMap;function Np(n){const e=new Promise((t,s)=>{const i=()=>{n.removeEventListener("success",r),n.removeEventListener("error",a)},r=()=>{t(Tn(n.result)),i()},a=()=>{s(n.error),i()};n.addEventListener("success",r),n.addEventListener("error",a)});return e.then(t=>{t instanceof IDBCursor&&Hu.set(t,n)}).catch(()=>{}),pa.set(e,n),e}function Cp(n){if(Mo.has(n))return;const e=new Promise((t,s)=>{const i=()=>{n.removeEventListener("complete",r),n.removeEventListener("error",a),n.removeEventListener("abort",a)},r=()=>{t(),i()},a=()=>{s(n.error||new DOMException("AbortError","AbortError")),i()};n.addEventListener("complete",r),n.addEventListener("error",a),n.addEventListener("abort",a)});Mo.set(n,e)}let Bo={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return Mo.get(n);if(e==="objectStoreNames")return n.objectStoreNames||Wu.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return Tn(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function Rp(n){Bo=n(Bo)}function Sp(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){const s=n.call(Io(this),e,...t);return Wu.set(s,e.sort?e.sort():[e]),Tn(s)}:Ap().includes(n)?function(...e){return n.apply(Io(this),e),Tn(Hu.get(this))}:function(...e){return Tn(n.apply(Io(this),e))}}function Pp(n){return typeof n=="function"?Sp(n):(n instanceof IDBTransaction&&Cp(n),wp(n,Tp())?new Proxy(n,Bo):n)}function Tn(n){if(n instanceof IDBRequest)return Np(n);if(vo.has(n))return vo.get(n);const e=Pp(n);return e!==n&&(vo.set(n,e),pa.set(e,n)),e}const Io=n=>pa.get(n);function Dp(n,e,{blocked:t,upgrade:s,blocking:i,terminated:r}={}){const a=indexedDB.open(n,e),l=Tn(a);return s&&a.addEventListener("upgradeneeded",u=>{s(Tn(a.result),u.oldVersion,u.newVersion,Tn(a.transaction),u)}),t&&a.addEventListener("blocked",u=>t(u.oldVersion,u.newVersion,u)),l.then(u=>{r&&u.addEventListener("close",()=>r()),i&&u.addEventListener("versionchange",f=>i(f.oldVersion,f.newVersion,f))}).catch(()=>{}),l}const kp=["get","getKey","getAll","getAllKeys","count"],Op=["put","add","delete","clear"],Eo=new Map;function rc(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(Eo.get(e))return Eo.get(e);const t=e.replace(/FromIndex$/,""),s=e!==t,i=Op.includes(t);if(!(t in(s?IDBIndex:IDBObjectStore).prototype)||!(i||kp.includes(t)))return;const r=async function(a,...l){const u=this.transaction(a,i?"readwrite":"readonly");let f=u.store;return s&&(f=f.index(l.shift())),(await Promise.all([f[t](...l),i&&u.done]))[0]};return Eo.set(e,r),r}Rp(n=>({...n,get:(e,t,s)=>rc(e,t)||n.get(e,t,s),has:(e,t)=>!!rc(e,t)||n.has(e,t)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Vp{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(Lp(t)){const s=t.getImmediate();return`${s.library}/${s.version}`}else return null}).filter(t=>t).join(" ")}}function Lp(n){const e=n.getComponent();return e?.type==="VERSION"}const qo="@firebase/app",oc="0.13.2";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const on=new fa("@firebase/app"),xp="@firebase/app-compat",Fp="@firebase/analytics-compat",Mp="@firebase/analytics",Bp="@firebase/app-check-compat",qp="@firebase/app-check",Up="@firebase/auth",$p="@firebase/auth-compat",Gp="@firebase/database",jp="@firebase/data-connect",zp="@firebase/database-compat",Hp="@firebase/functions",Wp="@firebase/functions-compat",Yp="@firebase/installations",Kp="@firebase/installations-compat",Qp="@firebase/messaging",Xp="@firebase/messaging-compat",Jp="@firebase/performance",Zp="@firebase/performance-compat",eg="@firebase/remote-config",tg="@firebase/remote-config-compat",ng="@firebase/storage",sg="@firebase/storage-compat",ig="@firebase/firestore",rg="@firebase/ai",og="@firebase/firestore-compat",ag="firebase",lg="11.10.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Uo="[DEFAULT]",cg={[qo]:"fire-core",[xp]:"fire-core-compat",[Mp]:"fire-analytics",[Fp]:"fire-analytics-compat",[qp]:"fire-app-check",[Bp]:"fire-app-check-compat",[Up]:"fire-auth",[$p]:"fire-auth-compat",[Gp]:"fire-rtdb",[jp]:"fire-data-connect",[zp]:"fire-rtdb-compat",[Hp]:"fire-fn",[Wp]:"fire-fn-compat",[Yp]:"fire-iid",[Kp]:"fire-iid-compat",[Qp]:"fire-fcm",[Xp]:"fire-fcm-compat",[Jp]:"fire-perf",[Zp]:"fire-perf-compat",[eg]:"fire-rc",[tg]:"fire-rc-compat",[ng]:"fire-gcs",[sg]:"fire-gcs-compat",[ig]:"fire-fst",[og]:"fire-fst-compat",[rg]:"fire-vertex","fire-js":"fire-js",[ag]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const vr=new Map,ug=new Map,$o=new Map;function ac(n,e){try{n.container.addComponent(e)}catch(t){on.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function ws(n){const e=n.name;if($o.has(e))return on.debug(`There were multiple attempts to register component ${e}.`),!1;$o.set(e,n);for(const t of vr.values())ac(t,n);for(const t of ug.values())ac(t,n);return!0}function ga(n,e){const t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function Ct(n){return n==null?!1:n.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const dg={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},An=new vi("app","Firebase",dg);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class hg{constructor(e,t,s){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},t),this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=s,this.container.addComponent(new Jn("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw An.create("app-deleted",{appName:this._name})}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ps=lg;function Yu(n,e={}){let t=n;typeof e!="object"&&(e={name:e});const s=Object.assign({name:Uo,automaticDataCollectionEnabled:!0},e),i=s.name;if(typeof i!="string"||!i)throw An.create("bad-app-name",{appName:String(i)});if(t||(t=$u()),!t)throw An.create("no-options");const r=vr.get(i);if(r){if(Xn(t,r.options)&&Xn(s,r.config))return r;throw An.create("duplicate-app",{appName:i})}const a=new _p(i);for(const u of $o.values())a.addComponent(u);const l=new hg(t,s,a);return vr.set(i,l),l}function Ku(n=Uo){const e=vr.get(n);if(!e&&n===Uo&&$u())return Yu();if(!e)throw An.create("no-app",{appName:n});return e}function Nn(n,e,t){var s;let i=(s=cg[n])!==null&&s!==void 0?s:n;t&&(i+=`-${t}`);const r=i.match(/\s|\//),a=e.match(/\s|\//);if(r||a){const l=[`Unable to register library "${i}" with version "${e}":`];r&&l.push(`library name "${i}" contains illegal characters (whitespace or "/")`),r&&a&&l.push("and"),a&&l.push(`version name "${e}" contains illegal characters (whitespace or "/")`),on.warn(l.join(" "));return}ws(new Jn(`${i}-version`,()=>({library:i,version:e}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const fg="firebase-heartbeat-database",pg=1,ci="firebase-heartbeat-store";let bo=null;function Qu(){return bo||(bo=Dp(fg,pg,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(ci)}catch(t){console.warn(t)}}}}).catch(n=>{throw An.create("idb-open",{originalErrorMessage:n.message})})),bo}async function gg(n){try{const t=(await Qu()).transaction(ci),s=await t.objectStore(ci).get(Xu(n));return await t.done,s}catch(e){if(e instanceof un)on.warn(e.message);else{const t=An.create("idb-get",{originalErrorMessage:e?.message});on.warn(t.message)}}}async function lc(n,e){try{const s=(await Qu()).transaction(ci,"readwrite");await s.objectStore(ci).put(e,Xu(n)),await s.done}catch(t){if(t instanceof un)on.warn(t.message);else{const s=An.create("idb-set",{originalErrorMessage:t?.message});on.warn(s.message)}}}function Xu(n){return`${n.name}!${n.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const mg=1024,yg=30;class _g{constructor(e){this.container=e,this._heartbeatsCache=null;const t=this.container.getProvider("app").getImmediate();this._storage=new Ig(t),this._heartbeatsCachePromise=this._storage.read().then(s=>(this._heartbeatsCache=s,s))}async triggerHeartbeat(){var e,t;try{const i=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),r=cc();if(((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===r||this._heartbeatsCache.heartbeats.some(a=>a.date===r))return;if(this._heartbeatsCache.heartbeats.push({date:r,agent:i}),this._heartbeatsCache.heartbeats.length>yg){const a=Eg(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(a,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(s){on.warn(s)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const t=cc(),{heartbeatsToSend:s,unsentEntries:i}=vg(this._heartbeatsCache.heartbeats),r=_r(JSON.stringify({version:2,heartbeats:s}));return this._heartbeatsCache.lastSentHeartbeatDate=t,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),r}catch(t){return on.warn(t),""}}}function cc(){return new Date().toISOString().substring(0,10)}function vg(n,e=mg){const t=[];let s=n.slice();for(const i of n){const r=t.find(a=>a.agent===i.agent);if(r){if(r.dates.push(i.date),uc(t)>e){r.dates.pop();break}}else if(t.push({agent:i.agent,dates:[i.date]}),uc(t)>e){t.pop();break}s=s.slice(1)}return{heartbeatsToSend:t,unsentEntries:s}}class Ig{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return op()?ap().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const t=await gg(this.app);return t?.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var t;if(await this._canUseIndexedDBPromise){const i=await this.read();return lc(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:i.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var t;if(await this._canUseIndexedDBPromise){const i=await this.read();return lc(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:i.lastSentHeartbeatDate,heartbeats:[...i.heartbeats,...e.heartbeats]})}else return}}function uc(n){return _r(JSON.stringify({version:2,heartbeats:n})).length}function Eg(n){if(n.length===0)return-1;let e=0,t=n[0].date;for(let s=1;s<n.length;s++)n[s].date<t&&(t=n[s].date,e=s);return e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function bg(n){ws(new Jn("platform-logger",e=>new Vp(e),"PRIVATE")),ws(new Jn("heartbeat",e=>new _g(e),"PRIVATE")),Nn(qo,oc,n),Nn(qo,oc,"esm2017"),Nn("fire-js","")}bg("");var wg="firebase",Tg="11.10.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Nn(wg,Tg,"app");function ma(n,e){var t={};for(var s in n)Object.prototype.hasOwnProperty.call(n,s)&&e.indexOf(s)<0&&(t[s]=n[s]);if(n!=null&&typeof Object.getOwnPropertySymbols=="function")for(var i=0,s=Object.getOwnPropertySymbols(n);i<s.length;i++)e.indexOf(s[i])<0&&Object.prototype.propertyIsEnumerable.call(n,s[i])&&(t[s[i]]=n[s[i]]);return t}function Ju(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const Ag=Ju,Zu=new vi("auth","Firebase",Ju());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ir=new fa("@firebase/auth");function Ng(n,...e){Ir.logLevel<=re.WARN&&Ir.warn(`Auth (${Ps}): ${n}`,...e)}function lr(n,...e){Ir.logLevel<=re.ERROR&&Ir.error(`Auth (${Ps}): ${n}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Lt(n,...e){throw ya(n,...e)}function Gt(n,...e){return ya(n,...e)}function ed(n,e,t){const s=Object.assign(Object.assign({},Ag()),{[e]:t});return new vi("auth","Firebase",s).create(e,{appName:n.name})}function sn(n){return ed(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function ya(n,...e){if(typeof n!="string"){const t=e[0],s=[...e.slice(1)];return s[0]&&(s[0].appName=n.name),n._errorFactory.create(t,...s)}return Zu.create(n,...e)}function K(n,e,...t){if(!n)throw ya(e,...t)}function tn(n){const e="INTERNAL ASSERTION FAILED: "+n;throw lr(e),new Error(e)}function an(n,e){n||tn(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Go(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.href)||""}function Cg(){return dc()==="http:"||dc()==="https:"}function dc(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.protocol)||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Rg(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(Cg()||np()||"connection"in navigator)?navigator.onLine:!0}function Sg(){if(typeof navigator>"u")return null;const n=navigator;return n.languages&&n.languages[0]||n.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ei{constructor(e,t){this.shortDelay=e,this.longDelay=t,an(t>e,"Short delay should be less than long delay!"),this.isMobile=Zf()||sp()}get(){return Rg()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function _a(n,e){an(n.emulator,"Emulator should always be set here");const{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class td{static initialize(e,t,s){this.fetchImpl=e,t&&(this.headersImpl=t),s&&(this.responseImpl=s)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;tn("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;tn("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;tn("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Pg={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Dg=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],kg=new Ei(3e4,6e4);function xn(n,e){return n.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:n.tenantId}):e}async function Fn(n,e,t,s,i={}){return nd(n,i,async()=>{let r={},a={};s&&(e==="GET"?a=s:r={body:JSON.stringify(s)});const l=Ii(Object.assign({key:n.config.apiKey},a)).slice(1),u=await n._getAdditionalHeaders();u["Content-Type"]="application/json",n.languageCode&&(u["X-Firebase-Locale"]=n.languageCode);const f=Object.assign({method:e,headers:u},r);return tp()||(f.referrerPolicy="no-referrer"),n.emulatorConfig&&Ss(n.emulatorConfig.host)&&(f.credentials="include"),td.fetch()(await sd(n,n.config.apiHost,t,l),f)})}async function nd(n,e,t){n._canInitEmulator=!1;const s=Object.assign(Object.assign({},Pg),e);try{const i=new Vg(n),r=await Promise.race([t(),i.promise]);i.clearNetworkTimeout();const a=await r.json();if("needConfirmation"in a)throw Ji(n,"account-exists-with-different-credential",a);if(r.ok&&!("errorMessage"in a))return a;{const l=r.ok?a.errorMessage:a.error.message,[u,f]=l.split(" : ");if(u==="FEDERATED_USER_ID_ALREADY_LINKED")throw Ji(n,"credential-already-in-use",a);if(u==="EMAIL_EXISTS")throw Ji(n,"email-already-in-use",a);if(u==="USER_DISABLED")throw Ji(n,"user-disabled",a);const p=s[u]||u.toLowerCase().replace(/[_\s]+/g,"-");if(f)throw ed(n,p,f);Lt(n,p)}}catch(i){if(i instanceof un)throw i;Lt(n,"network-request-failed",{message:String(i)})}}async function bi(n,e,t,s,i={}){const r=await Fn(n,e,t,s,i);return"mfaPendingCredential"in r&&Lt(n,"multi-factor-auth-required",{_serverResponse:r}),r}async function sd(n,e,t,s){const i=`${e}${t}?${s}`,r=n,a=r.config.emulator?_a(n.config,i):`${n.config.apiScheme}://${i}`;return Dg.includes(t)&&(await r._persistenceManagerAvailable,r._getPersistenceType()==="COOKIE")?r._getPersistence()._getFinalTarget(a).toString():a}function Og(n){switch(n){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}class Vg{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,s)=>{this.timer=setTimeout(()=>s(Gt(this.auth,"network-request-failed")),kg.get())})}}function Ji(n,e,t){const s={appName:n.name};t.email&&(s.email=t.email),t.phoneNumber&&(s.phoneNumber=t.phoneNumber);const i=Gt(n,e,s);return i.customData._tokenResponse=t,i}function hc(n){return n!==void 0&&n.enterprise!==void 0}class Lg{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(const t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return Og(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}}async function xg(n,e){return Fn(n,"GET","/v2/recaptchaConfig",xn(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Fg(n,e){return Fn(n,"POST","/v1/accounts:delete",e)}async function Er(n,e){return Fn(n,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ii(n){if(n)try{const e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function Mg(n,e=!1){const t=De(n),s=await t.getIdToken(e),i=va(s);K(i&&i.exp&&i.auth_time&&i.iat,t.auth,"internal-error");const r=typeof i.firebase=="object"?i.firebase:void 0,a=r?.sign_in_provider;return{claims:i,token:s,authTime:ii(wo(i.auth_time)),issuedAtTime:ii(wo(i.iat)),expirationTime:ii(wo(i.exp)),signInProvider:a||null,signInSecondFactor:r?.sign_in_second_factor||null}}function wo(n){return Number(n)*1e3}function va(n){const[e,t,s]=n.split(".");if(e===void 0||t===void 0||s===void 0)return lr("JWT malformed, contained fewer than 3 sections"),null;try{const i=qu(t);return i?JSON.parse(i):(lr("Failed to decode base64 JWT payload"),null)}catch(i){return lr("Caught error parsing JWT payload as JSON",i?.toString()),null}}function fc(n){const e=va(n);return K(e,"internal-error"),K(typeof e.exp<"u","internal-error"),K(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ui(n,e,t=!1){if(t)return e;try{return await e}catch(s){throw s instanceof un&&Bg(s)&&n.auth.currentUser===n&&await n.auth.signOut(),s}}function Bg({code:n}){return n==="auth/user-disabled"||n==="auth/user-token-expired"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qg{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var t;if(e){const s=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),s}else{this.errorBackoff=3e4;const i=((t=this.user.stsTokenManager.expirationTime)!==null&&t!==void 0?t:0)-Date.now()-3e5;return Math.max(0,i)}}schedule(e=!1){if(!this.isRunning)return;const t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){e?.code==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class jo{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=ii(this.lastLoginAt),this.creationTime=ii(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function br(n){var e;const t=n.auth,s=await n.getIdToken(),i=await ui(n,Er(t,{idToken:s}));K(i?.users.length,t,"internal-error");const r=i.users[0];n._notifyReloadListener(r);const a=!((e=r.providerUserInfo)===null||e===void 0)&&e.length?id(r.providerUserInfo):[],l=$g(n.providerData,a),u=n.isAnonymous,f=!(n.email&&r.passwordHash)&&!l?.length,p=u?f:!1,m={uid:r.localId,displayName:r.displayName||null,photoURL:r.photoUrl||null,email:r.email||null,emailVerified:r.emailVerified||!1,phoneNumber:r.phoneNumber||null,tenantId:r.tenantId||null,providerData:l,metadata:new jo(r.createdAt,r.lastLoginAt),isAnonymous:p};Object.assign(n,m)}async function Ug(n){const e=De(n);await br(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function $g(n,e){return[...n.filter(s=>!e.some(i=>i.providerId===s.providerId)),...e]}function id(n){return n.map(e=>{var{providerId:t}=e,s=ma(e,["providerId"]);return{providerId:t,uid:s.rawId||"",displayName:s.displayName||null,email:s.email||null,phoneNumber:s.phoneNumber||null,photoURL:s.photoUrl||null}})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Gg(n,e){const t=await nd(n,{},async()=>{const s=Ii({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:i,apiKey:r}=n.config,a=await sd(n,i,"/v1/token",`key=${r}`),l=await n._getAdditionalHeaders();l["Content-Type"]="application/x-www-form-urlencoded";const u={method:"POST",headers:l,body:s};return n.emulatorConfig&&Ss(n.emulatorConfig.host)&&(u.credentials="include"),td.fetch()(a,u)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function jg(n,e){return Fn(n,"POST","/v2/accounts:revokeToken",xn(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vs{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){K(e.idToken,"internal-error"),K(typeof e.idToken<"u","internal-error"),K(typeof e.refreshToken<"u","internal-error");const t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):fc(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){K(e.length!==0,"internal-error");const t=fc(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(K(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){const{accessToken:s,refreshToken:i,expiresIn:r}=await Gg(e,t);this.updateTokensAndExpiration(s,i,Number(r))}updateTokensAndExpiration(e,t,s){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+s*1e3}static fromJSON(e,t){const{refreshToken:s,accessToken:i,expirationTime:r}=t,a=new vs;return s&&(K(typeof s=="string","internal-error",{appName:e}),a.refreshToken=s),i&&(K(typeof i=="string","internal-error",{appName:e}),a.accessToken=i),r&&(K(typeof r=="number","internal-error",{appName:e}),a.expirationTime=r),a}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new vs,this.toJSON())}_performRefresh(){return tn("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function mn(n,e){K(typeof n=="string"||typeof n>"u","internal-error",{appName:e})}class Vt{constructor(e){var{uid:t,auth:s,stsTokenManager:i}=e,r=ma(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new qg(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=t,this.auth=s,this.stsTokenManager=i,this.accessToken=i.accessToken,this.displayName=r.displayName||null,this.email=r.email||null,this.emailVerified=r.emailVerified||!1,this.phoneNumber=r.phoneNumber||null,this.photoURL=r.photoURL||null,this.isAnonymous=r.isAnonymous||!1,this.tenantId=r.tenantId||null,this.providerData=r.providerData?[...r.providerData]:[],this.metadata=new jo(r.createdAt||void 0,r.lastLoginAt||void 0)}async getIdToken(e){const t=await ui(this,this.stsTokenManager.getToken(this.auth,e));return K(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return Mg(this,e)}reload(){return Ug(this)}_assign(e){this!==e&&(K(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>Object.assign({},t)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const t=new Vt(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}));return t.metadata._copy(this.metadata),t}_onReload(e){K(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let s=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),s=!0),t&&await br(this),await this.auth._persistUserIfCurrent(this),s&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Ct(this.auth.app))return Promise.reject(sn(this.auth));const e=await this.getIdToken();return await ui(this,Fg(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){var s,i,r,a,l,u,f,p;const m=(s=t.displayName)!==null&&s!==void 0?s:void 0,_=(i=t.email)!==null&&i!==void 0?i:void 0,A=(r=t.phoneNumber)!==null&&r!==void 0?r:void 0,R=(a=t.photoURL)!==null&&a!==void 0?a:void 0,k=(l=t.tenantId)!==null&&l!==void 0?l:void 0,D=(u=t._redirectEventId)!==null&&u!==void 0?u:void 0,F=(f=t.createdAt)!==null&&f!==void 0?f:void 0,G=(p=t.lastLoginAt)!==null&&p!==void 0?p:void 0,{uid:z,emailVerified:W,isAnonymous:de,providerData:Z,stsTokenManager:b}=t;K(z&&b,e,"internal-error");const y=vs.fromJSON(this.name,b);K(typeof z=="string",e,"internal-error"),mn(m,e.name),mn(_,e.name),K(typeof W=="boolean",e,"internal-error"),K(typeof de=="boolean",e,"internal-error"),mn(A,e.name),mn(R,e.name),mn(k,e.name),mn(D,e.name),mn(F,e.name),mn(G,e.name);const v=new Vt({uid:z,auth:e,email:_,emailVerified:W,displayName:m,isAnonymous:de,photoURL:R,phoneNumber:A,tenantId:k,stsTokenManager:y,createdAt:F,lastLoginAt:G});return Z&&Array.isArray(Z)&&(v.providerData=Z.map(E=>Object.assign({},E))),D&&(v._redirectEventId=D),v}static async _fromIdTokenResponse(e,t,s=!1){const i=new vs;i.updateFromServerResponse(t);const r=new Vt({uid:t.localId,auth:e,stsTokenManager:i,isAnonymous:s});return await br(r),r}static async _fromGetAccountInfoResponse(e,t,s){const i=t.users[0];K(i.localId!==void 0,"internal-error");const r=i.providerUserInfo!==void 0?id(i.providerUserInfo):[],a=!(i.email&&i.passwordHash)&&!r?.length,l=new vs;l.updateFromIdToken(s);const u=new Vt({uid:i.localId,auth:e,stsTokenManager:l,isAnonymous:a}),f={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:r,metadata:new jo(i.createdAt,i.lastLoginAt),isAnonymous:!(i.email&&i.passwordHash)&&!r?.length};return Object.assign(u,f),u}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const pc=new Map;function nn(n){an(n instanceof Function,"Expected a class definition");let e=pc.get(n);return e?(an(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,pc.set(n,e),e)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class rd{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){const t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}}rd.type="NONE";const gc=rd;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function cr(n,e,t){return`firebase:${n}:${e}:${t}`}class Is{constructor(e,t,s){this.persistence=e,this.auth=t,this.userKey=s;const{config:i,name:r}=this.auth;this.fullUserKey=cr(this.userKey,i.apiKey,r),this.fullPersistenceKey=cr("persistence",i.apiKey,r),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const t=await Er(this.auth,{idToken:e}).catch(()=>{});return t?Vt._fromGetAccountInfoResponse(this.auth,t,e):null}return Vt._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,s="authUser"){if(!t.length)return new Is(nn(gc),e,s);const i=(await Promise.all(t.map(async f=>{if(await f._isAvailable())return f}))).filter(f=>f);let r=i[0]||nn(gc);const a=cr(s,e.config.apiKey,e.name);let l=null;for(const f of t)try{const p=await f._get(a);if(p){let m;if(typeof p=="string"){const _=await Er(e,{idToken:p}).catch(()=>{});if(!_)break;m=await Vt._fromGetAccountInfoResponse(e,_,p)}else m=Vt._fromJSON(e,p);f!==r&&(l=m),r=f;break}}catch{}const u=i.filter(f=>f._shouldAllowMigration);return!r._shouldAllowMigration||!u.length?new Is(r,e,s):(r=u[0],l&&await r._set(a,l.toJSON()),await Promise.all(t.map(async f=>{if(f!==r)try{await f._remove(a)}catch{}})),new Is(r,e,s))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function mc(n){const e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(cd(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(od(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(dd(e))return"Blackberry";if(hd(e))return"Webos";if(ad(e))return"Safari";if((e.includes("chrome/")||ld(e))&&!e.includes("edge/"))return"Chrome";if(ud(e))return"Android";{const t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,s=n.match(t);if(s?.length===2)return s[1]}return"Other"}function od(n=ot()){return/firefox\//i.test(n)}function ad(n=ot()){const e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function ld(n=ot()){return/crios\//i.test(n)}function cd(n=ot()){return/iemobile/i.test(n)}function ud(n=ot()){return/android/i.test(n)}function dd(n=ot()){return/blackberry/i.test(n)}function hd(n=ot()){return/webos/i.test(n)}function Ia(n=ot()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function zg(n=ot()){var e;return Ia(n)&&!!(!((e=window.navigator)===null||e===void 0)&&e.standalone)}function Hg(){return ip()&&document.documentMode===10}function fd(n=ot()){return Ia(n)||ud(n)||hd(n)||dd(n)||/windows phone/i.test(n)||cd(n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function pd(n,e=[]){let t;switch(n){case"Browser":t=mc(ot());break;case"Worker":t=`${mc(ot())}-${n}`;break;default:t=n}const s=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${Ps}/${s}`}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Wg{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){const s=r=>new Promise((a,l)=>{try{const u=e(r);a(u)}catch(u){l(u)}});s.onAbort=t,this.queue.push(s);const i=this.queue.length-1;return()=>{this.queue[i]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const t=[];try{for(const s of this.queue)await s(e),s.onAbort&&t.push(s.onAbort)}catch(s){t.reverse();for(const i of t)try{i()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:s?.message})}}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Yg(n,e={}){return Fn(n,"GET","/v2/passwordPolicy",xn(n,e))}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Kg=6;class Qg{constructor(e){var t,s,i,r;const a=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(t=a.minPasswordLength)!==null&&t!==void 0?t:Kg,a.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=a.maxPasswordLength),a.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=a.containsLowercaseCharacter),a.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=a.containsUppercaseCharacter),a.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=a.containsNumericCharacter),a.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=a.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(i=(s=e.allowedNonAlphanumericCharacters)===null||s===void 0?void 0:s.join(""))!==null&&i!==void 0?i:"",this.forceUpgradeOnSignin=(r=e.forceUpgradeOnSignin)!==null&&r!==void 0?r:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var t,s,i,r,a,l;const u={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,u),this.validatePasswordCharacterOptions(e,u),u.isValid&&(u.isValid=(t=u.meetsMinPasswordLength)!==null&&t!==void 0?t:!0),u.isValid&&(u.isValid=(s=u.meetsMaxPasswordLength)!==null&&s!==void 0?s:!0),u.isValid&&(u.isValid=(i=u.containsLowercaseLetter)!==null&&i!==void 0?i:!0),u.isValid&&(u.isValid=(r=u.containsUppercaseLetter)!==null&&r!==void 0?r:!0),u.isValid&&(u.isValid=(a=u.containsNumericCharacter)!==null&&a!==void 0?a:!0),u.isValid&&(u.isValid=(l=u.containsNonAlphanumericCharacter)!==null&&l!==void 0?l:!0),u}validatePasswordLengthOptions(e,t){const s=this.customStrengthOptions.minPasswordLength,i=this.customStrengthOptions.maxPasswordLength;s&&(t.meetsMinPasswordLength=e.length>=s),i&&(t.meetsMaxPasswordLength=e.length<=i)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let s;for(let i=0;i<e.length;i++)s=e.charAt(i),this.updatePasswordCharacterOptionsStatuses(t,s>="a"&&s<="z",s>="A"&&s<="Z",s>="0"&&s<="9",this.allowedNonAlphanumericCharacters.includes(s))}updatePasswordCharacterOptionsStatuses(e,t,s,i,r){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=s)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=i)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Xg{constructor(e,t,s,i){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=s,this.config=i,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new yc(this),this.idTokenSubscription=new yc(this),this.beforeStateQueue=new Wg(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=Zu,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=i.sdkClientVersion,this._persistenceManagerAvailable=new Promise(r=>this._resolvePersistenceManagerAvailable=r)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=nn(t)),this._initializationPromise=this.queue(async()=>{var s,i,r;if(!this._deleted&&(this.persistenceManager=await Is.create(this,e),(s=this._resolvePersistenceManagerAvailable)===null||s===void 0||s.call(this),!this._deleted)){if(!((i=this._popupRedirectResolver)===null||i===void 0)&&i._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=((r=this.currentUser)===null||r===void 0?void 0:r.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const t=await Er(this,{idToken:e}),s=await Vt._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(s)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var t;if(Ct(this.app)){const a=this.app.settings.authIdToken;return a?new Promise(l=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(a).then(l,l))}):this.directlySetCurrentUser(null)}const s=await this.assertedPersistence.getCurrentUser();let i=s,r=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const a=(t=this.redirectUser)===null||t===void 0?void 0:t._redirectEventId,l=i?._redirectEventId,u=await this.tryRedirectSignIn(e);(!a||a===l)&&u?.user&&(i=u.user,r=!0)}if(!i)return this.directlySetCurrentUser(null);if(!i._redirectEventId){if(r)try{await this.beforeStateQueue.runMiddleware(i)}catch(a){i=s,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(a))}return i?this.reloadAndSetCurrentUserOrClear(i):this.directlySetCurrentUser(null)}return K(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===i._redirectEventId?this.directlySetCurrentUser(i):this.reloadAndSetCurrentUserOrClear(i)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await br(e)}catch(t){if(t?.code!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=Sg()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Ct(this.app))return Promise.reject(sn(this));const t=e?De(e):null;return t&&K(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&K(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return Ct(this.app)?Promise.reject(sn(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Ct(this.app)?Promise.reject(sn(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(nn(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await Yg(this),t=new Qg(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new vi("auth","Firebase",e())}onAuthStateChanged(e,t,s){return this.registerStateListener(this.authStateSubscription,e,t,s)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,s){return this.registerStateListener(this.idTokenSubscription,e,t,s)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{const s=this.onAuthStateChanged(()=>{s(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){const t=await this.currentUser.getIdToken(),s={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(s.tenantId=this.tenantId),await jg(this,s)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,t){const s=await this.getOrInitRedirectPersistenceManager(t);return e===null?s.removeCurrentUser():s.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const t=e&&nn(e)||this._popupRedirectResolver;K(t,this,"argument-error"),this.redirectPersistenceManager=await Is.create(this,[nn(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var t,s;return this._isInitialized&&await this.queue(async()=>{}),((t=this._currentUser)===null||t===void 0?void 0:t._redirectEventId)===e?this._currentUser:((s=this.redirectUser)===null||s===void 0?void 0:s._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,t;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const s=(t=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&t!==void 0?t:null;this.lastNotifiedUid!==s&&(this.lastNotifiedUid=s,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,s,i){if(this._deleted)return()=>{};const r=typeof t=="function"?t:t.next.bind(t);let a=!1;const l=this._isInitialized?Promise.resolve():this._initializationPromise;if(K(l,this,"internal-error"),l.then(()=>{a||r(this.currentUser)}),typeof t=="function"){const u=e.addObserver(t,s,i);return()=>{a=!0,u()}}else{const u=e.addObserver(t);return()=>{a=!0,u()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return K(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=pd(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;const t={"X-Client-Version":this.clientVersion};this.app.options.appId&&(t["X-Firebase-gmpid"]=this.app.options.appId);const s=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());s&&(t["X-Firebase-Client"]=s);const i=await this._getAppCheckToken();return i&&(t["X-Firebase-AppCheck"]=i),t}async _getAppCheckToken(){var e;if(Ct(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const t=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return t?.error&&Ng(`Error while retrieving App Check token: ${t.error}`),t?.token}}function ss(n){return De(n)}class yc{constructor(e){this.auth=e,this.observer=null,this.addObserver=hp(t=>this.observer=t)}get next(){return K(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let qr={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function Jg(n){qr=n}function gd(n){return qr.loadJS(n)}function Zg(){return qr.recaptchaEnterpriseScript}function em(){return qr.gapiScript}function tm(n){return`__${n}${Math.floor(Math.random()*1e6)}`}class nm{constructor(){this.enterprise=new sm}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}}class sm{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}}const im="recaptcha-enterprise",md="NO_RECAPTCHA";class rm{constructor(e){this.type=im,this.auth=ss(e)}async verify(e="verify",t=!1){async function s(r){if(!t){if(r.tenantId==null&&r._agentRecaptchaConfig!=null)return r._agentRecaptchaConfig.siteKey;if(r.tenantId!=null&&r._tenantRecaptchaConfigs[r.tenantId]!==void 0)return r._tenantRecaptchaConfigs[r.tenantId].siteKey}return new Promise(async(a,l)=>{xg(r,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(u=>{if(u.recaptchaKey===void 0)l(new Error("recaptcha Enterprise site key undefined"));else{const f=new Lg(u);return r.tenantId==null?r._agentRecaptchaConfig=f:r._tenantRecaptchaConfigs[r.tenantId]=f,a(f.siteKey)}}).catch(u=>{l(u)})})}function i(r,a,l){const u=window.grecaptcha;hc(u)?u.enterprise.ready(()=>{u.enterprise.execute(r,{action:e}).then(f=>{a(f)}).catch(()=>{a(md)})}):l(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new nm().execute("siteKey",{action:"verify"}):new Promise((r,a)=>{s(this.auth).then(l=>{if(!t&&hc(window.grecaptcha))i(l,r,a);else{if(typeof window>"u"){a(new Error("RecaptchaVerifier is only supported in browser"));return}let u=Zg();u.length!==0&&(u+=l),gd(u).then(()=>{i(l,r,a)}).catch(f=>{a(f)})}}).catch(l=>{a(l)})})}}async function _c(n,e,t,s=!1,i=!1){const r=new rm(n);let a;if(i)a=md;else try{a=await r.verify(t)}catch{a=await r.verify(t,!0)}const l=Object.assign({},e);if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in l){const u=l.phoneEnrollmentInfo.phoneNumber,f=l.phoneEnrollmentInfo.recaptchaToken;Object.assign(l,{phoneEnrollmentInfo:{phoneNumber:u,recaptchaToken:f,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in l){const u=l.phoneSignInInfo.recaptchaToken;Object.assign(l,{phoneSignInInfo:{recaptchaToken:u,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return l}return s?Object.assign(l,{captchaResp:a}):Object.assign(l,{captchaResponse:a}),Object.assign(l,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(l,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),l}async function zo(n,e,t,s,i){var r;if(!((r=n._getRecaptchaConfig())===null||r===void 0)&&r.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){const a=await _c(n,e,t,t==="getOobCode");return s(n,a)}else return s(n,e).catch(async a=>{if(a.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);const l=await _c(n,e,t,t==="getOobCode");return s(n,l)}else return Promise.reject(a)})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function om(n,e){const t=ga(n,"auth");if(t.isInitialized()){const i=t.getImmediate(),r=t.getOptions();if(Xn(r,e??{}))return i;Lt(i,"already-initialized")}return t.initialize({options:e})}function am(n,e){const t=e?.persistence||[],s=(Array.isArray(t)?t:[t]).map(nn);e?.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(s,e?.popupRedirectResolver)}function lm(n,e,t){const s=ss(n);K(/^https?:\/\//.test(e),s,"invalid-emulator-scheme");const i=!1,r=yd(e),{host:a,port:l}=cm(e),u=l===null?"":`:${l}`,f={url:`${r}//${a}${u}/`},p=Object.freeze({host:a,port:l,protocol:r.replace(":",""),options:Object.freeze({disableWarnings:i})});if(!s._canInitEmulator){K(s.config.emulator&&s.emulatorConfig,s,"emulator-config-failed"),K(Xn(f,s.config.emulator)&&Xn(p,s.emulatorConfig),s,"emulator-config-failed");return}s.config.emulator=f,s.emulatorConfig=p,s.settings.appVerificationDisabledForTesting=!0,Ss(a)?(ju(`${r}//${a}${u}`),zu("Auth",!0)):um()}function yd(n){const e=n.indexOf(":");return e<0?"":n.substr(0,e+1)}function cm(n){const e=yd(n),t=/(\/\/)?([^?#/]+)/.exec(n.substr(e.length));if(!t)return{host:"",port:null};const s=t[2].split("@").pop()||"",i=/^(\[[^\]]+\])(:|$)/.exec(s);if(i){const r=i[1];return{host:r,port:vc(s.substr(r.length+1))}}else{const[r,a]=s.split(":");return{host:r,port:vc(a)}}}function vc(n){if(!n)return null;const e=Number(n);return isNaN(e)?null:e}function um(){function n(){const e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",n):n())}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ea{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return tn("not implemented")}_getIdTokenResponse(e){return tn("not implemented")}_linkToIdToken(e,t){return tn("not implemented")}_getReauthenticationResolver(e){return tn("not implemented")}}async function dm(n,e){return Fn(n,"POST","/v1/accounts:signUp",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function hm(n,e){return bi(n,"POST","/v1/accounts:signInWithPassword",xn(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function fm(n,e){return bi(n,"POST","/v1/accounts:signInWithEmailLink",xn(n,e))}async function pm(n,e){return bi(n,"POST","/v1/accounts:signInWithEmailLink",xn(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class di extends Ea{constructor(e,t,s,i=null){super("password",s),this._email=e,this._password=t,this._tenantId=i}static _fromEmailAndPassword(e,t){return new di(e,t,"password")}static _fromEmailAndCode(e,t,s=null){return new di(e,t,"emailLink",s)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e;if(t?.email&&t?.password){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":const t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return zo(e,t,"signInWithPassword",hm);case"emailLink":return fm(e,{email:this._email,oobCode:this._password});default:Lt(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":const s={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return zo(e,s,"signUpPassword",dm);case"emailLink":return pm(e,{idToken:t,email:this._email,oobCode:this._password});default:Lt(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Es(n,e){return bi(n,"POST","/v1/accounts:signInWithIdp",xn(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const gm="http://localhost";class Zn extends Ea{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const t=new Zn(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):Lt("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e,{providerId:s,signInMethod:i}=t,r=ma(t,["providerId","signInMethod"]);if(!s||!i)return null;const a=new Zn(s,i);return a.idToken=r.idToken||void 0,a.accessToken=r.accessToken||void 0,a.secret=r.secret,a.nonce=r.nonce,a.pendingToken=r.pendingToken||null,a}_getIdTokenResponse(e){const t=this.buildRequest();return Es(e,t)}_linkToIdToken(e,t){const s=this.buildRequest();return s.idToken=t,Es(e,s)}_getReauthenticationResolver(e){const t=this.buildRequest();return t.autoCreate=!1,Es(e,t)}buildRequest(){const e={requestUri:gm,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=Ii(t)}return e}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function mm(n){switch(n){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function ym(n){const e=Qs(Xs(n)).link,t=e?Qs(Xs(e)).deep_link_id:null,s=Qs(Xs(n)).deep_link_id;return(s?Qs(Xs(s)).link:null)||s||t||e||n}class ba{constructor(e){var t,s,i,r,a,l;const u=Qs(Xs(e)),f=(t=u.apiKey)!==null&&t!==void 0?t:null,p=(s=u.oobCode)!==null&&s!==void 0?s:null,m=mm((i=u.mode)!==null&&i!==void 0?i:null);K(f&&p&&m,"argument-error"),this.apiKey=f,this.operation=m,this.code=p,this.continueUrl=(r=u.continueUrl)!==null&&r!==void 0?r:null,this.languageCode=(a=u.lang)!==null&&a!==void 0?a:null,this.tenantId=(l=u.tenantId)!==null&&l!==void 0?l:null}static parseLink(e){const t=ym(e);try{return new ba(t)}catch{return null}}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ds{constructor(){this.providerId=Ds.PROVIDER_ID}static credential(e,t){return di._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){const s=ba.parseLink(t);return K(s,"argument-error"),di._fromEmailAndCode(e,s.code,s.tenantId)}}Ds.PROVIDER_ID="password";Ds.EMAIL_PASSWORD_SIGN_IN_METHOD="password";Ds.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _d{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wi extends _d{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _n extends wi{constructor(){super("facebook.com")}static credential(e){return Zn._fromParams({providerId:_n.PROVIDER_ID,signInMethod:_n.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return _n.credentialFromTaggedObject(e)}static credentialFromError(e){return _n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return _n.credential(e.oauthAccessToken)}catch{return null}}}_n.FACEBOOK_SIGN_IN_METHOD="facebook.com";_n.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vn extends wi{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return Zn._fromParams({providerId:vn.PROVIDER_ID,signInMethod:vn.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return vn.credentialFromTaggedObject(e)}static credentialFromError(e){return vn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:t,oauthAccessToken:s}=e;if(!t&&!s)return null;try{return vn.credential(t,s)}catch{return null}}}vn.GOOGLE_SIGN_IN_METHOD="google.com";vn.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class In extends wi{constructor(){super("github.com")}static credential(e){return Zn._fromParams({providerId:In.PROVIDER_ID,signInMethod:In.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return In.credentialFromTaggedObject(e)}static credentialFromError(e){return In.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return In.credential(e.oauthAccessToken)}catch{return null}}}In.GITHUB_SIGN_IN_METHOD="github.com";In.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class En extends wi{constructor(){super("twitter.com")}static credential(e,t){return Zn._fromParams({providerId:En.PROVIDER_ID,signInMethod:En.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return En.credentialFromTaggedObject(e)}static credentialFromError(e){return En.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:t,oauthTokenSecret:s}=e;if(!t||!s)return null;try{return En.credential(t,s)}catch{return null}}}En.TWITTER_SIGN_IN_METHOD="twitter.com";En.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function _m(n,e){return bi(n,"POST","/v1/accounts:signUp",xn(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class es{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,s,i=!1){const r=await Vt._fromIdTokenResponse(e,s,i),a=Ic(s);return new es({user:r,providerId:a,_tokenResponse:s,operationType:t})}static async _forOperation(e,t,s){await e._updateTokensIfNecessary(s,!0);const i=Ic(s);return new es({user:e,providerId:i,_tokenResponse:s,operationType:t})}}function Ic(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wr extends un{constructor(e,t,s,i){var r;super(t.code,t.message),this.operationType=s,this.user=i,Object.setPrototypeOf(this,wr.prototype),this.customData={appName:e.name,tenantId:(r=e.tenantId)!==null&&r!==void 0?r:void 0,_serverResponse:t.customData._serverResponse,operationType:s}}static _fromErrorAndOperation(e,t,s,i){return new wr(e,t,s,i)}}function vd(n,e,t,s){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(r=>{throw r.code==="auth/multi-factor-auth-required"?wr._fromErrorAndOperation(n,r,e,s):r})}async function vm(n,e,t=!1){const s=await ui(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return es._forOperation(n,"link",s)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Im(n,e,t=!1){const{auth:s}=n;if(Ct(s.app))return Promise.reject(sn(s));const i="reauthenticate";try{const r=await ui(n,vd(s,i,e,n),t);K(r.idToken,s,"internal-error");const a=va(r.idToken);K(a,s,"internal-error");const{sub:l}=a;return K(n.uid===l,s,"user-mismatch"),es._forOperation(n,i,r)}catch(r){throw r?.code==="auth/user-not-found"&&Lt(s,"user-mismatch"),r}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Id(n,e,t=!1){if(Ct(n.app))return Promise.reject(sn(n));const s="signIn",i=await vd(n,s,e),r=await es._fromIdTokenResponse(n,s,i);return t||await n._updateCurrentUser(r.user),r}async function Em(n,e){return Id(ss(n),e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ed(n){const e=ss(n);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}async function Ec(n,e,t){if(Ct(n.app))return Promise.reject(sn(n));const s=ss(n),a=await zo(s,{returnSecureToken:!0,email:e,password:t,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",_m).catch(u=>{throw u.code==="auth/password-does-not-meet-requirements"&&Ed(n),u}),l=await es._fromIdTokenResponse(s,"signIn",a);return await s._updateCurrentUser(l.user),l}function bc(n,e,t){return Ct(n.app)?Promise.reject(sn(n)):Em(De(n),Ds.credential(e,t)).catch(async s=>{throw s.code==="auth/password-does-not-meet-requirements"&&Ed(n),s})}function bm(n,e,t,s){return De(n).onIdTokenChanged(e,t,s)}function wm(n,e,t){return De(n).beforeAuthStateChanged(e,t)}function Tm(n,e,t,s){return De(n).onAuthStateChanged(e,t,s)}function Zi(n){return De(n).signOut()}const Tr="__sak";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bd{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(Tr,"1"),this.storage.removeItem(Tr),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){const t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Am=1e3,Nm=10;class wd extends bd{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=fd(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const t of Object.keys(this.listeners)){const s=this.storage.getItem(t),i=this.localCache[t];s!==i&&e(t,i,s)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((a,l,u)=>{this.notifyListeners(a,u)});return}const s=e.key;t?this.detachListener():this.stopPolling();const i=()=>{const a=this.storage.getItem(s);!t&&this.localCache[s]===a||this.notifyListeners(s,a)},r=this.storage.getItem(s);Hg()&&r!==e.newValue&&e.newValue!==e.oldValue?setTimeout(i,Nm):i()}notifyListeners(e,t){this.localCache[e]=t;const s=this.listeners[e];if(s)for(const i of Array.from(s))i(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,s)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:s}),!0)})},Am)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){const t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}}wd.type="LOCAL";const Cm=wd;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Td extends bd{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}}Td.type="SESSION";const Ad=Td;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Rm(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ur{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const t=this.receivers.find(i=>i.isListeningto(e));if(t)return t;const s=new Ur(e);return this.receivers.push(s),s}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const t=e,{eventId:s,eventType:i,data:r}=t.data,a=this.handlersMap[i];if(!a?.size)return;t.ports[0].postMessage({status:"ack",eventId:s,eventType:i});const l=Array.from(a).map(async f=>f(t.origin,r)),u=await Rm(l);t.ports[0].postMessage({status:"done",eventId:s,eventType:i,response:u})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}Ur.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function wa(n="",e=10){let t="";for(let s=0;s<e;s++)t+=Math.floor(Math.random()*10);return n+t}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Sm{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,s=50){const i=typeof MessageChannel<"u"?new MessageChannel:null;if(!i)throw new Error("connection_unavailable");let r,a;return new Promise((l,u)=>{const f=wa("",20);i.port1.start();const p=setTimeout(()=>{u(new Error("unsupported_event"))},s);a={messageChannel:i,onMessage(m){const _=m;if(_.data.eventId===f)switch(_.data.status){case"ack":clearTimeout(p),r=setTimeout(()=>{u(new Error("timeout"))},3e3);break;case"done":clearTimeout(r),l(_.data.response);break;default:clearTimeout(p),clearTimeout(r),u(new Error("invalid_response"));break}}},this.handlers.add(a),i.port1.addEventListener("message",a.onMessage),this.target.postMessage({eventType:e,eventId:f,data:t},[i.port2])}).finally(()=>{a&&this.removeMessageHandler(a)})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function jt(){return window}function Pm(n){jt().location.href=n}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Nd(){return typeof jt().WorkerGlobalScope<"u"&&typeof jt().importScripts=="function"}async function Dm(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function km(){var n;return((n=navigator?.serviceWorker)===null||n===void 0?void 0:n.controller)||null}function Om(){return Nd()?self:null}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Cd="firebaseLocalStorageDb",Vm=1,Ar="firebaseLocalStorage",Rd="fbase_key";class Ti{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}}function $r(n,e){return n.transaction([Ar],e?"readwrite":"readonly").objectStore(Ar)}function Lm(){const n=indexedDB.deleteDatabase(Cd);return new Ti(n).toPromise()}function Ho(){const n=indexedDB.open(Cd,Vm);return new Promise((e,t)=>{n.addEventListener("error",()=>{t(n.error)}),n.addEventListener("upgradeneeded",()=>{const s=n.result;try{s.createObjectStore(Ar,{keyPath:Rd})}catch(i){t(i)}}),n.addEventListener("success",async()=>{const s=n.result;s.objectStoreNames.contains(Ar)?e(s):(s.close(),await Lm(),e(await Ho()))})})}async function wc(n,e,t){const s=$r(n,!0).put({[Rd]:e,value:t});return new Ti(s).toPromise()}async function xm(n,e){const t=$r(n,!1).get(e),s=await new Ti(t).toPromise();return s===void 0?null:s.value}function Tc(n,e){const t=$r(n,!0).delete(e);return new Ti(t).toPromise()}const Fm=800,Mm=3;class Sd{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await Ho(),this.db)}async _withRetries(e){let t=0;for(;;)try{const s=await this._openDb();return await e(s)}catch(s){if(t++>Mm)throw s;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return Nd()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Ur._getInstance(Om()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){var e,t;if(this.activeServiceWorker=await Dm(),!this.activeServiceWorker)return;this.sender=new Sm(this.activeServiceWorker);const s=await this.sender._send("ping",{},800);s&&!((e=s[0])===null||e===void 0)&&e.fulfilled&&!((t=s[0])===null||t===void 0)&&t.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||km()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await Ho();return await wc(e,Tr,"1"),await Tc(e,Tr),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(s=>wc(s,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){const t=await this._withRetries(s=>xm(s,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>Tc(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(i=>{const r=$r(i,!1).getAll();return new Ti(r).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const t=[],s=new Set;if(e.length!==0)for(const{fbase_key:i,value:r}of e)s.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(r)&&(this.notifyListeners(i,r),t.push(i));for(const i of Object.keys(this.localCache))this.localCache[i]&&!s.has(i)&&(this.notifyListeners(i,null),t.push(i));return t}notifyListeners(e,t){this.localCache[e]=t;const s=this.listeners[e];if(s)for(const i of Array.from(s))i(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),Fm)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}Sd.type="LOCAL";const Bm=Sd;new Ei(3e4,6e4);/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function qm(n,e){return e?nn(e):(K(n._popupRedirectResolver,n,"argument-error"),n._popupRedirectResolver)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ta extends Ea{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return Es(e,this._buildIdpRequest())}_linkToIdToken(e,t){return Es(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return Es(e,this._buildIdpRequest())}_buildIdpRequest(e){const t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}}function Um(n){return Id(n.auth,new Ta(n),n.bypassAuthState)}function $m(n){const{auth:e,user:t}=n;return K(t,e,"internal-error"),Im(t,new Ta(n),n.bypassAuthState)}async function Gm(n){const{auth:e,user:t}=n;return K(t,e,"internal-error"),vm(t,new Ta(n),n.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Pd{constructor(e,t,s,i,r=!1){this.auth=e,this.resolver=s,this.user=i,this.bypassAuthState=r,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(s){this.reject(s)}})}async onAuthEvent(e){const{urlResponse:t,sessionId:s,postBody:i,tenantId:r,error:a,type:l}=e;if(a){this.reject(a);return}const u={auth:this.auth,requestUri:t,sessionId:s,tenantId:r||void 0,postBody:i||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(l)(u))}catch(f){this.reject(f)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return Um;case"linkViaPopup":case"linkViaRedirect":return Gm;case"reauthViaPopup":case"reauthViaRedirect":return $m;default:Lt(this.auth,"internal-error")}}resolve(e){an(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){an(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const jm=new Ei(2e3,1e4);class _s extends Pd{constructor(e,t,s,i,r){super(e,t,i,r),this.provider=s,this.authWindow=null,this.pollId=null,_s.currentPopupAction&&_s.currentPopupAction.cancel(),_s.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return K(e,this.auth,"internal-error"),e}async onExecution(){an(this.filter.length===1,"Popup operations only handle one event");const e=wa();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(Gt(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject(Gt(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,_s.currentPopupAction=null}pollUserCancellation(){const e=()=>{var t,s;if(!((s=(t=this.authWindow)===null||t===void 0?void 0:t.window)===null||s===void 0)&&s.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(Gt(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,jm.get())};e()}}_s.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const zm="pendingRedirect",ur=new Map;class Hm extends Pd{constructor(e,t,s=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,s),this.eventId=null}async execute(){let e=ur.get(this.auth._key());if(!e){try{const s=await Wm(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(s)}catch(t){e=()=>Promise.reject(t)}ur.set(this.auth._key(),e)}return this.bypassAuthState||ur.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function Wm(n,e){const t=Qm(e),s=Km(n);if(!await s._isAvailable())return!1;const i=await s._get(t)==="true";return await s._remove(t),i}function Ym(n,e){ur.set(n._key(),e)}function Km(n){return nn(n._redirectPersistence)}function Qm(n){return cr(zm,n.config.apiKey,n.name)}async function Xm(n,e,t=!1){if(Ct(n.app))return Promise.reject(sn(n));const s=ss(n),i=qm(s,e),a=await new Hm(s,i,t).execute();return a&&!t&&(delete a.user._redirectEventId,await s._persistUserIfCurrent(a.user),await s._setRedirectUser(null,e)),a}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Jm=600*1e3;class Zm{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(s=>{this.isEventForConsumer(e,s)&&(t=!0,this.sendToConsumer(e,s),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!ey(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){var s;if(e.error&&!Dd(e)){const i=((s=e.error.code)===null||s===void 0?void 0:s.split("auth/")[1])||"internal-error";t.onError(Gt(this.auth,i))}else t.onAuthEvent(e)}isEventForConsumer(e,t){const s=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&s}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=Jm&&this.cachedEventUids.clear(),this.cachedEventUids.has(Ac(e))}saveEventToCache(e){this.cachedEventUids.add(Ac(e)),this.lastProcessedEventTime=Date.now()}}function Ac(n){return[n.type,n.eventId,n.sessionId,n.tenantId].filter(e=>e).join("-")}function Dd({type:n,error:e}){return n==="unknown"&&e?.code==="auth/no-auth-event"}function ey(n){switch(n.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return Dd(n);default:return!1}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ty(n,e={}){return Fn(n,"GET","/v1/projects",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ny=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,sy=/^https?/;async function iy(n){if(n.config.emulator)return;const{authorizedDomains:e}=await ty(n);for(const t of e)try{if(ry(t))return}catch{}Lt(n,"unauthorized-domain")}function ry(n){const e=Go(),{protocol:t,hostname:s}=new URL(e);if(n.startsWith("chrome-extension://")){const a=new URL(n);return a.hostname===""&&s===""?t==="chrome-extension:"&&n.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&a.hostname===s}if(!sy.test(t))return!1;if(ny.test(n))return s===n;const i=n.replace(/\./g,"\\.");return new RegExp("^(.+\\."+i+"|"+i+")$","i").test(s)}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const oy=new Ei(3e4,6e4);function Nc(){const n=jt().___jsl;if(n?.H){for(const e of Object.keys(n.H))if(n.H[e].r=n.H[e].r||[],n.H[e].L=n.H[e].L||[],n.H[e].r=[...n.H[e].L],n.CP)for(let t=0;t<n.CP.length;t++)n.CP[t]=null}}function ay(n){return new Promise((e,t)=>{var s,i,r;function a(){Nc(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{Nc(),t(Gt(n,"network-request-failed"))},timeout:oy.get()})}if(!((i=(s=jt().gapi)===null||s===void 0?void 0:s.iframes)===null||i===void 0)&&i.Iframe)e(gapi.iframes.getContext());else if(!((r=jt().gapi)===null||r===void 0)&&r.load)a();else{const l=tm("iframefcb");return jt()[l]=()=>{gapi.load?a():t(Gt(n,"network-request-failed"))},gd(`${em()}?onload=${l}`).catch(u=>t(u))}}).catch(e=>{throw dr=null,e})}let dr=null;function ly(n){return dr=dr||ay(n),dr}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const cy=new Ei(5e3,15e3),uy="__/auth/iframe",dy="emulator/auth/iframe",hy={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},fy=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function py(n){const e=n.config;K(e.authDomain,n,"auth-domain-config-required");const t=e.emulator?_a(e,dy):`https://${n.config.authDomain}/${uy}`,s={apiKey:e.apiKey,appName:n.name,v:Ps},i=fy.get(n.config.apiHost);i&&(s.eid=i);const r=n._getFrameworks();return r.length&&(s.fw=r.join(",")),`${t}?${Ii(s).slice(1)}`}async function gy(n){const e=await ly(n),t=jt().gapi;return K(t,n,"internal-error"),e.open({where:document.body,url:py(n),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:hy,dontclear:!0},s=>new Promise(async(i,r)=>{await s.restyle({setHideOnLeave:!1});const a=Gt(n,"network-request-failed"),l=jt().setTimeout(()=>{r(a)},cy.get());function u(){jt().clearTimeout(l),i(s)}s.ping(u).then(u,()=>{r(a)})}))}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const my={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},yy=500,_y=600,vy="_blank",Iy="http://localhost";class Cc{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function Ey(n,e,t,s=yy,i=_y){const r=Math.max((window.screen.availHeight-i)/2,0).toString(),a=Math.max((window.screen.availWidth-s)/2,0).toString();let l="";const u=Object.assign(Object.assign({},my),{width:s.toString(),height:i.toString(),top:r,left:a}),f=ot().toLowerCase();t&&(l=ld(f)?vy:t),od(f)&&(e=e||Iy,u.scrollbars="yes");const p=Object.entries(u).reduce((_,[A,R])=>`${_}${A}=${R},`,"");if(zg(f)&&l!=="_self")return by(e||"",l),new Cc(null);const m=window.open(e||"",l,p);K(m,n,"popup-blocked");try{m.focus()}catch{}return new Cc(m)}function by(n,e){const t=document.createElement("a");t.href=n,t.target=e;const s=document.createEvent("MouseEvent");s.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(s)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const wy="__/auth/handler",Ty="emulator/auth/handler",Ay=encodeURIComponent("fac");async function Rc(n,e,t,s,i,r){K(n.config.authDomain,n,"auth-domain-config-required"),K(n.config.apiKey,n,"invalid-api-key");const a={apiKey:n.config.apiKey,appName:n.name,authType:t,redirectUrl:s,v:Ps,eventId:i};if(e instanceof _d){e.setDefaultLanguage(n.languageCode),a.providerId=e.providerId||"",dp(e.getCustomParameters())||(a.customParameters=JSON.stringify(e.getCustomParameters()));for(const[p,m]of Object.entries({}))a[p]=m}if(e instanceof wi){const p=e.getScopes().filter(m=>m!=="");p.length>0&&(a.scopes=p.join(","))}n.tenantId&&(a.tid=n.tenantId);const l=a;for(const p of Object.keys(l))l[p]===void 0&&delete l[p];const u=await n._getAppCheckToken(),f=u?`#${Ay}=${encodeURIComponent(u)}`:"";return`${Ny(n)}?${Ii(l).slice(1)}${f}`}function Ny({config:n}){return n.emulator?_a(n,Ty):`https://${n.authDomain}/${wy}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const To="webStorageSupport";class Cy{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=Ad,this._completeRedirectFn=Xm,this._overrideRedirectResult=Ym}async _openPopup(e,t,s,i){var r;an((r=this.eventManagers[e._key()])===null||r===void 0?void 0:r.manager,"_initialize() not called before _openPopup()");const a=await Rc(e,t,s,Go(),i);return Ey(e,a,wa())}async _openRedirect(e,t,s,i){await this._originValidation(e);const r=await Rc(e,t,s,Go(),i);return Pm(r),new Promise(()=>{})}_initialize(e){const t=e._key();if(this.eventManagers[t]){const{manager:i,promise:r}=this.eventManagers[t];return i?Promise.resolve(i):(an(r,"If manager is not set, promise should be"),r)}const s=this.initAndGetManager(e);return this.eventManagers[t]={promise:s},s.catch(()=>{delete this.eventManagers[t]}),s}async initAndGetManager(e){const t=await gy(e),s=new Zm(e);return t.register("authEvent",i=>(K(i?.authEvent,e,"invalid-auth-event"),{status:s.onEvent(i.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:s},this.iframes[e._key()]=t,s}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(To,{type:To},i=>{var r;const a=(r=i?.[0])===null||r===void 0?void 0:r[To];a!==void 0&&t(!!a),Lt(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=iy(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return fd()||ad()||Ia()}}const Ry=Cy;var Sc="@firebase/auth",Pc="1.10.8";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Sy{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const t=this.auth.onIdTokenChanged(s=>{e(s?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){K(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Py(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function Dy(n){ws(new Jn("auth",(e,{options:t})=>{const s=e.getProvider("app").getImmediate(),i=e.getProvider("heartbeat"),r=e.getProvider("app-check-internal"),{apiKey:a,authDomain:l}=s.options;K(a&&!a.includes(":"),"invalid-api-key",{appName:s.name});const u={apiKey:a,authDomain:l,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:pd(n)},f=new Xg(s,i,r,u);return am(f,t),f},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,s)=>{e.getProvider("auth-internal").initialize()})),ws(new Jn("auth-internal",e=>{const t=ss(e.getProvider("auth").getImmediate());return(s=>new Sy(s))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),Nn(Sc,Pc,Py(n)),Nn(Sc,Pc,"esm2017")}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ky=300,Oy=Gu("authIdTokenMaxAge")||ky;let Dc=null;const Vy=n=>async e=>{const t=e&&await e.getIdTokenResult(),s=t&&(new Date().getTime()-Date.parse(t.issuedAtTime))/1e3;if(s&&s>Oy)return;const i=t?.token;Dc!==i&&(Dc=i,await fetch(n,{method:i?"POST":"DELETE",headers:i?{Authorization:`Bearer ${i}`}:{}}))};function Ly(n=Ku()){const e=ga(n,"auth");if(e.isInitialized())return e.getImmediate();const t=om(n,{popupRedirectResolver:Ry,persistence:[Bm,Cm,Ad]}),s=Gu("authTokenSyncURL");if(s&&typeof isSecureContext=="boolean"&&isSecureContext){const r=new URL(s,location.origin);if(location.origin===r.origin){const a=Vy(r.toString());wm(t,a,()=>a(t.currentUser)),bm(t,l=>a(l))}}const i=Uu("auth");return i&&lm(t,`http://${i}`),t}function xy(){var n,e;return(e=(n=document.getElementsByTagName("head"))===null||n===void 0?void 0:n[0])!==null&&e!==void 0?e:document}Jg({loadJS(n){return new Promise((e,t)=>{const s=document.createElement("script");s.setAttribute("src",n),s.onload=e,s.onerror=i=>{const r=Gt("internal-error");r.customData=i,t(r)},s.type="text/javascript",s.charset="UTF-8",xy().appendChild(s)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});Dy("Browser");var kc=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Cn,kd;(function(){var n;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(b,y){function v(){}v.prototype=y.prototype,b.D=y.prototype,b.prototype=new v,b.prototype.constructor=b,b.C=function(E,w,T){for(var I=Array(arguments.length-2),ke=2;ke<arguments.length;ke++)I[ke-2]=arguments[ke];return y.prototype[w].apply(E,I)}}function t(){this.blockSize=-1}function s(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}e(s,t),s.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function i(b,y,v){v||(v=0);var E=Array(16);if(typeof y=="string")for(var w=0;16>w;++w)E[w]=y.charCodeAt(v++)|y.charCodeAt(v++)<<8|y.charCodeAt(v++)<<16|y.charCodeAt(v++)<<24;else for(w=0;16>w;++w)E[w]=y[v++]|y[v++]<<8|y[v++]<<16|y[v++]<<24;y=b.g[0],v=b.g[1],w=b.g[2];var T=b.g[3],I=y+(T^v&(w^T))+E[0]+3614090360&4294967295;y=v+(I<<7&4294967295|I>>>25),I=T+(w^y&(v^w))+E[1]+3905402710&4294967295,T=y+(I<<12&4294967295|I>>>20),I=w+(v^T&(y^v))+E[2]+606105819&4294967295,w=T+(I<<17&4294967295|I>>>15),I=v+(y^w&(T^y))+E[3]+3250441966&4294967295,v=w+(I<<22&4294967295|I>>>10),I=y+(T^v&(w^T))+E[4]+4118548399&4294967295,y=v+(I<<7&4294967295|I>>>25),I=T+(w^y&(v^w))+E[5]+1200080426&4294967295,T=y+(I<<12&4294967295|I>>>20),I=w+(v^T&(y^v))+E[6]+2821735955&4294967295,w=T+(I<<17&4294967295|I>>>15),I=v+(y^w&(T^y))+E[7]+4249261313&4294967295,v=w+(I<<22&4294967295|I>>>10),I=y+(T^v&(w^T))+E[8]+1770035416&4294967295,y=v+(I<<7&4294967295|I>>>25),I=T+(w^y&(v^w))+E[9]+2336552879&4294967295,T=y+(I<<12&4294967295|I>>>20),I=w+(v^T&(y^v))+E[10]+4294925233&4294967295,w=T+(I<<17&4294967295|I>>>15),I=v+(y^w&(T^y))+E[11]+2304563134&4294967295,v=w+(I<<22&4294967295|I>>>10),I=y+(T^v&(w^T))+E[12]+1804603682&4294967295,y=v+(I<<7&4294967295|I>>>25),I=T+(w^y&(v^w))+E[13]+4254626195&4294967295,T=y+(I<<12&4294967295|I>>>20),I=w+(v^T&(y^v))+E[14]+2792965006&4294967295,w=T+(I<<17&4294967295|I>>>15),I=v+(y^w&(T^y))+E[15]+1236535329&4294967295,v=w+(I<<22&4294967295|I>>>10),I=y+(w^T&(v^w))+E[1]+4129170786&4294967295,y=v+(I<<5&4294967295|I>>>27),I=T+(v^w&(y^v))+E[6]+3225465664&4294967295,T=y+(I<<9&4294967295|I>>>23),I=w+(y^v&(T^y))+E[11]+643717713&4294967295,w=T+(I<<14&4294967295|I>>>18),I=v+(T^y&(w^T))+E[0]+3921069994&4294967295,v=w+(I<<20&4294967295|I>>>12),I=y+(w^T&(v^w))+E[5]+3593408605&4294967295,y=v+(I<<5&4294967295|I>>>27),I=T+(v^w&(y^v))+E[10]+38016083&4294967295,T=y+(I<<9&4294967295|I>>>23),I=w+(y^v&(T^y))+E[15]+3634488961&4294967295,w=T+(I<<14&4294967295|I>>>18),I=v+(T^y&(w^T))+E[4]+3889429448&4294967295,v=w+(I<<20&4294967295|I>>>12),I=y+(w^T&(v^w))+E[9]+568446438&4294967295,y=v+(I<<5&4294967295|I>>>27),I=T+(v^w&(y^v))+E[14]+3275163606&4294967295,T=y+(I<<9&4294967295|I>>>23),I=w+(y^v&(T^y))+E[3]+4107603335&4294967295,w=T+(I<<14&4294967295|I>>>18),I=v+(T^y&(w^T))+E[8]+1163531501&4294967295,v=w+(I<<20&4294967295|I>>>12),I=y+(w^T&(v^w))+E[13]+2850285829&4294967295,y=v+(I<<5&4294967295|I>>>27),I=T+(v^w&(y^v))+E[2]+4243563512&4294967295,T=y+(I<<9&4294967295|I>>>23),I=w+(y^v&(T^y))+E[7]+1735328473&4294967295,w=T+(I<<14&4294967295|I>>>18),I=v+(T^y&(w^T))+E[12]+2368359562&4294967295,v=w+(I<<20&4294967295|I>>>12),I=y+(v^w^T)+E[5]+4294588738&4294967295,y=v+(I<<4&4294967295|I>>>28),I=T+(y^v^w)+E[8]+2272392833&4294967295,T=y+(I<<11&4294967295|I>>>21),I=w+(T^y^v)+E[11]+1839030562&4294967295,w=T+(I<<16&4294967295|I>>>16),I=v+(w^T^y)+E[14]+4259657740&4294967295,v=w+(I<<23&4294967295|I>>>9),I=y+(v^w^T)+E[1]+2763975236&4294967295,y=v+(I<<4&4294967295|I>>>28),I=T+(y^v^w)+E[4]+1272893353&4294967295,T=y+(I<<11&4294967295|I>>>21),I=w+(T^y^v)+E[7]+4139469664&4294967295,w=T+(I<<16&4294967295|I>>>16),I=v+(w^T^y)+E[10]+3200236656&4294967295,v=w+(I<<23&4294967295|I>>>9),I=y+(v^w^T)+E[13]+681279174&4294967295,y=v+(I<<4&4294967295|I>>>28),I=T+(y^v^w)+E[0]+3936430074&4294967295,T=y+(I<<11&4294967295|I>>>21),I=w+(T^y^v)+E[3]+3572445317&4294967295,w=T+(I<<16&4294967295|I>>>16),I=v+(w^T^y)+E[6]+76029189&4294967295,v=w+(I<<23&4294967295|I>>>9),I=y+(v^w^T)+E[9]+3654602809&4294967295,y=v+(I<<4&4294967295|I>>>28),I=T+(y^v^w)+E[12]+3873151461&4294967295,T=y+(I<<11&4294967295|I>>>21),I=w+(T^y^v)+E[15]+530742520&4294967295,w=T+(I<<16&4294967295|I>>>16),I=v+(w^T^y)+E[2]+3299628645&4294967295,v=w+(I<<23&4294967295|I>>>9),I=y+(w^(v|~T))+E[0]+4096336452&4294967295,y=v+(I<<6&4294967295|I>>>26),I=T+(v^(y|~w))+E[7]+1126891415&4294967295,T=y+(I<<10&4294967295|I>>>22),I=w+(y^(T|~v))+E[14]+2878612391&4294967295,w=T+(I<<15&4294967295|I>>>17),I=v+(T^(w|~y))+E[5]+4237533241&4294967295,v=w+(I<<21&4294967295|I>>>11),I=y+(w^(v|~T))+E[12]+1700485571&4294967295,y=v+(I<<6&4294967295|I>>>26),I=T+(v^(y|~w))+E[3]+2399980690&4294967295,T=y+(I<<10&4294967295|I>>>22),I=w+(y^(T|~v))+E[10]+4293915773&4294967295,w=T+(I<<15&4294967295|I>>>17),I=v+(T^(w|~y))+E[1]+2240044497&4294967295,v=w+(I<<21&4294967295|I>>>11),I=y+(w^(v|~T))+E[8]+1873313359&4294967295,y=v+(I<<6&4294967295|I>>>26),I=T+(v^(y|~w))+E[15]+4264355552&4294967295,T=y+(I<<10&4294967295|I>>>22),I=w+(y^(T|~v))+E[6]+2734768916&4294967295,w=T+(I<<15&4294967295|I>>>17),I=v+(T^(w|~y))+E[13]+1309151649&4294967295,v=w+(I<<21&4294967295|I>>>11),I=y+(w^(v|~T))+E[4]+4149444226&4294967295,y=v+(I<<6&4294967295|I>>>26),I=T+(v^(y|~w))+E[11]+3174756917&4294967295,T=y+(I<<10&4294967295|I>>>22),I=w+(y^(T|~v))+E[2]+718787259&4294967295,w=T+(I<<15&4294967295|I>>>17),I=v+(T^(w|~y))+E[9]+3951481745&4294967295,b.g[0]=b.g[0]+y&4294967295,b.g[1]=b.g[1]+(w+(I<<21&4294967295|I>>>11))&4294967295,b.g[2]=b.g[2]+w&4294967295,b.g[3]=b.g[3]+T&4294967295}s.prototype.u=function(b,y){y===void 0&&(y=b.length);for(var v=y-this.blockSize,E=this.B,w=this.h,T=0;T<y;){if(w==0)for(;T<=v;)i(this,b,T),T+=this.blockSize;if(typeof b=="string"){for(;T<y;)if(E[w++]=b.charCodeAt(T++),w==this.blockSize){i(this,E),w=0;break}}else for(;T<y;)if(E[w++]=b[T++],w==this.blockSize){i(this,E),w=0;break}}this.h=w,this.o+=y},s.prototype.v=function(){var b=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);b[0]=128;for(var y=1;y<b.length-8;++y)b[y]=0;var v=8*this.o;for(y=b.length-8;y<b.length;++y)b[y]=v&255,v/=256;for(this.u(b),b=Array(16),y=v=0;4>y;++y)for(var E=0;32>E;E+=8)b[v++]=this.g[y]>>>E&255;return b};function r(b,y){var v=l;return Object.prototype.hasOwnProperty.call(v,b)?v[b]:v[b]=y(b)}function a(b,y){this.h=y;for(var v=[],E=!0,w=b.length-1;0<=w;w--){var T=b[w]|0;E&&T==y||(v[w]=T,E=!1)}this.g=v}var l={};function u(b){return-128<=b&&128>b?r(b,function(y){return new a([y|0],0>y?-1:0)}):new a([b|0],0>b?-1:0)}function f(b){if(isNaN(b)||!isFinite(b))return m;if(0>b)return D(f(-b));for(var y=[],v=1,E=0;b>=v;E++)y[E]=b/v|0,v*=4294967296;return new a(y,0)}function p(b,y){if(b.length==0)throw Error("number format error: empty string");if(y=y||10,2>y||36<y)throw Error("radix out of range: "+y);if(b.charAt(0)=="-")return D(p(b.substring(1),y));if(0<=b.indexOf("-"))throw Error('number format error: interior "-" character');for(var v=f(Math.pow(y,8)),E=m,w=0;w<b.length;w+=8){var T=Math.min(8,b.length-w),I=parseInt(b.substring(w,w+T),y);8>T?(T=f(Math.pow(y,T)),E=E.j(T).add(f(I))):(E=E.j(v),E=E.add(f(I)))}return E}var m=u(0),_=u(1),A=u(16777216);n=a.prototype,n.m=function(){if(k(this))return-D(this).m();for(var b=0,y=1,v=0;v<this.g.length;v++){var E=this.i(v);b+=(0<=E?E:4294967296+E)*y,y*=4294967296}return b},n.toString=function(b){if(b=b||10,2>b||36<b)throw Error("radix out of range: "+b);if(R(this))return"0";if(k(this))return"-"+D(this).toString(b);for(var y=f(Math.pow(b,6)),v=this,E="";;){var w=W(v,y).g;v=F(v,w.j(y));var T=((0<v.g.length?v.g[0]:v.h)>>>0).toString(b);if(v=w,R(v))return T+E;for(;6>T.length;)T="0"+T;E=T+E}},n.i=function(b){return 0>b?0:b<this.g.length?this.g[b]:this.h};function R(b){if(b.h!=0)return!1;for(var y=0;y<b.g.length;y++)if(b.g[y]!=0)return!1;return!0}function k(b){return b.h==-1}n.l=function(b){return b=F(this,b),k(b)?-1:R(b)?0:1};function D(b){for(var y=b.g.length,v=[],E=0;E<y;E++)v[E]=~b.g[E];return new a(v,~b.h).add(_)}n.abs=function(){return k(this)?D(this):this},n.add=function(b){for(var y=Math.max(this.g.length,b.g.length),v=[],E=0,w=0;w<=y;w++){var T=E+(this.i(w)&65535)+(b.i(w)&65535),I=(T>>>16)+(this.i(w)>>>16)+(b.i(w)>>>16);E=I>>>16,T&=65535,I&=65535,v[w]=I<<16|T}return new a(v,v[v.length-1]&-2147483648?-1:0)};function F(b,y){return b.add(D(y))}n.j=function(b){if(R(this)||R(b))return m;if(k(this))return k(b)?D(this).j(D(b)):D(D(this).j(b));if(k(b))return D(this.j(D(b)));if(0>this.l(A)&&0>b.l(A))return f(this.m()*b.m());for(var y=this.g.length+b.g.length,v=[],E=0;E<2*y;E++)v[E]=0;for(E=0;E<this.g.length;E++)for(var w=0;w<b.g.length;w++){var T=this.i(E)>>>16,I=this.i(E)&65535,ke=b.i(w)>>>16,Me=b.i(w)&65535;v[2*E+2*w]+=I*Me,G(v,2*E+2*w),v[2*E+2*w+1]+=T*Me,G(v,2*E+2*w+1),v[2*E+2*w+1]+=I*ke,G(v,2*E+2*w+1),v[2*E+2*w+2]+=T*ke,G(v,2*E+2*w+2)}for(E=0;E<y;E++)v[E]=v[2*E+1]<<16|v[2*E];for(E=y;E<2*y;E++)v[E]=0;return new a(v,0)};function G(b,y){for(;(b[y]&65535)!=b[y];)b[y+1]+=b[y]>>>16,b[y]&=65535,y++}function z(b,y){this.g=b,this.h=y}function W(b,y){if(R(y))throw Error("division by zero");if(R(b))return new z(m,m);if(k(b))return y=W(D(b),y),new z(D(y.g),D(y.h));if(k(y))return y=W(b,D(y)),new z(D(y.g),y.h);if(30<b.g.length){if(k(b)||k(y))throw Error("slowDivide_ only works with positive integers.");for(var v=_,E=y;0>=E.l(b);)v=de(v),E=de(E);var w=Z(v,1),T=Z(E,1);for(E=Z(E,2),v=Z(v,2);!R(E);){var I=T.add(E);0>=I.l(b)&&(w=w.add(v),T=I),E=Z(E,1),v=Z(v,1)}return y=F(b,w.j(y)),new z(w,y)}for(w=m;0<=b.l(y);){for(v=Math.max(1,Math.floor(b.m()/y.m())),E=Math.ceil(Math.log(v)/Math.LN2),E=48>=E?1:Math.pow(2,E-48),T=f(v),I=T.j(y);k(I)||0<I.l(b);)v-=E,T=f(v),I=T.j(y);R(T)&&(T=_),w=w.add(T),b=F(b,I)}return new z(w,b)}n.A=function(b){return W(this,b).h},n.and=function(b){for(var y=Math.max(this.g.length,b.g.length),v=[],E=0;E<y;E++)v[E]=this.i(E)&b.i(E);return new a(v,this.h&b.h)},n.or=function(b){for(var y=Math.max(this.g.length,b.g.length),v=[],E=0;E<y;E++)v[E]=this.i(E)|b.i(E);return new a(v,this.h|b.h)},n.xor=function(b){for(var y=Math.max(this.g.length,b.g.length),v=[],E=0;E<y;E++)v[E]=this.i(E)^b.i(E);return new a(v,this.h^b.h)};function de(b){for(var y=b.g.length+1,v=[],E=0;E<y;E++)v[E]=b.i(E)<<1|b.i(E-1)>>>31;return new a(v,b.h)}function Z(b,y){var v=y>>5;y%=32;for(var E=b.g.length-v,w=[],T=0;T<E;T++)w[T]=0<y?b.i(T+v)>>>y|b.i(T+v+1)<<32-y:b.i(T+v);return new a(w,b.h)}s.prototype.digest=s.prototype.v,s.prototype.reset=s.prototype.s,s.prototype.update=s.prototype.u,kd=s,a.prototype.add=a.prototype.add,a.prototype.multiply=a.prototype.j,a.prototype.modulo=a.prototype.A,a.prototype.compare=a.prototype.l,a.prototype.toNumber=a.prototype.m,a.prototype.toString=a.prototype.toString,a.prototype.getBits=a.prototype.i,a.fromNumber=f,a.fromString=p,Cn=a}).apply(typeof kc<"u"?kc:typeof self<"u"?self:typeof window<"u"?window:{});var er=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Od,Js,Vd,hr,Wo,Ld,xd,Fd;(function(){var n,e=typeof Object.defineProperties=="function"?Object.defineProperty:function(o,c,h){return o==Array.prototype||o==Object.prototype||(o[c]=h.value),o};function t(o){o=[typeof globalThis=="object"&&globalThis,o,typeof window=="object"&&window,typeof self=="object"&&self,typeof er=="object"&&er];for(var c=0;c<o.length;++c){var h=o[c];if(h&&h.Math==Math)return h}throw Error("Cannot find global object")}var s=t(this);function i(o,c){if(c)e:{var h=s;o=o.split(".");for(var g=0;g<o.length-1;g++){var N=o[g];if(!(N in h))break e;h=h[N]}o=o[o.length-1],g=h[o],c=c(g),c!=g&&c!=null&&e(h,o,{configurable:!0,writable:!0,value:c})}}function r(o,c){o instanceof String&&(o+="");var h=0,g=!1,N={next:function(){if(!g&&h<o.length){var C=h++;return{value:c(C,o[C]),done:!1}}return g=!0,{done:!0,value:void 0}}};return N[Symbol.iterator]=function(){return N},N}i("Array.prototype.values",function(o){return o||function(){return r(this,function(c,h){return h})}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var a=a||{},l=this||self;function u(o){var c=typeof o;return c=c!="object"?c:o?Array.isArray(o)?"array":c:"null",c=="array"||c=="object"&&typeof o.length=="number"}function f(o){var c=typeof o;return c=="object"&&o!=null||c=="function"}function p(o,c,h){return o.call.apply(o.bind,arguments)}function m(o,c,h){if(!o)throw Error();if(2<arguments.length){var g=Array.prototype.slice.call(arguments,2);return function(){var N=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(N,g),o.apply(c,N)}}return function(){return o.apply(c,arguments)}}function _(o,c,h){return _=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?p:m,_.apply(null,arguments)}function A(o,c){var h=Array.prototype.slice.call(arguments,1);return function(){var g=h.slice();return g.push.apply(g,arguments),o.apply(this,g)}}function R(o,c){function h(){}h.prototype=c.prototype,o.aa=c.prototype,o.prototype=new h,o.prototype.constructor=o,o.Qb=function(g,N,C){for(var V=Array(arguments.length-2),_e=2;_e<arguments.length;_e++)V[_e-2]=arguments[_e];return c.prototype[N].apply(g,V)}}function k(o){const c=o.length;if(0<c){const h=Array(c);for(let g=0;g<c;g++)h[g]=o[g];return h}return[]}function D(o,c){for(let h=1;h<arguments.length;h++){const g=arguments[h];if(u(g)){const N=o.length||0,C=g.length||0;o.length=N+C;for(let V=0;V<C;V++)o[N+V]=g[V]}else o.push(g)}}class F{constructor(c,h){this.i=c,this.j=h,this.h=0,this.g=null}get(){let c;return 0<this.h?(this.h--,c=this.g,this.g=c.next,c.next=null):c=this.i(),c}}function G(o){return/^[\s\xa0]*$/.test(o)}function z(){var o=l.navigator;return o&&(o=o.userAgent)?o:""}function W(o){return W[" "](o),o}W[" "]=function(){};var de=z().indexOf("Gecko")!=-1&&!(z().toLowerCase().indexOf("webkit")!=-1&&z().indexOf("Edge")==-1)&&!(z().indexOf("Trident")!=-1||z().indexOf("MSIE")!=-1)&&z().indexOf("Edge")==-1;function Z(o,c,h){for(const g in o)c.call(h,o[g],g,o)}function b(o,c){for(const h in o)c.call(void 0,o[h],h,o)}function y(o){const c={};for(const h in o)c[h]=o[h];return c}const v="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function E(o,c){let h,g;for(let N=1;N<arguments.length;N++){g=arguments[N];for(h in g)o[h]=g[h];for(let C=0;C<v.length;C++)h=v[C],Object.prototype.hasOwnProperty.call(g,h)&&(o[h]=g[h])}}function w(o){var c=1;o=o.split(":");const h=[];for(;0<c&&o.length;)h.push(o.shift()),c--;return o.length&&h.push(o.join(":")),h}function T(o){l.setTimeout(()=>{throw o},0)}function I(){var o=Be;let c=null;return o.g&&(c=o.g,o.g=o.g.next,o.g||(o.h=null),c.next=null),c}class ke{constructor(){this.h=this.g=null}add(c,h){const g=Me.get();g.set(c,h),this.h?this.h.next=g:this.g=g,this.h=g}}var Me=new F(()=>new He,o=>o.reset());class He{constructor(){this.next=this.g=this.h=null}set(c,h){this.h=c,this.g=h,this.next=null}reset(){this.next=this.g=this.h=null}}let Ze,ce=!1,Be=new ke,St=()=>{const o=l.Promise.resolve(void 0);Ze=()=>{o.then(se)}};var se=()=>{for(var o;o=I();){try{o.h.call(o.g)}catch(h){T(h)}var c=Me;c.j(o),100>c.h&&(c.h++,o.next=c.g,c.g=o)}ce=!1};function ve(){this.s=this.s,this.C=this.C}ve.prototype.s=!1,ve.prototype.ma=function(){this.s||(this.s=!0,this.N())},ve.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function we(o,c){this.type=o,this.g=this.target=c,this.defaultPrevented=!1}we.prototype.h=function(){this.defaultPrevented=!0};var qn=(function(){if(!l.addEventListener||!Object.defineProperty)return!1;var o=!1,c=Object.defineProperty({},"passive",{get:function(){o=!0}});try{const h=()=>{};l.addEventListener("test",h,c),l.removeEventListener("test",h,c)}catch{}return o})();function dt(o,c){if(we.call(this,o?o.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,o){var h=this.type=o.type,g=o.changedTouches&&o.changedTouches.length?o.changedTouches[0]:null;if(this.target=o.target||o.srcElement,this.g=c,c=o.relatedTarget){if(de){e:{try{W(c.nodeName);var N=!0;break e}catch{}N=!1}N||(c=null)}}else h=="mouseover"?c=o.fromElement:h=="mouseout"&&(c=o.toElement);this.relatedTarget=c,g?(this.clientX=g.clientX!==void 0?g.clientX:g.pageX,this.clientY=g.clientY!==void 0?g.clientY:g.pageY,this.screenX=g.screenX||0,this.screenY=g.screenY||0):(this.clientX=o.clientX!==void 0?o.clientX:o.pageX,this.clientY=o.clientY!==void 0?o.clientY:o.pageY,this.screenX=o.screenX||0,this.screenY=o.screenY||0),this.button=o.button,this.key=o.key||"",this.ctrlKey=o.ctrlKey,this.altKey=o.altKey,this.shiftKey=o.shiftKey,this.metaKey=o.metaKey,this.pointerId=o.pointerId||0,this.pointerType=typeof o.pointerType=="string"?o.pointerType:Et[o.pointerType]||"",this.state=o.state,this.i=o,o.defaultPrevented&&dt.aa.h.call(this)}}R(dt,we);var Et={2:"touch",3:"pen",4:"mouse"};dt.prototype.h=function(){dt.aa.h.call(this);var o=this.i;o.preventDefault?o.preventDefault():o.returnValue=!1};var Oe="closure_listenable_"+(1e6*Math.random()|0),bt=0;function Ft(o,c,h,g,N){this.listener=o,this.proxy=null,this.src=c,this.type=h,this.capture=!!g,this.ha=N,this.key=++bt,this.da=this.fa=!1}function hn(o){o.da=!0,o.listener=null,o.proxy=null,o.src=null,o.ha=null}function yt(o){this.src=o,this.g={},this.h=0}yt.prototype.add=function(o,c,h,g,N){var C=o.toString();o=this.g[C],o||(o=this.g[C]=[],this.h++);var V=Pt(o,c,g,N);return-1<V?(c=o[V],h||(c.fa=!1)):(c=new Ft(c,this.src,C,!!g,N),c.fa=h,o.push(c)),c};function Xt(o,c){var h=c.type;if(h in o.g){var g=o.g[h],N=Array.prototype.indexOf.call(g,c,void 0),C;(C=0<=N)&&Array.prototype.splice.call(g,N,1),C&&(hn(c),o.g[h].length==0&&(delete o.g[h],o.h--))}}function Pt(o,c,h,g){for(var N=0;N<o.length;++N){var C=o[N];if(!C.da&&C.listener==c&&C.capture==!!h&&C.ha==g)return N}return-1}var Mt="closure_lm_"+(1e6*Math.random()|0),Dt={};function Bt(o,c,h,g,N){if(Array.isArray(c)){for(var C=0;C<c.length;C++)Bt(o,c[C],h,g,N);return null}return h=$(h),o&&o[Oe]?o.K(c,h,f(g)?!!g.capture:!1,N):x(o,c,h,!1,g,N)}function x(o,c,h,g,N,C){if(!c)throw Error("Invalid event type");var V=f(N)?!!N.capture:!!N,_e=Fs(o);if(_e||(o[Mt]=_e=new yt(o)),h=_e.add(c,h,g,V,C),h.proxy)return h;if(g=ie(),h.proxy=g,g.src=o,g.listener=h,o.addEventListener)qn||(N=V),N===void 0&&(N=!1),o.addEventListener(c.toString(),g,N);else if(o.attachEvent)o.attachEvent(wt(c.toString()),g);else if(o.addListener&&o.removeListener)o.addListener(g);else throw Error("addEventListener and attachEvent are unavailable.");return h}function ie(){function o(h){return c.call(o.src,o.listener,h)}const c=Ge;return o}function $e(o,c,h,g,N){if(Array.isArray(c))for(var C=0;C<c.length;C++)$e(o,c[C],h,g,N);else g=f(g)?!!g.capture:!!g,h=$(h),o&&o[Oe]?(o=o.i,c=String(c).toString(),c in o.g&&(C=o.g[c],h=Pt(C,h,g,N),-1<h&&(hn(C[h]),Array.prototype.splice.call(C,h,1),C.length==0&&(delete o.g[c],o.h--)))):o&&(o=Fs(o))&&(c=o.g[c.toString()],o=-1,c&&(o=Pt(c,h,g,N)),(h=-1<o?c[o]:null)&&fe(h))}function fe(o){if(typeof o!="number"&&o&&!o.da){var c=o.src;if(c&&c[Oe])Xt(c.i,o);else{var h=o.type,g=o.proxy;c.removeEventListener?c.removeEventListener(h,g,o.capture):c.detachEvent?c.detachEvent(wt(h),g):c.addListener&&c.removeListener&&c.removeListener(g),(h=Fs(c))?(Xt(h,o),h.h==0&&(h.src=null,c[Mt]=null)):hn(o)}}}function wt(o){return o in Dt?Dt[o]:Dt[o]="on"+o}function Ge(o,c){if(o.da)o=!0;else{c=new dt(c,this);var h=o.listener,g=o.ha||o.src;o.fa&&fe(o),o=h.call(g,c)}return o}function Fs(o){return o=o[Mt],o instanceof yt?o:null}var O="__closure_events_fn_"+(1e9*Math.random()>>>0);function $(o){return typeof o=="function"?o:(o[O]||(o[O]=function(c){return o.handleEvent(c)}),o[O])}function Y(){ve.call(this),this.i=new yt(this),this.M=this,this.F=null}R(Y,ve),Y.prototype[Oe]=!0,Y.prototype.removeEventListener=function(o,c,h,g){$e(this,o,c,h,g)};function H(o,c){var h,g=o.F;if(g)for(h=[];g;g=g.F)h.push(g);if(o=o.M,g=c.type||c,typeof c=="string")c=new we(c,o);else if(c instanceof we)c.target=c.target||o;else{var N=c;c=new we(g,o),E(c,N)}if(N=!0,h)for(var C=h.length-1;0<=C;C--){var V=c.g=h[C];N=U(V,g,!0,c)&&N}if(V=c.g=o,N=U(V,g,!0,c)&&N,N=U(V,g,!1,c)&&N,h)for(C=0;C<h.length;C++)V=c.g=h[C],N=U(V,g,!1,c)&&N}Y.prototype.N=function(){if(Y.aa.N.call(this),this.i){var o=this.i,c;for(c in o.g){for(var h=o.g[c],g=0;g<h.length;g++)hn(h[g]);delete o.g[c],o.h--}}this.F=null},Y.prototype.K=function(o,c,h,g){return this.i.add(String(o),c,!1,h,g)},Y.prototype.L=function(o,c,h,g){return this.i.add(String(o),c,!0,h,g)};function U(o,c,h,g){if(c=o.i.g[String(c)],!c)return!0;c=c.concat();for(var N=!0,C=0;C<c.length;++C){var V=c[C];if(V&&!V.da&&V.capture==h){var _e=V.listener,We=V.ha||V.src;V.fa&&Xt(o.i,V),N=_e.call(We,g)!==!1&&N}}return N&&!g.defaultPrevented}function ge(o,c,h){if(typeof o=="function")h&&(o=_(o,h));else if(o&&typeof o.handleEvent=="function")o=_(o.handleEvent,o);else throw Error("Invalid listener argument");return 2147483647<Number(c)?-1:l.setTimeout(o,c||0)}function ye(o){o.g=ge(()=>{o.g=null,o.i&&(o.i=!1,ye(o))},o.l);const c=o.h;o.h=null,o.m.apply(null,c)}class ne extends ve{constructor(c,h){super(),this.m=c,this.l=h,this.h=null,this.i=!1,this.g=null}j(c){this.h=arguments,this.g?this.i=!0:ye(this)}N(){super.N(),this.g&&(l.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function Ie(o){ve.call(this),this.h=o,this.g={}}R(Ie,ve);var ee=[];function pe(o){Z(o.g,function(c,h){this.g.hasOwnProperty(h)&&fe(c)},o),o.g={}}Ie.prototype.N=function(){Ie.aa.N.call(this),pe(this)},Ie.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var q=l.JSON.stringify,qe=l.JSON.parse,Tt=class{stringify(o){return l.JSON.stringify(o,void 0)}parse(o){return l.JSON.parse(o,void 0)}};function et(){}et.prototype.h=null;function qt(o){return o.h||(o.h=o.i())}function ht(){}var ae={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function ft(){we.call(this,"d")}R(ft,we);function Ve(){we.call(this,"c")}R(Ve,we);var at={},Li=null;function os(){return Li=Li||new Y}at.La="serverreachability";function xi(o){we.call(this,at.La,o)}R(xi,we);function Un(o){const c=os();H(c,new xi(c))}at.STAT_EVENT="statevent";function Fi(o,c){we.call(this,at.STAT_EVENT,o),this.stat=c}R(Fi,we);function Ce(o){const c=os();H(c,new Fi(c,o))}at.Ma="timingevent";function pl(o,c){we.call(this,at.Ma,o),this.size=c}R(pl,we);function Ms(o,c){if(typeof o!="function")throw Error("Fn must not be null and must be a function");return l.setTimeout(function(){o()},c)}function Bs(){this.g=!0}Bs.prototype.xa=function(){this.g=!1};function ff(o,c,h,g,N,C){o.info(function(){if(o.g)if(C)for(var V="",_e=C.split("&"),We=0;We<_e.length;We++){var ue=_e[We].split("=");if(1<ue.length){var tt=ue[0];ue=ue[1];var nt=tt.split("_");V=2<=nt.length&&nt[1]=="type"?V+(tt+"="+ue+"&"):V+(tt+"=redacted&")}}else V=null;else V=C;return"XMLHTTP REQ ("+g+") [attempt "+N+"]: "+c+`
`+h+`
`+V})}function pf(o,c,h,g,N,C,V){o.info(function(){return"XMLHTTP RESP ("+g+") [ attempt "+N+"]: "+c+`
`+h+`
`+C+" "+V})}function as(o,c,h,g){o.info(function(){return"XMLHTTP TEXT ("+c+"): "+mf(o,h)+(g?" "+g:"")})}function gf(o,c){o.info(function(){return"TIMEOUT: "+c})}Bs.prototype.info=function(){};function mf(o,c){if(!o.g)return c;if(!c)return null;try{var h=JSON.parse(c);if(h){for(o=0;o<h.length;o++)if(Array.isArray(h[o])){var g=h[o];if(!(2>g.length)){var N=g[1];if(Array.isArray(N)&&!(1>N.length)){var C=N[0];if(C!="noop"&&C!="stop"&&C!="close")for(var V=1;V<N.length;V++)N[V]=""}}}}return q(h)}catch{return c}}var Mi={NO_ERROR:0,gb:1,tb:2,sb:3,nb:4,rb:5,ub:6,Ia:7,TIMEOUT:8,xb:9},gl={lb:"complete",Hb:"success",Ja:"error",Ia:"abort",zb:"ready",Ab:"readystatechange",TIMEOUT:"timeout",vb:"incrementaldata",yb:"progress",ob:"downloadprogress",Pb:"uploadprogress"},ro;function Bi(){}R(Bi,et),Bi.prototype.g=function(){return new XMLHttpRequest},Bi.prototype.i=function(){return{}},ro=new Bi;function fn(o,c,h,g){this.j=o,this.i=c,this.l=h,this.R=g||1,this.U=new Ie(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new ml}function ml(){this.i=null,this.g="",this.h=!1}var yl={},oo={};function ao(o,c,h){o.L=1,o.v=Gi(Jt(c)),o.m=h,o.P=!0,_l(o,null)}function _l(o,c){o.F=Date.now(),qi(o),o.A=Jt(o.v);var h=o.A,g=o.R;Array.isArray(g)||(g=[String(g)]),kl(h.i,"t",g),o.C=0,h=o.j.J,o.h=new ml,o.g=Ql(o.j,h?c:null,!o.m),0<o.O&&(o.M=new ne(_(o.Y,o,o.g),o.O)),c=o.U,h=o.g,g=o.ca;var N="readystatechange";Array.isArray(N)||(N&&(ee[0]=N.toString()),N=ee);for(var C=0;C<N.length;C++){var V=Bt(h,N[C],g||c.handleEvent,!1,c.h||c);if(!V)break;c.g[V.key]=V}c=o.H?y(o.H):{},o.m?(o.u||(o.u="POST"),c["Content-Type"]="application/x-www-form-urlencoded",o.g.ea(o.A,o.u,o.m,c)):(o.u="GET",o.g.ea(o.A,o.u,null,c)),Un(),ff(o.i,o.u,o.A,o.l,o.R,o.m)}fn.prototype.ca=function(o){o=o.target;const c=this.M;c&&Zt(o)==3?c.j():this.Y(o)},fn.prototype.Y=function(o){try{if(o==this.g)e:{const nt=Zt(this.g);var c=this.g.Ba();const us=this.g.Z();if(!(3>nt)&&(nt!=3||this.g&&(this.h.h||this.g.oa()||Bl(this.g)))){this.J||nt!=4||c==7||(c==8||0>=us?Un(3):Un(2)),lo(this);var h=this.g.Z();this.X=h;t:if(vl(this)){var g=Bl(this.g);o="";var N=g.length,C=Zt(this.g)==4;if(!this.h.i){if(typeof TextDecoder>"u"){$n(this),qs(this);var V="";break t}this.h.i=new l.TextDecoder}for(c=0;c<N;c++)this.h.h=!0,o+=this.h.i.decode(g[c],{stream:!(C&&c==N-1)});g.length=0,this.h.g+=o,this.C=0,V=this.h.g}else V=this.g.oa();if(this.o=h==200,pf(this.i,this.u,this.A,this.l,this.R,nt,h),this.o){if(this.T&&!this.K){t:{if(this.g){var _e,We=this.g;if((_e=We.g?We.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!G(_e)){var ue=_e;break t}}ue=null}if(h=ue)as(this.i,this.l,h,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,co(this,h);else{this.o=!1,this.s=3,Ce(12),$n(this),qs(this);break e}}if(this.P){h=!0;let kt;for(;!this.J&&this.C<V.length;)if(kt=yf(this,V),kt==oo){nt==4&&(this.s=4,Ce(14),h=!1),as(this.i,this.l,null,"[Incomplete Response]");break}else if(kt==yl){this.s=4,Ce(15),as(this.i,this.l,V,"[Invalid Chunk]"),h=!1;break}else as(this.i,this.l,kt,null),co(this,kt);if(vl(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),nt!=4||V.length!=0||this.h.h||(this.s=1,Ce(16),h=!1),this.o=this.o&&h,!h)as(this.i,this.l,V,"[Invalid Chunked Response]"),$n(this),qs(this);else if(0<V.length&&!this.W){this.W=!0;var tt=this.j;tt.g==this&&tt.ba&&!tt.M&&(tt.j.info("Great, no buffering proxy detected. Bytes received: "+V.length),mo(tt),tt.M=!0,Ce(11))}}else as(this.i,this.l,V,null),co(this,V);nt==4&&$n(this),this.o&&!this.J&&(nt==4?Hl(this.j,this):(this.o=!1,qi(this)))}else Vf(this.g),h==400&&0<V.indexOf("Unknown SID")?(this.s=3,Ce(12)):(this.s=0,Ce(13)),$n(this),qs(this)}}}catch{}finally{}};function vl(o){return o.g?o.u=="GET"&&o.L!=2&&o.j.Ca:!1}function yf(o,c){var h=o.C,g=c.indexOf(`
`,h);return g==-1?oo:(h=Number(c.substring(h,g)),isNaN(h)?yl:(g+=1,g+h>c.length?oo:(c=c.slice(g,g+h),o.C=g+h,c)))}fn.prototype.cancel=function(){this.J=!0,$n(this)};function qi(o){o.S=Date.now()+o.I,Il(o,o.I)}function Il(o,c){if(o.B!=null)throw Error("WatchDog timer not null");o.B=Ms(_(o.ba,o),c)}function lo(o){o.B&&(l.clearTimeout(o.B),o.B=null)}fn.prototype.ba=function(){this.B=null;const o=Date.now();0<=o-this.S?(gf(this.i,this.A),this.L!=2&&(Un(),Ce(17)),$n(this),this.s=2,qs(this)):Il(this,this.S-o)};function qs(o){o.j.G==0||o.J||Hl(o.j,o)}function $n(o){lo(o);var c=o.M;c&&typeof c.ma=="function"&&c.ma(),o.M=null,pe(o.U),o.g&&(c=o.g,o.g=null,c.abort(),c.ma())}function co(o,c){try{var h=o.j;if(h.G!=0&&(h.g==o||uo(h.h,o))){if(!o.K&&uo(h.h,o)&&h.G==3){try{var g=h.Da.g.parse(c)}catch{g=null}if(Array.isArray(g)&&g.length==3){var N=g;if(N[0]==0){e:if(!h.u){if(h.g)if(h.g.F+3e3<o.F)Ki(h),Wi(h);else break e;go(h),Ce(18)}}else h.za=N[1],0<h.za-h.T&&37500>N[2]&&h.F&&h.v==0&&!h.C&&(h.C=Ms(_(h.Za,h),6e3));if(1>=wl(h.h)&&h.ca){try{h.ca()}catch{}h.ca=void 0}}else jn(h,11)}else if((o.K||h.g==o)&&Ki(h),!G(c))for(N=h.Da.g.parse(c),c=0;c<N.length;c++){let ue=N[c];if(h.T=ue[0],ue=ue[1],h.G==2)if(ue[0]=="c"){h.K=ue[1],h.ia=ue[2];const tt=ue[3];tt!=null&&(h.la=tt,h.j.info("VER="+h.la));const nt=ue[4];nt!=null&&(h.Aa=nt,h.j.info("SVER="+h.Aa));const us=ue[5];us!=null&&typeof us=="number"&&0<us&&(g=1.5*us,h.L=g,h.j.info("backChannelRequestTimeoutMs_="+g)),g=h;const kt=o.g;if(kt){const Xi=kt.g?kt.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(Xi){var C=g.h;C.g||Xi.indexOf("spdy")==-1&&Xi.indexOf("quic")==-1&&Xi.indexOf("h2")==-1||(C.j=C.l,C.g=new Set,C.h&&(ho(C,C.h),C.h=null))}if(g.D){const yo=kt.g?kt.g.getResponseHeader("X-HTTP-Session-Id"):null;yo&&(g.ya=yo,Te(g.I,g.D,yo))}}h.G=3,h.l&&h.l.ua(),h.ba&&(h.R=Date.now()-o.F,h.j.info("Handshake RTT: "+h.R+"ms")),g=h;var V=o;if(g.qa=Kl(g,g.J?g.ia:null,g.W),V.K){Tl(g.h,V);var _e=V,We=g.L;We&&(_e.I=We),_e.B&&(lo(_e),qi(_e)),g.g=V}else jl(g);0<h.i.length&&Yi(h)}else ue[0]!="stop"&&ue[0]!="close"||jn(h,7);else h.G==3&&(ue[0]=="stop"||ue[0]=="close"?ue[0]=="stop"?jn(h,7):po(h):ue[0]!="noop"&&h.l&&h.l.ta(ue),h.v=0)}}Un(4)}catch{}}var _f=class{constructor(o,c){this.g=o,this.map=c}};function El(o){this.l=o||10,l.PerformanceNavigationTiming?(o=l.performance.getEntriesByType("navigation"),o=0<o.length&&(o[0].nextHopProtocol=="hq"||o[0].nextHopProtocol=="h2")):o=!!(l.chrome&&l.chrome.loadTimes&&l.chrome.loadTimes()&&l.chrome.loadTimes().wasFetchedViaSpdy),this.j=o?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function bl(o){return o.h?!0:o.g?o.g.size>=o.j:!1}function wl(o){return o.h?1:o.g?o.g.size:0}function uo(o,c){return o.h?o.h==c:o.g?o.g.has(c):!1}function ho(o,c){o.g?o.g.add(c):o.h=c}function Tl(o,c){o.h&&o.h==c?o.h=null:o.g&&o.g.has(c)&&o.g.delete(c)}El.prototype.cancel=function(){if(this.i=Al(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const o of this.g.values())o.cancel();this.g.clear()}};function Al(o){if(o.h!=null)return o.i.concat(o.h.D);if(o.g!=null&&o.g.size!==0){let c=o.i;for(const h of o.g.values())c=c.concat(h.D);return c}return k(o.i)}function vf(o){if(o.V&&typeof o.V=="function")return o.V();if(typeof Map<"u"&&o instanceof Map||typeof Set<"u"&&o instanceof Set)return Array.from(o.values());if(typeof o=="string")return o.split("");if(u(o)){for(var c=[],h=o.length,g=0;g<h;g++)c.push(o[g]);return c}c=[],h=0;for(g in o)c[h++]=o[g];return c}function If(o){if(o.na&&typeof o.na=="function")return o.na();if(!o.V||typeof o.V!="function"){if(typeof Map<"u"&&o instanceof Map)return Array.from(o.keys());if(!(typeof Set<"u"&&o instanceof Set)){if(u(o)||typeof o=="string"){var c=[];o=o.length;for(var h=0;h<o;h++)c.push(h);return c}c=[],h=0;for(const g in o)c[h++]=g;return c}}}function Nl(o,c){if(o.forEach&&typeof o.forEach=="function")o.forEach(c,void 0);else if(u(o)||typeof o=="string")Array.prototype.forEach.call(o,c,void 0);else for(var h=If(o),g=vf(o),N=g.length,C=0;C<N;C++)c.call(void 0,g[C],h&&h[C],o)}var Cl=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function Ef(o,c){if(o){o=o.split("&");for(var h=0;h<o.length;h++){var g=o[h].indexOf("="),N=null;if(0<=g){var C=o[h].substring(0,g);N=o[h].substring(g+1)}else C=o[h];c(C,N?decodeURIComponent(N.replace(/\+/g," ")):"")}}}function Gn(o){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,o instanceof Gn){this.h=o.h,Ui(this,o.j),this.o=o.o,this.g=o.g,$i(this,o.s),this.l=o.l;var c=o.i,h=new Gs;h.i=c.i,c.g&&(h.g=new Map(c.g),h.h=c.h),Rl(this,h),this.m=o.m}else o&&(c=String(o).match(Cl))?(this.h=!1,Ui(this,c[1]||"",!0),this.o=Us(c[2]||""),this.g=Us(c[3]||"",!0),$i(this,c[4]),this.l=Us(c[5]||"",!0),Rl(this,c[6]||"",!0),this.m=Us(c[7]||"")):(this.h=!1,this.i=new Gs(null,this.h))}Gn.prototype.toString=function(){var o=[],c=this.j;c&&o.push($s(c,Sl,!0),":");var h=this.g;return(h||c=="file")&&(o.push("//"),(c=this.o)&&o.push($s(c,Sl,!0),"@"),o.push(encodeURIComponent(String(h)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),h=this.s,h!=null&&o.push(":",String(h))),(h=this.l)&&(this.g&&h.charAt(0)!="/"&&o.push("/"),o.push($s(h,h.charAt(0)=="/"?Tf:wf,!0))),(h=this.i.toString())&&o.push("?",h),(h=this.m)&&o.push("#",$s(h,Nf)),o.join("")};function Jt(o){return new Gn(o)}function Ui(o,c,h){o.j=h?Us(c,!0):c,o.j&&(o.j=o.j.replace(/:$/,""))}function $i(o,c){if(c){if(c=Number(c),isNaN(c)||0>c)throw Error("Bad port number "+c);o.s=c}else o.s=null}function Rl(o,c,h){c instanceof Gs?(o.i=c,Cf(o.i,o.h)):(h||(c=$s(c,Af)),o.i=new Gs(c,o.h))}function Te(o,c,h){o.i.set(c,h)}function Gi(o){return Te(o,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),o}function Us(o,c){return o?c?decodeURI(o.replace(/%25/g,"%2525")):decodeURIComponent(o):""}function $s(o,c,h){return typeof o=="string"?(o=encodeURI(o).replace(c,bf),h&&(o=o.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),o):null}function bf(o){return o=o.charCodeAt(0),"%"+(o>>4&15).toString(16)+(o&15).toString(16)}var Sl=/[#\/\?@]/g,wf=/[#\?:]/g,Tf=/[#\?]/g,Af=/[#\?@]/g,Nf=/#/g;function Gs(o,c){this.h=this.g=null,this.i=o||null,this.j=!!c}function pn(o){o.g||(o.g=new Map,o.h=0,o.i&&Ef(o.i,function(c,h){o.add(decodeURIComponent(c.replace(/\+/g," ")),h)}))}n=Gs.prototype,n.add=function(o,c){pn(this),this.i=null,o=ls(this,o);var h=this.g.get(o);return h||this.g.set(o,h=[]),h.push(c),this.h+=1,this};function Pl(o,c){pn(o),c=ls(o,c),o.g.has(c)&&(o.i=null,o.h-=o.g.get(c).length,o.g.delete(c))}function Dl(o,c){return pn(o),c=ls(o,c),o.g.has(c)}n.forEach=function(o,c){pn(this),this.g.forEach(function(h,g){h.forEach(function(N){o.call(c,N,g,this)},this)},this)},n.na=function(){pn(this);const o=Array.from(this.g.values()),c=Array.from(this.g.keys()),h=[];for(let g=0;g<c.length;g++){const N=o[g];for(let C=0;C<N.length;C++)h.push(c[g])}return h},n.V=function(o){pn(this);let c=[];if(typeof o=="string")Dl(this,o)&&(c=c.concat(this.g.get(ls(this,o))));else{o=Array.from(this.g.values());for(let h=0;h<o.length;h++)c=c.concat(o[h])}return c},n.set=function(o,c){return pn(this),this.i=null,o=ls(this,o),Dl(this,o)&&(this.h-=this.g.get(o).length),this.g.set(o,[c]),this.h+=1,this},n.get=function(o,c){return o?(o=this.V(o),0<o.length?String(o[0]):c):c};function kl(o,c,h){Pl(o,c),0<h.length&&(o.i=null,o.g.set(ls(o,c),k(h)),o.h+=h.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";const o=[],c=Array.from(this.g.keys());for(var h=0;h<c.length;h++){var g=c[h];const C=encodeURIComponent(String(g)),V=this.V(g);for(g=0;g<V.length;g++){var N=C;V[g]!==""&&(N+="="+encodeURIComponent(String(V[g]))),o.push(N)}}return this.i=o.join("&")};function ls(o,c){return c=String(c),o.j&&(c=c.toLowerCase()),c}function Cf(o,c){c&&!o.j&&(pn(o),o.i=null,o.g.forEach(function(h,g){var N=g.toLowerCase();g!=N&&(Pl(this,g),kl(this,N,h))},o)),o.j=c}function Rf(o,c){const h=new Bs;if(l.Image){const g=new Image;g.onload=A(gn,h,"TestLoadImage: loaded",!0,c,g),g.onerror=A(gn,h,"TestLoadImage: error",!1,c,g),g.onabort=A(gn,h,"TestLoadImage: abort",!1,c,g),g.ontimeout=A(gn,h,"TestLoadImage: timeout",!1,c,g),l.setTimeout(function(){g.ontimeout&&g.ontimeout()},1e4),g.src=o}else c(!1)}function Sf(o,c){const h=new Bs,g=new AbortController,N=setTimeout(()=>{g.abort(),gn(h,"TestPingServer: timeout",!1,c)},1e4);fetch(o,{signal:g.signal}).then(C=>{clearTimeout(N),C.ok?gn(h,"TestPingServer: ok",!0,c):gn(h,"TestPingServer: server error",!1,c)}).catch(()=>{clearTimeout(N),gn(h,"TestPingServer: error",!1,c)})}function gn(o,c,h,g,N){try{N&&(N.onload=null,N.onerror=null,N.onabort=null,N.ontimeout=null),g(h)}catch{}}function Pf(){this.g=new Tt}function Df(o,c,h){const g=h||"";try{Nl(o,function(N,C){let V=N;f(N)&&(V=q(N)),c.push(g+C+"="+encodeURIComponent(V))})}catch(N){throw c.push(g+"type="+encodeURIComponent("_badmap")),N}}function ji(o){this.l=o.Ub||null,this.j=o.eb||!1}R(ji,et),ji.prototype.g=function(){return new zi(this.l,this.j)},ji.prototype.i=(function(o){return function(){return o}})({});function zi(o,c){Y.call(this),this.D=o,this.o=c,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}R(zi,Y),n=zi.prototype,n.open=function(o,c){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=o,this.A=c,this.readyState=1,zs(this)},n.send=function(o){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;const c={headers:this.u,method:this.B,credentials:this.m,cache:void 0};o&&(c.body=o),(this.D||l).fetch(new Request(this.A,c)).then(this.Sa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,js(this)),this.readyState=0},n.Sa=function(o){if(this.g&&(this.l=o,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=o.headers,this.readyState=2,zs(this)),this.g&&(this.readyState=3,zs(this),this.g)))if(this.responseType==="arraybuffer")o.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof l.ReadableStream<"u"&&"body"in o){if(this.j=o.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;Ol(this)}else o.text().then(this.Ra.bind(this),this.ga.bind(this))};function Ol(o){o.j.read().then(o.Pa.bind(o)).catch(o.ga.bind(o))}n.Pa=function(o){if(this.g){if(this.o&&o.value)this.response.push(o.value);else if(!this.o){var c=o.value?o.value:new Uint8Array(0);(c=this.v.decode(c,{stream:!o.done}))&&(this.response=this.responseText+=c)}o.done?js(this):zs(this),this.readyState==3&&Ol(this)}},n.Ra=function(o){this.g&&(this.response=this.responseText=o,js(this))},n.Qa=function(o){this.g&&(this.response=o,js(this))},n.ga=function(){this.g&&js(this)};function js(o){o.readyState=4,o.l=null,o.j=null,o.v=null,zs(o)}n.setRequestHeader=function(o,c){this.u.append(o,c)},n.getResponseHeader=function(o){return this.h&&this.h.get(o.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";const o=[],c=this.h.entries();for(var h=c.next();!h.done;)h=h.value,o.push(h[0]+": "+h[1]),h=c.next();return o.join(`\r
`)};function zs(o){o.onreadystatechange&&o.onreadystatechange.call(o)}Object.defineProperty(zi.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(o){this.m=o?"include":"same-origin"}});function Vl(o){let c="";return Z(o,function(h,g){c+=g,c+=":",c+=h,c+=`\r
`}),c}function fo(o,c,h){e:{for(g in h){var g=!1;break e}g=!0}g||(h=Vl(h),typeof o=="string"?h!=null&&encodeURIComponent(String(h)):Te(o,c,h))}function Re(o){Y.call(this),this.headers=new Map,this.o=o||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}R(Re,Y);var kf=/^https?$/i,Of=["POST","PUT"];n=Re.prototype,n.Ha=function(o){this.J=o},n.ea=function(o,c,h,g){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+o);c=c?c.toUpperCase():"GET",this.D=o,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():ro.g(),this.v=this.o?qt(this.o):qt(ro),this.g.onreadystatechange=_(this.Ea,this);try{this.B=!0,this.g.open(c,String(o),!0),this.B=!1}catch(C){Ll(this,C);return}if(o=h||"",h=new Map(this.headers),g)if(Object.getPrototypeOf(g)===Object.prototype)for(var N in g)h.set(N,g[N]);else if(typeof g.keys=="function"&&typeof g.get=="function")for(const C of g.keys())h.set(C,g.get(C));else throw Error("Unknown input type for opt_headers: "+String(g));g=Array.from(h.keys()).find(C=>C.toLowerCase()=="content-type"),N=l.FormData&&o instanceof l.FormData,!(0<=Array.prototype.indexOf.call(Of,c,void 0))||g||N||h.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[C,V]of h)this.g.setRequestHeader(C,V);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{Ml(this),this.u=!0,this.g.send(o),this.u=!1}catch(C){Ll(this,C)}};function Ll(o,c){o.h=!1,o.g&&(o.j=!0,o.g.abort(),o.j=!1),o.l=c,o.m=5,xl(o),Hi(o)}function xl(o){o.A||(o.A=!0,H(o,"complete"),H(o,"error"))}n.abort=function(o){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=o||7,H(this,"complete"),H(this,"abort"),Hi(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),Hi(this,!0)),Re.aa.N.call(this)},n.Ea=function(){this.s||(this.B||this.u||this.j?Fl(this):this.bb())},n.bb=function(){Fl(this)};function Fl(o){if(o.h&&typeof a<"u"&&(!o.v[1]||Zt(o)!=4||o.Z()!=2)){if(o.u&&Zt(o)==4)ge(o.Ea,0,o);else if(H(o,"readystatechange"),Zt(o)==4){o.h=!1;try{const V=o.Z();e:switch(V){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var c=!0;break e;default:c=!1}var h;if(!(h=c)){var g;if(g=V===0){var N=String(o.D).match(Cl)[1]||null;!N&&l.self&&l.self.location&&(N=l.self.location.protocol.slice(0,-1)),g=!kf.test(N?N.toLowerCase():"")}h=g}if(h)H(o,"complete"),H(o,"success");else{o.m=6;try{var C=2<Zt(o)?o.g.statusText:""}catch{C=""}o.l=C+" ["+o.Z()+"]",xl(o)}}finally{Hi(o)}}}}function Hi(o,c){if(o.g){Ml(o);const h=o.g,g=o.v[0]?()=>{}:null;o.g=null,o.v=null,c||H(o,"ready");try{h.onreadystatechange=g}catch{}}}function Ml(o){o.I&&(l.clearTimeout(o.I),o.I=null)}n.isActive=function(){return!!this.g};function Zt(o){return o.g?o.g.readyState:0}n.Z=function(){try{return 2<Zt(this)?this.g.status:-1}catch{return-1}},n.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.Oa=function(o){if(this.g){var c=this.g.responseText;return o&&c.indexOf(o)==0&&(c=c.substring(o.length)),qe(c)}};function Bl(o){try{if(!o.g)return null;if("response"in o.g)return o.g.response;switch(o.H){case"":case"text":return o.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in o.g)return o.g.mozResponseArrayBuffer}return null}catch{return null}}function Vf(o){const c={};o=(o.g&&2<=Zt(o)&&o.g.getAllResponseHeaders()||"").split(`\r
`);for(let g=0;g<o.length;g++){if(G(o[g]))continue;var h=w(o[g]);const N=h[0];if(h=h[1],typeof h!="string")continue;h=h.trim();const C=c[N]||[];c[N]=C,C.push(h)}b(c,function(g){return g.join(", ")})}n.Ba=function(){return this.m},n.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function Hs(o,c,h){return h&&h.internalChannelParams&&h.internalChannelParams[o]||c}function ql(o){this.Aa=0,this.i=[],this.j=new Bs,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=Hs("failFast",!1,o),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=Hs("baseRetryDelayMs",5e3,o),this.cb=Hs("retryDelaySeedMs",1e4,o),this.Wa=Hs("forwardChannelMaxRetries",2,o),this.wa=Hs("forwardChannelRequestTimeoutMs",2e4,o),this.pa=o&&o.xmlHttpFactory||void 0,this.Xa=o&&o.Tb||void 0,this.Ca=o&&o.useFetchStreams||!1,this.L=void 0,this.J=o&&o.supportsCrossDomainXhr||!1,this.K="",this.h=new El(o&&o.concurrentRequestLimit),this.Da=new Pf,this.P=o&&o.fastHandshake||!1,this.O=o&&o.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=o&&o.Rb||!1,o&&o.xa&&this.j.xa(),o&&o.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&o&&o.detectBufferingProxy||!1,this.ja=void 0,o&&o.longPollingTimeout&&0<o.longPollingTimeout&&(this.ja=o.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}n=ql.prototype,n.la=8,n.G=1,n.connect=function(o,c,h,g){Ce(0),this.W=o,this.H=c||{},h&&g!==void 0&&(this.H.OSID=h,this.H.OAID=g),this.F=this.X,this.I=Kl(this,null,this.W),Yi(this)};function po(o){if(Ul(o),o.G==3){var c=o.U++,h=Jt(o.I);if(Te(h,"SID",o.K),Te(h,"RID",c),Te(h,"TYPE","terminate"),Ws(o,h),c=new fn(o,o.j,c),c.L=2,c.v=Gi(Jt(h)),h=!1,l.navigator&&l.navigator.sendBeacon)try{h=l.navigator.sendBeacon(c.v.toString(),"")}catch{}!h&&l.Image&&(new Image().src=c.v,h=!0),h||(c.g=Ql(c.j,null),c.g.ea(c.v)),c.F=Date.now(),qi(c)}Yl(o)}function Wi(o){o.g&&(mo(o),o.g.cancel(),o.g=null)}function Ul(o){Wi(o),o.u&&(l.clearTimeout(o.u),o.u=null),Ki(o),o.h.cancel(),o.s&&(typeof o.s=="number"&&l.clearTimeout(o.s),o.s=null)}function Yi(o){if(!bl(o.h)&&!o.s){o.s=!0;var c=o.Ga;Ze||St(),ce||(Ze(),ce=!0),Be.add(c,o),o.B=0}}function Lf(o,c){return wl(o.h)>=o.h.j-(o.s?1:0)?!1:o.s?(o.i=c.D.concat(o.i),!0):o.G==1||o.G==2||o.B>=(o.Va?0:o.Wa)?!1:(o.s=Ms(_(o.Ga,o,c),Wl(o,o.B)),o.B++,!0)}n.Ga=function(o){if(this.s)if(this.s=null,this.G==1){if(!o){this.U=Math.floor(1e5*Math.random()),o=this.U++;const N=new fn(this,this.j,o);let C=this.o;if(this.S&&(C?(C=y(C),E(C,this.S)):C=this.S),this.m!==null||this.O||(N.H=C,C=null),this.P)e:{for(var c=0,h=0;h<this.i.length;h++){t:{var g=this.i[h];if("__data__"in g.map&&(g=g.map.__data__,typeof g=="string")){g=g.length;break t}g=void 0}if(g===void 0)break;if(c+=g,4096<c){c=h;break e}if(c===4096||h===this.i.length-1){c=h+1;break e}}c=1e3}else c=1e3;c=Gl(this,N,c),h=Jt(this.I),Te(h,"RID",o),Te(h,"CVER",22),this.D&&Te(h,"X-HTTP-Session-Id",this.D),Ws(this,h),C&&(this.O?c="headers="+encodeURIComponent(String(Vl(C)))+"&"+c:this.m&&fo(h,this.m,C)),ho(this.h,N),this.Ua&&Te(h,"TYPE","init"),this.P?(Te(h,"$req",c),Te(h,"SID","null"),N.T=!0,ao(N,h,null)):ao(N,h,c),this.G=2}}else this.G==3&&(o?$l(this,o):this.i.length==0||bl(this.h)||$l(this))};function $l(o,c){var h;c?h=c.l:h=o.U++;const g=Jt(o.I);Te(g,"SID",o.K),Te(g,"RID",h),Te(g,"AID",o.T),Ws(o,g),o.m&&o.o&&fo(g,o.m,o.o),h=new fn(o,o.j,h,o.B+1),o.m===null&&(h.H=o.o),c&&(o.i=c.D.concat(o.i)),c=Gl(o,h,1e3),h.I=Math.round(.5*o.wa)+Math.round(.5*o.wa*Math.random()),ho(o.h,h),ao(h,g,c)}function Ws(o,c){o.H&&Z(o.H,function(h,g){Te(c,g,h)}),o.l&&Nl({},function(h,g){Te(c,g,h)})}function Gl(o,c,h){h=Math.min(o.i.length,h);var g=o.l?_(o.l.Na,o.l,o):null;e:{var N=o.i;let C=-1;for(;;){const V=["count="+h];C==-1?0<h?(C=N[0].g,V.push("ofs="+C)):C=0:V.push("ofs="+C);let _e=!0;for(let We=0;We<h;We++){let ue=N[We].g;const tt=N[We].map;if(ue-=C,0>ue)C=Math.max(0,N[We].g-100),_e=!1;else try{Df(tt,V,"req"+ue+"_")}catch{g&&g(tt)}}if(_e){g=V.join("&");break e}}}return o=o.i.splice(0,h),c.D=o,g}function jl(o){if(!o.g&&!o.u){o.Y=1;var c=o.Fa;Ze||St(),ce||(Ze(),ce=!0),Be.add(c,o),o.v=0}}function go(o){return o.g||o.u||3<=o.v?!1:(o.Y++,o.u=Ms(_(o.Fa,o),Wl(o,o.v)),o.v++,!0)}n.Fa=function(){if(this.u=null,zl(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var o=2*this.R;this.j.info("BP detection timer enabled: "+o),this.A=Ms(_(this.ab,this),o)}},n.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,Ce(10),Wi(this),zl(this))};function mo(o){o.A!=null&&(l.clearTimeout(o.A),o.A=null)}function zl(o){o.g=new fn(o,o.j,"rpc",o.Y),o.m===null&&(o.g.H=o.o),o.g.O=0;var c=Jt(o.qa);Te(c,"RID","rpc"),Te(c,"SID",o.K),Te(c,"AID",o.T),Te(c,"CI",o.F?"0":"1"),!o.F&&o.ja&&Te(c,"TO",o.ja),Te(c,"TYPE","xmlhttp"),Ws(o,c),o.m&&o.o&&fo(c,o.m,o.o),o.L&&(o.g.I=o.L);var h=o.g;o=o.ia,h.L=1,h.v=Gi(Jt(c)),h.m=null,h.P=!0,_l(h,o)}n.Za=function(){this.C!=null&&(this.C=null,Wi(this),go(this),Ce(19))};function Ki(o){o.C!=null&&(l.clearTimeout(o.C),o.C=null)}function Hl(o,c){var h=null;if(o.g==c){Ki(o),mo(o),o.g=null;var g=2}else if(uo(o.h,c))h=c.D,Tl(o.h,c),g=1;else return;if(o.G!=0){if(c.o)if(g==1){h=c.m?c.m.length:0,c=Date.now()-c.F;var N=o.B;g=os(),H(g,new pl(g,h)),Yi(o)}else jl(o);else if(N=c.s,N==3||N==0&&0<c.X||!(g==1&&Lf(o,c)||g==2&&go(o)))switch(h&&0<h.length&&(c=o.h,c.i=c.i.concat(h)),N){case 1:jn(o,5);break;case 4:jn(o,10);break;case 3:jn(o,6);break;default:jn(o,2)}}}function Wl(o,c){let h=o.Ta+Math.floor(Math.random()*o.cb);return o.isActive()||(h*=2),h*c}function jn(o,c){if(o.j.info("Error code "+c),c==2){var h=_(o.fb,o),g=o.Xa;const N=!g;g=new Gn(g||"//www.google.com/images/cleardot.gif"),l.location&&l.location.protocol=="http"||Ui(g,"https"),Gi(g),N?Rf(g.toString(),h):Sf(g.toString(),h)}else Ce(2);o.G=0,o.l&&o.l.sa(c),Yl(o),Ul(o)}n.fb=function(o){o?(this.j.info("Successfully pinged google.com"),Ce(2)):(this.j.info("Failed to ping google.com"),Ce(1))};function Yl(o){if(o.G=0,o.ka=[],o.l){const c=Al(o.h);(c.length!=0||o.i.length!=0)&&(D(o.ka,c),D(o.ka,o.i),o.h.i.length=0,k(o.i),o.i.length=0),o.l.ra()}}function Kl(o,c,h){var g=h instanceof Gn?Jt(h):new Gn(h);if(g.g!="")c&&(g.g=c+"."+g.g),$i(g,g.s);else{var N=l.location;g=N.protocol,c=c?c+"."+N.hostname:N.hostname,N=+N.port;var C=new Gn(null);g&&Ui(C,g),c&&(C.g=c),N&&$i(C,N),h&&(C.l=h),g=C}return h=o.D,c=o.ya,h&&c&&Te(g,h,c),Te(g,"VER",o.la),Ws(o,g),g}function Ql(o,c,h){if(c&&!o.J)throw Error("Can't create secondary domain capable XhrIo object.");return c=o.Ca&&!o.pa?new Re(new ji({eb:h})):new Re(o.pa),c.Ha(o.J),c}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function Xl(){}n=Xl.prototype,n.ua=function(){},n.ta=function(){},n.sa=function(){},n.ra=function(){},n.isActive=function(){return!0},n.Na=function(){};function Qi(){}Qi.prototype.g=function(o,c){return new _t(o,c)};function _t(o,c){Y.call(this),this.g=new ql(c),this.l=o,this.h=c&&c.messageUrlParams||null,o=c&&c.messageHeaders||null,c&&c.clientProtocolHeaderRequired&&(o?o["X-Client-Protocol"]="webchannel":o={"X-Client-Protocol":"webchannel"}),this.g.o=o,o=c&&c.initMessageHeaders||null,c&&c.messageContentType&&(o?o["X-WebChannel-Content-Type"]=c.messageContentType:o={"X-WebChannel-Content-Type":c.messageContentType}),c&&c.va&&(o?o["X-WebChannel-Client-Profile"]=c.va:o={"X-WebChannel-Client-Profile":c.va}),this.g.S=o,(o=c&&c.Sb)&&!G(o)&&(this.g.m=o),this.v=c&&c.supportsCrossDomainXhr||!1,this.u=c&&c.sendRawJson||!1,(c=c&&c.httpSessionIdParam)&&!G(c)&&(this.g.D=c,o=this.h,o!==null&&c in o&&(o=this.h,c in o&&delete o[c])),this.j=new cs(this)}R(_t,Y),_t.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},_t.prototype.close=function(){po(this.g)},_t.prototype.o=function(o){var c=this.g;if(typeof o=="string"){var h={};h.__data__=o,o=h}else this.u&&(h={},h.__data__=q(o),o=h);c.i.push(new _f(c.Ya++,o)),c.G==3&&Yi(c)},_t.prototype.N=function(){this.g.l=null,delete this.j,po(this.g),delete this.g,_t.aa.N.call(this)};function Jl(o){ft.call(this),o.__headers__&&(this.headers=o.__headers__,this.statusCode=o.__status__,delete o.__headers__,delete o.__status__);var c=o.__sm__;if(c){e:{for(const h in c){o=h;break e}o=void 0}(this.i=o)&&(o=this.i,c=c!==null&&o in c?c[o]:void 0),this.data=c}else this.data=o}R(Jl,ft);function Zl(){Ve.call(this),this.status=1}R(Zl,Ve);function cs(o){this.g=o}R(cs,Xl),cs.prototype.ua=function(){H(this.g,"a")},cs.prototype.ta=function(o){H(this.g,new Jl(o))},cs.prototype.sa=function(o){H(this.g,new Zl)},cs.prototype.ra=function(){H(this.g,"b")},Qi.prototype.createWebChannel=Qi.prototype.g,_t.prototype.send=_t.prototype.o,_t.prototype.open=_t.prototype.m,_t.prototype.close=_t.prototype.close,Fd=function(){return new Qi},xd=function(){return os()},Ld=at,Wo={mb:0,pb:1,qb:2,Jb:3,Ob:4,Lb:5,Mb:6,Kb:7,Ib:8,Nb:9,PROXY:10,NOPROXY:11,Gb:12,Cb:13,Db:14,Bb:15,Eb:16,Fb:17,ib:18,hb:19,jb:20},Mi.NO_ERROR=0,Mi.TIMEOUT=8,Mi.HTTP_ERROR=6,hr=Mi,gl.COMPLETE="complete",Vd=gl,ht.EventType=ae,ae.OPEN="a",ae.CLOSE="b",ae.ERROR="c",ae.MESSAGE="d",Y.prototype.listen=Y.prototype.K,Js=ht,Re.prototype.listenOnce=Re.prototype.L,Re.prototype.getLastError=Re.prototype.Ka,Re.prototype.getLastErrorCode=Re.prototype.Ba,Re.prototype.getStatus=Re.prototype.Z,Re.prototype.getResponseJson=Re.prototype.Oa,Re.prototype.getResponseText=Re.prototype.oa,Re.prototype.send=Re.prototype.ea,Re.prototype.setWithCredentials=Re.prototype.Ha,Od=Re}).apply(typeof er<"u"?er:typeof self<"u"?self:typeof window<"u"?window:{});const Oc="@firebase/firestore",Vc="4.8.0";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class it{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}}it.UNAUTHENTICATED=new it(null),it.GOOGLE_CREDENTIALS=new it("google-credentials-uid"),it.FIRST_PARTY=new it("first-party-uid"),it.MOCK_USER=new it("mock-user");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let ks="11.10.0";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ts=new fa("@firebase/firestore");function ps(){return ts.logLevel}function M(n,...e){if(ts.logLevel<=re.DEBUG){const t=e.map(Aa);ts.debug(`Firestore (${ks}): ${n}`,...t)}}function ln(n,...e){if(ts.logLevel<=re.ERROR){const t=e.map(Aa);ts.error(`Firestore (${ks}): ${n}`,...t)}}function Sn(n,...e){if(ts.logLevel<=re.WARN){const t=e.map(Aa);ts.warn(`Firestore (${ks}): ${n}`,...t)}}function Aa(n){if(typeof n=="string")return n;try{/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/return(function(t){return JSON.stringify(t)})(n)}catch{return n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Q(n,e,t){let s="Unexpected state";typeof e=="string"?s=e:t=e,Md(n,s,t)}function Md(n,e,t){let s=`FIRESTORE (${ks}) INTERNAL ASSERTION FAILED: ${e} (ID: ${n.toString(16)})`;if(t!==void 0)try{s+=" CONTEXT: "+JSON.stringify(t)}catch{s+=" CONTEXT: "+t}throw ln(s),new Error(s)}function he(n,e,t,s){let i="Unexpected state";typeof t=="string"?i=t:s=t,n||Md(e,i,s)}function J(n,e){return n}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const S={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class L extends un{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class rn{constructor(){this.promise=new Promise(((e,t)=>{this.resolve=e,this.reject=t}))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Bd{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}}class Fy{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable((()=>t(it.UNAUTHENTICATED)))}shutdown(){}}class My{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable((()=>t(this.token.user)))}shutdown(){this.changeListener=null}}class By{constructor(e){this.t=e,this.currentUser=it.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){he(this.o===void 0,42304);let s=this.i;const i=u=>this.i!==s?(s=this.i,t(u)):Promise.resolve();let r=new rn;this.o=()=>{this.i++,this.currentUser=this.u(),r.resolve(),r=new rn,e.enqueueRetryable((()=>i(this.currentUser)))};const a=()=>{const u=r;e.enqueueRetryable((async()=>{await u.promise,await i(this.currentUser)}))},l=u=>{M("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=u,this.o&&(this.auth.addAuthTokenListener(this.o),a())};this.t.onInit((u=>l(u))),setTimeout((()=>{if(!this.auth){const u=this.t.getImmediate({optional:!0});u?l(u):(M("FirebaseAuthCredentialsProvider","Auth not yet detected"),r.resolve(),r=new rn)}}),0),a()}getToken(){const e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then((s=>this.i!==e?(M("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):s?(he(typeof s.accessToken=="string",31837,{l:s}),new Bd(s.accessToken,this.currentUser)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){const e=this.auth&&this.auth.getUid();return he(e===null||typeof e=="string",2055,{h:e}),new it(e)}}class qy{constructor(e,t,s){this.P=e,this.T=t,this.I=s,this.type="FirstParty",this.user=it.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);const e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}}class Uy{constructor(e,t,s){this.P=e,this.T=t,this.I=s}getToken(){return Promise.resolve(new qy(this.P,this.T,this.I))}start(e,t){e.enqueueRetryable((()=>t(it.FIRST_PARTY)))}shutdown(){}invalidateToken(){}}class Lc{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class $y{constructor(e,t){this.V=t,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,Ct(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,t){he(this.o===void 0,3512);const s=r=>{r.error!=null&&M("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${r.error.message}`);const a=r.token!==this.m;return this.m=r.token,M("FirebaseAppCheckTokenProvider",`Received ${a?"new":"existing"} token.`),a?t(r.token):Promise.resolve()};this.o=r=>{e.enqueueRetryable((()=>s(r)))};const i=r=>{M("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=r,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit((r=>i(r))),setTimeout((()=>{if(!this.appCheck){const r=this.V.getImmediate({optional:!0});r?i(r):M("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}}),0)}getToken(){if(this.p)return Promise.resolve(new Lc(this.p));const e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then((t=>t?(he(typeof t.token=="string",44558,{tokenResult:t}),this.m=t.token,new Lc(t.token)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Gy(n){const e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(n);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let s=0;s<n;s++)t[s]=Math.floor(256*Math.random());return t}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function qd(){return new TextEncoder}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Na{static newId(){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516);let s="";for(;s.length<20;){const i=Gy(40);for(let r=0;r<i.length;++r)s.length<20&&i[r]<t&&(s+=e.charAt(i[r]%62))}return s}}function te(n,e){return n<e?-1:n>e?1:0}function Yo(n,e){let t=0;for(;t<n.length&&t<e.length;){const s=n.codePointAt(t),i=e.codePointAt(t);if(s!==i){if(s<128&&i<128)return te(s,i);{const r=qd(),a=jy(r.encode(xc(n,t)),r.encode(xc(e,t)));return a!==0?a:te(s,i)}}t+=s>65535?2:1}return te(n.length,e.length)}function xc(n,e){return n.codePointAt(e)>65535?n.substring(e,e+2):n.substring(e,e+1)}function jy(n,e){for(let t=0;t<n.length&&t<e.length;++t)if(n[t]!==e[t])return te(n[t],e[t]);return te(n.length,e.length)}function Ts(n,e,t){return n.length===e.length&&n.every(((s,i)=>t(s,e[i])))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Fc="__name__";class $t{constructor(e,t,s){t===void 0?t=0:t>e.length&&Q(637,{offset:t,range:e.length}),s===void 0?s=e.length-t:s>e.length-t&&Q(1746,{length:s,range:e.length-t}),this.segments=e,this.offset=t,this.len=s}get length(){return this.len}isEqual(e){return $t.comparator(this,e)===0}child(e){const t=this.segments.slice(this.offset,this.limit());return e instanceof $t?e.forEach((s=>{t.push(s)})):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,s=this.limit();t<s;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){const s=Math.min(e.length,t.length);for(let i=0;i<s;i++){const r=$t.compareSegments(e.get(i),t.get(i));if(r!==0)return r}return te(e.length,t.length)}static compareSegments(e,t){const s=$t.isNumericId(e),i=$t.isNumericId(t);return s&&!i?-1:!s&&i?1:s&&i?$t.extractNumericId(e).compare($t.extractNumericId(t)):Yo(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return Cn.fromString(e.substring(4,e.length-2))}}class be extends $t{construct(e,t,s){return new be(e,t,s)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){const t=[];for(const s of e){if(s.indexOf("//")>=0)throw new L(S.INVALID_ARGUMENT,`Invalid segment (${s}). Paths must not contain // in them.`);t.push(...s.split("/").filter((i=>i.length>0)))}return new be(t)}static emptyPath(){return new be([])}}const zy=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class Xe extends $t{construct(e,t,s){return new Xe(e,t,s)}static isValidIdentifier(e){return zy.test(e)}canonicalString(){return this.toArray().map((e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),Xe.isValidIdentifier(e)||(e="`"+e+"`"),e))).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===Fc}static keyField(){return new Xe([Fc])}static fromServerFormat(e){const t=[];let s="",i=0;const r=()=>{if(s.length===0)throw new L(S.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(s),s=""};let a=!1;for(;i<e.length;){const l=e[i];if(l==="\\"){if(i+1===e.length)throw new L(S.INVALID_ARGUMENT,"Path has trailing escape character: "+e);const u=e[i+1];if(u!=="\\"&&u!=="."&&u!=="`")throw new L(S.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);s+=u,i+=2}else l==="`"?(a=!a,i++):l!=="."||a?(s+=l,i++):(r(),i++)}if(r(),a)throw new L(S.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new Xe(t)}static emptyPath(){return new Xe([])}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class j{constructor(e){this.path=e}static fromPath(e){return new j(be.fromString(e))}static fromName(e){return new j(be.fromString(e).popFirst(5))}static empty(){return new j(be.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&be.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return be.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new j(new be(e.slice()))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ud(n,e,t){if(!t)throw new L(S.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${e}.`)}function Hy(n,e,t,s){if(e===!0&&s===!0)throw new L(S.INVALID_ARGUMENT,`${n} and ${t} cannot be used together.`)}function Mc(n){if(!j.isDocumentKey(n))throw new L(S.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function Bc(n){if(j.isDocumentKey(n))throw new L(S.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function $d(n){return typeof n=="object"&&n!==null&&(Object.getPrototypeOf(n)===Object.prototype||Object.getPrototypeOf(n)===null)}function Gr(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{const e=(function(s){return s.constructor?s.constructor.name:null})(n);return e?`a custom ${e} object`:"an object"}}return typeof n=="function"?"a function":Q(12329,{type:typeof n})}function ct(n,e){if("_delegate"in n&&(n=n._delegate),!(n instanceof e)){if(e.name===n.constructor.name)throw new L(S.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const t=Gr(n);throw new L(S.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return n}function Wy(n,e){if(e<=0)throw new L(S.INVALID_ARGUMENT,`Function ${n}() requires a positive number, but it was: ${e}.`)}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Fe(n,e){const t={typeString:n};return e&&(t.value=e),t}function Ai(n,e){if(!$d(n))throw new L(S.INVALID_ARGUMENT,"JSON must be an object");let t;for(const s in e)if(e[s]){const i=e[s].typeString,r="value"in e[s]?{value:e[s].value}:void 0;if(!(s in n)){t=`JSON missing required field: '${s}'`;break}const a=n[s];if(i&&typeof a!==i){t=`JSON field '${s}' must be a ${i}.`;break}if(r!==void 0&&a!==r.value){t=`Expected '${s}' field to equal '${r.value}'`;break}}if(t)throw new L(S.INVALID_ARGUMENT,t);return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const qc=-62135596800,Uc=1e6;class Ae{static now(){return Ae.fromMillis(Date.now())}static fromDate(e){return Ae.fromMillis(e.getTime())}static fromMillis(e){const t=Math.floor(e/1e3),s=Math.floor((e-1e3*t)*Uc);return new Ae(t,s)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new L(S.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new L(S.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<qc)throw new L(S.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new L(S.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/Uc}_compareTo(e){return this.seconds===e.seconds?te(this.nanoseconds,e.nanoseconds):te(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:Ae._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(Ai(e,Ae._jsonSchema))return new Ae(e.seconds,e.nanoseconds)}valueOf(){const e=this.seconds-qc;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}Ae._jsonSchemaVersion="firestore/timestamp/1.0",Ae._jsonSchema={type:Fe("string",Ae._jsonSchemaVersion),seconds:Fe("number"),nanoseconds:Fe("number")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class X{static fromTimestamp(e){return new X(e)}static min(){return new X(new Ae(0,0))}static max(){return new X(new Ae(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const hi=-1;function Yy(n,e){const t=n.toTimestamp().seconds,s=n.toTimestamp().nanoseconds+1,i=X.fromTimestamp(s===1e9?new Ae(t+1,0):new Ae(t,s));return new Pn(i,j.empty(),e)}function Ky(n){return new Pn(n.readTime,n.key,hi)}class Pn{constructor(e,t,s){this.readTime=e,this.documentKey=t,this.largestBatchId=s}static min(){return new Pn(X.min(),j.empty(),hi)}static max(){return new Pn(X.max(),j.empty(),hi)}}function Qy(n,e){let t=n.readTime.compareTo(e.readTime);return t!==0?t:(t=j.comparator(n.documentKey,e.documentKey),t!==0?t:te(n.largestBatchId,e.largestBatchId))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Xy="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class Jy{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach((e=>e()))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Os(n){if(n.code!==S.FAILED_PRECONDITION||n.message!==Xy)throw n;M("LocalStore","Unexpectedly lost primary lease")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class P{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e((t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)}),(t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)}))}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&Q(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new P(((s,i)=>{this.nextCallback=r=>{this.wrapSuccess(e,r).next(s,i)},this.catchCallback=r=>{this.wrapFailure(t,r).next(s,i)}}))}toPromise(){return new Promise(((e,t)=>{this.next(e,t)}))}wrapUserFunction(e){try{const t=e();return t instanceof P?t:P.resolve(t)}catch(t){return P.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction((()=>e(t))):P.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction((()=>e(t))):P.reject(t)}static resolve(e){return new P(((t,s)=>{t(e)}))}static reject(e){return new P(((t,s)=>{s(e)}))}static waitFor(e){return new P(((t,s)=>{let i=0,r=0,a=!1;e.forEach((l=>{++i,l.next((()=>{++r,a&&r===i&&t()}),(u=>s(u)))})),a=!0,r===i&&t()}))}static or(e){let t=P.resolve(!1);for(const s of e)t=t.next((i=>i?P.resolve(i):s()));return t}static forEach(e,t){const s=[];return e.forEach(((i,r)=>{s.push(t.call(this,i,r))})),this.waitFor(s)}static mapArray(e,t){return new P(((s,i)=>{const r=e.length,a=new Array(r);let l=0;for(let u=0;u<r;u++){const f=u;t(e[f]).next((p=>{a[f]=p,++l,l===r&&s(a)}),(p=>i(p)))}}))}static doWhile(e,t){return new P(((s,i)=>{const r=()=>{e()===!0?t().next((()=>{r()}),i):s()};r()}))}}function Zy(n){const e=n.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}function Vs(n){return n.name==="IndexedDbTransactionError"}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class jr{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=s=>this._e(s),this.ae=s=>t.writeSequenceNumber(s))}_e(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){const e=++this.previousValue;return this.ae&&this.ae(e),e}}jr.ue=-1;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ca=-1;function zr(n){return n==null}function Nr(n){return n===0&&1/n==-1/0}function e_(n){return typeof n=="number"&&Number.isInteger(n)&&!Nr(n)&&n<=Number.MAX_SAFE_INTEGER&&n>=Number.MIN_SAFE_INTEGER}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Gd="";function t_(n){let e="";for(let t=0;t<n.length;t++)e.length>0&&(e=$c(e)),e=n_(n.get(t),e);return $c(e)}function n_(n,e){let t=e;const s=n.length;for(let i=0;i<s;i++){const r=n.charAt(i);switch(r){case"\0":t+="";break;case Gd:t+="";break;default:t+=r}}return t}function $c(n){return n+Gd+""}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Gc(n){let e=0;for(const t in n)Object.prototype.hasOwnProperty.call(n,t)&&e++;return e}function Mn(n,e){for(const t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(t,n[t])}function jd(n){for(const e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ne{constructor(e,t){this.comparator=e,this.root=t||Ke.EMPTY}insert(e,t){return new Ne(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,Ke.BLACK,null,null))}remove(e){return new Ne(this.comparator,this.root.remove(e,this.comparator).copy(null,null,Ke.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){const s=this.comparator(e,t.key);if(s===0)return t.value;s<0?t=t.left:s>0&&(t=t.right)}return null}indexOf(e){let t=0,s=this.root;for(;!s.isEmpty();){const i=this.comparator(e,s.key);if(i===0)return t+s.left.size;i<0?s=s.left:(t+=s.left.size+1,s=s.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal(((t,s)=>(e(t,s),!1)))}toString(){const e=[];return this.inorderTraversal(((t,s)=>(e.push(`${t}:${s}`),!1))),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new tr(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new tr(this.root,e,this.comparator,!1)}getReverseIterator(){return new tr(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new tr(this.root,e,this.comparator,!0)}}class tr{constructor(e,t,s,i){this.isReverse=i,this.nodeStack=[];let r=1;for(;!e.isEmpty();)if(r=t?s(e.key,t):1,t&&i&&(r*=-1),r<0)e=this.isReverse?e.left:e.right;else{if(r===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop();const t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}}class Ke{constructor(e,t,s,i,r){this.key=e,this.value=t,this.color=s??Ke.RED,this.left=i??Ke.EMPTY,this.right=r??Ke.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,s,i,r){return new Ke(e??this.key,t??this.value,s??this.color,i??this.left,r??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,s){let i=this;const r=s(e,i.key);return i=r<0?i.copy(null,null,null,i.left.insert(e,t,s),null):r===0?i.copy(null,t,null,null,null):i.copy(null,null,null,null,i.right.insert(e,t,s)),i.fixUp()}removeMin(){if(this.left.isEmpty())return Ke.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let s,i=this;if(t(e,i.key)<0)i.left.isEmpty()||i.left.isRed()||i.left.left.isRed()||(i=i.moveRedLeft()),i=i.copy(null,null,null,i.left.remove(e,t),null);else{if(i.left.isRed()&&(i=i.rotateRight()),i.right.isEmpty()||i.right.isRed()||i.right.left.isRed()||(i=i.moveRedRight()),t(e,i.key)===0){if(i.right.isEmpty())return Ke.EMPTY;s=i.right.min(),i=i.copy(s.key,s.value,null,null,i.right.removeMin())}i=i.copy(null,null,null,null,i.right.remove(e,t))}return i.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){const e=this.copy(null,null,Ke.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){const e=this.copy(null,null,Ke.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){const e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){const e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw Q(43730,{key:this.key,value:this.value});if(this.right.isRed())throw Q(14113,{key:this.key,value:this.value});const e=this.left.check();if(e!==this.right.check())throw Q(27949);return e+(this.isRed()?0:1)}}Ke.EMPTY=null,Ke.RED=!0,Ke.BLACK=!1;Ke.EMPTY=new class{constructor(){this.size=0}get key(){throw Q(57766)}get value(){throw Q(16141)}get color(){throw Q(16727)}get left(){throw Q(29726)}get right(){throw Q(36894)}copy(e,t,s,i,r){return this}insert(e,t,s){return new Ke(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ue{constructor(e){this.comparator=e,this.data=new Ne(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal(((t,s)=>(e(t),!1)))}forEachInRange(e,t){const s=this.data.getIteratorFrom(e[0]);for(;s.hasNext();){const i=s.getNext();if(this.comparator(i.key,e[1])>=0)return;t(i.key)}}forEachWhile(e,t){let s;for(s=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();s.hasNext();)if(!e(s.getNext().key))return}firstAfterOrEqual(e){const t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new jc(this.data.getIterator())}getIteratorFrom(e){return new jc(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach((s=>{t=t.add(s)})),t}isEqual(e){if(!(e instanceof Ue)||this.size!==e.size)return!1;const t=this.data.getIterator(),s=e.data.getIterator();for(;t.hasNext();){const i=t.getNext().key,r=s.getNext().key;if(this.comparator(i,r)!==0)return!1}return!0}toArray(){const e=[];return this.forEach((t=>{e.push(t)})),e}toString(){const e=[];return this.forEach((t=>e.push(t))),"SortedSet("+e.toString()+")"}copy(e){const t=new Ue(this.comparator);return t.data=e,t}}class jc{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class It{constructor(e){this.fields=e,e.sort(Xe.comparator)}static empty(){return new It([])}unionWith(e){let t=new Ue(Xe.comparator);for(const s of this.fields)t=t.add(s);for(const s of e)t=t.add(s);return new It(t.toArray())}covers(e){for(const t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return Ts(this.fields,e.fields,((t,s)=>t.isEqual(s)))}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class zd extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Je{constructor(e){this.binaryString=e}static fromBase64String(e){const t=(function(i){try{return atob(i)}catch(r){throw typeof DOMException<"u"&&r instanceof DOMException?new zd("Invalid base64 string: "+r):r}})(e);return new Je(t)}static fromUint8Array(e){const t=(function(i){let r="";for(let a=0;a<i.length;++a)r+=String.fromCharCode(i[a]);return r})(e);return new Je(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){const s=new Uint8Array(t.length);for(let i=0;i<t.length;i++)s[i]=t.charCodeAt(i);return s})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return te(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}}Je.EMPTY_BYTE_STRING=new Je("");const s_=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function Dn(n){if(he(!!n,39018),typeof n=="string"){let e=0;const t=s_.exec(n);if(he(!!t,46558,{timestamp:n}),t[1]){let i=t[1];i=(i+"000000000").substr(0,9),e=Number(i)}const s=new Date(n);return{seconds:Math.floor(s.getTime()/1e3),nanos:e}}return{seconds:Pe(n.seconds),nanos:Pe(n.nanos)}}function Pe(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function kn(n){return typeof n=="string"?Je.fromBase64String(n):Je.fromUint8Array(n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Hd="server_timestamp",Wd="__type__",Yd="__previous_value__",Kd="__local_write_time__";function Ra(n){var e,t;return((t=(((e=n?.mapValue)===null||e===void 0?void 0:e.fields)||{})[Wd])===null||t===void 0?void 0:t.stringValue)===Hd}function Hr(n){const e=n.mapValue.fields[Yd];return Ra(e)?Hr(e):e}function fi(n){const e=Dn(n.mapValue.fields[Kd].timestampValue);return new Ae(e.seconds,e.nanos)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class i_{constructor(e,t,s,i,r,a,l,u,f,p){this.databaseId=e,this.appId=t,this.persistenceKey=s,this.host=i,this.ssl=r,this.forceLongPolling=a,this.autoDetectLongPolling=l,this.longPollingOptions=u,this.useFetchStreams=f,this.isUsingEmulator=p}}const Cr="(default)";class pi{constructor(e,t){this.projectId=e,this.database=t||Cr}static empty(){return new pi("","")}get isDefaultDatabase(){return this.database===Cr}isEqual(e){return e instanceof pi&&e.projectId===this.projectId&&e.database===this.database}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Qd="__type__",r_="__max__",nr={mapValue:{}},Xd="__vector__",Rr="value";function On(n){return"nullValue"in n?0:"booleanValue"in n?1:"integerValue"in n||"doubleValue"in n?2:"timestampValue"in n?3:"stringValue"in n?5:"bytesValue"in n?6:"referenceValue"in n?7:"geoPointValue"in n?8:"arrayValue"in n?9:"mapValue"in n?Ra(n)?4:a_(n)?9007199254740991:o_(n)?10:11:Q(28295,{value:n})}function Kt(n,e){if(n===e)return!0;const t=On(n);if(t!==On(e))return!1;switch(t){case 0:case 9007199254740991:return!0;case 1:return n.booleanValue===e.booleanValue;case 4:return fi(n).isEqual(fi(e));case 3:return(function(i,r){if(typeof i.timestampValue=="string"&&typeof r.timestampValue=="string"&&i.timestampValue.length===r.timestampValue.length)return i.timestampValue===r.timestampValue;const a=Dn(i.timestampValue),l=Dn(r.timestampValue);return a.seconds===l.seconds&&a.nanos===l.nanos})(n,e);case 5:return n.stringValue===e.stringValue;case 6:return(function(i,r){return kn(i.bytesValue).isEqual(kn(r.bytesValue))})(n,e);case 7:return n.referenceValue===e.referenceValue;case 8:return(function(i,r){return Pe(i.geoPointValue.latitude)===Pe(r.geoPointValue.latitude)&&Pe(i.geoPointValue.longitude)===Pe(r.geoPointValue.longitude)})(n,e);case 2:return(function(i,r){if("integerValue"in i&&"integerValue"in r)return Pe(i.integerValue)===Pe(r.integerValue);if("doubleValue"in i&&"doubleValue"in r){const a=Pe(i.doubleValue),l=Pe(r.doubleValue);return a===l?Nr(a)===Nr(l):isNaN(a)&&isNaN(l)}return!1})(n,e);case 9:return Ts(n.arrayValue.values||[],e.arrayValue.values||[],Kt);case 10:case 11:return(function(i,r){const a=i.mapValue.fields||{},l=r.mapValue.fields||{};if(Gc(a)!==Gc(l))return!1;for(const u in a)if(a.hasOwnProperty(u)&&(l[u]===void 0||!Kt(a[u],l[u])))return!1;return!0})(n,e);default:return Q(52216,{left:n})}}function gi(n,e){return(n.values||[]).find((t=>Kt(t,e)))!==void 0}function As(n,e){if(n===e)return 0;const t=On(n),s=On(e);if(t!==s)return te(t,s);switch(t){case 0:case 9007199254740991:return 0;case 1:return te(n.booleanValue,e.booleanValue);case 2:return(function(r,a){const l=Pe(r.integerValue||r.doubleValue),u=Pe(a.integerValue||a.doubleValue);return l<u?-1:l>u?1:l===u?0:isNaN(l)?isNaN(u)?0:-1:1})(n,e);case 3:return zc(n.timestampValue,e.timestampValue);case 4:return zc(fi(n),fi(e));case 5:return Yo(n.stringValue,e.stringValue);case 6:return(function(r,a){const l=kn(r),u=kn(a);return l.compareTo(u)})(n.bytesValue,e.bytesValue);case 7:return(function(r,a){const l=r.split("/"),u=a.split("/");for(let f=0;f<l.length&&f<u.length;f++){const p=te(l[f],u[f]);if(p!==0)return p}return te(l.length,u.length)})(n.referenceValue,e.referenceValue);case 8:return(function(r,a){const l=te(Pe(r.latitude),Pe(a.latitude));return l!==0?l:te(Pe(r.longitude),Pe(a.longitude))})(n.geoPointValue,e.geoPointValue);case 9:return Hc(n.arrayValue,e.arrayValue);case 10:return(function(r,a){var l,u,f,p;const m=r.fields||{},_=a.fields||{},A=(l=m[Rr])===null||l===void 0?void 0:l.arrayValue,R=(u=_[Rr])===null||u===void 0?void 0:u.arrayValue,k=te(((f=A?.values)===null||f===void 0?void 0:f.length)||0,((p=R?.values)===null||p===void 0?void 0:p.length)||0);return k!==0?k:Hc(A,R)})(n.mapValue,e.mapValue);case 11:return(function(r,a){if(r===nr.mapValue&&a===nr.mapValue)return 0;if(r===nr.mapValue)return 1;if(a===nr.mapValue)return-1;const l=r.fields||{},u=Object.keys(l),f=a.fields||{},p=Object.keys(f);u.sort(),p.sort();for(let m=0;m<u.length&&m<p.length;++m){const _=Yo(u[m],p[m]);if(_!==0)return _;const A=As(l[u[m]],f[p[m]]);if(A!==0)return A}return te(u.length,p.length)})(n.mapValue,e.mapValue);default:throw Q(23264,{le:t})}}function zc(n,e){if(typeof n=="string"&&typeof e=="string"&&n.length===e.length)return te(n,e);const t=Dn(n),s=Dn(e),i=te(t.seconds,s.seconds);return i!==0?i:te(t.nanos,s.nanos)}function Hc(n,e){const t=n.values||[],s=e.values||[];for(let i=0;i<t.length&&i<s.length;++i){const r=As(t[i],s[i]);if(r)return r}return te(t.length,s.length)}function Ns(n){return Ko(n)}function Ko(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?(function(t){const s=Dn(t);return`time(${s.seconds},${s.nanos})`})(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?(function(t){return kn(t).toBase64()})(n.bytesValue):"referenceValue"in n?(function(t){return j.fromName(t).toString()})(n.referenceValue):"geoPointValue"in n?(function(t){return`geo(${t.latitude},${t.longitude})`})(n.geoPointValue):"arrayValue"in n?(function(t){let s="[",i=!0;for(const r of t.values||[])i?i=!1:s+=",",s+=Ko(r);return s+"]"})(n.arrayValue):"mapValue"in n?(function(t){const s=Object.keys(t.fields||{}).sort();let i="{",r=!0;for(const a of s)r?r=!1:i+=",",i+=`${a}:${Ko(t.fields[a])}`;return i+"}"})(n.mapValue):Q(61005,{value:n})}function fr(n){switch(On(n)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:const e=Hr(n);return e?16+fr(e):16;case 5:return 2*n.stringValue.length;case 6:return kn(n.bytesValue).approximateByteSize();case 7:return n.referenceValue.length;case 9:return(function(s){return(s.values||[]).reduce(((i,r)=>i+fr(r)),0)})(n.arrayValue);case 10:case 11:return(function(s){let i=0;return Mn(s.fields,((r,a)=>{i+=r.length+fr(a)})),i})(n.mapValue);default:throw Q(13486,{value:n})}}function Wc(n,e){return{referenceValue:`projects/${n.projectId}/databases/${n.database}/documents/${e.path.canonicalString()}`}}function Qo(n){return!!n&&"integerValue"in n}function Sa(n){return!!n&&"arrayValue"in n}function Yc(n){return!!n&&"nullValue"in n}function Kc(n){return!!n&&"doubleValue"in n&&isNaN(Number(n.doubleValue))}function pr(n){return!!n&&"mapValue"in n}function o_(n){var e,t;return((t=(((e=n?.mapValue)===null||e===void 0?void 0:e.fields)||{})[Qd])===null||t===void 0?void 0:t.stringValue)===Xd}function ri(n){if(n.geoPointValue)return{geoPointValue:Object.assign({},n.geoPointValue)};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:Object.assign({},n.timestampValue)};if(n.mapValue){const e={mapValue:{fields:{}}};return Mn(n.mapValue.fields,((t,s)=>e.mapValue.fields[t]=ri(s))),e}if(n.arrayValue){const e={arrayValue:{values:[]}};for(let t=0;t<(n.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=ri(n.arrayValue.values[t]);return e}return Object.assign({},n)}function a_(n){return(((n.mapValue||{}).fields||{}).__type__||{}).stringValue===r_}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mt{constructor(e){this.value=e}static empty(){return new mt({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let s=0;s<e.length-1;++s)if(t=(t.mapValue.fields||{})[e.get(s)],!pr(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=ri(t)}setAll(e){let t=Xe.emptyPath(),s={},i=[];e.forEach(((a,l)=>{if(!t.isImmediateParentOf(l)){const u=this.getFieldsMap(t);this.applyChanges(u,s,i),s={},i=[],t=l.popLast()}a?s[l.lastSegment()]=ri(a):i.push(l.lastSegment())}));const r=this.getFieldsMap(t);this.applyChanges(r,s,i)}delete(e){const t=this.field(e.popLast());pr(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return Kt(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let s=0;s<e.length;++s){let i=t.mapValue.fields[e.get(s)];pr(i)&&i.mapValue.fields||(i={mapValue:{fields:{}}},t.mapValue.fields[e.get(s)]=i),t=i}return t.mapValue.fields}applyChanges(e,t,s){Mn(t,((i,r)=>e[i]=r));for(const i of s)delete e[i]}clone(){return new mt(ri(this.value))}}function Jd(n){const e=[];return Mn(n.fields,((t,s)=>{const i=new Xe([t]);if(pr(s)){const r=Jd(s.mapValue).fields;if(r.length===0)e.push(i);else for(const a of r)e.push(i.child(a))}else e.push(i)})),new It(e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class rt{constructor(e,t,s,i,r,a,l){this.key=e,this.documentType=t,this.version=s,this.readTime=i,this.createTime=r,this.data=a,this.documentState=l}static newInvalidDocument(e){return new rt(e,0,X.min(),X.min(),X.min(),mt.empty(),0)}static newFoundDocument(e,t,s,i){return new rt(e,1,t,X.min(),s,i,0)}static newNoDocument(e,t){return new rt(e,2,t,X.min(),X.min(),mt.empty(),0)}static newUnknownDocument(e,t){return new rt(e,3,t,X.min(),X.min(),mt.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(X.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=mt.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=mt.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=X.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof rt&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new rt(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Sr{constructor(e,t){this.position=e,this.inclusive=t}}function Qc(n,e,t){let s=0;for(let i=0;i<n.position.length;i++){const r=e[i],a=n.position[i];if(r.field.isKeyField()?s=j.comparator(j.fromName(a.referenceValue),t.key):s=As(a,t.data.field(r.field)),r.dir==="desc"&&(s*=-1),s!==0)break}return s}function Xc(n,e){if(n===null)return e===null;if(e===null||n.inclusive!==e.inclusive||n.position.length!==e.position.length)return!1;for(let t=0;t<n.position.length;t++)if(!Kt(n.position[t],e.position[t]))return!1;return!0}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mi{constructor(e,t="asc"){this.field=e,this.dir=t}}function l_(n,e){return n.dir===e.dir&&n.field.isEqual(e.field)}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Zd{}class xe extends Zd{constructor(e,t,s){super(),this.field=e,this.op=t,this.value=s}static create(e,t,s){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,s):new u_(e,t,s):t==="array-contains"?new f_(e,s):t==="in"?new p_(e,s):t==="not-in"?new g_(e,s):t==="array-contains-any"?new m_(e,s):new xe(e,t,s)}static createKeyFieldInFilter(e,t,s){return t==="in"?new d_(e,s):new h_(e,s)}matches(e){const t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(As(t,this.value)):t!==null&&On(this.value)===On(t)&&this.matchesComparison(As(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return Q(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class xt extends Zd{constructor(e,t){super(),this.filters=e,this.op=t,this.he=null}static create(e,t){return new xt(e,t)}matches(e){return eh(this)?this.filters.find((t=>!t.matches(e)))===void 0:this.filters.find((t=>t.matches(e)))!==void 0}getFlattenedFilters(){return this.he!==null||(this.he=this.filters.reduce(((e,t)=>e.concat(t.getFlattenedFilters())),[])),this.he}getFilters(){return Object.assign([],this.filters)}}function eh(n){return n.op==="and"}function th(n){return c_(n)&&eh(n)}function c_(n){for(const e of n.filters)if(e instanceof xt)return!1;return!0}function Xo(n){if(n instanceof xe)return n.field.canonicalString()+n.op.toString()+Ns(n.value);if(th(n))return n.filters.map((e=>Xo(e))).join(",");{const e=n.filters.map((t=>Xo(t))).join(",");return`${n.op}(${e})`}}function nh(n,e){return n instanceof xe?(function(s,i){return i instanceof xe&&s.op===i.op&&s.field.isEqual(i.field)&&Kt(s.value,i.value)})(n,e):n instanceof xt?(function(s,i){return i instanceof xt&&s.op===i.op&&s.filters.length===i.filters.length?s.filters.reduce(((r,a,l)=>r&&nh(a,i.filters[l])),!0):!1})(n,e):void Q(19439)}function sh(n){return n instanceof xe?(function(t){return`${t.field.canonicalString()} ${t.op} ${Ns(t.value)}`})(n):n instanceof xt?(function(t){return t.op.toString()+" {"+t.getFilters().map(sh).join(" ,")+"}"})(n):"Filter"}class u_ extends xe{constructor(e,t,s){super(e,t,s),this.key=j.fromName(s.referenceValue)}matches(e){const t=j.comparator(e.key,this.key);return this.matchesComparison(t)}}class d_ extends xe{constructor(e,t){super(e,"in",t),this.keys=ih("in",t)}matches(e){return this.keys.some((t=>t.isEqual(e.key)))}}class h_ extends xe{constructor(e,t){super(e,"not-in",t),this.keys=ih("not-in",t)}matches(e){return!this.keys.some((t=>t.isEqual(e.key)))}}function ih(n,e){var t;return(((t=e.arrayValue)===null||t===void 0?void 0:t.values)||[]).map((s=>j.fromName(s.referenceValue)))}class f_ extends xe{constructor(e,t){super(e,"array-contains",t)}matches(e){const t=e.data.field(this.field);return Sa(t)&&gi(t.arrayValue,this.value)}}class p_ extends xe{constructor(e,t){super(e,"in",t)}matches(e){const t=e.data.field(this.field);return t!==null&&gi(this.value.arrayValue,t)}}class g_ extends xe{constructor(e,t){super(e,"not-in",t)}matches(e){if(gi(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!gi(this.value.arrayValue,t)}}class m_ extends xe{constructor(e,t){super(e,"array-contains-any",t)}matches(e){const t=e.data.field(this.field);return!(!Sa(t)||!t.arrayValue.values)&&t.arrayValue.values.some((s=>gi(this.value.arrayValue,s)))}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class y_{constructor(e,t=null,s=[],i=[],r=null,a=null,l=null){this.path=e,this.collectionGroup=t,this.orderBy=s,this.filters=i,this.limit=r,this.startAt=a,this.endAt=l,this.Pe=null}}function Jc(n,e=null,t=[],s=[],i=null,r=null,a=null){return new y_(n,e,t,s,i,r,a)}function Pa(n){const e=J(n);if(e.Pe===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map((s=>Xo(s))).join(","),t+="|ob:",t+=e.orderBy.map((s=>(function(r){return r.field.canonicalString()+r.dir})(s))).join(","),zr(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map((s=>Ns(s))).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map((s=>Ns(s))).join(",")),e.Pe=t}return e.Pe}function Da(n,e){if(n.limit!==e.limit||n.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<n.orderBy.length;t++)if(!l_(n.orderBy[t],e.orderBy[t]))return!1;if(n.filters.length!==e.filters.length)return!1;for(let t=0;t<n.filters.length;t++)if(!nh(n.filters[t],e.filters[t]))return!1;return n.collectionGroup===e.collectionGroup&&!!n.path.isEqual(e.path)&&!!Xc(n.startAt,e.startAt)&&Xc(n.endAt,e.endAt)}function Jo(n){return j.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ls{constructor(e,t=null,s=[],i=[],r=null,a="F",l=null,u=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=s,this.filters=i,this.limit=r,this.limitType=a,this.startAt=l,this.endAt=u,this.Te=null,this.Ie=null,this.de=null,this.startAt,this.endAt}}function __(n,e,t,s,i,r,a,l){return new Ls(n,e,t,s,i,r,a,l)}function Wr(n){return new Ls(n)}function Zc(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function rh(n){return n.collectionGroup!==null}function oi(n){const e=J(n);if(e.Te===null){e.Te=[];const t=new Set;for(const r of e.explicitOrderBy)e.Te.push(r),t.add(r.field.canonicalString());const s=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(a){let l=new Ue(Xe.comparator);return a.filters.forEach((u=>{u.getFlattenedFilters().forEach((f=>{f.isInequality()&&(l=l.add(f.field))}))})),l})(e).forEach((r=>{t.has(r.canonicalString())||r.isKeyField()||e.Te.push(new mi(r,s))})),t.has(Xe.keyField().canonicalString())||e.Te.push(new mi(Xe.keyField(),s))}return e.Te}function zt(n){const e=J(n);return e.Ie||(e.Ie=v_(e,oi(n))),e.Ie}function v_(n,e){if(n.limitType==="F")return Jc(n.path,n.collectionGroup,e,n.filters,n.limit,n.startAt,n.endAt);{e=e.map((i=>{const r=i.dir==="desc"?"asc":"desc";return new mi(i.field,r)}));const t=n.endAt?new Sr(n.endAt.position,n.endAt.inclusive):null,s=n.startAt?new Sr(n.startAt.position,n.startAt.inclusive):null;return Jc(n.path,n.collectionGroup,e,n.filters,n.limit,t,s)}}function Zo(n,e){const t=n.filters.concat([e]);return new Ls(n.path,n.collectionGroup,n.explicitOrderBy.slice(),t,n.limit,n.limitType,n.startAt,n.endAt)}function Pr(n,e,t){return new Ls(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),e,t,n.startAt,n.endAt)}function Yr(n,e){return Da(zt(n),zt(e))&&n.limitType===e.limitType}function oh(n){return`${Pa(zt(n))}|lt:${n.limitType}`}function gs(n){return`Query(target=${(function(t){let s=t.path.canonicalString();return t.collectionGroup!==null&&(s+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(s+=`, filters: [${t.filters.map((i=>sh(i))).join(", ")}]`),zr(t.limit)||(s+=", limit: "+t.limit),t.orderBy.length>0&&(s+=`, orderBy: [${t.orderBy.map((i=>(function(a){return`${a.field.canonicalString()} (${a.dir})`})(i))).join(", ")}]`),t.startAt&&(s+=", startAt: ",s+=t.startAt.inclusive?"b:":"a:",s+=t.startAt.position.map((i=>Ns(i))).join(",")),t.endAt&&(s+=", endAt: ",s+=t.endAt.inclusive?"a:":"b:",s+=t.endAt.position.map((i=>Ns(i))).join(",")),`Target(${s})`})(zt(n))}; limitType=${n.limitType})`}function Kr(n,e){return e.isFoundDocument()&&(function(s,i){const r=i.key.path;return s.collectionGroup!==null?i.key.hasCollectionId(s.collectionGroup)&&s.path.isPrefixOf(r):j.isDocumentKey(s.path)?s.path.isEqual(r):s.path.isImmediateParentOf(r)})(n,e)&&(function(s,i){for(const r of oi(s))if(!r.field.isKeyField()&&i.data.field(r.field)===null)return!1;return!0})(n,e)&&(function(s,i){for(const r of s.filters)if(!r.matches(i))return!1;return!0})(n,e)&&(function(s,i){return!(s.startAt&&!(function(a,l,u){const f=Qc(a,l,u);return a.inclusive?f<=0:f<0})(s.startAt,oi(s),i)||s.endAt&&!(function(a,l,u){const f=Qc(a,l,u);return a.inclusive?f>=0:f>0})(s.endAt,oi(s),i))})(n,e)}function I_(n){return n.collectionGroup||(n.path.length%2==1?n.path.lastSegment():n.path.get(n.path.length-2))}function ah(n){return(e,t)=>{let s=!1;for(const i of oi(n)){const r=E_(i,e,t);if(r!==0)return r;s=s||i.field.isKeyField()}return 0}}function E_(n,e,t){const s=n.field.isKeyField()?j.comparator(e.key,t.key):(function(r,a,l){const u=a.data.field(r),f=l.data.field(r);return u!==null&&f!==null?As(u,f):Q(42886)})(n.field,e,t);switch(n.dir){case"asc":return s;case"desc":return-1*s;default:return Q(19790,{direction:n.dir})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class is{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){const t=this.mapKeyFn(e),s=this.inner[t];if(s!==void 0){for(const[i,r]of s)if(this.equalsFn(i,e))return r}}has(e){return this.get(e)!==void 0}set(e,t){const s=this.mapKeyFn(e),i=this.inner[s];if(i===void 0)return this.inner[s]=[[e,t]],void this.innerSize++;for(let r=0;r<i.length;r++)if(this.equalsFn(i[r][0],e))return void(i[r]=[e,t]);i.push([e,t]),this.innerSize++}delete(e){const t=this.mapKeyFn(e),s=this.inner[t];if(s===void 0)return!1;for(let i=0;i<s.length;i++)if(this.equalsFn(s[i][0],e))return s.length===1?delete this.inner[t]:s.splice(i,1),this.innerSize--,!0;return!1}forEach(e){Mn(this.inner,((t,s)=>{for(const[i,r]of s)e(i,r)}))}isEmpty(){return jd(this.inner)}size(){return this.innerSize}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const b_=new Ne(j.comparator);function cn(){return b_}const lh=new Ne(j.comparator);function Zs(...n){let e=lh;for(const t of n)e=e.insert(t.key,t);return e}function ch(n){let e=lh;return n.forEach(((t,s)=>e=e.insert(t,s.overlayedDocument))),e}function Yn(){return ai()}function uh(){return ai()}function ai(){return new is((n=>n.toString()),((n,e)=>n.isEqual(e)))}const w_=new Ne(j.comparator),T_=new Ue(j.comparator);function oe(...n){let e=T_;for(const t of n)e=e.add(t);return e}const A_=new Ue(te);function N_(){return A_}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ka(n,e){if(n.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:Nr(e)?"-0":e}}function dh(n){return{integerValue:""+n}}function C_(n,e){return e_(e)?dh(e):ka(n,e)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Qr{constructor(){this._=void 0}}function R_(n,e,t){return n instanceof Dr?(function(i,r){const a={fields:{[Wd]:{stringValue:Hd},[Kd]:{timestampValue:{seconds:i.seconds,nanos:i.nanoseconds}}}};return r&&Ra(r)&&(r=Hr(r)),r&&(a.fields[Yd]=r),{mapValue:a}})(t,e):n instanceof yi?fh(n,e):n instanceof _i?ph(n,e):(function(i,r){const a=hh(i,r),l=eu(a)+eu(i.Ee);return Qo(a)&&Qo(i.Ee)?dh(l):ka(i.serializer,l)})(n,e)}function S_(n,e,t){return n instanceof yi?fh(n,e):n instanceof _i?ph(n,e):t}function hh(n,e){return n instanceof kr?(function(s){return Qo(s)||(function(r){return!!r&&"doubleValue"in r})(s)})(e)?e:{integerValue:0}:null}class Dr extends Qr{}class yi extends Qr{constructor(e){super(),this.elements=e}}function fh(n,e){const t=gh(e);for(const s of n.elements)t.some((i=>Kt(i,s)))||t.push(s);return{arrayValue:{values:t}}}class _i extends Qr{constructor(e){super(),this.elements=e}}function ph(n,e){let t=gh(e);for(const s of n.elements)t=t.filter((i=>!Kt(i,s)));return{arrayValue:{values:t}}}class kr extends Qr{constructor(e,t){super(),this.serializer=e,this.Ee=t}}function eu(n){return Pe(n.integerValue||n.doubleValue)}function gh(n){return Sa(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}function P_(n,e){return n.field.isEqual(e.field)&&(function(s,i){return s instanceof yi&&i instanceof yi||s instanceof _i&&i instanceof _i?Ts(s.elements,i.elements,Kt):s instanceof kr&&i instanceof kr?Kt(s.Ee,i.Ee):s instanceof Dr&&i instanceof Dr})(n.transform,e.transform)}class D_{constructor(e,t){this.version=e,this.transformResults=t}}class ut{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new ut}static exists(e){return new ut(void 0,e)}static updateTime(e){return new ut(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}}function gr(n,e){return n.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(n.updateTime):n.exists===void 0||n.exists===e.isFoundDocument()}class Xr{}function mh(n,e){if(!n.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return n.isNoDocument()?new Jr(n.key,ut.none()):new Ni(n.key,n.data,ut.none());{const t=n.data,s=mt.empty();let i=new Ue(Xe.comparator);for(let r of e.fields)if(!i.has(r)){let a=t.field(r);a===null&&r.length>1&&(r=r.popLast(),a=t.field(r)),a===null?s.delete(r):s.set(r,a),i=i.add(r)}return new Bn(n.key,s,new It(i.toArray()),ut.none())}}function k_(n,e,t){n instanceof Ni?(function(i,r,a){const l=i.value.clone(),u=nu(i.fieldTransforms,r,a.transformResults);l.setAll(u),r.convertToFoundDocument(a.version,l).setHasCommittedMutations()})(n,e,t):n instanceof Bn?(function(i,r,a){if(!gr(i.precondition,r))return void r.convertToUnknownDocument(a.version);const l=nu(i.fieldTransforms,r,a.transformResults),u=r.data;u.setAll(yh(i)),u.setAll(l),r.convertToFoundDocument(a.version,u).setHasCommittedMutations()})(n,e,t):(function(i,r,a){r.convertToNoDocument(a.version).setHasCommittedMutations()})(0,e,t)}function li(n,e,t,s){return n instanceof Ni?(function(r,a,l,u){if(!gr(r.precondition,a))return l;const f=r.value.clone(),p=su(r.fieldTransforms,u,a);return f.setAll(p),a.convertToFoundDocument(a.version,f).setHasLocalMutations(),null})(n,e,t,s):n instanceof Bn?(function(r,a,l,u){if(!gr(r.precondition,a))return l;const f=su(r.fieldTransforms,u,a),p=a.data;return p.setAll(yh(r)),p.setAll(f),a.convertToFoundDocument(a.version,p).setHasLocalMutations(),l===null?null:l.unionWith(r.fieldMask.fields).unionWith(r.fieldTransforms.map((m=>m.field)))})(n,e,t,s):(function(r,a,l){return gr(r.precondition,a)?(a.convertToNoDocument(a.version).setHasLocalMutations(),null):l})(n,e,t)}function O_(n,e){let t=null;for(const s of n.fieldTransforms){const i=e.data.field(s.field),r=hh(s.transform,i||null);r!=null&&(t===null&&(t=mt.empty()),t.set(s.field,r))}return t||null}function tu(n,e){return n.type===e.type&&!!n.key.isEqual(e.key)&&!!n.precondition.isEqual(e.precondition)&&!!(function(s,i){return s===void 0&&i===void 0||!(!s||!i)&&Ts(s,i,((r,a)=>P_(r,a)))})(n.fieldTransforms,e.fieldTransforms)&&(n.type===0?n.value.isEqual(e.value):n.type!==1||n.data.isEqual(e.data)&&n.fieldMask.isEqual(e.fieldMask))}class Ni extends Xr{constructor(e,t,s,i=[]){super(),this.key=e,this.value=t,this.precondition=s,this.fieldTransforms=i,this.type=0}getFieldMask(){return null}}class Bn extends Xr{constructor(e,t,s,i,r=[]){super(),this.key=e,this.data=t,this.fieldMask=s,this.precondition=i,this.fieldTransforms=r,this.type=1}getFieldMask(){return this.fieldMask}}function yh(n){const e=new Map;return n.fieldMask.fields.forEach((t=>{if(!t.isEmpty()){const s=n.data.field(t);e.set(t,s)}})),e}function nu(n,e,t){const s=new Map;he(n.length===t.length,32656,{Ae:t.length,Re:n.length});for(let i=0;i<t.length;i++){const r=n[i],a=r.transform,l=e.data.field(r.field);s.set(r.field,S_(a,l,t[i]))}return s}function su(n,e,t){const s=new Map;for(const i of n){const r=i.transform,a=t.data.field(i.field);s.set(i.field,R_(r,a,e))}return s}class Jr extends Xr{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class V_ extends Xr{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class L_{constructor(e,t,s,i){this.batchId=e,this.localWriteTime=t,this.baseMutations=s,this.mutations=i}applyToRemoteDocument(e,t){const s=t.mutationResults;for(let i=0;i<this.mutations.length;i++){const r=this.mutations[i];r.key.isEqual(e.key)&&k_(r,e,s[i])}}applyToLocalView(e,t){for(const s of this.baseMutations)s.key.isEqual(e.key)&&(t=li(s,e,t,this.localWriteTime));for(const s of this.mutations)s.key.isEqual(e.key)&&(t=li(s,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){const s=uh();return this.mutations.forEach((i=>{const r=e.get(i.key),a=r.overlayedDocument;let l=this.applyToLocalView(a,r.mutatedFields);l=t.has(i.key)?null:l;const u=mh(a,l);u!==null&&s.set(i.key,u),a.isValidDocument()||a.convertToNoDocument(X.min())})),s}keys(){return this.mutations.reduce(((e,t)=>e.add(t.key)),oe())}isEqual(e){return this.batchId===e.batchId&&Ts(this.mutations,e.mutations,((t,s)=>tu(t,s)))&&Ts(this.baseMutations,e.baseMutations,((t,s)=>tu(t,s)))}}class Oa{constructor(e,t,s,i){this.batch=e,this.commitVersion=t,this.mutationResults=s,this.docVersions=i}static from(e,t,s){he(e.mutations.length===s.length,58842,{Ve:e.mutations.length,me:s.length});let i=(function(){return w_})();const r=e.mutations;for(let a=0;a<r.length;a++)i=i.insert(r[a].key,s[a].version);return new Oa(e,t,s,i)}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class x_{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class F_{constructor(e,t){this.count=e,this.unchangedNames=t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Le,le;function M_(n){switch(n){case S.OK:return Q(64938);case S.CANCELLED:case S.UNKNOWN:case S.DEADLINE_EXCEEDED:case S.RESOURCE_EXHAUSTED:case S.INTERNAL:case S.UNAVAILABLE:case S.UNAUTHENTICATED:return!1;case S.INVALID_ARGUMENT:case S.NOT_FOUND:case S.ALREADY_EXISTS:case S.PERMISSION_DENIED:case S.FAILED_PRECONDITION:case S.ABORTED:case S.OUT_OF_RANGE:case S.UNIMPLEMENTED:case S.DATA_LOSS:return!0;default:return Q(15467,{code:n})}}function _h(n){if(n===void 0)return ln("GRPC error has no .code"),S.UNKNOWN;switch(n){case Le.OK:return S.OK;case Le.CANCELLED:return S.CANCELLED;case Le.UNKNOWN:return S.UNKNOWN;case Le.DEADLINE_EXCEEDED:return S.DEADLINE_EXCEEDED;case Le.RESOURCE_EXHAUSTED:return S.RESOURCE_EXHAUSTED;case Le.INTERNAL:return S.INTERNAL;case Le.UNAVAILABLE:return S.UNAVAILABLE;case Le.UNAUTHENTICATED:return S.UNAUTHENTICATED;case Le.INVALID_ARGUMENT:return S.INVALID_ARGUMENT;case Le.NOT_FOUND:return S.NOT_FOUND;case Le.ALREADY_EXISTS:return S.ALREADY_EXISTS;case Le.PERMISSION_DENIED:return S.PERMISSION_DENIED;case Le.FAILED_PRECONDITION:return S.FAILED_PRECONDITION;case Le.ABORTED:return S.ABORTED;case Le.OUT_OF_RANGE:return S.OUT_OF_RANGE;case Le.UNIMPLEMENTED:return S.UNIMPLEMENTED;case Le.DATA_LOSS:return S.DATA_LOSS;default:return Q(39323,{code:n})}}(le=Le||(Le={}))[le.OK=0]="OK",le[le.CANCELLED=1]="CANCELLED",le[le.UNKNOWN=2]="UNKNOWN",le[le.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",le[le.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",le[le.NOT_FOUND=5]="NOT_FOUND",le[le.ALREADY_EXISTS=6]="ALREADY_EXISTS",le[le.PERMISSION_DENIED=7]="PERMISSION_DENIED",le[le.UNAUTHENTICATED=16]="UNAUTHENTICATED",le[le.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",le[le.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",le[le.ABORTED=10]="ABORTED",le[le.OUT_OF_RANGE=11]="OUT_OF_RANGE",le[le.UNIMPLEMENTED=12]="UNIMPLEMENTED",le[le.INTERNAL=13]="INTERNAL",le[le.UNAVAILABLE=14]="UNAVAILABLE",le[le.DATA_LOSS=15]="DATA_LOSS";/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const B_=new Cn([4294967295,4294967295],0);function iu(n){const e=qd().encode(n),t=new kd;return t.update(e),new Uint8Array(t.digest())}function ru(n){const e=new DataView(n.buffer),t=e.getUint32(0,!0),s=e.getUint32(4,!0),i=e.getUint32(8,!0),r=e.getUint32(12,!0);return[new Cn([t,s],0),new Cn([i,r],0)]}class Va{constructor(e,t,s){if(this.bitmap=e,this.padding=t,this.hashCount=s,t<0||t>=8)throw new ei(`Invalid padding: ${t}`);if(s<0)throw new ei(`Invalid hash count: ${s}`);if(e.length>0&&this.hashCount===0)throw new ei(`Invalid hash count: ${s}`);if(e.length===0&&t!==0)throw new ei(`Invalid padding when bitmap length is 0: ${t}`);this.fe=8*e.length-t,this.ge=Cn.fromNumber(this.fe)}pe(e,t,s){let i=e.add(t.multiply(Cn.fromNumber(s)));return i.compare(B_)===1&&(i=new Cn([i.getBits(0),i.getBits(1)],0)),i.modulo(this.ge).toNumber()}ye(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.fe===0)return!1;const t=iu(e),[s,i]=ru(t);for(let r=0;r<this.hashCount;r++){const a=this.pe(s,i,r);if(!this.ye(a))return!1}return!0}static create(e,t,s){const i=e%8==0?0:8-e%8,r=new Uint8Array(Math.ceil(e/8)),a=new Va(r,i,t);return s.forEach((l=>a.insert(l))),a}insert(e){if(this.fe===0)return;const t=iu(e),[s,i]=ru(t);for(let r=0;r<this.hashCount;r++){const a=this.pe(s,i,r);this.we(a)}}we(e){const t=Math.floor(e/8),s=e%8;this.bitmap[t]|=1<<s}}class ei extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Zr{constructor(e,t,s,i,r){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=s,this.documentUpdates=i,this.resolvedLimboDocuments=r}static createSynthesizedRemoteEventForCurrentChange(e,t,s){const i=new Map;return i.set(e,Ci.createSynthesizedTargetChangeForCurrentChange(e,t,s)),new Zr(X.min(),i,new Ne(te),cn(),oe())}}class Ci{constructor(e,t,s,i,r){this.resumeToken=e,this.current=t,this.addedDocuments=s,this.modifiedDocuments=i,this.removedDocuments=r}static createSynthesizedTargetChangeForCurrentChange(e,t,s){return new Ci(s,t,oe(),oe(),oe())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mr{constructor(e,t,s,i){this.Se=e,this.removedTargetIds=t,this.key=s,this.be=i}}class vh{constructor(e,t){this.targetId=e,this.De=t}}class Ih{constructor(e,t,s=Je.EMPTY_BYTE_STRING,i=null){this.state=e,this.targetIds=t,this.resumeToken=s,this.cause=i}}class ou{constructor(){this.ve=0,this.Ce=au(),this.Fe=Je.EMPTY_BYTE_STRING,this.Me=!1,this.xe=!0}get current(){return this.Me}get resumeToken(){return this.Fe}get Oe(){return this.ve!==0}get Ne(){return this.xe}Be(e){e.approximateByteSize()>0&&(this.xe=!0,this.Fe=e)}Le(){let e=oe(),t=oe(),s=oe();return this.Ce.forEach(((i,r)=>{switch(r){case 0:e=e.add(i);break;case 2:t=t.add(i);break;case 1:s=s.add(i);break;default:Q(38017,{changeType:r})}})),new Ci(this.Fe,this.Me,e,t,s)}ke(){this.xe=!1,this.Ce=au()}qe(e,t){this.xe=!0,this.Ce=this.Ce.insert(e,t)}Qe(e){this.xe=!0,this.Ce=this.Ce.remove(e)}$e(){this.ve+=1}Ue(){this.ve-=1,he(this.ve>=0,3241,{ve:this.ve})}Ke(){this.xe=!0,this.Me=!0}}class q_{constructor(e){this.We=e,this.Ge=new Map,this.ze=cn(),this.je=sr(),this.Je=sr(),this.He=new Ne(te)}Ye(e){for(const t of e.Se)e.be&&e.be.isFoundDocument()?this.Ze(t,e.be):this.Xe(t,e.key,e.be);for(const t of e.removedTargetIds)this.Xe(t,e.key,e.be)}et(e){this.forEachTarget(e,(t=>{const s=this.tt(t);switch(e.state){case 0:this.nt(t)&&s.Be(e.resumeToken);break;case 1:s.Ue(),s.Oe||s.ke(),s.Be(e.resumeToken);break;case 2:s.Ue(),s.Oe||this.removeTarget(t);break;case 3:this.nt(t)&&(s.Ke(),s.Be(e.resumeToken));break;case 4:this.nt(t)&&(this.rt(t),s.Be(e.resumeToken));break;default:Q(56790,{state:e.state})}}))}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.Ge.forEach(((s,i)=>{this.nt(i)&&t(i)}))}it(e){const t=e.targetId,s=e.De.count,i=this.st(t);if(i){const r=i.target;if(Jo(r))if(s===0){const a=new j(r.path);this.Xe(t,a,rt.newNoDocument(a,X.min()))}else he(s===1,20013,{expectedCount:s});else{const a=this.ot(t);if(a!==s){const l=this._t(e),u=l?this.ut(l,e,a):1;if(u!==0){this.rt(t);const f=u===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.He=this.He.insert(t,f)}}}}}_t(e){const t=e.De.unchangedNames;if(!t||!t.bits)return null;const{bits:{bitmap:s="",padding:i=0},hashCount:r=0}=t;let a,l;try{a=kn(s).toUint8Array()}catch(u){if(u instanceof zd)return Sn("Decoding the base64 bloom filter in existence filter failed ("+u.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw u}try{l=new Va(a,i,r)}catch(u){return Sn(u instanceof ei?"BloomFilter error: ":"Applying bloom filter failed: ",u),null}return l.fe===0?null:l}ut(e,t,s){return t.De.count===s-this.ht(e,t.targetId)?0:2}ht(e,t){const s=this.We.getRemoteKeysForTarget(t);let i=0;return s.forEach((r=>{const a=this.We.lt(),l=`projects/${a.projectId}/databases/${a.database}/documents/${r.path.canonicalString()}`;e.mightContain(l)||(this.Xe(t,r,null),i++)})),i}Pt(e){const t=new Map;this.Ge.forEach(((r,a)=>{const l=this.st(a);if(l){if(r.current&&Jo(l.target)){const u=new j(l.target.path);this.Tt(u).has(a)||this.It(a,u)||this.Xe(a,u,rt.newNoDocument(u,e))}r.Ne&&(t.set(a,r.Le()),r.ke())}}));let s=oe();this.Je.forEach(((r,a)=>{let l=!0;a.forEachWhile((u=>{const f=this.st(u);return!f||f.purpose==="TargetPurposeLimboResolution"||(l=!1,!1)})),l&&(s=s.add(r))})),this.ze.forEach(((r,a)=>a.setReadTime(e)));const i=new Zr(e,t,this.He,this.ze,s);return this.ze=cn(),this.je=sr(),this.Je=sr(),this.He=new Ne(te),i}Ze(e,t){if(!this.nt(e))return;const s=this.It(e,t.key)?2:0;this.tt(e).qe(t.key,s),this.ze=this.ze.insert(t.key,t),this.je=this.je.insert(t.key,this.Tt(t.key).add(e)),this.Je=this.Je.insert(t.key,this.dt(t.key).add(e))}Xe(e,t,s){if(!this.nt(e))return;const i=this.tt(e);this.It(e,t)?i.qe(t,1):i.Qe(t),this.Je=this.Je.insert(t,this.dt(t).delete(e)),this.Je=this.Je.insert(t,this.dt(t).add(e)),s&&(this.ze=this.ze.insert(t,s))}removeTarget(e){this.Ge.delete(e)}ot(e){const t=this.tt(e).Le();return this.We.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}$e(e){this.tt(e).$e()}tt(e){let t=this.Ge.get(e);return t||(t=new ou,this.Ge.set(e,t)),t}dt(e){let t=this.Je.get(e);return t||(t=new Ue(te),this.Je=this.Je.insert(e,t)),t}Tt(e){let t=this.je.get(e);return t||(t=new Ue(te),this.je=this.je.insert(e,t)),t}nt(e){const t=this.st(e)!==null;return t||M("WatchChangeAggregator","Detected inactive target",e),t}st(e){const t=this.Ge.get(e);return t&&t.Oe?null:this.We.Et(e)}rt(e){this.Ge.set(e,new ou),this.We.getRemoteKeysForTarget(e).forEach((t=>{this.Xe(e,t,null)}))}It(e,t){return this.We.getRemoteKeysForTarget(e).has(t)}}function sr(){return new Ne(j.comparator)}function au(){return new Ne(j.comparator)}const U_={asc:"ASCENDING",desc:"DESCENDING"},$_={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},G_={and:"AND",or:"OR"};class j_{constructor(e,t){this.databaseId=e,this.useProto3Json=t}}function ea(n,e){return n.useProto3Json||zr(e)?e:{value:e}}function Or(n,e){return n.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function Eh(n,e){return n.useProto3Json?e.toBase64():e.toUint8Array()}function z_(n,e){return Or(n,e.toTimestamp())}function Ht(n){return he(!!n,49232),X.fromTimestamp((function(t){const s=Dn(t);return new Ae(s.seconds,s.nanos)})(n))}function La(n,e){return ta(n,e).canonicalString()}function ta(n,e){const t=(function(i){return new be(["projects",i.projectId,"databases",i.database])})(n).child("documents");return e===void 0?t:t.child(e)}function bh(n){const e=be.fromString(n);return he(Ch(e),10190,{key:e.toString()}),e}function na(n,e){return La(n.databaseId,e.path)}function Ao(n,e){const t=bh(e);if(t.get(1)!==n.databaseId.projectId)throw new L(S.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+n.databaseId.projectId);if(t.get(3)!==n.databaseId.database)throw new L(S.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+n.databaseId.database);return new j(Th(t))}function wh(n,e){return La(n.databaseId,e)}function H_(n){const e=bh(n);return e.length===4?be.emptyPath():Th(e)}function sa(n){return new be(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function Th(n){return he(n.length>4&&n.get(4)==="documents",29091,{key:n.toString()}),n.popFirst(5)}function lu(n,e,t){return{name:na(n,e),fields:t.value.mapValue.fields}}function W_(n,e){let t;if("targetChange"in e){e.targetChange;const s=(function(f){return f==="NO_CHANGE"?0:f==="ADD"?1:f==="REMOVE"?2:f==="CURRENT"?3:f==="RESET"?4:Q(39313,{state:f})})(e.targetChange.targetChangeType||"NO_CHANGE"),i=e.targetChange.targetIds||[],r=(function(f,p){return f.useProto3Json?(he(p===void 0||typeof p=="string",58123),Je.fromBase64String(p||"")):(he(p===void 0||p instanceof Buffer||p instanceof Uint8Array,16193),Je.fromUint8Array(p||new Uint8Array))})(n,e.targetChange.resumeToken),a=e.targetChange.cause,l=a&&(function(f){const p=f.code===void 0?S.UNKNOWN:_h(f.code);return new L(p,f.message||"")})(a);t=new Ih(s,i,r,l||null)}else if("documentChange"in e){e.documentChange;const s=e.documentChange;s.document,s.document.name,s.document.updateTime;const i=Ao(n,s.document.name),r=Ht(s.document.updateTime),a=s.document.createTime?Ht(s.document.createTime):X.min(),l=new mt({mapValue:{fields:s.document.fields}}),u=rt.newFoundDocument(i,r,a,l),f=s.targetIds||[],p=s.removedTargetIds||[];t=new mr(f,p,u.key,u)}else if("documentDelete"in e){e.documentDelete;const s=e.documentDelete;s.document;const i=Ao(n,s.document),r=s.readTime?Ht(s.readTime):X.min(),a=rt.newNoDocument(i,r),l=s.removedTargetIds||[];t=new mr([],l,a.key,a)}else if("documentRemove"in e){e.documentRemove;const s=e.documentRemove;s.document;const i=Ao(n,s.document),r=s.removedTargetIds||[];t=new mr([],r,i,null)}else{if(!("filter"in e))return Q(11601,{At:e});{e.filter;const s=e.filter;s.targetId;const{count:i=0,unchangedNames:r}=s,a=new F_(i,r),l=s.targetId;t=new vh(l,a)}}return t}function Y_(n,e){let t;if(e instanceof Ni)t={update:lu(n,e.key,e.value)};else if(e instanceof Jr)t={delete:na(n,e.key)};else if(e instanceof Bn)t={update:lu(n,e.key,e.data),updateMask:s0(e.fieldMask)};else{if(!(e instanceof V_))return Q(16599,{Rt:e.type});t={verify:na(n,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map((s=>(function(r,a){const l=a.transform;if(l instanceof Dr)return{fieldPath:a.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(l instanceof yi)return{fieldPath:a.field.canonicalString(),appendMissingElements:{values:l.elements}};if(l instanceof _i)return{fieldPath:a.field.canonicalString(),removeAllFromArray:{values:l.elements}};if(l instanceof kr)return{fieldPath:a.field.canonicalString(),increment:l.Ee};throw Q(20930,{transform:a.transform})})(0,s)))),e.precondition.isNone||(t.currentDocument=(function(i,r){return r.updateTime!==void 0?{updateTime:z_(i,r.updateTime)}:r.exists!==void 0?{exists:r.exists}:Q(27497)})(n,e.precondition)),t}function K_(n,e){return n&&n.length>0?(he(e!==void 0,14353),n.map((t=>(function(i,r){let a=i.updateTime?Ht(i.updateTime):Ht(r);return a.isEqual(X.min())&&(a=Ht(r)),new D_(a,i.transformResults||[])})(t,e)))):[]}function Q_(n,e){return{documents:[wh(n,e.path)]}}function X_(n,e){const t={structuredQuery:{}},s=e.path;let i;e.collectionGroup!==null?(i=s,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(i=s.popLast(),t.structuredQuery.from=[{collectionId:s.lastSegment()}]),t.parent=wh(n,i);const r=(function(f){if(f.length!==0)return Nh(xt.create(f,"and"))})(e.filters);r&&(t.structuredQuery.where=r);const a=(function(f){if(f.length!==0)return f.map((p=>(function(_){return{field:ms(_.field),direction:e0(_.dir)}})(p)))})(e.orderBy);a&&(t.structuredQuery.orderBy=a);const l=ea(n,e.limit);return l!==null&&(t.structuredQuery.limit=l),e.startAt&&(t.structuredQuery.startAt=(function(f){return{before:f.inclusive,values:f.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(f){return{before:!f.inclusive,values:f.position}})(e.endAt)),{Vt:t,parent:i}}function J_(n){let e=H_(n.parent);const t=n.structuredQuery,s=t.from?t.from.length:0;let i=null;if(s>0){he(s===1,65062);const p=t.from[0];p.allDescendants?i=p.collectionId:e=e.child(p.collectionId)}let r=[];t.where&&(r=(function(m){const _=Ah(m);return _ instanceof xt&&th(_)?_.getFilters():[_]})(t.where));let a=[];t.orderBy&&(a=(function(m){return m.map((_=>(function(R){return new mi(ys(R.field),(function(D){switch(D){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(R.direction))})(_)))})(t.orderBy));let l=null;t.limit&&(l=(function(m){let _;return _=typeof m=="object"?m.value:m,zr(_)?null:_})(t.limit));let u=null;t.startAt&&(u=(function(m){const _=!!m.before,A=m.values||[];return new Sr(A,_)})(t.startAt));let f=null;return t.endAt&&(f=(function(m){const _=!m.before,A=m.values||[];return new Sr(A,_)})(t.endAt)),__(e,i,a,r,l,"F",u,f)}function Z_(n,e){const t=(function(i){switch(i){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return Q(28987,{purpose:i})}})(e.purpose);return t==null?null:{"goog-listen-tags":t}}function Ah(n){return n.unaryFilter!==void 0?(function(t){switch(t.unaryFilter.op){case"IS_NAN":const s=ys(t.unaryFilter.field);return xe.create(s,"==",{doubleValue:NaN});case"IS_NULL":const i=ys(t.unaryFilter.field);return xe.create(i,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const r=ys(t.unaryFilter.field);return xe.create(r,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const a=ys(t.unaryFilter.field);return xe.create(a,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return Q(61313);default:return Q(60726)}})(n):n.fieldFilter!==void 0?(function(t){return xe.create(ys(t.fieldFilter.field),(function(i){switch(i){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return Q(58110);default:return Q(50506)}})(t.fieldFilter.op),t.fieldFilter.value)})(n):n.compositeFilter!==void 0?(function(t){return xt.create(t.compositeFilter.filters.map((s=>Ah(s))),(function(i){switch(i){case"AND":return"and";case"OR":return"or";default:return Q(1026)}})(t.compositeFilter.op))})(n):Q(30097,{filter:n})}function e0(n){return U_[n]}function t0(n){return $_[n]}function n0(n){return G_[n]}function ms(n){return{fieldPath:n.canonicalString()}}function ys(n){return Xe.fromServerFormat(n.fieldPath)}function Nh(n){return n instanceof xe?(function(t){if(t.op==="=="){if(Kc(t.value))return{unaryFilter:{field:ms(t.field),op:"IS_NAN"}};if(Yc(t.value))return{unaryFilter:{field:ms(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(Kc(t.value))return{unaryFilter:{field:ms(t.field),op:"IS_NOT_NAN"}};if(Yc(t.value))return{unaryFilter:{field:ms(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:ms(t.field),op:t0(t.op),value:t.value}}})(n):n instanceof xt?(function(t){const s=t.getFilters().map((i=>Nh(i)));return s.length===1?s[0]:{compositeFilter:{op:n0(t.op),filters:s}}})(n):Q(54877,{filter:n})}function s0(n){const e=[];return n.fields.forEach((t=>e.push(t.canonicalString()))),{fieldPaths:e}}function Ch(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bn{constructor(e,t,s,i,r=X.min(),a=X.min(),l=Je.EMPTY_BYTE_STRING,u=null){this.target=e,this.targetId=t,this.purpose=s,this.sequenceNumber=i,this.snapshotVersion=r,this.lastLimboFreeSnapshotVersion=a,this.resumeToken=l,this.expectedCount=u}withSequenceNumber(e){return new bn(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new bn(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new bn(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new bn(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class i0{constructor(e){this.gt=e}}function r0(n){const e=J_({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?Pr(e,e.limit,"L"):e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class o0{constructor(){this.Dn=new a0}addToCollectionParentIndex(e,t){return this.Dn.add(t),P.resolve()}getCollectionParents(e,t){return P.resolve(this.Dn.getEntries(t))}addFieldIndex(e,t){return P.resolve()}deleteFieldIndex(e,t){return P.resolve()}deleteAllFieldIndexes(e){return P.resolve()}createTargetIndexes(e,t){return P.resolve()}getDocumentsMatchingTarget(e,t){return P.resolve(null)}getIndexType(e,t){return P.resolve(0)}getFieldIndexes(e,t){return P.resolve([])}getNextCollectionGroupToUpdate(e){return P.resolve(null)}getMinOffset(e,t){return P.resolve(Pn.min())}getMinOffsetFromCollectionGroup(e,t){return P.resolve(Pn.min())}updateCollectionGroup(e,t,s){return P.resolve()}updateIndexEntries(e,t){return P.resolve()}}class a0{constructor(){this.index={}}add(e){const t=e.lastSegment(),s=e.popLast(),i=this.index[t]||new Ue(be.comparator),r=!i.has(s);return this.index[t]=i.add(s),r}has(e){const t=e.lastSegment(),s=e.popLast(),i=this.index[t];return i&&i.has(s)}getEntries(e){return(this.index[e]||new Ue(be.comparator)).toArray()}}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const cu={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},Rh=41943040;class pt{static withCacheSize(e){return new pt(e,pt.DEFAULT_COLLECTION_PERCENTILE,pt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,s){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=s}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */pt.DEFAULT_COLLECTION_PERCENTILE=10,pt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,pt.DEFAULT=new pt(Rh,pt.DEFAULT_COLLECTION_PERCENTILE,pt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),pt.DISABLED=new pt(-1,0,0);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Cs{constructor(e){this._r=e}next(){return this._r+=2,this._r}static ar(){return new Cs(0)}static ur(){return new Cs(-1)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const uu="LruGarbageCollector",l0=1048576;function du([n,e],[t,s]){const i=te(n,t);return i===0?te(e,s):i}class c0{constructor(e){this.Tr=e,this.buffer=new Ue(du),this.Ir=0}dr(){return++this.Ir}Er(e){const t=[e,this.dr()];if(this.buffer.size<this.Tr)this.buffer=this.buffer.add(t);else{const s=this.buffer.last();du(t,s)<0&&(this.buffer=this.buffer.delete(s).add(t))}}get maxValue(){return this.buffer.last()[0]}}class u0{constructor(e,t,s){this.garbageCollector=e,this.asyncQueue=t,this.localStore=s,this.Ar=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Rr(6e4)}stop(){this.Ar&&(this.Ar.cancel(),this.Ar=null)}get started(){return this.Ar!==null}Rr(e){M(uu,`Garbage collection scheduled in ${e}ms`),this.Ar=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,(async()=>{this.Ar=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){Vs(t)?M(uu,"Ignoring IndexedDB error during garbage collection: ",t):await Os(t)}await this.Rr(3e5)}))}}class d0{constructor(e,t){this.Vr=e,this.params=t}calculateTargetCount(e,t){return this.Vr.mr(e).next((s=>Math.floor(t/100*s)))}nthSequenceNumber(e,t){if(t===0)return P.resolve(jr.ue);const s=new c0(t);return this.Vr.forEachTarget(e,(i=>s.Er(i.sequenceNumber))).next((()=>this.Vr.gr(e,(i=>s.Er(i))))).next((()=>s.maxValue))}removeTargets(e,t,s){return this.Vr.removeTargets(e,t,s)}removeOrphanedDocuments(e,t){return this.Vr.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(M("LruGarbageCollector","Garbage collection skipped; disabled"),P.resolve(cu)):this.getCacheSize(e).next((s=>s<this.params.cacheSizeCollectionThreshold?(M("LruGarbageCollector",`Garbage collection skipped; Cache size ${s} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),cu):this.pr(e,t)))}getCacheSize(e){return this.Vr.getCacheSize(e)}pr(e,t){let s,i,r,a,l,u,f;const p=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next((m=>(m>this.params.maximumSequenceNumbersToCollect?(M("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${m}`),i=this.params.maximumSequenceNumbersToCollect):i=m,a=Date.now(),this.nthSequenceNumber(e,i)))).next((m=>(s=m,l=Date.now(),this.removeTargets(e,s,t)))).next((m=>(r=m,u=Date.now(),this.removeOrphanedDocuments(e,s)))).next((m=>(f=Date.now(),ps()<=re.DEBUG&&M("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${a-p}ms
	Determined least recently used ${i} in `+(l-a)+`ms
	Removed ${r} targets in `+(u-l)+`ms
	Removed ${m} documents in `+(f-u)+`ms
Total Duration: ${f-p}ms`),P.resolve({didRun:!0,sequenceNumbersCollected:i,targetsRemoved:r,documentsRemoved:m}))))}}function h0(n,e){return new d0(n,e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class f0{constructor(){this.changes=new is((e=>e.toString()),((e,t)=>e.isEqual(t))),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,rt.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();const s=this.changes.get(t);return s!==void 0?P.resolve(s):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class p0{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class g0{constructor(e,t,s,i){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=s,this.indexManager=i}getDocument(e,t){let s=null;return this.documentOverlayCache.getOverlay(e,t).next((i=>(s=i,this.remoteDocumentCache.getEntry(e,t)))).next((i=>(s!==null&&li(s.mutation,i,It.empty(),Ae.now()),i)))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next((s=>this.getLocalViewOfDocuments(e,s,oe()).next((()=>s))))}getLocalViewOfDocuments(e,t,s=oe()){const i=Yn();return this.populateOverlays(e,i,t).next((()=>this.computeViews(e,t,i,s).next((r=>{let a=Zs();return r.forEach(((l,u)=>{a=a.insert(l,u.overlayedDocument)})),a}))))}getOverlayedDocuments(e,t){const s=Yn();return this.populateOverlays(e,s,t).next((()=>this.computeViews(e,t,s,oe())))}populateOverlays(e,t,s){const i=[];return s.forEach((r=>{t.has(r)||i.push(r)})),this.documentOverlayCache.getOverlays(e,i).next((r=>{r.forEach(((a,l)=>{t.set(a,l)}))}))}computeViews(e,t,s,i){let r=cn();const a=ai(),l=(function(){return ai()})();return t.forEach(((u,f)=>{const p=s.get(f.key);i.has(f.key)&&(p===void 0||p.mutation instanceof Bn)?r=r.insert(f.key,f):p!==void 0?(a.set(f.key,p.mutation.getFieldMask()),li(p.mutation,f,p.mutation.getFieldMask(),Ae.now())):a.set(f.key,It.empty())})),this.recalculateAndSaveOverlays(e,r).next((u=>(u.forEach(((f,p)=>a.set(f,p))),t.forEach(((f,p)=>{var m;return l.set(f,new p0(p,(m=a.get(f))!==null&&m!==void 0?m:null))})),l)))}recalculateAndSaveOverlays(e,t){const s=ai();let i=new Ne(((a,l)=>a-l)),r=oe();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next((a=>{for(const l of a)l.keys().forEach((u=>{const f=t.get(u);if(f===null)return;let p=s.get(u)||It.empty();p=l.applyToLocalView(f,p),s.set(u,p);const m=(i.get(l.batchId)||oe()).add(u);i=i.insert(l.batchId,m)}))})).next((()=>{const a=[],l=i.getReverseIterator();for(;l.hasNext();){const u=l.getNext(),f=u.key,p=u.value,m=uh();p.forEach((_=>{if(!r.has(_)){const A=mh(t.get(_),s.get(_));A!==null&&m.set(_,A),r=r.add(_)}})),a.push(this.documentOverlayCache.saveOverlays(e,f,m))}return P.waitFor(a)})).next((()=>s))}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next((s=>this.recalculateAndSaveOverlays(e,s)))}getDocumentsMatchingQuery(e,t,s,i){return(function(a){return j.isDocumentKey(a.path)&&a.collectionGroup===null&&a.filters.length===0})(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):rh(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,s,i):this.getDocumentsMatchingCollectionQuery(e,t,s,i)}getNextDocuments(e,t,s,i){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,s,i).next((r=>{const a=i-r.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,s.largestBatchId,i-r.size):P.resolve(Yn());let l=hi,u=r;return a.next((f=>P.forEach(f,((p,m)=>(l<m.largestBatchId&&(l=m.largestBatchId),r.get(p)?P.resolve():this.remoteDocumentCache.getEntry(e,p).next((_=>{u=u.insert(p,_)}))))).next((()=>this.populateOverlays(e,f,r))).next((()=>this.computeViews(e,u,f,oe()))).next((p=>({batchId:l,changes:ch(p)})))))}))}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new j(t)).next((s=>{let i=Zs();return s.isFoundDocument()&&(i=i.insert(s.key,s)),i}))}getDocumentsMatchingCollectionGroupQuery(e,t,s,i){const r=t.collectionGroup;let a=Zs();return this.indexManager.getCollectionParents(e,r).next((l=>P.forEach(l,(u=>{const f=(function(m,_){return new Ls(_,null,m.explicitOrderBy.slice(),m.filters.slice(),m.limit,m.limitType,m.startAt,m.endAt)})(t,u.child(r));return this.getDocumentsMatchingCollectionQuery(e,f,s,i).next((p=>{p.forEach(((m,_)=>{a=a.insert(m,_)}))}))})).next((()=>a))))}getDocumentsMatchingCollectionQuery(e,t,s,i){let r;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,s.largestBatchId).next((a=>(r=a,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,s,r,i)))).next((a=>{r.forEach(((u,f)=>{const p=f.getKey();a.get(p)===null&&(a=a.insert(p,rt.newInvalidDocument(p)))}));let l=Zs();return a.forEach(((u,f)=>{const p=r.get(u);p!==void 0&&li(p.mutation,f,It.empty(),Ae.now()),Kr(t,f)&&(l=l.insert(u,f))})),l}))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class m0{constructor(e){this.serializer=e,this.Br=new Map,this.Lr=new Map}getBundleMetadata(e,t){return P.resolve(this.Br.get(t))}saveBundleMetadata(e,t){return this.Br.set(t.id,(function(i){return{id:i.id,version:i.version,createTime:Ht(i.createTime)}})(t)),P.resolve()}getNamedQuery(e,t){return P.resolve(this.Lr.get(t))}saveNamedQuery(e,t){return this.Lr.set(t.name,(function(i){return{name:i.name,query:r0(i.bundledQuery),readTime:Ht(i.readTime)}})(t)),P.resolve()}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class y0{constructor(){this.overlays=new Ne(j.comparator),this.kr=new Map}getOverlay(e,t){return P.resolve(this.overlays.get(t))}getOverlays(e,t){const s=Yn();return P.forEach(t,(i=>this.getOverlay(e,i).next((r=>{r!==null&&s.set(i,r)})))).next((()=>s))}saveOverlays(e,t,s){return s.forEach(((i,r)=>{this.wt(e,t,r)})),P.resolve()}removeOverlaysForBatchId(e,t,s){const i=this.kr.get(s);return i!==void 0&&(i.forEach((r=>this.overlays=this.overlays.remove(r))),this.kr.delete(s)),P.resolve()}getOverlaysForCollection(e,t,s){const i=Yn(),r=t.length+1,a=new j(t.child("")),l=this.overlays.getIteratorFrom(a);for(;l.hasNext();){const u=l.getNext().value,f=u.getKey();if(!t.isPrefixOf(f.path))break;f.path.length===r&&u.largestBatchId>s&&i.set(u.getKey(),u)}return P.resolve(i)}getOverlaysForCollectionGroup(e,t,s,i){let r=new Ne(((f,p)=>f-p));const a=this.overlays.getIterator();for(;a.hasNext();){const f=a.getNext().value;if(f.getKey().getCollectionGroup()===t&&f.largestBatchId>s){let p=r.get(f.largestBatchId);p===null&&(p=Yn(),r=r.insert(f.largestBatchId,p)),p.set(f.getKey(),f)}}const l=Yn(),u=r.getIterator();for(;u.hasNext()&&(u.getNext().value.forEach(((f,p)=>l.set(f,p))),!(l.size()>=i)););return P.resolve(l)}wt(e,t,s){const i=this.overlays.get(s.key);if(i!==null){const a=this.kr.get(i.largestBatchId).delete(s.key);this.kr.set(i.largestBatchId,a)}this.overlays=this.overlays.insert(s.key,new x_(t,s));let r=this.kr.get(t);r===void 0&&(r=oe(),this.kr.set(t,r)),this.kr.set(t,r.add(s.key))}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _0{constructor(){this.sessionToken=Je.EMPTY_BYTE_STRING}getSessionToken(e){return P.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,P.resolve()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xa{constructor(){this.qr=new Ue(je.Qr),this.$r=new Ue(je.Ur)}isEmpty(){return this.qr.isEmpty()}addReference(e,t){const s=new je(e,t);this.qr=this.qr.add(s),this.$r=this.$r.add(s)}Kr(e,t){e.forEach((s=>this.addReference(s,t)))}removeReference(e,t){this.Wr(new je(e,t))}Gr(e,t){e.forEach((s=>this.removeReference(s,t)))}zr(e){const t=new j(new be([])),s=new je(t,e),i=new je(t,e+1),r=[];return this.$r.forEachInRange([s,i],(a=>{this.Wr(a),r.push(a.key)})),r}jr(){this.qr.forEach((e=>this.Wr(e)))}Wr(e){this.qr=this.qr.delete(e),this.$r=this.$r.delete(e)}Jr(e){const t=new j(new be([])),s=new je(t,e),i=new je(t,e+1);let r=oe();return this.$r.forEachInRange([s,i],(a=>{r=r.add(a.key)})),r}containsKey(e){const t=new je(e,0),s=this.qr.firstAfterOrEqual(t);return s!==null&&e.isEqual(s.key)}}class je{constructor(e,t){this.key=e,this.Hr=t}static Qr(e,t){return j.comparator(e.key,t.key)||te(e.Hr,t.Hr)}static Ur(e,t){return te(e.Hr,t.Hr)||j.comparator(e.key,t.key)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class v0{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.er=1,this.Yr=new Ue(je.Qr)}checkEmpty(e){return P.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,s,i){const r=this.er;this.er++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const a=new L_(r,t,s,i);this.mutationQueue.push(a);for(const l of i)this.Yr=this.Yr.add(new je(l.key,r)),this.indexManager.addToCollectionParentIndex(e,l.key.path.popLast());return P.resolve(a)}lookupMutationBatch(e,t){return P.resolve(this.Zr(t))}getNextMutationBatchAfterBatchId(e,t){const s=t+1,i=this.Xr(s),r=i<0?0:i;return P.resolve(this.mutationQueue.length>r?this.mutationQueue[r]:null)}getHighestUnacknowledgedBatchId(){return P.resolve(this.mutationQueue.length===0?Ca:this.er-1)}getAllMutationBatches(e){return P.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){const s=new je(t,0),i=new je(t,Number.POSITIVE_INFINITY),r=[];return this.Yr.forEachInRange([s,i],(a=>{const l=this.Zr(a.Hr);r.push(l)})),P.resolve(r)}getAllMutationBatchesAffectingDocumentKeys(e,t){let s=new Ue(te);return t.forEach((i=>{const r=new je(i,0),a=new je(i,Number.POSITIVE_INFINITY);this.Yr.forEachInRange([r,a],(l=>{s=s.add(l.Hr)}))})),P.resolve(this.ei(s))}getAllMutationBatchesAffectingQuery(e,t){const s=t.path,i=s.length+1;let r=s;j.isDocumentKey(r)||(r=r.child(""));const a=new je(new j(r),0);let l=new Ue(te);return this.Yr.forEachWhile((u=>{const f=u.key.path;return!!s.isPrefixOf(f)&&(f.length===i&&(l=l.add(u.Hr)),!0)}),a),P.resolve(this.ei(l))}ei(e){const t=[];return e.forEach((s=>{const i=this.Zr(s);i!==null&&t.push(i)})),t}removeMutationBatch(e,t){he(this.ti(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let s=this.Yr;return P.forEach(t.mutations,(i=>{const r=new je(i.key,t.batchId);return s=s.delete(r),this.referenceDelegate.markPotentiallyOrphaned(e,i.key)})).next((()=>{this.Yr=s}))}rr(e){}containsKey(e,t){const s=new je(t,0),i=this.Yr.firstAfterOrEqual(s);return P.resolve(t.isEqual(i&&i.key))}performConsistencyCheck(e){return this.mutationQueue.length,P.resolve()}ti(e,t){return this.Xr(e)}Xr(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Zr(e){const t=this.Xr(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class I0{constructor(e){this.ni=e,this.docs=(function(){return new Ne(j.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){const s=t.key,i=this.docs.get(s),r=i?i.size:0,a=this.ni(t);return this.docs=this.docs.insert(s,{document:t.mutableCopy(),size:a}),this.size+=a-r,this.indexManager.addToCollectionParentIndex(e,s.path.popLast())}removeEntry(e){const t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){const s=this.docs.get(t);return P.resolve(s?s.document.mutableCopy():rt.newInvalidDocument(t))}getEntries(e,t){let s=cn();return t.forEach((i=>{const r=this.docs.get(i);s=s.insert(i,r?r.document.mutableCopy():rt.newInvalidDocument(i))})),P.resolve(s)}getDocumentsMatchingQuery(e,t,s,i){let r=cn();const a=t.path,l=new j(a.child("__id-9223372036854775808__")),u=this.docs.getIteratorFrom(l);for(;u.hasNext();){const{key:f,value:{document:p}}=u.getNext();if(!a.isPrefixOf(f.path))break;f.path.length>a.length+1||Qy(Ky(p),s)<=0||(i.has(p.key)||Kr(t,p))&&(r=r.insert(p.key,p.mutableCopy()))}return P.resolve(r)}getAllFromCollectionGroup(e,t,s,i){Q(9500)}ri(e,t){return P.forEach(this.docs,(s=>t(s)))}newChangeBuffer(e){return new E0(this)}getSize(e){return P.resolve(this.size)}}class E0 extends f0{constructor(e){super(),this.Or=e}applyChanges(e){const t=[];return this.changes.forEach(((s,i)=>{i.isValidDocument()?t.push(this.Or.addEntry(e,i)):this.Or.removeEntry(s)})),P.waitFor(t)}getFromCache(e,t){return this.Or.getEntry(e,t)}getAllFromCache(e,t){return this.Or.getEntries(e,t)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class b0{constructor(e){this.persistence=e,this.ii=new is((t=>Pa(t)),Da),this.lastRemoteSnapshotVersion=X.min(),this.highestTargetId=0,this.si=0,this.oi=new xa,this.targetCount=0,this._i=Cs.ar()}forEachTarget(e,t){return this.ii.forEach(((s,i)=>t(i))),P.resolve()}getLastRemoteSnapshotVersion(e){return P.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return P.resolve(this.si)}allocateTargetId(e){return this.highestTargetId=this._i.next(),P.resolve(this.highestTargetId)}setTargetsMetadata(e,t,s){return s&&(this.lastRemoteSnapshotVersion=s),t>this.si&&(this.si=t),P.resolve()}hr(e){this.ii.set(e.target,e);const t=e.targetId;t>this.highestTargetId&&(this._i=new Cs(t),this.highestTargetId=t),e.sequenceNumber>this.si&&(this.si=e.sequenceNumber)}addTargetData(e,t){return this.hr(t),this.targetCount+=1,P.resolve()}updateTargetData(e,t){return this.hr(t),P.resolve()}removeTargetData(e,t){return this.ii.delete(t.target),this.oi.zr(t.targetId),this.targetCount-=1,P.resolve()}removeTargets(e,t,s){let i=0;const r=[];return this.ii.forEach(((a,l)=>{l.sequenceNumber<=t&&s.get(l.targetId)===null&&(this.ii.delete(a),r.push(this.removeMatchingKeysForTargetId(e,l.targetId)),i++)})),P.waitFor(r).next((()=>i))}getTargetCount(e){return P.resolve(this.targetCount)}getTargetData(e,t){const s=this.ii.get(t)||null;return P.resolve(s)}addMatchingKeys(e,t,s){return this.oi.Kr(t,s),P.resolve()}removeMatchingKeys(e,t,s){this.oi.Gr(t,s);const i=this.persistence.referenceDelegate,r=[];return i&&t.forEach((a=>{r.push(i.markPotentiallyOrphaned(e,a))})),P.waitFor(r)}removeMatchingKeysForTargetId(e,t){return this.oi.zr(t),P.resolve()}getMatchingKeysForTargetId(e,t){const s=this.oi.Jr(t);return P.resolve(s)}containsKey(e,t){return P.resolve(this.oi.containsKey(t))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Sh{constructor(e,t){this.ai={},this.overlays={},this.ui=new jr(0),this.ci=!1,this.ci=!0,this.li=new _0,this.referenceDelegate=e(this),this.hi=new b0(this),this.indexManager=new o0,this.remoteDocumentCache=(function(i){return new I0(i)})((s=>this.referenceDelegate.Pi(s))),this.serializer=new i0(t),this.Ti=new m0(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.ci=!1,Promise.resolve()}get started(){return this.ci}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new y0,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let s=this.ai[e.toKey()];return s||(s=new v0(t,this.referenceDelegate),this.ai[e.toKey()]=s),s}getGlobalsCache(){return this.li}getTargetCache(){return this.hi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ti}runTransaction(e,t,s){M("MemoryPersistence","Starting transaction:",e);const i=new w0(this.ui.next());return this.referenceDelegate.Ii(),s(i).next((r=>this.referenceDelegate.di(i).next((()=>r)))).toPromise().then((r=>(i.raiseOnCommittedEvent(),r)))}Ei(e,t){return P.or(Object.values(this.ai).map((s=>()=>s.containsKey(e,t))))}}class w0 extends Jy{constructor(e){super(),this.currentSequenceNumber=e}}class Fa{constructor(e){this.persistence=e,this.Ai=new xa,this.Ri=null}static Vi(e){return new Fa(e)}get mi(){if(this.Ri)return this.Ri;throw Q(60996)}addReference(e,t,s){return this.Ai.addReference(s,t),this.mi.delete(s.toString()),P.resolve()}removeReference(e,t,s){return this.Ai.removeReference(s,t),this.mi.add(s.toString()),P.resolve()}markPotentiallyOrphaned(e,t){return this.mi.add(t.toString()),P.resolve()}removeTarget(e,t){this.Ai.zr(t.targetId).forEach((i=>this.mi.add(i.toString())));const s=this.persistence.getTargetCache();return s.getMatchingKeysForTargetId(e,t.targetId).next((i=>{i.forEach((r=>this.mi.add(r.toString())))})).next((()=>s.removeTargetData(e,t)))}Ii(){this.Ri=new Set}di(e){const t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return P.forEach(this.mi,(s=>{const i=j.fromPath(s);return this.fi(e,i).next((r=>{r||t.removeEntry(i,X.min())}))})).next((()=>(this.Ri=null,t.apply(e))))}updateLimboDocument(e,t){return this.fi(e,t).next((s=>{s?this.mi.delete(t.toString()):this.mi.add(t.toString())}))}Pi(e){return 0}fi(e,t){return P.or([()=>P.resolve(this.Ai.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Ei(e,t)])}}class Vr{constructor(e,t){this.persistence=e,this.gi=new is((s=>t_(s.path)),((s,i)=>s.isEqual(i))),this.garbageCollector=h0(this,t)}static Vi(e,t){return new Vr(e,t)}Ii(){}di(e){return P.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}mr(e){const t=this.yr(e);return this.persistence.getTargetCache().getTargetCount(e).next((s=>t.next((i=>s+i))))}yr(e){let t=0;return this.gr(e,(s=>{t++})).next((()=>t))}gr(e,t){return P.forEach(this.gi,((s,i)=>this.Sr(e,s,i).next((r=>r?P.resolve():t(i)))))}removeTargets(e,t,s){return this.persistence.getTargetCache().removeTargets(e,t,s)}removeOrphanedDocuments(e,t){let s=0;const i=this.persistence.getRemoteDocumentCache(),r=i.newChangeBuffer();return i.ri(e,(a=>this.Sr(e,a,t).next((l=>{l||(s++,r.removeEntry(a,X.min()))})))).next((()=>r.apply(e))).next((()=>s))}markPotentiallyOrphaned(e,t){return this.gi.set(t,e.currentSequenceNumber),P.resolve()}removeTarget(e,t){const s=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,s)}addReference(e,t,s){return this.gi.set(s,e.currentSequenceNumber),P.resolve()}removeReference(e,t,s){return this.gi.set(s,e.currentSequenceNumber),P.resolve()}updateLimboDocument(e,t){return this.gi.set(t,e.currentSequenceNumber),P.resolve()}Pi(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=fr(e.data.value)),t}Sr(e,t,s){return P.or([()=>this.persistence.Ei(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{const i=this.gi.get(t);return P.resolve(i!==void 0&&i>s)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ma{constructor(e,t,s,i){this.targetId=e,this.fromCache=t,this.Is=s,this.ds=i}static Es(e,t){let s=oe(),i=oe();for(const r of t.docChanges)switch(r.type){case 0:s=s.add(r.doc.key);break;case 1:i=i.add(r.doc.key)}return new Ma(e,t.fromCache,s,i)}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class T0{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class A0{constructor(){this.As=!1,this.Rs=!1,this.Vs=100,this.fs=(function(){return rp()?8:Zy(ot())>0?6:4})()}initialize(e,t){this.gs=e,this.indexManager=t,this.As=!0}getDocumentsMatchingQuery(e,t,s,i){const r={result:null};return this.ps(e,t).next((a=>{r.result=a})).next((()=>{if(!r.result)return this.ys(e,t,i,s).next((a=>{r.result=a}))})).next((()=>{if(r.result)return;const a=new T0;return this.ws(e,t,a).next((l=>{if(r.result=l,this.Rs)return this.Ss(e,t,a,l.size)}))})).next((()=>r.result))}Ss(e,t,s,i){return s.documentReadCount<this.Vs?(ps()<=re.DEBUG&&M("QueryEngine","SDK will not create cache indexes for query:",gs(t),"since it only creates cache indexes for collection contains","more than or equal to",this.Vs,"documents"),P.resolve()):(ps()<=re.DEBUG&&M("QueryEngine","Query:",gs(t),"scans",s.documentReadCount,"local documents and returns",i,"documents as results."),s.documentReadCount>this.fs*i?(ps()<=re.DEBUG&&M("QueryEngine","The SDK decides to create cache indexes for query:",gs(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,zt(t))):P.resolve())}ps(e,t){if(Zc(t))return P.resolve(null);let s=zt(t);return this.indexManager.getIndexType(e,s).next((i=>i===0?null:(t.limit!==null&&i===1&&(t=Pr(t,null,"F"),s=zt(t)),this.indexManager.getDocumentsMatchingTarget(e,s).next((r=>{const a=oe(...r);return this.gs.getDocuments(e,a).next((l=>this.indexManager.getMinOffset(e,s).next((u=>{const f=this.bs(t,l);return this.Ds(t,f,a,u.readTime)?this.ps(e,Pr(t,null,"F")):this.vs(e,f,t,u)}))))})))))}ys(e,t,s,i){return Zc(t)||i.isEqual(X.min())?P.resolve(null):this.gs.getDocuments(e,s).next((r=>{const a=this.bs(t,r);return this.Ds(t,a,s,i)?P.resolve(null):(ps()<=re.DEBUG&&M("QueryEngine","Re-using previous result from %s to execute query: %s",i.toString(),gs(t)),this.vs(e,a,t,Yy(i,hi)).next((l=>l)))}))}bs(e,t){let s=new Ue(ah(e));return t.forEach(((i,r)=>{Kr(e,r)&&(s=s.add(r))})),s}Ds(e,t,s,i){if(e.limit===null)return!1;if(s.size!==t.size)return!0;const r=e.limitType==="F"?t.last():t.first();return!!r&&(r.hasPendingWrites||r.version.compareTo(i)>0)}ws(e,t,s){return ps()<=re.DEBUG&&M("QueryEngine","Using full collection scan to execute query:",gs(t)),this.gs.getDocumentsMatchingQuery(e,t,Pn.min(),s)}vs(e,t,s,i){return this.gs.getDocumentsMatchingQuery(e,s,i).next((r=>(t.forEach((a=>{r=r.insert(a.key,a)})),r)))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ba="LocalStore",N0=3e8;class C0{constructor(e,t,s,i){this.persistence=e,this.Cs=t,this.serializer=i,this.Fs=new Ne(te),this.Ms=new is((r=>Pa(r)),Da),this.xs=new Map,this.Os=e.getRemoteDocumentCache(),this.hi=e.getTargetCache(),this.Ti=e.getBundleCache(),this.Ns(s)}Ns(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new g0(this.Os,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Os.setIndexManager(this.indexManager),this.Cs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",(t=>e.collect(t,this.Fs)))}}function R0(n,e,t,s){return new C0(n,e,t,s)}async function Ph(n,e){const t=J(n);return await t.persistence.runTransaction("Handle user change","readonly",(s=>{let i;return t.mutationQueue.getAllMutationBatches(s).next((r=>(i=r,t.Ns(e),t.mutationQueue.getAllMutationBatches(s)))).next((r=>{const a=[],l=[];let u=oe();for(const f of i){a.push(f.batchId);for(const p of f.mutations)u=u.add(p.key)}for(const f of r){l.push(f.batchId);for(const p of f.mutations)u=u.add(p.key)}return t.localDocuments.getDocuments(s,u).next((f=>({Bs:f,removedBatchIds:a,addedBatchIds:l})))}))}))}function S0(n,e){const t=J(n);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",(s=>{const i=e.batch.keys(),r=t.Os.newChangeBuffer({trackRemovals:!0});return(function(l,u,f,p){const m=f.batch,_=m.keys();let A=P.resolve();return _.forEach((R=>{A=A.next((()=>p.getEntry(u,R))).next((k=>{const D=f.docVersions.get(R);he(D!==null,48541),k.version.compareTo(D)<0&&(m.applyToRemoteDocument(k,f),k.isValidDocument()&&(k.setReadTime(f.commitVersion),p.addEntry(k)))}))})),A.next((()=>l.mutationQueue.removeMutationBatch(u,m)))})(t,s,e,r).next((()=>r.apply(s))).next((()=>t.mutationQueue.performConsistencyCheck(s))).next((()=>t.documentOverlayCache.removeOverlaysForBatchId(s,i,e.batch.batchId))).next((()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(s,(function(l){let u=oe();for(let f=0;f<l.mutationResults.length;++f)l.mutationResults[f].transformResults.length>0&&(u=u.add(l.batch.mutations[f].key));return u})(e)))).next((()=>t.localDocuments.getDocuments(s,i)))}))}function Dh(n){const e=J(n);return e.persistence.runTransaction("Get last remote snapshot version","readonly",(t=>e.hi.getLastRemoteSnapshotVersion(t)))}function P0(n,e){const t=J(n),s=e.snapshotVersion;let i=t.Fs;return t.persistence.runTransaction("Apply remote event","readwrite-primary",(r=>{const a=t.Os.newChangeBuffer({trackRemovals:!0});i=t.Fs;const l=[];e.targetChanges.forEach(((p,m)=>{const _=i.get(m);if(!_)return;l.push(t.hi.removeMatchingKeys(r,p.removedDocuments,m).next((()=>t.hi.addMatchingKeys(r,p.addedDocuments,m))));let A=_.withSequenceNumber(r.currentSequenceNumber);e.targetMismatches.get(m)!==null?A=A.withResumeToken(Je.EMPTY_BYTE_STRING,X.min()).withLastLimboFreeSnapshotVersion(X.min()):p.resumeToken.approximateByteSize()>0&&(A=A.withResumeToken(p.resumeToken,s)),i=i.insert(m,A),(function(k,D,F){return k.resumeToken.approximateByteSize()===0||D.snapshotVersion.toMicroseconds()-k.snapshotVersion.toMicroseconds()>=N0?!0:F.addedDocuments.size+F.modifiedDocuments.size+F.removedDocuments.size>0})(_,A,p)&&l.push(t.hi.updateTargetData(r,A))}));let u=cn(),f=oe();if(e.documentUpdates.forEach((p=>{e.resolvedLimboDocuments.has(p)&&l.push(t.persistence.referenceDelegate.updateLimboDocument(r,p))})),l.push(D0(r,a,e.documentUpdates).next((p=>{u=p.Ls,f=p.ks}))),!s.isEqual(X.min())){const p=t.hi.getLastRemoteSnapshotVersion(r).next((m=>t.hi.setTargetsMetadata(r,r.currentSequenceNumber,s)));l.push(p)}return P.waitFor(l).next((()=>a.apply(r))).next((()=>t.localDocuments.getLocalViewOfDocuments(r,u,f))).next((()=>u))})).then((r=>(t.Fs=i,r)))}function D0(n,e,t){let s=oe(),i=oe();return t.forEach((r=>s=s.add(r))),e.getEntries(n,s).next((r=>{let a=cn();return t.forEach(((l,u)=>{const f=r.get(l);u.isFoundDocument()!==f.isFoundDocument()&&(i=i.add(l)),u.isNoDocument()&&u.version.isEqual(X.min())?(e.removeEntry(l,u.readTime),a=a.insert(l,u)):!f.isValidDocument()||u.version.compareTo(f.version)>0||u.version.compareTo(f.version)===0&&f.hasPendingWrites?(e.addEntry(u),a=a.insert(l,u)):M(Ba,"Ignoring outdated watch update for ",l,". Current version:",f.version," Watch version:",u.version)})),{Ls:a,ks:i}}))}function k0(n,e){const t=J(n);return t.persistence.runTransaction("Get next mutation batch","readonly",(s=>(e===void 0&&(e=Ca),t.mutationQueue.getNextMutationBatchAfterBatchId(s,e))))}function O0(n,e){const t=J(n);return t.persistence.runTransaction("Allocate target","readwrite",(s=>{let i;return t.hi.getTargetData(s,e).next((r=>r?(i=r,P.resolve(i)):t.hi.allocateTargetId(s).next((a=>(i=new bn(e,a,"TargetPurposeListen",s.currentSequenceNumber),t.hi.addTargetData(s,i).next((()=>i)))))))})).then((s=>{const i=t.Fs.get(s.targetId);return(i===null||s.snapshotVersion.compareTo(i.snapshotVersion)>0)&&(t.Fs=t.Fs.insert(s.targetId,s),t.Ms.set(e,s.targetId)),s}))}async function ia(n,e,t){const s=J(n),i=s.Fs.get(e),r=t?"readwrite":"readwrite-primary";try{t||await s.persistence.runTransaction("Release target",r,(a=>s.persistence.referenceDelegate.removeTarget(a,i)))}catch(a){if(!Vs(a))throw a;M(Ba,`Failed to update sequence numbers for target ${e}: ${a}`)}s.Fs=s.Fs.remove(e),s.Ms.delete(i.target)}function hu(n,e,t){const s=J(n);let i=X.min(),r=oe();return s.persistence.runTransaction("Execute query","readwrite",(a=>(function(u,f,p){const m=J(u),_=m.Ms.get(p);return _!==void 0?P.resolve(m.Fs.get(_)):m.hi.getTargetData(f,p)})(s,a,zt(e)).next((l=>{if(l)return i=l.lastLimboFreeSnapshotVersion,s.hi.getMatchingKeysForTargetId(a,l.targetId).next((u=>{r=u}))})).next((()=>s.Cs.getDocumentsMatchingQuery(a,e,t?i:X.min(),t?r:oe()))).next((l=>(V0(s,I_(e),l),{documents:l,qs:r})))))}function V0(n,e,t){let s=n.xs.get(e)||X.min();t.forEach(((i,r)=>{r.readTime.compareTo(s)>0&&(s=r.readTime)})),n.xs.set(e,s)}class fu{constructor(){this.activeTargetIds=N_()}Gs(e){this.activeTargetIds=this.activeTargetIds.add(e)}zs(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Ws(){const e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}}class L0{constructor(){this.Fo=new fu,this.Mo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,s){}addLocalQueryTarget(e,t=!0){return t&&this.Fo.Gs(e),this.Mo[e]||"not-current"}updateQueryState(e,t,s){this.Mo[e]=t}removeLocalQueryTarget(e){this.Fo.zs(e)}isLocalQueryTarget(e){return this.Fo.activeTargetIds.has(e)}clearQueryState(e){delete this.Mo[e]}getAllActiveQueryTargets(){return this.Fo.activeTargetIds}isActiveQueryTarget(e){return this.Fo.activeTargetIds.has(e)}start(){return this.Fo=new fu,Promise.resolve()}handleUserChange(e,t,s){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class x0{xo(e){}shutdown(){}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const pu="ConnectivityMonitor";class gu{constructor(){this.Oo=()=>this.No(),this.Bo=()=>this.Lo(),this.ko=[],this.qo()}xo(e){this.ko.push(e)}shutdown(){window.removeEventListener("online",this.Oo),window.removeEventListener("offline",this.Bo)}qo(){window.addEventListener("online",this.Oo),window.addEventListener("offline",this.Bo)}No(){M(pu,"Network connectivity changed: AVAILABLE");for(const e of this.ko)e(0)}Lo(){M(pu,"Network connectivity changed: UNAVAILABLE");for(const e of this.ko)e(1)}static C(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let ir=null;function ra(){return ir===null?ir=(function(){return 268435456+Math.round(2147483648*Math.random())})():ir++,"0x"+ir.toString(16)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const No="RestConnection",F0={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};class M0{get Qo(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;const t=e.ssl?"https":"http",s=encodeURIComponent(this.databaseId.projectId),i=encodeURIComponent(this.databaseId.database);this.$o=t+"://"+e.host,this.Uo=`projects/${s}/databases/${i}`,this.Ko=this.databaseId.database===Cr?`project_id=${s}`:`project_id=${s}&database_id=${i}`}Wo(e,t,s,i,r){const a=ra(),l=this.Go(e,t.toUriEncodedString());M(No,`Sending RPC '${e}' ${a}:`,l,s);const u={"google-cloud-resource-prefix":this.Uo,"x-goog-request-params":this.Ko};this.zo(u,i,r);const{host:f}=new URL(l),p=Ss(f);return this.jo(e,l,u,s,p).then((m=>(M(No,`Received RPC '${e}' ${a}: `,m),m)),(m=>{throw Sn(No,`RPC '${e}' ${a} failed with error: `,m,"url: ",l,"request:",s),m}))}Jo(e,t,s,i,r,a){return this.Wo(e,t,s,i,r)}zo(e,t,s){e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+ks})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach(((i,r)=>e[r]=i)),s&&s.headers.forEach(((i,r)=>e[r]=i))}Go(e,t){const s=F0[e];return`${this.$o}/v1/${t}:${s}`}terminate(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class B0{constructor(e){this.Ho=e.Ho,this.Yo=e.Yo}Zo(e){this.Xo=e}e_(e){this.t_=e}n_(e){this.r_=e}onMessage(e){this.i_=e}close(){this.Yo()}send(e){this.Ho(e)}s_(){this.Xo()}o_(){this.t_()}__(e){this.r_(e)}a_(e){this.i_(e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const st="WebChannelConnection";class q0 extends M0{constructor(e){super(e),this.u_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}jo(e,t,s,i,r){const a=ra();return new Promise(((l,u)=>{const f=new Od;f.setWithCredentials(!0),f.listenOnce(Vd.COMPLETE,(()=>{try{switch(f.getLastErrorCode()){case hr.NO_ERROR:const m=f.getResponseJson();M(st,`XHR for RPC '${e}' ${a} received:`,JSON.stringify(m)),l(m);break;case hr.TIMEOUT:M(st,`RPC '${e}' ${a} timed out`),u(new L(S.DEADLINE_EXCEEDED,"Request time out"));break;case hr.HTTP_ERROR:const _=f.getStatus();if(M(st,`RPC '${e}' ${a} failed with status:`,_,"response text:",f.getResponseText()),_>0){let A=f.getResponseJson();Array.isArray(A)&&(A=A[0]);const R=A?.error;if(R&&R.status&&R.message){const k=(function(F){const G=F.toLowerCase().replace(/_/g,"-");return Object.values(S).indexOf(G)>=0?G:S.UNKNOWN})(R.status);u(new L(k,R.message))}else u(new L(S.UNKNOWN,"Server responded with status "+f.getStatus()))}else u(new L(S.UNAVAILABLE,"Connection failed."));break;default:Q(9055,{c_:e,streamId:a,l_:f.getLastErrorCode(),h_:f.getLastError()})}}finally{M(st,`RPC '${e}' ${a} completed.`)}}));const p=JSON.stringify(i);M(st,`RPC '${e}' ${a} sending request:`,i),f.send(t,"POST",p,s,15)}))}P_(e,t,s){const i=ra(),r=[this.$o,"/","google.firestore.v1.Firestore","/",e,"/channel"],a=Fd(),l=xd(),u={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},f=this.longPollingOptions.timeoutSeconds;f!==void 0&&(u.longPollingTimeout=Math.round(1e3*f)),this.useFetchStreams&&(u.useFetchStreams=!0),this.zo(u.initMessageHeaders,t,s),u.encodeInitMessageHeaders=!0;const p=r.join("");M(st,`Creating RPC '${e}' stream ${i}: ${p}`,u);const m=a.createWebChannel(p,u);this.T_(m);let _=!1,A=!1;const R=new B0({Ho:D=>{A?M(st,`Not sending because RPC '${e}' stream ${i} is closed:`,D):(_||(M(st,`Opening RPC '${e}' stream ${i} transport.`),m.open(),_=!0),M(st,`RPC '${e}' stream ${i} sending:`,D),m.send(D))},Yo:()=>m.close()}),k=(D,F,G)=>{D.listen(F,(z=>{try{G(z)}catch(W){setTimeout((()=>{throw W}),0)}}))};return k(m,Js.EventType.OPEN,(()=>{A||(M(st,`RPC '${e}' stream ${i} transport opened.`),R.s_())})),k(m,Js.EventType.CLOSE,(()=>{A||(A=!0,M(st,`RPC '${e}' stream ${i} transport closed`),R.__(),this.I_(m))})),k(m,Js.EventType.ERROR,(D=>{A||(A=!0,Sn(st,`RPC '${e}' stream ${i} transport errored. Name:`,D.name,"Message:",D.message),R.__(new L(S.UNAVAILABLE,"The operation could not be completed")))})),k(m,Js.EventType.MESSAGE,(D=>{var F;if(!A){const G=D.data[0];he(!!G,16349);const z=G,W=z?.error||((F=z[0])===null||F===void 0?void 0:F.error);if(W){M(st,`RPC '${e}' stream ${i} received error:`,W);const de=W.status;let Z=(function(v){const E=Le[v];if(E!==void 0)return _h(E)})(de),b=W.message;Z===void 0&&(Z=S.INTERNAL,b="Unknown error status: "+de+" with message "+W.message),A=!0,R.__(new L(Z,b)),m.close()}else M(st,`RPC '${e}' stream ${i} received:`,G),R.a_(G)}})),k(l,Ld.STAT_EVENT,(D=>{D.stat===Wo.PROXY?M(st,`RPC '${e}' stream ${i} detected buffering proxy`):D.stat===Wo.NOPROXY&&M(st,`RPC '${e}' stream ${i} detected no buffering proxy`)})),setTimeout((()=>{R.o_()}),0),R}terminate(){this.u_.forEach((e=>e.close())),this.u_=[]}T_(e){this.u_.push(e)}I_(e){this.u_=this.u_.filter((t=>t===e))}}function Co(){return typeof document<"u"?document:null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function eo(n){return new j_(n,!0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kh{constructor(e,t,s=1e3,i=1.5,r=6e4){this.Fi=e,this.timerId=t,this.d_=s,this.E_=i,this.A_=r,this.R_=0,this.V_=null,this.m_=Date.now(),this.reset()}reset(){this.R_=0}f_(){this.R_=this.A_}g_(e){this.cancel();const t=Math.floor(this.R_+this.p_()),s=Math.max(0,Date.now()-this.m_),i=Math.max(0,t-s);i>0&&M("ExponentialBackoff",`Backing off for ${i} ms (base delay: ${this.R_} ms, delay with jitter: ${t} ms, last attempt: ${s} ms ago)`),this.V_=this.Fi.enqueueAfterDelay(this.timerId,i,(()=>(this.m_=Date.now(),e()))),this.R_*=this.E_,this.R_<this.d_&&(this.R_=this.d_),this.R_>this.A_&&(this.R_=this.A_)}y_(){this.V_!==null&&(this.V_.skipDelay(),this.V_=null)}cancel(){this.V_!==null&&(this.V_.cancel(),this.V_=null)}p_(){return(Math.random()-.5)*this.R_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const mu="PersistentStream";class Oh{constructor(e,t,s,i,r,a,l,u){this.Fi=e,this.w_=s,this.S_=i,this.connection=r,this.authCredentialsProvider=a,this.appCheckCredentialsProvider=l,this.listener=u,this.state=0,this.b_=0,this.D_=null,this.v_=null,this.stream=null,this.C_=0,this.F_=new kh(e,t)}M_(){return this.state===1||this.state===5||this.x_()}x_(){return this.state===2||this.state===3}start(){this.C_=0,this.state!==4?this.auth():this.O_()}async stop(){this.M_()&&await this.close(0)}N_(){this.state=0,this.F_.reset()}B_(){this.x_()&&this.D_===null&&(this.D_=this.Fi.enqueueAfterDelay(this.w_,6e4,(()=>this.L_())))}k_(e){this.q_(),this.stream.send(e)}async L_(){if(this.x_())return this.close(0)}q_(){this.D_&&(this.D_.cancel(),this.D_=null)}Q_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,t){this.q_(),this.Q_(),this.F_.cancel(),this.b_++,e!==4?this.F_.reset():t&&t.code===S.RESOURCE_EXHAUSTED?(ln(t.toString()),ln("Using maximum backoff delay to prevent overloading the backend."),this.F_.f_()):t&&t.code===S.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.U_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.n_(t)}U_(){}auth(){this.state=1;const e=this.K_(this.b_),t=this.b_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then((([s,i])=>{this.b_===t&&this.W_(s,i)}),(s=>{e((()=>{const i=new L(S.UNKNOWN,"Fetching auth token failed: "+s.message);return this.G_(i)}))}))}W_(e,t){const s=this.K_(this.b_);this.stream=this.z_(e,t),this.stream.Zo((()=>{s((()=>this.listener.Zo()))})),this.stream.e_((()=>{s((()=>(this.state=2,this.v_=this.Fi.enqueueAfterDelay(this.S_,1e4,(()=>(this.x_()&&(this.state=3),Promise.resolve()))),this.listener.e_())))})),this.stream.n_((i=>{s((()=>this.G_(i)))})),this.stream.onMessage((i=>{s((()=>++this.C_==1?this.j_(i):this.onNext(i)))}))}O_(){this.state=5,this.F_.g_((async()=>{this.state=0,this.start()}))}G_(e){return M(mu,`close with error: ${e}`),this.stream=null,this.close(4,e)}K_(e){return t=>{this.Fi.enqueueAndForget((()=>this.b_===e?t():(M(mu,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve())))}}}class U0 extends Oh{constructor(e,t,s,i,r,a){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,s,i,a),this.serializer=r}z_(e,t){return this.connection.P_("Listen",e,t)}j_(e){return this.onNext(e)}onNext(e){this.F_.reset();const t=W_(this.serializer,e),s=(function(r){if(!("targetChange"in r))return X.min();const a=r.targetChange;return a.targetIds&&a.targetIds.length?X.min():a.readTime?Ht(a.readTime):X.min()})(e);return this.listener.J_(t,s)}H_(e){const t={};t.database=sa(this.serializer),t.addTarget=(function(r,a){let l;const u=a.target;if(l=Jo(u)?{documents:Q_(r,u)}:{query:X_(r,u).Vt},l.targetId=a.targetId,a.resumeToken.approximateByteSize()>0){l.resumeToken=Eh(r,a.resumeToken);const f=ea(r,a.expectedCount);f!==null&&(l.expectedCount=f)}else if(a.snapshotVersion.compareTo(X.min())>0){l.readTime=Or(r,a.snapshotVersion.toTimestamp());const f=ea(r,a.expectedCount);f!==null&&(l.expectedCount=f)}return l})(this.serializer,e);const s=Z_(this.serializer,e);s&&(t.labels=s),this.k_(t)}Y_(e){const t={};t.database=sa(this.serializer),t.removeTarget=e,this.k_(t)}}class $0 extends Oh{constructor(e,t,s,i,r,a){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,s,i,a),this.serializer=r}get Z_(){return this.C_>0}start(){this.lastStreamToken=void 0,super.start()}U_(){this.Z_&&this.X_([])}z_(e,t){return this.connection.P_("Write",e,t)}j_(e){return he(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,he(!e.writeResults||e.writeResults.length===0,55816),this.listener.ea()}onNext(e){he(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.F_.reset();const t=K_(e.writeResults,e.commitTime),s=Ht(e.commitTime);return this.listener.ta(s,t)}na(){const e={};e.database=sa(this.serializer),this.k_(e)}X_(e){const t={streamToken:this.lastStreamToken,writes:e.map((s=>Y_(this.serializer,s)))};this.k_(t)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class G0{}class j0 extends G0{constructor(e,t,s,i){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=s,this.serializer=i,this.ra=!1}ia(){if(this.ra)throw new L(S.FAILED_PRECONDITION,"The client has already been terminated.")}Wo(e,t,s,i){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([r,a])=>this.connection.Wo(e,ta(t,s),i,r,a))).catch((r=>{throw r.name==="FirebaseError"?(r.code===S.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),r):new L(S.UNKNOWN,r.toString())}))}Jo(e,t,s,i,r){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([a,l])=>this.connection.Jo(e,ta(t,s),i,a,l,r))).catch((a=>{throw a.name==="FirebaseError"?(a.code===S.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),a):new L(S.UNKNOWN,a.toString())}))}terminate(){this.ra=!0,this.connection.terminate()}}class z0{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.sa=0,this.oa=null,this._a=!0}aa(){this.sa===0&&(this.ua("Unknown"),this.oa=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,(()=>(this.oa=null,this.ca("Backend didn't respond within 10 seconds."),this.ua("Offline"),Promise.resolve()))))}la(e){this.state==="Online"?this.ua("Unknown"):(this.sa++,this.sa>=1&&(this.ha(),this.ca(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ua("Offline")))}set(e){this.ha(),this.sa=0,e==="Online"&&(this._a=!1),this.ua(e)}ua(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}ca(e){const t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this._a?(ln(t),this._a=!1):M("OnlineStateTracker",t)}ha(){this.oa!==null&&(this.oa.cancel(),this.oa=null)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ns="RemoteStore";class H0{constructor(e,t,s,i,r){this.localStore=e,this.datastore=t,this.asyncQueue=s,this.remoteSyncer={},this.Pa=[],this.Ta=new Map,this.Ia=new Set,this.da=[],this.Ea=r,this.Ea.xo((a=>{s.enqueueAndForget((async()=>{rs(this)&&(M(ns,"Restarting streams for network reachability change."),await(async function(u){const f=J(u);f.Ia.add(4),await Ri(f),f.Aa.set("Unknown"),f.Ia.delete(4),await to(f)})(this))}))})),this.Aa=new z0(s,i)}}async function to(n){if(rs(n))for(const e of n.da)await e(!0)}async function Ri(n){for(const e of n.da)await e(!1)}function Vh(n,e){const t=J(n);t.Ta.has(e.targetId)||(t.Ta.set(e.targetId,e),Ga(t)?$a(t):xs(t).x_()&&Ua(t,e))}function qa(n,e){const t=J(n),s=xs(t);t.Ta.delete(e),s.x_()&&Lh(t,e),t.Ta.size===0&&(s.x_()?s.B_():rs(t)&&t.Aa.set("Unknown"))}function Ua(n,e){if(n.Ra.$e(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(X.min())>0){const t=n.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(t)}xs(n).H_(e)}function Lh(n,e){n.Ra.$e(e),xs(n).Y_(e)}function $a(n){n.Ra=new q_({getRemoteKeysForTarget:e=>n.remoteSyncer.getRemoteKeysForTarget(e),Et:e=>n.Ta.get(e)||null,lt:()=>n.datastore.serializer.databaseId}),xs(n).start(),n.Aa.aa()}function Ga(n){return rs(n)&&!xs(n).M_()&&n.Ta.size>0}function rs(n){return J(n).Ia.size===0}function xh(n){n.Ra=void 0}async function W0(n){n.Aa.set("Online")}async function Y0(n){n.Ta.forEach(((e,t)=>{Ua(n,e)}))}async function K0(n,e){xh(n),Ga(n)?(n.Aa.la(e),$a(n)):n.Aa.set("Unknown")}async function Q0(n,e,t){if(n.Aa.set("Online"),e instanceof Ih&&e.state===2&&e.cause)try{await(async function(i,r){const a=r.cause;for(const l of r.targetIds)i.Ta.has(l)&&(await i.remoteSyncer.rejectListen(l,a),i.Ta.delete(l),i.Ra.removeTarget(l))})(n,e)}catch(s){M(ns,"Failed to remove targets %s: %s ",e.targetIds.join(","),s),await Lr(n,s)}else if(e instanceof mr?n.Ra.Ye(e):e instanceof vh?n.Ra.it(e):n.Ra.et(e),!t.isEqual(X.min()))try{const s=await Dh(n.localStore);t.compareTo(s)>=0&&await(function(r,a){const l=r.Ra.Pt(a);return l.targetChanges.forEach(((u,f)=>{if(u.resumeToken.approximateByteSize()>0){const p=r.Ta.get(f);p&&r.Ta.set(f,p.withResumeToken(u.resumeToken,a))}})),l.targetMismatches.forEach(((u,f)=>{const p=r.Ta.get(u);if(!p)return;r.Ta.set(u,p.withResumeToken(Je.EMPTY_BYTE_STRING,p.snapshotVersion)),Lh(r,u);const m=new bn(p.target,u,f,p.sequenceNumber);Ua(r,m)})),r.remoteSyncer.applyRemoteEvent(l)})(n,t)}catch(s){M(ns,"Failed to raise snapshot:",s),await Lr(n,s)}}async function Lr(n,e,t){if(!Vs(e))throw e;n.Ia.add(1),await Ri(n),n.Aa.set("Offline"),t||(t=()=>Dh(n.localStore)),n.asyncQueue.enqueueRetryable((async()=>{M(ns,"Retrying IndexedDB access"),await t(),n.Ia.delete(1),await to(n)}))}function Fh(n,e){return e().catch((t=>Lr(n,t,e)))}async function no(n){const e=J(n),t=Vn(e);let s=e.Pa.length>0?e.Pa[e.Pa.length-1].batchId:Ca;for(;X0(e);)try{const i=await k0(e.localStore,s);if(i===null){e.Pa.length===0&&t.B_();break}s=i.batchId,J0(e,i)}catch(i){await Lr(e,i)}Mh(e)&&Bh(e)}function X0(n){return rs(n)&&n.Pa.length<10}function J0(n,e){n.Pa.push(e);const t=Vn(n);t.x_()&&t.Z_&&t.X_(e.mutations)}function Mh(n){return rs(n)&&!Vn(n).M_()&&n.Pa.length>0}function Bh(n){Vn(n).start()}async function Z0(n){Vn(n).na()}async function ev(n){const e=Vn(n);for(const t of n.Pa)e.X_(t.mutations)}async function tv(n,e,t){const s=n.Pa.shift(),i=Oa.from(s,e,t);await Fh(n,(()=>n.remoteSyncer.applySuccessfulWrite(i))),await no(n)}async function nv(n,e){e&&Vn(n).Z_&&await(async function(s,i){if((function(a){return M_(a)&&a!==S.ABORTED})(i.code)){const r=s.Pa.shift();Vn(s).N_(),await Fh(s,(()=>s.remoteSyncer.rejectFailedWrite(r.batchId,i))),await no(s)}})(n,e),Mh(n)&&Bh(n)}async function yu(n,e){const t=J(n);t.asyncQueue.verifyOperationInProgress(),M(ns,"RemoteStore received new credentials");const s=rs(t);t.Ia.add(3),await Ri(t),s&&t.Aa.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.Ia.delete(3),await to(t)}async function sv(n,e){const t=J(n);e?(t.Ia.delete(2),await to(t)):e||(t.Ia.add(2),await Ri(t),t.Aa.set("Unknown"))}function xs(n){return n.Va||(n.Va=(function(t,s,i){const r=J(t);return r.ia(),new U0(s,r.connection,r.authCredentials,r.appCheckCredentials,r.serializer,i)})(n.datastore,n.asyncQueue,{Zo:W0.bind(null,n),e_:Y0.bind(null,n),n_:K0.bind(null,n),J_:Q0.bind(null,n)}),n.da.push((async e=>{e?(n.Va.N_(),Ga(n)?$a(n):n.Aa.set("Unknown")):(await n.Va.stop(),xh(n))}))),n.Va}function Vn(n){return n.ma||(n.ma=(function(t,s,i){const r=J(t);return r.ia(),new $0(s,r.connection,r.authCredentials,r.appCheckCredentials,r.serializer,i)})(n.datastore,n.asyncQueue,{Zo:()=>Promise.resolve(),e_:Z0.bind(null,n),n_:nv.bind(null,n),ea:ev.bind(null,n),ta:tv.bind(null,n)}),n.da.push((async e=>{e?(n.ma.N_(),await no(n)):(await n.ma.stop(),n.Pa.length>0&&(M(ns,`Stopping write stream with ${n.Pa.length} pending writes`),n.Pa=[]))}))),n.ma}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ja{constructor(e,t,s,i,r){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=s,this.op=i,this.removalCallback=r,this.deferred=new rn,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch((a=>{}))}get promise(){return this.deferred.promise}static createAndSchedule(e,t,s,i,r){const a=Date.now()+s,l=new ja(e,t,a,i,r);return l.start(s),l}start(e){this.timerHandle=setTimeout((()=>this.handleDelayElapsed()),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new L(S.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget((()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then((e=>this.deferred.resolve(e)))):Promise.resolve()))}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function za(n,e){if(ln("AsyncQueue",`${e}: ${n}`),Vs(n))return new L(S.UNAVAILABLE,`${e}: ${n}`);throw n}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bs{static emptySet(e){return new bs(e.comparator)}constructor(e){this.comparator=e?(t,s)=>e(t,s)||j.comparator(t.key,s.key):(t,s)=>j.comparator(t.key,s.key),this.keyedMap=Zs(),this.sortedSet=new Ne(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){const t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal(((t,s)=>(e(t),!1)))}add(e){const t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){const t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof bs)||this.size!==e.size)return!1;const t=this.sortedSet.getIterator(),s=e.sortedSet.getIterator();for(;t.hasNext();){const i=t.getNext().key,r=s.getNext().key;if(!i.isEqual(r))return!1}return!0}toString(){const e=[];return this.forEach((t=>{e.push(t.toString())})),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){const s=new bs;return s.comparator=this.comparator,s.keyedMap=e,s.sortedSet=t,s}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _u{constructor(){this.fa=new Ne(j.comparator)}track(e){const t=e.doc.key,s=this.fa.get(t);s?e.type!==0&&s.type===3?this.fa=this.fa.insert(t,e):e.type===3&&s.type!==1?this.fa=this.fa.insert(t,{type:s.type,doc:e.doc}):e.type===2&&s.type===2?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):e.type===2&&s.type===0?this.fa=this.fa.insert(t,{type:0,doc:e.doc}):e.type===1&&s.type===0?this.fa=this.fa.remove(t):e.type===1&&s.type===2?this.fa=this.fa.insert(t,{type:1,doc:s.doc}):e.type===0&&s.type===1?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):Q(63341,{At:e,ga:s}):this.fa=this.fa.insert(t,e)}pa(){const e=[];return this.fa.inorderTraversal(((t,s)=>{e.push(s)})),e}}class Rs{constructor(e,t,s,i,r,a,l,u,f){this.query=e,this.docs=t,this.oldDocs=s,this.docChanges=i,this.mutatedKeys=r,this.fromCache=a,this.syncStateChanged=l,this.excludesMetadataChanges=u,this.hasCachedResults=f}static fromInitialDocuments(e,t,s,i,r){const a=[];return t.forEach((l=>{a.push({type:0,doc:l})})),new Rs(e,t,bs.emptySet(t),a,s,i,!0,!1,r)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&Yr(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;const t=this.docChanges,s=e.docChanges;if(t.length!==s.length)return!1;for(let i=0;i<t.length;i++)if(t[i].type!==s[i].type||!t[i].doc.isEqual(s[i].doc))return!1;return!0}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class iv{constructor(){this.ya=void 0,this.wa=[]}Sa(){return this.wa.some((e=>e.ba()))}}class rv{constructor(){this.queries=vu(),this.onlineState="Unknown",this.Da=new Set}terminate(){(function(t,s){const i=J(t),r=i.queries;i.queries=vu(),r.forEach(((a,l)=>{for(const u of l.wa)u.onError(s)}))})(this,new L(S.ABORTED,"Firestore shutting down"))}}function vu(){return new is((n=>oh(n)),Yr)}async function Ha(n,e){const t=J(n);let s=3;const i=e.query;let r=t.queries.get(i);r?!r.Sa()&&e.ba()&&(s=2):(r=new iv,s=e.ba()?0:1);try{switch(s){case 0:r.ya=await t.onListen(i,!0);break;case 1:r.ya=await t.onListen(i,!1);break;case 2:await t.onFirstRemoteStoreListen(i)}}catch(a){const l=za(a,`Initialization of query '${gs(e.query)}' failed`);return void e.onError(l)}t.queries.set(i,r),r.wa.push(e),e.va(t.onlineState),r.ya&&e.Ca(r.ya)&&Ya(t)}async function Wa(n,e){const t=J(n),s=e.query;let i=3;const r=t.queries.get(s);if(r){const a=r.wa.indexOf(e);a>=0&&(r.wa.splice(a,1),r.wa.length===0?i=e.ba()?0:1:!r.Sa()&&e.ba()&&(i=2))}switch(i){case 0:return t.queries.delete(s),t.onUnlisten(s,!0);case 1:return t.queries.delete(s),t.onUnlisten(s,!1);case 2:return t.onLastRemoteStoreUnlisten(s);default:return}}function ov(n,e){const t=J(n);let s=!1;for(const i of e){const r=i.query,a=t.queries.get(r);if(a){for(const l of a.wa)l.Ca(i)&&(s=!0);a.ya=i}}s&&Ya(t)}function av(n,e,t){const s=J(n),i=s.queries.get(e);if(i)for(const r of i.wa)r.onError(t);s.queries.delete(e)}function Ya(n){n.Da.forEach((e=>{e.next()}))}var oa,Iu;(Iu=oa||(oa={})).Fa="default",Iu.Cache="cache";class Ka{constructor(e,t,s){this.query=e,this.Ma=t,this.xa=!1,this.Oa=null,this.onlineState="Unknown",this.options=s||{}}Ca(e){if(!this.options.includeMetadataChanges){const s=[];for(const i of e.docChanges)i.type!==3&&s.push(i);e=new Rs(e.query,e.docs,e.oldDocs,s,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.xa?this.Na(e)&&(this.Ma.next(e),t=!0):this.Ba(e,this.onlineState)&&(this.La(e),t=!0),this.Oa=e,t}onError(e){this.Ma.error(e)}va(e){this.onlineState=e;let t=!1;return this.Oa&&!this.xa&&this.Ba(this.Oa,e)&&(this.La(this.Oa),t=!0),t}Ba(e,t){if(!e.fromCache||!this.ba())return!0;const s=t!=="Offline";return(!this.options.ka||!s)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}Na(e){if(e.docChanges.length>0)return!0;const t=this.Oa&&this.Oa.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}La(e){e=Rs.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.xa=!0,this.Ma.next(e)}ba(){return this.options.source!==oa.Cache}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qh{constructor(e){this.key=e}}class Uh{constructor(e){this.key=e}}class lv{constructor(e,t){this.query=e,this.Ha=t,this.Ya=null,this.hasCachedResults=!1,this.current=!1,this.Za=oe(),this.mutatedKeys=oe(),this.Xa=ah(e),this.eu=new bs(this.Xa)}get tu(){return this.Ha}nu(e,t){const s=t?t.ru:new _u,i=t?t.eu:this.eu;let r=t?t.mutatedKeys:this.mutatedKeys,a=i,l=!1;const u=this.query.limitType==="F"&&i.size===this.query.limit?i.last():null,f=this.query.limitType==="L"&&i.size===this.query.limit?i.first():null;if(e.inorderTraversal(((p,m)=>{const _=i.get(p),A=Kr(this.query,m)?m:null,R=!!_&&this.mutatedKeys.has(_.key),k=!!A&&(A.hasLocalMutations||this.mutatedKeys.has(A.key)&&A.hasCommittedMutations);let D=!1;_&&A?_.data.isEqual(A.data)?R!==k&&(s.track({type:3,doc:A}),D=!0):this.iu(_,A)||(s.track({type:2,doc:A}),D=!0,(u&&this.Xa(A,u)>0||f&&this.Xa(A,f)<0)&&(l=!0)):!_&&A?(s.track({type:0,doc:A}),D=!0):_&&!A&&(s.track({type:1,doc:_}),D=!0,(u||f)&&(l=!0)),D&&(A?(a=a.add(A),r=k?r.add(p):r.delete(p)):(a=a.delete(p),r=r.delete(p)))})),this.query.limit!==null)for(;a.size>this.query.limit;){const p=this.query.limitType==="F"?a.last():a.first();a=a.delete(p.key),r=r.delete(p.key),s.track({type:1,doc:p})}return{eu:a,ru:s,Ds:l,mutatedKeys:r}}iu(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,s,i){const r=this.eu;this.eu=e.eu,this.mutatedKeys=e.mutatedKeys;const a=e.ru.pa();a.sort(((p,m)=>(function(A,R){const k=D=>{switch(D){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return Q(20277,{At:D})}};return k(A)-k(R)})(p.type,m.type)||this.Xa(p.doc,m.doc))),this.su(s),i=i!=null&&i;const l=t&&!i?this.ou():[],u=this.Za.size===0&&this.current&&!i?1:0,f=u!==this.Ya;return this.Ya=u,a.length!==0||f?{snapshot:new Rs(this.query,e.eu,r,a,e.mutatedKeys,u===0,f,!1,!!s&&s.resumeToken.approximateByteSize()>0),_u:l}:{_u:l}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({eu:this.eu,ru:new _u,mutatedKeys:this.mutatedKeys,Ds:!1},!1)):{_u:[]}}au(e){return!this.Ha.has(e)&&!!this.eu.has(e)&&!this.eu.get(e).hasLocalMutations}su(e){e&&(e.addedDocuments.forEach((t=>this.Ha=this.Ha.add(t))),e.modifiedDocuments.forEach((t=>{})),e.removedDocuments.forEach((t=>this.Ha=this.Ha.delete(t))),this.current=e.current)}ou(){if(!this.current)return[];const e=this.Za;this.Za=oe(),this.eu.forEach((s=>{this.au(s.key)&&(this.Za=this.Za.add(s.key))}));const t=[];return e.forEach((s=>{this.Za.has(s)||t.push(new Uh(s))})),this.Za.forEach((s=>{e.has(s)||t.push(new qh(s))})),t}uu(e){this.Ha=e.qs,this.Za=oe();const t=this.nu(e.documents);return this.applyChanges(t,!0)}cu(){return Rs.fromInitialDocuments(this.query,this.eu,this.mutatedKeys,this.Ya===0,this.hasCachedResults)}}const Qa="SyncEngine";class cv{constructor(e,t,s){this.query=e,this.targetId=t,this.view=s}}class uv{constructor(e){this.key=e,this.lu=!1}}class dv{constructor(e,t,s,i,r,a){this.localStore=e,this.remoteStore=t,this.eventManager=s,this.sharedClientState=i,this.currentUser=r,this.maxConcurrentLimboResolutions=a,this.hu={},this.Pu=new is((l=>oh(l)),Yr),this.Tu=new Map,this.Iu=new Set,this.du=new Ne(j.comparator),this.Eu=new Map,this.Au=new xa,this.Ru={},this.Vu=new Map,this.mu=Cs.ur(),this.onlineState="Unknown",this.fu=void 0}get isPrimaryClient(){return this.fu===!0}}async function hv(n,e,t=!0){const s=Wh(n);let i;const r=s.Pu.get(e);return r?(s.sharedClientState.addLocalQueryTarget(r.targetId),i=r.view.cu()):i=await $h(s,e,t,!0),i}async function fv(n,e){const t=Wh(n);await $h(t,e,!0,!1)}async function $h(n,e,t,s){const i=await O0(n.localStore,zt(e)),r=i.targetId,a=n.sharedClientState.addLocalQueryTarget(r,t);let l;return s&&(l=await pv(n,e,r,a==="current",i.resumeToken)),n.isPrimaryClient&&t&&Vh(n.remoteStore,i),l}async function pv(n,e,t,s,i){n.gu=(m,_,A)=>(async function(k,D,F,G){let z=D.view.nu(F);z.Ds&&(z=await hu(k.localStore,D.query,!1).then((({documents:b})=>D.view.nu(b,z))));const W=G&&G.targetChanges.get(D.targetId),de=G&&G.targetMismatches.get(D.targetId)!=null,Z=D.view.applyChanges(z,k.isPrimaryClient,W,de);return bu(k,D.targetId,Z._u),Z.snapshot})(n,m,_,A);const r=await hu(n.localStore,e,!0),a=new lv(e,r.qs),l=a.nu(r.documents),u=Ci.createSynthesizedTargetChangeForCurrentChange(t,s&&n.onlineState!=="Offline",i),f=a.applyChanges(l,n.isPrimaryClient,u);bu(n,t,f._u);const p=new cv(e,t,a);return n.Pu.set(e,p),n.Tu.has(t)?n.Tu.get(t).push(e):n.Tu.set(t,[e]),f.snapshot}async function gv(n,e,t){const s=J(n),i=s.Pu.get(e),r=s.Tu.get(i.targetId);if(r.length>1)return s.Tu.set(i.targetId,r.filter((a=>!Yr(a,e)))),void s.Pu.delete(e);s.isPrimaryClient?(s.sharedClientState.removeLocalQueryTarget(i.targetId),s.sharedClientState.isActiveQueryTarget(i.targetId)||await ia(s.localStore,i.targetId,!1).then((()=>{s.sharedClientState.clearQueryState(i.targetId),t&&qa(s.remoteStore,i.targetId),aa(s,i.targetId)})).catch(Os)):(aa(s,i.targetId),await ia(s.localStore,i.targetId,!0))}async function mv(n,e){const t=J(n),s=t.Pu.get(e),i=t.Tu.get(s.targetId);t.isPrimaryClient&&i.length===1&&(t.sharedClientState.removeLocalQueryTarget(s.targetId),qa(t.remoteStore,s.targetId))}async function yv(n,e,t){const s=Tv(n);try{const i=await(function(a,l){const u=J(a),f=Ae.now(),p=l.reduce(((A,R)=>A.add(R.key)),oe());let m,_;return u.persistence.runTransaction("Locally write mutations","readwrite",(A=>{let R=cn(),k=oe();return u.Os.getEntries(A,p).next((D=>{R=D,R.forEach(((F,G)=>{G.isValidDocument()||(k=k.add(F))}))})).next((()=>u.localDocuments.getOverlayedDocuments(A,R))).next((D=>{m=D;const F=[];for(const G of l){const z=O_(G,m.get(G.key).overlayedDocument);z!=null&&F.push(new Bn(G.key,z,Jd(z.value.mapValue),ut.exists(!0)))}return u.mutationQueue.addMutationBatch(A,f,F,l)})).next((D=>{_=D;const F=D.applyToLocalDocumentSet(m,k);return u.documentOverlayCache.saveOverlays(A,D.batchId,F)}))})).then((()=>({batchId:_.batchId,changes:ch(m)})))})(s.localStore,e);s.sharedClientState.addPendingMutation(i.batchId),(function(a,l,u){let f=a.Ru[a.currentUser.toKey()];f||(f=new Ne(te)),f=f.insert(l,u),a.Ru[a.currentUser.toKey()]=f})(s,i.batchId,t),await Si(s,i.changes),await no(s.remoteStore)}catch(i){const r=za(i,"Failed to persist write");t.reject(r)}}async function Gh(n,e){const t=J(n);try{const s=await P0(t.localStore,e);e.targetChanges.forEach(((i,r)=>{const a=t.Eu.get(r);a&&(he(i.addedDocuments.size+i.modifiedDocuments.size+i.removedDocuments.size<=1,22616),i.addedDocuments.size>0?a.lu=!0:i.modifiedDocuments.size>0?he(a.lu,14607):i.removedDocuments.size>0&&(he(a.lu,42227),a.lu=!1))})),await Si(t,s,e)}catch(s){await Os(s)}}function Eu(n,e,t){const s=J(n);if(s.isPrimaryClient&&t===0||!s.isPrimaryClient&&t===1){const i=[];s.Pu.forEach(((r,a)=>{const l=a.view.va(e);l.snapshot&&i.push(l.snapshot)})),(function(a,l){const u=J(a);u.onlineState=l;let f=!1;u.queries.forEach(((p,m)=>{for(const _ of m.wa)_.va(l)&&(f=!0)})),f&&Ya(u)})(s.eventManager,e),i.length&&s.hu.J_(i),s.onlineState=e,s.isPrimaryClient&&s.sharedClientState.setOnlineState(e)}}async function _v(n,e,t){const s=J(n);s.sharedClientState.updateQueryState(e,"rejected",t);const i=s.Eu.get(e),r=i&&i.key;if(r){let a=new Ne(j.comparator);a=a.insert(r,rt.newNoDocument(r,X.min()));const l=oe().add(r),u=new Zr(X.min(),new Map,new Ne(te),a,l);await Gh(s,u),s.du=s.du.remove(r),s.Eu.delete(e),Xa(s)}else await ia(s.localStore,e,!1).then((()=>aa(s,e,t))).catch(Os)}async function vv(n,e){const t=J(n),s=e.batch.batchId;try{const i=await S0(t.localStore,e);zh(t,s,null),jh(t,s),t.sharedClientState.updateMutationState(s,"acknowledged"),await Si(t,i)}catch(i){await Os(i)}}async function Iv(n,e,t){const s=J(n);try{const i=await(function(a,l){const u=J(a);return u.persistence.runTransaction("Reject batch","readwrite-primary",(f=>{let p;return u.mutationQueue.lookupMutationBatch(f,l).next((m=>(he(m!==null,37113),p=m.keys(),u.mutationQueue.removeMutationBatch(f,m)))).next((()=>u.mutationQueue.performConsistencyCheck(f))).next((()=>u.documentOverlayCache.removeOverlaysForBatchId(f,p,l))).next((()=>u.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(f,p))).next((()=>u.localDocuments.getDocuments(f,p)))}))})(s.localStore,e);zh(s,e,t),jh(s,e),s.sharedClientState.updateMutationState(e,"rejected",t),await Si(s,i)}catch(i){await Os(i)}}function jh(n,e){(n.Vu.get(e)||[]).forEach((t=>{t.resolve()})),n.Vu.delete(e)}function zh(n,e,t){const s=J(n);let i=s.Ru[s.currentUser.toKey()];if(i){const r=i.get(e);r&&(t?r.reject(t):r.resolve(),i=i.remove(e)),s.Ru[s.currentUser.toKey()]=i}}function aa(n,e,t=null){n.sharedClientState.removeLocalQueryTarget(e);for(const s of n.Tu.get(e))n.Pu.delete(s),t&&n.hu.pu(s,t);n.Tu.delete(e),n.isPrimaryClient&&n.Au.zr(e).forEach((s=>{n.Au.containsKey(s)||Hh(n,s)}))}function Hh(n,e){n.Iu.delete(e.path.canonicalString());const t=n.du.get(e);t!==null&&(qa(n.remoteStore,t),n.du=n.du.remove(e),n.Eu.delete(t),Xa(n))}function bu(n,e,t){for(const s of t)s instanceof qh?(n.Au.addReference(s.key,e),Ev(n,s)):s instanceof Uh?(M(Qa,"Document no longer in limbo: "+s.key),n.Au.removeReference(s.key,e),n.Au.containsKey(s.key)||Hh(n,s.key)):Q(19791,{yu:s})}function Ev(n,e){const t=e.key,s=t.path.canonicalString();n.du.get(t)||n.Iu.has(s)||(M(Qa,"New document in limbo: "+t),n.Iu.add(s),Xa(n))}function Xa(n){for(;n.Iu.size>0&&n.du.size<n.maxConcurrentLimboResolutions;){const e=n.Iu.values().next().value;n.Iu.delete(e);const t=new j(be.fromString(e)),s=n.mu.next();n.Eu.set(s,new uv(t)),n.du=n.du.insert(t,s),Vh(n.remoteStore,new bn(zt(Wr(t.path)),s,"TargetPurposeLimboResolution",jr.ue))}}async function Si(n,e,t){const s=J(n),i=[],r=[],a=[];s.Pu.isEmpty()||(s.Pu.forEach(((l,u)=>{a.push(s.gu(u,e,t).then((f=>{var p;if((f||t)&&s.isPrimaryClient){const m=f?!f.fromCache:(p=t?.targetChanges.get(u.targetId))===null||p===void 0?void 0:p.current;s.sharedClientState.updateQueryState(u.targetId,m?"current":"not-current")}if(f){i.push(f);const m=Ma.Es(u.targetId,f);r.push(m)}})))})),await Promise.all(a),s.hu.J_(i),await(async function(u,f){const p=J(u);try{await p.persistence.runTransaction("notifyLocalViewChanges","readwrite",(m=>P.forEach(f,(_=>P.forEach(_.Is,(A=>p.persistence.referenceDelegate.addReference(m,_.targetId,A))).next((()=>P.forEach(_.ds,(A=>p.persistence.referenceDelegate.removeReference(m,_.targetId,A)))))))))}catch(m){if(!Vs(m))throw m;M(Ba,"Failed to update sequence numbers: "+m)}for(const m of f){const _=m.targetId;if(!m.fromCache){const A=p.Fs.get(_),R=A.snapshotVersion,k=A.withLastLimboFreeSnapshotVersion(R);p.Fs=p.Fs.insert(_,k)}}})(s.localStore,r))}async function bv(n,e){const t=J(n);if(!t.currentUser.isEqual(e)){M(Qa,"User change. New user:",e.toKey());const s=await Ph(t.localStore,e);t.currentUser=e,(function(r,a){r.Vu.forEach((l=>{l.forEach((u=>{u.reject(new L(S.CANCELLED,a))}))})),r.Vu.clear()})(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,s.removedBatchIds,s.addedBatchIds),await Si(t,s.Bs)}}function wv(n,e){const t=J(n),s=t.Eu.get(e);if(s&&s.lu)return oe().add(s.key);{let i=oe();const r=t.Tu.get(e);if(!r)return i;for(const a of r){const l=t.Pu.get(a);i=i.unionWith(l.view.tu)}return i}}function Wh(n){const e=J(n);return e.remoteStore.remoteSyncer.applyRemoteEvent=Gh.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=wv.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=_v.bind(null,e),e.hu.J_=ov.bind(null,e.eventManager),e.hu.pu=av.bind(null,e.eventManager),e}function Tv(n){const e=J(n);return e.remoteStore.remoteSyncer.applySuccessfulWrite=vv.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=Iv.bind(null,e),e}class xr{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=eo(e.databaseInfo.databaseId),this.sharedClientState=this.bu(e),this.persistence=this.Du(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Cu(e,this.localStore),this.indexBackfillerScheduler=this.Fu(e,this.localStore)}Cu(e,t){return null}Fu(e,t){return null}vu(e){return R0(this.persistence,new A0,e.initialUser,this.serializer)}Du(e){return new Sh(Fa.Vi,this.serializer)}bu(e){return new L0}async terminate(){var e,t;(e=this.gcScheduler)===null||e===void 0||e.stop(),(t=this.indexBackfillerScheduler)===null||t===void 0||t.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}}xr.provider={build:()=>new xr};class Av extends xr{constructor(e){super(),this.cacheSizeBytes=e}Cu(e,t){he(this.persistence.referenceDelegate instanceof Vr,46915);const s=this.persistence.referenceDelegate.garbageCollector;return new u0(s,e.asyncQueue,t)}Du(e){const t=this.cacheSizeBytes!==void 0?pt.withCacheSize(this.cacheSizeBytes):pt.DEFAULT;return new Sh((s=>Vr.Vi(s,t)),this.serializer)}}class la{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=s=>Eu(this.syncEngine,s,1),this.remoteStore.remoteSyncer.handleCredentialChange=bv.bind(null,this.syncEngine),await sv(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new rv})()}createDatastore(e){const t=eo(e.databaseInfo.databaseId),s=(function(r){return new q0(r)})(e.databaseInfo);return(function(r,a,l,u){return new j0(r,a,l,u)})(e.authCredentials,e.appCheckCredentials,s,t)}createRemoteStore(e){return(function(s,i,r,a,l){return new H0(s,i,r,a,l)})(this.localStore,this.datastore,e.asyncQueue,(t=>Eu(this.syncEngine,t,0)),(function(){return gu.C()?new gu:new x0})())}createSyncEngine(e,t){return(function(i,r,a,l,u,f,p){const m=new dv(i,r,a,l,u,f);return p&&(m.fu=!0),m})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){var e,t;await(async function(i){const r=J(i);M(ns,"RemoteStore shutting down."),r.Ia.add(5),await Ri(r),r.Ea.shutdown(),r.Aa.set("Unknown")})(this.remoteStore),(e=this.datastore)===null||e===void 0||e.terminate(),(t=this.eventManager)===null||t===void 0||t.terminate()}}la.provider={build:()=>new la};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ja{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.xu(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.xu(this.observer.error,e):ln("Uncaught Error in snapshot listener:",e.toString()))}Ou(){this.muted=!0}xu(e,t){setTimeout((()=>{this.muted||e(t)}),0)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ln="FirestoreClient";class Nv{constructor(e,t,s,i,r){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=s,this.databaseInfo=i,this.user=it.UNAUTHENTICATED,this.clientId=Na.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=r,this.authCredentials.start(s,(async a=>{M(Ln,"Received user=",a.uid),await this.authCredentialListener(a),this.user=a})),this.appCheckCredentials.start(s,(a=>(M(Ln,"Received new app check token=",a),this.appCheckCredentialListener(a,this.user))))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();const e=new rn;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted((async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){const s=za(t,"Failed to shutdown persistence");e.reject(s)}})),e.promise}}async function Ro(n,e){n.asyncQueue.verifyOperationInProgress(),M(Ln,"Initializing OfflineComponentProvider");const t=n.configuration;await e.initialize(t);let s=t.initialUser;n.setCredentialChangeListener((async i=>{s.isEqual(i)||(await Ph(e.localStore,i),s=i)})),e.persistence.setDatabaseDeletedListener((()=>{Sn("Terminating Firestore due to IndexedDb database deletion"),n.terminate().then((()=>{M("Terminating Firestore due to IndexedDb database deletion completed successfully")})).catch((i=>{Sn("Terminating Firestore due to IndexedDb database deletion failed",i)}))})),n._offlineComponents=e}async function wu(n,e){n.asyncQueue.verifyOperationInProgress();const t=await Cv(n);M(Ln,"Initializing OnlineComponentProvider"),await e.initialize(t,n.configuration),n.setCredentialChangeListener((s=>yu(e.remoteStore,s))),n.setAppCheckTokenChangeListener(((s,i)=>yu(e.remoteStore,i))),n._onlineComponents=e}async function Cv(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){M(Ln,"Using user provided OfflineComponentProvider");try{await Ro(n,n._uninitializedComponentsProvider._offline)}catch(e){const t=e;if(!(function(i){return i.name==="FirebaseError"?i.code===S.FAILED_PRECONDITION||i.code===S.UNIMPLEMENTED:!(typeof DOMException<"u"&&i instanceof DOMException)||i.code===22||i.code===20||i.code===11})(t))throw t;Sn("Error using user provided cache. Falling back to memory cache: "+t),await Ro(n,new xr)}}else M(Ln,"Using default OfflineComponentProvider"),await Ro(n,new Av(void 0));return n._offlineComponents}async function Yh(n){return n._onlineComponents||(n._uninitializedComponentsProvider?(M(Ln,"Using user provided OnlineComponentProvider"),await wu(n,n._uninitializedComponentsProvider._online)):(M(Ln,"Using default OnlineComponentProvider"),await wu(n,new la))),n._onlineComponents}function Rv(n){return Yh(n).then((e=>e.syncEngine))}async function Fr(n){const e=await Yh(n),t=e.eventManager;return t.onListen=hv.bind(null,e.syncEngine),t.onUnlisten=gv.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=fv.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=mv.bind(null,e.syncEngine),t}function Sv(n,e,t={}){const s=new rn;return n.asyncQueue.enqueueAndForget((async()=>(function(r,a,l,u,f){const p=new Ja({next:_=>{p.Ou(),a.enqueueAndForget((()=>Wa(r,m)));const A=_.docs.has(l);!A&&_.fromCache?f.reject(new L(S.UNAVAILABLE,"Failed to get document because the client is offline.")):A&&_.fromCache&&u&&u.source==="server"?f.reject(new L(S.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):f.resolve(_)},error:_=>f.reject(_)}),m=new Ka(Wr(l.path),p,{includeMetadataChanges:!0,ka:!0});return Ha(r,m)})(await Fr(n),n.asyncQueue,e,t,s))),s.promise}function Pv(n,e,t={}){const s=new rn;return n.asyncQueue.enqueueAndForget((async()=>(function(r,a,l,u,f){const p=new Ja({next:_=>{p.Ou(),a.enqueueAndForget((()=>Wa(r,m))),_.fromCache&&u.source==="server"?f.reject(new L(S.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):f.resolve(_)},error:_=>f.reject(_)}),m=new Ka(l,p,{includeMetadataChanges:!0,ka:!0});return Ha(r,m)})(await Fr(n),n.asyncQueue,e,t,s))),s.promise}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Kh(n){const e={};return n.timeoutSeconds!==void 0&&(e.timeoutSeconds=n.timeoutSeconds),e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Tu=new Map;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Qh="firestore.googleapis.com",Au=!0;class Nu{constructor(e){var t,s;if(e.host===void 0){if(e.ssl!==void 0)throw new L(S.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=Qh,this.ssl=Au}else this.host=e.host,this.ssl=(t=e.ssl)!==null&&t!==void 0?t:Au;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=Rh;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<l0)throw new L(S.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}Hy("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=Kh((s=e.experimentalLongPollingOptions)!==null&&s!==void 0?s:{}),(function(r){if(r.timeoutSeconds!==void 0){if(isNaN(r.timeoutSeconds))throw new L(S.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (must not be NaN)`);if(r.timeoutSeconds<5)throw new L(S.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (minimum allowed value is 5)`);if(r.timeoutSeconds>30)throw new L(S.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(s,i){return s.timeoutSeconds===i.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}}class so{constructor(e,t,s,i){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=s,this._app=i,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new Nu({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new L(S.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new L(S.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new Nu(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(s){if(!s)return new Fy;switch(s.type){case"firstParty":return new Uy(s.sessionIndex||"0",s.iamToken||null,s.authTokenFactory||null);case"provider":return s.client;default:throw new L(S.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){const s=Tu.get(t);s&&(M("ComponentProvider","Removing Datastore"),Tu.delete(t),s.terminate())})(this),Promise.resolve()}}function Dv(n,e,t,s={}){var i;n=ct(n,so);const r=Ss(e),a=n._getSettings(),l=Object.assign(Object.assign({},a),{emulatorOptions:n._getEmulatorOptions()}),u=`${e}:${t}`;r&&(ju(`https://${u}`),zu("Firestore",!0)),a.host!==Qh&&a.host!==u&&Sn("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");const f=Object.assign(Object.assign({},a),{host:u,ssl:r,emulatorOptions:s});if(!Xn(f,l)&&(n._setSettings(f),s.mockUserToken)){let p,m;if(typeof s.mockUserToken=="string")p=s.mockUserToken,m=it.MOCK_USER;else{p=Qf(s.mockUserToken,(i=n._app)===null||i===void 0?void 0:i.options.projectId);const _=s.mockUserToken.sub||s.mockUserToken.user_id;if(!_)throw new L(S.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");m=new it(_)}n._authCredentials=new My(new Bd(p,m))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class dn{constructor(e,t,s){this.converter=t,this._query=s,this.type="query",this.firestore=e}withConverter(e){return new dn(this.firestore,e,this._query)}}class Se{constructor(e,t,s){this.converter=t,this._key=s,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new Rn(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new Se(this.firestore,e,this._key)}toJSON(){return{type:Se._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,s){if(Ai(t,Se._jsonSchema))return new Se(e,s||null,new j(be.fromString(t.referencePath)))}}Se._jsonSchemaVersion="firestore/documentReference/1.0",Se._jsonSchema={type:Fe("string",Se._jsonSchemaVersion),referencePath:Fe("string")};class Rn extends dn{constructor(e,t,s){super(e,t,Wr(s)),this._path=s,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const e=this._path.popLast();return e.isEmpty()?null:new Se(this.firestore,null,new j(e))}withConverter(e){return new Rn(this.firestore,e,this._path)}}function yn(n,e,...t){if(n=De(n),Ud("collection","path",e),n instanceof so){const s=be.fromString(e,...t);return Bc(s),new Rn(n,null,s)}{if(!(n instanceof Se||n instanceof Rn))throw new L(S.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const s=n._path.child(be.fromString(e,...t));return Bc(s),new Rn(n.firestore,null,s)}}function Ye(n,e,...t){if(n=De(n),arguments.length===1&&(e=Na.newId()),Ud("doc","path",e),n instanceof so){const s=be.fromString(e,...t);return Mc(s),new Se(n,null,new j(s))}{if(!(n instanceof Se||n instanceof Rn))throw new L(S.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const s=n._path.child(be.fromString(e,...t));return Mc(s),new Se(n.firestore,n instanceof Rn?n.converter:null,new j(s))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Cu="AsyncQueue";class Ru{constructor(e=Promise.resolve()){this.Zu=[],this.Xu=!1,this.ec=[],this.tc=null,this.nc=!1,this.rc=!1,this.sc=[],this.F_=new kh(this,"async_queue_retry"),this.oc=()=>{const s=Co();s&&M(Cu,"Visibility state changed to "+s.visibilityState),this.F_.y_()},this._c=e;const t=Co();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.oc)}get isShuttingDown(){return this.Xu}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.ac(),this.uc(e)}enterRestrictedMode(e){if(!this.Xu){this.Xu=!0,this.rc=e||!1;const t=Co();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.oc)}}enqueue(e){if(this.ac(),this.Xu)return new Promise((()=>{}));const t=new rn;return this.uc((()=>this.Xu&&this.rc?Promise.resolve():(e().then(t.resolve,t.reject),t.promise))).then((()=>t.promise))}enqueueRetryable(e){this.enqueueAndForget((()=>(this.Zu.push(e),this.cc())))}async cc(){if(this.Zu.length!==0){try{await this.Zu[0](),this.Zu.shift(),this.F_.reset()}catch(e){if(!Vs(e))throw e;M(Cu,"Operation failed with retryable error: "+e)}this.Zu.length>0&&this.F_.g_((()=>this.cc()))}}uc(e){const t=this._c.then((()=>(this.nc=!0,e().catch((s=>{throw this.tc=s,this.nc=!1,ln("INTERNAL UNHANDLED ERROR: ",Su(s)),s})).then((s=>(this.nc=!1,s))))));return this._c=t,t}enqueueAfterDelay(e,t,s){this.ac(),this.sc.indexOf(e)>-1&&(t=0);const i=ja.createAndSchedule(this,e,t,s,(r=>this.lc(r)));return this.ec.push(i),i}ac(){this.tc&&Q(47125,{hc:Su(this.tc)})}verifyOperationInProgress(){}async Pc(){let e;do e=this._c,await e;while(e!==this._c)}Tc(e){for(const t of this.ec)if(t.timerId===e)return!0;return!1}Ic(e){return this.Pc().then((()=>{this.ec.sort(((t,s)=>t.targetTimeMs-s.targetTimeMs));for(const t of this.ec)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.Pc()}))}dc(e){this.sc.push(e)}lc(e){const t=this.ec.indexOf(e);this.ec.splice(t,1)}}function Su(n){let e=n.message||"";return n.stack&&(e=n.stack.includes(n.message)?n.stack:n.message+`
`+n.stack),e}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Pu(n){return(function(t,s){if(typeof t!="object"||t===null)return!1;const i=t;for(const r of s)if(r in i&&typeof i[r]=="function")return!0;return!1})(n,["next","error","complete"])}class Qt extends so{constructor(e,t,s,i){super(e,t,s,i),this.type="firestore",this._queue=new Ru,this._persistenceKey=i?.name||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){const e=this._firestoreClient.terminate();this._queue=new Ru(e),this._firestoreClient=void 0,await e}}}function kv(n,e){const t=typeof n=="object"?n:Ku(),s=typeof n=="string"?n:Cr,i=ga(t,"firestore").getImmediate({identifier:s});if(!i._initialized){const r=Yf("firestore");r&&Dv(i,...r)}return i}function Pi(n){if(n._terminated)throw new L(S.FAILED_PRECONDITION,"The client has already been terminated.");return n._firestoreClient||Ov(n),n._firestoreClient}function Ov(n){var e,t,s;const i=n._freezeSettings(),r=(function(l,u,f,p){return new i_(l,u,f,p.host,p.ssl,p.experimentalForceLongPolling,p.experimentalAutoDetectLongPolling,Kh(p.experimentalLongPollingOptions),p.useFetchStreams,p.isUsingEmulator)})(n._databaseId,((e=n._app)===null||e===void 0?void 0:e.options.appId)||"",n._persistenceKey,i);n._componentsProvider||!((t=i.localCache)===null||t===void 0)&&t._offlineComponentProvider&&(!((s=i.localCache)===null||s===void 0)&&s._onlineComponentProvider)&&(n._componentsProvider={_offline:i.localCache._offlineComponentProvider,_online:i.localCache._onlineComponentProvider}),n._firestoreClient=new Nv(n._authCredentials,n._appCheckCredentials,n._queue,r,n._componentsProvider&&(function(l){const u=l?._online.build();return{_offline:l?._offline.build(u),_online:u}})(n._componentsProvider))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Rt{constructor(e){this._byteString=e}static fromBase64String(e){try{return new Rt(Je.fromBase64String(e))}catch(t){throw new L(S.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new Rt(Je.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:Rt._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(Ai(e,Rt._jsonSchema))return Rt.fromBase64String(e.bytes)}}Rt._jsonSchemaVersion="firestore/bytes/1.0",Rt._jsonSchema={type:Fe("string",Rt._jsonSchemaVersion),bytes:Fe("string")};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Di{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new L(S.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new Xe(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Za{constructor(e){this._methodName=e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Wt{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new L(S.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new L(S.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return te(this._lat,e._lat)||te(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:Wt._jsonSchemaVersion}}static fromJSON(e){if(Ai(e,Wt._jsonSchema))return new Wt(e.latitude,e.longitude)}}Wt._jsonSchemaVersion="firestore/geoPoint/1.0",Wt._jsonSchema={type:Fe("string",Wt._jsonSchemaVersion),latitude:Fe("number"),longitude:Fe("number")};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Yt{constructor(e){this._values=(e||[]).map((t=>t))}toArray(){return this._values.map((e=>e))}isEqual(e){return(function(s,i){if(s.length!==i.length)return!1;for(let r=0;r<s.length;++r)if(s[r]!==i[r])return!1;return!0})(this._values,e._values)}toJSON(){return{type:Yt._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(Ai(e,Yt._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every((t=>typeof t=="number")))return new Yt(e.vectorValues);throw new L(S.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}}Yt._jsonSchemaVersion="firestore/vectorValue/1.0",Yt._jsonSchema={type:Fe("string",Yt._jsonSchemaVersion),vectorValues:Fe("object")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Vv=/^__.*__$/;class Lv{constructor(e,t,s){this.data=e,this.fieldMask=t,this.fieldTransforms=s}toMutation(e,t){return this.fieldMask!==null?new Bn(e,this.data,this.fieldMask,t,this.fieldTransforms):new Ni(e,this.data,t,this.fieldTransforms)}}class Xh{constructor(e,t,s){this.data=e,this.fieldMask=t,this.fieldTransforms=s}toMutation(e,t){return new Bn(e,this.data,this.fieldMask,t,this.fieldTransforms)}}function Jh(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw Q(40011,{Ec:n})}}class el{constructor(e,t,s,i,r,a){this.settings=e,this.databaseId=t,this.serializer=s,this.ignoreUndefinedProperties=i,r===void 0&&this.Ac(),this.fieldTransforms=r||[],this.fieldMask=a||[]}get path(){return this.settings.path}get Ec(){return this.settings.Ec}Rc(e){return new el(Object.assign(Object.assign({},this.settings),e),this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}Vc(e){var t;const s=(t=this.path)===null||t===void 0?void 0:t.child(e),i=this.Rc({path:s,mc:!1});return i.fc(e),i}gc(e){var t;const s=(t=this.path)===null||t===void 0?void 0:t.child(e),i=this.Rc({path:s,mc:!1});return i.Ac(),i}yc(e){return this.Rc({path:void 0,mc:!0})}wc(e){return Mr(e,this.settings.methodName,this.settings.Sc||!1,this.path,this.settings.bc)}contains(e){return this.fieldMask.find((t=>e.isPrefixOf(t)))!==void 0||this.fieldTransforms.find((t=>e.isPrefixOf(t.field)))!==void 0}Ac(){if(this.path)for(let e=0;e<this.path.length;e++)this.fc(this.path.get(e))}fc(e){if(e.length===0)throw this.wc("Document fields must not be empty");if(Jh(this.Ec)&&Vv.test(e))throw this.wc('Document fields cannot begin and end with "__"')}}class xv{constructor(e,t,s){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=s||eo(e)}Dc(e,t,s,i=!1){return new el({Ec:e,methodName:t,bc:s,path:Xe.emptyPath(),mc:!1,Sc:i},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function ki(n){const e=n._freezeSettings(),t=eo(n._databaseId);return new xv(n._databaseId,!!e.ignoreUndefinedProperties,t)}function tl(n,e,t,s,i,r={}){const a=n.Dc(r.merge||r.mergeFields?2:0,e,t,i);nl("Data must be an object, but it was:",a,s);const l=tf(s,a);let u,f;if(r.merge)u=new It(a.fieldMask),f=a.fieldTransforms;else if(r.mergeFields){const p=[];for(const m of r.mergeFields){const _=ca(e,m,t);if(!a.contains(_))throw new L(S.INVALID_ARGUMENT,`Field '${_}' is specified in your field mask but missing from your input data.`);sf(p,_)||p.push(_)}u=new It(p),f=a.fieldTransforms.filter((m=>u.covers(m.field)))}else u=null,f=a.fieldTransforms;return new Lv(new mt(l),u,f)}class io extends Za{_toFieldTransform(e){if(e.Ec!==2)throw e.Ec===1?e.wc(`${this._methodName}() can only appear at the top level of your update data`):e.wc(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof io}}function Zh(n,e,t,s){const i=n.Dc(1,e,t);nl("Data must be an object, but it was:",i,s);const r=[],a=mt.empty();Mn(s,((u,f)=>{const p=sl(e,u,t);f=De(f);const m=i.gc(p);if(f instanceof io)r.push(p);else{const _=Oi(f,m);_!=null&&(r.push(p),a.set(p,_))}}));const l=new It(r);return new Xh(a,l,i.fieldTransforms)}function ef(n,e,t,s,i,r){const a=n.Dc(1,e,t),l=[ca(e,s,t)],u=[i];if(r.length%2!=0)throw new L(S.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let _=0;_<r.length;_+=2)l.push(ca(e,r[_])),u.push(r[_+1]);const f=[],p=mt.empty();for(let _=l.length-1;_>=0;--_)if(!sf(f,l[_])){const A=l[_];let R=u[_];R=De(R);const k=a.gc(A);if(R instanceof io)f.push(A);else{const D=Oi(R,k);D!=null&&(f.push(A),p.set(A,D))}}const m=new It(f);return new Xh(p,m,a.fieldTransforms)}function Fv(n,e,t,s=!1){return Oi(t,n.Dc(s?4:3,e))}function Oi(n,e){if(nf(n=De(n)))return nl("Unsupported field value:",e,n),tf(n,e);if(n instanceof Za)return(function(s,i){if(!Jh(i.Ec))throw i.wc(`${s._methodName}() can only be used with update() and set()`);if(!i.path)throw i.wc(`${s._methodName}() is not currently supported inside arrays`);const r=s._toFieldTransform(i);r&&i.fieldTransforms.push(r)})(n,e),null;if(n===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),n instanceof Array){if(e.settings.mc&&e.Ec!==4)throw e.wc("Nested arrays are not supported");return(function(s,i){const r=[];let a=0;for(const l of s){let u=Oi(l,i.yc(a));u==null&&(u={nullValue:"NULL_VALUE"}),r.push(u),a++}return{arrayValue:{values:r}}})(n,e)}return(function(s,i){if((s=De(s))===null)return{nullValue:"NULL_VALUE"};if(typeof s=="number")return C_(i.serializer,s);if(typeof s=="boolean")return{booleanValue:s};if(typeof s=="string")return{stringValue:s};if(s instanceof Date){const r=Ae.fromDate(s);return{timestampValue:Or(i.serializer,r)}}if(s instanceof Ae){const r=new Ae(s.seconds,1e3*Math.floor(s.nanoseconds/1e3));return{timestampValue:Or(i.serializer,r)}}if(s instanceof Wt)return{geoPointValue:{latitude:s.latitude,longitude:s.longitude}};if(s instanceof Rt)return{bytesValue:Eh(i.serializer,s._byteString)};if(s instanceof Se){const r=i.databaseId,a=s.firestore._databaseId;if(!a.isEqual(r))throw i.wc(`Document reference is for database ${a.projectId}/${a.database} but should be for database ${r.projectId}/${r.database}`);return{referenceValue:La(s.firestore._databaseId||i.databaseId,s._key.path)}}if(s instanceof Yt)return(function(a,l){return{mapValue:{fields:{[Qd]:{stringValue:Xd},[Rr]:{arrayValue:{values:a.toArray().map((f=>{if(typeof f!="number")throw l.wc("VectorValues must only contain numeric values.");return ka(l.serializer,f)}))}}}}}})(s,i);throw i.wc(`Unsupported field value: ${Gr(s)}`)})(n,e)}function tf(n,e){const t={};return jd(n)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):Mn(n,((s,i)=>{const r=Oi(i,e.Vc(s));r!=null&&(t[s]=r)})),{mapValue:{fields:t}}}function nf(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof Ae||n instanceof Wt||n instanceof Rt||n instanceof Se||n instanceof Za||n instanceof Yt)}function nl(n,e,t){if(!nf(t)||!$d(t)){const s=Gr(t);throw s==="an object"?e.wc(n+" a custom object"):e.wc(n+" "+s)}}function ca(n,e,t){if((e=De(e))instanceof Di)return e._internalPath;if(typeof e=="string")return sl(n,e);throw Mr("Field path arguments must be of type string or ",n,!1,void 0,t)}const Mv=new RegExp("[~\\*/\\[\\]]");function sl(n,e,t){if(e.search(Mv)>=0)throw Mr(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,t);try{return new Di(...e.split("."))._internalPath}catch{throw Mr(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,t)}}function Mr(n,e,t,s,i){const r=s&&!s.isEmpty(),a=i!==void 0;let l=`Function ${e}() called with invalid data`;t&&(l+=" (via `toFirestore()`)"),l+=". ";let u="";return(r||a)&&(u+=" (found",r&&(u+=` in field ${s}`),a&&(u+=` in document ${i}`),u+=")"),new L(S.INVALID_ARGUMENT,l+n+u)}function sf(n,e){return n.some((t=>t.isEqual(e)))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class rf{constructor(e,t,s,i,r){this._firestore=e,this._userDataWriter=t,this._key=s,this._document=i,this._converter=r}get id(){return this._key.path.lastSegment()}get ref(){return new Se(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const e=new Bv(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){const t=this._document.data.field(il("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}}class Bv extends rf{data(){return super.data()}}function il(n,e){return typeof e=="string"?sl(n,e):e instanceof Di?e._internalPath:e._delegate._internalPath}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function of(n){if(n.limitType==="L"&&n.explicitOrderBy.length===0)throw new L(S.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}class rl{}class ol extends rl{}function rr(n,e,...t){let s=[];e instanceof rl&&s.push(e),s=s.concat(t),(function(r){const a=r.filter((u=>u instanceof ll)).length,l=r.filter((u=>u instanceof al)).length;if(a>1||a>0&&l>0)throw new L(S.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")})(s);for(const i of s)n=i._apply(n);return n}class al extends ol{constructor(e,t,s){super(),this._field=e,this._op=t,this._value=s,this.type="where"}static _create(e,t,s){return new al(e,t,s)}_apply(e){const t=this._parse(e);return af(e._query,t),new dn(e.firestore,e.converter,Zo(e._query,t))}_parse(e){const t=ki(e.firestore);return(function(r,a,l,u,f,p,m){let _;if(f.isKeyField()){if(p==="array-contains"||p==="array-contains-any")throw new L(S.INVALID_ARGUMENT,`Invalid Query. You can't perform '${p}' queries on documentId().`);if(p==="in"||p==="not-in"){ku(m,p);const R=[];for(const k of m)R.push(Du(u,r,k));_={arrayValue:{values:R}}}else _=Du(u,r,m)}else p!=="in"&&p!=="not-in"&&p!=="array-contains-any"||ku(m,p),_=Fv(l,a,m,p==="in"||p==="not-in");return xe.create(f,p,_)})(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}}class ll extends rl{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new ll(e,t)}_parse(e){const t=this._queryConstraints.map((s=>s._parse(e))).filter((s=>s.getFilters().length>0));return t.length===1?t[0]:xt.create(t,this._getOperator())}_apply(e){const t=this._parse(e);return t.getFilters().length===0?e:((function(i,r){let a=i;const l=r.getFlattenedFilters();for(const u of l)af(a,u),a=Zo(a,u)})(e._query,t),new dn(e.firestore,e.converter,Zo(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}}class cl extends ol{constructor(e,t){super(),this._field=e,this._direction=t,this.type="orderBy"}static _create(e,t){return new cl(e,t)}_apply(e){const t=(function(i,r,a){if(i.startAt!==null)throw new L(S.INVALID_ARGUMENT,"Invalid query. You must not call startAt() or startAfter() before calling orderBy().");if(i.endAt!==null)throw new L(S.INVALID_ARGUMENT,"Invalid query. You must not call endAt() or endBefore() before calling orderBy().");return new mi(r,a)})(e._query,this._field,this._direction);return new dn(e.firestore,e.converter,(function(i,r){const a=i.explicitOrderBy.concat([r]);return new Ls(i.path,i.collectionGroup,a,i.filters.slice(),i.limit,i.limitType,i.startAt,i.endAt)})(e._query,t))}}function qv(n,e="asc"){const t=e,s=il("orderBy",n);return cl._create(s,t)}class ul extends ol{constructor(e,t,s){super(),this.type=e,this._limit=t,this._limitType=s}static _create(e,t,s){return new ul(e,t,s)}_apply(e){return new dn(e.firestore,e.converter,Pr(e._query,this._limit,this._limitType))}}function So(n){return Wy("limit",n),ul._create("limit",n,"F")}function Du(n,e,t){if(typeof(t=De(t))=="string"){if(t==="")throw new L(S.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!rh(e)&&t.indexOf("/")!==-1)throw new L(S.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);const s=e.path.child(be.fromString(t));if(!j.isDocumentKey(s))throw new L(S.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${s}' is not because it has an odd number of segments (${s.length}).`);return Wc(n,new j(s))}if(t instanceof Se)return Wc(n,t._key);throw new L(S.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${Gr(t)}.`)}function ku(n,e){if(!Array.isArray(n)||n.length===0)throw new L(S.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function af(n,e){const t=(function(i,r){for(const a of i)for(const l of a.getFlattenedFilters())if(r.indexOf(l.op)>=0)return l.op;return null})(n.filters,(function(i){switch(i){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}})(e.op));if(t!==null)throw t===e.op?new L(S.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new L(S.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}class Uv{convertValue(e,t="none"){switch(On(e)){case 0:return null;case 1:return e.booleanValue;case 2:return Pe(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(kn(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw Q(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){const s={};return Mn(e,((i,r)=>{s[i]=this.convertValue(r,t)})),s}convertVectorValue(e){var t,s,i;const r=(i=(s=(t=e.fields)===null||t===void 0?void 0:t[Rr].arrayValue)===null||s===void 0?void 0:s.values)===null||i===void 0?void 0:i.map((a=>Pe(a.doubleValue)));return new Yt(r)}convertGeoPoint(e){return new Wt(Pe(e.latitude),Pe(e.longitude))}convertArray(e,t){return(e.values||[]).map((s=>this.convertValue(s,t)))}convertServerTimestamp(e,t){switch(t){case"previous":const s=Hr(e);return s==null?null:this.convertValue(s,t);case"estimate":return this.convertTimestamp(fi(e));default:return null}}convertTimestamp(e){const t=Dn(e);return new Ae(t.seconds,t.nanos)}convertDocumentKey(e,t){const s=be.fromString(e);he(Ch(s),9688,{name:e});const i=new pi(s.get(1),s.get(3)),r=new j(s.popFirst(5));return i.isEqual(t)||ln(`Document ${r} contains a document reference within a different database (${i.projectId}/${i.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),r}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function dl(n,e,t){let s;return s=n?t&&(t.merge||t.mergeFields)?n.toFirestore(e,t):n.toFirestore(e):e,s}class ti{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}}class Kn extends rf{constructor(e,t,s,i,r,a){super(e,t,s,i,a),this._firestore=e,this._firestoreImpl=e,this.metadata=r}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){const t=new yr(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){const s=this._document.data.field(il("DocumentSnapshot.get",e));if(s!==null)return this._userDataWriter.convertValue(s,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new L(S.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e=this._document,t={};return t.type=Kn._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}}Kn._jsonSchemaVersion="firestore/documentSnapshot/1.0",Kn._jsonSchema={type:Fe("string",Kn._jsonSchemaVersion),bundleSource:Fe("string","DocumentSnapshot"),bundleName:Fe("string"),bundle:Fe("string")};class yr extends Kn{data(e={}){return super.data(e)}}class Qn{constructor(e,t,s,i){this._firestore=e,this._userDataWriter=t,this._snapshot=i,this.metadata=new ti(i.hasPendingWrites,i.fromCache),this.query=s}get docs(){const e=[];return this.forEach((t=>e.push(t))),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach((s=>{e.call(t,new yr(this._firestore,this._userDataWriter,s.key,s,new ti(this._snapshot.mutatedKeys.has(s.key),this._snapshot.fromCache),this.query.converter))}))}docChanges(e={}){const t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new L(S.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=(function(i,r){if(i._snapshot.oldDocs.isEmpty()){let a=0;return i._snapshot.docChanges.map((l=>{const u=new yr(i._firestore,i._userDataWriter,l.doc.key,l.doc,new ti(i._snapshot.mutatedKeys.has(l.doc.key),i._snapshot.fromCache),i.query.converter);return l.doc,{type:"added",doc:u,oldIndex:-1,newIndex:a++}}))}{let a=i._snapshot.oldDocs;return i._snapshot.docChanges.filter((l=>r||l.type!==3)).map((l=>{const u=new yr(i._firestore,i._userDataWriter,l.doc.key,l.doc,new ti(i._snapshot.mutatedKeys.has(l.doc.key),i._snapshot.fromCache),i.query.converter);let f=-1,p=-1;return l.type!==0&&(f=a.indexOf(l.doc.key),a=a.delete(l.doc.key)),l.type!==1&&(a=a.add(l.doc),p=a.indexOf(l.doc.key)),{type:$v(l.type),doc:u,oldIndex:f,newIndex:p}}))}})(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new L(S.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e={};e.type=Qn._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=Na.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;const t=[],s=[],i=[];return this.docs.forEach((r=>{r._document!==null&&(t.push(r._document),s.push(this._userDataWriter.convertObjectMap(r._document.data.value.mapValue.fields,"previous")),i.push(r.ref.path))})),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}}function $v(n){switch(n){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return Q(61501,{type:n})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function or(n){n=ct(n,Se);const e=ct(n.firestore,Qt);return Sv(Pi(e),n._key).then((t=>lf(e,n,t)))}Qn._jsonSchemaVersion="firestore/querySnapshot/1.0",Qn._jsonSchema={type:Fe("string",Qn._jsonSchemaVersion),bundleSource:Fe("string","QuerySnapshot"),bundleName:Fe("string"),bundle:Fe("string")};class hl extends Uv{constructor(e){super(),this.firestore=e}convertBytes(e){return new Rt(e)}convertReference(e){const t=this.convertDocumentKey(e,this.firestore._databaseId);return new Se(this.firestore,null,t)}}function Po(n){n=ct(n,dn);const e=ct(n.firestore,Qt),t=Pi(e),s=new hl(e);return of(n._query),Pv(t,n._query).then((i=>new Qn(e,s,n,i)))}function Do(n,e,t){n=ct(n,Se);const s=ct(n.firestore,Qt),i=dl(n.converter,e,t);return Vi(s,[tl(ki(s),"setDoc",n._key,i,n.converter!==null,t).toMutation(n._key,ut.none())])}function Gv(n,e,t,...s){n=ct(n,Se);const i=ct(n.firestore,Qt),r=ki(i);let a;return a=typeof(e=De(e))=="string"||e instanceof Di?ef(r,"updateDoc",n._key,e,t,s):Zh(r,"updateDoc",n._key,e),Vi(i,[a.toMutation(n._key,ut.exists(!0))])}function Ys(n){return Vi(ct(n.firestore,Qt),[new Jr(n._key,ut.none())])}function Ou(n,e){const t=ct(n.firestore,Qt),s=Ye(n),i=dl(n.converter,e);return Vi(t,[tl(ki(n.firestore),"addDoc",s._key,i,n.converter!==null,{}).toMutation(s._key,ut.exists(!1))]).then((()=>s))}function ko(n,...e){var t,s,i;n=De(n);let r={includeMetadataChanges:!1,source:"default"},a=0;typeof e[a]!="object"||Pu(e[a])||(r=e[a++]);const l={includeMetadataChanges:r.includeMetadataChanges,source:r.source};if(Pu(e[a])){const m=e[a];e[a]=(t=m.next)===null||t===void 0?void 0:t.bind(m),e[a+1]=(s=m.error)===null||s===void 0?void 0:s.bind(m),e[a+2]=(i=m.complete)===null||i===void 0?void 0:i.bind(m)}let u,f,p;if(n instanceof Se)f=ct(n.firestore,Qt),p=Wr(n._key.path),u={next:m=>{e[a]&&e[a](lf(f,n,m))},error:e[a+1],complete:e[a+2]};else{const m=ct(n,dn);f=ct(m.firestore,Qt),p=m._query;const _=new hl(f);u={next:A=>{e[a]&&e[a](new Qn(f,_,m,A))},error:e[a+1],complete:e[a+2]},of(n._query)}return(function(_,A,R,k){const D=new Ja(k),F=new Ka(A,D,R);return _.asyncQueue.enqueueAndForget((async()=>Ha(await Fr(_),F))),()=>{D.Ou(),_.asyncQueue.enqueueAndForget((async()=>Wa(await Fr(_),F)))}})(Pi(f),p,l,u)}function Vi(n,e){return(function(s,i){const r=new rn;return s.asyncQueue.enqueueAndForget((async()=>yv(await Rv(s),i,r))),r.promise})(Pi(n),e)}function lf(n,e,t){const s=t.docs.get(e._key),i=new hl(n);return new Kn(n,i,e._key,s,new ti(t.hasPendingWrites,t.fromCache),e.converter)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class jv{constructor(e,t){this._firestore=e,this._commitHandler=t,this._mutations=[],this._committed=!1,this._dataReader=ki(e)}set(e,t,s){this._verifyNotCommitted();const i=Oo(e,this._firestore),r=dl(i.converter,t,s),a=tl(this._dataReader,"WriteBatch.set",i._key,r,i.converter!==null,s);return this._mutations.push(a.toMutation(i._key,ut.none())),this}update(e,t,s,...i){this._verifyNotCommitted();const r=Oo(e,this._firestore);let a;return a=typeof(t=De(t))=="string"||t instanceof Di?ef(this._dataReader,"WriteBatch.update",r._key,t,s,i):Zh(this._dataReader,"WriteBatch.update",r._key,t),this._mutations.push(a.toMutation(r._key,ut.exists(!0))),this}delete(e){this._verifyNotCommitted();const t=Oo(e,this._firestore);return this._mutations=this._mutations.concat(new Jr(t._key,ut.none())),this}commit(){return this._verifyNotCommitted(),this._committed=!0,this._mutations.length>0?this._commitHandler(this._mutations):Promise.resolve()}_verifyNotCommitted(){if(this._committed)throw new L(S.FAILED_PRECONDITION,"A write batch can no longer be used after commit() has been called.")}}function Oo(n,e){if((n=De(n)).firestore!==e)throw new L(S.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Vu(n){return Pi(n=ct(n,Qt)),new jv(n,(e=>Vi(n,e)))}(function(e,t=!0){(function(i){ks=i})(Ps),ws(new Jn("firestore",((s,{instanceIdentifier:i,options:r})=>{const a=s.getProvider("app").getImmediate(),l=new Qt(new By(s.getProvider("auth-internal")),new $y(a,s.getProvider("app-check-internal")),(function(f,p){if(!Object.prototype.hasOwnProperty.apply(f.options,["projectId"]))throw new L(S.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new pi(f.options.projectId,p)})(a,i),a);return r=Object.assign({useFetchStreams:t},r),l._setSettings(r),l}),"PUBLIC").setMultipleInstances(!0)),Nn(Oc,Vc,e),Nn(Oc,Vc,"esm2017")})();const ni={apiKey:"AIzaSyBBK4mFJd-srMUEqn5U-kHKuNPESBOiNt8",authDomain:"bangplama-insane-person.firebaseapp.com",projectId:"bangplama-insane-person",storageBucket:"bangplama-insane-person.firebasestorage.app",messagingSenderId:"1010588367858",appId:"1:1010588367858:web:52beb86b03efe05640096b"};function zv(){return!!(ni.apiKey&&ni.projectId&&ni.appId&&!ni.apiKey.startsWith("YOUR_"))}const cf=[{seq:1,fullName:"พ.ต.อ.กิตติพันธ์ เสนาอุดร",position:"ผกก.สภ.บางปลาม้า",phone:"0619165298",phoneDisplay:"06 1916 5298",callsign:"ปลาม้า 1",category:"ชั้นสัญญาบัตร",note:""},{seq:2,fullName:"พ.ต.ท.รังสรร ไทยศรี",position:"รอง ผกก.ป.ฯ",phone:"0827871111",phoneDisplay:"08 2787 1111",callsign:"ปลาม้า 2",category:"ชั้นสัญญาบัตร",note:""},{seq:3,fullName:"พ.ต.ท.ณัฐพงศ์ อินสว่าง",position:"รอง ผกก.(สอบสวน)ฯ",phone:"0999664876",phoneDisplay:"09 9966 4876",callsign:"ปลาม้า 3",category:"ชั้นสัญญาบัตร",note:""},{seq:4,fullName:"พ.ต.ท.พีรพงษ์ ตนะทิพย์",position:"รอง ผกก.สส.ฯ",phone:"0857026167",phoneDisplay:"08 5702 6167",callsign:"ปลาม้า 4",category:"ชั้นสัญญาบัตร",note:""},{seq:5,fullName:"พ.ต.ท.ธวัช แก้วดี",position:"สว.อก.ฯ",phone:"0814593982",phoneDisplay:"08 1459 3982",callsign:"ปลาม้า 51",category:"ชั้นสัญญาบัตร",note:""},{seq:6,fullName:"พ.ต.ท.ณรงค์กรณ์ ปาละกะวงศ์ ณ อยุธยา",position:"สว.(สอบสวน)ฯ",phone:"0839033941",phoneDisplay:"08 3903 3941",callsign:"ปลาม้า 31",category:"ชั้นสัญญาบัตร",note:""},{seq:7,fullName:"พ.ต.ต.หญิง ขวัญข้าว อินาวัง",position:"สว.(สอบสวน)ฯ",phone:"0906269824",phoneDisplay:"09 0626 9824",callsign:"ปลาม้า 32",category:"ชั้นสัญญาบัตร",note:""},{seq:8,fullName:"พ.ต.ต.จาตุรนต์ จารุสิริรักษ์",position:"สว.(สอบสวน)ฯ",phone:"0908902199",phoneDisplay:"09 0890 2199",callsign:"ปลาม้า 33",category:"ชั้นสัญญาบัตร",note:""},{seq:9,fullName:"พ.ต.ท.ณัฐวุฒิ มกรเสน",position:"สวป.ฯ",phone:"0658236519",phoneDisplay:"06 5823 6519",callsign:"ปลาม้า 21",category:"ชั้นสัญญาบัตร",note:""},{seq:10,fullName:"พ.ต.ท.ศุภกร สุดอารมย์",position:"สว.สส.ฯ",phone:"0871713939",phoneDisplay:"08 7171 3939",callsign:"ปลาม้า 41",category:"ชั้นสัญญาบัตร",note:""},{seq:11,fullName:"ร.ต.อ.วัชรากร อินทรีย์วงศ์",position:"รอง สวป.ฯ",phone:"0866880553",phoneDisplay:"08 6688 0553",callsign:"ปลาม้า 211",category:"ชั้นสัญญาบัตร",note:"ร้อยเวร20"},{seq:12,fullName:"ร.ต.อ.องอาจ ไชยสุริยงค์",position:"รอง สว.สส.ฯ",phone:"0633491888",phoneDisplay:"06 3349 1888",callsign:"ปลาม้า 411",category:"ชั้นสัญญาบัตร",note:""},{seq:13,fullName:"ร.ต.อ.ฤทธิพงศ์ มะปะเข",position:"รอง สว.(สอบสวน)ฯ",phone:"0914165622",phoneDisplay:"09 1416 5622",callsign:"ปลาม้า 34",category:"ชั้นสัญญาบัตร",note:""},{seq:14,fullName:"ร.ต.อ.ชัยยงค์ เหล่าภักดี",position:"รอง สว.จร.ฯ",phone:"0813842180",phoneDisplay:"08 1384 2180",callsign:"ปลาม้า 611",category:"ชั้นสัญญาบัตร",note:"งาน จร."},{seq:15,fullName:"ร.ต.อ.สมพร ชูประพันธ์",position:"รอง สวป.ฯ",phone:"0970741685",phoneDisplay:"09 7074 1685",callsign:"ปลาม้า 212",category:"ชั้นสัญญาบัตร",note:"งาน อก."},{seq:16,fullName:"ร.ต.อ.หญิง สมาภรณ์ เหมือนปอง",position:"รอง สว.สส.ฯ",phone:"0639788882",phoneDisplay:"06 3978 8882",callsign:"ปลาม้า 412",category:"ชั้นสัญญาบัตร",note:"ช่วย ภ.จว.สพ."},{seq:17,fullName:"ร.ต.อ.อิทธิพล จิโรปการ",position:"รอง สว.(สอบสวน)ฯ",phone:"0962696055",phoneDisplay:"09 6269 6055",callsign:"ปลาม้า 35",category:"ชั้นสัญญาบัตร",note:""},{seq:18,fullName:"ร.ต.ท.เกียรติศักดิ์ เทพเทียน",position:"รอง สว.(สอบสวน)ฯ",phone:"0836524449",phoneDisplay:"08 3652 4449",callsign:"ปลาม้า 36",category:"ชั้นสัญญาบัตร",note:""},{seq:19,fullName:"ร.ต.อ.ผดุงศักดิ์ ศิลปพงษ์",position:"รอง สว.(ป.)ฯ",phone:"0811935673",phoneDisplay:"08 1193 5673",callsign:"ปลาม้า 221",category:"ชั้นสัญญาบัตร",note:"ร้อยเวร 20"},{seq:20,fullName:"ร.ต.อ.ใจ ไชยสิทธิ์",position:"รอง สว.(ป.)ฯ",phone:"0868078194",phoneDisplay:"08 6807 8194",callsign:"ปลาม้า 222",category:"ชั้นสัญญาบัตร",note:"ต.สาลี"},{seq:21,fullName:"ร.ต.ท.ณคร จันทร์เรือง",position:"รอง สว.(ป.)ฯ",phone:"0831429160",phoneDisplay:"08 3142 9160",callsign:"ปลาม้า 223",category:"ชั้นสัญญาบัตร",note:"ต.วัดโบสถ์"},{seq:22,fullName:"ร.ต.ท.สุทัศน์ ทองเอ็ม",position:"รอง สว.(สส.)ฯ",phone:"0892363091",phoneDisplay:"08 9236 3091",callsign:"ปลาม้า 421",category:"ชั้นสัญญาบัตร",note:"ต.จรเข้ใหญ่"},{seq:23,fullName:"ร.ต.ท.ธนชาติ สุขรักษ์",position:"รอง สว.(จร.)ฯ",phone:"0810146628",phoneDisplay:"08 1014 6628",callsign:"ปลาม้า 612",category:"ชั้นสัญญาบัตร",note:"จราจร"},{seq:24,fullName:"ร.ต.ท.ไพทูล ขุมทอง",position:"รอง สว.(ป.)ฯ",phone:"0812935423",phoneDisplay:"08 1293 5423",callsign:"ปลาม้า 224",category:"ชั้นสัญญาบัตร",note:"ต.วังน้ำเย็น"},{seq:25,fullName:"ร.ต.ท.โกวิทย์ สินทรโก",position:"รอง สว.(สส.)ฯ",phone:"0863382388",phoneDisplay:"08 6338 2388",callsign:"ปลาม้า 225",category:"ชั้นสัญญาบัตร",note:"ต.วัดดาว"},{seq:26,fullName:"ร.ต.ท.กำพล งามแพง",position:"รอง สว.(ป.)ฯ",phone:"0871563183",phoneDisplay:"08 7156 3183",callsign:"ปลาม้า 226",category:"ชั้นสัญญาบัตร",note:"ต.ไผ่กองดิน/องครักษ์"},{seq:27,fullName:"ร.ต.ท.ไพรัตน์ แสนพงษ์",position:"รอง สว.(สส.)ฯ",phone:"0817058488",phoneDisplay:"08 1705 8488",callsign:"ปลาม้า 422",category:"ชั้นสัญญาบัตร",note:"สืบสวน"},{seq:28,fullName:"ร.ต.ท.วิลาศ สุมงคล",position:"รอง สว.(ป.)ฯ",phone:"0833171862",phoneDisplay:"08 3317 1862",callsign:"ปลาม้า 310",category:"ชั้นสัญญาบัตร",note:"เดินรายงาน"},{seq:29,fullName:"ร.ต.ท.เสมอ จรันรัก",position:"รอง สว.(ป.)ฯ",phone:"0813985307",phoneDisplay:"08 1398 5307",callsign:"ปลาม้า 01",category:"ชั้นสัญญาบัตร",note:"จนท.วิทยุ"},{seq:30,fullName:"ร.ต.ท.สุชาติ เพ็งรุ่ง",position:"รอง สว.(ป.)ฯ",phone:"0944822123",phoneDisplay:"09 4482 2123",callsign:"ปลาม้า 311",category:"ชั้นสัญญาบัตร",note:"ปจว."},{seq:31,fullName:"ร.ต.ต.สมชาย เชิดโกทา",position:"รอง สว.(ป.)ฯ",phone:"0812673545",phoneDisplay:"08 1267 3545",callsign:"ปลาม้า 227",category:"ชั้นสัญญาบัตร",note:"สิบเวร"},{seq:32,fullName:"ร.ต.ต.พยอม สำเนียงดี",position:"รอง สว.(ป.)ฯ",phone:"0861700165",phoneDisplay:"08 6170 0165",callsign:"ปลาม้า 02",category:"ชั้นสัญญาบัตร",note:"จนท.วิทยุ"},{seq:33,fullName:"ร.ต.ต.สุชาติ อร่ามชัย",position:"รอง สว.(สส.)ฯ",phone:"0918505575",phoneDisplay:"09 1850 5575",callsign:"ปลาม้า 423",category:"ชั้นสัญญาบัตร",note:"สืบสวน"},{seq:34,fullName:"ร.ต.ต.นพพิพัฒน์ พันธุ์เจริญ",position:"รอง สว.(จร.)ฯ",phone:"0867600216",phoneDisplay:"08 6760 0216",callsign:"ปลาม้า 613",category:"ชั้นสัญญาบัตร",note:"จราจร"},{seq:35,fullName:"ว่าที่ ร.ต.ต.บุญโชติ สังข์ทอง",position:"รอง สว.(ป.)ฯ",phone:"0890843264",phoneDisplay:"08 9084 3264",callsign:"ปลาม้า 228",category:"ชั้นสัญญาบัตร",note:"ต.บางใหญ่"},{seq:36,fullName:"ว่าที่ ร.ต.ต.เกียรติศักดิ์ พงษ์เหล็ง",position:"รอง สว.(ป.)ฯ",phone:"0898286017",phoneDisplay:"08 9828 6017",callsign:"ปลาม้า 03",category:"ชั้นสัญญาบัตร",note:"จนท.วิทยุ"},{seq:37,fullName:"ด.ต.ณัฐพล เพชรแอ",position:"ผบ.หมู่(ป.)ฯ",phone:"0852110795",phoneDisplay:"08 5211 0795",callsign:"ปลาม้า 2101",category:"ชั้นประทวน",note:"ต.ตะข่า"},{seq:38,fullName:"ด.ต.อนุรักษ์ เฉยบำรุง",position:"ผบ.หมู่(จร.)ฯ",phone:"0801123447",phoneDisplay:"08 0112 3447",callsign:"ปลาม้า 6101",category:"ชั้นประทวน",note:"จราจร"},{seq:39,fullName:"ด.ต.วิทยา สร้อยทอง",position:"ผบ.หมู่(จร.)ฯ",phone:"0901397997",phoneDisplay:"09 0139 7997",callsign:"ปลาม้า 6102",category:"ชั้นประทวน",note:"จราจร"},{seq:40,fullName:"ด.ต.กิตติ์อธิศ อมรชยานันท์",position:"ผบ.หมู่(สส.)ฯ",phone:"0822491838",phoneDisplay:"08 2249 1838",callsign:"ปลาม้า 4101",category:"ชั้นประทวน",note:"สืบสวน"},{seq:41,fullName:"ด.ต.คณิต งิ้วไธสง",position:"ผบ.หมู่(ป.)ฯ",phone:"0899188928",phoneDisplay:"08 9918 8928",callsign:"ปลาม้า 3101",category:"ชั้นประทวน",note:"เสมียนคดี"},{seq:42,fullName:"ด.ต.สุวิม โฉมงาม",position:"ผบ.หมู่(ป.)ฯ",phone:"0890901261",phoneDisplay:"08 9090 1261",callsign:"ปลาม้า 2102",category:"ชั้นประทวน",note:"ขับรถ ปม.1"},{seq:43,fullName:"ด.ต.ธีรศักดิ์ เพ็ชรสมัย",position:"ผบ.หมู่(ป.)ฯ",phone:"0929155497",phoneDisplay:"09 2915 5497",callsign:"ปลาม้า 2103",category:"ชั้นประทวน",note:"ต.บางปลาม้า"},{seq:44,fullName:"ด.ต.วิทยา ประเสริฐศรี",position:"ผบ.หมู่(สส.)ฯ",phone:"0634454191",phoneDisplay:"06 3445 4191",callsign:"ปลาม้า 4102",category:"ชั้นประทวน",note:"สืบสวน"},{seq:45,fullName:"ด.ต.ธนากร คุณกมุต",position:"ผบ.หมู่(ป.)ฯ",phone:"0877672865",phoneDisplay:"08 7767 2865",callsign:"ปลาม้า 2104",category:"ชั้นประทวน",note:"ต.มะขามล้ม"},{seq:46,fullName:"จ.ส.ต.ศิราวุฒิ ประณิธานวิทยา",position:"ผบ.หมู่(จร.)ฯ",phone:"0997182718",phoneDisplay:"09 9718 2718",callsign:"ปลาม้า 5101",category:"ชั้นประทวน",note:"จนท.การเงิน"},{seq:47,fullName:"จ.ส.ต.สุรศักดิ์ เมิ่งกระโทก",position:"ผบ.หมู่(ป.)ฯ",phone:"0855374036",phoneDisplay:"08 5537 4036",callsign:"ปลาม้า 2105",category:"ชั้นประทวน",note:"ธุรการ ป."},{seq:48,fullName:"จ.ส.ต.ฤทธิเดช คำไพเราะ",position:"ผบ.หมู่(ป.)ฯ",phone:"0875432490",phoneDisplay:"08 7543 2490",callsign:"ปลาม้า 2106",category:"ชั้นประทวน",note:"ช่วย ภ.จว.ฯ"},{seq:49,fullName:"จ.ส.ต.จีระพงศ์ ธรรมศร",position:"ผบ.หมู่(ป.)ฯ",phone:"0626260707",phoneDisplay:"06 2626 0707",callsign:"ปลาม้า 2107",category:"ชั้นประทวน",note:"ต.กฤษณา"},{seq:50,fullName:"จ.ส.ต.ธนภัทร กฤษณชาญดี",position:"ผบ.หมู่(ป.)ฯ",phone:"0970590666",phoneDisplay:"09 7059 0666",callsign:"ปลาม้า 4103",category:"ชั้นประทวน",note:"สืบสวน"},{seq:51,fullName:"จ.ส.ต.เดชาธร ปิยะศรี",position:"ผบ.หมู่(สส.)ฯ",phone:"0941322221",phoneDisplay:"09 4132 2221",callsign:"ปลาม้า 4104",category:"ชั้นประทวน",note:"ธุรการสืบสวน"},{seq:52,fullName:"ส.ต.อ.พชร รุ่งโรจน์",position:"ผบ.หมู่(ผช.พงส.)ฯ",phone:"0830709577",phoneDisplay:"08 3070 9577",callsign:"ปลาม้า 3102",category:"ชั้นประทวน",note:"เสมียนคดี"},{seq:53,fullName:"ส.ต.อ.กฤตพจน์ ภูอาศัย",position:"ผบ.หมู่(ป.)ฯ",phone:"0931859299",phoneDisplay:"09 3185 9299",callsign:"ปลาม้า 2108",category:"ชั้นประทวน",note:"จยย."},{seq:54,fullName:"ส.ต.ท.ศุภกร ศรีสุวรรณ์",position:"ผบ.หมู่(ป.)ฯ",phone:"0621547289",phoneDisplay:"06 2154 7289",callsign:"ปลาม้า 2110",category:"ชั้นประทวน",note:"รถยนต์"},{seq:55,fullName:"ส.ต.ท.สุทธิภัทร ปากวิเศษ",position:"ผบ.หมู่(ป.)ฯ",phone:"0644875062",phoneDisplay:"06 4487 5062",callsign:"ปลาม้า 2111",category:"ชั้นประทวน",note:"ธุรการ ป."},{seq:56,fullName:"ส.ต.ท.ณัฐพงษ์ ผ่องพูน",position:"ผบ.หมู่(ป.)ฯ",phone:"0913364123",phoneDisplay:"09 1336 4123",callsign:"ปลาม้า 2112",category:"ชั้นประทวน",note:"ธุรการจราจร"},{seq:57,fullName:"ส.ต.ท.สุทธิพร เดชบุญ",position:"ผบ.หมู่(ป.)ฯ",phone:"0803838990",phoneDisplay:"08 0383 8990",callsign:"ปลาม้า 2113",category:"ชั้นประทวน",note:"ประชาสัมพันธ์"},{seq:58,fullName:"ส.ต.ท.ปฏิภาณ อ้นขาว",position:"ผบ.หมู่(ป.)ฯ",phone:"0924530299",phoneDisplay:"09 2453 0299",callsign:"ปลาม้า 2114",category:"ชั้นประทวน",note:"สืบสวน"},{seq:59,fullName:"ส.ต.ท.วงศธร แสงเพชร",position:"ผบ.หมู่(ป.)ฯ",phone:"0814239420",phoneDisplay:"08 1423 9420",callsign:"ปลาม้า 2115",category:"ชั้นประทวน",note:"ช่วย ภ.จว.สพ."},{seq:60,fullName:"ส.ต.ท.จักรพงศ์ บริสุทธิ์สุนทร",position:"ผบ.หมู่(ป.)ฯ",phone:"0959365234",phoneDisplay:"09 5936 5234",callsign:"ปลาม้า 6104",category:"ชั้นประทวน",note:"จราจร"},{seq:61,fullName:"ส.ต.ท.ภมรศักดิ์ ขาวแก้ว",position:"ผบ.หมู่(ป.)ฯ",phone:"0936304443",phoneDisplay:"09 3630 4443",callsign:"ปลาม้า 2116",category:"ชั้นประทวน",note:"รถยนต์"},{seq:62,fullName:"ส.ต.ท.วงศ์ปรเมศวร์ วิริยะพงศ์เมธาวี",position:"ผบ.หมู่(ป.)ฯ",phone:"0990102320",phoneDisplay:"09 9010 2320",callsign:"ปลาม้า 2117",category:"ชั้นประทวน",note:"จยย."},{seq:63,fullName:"ส.ต.ท.ทศพล ศรีงาม",position:"ผบ.หมู่(ป.)ฯ",phone:"0929088327",phoneDisplay:"09 2908 8327",callsign:"ปลาม้า 6103",category:"ชั้นประทวน",note:"จราจร"},{seq:64,fullName:"ส.ต.ท.เมฆา หมายงาม",position:"ผบ.หมู่(ผช.พงส.)ฯ",phone:"0876559022",phoneDisplay:"08 7655 9022",callsign:"ปลาม้า 3103",category:"ชั้นประทวน",note:"ปจว."},{seq:65,fullName:"ส.ต.ท.กิตติภูมิ อบทม",position:"ผบ.หมู่(ป.)ฯ",phone:"0641452559",phoneDisplay:"06 4145 2559",callsign:"ปลาม้า 2118",category:"ชั้นประทวน",note:"จยย."},{seq:66,fullName:"ส.ต.ท.รณชัย จันทร์มณี",position:"ผบ.หมู่(ป.)ฯ",phone:"0657091880",phoneDisplay:"06 5709 1880",callsign:"ปลาม้า 2120",category:"ชั้นประทวน",note:"จยย."},{seq:67,fullName:"ส.ต.ท.พัทพล จันทน์เทศ",position:"ผบ.หมู่(ป.)ฯ",phone:"0875592371",phoneDisplay:"08 7559 2371",callsign:"ปลาม้า 2121",category:"ชั้นประทวน",note:"รถยนต์"},{seq:68,fullName:"ส.ต.ท.ศรายุทธ กมุดชาติ",position:"ผบ.หมู่(ผช.พงส.)ฯ",phone:"0958454439",phoneDisplay:"09 5845 4439",callsign:"ปลาม้า 3104",category:"ชั้นประทวน",note:"พลขับ 301"},{seq:69,fullName:"ส.ต.ท.วิชญ์พล พงษ์แขก",position:"ผบ.หมู่(ผช.พงส.)ฯ",phone:"0933509623",phoneDisplay:"09 3350 9623",callsign:"ปลาม้า 3105",category:"ชั้นประทวน",note:"งาน อก."},{seq:70,fullName:"ส.ต.ต.ณัฐวุธ ศรีสุข",position:"ผบ.หมู่(ผช.พงส.)ฯ",phone:"0639399183",phoneDisplay:"06 3939 9183",callsign:"ปลาม้า 6105",category:"ชั้นประทวน",note:"จราจร"},{seq:71,fullName:"ส.ต.ต.อรรถพล บุตรดา",position:"ผบ.หมู่(ผช.พงส.)ฯ",phone:"0631525102",phoneDisplay:"06 3152 5102",callsign:"ปลาม้า 3106",category:"ชั้นประทวน",note:"จนท.พัสดุ"},{seq:72,fullName:"ส.ต.ต.อภิตะวัน พวงพั่วเพชร",position:"ผบ.หมู่(ผช.พงส.)ฯ",phone:"0634164120",phoneDisplay:"06 3416 4120",callsign:"ปลาม้า 3107",category:"ชั้นประทวน",note:"ผช.การเงิน"},{seq:73,fullName:"ส.ต.ต.นุตประวีณ์ ใจกว้าง",position:"ผบ.หมู่(ผช.พงส.)ฯ",phone:"0637153090",phoneDisplay:"06 3715 3090",callsign:"ปลาม้า 3108",category:"ชั้นประทวน",note:""},{seq:74,fullName:"ส.ต.ต.ตติยวัฒน์ คุ้มพันธุ์แย้ม",position:"ผบ.หมู่(ป.)ฯ",phone:"0969644068",phoneDisplay:"09 6964 4068",callsign:"ปลาม้า 2127",category:"ชั้นประทวน",note:""},{seq:75,fullName:"ส.ต.ต.ภาณุเดช พุทธบัวงาม",position:"ผบ.หมู่(ป.)ฯ",phone:"0826716780",phoneDisplay:"08 2671 6780",callsign:"ปลาม้า 2128",category:"ชั้นประทวน",note:""},{seq:76,fullName:"ส.ต.ต.เขมณัฏฐ์ หอมสุวรรณ์",position:"ผบ.หมู่(ป.)ฯ",phone:"0952471588",phoneDisplay:"09 5247 1588",callsign:"ปลาม้า 2130",category:"ชั้นประทวน",note:""},{seq:77,fullName:"ส.ต.ต.ชวัลดนย์ ชาติชัย",position:"ผบ.หมู่(ป.)ฯ",phone:"0842529295",phoneDisplay:"08 4252 9295",callsign:"ปลาม้า 2131",category:"ชั้นประทวน",note:""},{seq:78,fullName:"ส.ต.ต.พิริยพงษ์ กลิ่นหอม",position:"ผบ.หมู่(ป.)ฯ",phone:"0970148395",phoneDisplay:"09 7014 8395",callsign:"ปลาม้า 2132",category:"ชั้นประทวน",note:""},{seq:79,fullName:"ส.ต.ต.วรากร มาลัย",position:"ผบ.หมู่(ป.)ฯ",phone:"0803682268",phoneDisplay:"08 0368 2268",callsign:"ปลาม้า 2133",category:"ชั้นประทวน",note:""},{seq:80,fullName:"ส.ต.ต.พงศ์ภรณ์ ไชยมงคล",position:"ผบ.หมู่(ป.)ฯ",phone:"0994745164",phoneDisplay:"09 9474 5164",callsign:"ปลาม้า 2134",category:"ชั้นประทวน",note:""},{seq:81,fullName:"ส.ต.ต.กิตติพงษ์ มลิวัลย์",position:"ผบ.หมู่ (คฝ.กก.สส.)ฯ",phone:"0951553889",phoneDisplay:"09 5155 3889",callsign:"ปลาม้า 2122",category:"ช่วยราชการ คฝ.",note:"พลขับ 301"},{seq:82,fullName:"ส.ต.ต.ไตรมาศ ครุฑวิลัย",position:"ผบ.หมู่ (คฝ.กก.สส.)ฯ",phone:"0960099287",phoneDisplay:"09 6009 9287",callsign:"ปลาม้า 2123",category:"ช่วยราชการ คฝ.",note:"จยย."},{seq:83,fullName:"ส.ต.ต.ปริญญา เย็นใจ",position:"ผบ.หมู่ (คฝ.กก.สส.)ฯ",phone:"0840489502",phoneDisplay:"08 4048 9502",callsign:"ปลาม้า 2124",category:"ช่วยราชการ คฝ.",note:"สืบสวน"},{seq:84,fullName:"ส.ต.ต.ศิริวัฒน์ คมขำ",position:"ผบ.หมู่ (คฝ.กก.สส.)ฯ",phone:"0957410485",phoneDisplay:"09 5741 0485",callsign:"ปลาม้า 2125",category:"ช่วยราชการ คฝ.",note:"สืบสวน"},{seq:85,fullName:"ส.ต.ต.สรวิชญ์ หิรัญรัตน์",position:"ผบ.หมู่ (คฝ.กก.สส.)ฯ",phone:"0616124269",phoneDisplay:"06 1612 4269",callsign:"ปลาม้า 2126",category:"ช่วยราชการ คฝ.",note:"จยย."}],ua=[{seqNo:1,fullName:"นายเฉลิมชัย อบเชย",nickname:"ทดสอบ",age:"45",diagnosis:"F 1525",diagnosisCode:"F15",nationalId:"3-7204-00063-85-7",nationalIdDigits:"3720400063857",startYearBE:"2564",addressNo:"237/2",moo:"ม.5",subdistrict:"ต.กฤษณา",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:2,fullName:"นายวสันต์ ศรีขาวผ่อง",nickname:"ทดสอบ",age:"21",diagnosis:"F 1528",diagnosisCode:"F15",nationalId:"1-7298-00309-31-6",nationalIdDigits:"1729800309316",startYearBE:"2560",addressNo:"75",moo:"ม.3",subdistrict:"ต.วัดดาว",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:3,fullName:"น.ส.ชโลธร แซ่ซิ้ม",nickname:"มิ้น",age:"23",diagnosis:"F 1550",diagnosisCode:"F15",nationalId:"1-1037-03237-56-0",nationalIdDigits:"1103703237560",startYearBE:"2568",addressNo:"75",moo:"ม.8",subdistrict:"ต.จรเข้ใหญ่",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"เขียว",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:4,fullName:"นายกนก แก้ววิชิต",nickname:"",age:"31",diagnosis:"f 1550",diagnosisCode:"F15",nationalId:"1-7299-00272-90-2",nationalIdDigits:"1729900272902",startYearBE:"2557",addressNo:"38",moo:"ม.5",subdistrict:"ต.บางปลาม้า",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"แดง",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:5,fullName:"นายอดิเรก วงศา",nickname:"",age:"31",diagnosis:"F 1550",diagnosisCode:"F15",nationalId:"1-7204-00137-11-1",nationalIdDigits:"1720400137111",startYearBE:"2568",addressNo:"143/3",moo:"ม.4",subdistrict:"ต.สาลี",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:6,fullName:"นายกฤษณะ โพธิ์เจริญ",nickname:"",age:"36",diagnosis:"F 1550",diagnosisCode:"F15",nationalId:"1-7207-00105-90-7",nationalIdDigits:"1720700105907",startYearBE:"2566",addressNo:"120/1",moo:"ม.5",subdistrict:"ต.บ้านช้าง",district:"อ.สองพี่น้อง",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:7,fullName:"นายฐิติวัฒน์ ศรีสังข์งาม",nickname:"",age:"41",diagnosis:"F 1550",diagnosisCode:"F15",nationalId:"1-7204-00025-67-3",nationalIdDigits:"1720400025673",startYearBE:"",addressNo:"158/1",moo:"ม.2",subdistrict:"ต.บ้านแหลม",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:8,fullName:"นายขวัญฯชัย ปานสุวรรณ",nickname:"",age:"43",diagnosis:"F 1550",diagnosisCode:"F15",nationalId:"3-7208-00543-83-0",nationalIdDigits:"3720800543830",startYearBE:"2568",addressNo:"120/1",moo:"ม.6",subdistrict:"ต.กฤษณา",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:9,fullName:"นายถาวร ภู่ระหงษ์",nickname:"",age:"47",diagnosis:"F 1550",diagnosisCode:"F15",nationalId:"3-7204-00401-76-1",nationalIdDigits:"3720400401761",startYearBE:"2566",addressNo:"173/2",moo:"ม.1",subdistrict:"ต.กฤษณา",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:10,fullName:"นายสมชาย ศรีราปราณ",nickname:"",age:"52",diagnosis:"f 1550",diagnosisCode:"F15",nationalId:"3-7204-00476-57-4",nationalIdDigits:"3720400476574",startYearBE:"2564",addressNo:"219/10",moo:"ม.6",subdistrict:"ต.โคกคราม",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:11,fullName:"นายชนวีร์ โผพ่วงพันธุ์",nickname:"",age:"24",diagnosis:"F 1550",diagnosisCode:"F15",nationalId:"1-7204-01196-90-1",nationalIdDigits:"1720401196901",startYearBE:"2564",addressNo:"21/2",moo:"ม.7",subdistrict:"ต.กฤษณา",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:12,fullName:"นายศราวุฒิ เจริญทรัพย์",nickname:"",age:"26",diagnosis:"F 1550",diagnosisCode:"F15",nationalId:"1-7204-00154-82-1",nationalIdDigits:"1720400154821",startYearBE:"2568",addressNo:"198/3",moo:"ม.7",subdistrict:"ต.บางปลาม้า",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:13,fullName:"นายณรงค์ฤทธิ์ สุภาบุตตรี",nickname:"",age:"31.8",diagnosis:"F 1550",diagnosisCode:"F15",nationalId:"1-7204-00132-51-8",nationalIdDigits:"1720400132518",startYearBE:"2565",addressNo:"48/2",moo:"ม.2",subdistrict:"ต.ตะค่า",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:14,fullName:"นายวันเฉลิม เขียววิราช",nickname:"",age:"38.8",diagnosis:"F 1550",diagnosisCode:"F15",nationalId:"2-7207-00021-21-3",nationalIdDigits:"2720700021213",startYearBE:"2567",addressNo:"59/1",moo:"ม.3",subdistrict:"ต.มะขามล้ม",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"ส้ม",note:"ถูกจับกุมเสพ",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:15,fullName:"นายกิตติพงศ์ สารศรี",nickname:"",age:"38",diagnosis:"F 1550",diagnosisCode:"F15",nationalId:"1-7204-00095-15-9",nationalIdDigits:"1720400095159",startYearBE:"2567",addressNo:"80",moo:"ม.8",subdistrict:"ต.วัดโบสถ์",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:16,fullName:"นายสุธี ช้างเผือก",nickname:"",age:"42.11",diagnosis:"f 1550",diagnosisCode:"F15",nationalId:"3-7204-00491-27-1",nationalIdDigits:"3720400491271",startYearBE:"2565",addressNo:"140",moo:"ม.6",subdistrict:"ต.บางปลาม้า",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:17,fullName:"นายเพชรสมบูรณื พันธุ์ศรี",nickname:"",age:"42",diagnosis:"F 1550",diagnosisCode:"F15",nationalId:"3-7208-00543-83-0",nationalIdDigits:"3720800543830",startYearBE:"2568",addressNo:"181",moo:"ม.4",subdistrict:"ต.บางปลาม้า",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:18,fullName:"นายจีรศักดิ์ สุตตานนท์",nickname:"",age:"45.6",diagnosis:"F 1550",diagnosisCode:"F15",nationalId:"3-7204-00401-29-9",nationalIdDigits:"3720400401299",startYearBE:"2564",addressNo:"78/2",moo:"ม.5",subdistrict:"ต.กฤษณา",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:19,fullName:"นายประสิทธิ์ มณีศรีสันโดด",nickname:"",age:"45",diagnosis:"F 1550",diagnosisCode:"F15",nationalId:"3-7204-00790-52-0",nationalIdDigits:"3720400790520",startYearBE:"2567",addressNo:"6",moo:"ม.8",subdistrict:"ต.ไผ่กองดิน",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"แดง",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:20,fullName:"นายราชันย์ พันธ์จันทร์ดี",nickname:"",age:"25.2",diagnosis:"F 1550",diagnosisCode:"F15",nationalId:"1-7299-00521-66-0",nationalIdDigits:"1729900521660",startYearBE:"2568",addressNo:"78",moo:"ม.4",subdistrict:"ต.มะขามล้ม",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"ส้ม",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:21,fullName:"นายชาตรี หมอยาดี",nickname:"",age:"27.6",diagnosis:"f 1550",diagnosisCode:"F15",nationalId:"1-6706-00178-13-0",nationalIdDigits:"1670600178130",startYearBE:"2565",addressNo:"35/1",moo:"ม.3",subdistrict:"ต.ตะค่า",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:22,fullName:"นายกลย์ภัทร์ จันทร์แท้",nickname:"",age:"33.1",diagnosis:"f 1550",diagnosisCode:"F15",nationalId:"1-7299-00234-19-9",nationalIdDigits:"1729900234199",startYearBE:"2564",addressNo:"28/1",moo:"ม.6",subdistrict:"ต.สาลี",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:23,fullName:"นายเพทาย เขียวอรุณ",nickname:"",age:"33.4",diagnosis:"f 1550",diagnosisCode:"F15",nationalId:"1-7204-00124-06-0",nationalIdDigits:"1720400124060",startYearBE:"2562",addressNo:"72/1",moo:"ม.6",subdistrict:"ต.บางใหญ่",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:24,fullName:"นายสนทยา กล่อมดี",nickname:"",age:"35.7",diagnosis:"F 1550",diagnosisCode:"F15",nationalId:"1-7204-00110-23-9",nationalIdDigits:"1720400110239",startYearBE:"2565",addressNo:"94/1",moo:"ม.6",subdistrict:"ต.บางใหญ่",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:25,fullName:"นายครรชิต วงศ์ขวัญเมือง",nickname:"",age:"39.8",diagnosis:"f 1550",diagnosisCode:"F15",nationalId:"1-7204-00022-01-1",nationalIdDigits:"1720400022011",startYearBE:"2565",addressNo:"37/1",moo:"ม.4",subdistrict:"ต.บางใหญ่",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:26,fullName:"นายถาวร ภู่ระหงษ์",nickname:"",age:"47.6",diagnosis:"f 1550",diagnosisCode:"F15",nationalId:"3-7204-00401-76-1",nationalIdDigits:"3720400401761",startYearBE:"2567",addressNo:"1173/2",moo:"ม.1",subdistrict:"ต.กฤษณา",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:27,fullName:"นายวันชัย เนตรสว่าง",nickname:"",age:"58.3",diagnosis:"f 1550",diagnosisCode:"F15",nationalId:"3-7204-00068-52-2",nationalIdDigits:"3720400068522",startYearBE:"2567",addressNo:"1/1",moo:"ม.2",subdistrict:"ต.กฤษณา",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:28,fullName:"นายศราวุธ โพธิกุล",nickname:"",age:"42",diagnosis:"F 1550/ F 10",diagnosisCode:"F15",nationalId:"3-7204-00388-24-1",nationalIdDigits:"3720400388241",startYearBE:"2565",addressNo:"127",moo:"ม.1",subdistrict:"ต.สาลี",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"แดง",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:29,fullName:"นายศุภากร เกิดรัตน์",nickname:"",age:"21.4",diagnosis:"F 1550/ F 1220",diagnosisCode:"F15",nationalId:"1-1002-01711-37-8",nationalIdDigits:"1100201711378",startYearBE:"2568",addressNo:"102/2",moo:"ม.3",subdistrict:"ต.กฤษณา",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:30,fullName:"พระศักดิ์ชาย หวานจริง",nickname:"",age:"54.4",diagnosis:"F 1550",diagnosisCode:"F15",nationalId:"3-7110-00237-31-0",nationalIdDigits:"3711000237310",startYearBE:"2563",addressNo:"8/1",moo:"ม.4",subdistrict:"ต.องครักษ์",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:31,fullName:"นายเอกชัย พงษ์เทศ",nickname:"",age:"27.2",diagnosis:"F 1550/F 10",diagnosisCode:"F15",nationalId:"1-7299-00460-98-9",nationalIdDigits:"1729900460989",startYearBE:"2565",addressNo:"29/1",moo:"ม.2",subdistrict:"ต.กฤษณา",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:32,fullName:"นายชัยมงคล พุทธศรี",nickname:"",age:"38",diagnosis:"F15",diagnosisCode:"F15",nationalId:"1-7204-00093-88-1",nationalIdDigits:"1720400093881",startYearBE:"2567",addressNo:"94/1",moo:"ม.7",subdistrict:"ต.สาลี",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:33,fullName:"นายปัญญา ตาลน้อย",nickname:"",age:"45.1",diagnosis:"F15 F 10",diagnosisCode:"F15",nationalId:"3-7204-00421-92-3",nationalIdDigits:"3720400421923",startYearBE:"2560",addressNo:"83",moo:"ม.2",subdistrict:"ต.ไผ่กองดิน",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:34,fullName:"นายอนันท์ ปานอุทัย",nickname:"",age:"40",diagnosis:"F1520",diagnosisCode:"F15",nationalId:"1-7204-00031-97-5",nationalIdDigits:"1720400031975",startYearBE:"2566",addressNo:"207/3",moo:"ม.9",subdistrict:"ต.ตะค่า",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:35,fullName:"นายสำรวย แก้ววิชิต",nickname:"",age:"51.9",diagnosis:"F1520",diagnosisCode:"F15",nationalId:"3-7204-00379-57-9",nationalIdDigits:"3720400379579",startYearBE:"2565",addressNo:"110",moo:"ม.6",subdistrict:"ต.บางปลาม้า",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:36,fullName:"นายเริงชัย เมืองนก",nickname:"",age:"34.8",diagnosis:"f1520",diagnosisCode:"F15",nationalId:"1-7299-00180-71-4",nationalIdDigits:"1729900180714",startYearBE:"2563",addressNo:"59",moo:"ม.5",subdistrict:"ต.มะขามล้ม",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"ส้ม",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:37,fullName:"นายวิชาญ เนียมหอม",nickname:"",age:"45.11",diagnosis:"f1520",diagnosisCode:"F15",nationalId:"3-7204-00713-68-1",nationalIdDigits:"3720400713681",startYearBE:"2560",addressNo:"262",moo:"ม.2",subdistrict:"ต.สาลี",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:38,fullName:"นายเทอดศักดิ์ พลายยงค์",nickname:"",age:"51.5",diagnosis:"F1520",diagnosisCode:"F15",nationalId:"3-7204-00313-69-1",nationalIdDigits:"3720400313691",startYearBE:"2567",addressNo:"98",moo:"ม.3",subdistrict:"ต.วัดดาว",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"เสียชีวิต",legacyPhotoRef:"",isDeceased:!0,isIncarcerated:!1,isOutsideArea:!1},{seqNo:39,fullName:"นายสุทธิชัย นุ่มพันธุ์",nickname:"",age:"54.09",diagnosis:"f1520",diagnosisCode:"F15",nationalId:"3-7204-00611-41-2",nationalIdDigits:"3720400611412",startYearBE:"",addressNo:"64",moo:"ม.10",subdistrict:"ต.มะขามล้ม",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"ส้ม",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:40,fullName:"นายสุธิเดช แตงกํ่า",nickname:"",age:"22.4",diagnosis:"F1550",diagnosisCode:"F15",nationalId:"1-7299-00611-31-6",nationalIdDigits:"1729900611316",startYearBE:"2565",addressNo:"194",moo:"ม.1",subdistrict:"ต.บางปลาม้า",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:41,fullName:"นายเอื้ออังกูร ธนาศักดิ์สิงห์",nickname:"",age:"29.6",diagnosis:"F1550",diagnosisCode:"F15",nationalId:"1-7299-00365-43-9",nationalIdDigits:"1729900365439",startYearBE:"2564",addressNo:"109",moo:"ม.2",subdistrict:"ต.โคกคราม",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:42,fullName:"นายจงเจตต์ พันธ์ศรี",nickname:"",age:"31",diagnosis:"F1550",diagnosisCode:"F15",nationalId:"1-1031-00235-35-2",nationalIdDigits:"1103100235352",startYearBE:"2565",addressNo:"61",moo:"ม.2",subdistrict:"ต.บางปลาม้า",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:43,fullName:"น.ส.ชุดามาส อุตมะสอน",nickname:"",age:"33.7",diagnosis:"f1550",diagnosisCode:"F15",nationalId:"1-7299-00214-59-7",nationalIdDigits:"1729900214597",startYearBE:"2564",addressNo:"130",moo:"ม.5",subdistrict:"ต.โคกคราม",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:44,fullName:"นายชาญณรงค์ ศรีจันทร์",nickname:"",age:"36",diagnosis:"F1550",diagnosisCode:"F15",nationalId:"1-7204-00089-51-5",nationalIdDigits:"1720400089515",startYearBE:"2563",addressNo:"212/2",moo:"ม.6",subdistrict:"ต.โคกคราม",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:45,fullName:"นายไกรสร ทองบุดดี",nickname:"",age:"37.7",diagnosis:"F1550",diagnosisCode:"F15",nationalId:"1-7299-00093-34-0",nationalIdDigits:"1729900093340",startYearBE:"2565",addressNo:"65",moo:"ม.10",subdistrict:"ต.บางปลาม้า",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:46,fullName:"นายศักดิ์สิทธิ์ ปั้นเหน่งเพชร",nickname:"",age:"37.7",diagnosis:"F1550",diagnosisCode:"F15",nationalId:"1-7204-00096-16-3",nationalIdDigits:"1720400096163",startYearBE:"2565",addressNo:"47",moo:"ม.4",subdistrict:"ต.กฤษณา",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:47,fullName:"นายสุพัตรา เงินเรืองโรจน์",nickname:"",age:"38.5",diagnosis:"F1550",diagnosisCode:"F15",nationalId:"1-7204-00089-79-5",nationalIdDigits:"1720400089795",startYearBE:"2565",addressNo:"149",moo:"ม.3",subdistrict:"ต.บางปลาม้า",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:48,fullName:"นายธานินทร์ ทองบุดดี",nickname:"",age:"41.11",diagnosis:"f1550",diagnosisCode:"F15",nationalId:"3-7204-00603-19-3",nationalIdDigits:"3720400603193",startYearBE:"2567",addressNo:"65",moo:"ม.10",subdistrict:"ต.บางปลาม้า",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:49,fullName:"กรพัส สาลีผล",nickname:"",age:"42.8",diagnosis:"F1550",diagnosisCode:"F15",nationalId:"3-7204-00824-25-4",nationalIdDigits:"3720400824254",startYearBE:"2568",addressNo:"22",moo:"ม.7",subdistrict:"ต.บางใหญ่",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:50,fullName:"นายสมัย พันสุข",nickname:"",age:"43.1",diagnosis:"f1550",diagnosisCode:"F15",nationalId:"3-7109-00405-77-3",nationalIdDigits:"3710900405773",startYearBE:"",addressNo:"78/2",moo:"ม.5",subdistrict:"ต.บางใหญ่",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:51,fullName:"นายปรีชา เกิดศิริ",nickname:"",age:"47.4",diagnosis:"F1550",diagnosisCode:"F15",nationalId:"3-7204-00123-61-2",nationalIdDigits:"3720400123612",startYearBE:"2567",addressNo:"93/1",moo:"ม.",subdistrict:"ต.โคกคราม",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:52,fullName:"นายคสูต โพธิ์มณี",nickname:"เน๊ะ",age:"48",diagnosis:"F1550",diagnosisCode:"F15",nationalId:"3-7209-00963-86-5",nationalIdDigits:"3720900963865",startYearBE:"2566",addressNo:"12",moo:"ม.5",subdistrict:"ต.มะขามล้ม",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:53,fullName:"นายบรรหาร พิญญกิจ",nickname:"",age:"23.4",diagnosis:"f1550",diagnosisCode:"F15",nationalId:"1-7204-01201-89-1",nationalIdDigits:"1720401201891",startYearBE:"2565",addressNo:"148",moo:"ม.6",subdistrict:"ต.ไผ่กองดิน",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:54,fullName:"นายจิรายุส บุญรีย์",nickname:"",age:"26.10",diagnosis:"f1550",diagnosisCode:"F15",nationalId:"1-1020-02987-02-2",nationalIdDigits:"1102002987022",startYearBE:"2561",addressNo:"96/3",moo:"ม.2",subdistrict:"ต.สาลี",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:55,fullName:"นายสถาพร พึ่งผลิ",nickname:"",age:"28.6",diagnosis:"f1550",diagnosisCode:"F15",nationalId:"1-7204-00146-04-7",nationalIdDigits:"1720400146047",startYearBE:"2563",addressNo:"333",moo:"ม.3",subdistrict:"ต.องครักษ์",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:56,fullName:"นายธนวัฒน์ ดวงสังข์",nickname:"",age:"28",diagnosis:"F1550",diagnosisCode:"F15",nationalId:"1-7205-00115-40-2",nationalIdDigits:"1720500115402",startYearBE:"2565",addressNo:"115",moo:"ม.3",subdistrict:"ต.กฤษณา",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:57,fullName:"นายภมร โพธิ์ศรี",nickname:"",age:"30",diagnosis:"f1550",diagnosisCode:"F15",nationalId:"1-7204-00137-96-0",nationalIdDigits:"1720400137960",startYearBE:"2565",addressNo:"149/2",moo:"ม.4",subdistrict:"ต.องครักษ์",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"แดง",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:58,fullName:"นายจิรนันต์ ครุฑทอง",nickname:"",age:"31.11",diagnosis:"F1550",diagnosisCode:"F15",nationalId:"1-7204-00086-58-3",nationalIdDigits:"1720400086583",startYearBE:"2565",addressNo:"115",moo:"ม.3",subdistrict:"ต.กฤษณา",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:59,fullName:"นายยงยุทธ โพธิ์ไพจิตร",nickname:"",age:"31.3",diagnosis:"F1550",diagnosisCode:"F15",nationalId:"1-7399-00476-69-9",nationalIdDigits:"1739900476699",startYearBE:"2563",addressNo:"18/2",moo:"ม.2",subdistrict:"ต.วัดดาว",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:60,fullName:"นายมานพ ศรีภักดี",nickname:"",age:"31.4",diagnosis:"f1550",diagnosisCode:"F15",nationalId:"1-7299-00297-51-4",nationalIdDigits:"1729900297514",startYearBE:"2563",addressNo:"215/2",moo:"ม.4",subdistrict:"ต.สาลี",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:61,fullName:"นายพัชราภา พงษ์สวัสดิ์",nickname:"",age:"32.10",diagnosis:"f1550",diagnosisCode:"F15",nationalId:"1-8101-00185-43-7",nationalIdDigits:"1810100185437",startYearBE:"2564",addressNo:"101/1",moo:"ม.6",subdistrict:"ต.ไผ่กองดิน",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:62,fullName:"นายธเนศ พันธุ์ชัย",nickname:"",age:"32.9",diagnosis:"f1550",diagnosisCode:"F15",nationalId:"1-7299-00246-54-5",nationalIdDigits:"1729900246545",startYearBE:"",addressNo:"10",moo:"ม.2",subdistrict:"ต.มะขามล้ม",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"ส้ม",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:63,fullName:"นางสาวจารุวรรณ ตรีรัตน์",nickname:"",age:"32",diagnosis:"F1550",diagnosisCode:"F15",nationalId:"1-7204-00122-70-9",nationalIdDigits:"1720400122709",startYearBE:"2567",addressNo:"92/3",moo:"ม.2",subdistrict:"ต.วัดดาว",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:64,fullName:"นายมารุต นิลเผือก",nickname:"",age:"33.1",diagnosis:"F1550",diagnosisCode:"F15",nationalId:"1-7204-00124-38-8",nationalIdDigits:"1720400124388",startYearBE:"2568",addressNo:"2",moo:"ม.3",subdistrict:"ต.สาลี",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"ส้ม",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:65,fullName:"น.ส.กนกวรรณ นามมาแสง",nickname:"",age:"33.3",diagnosis:"f1550",diagnosisCode:"F15",nationalId:"1-7204-00124-62-1",nationalIdDigits:"1720400124621",startYearBE:"2565",addressNo:"210",moo:"ม.5",subdistrict:"ต.กฤษณา",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:66,fullName:"นายสราวุฒิ บุญศรี",nickname:"",age:"39",diagnosis:"",diagnosisCode:"",nationalId:"1-7204-00089-42-6",nationalIdDigits:"1720400089426",startYearBE:"2569",addressNo:"171/1",moo:"ม.1",subdistrict:"ต.บ้านแหลม",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"แดง",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:67,fullName:"นายพิเชฐ ชัยสุวรรณดุสิต",nickname:"",age:"34.5",diagnosis:"f1550",diagnosisCode:"F15",nationalId:"1-7302-00166-23-1",nationalIdDigits:"1730200166231",startYearBE:"2563",addressNo:"116/2",moo:"ม.1",subdistrict:"ต.วัดโบสถ์",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"ส้ม",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:68,fullName:"นายพิศิษฎ์ แก้วจินดา",nickname:"",age:"34.5",diagnosis:"f1550",diagnosisCode:"F15",nationalId:"1-7209-00149-48-7",nationalIdDigits:"1720900149487",startYearBE:"2567",addressNo:"46/1",moo:"ม.7",subdistrict:"ต.วัดดาว",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:69,fullName:"น.ส.พรสวรรค์ คงคาหลวง",nickname:"",age:"34.8",diagnosis:"f1550",diagnosisCode:"F15",nationalId:"1-7204-00116-05-9",nationalIdDigits:"1720400116059",startYearBE:"2563",addressNo:"172/3",moo:"ม.6",subdistrict:"ต.โคกคราม",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:70,fullName:"นายพิภัทรพงษ์ คำเสียงใส",nickname:"",age:"35.2",diagnosis:"f1550",diagnosisCode:"F15",nationalId:"1-7204-00112-91-6",nationalIdDigits:"1720400112916",startYearBE:"2563",addressNo:"116",moo:"ม.1",subdistrict:"ต.บ้านแหลม",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:71,fullName:"นายฉัตรชัย วงษ์ประเสริฐ",nickname:"",age:"35.4",diagnosis:"f1550",diagnosisCode:"F15",nationalId:"1-7302-00144-88-1",nationalIdDigits:"1730200144881",startYearBE:"2566",addressNo:"16",moo:"ม.2",subdistrict:"ต.มะขามล้ม",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:72,fullName:"นายธนวัฒน์ จันทร์มา",nickname:"",age:"36.3",diagnosis:"f1550",diagnosisCode:"F15",nationalId:"1-7204-00105-76-6",nationalIdDigits:"1720400105766",startYearBE:"2560",addressNo:"123/1",moo:"ม.3",subdistrict:"ต.ไผ่กองดิน",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:73,fullName:"นายเอกรินทร์ เหมือนทิพย์",nickname:"",age:"36.4",diagnosis:"f1550",diagnosisCode:"F15",nationalId:"1-7204-00105-05-7",nationalIdDigits:"1720400105057",startYearBE:"2560",addressNo:"68/4",moo:"ม.8",subdistrict:"ต.ไผ่กองดิน",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:74,fullName:"นายอลงกรณ์ รูปสวยดี",nickname:"กาน",age:"36",diagnosis:"F1550",diagnosisCode:"F15",nationalId:"1-6098-00076-88-6",nationalIdDigits:"1609800076886",startYearBE:"2564",addressNo:"33",moo:"ม.1",subdistrict:"ต.โคกคราม",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"เขียว",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:75,fullName:"นายสรณรงค์ คุ้มเขตต์",nickname:"",age:"39.3",diagnosis:"f1550",diagnosisCode:"F15",nationalId:"1-7204-00082-88-0",nationalIdDigits:"1720400082880",startYearBE:"2560",addressNo:"90",moo:"ม.5",subdistrict:"ต.สาลี",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:76,fullName:"นายสราวุฒิ ดำขำ",nickname:"",age:"39.8",diagnosis:"f1550",diagnosisCode:"F15",nationalId:"1-7209-00044-85-5",nationalIdDigits:"1720900044855",startYearBE:"2563",addressNo:"20/1",moo:"ม.3",subdistrict:"ต.จรเข้ใหญ่",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:77,fullName:"นายนเรนทร์ฤทธิ์ แก้วเจริญ",nickname:"",age:"39.9",diagnosis:"f1550",diagnosisCode:"F15",nationalId:"1-7299-00034-72-6",nationalIdDigits:"1729900034726",startYearBE:"2565",addressNo:"62/4",moo:"ม.2",subdistrict:"ต.กฤษณา",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:78,fullName:"นายหทัยกิจ แซ่ตั้ง",nickname:"",age:"41.8",diagnosis:"f1550",diagnosisCode:"F15",nationalId:"1-1020-00074-90-9",nationalIdDigits:"1102000074909",startYearBE:"2561",addressNo:"18/1",moo:"ม.4",subdistrict:"ต.สาลี",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:79,fullName:"นายธนกร เพ็ชรว่าว",nickname:"",age:"43",diagnosis:"F1550",diagnosisCode:"F15",nationalId:"3-7205-00209-25-0",nationalIdDigits:"3720500209250",startYearBE:"2563",addressNo:"180/3",moo:"ม.1",subdistrict:"ต.องครักษ์",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:80,fullName:"นายชัยรัตน์ วงศ์พันธุ์",nickname:"",age:"45.8",diagnosis:"f1550",diagnosisCode:"F15",nationalId:"3-7204-00610-74-2",nationalIdDigits:"3720400610742",startYearBE:"2561",addressNo:"48",moo:"ม.10",subdistrict:"ต.มะขามล้ม",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:81,fullName:"นายเฉลิม อารีชม",nickname:"",age:"46.10",diagnosis:"f1550",diagnosisCode:"F15",nationalId:"3-7207-00229-79-3",nationalIdDigits:"3720700229793",startYearBE:"2566",addressNo:"42",moo:"ม.4",subdistrict:"ต.บ้านช้าง",district:"อ.สองพี่น้อง",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:82,fullName:"นายธวัชชัย แก้วกระจ่าง",nickname:"",age:"46",diagnosis:"f1550",diagnosisCode:"F15",nationalId:"3-7204-00784-32-5",nationalIdDigits:"3720400784325",startYearBE:"2564",addressNo:"115",moo:"ม.6",subdistrict:"ต.ไผ่กองดิน",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"แดง",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:83,fullName:"นายยงยุทธ นาคจังหวัด",nickname:"",age:"46.8",diagnosis:"f1550",diagnosisCode:"F15",nationalId:"3-7204-00393-66-1",nationalIdDigits:"3720400393661",startYearBE:"2566",addressNo:"241",moo:"ม.1",subdistrict:"ต.สาลี",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:84,fullName:"นายไกรศร งามขำ",nickname:"",age:"48.4",diagnosis:"f1550",diagnosisCode:"F15",nationalId:"5-7207-00088-64-9",nationalIdDigits:"5720700088649",startYearBE:"2560",addressNo:"1/2",moo:"ม.2",subdistrict:"ต.วัดโบสถ์",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:85,fullName:"นายมนตรี บุญเขตต์",nickname:"ตรี",age:"48.5",diagnosis:"f1550",diagnosisCode:"F15",nationalId:"3-7204-00584-21-1",nationalIdDigits:"3720400584211",startYearBE:"2562",addressNo:"46",moo:"ม.5",subdistrict:"ต.จรเข้ใหญ่",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"เขียว",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:86,fullName:"นายกิตตินันท์ วันทะนัง",nickname:"ก๊อฟ",age:"49",diagnosis:"f1550",diagnosisCode:"F15",nationalId:"3-7204-00069-39-1",nationalIdDigits:"3720400069391",startYearBE:"2560",addressNo:"14/1",moo:"ม.2",subdistrict:"ต.กฤษณา",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"แดง",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:87,fullName:"นายพีระกานต์ แจ่มจันทร์หาญ",nickname:"",age:"49.4",diagnosis:"f1550",diagnosisCode:"F15",nationalId:"3-7204-00533-81-1",nationalIdDigits:"3720400533811",startYearBE:"2565",addressNo:"162/1",moo:"ม.2",subdistrict:"ต.บ้านแหลม",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:88,fullName:"นายเกรียงศักดิ์ วัฒนชัยนันท์",nickname:"",age:"56",diagnosis:"f1550",diagnosisCode:"F15",nationalId:"3-1006-00974-63-8",nationalIdDigits:"3100600974638",startYearBE:"2560",addressNo:"106",moo:"ม.6",subdistrict:"ต.มะขามล้ม",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"ออกนอกพื้นที่",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!0},{seqNo:89,fullName:"นายธีรวัฒน์ โพธิ์ไพจิตร",nickname:"",age:"",diagnosis:"F1550",diagnosisCode:"F15",nationalId:"1-1020-00969-05-1",nationalIdDigits:"1102000969051",startYearBE:"2565",addressNo:"179/1",moo:"ม.4",subdistrict:"ต.บางปลาม้า",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:90,fullName:"นายรัตนาพร เอี่ยมสอาด",nickname:"เบียร์",age:"",diagnosis:"f1550",diagnosisCode:"F15",nationalId:"1-7204-00139-97-1",nationalIdDigits:"1720400139971",startYearBE:"2560",addressNo:"176/4",moo:"ม.1",subdistrict:"ต.องครักษ์",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"แดง",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:91,fullName:"นายสมชาย เกิดแก้ว",nickname:"เหยิน",age:"34.1",diagnosis:"f1550",diagnosisCode:"F15",nationalId:"1-1599-00158-90-1",nationalIdDigits:"1159900158901",startYearBE:"2560",addressNo:"48/2",moo:"ม.5",subdistrict:"ต.จรเข้ใหญ่",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"เขียว",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:92,fullName:"นายสุรชัย บุญช่วย",nickname:"ชัย",age:"28",diagnosis:"F1550",diagnosisCode:"F15",nationalId:"1-7204-00143-33-1",nationalIdDigits:"1720400143331",startYearBE:"2568",addressNo:"32/1",moo:"ม.4",subdistrict:"ต.โคกคราม",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"เขียว",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:93,fullName:"น.ส.สมนึก พรบำรุง",nickname:"",age:"42.6",diagnosis:"F1550/...",diagnosisCode:"F15",nationalId:"3-1412-00176-22-1",nationalIdDigits:"3141200176221",startYearBE:"2563",addressNo:"60/1",moo:"ม.2",subdistrict:"ต.ไผ่กองดิน",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:94,fullName:"นายณรหรรถ พันธุ์ขะวงศ์",nickname:"",age:"28",diagnosis:"f1550/F 20",diagnosisCode:"F15",nationalId:"1-7299-00414-62-6",nationalIdDigits:"1729900414626",startYearBE:"2561",addressNo:"66/1",moo:"ม.6",subdistrict:"ต.มะขามล้ม",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:95,fullName:"นายพรศักดิ์ กิจเทวี",nickname:"",age:"36.6",diagnosis:"f1550",diagnosisCode:"F15",nationalId:"1-7299-00121-73-4",nationalIdDigits:"1729900121734",startYearBE:"2560",addressNo:"178",moo:"ม.2",subdistrict:"ต.ไผ่กองดิน",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:96,fullName:"นายสงกรานต์ เจริญผล",nickname:"",age:"45.6",diagnosis:"F1550/F10",diagnosisCode:"F15",nationalId:"3-7204-00789-00-9",nationalIdDigits:"3720400789009",startYearBE:"2560",addressNo:"147",moo:"ม.8",subdistrict:"ต.ไผ่กองดิน",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:97,fullName:"นายชินรัตน์ โพธิ์ไพจิตร",nickname:"",age:"33",diagnosis:"F15",diagnosisCode:"F15",nationalId:"2-8401-00025-35-7",nationalIdDigits:"2840100025357",startYearBE:"2560",addressNo:"189",moo:"ม.5",subdistrict:"ต.วัดดาว",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:98,fullName:"นายมารุต สมบูรณ์พูลสวัสดิ์",nickname:"",age:"",diagnosis:"F15",diagnosisCode:"F15",nationalId:"1-7204-00085-55-2",nationalIdDigits:"1720400085552",startYearBE:"",addressNo:"84",moo:"ม.1",subdistrict:"ต.องครักษ์",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"แดง",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:99,fullName:"นายนเรศ มั่งบุญชัง",nickname:"ต๋อม",age:"33",diagnosis:"F15",diagnosisCode:"F15",nationalId:"3-7204-00467-48-6",nationalIdDigits:"3720400467486",startYearBE:"",addressNo:"294",moo:"ม.5",subdistrict:"ต.โคกคราม",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"ส้ม",note:"โดนจำคุก",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!0,isOutsideArea:!1},{seqNo:100,fullName:"นายสุวรรณ นะกองดี",nickname:"",age:"35",diagnosis:"F15",diagnosisCode:"F15",nationalId:"1-7204-00118-83-3",nationalIdDigits:"1720400118833",startYearBE:"",addressNo:"139/1",moo:"ม.6",subdistrict:"ต.กฤษณา",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"แดง",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:101,fullName:"นายสุวภัทร วัชโรสุริโย",nickname:"",age:"46",diagnosis:"",diagnosisCode:"",nationalId:"3-7204-00234-59-7",nationalIdDigits:"3720400234597",startYearBE:"",addressNo:"68",moo:"ม.1",subdistrict:"ต.มะขามล้ม",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:102,fullName:"นายถาวร ภู่ระหงษ์",nickname:"",age:"47",diagnosis:"",diagnosisCode:"",nationalId:"3-7204-00401-76-1",nationalIdDigits:"3720400401761",startYearBE:"2568",addressNo:"173/2",moo:"ม.1",subdistrict:"ต.กฤษณา",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:103,fullName:"นายอาณัติ อุ่นเมือง",nickname:"",age:"38",diagnosis:"",diagnosisCode:"",nationalId:"1-7299-00079-26-6",nationalIdDigits:"1729900079266",startYearBE:"2568",addressNo:"69/1",moo:"ม.4",subdistrict:"ต.บ้านแหลม",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:104,fullName:"นายชลอ อักกุลดี",nickname:"",age:"78",diagnosis:"",diagnosisCode:"",nationalId:"3-7204-00194-69-2",nationalIdDigits:"3720400194692",startYearBE:"2568",addressNo:"7",moo:"ม.8",subdistrict:"ต.ตะค่า",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:105,fullName:"นายสมศักดิ์ กลิ่นสาตร์",nickname:"",age:"41",diagnosis:"",diagnosisCode:"",nationalId:"1-7299-00007-38-9",nationalIdDigits:"1729900007389",startYearBE:"2568",addressNo:"292",moo:"ม.4",subdistrict:"ต.สระแก้ว",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:106,fullName:"น.ส.สุกัญญา เสียงดัง",nickname:"",age:"28",diagnosis:"",diagnosisCode:"",nationalId:"1-7299-00382-40-6",nationalIdDigits:"1729900382406",startYearBE:"2568",addressNo:"162",moo:"ม.10",subdistrict:"ต.วัดดาว",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:107,fullName:"น.ส.ศิริวรรณ อิสสอาด",nickname:"",age:"36",diagnosis:"",diagnosisCode:"",nationalId:"1-1022-00065-22-9",nationalIdDigits:"1102200065229",startYearBE:"2568",addressNo:"62",moo:"ม.4",subdistrict:"ต.บางปลาม้า",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:108,fullName:"นายธนพัฒน์ คล้ายสุบรรณ",nickname:"",age:"24",diagnosis:"",diagnosisCode:"",nationalId:"1-1015-01100-10-3",nationalIdDigits:"1101501100103",startYearBE:"2568",addressNo:"94",moo:"ม.5",subdistrict:"ต.กฤษณา",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:109,fullName:"นายธีรพงศ์ พรหม",nickname:"",age:"50",diagnosis:"",diagnosisCode:"",nationalId:"1-7299-00059-73-7",nationalIdDigits:"1729900059737",startYearBE:"2568",addressNo:"189/1",moo:"ม.3",subdistrict:"ต.บ้านแหลม",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:110,fullName:"นายภูมิศิลป์ อินทรขันตี",nickname:"ภูมิ",age:"22",diagnosis:"",diagnosisCode:"",nationalId:"1-7299-00652-97-7",nationalIdDigits:"1729900652977",startYearBE:"2568",addressNo:"172",moo:"ม.3",subdistrict:"ต.โคกคราม",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"เขียว",note:"ออทิสติก, สมาธิสั้น",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:111,fullName:"นายอาธิป พวงแก้ว",nickname:"หนึ่ง",age:"45",diagnosis:"",diagnosisCode:"",nationalId:"3-7204-00335-50-4",nationalIdDigits:"3720400335504",startYearBE:"2567",addressNo:"278/10",moo:"ม.5",subdistrict:"ต.โคกคราม",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"เขียว",note:"ผู้ป่วย รักษา เรื่องสุรา",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:112,fullName:"นายบรรเจิด แก้วปานกัน",nickname:"เจิด",age:"44",diagnosis:"",diagnosisCode:"",nationalId:"3-7204-00563-93-1",nationalIdDigits:"3720400563931",startYearBE:"2567",addressNo:"95/1",moo:"ม.11",subdistrict:"ต.โคกคราม",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"ส้ม",note:"รับการบำบัดรักษาอยู่ ที่ จ.นครศรีฯ",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:113,fullName:"นายนิรันดร์ หนูใจหาญ",nickname:"",age:"25",diagnosis:"",diagnosisCode:"",nationalId:"1-7204-00196-49-8",nationalIdDigits:"1720400196498",startYearBE:"2569",addressNo:"187",moo:"ม.4",subdistrict:"ต.บางปลาม้า",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:114,fullName:"นายธีระวิทย์ ทองอยู่",nickname:"",age:"33",diagnosis:"",diagnosisCode:"",nationalId:"1-7299-00219-54-8",nationalIdDigits:"1729900219548",startYearBE:"2568",addressNo:"60/2",moo:"ม.8",subdistrict:"ต.บางปลาม้า",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:115,fullName:"นายนิรุจน์ ขำโสภา",nickname:"",age:"37",diagnosis:"",diagnosisCode:"",nationalId:"1-7204-00088-48-9",nationalIdDigits:"1720400088489",startYearBE:"2567",addressNo:"285/3",moo:"ม.5",subdistrict:"ต.บางปลาม้า",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:116,fullName:"นางจันทร์เพ็ญ จอมคำสิงห์",nickname:"",age:"55",diagnosis:"",diagnosisCode:"",nationalId:"3-7204-00329-31-8",nationalIdDigits:"3720400329318",startYearBE:"2568",addressNo:"10",moo:"ม.6",subdistrict:"ต.ตะค่า",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:117,fullName:"นายศักดิ์วุฒิ อาภรณ์รัตน์",nickname:"",age:"49",diagnosis:"",diagnosisCode:"",nationalId:"3-7204-00780-41-9",nationalIdDigits:"3720400780419",startYearBE:"2568",addressNo:"171",moo:"ม.3",subdistrict:"ต.บางใหญ่",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:118,fullName:"นายอดิศร ทุมทา",nickname:"",age:"37",diagnosis:"",diagnosisCode:"",nationalId:"1-6703-00147-30-1",nationalIdDigits:"1670300147301",startYearBE:"2568",addressNo:"139",moo:"ม.5",subdistrict:"ต.บางใหญ่",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:119,fullName:"นายสำเริง พรมปัจจะเวก",nickname:"",age:"53",diagnosis:"",diagnosisCode:"",nationalId:"3-7204-00821-23-9",nationalIdDigits:"3720400821239",startYearBE:"2568",addressNo:"90",moo:"ม.4",subdistrict:"ต.บางใหญ่",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:120,fullName:"นายวินัย ธัญญาผล",nickname:"",age:"48",diagnosis:"",diagnosisCode:"",nationalId:"3-7204-00068-02-6",nationalIdDigits:"3720400068026",startYearBE:"2568",addressNo:"20/1",moo:"ม.2",subdistrict:"ต.บางใหญ่",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:121,fullName:"นายนพดล ติรณพันธ์",nickname:"",age:"33",diagnosis:"",diagnosisCode:"",nationalId:"1-7204-00121-21-4",nationalIdDigits:"1720400121214",startYearBE:"2568",addressNo:"81",moo:"ม.7",subdistrict:"ต.สาลี",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:122,fullName:"นายสถาพล กรัดกระยาง",nickname:"",age:"34",diagnosis:"",diagnosisCode:"",nationalId:"1-7299-00151-45-5",nationalIdDigits:"1729900151455",startYearBE:"2567",addressNo:"274/4",moo:"ม.2",subdistrict:"ต.สาลี",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:123,fullName:"นายพะเยาว์ กุมภัณฑ์",nickname:"",age:"53",diagnosis:"",diagnosisCode:"",nationalId:"3-7204-00715-28-5",nationalIdDigits:"3720400715285",startYearBE:"2567",addressNo:"293/1",moo:"ม.8",subdistrict:"ต.สาลี",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:124,fullName:"นายวศิน ใจพราหมณ์",nickname:"",age:"25",diagnosis:"",diagnosisCode:"",nationalId:"2-7299-00029-43-7",nationalIdDigits:"2729900029437",startYearBE:"2569",addressNo:"191",moo:"ม.4",subdistrict:"ต.ไผ่กองดิน",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:125,fullName:"นายกฤษฎา ดนตรีพงษ์",nickname:"",age:"29",diagnosis:"",diagnosisCode:"",nationalId:"1-7204-00148-98-8",nationalIdDigits:"1720400148988",startYearBE:"2569",addressNo:"162/2",moo:"ม.2",subdistrict:"ต.ไผ่กองดิน",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:126,fullName:"นายชัยพล สุภานิชิ",nickname:"",age:"31",diagnosis:"",diagnosisCode:"",nationalId:"1-7204-00130-40-0",nationalIdDigits:"1720400130400",startYearBE:"2567",addressNo:"94",moo:"ม.4",subdistrict:"ต.ไผ่กองดิน",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:127,fullName:"นายศิรชัย อภิเดช",nickname:"",age:"43",diagnosis:"",diagnosisCode:"",nationalId:"3-7204-00207-40-9",nationalIdDigits:"3720400207409",startYearBE:"2567",addressNo:"87",moo:"ม.1",subdistrict:"ต.องครักษ์",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:128,fullName:"นายประสิทธิ์ จานสิบสี",nickname:"",age:"47",diagnosis:"",diagnosisCode:"",nationalId:"1-7204-00219-05-9",nationalIdDigits:"1720400219059",startYearBE:"2567",addressNo:"28",moo:"ม.7",subdistrict:"ต.องครักษ์",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:129,fullName:"นายเอกพงษ์ เจริญผล",nickname:"",age:"38",diagnosis:"",diagnosisCode:"",nationalId:"1-7204-00082-57-1",nationalIdDigits:"1720400082571",startYearBE:"2567",addressNo:"65/1",moo:"ม.1",subdistrict:"ต.องครักษ์",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:130,fullName:"นายประณต เหง้าพรมมินทร์",nickname:"นต",age:"26",diagnosis:"",diagnosisCode:"",nationalId:"1-7204-00153-81-7",nationalIdDigits:"1720400153817",startYearBE:"2568",addressNo:"75/1",moo:"ม.7",subdistrict:"ต.จรเข้ใหญ่",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"เขียว",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:131,fullName:"นายสิทธิพล โกมลธร",nickname:"",age:"31",diagnosis:"",diagnosisCode:"",nationalId:"1-1037-01575-02-6",nationalIdDigits:"1103701575026",startYearBE:"2567",addressNo:"144/1",moo:"ม.2",subdistrict:"ต.บ้านแหลม",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:132,fullName:"นายประสิทธิ์ ฤกษ์โหรา",nickname:"",age:"38",diagnosis:"",diagnosisCode:"",nationalId:"1-1014-00704-86-1",nationalIdDigits:"1101400704861",startYearBE:"2567",addressNo:"83",moo:"ม.4",subdistrict:"ต.บ้านแหลม",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:133,fullName:"นายประพันธ์ ปิ่นทอง",nickname:"",age:"44",diagnosis:"",diagnosisCode:"",nationalId:"3-7204-00661-62-2",nationalIdDigits:"3720400661622",startYearBE:"2567",addressNo:"133",moo:"ม.5",subdistrict:"ต.บ้านแหลม",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:134,fullName:"นายสุนทร แจ่มจันทร์",nickname:"",age:"52",diagnosis:"",diagnosisCode:"",nationalId:"3-7204-00533-80-2",nationalIdDigits:"3720400533802",startYearBE:"2567",addressNo:"162/1",moo:"ม.2",subdistrict:"ต.บ้านแหลม",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:135,fullName:"นายมานพ กรรไกร",nickname:"",age:"27",diagnosis:"",diagnosisCode:"",nationalId:"1-7299-00410-71-0",nationalIdDigits:"1729900410710",startYearBE:"2567",addressNo:"11",moo:"ม.9",subdistrict:"ต.มะขามล้ม",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:136,fullName:"นายสมชาย ทองนวล",nickname:"",age:"66",diagnosis:"",diagnosisCode:"",nationalId:"3-7204-00615-92-2",nationalIdDigits:"3720400615922",startYearBE:"2567",addressNo:"1",moo:"ม.2",subdistrict:"ต.มะขามล้ม",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:137,fullName:"นายธนัดชัย ขันทอง",nickname:"",age:"39",diagnosis:"",diagnosisCode:"",nationalId:"1-7204-00082-98-7",nationalIdDigits:"1720400082987",startYearBE:"2568",addressNo:"69",moo:"ม.3",subdistrict:"ต.วังน้ำเย็น",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:138,fullName:"นายสัญญา ชัยวิเชียร",nickname:"",age:"37",diagnosis:"",diagnosisCode:"",nationalId:"1-7204-00103-24-1",nationalIdDigits:"1720400103241",startYearBE:"2569",addressNo:"295",moo:"ม.2",subdistrict:"ต.วังน้ำเย็น",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:139,fullName:"นายธวัช บัวน้อย",nickname:"",age:"59",diagnosis:"",diagnosisCode:"",nationalId:"3-6005-00248-21-3",nationalIdDigits:"3600500248213",startYearBE:"2567",addressNo:"67/3",moo:"ม.3",subdistrict:"ต.หนองกรด",district:"อ.บรรพตพิสัย",province:"จ.นครสวรรค์",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:140,fullName:"นายสุรพล บาเปี ย",nickname:"",age:"50",diagnosis:"",diagnosisCode:"",nationalId:"3-7204-00261-75-6",nationalIdDigits:"3720400261756",startYearBE:"2567",addressNo:"157",moo:"ม.1",subdistrict:"ต.วังน้ำเย็น",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:141,fullName:"นายอาทร บุญเสม",nickname:"",age:"36",diagnosis:"",diagnosisCode:"",nationalId:"1-7299-00112-74-3",nationalIdDigits:"1729900112743",startYearBE:"2567",addressNo:"45/1",moo:"ม.3",subdistrict:"ต.วังน้ำเย็น",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:142,fullName:"นายณัฐพล ปัตเวก",nickname:"",age:"28",diagnosis:"",diagnosisCode:"",nationalId:"1-7299-00472-36-7",nationalIdDigits:"1729900472367",startYearBE:"2569",addressNo:"51/5",moo:"ม.5",subdistrict:"ต.วัดโบสถ์",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:143,fullName:"นายไพรัช ศรีดี",nickname:"",age:"43",diagnosis:"",diagnosisCode:"",nationalId:"3-7204-00134-18-5",nationalIdDigits:"3720400134185",startYearBE:"2569",addressNo:"18",moo:"ม.3",subdistrict:"ต.ตะค่า",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:144,fullName:"นายชัยวัฒน์ เพิ่มพูล",nickname:"",age:"19",diagnosis:"",diagnosisCode:"",nationalId:"1-7299-00735-75-9",nationalIdDigits:"1729900735759",startYearBE:"2568",addressNo:"72",moo:"ม.2",subdistrict:"ต.วัดดาว",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:145,fullName:"น.ส.จารุวรรณ ตรีรัตน์",nickname:"",age:"33",diagnosis:"",diagnosisCode:"",nationalId:"1-7204-00122-70-9",nationalIdDigits:"1720400122709",startYearBE:"2568",addressNo:"92/3",moo:"ม.2",subdistrict:"ต.วัดดาว",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:146,fullName:"นายเฉลิมชัย คงชาตรี",nickname:"",age:"35",diagnosis:"",diagnosisCode:"",nationalId:"1-7204-00102-53-8",nationalIdDigits:"1720400102538",startYearBE:"2568",addressNo:"65/3",moo:"ม.6",subdistrict:"ต.วัดดาว",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:147,fullName:"นายมรกต ฉิมวัย",nickname:"",age:"43",diagnosis:"",diagnosisCode:"",nationalId:"3-1303-00236-45-3",nationalIdDigits:"3130300236453",startYearBE:"2568",addressNo:"4",moo:"ม.3",subdistrict:"ต.วัดดาว",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},{seqNo:148,fullName:"น.ส.สุชาดา เที่ยงตรง",nickname:"",age:"",diagnosis:"",diagnosisCode:"",nationalId:"",nationalIdDigits:"",startYearBE:"2569",addressNo:"150/2",moo:"ม.2",subdistrict:"ต.วังน้ำเย็น",district:"อ.บางปลาม้า",province:"จ.สุพรรณบุรี",colorGroup:"เขียว",note:"",legacyPhotoRef:"",isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1}],Vo="bangplama001",Lo="bangplama001@bangplama.local",Hv="49073c81ad561de4ba604af5bd155c97216d1c0828fc14dac2e2bad08b6827a2",Ks="1234";function Wv(n){return`p_${Nt(n)}@bangplama.local`}function Yv(n){return`BPM#${n}#Station2026`}const me={patients:"bpm_demo_patients_v1",officers:"bpm_demo_officers_v1",logs:"bpm_demo_logs_v1",session:"bpm_demo_session_v1"};function lt(n,e){try{const t=localStorage.getItem(n);return t?JSON.parse(t):e}catch{return e}}function At(n,e){localStorage.setItem(n,JSON.stringify(e))}function Kv(){const n=lt(me.patients,null);if(!n||!n.length){const s=new Date().toISOString(),i=ua.map(r=>({id:`seed_${String(r.seqNo).padStart(4,"0")}`,...r,photos:[],gps:null,createdBy:{username:"system",fullName:"นำเข้าจากไฟล์โรงพัก (บุคคลวิกลจริต)",callsign:"ระบบ",position:"ข้อมูลตั้งต้น",role:"system"},createdAt:s,updatedBy:{username:"system",fullName:"นำเข้าจากไฟล์โรงพัก (บุคคลวิกลจริต)",callsign:"ระบบ",position:"ข้อมูลตั้งต้น",role:"system"},updatedAt:s}));At(me.patients,i)}const e=lt(me.officers,null);if(!e||!e.length){const s=cf.map(i=>({...i,active:!0}));At(me.officers,s)}lt(me.logs,null)||At(me.logs,[])}class Qv{constructor(){this.useFirebase=zv(),this.app=null,this.auth=null,this.db=null,this.currentUser=null,this.localListeners={patients:new Set,officers:new Set,logs:new Set},this.useFirebase?(this.app=Yu(ni),this.auth=Ly(this.app),this.db=kv(this.app)):Kv()}getMode(){return this.useFirebase?"firebase":"demo"}initAuthListener(e){if(!this.useFirebase){const t=lt(me.session,null);return this.currentUser=t,e(t),()=>{}}return Tm(this.auth,async t=>{if(!t){this.currentUser=null,e(null);return}try{const s=(t.email||"").toLowerCase();if(s===Lo){this.currentUser={uid:t.uid,username:Vo,role:"admin",fullName:"ผู้ดูแลระบบ สภ.บางปลาม้า",callsign:"ADMIN",position:"ผู้ดูแลระบบ",phone:"-"},e(this.currentUser);return}const i=s.match(/^p_(\d{9,10})@bangplama\.local$/);if(!i){await Zi(this.auth),this.currentUser=null,e(null);return}const r=i[1],a=await or(Ye(this.db,"officers",r)),l=a.exists()?a.data():null;if(!l||l.active===!1){await Zi(this.auth),this.currentUser=null,e(null);return}this.currentUser={uid:t.uid,username:r,role:"officer",fullName:l.fullName,callsign:l.callsign||"-",position:l.position||"-",phone:l.phone||r,phoneDisplay:l.phoneDisplay||Hn(r)},e(this.currentUser)}catch(s){console.error("Auth state resolution error:",s),this.currentUser=null,e(null)}})}async login(e,t){const s=String(e||"").trim(),i=String(t||"");if(!s||!i)throw new Error("กรุณากรอกชื่อผู้ใช้และรหัสผ่านให้ครบถ้วน");if(s.toLowerCase()===Vo){if(await ds(i)!==Hv)throw new Error("รหัสผ่านผู้ดูแลระบบไม่ถูกต้อง");const R={username:Vo,role:"admin",fullName:"ผู้ดูแลระบบ สภ.บางปลาม้า",callsign:"ADMIN",position:"ผู้ดูแลระบบ",phone:"-"};if(!this.useFirebase)return this.currentUser=R,At(me.session,R),R;let k;try{k=await bc(this.auth,Lo,i)}catch(D){if(D.code==="auth/user-not-found"||D.code==="auth/invalid-credential")try{k=await Ec(this.auth,Lo,i)}catch(F){throw F.code==="auth/email-already-in-use"?new Error("รหัสผ่านผู้ดูแลระบบไม่ถูกต้อง"):F.code==="auth/operation-not-allowed"?new Error("กรุณาเปิดใช้งาน Email/Password ใน Firebase Authentication Console ก่อนใช้งาน"):F}else throw D}return this.currentUser={...R,uid:k.user.uid},await this.ensureFirebaseSeededIfEmpty(),this.currentUser}const r=Nt(s);if(r.length<9||r.length>10)throw new Error("ไม่พบบัญชีผู้ใช้ กรุณากรอกเบอร์โทรศัพท์ตำรวจ 10 หลักให้ถูกต้อง");if(i!==Ks)throw new Error("รหัสผ่านโรงพักไม่ถูกต้อง");if(!this.useFirebase){const R=lt(me.officers,[]).find(D=>Nt(D.phone)===r&&D.active!==!1);if(!R)throw new Error("ไม่พบเบอร์โทรศัพท์นี้ในรายชื่อข้าราชการตำรวจ สภ.บางปลาม้า");const k={username:r,role:"officer",fullName:R.fullName,callsign:R.callsign||"-",position:R.position||"-",phone:R.phone,phoneDisplay:R.phoneDisplay||Hn(r)};return this.currentUser=k,At(me.session,k),k}const a=await ds(`${r}:${i}`),l=await or(Ye(this.db,"officer_auth",a));if(!l.exists())throw new Error("ไม่พบเบอร์โทรศัพท์นี้ในรายชื่อข้าราชการตำรวจ สภ.บางปลาม้า");if(l.data().active===!1)throw new Error("บัญชีตำรวจนี้ถูกระงับการใช้งาน กรุณาติดต่อผู้ดูแลระบบ");const u=Wv(r),f=Yv(i);let p;try{p=await bc(this.auth,u,f)}catch(A){if(A.code==="auth/user-not-found"||A.code==="auth/invalid-credential")try{p=await Ec(this.auth,u,f)}catch(R){throw R.code==="auth/email-already-in-use"?new Error("รหัสผ่านไม่ถูกต้อง กรุณาติดต่อผู้ดูแลระบบ"):R.code==="auth/operation-not-allowed"?new Error("กรุณาเปิดใช้งาน Email/Password ใน Firebase Authentication Console ก่อนใช้งาน"):R}else throw A}const m=await or(Ye(this.db,"officers",r)),_=m.exists()?m.data():null;if(!_||_.active===!1)throw await Zi(this.auth),new Error("บัญชีตำรวจนี้ถูกระงับการใช้งานหรือไม่พบในระบบ");return this.currentUser={uid:p.user.uid,username:r,role:"officer",fullName:_.fullName,callsign:_.callsign||"-",position:_.position||"-",phone:r,phoneDisplay:_.phoneDisplay||Hn(r)},this.currentUser}async logout(){if(this.currentUser=null,!this.useFirebase){localStorage.removeItem(me.session);return}await Zi(this.auth)}async ensureFirebaseSeededIfEmpty(e=!1){if(!this.useFirebase)return{officersSeeded:0,patientsSeeded:0};if(this.currentUser?.role!=="admin")return{officersSeeded:0,patientsSeeded:0};let t=0,s=0;const i=await Po(rr(yn(this.db,"officers"),So(1)));if(e||i.empty){const a=Vu(this.db),l=new Date().toISOString();for(const u of cf){const f=Ye(this.db,"officers",u.phone);a.set(f,{...u,active:!0,updatedAt:l},{merge:!0});const p=await ds(`${u.phone}:${Ks}`);a.set(Ye(this.db,"officer_auth",p),{active:!0},{merge:!0}),t+=1}await a.commit()}const r=await Po(rr(yn(this.db,"patients"),So(1)));if(e||r.empty){const a=new Date().toISOString(),l={username:"system",fullName:"นำเข้าจากไฟล์โรงพัก (บุคคลวิกลจริต)",callsign:"ระบบ",position:"ข้อมูลตั้งต้น",role:"system"};for(let u=0;u<ua.length;u+=100){const f=ua.slice(u,u+100),p=Vu(this.db);for(const m of f){const _=`seed_${String(m.seqNo).padStart(4,"0")}`;p.set(Ye(this.db,"patients",_),{...m,photos:[],gps:null,createdBy:l,createdAt:a,updatedBy:l,updatedAt:a},{merge:!0}),s+=1}await p.commit()}s>0&&await this.writeAuditLog({action:"SEED_IMPORT",targetType:"patient",targetId:"initial_seed",targetName:`นำเข้าข้อมูลตั้งต้น ${s} รายการ และตำรวจ ${t} นาย`,targetNationalId:"-",summary:`นำเข้าข้อมูลตั้งต้นจากไฟล์ สภ.บางปลาม้า (${s} รายชื่อ)`,changes:{}})}return{officersSeeded:t,patientsSeeded:s}}subscribePatients(e,t){if(!this.useFirebase){const i=()=>{const r=lt(me.patients,[]);e([...r].sort((a,l)=>(a.seqNo||99999)-(l.seqNo||99999)))};return this.localListeners.patients.add(i),i(),()=>this.localListeners.patients.delete(i)}const s=rr(yn(this.db,"patients"));return ko(s,i=>{const r=i.docs.map(a=>({id:a.id,...a.data()}));r.sort((a,l)=>{const u=Number(a.seqNo||999999),f=Number(l.seqNo||999999);return u!==f?u-f:String(l.updatedAt||"").localeCompare(String(a.updatedAt||""))}),e(r)},i=>{console.error("Firestore patients listener error:",i),t?.(i)})}_notifyLocal(e){for(const t of this.localListeners[e])try{t()}catch(s){console.error(s)}}_getActor(){const e=this.currentUser;if(!e)throw new Error("กรุณาเข้าสู่ระบบก่อนทำรายการ");return{username:e.username,fullName:e.fullName,callsign:e.callsign||"-",position:e.position||"-",role:e.role}}async savePatient(e,t=null){const s=this._getActor(),i=new Date().toISOString(),r=Ot(e.nationalId),a=r?Fo(r):"";if(new Blob([JSON.stringify(e.photos||[])]).size>820*1024)throw new Error("ขนาดรูปภาพรวมใหญ่เกินขีดจำกัดฐานข้อมูล (สูงสุดประมาณ 800 KB ต่อรายการ) กรุณาลดจำนวนภาพ");const u={nationalId:a,nationalIdDigits:r,fullName:String(e.fullName||"").trim(),nickname:String(e.nickname||"").trim(),age:String(e.age||"").trim(),startYearBE:String(e.startYearBE||"").trim(),colorGroup:String(e.colorGroup||"").trim(),addressNo:String(e.addressNo||"").trim(),moo:String(e.moo||"").trim(),subdistrict:String(e.subdistrict||"").trim(),district:String(e.district||"").trim(),province:String(e.province||"").trim(),note:String(e.note||"").trim(),isDeceased:!!e.isDeceased,isIncarcerated:!!e.isIncarcerated,isOutsideArea:!!e.isOutsideArea,diagnosis:t?.diagnosis||e.diagnosis||"",diagnosisCode:t?.diagnosisCode||e.diagnosisCode||"",legacyPhotoRef:"",photos:Array.isArray(e.photos)?e.photos:[],gps:e.gps||null,updatedBy:s,updatedAt:i};if(t?.id){const{changes:f,summary:p}=Bf(t,u),m={...t,...u};if(this.useFirebase){const{id:R,...k}=m;await Gv(Ye(this.db,"patients",t.id),k)}else{const R=lt(me.patients,[]),k=R.findIndex(D=>D.id===t.id);k>=0&&(R[k]=m,At(me.patients,R),this._notifyLocal("patients"))}const{id:_,...A}=t;return await this.writeAuditLog({action:"UPDATE",targetType:"patient",targetId:t.id,targetName:u.fullName,targetNationalId:a||"-",summary:p,changes:f,previousSnapshot:A}),{mode:"update",patient:m}}else{let f=1;if(this.useFirebase){(await Po(yn(this.db,"patients"))).forEach(R=>{const k=Number(R.data().seqNo||0);k>=f&&(f=k+1)});const m={seqNo:f,...u,createdBy:s,createdAt:i},_=await Ou(yn(this.db,"patients"),m),A={id:_.id,...m};return await this.writeAuditLog({action:"CREATE",targetType:"patient",targetId:_.id,targetName:u.fullName,targetNationalId:a||"-",summary:`เพิ่มรายชื่อบุคคลวิกลจริตใหม่ (กลุ่มสี: ${u.colorGroup||"ไม่ระบุ"})`,changes:{}}),{mode:"create",patient:A}}else{const p=lt(me.patients,[]);f=p.reduce((_,A)=>Math.max(_,Number(A.seqNo||0)),0)+1;const m={id:`p_${Date.now()}_${Math.random().toString(36).slice(2,7)}`,seqNo:f,...u,createdBy:s,createdAt:i};return p.push(m),At(me.patients,p),this._notifyLocal("patients"),await this.writeAuditLog({action:"CREATE",targetType:"patient",targetId:m.id,targetName:u.fullName,targetNationalId:a||"-",summary:`เพิ่มรายชื่อบุคคลวิกลจริตใหม่ (กลุ่มสี: ${u.colorGroup||"ไม่ระบุ"})`,changes:{}}),{mode:"create",patient:m}}}}async deletePatient(e){if(this._getActor(),!e?.id)throw new Error("ไม่พบรหัสเอกสารที่ต้องการลบ");if(this.useFirebase)await Ys(Ye(this.db,"patients",e.id));else{const i=lt(me.patients,[]);At(me.patients,i.filter(r=>r.id!==e.id)),this._notifyLocal("patients")}const{id:t,...s}=e;await this.writeAuditLog({action:"DELETE",targetType:"patient",targetId:e.id,targetName:e.fullName||"(ไม่ระบุชื่อ)",targetNationalId:e.nationalId||"-",summary:`ลบรายชื่อออกจากระบบ (ลำดับที่ ${e.seqNo||"-"})`,changes:{},previousSnapshot:s})}async restoreFromAuditLog(e){if(this.currentUser?.role!=="admin")throw new Error("เฉพาะผู้ดูแลระบบเท่านั้นที่สามารถกู้คืนข้อมูลได้");const t=e?.previousSnapshot;if(!t||!e?.targetId)throw new Error("ไม่มีสำเนาข้อมูลเดิมสำหรับกู้คืนในรายการนี้");const s=this._getActor(),i=new Date().toISOString(),{id:r,...a}=t,l={...a,createdBy:a.createdBy||s,createdAt:a.createdAt||i,updatedBy:s,updatedAt:i};if(this.useFirebase)await Do(Ye(this.db,"patients",e.targetId),l);else{const f=lt(me.patients,[]),p=f.findIndex(_=>_.id===e.targetId),m={id:e.targetId,...l};p>=0?f[p]=m:f.push(m),At(me.patients,f),this._notifyLocal("patients")}const u=e.action==="DELETE"?"ลบ":"แก้ไข";return await this.writeAuditLog({action:"RESTORE",targetType:"patient",targetId:e.targetId,targetName:l.fullName||e.targetName||"(ไม่ระบุชื่อ)",targetNationalId:l.nationalId||e.targetNationalId||"-",summary:`กู้คืนข้อมูลกลับเป็นสภาพก่อน${u}โดย ${e.actor?.fullName||"-"}`,changes:{}}),l}async writeAuditLog({action:e,targetType:t,targetId:s,targetName:i,targetNationalId:r,summary:a,changes:l,previousSnapshot:u}){const f=this._getActor(),p={action:e,targetType:t,targetId:String(s||""),targetName:String(i||""),targetNationalId:String(r||"-"),actor:f,summary:String(a||""),changes:l||{},timestamp:new Date().toISOString()};if(u&&typeof u=="object"&&(p.previousSnapshot=u),!this.useFirebase){const m=lt(me.logs,[]);m.unshift({id:`log_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,...p}),At(me.logs,m.slice(0,1e3)),this._notifyLocal("logs");return}await Ou(yn(this.db,"audit_logs"),p)}subscribeAuditLogs(e,t){if(this.currentUser?.role!=="admin")return e([]),()=>{};if(!this.useFirebase){const i=()=>{const r=lt(me.logs,[]);e([...r])};return this.localListeners.logs.add(i),i(),()=>this.localListeners.logs.delete(i)}const s=rr(yn(this.db,"audit_logs"),qv("timestamp","desc"),So(300));return ko(s,i=>{e(i.docs.map(r=>({id:r.id,...r.data()})))},i=>{console.error("Audit logs listener error:",i),t?.(i)})}subscribeOfficers(e,t){if(this.currentUser?.role!=="admin")return e([]),()=>{};if(!this.useFirebase){const s=()=>{const i=lt(me.officers,[]);e([...i].sort((r,a)=>(r.seq||999)-(a.seq||999)))};return this.localListeners.officers.add(s),s(),()=>this.localListeners.officers.delete(s)}return ko(yn(this.db,"officers"),s=>{const i=s.docs.map(r=>({id:r.id,...r.data()}));i.sort((r,a)=>(r.seq||999)-(a.seq||999)),e(i)},s=>t?.(s))}async saveOfficer(e,t=null){if(this.currentUser?.role!=="admin")throw new Error("เฉพาะผู้ดูแลระบบเท่านั้นที่สามารถจัดการรายชื่อตำรวจได้");const s=Nt(e.phone);if(s.length<9||s.length>10)throw new Error("กรุณากรอกเบอร์โทรศัพท์ 9-10 หลักให้ถูกต้อง");const i=t?Nt(t):null,r=!!(i&&i!==s),a={phone:s,phoneDisplay:Hn(s),fullName:String(e.fullName||"").trim(),position:String(e.position||"").trim(),callsign:String(e.callsign||"").trim(),category:String(e.category||"ชั้นประทวน").trim(),note:String(e.note||"").trim(),active:e.active!==!1,updatedAt:new Date().toISOString()};if(Number.isInteger(e.seq)&&(a.seq=e.seq),!a.fullName)throw new Error("กรุณากรอกยศ ชื่อ-สกุล");if(this.useFirebase){if(r&&(await or(Ye(this.db,"officers",s))).exists())throw new Error("เบอร์โทรศัพท์ใหม่นี้มีอยู่ในรายชื่อตำรวจแล้ว");await Do(Ye(this.db,"officers",s),a,{merge:!0});const u=await ds(`${s}:${Ks}`);if(await Do(Ye(this.db,"officer_auth",u),{active:a.active},{merge:!0}),r){await Ys(Ye(this.db,"officers",i));const f=await ds(`${i}:${Ks}`);await Ys(Ye(this.db,"officer_auth",f))}}else{const u=lt(me.officers,[]);if(r&&u.some(m=>Nt(m.phone)===s))throw new Error("เบอร์โทรศัพท์ใหม่นี้มีอยู่ในรายชื่อตำรวจแล้ว");const f=i||s,p=u.findIndex(m=>Nt(m.phone)===f);if(p>=0)u[p]={...u[p],...a};else{const m=u.reduce((_,A)=>Math.max(_,Number(A.seq||0)),0);u.push({seq:m+1,...a})}At(me.officers,u),this._notifyLocal("officers")}const l=r?`แก้ไขข้อมูลและเปลี่ยนเบอร์โทรจาก ${Hn(i)} → ${a.phoneDisplay}`:i?`แก้ไขข้อมูลตำรวจ (${a.callsign||"-"} | ${a.phoneDisplay})`:`${a.active?"เพิ่ม/เปิดใช้งาน":"ระงับสิทธิ์"} บัญชีตำรวจ (${a.callsign||"-"} | รหัสผ่านเริ่มต้น: 1234)`;await this.writeAuditLog({action:"OFFICER_UPDATE",targetType:"officer",targetId:s,targetName:a.fullName,targetNationalId:a.phoneDisplay,summary:l,changes:{}})}async deleteOfficer(e){if(this.currentUser?.role!=="admin")throw new Error("เฉพาะผู้ดูแลระบบเท่านั้นที่สามารถลบรายชื่อตำรวจได้");const t=Nt(e?.phone);if(!t)throw new Error("ไม่พบเบอร์โทรศัพท์ตำรวจที่ต้องการลบ");if(this.useFirebase){await Ys(Ye(this.db,"officers",t));const s=await ds(`${t}:${Ks}`);await Ys(Ye(this.db,"officer_auth",s))}else{const s=lt(me.officers,[]);At(me.officers,s.filter(i=>Nt(i.phone)!==t)),this._notifyLocal("officers")}await this.writeAuditLog({action:"OFFICER_UPDATE",targetType:"officer",targetId:t,targetName:e.fullName||"(ไม่ระบุชื่อ)",targetNationalId:e.phoneDisplay||Hn(t),summary:`ลบรายชื่อตำรวจออกจากระบบ (${e.callsign||"-"} | ย้ายออก/ยกเลิกสิทธิ์เข้าใช้)`,changes:{}})}}const Qe=new Qv;function Xv({onLoginSuccess:n}){const e=d("div",{class:"alert-banner error",role:"alert",hidden:!0}),t=d("input",{type:"text",id:"login-username",name:"username",required:!0,autocomplete:"username",autocorrect:"off",autocapitalize:"none",spellcheck:"false",enterkeyhint:"next",placeholder:"เช่น 0812345678","aria-describedby":"login-username-hint","data-error":"login-username-error"}),s=d("input",{type:"password",id:"login-password",name:"password",required:!0,autocomplete:"current-password",enterkeyhint:"done",placeholder:"กรอกรหัสผ่าน","data-error":"login-password-error"}),i=d("button",{type:"button",class:"password-toggle","aria-pressed":"false","aria-label":"แสดงรหัสผ่าน"},"👁️");i.addEventListener("click",()=>{const u=s.type==="password";s.type=u?"text":"password",i.setAttribute("aria-pressed",u?"true":"false"),i.setAttribute("aria-label",u?"ซ่อนรหัสผ่าน":"แสดงรหัสผ่าน"),i.textContent=u?"🙈":"👁️"});const r=d("button",{type:"submit",class:"btn btn-maroon btn-full"},"🔐 เข้าสู่ระบบ"),a=d("form",{class:"login-body",method:"post","aria-labelledby":"login-heading"},e,d("div",{class:"field"},d("label",{for:"login-username"},"ชื่อผู้ใช้ (เบอร์โทรศัพท์ตำรวจ / แอดมิน)",d("span",{class:"req-star","aria-hidden":"true"},"*")),d("span",{id:"login-username-hint",class:"field-hint"},"ข้าราชการตำรวจ สภ.บางปลาม้า กรอกเบอร์โทรศัพท์ 10 หลัก (ใส่หรือไม่ใส่เว้นวรรคก็ได้)"),t,d("div",{id:"login-username-error",class:"error-msg"},d("span",{role:"img","aria-label":"ข้อผิดพลาด"},"⚠")," กรุณากรอกเบอร์โทรศัพท์หรือชื่อผู้ใช้")),d("div",{class:"field"},d("label",{for:"login-password"},"รหัสผ่าน",d("span",{class:"req-star","aria-hidden":"true"},"*")),d("div",{class:"password-wrap"},s,i),d("div",{id:"login-password-error",class:"error-msg"},d("span",{role:"img","aria-label":"ข้อผิดพลาด"},"⚠")," กรุณากรอกรหัสผ่าน")),r);a.addEventListener("submit",async u=>{if(u.preventDefault(),e.hidden=!0,e.textContent="",!a.reportValidity()){a.querySelector(":invalid")?.focus();return}r.disabled=!0,r.textContent="กำลังตรวจสอบสิทธิ์...";try{const f=await Qe.login(t.value,s.value);n(f)}catch(f){e.textContent=f?.message||"ไม่สามารถเข้าสู่ระบบได้ กรุณาลองใหม่อีกครั้ง",e.hidden=!1,r.disabled=!1,r.textContent="🔐 เข้าสู่ระบบ"}});const l=Qe.getMode()==="firebase"?"เชื่อมต่อฐานข้อมูล Firebase Cloud Firestore แล้ว":"โหมดทดสอบในเครื่อง (ข้อมูลตั้งต้นตำรวจ 85 นาย + รายชื่อ 148 รายการพร้อมใช้งาน)";return d("main",{class:"login-page"},d("section",{class:"login-card"},d("header",{class:"login-header"},d("div",{class:"police-crest"},d("img",{src:ha,alt:"ตรา สภ.บางปลาม้า",class:"crest-img"})),d("h1",{id:"login-heading"},"สถานีตำรวจภูธรบางปลาม้า"),d("p",{},"ระบบตรวจสอบและจัดการข้อมูลบุคคลวิกลจริต")),a,d("footer",{class:"login-footer"},l)))}const Jv="modulepreload",Zv=function(n,e){return new URL(n,e).href},Lu={},eI=function(e,t,s){let i=Promise.resolve();if(t&&t.length>0){let a=function(p){return Promise.all(p.map(m=>Promise.resolve(m).then(_=>({status:"fulfilled",value:_}),_=>({status:"rejected",reason:_}))))};const l=document.getElementsByTagName("link"),u=document.querySelector("meta[property=csp-nonce]"),f=u?.nonce||u?.getAttribute("nonce");i=a(t.map(p=>{if(p=Zv(p,s),p in Lu)return;Lu[p]=!0;const m=p.endsWith(".css"),_=m?'[rel="stylesheet"]':"";if(!!s)for(let k=l.length-1;k>=0;k--){const D=l[k];if(D.href===p&&(!m||D.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${p}"]${_}`))return;const R=document.createElement("link");if(R.rel=m?"stylesheet":Jv,m||(R.as="script"),R.crossOrigin="",R.href=p,f&&R.setAttribute("nonce",f),document.head.appendChild(R),m)return new Promise((k,D)=>{R.addEventListener("load",k),R.addEventListener("error",()=>D(new Error(`Unable to preload CSS for ${p}`)))})}))}function r(a){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=a,window.dispatchEvent(l),!l.defaultPrevented)throw a}return i.then(a=>{for(const l of a||[])l.status==="rejected"&&r(l.reason);return e().catch(r)})};let tI=0;function xu(n){if(typeof document.ariaNotify=="function")try{document.ariaNotify(n);return}catch{}const e=document.getElementById("sr-announcer");e&&(e.textContent="",setTimeout(()=>{e.textContent=n},30))}function Ee(n,e="info",t=4500){if(document.querySelector("dialog:modal")){xu(n);return}const s=document.getElementById("toast-region");if(!s)return;const i=`toast-${++tI}`,r=d("button",{type:"button",class:"toast-close","aria-label":"ปิดการแจ้งเตือน",popovertarget:i,popovertargetaction:"hide"},"✕"),a=d("div",{id:i,class:`toast-item ${e}`},d("span",{class:"toast-text"},n),r);a.setAttribute("popover","manual"),s.appendChild(a);const l=Object.hasOwn(HTMLElement.prototype,"popover")&&typeof a.showPopover=="function";l?a.showPopover():(a.classList.add(":popover-open"),r.addEventListener("click",()=>{a.remove()})),xu(n);let u=null;const f=()=>{if(a.matches(":focus-within")){u=setTimeout(f,2e3);return}if(l&&a.isConnected)try{a.hidePopover()}catch{}a.remove()};a.addEventListener("toggle",p=>{p.newState==="closed"&&(clearTimeout(u),a.remove())}),t>0&&(u=setTimeout(f,t))}function nI({patients:n,isAdmin:e,searchState:t={queryText:"",colorFilter:"ALL",subdistrictFilter:"ALL",sortMode:"seq",viewMode:"standard",statusGroupView:"overview",includeDeceased:!1,includeIncarcerated:!1,includeOutsideArea:!1},onSelectDetail:s,onEditPatient:i,onDeletePatient:r,onQuickAdd:a}){const l=()=>t.queryText||"",u=O=>{t.queryText=O},f=()=>t.colorFilter||"ALL",p=O=>{t.colorFilter=O},m=()=>t.subdistrictFilter||"ALL",_=O=>{t.subdistrictFilter=O},A=()=>t.sortMode||"seq",R=O=>{t.sortMode=O},k=()=>t.viewMode||"standard",D=O=>{t.viewMode=O},F=()=>t.statusGroupView||"overview",G=O=>{t.statusGroupView=O},z=()=>!!t.includeDeceased,W=O=>{t.includeDeceased=!!O},de=()=>!!t.includeIncarcerated,Z=O=>{t.includeIncarcerated=!!O},b=()=>!!t.includeOutsideArea,y=O=>{t.includeOutsideArea=!!O},v=d("div",{}),E=d("section",{class:"status-overview-card"}),w=d("div",{class:"stats-grid"}),T=d("div",{}),I=d("h2",{id:"patients-table-caption"},"ทะเบียนรายชื่อบุคคลวิกลจริตทั้งหมด"),ke=d("div",{class:"table-wrapper",tabindex:"0",role:"region","aria-labelledby":"patients-table-caption"}),Me=d("thead",{}),He=d("tbody",{}),Ze=d("table",{class:"data-table"},d("caption",{},"รายชื่อบุคคลวิกลจริต สภ.บางปลาม้า"),Me,He),ce=d("input",{type:"search",id:"patient-search-input",name:"q",value:l(),placeholder:"พิมพ์เลขบัตรประชาชน 13 หลัก หรือ ชื่อ-นามสกุล / ชื่อเล่น เพื่อตรวจสอบ...",autocorrect:"off",autocapitalize:"none",spellcheck:"false",enterkeyhint:"search"}),Be=d("select",{id:"filter-color","aria-label":"กรองตามกลุ่มสี"},d("option",{value:"ALL"},"ทุกกลุ่มสี"),d("option",{value:"แดง"},"🔴 แดง (อันตรายสูง)"),d("option",{value:"ส้ม"},"🟠 ส้ม (เฝ้าระวัง)"),d("option",{value:"เหลือง"},"🟡 เหลือง (ติดตาม)"),d("option",{value:"เขียว"},"🟢 เขียว (ทั่วไป)"),d("option",{value:"NONE"},"⚪ ยังไม่ระบุสี"));Be.value=f();const St=Array.from(new Set([...Fu,...n.map(O=>String(O.subdistrict||"").trim()).filter(Boolean)])),se=d("select",{id:"filter-subdistrict","aria-label":"กรองตามตำบล"},d("option",{value:"ALL"},"ทุกตำบล"),...St.map(O=>d("option",{value:O},O)));se.value=m();const ve=d("select",{id:"sort-mode","aria-label":"จัดลำดับข้อมูล"},d("option",{value:"seq"},"เรียงตามลำดับเดิม (1, 2, 3...)"),d("option",{value:"subdistrict"},"จัดลำดับแบ่งตามตำบล (ก-ฮ)"),d("option",{value:"severity"},"เรียงตามระดับสี (แดง → เขียว)"));ve.value=A();const we=d("button",{type:"button",class:"btn btn-outline btn-sm",onClick:()=>{u(""),p("ALL"),_("ALL"),R("seq"),G("overview"),W(!1),Z(!1),y(!1),ce.value="",Be.value="ALL",se.value="ALL",ve.value="seq",fe(),Ge()}},"ล้างตัวกรอง"),qn=d("search",{},d("form",{class:"search-panel",onSubmit:O=>{O.preventDefault(),u(ce.value.trim()),Ge()}},d("h2",{},"🔍 ตรวจสอบรายชื่อบุคคลวิกลจริต สภ.บางปลาม้า"),d("div",{class:"search-row"},d("div",{class:"field"},d("label",{for:"patient-search-input"},"เลขบัตรประจำตัวประชาชน หรือ ชื่อ-นามสกุล / ชื่อเล่น"),ce),d("button",{type:"submit",class:"btn btn-maroon"},"🔍 ตรวจสอบ")),d("div",{class:"filter-row"},Be,se,ve,we,d("button",{type:"button",class:"btn btn-navy btn-sm",style:"margin-inline-start: auto;",onClick:()=>a("")},"➕ เพิ่มข้อมูลบุคคลใหม่")),T));ce.addEventListener("input",()=>{u(ce.value.trim()),Ge()}),Be.addEventListener("change",()=>{p(Be.value),Ge()}),se.addEventListener("change",()=>{_(se.value),Ge()}),ve.addEventListener("change",()=>{R(ve.value),fe(),Ge()});function dt(O){const $=en(O),Y=F();return Y==="deceased"?$.isDeceased:Y==="incarcerated"?$.isIncarcerated:Y==="outside"?$.isOutsideArea:!($.isDeceased&&!z()||$.isIncarcerated&&!de()||$.isOutsideArea&&!b())}function Et(){ze(E);const O=n.filter(ne=>en(ne).isActiveLivingInArea).length,$=n.filter(ne=>en(ne).isDeceased).length,Y=n.filter(ne=>en(ne).isIncarcerated).length,H=n.filter(ne=>en(ne).isOutsideArea).length,U=F(),ge=[{id:"overview",label:`🟢 ภาพรวมผู้มีชีวิตในพื้นที่ (${O} ราย)`},{id:"deceased",label:`⚰️ ประวัติผู้เสียชีวิตแล้ว (${$} ราย)`},{id:"incarcerated",label:`⛓️ ผู้ติดคุกอยู่ (${Y} ราย)`},{id:"outside",label:`📍 นอกพื้นที่ สภ.บางปลาม้า (${H} ราย)`}],ye=d("div",{class:"status-group-pills"},ge.map(ne=>d("button",{type:"button",class:`status-pill ${U===ne.id?"active":""}`,"aria-pressed":U===ne.id?"true":"false",onClick:()=>{G(ne.id),Ge()}},ne.label)));if(E.appendChild(d("div",{class:"status-overview-head"},d("strong",{},"📂 เลือกดูกลุ่มสถานะผู้ป่วย"),d("span",{class:"field-hint"},`ยอดผู้ป่วยจิตยังมีชีวิตอยู่ในพื้นที่จริง: ${O} ราย (จากทั้งหมด ${n.length} รายในฐานข้อมูล)`))),E.appendChild(ye),U==="overview"){const ne=d("input",{type:"checkbox",id:"ov-inc-deceased",checked:z()});ne.addEventListener("change",()=>{W(ne.checked),Ge()});const Ie=d("input",{type:"checkbox",id:"ov-inc-incarcerated",checked:de()});Ie.addEventListener("change",()=>{Z(Ie.checked),Ge()});const ee=d("input",{type:"checkbox",id:"ov-inc-outside",checked:b()});ee.addEventListener("change",()=>{y(ee.checked),Ge()}),E.appendChild(d("div",{class:"overview-toggles-row"},d("span",{class:"overview-toggles-title"},"ติ๊กเปิดเพื่อดูข้อมูลรวมในภาพรวม (เริ่มต้นปิดทั้งหมด):"),d("label",{for:"ov-inc-deceased",class:"inline-checkbox-row"},ne,d("span",{},`รวมข้อมูลผู้เสียชีวิต (${$})`)),d("label",{for:"ov-inc-incarcerated",class:"inline-checkbox-row"},Ie,d("span",{},`รวมข้อมูลผู้ติดคุกอยู่ (${Y})`)),d("label",{for:"ov-inc-outside",class:"inline-checkbox-row"},ee,d("span",{},`รวมข้อมูลผู้อยู่นอกพื้นที่ (${H})`))))}}function Oe(O){ze(w);const $=O.length,Y=O.filter(pe=>pe.colorGroup==="แดง").length,H=O.filter(pe=>pe.colorGroup==="ส้ม").length,U=O.filter(pe=>pe.colorGroup==="เหลือง").length,ge=O.filter(pe=>pe.colorGroup==="เขียว").length,ye=F(),Ie=[{key:"ALL",label:ye==="deceased"?"ผู้เสียชีวิตแล้วทั้งหมด":ye==="incarcerated"?"ผู้ติดคุกอยู่ทั้งหมด":ye==="outside"?"อยู่นอกพื้นที่ทั้งหมด":!z()&&!de()&&!b()?"ผู้ยังมีชีวิตในพื้นที่":"รายชื่อตามตัวกรองภาพรวม",val:$,cls:""},{key:"แดง",label:"🔴 กลุ่มสีแดง (อันตราย)",val:Y,cls:"red"},{key:"ส้ม",label:"🟠 กลุ่มสีส้ม (เฝ้าระวัง)",val:H,cls:"orange"},{key:"เหลือง",label:"🟡 กลุ่มสีเหลือง (ติดตาม)",val:U,cls:"yellow"},{key:"เขียว",label:"🟢 กลุ่มสีเขียว (ทั่วไป)",val:ge,cls:"green"}],ee=f();for(const pe of Ie)w.appendChild(d("button",{type:"button",class:`stat-card ${pe.cls} ${ee===pe.key?"active":""}`,onClick:()=>{p(pe.key),Be.value=pe.key,Ge()}},d("span",{class:"stat-label"},pe.label),d("span",{class:"stat-value"},`${pe.val} ราย`)))}function bt(O){const $=String(O||"").match(/\d+/);return $?Number($[0]):9999}function Ft(O){return String(O?.subdistrict||"").trim()||"ไม่ระบุตำบล"}function hn(O){const $=A(),Y=[...O];if($==="subdistrict")Y.sort((H,U)=>{const ge=String(H.subdistrict||"").trim(),ye=String(U.subdistrict||"").trim();if(!ge&&ye)return 1;if(ge&&!ye)return-1;const ne=ge.localeCompare(ye,"th");if(ne!==0)return ne;const Ie=bt(H.moo)-bt(U.moo);return Ie!==0?Ie:Number(H.seqNo||999999)-Number(U.seqNo||999999)});else if($==="severity"){const H={แดง:1,ส้ม:2,เหลือง:3,เขียว:4,ทดสอบ:5,"":6};Y.sort((U,ge)=>{const ye=H[String(U.colorGroup||"").trim()]??6,ne=H[String(ge.colorGroup||"").trim()]??6;return ye!==ne?ye-ne:Number(U.seqNo||999999)-Number(ge.seqNo||999999)})}else Y.sort((H,U)=>Number(H.seqNo||999999)-Number(U.seqNo||999999));return Y}function yt(O){const $=l(),Y=f(),H=m(),U=$.trim().toLowerCase(),ge=Ot($);if(Y==="NONE"){if(O.colorGroup&&O.colorGroup.trim())return!1}else if(Y!=="ALL"&&(O.colorGroup||"").trim()!==Y)return!1;if(H!=="ALL"&&String(O.subdistrict||"").trim()!==H)return!1;if(!U)return!0;const ye=(O.fullName||"").toLowerCase().includes(U),ne=(O.nickname||"").toLowerCase().includes(U),Ie=[O.addressNo,O.moo,O.subdistrict,O.note].filter(Boolean).join(" ").toLowerCase().includes(U),ee=ge.length>=3&&(O.nationalIdDigits||Ot(O.nationalId)).includes(ge);return ye||ne||ee||Ie}function Xt(){const O=n.filter($=>dt($)&&yt($));return hn(O)}function Pt(){const O=l();return!O||O.length<2?[]:n.filter($=>!dt($)&&yt($))}function Mt(O){ze(T);const $=l();if(!$||$.length<2)return;const Y=Pt();if(O.length>0){const H=d("div",{class:"verify-box found",role:"status"},d("h3",{},`⚠️ พบข้อมูลในรายชื่อที่แสดงอยู่ จำนวน ${O.length} รายการ`),d("div",{class:"verify-cards"},O.slice(0,5).map(U=>{const ge=ar(U.colorGroup),ye=fs(U),ne=[U.addressNo,U.moo,U.subdistrict,U.district].filter(Boolean).join(" ");return d("div",{class:"verify-hit-card"},d("div",{},d("strong",{},U.fullName||"-"),U.nickname?d("span",{class:"muted-sub",style:"display:inline;margin-inline-start:6px;"},`(${U.nickname})`):null," ",d("span",{class:`color-badge ${ge.key}`},ge.label),...ye.map(Ie=>d("span",{class:`status-badge ${Ie.key}`,style:"margin-inline-start:4px;"},Ie.text)),d("div",{class:"muted-sub"},`เลขบัตร ปชช.: ${U.nationalId||"-"} | อายุ: ${U.age?`${U.age} ปี`:"-"} | ที่อยู่: ${ne||"-"}`),U.note?d("div",{style:"font-size:0.84rem;color:#b91c1c;margin-top:2px;"},`หมายเหตุ: ${U.note}`):null,e&&U.updatedBy?d("div",{style:"font-size:0.8rem;color:#1e40af;margin-top:2px;"},`ผู้บันทึก/แก้ไขล่าสุด: ${U.updatedBy.fullName} (${U.updatedBy.callsign||"-"}) • ${wn(U.updatedAt)}`):null),d("div",{class:"table-actions"},d("button",{type:"button",class:"btn btn-outline btn-sm",onClick:()=>s(U)},"ดูข้อมูล"),d("button",{type:"button",class:"btn btn-navy btn-sm",onClick:()=>i(U)},"แก้ไข")))})));T.appendChild(H)}else T.appendChild(d("div",{class:"verify-box not-found",role:"status"},d("h3",{},`✅ ไม่พบ "${$}" ในกลุ่มข้อมูลที่กำลังแสดง`),d("div",{style:"display:flex;flex-wrap:wrap;gap:0.65rem;align-items:center;"},d("span",{style:"font-size:0.9rem;"},"หากต้องการบันทึกบุคคลนี้เข้าสู่ระบบฐานข้อมูลโรงพัก สามารถกดปุ่มด้านข้างได้ทันที"),d("button",{type:"button",class:"btn btn-maroon btn-sm",onClick:()=>a($)},"➕ เพิ่มบุคคลนี้เข้าระบบ"))));Y.length>0&&T.appendChild(d("div",{class:"alert-banner warning",style:"margin-top:0.65rem;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.5rem;"},d("span",{},`ℹ️ พบในประวัติกลุ่มอื่นที่ปิดการแสดงผลอยู่อีก ${Y.length} รายการ: `,Y.slice(0,3).map(H=>{const U=fs(H).map(ge=>ge.text).join(", ");return`${H.fullName} (${U})`}).join(" | ")),d("button",{type:"button",class:"btn btn-outline btn-sm",onClick:()=>{G("overview"),W(!0),Z(!0),y(!0),Ge()}},"👁️ เปิดดูรวมทุกสถานะ")))}const Dt=d("button",{type:"button",class:"btn btn-outline btn-sm",onClick:()=>{const O=A()==="subdistrict"?"seq":"subdistrict";R(O),ve.value=O,fe(),Ge()}},"🏘️ แบ่งตามตำบล"),Bt=d("button",{type:"button",class:"btn btn-maroon btn-sm",onClick:()=>{D("standard"),fe(),Ge()}},"📋 มุมมองปกติ"),x=d("button",{type:"button",class:"btn btn-outline btn-sm",onClick:()=>{D("excel"),fe(),Ge()}},"📊 มุมมองแบบ Excel"),ie=d("button",{type:"button",class:"btn btn-excel btn-sm",onClick:async()=>{const O=Xt();if(!O.length){Ee("ไม่มีข้อมูลสำหรับส่งออก","error");return}ie.disabled=!0,ie.textContent="⏳ กำลังสร้างไฟล์ Excel...";try{const $=await eI(()=>import("./xlsx-DmfUrazE.js"),[],import.meta.url),Y=A();let H="",U=0;const ge=O.map((ee,pe)=>{const q=Ft(ee);q!==H?(H=q,U=1):U+=1;const qe=fs(ee).map(et=>et.text).join(", ")||"ยังมีชีวิตในพื้นที่",Tt={ลำดับ:Y==="subdistrict"?U:ee.seqNo||pe+1,...Y==="subdistrict"?{ลำดับเดิม:ee.seqNo||pe+1}:{},"ชื่อ-นามสกุล ผู้ป่วย":ee.fullName||"",สถานะปัจจุบัน:qe,"อายุ (ปี)":ee.age||"",วินิจฉัยโรค:ee.diagnosis||"",รหัส:ee.diagnosisCode||"",เลขบัตรประจำตัวประชาชน:ee.nationalId||"","ปี พ.ศ. ที่เริ่มเป็น":ee.startYearBE||"","ที่อยู่ (บ้านเลขที่)":ee.addressNo||"",หมู่:ee.moo||"",ตำบล:ee.subdistrict||"",อำเภอ:ee.district||"",จังหวัด:ee.province||"",กลุ่มสี:ee.colorGroup||"",ชื่อเล่น:ee.nickname||"",หมายเหตุ:ee.note||"","พิกัด GPS":ee.gps?`${Number(ee.gps.lat).toFixed(6)}, ${Number(ee.gps.lng).toFixed(6)}`:"",จำนวนภาพถ่าย:ee.photos?.length||0};if(e){const et=ee.updatedBy||ee.createdBy;Tt["ผู้บันทึก/แก้ไขล่าสุด"]=et?.fullName?`${et.fullName} (${et.callsign||"-"})`:"",Tt.เวลาอัปเดตล่าสุด=ee.updatedAt?wn(ee.updatedAt):""}return Tt}),ye=$.utils.json_to_sheet(ge);ye["!cols"]=[{wch:12},{wch:28},{wch:10},{wch:14},{wch:8},{wch:20},{wch:16},{wch:16},{wch:8},{wch:16},{wch:14},{wch:14},{wch:10},{wch:12},{wch:28},{wch:22},{wch:14},...e?[{wch:28},{wch:20}]:[]];const ne=$.utils.book_new();$.utils.book_append_sheet(ne,ye,"บุคคลวิกลจริต สภ.บางปลาม้า");const Ie=new Date().toISOString().slice(0,10);$.writeFile(ne,`ทะเบียนบุคคลวิกลจริต_สภ_บางปลาม้า_${Ie}.xlsx`),Ee(`ดาวน์โหลดไฟล์ Excel (${O.length} รายการ) สำเร็จแล้ว`,"success")}catch($){Ee(`ไม่สามารถสร้างไฟล์ Excel ได้: ${$?.message||$}`,"error")}finally{ie.disabled=!1,ie.textContent="📥 ดาวน์โหลด Excel (.xlsx)"}}},"📥 ดาวน์โหลด Excel (.xlsx)"),$e=d("button",{type:"button",class:"btn btn-pdf btn-sm",onClick:()=>{const O=Xt();if(!O.length){Ee("ไม่มีข้อมูลสำหรับสร้างไฟล์ PDF","error");return}const $=document.getElementById("print-sheet");if(!$)return;ze($);const Y=wn(new Date().toISOString()),H=f(),U=m(),ge=l(),ye=[H!=="ALL"?`กลุ่มสี: ${H==="NONE"?"ไม่ระบุ":H}`:null,U!=="ALL"?`พื้นที่: ${U}`:null,A()==="subdistrict"?"จัดลำดับแบ่งตามตำบล":null,A()==="severity"?"เรียงตามระดับความรุนแรง":null,ge?`คำค้น: "${ge}"`:null].filter(Boolean).join(" | "),ne=d("div",{class:"print-header"},d("img",{src:ha,alt:"ตรา สภ.บางปลาม้า",class:"print-logo"}),d("div",{class:"print-title-block"},d("h1",{},"ทะเบียนข้อมูลบุคคลวิกลจริต — สถานีตำรวจภูธรบางปลาม้า จังหวัดสุพรรณบุรี"),d("p",{},`จำนวน ${O.length} รายการ | พิมพ์เมื่อ: ${Y}${ye?` | ตัวกรอง: ${ye}`:""}`))),ee=d("thead",{},d("tr",{},["ลำดับ","ชื่อ-นามสกุล ผู้ป่วย","อายุ","วินิจฉัย/รหัส","เลขบัตรประชาชน","ปี พ.ศ.","ที่อยู่","กลุ่มสี","ชื่อเล่น","หมายเหตุ","GPS"].map(ae=>d("th",{},ae)))),pe=A(),q=[],qe={};if(pe==="subdistrict")for(const ae of O){const ft=Ft(ae);qe[ft]=(qe[ft]||0)+1}let Tt=null,et=0;O.forEach((ae,ft)=>{if(pe==="subdistrict"){const Ce=Ft(ae);Ce!==Tt&&(Tt=Ce,et=0,q.push(d("tr",{class:"print-group-row"},d("td",{colspan:"11"},`${Ce} (${qe[Ce]} รายการ)`)))),et+=1}const Ve=ar(ae.colorGroup),at=Ve.key==="red"?"row-red":Ve.key==="orange"?"row-orange":Ve.key==="yellow"?"row-yellow":Ve.key==="green"?"row-green":"",Li=[ae.addressNo,ae.moo,ae.subdistrict,ae.district,ae.province].filter(Boolean).join(" "),os=[ae.diagnosis,ae.diagnosisCode].filter(Boolean).join(" / "),xi=ae.gps?`${Number(ae.gps.lat).toFixed(5)}, ${Number(ae.gps.lng).toFixed(5)}`:"-",Un=pe==="subdistrict"?`${et}`:String(ae.seqNo||ft+1),Fi=[...fs(ae).map(Ce=>Ce.text),ae.note||""].filter(Boolean).join(" | ");q.push(d("tr",{class:at},d("td",{style:"text-align:center;"},Un),d("td",{style:"font-weight:600;"},ae.fullName||"-"),d("td",{},ae.age?`${ae.age} ปี`:"-"),d("td",{},os||"-"),d("td",{},ae.nationalId||"-"),d("td",{},ae.startYearBE||"-"),d("td",{},Li||"-"),d("td",{style:"font-weight:700;"},ae.colorGroup||"-"),d("td",{},ae.nickname||"-"),d("td",{},Fi||"-"),d("td",{},xi)))});const qt=d("tbody",{},q);$.appendChild(ne),$.appendChild(d("table",{class:"print-table"},ee,qt));const ht=()=>{ze($),window.removeEventListener("afterprint",ht)};window.addEventListener("afterprint",ht),window.print()}},"📄 ดาวน์โหลด PDF");function fe(){const O=k(),$=A()==="subdistrict";Dt.className=`btn btn-sm ${$?"btn-navy":"btn-outline"}`,Dt.setAttribute("aria-pressed",$?"true":"false"),Bt.className=`btn btn-sm ${O==="standard"?"btn-maroon":"btn-outline"}`,x.className=`btn btn-sm ${O==="excel"?"btn-maroon":"btn-outline"}`}function wt(){if(ze(Me),k()==="excel"){const O=["ลำดับ","ชื่อ-นามสกุล ผู้ป่วย","อายุ","วินิจฉัยโรค","รหัส","เลขบัตรประจำตัวประชาชน","ปี พ.ศ. ที่เริ่มเป็น","บ้านเลขที่","หมู่","ตำบล","อำเภอ","จังหวัด","กลุ่มสี","ชื่อเล่น","หมายเหตุ","พิกัด GPS","ภาพถ่าย"];e&&O.push("ผู้บันทึกล่าสุด"),O.push("จัดการ");const $=d("tr",{class:"excel-col-letters"},O.map((H,U)=>d("th",{scope:"col"},String.fromCharCode(65+U)))),Y=d("tr",{},O.map(H=>d("th",{scope:"col"},H)));Me.appendChild($),Me.appendChild(Y)}else{const O=[d("th",{scope:"col"},"ลำดับ"),d("th",{scope:"col"},"ชื่อ-นามสกุล ผู้ป่วย"),d("th",{scope:"col"},"เลขบัตรประจำตัวประชาชน"),d("th",{scope:"col"},"อายุ"),d("th",{scope:"col"},"ที่อยู่"),d("th",{scope:"col"},"กลุ่มสี"),d("th",{scope:"col"},"หมายเหตุ")];e&&O.push(d("th",{scope:"col"},"ผู้บันทึกล่าสุด")),O.push(d("th",{scope:"col"},"จัดการ")),Me.appendChild(d("tr",{},...O))}}function Ge(){Et();const O=n.filter(q=>dt(q));Oe(O);const $=k(),Y=A(),H=Xt();Mt(H);const U=F(),ge=U==="deceased"?"ประวัติผู้เสียชีวิตแล้ว":U==="incarcerated"?"ผู้ติดคุกอยู่":U==="outside"?"อยู่นอกพื้นที่ สภ.บางปลาม้า":"ทะเบียนรายชื่อบุคคลวิกลจริต",ye=Y==="subdistrict"?" • จัดลำดับแบ่งตามตำบล":Y==="severity"?" • เรียงตามระดับสี":"";I.textContent=`${ge} (แสดง ${H.length} จาก ${O.length} รายการในกลุ่มนี้${ye})`,Ze.className=$==="excel"?"data-table excel-mode":"data-table",ke.className=$==="excel"?"table-wrapper excel-wrapper":"table-wrapper",wt(),ze(He);const ne=$==="excel"?e?19:18:e?8:7;if(!H.length){He.appendChild(d("tr",{},d("td",{colspan:String(ne),style:"text-align:center;padding:2rem;color:#64748b;"},"ไม่พบข้อมูลตามเงื่อนไขที่ค้นหา")));return}const Ie={};if(Y==="subdistrict")for(const q of H){const qe=Ft(q);Ie[qe]=(Ie[qe]||0)+1}let ee=null,pe=0;for(const q of H){if(Y==="subdistrict"){const ht=Ft(q);ht!==ee&&(ee=ht,pe=0,He.appendChild(d("tr",{class:"subdistrict-group-row"},d("td",{colspan:String(ne)},d("div",{class:"subdistrict-group-header"},d("span",{},`🏘️ ${ht}`),d("span",{class:"subdistrict-group-count"},`${Ie[ht]} รายการ`)))))),pe+=1}const qe=ar(q.colorGroup),Tt=fs(q),et=qe.key==="red"?"row-red":qe.key==="orange"?"row-orange":qe.key==="yellow"?"row-yellow":qe.key==="green"?"row-green":"",qt=q.photos?.length||0;if($==="excel"){const ht=q.gps?`${Number(q.gps.lat).toFixed(5)}, ${Number(q.gps.lng).toFixed(5)}`:"",ae=Y==="subdistrict"?`${pe}${q.seqNo?` (#${q.seqNo})`:""}`:q.seqNo?String(q.seqNo):"-",ft=[...Tt.map(at=>at.text),q.note||""].filter(Boolean).join(" | "),Ve=[d("td",{class:"excel-num"},ae),d("th",{scope:"row"},q.fullName||"-"),d("td",{},q.age||"-"),d("td",{},q.diagnosis||"-"),d("td",{},q.diagnosisCode||"-"),d("td",{class:"excel-mono"},q.nationalId||"-"),d("td",{},q.startYearBE||"-"),d("td",{},q.addressNo||"-"),d("td",{},q.moo||"-"),d("td",{},q.subdistrict||"-"),d("td",{},q.district||"-"),d("td",{},q.province||"-"),d("td",{},q.colorGroup?d("span",{class:`color-badge ${qe.key}`},qe.short):"-"),d("td",{},q.nickname||"-"),d("td",{},ft||"-"),d("td",{class:"excel-mono"},ht||"-"),d("td",{},qt>0?`${qt} ภาพ`:"-")];if(e){const at=q.updatedBy||q.createdBy;Ve.push(d("td",{},at?.fullName?`${at.fullName} (${at.callsign||"-"})`:"-"))}Ve.push(d("td",{},d("div",{class:"table-actions"},d("button",{type:"button",class:"btn btn-outline btn-sm",onClick:()=>s(q)},"ดู"),d("button",{type:"button",class:"btn btn-navy btn-sm",onClick:()=>i(q)},"แก้ไข")))),He.appendChild(d("tr",{class:et},...Ve))}else{const ht=[q.addressNo,q.moo,q.subdistrict].filter(Boolean).join(" "),ft=[Y==="subdistrict"?d("td",{"data-label":"ลำดับ"},d("strong",{},String(pe)),q.seqNo?d("span",{class:"muted-sub"},`เดิม #${q.seqNo}`):null):d("td",{"data-label":"ลำดับ"},q.seqNo?String(q.seqNo):"-"),d("th",{scope:"row"},q.fullName||"-",q.nickname?d("span",{class:"muted-sub"},`ชื่อเล่น: ${q.nickname}`):null,Tt.length?d("div",{class:"status-badges-wrap",style:"margin-top:3px;"},Tt.map(Ve=>d("span",{class:`status-badge ${Ve.key}`},Ve.text))):null,qt>0||q.gps?d("span",{class:"muted-sub"},`${qt>0?`📷 ${qt} `:""}${q.gps?"📍 มีพิกัด GPS":""}`):null),d("td",{"data-label":"เลขบัตร ปชช."},q.nationalId||"-"),d("td",{"data-label":"อายุ"},q.age?`${q.age} ปี`:"-"),d("td",{"data-label":"ที่อยู่"},ht||"-"),d("td",{"data-label":"กลุ่มสี"},d("span",{class:`color-badge ${qe.key}`},qe.short)),d("td",{"data-label":"หมายเหตุ"},q.note||"-")];if(e){const Ve=q.updatedBy||q.createdBy;ft.push(d("td",{"data-label":"ผู้บันทึกล่าสุด"},Ve?.fullName||"-",Ve?.callsign?d("span",{class:"muted-sub"},`${Ve.callsign} (${Ve.username})`):null))}ft.push(d("td",{"data-label":"จัดการ"},d("div",{class:"table-actions"},d("button",{type:"button",class:"btn btn-outline btn-sm",onClick:()=>s(q)},"ดู"),d("button",{type:"button",class:"btn btn-navy btn-sm",onClick:()=>i(q)},"แก้ไข"),d("button",{type:"button",class:"btn btn-danger-outline btn-sm",onClick:()=>r(q)},"ลบ")))),He.appendChild(d("tr",{class:et},...ft))}}}ke.appendChild(Ze);const Fs=d("section",{class:"table-card"},d("div",{class:"table-toolbar"},I,d("div",{class:"toolbar-actions"},Dt,Bt,x,ie,$e)),ke);return v.appendChild(E),v.appendChild(w),v.appendChild(qn),v.appendChild(Fs),fe(),Ge(),v}function uf(n){if("closedBy"in HTMLDialogElement.prototype)return;const e=s=>{const i=n.getBoundingClientRect();return s.clientX<i.left||s.clientX>i.right||s.clientY<i.top||s.clientY>i.bottom};let t=!1;n.addEventListener("pointerdown",s=>{t=e(s)}),n.addEventListener("pointerup",s=>{t&&e(s)&&n.close("")})}let vt=null,Ut=null,hs=null;function sI(){return hs||(hs=d("dialog",{class:"lightbox-dialog",closedby:"any","aria-label":"ดูภาพถ่ายขนาดเต็ม"}),uf(hs),document.body.appendChild(hs),hs)}function df(n,e="ภาพถ่าย"){const t=sI();ze(t),t.appendChild(d("div",{class:"dialog-header"},d("h1",{},e),d("button",{type:"button",class:"dialog-close-btn","aria-label":"ปิดหน้าต่างภาพถ่าย",onClick:()=>t.close()},"✕"))),t.appendChild(d("img",{src:n,alt:e,class:"lightbox-img"})),t.showModal()}function iI(n,{isAdmin:e,onEdit:t,onDelete:s}){vt||(vt=d("dialog",{id:"patient-detail-dialog",closedby:"any","aria-labelledby":"patient-detail-title"}),uf(vt),document.body.appendChild(vt)),ze(vt);const i=ar(n.colorGroup),r=fs(n),a=[n.addressNo?`บ้านเลขที่ ${n.addressNo}`:"",n.moo||"",n.subdistrict||"",n.district||"",n.province||""].filter(Boolean),l=[["ลำดับในทะเบียน",n.seqNo?`#${n.seqNo}`:"-"],["เลขบัตรประจำตัวประชาชน",n.nationalId||"-"],["ชื่อ - นามสกุล ผู้ป่วย",n.fullName||"-"],["ชื่อเล่น",n.nickname||"-"],["อายุ (ปี)",n.age?`${n.age} ปี`:"-"],["ปี พ.ศ. ที่เริ่มเป็น",n.startYearBE||"-"],["กลุ่มสีความรุนแรง",i.label],["สถานะปัจจุบัน",r],["วินิจฉัยโรค / รหัส (จากไฟล์เดิม)",[n.diagnosis,n.diagnosisCode].filter(Boolean).join(" / ")||"-"],["ที่อยู่ปัจจุบัน",a.join(" ")||"-"],["หมายเหตุ",n.note||"-"]],u=[d("div",{class:"detail-grid"},l.map(([p,m])=>{let _;return p==="กลุ่มสีความรุนแรง"?_=d("div",{class:"detail-value"},d("span",{class:`color-badge ${i.key}`},m)):p==="สถานะปัจจุบัน"?_=d("div",{class:"detail-value status-badges-wrap"},m.length?m.map(A=>d("span",{class:`status-badge ${A.key}`},A.text)):d("span",{class:"status-badge active"},"✅ ยังมีชีวิตในพื้นที่")):_=d("div",{class:"detail-value"},m),d("div",{class:"detail-item"},d("div",{class:"detail-label"},p),_)}))];if(n.gps?.lat&&n.gps?.lng){const p=`https://www.google.com/maps?q=${encodeURIComponent(`${n.gps.lat},${n.gps.lng}`)}`;u.push(d("div",{class:"detail-item"},d("div",{class:"detail-label"},"พิกัดสถานที่ (GPS)"),d("div",{class:"detail-value"},`${Number(n.gps.lat).toFixed(6)}, ${Number(n.gps.lng).toFixed(6)} `,d("a",{href:p,target:"_blank",rel:"noopener noreferrer",class:"btn btn-outline btn-sm",style:"margin-inline-start: 0.5rem;"},"🗺️ เปิดใน Google Maps"))))}const f=Array.isArray(n.photos)?n.photos:[];if(f.length&&u.push(d("div",{class:"detail-item"},d("div",{class:"detail-label"},`ภาพถ่าย (${f.length} ภาพ)`),d("div",{class:"photo-preview-grid"},f.map((p,m)=>d("div",{class:"photo-thumb"},d("img",{src:p.dataUrl||p.url,alt:p.name||`ภาพถ่าย ${m+1}`,onClick:()=>df(p.dataUrl||p.url,p.name||`ภาพถ่าย ${m+1}`)})))))),e){const p=n.createdBy||{},m=n.updatedBy||{};u.push(d("div",{class:"audit-box"},d("h2",{},"🛡️ ข้อมูลการลงรายการ (สำหรับแอดมินตรวจสอบ)"),d("div",{},d("strong",{},"ผู้บันทึกตั้งต้น: "),`${p.fullName||"-"} (${p.callsign||"-"} | บัญชี: ${p.username||"-"})`),d("div",{},d("strong",{},"เวลาบันทึกตั้งต้น: "),wn(n.createdAt)),d("div",{style:"margin-top: 0.35rem;"},d("strong",{},"ผู้แก้ไขล่าสุด: "),`${m.fullName||"-"} (${m.callsign||"-"} | บัญชี: ${m.username||"-"})`),d("div",{},d("strong",{},"เวลาแก้ไขล่าสุด: "),wn(n.updatedAt))))}vt.appendChild(d("div",{class:"dialog-header"},d("h1",{id:"patient-detail-title"},`ข้อมูลบุคคล: ${n.fullName||"ไม่ระบุชื่อ"}`),d("button",{type:"button",class:"dialog-close-btn","aria-label":"ปิดหน้าต่าง",onClick:()=>vt.close()},"✕"))),vt.appendChild(d("div",{class:"dialog-body"},...u)),vt.appendChild(d("div",{class:"dialog-footer"},d("button",{type:"button",class:"btn btn-danger-outline",onClick:()=>{vt.close(),s?.(n)}},"🗑️ ลบข้อมูล"),d("button",{type:"button",class:"btn btn-navy",onClick:()=>{vt.close(),t?.(n)}},"✏️ แก้ไขข้อมูล"),d("button",{type:"button",class:"btn btn-outline",onClick:()=>vt.close()},"ปิด"))),vt.showModal()}function da({title:n,message:e,confirmLabel:t="ยืนยันลบข้อมูล",danger:s=!0}){return new Promise(i=>{Ut||(Ut=d("dialog",{id:"confirm-action-dialog",class:"confirm-dialog","aria-labelledby":"confirm-dialog-title"}),document.body.appendChild(Ut)),ze(Ut);const r=d("button",{type:"submit",value:"cancel",class:"btn btn-outline",autofocus:!0},"ยกเลิก"),a=d("button",{type:"submit",value:"confirm",class:s?"btn btn-danger":"btn btn-navy"},t),l=d("form",{method:"dialog"},d("div",{class:"dialog-header"},d("h1",{id:"confirm-dialog-title"},n)),d("div",{class:"dialog-body"},d("p",{style:"margin:0;"},e)),d("div",{class:"dialog-footer"},r,a));Ut.appendChild(l);const u=()=>{const f=Ut.returnValue==="confirm";Ut.returnValue="",Ut.removeEventListener("close",u),i(f)};Ut.addEventListener("close",u),Ut.showModal()})}function rI({patients:n,initialPatient:e=null,prefillQuery:t="",onSaved:s,onDeletePatient:i,onResetToNew:r}){let a=e,l=Array.isArray(e?.photos)?[...e.photos]:[],u=e?.gps?{...e.gps}:null;const f=d("div",{class:"alert-banner info",hidden:!0,role:"status"}),p=d("p",{class:"form-sheet-mode"},a?`โหมดแก้ไขข้อมูล: ${a.fullName} (ลำดับที่ ${a.seqNo||"-"})`:"เพิ่มข้อมูลใหม่ หรือค้นหาด้วยเลขบัตรประชาชนเพื่อแก้ไขข้อมูลเดิม"),m=a?"":Ot(t),_=a?a.nationalId||"":m.length>=5?Fo(m):"",A=d("input",{type:"text",id:"pf-national-id",name:"nationalId",required:!0,inputmode:"numeric",autocorrect:"off",autocapitalize:"none",spellcheck:"false",maxlength:"17",placeholder:"X-XXXX-XXXXX-XX-X",value:_,"data-error":"pf-national-id-error"});A.addEventListener("input",()=>{const x=Fo(A.value);A.value!==x&&(A.value=x),A.setCustomValidity("")});const R=d("button",{type:"button",class:"btn btn-slate"},"🔍 ค้นหา"),k=!!(a&&!Ot(a.nationalId)),D=d("input",{type:"checkbox",id:"pf-no-national-id",name:"noNationalId",checked:k});function F(){const x=D.checked;A.required=!x,A.disabled=x,R.disabled=x,x?(A.value="",A.placeholder="ไม่มีข้อมูลเลขบัตรประชาชน",A.setCustomValidity(""),A.classList.remove("user-invalid-fallback"),A.setAttribute("aria-invalid","false")):A.placeholder="X-XXXX-XXXXX-XX-X"}D.addEventListener("change",F),F();const G=!a&&m.length<5?t:"",z=d("input",{type:"text",id:"pf-fullname",name:"fullName",required:!0,autocomplete:"name",placeholder:"เช่น นายสมชาย ใจดี",value:a?.fullName||G||"","data-error":"pf-fullname-error"}),W=d("input",{type:"text",id:"pf-nickname",name:"nickname",placeholder:"ชื่อเล่น (ถ้ามี)",value:a?.nickname||""}),de=d("input",{type:"text",id:"pf-age",name:"age",inputmode:"decimal",placeholder:"เช่น 35",value:a?.age||""}),Z=d("input",{type:"text",id:"pf-start-year",name:"startYearBE",inputmode:"numeric",maxlength:"4",placeholder:"เช่น 2568",value:a?.startYearBE||""}),b=d("select",{id:"pf-color",name:"colorGroup"},d("option",{value:""},"- เลือกระดับความรุนแรง -"),d("option",{value:"แดง"},"🔴 แดง — อันตรายสูง / คลุ่มคลั่ง / เคยก่อเหตุรุนแรง"),d("option",{value:"ส้ม"},"🟠 ส้ม — เฝ้าระวัง / มีความเสี่ยงสูง"),d("option",{value:"เหลือง"},"🟡 เหลือง — ติดตามอาการ"),d("option",{value:"เขียว"},"🟢 เขียว — อาการคงที่ / ทั่วไป"),d("option",{value:"ทดสอบ"},"ทดสอบ"));b.value=a?.colorGroup||"";const y=d("input",{type:"text",id:"pf-address-no",name:"addressNo",placeholder:"เช่น 123/4",value:a?.addressNo||""}),v=d("input",{type:"text",id:"pf-moo",name:"moo",placeholder:"เช่น ม.5",value:a?.moo||""}),E=Array.from(new Set([...Fu,...n.map(x=>String(x.subdistrict||"").trim()).filter(Boolean)])),w=d("select",{id:"pf-subdistrict",name:"subdistrict"},d("option",{value:""},"- เลือกตำบล -"),...E.map(x=>d("option",{value:x},x)),d("option",{value:"__OTHER__"},"อื่นๆ (ระบุเอง...)")),T=d("input",{type:"text",id:"pf-subdistrict-other",name:"subdistrictOther",placeholder:"พิมพ์ชื่อตำบล เช่น ต.โคกคราม",hidden:!0,style:"margin-top: 0.4rem;"});function I(x){const ie=String(x||"").trim();ie?E.includes(ie)?(w.value=ie,T.value="",T.hidden=!0):(w.value="__OTHER__",T.value=ie,T.hidden=!1):(w.value="",T.value="",T.hidden=!0)}function ke(){return w.value==="__OTHER__"?T.value.trim():w.value}w.addEventListener("change",()=>{const x=w.value==="__OTHER__";T.hidden=!x,x&&T.focus()}),I(a?.subdistrict||"");const Me=d("input",{type:"text",id:"pf-district",name:"district",placeholder:"เช่น อ.บางปลาม้า",value:a?.district||(a?"":"อ.บางปลาม้า")}),He=d("input",{type:"text",id:"pf-province",name:"province",placeholder:"เช่น จ.สุพรรณบุรี",value:a?.province||(a?"":"จ.สุพรรณบุรี")}),Ze=d("textarea",{id:"pf-note",name:"note",placeholder:"ระบุข้อมูลเพิ่มเติม (ถ้ามี)"});Ze.value=a?.note||"";const ce=a?en(a):{isDeceased:!1,isIncarcerated:!1,isOutsideArea:!1},Be=d("input",{type:"checkbox",id:"pf-is-deceased",name:"isDeceased",checked:ce.isDeceased}),St=d("input",{type:"checkbox",id:"pf-is-incarcerated",name:"isIncarcerated",checked:ce.isIncarcerated}),se=d("input",{type:"checkbox",id:"pf-is-outside-area",name:"isOutsideArea",checked:ce.isOutsideArea}),ve=d("input",{type:"file",id:"pf-photos",name:"photos",accept:"image/*",multiple:!0}),we=d("div",{class:"photo-preview-grid"}),qn=d("span",{class:"field-hint"},"ระบบจะย่อขนาดภาพอัตโนมัติเพื่อจัดเก็บใน Firestore (แนะนำไม่เกิน 4-5 ภาพต่อรายการ)");function dt(){ze(we),l.forEach((x,ie)=>{we.appendChild(d("div",{class:"photo-thumb"},d("img",{src:x.dataUrl||x.url,alt:x.name||`ภาพที่ ${ie+1}`,onClick:()=>df(x.dataUrl||x.url,x.name||`ภาพที่ ${ie+1}`)}),d("button",{type:"button",class:"photo-remove-btn","aria-label":`ลบภาพ ${x.name||ie+1}`,onClick:()=>{l.splice(ie,1),dt()}},"✕")))})}ve.addEventListener("change",async()=>{const x=Array.from(ve.files||[]);if(x.length){for(const ie of x){if(l.length>=6){Ee("แนบภาพได้สูงสุด 6 ภาพต่อรายการ","error");break}try{const $e=await xf(ie);l.push($e)}catch($e){Ee($e.message,"error")}}ve.value="",dt()}});const Et=d("button",{type:"button",class:"btn btn-maroon btn-full"},"📌 ดึงพิกัด GPS ปัจจุบัน"),Oe=d("input",{type:"text",id:"pf-coords",name:"coords",autocorrect:"off",autocapitalize:"none",spellcheck:"false",placeholder:"ละติจูด, ลองจิจูด (ไม่บังคับ)",value:u&&typeof u.lat=="number"&&typeof u.lng=="number"?`${u.lat}, ${u.lng}`:""}),bt=d("div",{class:"gps-status-box",role:"status"});function Ft(x){const ie=String(x||"").trim();if(!ie)return{empty:!0,valid:!0,gps:null};const $e=ie.split(/[,\s]+/).filter(Boolean);if($e.length!==2)return{empty:!1,valid:!1,gps:null};const fe=Number($e[0]),wt=Number($e[1]);return!Number.isFinite(fe)||!Number.isFinite(wt)||fe<-90||fe>90||wt<-180||wt>180?{empty:!1,valid:!1,gps:null}:{empty:!1,valid:!0,gps:{lat:fe,lng:wt,capturedAt:u?.capturedAt||new Date().toISOString()}}}function hn(){Oe.setCustomValidity("");const x=Ft(Oe.value);u=x.valid?x.gps:null,yt()}Oe.addEventListener("input",hn);function yt(){if(ze(bt),u&&typeof u.lat=="number"&&typeof u.lng=="number"){bt.className="gps-status-box captured";const x=`https://www.google.com/maps?q=${encodeURIComponent(`${u.lat},${u.lng}`)}`;bt.appendChild(d("span",{},`📍 พิกัด: ${u.lat.toFixed(6)}, ${u.lng.toFixed(6)}`)),bt.appendChild(d("div",{style:"display:flex;gap:0.4rem;"},d("a",{href:x,target:"_blank",rel:"noopener noreferrer",class:"btn btn-outline btn-sm"},"เปิดแผนที่"),d("button",{type:"button",class:"btn btn-danger-outline btn-sm",onClick:()=>{u=null,Oe.value="",Oe.setCustomValidity(""),yt()}},"ล้างพิกัด")))}else bt.className="gps-status-box",bt.textContent="ยังไม่ได้ระบุพิกัดตำแหน่ง (ไม่บังคับใส่)"}Et.addEventListener("click",()=>{if(!navigator.geolocation){Ee("อุปกรณ์หรือเบราว์เซอร์นี้ไม่รองรับการดึงพิกัด GPS","error");return}Et.disabled=!0,Et.textContent="⏳ กำลังดึงพิกัด GPS...",navigator.geolocation.getCurrentPosition(x=>{u={lat:x.coords.latitude,lng:x.coords.longitude,accuracy:Math.round(x.coords.accuracy||0),capturedAt:new Date().toISOString()},Oe.value=`${u.lat.toFixed(6)}, ${u.lng.toFixed(6)}`,Oe.setCustomValidity(""),Et.disabled=!1,Et.textContent="📌 ดึงพิกัด GPS ปัจจุบัน",yt(),Ee("ดึงพิกัด GPS สำเร็จแล้ว","success")},x=>{Et.disabled=!1,Et.textContent="📌 ดึงพิกัด GPS ปัจจุบัน";const ie=x.code===1?"กรุณาอนุญาตการเข้าถึงตำแหน่ง (Location) ในเบราว์เซอร์":"ไม่สามารถรับสัญญาณ GPS ได้ในขณะนี้";Ee(ie,"error")},{enableHighAccuracy:!0,timeout:12e3,maximumAge:0})});function Xt(x){a=x,D.checked=!Ot(x.nationalId),F(),A.value=x.nationalId||"",z.value=x.fullName||"",W.value=x.nickname||"",de.value=x.age||"",Z.value=x.startYearBE||"",b.value=x.colorGroup||"",y.value=x.addressNo||"",v.value=x.moo||"",I(x.subdistrict||""),Me.value=x.district||"",He.value=x.province||"",Ze.value=x.note||"";const ie=en(x);Be.checked=ie.isDeceased,St.checked=ie.isIncarcerated,se.checked=ie.isOutsideArea,l=Array.isArray(x.photos)?[...x.photos]:[],u=x.gps?{...x.gps}:null,Oe.value=u&&typeof u.lat=="number"&&typeof u.lng=="number"?`${u.lat}, ${u.lng}`:"",Oe.setCustomValidity(""),p.textContent=`โหมดแก้ไขข้อมูล: ${x.fullName} (ลำดับที่ ${x.seqNo||"-"})`,dt(),yt(),Dt()}R.addEventListener("click",()=>{const x=Ot(A.value);if(x.length<5){f.className="alert-banner warning",f.textContent="กรุณากรอกเลขบัตรประจำตัวประชาชนอย่างน้อย 5 หลักเพื่อค้นหา",f.hidden=!1,A.focus();return}const ie=n.find($e=>{const fe=$e.nationalIdDigits||Ot($e.nationalId);return fe===x||x.length>=8&&fe.includes(x)});ie?(Xt(ie),f.className="alert-banner warning",f.textContent=`⚠️ พบข้อมูลเดิมในระบบแล้ว: "${ie.fullName}" — โหลดข้อมูลเข้าสู่โหมดแก้ไขเรียบร้อย`,f.hidden=!1):(a=null,p.textContent="ไม่พบเลขบัตรนี้ในระบบ — พร้อมเพิ่มข้อมูลบุคคลใหม่",f.className="alert-banner success",f.textContent="✅ ไม่พบเลขบัตรประชาชนนี้ในระบบเดิม สามารถกรอกข้อมูลเพื่อเพิ่มรายชื่อใหม่ได้ทันที",f.hidden=!1,Dt(),z.focus())});const Pt=d("button",{type:"submit",class:"btn btn-navy btn-full"},"💾 บันทึกข้อมูล"),Mt=d("div",{class:"form-secondary-actions"});function Dt(){ze(Mt),Mt.appendChild(d("button",{type:"button",class:"btn btn-outline btn-sm",onClick:()=>r?.()},"🔄 ล้างฟอร์ม (เพิ่มรายใหม่)")),a&&Mt.appendChild(d("button",{type:"button",class:"btn btn-danger-outline btn-sm",onClick:()=>i?.(a)},"🗑️ ลบข้อมูลผู้ป่วยรายนี้"))}const Bt=d("form",{class:"form-sheet-body",method:"post","aria-labelledby":"patient-form-heading"},f,d("div",{class:"field"},d("label",{for:"pf-national-id"},"เลขบัตรประจำตัวประชาชน",d("span",{class:"req-star","aria-hidden":"true"},"*")),d("div",{class:"input-with-action"},A,R),d("div",{id:"pf-national-id-error",class:"error-msg"},d("span",{role:"img","aria-label":"ข้อผิดพลาด"},"⚠"),' กรุณากรอกเลขบัตรประจำตัวประชาชน 13 หลัก หรือติ๊ก "ไม่มีข้อมูล"'),d("label",{for:"pf-no-national-id",class:"inline-checkbox-row"},D,d("span",{},"ไม่มีข้อมูลเลขบัตรประชาชน (ไม่ได้ขอมา / ไม่ทราบเลขบัตร)"))),d("div",{class:"form-grid-2"},d("div",{class:"field"},d("label",{for:"pf-fullname"},"ชื่อ - นามสกุล ผู้ป่วย",d("span",{class:"req-star","aria-hidden":"true"},"*")),z,d("div",{id:"pf-fullname-error",class:"error-msg"},d("span",{role:"img","aria-label":"ข้อผิดพลาด"},"⚠")," กรุณากรอกชื่อ - นามสกุล ผู้ป่วย")),d("div",{class:"field"},d("label",{for:"pf-nickname"},"ชื่อเล่น"),W)),d("div",{class:"form-grid-2"},d("div",{class:"field"},d("label",{for:"pf-age"},"อายุ (ปี)"),de),d("div",{class:"field"},d("label",{for:"pf-start-year"},"ปี พ.ศ. ที่เริ่มเป็น"),Z)),d("div",{class:"field"},d("label",{for:"pf-color"},"กลุ่มสี"),b),d("div",{class:"form-grid-2"},d("div",{class:"field"},d("label",{for:"pf-address-no"},"ที่อยู่ (บ้านเลขที่)"),y),d("div",{class:"field"},d("label",{for:"pf-moo"},"หมู่"),v)),d("div",{class:"form-grid-3"},d("div",{class:"field"},d("label",{for:"pf-subdistrict"},"ตำบล"),w,T),d("div",{class:"field"},d("label",{for:"pf-district"},"อำเภอ"),Me),d("div",{class:"field"},d("label",{for:"pf-province"},"จังหวัด"),He)),d("div",{class:"field"},d("label",{for:"pf-note"},"หมายเหตุ"),Ze),d("fieldset",{class:"status-fieldset"},d("legend",{},"สถานะปัจจุบัน (เพื่อแยกออกจากทะเบียนผู้ยังมีชีวิตในพื้นที่)"),d("label",{for:"pf-is-deceased",class:"inline-checkbox-row"},Be,d("span",{},"⚰️ เสียชีวิตแล้ว (ย้ายไปเก็บในประวัติผู้เสียชีวิต ไม่รวมในยอดผู้มีชีวิต)")),d("label",{for:"pf-is-incarcerated",class:"inline-checkbox-row"},St,d("span",{},"⛓️ ติดคุกอยู่ / ถูกจำคุก")),d("label",{for:"pf-is-outside-area",class:"inline-checkbox-row"},se,d("span",{},"📍 อยู่นอกพื้นที่ สภ.บางปลาม้า"))),d("div",{class:"field"},d("label",{for:"pf-photos"},"ภาพถ่าย (เลือกได้หลายภาพ)"),qn,d("div",{class:"file-picker-box"},ve),we),d("div",{class:"field gps-section"},d("label",{for:"pf-coords"},"พิกัดสถานที่ (ไม่บังคับ)"),Et,Oe,bt),Pt,Mt);return Bt.addEventListener("submit",async x=>{x.preventDefault();const ie=D.checked?"":Ot(A.value);!D.checked&&ie.length!==13?A.setCustomValidity("กรุณากรอกเลขบัตรประจำตัวประชาชนให้ครบ 13 หลัก หรือติ๊กไม่มีข้อมูล"):A.setCustomValidity("");const $e=Ft(Oe.value);if($e.valid?(Oe.setCustomValidity(""),u=$e.gps):Oe.setCustomValidity('กรุณากรอกพิกัดในรูปแบบ "ละติจูด, ลองจิจูด" เช่น 14.403215, 100.145678'),!Bt.reportValidity()){Bt.querySelector(":invalid")?.focus();return}if(!a&&ie.length===13){const fe=n.find(wt=>(wt.nationalIdDigits||Ot(wt.nationalId))===ie);if(fe){f.className="alert-banner error",f.textContent=`พบเลขบัตรประชาชนนี้ซ้ำกับ "${fe.fullName}" ในระบบแล้ว กรุณากดปุ่ม "🔍 ค้นหา" เพื่อโหลดข้อมูลเดิมมาแก้ไข`,f.hidden=!1,A.focus();return}}Pt.disabled=!0,Pt.textContent="⏳ กำลังบันทึกข้อมูล...";try{const fe=await Qe.savePatient({nationalId:A.value,fullName:z.value,nickname:W.value,age:de.value,startYearBE:Z.value,colorGroup:b.value,addressNo:y.value,moo:v.value,subdistrict:ke(),district:Me.value,province:He.value,note:Ze.value,isDeceased:Be.checked,isIncarcerated:St.checked,isOutsideArea:se.checked,photos:l,gps:u},a);Ee(fe.mode==="update"?`อัปเดตข้อมูล "${fe.patient.fullName}" เรียบร้อยแล้ว`:`เพิ่มข้อมูล "${fe.patient.fullName}" เข้าสู่ระบบเรียบร้อยแล้ว`,"success"),s?.(fe)}catch(fe){f.className="alert-banner error",f.textContent=fe?.message||"เกิดข้อผิดพลาดในการบันทึกข้อมูล",f.hidden=!1,Pt.disabled=!1,Pt.textContent="💾 บันทึกข้อมูล"}}),dt(),yt(),Dt(),d("div",{class:"form-sheet-wrap"},d("section",{class:"form-sheet"},d("header",{class:"form-sheet-header"},d("h1",{id:"patient-form-heading"},"ระบบจัดการข้อมูลบุคคลวิกลจริต"),p),Bt))}const oI={CREATE:"เพิ่มข้อมูล",UPDATE:"แก้ไขข้อมูล",DELETE:"ลบข้อมูล",RESTORE:"กู้คืนข้อมูล",SEED_IMPORT:"นำเข้าตั้งต้น",OFFICER_UPDATE:"จัดการตำรวจ"};function aI({logs:n,officers:e,patients:t,initialSubTab:s="logs",onSubTabChange:i}){let r=s,a="ALL",l="",u="";const f=F=>{r=F,i?.(F)},p=d("div",{}),m=d("div",{});function _(){return d("div",{class:"admin-subtabs"},d("button",{type:"button",class:`btn ${r==="logs"?"btn-maroon":"btn-outline"}`,onClick:()=>{f("logs"),D()}},`📋 ประวัติการลงข้อมูลตำรวจ (${n.length})`),d("button",{type:"button",class:`btn ${r==="officers"?"btn-maroon":"btn-outline"}`,onClick:()=>{f("officers"),D()}},`👮 รายชื่อตำรวจที่มีสิทธิ์เข้าใช้ (${e.length} นาย)`),d("button",{type:"button",class:`btn ${r==="byOfficer"?"btn-maroon":"btn-outline"}`,onClick:()=>{f("byOfficer"),D()}},"📊 สรุปผู้ลงข้อมูลแต่ละรายชื่อ"))}function A(){const F=d("input",{type:"search",placeholder:"ค้นหาชื่อตำรวจ, นามเรียกขาน, เบอร์โทร, หรือชื่อผู้ป่วย...",value:l}),G=d("select",{"aria-label":"กรองตามประเภทการกระทำ"},d("option",{value:"ALL"},"ทุกการกระทำ"),d("option",{value:"CREATE"},"เพิ่มข้อมูล"),d("option",{value:"UPDATE"},"แก้ไขข้อมูล"),d("option",{value:"DELETE"},"ลบข้อมูล"),d("option",{value:"RESTORE"},"กู้คืนข้อมูล"),d("option",{value:"OFFICER_UPDATE"},"จัดการรายชื่อตำรวจ"));G.value=a;const z=d("tbody",{});function W(){ze(z);const Z=l.trim().toLowerCase(),b=n.filter(y=>a!=="ALL"&&y.action!==a?!1:Z?[y.actor?.fullName,y.actor?.callsign,y.actor?.username,y.targetName,y.targetNationalId,y.summary].filter(Boolean).join(" ").toLowerCase().includes(Z):!0);if(!b.length){z.appendChild(d("tr",{},d("td",{colspan:"6",style:"text-align:center;padding:2rem;color:#64748b;"},"ยังไม่มีประวัติการเพิ่ม/แก้ไข/ลบข้อมูลในระบบ")));return}for(const y of b){const v=y.actor||{},w=!!(y.previousSnapshot&&(y.action==="DELETE"||y.action==="UPDATE"))?d("button",{type:"button",class:"btn btn-navy btn-sm",onClick:async()=>{const T=y.action==="DELETE"?"ลบ":"แก้ไข";if(await da({title:"ยืนยันการกู้คืนข้อมูลเดิม",message:`ต้องการกู้คืนข้อมูลของ "${y.targetName||"-"}" กลับเป็นสภาพก่อนที่ ${v.fullName||"-"} จะ${T} เมื่อ ${wn(y.timestamp)} ใช่หรือไม่?`,confirmLabel:"↩️ ยืนยันกู้คืนข้อมูล",danger:!1}))try{await Qe.restoreFromAuditLog(y),Ee(`กู้คืนข้อมูล "${y.targetName}" สำเร็จแล้ว`,"success")}catch(ke){Ee(ke?.message||"กู้คืนข้อมูลไม่สำเร็จ","error")}}},y.action==="DELETE"?"↩️ กู้คืนข้อมูลเดิม":"↩️ ย้อนกลับค่าเดิม"):d("span",{style:"color:#94a3b8;font-size:0.82rem;"},"-");z.appendChild(d("tr",{},d("td",{"data-label":"วัน-เวลา"},wn(y.timestamp)),d("th",{scope:"row"},v.fullName||"-",d("span",{class:"muted-sub"},`${v.callsign||"-"} | บัญชี: ${v.username||"-"}`)),d("td",{"data-label":"การดำเนินการ"},d("span",{class:`action-badge ${y.action}`},oI[y.action]||y.action)),d("td",{"data-label":"บุคคลที่ถูกจัดการ"},d("strong",{},y.targetName||"-"),d("span",{class:"muted-sub"},`เลขบัตร/อ้างอิง: ${y.targetNationalId||"-"}`)),d("td",{"data-label":"รายละเอียด"},y.summary||"-"),d("td",{"data-label":"กู้คืน"},w)))}}F.addEventListener("input",()=>{l=F.value,W()}),G.addEventListener("change",()=>{a=G.value,W()}),W();const de=Qe.getMode()==="firebase"?d("button",{type:"button",class:"btn btn-outline btn-sm",onClick:async Z=>{const b=Z.currentTarget;b.disabled=!0,b.textContent="⏳ กำลังซิงค์ข้อมูลตั้งต้น...";try{const y=await Qe.ensureFirebaseSeededIfEmpty(!0);Ee(`ซิงค์ข้อมูลตั้งต้นสำเร็จ (ตำรวจ ${y.officersSeeded} นาย, รายชื่อ ${y.patientsSeeded} รายการ)`,"success")}catch(y){Ee(y?.message||"ซิงค์ข้อมูลไม่สำเร็จ","error")}finally{b.disabled=!1,b.textContent="☁️ ซิงค์ข้อมูลตั้งต้นขึ้น Firebase"}}},"☁️ ซิงค์ข้อมูลตั้งต้นขึ้น Firebase"):null;return d("div",{},d("div",{class:"search-panel"},d("div",{style:"display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.5rem;margin-bottom:0.75rem;"},d("h2",{style:"margin:0;"},"🛡️ ตรวจสอบประวัติการลงข้อมูลของเจ้าหน้าที่ตำรวจ"),de),d("div",{class:"search-row"},F,G)),d("section",{class:"table-card"},d("div",{class:"table-toolbar"},d("h2",{id:"audit-table-caption"},"บันทึกกิจกรรมล่าสุด (Audit Log)")),d("div",{class:"table-wrapper",tabindex:"0",role:"region","aria-labelledby":"audit-table-caption"},d("table",{class:"data-table"},d("caption",{},"ประวัติการบันทึก แก้ไข และลบข้อมูลบุคคลวิกลจริต"),d("thead",{},d("tr",{},d("th",{scope:"col"},"วัน-เวลา"),d("th",{scope:"col"},"เจ้าหน้าที่ตำรวจผู้ดำเนินการ"),d("th",{scope:"col"},"การกระทำ"),d("th",{scope:"col"},"ข้อมูลบุคคล"),d("th",{scope:"col"},"รายละเอียดการเปลี่ยนแปลง"),d("th",{scope:"col"},"กู้คืน"))),z))))}function R(){const F=t.filter(W=>W.updatedBy?.role&&W.updatedBy.role!=="system"),G=d("tbody",{}),z=F.length?F:t.slice(0,30);for(const W of z){const de=W.createdBy||{},Z=W.updatedBy||{};G.appendChild(d("tr",{},d("th",{scope:"row"},W.fullName||"-",d("span",{class:"muted-sub"},W.nationalId||"-")),d("td",{"data-label":"ผู้สร้างรายการ"},de.fullName||"-",d("span",{class:"muted-sub"},`${de.callsign||"-"} (${de.username||"-"})`)),d("td",{"data-label":"ผู้แก้ไขล่าสุด"},Z.fullName||"-",d("span",{class:"muted-sub"},`${Z.callsign||"-"} (${Z.username||"-"})`)),d("td",{"data-label":"อัปเดตล่าสุดเมื่อ"},wn(W.updatedAt))))}return d("section",{class:"table-card"},d("div",{class:"table-toolbar"},d("h2",{id:"by-officer-caption"},F.length?`รายการที่เจ้าหน้าที่ตำรวจเพิ่ม/ปรับปรุงข้อมูล (${F.length} รายการ)`:"ยังไม่มีรายการที่แก้ไขเพิ่มเติมจากไฟล์ตั้งต้น (แสดงตัวอย่าง 30 รายการแรก)")),d("div",{class:"table-wrapper",tabindex:"0",role:"region","aria-labelledby":"by-officer-caption"},d("table",{class:"data-table"},d("caption",{},"สรุปผู้ลงข้อมูลและผู้แก้ไขล่าสุดของบุคคลวิกลจริต"),d("thead",{},d("tr",{},d("th",{scope:"col"},"ผู้ป่วย"),d("th",{scope:"col"},"ผู้บันทึกตั้งต้น"),d("th",{scope:"col"},"ผู้แก้ไขล่าสุด"),d("th",{scope:"col"},"เวลาล่าสุด"))),G)))}function k(){let F=null;const G=d("h2",{style:"margin:0 0 0.35rem;font-size:1rem;"},"➕ เพิ่มข้าราชการตำรวจที่มีสิทธิ์เข้าสู่ระบบ"),z=d("p",{class:"field-hint",style:"margin:0 0 0.85rem;"},"เพิ่มเบอร์โทรศัพท์เพื่อใช้เป็น Username เข้าสู่ระบบได้เลย (รหัสผ่านเริ่มต้นสำหรับตำรวจทุกนายคือ 1234)"),W=d("input",{type:"text",required:!0,placeholder:"เช่น ส.ต.ท.สมชาย ใจดี"}),de=d("input",{type:"text",required:!0,inputmode:"numeric",placeholder:"0812345678"}),Z=d("input",{type:"text",placeholder:"เช่น ผบ.หมู่(ป.)ฯ"}),b=d("input",{type:"text",placeholder:"เช่น ปลาม้า 2135"}),y=d("input",{type:"text",placeholder:"เช่น ย้ายมาใหม่ / ปฏิบัติหน้าที่..."}),v=d("select",{},d("option",{value:"ชั้นสัญญาบัตร"},"ชั้นสัญญาบัตร"),d("option",{value:"ชั้นประทวน"},"ชั้นประทวน"),d("option",{value:"ช่วยราชการ คฝ."},"ช่วยราชการ คฝ."));v.value="ชั้นประทวน";const E=d("button",{type:"submit",class:"btn btn-navy"},"💾 เพิ่มรายชื่อตำรวจ"),w=d("button",{type:"button",class:"btn btn-outline",hidden:!0,onClick:()=>T()},"ยกเลิกการแก้ไข");function T(){F=null,G.textContent="➕ เพิ่มข้าราชการตำรวจที่มีสิทธิ์เข้าสู่ระบบ",E.textContent="💾 เพิ่มรายชื่อตำรวจ",w.hidden=!0,W.value="",de.value="",Z.value="",b.value="",y.value="",v.value="ชั้นประทวน"}function I(ce){F=ce,G.textContent=`✏️ แก้ไขข้อมูลตำรวจ: ${ce.fullName}`,E.textContent="💾 บันทึกการแก้ไข",w.hidden=!1,W.value=ce.fullName||"",de.value=ce.phone||"",Z.value=ce.position||"",b.value=ce.callsign||"",y.value=ce.note||"",v.value=ce.category||"ชั้นประทวน",ke.scrollIntoView({behavior:"smooth",block:"center"}),W.focus()}const ke=d("form",{class:"officer-form-card",onSubmit:async ce=>{ce.preventDefault(),E.disabled=!0;try{await Qe.saveOfficer({seq:F?.seq,fullName:W.value,phone:de.value,position:Z.value,callsign:b.value,category:v.value,note:y.value,active:F?F.active!==!1:!0},F?.phone||null),Ee(F?`อัปเดตข้อมูล "${W.value}" เรียบร้อยแล้ว`:`เพิ่มบัญชีตำรวจ "${W.value}" เรียบร้อยแล้ว (รหัสผ่านเข้าใช้: 1234)`,"success"),T()}catch(Be){Ee(Be?.message||"บันทึกไม่สำเร็จ","error")}finally{E.disabled=!1}}},G,z,d("div",{class:"form-grid-3",style:"margin-bottom:0.75rem;"},d("div",{class:"field"},d("label",{},"ยศ ชื่อ-สกุล *"),W),d("div",{class:"field"},d("label",{},"เบอร์โทรศัพท์ (Username เข้าสู่ระบบ) *"),de),d("div",{class:"field"},d("label",{},"นามเรียกขาน"),b)),d("div",{class:"form-grid-3",style:"margin-bottom:0.75rem;"},d("div",{class:"field"},d("label",{},"ตำแหน่ง"),Z),d("div",{class:"field"},d("label",{},"สังกัด/ระดับ"),v),d("div",{class:"field"},d("label",{},"หมายเหตุ"),y)),d("div",{style:"display:flex;flex-wrap:wrap;gap:0.5rem;justify-content:flex-end;"},w,E)),Me=d("input",{type:"search",placeholder:"ค้นหาชื่อตำรวจ นามเรียกขาน หรือเบอร์โทรศัพท์...",value:u,style:"max-width:360px;"}),He=d("tbody",{});function Ze(){ze(He);const ce=u.trim().toLowerCase(),Be=Nt(u),St=e.filter(se=>ce?(se.fullName||"").toLowerCase().includes(ce)||(se.callsign||"").toLowerCase().includes(ce)||(se.position||"").toLowerCase().includes(ce)||(se.note||"").toLowerCase().includes(ce)||Be&&Nt(se.phone).includes(Be):!0);if(!St.length){He.appendChild(d("tr",{},d("td",{colspan:"6",style:"text-align:center;padding:2rem;color:#64748b;"},"ไม่พบรายชื่อตำรวจที่ค้นหา")));return}for(const se of St){const ve=se.active!==!1;He.appendChild(d("tr",{},d("th",{scope:"row"},se.fullName,d("span",{class:"muted-sub"},`${se.position||"-"} (${se.category||"-"})`)),d("td",{"data-label":"เบอร์โทร (Username)"},se.phoneDisplay||Hn(se.phone)),d("td",{"data-label":"นามเรียกขาน"},se.callsign||"-"),d("td",{"data-label":"หมายเหตุ"},se.note||"-"),d("td",{"data-label":"สถานะ"},d("span",{class:`color-badge ${ve?"green":"red"}`},ve?"ใช้งานได้":"ระงับสิทธิ์")),d("td",{"data-label":"จัดการ"},d("div",{class:"table-actions"},d("button",{type:"button",class:"btn btn-navy btn-sm",onClick:()=>I(se)},"✏️ แก้ไข"),d("button",{type:"button",class:"btn btn-outline btn-sm",onClick:async()=>{try{await Qe.saveOfficer({...se,active:!ve},se.phone),Ee(`${ve?"ระงับสิทธิ์":"เปิดสิทธิ์"} ${se.fullName} แล้ว`,"success")}catch(we){Ee(we?.message||"ดำเนินการไม่สำเร็จ","error")}}},ve?"ระงับสิทธิ์":"เปิดสิทธิ์"),d("button",{type:"button",class:"btn btn-danger-outline btn-sm",onClick:async()=>{if(await da({title:"⚠️ คุณแน่ใจใช่ไหมว่าจะลบข้อมูลตำรวจรายนี้?",message:`ต้องการลบ "${se.fullName}" (เบอร์ ${se.phoneDisplay||se.phone}) ออกจากระบบหรือไม่? หลังลบแล้วเบอร์โทรนี้จะไม่สามารถเข้าสู่ระบบได้อีก`,confirmLabel:"ใช่, ยืนยันลบรายชื่อ",danger:!0}))try{await Qe.deleteOfficer(se),F?.phone===se.phone&&T(),Ee(`ลบ "${se.fullName}" ออกจากระบบแล้ว`,"success")}catch(qn){Ee(qn?.message||"ลบไม่สำเร็จ","error")}}},"🗑️ ลบ")))))}}return Me.addEventListener("input",()=>{u=Me.value,Ze()}),Ze(),d("div",{},ke,d("section",{class:"table-card"},d("div",{class:"table-toolbar"},d("h2",{id:"officers-table-caption"},`บัญชีรายชื่อตำรวจ สภ.บางปลาม้า (${e.length} นาย)`),Me),d("div",{class:"table-wrapper",tabindex:"0",role:"region","aria-labelledby":"officers-table-caption"},d("table",{class:"data-table"},d("caption",{},"รายชื่อข้าราชการตำรวจ สภ.บางปลาม้า"),d("thead",{},d("tr",{},d("th",{scope:"col"},"ยศ ชื่อ-สกุล"),d("th",{scope:"col"},"เบอร์โทรศัพท์"),d("th",{scope:"col"},"นามเรียกขาน"),d("th",{scope:"col"},"หมายเหตุ"),d("th",{scope:"col"},"สถานะ"),d("th",{scope:"col"},"จัดการ"))),He))))}function D(){ze(p),p.appendChild(_()),ze(m),r==="logs"?m.appendChild(A()):r==="officers"?m.appendChild(k()):m.appendChild(R()),p.appendChild(m)}return D(),p}function lI(){const n=CSS.supports("selector(:user-invalid)"),e=new WeakMap,t=(r,a)=>{const l=r.dataset?.error;if(!l)return;const u=(r.getAttribute("aria-describedby")||"").split(/\s+/).filter(f=>f&&f!==l);a&&u.push(l),u.length?r.setAttribute("aria-describedby",u.join(" ")):r.removeAttribute("aria-describedby")},s=r=>{if(!r?.matches?.("input, select, textarea"))return;const a=n?r.matches(":user-invalid"):r.classList.contains("user-invalid-fallback");r.setAttribute("aria-invalid",a?"true":"false"),t(r,a)},i=r=>{if(n||!r?.validity)return;const a=r.validity.valid;r.classList.toggle("user-invalid-fallback",!a),r.classList.toggle("user-valid-fallback",a),s(r)};document.addEventListener("blur",r=>{const a=r.target;if(a?.matches?.("input, select, textarea"))if(n)s(a);else{const l=e.get(a)||{interacted:!1,blurred:!1};l.blurred=!0,e.set(a,l),l.interacted&&i(a)}},!0),document.addEventListener("input",r=>{const a=r.target;if(a?.matches?.("input, select, textarea"))if(n)a.hasAttribute("aria-invalid")&&s(a);else{const l=e.get(a)||{interacted:!1,blurred:!1};l.interacted=!0,e.set(a,l),l.blurred&&i(a)}}),document.addEventListener("invalid",r=>{const a=r.target;n?s(a):(e.set(a,{interacted:!0,blurred:!0}),i(a))},!0)}const zn=document.getElementById("app"),B={user:null,authReady:!1,activeTab:"search",patients:[],officers:[],logs:[],editingPatient:null,prefillQuery:"",searchState:{queryText:"",colorFilter:"ALL",subdistrictFilter:"ALL",sortMode:"seq",viewMode:"standard",statusGroupView:"overview",includeDeceased:!1,includeIncarcerated:!1,includeOutsideArea:!1},adminSubTab:"logs",unsubscribers:[]};function fl(){for(const n of B.unsubscribers)try{n?.()}catch{}B.unsubscribers=[]}function hf(){if(fl(),!B.user)return;const n=Qe.subscribePatients(e=>{B.patients=e,B.activeTab!=="form"&&gt()},()=>{Ee("ไม่สามารถโหลดข้อมูลจาก Firestore ได้ กรุณาตรวจสอบสิทธิ์การเชื่อมต่อ","error")});if(B.unsubscribers.push(n),B.user.role==="admin"){Qe.ensureFirebaseSeededIfEmpty().catch(s=>{Ee(`นำเข้าข้อมูลตั้งต้นไม่สำเร็จ: ${s?.message||s}`,"error")});const e=Qe.subscribeAuditLogs(s=>{B.logs=s,B.activeTab==="admin"&&gt()}),t=Qe.subscribeOfficers(s=>{B.officers=s,B.activeTab==="admin"&&gt()});B.unsubscribers.push(e,t)}}async function xo(n){if(await da({title:"⚠️ คุณแน่ใจใช่ไหมว่าจะลบข้อมูลนี้?",message:`คุณแน่ใจใช่ไหมว่าจะลบข้อมูลของ "${n.fullName||"ไม่ระบุชื่อ"}" (เลขบัตร: ${n.nationalId||"-"}) ออกจากระบบ? (การลบจะถูกบันทึกไว้ในประวัติแอดมินและกู้คืนได้ภายหลัง)`,confirmLabel:"ใช่, ยืนยันลบข้อมูล",danger:!0}))try{await Qe.deletePatient(n),B.editingPatient?.id===n.id&&(B.editingPatient=null,B.activeTab="search"),Ee(`ลบข้อมูล "${n.fullName}" เรียบร้อยแล้ว`,"success"),gt()}catch(t){Ee(t?.message||"ลบข้อมูลไม่สำเร็จ","error")}}function gt(){if(ze(zn),!B.authReady){zn.appendChild(d("main",{class:"login-page"},d("div",{style:"text-align:center;color:#475569;font-weight:600;"},"⏳ กำลังโหลดระบบ สภ.บางปลาม้า...")));return}if(!B.user){zn.appendChild(Xv({onLoginSuccess:l=>{B.user=l,B.activeTab="search",hf(),gt(),Ee(`ยินดีต้อนรับ ${l.fullName}`,"success")}}));return}const n=B.user.role==="admin",e=Qe.getMode(),t=d("header",{class:"app-header"},d("div",{class:"app-header-inner"},d("div",{class:"brand-block"},d("div",{class:"brand-icon"},d("img",{src:ha,alt:"ตรา สภ.บางปลาม้า",class:"brand-logo-img"})),d("div",{},d("h1",{class:"brand-title"},"ระบบข้อมูลบุคคลวิกลจริต สภ.บางปลาม้า"),d("p",{class:"brand-subtitle"},"สถานีตำรวจภูธรบางปลาม้า จังหวัดสุพรรณบุรี"))),d("div",{class:"user-panel"},d("span",{class:`mode-pill ${e}`},e==="firebase"?"🔥 Firebase Cloud":"🧪 โหมดทดสอบในเครื่อง"),d("div",{class:"user-chip"},n?d("span",{class:"role-tag"},"ADMIN"):null,d("span",{},n?`${B.user.fullName} (${B.user.username})`:`${B.user.fullName} (${B.user.callsign})`)),d("button",{type:"button",class:"btn btn-logout",onClick:async()=>{fl(),await Qe.logout(),B.user=null,B.patients=[],B.logs=[],B.officers=[],B.editingPatient=null,B.searchState={queryText:"",colorFilter:"ALL",subdistrictFilter:"ALL",sortMode:"seq",viewMode:"standard",statusGroupView:"overview",includeDeceased:!1,includeIncarcerated:!1,includeOutsideArea:!1},B.adminSubTab="logs",gt(),Ee("ออกจากระบบเรียบร้อยแล้ว","info")}},"ออกจากระบบ")))),s=[{id:"search",label:`🔍 ตรวจสอบรายชื่อ (${B.patients.length})`},{id:"form",label:B.editingPatient?"✏️ แก้ไขข้อมูลบุคคล":"➕ เพิ่ม / แก้ไขข้อมูล"}];n&&s.push({id:"admin",label:"🛡️ แผงควบคุมแอดมิน & ประวัติการลงข้อมูล"});const i=d("nav",{class:"app-nav","aria-label":"เมนูหลัก"},d("div",{class:"app-nav-inner"},s.map(l=>d("button",{type:"button",class:"nav-tab","aria-current":B.activeTab===l.id?"page":null,onClick:()=>{l.id==="form"&&B.activeTab!=="form"||l.id!=="form"&&(B.editingPatient=null,B.prefillQuery=""),B.activeTab=l.id,gt()}},l.label)))),r=e==="demo"?d("div",{class:"demo-strip"},d("div",{class:"alert-banner warning"},"⚠️ ขณะนี้ระบบทำงานในโหมดทดสอบในเครื่อง (Local Storage) — เมื่อเชื่อมต่อ Firebase Project ในไฟล์ .env และ Deploy แล้ว ข้อมูลทั้งหมดจะซิงค์ออนไลน์ผ่าน Cloud Firestore อัตโนมัติ")):null;let a;B.activeTab==="search"?a=nI({patients:B.patients,isAdmin:n,searchState:B.searchState,onSelectDetail:l=>{iI(l,{isAdmin:n,onEdit:u=>{B.editingPatient=u,B.prefillQuery="",B.activeTab="form",gt()},onDelete:xo})},onEditPatient:l=>{B.editingPatient=l,B.prefillQuery="",B.activeTab="form",gt()},onDeletePatient:xo,onQuickAdd:l=>{B.editingPatient=null,B.prefillQuery=l||"",B.activeTab="form",gt()}}):B.activeTab==="form"?a=rI({patients:B.patients,initialPatient:B.editingPatient,prefillQuery:B.prefillQuery,onSaved:()=>{B.editingPatient=null,B.prefillQuery="",B.activeTab="search",gt()},onDeletePatient:xo,onResetToNew:()=>{B.editingPatient=null,B.prefillQuery="",gt()}}):B.activeTab==="admin"&&n&&(a=aI({logs:B.logs,officers:B.officers,patients:B.patients,initialSubTab:B.adminSubTab,onSubTabChange:l=>{B.adminSubTab=l}})),zn.appendChild(t),zn.appendChild(i),r&&zn.appendChild(r),zn.appendChild(d("main",{class:"app-main"},a))}lI();gt();Qe.initAuthListener(n=>{B.user=n,B.authReady=!0,n?hf():fl(),gt()});
