(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const r of n)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(n){const r={};return n.integrity&&(r.integrity=n.integrity),n.referrerPolicy&&(r.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?r.credentials="include":n.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(n){if(n.ep)return;n.ep=!0;const r=e(n);fetch(n.href,r)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const So="188",Dh=0,cl=1,Ih=2,hr=1,Ic=2,fs=3,fn=0,Xe=1,De=2,un=0,gs=1,Ji=2,hl=3,ul=4,Nh=5,kn=100,Uh=101,Fh=102,Oh=103,Bh=104,kh=200,zh=201,Gh=202,Hh=203,Nc=204,Uc=205,Vh=206,Wh=207,Xh=208,qh=209,Yh=210,$h=211,Kh=212,Zh=213,Jh=214,Ra=0,Ca=1,Pa=2,vs=3,La=4,Da=5,Ia=6,Na=7,Fc=0,Qh=1,jh=2,Gi=0,yo=1,bo=2,wo=3,Ur=4,Eo=5,To=6,Ao=7,Oc=300,Qi=301,pn=302,ur=303,dr=304,mn=1e3,ei=1001,Ua=1002,xe=1003,qr=1004,dl=1005,Be=1006,tu=1007,Hn=1008,qe=1009,Bc=1010,kc=1011,Ms=1012,Ro=1013,Ci=1014,hi=1015,Ye=1016,Co=1017,Po=1018,Vn=1020,zc=35902,Gc=35899,Hc=1021,Vc=1022,vi=1023,Vi=1026,Fi=1027,Lo=1028,Do=1029,gn=1030,Io=1031,No=1033,fr=33776,pr=33777,mr=33778,gr=33779,Fa=35840,Oa=35841,Ba=35842,ka=35843,za=36196,Ga=37492,Ha=37496,Va=37488,Wa=37489,vr=37490,Xa=37491,qa=37808,Ya=37809,$a=37810,Ka=37811,Za=37812,Ja=37813,Qa=37814,ja=37815,to=37816,eo=37817,io=37818,no=37819,so=37820,ro=37821,ao=36492,oo=36494,lo=36495,co=36283,ho=36284,Mr=36285,uo=36286,eu=3200,fo=0,iu=1,Ri="",je="srgb",Sr="srgb-linear",yr="linear",ne="srgb",Yr=7680,nu=519,su=512,ru=513,au=514,Wc=515,ou=516,lu=517,Xc=518,qc=519,Yc=35044,fl="300 es",Mi=2e3,Ss=2001;function cu(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function br(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function hu(){const s=br("canvas");return s.style.display="block",s}const pl={};function wr(...s){const t="THREE."+s.shift();console.log(t,...s)}function $c(s){const t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ft(...s){s=$c(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Qt(...s){s=$c(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function zi(...s){const t=s.join(" ");t in pl||(pl[t]=!0,Ft(...s))}function uu(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const du={[Ra]:Ra,[Pa]:Ia,[La]:La,[vs]:Da,[Ca]:Ca,[Ia]:Pa,[Na]:Na,[Da]:vs};class xn{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const n=i[t];if(n!==void 0){const r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}}const Ue=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$r=Math.PI/180,po=180/Math.PI;function vn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ue[s&255]+Ue[s>>8&255]+Ue[s>>16&255]+Ue[s>>24&255]+"-"+Ue[t&255]+Ue[t>>8&255]+"-"+Ue[t>>16&15|64]+Ue[t>>24&255]+"-"+Ue[e&63|128]+Ue[e>>8&255]+"-"+Ue[e>>16&255]+Ue[e>>24&255]+Ue[i&255]+Ue[i>>8&255]+Ue[i>>16&255]+Ue[i>>24&255]).toLowerCase()}function Kt(s,t,e){return Math.max(t,Math.min(e,s))}function fu(s,t){return(s%t+t)%t}function Kr(s,t,e){return(1-e)*s+e*t}function mo(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Fr(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Kc(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;const e=Fr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Zc(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;const e=Fr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}const $o=class $o{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Kt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};$o.prototype.isVector2=!0;let vt=$o;class Si{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],u=i[n+2],d=i[n+3],h=r[a+0],p=r[a+1],_=r[a+2],y=r[a+3];if(d!==y||l!==h||c!==p||u!==_){let g=l*h+c*p+u*_+d*y;g<0&&(h=-h,p=-p,_=-_,y=-y,g=-g);let m=1-o;if(g<.9995){const S=Math.acos(g),A=Math.sin(S);m=Math.sin(m*S)/A,o=Math.sin(o*S)/A,l=l*m+h*o,c=c*m+p*o,u=u*m+_*o,d=d*m+y*o}else{l=l*m+h*o,c=c*m+p*o,u=u*m+_*o,d=d*m+y*o;const S=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=S,c*=S,u*=S,d*=S}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,n,r,a){const o=i[n],l=i[n+1],c=i[n+2],u=i[n+3],d=r[a],h=r[a+1],p=r[a+2],_=r[a+3];return t[e]=o*_+u*d+l*p-c*h,t[e+1]=l*_+u*h+c*d-o*p,t[e+2]=c*_+u*p+o*h-l*d,t[e+3]=u*_-o*d-l*h-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(n/2),d=o(r/2),h=l(i/2),p=l(n/2),_=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*p*_,this._y=c*p*d-h*u*_,this._z=c*u*_+h*p*d,this._w=c*u*d-h*p*_;break;case"YXZ":this._x=h*u*d+c*p*_,this._y=c*p*d-h*u*_,this._z=c*u*_-h*p*d,this._w=c*u*d+h*p*_;break;case"ZXY":this._x=h*u*d-c*p*_,this._y=c*p*d+h*u*_,this._z=c*u*_+h*p*d,this._w=c*u*d-h*p*_;break;case"ZYX":this._x=h*u*d-c*p*_,this._y=c*p*d+h*u*_,this._z=c*u*_-h*p*d,this._w=c*u*d+h*p*_;break;case"YZX":this._x=h*u*d+c*p*_,this._y=c*p*d+h*u*_,this._z=c*u*_-h*p*d,this._w=c*u*d-h*p*_;break;case"XZY":this._x=h*u*d-c*p*_,this._y=c*p*d-h*u*_,this._z=c*u*_+h*p*d,this._w=c*u*d+h*p*_;break;default:Ft("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],d=e[10],h=i+o+d;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-n)*p}else if(i>o&&i>d){const p=2*Math.sqrt(1+i-o-d);this._w=(u-l)/p,this._x=.25*p,this._y=(n+a)/p,this._z=(r+c)/p}else if(o>d){const p=2*Math.sqrt(1+o-i-d);this._w=(r-c)/p,this._x=(n+a)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+d-i-o);this._w=(a-n)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+a*o+n*c-r*l,this._y=n*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-n*o,this._w=a*u-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Ko=class Ko{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ml.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ml.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),u=2*(o*e-r*n),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*u,this.y=i+l*u+o*c-r*d,this.z=n+l*d+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Zr.copy(this).projectOnVector(t),this.sub(Zr)}reflect(t){return this.sub(Zr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Kt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ko.prototype.isVector3=!0;let I=Ko;const Zr=new I,ml=new Si,Zo=class Zo{constructor(t,e,i,n,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){const u=this.elements;return u[0]=t,u[1]=n,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],p=i[5],_=i[8],y=n[0],g=n[3],m=n[6],S=n[1],A=n[4],x=n[7],v=n[2],b=n[5],f=n[8];return r[0]=a*y+o*S+l*v,r[3]=a*g+o*A+l*b,r[6]=a*m+o*x+l*f,r[1]=c*y+u*S+d*v,r[4]=c*g+u*A+d*b,r[7]=c*m+u*x+d*f,r[2]=h*y+p*S+_*v,r[5]=h*g+p*A+_*b,r[8]=h*m+p*x+_*f,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-i*r*u+i*o*l+n*r*c-n*a*l}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=u*a-o*c,h=o*l-u*r,p=c*r-a*l,_=e*d+i*h+n*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/_;return t[0]=d*y,t[1]=(n*c-u*i)*y,t[2]=(o*i-n*a)*y,t[3]=h*y,t[4]=(u*e-n*l)*y,t[5]=(n*r-o*e)*y,t[6]=p*y,t[7]=(i*l-c*e)*y,t[8]=(a*e-i*r)*y,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return zi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Jr.makeScale(t,e)),this}rotate(t){return zi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Jr.makeRotation(-t)),this}translate(t,e){return zi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Jr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Zo.prototype.isMatrix3=!0;let Bt=Zo;const Jr=new Bt,gl=new Bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_l=new Bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pu(){const s={enabled:!0,workingColorSpace:Sr,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ne&&(n.r=Hi(n.r),n.g=Hi(n.g),n.b=Hi(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ne&&(n.r=zn(n.r),n.g=zn(n.g),n.b=zn(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ri?yr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Sr]:{primaries:t,whitePoint:i,transfer:yr,toXYZ:gl,fromXYZ:_l,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:je},outputColorSpaceConfig:{drawingBufferColorSpace:je}},[je]:{primaries:t,whitePoint:i,transfer:ne,toXYZ:gl,fromXYZ:_l,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:je}}}),s}const $t=pu();function Hi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function zn(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let yn;class mu{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{yn===void 0&&(yn=br("canvas")),yn.width=t.width,yn.height=t.height;const n=yn.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=yn}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=br("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=Hi(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Hi(e[i]/255)*255):e[i]=Hi(e[i]);return{data:e,width:t.width,height:t.height}}else return Ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let gu=0;class Uo{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gu++}),this.uuid=vn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(Qr(n[a].image)):r.push(Qr(n[a]))}else r=Qr(n);i.url=r}return e||(t.images[this.uuid]=i),i}}function Qr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?mu.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ft("Texture: Unable to serialize Texture."),{})}let _u=0;const jr=new I;class ze extends xn{constructor(t=ze.DEFAULT_IMAGE,e=ze.DEFAULT_MAPPING,i=ei,n=ei,r=Be,a=Hn,o=vi,l=qe,c=ze.DEFAULT_ANISOTROPY,u=Ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_u++}),this.uuid=vn(),this.name="",this.source=new Uo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(jr).x}get height(){return this.source.getSize(jr).y}get depth(){return this.source.getSize(jr).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){Ft(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){Ft(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Oc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case mn:t.x=t.x-Math.floor(t.x);break;case ei:t.x=t.x<0?0:1;break;case Ua:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case mn:t.y=t.y-Math.floor(t.y);break;case ei:t.y=t.y<0?0:1;break;case Ua:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ze.DEFAULT_IMAGE=null;ze.DEFAULT_MAPPING=Oc;ze.DEFAULT_ANISOTROPY=1;const Jo=class Jo{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){const e=Kt(t.w,-1,1);this.w=2*Math.acos(e);const i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r;const l=t.elements,c=l[0],u=l[4],d=l[8],h=l[1],p=l[5],_=l[9],y=l[2],g=l[6],m=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-y)<.01&&Math.abs(_-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+y)<.1&&Math.abs(_+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const A=(c+1)/2,x=(p+1)/2,v=(m+1)/2,b=(u+h)/4,f=(d+y)/4,M=(_+g)/4;return A>x&&A>v?A<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(A),n=b/i,r=f/i):x>v?x<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(x),i=b/n,r=M/n):v<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(v),i=f/r,n=M/r),this.set(i,n,r,e),this}let S=Math.sqrt((g-_)*(g-_)+(d-y)*(d-y)+(h-u)*(h-u));return Math.abs(S)<.001&&(S=1),this.x=(g-_)/S,this.y=(d-y)/S,this.z=(h-u)/S,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Jo.prototype.isVector4=!0;let he=Jo;class xu extends xn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Be,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e),this.textures=[];const n=i.count;for(let r=0;r<n;r++)this.textures[r]=new ze({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:Be,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){const o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const n=Object.assign({},t.textures[e].image);this.textures[e].source=new Uo(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $e extends xu{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Jc extends ze{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=xe,this.minFilter=xe,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class vu extends ze{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=xe,this.minFilter=xe,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const Nr=class Nr{constructor(t,e,i,n,r,a,o,l,c,u,d,h,p,_,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,u,d,h,p,_,y,g)}set(t,e,i,n,r,a,o,l,c,u,d,h,p,_,y,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=n,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=d,m[14]=h,m[3]=p,m[7]=_,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Nr().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,i=t.elements,n=1/bn.setFromMatrixColumn(t,0).length(),r=1/bn.setFromMatrixColumn(t,1).length(),a=1/bn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const h=a*u,p=a*d,_=o*u,y=o*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=p+_*c,e[5]=h-y*c,e[9]=-o*l,e[2]=y-h*c,e[6]=_+p*c,e[10]=a*l}else if(t.order==="YXZ"){const h=l*u,p=l*d,_=c*u,y=c*d;e[0]=h+y*o,e[4]=_*o-p,e[8]=a*c,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=p*o-_,e[6]=y+h*o,e[10]=a*l}else if(t.order==="ZXY"){const h=l*u,p=l*d,_=c*u,y=c*d;e[0]=h-y*o,e[4]=-a*d,e[8]=_+p*o,e[1]=p+_*o,e[5]=a*u,e[9]=y-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const h=a*u,p=a*d,_=o*u,y=o*d;e[0]=l*u,e[4]=_*c-p,e[8]=h*c+y,e[1]=l*d,e[5]=y*c+h,e[9]=p*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const h=a*l,p=a*c,_=o*l,y=o*c;e[0]=l*u,e[4]=y-h*d,e[8]=_*d+p,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=p*d+_,e[10]=h-y*d}else if(t.order==="XZY"){const h=a*l,p=a*c,_=o*l,y=o*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=h*d+y,e[5]=a*u,e[9]=p*d-_,e[2]=_*d-p,e[6]=o*u,e[10]=y*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Mu,t,Su)}lookAt(t,e,i){const n=this.elements;return Je.subVectors(t,e),Je.lengthSq()===0&&(Je.z=1),Je.normalize(),qi.crossVectors(i,Je),qi.lengthSq()===0&&(Math.abs(i.z)===1?Je.x+=1e-4:Je.z+=1e-4,Je.normalize(),qi.crossVectors(i,Je)),qi.normalize(),Rs.crossVectors(Je,qi),n[0]=qi.x,n[4]=Rs.x,n[8]=Je.x,n[1]=qi.y,n[5]=Rs.y,n[9]=Je.y,n[2]=qi.z,n[6]=Rs.z,n[10]=Je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],p=i[13],_=i[2],y=i[6],g=i[10],m=i[14],S=i[3],A=i[7],x=i[11],v=i[15],b=n[0],f=n[4],M=n[8],C=n[12],T=n[1],P=n[5],N=n[9],D=n[13],O=n[2],G=n[6],Y=n[10],B=n[14],Q=n[3],X=n[7],j=n[11],_t=n[15];return r[0]=a*b+o*T+l*O+c*Q,r[4]=a*f+o*P+l*G+c*X,r[8]=a*M+o*N+l*Y+c*j,r[12]=a*C+o*D+l*B+c*_t,r[1]=u*b+d*T+h*O+p*Q,r[5]=u*f+d*P+h*G+p*X,r[9]=u*M+d*N+h*Y+p*j,r[13]=u*C+d*D+h*B+p*_t,r[2]=_*b+y*T+g*O+m*Q,r[6]=_*f+y*P+g*G+m*X,r[10]=_*M+y*N+g*Y+m*j,r[14]=_*C+y*D+g*B+m*_t,r[3]=S*b+A*T+x*O+v*Q,r[7]=S*f+A*P+x*G+v*X,r[11]=S*M+A*N+x*Y+v*j,r[15]=S*C+A*D+x*B+v*_t,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],d=t[6],h=t[10],p=t[14],_=t[3],y=t[7],g=t[11],m=t[15],S=l*p-c*h,A=o*p-c*d,x=o*h-l*d,v=a*p-c*u,b=a*h-l*u,f=a*d-o*u;return e*(y*S-g*A+m*x)-i*(_*S-g*v+m*b)+n*(_*A-y*v+m*f)-r*(_*x-y*b+g*f)}determinantAffine(){const t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-i*(r*u-o*l)+n*(r*c-a*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=t[9],h=t[10],p=t[11],_=t[12],y=t[13],g=t[14],m=t[15],S=e*o-i*a,A=e*l-n*a,x=e*c-r*a,v=i*l-n*o,b=i*c-r*o,f=n*c-r*l,M=u*y-d*_,C=u*g-h*_,T=u*m-p*_,P=d*g-h*y,N=d*m-p*y,D=h*m-p*g,O=S*D-A*N+x*P+v*T-b*C+f*M;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const G=1/O;return t[0]=(o*D-l*N+c*P)*G,t[1]=(n*N-i*D-r*P)*G,t[2]=(y*f-g*b+m*v)*G,t[3]=(h*b-d*f-p*v)*G,t[4]=(l*T-a*D-c*C)*G,t[5]=(e*D-n*T+r*C)*G,t[6]=(g*x-_*f-m*A)*G,t[7]=(u*f-h*x+p*A)*G,t[8]=(a*N-o*T+c*M)*G,t[9]=(i*T-e*N-r*M)*G,t[10]=(_*b-y*x+m*S)*G,t[11]=(d*x-u*b-p*S)*G,t[12]=(o*C-a*P-l*M)*G,t[13]=(e*P-i*C+n*M)*G,t[14]=(y*A-_*v-g*S)*G,t[15]=(u*v-d*A+h*S)*G,this}scale(t){const e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,u*o+i,u*l-n*a,0,c*l-n*o,u*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,d=o+o,h=r*c,p=r*u,_=r*d,y=a*u,g=a*d,m=o*d,S=l*c,A=l*u,x=l*d,v=i.x,b=i.y,f=i.z;return n[0]=(1-(y+m))*v,n[1]=(p+x)*v,n[2]=(_-A)*v,n[3]=0,n[4]=(p-x)*b,n[5]=(1-(h+m))*b,n[6]=(g+S)*b,n[7]=0,n[8]=(_+A)*f,n[9]=(g-S)*f,n[10]=(1-(h+y))*f,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=bn.set(n[0],n[1],n[2]).length();const o=bn.set(n[4],n[5],n[6]).length(),l=bn.set(n[8],n[9],n[10]).length();r<0&&(a=-a),pi.copy(this);const c=1/a,u=1/o,d=1/l;return pi.elements[0]*=c,pi.elements[1]*=c,pi.elements[2]*=c,pi.elements[4]*=u,pi.elements[5]*=u,pi.elements[6]*=u,pi.elements[8]*=d,pi.elements[9]*=d,pi.elements[10]*=d,e.setFromRotationMatrix(pi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,r,a,o=Mi,l=!1){const c=this.elements,u=2*r/(e-t),d=2*r/(i-n),h=(e+t)/(e-t),p=(i+n)/(i-n);let _,y;if(l)_=r/(a-r),y=a*r/(a-r);else if(o===Mi)_=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Ss)_=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=Mi,l=!1){const c=this.elements,u=2/(e-t),d=2/(i-n),h=-(e+t)/(e-t),p=-(i+n)/(i-n);let _,y;if(l)_=1/(a-r),y=a/(a-r);else if(o===Mi)_=-2/(a-r),y=-(a+r)/(a-r);else if(o===Ss)_=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Nr.prototype.isMatrix4=!0;let se=Nr;const bn=new I,pi=new se,Mu=new I(0,0,0),Su=new I(1,1,1),qi=new I,Rs=new I,Je=new I,xl=new se,vl=new Si;class Wi{constructor(t=0,e=0,i=0,n=Wi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],u=n[9],d=n[2],h=n[6],p=n[10];switch(e){case"XYZ":this._y=Math.asin(Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Kt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return xl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(xl,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return vl.setFromEuler(this),this.setFromQuaternion(vl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Wi.DEFAULT_ORDER="XYZ";class Fo{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let yu=0;const Ml=new I,wn=new Si,Pi=new se,Cs=new I,ts=new I,bu=new I,wu=new Si,Sl=new I(1,0,0),yl=new I(0,1,0),bl=new I(0,0,1),wl={type:"added"},Eu={type:"removed"},En={type:"childadded",child:null},ta={type:"childremoved",child:null};let ea=!0,ia=!0;class Ce extends xn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yu++}),this.uuid=vn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ce.DEFAULT_UP.clone();const t=new I,e=new Wi,i=new Si,n=new I(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new se},normalMatrix:{value:new Bt}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=ea,this.matrixWorldAutoUpdate=ia,this.matrixWorldNeedsUpdate=!1,this.layers=new Fo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return wn.setFromAxisAngle(t,e),this.quaternion.multiply(wn),this}rotateOnWorldAxis(t,e){return wn.setFromAxisAngle(t,e),this.quaternion.premultiply(wn),this}rotateX(t){return this.rotateOnAxis(Sl,t)}rotateY(t){return this.rotateOnAxis(yl,t)}rotateZ(t){return this.rotateOnAxis(bl,t)}translateOnAxis(t,e){return Ml.copy(t).applyQuaternion(this.quaternion),this.position.add(Ml.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Sl,t)}translateY(t){return this.translateOnAxis(yl,t)}translateZ(t){return this.translateOnAxis(bl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Cs.copy(t):Cs.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(ts,Cs,this.up):Pi.lookAt(Cs,ts,this.up),this.quaternion.setFromRotationMatrix(Pi),n&&(Pi.extractRotation(n.matrixWorld),wn.setFromRotationMatrix(Pi),this.quaternion.premultiply(wn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(wl),En.child=t,this.dispatchEvent(En),En.child=null):Qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Eu),ta.child=t,this.dispatchEvent(ta),ta.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(wl),En.child=t,this.dispatchEvent(En),En.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ts,t,bu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ts,wu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),d=a(t.shapes),h=a(t.skeletons),p=a(t.animations),_=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),_.length>0&&(i.nodes=_)}return i.object=n,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return zi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ea}static set DEFAULT_MATRIX_AUTO_UPDATE(t){zi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ea=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return zi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ia}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){zi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ia=t}}Ce.DEFAULT_UP=new I(0,1,0);class Gt extends Ce{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Tu={type:"move"};class na{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const y of t.hand.values()){const g=e.getJointPose(y,i),m=this._getHandJoint(c,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),p=.02,_=.005;c.inputState.pinching&&h>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Tu)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Gt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const Qc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},sn={h:0,s:0,l:0};function sa(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class xt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$t.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=$t.workingColorSpace){return this.r=t,this.g=e,this.b=i,$t.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=$t.workingColorSpace){if(t=fu(t,1),e=Kt(e,0,1),i=Kt(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=sa(a,r,t+1/3),this.g=sa(a,r,t),this.b=sa(a,r,t-1/3)}return $t.colorSpaceToWorking(this,n),this}setStyle(t,e=je){function i(r){r!==void 0&&parseFloat(r)<1&&Ft("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ft("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ft("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=je){const i=Qc[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Ft("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hi(t.r),this.g=Hi(t.g),this.b=Hi(t.b),this}copyLinearToSRGB(t){return this.r=zn(t.r),this.g=zn(t.g),this.b=zn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=je){return $t.workingToColorSpace(Fe.copy(this),t),Math.round(Kt(Fe.r*255,0,255))*65536+Math.round(Kt(Fe.g*255,0,255))*256+Math.round(Kt(Fe.b*255,0,255))}getHexString(t=je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$t.workingColorSpace){$t.workingToColorSpace(Fe.copy(this),e);const i=Fe.r,n=Fe.g,r=Fe.b,a=Math.max(i,n,r),o=Math.min(i,n,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(n-r)/d+(n<r?6:0);break;case n:l=(r-i)/d+2;break;case r:l=(i-n)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=$t.workingColorSpace){return $t.workingToColorSpace(Fe.copy(this),e),t.r=Fe.r,t.g=Fe.g,t.b=Fe.b,t}getStyle(t=je){$t.workingToColorSpace(Fe.copy(this),t);const e=Fe.r,i=Fe.g,n=Fe.b;return t!==je?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(mi),this.setHSL(mi.h+t,mi.s+e,mi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(mi),t.getHSL(sn),mi.s===0&&(mi.h=sn.h),sn.s===0&&(sn.h=mi.h);const i=Kr(mi.h,sn.h,e),n=Kr(mi.s,sn.s,e),r=Kr(mi.l,sn.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Fe=new xt;xt.NAMES=Qc;class Oo{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new xt(t),this.density=e}clone(){return new Oo(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class jc extends Ce{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wi,this.environmentIntensity=1,this.environmentRotation=new Wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const gi=new I,Li=new I,ra=new I,Di=new I,Tn=new I,An=new I,El=new I,aa=new I,oa=new I,la=new I,ca=new he,ha=new he,ua=new he;class Oi{constructor(t=new I,e=new I,i=new I){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),gi.subVectors(t,e),n.cross(gi);const r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){gi.subVectors(n,e),Li.subVectors(i,e),ra.subVectors(t,e);const a=gi.dot(gi),o=gi.dot(Li),l=gi.dot(ra),c=Li.dot(Li),u=Li.dot(ra),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const h=1/d,p=(c*l-o*u)*h,_=(a*u-o*l)*h;return r.set(1-p-_,_,p)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,Di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Di.x),l.addScaledVector(a,Di.y),l.addScaledVector(o,Di.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return ca.setScalar(0),ha.setScalar(0),ua.setScalar(0),ca.fromBufferAttribute(t,e),ha.fromBufferAttribute(t,i),ua.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(ca,r.x),a.addScaledVector(ha,r.y),a.addScaledVector(ua,r.z),a}static isFrontFacing(t,e,i,n){return gi.subVectors(i,e),Li.subVectors(t,e),gi.cross(Li).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gi.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),gi.cross(Li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Oi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Oi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return Oi.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return Oi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Oi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,r=this.c;let a,o;Tn.subVectors(n,i),An.subVectors(r,i),aa.subVectors(t,i);const l=Tn.dot(aa),c=An.dot(aa);if(l<=0&&c<=0)return e.copy(i);oa.subVectors(t,n);const u=Tn.dot(oa),d=An.dot(oa);if(u>=0&&d<=u)return e.copy(n);const h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(i).addScaledVector(Tn,a);la.subVectors(t,r);const p=Tn.dot(la),_=An.dot(la);if(_>=0&&p<=_)return e.copy(r);const y=p*c-l*_;if(y<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(i).addScaledVector(An,o);const g=u*_-p*d;if(g<=0&&d-u>=0&&p-_>=0)return El.subVectors(r,n),o=(d-u)/(d-u+(p-_)),e.copy(n).addScaledVector(El,o);const m=1/(g+y+h);return a=y*m,o=h*m,e.copy(i).addScaledVector(Tn,a).addScaledVector(An,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Mn{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(_i.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(_i.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=_i.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,_i):_i.fromBufferAttribute(r,a),_i.applyMatrix4(t.matrixWorld),this.expandByPoint(_i);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ps.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ps.copy(i.boundingBox)),Ps.applyMatrix4(t.matrixWorld),this.union(Ps)}const n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,_i),_i.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(es),Ls.subVectors(this.max,es),Rn.subVectors(t.a,es),Cn.subVectors(t.b,es),Pn.subVectors(t.c,es),!da(Au,Rn,Cn,Pn,Ls)))return!1;Yi.subVectors(Cn,Rn),$i.subVectors(Pn,Cn),rn.subVectors(Rn,Pn);let e=[0,-Yi.z,Yi.y,0,-$i.z,$i.y,0,-rn.z,rn.y,Yi.z,0,-Yi.x,$i.z,0,-$i.x,rn.z,0,-rn.x,-Yi.y,Yi.x,0,-$i.y,$i.x,0,-rn.y,rn.x,0];return da(e,Rn,Cn,Pn,Ls)?(Ds.crossVectors(Yi,$i),e=[Ds.x,Ds.y,Ds.z],da(e,Rn,Cn,Pn,Ls)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_i).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_i).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Ii=[new I,new I,new I,new I,new I,new I,new I,new I],_i=new I,Ps=new Mn,Rn=new I,Cn=new I,Pn=new I,Yi=new I,$i=new I,rn=new I,es=new I,Ls=new I,Ds=new I,an=new I,Au=[1,0,0,0,1,0,0,0,1];function da(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){an.fromArray(s,r);const o=n.x*Math.abs(an.x)+n.y*Math.abs(an.y)+n.z*Math.abs(an.z),l=t.dot(an),c=e.dot(an),u=i.dot(an);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Se=new I,Is=new vt;let Ru=0;class Ke extends xn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ru++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Yc,this.updateRanges=[],this.gpuType=hi,this.version=0,this._normalizationScale=t!==void 0?Fr(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Is.fromBufferAttribute(this,e),Is.applyMatrix3(t),this.setXY(e,Is.x,Is.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Kc(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Zc(t,this.array)}}class th extends Ke{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class eh extends Ke{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class jt extends Ke{constructor(t,e,i){super(new Float32Array(t),e,i)}}const Cu=new Mn,is=new I,fa=new I;class Sn{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Cu.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;is.subVectors(t,this.center);const e=is.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(is,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(fa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(is.copy(t.center).add(fa)),this.expandByPoint(is.copy(t.center).sub(fa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Pu=0;const ai=new se,pa=new Ce,Ln=new I,Qe=new Mn,ns=new Mn,bi=new I,Ns=new I,Us=new I;class me extends xn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pu++}),this.uuid=vn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(cu(t)?eh:th)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Bt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ai.makeRotationFromQuaternion(t),this.applyMatrix4(ai),this}rotateX(t){return ai.makeRotationX(t),this.applyMatrix4(ai),this}rotateY(t){return ai.makeRotationY(t),this.applyMatrix4(ai),this}rotateZ(t){return ai.makeRotationZ(t),this.applyMatrix4(ai),this}translate(t,e,i){return ai.makeTranslation(t,e,i),this.applyMatrix4(ai),this}scale(t,e,i){return ai.makeScale(t,e,i),this.applyMatrix4(ai),this}lookAt(t){return pa.lookAt(t),pa.updateMatrix(),this.applyMatrix4(pa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ln).negate(),this.translate(Ln.x,Ln.y,Ln.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,r=t.length;n<r;n++){const a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new jt(i,3))}else{const i=Math.min(t.length,e.count);for(let n=0;n<i;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const r=e[i];Qe.setFromBufferAttribute(r),this.morphTargetsRelative?(Ns.addVectors(this.boundingBox.min,Qe.min),Us.addVectors(this.boundingBox.max,Qe.max),this.boundingBox.expandByPoint(Ns),this.boundingBox.expandByPoint(Us)):(this.boundingBox.expandByPoint(Qe.min),this.boundingBox.expandByPoint(Qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const i=this.boundingSphere.center;if(Qe.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];ns.setFromBufferAttribute(o),this.morphTargetsRelative?(Ns.addVectors(Qe.min,ns.min),Us.addVectors(Qe.max,ns.max),Qe.expandByPoint(Ns),Qe.expandByPoint(Us)):(Qe.expandByPoint(ns.min),Qe.expandByPoint(ns.max))}Qe.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)bi.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(bi));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)bi.fromBufferAttribute(o,c),l&&(Ln.fromBufferAttribute(t,c),bi.add(Ln)),n=Math.max(n,i.distanceToSquared(bi))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,r=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ke(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new I,l[C]=new I;const u=new I,d=new I,h=new I,p=new vt,_=new vt,y=new vt,g=new I,m=new I;function S(C,T,P){c[C]=c[T]=c[P]=1,u.fromBufferAttribute(i,C),d.fromBufferAttribute(i,T),h.fromBufferAttribute(i,P),p.fromBufferAttribute(r,C),_.fromBufferAttribute(r,T),y.fromBufferAttribute(r,P),d.sub(u),h.sub(u),_.sub(p),y.sub(p);const N=1/(_.x*y.y-y.x*_.y);isFinite(N)&&(g.copy(d).multiplyScalar(y.y).addScaledVector(h,-_.y).multiplyScalar(N),m.copy(h).multiplyScalar(_.x).addScaledVector(d,-y.x).multiplyScalar(N),o[C].add(g),o[T].add(g),o[P].add(g),l[C].add(m),l[T].add(m),l[P].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let C=0,T=A.length;C<T;++C){const P=A[C],N=P.start,D=P.count;for(let O=N,G=Math.min(t.count,N+D);O<G;O+=3)S(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const x=new I,v=new I,b=new I,f=new I;function M(C){b.fromBufferAttribute(n,C),f.copy(b);const T=o[C];x.copy(T),x.sub(b.multiplyScalar(b.dot(T))).normalize(),x.lengthSq()===0&&(Math.abs(f.x)<.9?x.set(1,0,0):x.set(0,1,0),x.crossVectors(f,x).normalize()),v.crossVectors(f,T);const N=v.dot(l[C])<0?-1:1;a.setXYZW(C,x.x,x.y,x.z,N)}for(let C=0,T=i.count;C<T;++C)c[C]&&M(C);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ke(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);const n=new I,r=new I,a=new I,o=new I,l=new I,c=new I,u=new I,d=new I;if(t)for(let h=0,p=t.count;h<p;h+=3){const _=t.getX(h+0),y=t.getX(h+1),g=t.getX(h+2);n.fromBufferAttribute(e,_),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,g),u.subVectors(a,r),d.subVectors(n,r),u.cross(d),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),o.add(u),l.add(u),c.add(u),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,p=e.count;h<p;h+=3)n.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),d.subVectors(n,r),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)bi.fromBufferAttribute(t,e),bi.normalize(),t.setXYZ(e,bi.x,bi.y,bi.z)}toNonIndexed(){function t(o,l){const c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u);let p=0,_=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?p=l[y]*o.data.stride+o.offset:p=l[y]*u;for(let m=0;m<u;m++)h[_++]=c[p++]}return new Ke(h,u,d)}if(this.index===null)return Ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new me,i=this.index.array,n=this.attributes;for(const o in n){const l=n[o],c=t(l,i);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){const h=c[u],p=t(h,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const n={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){const p=c[d];u.push(p.toJSON(t.data))}u.length>0&&(n[l]=u,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const n=t.attributes;for(const c in n){const u=n[c];this.setAttribute(c,u.clone(e))}const r=t.morphAttributes;for(const c in r){const u=[],d=r[c];for(let h=0,p=d.length;h<p;h++)u.push(d[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,u=a.length;c<u;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Lu{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Yc,this.updateRanges=[],this.version=0,this.uuid=vn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,r=this.stride;n<r;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Tl(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const i=new this.array.constructor(t.arrayBuffers[e]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Tl(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function Tl(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=vn()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}const He=new I;class Er{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n,this._normalizationScale=t!==void 0?Fr(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=r,this}clone(t){if(t===void 0){wr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return new Ke(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Er(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){wr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Kc(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Zc(t,this.data.array)}}const ma=new I,Du=new I,Iu=new Bt;class Zi{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=ma.subVectors(i,e).cross(Du.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){const n=t.delta(ma),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Iu.getNormalMatrix(t),n=this.coplanarPoint(ma).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Nu=0;class ji extends xn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=vn(),this.name="",this.type="Material",this.blending=gs,this.side=fn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nc,this.blendDst=Uc,this.blendEquation=kn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yr,this.stencilZFail=Yr,this.stencilZPass=Yr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){Ft(`Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){Ft(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new xt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Zi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new vt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new vt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Tr extends ji{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new xt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Dn;const ss=new I,In=new I,Nn=new I,Un=new vt,rs=new vt,ih=new se,Fs=new I,as=new I,Os=new I,Al=new vt,ga=new vt,Rl=new vt;class go extends Ce{constructor(t=new Tr){if(super(),this.isSprite=!0,this.type="Sprite",Dn===void 0){Dn=new me;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Lu(e,5);Dn.setIndex([0,1,2,0,2,3]),Dn.setAttribute("position",new Er(i,3,0,!1)),Dn.setAttribute("uv",new Er(i,2,3,!1))}this.geometry=Dn,this.material=t,this.center=new vt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Qt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),In.setFromMatrixScale(this.matrixWorld),ih.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Nn.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&In.multiplyScalar(-Nn.z);const i=this.material.rotation;let n,r;i!==0&&(r=Math.cos(i),n=Math.sin(i));const a=this.center;Bs(Fs.set(-.5,-.5,0),Nn,a,In,n,r),Bs(as.set(.5,-.5,0),Nn,a,In,n,r),Bs(Os.set(.5,.5,0),Nn,a,In,n,r),Al.set(0,0),ga.set(1,0),Rl.set(1,1);let o=t.ray.intersectTriangle(Fs,as,Os,!1,ss);if(o===null&&(Bs(as.set(-.5,.5,0),Nn,a,In,n,r),ga.set(0,1),o=t.ray.intersectTriangle(Fs,Os,as,!1,ss),o===null))return;const l=t.ray.origin.distanceTo(ss);l<t.near||l>t.far||e.push({distance:l,point:ss.clone(),uv:Oi.getInterpolation(ss,Fs,as,Os,Al,ga,Rl,new vt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}}function Bs(s,t,e,i,n,r){Un.subVectors(s,e).addScalar(.5).multiply(i),n!==void 0?(rs.x=r*Un.x-n*Un.y,rs.y=n*Un.x+r*Un.y):rs.copy(Un),s.copy(t),s.x+=rs.x,s.y+=rs.y,s.applyMatrix4(ih)}const Ni=new I,_a=new I,ks=new I,zs=new I;class Or{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ni)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ni.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ni.copy(this.origin).addScaledVector(this.direction,e),Ni.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){_a.copy(t).add(e).multiplyScalar(.5),ks.copy(e).sub(t).normalize(),zs.copy(this.origin).sub(_a);const r=t.distanceTo(e)*.5,a=-this.direction.dot(ks),o=zs.dot(this.direction),l=-zs.dot(ks),c=zs.lengthSq(),u=Math.abs(1-a*a);let d,h,p,_;if(u>0)if(d=a*l-o,h=a*o-l,_=r*u,d>=0)if(h>=-_)if(h<=_){const y=1/u;d*=y,h*=y,p=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;else h<=-_?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+h*(h+2*l)+c):h<=_?(d=0,h=Math.min(Math.max(-r,-l),r),p=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(_a).addScaledVector(ks,h),p}intersectSphere(t,e){if(t.radius<0)return null;Ni.subVectors(t.center,this.origin);const i=Ni.dot(this.direction),n=Ni.dot(Ni)-i*i,r=t.radius*t.radius;if(n>r)return null;const a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,n=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,n=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),d>=0?(o=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Ni)!==null}intersectTriangle(t,e,i,n,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=t.x-a.x,h=t.y-a.y,p=t.z-a.z,_=e.x-a.x,y=e.y-a.y,g=e.z-a.z,m=i.x-a.x,S=i.y-a.y,A=i.z-a.z,x=Math.abs(l),v=Math.abs(c),b=Math.abs(u);let f,M,C,T,P,N,D,O,G,Y,B,Q;if(x>=v&&x>=b?(C=l,N=d,G=_,Q=m,l>=0?(f=c,M=u,T=h,P=p,D=y,O=g,Y=S,B=A):(f=u,M=c,T=p,P=h,D=g,O=y,Y=A,B=S)):v>=b?(C=c,N=h,G=y,Q=S,c>=0?(f=u,M=l,T=p,P=d,D=g,O=_,Y=A,B=m):(f=l,M=u,T=d,P=p,D=_,O=g,Y=m,B=A)):(C=u,N=p,G=g,Q=A,u>=0?(f=l,M=c,T=d,P=h,D=_,O=y,Y=m,B=S):(f=c,M=l,T=h,P=d,D=y,O=_,Y=S,B=m)),C===0)return null;const X=f/C,j=M/C,_t=1/C,Mt=T-X*N,Xt=P-j*N,Z=D-X*G,pt=O-j*G,yt=Y-X*Q,Pt=B-j*Q,mt=yt*pt-Pt*Z,kt=Mt*Pt-Xt*yt,ve=Z*Xt-pt*Mt;if(n){if(mt<0||kt<0||ve<0)return null}else if((mt<0||kt<0||ve<0)&&(mt>0||kt>0||ve>0))return null;const Dt=mt+kt+ve;if(Dt===0)return null;const re=_t*(mt*N+kt*G+ve*Q);return(Dt>0?re<0:re>0)?null:this.at(re/Dt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Zt extends ji{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.combine=Fc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Cl=new se,on=new Or,Gs=new Sn,Pl=new I,Hs=new I,Vs=new I,Ws=new I,Ll=new I,Dl=new I,Il=new I,Xs=new vt,qs=new vt,Ys=new vt,xa=new he,$s=new he,Nl=new I,Ks=new I;class V extends Ce{constructor(t=new me,e=new Zt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){const o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){const n=this.geometry,r=n.attributes[t],a=n.morphAttributes[t],o=n.morphTargetsRelative;i.fromBufferAttribute(r,e);const l=this.morphTargetInfluences;if(a&&l){$s.setScalar(0);for(let c=0,u=a.length;c<u;c++){const d=l[c];d!==0&&(xa.fromBufferAttribute(a[c],e),o?$s.addScaledVector(xa,d):$s.addScaledVector(xa.sub(i),d))}i.add($s)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Gs.copy(i.boundingSphere),Gs.applyMatrix4(r),on.copy(t.ray).recast(t.near),!(Gs.containsPoint(on.origin)===!1&&(on.intersectSphere(Gs,Pl)===null||on.origin.distanceToSquared(Pl)>(t.far-t.near)**2))&&(Cl.copy(r).invert(),on.copy(t.ray).applyMatrix4(Cl),!(i.boundingBox!==null&&on.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,on)))}_computeIntersections(t,e,i){let n;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,y=h.length;_<y;_++){const g=h[_],m=a[g.materialIndex],S=Math.max(g.start,p.start),A=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let x=S,v=A;x<v;x+=3){const b=o.getX(x),f=o.getX(x+1),M=o.getX(x+2);n=Zs(this,m,t,i,c,u,d,b,f,M),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{const _=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let g=_,m=y;g<m;g+=3){const S=o.getX(g),A=o.getX(g+1),x=o.getX(g+2);n=Zs(this,a,t,i,c,u,d,S,A,x),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,y=h.length;_<y;_++){const g=h[_],m=a[g.materialIndex],S=Math.max(g.start,p.start),A=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let x=S,v=A;x<v;x+=3){const b=x,f=x+1,M=x+2;n=Zs(this,m,t,i,c,u,d,b,f,M),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{const _=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let g=_,m=y;g<m;g+=3){const S=g,A=g+1,x=g+2;n=Zs(this,a,t,i,c,u,d,S,A,x),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}}function Uu(s,t,e,i,n,r,a,o){let l;if(t.side===Xe?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===fn,o),l===null)return null;Ks.copy(o),Ks.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Ks);return c<e.near||c>e.far?null:{distance:c,point:Ks.clone(),object:s}}function Zs(s,t,e,i,n,r,a,o,l,c){s.getVertexAttribute("position",o,Hs),s.getVertexAttribute("position",l,Vs),s.getVertexAttribute("position",c,Ws);const u=Uu(s,t,e,i,Hs,Vs,Ws,Nl);if(u){const d=new I;Oi.getBarycoord(Nl,Hs,Vs,Ws,d),n&&(s.getVertexAttribute("uv",o,Xs),s.getVertexAttribute("uv",l,qs),s.getVertexAttribute("uv",c,Ys),u.uv=new vt().addScaledVector(Xs,d.x).addScaledVector(qs,d.y).addScaledVector(Ys,d.z)),r&&(s.getVertexAttribute("uv1",o,Xs),s.getVertexAttribute("uv1",l,qs),s.getVertexAttribute("uv1",c,Ys),u.uv1=new vt().addScaledVector(Xs,d.x).addScaledVector(qs,d.y).addScaledVector(Ys,d.z)),a&&(s.getVertexAttribute("normal",o,Ll),s.getVertexAttribute("normal",l,Dl),s.getVertexAttribute("normal",c,Il),u.normal=new I().addScaledVector(Ll,d.x).addScaledVector(Dl,d.y).addScaledVector(Il,d.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new I,materialIndex:0};Oi.getNormal(Hs,Vs,Ws,h.normal),u.face=h,u.barycoord=d}return u}class Bo extends ze{constructor(t=null,e=1,i=1,n,r,a,o,l,c=xe,u=xe,d,h){super(null,a,o,l,c,u,n,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ul extends Ke{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Fn=new se,Fl=new se,Js=[],Ol=new Mn,Fu=new se,os=new V,ls=new Sn;class hn extends V{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ul(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Fu)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Mn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Fn),Ol.copy(t.boundingBox).applyMatrix4(Fn),this.boundingBox.union(Ol)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Sn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Fn),ls.copy(t.boundingSphere).applyMatrix4(Fn),this.boundingSphere.union(ls)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){const i=this.matrixWorld,n=this.count;if(os.geometry=this.geometry,os.material=this.material,os.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ls.copy(this.boundingSphere),ls.applyMatrix4(i),t.ray.intersectsSphere(ls)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,Fn),Fl.multiplyMatrices(i,Fn),os.matrixWorld=Fl,os.raycast(t,Js);for(let a=0,o=Js.length;a<o;a++){const l=Js[a];l.instanceId=r,l.object=this,e.push(l)}Js.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ul(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Bo(new Float32Array(n*this.count),n,this.count,Lo,hi));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const ln=new Sn,Ou=new vt(.5,.5),Qs=new I;class ys{constructor(t=new Zi,e=new Zi,i=new Zi,n=new Zi,r=new Zi,a=new Zi){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Mi,i=!1){const n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],p=r[7],_=r[8],y=r[9],g=r[10],m=r[11],S=r[12],A=r[13],x=r[14],v=r[15];if(n[0].setComponents(c-a,p-u,m-_,v-S).normalize(),n[1].setComponents(c+a,p+u,m+_,v+S).normalize(),n[2].setComponents(c+o,p+d,m+y,v+A).normalize(),n[3].setComponents(c-o,p-d,m-y,v-A).normalize(),i)n[4].setComponents(l,h,g,x).normalize(),n[5].setComponents(c-l,p-h,m-g,v-x).normalize();else if(n[4].setComponents(c-l,p-h,m-g,v-x).normalize(),e===Mi)n[5].setComponents(c+l,p+h,m+g,v+x).normalize();else if(e===Ss)n[5].setComponents(l,h,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ln.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ln.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ln)}intersectsSprite(t){ln.center.set(0,0,0);const e=Ou.distanceTo(t.center);return ln.radius=.7071067811865476+e,ln.applyMatrix4(t.matrixWorld),this.intersectsSphere(ln)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(Qs.x=n.normal.x>0?t.max.x:t.min.x,Qs.y=n.normal.y>0?t.max.y:t.min.y,Qs.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Qs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Bl=new se;class ko{constructor(){this.coordinateSystem=Mi,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){const r=e[n];Bl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new ys),i[n].setFromProjectionMatrix(Bl,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new ys),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new ko().copy(this)}}class nh extends ji{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ar=new I,Rr=new I,kl=new se,cs=new Or,js=new Sn,va=new I,zl=new I;class Bu extends Ce{constructor(t=new me,e=new nh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let n=1,r=e.count;n<r;n++)Ar.fromBufferAttribute(e,n-1),Rr.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=Ar.distanceTo(Rr);t.setAttribute("lineDistance",new jt(i,1))}else Ft("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,n=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),js.copy(i.boundingSphere),js.applyMatrix4(n),js.radius+=r,t.ray.intersectsSphere(js)===!1)return;kl.copy(n).invert(),cs.copy(t.ray).applyMatrix4(kl);const o=r/n.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){const p=Math.max(0,a.start),_=Math.min(u.count,a.start+a.count);for(let y=p,g=_-1;y<g;y+=c){const m=u.getX(y),S=u.getX(y+1),A=tr(this,t,cs,l,m,S,y);A&&e.push(A)}if(this.isLineLoop){const y=u.getX(_-1),g=u.getX(p),m=tr(this,t,cs,l,y,g,_-1);m&&e.push(m)}}else{const p=Math.max(0,a.start),_=Math.min(h.count,a.start+a.count);for(let y=p,g=_-1;y<g;y+=c){const m=tr(this,t,cs,l,y,y+1,y);m&&e.push(m)}if(this.isLineLoop){const y=tr(this,t,cs,l,_-1,p,_-1);y&&e.push(y)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){const o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function tr(s,t,e,i,n,r,a){const o=s.geometry.attributes.position;if(Ar.fromBufferAttribute(o,n),Rr.fromBufferAttribute(o,r),e.distanceSqToSegment(Ar,Rr,va,zl)>i)return;va.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(va);if(!(c<t.near||c>t.far))return{distance:c,point:zl.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}const Gl=new I,Hl=new I;class ku extends Bu{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let n=0,r=e.count;n<r;n+=2)Gl.fromBufferAttribute(e,n),Hl.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Gl.distanceTo(Hl);t.setAttribute("lineDistance",new jt(i,1))}else Ft("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Br extends ji{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Vl=new se,_o=new Or,er=new Sn,ir=new I;class zo extends Ce{constructor(t=new me,e=new Br){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),er.copy(i.boundingSphere),er.applyMatrix4(n),er.radius+=r,t.ray.intersectsSphere(er)===!1)return;Vl.copy(n).invert(),_o.copy(t.ray).applyMatrix4(Vl);const o=r/n.getMaxScaleOnAxis(),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){const h=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let _=h,y=p;_<y;_++){const g=c.getX(_);ir.fromBufferAttribute(d,g),Wl(ir,g,l,n,t,e,this)}}else{const h=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let _=h,y=p;_<y;_++)ir.fromBufferAttribute(d,_),Wl(ir,_,l,n,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){const o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Wl(s,t,e,i,n,r,a){const o=_o.distanceSqToPoint(s);if(o<e){const l=new I;_o.closestPointToPoint(s,l),l.applyMatrix4(i);const c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class sh extends ze{constructor(t=[],e=Qi,i,n,r,a,o,l,c,u){super(t,e,i,n,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class rh extends ze{constructor(t,e,i,n,r,a,o,l,c){super(t,e,i,n,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Wn extends ze{constructor(t,e,i=Ci,n,r,a,o=xe,l=xe,c,u=Vi,d=1){if(u!==Vi&&u!==Fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:t,height:e,depth:d};super(h,n,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Uo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class ah extends Wn{constructor(t,e=Ci,i=Qi,n,r,a=xe,o=xe,l,c=Vi){const u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,i,n,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class oh extends ze{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class At extends me{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};const o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],d=[];let h=0,p=0;_("z","y","x",-1,-1,i,e,t,a,r,0),_("z","y","x",1,-1,i,e,-t,a,r,1),_("x","z","y",1,1,t,i,e,n,a,2),_("x","z","y",1,-1,t,i,-e,n,a,3),_("x","y","z",1,-1,t,e,i,n,r,4),_("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(u,3)),this.setAttribute("uv",new jt(d,2));function _(y,g,m,S,A,x,v,b,f,M,C){const T=x/f,P=v/M,N=x/2,D=v/2,O=b/2,G=f+1,Y=M+1;let B=0,Q=0;const X=new I;for(let j=0;j<Y;j++){const _t=j*P-D;for(let Mt=0;Mt<G;Mt++){const Xt=Mt*T-N;X[y]=Xt*S,X[g]=_t*A,X[m]=O,c.push(X.x,X.y,X.z),X[y]=0,X[g]=0,X[m]=b>0?1:-1,u.push(X.x,X.y,X.z),d.push(Mt/f),d.push(1-j/M),B+=1}}for(let j=0;j<M;j++)for(let _t=0;_t<f;_t++){const Mt=h+_t+G*j,Xt=h+_t+G*(j+1),Z=h+(_t+1)+G*(j+1),pt=h+(_t+1)+G*j;l.push(Mt,Xt,pt),l.push(Xt,Z,pt),Q+=6}o.addGroup(p,Q,C),p+=Q,h+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new At(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Cr extends me{constructor(t=1,e=1,i=4,n=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:n,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),n=Math.max(3,Math.floor(n)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],u=e/2,d=Math.PI/2*t,h=e,p=2*d+h,_=i*2+r,y=n+1,g=new I,m=new I;for(let S=0;S<=_;S++){let A=0,x=0,v=0,b=0;if(S<=i){const C=S/i,T=C*Math.PI/2;x=-u-t*Math.cos(T),v=t*Math.sin(T),b=-t*Math.cos(T),A=C*d}else if(S<=i+r){const C=(S-i)/r;x=-u+C*e,v=t,b=0,A=d+C*h}else{const C=(S-i-r)/i,T=C*Math.PI/2;x=u+t*Math.sin(T),v=t*Math.cos(T),b=t*Math.sin(T),A=d+h+C*d}const f=Math.max(0,Math.min(1,A/p));let M=0;S===0?M=-.5/n:S===_&&(M=.5/n);for(let C=0;C<=n;C++){const T=C/n,P=T*Math.PI*2,N=Math.sin(P),D=Math.cos(P);m.x=-v*D,m.y=x,m.z=v*N,o.push(m.x,m.y,m.z),g.set(-v*D,b,v*N),g.normalize(),l.push(g.x,g.y,g.z),c.push(T+M,f)}if(S>0){const C=(S-1)*y;for(let T=0;T<n;T++){const P=C+T,N=C+T+1,D=S*y+T,O=S*y+T+1;a.push(P,N,D),a.push(N,O,D)}}}this.setIndex(a),this.setAttribute("position",new jt(o,3)),this.setAttribute("normal",new jt(l,3)),this.setAttribute("uv",new jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cr(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Lt extends me{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;n=Math.floor(n),r=Math.floor(r);const u=[],d=[],h=[],p=[];let _=0;const y=[],g=i/2;let m=0;S(),a===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(u),this.setAttribute("position",new jt(d,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(p,2));function S(){const x=new I,v=new I;let b=0;const f=(e-t)/i;for(let M=0;M<=r;M++){const C=[],T=M/r,P=T*(e-t)+t;for(let N=0;N<=n;N++){const D=N/n,O=D*l+o,G=Math.sin(O),Y=Math.cos(O);v.x=P*G,v.y=-T*i+g,v.z=P*Y,d.push(v.x,v.y,v.z),x.set(G,f,Y).normalize(),h.push(x.x,x.y,x.z),p.push(D,1-T),C.push(_++)}y.push(C)}for(let M=0;M<n;M++)for(let C=0;C<r;C++){const T=y[C][M],P=y[C+1][M],N=y[C+1][M+1],D=y[C][M+1];(t>0||C!==0)&&(u.push(T,P,D),b+=3),(e>0||C!==r-1)&&(u.push(P,N,D),b+=3)}c.addGroup(m,b,0),m+=b}function A(x){const v=_,b=new vt,f=new I;let M=0;const C=x===!0?t:e,T=x===!0?1:-1;for(let N=1;N<=n;N++)d.push(0,g*T,0),h.push(0,T,0),p.push(.5,.5),_++;const P=_;for(let N=0;N<=n;N++){const O=N/n*l+o,G=Math.cos(O),Y=Math.sin(O);f.x=C*Y,f.y=g*T,f.z=C*G,d.push(f.x,f.y,f.z),h.push(0,T,0),b.x=G*.5+.5,b.y=Y*.5*T+.5,p.push(b.x,b.y),_++}for(let N=0;N<n;N++){const D=v+N,O=P+N;x===!0?u.push(O,O+1,D):u.push(O+1,O,D),M+=3}c.addGroup(m,M,x===!0?1:2),m+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Lt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Bi extends Lt{constructor(t=1,e=1,i=32,n=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Bi(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Es extends me{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};const r=[],a=[];o(n),c(i),u(),this.setAttribute("position",new jt(r,3)),this.setAttribute("normal",new jt(r.slice(),3)),this.setAttribute("uv",new jt(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(S){const A=new I,x=new I,v=new I;for(let b=0;b<e.length;b+=3)p(e[b+0],A),p(e[b+1],x),p(e[b+2],v),l(A,x,v,S)}function l(S,A,x,v){const b=v+1,f=[];for(let M=0;M<=b;M++){f[M]=[];const C=S.clone().lerp(x,M/b),T=A.clone().lerp(x,M/b),P=b-M;for(let N=0;N<=P;N++)N===0&&M===b?f[M][N]=C:f[M][N]=C.clone().lerp(T,N/P)}for(let M=0;M<b;M++)for(let C=0;C<2*(b-M)-1;C++){const T=Math.floor(C/2);C%2===0?(h(f[M][T+1]),h(f[M+1][T]),h(f[M][T])):(h(f[M][T+1]),h(f[M+1][T+1]),h(f[M+1][T]))}}function c(S){const A=new I;for(let x=0;x<r.length;x+=3)A.x=r[x+0],A.y=r[x+1],A.z=r[x+2],A.normalize().multiplyScalar(S),r[x+0]=A.x,r[x+1]=A.y,r[x+2]=A.z}function u(){const S=new I;for(let A=0;A<r.length;A+=3){S.x=r[A+0],S.y=r[A+1],S.z=r[A+2];const x=g(S)/2/Math.PI+.5,v=m(S)/Math.PI+.5;a.push(x,1-v)}_(),d()}function d(){for(let S=0;S<a.length;S+=6){const A=a[S+0],x=a[S+2],v=a[S+4],b=Math.max(A,x,v),f=Math.min(A,x,v);b>.9&&f<.1&&(A<.2&&(a[S+0]+=1),x<.2&&(a[S+2]+=1),v<.2&&(a[S+4]+=1))}}function h(S){r.push(S.x,S.y,S.z)}function p(S,A){const x=S*3;A.x=t[x+0],A.y=t[x+1],A.z=t[x+2]}function _(){const S=new I,A=new I,x=new I,v=new I,b=new vt,f=new vt,M=new vt;for(let C=0,T=0;C<r.length;C+=9,T+=6){S.set(r[C+0],r[C+1],r[C+2]),A.set(r[C+3],r[C+4],r[C+5]),x.set(r[C+6],r[C+7],r[C+8]),b.set(a[T+0],a[T+1]),f.set(a[T+2],a[T+3]),M.set(a[T+4],a[T+5]),v.copy(S).add(A).add(x).divideScalar(3);const P=g(v);y(b,T+0,S,P),y(f,T+2,A,P),y(M,T+4,x,P)}}function y(S,A,x,v){v<0&&S.x===1&&(a[A]=S.x-1),x.x===0&&x.z===0&&(a[A]=v/2/Math.PI+.5)}function g(S){return Math.atan2(S.z,-S.x)}function m(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Es(t.vertices,t.indices,t.radius,t.detail)}}class dn extends Es{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,n=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new dn(t.radius,t.detail)}}class Xn extends Es{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Xn(t.radius,t.detail)}}class kr extends Es{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new kr(t.radius,t.detail)}}class Kn extends me{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,u=l+1,d=t/o,h=e/l,p=[],_=[],y=[],g=[];for(let m=0;m<u;m++){const S=m*h-a;for(let A=0;A<c;A++){const x=A*d-r;_.push(x,-S,0),y.push(0,0,1),g.push(A/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let S=0;S<o;S++){const A=S+c*m,x=S+c*(m+1),v=S+1+c*(m+1),b=S+1+c*m;p.push(A,x,b),p.push(x,v,b)}this.setIndex(p),this.setAttribute("position",new jt(_,3)),this.setAttribute("normal",new jt(y,3)),this.setAttribute("uv",new jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Pr extends me{constructor(t=.5,e=1,i=32,n=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:a},i=Math.max(3,i),n=Math.max(1,n);const o=[],l=[],c=[],u=[];let d=t;const h=(e-t)/n,p=new I,_=new vt;for(let y=0;y<=n;y++){for(let g=0;g<=i;g++){const m=r+g/i*a;p.x=d*Math.cos(m),p.y=d*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),_.x=(p.x/e+1)/2,_.y=(p.y/e+1)/2,u.push(_.x,_.y)}d+=h}for(let y=0;y<n;y++){const g=y*(i+1);for(let m=0;m<i;m++){const S=m+g,A=S,x=S+i+1,v=S+i+2,b=S+1;o.push(A,x,b),o.push(x,v,b)}}this.setIndex(o),this.setAttribute("position",new jt(l,3)),this.setAttribute("normal",new jt(c,3)),this.setAttribute("uv",new jt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pr(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Re extends me{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const u=[],d=new I,h=new I,p=[],_=[],y=[],g=[];for(let m=0;m<=i;m++){const S=[],A=m/i,x=a+A*o,v=t*Math.cos(x),b=Math.sqrt(t*t-v*v);let f=0;m===0&&a===0?f=.5/e:m===i&&l===Math.PI&&(f=-.5/e);for(let M=0;M<=e;M++){const C=M/e,T=n+C*r;d.x=-b*Math.cos(T),d.y=v,d.z=b*Math.sin(T),_.push(d.x,d.y,d.z),h.copy(d).normalize(),y.push(h.x,h.y,h.z),g.push(C+f,1-A),S.push(c++)}u.push(S)}for(let m=0;m<i;m++)for(let S=0;S<e;S++){const A=u[m][S+1],x=u[m][S],v=u[m+1][S],b=u[m+1][S+1];(m!==0||a>0)&&p.push(A,x,b),(m!==i-1||l<Math.PI)&&p.push(x,v,b)}this.setIndex(p),this.setAttribute("position",new jt(_,3)),this.setAttribute("normal",new jt(y,3)),this.setAttribute("uv",new jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Re(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class _n extends me{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);const l=[],c=[],u=[],d=[],h=new I,p=new I,_=new I;for(let y=0;y<=i;y++){const g=a+y/i*o;for(let m=0;m<=n;m++){const S=m/n*r;p.x=(t+e*Math.cos(g))*Math.cos(S),p.y=(t+e*Math.cos(g))*Math.sin(S),p.z=e*Math.sin(g),c.push(p.x,p.y,p.z),h.x=t*Math.cos(S),h.y=t*Math.sin(S),_.subVectors(p,h).normalize(),u.push(_.x,_.y,_.z),d.push(m/n),d.push(y/i)}}for(let y=1;y<=i;y++)for(let g=1;g<=n;g++){const m=(n+1)*y+g-1,S=(n+1)*(y-1)+g-1,A=(n+1)*(y-1)+g,x=(n+1)*y+g;l.push(m,S,x),l.push(S,A,x)}this.setIndex(l),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(u,3)),this.setAttribute("uv",new jt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function qn(s){const t={};for(const e in s){t[e]={};for(const i in s[e]){const n=s[e][i];if(Xl(n))n.isRenderTargetTexture?(Ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Xl(n[0])){const r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function Ve(s){const t={};for(let e=0;e<s.length;e++){const i=qn(s[e]);for(const n in i)t[n]=i[n]}return t}function Xl(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function zu(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function lh(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$t.workingColorSpace}const bs={clone:qn,merge:Ve};var Gu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ke extends ji{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gu,this.fragmentShader=Hu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qn(t.uniforms),this.uniformsGroups=zu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const i in t.uniforms){const n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new xt().setHex(n.value);break;case"v2":this.uniforms[i].value=new vt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new I().fromArray(n.value);break;case"v4":this.uniforms[i].value=new he().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Bt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new se().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class ch extends ke{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Rt extends ji{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fo,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Vu extends ji{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=eu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Wu extends ji{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Go extends Ce{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new xt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Xu extends Go{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Ma=new se,ql=new I,Yl=new I;class hh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.mapType=qe,this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ys,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new he(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;ql.setFromMatrixPosition(t.matrixWorld),e.position.copy(ql),Yl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yl),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){Ma.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Ma,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,a=n?n.z/r.x:1,o=n?n.w/r.y:1,l=n?n.x/r.x:0,c=n?n.y/r.y:0;t.coordinateSystem===Ss||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Ma)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const nr=new I,sr=new Si,wi=new I;class uh extends Ce{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=Mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(nr,sr,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nr,sr,wi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){const n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(nr,sr,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nr,sr,wi.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}}const Ki=new I,$l=new vt,Kl=new vt;class ci extends uh{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=po*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan($r*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return po*2*Math.atan(Math.tan($r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z),Ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z)}getViewSize(t,e){return this.getViewBounds(t,$l,Kl),e.subVectors(Kl,$l)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan($r*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class qu extends hh{constructor(){super(new ci(90,1,.5,500)),this.isPointLightShadow=!0}}class ti extends Go{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new qu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Ho extends uh{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Yu extends hh{constructor(){super(new Ho(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Zl extends Go{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.shadow=new Yu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const On=-90,Bn=1;class Vo extends Ce{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new ci(On,Bn,t,e);n.layers=this.layers,this.add(n);const r=new ci(On,Bn,t,e);r.layers=this.layers,this.add(r);const a=new ci(On,Bn,t,e);a.layers=this.layers,this.add(a);const o=new ci(On,Bn,t,e);o.layers=this.layers,this.add(o);const l=new ci(On,Bn,t,e);l.layers=this.layers,this.add(l);const c=new ci(On,Bn,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Mi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ss)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,h,p),t.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class $u extends ci{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}class Ku{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Zu.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function Zu(){this._document.hidden===!1&&this.reset()}const Jl=new se;class Ju{constructor(t,e,i=0,n=1/0){this.ray=new Or(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new Fo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Qt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Jl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Jl),this}intersectObject(t,e=!0,i=[]){return xo(t,this,i,e),i.sort(Ql),i}intersectObjects(t,e=!0,i=[]){for(let n=0,r=t.length;n<r;n++)xo(t[n],this,i,e);return i.sort(Ql),i}}function Ql(s,t){return s.distance-t.distance}function xo(s,t,e,i){let n=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){const r=s.children;for(let a=0,o=r.length;a<o;a++)xo(r[a],t,e,!0)}}function jl(s,t,e,i){const n=Qu(i);switch(e){case Hc:return s*t;case Lo:return s*t/n.components*n.byteLength;case Do:return s*t/n.components*n.byteLength;case gn:return s*t*2/n.components*n.byteLength;case Io:return s*t*2/n.components*n.byteLength;case Vc:return s*t*3/n.components*n.byteLength;case vi:return s*t*4/n.components*n.byteLength;case No:return s*t*4/n.components*n.byteLength;case fr:case pr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case mr:case gr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Oa:case ka:return Math.max(s,16)*Math.max(t,8)/4;case Fa:case Ba:return Math.max(s,8)*Math.max(t,8)/2;case za:case Ga:case Va:case Wa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ha:case vr:case Xa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case qa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ya:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case $a:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Ka:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Za:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Ja:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Qa:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case ja:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case to:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case eo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case io:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case no:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case so:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case ro:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case ao:case oo:case lo:return Math.ceil(s/4)*Math.ceil(t/4)*16;case co:case ho:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Mr:case uo:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Qu(s){switch(s){case qe:case Bc:return{byteLength:1,components:1};case Ms:case kc:case Ye:return{byteLength:2,components:1};case Co:case Po:return{byteLength:2,components:4};case Ci:case Ro:case hi:return{byteLength:4,components:1};case zc:case Gc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:So}}));typeof window<"u"&&(window.__THREE__?Ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=So);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function dh(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function ju(s){const t=new WeakMap;function e(l,c){const u=l.array,d=l.usage,h=u.byteLength,p=s.createBuffer();s.bindBuffer(c,p),s.bufferData(c,u,d),l.onUploadCallback();let _;if(u instanceof Float32Array)_=s.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)_=s.HALF_FLOAT;else if(u instanceof Uint16Array)_=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=s.SHORT;else if(u instanceof Uint32Array)_=s.UNSIGNED_INT;else if(u instanceof Int32Array)_=s.INT;else if(u instanceof Int8Array)_=s.BYTE;else if(u instanceof Uint8Array)_=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,u){const d=c.array,h=c.updateRanges;if(s.bindBuffer(u,l),h.length===0)s.bufferSubData(u,0,d);else{h.sort(n);let p=0;for(let _=1;_<h.length;_++){const y=h[p],g=h[_];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++p,h[p]=g)}h.length=p+1;for(let _=0,y=h.length;_<y;_++){const g=h[_];s.bufferSubData(u,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var td=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ed=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,id=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ad=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,od=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ld=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,cd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ud=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dd=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,fd=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,pd=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,md=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,gd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_d=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Md=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Sd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,yd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,bd=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,wd=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Ed=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Td=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ad=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ld=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Dd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Id=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Nd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ud=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Fd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Od=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zd=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Gd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vd=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wd=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Xd=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,qd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yd=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$d=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kd=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zd=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Jd=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Qd=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,jd=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,tf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ef=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,nf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,af=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,of=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,hf=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,uf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,df=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ff=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pf=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gf=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,_f=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,vf=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Mf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,bf=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,wf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ef=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Af=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cf=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Pf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Df=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,If=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Nf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Uf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ff=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Of=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Bf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,kf=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,zf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gf=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Hf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vf=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Wf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yf=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,$f=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Kf=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Zf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Jf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Qf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,jf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const tp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ep=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ip=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,np=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ap=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,op=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,lp=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,cp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,up=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dp=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,fp=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,pp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,mp=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gp=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_p=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xp=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,vp=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Mp=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Sp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,yp=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,bp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wp=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Ep=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tp=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ap=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rp=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Cp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Pp=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Lp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Dp=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ip=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Vt={alphahash_fragment:td,alphahash_pars_fragment:ed,alphamap_fragment:id,alphamap_pars_fragment:nd,alphatest_fragment:sd,alphatest_pars_fragment:rd,aomap_fragment:ad,aomap_pars_fragment:od,batching_pars_vertex:ld,batching_vertex:cd,begin_vertex:hd,beginnormal_vertex:ud,bsdfs:dd,iridescence_fragment:fd,bumpmap_pars_fragment:pd,clipping_planes_fragment:md,clipping_planes_pars_fragment:gd,clipping_planes_pars_vertex:_d,clipping_planes_vertex:xd,color_fragment:vd,color_pars_fragment:Md,color_pars_vertex:Sd,color_vertex:yd,common:bd,defaultnormal_vertex:wd,displacementmap_pars_vertex:Ed,displacementmap_vertex:Td,emissivemap_fragment:Ad,emissivemap_pars_fragment:Rd,colorspace_fragment:Cd,colorspace_pars_fragment:Pd,envmap_fragment:Ld,envmap_common_pars_fragment:Dd,envmap_pars_fragment:Id,envmap_pars_vertex:Nd,envmap_physical_pars_fragment:Xd,envmap_vertex:Ud,fog_vertex:Fd,fog_pars_vertex:Od,fog_fragment:Bd,fog_pars_fragment:kd,gradientmap_pars_fragment:zd,lightmap_pars_fragment:Gd,lights_lambert_fragment:Hd,lights_lambert_pars_fragment:Vd,lights_pars_begin:Wd,lights_toon_fragment:qd,lights_toon_pars_fragment:Yd,lights_phong_fragment:$d,lights_phong_pars_fragment:Kd,lights_physical_fragment:Zd,lights_physical_pars_fragment:Jd,lights_fragment_begin:Qd,lights_fragment_maps:jd,lights_fragment_end:tf,lightprobes_pars_fragment:ef,logdepthbuf_fragment:nf,logdepthbuf_pars_fragment:sf,logdepthbuf_pars_vertex:rf,logdepthbuf_vertex:af,map_fragment:of,map_pars_fragment:lf,map_particle_fragment:cf,map_particle_pars_fragment:hf,metalnessmap_fragment:uf,metalnessmap_pars_fragment:df,morphinstance_vertex:ff,morphcolor_vertex:pf,morphnormal_vertex:mf,morphtarget_pars_vertex:gf,morphtarget_vertex:_f,normal_fragment_begin:xf,normal_fragment_maps:vf,normal_pars_fragment:Mf,normal_pars_vertex:Sf,normal_vertex:yf,normalmap_pars_fragment:bf,clearcoat_normal_fragment_begin:wf,clearcoat_normal_fragment_maps:Ef,clearcoat_pars_fragment:Tf,iridescence_pars_fragment:Af,opaque_fragment:Rf,packing:Cf,premultiplied_alpha_fragment:Pf,project_vertex:Lf,dithering_fragment:Df,dithering_pars_fragment:If,roughnessmap_fragment:Nf,roughnessmap_pars_fragment:Uf,shadowmap_pars_fragment:Ff,shadowmap_pars_vertex:Of,shadowmap_vertex:Bf,shadowmask_pars_fragment:kf,skinbase_vertex:zf,skinning_pars_vertex:Gf,skinning_vertex:Hf,skinnormal_vertex:Vf,specularmap_fragment:Wf,specularmap_pars_fragment:Xf,tonemapping_fragment:qf,tonemapping_pars_fragment:Yf,transmission_fragment:$f,transmission_pars_fragment:Kf,uv_pars_fragment:Zf,uv_pars_vertex:Jf,uv_vertex:Qf,worldpos_vertex:jf,background_vert:tp,background_frag:ep,backgroundCube_vert:ip,backgroundCube_frag:np,cube_vert:sp,cube_frag:rp,depth_vert:ap,depth_frag:op,distance_vert:lp,distance_frag:cp,equirect_vert:hp,equirect_frag:up,linedashed_vert:dp,linedashed_frag:fp,meshbasic_vert:pp,meshbasic_frag:mp,meshlambert_vert:gp,meshlambert_frag:_p,meshmatcap_vert:xp,meshmatcap_frag:vp,meshnormal_vert:Mp,meshnormal_frag:Sp,meshphong_vert:yp,meshphong_frag:bp,meshphysical_vert:wp,meshphysical_frag:Ep,meshtoon_vert:Tp,meshtoon_frag:Ap,points_vert:Rp,points_frag:Cp,shadow_vert:Pp,shadow_frag:Lp,sprite_vert:Dp,sprite_frag:Ip};class Wo extends $e{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new sh(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},n=new At(5,5,5),r=new ke({name:"CubemapFromEquirect",uniforms:qn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Xe,blending:un});r.uniforms.tEquirect.value=e;const a=new V(n,r),o=e.minFilter;return e.minFilter===Hn&&(e.minFilter=Be),new Vo(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}}class fh{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Vo(1,10,null),this._boxMesh=new V(new At(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Qi||t.mapping===pn?(this._cubemapMaterial===null&&(this._cubemapMaterial=ec(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=tc(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){const n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;const a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ec(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Lr(s,t,e){return new Wo(s,{minFilter:Hn,generateMipmaps:t,type:Ye,colorSpace:Sr,depthBuffer:e})}function Zn(s,t,e){return new ke({name:s,uniforms:t,vertexShader:Vt.cube_vert,fragmentShader:e,side:Xe,blending:un,depthTest:!1,depthWrite:!1})}function tc(s){return Zn(s+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function ec(s){return Zn(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const Np=256,ic=256,Up=512;class Fp{constructor(t){this._cubeMapGenerator=new fh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){const n=e*9-1,r=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,a=Math.min(Math.max(mo(6/r),16),Np),o=Math.min(2*a,ic),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Lr(a,!1,!1),i.texture.minFilter=Be);const d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Op());const h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){const e=t.image,n=t.mapping===Qi||t.mapping===pn?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(mo(n),ic),Up);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Lr(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function Op(){return Zn("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}const ft={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},envMapRotation:{value:new Bt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},Ti={basic:{uniforms:Ve([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:Ve([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new xt(0)},envMapIntensity:{value:1}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:Ve([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:Ve([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:Ve([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new xt(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:Ve([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:Ve([ft.points,ft.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:Ve([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:Ve([ft.common,ft.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:Ve([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:Ve([ft.sprite,ft.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Bt}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distance:{uniforms:Ve([ft.common,ft.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distance_vert,fragmentShader:Vt.distance_frag},shadow:{uniforms:Ve([ft.lights,ft.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};Ti.physical={uniforms:Ve([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Bt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};const rr={r:0,b:0,g:0},Bp=new se,ph=new Bt;ph.set(-1,0,0,0,1,0,0,0,1);function kp(s,t,e,i,n,r){const a=new xt(0);let o=n===!0?0:1,l,c,u=null,d=0,h=null,p=new WeakMap,_=null;function y(v){let b=v.isScene===!0?v.background:null;if(b&&b.isTexture){const f=b.mapping;(f===Qi||f===pn||f===ur||f===dr)&&v.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=g(v):b=t.get(b)}return b}function g(v){const b=v.background;let f=p.get(v);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},p.set(v,f));const M=v.backgroundBlurriness;if(f.texture!==b||f.version!==b.pmremVersion||f.blurriness!==M){const C=b.image;if(!(C&&(b.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;_===null&&(_=new Fp(s)),f.renderTarget=_.fromTexture(b,M,f.renderTarget),f.texture!==b&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),b.addEventListener("dispose",f.onTextureDispose),f.texture=b),f.version=b.pmremVersion,f.blurriness=M}return f.renderTarget.texture}function m(v){let b=!1;const f=y(v);f===null?A(a,o):f&&f.isColor&&(A(f,1),b=!0);const M=s.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function S(v,b){const f=y(b);f&&f.isCubeTexture?(c===void 0&&(c=new V(new At(1,1,1),new ke({name:"BackgroundCubeMaterial",uniforms:qn(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,C,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=f,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Bp.makeRotationFromEuler(b.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ph),c.material.toneMapped=$t.getTransfer(f.colorSpace)!==ne,(u!==f||d!==f.version||h!==s.toneMapping)&&(c.material.needsUpdate=!0,u=f,d=f.version,h=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):f&&f.isTexture&&(l===void 0&&(l=new V(new Kn(2,2),new ke({name:"BackgroundMaterial",uniforms:qn(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=f,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=$t.getTransfer(f.colorSpace)!==ne,f.matrixAutoUpdate===!0&&f.updateMatrix(),l.material.uniforms.uvTransform.value.copy(f.matrix),(u!==f||d!==f.version||h!==s.toneMapping)&&(l.material.needsUpdate=!0,u=f,d=f.version,h=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function A(v,b){v.getRGB(rr,lh(s)),e.buffers.color.setClear(rr.r,rr.g,rr.b,b,r)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(v,b=1){a.set(v),o=b,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,A(a,o)},render:m,addToRenderList:S,dispose:x}}function zp(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=h(null);let r=n,a=!1;function o(P,N,D,O,G){let Y=!1;const B=d(P,O,D,N);r!==B&&(r=B,c(r.object)),Y=p(P,O,D,G),Y&&_(P,O,D,G),G!==null&&t.update(G,s.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,x(P,N,D,O),G!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return s.createVertexArray()}function c(P){return s.bindVertexArray(P)}function u(P){return s.deleteVertexArray(P)}function d(P,N,D,O){const G=O.wireframe===!0;let Y=i[N.id];Y===void 0&&(Y={},i[N.id]=Y);const B=P.isInstancedMesh===!0?P.id:0;let Q=Y[B];Q===void 0&&(Q={},Y[B]=Q);let X=Q[D.id];X===void 0&&(X={},Q[D.id]=X);let j=X[G];return j===void 0&&(j=h(l()),X[G]=j),j}function h(P){const N=[],D=[],O=[];for(let G=0;G<e;G++)N[G]=0,D[G]=0,O[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:D,attributeDivisors:O,object:P,attributes:{},index:null}}function p(P,N,D,O){const G=r.attributes,Y=N.attributes;let B=0;const Q=D.getAttributes();for(const X in Q)if(Q[X].location>=0){const _t=G[X];let Mt=Y[X];if(Mt===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(Mt=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(Mt=P.instanceColor)),_t===void 0||_t.attribute!==Mt||Mt&&_t.data!==Mt.data)return!0;B++}return r.attributesNum!==B||r.index!==O}function _(P,N,D,O){const G={},Y=N.attributes;let B=0;const Q=D.getAttributes();for(const X in Q)if(Q[X].location>=0){let _t=Y[X];_t===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(_t=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(_t=P.instanceColor));const Mt={};Mt.attribute=_t,_t&&_t.data&&(Mt.data=_t.data),G[X]=Mt,B++}r.attributes=G,r.attributesNum=B,r.index=O}function y(){const P=r.newAttributes;for(let N=0,D=P.length;N<D;N++)P[N]=0}function g(P){m(P,0)}function m(P,N){const D=r.newAttributes,O=r.enabledAttributes,G=r.attributeDivisors;D[P]=1,O[P]===0&&(s.enableVertexAttribArray(P),O[P]=1),G[P]!==N&&(s.vertexAttribDivisor(P,N),G[P]=N)}function S(){const P=r.newAttributes,N=r.enabledAttributes;for(let D=0,O=N.length;D<O;D++)N[D]!==P[D]&&(s.disableVertexAttribArray(D),N[D]=0)}function A(P,N,D,O,G,Y,B){B===!0?s.vertexAttribIPointer(P,N,D,G,Y):s.vertexAttribPointer(P,N,D,O,G,Y)}function x(P,N,D,O){y();const G=O.attributes,Y=D.getAttributes(),B=N.defaultAttributeValues;for(const Q in Y){const X=Y[Q];if(X.location>=0){let j=G[Q];if(j===void 0&&(Q==="instanceMatrix"&&P.instanceMatrix&&(j=P.instanceMatrix),Q==="instanceColor"&&P.instanceColor&&(j=P.instanceColor)),j!==void 0){const _t=j.normalized,Mt=j.itemSize,Xt=t.get(j);if(Xt===void 0)continue;const Z=Xt.buffer,pt=Xt.type,yt=Xt.bytesPerElement,Pt=pt===s.INT||pt===s.UNSIGNED_INT||j.gpuType===Ro;if(j.isInterleavedBufferAttribute){const mt=j.data,kt=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,ve=j.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let Dt=0;Dt<X.locationSize;Dt++)m(X.location+Dt,mt.meshPerAttribute);P.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Dt=0;Dt<X.locationSize;Dt++)g(X.location+Dt);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let Dt=0;Dt<X.locationSize;Dt++)A(X.location+Dt,Mt/X.locationSize,pt,_t,kt*yt,(ve+Mt/X.locationSize*Dt)*yt,Pt)}else{if(j.isInstancedBufferAttribute){for(let mt=0;mt<X.locationSize;mt++)m(X.location+mt,j.meshPerAttribute);P.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let mt=0;mt<X.locationSize;mt++)g(X.location+mt);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let mt=0;mt<X.locationSize;mt++)A(X.location+mt,Mt/X.locationSize,pt,_t,Mt*yt,Mt/X.locationSize*mt*yt,Pt)}}else if(B!==void 0){const _t=B[Q];if(_t!==void 0)switch(_t.length){case 2:s.vertexAttrib2fv(X.location,_t);break;case 3:s.vertexAttrib3fv(X.location,_t);break;case 4:s.vertexAttrib4fv(X.location,_t);break;default:s.vertexAttrib1fv(X.location,_t)}}}}S()}function v(){C();for(const P in i){const N=i[P];for(const D in N){const O=N[D];for(const G in O){const Y=O[G];for(const B in Y)u(Y[B].object),delete Y[B];delete O[G]}}delete i[P]}}function b(P){if(i[P.id]===void 0)return;const N=i[P.id];for(const D in N){const O=N[D];for(const G in O){const Y=O[G];for(const B in Y)u(Y[B].object),delete Y[B];delete O[G]}}delete i[P.id]}function f(P){for(const N in i){const D=i[N];for(const O in D){const G=D[O];if(G[P.id]===void 0)continue;const Y=G[P.id];for(const B in Y)u(Y[B].object),delete Y[B];delete G[P.id]}}}function M(P){for(const N in i){const D=i[N],O=P.isInstancedMesh===!0?P.id:0,G=D[O];if(G!==void 0){for(const Y in G){const B=G[Y];for(const Q in B)u(B[Q].object),delete B[Q];delete G[Y]}delete D[O],Object.keys(D).length===0&&delete i[N]}}}function C(){T(),a=!0,r!==n&&(r=n,c(r.object))}function T(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:C,resetDefaultState:T,dispose:v,releaseStatesOfGeometry:b,releaseStatesOfObject:M,releaseStatesOfProgram:f,initAttributes:y,enableAttribute:g,disableUnusedAttributes:S}}function Gp(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,u){u!==0&&(s.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let p=0;p<u;p++)h+=c[p];e.update(h,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Hp(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const f=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(f){return!(f!==vi&&i.convert(f)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(f){const M=f===Ye&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(f!==qe&&f!==hi&&!M&&i.convert(f)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(f){if(f==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(Ft("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Ft("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Ft("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),S=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),A=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),v=s.getParameter(s.MAX_SAMPLES),b=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:S,maxVaryings:A,maxFragmentUniforms:x,maxSamples:v,samples:b}}function Vp(s){const t=this;let e=null,i=0,n=!1,r=!1;const a=new Zi,o=new Bt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const p=d.length!==0||h||i!==0||n;return n=h,i=d.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,p){const _=d.clippingPlanes,y=d.clipIntersection,g=d.clipShadows,m=s.get(d);if(!n||_===null||_.length===0||r&&!g)r?u(null):c();else{const S=r?0:i,A=S*4;let x=m.clippingState||null;l.value=x,x=u(_,h,A,p);for(let v=0;v!==A;++v)x[v]=e[v];m.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(d,h,p,_){const y=d!==null?d.length:0;let g=null;if(y!==0){if(g=l.value,_!==!0||g===null){const m=p+y*4,S=h.matrixWorldInverse;o.getNormalMatrix(S),(g===null||g.length<m)&&(g=new Float32Array(m));for(let A=0,x=p;A!==y;++A,x+=4)a.copy(d[A]).applyMatrix4(S,o),a.normal.toArray(g,x),g[x+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}const nc=256,Wp=3,Xp=20,mh=256,gh=16,qp=3,Yp=new I,$p=new xt;class ws{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new fh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){const{size:a=256,position:o=Yp}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,h=l.autoClearColor,p=l.autoClearDepth,_=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor($p));const g=new Vo(i,n,u);return g.position.copy(o),g.update(l,t),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=p,l.autoClearStencil=_,t.background=y,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(nc,mo(t))}_fromTexture(t,e){t.mapping===Qi||t.mapping===pn?this._setSize(t.image.length===0?nc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const t=this._cubeSize,e=Lr(t,!1,!1),i=Math.log2(t)-Wp;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Lr(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Kp(),this._integrationMaterial=Zp());const e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/gh);for(let a=0;a<=i;a++){const o=ws.lodToRoughness(a,i);if(a>i-qp)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{const l=o>0?Math.log2(e)+.5*Math.log2(6/(mh*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Jp());const i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}}function Kp(){return Zn("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${mh}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Zp(){return Zn("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gh}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Jp(){return Zn("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Xp}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Qp(s){let t=new WeakMap,e=new WeakMap,i=null;function n(h,p=!1){return h==null?null:p?a(h):r(h)}function r(h){if(h&&h.isTexture){const p=h.mapping;if(p===ur||p===dr)if(t.has(h)){const _=t.get(h).texture;return o(_,h.mapping)}else{const _=h.image;if(_&&_.height>0){const y=new Wo(_.height);return y.fromEquirectangularTexture(s,h),t.set(h,y),h.addEventListener("dispose",c),o(y.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const p=h.mapping,_=p===ur||p===dr,y=p===Qi||p===pn;if(_||y){let g=e.get(h);const m=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return i===null&&(i=new ws(s)),g=_?i.fromEquirectangular(h,g):i.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),g.texture;if(g!==void 0)return g.texture;{const S=h.image;return _&&S&&S.height>0||y&&S&&l(S)?(i===null&&(i=new ws(s)),g=_?i.fromEquirectangular(h):i.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function o(h,p){return p===ur?h.mapping=Qi:p===dr&&(h.mapping=pn),h}function l(h){let p=0;const _=6;for(let y=0;y<_;y++)h[y]!==void 0&&p++;return p===_}function c(h){const p=h.target;p.removeEventListener("dispose",c);const _=t.get(p);_!==void 0&&(t.delete(p),_.dispose())}function u(h){const p=h.target;p.removeEventListener("dispose",u);const _=e.get(p);_!==void 0&&(e.delete(p),_.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:d}}function jp(s){const t={};function e(i){if(t[i]!==void 0)return t[i];const n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&zi("WebGLRenderer: "+i+" extension not supported."),n}}}function tm(s,t,e,i){const n={},r=new WeakMap,a=new FinalizationRegistry(_=>delete n[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(const g in _.attributes)t.remove(_.attributes[g]);_.removeEventListener("dispose",o),delete n[_.id],a.unregister(_);const y=r.get(_);y&&(t.remove(y),r.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,y){return n[y.id]!==void 0||(y.addEventListener("dispose",o),n[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function u(_){const y=_.attributes;for(const g in y)t.update(y[g],s.ARRAY_BUFFER)}function d(_){const y=_.index,g=_.attributes.position;let m=0;if(g===void 0)return;const S=y!==null?y.count:g.count-1,A=g.count>=65535?eh:th,x=new A(Math.ceil(S/3)*6,1),v=x.array;if(y!==null){const f=y.array;m=y.version;for(let M=0,C=0;M<S;M+=3){const T=f[M+0],P=f[M+1],N=f[M+2];v[C++]=T,v[C++]=P,v[C++]=P,v[C++]=N,v[C++]=N,v[C++]=T}}else{m=g.version;for(let f=0,M=0;f<S;f+=3){const C=f+0,T=f+1,P=f+2;v[M++]=C,v[M++]=T,v[M++]=T,v[M++]=P,v[M++]=P,v[M++]=C}}x.version=m;const b=r.get(_);b&&t.remove(b),r.set(_,x)}function h(_){const y=r.get(_);if(y){const g=_.index;g!==null&&y.version<g.version&&d(_)}else d(_);return r.get(_)}function p(){for(const _ in n){const y=n[_].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:h,dispose:p}}function em(s,t,e){let i;function n(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){s.drawElements(i,h,r,d*a),e.update(h,i,1)}function c(d,h,p){p!==0&&(s.drawElementsInstanced(i,h,r,d*a,p),e.update(h,i,p))}function u(d,h,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,p);let y=0;for(let g=0;g<p;g++)y+=h[g];e.update(y,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function im(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Qt("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function nm(s,t,e){const i=new WeakMap,n=new he;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let h=i.get(o);if(h===void 0||h.count!==d){let T=function(){M.dispose(),i.delete(o),o.removeEventListener("dispose",T)};var p=T;h!==void 0&&h.texture.dispose();const _=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],S=o.morphAttributes.normal||[],A=o.morphAttributes.color||[];let x=0;_===!0&&(x=1),y===!0&&(x=2),g===!0&&(x=3);let v=o.attributes.position.count*x,b=1;v>t.maxTextureSize&&(b=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);const f=new Float32Array(v*b*4*d),M=new Jc(f,v,b,d);M.type=hi,M.needsUpdate=!0;const C=x*4;for(let P=0;P<d;P++){const N=m[P],D=S[P],O=A[P],G=v*b*4*P;for(let Y=0;Y<N.count;Y++){const B=Y*C;_===!0&&(n.fromBufferAttribute(N,Y),f[G+B+0]=n.x,f[G+B+1]=n.y,f[G+B+2]=n.z,f[G+B+3]=0),y===!0&&(n.fromBufferAttribute(D,Y),f[G+B+4]=n.x,f[G+B+5]=n.y,f[G+B+6]=n.z,f[G+B+7]=0),g===!0&&(n.fromBufferAttribute(O,Y),f[G+B+8]=n.x,f[G+B+9]=n.y,f[G+B+10]=n.z,f[G+B+11]=O.itemSize===4?n.w:1)}}h={count:d,texture:M,size:new vt(v,b)},i.set(o,h),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let _=0;for(let g=0;g<c.length;g++)_+=c[g];const y=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(s,"morphTargetBaseInfluence",y),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function sm(s,t,e,i,n){let r=new WeakMap;function a(c){const u=n.render.frame,d=c.geometry,h=t.get(c,d);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return h}function o(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}const rm={[yo]:"LINEAR_TONE_MAPPING",[bo]:"REINHARD_TONE_MAPPING",[wo]:"CINEON_TONE_MAPPING",[Ur]:"ACES_FILMIC_TONE_MAPPING",[To]:"AGX_TONE_MAPPING",[Ao]:"NEUTRAL_TONE_MAPPING",[Eo]:"CUSTOM_TONE_MAPPING"};function am(s,t,e,i,n,r){const a=new $e(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new me;u.setAttribute("position",new jt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new jt([0,2,0,0,2,0],2));const d=new ch({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new V(u,d),p=new Ho(-1,1,1,-1,0,1);let _=null,y=null,g=!1,m,S=null,A=[],x=!1,v=performance.now();this.setSize=function(b,f){a.setSize(b,f),o!==null&&o.setSize(b,f),l!==null&&l.setSize(b,f);for(let M=0;M<A.length;M++){const C=A[M];C.setSize&&C.setSize(b,f)}},this.setEffects=function(b){A=b,x=A.length>0&&A[0].isRenderPass===!0;const f=a.width,M=a.height;A.length>0&&o===null&&(o=new $e(f,M,{type:Ye,depthBuffer:!1,stencilBuffer:!1}),l=new $e(f,M,{type:Ye,depthBuffer:!1,stencilBuffer:!1}));const C=n===!0&&A.some(T=>T.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new Wn(f,M),r===!0&&(c.format=Fi,c.type=Vn)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let T=0;T<A.length;T++){const P=A[T];P.setSize&&P.setSize(f,M),C&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(b,f){if(g||b.toneMapping===Gi&&A.length===0)return!1;if(S=f,f!==null){const M=f.width,C=f.height;(a.width!==M||a.height!==C)&&this.setSize(M,C)}return x===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=Gi,!0},this.hasRenderPass=function(){return x},this.end=function(b){b.toneMapping=m,g=!0;const f=performance.now(),M=(f-v)/1e3;v=f;let C=a,T=o;for(let P=0;P<A.length;P++){const N=A[P];N.enabled!==!1&&(N.render(b,T,C,M),N.needsSwap!==!1&&(C=T,T=T===o?l:o))}if(_!==b.outputColorSpace||y!==b.toneMapping){_=b.outputColorSpace,y=b.toneMapping,d.defines={},$t.getTransfer(_)===ne&&(d.defines.SRGB_TRANSFER="");const P=rm[y];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=C.texture,b.setRenderTarget(S),b.render(h,p),S=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}const _h=new ze,xh=new Wn(1,1),vh=new ah(1),Mh=new Jc,Sh=new vu,yh=new sh,sc=[],rc=[],ac=new Float32Array(16),oc=new Float32Array(9),lc=new Float32Array(4);function Jn(s,t,e){const i=s[0];if(i<=0||i>0)return s;const n=t*e;let r=sc[n];if(r===void 0&&(r=new Float32Array(n),sc[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Ee(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Te(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function zr(s,t){let e=rc[t];e===void 0&&(e=new Int32Array(t),rc[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function om(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function lm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;s.uniform2fv(this.addr,t),Te(e,t)}}function cm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ee(e,t))return;s.uniform3fv(this.addr,t),Te(e,t)}}function hm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;s.uniform4fv(this.addr,t),Te(e,t)}}function um(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ee(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Te(e,t)}else{if(Ee(e,i))return;lc.set(i),s.uniformMatrix2fv(this.addr,!1,lc),Te(e,i)}}function dm(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ee(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Te(e,t)}else{if(Ee(e,i))return;oc.set(i),s.uniformMatrix3fv(this.addr,!1,oc),Te(e,i)}}function fm(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ee(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Te(e,t)}else{if(Ee(e,i))return;ac.set(i),s.uniformMatrix4fv(this.addr,!1,ac),Te(e,i)}}function pm(s,t){const e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function mm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;s.uniform2iv(this.addr,t),Te(e,t)}}function gm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;s.uniform3iv(this.addr,t),Te(e,t)}}function _m(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;s.uniform4iv(this.addr,t),Te(e,t)}}function xm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function vm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;s.uniform2uiv(this.addr,t),Te(e,t)}}function Mm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;s.uniform3uiv(this.addr,t),Te(e,t)}}function Sm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;s.uniform4uiv(this.addr,t),Te(e,t)}}function Gr(s){return s.version===0&&(s.compareFunction=qc,s.needsUpdate=!0),s}function ym(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=Gr(xh):r=_h,e.setTexture2D(t||r,n)}function bm(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Sh,n)}function wm(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Gr(vh):r=yh,e.setTextureCube(t||r,n)}function Em(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Mh,n)}function Tm(s){switch(s){case 5126:return om;case 35664:return lm;case 35665:return cm;case 35666:return hm;case 35674:return um;case 35675:return dm;case 35676:return fm;case 5124:case 35670:return pm;case 35667:case 35671:return mm;case 35668:case 35672:return gm;case 35669:case 35673:return _m;case 5125:return xm;case 36294:return vm;case 36295:return Mm;case 36296:return Sm;case 35678:case 36198:case 36298:case 36306:case 35682:return ym;case 35679:case 36299:case 36307:return bm;case 35680:case 36300:case 36308:case 36293:return wm;case 36289:case 36303:case 36311:case 36292:return Em}}function Am(s,t){s.uniform1fv(this.addr,t)}function Rm(s,t){const e=Jn(t,this.size,2);s.uniform2fv(this.addr,e)}function Cm(s,t){const e=Jn(t,this.size,3);s.uniform3fv(this.addr,e)}function Pm(s,t){const e=Jn(t,this.size,4);s.uniform4fv(this.addr,e)}function Lm(s,t){const e=Jn(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Dm(s,t){const e=Jn(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Im(s,t){const e=Jn(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Nm(s,t){s.uniform1iv(this.addr,t)}function Um(s,t){s.uniform2iv(this.addr,t)}function Fm(s,t){s.uniform3iv(this.addr,t)}function Om(s,t){s.uniform4iv(this.addr,t)}function Bm(s,t){s.uniform1uiv(this.addr,t)}function km(s,t){s.uniform2uiv(this.addr,t)}function zm(s,t){s.uniform3uiv(this.addr,t)}function Gm(s,t){s.uniform4uiv(this.addr,t)}function Hm(s,t,e){const i=this.cache,n=t.length,r=zr(e,n);Ee(i,r)||(s.uniform1iv(this.addr,r),Te(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Gr(xh):a=_h;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function Vm(s,t,e){const i=this.cache,n=t.length,r=zr(e,n);Ee(i,r)||(s.uniform1iv(this.addr,r),Te(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||Sh,r[a])}function Wm(s,t,e){const i=this.cache,n=t.length,r=zr(e,n);Ee(i,r)||(s.uniform1iv(this.addr,r),Te(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Gr(vh):a=yh;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function Xm(s,t,e){const i=this.cache,n=t.length,r=zr(e,n);Ee(i,r)||(s.uniform1iv(this.addr,r),Te(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Mh,r[a])}function qm(s){switch(s){case 5126:return Am;case 35664:return Rm;case 35665:return Cm;case 35666:return Pm;case 35674:return Lm;case 35675:return Dm;case 35676:return Im;case 5124:case 35670:return Nm;case 35667:case 35671:return Um;case 35668:case 35672:return Fm;case 35669:case 35673:return Om;case 5125:return Bm;case 36294:return km;case 36295:return zm;case 36296:return Gm;case 35678:case 36198:case 36298:case 36306:case 35682:return Hm;case 35679:case 36299:case 36307:return Vm;case 35680:case 36300:case 36308:case 36293:return Wm;case 36289:case 36303:case 36311:case 36292:return Xm}}class Ym{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Tm(e.type)}}class $m{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=qm(e.type)}}class Km{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let r=0,a=n.length;r!==a;++r){const o=n[r];o.setValue(t,e[o.id],i)}}}const Sa=/(\w+)(\])?(\[|\.)?/g;function cc(s,t){s.seq.push(t),s.map[t.id]=t}function Zm(s,t,e){const i=s.name,n=i.length;for(Sa.lastIndex=0;;){const r=Sa.exec(i),a=Sa.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){cc(e,c===void 0?new Ym(o,s,t):new $m(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new Km(o),cc(e,d)),e=d}}}class _r{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Zm(o,l,this)}const n=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){const r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,r=t.length;n!==r;++n){const a=t[n];a.id in e&&i.push(a)}return i}}function hc(s,t,e){const i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}const Jm=37297;let Qm=0;function jm(s,t){const e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const uc=new Bt;function t0(s){$t._getMatrix(uc,$t.workingColorSpace,s);const t=`mat3( ${uc.elements.map(e=>e.toFixed(4))} )`;switch($t.getTransfer(s)){case yr:return[t,"LinearTransferOETF"];case ne:return[t,"sRGBTransferOETF"];default:return Ft("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function dc(s,t,e){const i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+jm(s.getShaderSource(t),o)}else return r}function e0(s,t){const e=t0(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const i0={[yo]:"Linear",[bo]:"Reinhard",[wo]:"Cineon",[Ur]:"ACESFilmic",[To]:"AgX",[Ao]:"Neutral",[Eo]:"Custom"};function n0(s,t){const e=i0[t];return e===void 0?(Ft("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ar=new I;function s0(){$t.getLuminanceCoefficients(ar);const s=ar.x.toFixed(4),t=ar.y.toFixed(4),e=ar.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function r0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ps).join(`
`)}function a0(s){const t=[];for(const e in s){const i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function o0(s,t){const e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const r=s.getActiveAttrib(t,n),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function ps(s){return s!==""}function fc(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function pc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const l0=/^[ \t]*#include +<([\w\d./]+)>/gm;function vo(s){return s.replace(l0,c0)}function c0(s,t){const e=Vt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return vo(e)}const h0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mc(s){return s.replace(h0,u0)}function u0(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function gc(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const d0={[hr]:"SHADOWMAP_TYPE_PCF",[fs]:"SHADOWMAP_TYPE_VSM"};function f0(s){return d0[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const p0={[pn]:"ENVMAP_MODE_REFRACTION"};function m0(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":p0[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const g0={[Fc]:"ENVMAP_BLENDING_MULTIPLY",[Qh]:"ENVMAP_BLENDING_MIX",[jh]:"ENVMAP_BLENDING_ADD"};function _0(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":g0[s.combine]||"ENVMAP_BLENDING_NONE"}function x0(s,t,e,i){const n=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=f0(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=m0(e),d=_0(e),h=r0(e),p=a0(r),_=n.createProgram();let y,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ps).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ps).join(`
`),g.length>0&&(g+=`
`)):(y=[gc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ps).join(`
`),g=[gc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Gi?"#define TONE_MAPPING":"",e.toneMapping!==Gi?Vt.tonemapping_pars_fragment:"",e.toneMapping!==Gi?n0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,e0("linearToOutputTexel",e.outputColorSpace),s0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ps).join(`
`)),a=vo(a),a=fc(a,e),a=pc(a,e),o=vo(o),o=fc(o,e),o=pc(o,e),a=mc(a),o=mc(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",e.glslVersion===fl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===fl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const S=m+y+a,A=m+g+o,x=hc(n,n.VERTEX_SHADER,S),v=hc(n,n.FRAGMENT_SHADER,A);n.attachShader(_,x),n.attachShader(_,v),e.index0AttributeName!==void 0?n.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(_,0,"position"),n.linkProgram(_);function b(T){if(s.debug.checkShaderErrors){const P=n.getProgramInfoLog(_)||"",N=n.getShaderInfoLog(x)||"",D=n.getShaderInfoLog(v)||"",O=P.trim(),G=N.trim(),Y=D.trim();let B=!0,Q=!0;if(n.getProgramParameter(_,n.LINK_STATUS)===!1)if(B=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,_,x,v);else{const X=dc(n,x,"vertex"),j=dc(n,v,"fragment");Qt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(_,n.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+O+`
`+X+`
`+j)}else O!==""?Ft("WebGLProgram: Program Info Log:",O):(G===""||Y==="")&&(Q=!1);Q&&(T.diagnostics={runnable:B,programLog:O,vertexShader:{log:G,prefix:y},fragmentShader:{log:Y,prefix:g}})}n.deleteShader(x),n.deleteShader(v),f=new _r(n,_),M=o0(n,_)}let f;this.getUniforms=function(){return f===void 0&&b(this),f};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=n.getProgramParameter(_,Jm)),C},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Qm++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=x,this.fragmentShader=v,this}let v0=0;class M0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){const n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new S0(t),e.set(t,i)),i}}class S0{constructor(t){this.id=v0++,this.code=t,this.usedTimes=0}}function y0(s){return s===gn||s===vr||s===Mr}function b0(s,t,e,i,n,r){const a=new Fo,o=new M0,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(f){return l.add(f),f===0?"uv":`uv${f}`}function _(f,M,C,T,P,N){const D=T.fog,O=P.geometry,G=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?T.environment:null,Y=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,B=t.get(f.envMap||G,Y),Q=h[f.type];let X=i.precision;f.precision!==null&&(X=i.getMaxPrecision(f.precision),X!==f.precision&&Ft("WebGLProgram.getParameters:",f.precision,"not supported, using",X,"instead."));const j=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,_t=j!==void 0?j.length:0;let Mt=0;O.morphAttributes.position!==void 0&&(Mt=1),O.morphAttributes.normal!==void 0&&(Mt=2),O.morphAttributes.color!==void 0&&(Mt=3);let Xt,Z,pt,yt;if(Q){const dt=Ti[Q];Xt=dt.vertexShader,Z=dt.fragmentShader}else{Xt=f.vertexShader,Z=f.fragmentShader;const dt=o.getVertexShaderStage(f),Ht=o.getFragmentShaderStage(f);o.update(f,dt,Ht),pt=dt.id,yt=Ht.id}const Pt=s.getRenderTarget(),mt=s.state.buffers.depth.getReversed(),kt=P.isInstancedMesh===!0,ve=P.isBatchedMesh===!0,Dt=!!f.map,re=!!f.matcap,ue=!!B,qt=ue&&B.isPMREMTexture===!0,Pe=!!f.aoMap,ge=!!f.lightMap,ii=!!f.bumpMap&&f.wireframe===!1,de=!!f.normalMap,ui=!!f.displacementMap,Le=!!f.emissiveMap,Ze=!!f.metalnessMap,ni=!!f.roughnessMap,si=f.anisotropy>0,F=f.clearcoat>0,ri=f.diffuseRoughness>0,fe=f.dispersion>0,pe=f.retroreflectivity>0,at=f.iridescence>0,be=f.sheen>0,It=f.transmission>0,Ot=si&&!!f.anisotropyMap,R=F&&!!f.clearcoatMap,w=F&&!!f.clearcoatNormalMap,k=F&&!!f.clearcoatRoughnessMap,tt=ri&&!!f.diffuseRoughnessMap,J=at&&!!f.iridescenceMap,st=at&&!!f.iridescenceThicknessMap,ot=be&&!!f.sheenColorMap,$=be&&!!f.sheenRoughnessMap,K=!!f.specularMap,rt=!!f.specularColorMap,St=!!f.specularIntensityMap,L=It&&!!f.transmissionMap,q=It&&!!f.thicknessMap,et=!!f.gradientMap,nt=!!f.alphaMap,ht=f.alphaTest>0,ut=!!f.alphaHash,Nt=!!f.extensions;let it=Gi;f.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(it=s.toneMapping);const zt=qt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Tt={shaderID:Q,shaderType:f.type,shaderName:f.name,vertexShader:Xt,fragmentShader:Z,defines:f.defines,customVertexShaderID:pt,customFragmentShaderID:yt,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:X,batching:ve,batchingColor:ve&&P._colorsTexture!==null,instancing:kt,instancingColor:kt&&P.instanceColor!==null,instancingMorph:kt&&P.morphTexture!==null,outputColorSpace:Pt===null?s.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:$t.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:Dt,matcap:re,envMap:ue,envMapMode:ue&&B.mapping,envMapPMREM:qt,envMapMaxLod:qt?zt.length-1:null,envMapSize:qt?zt[0].width:null,aoMap:Pe,lightMap:ge,bumpMap:ii,normalMap:de,displacementMap:ui,emissiveMap:Le,normalMapObjectSpace:de&&f.normalMapType===iu,normalMapTangentSpace:de&&f.normalMapType===fo,packedNormalMap:de&&f.normalMapType===fo&&y0(f.normalMap.format),metalnessMap:Ze,roughnessMap:ni,anisotropy:si,anisotropyMap:Ot,clearcoat:F,clearcoatMap:R,clearcoatNormalMap:w,clearcoatRoughnessMap:k,diffuseRoughness:ri,diffuseRoughnessMap:tt,dispersion:fe,retroreflection:pe,iridescence:at,iridescenceMap:J,iridescenceThicknessMap:st,sheen:be,sheenColorMap:ot,sheenRoughnessMap:$,specularMap:K,specularColorMap:rt,specularIntensityMap:St,transmission:It,transmissionMap:L,thicknessMap:q,gradientMap:et,opaque:f.transparent===!1&&f.blending===gs&&f.alphaToCoverage===!1,alphaMap:nt,alphaTest:ht,alphaHash:ut,combine:f.combine,mapUv:Dt&&p(f.map.channel),aoMapUv:Pe&&p(f.aoMap.channel),lightMapUv:ge&&p(f.lightMap.channel),bumpMapUv:ii&&p(f.bumpMap.channel),normalMapUv:de&&p(f.normalMap.channel),displacementMapUv:ui&&p(f.displacementMap.channel),emissiveMapUv:Le&&p(f.emissiveMap.channel),metalnessMapUv:Ze&&p(f.metalnessMap.channel),roughnessMapUv:ni&&p(f.roughnessMap.channel),anisotropyMapUv:Ot&&p(f.anisotropyMap.channel),clearcoatMapUv:R&&p(f.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&p(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&p(f.diffuseRoughnessMap.channel),iridescenceMapUv:J&&p(f.iridescenceMap.channel),iridescenceThicknessMapUv:st&&p(f.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&p(f.sheenColorMap.channel),sheenRoughnessMapUv:$&&p(f.sheenRoughnessMap.channel),specularMapUv:K&&p(f.specularMap.channel),specularColorMapUv:rt&&p(f.specularColorMap.channel),specularIntensityMapUv:St&&p(f.specularIntensityMap.channel),transmissionMapUv:L&&p(f.transmissionMap.channel),thicknessMapUv:q&&p(f.thicknessMap.channel),alphaMapUv:nt&&p(f.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(de||si),vertexNormals:!!O.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!O.attributes.uv&&(Dt||nt),fog:!!D,useFog:f.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||O.attributes.normal===void 0&&de===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:mt,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:Mt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(dt=>dt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:it,decodeVideoTexture:Dt&&f.map.isVideoTexture===!0&&$t.getTransfer(f.map.colorSpace)===ne,decodeVideoTextureEmissive:Le&&f.emissiveMap.isVideoTexture===!0&&$t.getTransfer(f.emissiveMap.colorSpace)===ne,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===De,flipSided:f.side===Xe,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Nt&&f.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&f.extensions.multiDraw===!0||ve)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Tt.vertexUv1s=l.has(1),Tt.vertexUv2s=l.has(2),Tt.vertexUv3s=l.has(3),l.clear(),Tt}function y(f){const M=[];if(f.shaderID?M.push(f.shaderID):(M.push(f.customVertexShaderID),M.push(f.customFragmentShaderID)),f.defines!==void 0)for(const C in f.defines)M.push(C),M.push(f.defines[C]);return f.isRawShaderMaterial===!1&&(g(M,f),m(M,f)),M.push(f.customProgramCacheKey),M.join()}function g(f,M){f.push(M.precision),f.push(M.outputColorSpace),f.push(M.envMapMode),f.push(M.envMapPMREM),f.push(M.envMapMaxLod),f.push(M.envMapSize),f.push(M.mapUv),f.push(M.alphaMapUv),f.push(M.lightMapUv),f.push(M.aoMapUv),f.push(M.bumpMapUv),f.push(M.normalMapUv),f.push(M.displacementMapUv),f.push(M.emissiveMapUv),f.push(M.metalnessMapUv),f.push(M.roughnessMapUv),f.push(M.anisotropyMapUv),f.push(M.clearcoatMapUv),f.push(M.clearcoatNormalMapUv),f.push(M.clearcoatRoughnessMapUv),f.push(M.diffuseRoughnessMapUv),f.push(M.iridescenceMapUv),f.push(M.iridescenceThicknessMapUv),f.push(M.sheenColorMapUv),f.push(M.sheenRoughnessMapUv),f.push(M.specularMapUv),f.push(M.specularColorMapUv),f.push(M.specularIntensityMapUv),f.push(M.transmissionMapUv),f.push(M.thicknessMapUv),f.push(M.combine),f.push(M.fogExp2),f.push(M.sizeAttenuation),f.push(M.morphTargetsCount),f.push(M.numSunLights),f.push(M.numDirLights),f.push(M.numPointLights),f.push(M.numSpotLights),f.push(M.numSpotLightMaps),f.push(M.numHemiLights),f.push(M.numRectAreaLights),f.push(M.numSunLightShadows),f.push(M.numDirLightShadows),f.push(M.numPointLightShadows),f.push(M.numSpotLightShadows),f.push(M.numSpotLightShadowsWithMaps),f.push(M.numLightProbeGrids),f.push(M.shadowMapType),f.push(M.toneMapping),f.push(M.numClippingPlanes),f.push(M.numClipIntersection),f.push(M.depthPacking)}function m(f,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),f.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),f.push(a.mask)}function S(f){const M=h[f.type];let C;if(M){const T=Ti[M];C=bs.clone(T.uniforms)}else C=f.uniforms;return C}function A(f,M){let C=u.get(M);return C!==void 0?++C.usedTimes:(C=new x0(s,M,f,n),c.push(C),u.set(M,C)),C}function x(f){if(--f.usedTimes===0){const M=c.indexOf(f);c[M]=c[c.length-1],c.pop(),u.delete(f.cacheKey),f.destroy()}}function v(f){o.remove(f)}function b(){o.dispose()}return{getParameters:_,getProgramCacheKey:y,getUniforms:S,acquireProgram:A,releaseProgram:x,releaseShaderCache:v,programs:c,dispose:b}}function w0(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function E0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function _c(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function xc(){const s=[];let t=0;const e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function o(h,p,_,y,g,m){let S=s[t];return S===void 0?(S={id:h.id,object:h,geometry:p,material:_,materialVariant:a(h),groupOrder:y,renderOrder:h.renderOrder,z:g,group:m},s[t]=S):(S.id=h.id,S.object=h,S.geometry=p,S.material=_,S.materialVariant=a(h),S.groupOrder=y,S.renderOrder=h.renderOrder,S.z=g,S.group=m),t++,S}function l(h,p,_,y,g,m,S){S.reversedDepth===!0&&(g=-g);const A=o(h,p,_,y,g,m);_.transmission>0?i.push(A):_.transparent===!0?n.push(A):e.push(A)}function c(h,p,_,y,g,m){const S=o(h,p,_,y,g,m);_.transmission>0?i.unshift(S):_.transparent===!0?n.unshift(S):e.unshift(S)}function u(h,p){e.length>1&&e.sort(h||E0),i.length>1&&i.sort(p||_c),n.length>1&&n.sort(p||_c)}function d(){for(let h=t,p=s.length;h<p;h++){const _=s[h];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:d,sort:u}}function T0(){let s=new WeakMap;function t(i,n){const r=s.get(i);let a;return r===void 0?(a=new xc,s.set(i,[a])):n>=r.length?(a=new xc,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function A0(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new I,color:new xt};break;case"SpotLight":e={position:new I,direction:new I,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":e={color:new xt,position:new I,halfWidth:new I,halfHeight:new I};break}return s[t.id]=e,e}}}function R0(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let C0=0;function P0(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function L0(s){const t=new A0,e=R0(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new I,r=new se,a=new se;function o(c){let u=0,d=0,h=0,p=0,_=0,y=0,g=0,m=0,S=0,A=0,x=0,v=0,b=0,f=0,M=0,C=0;c.sort(P0);for(let P=0,N=c.length;P<N;P++){const D=c[P],O=D.color,G=D.intensity,Y=D.distance;let B=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===gn?B=D.shadow.map.texture:B=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=O.r*G,d+=O.g*G,h+=O.b*G;else if(D.isSunLight){const Q=t.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const X=D.shadow,j=e.get(D);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[_]=j,i.sunShadowMap[_]=B;const _t=X.getViewportCount();for(let Mt=0;Mt<_t;Mt++)i.sunShadowMatrix[y+Mt]=X.getMatrix(Mt),i.sunShadowCascade[y+Mt]=X._cascadeData[Mt];y+=_t,_++}i.sun[p]=Q,p++}else if(D.isDirectionalLight){const Q=t.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const X=D.shadow,j=e.get(D);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,i.directionalShadow[g]=j,i.directionalShadowMap[g]=B,i.directionalShadowMatrix[g]=D.shadow.matrix,v++}i.directional[g]=Q,g++}else if(D.isSpotLight){const Q=t.get(D);Q.position.setFromMatrixPosition(D.matrixWorld),Q.color.copy(O).multiplyScalar(G),Q.distance=Y,Q.coneCos=Math.cos(D.angle),Q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Q.decay=D.decay,i.spot[S]=Q;const X=D.shadow;if(D.map&&(i.spotLightMap[M]=D.map,M++,X.updateMatrices(D),D.castShadow&&C++),i.spotLightMatrix[S]=X.matrix,D.castShadow){const j=e.get(D);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,i.spotShadow[S]=j,i.spotShadowMap[S]=B,f++}S++}else if(D.isRectAreaLight){const Q=t.get(D);Q.color.copy(O).multiplyScalar(G),Q.halfWidth.set(D.width*.5,0,0),Q.halfHeight.set(0,D.height*.5,0),i.rectArea[A]=Q,A++}else if(D.isPointLight){const Q=t.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),Q.distance=D.distance,Q.decay=D.decay,D.castShadow){const X=D.shadow,j=e.get(D);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,j.shadowCameraNear=X.camera.near,j.shadowCameraFar=X.camera.far,i.pointShadow[m]=j,i.pointShadowMap[m]=B,i.pointShadowMatrix[m]=D.shadow.matrix,b++}i.point[m]=Q,m++}else if(D.isHemisphereLight){const Q=t.get(D);Q.skyColor.copy(D.color).multiplyScalar(G),Q.groundColor.copy(D.groundColor).multiplyScalar(G),i.hemi[x]=Q,x++}}A>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ft.LTC_FLOAT_1,i.rectAreaLTC2=ft.LTC_FLOAT_2):(i.rectAreaLTC1=ft.LTC_HALF_1,i.rectAreaLTC2=ft.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;const T=i.hash;(T.sunLength!==p||T.directionalLength!==g||T.pointLength!==m||T.spotLength!==S||T.rectAreaLength!==A||T.hemiLength!==x||T.numSunShadows!==_||T.numDirectionalShadows!==v||T.numPointShadows!==b||T.numSpotShadows!==f||T.numSpotMaps!==M)&&(i.sun.length=p,i.directional.length=g,i.spot.length=S,i.rectArea.length=A,i.point.length=m,i.hemi.length=x,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.directionalShadowMatrix.length=v,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=f,i.spotShadowMap.length=f,i.spotLightMatrix.length=f+M-C,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=C,T.sunLength=p,T.directionalLength=g,T.pointLength=m,T.spotLength=S,T.rectAreaLength=A,T.hemiLength=x,T.numSunShadows=_,T.numDirectionalShadows=v,T.numPointShadows=b,T.numSpotShadows=f,T.numSpotMaps=M,i.version=C0++)}function l(c,u){let d=0,h=0,p=0,_=0,y=0,g=0;const m=u.matrixWorldInverse;for(let S=0,A=c.length;S<A;S++){const x=c[S];if(x.isSunLight){const v=i.sun[d];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(m),d++}else if(x.isDirectionalLight){const v=i.directional[h];v.direction.setFromMatrixPosition(x.matrixWorld),n.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(n),v.direction.transformDirection(m),h++}else if(x.isSpotLight){const v=i.spot[_];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(x.matrixWorld),n.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(n),v.direction.transformDirection(m),_++}else if(x.isRectAreaLight){const v=i.rectArea[y];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(x.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),y++}else if(x.isPointLight){const v=i.point[p];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),p++}else if(x.isHemisphereLight){const v=i.hemi[g];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function vc(s){const t=new L0(s),e=[],i=[],n=[];function r(d){u.camera=d,e.length=0,i.length=0,n.length=0}function a(d){d.isLightProbeGrid?n.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),n.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){t.setupView(e,d)}const u={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function D0(s){let t=new WeakMap;function e(n,r=0){const a=t.get(n);let o;return a===void 0?(o=new vc(s),t.set(n,[o])):r>=a.length?(o=new vc(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const I0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,N0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,U0=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],F0=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Mc=new se,hs=new I,ya=new I;function O0(s,t,e){let i=new ys;const n=new vt,r=new vt,a=new he,o=new Vu,l=new Wu,c={},u=e.maxTextureSize,d={[fn]:Xe,[Xe]:fn,[De]:De},h=new ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:I0,fragmentShader:N0}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const _=new me;_.setAttribute("position",new Ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new V(_,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hr;let m=this.type;this.render=function(b,f,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===Ic&&(Ft("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=hr);const C=s.getRenderTarget(),T=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),N=s.state;N.setBlending(un),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const D=m!==this.type;D&&f.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(G=>G.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,G=b.length;O<G;O++){const Y=b[O],B=Y.shadow;if(B===void 0){Ft("WebGLShadowMap:",Y,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;n.copy(B.mapSize);const Q=B.getFrameExtents();n.multiply(Q),r.copy(B.mapSize),(n.x>u||n.y>u)&&(n.x>u&&(r.x=Math.floor(u/Q.x),n.x=r.x*Q.x,B.mapSize.x=r.x),n.y>u&&(r.y=Math.floor(u/Q.y),n.y=r.y*Q.y,B.mapSize.y=r.y));const X=s.state.buffers.depth.getReversed();if(B.camera._reversedDepth=X,B.map===null||D===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===fs){if(Y.isPointLight){Ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new $e(n.x,n.y,{format:gn,type:Ye,minFilter:Be,magFilter:Be,generateMipmaps:!1}),B.map.texture.name=Y.name+".shadowMap",B.map.depthTexture=new Wn(n.x,n.y,hi),B.map.depthTexture.name=Y.name+".shadowMapDepth",B.map.depthTexture.format=Vi,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=xe,B.map.depthTexture.magFilter=xe}else Y.isPointLight?(B.map=new Wo(n.x),B.map.depthTexture=new ah(n.x,Ci)):(B.map=new $e(n.x,n.y),B.map.depthTexture=new Wn(n.x,n.y,Ci)),B.map.depthTexture.name=Y.name+".shadowMap",B.map.depthTexture.format=Vi,this.type===hr?(B.map.depthTexture.compareFunction=X?Xc:Wc,B.map.depthTexture.minFilter=Be,B.map.depthTexture.magFilter=Be):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=xe,B.map.depthTexture.magFilter=xe);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==n.x||B.map.height!==n.y)&&B.map.setSize(n.x,n.y);const j=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();Y.isPointLight!==!0&&B.updateMatrices(Y,M);const _t=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:M.layers;for(let Mt=0;Mt<j;Mt++){const Xt=B.getCamera(Mt);if(Y.isPointLight){const Z=B.camera,pt=B.matrix,yt=Y.distance||Z.far;yt!==Z.far&&(Z.far=yt,Z.updateProjectionMatrix()),hs.setFromMatrixPosition(Y.matrixWorld),Z.position.copy(hs),ya.copy(Z.position),ya.add(U0[Mt]),Z.up.copy(F0[Mt]),Z.lookAt(ya),Z.updateMatrixWorld(),pt.makeTranslation(-hs.x,-hs.y,-hs.z),Mc.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Mc,Z.coordinateSystem,Z.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)s.setRenderTarget(B.map,Mt),s.clear();else{Mt===0&&(s.setRenderTarget(B.map),s.clear());const Z=B.getViewport(Mt);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),N.viewport(a)}i=B.getFrustum(Mt),x(f,M,Xt,Y,_t,this.type)}B.isPointLightShadow!==!0&&this.type===fs&&S(B,M),B.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(C,T,P)};function S(b,f){const M=t.update(y);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null?b.mapPass=new $e(n.x,n.y,{format:gn,type:Ye}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),h.uniforms.shadow_pass.value=b.map.depthTexture,h.uniforms.resolution.value.set(b.map.width,b.map.height),h.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(f,null,M,h,y,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(f,null,M,p,y,null)}function A(b,f,M,C){let T=null;const P=M.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)T=P;else if(T=M.isPointLight===!0?l:o,s.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){const N=T.uuid,D=f.uuid;let O=c[N];O===void 0&&(O={},c[N]=O);let G=O[D];G===void 0&&(G=T.clone(),O[D]=G,f.addEventListener("dispose",v)),T=G}if(T.visible=f.visible,T.wireframe=f.wireframe,C===fs?T.side=f.shadowSide!==null?f.shadowSide:f.side:T.side=f.shadowSide!==null?f.shadowSide:d[f.side],T.alphaMap=f.alphaMap,T.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,T.map=f.map,T.clipShadows=f.clipShadows,T.clippingPlanes=f.clippingPlanes,T.clipIntersection=f.clipIntersection,T.displacementMap=f.displacementMap,T.displacementScale=f.displacementScale,T.displacementBias=f.displacementBias,T.wireframeLinewidth=f.wireframeLinewidth,T.linewidth=f.linewidth,M.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const N=s.properties.get(T);N.light=M}return T}function x(b,f,M,C,T,P){if(b.visible===!1)return;if(b.layers.test(T)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&P===fs)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,b.matrixWorld);const O=t.update(b),G=b.material;if(Array.isArray(G)){const Y=O.groups;for(let B=0,Q=Y.length;B<Q;B++){const X=Y[B],j=G[X.materialIndex];if(j&&j.visible){const _t=A(b,j,C,P);b.onBeforeShadow(s,b,f,M,O,_t,X),s.renderBufferDirect(M,null,O,_t,b,X),b.onAfterShadow(s,b,f,M,O,_t,X)}}}else if(G.visible){const Y=A(b,G,C,P);b.onBeforeShadow(s,b,f,M,O,Y,null),s.renderBufferDirect(M,null,O,Y,b,null),b.onAfterShadow(s,b,f,M,O,Y,null)}}const D=b.children;for(let O=0,G=D.length;O<G;O++)x(D[O],f,M,C,T,P)}function v(b){b.target.removeEventListener("dispose",v);for(const M in c){const C=c[M],T=b.target.uuid;T in C&&(C[T].dispose(),delete C[T])}}}function B0(s,t){function e(){let L=!1;const q=new he;let et=null;const nt=new he(0,0,0,0);return{setMask:function(ht){et!==ht&&!L&&(s.colorMask(ht,ht,ht,ht),et=ht)},setLocked:function(ht){L=ht},setClear:function(ht,ut,Nt,it,zt){zt===!0&&(ht*=it,ut*=it,Nt*=it),q.set(ht,ut,Nt,it),nt.equals(q)===!1&&(s.clearColor(ht,ut,Nt,it),nt.copy(q))},reset:function(){L=!1,et=null,nt.set(-1,0,0,0)}}}function i(){let L=!1,q=!1,et=null,nt=null,ht=null;return{setReversed:function(ut){if(q!==ut){const Nt=t.get("EXT_clip_control");ut?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),q=ut;const it=ht;ht=null,this.setClear(it)}},getReversed:function(){return q},setTest:function(ut){ut?mt(s.DEPTH_TEST):kt(s.DEPTH_TEST)},setMask:function(ut){et!==ut&&!L&&(s.depthMask(ut),et=ut)},setFunc:function(ut){if(q&&(ut=du[ut]),nt!==ut){switch(ut){case Ra:s.depthFunc(s.NEVER);break;case Ca:s.depthFunc(s.ALWAYS);break;case Pa:s.depthFunc(s.LESS);break;case vs:s.depthFunc(s.LEQUAL);break;case La:s.depthFunc(s.EQUAL);break;case Da:s.depthFunc(s.GEQUAL);break;case Ia:s.depthFunc(s.GREATER);break;case Na:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}nt=ut}},setLocked:function(ut){L=ut},setClear:function(ut){ht!==ut&&(ht=ut,q&&(ut=1-ut),s.clearDepth(ut))},reset:function(){L=!1,et=null,nt=null,ht=null,q=!1}}}function n(){let L=!1,q=null,et=null,nt=null,ht=null,ut=null,Nt=null,it=null,zt=null;return{setTest:function(Tt){L||(Tt?mt(s.STENCIL_TEST):kt(s.STENCIL_TEST))},setMask:function(Tt){q!==Tt&&!L&&(s.stencilMask(Tt),q=Tt)},setFunc:function(Tt,dt,Ht){(et!==Tt||nt!==dt||ht!==Ht)&&(s.stencilFunc(Tt,dt,Ht),et=Tt,nt=dt,ht=Ht)},setOp:function(Tt,dt,Ht){(ut!==Tt||Nt!==dt||it!==Ht)&&(s.stencilOp(Tt,dt,Ht),ut=Tt,Nt=dt,it=Ht)},setLocked:function(Tt){L=Tt},setClear:function(Tt){zt!==Tt&&(s.clearStencil(Tt),zt=Tt)},reset:function(){L=!1,q=null,et=null,nt=null,ht=null,ut=null,Nt=null,it=null,zt=null}}}const r=new e,a=new i,o=new n;let l={};const c=new WeakMap;let u={},d={},h={},p=new WeakMap,_=[],y=null,g=!1,m=null,S=null,A=null,x=null,v=null,b=null,f=null,M=new xt(0,0,0),C=0,T=!1,P=null,N=null,D=null,O=null,G=null;const Y=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,Q=0;const X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(X)[1]),B=Q>=1):X.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),B=Q>=2);let j=null,_t={};const Mt=s.getParameter(s.SCISSOR_BOX),Xt=s.getParameter(s.VIEWPORT),Z=new he().fromArray(Mt),pt=new he().fromArray(Xt);function yt(L,q,et,nt){const ht=new Uint8Array(4),ut=s.createTexture();s.bindTexture(L,ut),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Nt=0;Nt<et;Nt++)L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?s.texImage3D(q,0,s.RGBA,1,1,nt,0,s.RGBA,s.UNSIGNED_BYTE,ht):s.texImage2D(q+Nt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ht);return ut}const Pt={};Pt[s.TEXTURE_2D]=yt(s.TEXTURE_2D,s.TEXTURE_2D,1),Pt[s.TEXTURE_CUBE_MAP]=yt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[s.TEXTURE_2D_ARRAY]=yt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Pt[s.TEXTURE_3D]=yt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),mt(s.DEPTH_TEST),a.setFunc(vs),de(!1),ui(cl),mt(s.CULL_FACE),ge(un);function mt(L){u[L]!==!0&&(s.enable(L),u[L]=!0)}function kt(L){u[L]!==!1&&(s.disable(L),u[L]=!1)}function ve(L,q){return L===s.FRAMEBUFFER?h[s.DRAW_FRAMEBUFFER]===q&&h[s.READ_FRAMEBUFFER]===q?!1:(s.bindFramebuffer(s.FRAMEBUFFER,q),h[s.DRAW_FRAMEBUFFER]=q,h[s.READ_FRAMEBUFFER]=q,!0):h[L]===q?!1:(s.bindFramebuffer(L,q),h[L]=q,!0)}function Dt(L){return L===s.FRAMEBUFFER&&(L=s.DRAW_FRAMEBUFFER),h[L]||null}function re(L,q){let et=_,nt=!1;if(L){et=p.get(q),et===void 0&&(et=[],p.set(q,et));const ht=L.textures;if(et.length!==ht.length||et[0]!==s.COLOR_ATTACHMENT0){for(let ut=0,Nt=ht.length;ut<Nt;ut++)et[ut]=s.COLOR_ATTACHMENT0+ut;et.length=ht.length,nt=!0}}else et[0]!==s.BACK&&(et[0]=s.BACK,nt=!0);nt&&s.drawBuffers(et)}function ue(L){return y!==L?(s.useProgram(L),y=L,!0):!1}const qt={[kn]:s.FUNC_ADD,[Uh]:s.FUNC_SUBTRACT,[Fh]:s.FUNC_REVERSE_SUBTRACT};qt[Oh]=s.MIN,qt[Bh]=s.MAX;const Pe={[kh]:s.ZERO,[zh]:s.ONE,[Gh]:s.SRC_COLOR,[Nc]:s.SRC_ALPHA,[Yh]:s.SRC_ALPHA_SATURATE,[Xh]:s.DST_COLOR,[Vh]:s.DST_ALPHA,[Hh]:s.ONE_MINUS_SRC_COLOR,[Uc]:s.ONE_MINUS_SRC_ALPHA,[qh]:s.ONE_MINUS_DST_COLOR,[Wh]:s.ONE_MINUS_DST_ALPHA,[$h]:s.CONSTANT_COLOR,[Kh]:s.ONE_MINUS_CONSTANT_COLOR,[Zh]:s.CONSTANT_ALPHA,[Jh]:s.ONE_MINUS_CONSTANT_ALPHA};function ge(L,q,et,nt,ht,ut,Nt,it,zt,Tt){if(L===un){g===!0&&(kt(s.BLEND),g=!1);return}if(g===!1&&(mt(s.BLEND),g=!0),L!==Nh){if(L!==m||Tt!==T){if((S!==kn||v!==kn)&&(s.blendEquation(s.FUNC_ADD),S=kn,v=kn),Tt)switch(L){case gs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ji:s.blendFunc(s.ONE,s.ONE);break;case hl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ul:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Qt("WebGLState: Invalid blending: ",L);break}else switch(L){case gs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ji:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case hl:Qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ul:Qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qt("WebGLState: Invalid blending: ",L);break}A=null,x=null,b=null,f=null,M.set(0,0,0),C=0,m=L,T=Tt}return}ht=ht||q,ut=ut||et,Nt=Nt||nt,(q!==S||ht!==v)&&(s.blendEquationSeparate(qt[q],qt[ht]),S=q,v=ht),(et!==A||nt!==x||ut!==b||Nt!==f)&&(s.blendFuncSeparate(Pe[et],Pe[nt],Pe[ut],Pe[Nt]),A=et,x=nt,b=ut,f=Nt),(it.equals(M)===!1||zt!==C)&&(s.blendColor(it.r,it.g,it.b,zt),M.copy(it),C=zt),m=L,T=!1}function ii(L,q){L.side===De?kt(s.CULL_FACE):mt(s.CULL_FACE);let et=L.side===Xe;q&&(et=!et),de(et),L.blending===gs&&L.transparent===!1?ge(un):ge(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);const nt=L.stencilWrite;o.setTest(nt),nt&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Ze(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?mt(s.SAMPLE_ALPHA_TO_COVERAGE):kt(s.SAMPLE_ALPHA_TO_COVERAGE)}function de(L){P!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),P=L)}function ui(L){L!==Dh?(mt(s.CULL_FACE),L!==N&&(L===cl?s.cullFace(s.BACK):L===Ih?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):kt(s.CULL_FACE),N=L}function Le(L){L!==D&&(B&&s.lineWidth(L),D=L)}function Ze(L,q,et){L?(mt(s.POLYGON_OFFSET_FILL),(O!==q||G!==et)&&(O=q,G=et,a.getReversed()&&(q=-q,et=-et),s.polygonOffset(q,et))):kt(s.POLYGON_OFFSET_FILL)}function ni(L){L?mt(s.SCISSOR_TEST):kt(s.SCISSOR_TEST)}function si(L){L===void 0&&(L=s.TEXTURE0+Y-1),j!==L&&(s.activeTexture(L),j=L)}function F(L,q,et){et===void 0&&(j===null?et=s.TEXTURE0+Y-1:et=j);let nt=_t[et];nt===void 0&&(nt={type:void 0,texture:void 0},_t[et]=nt),(nt.type!==L||nt.texture!==q)&&(j!==et&&(s.activeTexture(et),j=et),s.bindTexture(L,q||Pt[L]),nt.type=L,nt.texture=q)}function ri(){const L=_t[j];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function fe(){try{s.compressedTexImage2D(...arguments)}catch(L){Qt("WebGLState:",L)}}function pe(){try{s.compressedTexImage3D(...arguments)}catch(L){Qt("WebGLState:",L)}}function at(){try{s.texSubImage2D(...arguments)}catch(L){Qt("WebGLState:",L)}}function be(){try{s.texSubImage3D(...arguments)}catch(L){Qt("WebGLState:",L)}}function It(){try{s.compressedTexSubImage2D(...arguments)}catch(L){Qt("WebGLState:",L)}}function Ot(){try{s.compressedTexSubImage3D(...arguments)}catch(L){Qt("WebGLState:",L)}}function R(){try{s.texStorage2D(...arguments)}catch(L){Qt("WebGLState:",L)}}function w(){try{s.texStorage3D(...arguments)}catch(L){Qt("WebGLState:",L)}}function k(){try{s.texImage2D(...arguments)}catch(L){Qt("WebGLState:",L)}}function tt(){try{s.texImage3D(...arguments)}catch(L){Qt("WebGLState:",L)}}function J(L){return d[L]!==void 0?d[L]:s.getParameter(L)}function st(L,q){d[L]!==q&&(s.pixelStorei(L,q),d[L]=q)}function ot(L){Z.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),Z.copy(L))}function $(L){pt.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),pt.copy(L))}function K(L,q){let et=c.get(q);et===void 0&&(et=new WeakMap,c.set(q,et));let nt=et.get(L);nt===void 0&&(nt=s.getUniformBlockIndex(q,L.name),s.uniformBlockBinding(q,nt,nt),et.set(L,nt))}function rt(L,q,et){const ht=c.get(q).get(L);l[ht]!==et&&(s.bindBufferBase(s.UNIFORM_BUFFER,ht,et),l[ht]=et)}function St(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},d={},j=null,_t={},h={},l={},p=new WeakMap,_=[],y=null,g=!1,m=null,S=null,A=null,x=null,v=null,b=null,f=null,M=new xt(0,0,0),C=0,T=!1,P=null,N=null,D=null,O=null,G=null,Z.set(0,0,s.canvas.width,s.canvas.height),pt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:mt,disable:kt,bindFramebuffer:ve,getBoundFramebuffer:Dt,drawBuffers:re,useProgram:ue,setBlending:ge,setMaterial:ii,setFlipSided:de,setCullFace:ui,setLineWidth:Le,setPolygonOffset:Ze,setScissorTest:ni,activeTexture:si,bindTexture:F,unbindTexture:ri,compressedTexImage2D:fe,compressedTexImage3D:pe,texImage2D:k,texImage3D:tt,pixelStorei:st,getParameter:J,updateUBOMapping:K,uniformBlockBinding:rt,texStorage2D:R,texStorage3D:w,texSubImage2D:at,texSubImage3D:be,compressedTexSubImage2D:It,compressedTexSubImage3D:Ot,scissor:ot,viewport:$,reset:St}}function k0(s,t,e,i,n,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new vt,u=new WeakMap,d=new Set;let h;const p=new WeakMap,_=new Set,y=new FinalizationRegistry(R=>_.delete(R));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,w){return g?new OffscreenCanvas(R,w):br("canvas")}function S(R,w,k){let tt=1;const J=Ot(R);if((J.width>k||J.height>k)&&(tt=k/Math.max(J.width,J.height)),tt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const st=Math.floor(tt*J.width),ot=Math.floor(tt*J.height);h===void 0&&(h=m(st,ot));const $=w?m(st,ot):h;return $.width=st,$.height=ot,$.getContext("2d").drawImage(R,0,0,st,ot),Ft("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+st+"x"+ot+")."),$}else return"data"in R&&Ft("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),R;return R}function A(R){return R.type===hi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function x(R){s.generateMipmap(R)}function v(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(R,w,k,tt,J,st=!1){if(R!==null){if(s[R]!==void 0)return s[R];Ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ot;tt&&(ot=t.get("EXT_texture_norm16"),ot||Ft("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=w;if(w===s.RED&&(k===s.FLOAT&&($=s.R32F),k===s.HALF_FLOAT&&($=s.R16F),k===s.UNSIGNED_BYTE&&($=s.R8),k===s.UNSIGNED_SHORT&&ot&&($=ot.R16_EXT),k===s.SHORT&&ot&&($=ot.R16_SNORM_EXT)),w===s.RED_INTEGER&&(k===s.UNSIGNED_BYTE&&($=s.R8UI),k===s.UNSIGNED_SHORT&&($=s.R16UI),k===s.UNSIGNED_INT&&($=s.R32UI),k===s.BYTE&&($=s.R8I),k===s.SHORT&&($=s.R16I),k===s.INT&&($=s.R32I)),w===s.RG&&(k===s.FLOAT&&($=s.RG32F),k===s.HALF_FLOAT&&($=s.RG16F),k===s.UNSIGNED_BYTE&&($=s.RG8),k===s.UNSIGNED_SHORT&&ot&&($=ot.RG16_EXT),k===s.SHORT&&ot&&($=ot.RG16_SNORM_EXT)),w===s.RG_INTEGER&&(k===s.UNSIGNED_BYTE&&($=s.RG8UI),k===s.UNSIGNED_SHORT&&($=s.RG16UI),k===s.UNSIGNED_INT&&($=s.RG32UI),k===s.BYTE&&($=s.RG8I),k===s.SHORT&&($=s.RG16I),k===s.INT&&($=s.RG32I)),w===s.RGB_INTEGER&&(k===s.UNSIGNED_BYTE&&($=s.RGB8UI),k===s.UNSIGNED_SHORT&&($=s.RGB16UI),k===s.UNSIGNED_INT&&($=s.RGB32UI),k===s.BYTE&&($=s.RGB8I),k===s.SHORT&&($=s.RGB16I),k===s.INT&&($=s.RGB32I)),w===s.RGBA_INTEGER&&(k===s.UNSIGNED_BYTE&&($=s.RGBA8UI),k===s.UNSIGNED_SHORT&&($=s.RGBA16UI),k===s.UNSIGNED_INT&&($=s.RGBA32UI),k===s.BYTE&&($=s.RGBA8I),k===s.SHORT&&($=s.RGBA16I),k===s.INT&&($=s.RGBA32I)),w===s.RGB&&(k===s.UNSIGNED_SHORT&&ot&&($=ot.RGB16_EXT),k===s.SHORT&&ot&&($=ot.RGB16_SNORM_EXT),k===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),k===s.UNSIGNED_INT_10F_11F_11F_REV&&($=s.R11F_G11F_B10F)),w===s.RGBA){const K=st?yr:$t.getTransfer(J);k===s.FLOAT&&($=s.RGBA32F),k===s.HALF_FLOAT&&($=s.RGBA16F),k===s.UNSIGNED_BYTE&&($=K===ne?s.SRGB8_ALPHA8:s.RGBA8),k===s.UNSIGNED_SHORT&&ot&&($=ot.RGBA16_EXT),k===s.SHORT&&ot&&($=ot.RGBA16_SNORM_EXT),k===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),k===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function f(R,w){let k;return R?w===null||w===Ci||w===Vn?k=s.DEPTH24_STENCIL8:w===hi?k=s.DEPTH32F_STENCIL8:w===Ms&&(k=s.DEPTH24_STENCIL8,Ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ci||w===Vn?k=s.DEPTH_COMPONENT24:w===hi?k=s.DEPTH_COMPONENT32F:w===Ms&&(k=s.DEPTH_COMPONENT16),k}function M(R,w){return A(R)===!0||R.isFramebufferTexture&&R.minFilter!==xe&&R.minFilter!==Be?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function C(R){const w=new WeakRef(R);i.get(R).__ref=w,_.add(w),y.register(R,w,w)}function T(R){const w=i.get(R).__ref;w!==void 0&&(_.delete(w),y.unregister(w))}function P(R){D(R.target)}function N(R){O(R.target)}function D(R){R.removeEventListener("dispose",P),T(R),Y(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&d.delete(R)}function O(R){R.removeEventListener("dispose",N),T(R),Q(R)}function G(){for(const R of _){const w=R.deref();w!==void 0&&(w.isRenderTarget===!0?O(w):D(w))}_.clear(),d.clear()}function Y(R){const w=i.get(R);if(w.__webglInit===void 0)return;const k=R.source,tt=p.get(k);if(tt){const J=tt[w.__cacheKey];J.usedTimes--,J.usedTimes===0&&B(R),Object.keys(tt).length===0&&p.delete(k)}i.remove(R)}function B(R){const w=i.get(R);s.deleteTexture(w.__webglTexture);const k=R.source,tt=p.get(k);delete tt[w.__cacheKey],a.memory.textures--}function Q(R){const w=i.get(R);w.__depthDisposeCallback&&w.__depthDisposeCallback();const k=R.depthTexture;if(k&&k.renderTarget===R&&D(k),R.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(w.__webglFramebuffer[J]))for(let st=0;st<w.__webglFramebuffer[J].length;st++)s.deleteFramebuffer(w.__webglFramebuffer[J][st]);else s.deleteFramebuffer(w.__webglFramebuffer[J]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[J])}else{if(Array.isArray(w.__webglFramebuffer))for(let J=0;J<w.__webglFramebuffer.length;J++)s.deleteFramebuffer(w.__webglFramebuffer[J]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let J=0;J<w.__webglColorRenderbuffer.length;J++)w.__webglColorRenderbuffer[J]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[J]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const tt=R.textures;for(let J=0,st=tt.length;J<st;J++){const ot=i.get(tt[J]);ot.__webglTexture&&(s.deleteTexture(ot.__webglTexture),a.memory.textures--),i.remove(tt[J])}i.remove(R)}let X=0;function j(){X=0}function _t(){return X}function Mt(R){X=R}function Xt(){const R=X;return R>=n.maxTextures&&Ft("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+n.maxTextures),X+=1,R}function Z(R){const w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.mipmapsAutoUpdate),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function pt(R,w){const k=i.get(R);if(R.isVideoTexture&&be(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&k.__version!==R.version){const tt=R.image;if(tt===null)Ft("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)Ft("WebGLRenderer: Texture marked for update but image is incomplete");else{ge(k,R,w);return}}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,k.__webglTexture,s.TEXTURE0+w)}function yt(R,w){const k=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){ge(k,R,w);return}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,k.__webglTexture,s.TEXTURE0+w)}function Pt(R,w){const k=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){ge(k,R,w);return}e.bindTexture(s.TEXTURE_3D,k.__webglTexture,s.TEXTURE0+w)}function mt(R,w){const k=i.get(R);if(R.version>0&&k.__version!==R.version){ii(k,R,w);return}e.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+w)}const kt={[mn]:s.REPEAT,[ei]:s.CLAMP_TO_EDGE,[Ua]:s.MIRRORED_REPEAT},ve={[xe]:s.NEAREST,[qr]:s.NEAREST_MIPMAP_NEAREST,[dl]:s.NEAREST_MIPMAP_LINEAR,[Be]:s.LINEAR,[tu]:s.LINEAR_MIPMAP_NEAREST,[Hn]:s.LINEAR_MIPMAP_LINEAR},Dt={[su]:s.NEVER,[qc]:s.ALWAYS,[ru]:s.LESS,[Wc]:s.LEQUAL,[au]:s.EQUAL,[Xc]:s.GEQUAL,[ou]:s.GREATER,[lu]:s.NOTEQUAL};function re(R,w){let k=w.magFilter,tt=w.minFilter;if(w.type===hi&&w.format!==Vi&&w.format!==Fi&&t.has("OES_texture_float_linear")===!1&&((k!==xe||tt!==xe&&tt!==qr)&&zi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=xe,tt=tt!==xe&&tt!==Be&&w.mipmaps.length>0?qr:xe),s.texParameteri(R,s.TEXTURE_WRAP_S,kt[w.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,kt[w.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,kt[w.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,ve[k]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,ve[tt]),w.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,Dt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===xe||w.minFilter!==dl&&w.minFilter!==Hn||w.type===hi&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const J=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,n.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function ue(R,w){let k=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",P),C(w));const tt=w.source;let J=p.get(tt);J===void 0&&(J={},p.set(tt,J));const st=Z(w);if(st!==R.__cacheKey){J[st]===void 0&&(J[st]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,k=!0),J[st].usedTimes++;const ot=J[R.__cacheKey];ot!==void 0&&(J[R.__cacheKey].usedTimes--,ot.usedTimes===0&&B(w)),R.__cacheKey=st,R.__webglTexture=J[st].texture}return k}function qt(R,w,k){return Math.floor(Math.floor(R/k)/w)}function Pe(R,w,k,tt){const st=R.updateRanges;if(st.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,k,tt,w.data);else{st.sort((St,L)=>St.start-L.start);let ot=0;for(let St=1;St<st.length;St++){const L=st[ot],q=st[St],et=L.start+L.count,nt=qt(q.start,w.width,4),ht=qt(L.start,w.width,4);q.start<=et+1&&nt===ht&&qt(q.start+q.count-1,w.width,4)===nt?L.count=Math.max(L.count,q.start+q.count-L.start):(++ot,st[ot]=q)}st.length=ot+1;const $=e.getParameter(s.UNPACK_ROW_LENGTH),K=e.getParameter(s.UNPACK_SKIP_PIXELS),rt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let St=0,L=st.length;St<L;St++){const q=st[St],et=Math.floor(q.start/4),nt=Math.ceil(q.count/4),ht=et%w.width,ut=Math.floor(et/w.width),Nt=nt,it=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(s.UNPACK_SKIP_ROWS,ut),e.texSubImage2D(s.TEXTURE_2D,0,ht,ut,Nt,it,k,tt,w.data)}R.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,$),e.pixelStorei(s.UNPACK_SKIP_PIXELS,K),e.pixelStorei(s.UNPACK_SKIP_ROWS,rt)}}function ge(R,w,k){let tt=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(tt=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(tt=s.TEXTURE_3D);const J=ue(R,w),st=w.source;e.bindTexture(tt,R.__webglTexture,s.TEXTURE0+k);const ot=i.get(st);if(st.version!==ot.__version||J===!0){if(e.activeTexture(s.TEXTURE0+k),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const it=$t.getPrimaries($t.workingColorSpace),zt=w.colorSpace===Ri?null:$t.getPrimaries(w.colorSpace),Tt=w.colorSpace===Ri||it===zt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt)}e.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment);let K=S(w.image,!1,n.maxTextureSize);K=It(w,K);const rt=r.convert(w.format,w.colorSpace),St=r.convert(w.type);let L=b(w.internalFormat,rt,St,w.normalized,w.colorSpace,w.isVideoTexture);re(tt,w);let q;const et=w.mipmaps,nt=w.isVideoTexture!==!0,ht=ot.__version===void 0||J===!0,ut=st.dataReady,Nt=M(w,K);if(w.isDepthTexture)L=f(w.format===Fi,w.type),ht&&(nt?e.texStorage2D(s.TEXTURE_2D,1,L,K.width,K.height):e.texImage2D(s.TEXTURE_2D,0,L,K.width,K.height,0,rt,St,null));else if(w.isDataTexture)if(et.length>0){nt&&ht&&e.texStorage2D(s.TEXTURE_2D,Nt,L,et[0].width,et[0].height);for(let it=0,zt=et.length;it<zt;it++)q=et[it],nt?ut&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,q.width,q.height,rt,St,q.data):e.texImage2D(s.TEXTURE_2D,it,L,q.width,q.height,0,rt,St,q.data);w.generateMipmaps=!1}else nt?(ht&&e.texStorage2D(s.TEXTURE_2D,Nt,L,K.width,K.height),ut&&Pe(w,K,rt,St)):e.texImage2D(s.TEXTURE_2D,0,L,K.width,K.height,0,rt,St,K.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){nt&&ht&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Nt,L,et[0].width,et[0].height,K.depth);for(let it=0,zt=et.length;it<zt;it++)if(q=et[it],w.format!==vi)if(rt!==null)if(nt){if(ut)if(w.layerUpdates.size>0){const Tt=jl(q.width,q.height,w.format,w.type);for(const dt of w.layerUpdates){const Ht=q.data.subarray(dt*Tt/q.data.BYTES_PER_ELEMENT,(dt+1)*Tt/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,dt,q.width,q.height,1,rt,Ht)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,0,q.width,q.height,K.depth,rt,q.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,it,L,q.width,q.height,K.depth,0,q.data,0,0);else Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else nt?ut&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,0,q.width,q.height,K.depth,rt,St,q.data):e.texImage3D(s.TEXTURE_2D_ARRAY,it,L,q.width,q.height,K.depth,0,rt,St,q.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{nt&&ht&&e.texStorage2D(s.TEXTURE_2D,Nt,L,et[0].width,et[0].height);for(let it=0,zt=et.length;it<zt;it++)q=et[it],w.format!==vi?rt!==null?nt?ut&&e.compressedTexSubImage2D(s.TEXTURE_2D,it,0,0,q.width,q.height,rt,q.data):e.compressedTexImage2D(s.TEXTURE_2D,it,L,q.width,q.height,0,q.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?ut&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,q.width,q.height,rt,St,q.data):e.texImage2D(s.TEXTURE_2D,it,L,q.width,q.height,0,rt,St,q.data)}else if(w.isDataArrayTexture)if(nt){if(ht&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Nt,L,K.width,K.height,K.depth),ut)if(w.layerUpdates.size>0){const it=jl(K.width,K.height,w.format,w.type);for(const zt of w.layerUpdates){const Tt=K.data.subarray(zt*it/K.data.BYTES_PER_ELEMENT,(zt+1)*it/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,zt,K.width,K.height,1,rt,St,Tt)}w.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,rt,St,K.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,L,K.width,K.height,K.depth,0,rt,St,K.data);else if(w.isData3DTexture)nt?(ht&&e.texStorage3D(s.TEXTURE_3D,Nt,L,K.width,K.height,K.depth),ut&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,rt,St,K.data)):e.texImage3D(s.TEXTURE_3D,0,L,K.width,K.height,K.depth,0,rt,St,K.data);else if(w.isFramebufferTexture){if(ht)if(nt)e.texStorage2D(s.TEXTURE_2D,Nt,L,K.width,K.height);else{let it=K.width,zt=K.height;for(let Tt=0;Tt<Nt;Tt++)e.texImage2D(s.TEXTURE_2D,Tt,L,it,zt,0,rt,St,null),it>>=1,zt>>=1}}else if(w.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){const it=s.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==it){it.appendChild(K),d.add(w),it.onpaint=Ht=>{const Me=Ht.changedElements;for(const di of d)Me.includes(di.image)&&(di.needsUpdate=!0)},it.requestPaint();return}let zt;try{zt=it.getElementImageDefaultSize(K)}catch(Ht){if(Ht.name!=="InvalidStateError")throw Ht;it.requestPaint();return}const Tt=Math.ceil(zt.width),dt=Math.ceil(zt.height);if(Tt===0||dt===0)return;(ht||R.__width!==Tt||R.__height!==dt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Tt,dt,0,s.RGBA,s.UNSIGNED_BYTE,null),R.__width=Tt,R.__height=dt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,K,{width:Tt,height:dt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(et.length>0){if(nt&&ht){const it=Ot(et[0]);e.texStorage2D(s.TEXTURE_2D,Nt,L,it.width,it.height)}for(let it=0,zt=et.length;it<zt;it++)q=et[it],nt?ut&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,rt,St,q):e.texImage2D(s.TEXTURE_2D,it,L,rt,St,q);w.generateMipmaps=!1}else if(nt){if(ht){const it=Ot(K);e.texStorage2D(s.TEXTURE_2D,Nt,L,it.width,it.height)}ut&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,rt,St,K)}else e.texImage2D(s.TEXTURE_2D,0,L,rt,St,K);A(w)&&w.mipmapsAutoUpdate===!0&&x(tt),ot.__version=st.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function ii(R,w,k){if(w.image.length!==6)return;const tt=ue(R,w),J=w.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+k);const st=i.get(J);if(J.version!==st.__version||tt===!0){e.activeTexture(s.TEXTURE0+k);const ot=$t.getPrimaries($t.workingColorSpace),$=w.colorSpace===Ri?null:$t.getPrimaries(w.colorSpace),K=w.colorSpace===Ri||ot===$?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);const rt=w.isCompressedTexture||w.image[0].isCompressedTexture,St=w.image[0]&&w.image[0].isDataTexture,L=[];for(let dt=0;dt<6;dt++)!rt&&!St?L[dt]=S(w.image[dt],!0,n.maxCubemapSize):L[dt]=St?w.image[dt].image:w.image[dt],L[dt]=It(w,L[dt]);const q=L[0],et=r.convert(w.format,w.colorSpace),nt=r.convert(w.type);let ht=b(w.internalFormat,et,nt,w.normalized,w.colorSpace);const ut=w.isVideoTexture!==!0,Nt=st.__version===void 0||tt===!0,it=J.dataReady;let zt=M(w,q);re(s.TEXTURE_CUBE_MAP,w);let Tt;if(w.isDepthTexture){if(ht=f(w.format===Fi,w.type),Nt)if(ut)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,ht,q.width,q.height);else for(let dt=0;dt<6;dt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,ht,q.width,q.height,0,et,nt,null)}else if(rt){ut&&Nt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,zt,ht,q.width,q.height);for(let dt=0;dt<6;dt++){Tt=L[dt].mipmaps;for(let Ht=0;Ht<Tt.length;Ht++){const Me=Tt[Ht];w.format!==vi?et!==null?ut?it&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ht,0,0,Me.width,Me.height,et,Me.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ht,ht,Me.width,Me.height,0,Me.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ut?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ht,0,0,Me.width,Me.height,et,nt,Me.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ht,ht,Me.width,Me.height,0,et,nt,Me.data)}}}else{if(Tt=w.mipmaps,ut&&Nt){Tt.length>0&&zt++;const dt=Ot(L[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,zt,ht,dt.width,dt.height)}for(let dt=0;dt<6;dt++)if(St){ut?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,L[dt].width,L[dt].height,et,nt,L[dt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,ht,L[dt].width,L[dt].height,0,et,nt,L[dt].data);for(let Ht=0;Ht<Tt.length;Ht++){const di=Tt[Ht].image[dt].image;ut?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ht+1,0,0,di.width,di.height,et,nt,di.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ht+1,ht,di.width,di.height,0,et,nt,di.data)}}else{ut?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,et,nt,L[dt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,ht,et,nt,L[dt]);for(let Ht=0;Ht<Tt.length;Ht++){const Me=Tt[Ht];ut?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ht+1,0,0,et,nt,Me.image[dt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ht+1,ht,et,nt,Me.image[dt])}}}A(w)&&w.mipmapsAutoUpdate===!0&&x(s.TEXTURE_CUBE_MAP),st.__version=J.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function de(R,w,k,tt,J,st){const ot=r.convert(k.format,k.colorSpace),$=r.convert(k.type),K=b(k.internalFormat,ot,$,k.normalized,k.colorSpace),rt=i.get(w),St=i.get(k);if(St.__renderTarget=w,!rt.__hasExternalTextures){const L=Math.max(1,w.width>>st),q=Math.max(1,w.height>>st);J===s.TEXTURE_3D||J===s.TEXTURE_2D_ARRAY?e.texImage3D(J,st,K,L,q,w.depth,0,ot,$,null):e.texImage2D(J,st,K,L,q,0,ot,$,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),at(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,tt,J,St.__webglTexture,0,pe(w)):(J===s.TEXTURE_2D||J>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,tt,J,St.__webglTexture,st),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ui(R,w,k){if(s.bindRenderbuffer(s.RENDERBUFFER,R),w.depthBuffer){const tt=w.depthTexture,J=tt&&tt.isDepthTexture?tt.type:null,st=f(w.stencilBuffer,J),ot=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;at(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,pe(w),st,w.width,w.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,pe(w),st,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,st,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ot,s.RENDERBUFFER,R)}else{const tt=w.textures;for(let J=0;J<tt.length;J++){const st=tt[J],ot=r.convert(st.format,st.colorSpace),$=r.convert(st.type),K=b(st.internalFormat,ot,$,st.normalized,st.colorSpace);at(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,pe(w),K,w.width,w.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,pe(w),K,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,K,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Le(R,w,k){const tt=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const J=i.get(w.depthTexture);J.__renderTarget=w;const st=tt?w.depthTexture.image[0]:w.depthTexture.image;(!J.__webglTexture||st.width!==w.width||st.height!==w.height)&&(st.width=w.width,st.height=w.height,w.depthTexture.needsUpdate=!0),tt?mt(w.depthTexture,0):pt(w.depthTexture,0);const ot=J.__webglTexture,$=pe(w),K=tt?s.TEXTURE_CUBE_MAP_POSITIVE_X+k:s.TEXTURE_2D,rt=w.depthTexture.format===Fi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(w.depthTexture.format===Vi)at(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,rt,K,ot,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,rt,K,ot,0);else if(w.depthTexture.format===Fi)at(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,rt,K,ot,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,rt,K,ot,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ze(R){const w=i.get(R),k=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){const tt=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),tt){const J=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,tt.removeEventListener("dispose",J)};tt.addEventListener("dispose",J),w.__depthDisposeCallback=J}w.__boundDepthTexture=tt}if(R.depthTexture&&!w.__autoAllocateDepthBuffer)if(k)for(let tt=0;tt<6;tt++)Le(w.__webglFramebuffer[tt],R,tt);else R.texture.mipmaps.length>0?Le(w.__webglFramebuffer[0],R,0):Le(w.__webglFramebuffer,R,0);else if(k){w.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[tt]),w.__webglDepthbuffer[tt]===void 0)w.__webglDepthbuffer[tt]=s.createRenderbuffer(),ui(w.__webglDepthbuffer[tt],R,!1);else{const J=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,st=w.__webglDepthbuffer[tt];s.bindRenderbuffer(s.RENDERBUFFER,st),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,st)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),ui(w.__webglDepthbuffer,R,!1);else{const J=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,st=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,st),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,st)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ni(R,w,k){const tt=i.get(R);w!==void 0&&de(tt.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),k!==void 0&&Ze(R)}function si(R){const w=R.texture,k=i.get(R),tt=i.get(w);R.addEventListener("dispose",N),C(R);const J=R.textures,st=R.isWebGLCubeRenderTarget===!0,ot=J.length>1;if(ot||(tt.__webglTexture===void 0&&(tt.__webglTexture=s.createTexture()),tt.__version=w.version,a.memory.textures++),st){k.__webglFramebuffer=[];for(let $=0;$<6;$++)if(w.mipmaps.length>0){k.__webglFramebuffer[$]=[];for(let K=0;K<w.mipmaps.length;K++)k.__webglFramebuffer[$][K]=s.createFramebuffer()}else k.__webglFramebuffer[$]=s.createFramebuffer()}else{if(w.mipmaps.length>0){k.__webglFramebuffer=[];for(let $=0;$<w.mipmaps.length;$++)k.__webglFramebuffer[$]=s.createFramebuffer()}else k.__webglFramebuffer=s.createFramebuffer();if(ot)for(let $=0,K=J.length;$<K;$++){const rt=i.get(J[$]);rt.__webglTexture===void 0&&(rt.__webglTexture=s.createTexture(),a.memory.textures++)}if(R.samples>0&&at(R)===!1){k.__webglMultisampledFramebuffer=s.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let $=0;$<J.length;$++){const K=J[$];k.__webglColorRenderbuffer[$]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,k.__webglColorRenderbuffer[$]);const rt=r.convert(K.format,K.colorSpace),St=r.convert(K.type),L=b(K.internalFormat,rt,St,K.normalized,K.colorSpace,R.isXRRenderTarget===!0),q=pe(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,q,L,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+$,s.RENDERBUFFER,k.__webglColorRenderbuffer[$])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(k.__webglDepthRenderbuffer=s.createRenderbuffer(),ui(k.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(st){e.bindTexture(s.TEXTURE_CUBE_MAP,tt.__webglTexture),re(s.TEXTURE_CUBE_MAP,w);for(let $=0;$<6;$++)if(w.mipmaps.length>0)for(let K=0;K<w.mipmaps.length;K++)de(k.__webglFramebuffer[$][K],R,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,K);else de(k.__webglFramebuffer[$],R,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);A(w)?x(s.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(ot){for(let $=0,K=J.length;$<K;$++){const rt=J[$],St=i.get(rt);let L=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(L=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(L,St.__webglTexture),re(L,rt),de(k.__webglFramebuffer,R,rt,s.COLOR_ATTACHMENT0+$,L,0),A(rt)&&x(L)}e.unbindTexture()}else{let $=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&($=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture($,tt.__webglTexture),re($,w),w.mipmaps.length>0)for(let K=0;K<w.mipmaps.length;K++)de(k.__webglFramebuffer[K],R,w,s.COLOR_ATTACHMENT0,$,K);else de(k.__webglFramebuffer,R,w,s.COLOR_ATTACHMENT0,$,0);A(w)?x($):w.mipmaps.length>0&&s.texParameteri($,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&Ze(R)}function F(R){const w=R.textures;for(let k=0,tt=w.length;k<tt;k++){const J=w[k];if(A(J)&&J.mipmapsAutoUpdate===!0){const st=v(R),ot=i.get(J).__webglTexture;e.bindTexture(st,ot),x(st),e.unbindTexture()}}}const ri=[];function fe(R){if(R.samples>0){if(at(R)===!1){const w=R.textures,k=R.width,tt=R.height;let J=s.COLOR_BUFFER_BIT;const st=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ot=i.get(R),$=w.length>1;if($)for(let rt=0;rt<w.length;rt++)e.bindFramebuffer(s.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+rt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ot.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+rt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ot.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ot.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ot.__webglFramebuffer);for(let rt=0;rt<w.length;rt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(J|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(J|=s.STENCIL_BUFFER_BIT)),$){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ot.__webglColorRenderbuffer[rt]);const St=i.get(w[rt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,St,0)}s.blitFramebuffer(0,0,k,tt,0,0,k,tt,J,s.NEAREST),l===!0&&(ri.length=0,ri.push(s.COLOR_ATTACHMENT0+rt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&ri.push(st),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ri))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),$)for(let rt=0;rt<w.length;rt++){e.bindFramebuffer(s.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+rt,s.RENDERBUFFER,ot.__webglColorRenderbuffer[rt]);const St=i.get(w[rt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ot.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+rt,s.TEXTURE_2D,St,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ot.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const w=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function pe(R){return Math.min(n.maxSamples,R.samples)}function at(R){const w=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function be(R){const w=a.render.frame;u.get(R)!==w&&(u.set(R,w),R.update())}function It(R,w){const k=R.colorSpace,tt=R.format,J=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||k!==Sr&&k!==Ri&&($t.getTransfer(k)===ne?(tt!==vi||J!==qe)&&Ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qt("WebGLTextures: Unsupported texture color space:",k)),w}function Ot(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Xt,this.resetTextureUnits=j,this.getTextureUnits=_t,this.setTextureUnits=Mt,this.setTexture2D=pt,this.setTexture2DArray=yt,this.setTexture3D=Pt,this.setTextureCube=mt,this.rebindTextures=ni,this.setupRenderTarget=si,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=de,this.useMultisampledRTT=at,this.dispose=G}function z0(s,t){function e(i,n=Ri){let r;const a=$t.getTransfer(n);if(i===qe)return s.UNSIGNED_BYTE;if(i===Co)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Po)return s.UNSIGNED_SHORT_5_5_5_1;if(i===zc)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Gc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Bc)return s.BYTE;if(i===kc)return s.SHORT;if(i===Ms)return s.UNSIGNED_SHORT;if(i===Ro)return s.INT;if(i===Ci)return s.UNSIGNED_INT;if(i===hi)return s.FLOAT;if(i===Ye)return s.HALF_FLOAT;if(i===Hc)return s.ALPHA;if(i===Vc)return s.RGB;if(i===vi)return s.RGBA;if(i===Vi)return s.DEPTH_COMPONENT;if(i===Fi)return s.DEPTH_STENCIL;if(i===Lo)return s.RED;if(i===Do)return s.RED_INTEGER;if(i===gn)return s.RG;if(i===Io)return s.RG_INTEGER;if(i===No)return s.RGBA_INTEGER;if(i===fr||i===pr||i===mr||i===gr)if(a===ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===fr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===fr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===pr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===mr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===gr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Fa||i===Oa||i===Ba||i===ka)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Fa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Oa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ba)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ka)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===za||i===Ga||i===Ha||i===Va||i===Wa||i===vr||i===Xa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===za||i===Ga)return a===ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ha)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Va)return r.COMPRESSED_R11_EAC;if(i===Wa)return r.COMPRESSED_SIGNED_R11_EAC;if(i===vr)return r.COMPRESSED_RG11_EAC;if(i===Xa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===qa||i===Ya||i===$a||i===Ka||i===Za||i===Ja||i===Qa||i===ja||i===to||i===eo||i===io||i===no||i===so||i===ro)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===qa)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ya)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===$a)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ka)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Za)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ja)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Qa)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ja)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===to)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===eo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===io)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===no)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===so)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ro)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ao||i===oo||i===lo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ao)return a===ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===oo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===lo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===co||i===ho||i===Mr||i===uo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===co)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ho)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Mr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===uo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Vn?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}const G0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,H0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class V0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new oh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new ke({vertexShader:G0,fragmentShader:H0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new V(new Kn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class W0 extends xn{constructor(t,e){super();const i=this;let n=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,p=null,_=null;const y=typeof XRWebGLBinding<"u",g=new V0,m={},S=e.getContextAttributes();let A=null,x=null;const v=[],b=[],f=new vt;let M=null,C=null;const T=new ci;T.viewport=new he;const P=new ci;P.viewport=new he;const N=[T,P],D=new $u;let O=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let pt=v[Z];return pt===void 0&&(pt=new na,v[Z]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(Z){let pt=v[Z];return pt===void 0&&(pt=new na,v[Z]=pt),pt.getGripSpace()},this.getHand=function(Z){let pt=v[Z];return pt===void 0&&(pt=new na,v[Z]=pt),pt.getHandSpace()};function Y(Z){const pt=b.indexOf(Z.inputSource);if(pt===-1)return;const yt=v[pt];yt!==void 0&&(yt.update(Z.inputSource,Z.frame,c||a),yt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function B(){n.removeEventListener("select",Y),n.removeEventListener("selectstart",Y),n.removeEventListener("selectend",Y),n.removeEventListener("squeeze",Y),n.removeEventListener("squeezestart",Y),n.removeEventListener("squeezeend",Y),n.removeEventListener("end",B),n.removeEventListener("inputsourceschange",Q);for(let Z=0;Z<v.length;Z++){const pt=b[Z];pt!==null&&(b[Z]=null,v[Z].disconnect(pt))}O=null,G=null,g.reset();for(const Z in m)delete m[Z];if(t.setRenderTarget(A),p=null,h=null,d=null,n=null,x=null,Xt.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(f.width,f.height,!1),C!==null){const Z=C.camera;Z.fov=C.fov,Z.zoom=C.zoom,Z.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&Ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&Ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(n,e)),d},this.getFrame=function(){return _},this.getSession=function(){return n},this.setSession=async function(Z){if(n=Z,n!==null){if(A=t.getRenderTarget(),n.addEventListener("select",Y),n.addEventListener("selectstart",Y),n.addEventListener("selectend",Y),n.addEventListener("squeeze",Y),n.addEventListener("squeezestart",Y),n.addEventListener("squeezeend",Y),n.addEventListener("end",B),n.addEventListener("inputsourceschange",Q),S.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(f),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,Pt=null,mt=null;S.depth&&(mt=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=S.stencil?Fi:Vi,Pt=S.stencil?Vn:Ci);const kt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(kt),n.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),x=new $e(h.textureWidth,h.textureHeight,{format:vi,type:qe,depthTexture:new Wn(h.textureWidth,h.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const yt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(n,e,yt),n.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new $e(p.framebufferWidth,p.framebufferHeight,{format:vi,type:qe,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),Xt.setContext(n),Xt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Q(Z){for(let pt=0;pt<Z.removed.length;pt++){const yt=Z.removed[pt],Pt=b.indexOf(yt);Pt>=0&&(b[Pt]=null,v[Pt].disconnect(yt))}for(let pt=0;pt<Z.added.length;pt++){const yt=Z.added[pt];let Pt=b.indexOf(yt);if(Pt===-1){for(let kt=0;kt<v.length;kt++)if(kt>=b.length){b.push(yt),Pt=kt;break}else if(b[kt]===null){b[kt]=yt,Pt=kt;break}if(Pt===-1)break}const mt=v[Pt];mt&&mt.connect(yt)}}function X(Z,pt){pt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(pt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(n===null)return;let pt=Z.near,yt=Z.far;g.texture!==null&&(g.depthNear>0&&(pt=g.depthNear),g.depthFar>0&&(yt=g.depthFar)),D.near=P.near=T.near=pt,D.far=P.far=T.far=yt,(O!==D.near||G!==D.far)&&(n.updateRenderState({depthNear:D.near,depthFar:D.far}),O=D.near,G=D.far),D.layers.mask=Z.layers.mask|6,T.layers.mask=D.layers.mask&-5,P.layers.mask=D.layers.mask&-3;const Pt=Z.parent,mt=D.cameras;X(D,Pt);for(let kt=0;kt<mt.length;kt++)X(mt[kt],Pt);D.projectionMatrix.copy(T.projectionMatrix),D.projectionMatrixInverse.copy(T.projectionMatrixInverse),C===null&&Z.isPerspectiveCamera&&(C={camera:Z,fov:Z.fov,zoom:Z.zoom}),j(Z,D,Pt)};function j(Z,pt,yt){yt===null?Z.matrix.copy(pt.matrixWorld):(Z.matrix.copy(yt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(pt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(pt.projectionMatrix),Z.projectionMatrixInverse.copy(pt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=po*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(Z){l=Z,h!==null&&(h.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(Z){return m[Z]};let _t=null;function Mt(Z,pt){if(u=pt.getViewerPose(c||a),_=pt,u!==null){const yt=u.views;p!==null&&(t.setRenderTargetFramebuffer(x,p.framebuffer),t.setRenderTarget(x));let Pt=!1;yt.length!==D.cameras.length&&(D.cameras.length=0,Pt=!0);for(let Dt=0;Dt<yt.length;Dt++){const re=yt[Dt];let ue=null;if(p!==null)ue=p.getViewport(re);else{const Pe=d.getViewSubImage(h,re);ue=Pe.viewport,Dt===0&&(t.setRenderTargetTextures(x,Pe.colorTexture,Pe.depthStencilTexture),t.setRenderTarget(x))}let qt=N[Dt];qt===void 0&&(qt=new ci,qt.layers.enable(Dt),qt.viewport=new he,N[Dt]=qt),qt.matrix.fromArray(re.transform.matrix),qt.matrix.decompose(qt.position,qt.quaternion,qt.scale),qt.projectionMatrix.fromArray(re.projectionMatrix),qt.projectionMatrixInverse.copy(qt.projectionMatrix).invert(),qt.viewport.set(ue.x,ue.y,ue.width,ue.height),Dt===0&&(D.matrix.copy(qt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Pt===!0&&D.cameras.push(qt)}const mt=n.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&y){d=i.getBinding();const Dt=d.getDepthInformation(yt[0]);Dt&&Dt.isValid&&Dt.texture&&g.init(Dt,n.renderState)}if(mt&&mt.includes("camera-access")&&y){t.state.unbindTexture(),d=i.getBinding();for(let Dt=0;Dt<yt.length;Dt++){const re=yt[Dt].camera;if(re){let ue=m[re];ue||(ue=new oh,m[re]=ue);const qt=d.getCameraImage(re);ue.sourceTexture=qt}}}}for(let yt=0;yt<v.length;yt++){const Pt=b[yt],mt=v[yt];Pt!==null&&mt!==void 0&&mt.update(Pt,pt,c||a)}_t&&_t(Z,pt),pt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pt}),_=null}const Xt=new dh;Xt.setAnimationLoop(Mt),this.setAnimationLoop=function(Z){_t=Z},this.dispose=function(){}}}const X0=new se,bh=new Bt;bh.set(-1,0,0,0,1,0,0,0,1);function q0(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,lh(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function n(g,m,S,A,x){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),h(g,m),m.isMeshPhysicalMaterial&&p(g,m,x)):m.isMeshMatcapMaterial?(r(g,m),_(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),y(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,S,A):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Xe&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Xe&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const S=t.get(m),A=S.envMap,x=S.envMapRotation;A&&(g.envMap.value=A,g.envMapRotation.value.setFromMatrix4(X0.makeRotationFromEuler(x)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(bh),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,S,A){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*S,g.scale.value=A*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,S){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Xe&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){const S=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Y0(s,t,e,i){let n={},r={};function a(S,A){const x=A.program;i.uniformBlockBinding(S,x,n[S.id])}function o(S,A){let x=n[S.id];x===void 0&&(_(S),x=l(S),n[S.id]=x,S.addEventListener("dispose",g));const v=A.program;i.updateUBOMapping(S,v);const b=t.render.frame;r[S.id]!==b&&(c(S),r[S.id]=b)}function l(S){const A=s.createBuffer(),x=S.__size,v=S.usage;return s.bindBuffer(s.UNIFORM_BUFFER,A),s.bufferData(s.UNIFORM_BUFFER,x,v),s.bindBuffer(s.UNIFORM_BUFFER,null),A}function c(S){const A=n[S.id],x=S.uniforms,v=S.__cache;s.bindBuffer(s.UNIFORM_BUFFER,A);for(let b=0,f=x.length;b<f;b++){const M=x[b];if(Array.isArray(M))for(let C=0,T=M.length;C<T;C++)u(M[C],b,C,v);else u(M,b,0,v)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(S,A,x,v){if(h(S,A,x,v)===!0){const b=S.__offset,f=S.value;if(Array.isArray(f)){let M=0;for(let C=0;C<f.length;C++){const T=f[C],P=y(T,!0);d(T,S.__data,M),M+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else d(f,S.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,b,S.__data)}}function d(S,A,x){typeof S=="number"||typeof S=="boolean"?A[x]=S:S.isMatrix3?(A[x]=S.elements[0],A[x+1]=S.elements[1],A[x+2]=S.elements[2],A[x+3]=0,A[x+4]=S.elements[3],A[x+5]=S.elements[4],A[x+6]=S.elements[5],A[x+7]=0,A[x+8]=S.elements[6],A[x+9]=S.elements[7],A[x+10]=S.elements[8],A[x+11]=0):ArrayBuffer.isView(S)?A.set(S.subarray(0,A.length-x),x):S.toArray(A,x)}function h(S,A,x,v){const b=S.value,f=A+"_"+x;if(Array.isArray(b)){v[f]===void 0&&(v[f]=[]);const M=v[f];let C=!1;for(let T=0;T<b.length;T++)p(b[T],M,T)===!0&&(C=!0);return C}return p(b,v,f)}function p(S,A,x){if(A[x]===void 0)return typeof S=="number"||typeof S=="boolean"?A[x]=S:ArrayBuffer.isView(S)?A[x]=S.slice():A[x]=S.clone(),!0;{const v=A[x];if(typeof S=="number"||typeof S=="boolean"){if(v!==S)return A[x]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(v.equals(S)===!1)return v.copy(S),!0}}return!1}function _(S){const A=S.uniforms;let x=0;const v=16;for(let f=0,M=A.length;f<M;f++){const C=Array.isArray(A[f])?A[f]:[A[f]];for(let T=0,P=C.length;T<P;T++){const N=C[T],D=Array.isArray(N.value)?N.value:[N.value],O=Array.isArray(A[f])||Array.isArray(N.value);let G=x;for(let B=0,Q=D.length;B<Q;B++){const X=D[B],j=y(X,O),_t=x%v,Mt=_t%j.boundary,Xt=_t+Mt;x+=Mt,Xt!==0&&v-Xt<j.storage&&(x+=v-Xt),B===0&&(G=x),x+=j.storage}const Y=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new Y((x-G)/Float32Array.BYTES_PER_ELEMENT),N.__offset=G}}const b=x%v;return b>0&&(x+=v-b),S.__size=x,S.__cache={},this}function y(S,A){const x={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(x.boundary=4,x.storage=4):S.isVector2?(x.boundary=8,x.storage=8):S.isVector3||S.isColor?(x.boundary=16,x.storage=12):S.isVector4?(x.boundary=16,x.storage=16):S.isMatrix3?(x.boundary=16,x.storage=48):S.isMatrix4?(x.boundary=16,x.storage=64):S.isTexture?Ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(x.boundary=16,x.storage=S.byteLength):Ft("WebGLRenderer: Unsupported uniform value type.",S),A===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function g(S){const A=S.target;A.removeEventListener("dispose",g),s.deleteBuffer(n[A.id]),delete n[A.id],delete r[A.id]}function m(){for(const S in n)s.deleteBuffer(n[S]);n={},r={}}return{bind:a,update:o,dispose:m}}const $0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ei=null;function K0(){return Ei===null&&(Ei=new Bo($0,16,16,gn,Ye),Ei.name="DFG_LUT",Ei.minFilter=Be,Ei.magFilter=Be,Ei.wrapS=ei,Ei.wrapT=ei,Ei.generateMipmaps=!1,Ei.needsUpdate=!0),Ei}class Z0{constructor(t={}){const{canvas:e=hu(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:p=qe}=t;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=a;const y=p,g=new Set([No,Io,Do]),m=new Set([qe,Ci,Ms,Vn,Co,Po]),S=new Uint32Array(4),A=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]};let v=null,b=null;const f=[],M=[];let C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let P=!1,N=null,D=null,O=null,G=null;this._outputColorSpace=je;let Y=0,B=0,Q=null,X=-1,j=null;const _t=new he,Mt=new he;let Xt=null;const Z=new xt(0);let pt=0,yt=e.width,Pt=e.height,mt=1,kt=null,ve=null;const Dt=new he(0,0,yt,Pt),re=new he(0,0,yt,Pt);let ue=!1;const qt=new ys,Pe=new ko;let ge=!1,ii=!1;const de=new se,ui=new I,Le=new he,Ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ni=!1;function si(){return Q===null?mt:1}let F=i;function ri(E,U){return e.getContext(E,U)}let fe,pe,at,be,It,Ot,R,w,k,tt,J,st,ot,$,K,rt,St,L,q,et,nt,ht,ut;try{const E={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${So}`),e.addEventListener("webglcontextlost",zt,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",dt,!1),F===null){const U="webgl2";if(F=ri(U,E),F===null)throw ri(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Nt()}catch(E){throw e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),Qt("WebGLRenderer: "+E.message),E}function Nt(){fe=new jp(F),fe.init(),nt=new z0(F,fe),pe=new Hp(F,fe,t,nt),at=new B0(F,fe),pe.reversedDepthBuffer&&h&&at.buffers.depth.setReversed(!0),D=F.createFramebuffer(),O=F.createFramebuffer(),G=F.createFramebuffer(),be=new im(F),It=new w0,Ot=new k0(F,fe,at,It,pe,nt,be),R=new Qp(T),w=new ju(F),ht=new zp(F,w),k=new tm(F,w,be,ht),tt=new sm(F,k,w,ht,be),L=new nm(F,pe,Ot),K=new Vp(It),J=new b0(T,R,fe,pe,ht,K),st=new q0(T,It),ot=new T0,$=new D0(fe),St=new kp(T,R,at,tt,_,l),rt=new O0(T,tt,pe),ut=new Y0(F,be,pe,at),q=new Gp(F,fe,be),et=new em(F,fe,be),be.programs=J.programs,T.capabilities=pe,T.extensions=fe,T.properties=It,T.renderLists=ot,T.shadowMap=rt,T.state=at,T.info=be}y!==qe&&(C=new am(y,e.width,e.height,o,n,r));const it=new W0(T,F);this.xr=it,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const E=fe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=fe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(E){E===void 0||E===mt||(mt=E,this.setSize(yt,Pt,!1))},this.getSize=function(E){return E.set(yt,Pt)},this.setSize=function(E,U,W=!0){if(it.isPresenting){Ft("WebGLRenderer: Can't change size while VR device is presenting.");return}yt=E,Pt=U,e.width=Math.floor(E*mt),e.height=Math.floor(U*mt),W===!0&&(e.style.width=E+"px",e.style.height=U+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,E,U)},this.getDrawingBufferSize=function(E){return E.set(yt*mt,Pt*mt).floor()},this.setDrawingBufferSize=function(E,U,W){yt=E,Pt=U,mt=W,e.width=Math.floor(E*W),e.height=Math.floor(U*W),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,E,U)},this.setEffects=function(E){if(y===qe){Qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let U=0;U<E.length;U++)if(E[U].isOutputPass===!0){Ft("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(_t)},this.getViewport=function(E){return E.copy(Dt)},this.setViewport=function(E,U,W,z){E.isVector4?Dt.set(E.x,E.y,E.z,E.w):Dt.set(E,U,W,z),at.viewport(_t.copy(Dt).multiplyScalar(si()).round())},this.getScissor=function(E){return E.copy(re)},this.setScissor=function(E,U,W,z){E.isVector4?re.set(E.x,E.y,E.z,E.w):re.set(E,U,W,z),at.scissor(Mt.copy(re).multiplyScalar(si()).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(E){at.setScissorTest(ue=E)},this.setOpaqueSort=function(E){kt=E},this.setTransparentSort=function(E){ve=E},this.getClearColor=function(E){return E.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(E=!0,U=!0,W=!0){let z=0;if(E){let H=!1;if(Q!==null){const lt=Q.texture.format;H=g.has(lt)}if(H){const lt=Q.texture.type,bt=m.has(lt),ct=St.getClearColor(),gt=St.getClearAlpha(),Ct=ct.r,Ut=ct.g,Yt=ct.b;bt?(S[0]=Ct,S[1]=Ut,S[2]=Yt,S[3]=gt,F.clearBufferuiv(F.COLOR,0,S)):(A[0]=Ct,A[1]=Ut,A[2]=Yt,A[3]=gt,F.clearBufferiv(F.COLOR,0,A))}else z|=F.COLOR_BUFFER_BIT}U&&(z|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(z|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&F.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),N=E},this.dispose=function(){e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),C!==null&&C.dispose(),St.dispose(),ot.dispose(),$.dispose(),Ot.dispose(),It.dispose(),R.dispose(),tt.dispose(),k.dispose(),ht.dispose(),ut.dispose(),J.dispose(),it.dispose(),it.removeEventListener("sessionstart",jo),it.removeEventListener("sessionend",tl),tn.stop()};function zt(E){E.preventDefault(),wr("WebGLRenderer: Context Lost."),P=!0}function Tt(){wr("WebGLRenderer: Context Restored."),P=!1;const E=be.autoReset,U=rt.enabled,W=rt.autoUpdate,z=rt.needsUpdate,H=rt.type;Nt(),be.autoReset=E,rt.enabled=U,rt.autoUpdate=W,rt.needsUpdate=z,rt.type=H}function dt(E){Qt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ht(E){const U=E.target;U.removeEventListener("dispose",Ht),Me(U)}function Me(E){di(E),It.remove(E)}function di(E){const U=It.get(E).programs;U!==void 0&&(U.forEach(function(W){J.releaseProgram(W)}),(E.isShaderMaterial||E.isNodeMaterial)&&J.releaseShaderCache(E))}this.renderBufferDirect=function(E,U,W,z,H,lt){U===null&&(U=Ze);const bt=H.isMesh&&H.matrixWorld.determinantAffine()<0,ct=Ch(E,U,W,z,H);at.setMaterial(z,bt);let gt=W.index,Ct=1;if(z.wireframe===!0){if(gt=k.getWireframeAttribute(W),gt===void 0)return;Ct=2}const Ut=W.drawRange,Yt=W.attributes.position;let Et=Ut.start*Ct,Wt=(Ut.start+Ut.count)*Ct;lt!==null&&(Et=Math.max(Et,lt.start*Ct),Wt=Math.min(Wt,(lt.start+lt.count)*Ct)),gt!==null?(Et=Math.max(Et,0),Wt=Math.min(Wt,gt.count)):Yt!=null&&(Et=Math.max(Et,0),Wt=Math.min(Wt,Yt.count));const _e=Wt-Et;if(_e<0||_e===1/0)return;ht.setup(H,z,ct,W,gt);let le,ae=q;if(gt!==null&&(le=w.get(gt),ae=et,ae.setIndex(le)),H.isMesh)z.wireframe===!0?(at.setLineWidth(z.wireframeLinewidth*si()),ae.setMode(F.LINES)):ae.setMode(F.TRIANGLES);else if(H.isLine){let Ie=z.linewidth;Ie===void 0&&(Ie=1),at.setLineWidth(Ie*si()),H.isLineSegments?ae.setMode(F.LINES):H.isLineLoop?ae.setMode(F.LINE_LOOP):ae.setMode(F.LINE_STRIP)}else H.isPoints?ae.setMode(F.POINTS):H.isSprite&&ae.setMode(F.TRIANGLES);if(H.isBatchedMesh)if(fe.get("WEBGL_multi_draw"))ae.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Ie=H._multiDrawStarts,wt=H._multiDrawCounts,Ge=H._multiDrawCount,ee=gt?w.get(gt).bytesPerElement:1,en=It.get(z).currentProgram.getUniforms();for(let Ne=0;Ne<Ge;Ne++)en.setValue(F,"_gl_DrawID",Ne),ae.render(Ie[Ne]/ee,wt[Ne])}else if(H.isInstancedMesh)ae.renderInstances(Et,_e,H.count);else if(W.isInstancedBufferGeometry){const Ie=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,wt=Math.min(W.instanceCount,Ie);ae.renderInstances(Et,_e,wt)}else ae.render(Et,_e)};function Qo(E,U,W,z){N!==null&&E.isNodeMaterial&&N.setObject(z,E),ge===!0&&K.setState(E,W,!1),E.transparent===!0&&E.side===De&&E.forceSinglePass===!1?(E.side=Xe,E.needsUpdate=!0,jn(E,U,z),E.side=fn,E.needsUpdate=!0,jn(E,U,z),E.side=De):jn(E,U,z)}this.compile=function(E,U,W=null){W===null&&(W=E),N!==null&&N.renderStart(E,U,W),b=$.get(W),b.init(U),M.push(b),W.traverseVisible(function(H){H.isLight&&H.layers.test(U.layers)&&(b.pushLight(H),H.castShadow&&b.pushShadow(H))}),E!==W&&E.traverseVisible(function(H){H.isLight&&H.layers.test(U.layers)&&(b.pushLight(H),H.castShadow&&b.pushShadow(H))}),b.setupLights(),N!==null&&N.updateLights(b.state.lightsArray),ii=this.localClippingEnabled,ge=K.init(this.clippingPlanes,ii),ge===!0&&K.setGlobalState(this.clippingPlanes,U),N!==null&&rt.render(b.state.shadowsArray,W,U);const z=new Set;return E.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const lt=H.material;if(lt)if(Array.isArray(lt))for(let bt=0;bt<lt.length;bt++){const ct=lt[bt];Qo(ct,W,U,H),z.add(ct)}else Qo(lt,W,U,H),z.add(lt)}),b=M.pop(),N!==null&&N.renderEnd(),z},this.compileAsync=function(E,U,W=null){const z=this.compile(E,U,W);return new Promise(H=>{function lt(){if(z.forEach(function(bt){const gt=It.get(bt).currentProgram;(gt===void 0||gt.isReady())&&z.delete(bt)}),z.size===0){H(E);return}setTimeout(lt,10)}fe.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let Wr=null;function Ah(E){Wr&&Wr(E)}function jo(){tn.stop()}function tl(){tn.start()}const tn=new dh;tn.setAnimationLoop(Ah),typeof self<"u"&&tn.setContext(self),this.setAnimationLoop=function(E){Wr=E,it.setAnimationLoop(E),E===null?tn.stop():tn.start()},it.addEventListener("sessionstart",jo),it.addEventListener("sessionend",tl),this.render=function(E,U){if(U!==void 0&&U.isCamera!==!0){Qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;N!==null&&N.renderStart(E,U);const W=it.enabled===!0&&it.isPresenting===!0,z=C!==null&&(Q===null||W)&&C.begin(T,Q);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(U),U=it.getCamera()),E.isScene===!0&&E.onBeforeRender(T,E,U,Q),b=$.get(E,M.length),b.init(U),b.state.textureUnits=Ot.getTextureUnits(),M.push(b),de.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Pe.setFromArrayCamera(U):qt.setFromProjectionMatrix(de,Mi,U.reversedDepth),ii=this.localClippingEnabled,ge=K.init(this.clippingPlanes,ii),v=ot.get(E,f.length),v.init(),f.push(v),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){const bt=T.xr.getDepthSensingMesh();bt!==null&&Xr(bt,U,-1/0,T.sortObjects)}Xr(E,U,0,T.sortObjects),v.finish(),N!==null&&N.updateLights(b.state.lightsArray),T.sortObjects===!0&&v.sort(kt,ve),ni=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,ni&&St.addToRenderList(v,E),this.info.autoReset===!0&&this.info.reset(),ge===!0&&K.beginShadows();const H=b.state.shadowsArray;if(rt.render(H,E,U),ge===!0&&K.endShadows(),(z&&C.hasRenderPass())===!1){const bt=v.opaque,ct=v.transmissive;if(b.setupLights(),U.isArrayCamera){const gt=U.cameras;if(ct.length>0)for(let Ct=0,Ut=gt.length;Ct<Ut;Ct++){const Yt=gt[Ct];il(bt,ct,E,Yt)}ni&&St.render(E);for(let Ct=0,Ut=gt.length;Ct<Ut;Ct++){const Yt=gt[Ct];el(v,E,Yt,Yt.viewport)}}else ct.length>0&&il(bt,ct,E,U),ni&&St.render(E),el(v,E,U)}Q!==null&&B===0&&(Ot.updateMultisampleRenderTarget(Q),Ot.updateRenderTargetMipmap(Q)),z&&C.end(T),E.isScene===!0&&E.onAfterRender(T,E,U),ht.resetDefaultState(),X=-1,j=null,M.pop(),M.length>0?(b=M[M.length-1],Ot.setTextureUnits(b.state.textureUnits),ge===!0&&K.setGlobalState(T.clippingPlanes,b.state.camera)):b=null,f.pop(),f.length>0?v=f[f.length-1]:v=null,N!==null&&N.renderEnd()};function Xr(E,U,W,z){if(E.visible===!1)return;if(E.layers.test(U.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(U);else if(E.isLight)b.pushLight(E),E.castShadow&&b.pushShadow(E);else if(E.isSprite){const bt=U.isArrayCamera?Pe:qt;if(!E.frustumCulled||E.intersectsFrustum(bt)){z&&Le.setFromMatrixPosition(E.matrixWorld).applyMatrix4(de);const ct=tt.update(E),gt=E.material;gt.visible&&v.push(E,ct,gt,W,Le.z,null,U)}}else if(E.isMesh||E.isLine||E.isPoints){const bt=U.isArrayCamera?Pe:qt;if(!E.frustumCulled||E.intersectsFrustum(bt)){const ct=tt.update(E),gt=E.material;if(z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Le.copy(E.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),Le.copy(ct.boundingSphere.center)),Le.applyMatrix4(E.matrixWorld).applyMatrix4(de)),Array.isArray(gt)){const Ct=ct.groups;for(let Ut=0,Yt=Ct.length;Ut<Yt;Ut++){const Et=Ct[Ut],Wt=gt[Et.materialIndex];Wt&&Wt.visible&&v.push(E,ct,Wt,W,Le.z,Et,U)}}else gt.visible&&v.push(E,ct,gt,W,Le.z,null,U)}}}const lt=E.children;for(let bt=0,ct=lt.length;bt<ct;bt++)Xr(lt[bt],U,W,z)}function el(E,U,W,z){const{opaque:H,transmissive:lt,transparent:bt}=E;b.setupLightsView(W),ge===!0&&K.setGlobalState(T.clippingPlanes,W),z&&at.viewport(_t.copy(z)),H.length>0&&Ts(H,U,W),lt.length>0&&Ts(lt,U,W),bt.length>0&&Ts(bt,U,W),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function il(E,U,W,z){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[z.id]===void 0){const Et=fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[z.id]=new $e(1,1,{generateMipmaps:!0,type:Et?Ye:qe,minFilter:Hn,samples:Math.max(4,pe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:$t.workingColorSpace})}const lt=b.state.transmissionRenderTarget[z.id],bt=z.viewport||_t;lt.setSize(bt.z*T.transmissionResolutionScale,bt.w*T.transmissionResolutionScale);const ct=T.getRenderTarget(),gt=T.getActiveCubeFace(),Ct=T.getActiveMipmapLevel();T.setRenderTarget(lt),T.getClearColor(Z),pt=T.getClearAlpha(),pt<1&&T.setClearColor(16777215,.5),T.clear(),ni&&St.render(W);const Ut=T.toneMapping;T.toneMapping=Gi;const Yt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),b.setupLightsView(z),ge===!0&&K.setGlobalState(T.clippingPlanes,z),Ts(E,W,z),Ot.updateMultisampleRenderTarget(lt),Ot.updateRenderTargetMipmap(lt),fe.has("WEBGL_multisampled_render_to_texture")===!1){let Et=!1;for(let Wt=0,_e=U.length;Wt<_e;Wt++){const le=U[Wt],{object:ae,geometry:Ie,material:wt,group:Ge}=le;if(wt.side===De&&ae.layers.test(z.layers)){const ee=wt.side;wt.side=Xe,wt.needsUpdate=!0,nl(ae,W,z,Ie,wt,Ge),wt.side=ee,wt.needsUpdate=!0,Et=!0}}Et===!0&&(Ot.updateMultisampleRenderTarget(lt),Ot.updateRenderTargetMipmap(lt))}T.setRenderTarget(ct,gt,Ct),T.setClearColor(Z,pt),Yt!==void 0&&(z.viewport=Yt),T.toneMapping=Ut}function Ts(E,U,W){const z=U.isScene===!0?U.overrideMaterial:null;for(let H=0,lt=E.length;H<lt;H++){const bt=E[H],{object:ct,geometry:gt,group:Ct}=bt;let Ut=bt.material;Ut.allowOverride===!0&&z!==null&&(Ut=z),ct.layers.test(W.layers)&&nl(ct,U,W,gt,Ut,Ct)}}function nl(E,U,W,z,H,lt){N!==null&&H.isNodeMaterial&&N.setObject(E,H),E.onBeforeRender(T,U,W,z,H,lt),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),H.onBeforeRender(T,U,W,z,E,lt),H.transparent===!0&&H.side===De&&H.forceSinglePass===!1?(H.side=Xe,H.needsUpdate=!0,T.renderBufferDirect(W,U,z,H,E,lt),H.side=fn,H.needsUpdate=!0,T.renderBufferDirect(W,U,z,H,E,lt),H.side=De):T.renderBufferDirect(W,U,z,H,E,lt),E.onAfterRender(T,U,W,z,H,lt)}function sl(E){let U=0;for(const W of E)W.texture!==null&&U++;return U}function jn(E,U,W){U.isScene!==!0&&(U=Ze);const z=It.get(E),H=b.state.lights,lt=b.state.shadowsArray,bt=H.state.version,ct=J.getParameters(E,H.state,lt,U,W,b.state.lightProbeGridArray),gt=J.getProgramCacheKey(ct);let Ct=z.programs;z.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?U.environment:null,z.fog=U.fog;const Ut=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;z.envMap=R.get(E.envMap||z.environment,Ut),z.envMapRotation=z.environment!==null&&E.envMap===null?U.environmentRotation:E.envMapRotation,Ct===void 0&&(E.addEventListener("dispose",Ht),Ct=new Map,z.programs=Ct,z.programVariants=new Map);let Yt=Ct.get(gt);if(Yt!==void 0){if(z.currentProgram===Yt&&z.lightsStateVersion===bt)return al(E,ct),Yt}else ct.uniforms=J.getUniforms(E),N!==null&&E.isNodeMaterial&&N.build(E,W,ct),E.onBeforeCompile(ct,T),Yt=J.acquireProgram(ct,gt),Ct.set(gt,Yt),z.uniforms=ct.uniforms;const Et=z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Et.clippingPlanes=K.uniform),al(E,ct),z.needsLights=Lh(E),z.lightsStateVersion=bt,z.needsLights&&(Et.ambientLightColor.value=H.state.ambient,Et.sunLights.value=H.state.sun,Et.sunLightShadows.value=H.state.sunShadow,Et.directionalLights.value=H.state.directional,Et.directionalLightShadows.value=H.state.directionalShadow,Et.spotLights.value=H.state.spot,Et.spotLightShadows.value=H.state.spotShadow,Et.rectAreaLights.value=H.state.rectArea,Et.ltc_1.value=H.state.rectAreaLTC1,Et.ltc_2.value=H.state.rectAreaLTC2,Et.pointLights.value=H.state.point,Et.pointLightShadows.value=H.state.pointShadow,Et.hemisphereLights.value=H.state.hemi,Et.sunShadowMatrix.value=H.state.sunShadowMatrix,Et.sunShadowCascade.value=H.state.sunShadowCascade,Et.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Et.spotLightMatrix.value=H.state.spotLightMatrix,Et.spotLightMap.value=H.state.spotLightMap,Et.pointShadowMatrix.value=H.state.pointShadowMatrix),z.numLightProbeGrids=sl(b.state.lightProbeGridArray),z.currentProgram=Yt,z.uniformsList=null,Yt}function Rh(E,U,W,z,H){const lt=It.get(E),bt=lt.currentProgram.id+","+z+","+H;let ct=lt.programVariants.get(bt);return ct===void 0?(ct=jn(E,U,W),lt.programVariants.set(bt,ct)):(lt.currentProgram=ct,lt.uniformsList=null,lt.outputColorSpace=z,lt.toneMapping=H),ct}function rl(E){if(E.uniformsList===null){const U=E.currentProgram.getUniforms();E.uniformsList=_r.seqWithValue(U.seq,E.uniforms)}return E.uniformsList}function al(E,U){const W=It.get(E);W.outputColorSpace=U.outputColorSpace,W.batching=U.batching,W.batchingColor=U.batchingColor,W.instancing=U.instancing,W.instancingColor=U.instancingColor,W.instancingMorph=U.instancingMorph,W.skinning=U.skinning,W.morphTargets=U.morphTargets,W.morphNormals=U.morphNormals,W.morphColors=U.morphColors,W.morphTargetsCount=U.morphTargetsCount,W.numClippingPlanes=U.numClippingPlanes,W.numIntersection=U.numClipIntersection,W.vertexAlphas=U.vertexAlphas,W.vertexTangents=U.vertexTangents,W.toneMapping=U.toneMapping}function Ch(E,U,W,z,H){U.isScene!==!0&&(U=Ze),Ot.resetTextureUnits();const lt=U.fog,bt=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?U.environment:null,ct=Q===null?T.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:$t.workingColorSpace,gt=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Ct=R.get(z.envMap||bt,gt),Ut=z.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Yt=!!W.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Et=!!W.morphAttributes.position,Wt=!!W.morphAttributes.normal,_e=!!W.morphAttributes.color;let le=Gi;z.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(le=T.toneMapping);const ae=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ie=ae!==void 0?ae.length:0,wt=It.get(z),Ge=b.state.lights;if(ge===!0&&(ii===!0||E!==j)){const ce=E===j&&z.id===X;K.setState(z,E,ce)}let ee=!1,en=!1;z.version===wt.__version?wt.needsLights&&wt.lightsStateVersion!==Ge.state.version||H.isBatchedMesh&&wt.batching===!1||!H.isBatchedMesh&&wt.batching===!0||H.isBatchedMesh&&wt.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&wt.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&wt.instancing===!1||!H.isInstancedMesh&&wt.instancing===!0||H.isSkinnedMesh&&wt.skinning===!1||!H.isSkinnedMesh&&wt.skinning===!0||H.isInstancedMesh&&wt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&wt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&wt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&wt.instancingMorph===!1&&H.morphTexture!==null||wt.envMap!==Ct||z.fog===!0&&wt.fog!==lt||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==K.numPlanes||wt.numIntersection!==K.numIntersection)||wt.vertexAlphas!==Ut||wt.vertexTangents!==Yt||wt.morphTargets!==Et||wt.morphNormals!==Wt||wt.morphColors!==_e||wt.morphTargetsCount!==Ie||wt.numLightProbeGrids!==sl(b.state.lightProbeGridArray)?ee=!0:(wt.outputColorSpace!==ct||wt.toneMapping!==le)&&(en=!0):(ee=!0,wt.__version=z.version);let Ne=wt.currentProgram;(ee===!0||en===!0)&&(Ne=en===!0?Rh(z,U,H,ct,le):jn(z,U,H),N&&z.isNodeMaterial&&N.onUpdateProgram(z,Ne,wt));let As=!1,Xi=!1,nn=!1;const Jt=Ne.getUniforms(),Ae=wt.uniforms;if(at.useProgram(Ne.program)&&(As=!0,Xi=!0,nn=!0),z.id!==X&&(X=z.id,Xi=!0),As||j!==E){at.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Jt.setValue(F,"projectionMatrix",E.projectionMatrix),Jt.setValue(F,"viewMatrix",E.matrixWorldInverse);const we=Jt.map.cameraPosition;we!==void 0&&we.setValue(F,ui.setFromMatrixPosition(E.matrixWorld)),pe.logarithmicDepthBuffer&&Jt.setValue(F,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&Jt.setValue(F,"isOrthographic",E.isOrthographicCamera===!0),j!==E&&(j=E,Xi=!0,nn=!0)}if(wt.needsLights&&(Ge.state.sunShadowMap.length>0&&Jt.setValue(F,"sunShadowMap",Ge.state.sunShadowMap,Ot),Ge.state.directionalShadowMap.length>0&&Jt.setValue(F,"directionalShadowMap",Ge.state.directionalShadowMap,Ot),Ge.state.spotShadowMap.length>0&&Jt.setValue(F,"spotShadowMap",Ge.state.spotShadowMap,Ot),Ge.state.pointShadowMap.length>0&&Jt.setValue(F,"pointShadowMap",Ge.state.pointShadowMap,Ot)),H.isSkinnedMesh){Jt.setOptional(F,H,"bindMatrix"),Jt.setOptional(F,H,"bindMatrixInverse");const ce=H.skeleton;ce&&(ce.boneTexture===null&&ce.computeBoneTexture(),Jt.setValue(F,"boneTexture",ce.boneTexture,Ot))}H.isBatchedMesh&&(Jt.setOptional(F,H,"batchingTexture"),Jt.setValue(F,"batchingTexture",H._matricesTexture,Ot),Jt.setOptional(F,H,"batchingIdTexture"),Jt.setValue(F,"batchingIdTexture",H._indirectTexture,Ot),Jt.setOptional(F,H,"batchingColorTexture"),H._colorsTexture!==null&&Jt.setValue(F,"batchingColorTexture",H._colorsTexture,Ot));const fi=W.morphAttributes;if((fi.position!==void 0||fi.normal!==void 0||fi.color!==void 0)&&L.update(H,W,Ne),(Xi||wt.receiveShadow!==H.receiveShadow)&&(wt.receiveShadow=H.receiveShadow,Jt.setValue(F,"receiveShadow",H.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&U.environment!==null&&(Ae.envMapIntensity.value=U.environmentIntensity),Ae.dfgLUT!==void 0&&(Ae.dfgLUT.value=K0()),Xi){if(Jt.setValue(F,"toneMappingExposure",T.toneMappingExposure),wt.needsLights&&Ph(Ae,nn),lt&&z.fog===!0&&st.refreshFogUniforms(Ae,lt),st.refreshMaterialUniforms(Ae,z,mt,Pt,b.state.transmissionRenderTarget[E.id]),wt.needsLights&&wt.numLightProbeGrids>0){const ce=x;let we=0;for(const yi of b.state.lightProbeGridArray)yi.texture!==null&&(ce.textures[we]=yi.texture,ce.min[we]=yi.boundingBox.min,ce.max[we]=yi.boundingBox.max,ce.resolution[we]=yi.resolution,ce.intensity[we]=yi.intensity,we++);for(const yi in ce)ce[yi].length=we;Ae.probesSH.value=ce.textures,Ae.probesMin.value=ce.min,Ae.probesMax.value=ce.max,Ae.probesResolution.value=ce.resolution,Ae.probesIntensity.value=ce.intensity}_r.upload(F,rl(wt),Ae,Ot)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(_r.upload(F,rl(wt),Ae,Ot),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&Jt.setValue(F,"center",H.center),Jt.setValue(F,"modelViewMatrix",H.modelViewMatrix),Jt.setValue(F,"normalMatrix",H.normalMatrix),Jt.setValue(F,"modelMatrix",H.matrixWorld),z.uniformsGroups!==void 0){const ce=z.uniformsGroups;for(let we=0,yi=ce.length;we<yi;we++){const ll=ce[we];ut.update(ll,Ne),ut.bind(ll,Ne)}}return Ne}function Ph(E,U){E.ambientLightColor.needsUpdate=U,E.sunLights.needsUpdate=U,E.sunLightShadows.needsUpdate=U,E.directionalLights.needsUpdate=U,E.directionalLightShadows.needsUpdate=U,E.pointLights.needsUpdate=U,E.pointLightShadows.needsUpdate=U,E.spotLights.needsUpdate=U,E.spotLightShadows.needsUpdate=U,E.rectAreaLights.needsUpdate=U,E.hemisphereLights.needsUpdate=U}function Lh(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(E,U,W){const z=It.get(E);z.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),It.get(E.texture).__webglTexture=U,It.get(E.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:W,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,U){const W=It.get(E);W.__webglFramebuffer=U,W.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(E,U=0,W=0){Q=E,Y=U,B=W;let z=null,H=!1,lt=!1;if(E){const ct=It.get(E);if(ct.__useDefaultFramebuffer!==void 0){at.bindFramebuffer(F.FRAMEBUFFER,ct.__webglFramebuffer),_t.copy(E.viewport),Mt.copy(E.scissor),Xt=E.scissorTest,at.viewport(_t),at.scissor(Mt),at.setScissorTest(Xt),X=-1;return}else if(ct.__webglFramebuffer===void 0)Ot.setupRenderTarget(E);else if(ct.__hasExternalTextures)Ot.rebindTextures(E,It.get(E.texture).__webglTexture,It.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Ut=E.depthTexture;if(ct.__boundDepthTexture!==Ut){if(Ut!==null&&It.has(Ut)&&(E.width!==Ut.image.width||E.height!==Ut.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ot.setupDepthRenderbuffer(E)}}const gt=E.texture;(gt.isData3DTexture||gt.isDataArrayTexture||gt.isCompressedArrayTexture)&&(lt=!0);const Ct=It.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ct[U])?z=Ct[U][W]:z=Ct[U],H=!0):E.samples>0&&Ot.useMultisampledRTT(E)===!1?z=It.get(E).__webglMultisampledFramebuffer:Array.isArray(Ct)?z=Ct[W]:z=Ct,_t.copy(E.viewport),Mt.copy(E.scissor),Xt=E.scissorTest}else _t.copy(Dt).multiplyScalar(mt).round(),Mt.copy(re).multiplyScalar(mt).round(),Xt=ue;if(W!==0&&(z=D),at.bindFramebuffer(F.FRAMEBUFFER,z)&&at.drawBuffers(E,z),at.viewport(_t),at.scissor(Mt),at.setScissorTest(Xt),H){const ct=It.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,ct.__webglTexture,W)}else if(lt){const ct=U;for(let gt=0;gt<E.textures.length;gt++){const Ct=It.get(E.textures[gt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+gt,Ct.__webglTexture,W,ct)}}else if(E!==null&&W!==0){const ct=It.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ct.__webglTexture,W)}X=-1};function ol(E){const U=It.get(E);return(U.__readFormat!==E.format||U.__readType!==E.type)&&(U.__readFormat=E.format,U.__readType=E.type,U.__formatReadable=pe.textureFormatReadable(E.format),U.__typeReadable=pe.textureTypeReadable(E.type)),U}this.readRenderTargetPixels=function(E,U,W,z,H,lt,bt,ct=0){if(!(E&&E.isWebGLRenderTarget)){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=It.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&bt!==void 0&&(gt=gt[bt]),Array.isArray(gt)&&(gt=gt[0]),gt){const Ct=at.getBoundFramebuffer(F.READ_FRAMEBUFFER);at.bindFramebuffer(F.READ_FRAMEBUFFER,gt);try{const Ut=E.textures[ct],Yt=Ut.format,Et=Ut.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ct);const Wt=ol(Ut);if(Wt.__formatReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Wt.__typeReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=E.width-z&&W>=0&&W<=E.height-H&&F.readPixels(U,W,z,H,nt.convert(Yt),nt.convert(Et),lt)}finally{at.bindFramebuffer(F.READ_FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(E,U,W,z,H,lt,bt,ct=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=It.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&bt!==void 0&&(gt=gt[bt]),Array.isArray(gt)&&(gt=gt[0]),gt)if(U>=0&&U<=E.width-z&&W>=0&&W<=E.height-H){const Ct=at.getBoundFramebuffer(F.READ_FRAMEBUFFER);at.bindFramebuffer(F.READ_FRAMEBUFFER,gt);const Ut=E.textures[ct],Yt=Ut.format,Et=Ut.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ct);const Wt=ol(Ut);if(Wt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Wt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const _e=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,_e),F.bufferData(F.PIXEL_PACK_BUFFER,lt.byteLength,F.STREAM_READ),F.readPixels(U,W,z,H,nt.convert(Yt),nt.convert(Et),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),at.bindFramebuffer(F.READ_FRAMEBUFFER,Ct);const le=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await uu(F,le,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,_e),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,lt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(_e),F.deleteSync(le),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,U=null,W=0){const z=Math.pow(2,-W),H=Math.floor(E.image.width*z),lt=Math.floor(E.image.height*z),bt=U!==null?U.x:0,ct=U!==null?U.y:0;Ot.setTexture2D(E,0),at.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,W,0,0,bt,ct,H,lt),at.unbindTexture()},this.copyTextureToTexture=function(E,U,W=null,z=null,H=0,lt=0){let bt,ct,gt,Ct,Ut,Yt,Et,Wt,_e;const le=E.isCompressedTexture?E.mipmaps[lt]:E.image;if(W!==null)bt=W.max.x-W.min.x,ct=W.max.y-W.min.y,gt=W.isBox3?W.max.z-W.min.z:1,Ct=W.min.x,Ut=W.min.y,Yt=W.isBox3?W.min.z:0;else{const Jt=Math.pow(2,-H);bt=Math.floor(E.width*Jt),ct=Math.floor(E.height*Jt),E.isDataArrayTexture?gt=le.depth:E.isData3DTexture?gt=Math.floor(le.depth*Jt):gt=1,Ct=0,Ut=0,Yt=0}z!==null?(Et=z.x,Wt=z.y,_e=z.z):(Et=0,Wt=0,_e=0);const ae=nt.convert(U.format),Ie=nt.convert(U.type);let wt;U.isData3DTexture?(Ot.setTexture3D(U,0),wt=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Ot.setTexture2DArray(U,0),wt=F.TEXTURE_2D_ARRAY):(Ot.setTexture2D(U,0),wt=F.TEXTURE_2D),at.activeTexture(F.TEXTURE0),at.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),at.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),at.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);const Ge=at.getParameter(F.UNPACK_ROW_LENGTH),ee=at.getParameter(F.UNPACK_IMAGE_HEIGHT),en=at.getParameter(F.UNPACK_SKIP_PIXELS),Ne=at.getParameter(F.UNPACK_SKIP_ROWS),As=at.getParameter(F.UNPACK_SKIP_IMAGES);at.pixelStorei(F.UNPACK_ROW_LENGTH,le.width),at.pixelStorei(F.UNPACK_IMAGE_HEIGHT,le.height),at.pixelStorei(F.UNPACK_SKIP_PIXELS,Ct),at.pixelStorei(F.UNPACK_SKIP_ROWS,Ut),at.pixelStorei(F.UNPACK_SKIP_IMAGES,Yt);const Xi=E.isDataArrayTexture||E.isData3DTexture,nn=U.isDataArrayTexture||U.isData3DTexture;if(E.isDepthTexture){const Jt=It.get(E),Ae=It.get(U),fi=It.get(Jt.__renderTarget),ce=It.get(Ae.__renderTarget);at.bindFramebuffer(F.READ_FRAMEBUFFER,fi.__webglFramebuffer),at.bindFramebuffer(F.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let we=0;we<gt;we++)Xi&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,It.get(E).__webglTexture,H,Yt+we),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,It.get(U).__webglTexture,lt,_e+we)),F.blitFramebuffer(Ct,Ut,Ct+bt,Ut+ct,Et,Wt,Et+bt,Wt+ct,F.DEPTH_BUFFER_BIT,F.NEAREST);at.bindFramebuffer(F.READ_FRAMEBUFFER,null),at.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(H!==0||E.isRenderTargetTexture||It.has(E)){const Jt=It.get(E),Ae=It.get(U);at.bindFramebuffer(F.READ_FRAMEBUFFER,O),at.bindFramebuffer(F.DRAW_FRAMEBUFFER,G);for(let fi=0;fi<gt;fi++)Xi?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Jt.__webglTexture,H,Yt+fi):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Jt.__webglTexture,H),nn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ae.__webglTexture,lt,_e+fi):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ae.__webglTexture,lt),H!==0?F.blitFramebuffer(Ct,Ut,Ct+bt,Ut+ct,Et,Wt,Et+bt,Wt+ct,F.COLOR_BUFFER_BIT,F.NEAREST):nn?F.copyTexSubImage3D(wt,lt,Et,Wt,_e+fi,Ct,Ut,bt,ct):F.copyTexSubImage2D(wt,lt,Et,Wt,Ct,Ut,bt,ct);at.bindFramebuffer(F.READ_FRAMEBUFFER,null),at.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else nn?E.isDataTexture||E.isData3DTexture?F.texSubImage3D(wt,lt,Et,Wt,_e,bt,ct,gt,ae,Ie,le.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(wt,lt,Et,Wt,_e,le.width,le.height,gt,ae,le.data):F.texSubImage3D(wt,lt,Et,Wt,_e,bt,ct,gt,ae,Ie,le):E.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,lt,Et,Wt,bt,ct,ae,Ie,le.data):E.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,lt,Et,Wt,le.width,le.height,ae,le.data):F.texSubImage2D(F.TEXTURE_2D,lt,Et,Wt,bt,ct,ae,Ie,le);at.pixelStorei(F.UNPACK_ROW_LENGTH,Ge),at.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ee),at.pixelStorei(F.UNPACK_SKIP_PIXELS,en),at.pixelStorei(F.UNPACK_SKIP_ROWS,Ne),at.pixelStorei(F.UNPACK_SKIP_IMAGES,As),lt===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&F.generateMipmap(wt),at.unbindTexture()},this.initRenderTarget=function(E){It.get(E).__webglFramebuffer===void 0&&Ot.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ot.setTextureCube(E,0):E.isData3DTexture?Ot.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ot.setTexture2DArray(E,0):Ot.setTexture2D(E,0),at.unbindTexture()},this.resetState=function(){Y=0,B=0,Q=null,at.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=$t._getDrawingBufferColorSpace(t),e.unpackColorSpace=$t._getUnpackColorSpace()}}const xr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Qn{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const J0=new Ho(-1,1,1,-1,0,1);class Q0 extends me{constructor(){super(),this.setAttribute("position",new jt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new jt([0,2,0,0,2,0],2))}}const j0=new Q0;class Xo{constructor(t){this._mesh=new V(j0,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,J0)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class tg extends Qn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof ke?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=bs.clone(t.uniforms),this.material=new ke({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Xo(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Sc extends Qn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const n=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),r.buffers.stencil.setFunc(n.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(n.EQUAL,1,4294967295),r.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),r.buffers.stencil.setLocked(!0)}}class eg extends Qn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class ig{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new vt);this._width=i.width,this._height=i.height,e=new $e(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ye}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new tg(xr),this.copyPass.material.blending=un,this.timer=new Ku}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let n=0,r=this.passes.length;n<r;n++){const a=this.passes[n];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),a.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Sc!==void 0&&(a instanceof Sc?i=!0:a instanceof eg&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new vt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class ng extends Qn{constructor(t,e,i=null,n=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new xt}render(t,e,i){const n=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=n}}const sg={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new xt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Yn extends Qn{constructor(t,e=1,i,n){super(),this.strength=e,this.radius=i,this.threshold=n,this.resolution=t!==void 0?new vt(t.x,t.y):new vt(256,256),this.clearColor=new xt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new $e(r,a,{type:Ye,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new $e(r,a,{type:Ye,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const h=new $e(r,a,{type:Ye,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+u,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),r=Math.round(r/2),a=Math.round(a/2)}const o=sg;this.highPassUniforms=bs.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ke({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new vt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=bs.clone(xr.uniforms),this.blendMaterial=new ke({uniforms:this.copyUniforms,vertexShader:xr.vertexShader,fragmentShader:xr.fragmentShader,premultipliedAlpha:!0,blending:Ji,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new xt,this._oldClearAlpha=1,this._basic=new Zt,this._fsQuad=new Xo(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),n=Math.round(e/2);this.renderTargetBright.setSize(i,n);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,n),this.renderTargetsVertical[r].setSize(i,n),this.separableBlurMaterials[r].uniforms.invSize.value=new vt(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(t,e,i,n,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Yn.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Yn.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){const e=[],i=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(i*i))/i);const n=[],r=[];for(let a=1;a<t;a+=2){const o=e[a],l=a+1<t?e[a+1]:0,c=o+l;n.push((a*o+(a+1)*l)/c),r.push(c)}return new ke({defines:{KERNEL_PAIRS:n.length},uniforms:{colorTexture:{value:null},invSize:{value:new vt(.5,.5)},direction:{value:new vt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:n},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new ke({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}Yn.BlurDirectionX=new vt(1,0);Yn.BlurDirectionY=new vt(0,1);const or={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class rg extends Qn{constructor(){super(),this.isOutputPass=!0,this.uniforms=bs.clone(or.uniforms),this.material=new ch({name:or.name,uniforms:this.uniforms,vertexShader:or.vertexShader,fragmentShader:or.fragmentShader}),this._fsQuad=new Xo(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},$t.getTransfer(this._outputColorSpace)===ne&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===yo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===bo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===wo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ur?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===To?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ao?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Eo&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const oe={TERRAIN_SIZE:260,PLAYABLE_RADIUS:108,MASK_RES:256,MESH_SEGMENTS:148,BASE_Y:2,BASE_PAD_POS:{x:0,z:-4},BASE_DEPOSIT_RADIUS:5.8,FIELD_DEPOSIT_RADIUS:4.8,WATER_MIN_LEVEL:-7.5,WATER_MAX_LEVEL:-.85,BASE_CREDIT_PER_KG:1.65,MARS_GRAVITY:9.2},lr=[{id:1,min:0,max:20,name:"Toksik Kabuk Temizliği",short:"Faz 1 · Kabuk Temizliği",desc:"Perklorat yüklü kızıl regolit temizleniyor, koyu bazalt alt toprak açığa çıkıyor.",accent:"#d96b38"},{id:2,min:20,max:45,name:"Yosun ve İlk Bitki Örtüsü",short:"Faz 2 · Biyo-Örtü",desc:"Siyanobakteri ve dayanıklı tundra yosunları temizlenmiş alanlara yayılıyor.",accent:"#78aa55"},{id:3,min:45,max:70,name:"Sıvı Su ve Göller",short:"Faz 3 · Sıvı Su",desc:"Sıcaklık 0°C üstüne çıktı. Belva, Hellas ve Neretva havzaları suyla doluyor!",accent:"#3d99d4"},{id:4,min:70,max:100,name:"Yaşanabilir Mavi Mars",short:"Faz 4 · Mavi Mars",desc:"Oksijen ve atmosfer basıncı Dünya seviyesine ulaşıyor. Ormanlar ve mavi gökyüzü doğuyor!",accent:"#3ca8e6"}],Ai=[{id:"brush",key:"1",name:"El Fırçası",short:"Fırça",cost:0,radius:1.85,power:.62,bioBoost:.04,collectMult:1,color:"#d96b38",desc:"Bütçe sadece buna yetti. Yavaş ama hassas temizlik."},{id:"broom",key:"2",name:"Karbon Mars Süpürgesi",short:"Süpürge",cost:140,radius:3.1,power:1.05,bioBoost:.14,collectMult:1.15,color:"#e59a47",desc:"Geniş karbon fiber kıllarla hızlı toz ve perklorat temizliği."},{id:"vacuum",key:"3",name:"Perchlorate Vakumu Mk.I",short:"Vakum",cost:420,radius:4.5,power:1.75,bioBoost:.3,collectMult:1.35,color:"#5eb0c7",desc:"Motorlu siklon emişi ve temel nemlendirme enjektörü."},{id:"plasma",key:"4",name:"Biyo-Plazma Püskürtücü",short:"Biyo-Plazma",cost:1150,radius:6.3,power:2.75,bioBoost:.85,collectMult:1.6,color:"#5ec97a",desc:"Regoliti anında nötralize eder ve yeşil biyo-örtü filizlendirir."},{id:"laser",key:"5",name:"Termal Terra-Lazer",short:"Terra-Lazer",cost:2800,radius:8.9,power:4.35,bioBoost:1,collectMult:2,color:"#54b9ff",desc:"Geniş alanları saniyeler içinde arındıran yörünge kalibreli ışın."}],ms=[{id:"tank",name:"Regolit Tankı Kapasitesi",desc:"Sırt tankında taşınabilen maksimum toz miktarını artırır.",unit:"kg",values:[50,120,260,550,1200,2500],costs:[0,95,280,720,1650,3400]},{id:"speed",name:"Exo-Kıyafet ve Jetpack",desc:"Yürüme hızı, koşu ve Mars 0.38g jetpack itiş gücünü geliştirir.",unit:"sv.",values:[1,2,3,4,5],costs:[0,120,360,880,1900]},{id:"value",name:"Sabatier İşleme Verimi",desc:"Teslim edilen her kilogram regolit için kazanılan ₡ çarpanı.",unit:"×",values:[1,1.4,1.9,2.5,3.2],costs:[0,150,420,1020,2300]},{id:"range",name:"Alet Menzili ve Gücü",desc:"Tüm el aletlerinin fırça yarıçapını ve temizleme gücünü büyütür.",unit:"%",values:[100,118,138,162,190],costs:[0,160,460,1100,2450]}],qo=[{id:"miniRover",name:"Keşif Süpürücü Rover",cost:750,sweepWidth:5.8,tankCap:550,maxSpeed:18,bioBoost:.38,power:2.2,spawnPos:{x:13,z:-2},desc:"4 tekerlekli döner fırçalı çevik keşif aracı. (Bin/İn: F)"},{id:"heavyCrawler",name:"Ares Ağır Terra-Crawler",cost:3200,sweepWidth:10.6,tankCap:2200,maxSpeed:15,bioBoost:.92,power:3.6,spawnPos:{x:13,z:6.8},desc:"6 tekerlekli dev çift kanatlı vakum ve tohumlama platformu."}],Yo=[{id:"marsBot",name:"Mars-Bot Mk.I",baseCost:550,costScale:1.35,maxCount:10,sweepRadius:3.3,tankCap:120,speed:8.6,power:1.4,bioBoost:.25,desc:"Yüzeyde otonom gezerek toz süpüren ve depoya boşaltan 6 tekerli robot."},{id:"aeroDrone",name:"Aero-Drone Mk.II",baseCost:1350,costScale:1.4,maxCount:8,sweepRadius:4.9,tankCap:220,speed:15.8,power:2.1,bioBoost:.65,desc:"Krater ve yamaçların üzerinden uçan lazer destekli otonom dron."}],wh=[{id:"fieldDepot",name:"Mobil Saha Deposu",baseCost:450,costScale:1.4,maxCount:6,terraBonus:0,desc:"Bulunduğunuz noktaya kurulur. Uzak sektörlerde anında teslimat ve hızlı seyahat sağlar.",placeable:!0},{id:"ghgHeater",name:"Sera Gazı Isıtıcısı",baseCost:700,costScale:1.5,maxCount:4,terraBonus:4.5,desc:"Atmosferi ısıtarak +4.5% dünyalaştırma ve buzul erimesi sağlar."},{id:"iceDrill",name:"Kutup Buzul Sondajı",baseCost:1050,costScale:1.5,maxCount:4,terraBonus:5,desc:"Yeraltı buzunu buharlaştırır; +5.0% dünyalaştırma ve daha hızlı su dolumu."},{id:"bioDome",name:"Oksijen Biyo-Kubbesi",baseCost:1550,costScale:1.5,maxCount:4,terraBonus:6,desc:"O₂ üretir (+6.0% dünyalaştırma) ve bitki örtüsü büyüme hızını artırır."}],ag={ghgHeater:[{x:-21,z:-15},{x:-27,z:-7},{x:24,z:-17},{x:28,z:-6}],iceDrill:[{x:-34,z:10},{x:-46,z:-4},{x:-53,z:14},{x:-42,z:-22}],bioDome:[{x:1,z:-24},{x:-16,z:-26},{x:18,z:-25},{x:0,z:22}]},ki=[{id:"jezero",name:"İniş Platosu (Jezero Üssü)",short:"Jezero Üssü",creditMult:1,color:"#d97a45",center:{x:0,z:0}},{id:"belva",name:"Belva Krateri",short:"Belva Krateri",creditMult:1.15,color:"#c95c39",center:{x:44,z:38}},{id:"neretva",name:"Neretva Kanyonu",short:"Neretva Kanyonu",creditMult:1.25,color:"#b8764f",center:{x:0,z:-65}},{id:"polar",name:"Buzul Sırtı",short:"Buzul Sırtı",creditMult:1.3,color:"#8aa4b8",center:{x:-64,z:-8}},{id:"syrtis",name:"Syrtis Lav Düzlüğü",short:"Syrtis Düzlüğü",creditMult:1.45,color:"#9c5f48",center:{x:66,z:-22}},{id:"hellas",name:"Hellas Büyük Havzası",short:"Hellas Havzası",creditMult:1.6,color:"#a8643e",center:{x:-14,z:68}}],Mo=[{id:"first_sweep",title:"İlk Fırça Darbesi",desc:"Mars yüzeyinden ilk 10 kg toksik regoliti temizle.",reward:80,target:10,type:"totalCollected"},{id:"first_deposit",title:"Sabatier Teslimatı",desc:"Sabatier İşleme İstasyonuna ilk teslimatını yap.",reward:110,target:1,type:"depositCount"},{id:"buy_broom",title:"Bütçe Artışı",desc:"Karbon Mars Süpürgesini satın al.",reward:150,target:1,type:"toolLevel"},{id:"first_launch",title:"İlk Yörünge Sevkiyatı",desc:"Sabatier üzerinden kargo roketini doldurup ilk sevkiyatı fırlat.",reward:240,target:1,type:"launchCount"},{id:"terra_10",title:"İlk İz",desc:"Küresel dünyalaştırmayı %10 seviyesine ulaştır.",reward:280,target:10,type:"terraPercent"},{id:"first_geyser",title:"Buzul Patlaması",desc:"Tıkanmış bir yeraltı buzul gayzerini temizleyip aç.",reward:320,target:1,type:"geyserCount"},{id:"first_relic",title:"Kayıp Tarih",desc:"Gömülü eski bir Mars enkazını temizleyip kalıcı güçlendirme al.",reward:420,target:1,type:"relicCount"},{id:"unlock_rover",title:"Tekerlekli Güç",desc:"İlk Keşif Süpürücü Rover aracının kilidini aç.",reward:350,target:1,type:"vehicleCount"},{id:"first_bot",title:"Otonom Yardımcı",desc:"İlk otonom Mars-Bot veya Aero-Drone konuşlandır.",reward:400,target:1,type:"botCount"},{id:"terra_25",title:"Yeşil Ufuk",desc:"Faz 2: Küresel dünyalaştırmayı %25 seviyesine taşı.",reward:600,target:25,type:"terraPercent"},{id:"first_facility",title:"Endüstriyel Ölçek",desc:"İlk büyük dünyalaştırma tesisini inşa et.",reward:650,target:1,type:"facilityCount"},{id:"terra_45",title:"Sıvı Suyun Doğuşu",desc:"Faz 3: Sıcaklığı 0°C üstüne çıkarıp kraterleri suyla doldur (%45).",reward:1100,target:45,type:"terraPercent"},{id:"sector_complete",title:"Sektör Hakimi",desc:"Herhangi bir Mars sektörünü %90 veya üzeri temizle.",reward:1200,target:90,type:"bestSector"},{id:"terra_70",title:"Mavi Gökyüzü",desc:"Faz 4: Yaşanabilir Mavi Mars eşiğine ulaş (%70).",reward:2e3,target:70,type:"terraPercent"},{id:"terra_100",title:"Yeni Dünya",desc:"Mars’ı tamamen dünyalaştır (%100)!",reward:5e3,target:100,type:"terraPercent"}];function Dr(s,t,e){return Math.round(s*Math.pow(t,e))}function Eh(s){return s>=70?lr[3]:s>=45?lr[2]:s>=20?lr[1]:lr[0]}const xi=new Uint8Array(512),og=[[1,1],[-1,1],[1,-1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1]];function lg(s=42073){const t=new Uint8Array(256);for(let i=0;i<256;i++)t[i]=i;let e=s>>>0;for(let i=255;i>0;i--){e=e*1664525+1013904223>>>0;const n=e%(i+1),r=t[i];t[i]=t[n],t[n]=r}for(let i=0;i<512;i++)xi[i]=t[i&255]}lg(42073);function $n(s){let t=s>>>0;return function(){t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Ir(s){return s*s*s*(s*(s*6-15)+10)}function Gn(s,t,e){return s+(t-s)*e}function cr(s,t,e){const i=og[s&7];return i[0]*t+i[1]*e}function Th(s,t){const e=Math.floor(s),i=Math.floor(t),n=e&255,r=i&255,a=s-e,o=t-i,l=Ir(a),c=Ir(o),u=xi[xi[n]+r],d=xi[xi[n]+r+1],h=xi[xi[n+1]+r],p=xi[xi[n+1]+r+1],_=Gn(cr(u,a,o),cr(h,a-1,o),l),y=Gn(cr(d,a,o-1),cr(p,a-1,o-1),l);return Gn(_,y,c)}function ba(s,t,e=4,i=2.02,n=.5){let r=0,a=.5,o=1,l=0;for(let c=0;c<e;c++)r+=a*Th(s*o,t*o),l+=a,o*=i,a*=n;return r/l}function yc(s,t,e=4,i=2.1,n=.5){let r=0,a=.5,o=1,l=0;for(let c=0;c<e;c++){const u=1-Math.abs(Th(s*o,t*o));r+=a*u*u,l+=a,o*=i,a*=n}return r/l}function cg(s,t,e){const i=Math.floor(s),n=Math.floor(t),r=s-i,a=t-n,o=Ir(r),l=Ir(a),c=(i%e+e)%e,u=(n%e+e)%e,d=(c+1)%e,h=(u+1)%e,p=(S,A)=>xi[xi[S&255]+(A&255)&255]/255,_=p(c,u),y=p(d,u),g=p(c,h),m=p(d,h);return Gn(Gn(_,y,o),Gn(g,m,o),l)}function Oe(s,t,e,i=4){let n=0,r=.5,a=e,o=0;for(let l=0;l<i;l++)n+=r*cg(s*a,t*a,a),o+=r,a*=2,r*=.5;return n/o}function We(s,t,e){const i=Math.max(0,Math.min(1,(e-s)/(t-s)));return i*i*(3-2*i)}function te(s,t,e){return Math.max(t,Math.min(e,s))}function cn(s,t,e=!0,i=!0){const n=document.createElement("canvas");n.width=s,n.height=s;const r=n.getContext("2d");t(r,s);const a=new rh(n);return a.wrapS=i?mn:ei,a.wrapT=i?mn:ei,a.anisotropy=8,a.colorSpace=e?je:Ri,a.needsUpdate=!0,a}function us(s,t){const e=new Float32Array(s*s);for(let i=0;i<s;i++)for(let n=0;n<s;n++)e[i*s+n]=t(n/s,i/s);return e}function ds(s,t,e=3.4){const i=document.createElement("canvas");i.width=t,i.height=t;const n=i.getContext("2d"),r=n.createImageData(t,t),a=r.data;for(let l=0;l<t;l++){const c=(l-1+t)%t,u=(l+1)%t;for(let d=0;d<t;d++){const h=(d-1+t)%t,p=(d+1)%t,_=(s[l*t+p]-s[l*t+h])*e,y=(s[u*t+d]-s[c*t+d])*e,g=-_,m=-y,S=1,A=1/Math.sqrt(g*g+m*m+S*S),x=(l*t+d)*4;a[x]=Math.round((g*A*.5+.5)*255),a[x+1]=Math.round((m*A*.5+.5)*255),a[x+2]=Math.round((S*A*.5+.5)*255),a[x+3]=255}}n.putImageData(r,0,0);const o=new rh(i);return o.wrapS=mn,o.wrapT=mn,o.anisotropy=8,o.colorSpace=Ri,o.needsUpdate=!0,o}function hg(){const t=$n(99123),e=us(512,(x,v)=>{const b=Oe(x,v,4,3)*3.1,f=Math.pow(Math.sin((x*9+v*2.5)*Math.PI*2+b)*.5+.5,1.35)*.42,M=Math.sin((x*18-v*4)*Math.PI*2+b*1.4)*.08,C=Oe(x,v,6,4)*.45,T=Oe(x,v,32,2)*.28;return f+M+C+T}),i=cn(512,(x,v)=>{const b=x.createImageData(v,v);for(let f=0;f<v;f++)for(let M=0;M<v;M++){const C=e[f*v+M],T=Oe(M/v,f/v,16,3),P=Oe(M/v,f/v,4,2),N=te(152+C*72-T*34+P*22,68,232),D=te(82+C*46-T*24+P*10,38,152),O=te(50+C*26-T*15,22,98),G=(f*v+M)*4;b.data[G]=N,b.data[G+1]=D,b.data[G+2]=O,b.data[G+3]=255}x.putImageData(b,0,0);for(let f=0;f<2400;f++){const M=t()*v,C=t()*v,T=.6+t()*2.4;x.fillStyle=t()>.32?`rgba(62, 34, 24, ${.24+t()*.42})`:`rgba(228, 150, 96, ${.2+t()*.28})`,x.beginPath(),x.arc(M,C,T,0,Math.PI*2),x.fill()}},!0),n=ds(e,512,4.8),r=us(512,(x,v)=>{const b=Oe(x,v,10,4)*.65,f=Oe(x,v,36,3)*.4,M=Math.abs(Oe(x+.3,v+.7,14,2)-.5)<.03?-.18:0;return b+f+M}),a=cn(512,(x,v)=>{const b=x.createImageData(v,v);for(let f=0;f<v;f++)for(let M=0;M<v;M++){const C=r[f*v+M],T=Oe(M/v,f/v,12,3),P=te(46+C*42+(T-.5)*20,22,104),N=te(40+C*36+(T-.5)*16,20,90),D=te(36+C*28+(T-.5)*12,18,78),O=(f*v+M)*4;b.data[O]=P,b.data[O+1]=N,b.data[O+2]=D,b.data[O+3]=255}x.putImageData(b,0,0);for(let f=0;f<1200;f++){const M=t()*v,C=t()*v;x.fillStyle=t()>.45?"rgba(24,20,18,0.34)":"rgba(98,84,72,0.24)",x.beginPath(),x.arc(M,C,.8+t()*2.1,0,Math.PI*2),x.fill()}},!0),o=ds(r,512,4.2),l=us(512,(x,v)=>Oe(x,v,10,4)*.55+Oe(x,v,32,3)*.45),c=cn(512,(x,v)=>{const b=x.createImageData(v,v);for(let f=0;f<v;f++)for(let M=0;M<v;M++){const C=l[f*v+M],T=Oe(M/v,f/v,5,3),P=te(50+T*44+(C-.5)*34,30,126),N=te(88+T*54+(C-.5)*38,56,162),D=te(38+T*20+(C-.5)*18,22,80),O=(f*v+M)*4;b.data[O]=P,b.data[O+1]=N,b.data[O+2]=D,b.data[O+3]=255}x.putImageData(b,0,0);for(let f=0;f<4200;f++){const M=t()*v,C=t()*v,T=2.5+t()*6.5,P=t()*Math.PI*2;x.strokeStyle=t()>.38?`rgba(${64+Math.floor(t()*38)}, ${114+Math.floor(t()*48)}, ${42+Math.floor(t()*24)}, 0.42)`:"rgba(128, 146, 68, 0.30)",x.lineWidth=.8+t()*.9,x.beginPath(),x.moveTo(M,C),x.lineTo(M+Math.cos(P)*T,C+Math.sin(P)*T),x.stroke()}},!0),u=ds(l,512,3.6),d=us(512,(x,v)=>{const b=Oe(x,v,6,3)*1.5,f=Math.sin((v*14+b)*Math.PI*2)*.45+.5,M=Oe(x,v,14,4)*.45,C=Math.abs(Math.sin((x*6+v*2+b*.5)*Math.PI))<.08?-.22:0;return f+M+C}),h=cn(512,(x,v)=>{const b=x.createImageData(v,v);for(let f=0;f<v;f++){const M=f/v,C=Math.sin(M*Math.PI*16)*.5+.5;for(let T=0;T<v;T++){const P=d[f*v+T],N=Oe(T/v,M,8,3),D=P*.65+C*.2+N*.15,O=te(82+D*74+(N-.5)*32,46,192),G=te(48+D*44+(N-.5)*20,28,124),Y=te(36+D*28+(N-.5)*16,22,92),B=(f*v+T)*4;b.data[B]=O,b.data[B+1]=G,b.data[B+2]=Y,b.data[B+3]=255}}x.putImageData(b,0,0)},!0),p=ds(d,512,5.2),_=256,y=us(_,(x,v)=>{const b=x*2%1,f=v*2%1,M=b<.03||b>.97||f<.03||f>.97?-.45:0,C=Oe(x,v*.25,16,2)*.12;return .5+M+C}),g=cn(_,(x,v)=>{x.fillStyle="#d4dbe2",x.fillRect(0,0,v,v);for(let f=0;f<v;f+=2){const M=205+Math.floor((t()-.5)*18);x.fillStyle=`rgba(${M},${M+4},${M+8},0.22)`,x.fillRect(0,f,v,2)}x.strokeStyle="rgba(42, 50, 62, 0.55)",x.lineWidth=3,x.strokeRect(2,2,v/2-4,v/2-4),x.strokeRect(v/2+2,2,v/2-4,v/2-4),x.strokeRect(2,v/2+2,v/2-4,v/2-4),x.strokeRect(v/2+2,v/2+2,v/2-4,v/2-4),x.fillStyle="rgba(55, 64, 78, 0.65)",[0,v/2].forEach(f=>{[0,v/2].forEach(M=>{for(let C=14;C<v/2-8;C+=26)x.beginPath(),x.arc(f+C,M+11,2.2,0,Math.PI*2),x.fill(),x.beginPath(),x.arc(f+C,M+v/2-11,2.2,0,Math.PI*2),x.fill()})});const b=x.createLinearGradient(0,v*.65,0,v);b.addColorStop(0,"rgba(176, 98, 60, 0)"),b.addColorStop(1,"rgba(176, 98, 60, 0.16)"),x.fillStyle=b,x.fillRect(0,v*.65,v,v*.35)},!0),m=ds(y,_,3),S=cn(256,(x,v)=>{x.fillStyle="#0c1a33",x.fillRect(0,0,v,v);const b=4,f=8,M=v/b,C=v/f;for(let T=0;T<f;T++)for(let P=0;P<b;P++)x.fillStyle=(T+P)%2===0?"#142f59":"#0f2547",x.fillRect(P*M+2,T*C+2,M-4,C-4),x.fillStyle="rgba(185,215,250,0.26)",x.fillRect(P*M+M*.33,T*C+2,1.5,C-4),x.fillRect(P*M+M*.66,T*C+2,1.5,C-4);x.strokeStyle="#a8bed4",x.lineWidth=4,x.strokeRect(0,0,v,v)},!0),A=cn(128,(x,v)=>{const b=x.createRadialGradient(v/2,v/2,0,v/2,v/2,v/2);b.addColorStop(0,"rgba(255,255,255,1.0)"),b.addColorStop(.28,"rgba(255,255,255,0.72)"),b.addColorStop(.62,"rgba(255,255,255,0.22)"),b.addColorStop(1,"rgba(255,255,255,0.0)"),x.fillStyle=b,x.fillRect(0,0,v,v)},!0,!1);return{marsAlbedo:i,marsNormal:n,soilAlbedo:a,soilNormal:o,grassAlbedo:c,grassNormal:u,rockAlbedo:h,rockNormal:p,metalPanelAlbedo:g,metalPanelNormal:m,solarTex:S,softParticleTex:A}}const{TERRAIN_SIZE:li,PLAYABLE_RADIUS:_s,MASK_RES:ye,MESH_SEGMENTS:bc,BASE_Y:ug}=oe,Ui=li*.5,wc=[{x:44,z:38,r:28,depth:6.2,rim:2.8},{x:-14,z:68,r:34,depth:6.8,rim:3.1},{x:66,z:-22,r:16,depth:2.8,rim:1.4},{x:-42,z:-48,r:14,depth:3,rim:1.3},{x:26,z:-56,r:11,depth:2.2,rim:.9}];function ie(s,t){const e=Math.hypot(s,t);let i=ba(s*.017+3.1,t*.017-1.7,4)*5.2-.8;i+=ba(s*.052,t*.052+7.2,3)*.95;const n=s*.11+t*.045+ba(s*.03,t*.03,2)*3,r=Math.pow(Math.sin(n)*.5+.5,1.8)*.65;i+=r*We(14,28,e);for(let h=0;h<wc.length;h++){const p=wc[h],y=Math.hypot(s-p.x,t-p.z)/p.r;if(y<1.6)if(y<1){const g=Math.pow(y,2.25)-1,m=We(.62,1,y)*p.rim;i+=g*p.depth+m}else{const g=1-We(1,1.6,y);i+=g*p.rim}}const a=Math.sin(t*.065)*10,o=Math.abs(s-a),l=We(-22,-44,t)*(1-We(-94,-108,t)),c=1-We(5.5,22,o);i-=c*l*4.8;const u=Math.hypot((s+68)*.9,(t+8)*.68),d=1-We(16,44,u);if(i+=d*(6+yc(s*.04,t*.04,3)*3.4),e<24){const h=1-We(14,24,e);i=i*(1-h)+ug*h}if(e>_s-6){const h=We(_s-6,Ui-2,e),p=yc(s*.024+1.2,t*.024-.8,4),_=Math.min(1,h*1.4);i+=h*h*(22+p*24)+_*2.5}return i}function Hr(s,t,e=new I){const n=ie(s-.45,t),r=ie(s+.45,t),a=ie(s,t-.45),o=ie(s,t+.45);return e.set(n-r,2*.45,a-o).normalize()}function xs(s,t){return Math.hypot(s,t)<34?"jezero":t<-28&&Math.abs(s)<42?"neretva":s<-30&&t<36?"polar":s>22&&t>8?"belva":s>24&&t<=8?"syrtis":"hellas"}function wa(s){return ki.find(t=>t.id===s)||ki[0]}class dg{constructor(t){this.textures=t,this.size=li,this.maskRes=ye,this.maskData=new Uint8Array(ye*ye*4),this.maskTexture=new Bo(this.maskData,ye,ye,vi,qe),this.maskTexture.magFilter=Be,this.maskTexture.minFilter=Be,this.maskTexture.wrapS=ei,this.maskTexture.wrapT=ei,this.maskTexture.generateMipmaps=!1,this.playableCells=new Uint8Array(ye*ye),this.maskHeights=new Float32Array(ye*ye),this.cellSector=new Uint8Array(ye*ye),this.sectorTotals=new Float64Array(ki.length),this.sectorCleaned=new Float64Array(ki.length),this.totalPlayable=0,this.totalCleaned=0,this.gridDim=16,this.coarseDirty=new Float32Array(this.gridDim*this.gridDim),this.coarseTotal=new Float32Array(this.gridDim*this.gridDim),this.bioRow=0,this.uniforms={uMaskTex:{value:this.maskTexture},uMaskStep:{value:1/ye},uMarsTex:{value:t.marsAlbedo},uMarsNormal:{value:t.marsNormal},uSoilTex:{value:t.soilAlbedo},uSoilNormal:{value:t.soilNormal},uGrassTex:{value:t.grassAlbedo},uGrassNormal:{value:t.grassNormal},uRockTex:{value:t.rockAlbedo},uRockNormal:{value:t.rockNormal},uTerrainSize:{value:li},uTerraProgress:{value:0},uWaterLevel:{value:oe.WATER_MIN_LEVEL},uTempNorm:{value:0},uBrushPos:{value:new I(0,2,0)},uBrushRadius:{value:1.85},uBrushActive:{value:0},uBrushColor:{value:new xt("#ff9d5c")},uScanOrigin:{value:new I(0,2,0)},uScanRadius:{value:0},uScanAlpha:{value:0},uTime:{value:0}},this._initMaskAndStats(),this.mesh=this._buildMesh()}_initMaskAndStats(){const t=ye,e=li/t,i=new I,n={};ki.forEach((r,a)=>{n[r.id]=a});for(let r=0;r<t;r++){const a=-Ui+(r+.5)*e,o=Math.floor(r/t*this.gridDim);for(let l=0;l<t;l++){const c=-Ui+(l+.5)*e,u=Math.floor(l/t*this.gridDim),d=r*t+l,h=d*4,p=Math.hypot(c,a);this.maskHeights[d]=ie(c,a),Hr(c,a,i);const _=1-i.y,y=xs(c,a),g=n[y];this.cellSector[d]=g;const m=Math.hypot(c+10,a+9)<6.4,S=Math.hypot(c,a+10)<4.5,A=c>-18.5&&c<-9.5&&a>.5&&a<7.5,x=c>9&&c<17&&a>-9&&a<-1,v=Math.hypot(c-10.5,a+13.5)<4.2,b=S,f=m||A||x||v,M=p<=_s&&_<.44&&!f?1:0;this.playableCells[d]=M;const C=b?255:0;if(this.maskData[h]=C,this.maskData[h+1]=0,this.maskData[h+2]=0,this.maskData[h+3]=255,M){this.sectorTotals[g]+=1,this.totalPlayable+=1;const T=C/255;this.sectorCleaned[g]+=T,this.totalCleaned+=T;const P=o*this.gridDim+u;this.coarseTotal[P]+=1,this.coarseDirty[P]+=1-T}}}this.maskTexture.needsUpdate=!0}_buildMesh(){const t=new Kn(li,li,bc,bc);t.rotateX(-Math.PI/2);const e=t.attributes.position;for(let r=0;r<e.count;r++){const a=e.getX(r),o=e.getZ(r);e.setY(r,ie(a,o))}t.computeVertexNormals();const i=new Rt({color:16777215,roughness:.9,metalness:.04});i.onBeforeCompile=r=>{Object.assign(r.uniforms,this.uniforms),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
           varying vec3 vWorldPos;
           varying vec3 vWorldNormal;`).replace("#include <project_vertex>",`#include <project_vertex>
           vec4 customWp = modelMatrix * vec4(transformed, 1.0);
           vWorldPos = customWp.xyz;
           vWorldNormal = normalize(mat3(modelMatrix) * objectNormal);`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
           uniform sampler2D uMaskTex;
           uniform float uMaskStep;
           uniform sampler2D uMarsTex;
           uniform sampler2D uMarsNormal;
           uniform sampler2D uSoilTex;
           uniform sampler2D uSoilNormal;
           uniform sampler2D uGrassTex;
           uniform sampler2D uGrassNormal;
           uniform sampler2D uRockTex;
           uniform sampler2D uRockNormal;
           uniform float uTerrainSize;
           uniform float uTerraProgress;
           uniform float uWaterLevel;
           uniform float uTempNorm;
           uniform vec3 uBrushPos;
           uniform float uBrushRadius;
           uniform float uBrushActive;
           uniform vec3 uBrushColor;
           uniform vec3 uScanOrigin;
           uniform float uScanRadius;
           uniform float uScanAlpha;
           uniform float uTime;
           varying vec3 vWorldPos;
           varying vec3 vWorldNormal;`).replace("#include <map_fragment>",`#include <map_fragment>
           vec2 mUv = (vWorldPos.xz / uTerrainSize) + 0.5;
           vec4 mask = texture2D(uMaskTex, clamp(mUv, 0.002, 0.998));
           float clean = mask.r;
           float veg = mask.g;

           vec2 uvA = vWorldPos.xz * 0.092;
           vec2 uvB = vWorldPos.xz * 0.025 + vec2(0.37, 0.61);

           vec3 marsCol = mix(texture2D(uMarsTex, uvA).rgb, texture2D(uMarsTex, uvB).rgb, 0.34);
           float macroVar = sin(vWorldPos.x * 0.032) * cos(vWorldPos.z * 0.028) * 0.12;
           marsCol *= (1.0 + macroVar);

           vec3 soilCol = mix(texture2D(uSoilTex, uvA * 1.15).rgb, texture2D(uSoilTex, uvB).rgb, 0.34);
           vec3 grassCol = mix(texture2D(uGrassTex, uvA * 1.35).rgb, texture2D(uGrassTex, uvB * 1.18).rgb, 0.42);
           grassCol = mix(grassCol * vec3(0.84, 0.90, 0.72), grassCol * vec3(0.95, 1.06, 0.88), uTerraProgress);

           vec2 rockUv = vec2((vWorldPos.x + vWorldPos.z) * 0.045, vWorldPos.y * 0.16);
           vec3 rockCol = texture2D(uRockTex, rockUv).rgb;

           float bioMask = clean * smoothstep(0.05, 0.85, max(veg, uTerraProgress * 0.88));
           float aboveWater = smoothstep(uWaterLevel - 0.15, uWaterLevel + 0.65, vWorldPos.y);
           bioMask *= aboveWater;

           // Subtle physical dust-rim highlight & crevice shadow right at the clean/dirty edge!
           float cL = texture2D(uMaskTex, clamp(mUv - vec2(uMaskStep, 0.0), 0.002, 0.998)).r;
           float cR = texture2D(uMaskTex, clamp(mUv + vec2(uMaskStep, 0.0), 0.002, 0.998)).r;
           float cD = texture2D(uMaskTex, clamp(mUv - vec2(0.0, uMaskStep), 0.002, 0.998)).r;
           float cU = texture2D(uMaskTex, clamp(mUv + vec2(0.0, uMaskStep), 0.002, 0.998)).r;
           float edgeGrad = length(vec2(cR - cL, cU - cD));

           vec3 groundCol = mix(marsCol, soilCol, smoothstep(0.08, 0.72, clean));
           // Crevice darkening inside newly carved dust edges
           groundCol *= (1.0 - smoothstep(0.10, 0.55, edgeGrad) * 0.28);

           float cyano = clean * smoothstep(0.3, 0.9, clean) * (1.0 - bioMask) * aboveWater * (0.30 + uTerraProgress * 0.35);
           groundCol = mix(groundCol, vec3(0.18, 0.29, 0.17), cyano);
           groundCol = mix(groundCol, grassCol, bioMask * 0.94);

           // Cavity AO darkening deep in crater bowls & canyon troughs
           float basinAO = smoothstep(-5.8, 2.2, vWorldPos.y);
           groundCol *= (0.76 + 0.24 * basinAO);

           // Wet shoreline darkening & muddy seabed
           float wetBand = 1.0 - smoothstep(uWaterLevel - 0.2, uWaterLevel + 0.95, vWorldPos.y);
           vec3 wetSand = mix(vec3(0.24, 0.19, 0.15), vec3(0.14, 0.12, 0.10), uTerraProgress);
           groundCol = mix(groundCol, mix(groundCol * 0.48, wetSand, 0.48), wetBand * smoothstep(-3.0, 1.0, uWaterLevel + 5.0));

           // Polar ridge frost/ice on Buzul Sirti when cold
           float polarRegion = (1.0 - smoothstep(14.0, 42.0, length(vec2(vWorldPos.x + 68.0, vWorldPos.z + 8.0))));
           float iceAmt = polarRegion * smoothstep(3.8, 7.6, vWorldPos.y) * (1.0 - smoothstep(0.32, 0.68, uTempNorm)) * (1.0 - clean * 0.4);
           groundCol = mix(groundCol, vec3(0.84, 0.90, 0.96), clamp(iceAmt, 0.0, 0.78));

           // Slope-based stratified canyon rock cliffs
           float slope = 1.0 - clamp(vWorldNormal.y, 0.0, 1.0);
           float cliffBlend = smoothstep(0.18, 0.44, slope);
           vec3 rockGreened = mix(rockCol, rockCol * vec3(0.75, 0.80, 0.74), uTerraProgress * 0.55);
           groundCol = mix(groundCol, rockGreened, cliffBlend);

           // Playable basin subtle boundary contour marker
           float radDist = length(vWorldPos.xz);
           float boundLine = smoothstep(106.5, 107.5, radDist) * (1.0 - smoothstep(107.5, 109.0, radDist));
           groundCol = mix(groundCol, vec3(0.85, 0.52, 0.32), boundLine * 0.36);

           // Base Deposit Pad integrated glowing ring
           float padD = length(vWorldPos.xz - vec2(0.0, -4.0));
           if (padD < 6.2) {
             float padRing = smoothstep(5.25, 5.5, padD) * (1.0 - smoothstep(5.75, 6.0, padD));
             float padInner = smoothstep(3.5, 3.65, padD) * (1.0 - smoothstep(3.8, 3.95, padD));
             float padPulse = 0.55 + 0.45 * sin(uTime * 3.0);
             groundCol = mix(groundCol, vec3(0.24, 0.88, 0.72), (padRing + padInner * 0.5) * padPulse * 0.8);
           }

           // Scanner pulse wave highlights remaining uncleaned playable ground
           if (uScanAlpha > 0.01) {
             float sd = abs(length(vWorldPos.xz - uScanOrigin.xz) - uScanRadius);
             float ring = (1.0 - smoothstep(0.0, 6.0, sd)) * uScanAlpha;
             float dirtyHL = (1.0 - smoothstep(0.55, 0.9, clean)) * step(radDist, 108.0) * (1.0 - cliffBlend);
             groundCol += vec3(0.18, 0.80, 0.96) * ring * 0.55;
             groundCol += vec3(1.0, 0.60, 0.16) * dirtyHL * uScanAlpha * 0.30 * (1.0 - smoothstep(uScanRadius, uScanRadius + 16.0, length(vWorldPos.xz - uScanOrigin.xz)));
           }

           // Crisp aerospace dual-ring aiming brush reticle with rotating ticks
           if (uBrushActive > 0.5) {
             vec2 rel = vWorldPos.xz - uBrushPos.xz;
             float bd = length(rel);
             float ang = atan(rel.y, rel.x) + uTime * 1.4;
             float ticks = step(0.55, sin(ang * 8.0));
             float edgeWidth = max(0.10, uBrushRadius * 0.048);
             float outerRing = smoothstep(uBrushRadius - edgeWidth, uBrushRadius, bd) * (1.0 - smoothstep(uBrushRadius, uBrushRadius + edgeWidth, bd));
             float innerRing = smoothstep(uBrushRadius * 0.82 - 0.05, uBrushRadius * 0.82, bd) * (1.0 - smoothstep(uBrushRadius * 0.82, uBrushRadius * 0.82 + 0.05, bd)) * ticks;
             float bFill = (1.0 - smoothstep(0.0, uBrushRadius, bd)) * 0.12;
             groundCol = mix(groundCol, uBrushColor, outerRing * 0.92 + innerRing * 0.65 + bFill);
           }

           diffuseColor.rgb = groundCol;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
           // World-space multi-layer PBR normal mapping + physical 3D dust-edge step bevel!
           vec2 nUv = vWorldPos.xz * 0.092;
           vec2 nMaskUv = (vWorldPos.xz / uTerrainSize) + 0.5;
           vec4 nMask = texture2D(uMaskTex, clamp(nMaskUv, 0.002, 0.998));
           float nClean = nMask.r;
           float nVeg = nMask.g * smoothstep(uWaterLevel - 0.15, uWaterLevel + 0.65, vWorldPos.y);
           float nSlope = 1.0 - clamp(vWorldNormal.y, 0.0, 1.0);
           float nCliff = smoothstep(0.18, 0.44, nSlope);

           vec3 marsN = texture2D(uMarsNormal, nUv).xyz * 2.0 - 1.0;
           vec3 soilN = texture2D(uSoilNormal, nUv * 1.15).xyz * 2.0 - 1.0;
           vec3 grassN = texture2D(uGrassNormal, nUv * 1.35).xyz * 2.0 - 1.0;
           vec2 nRockUv = vec2((vWorldPos.x + vWorldPos.z) * 0.045, vWorldPos.y * 0.16);
           vec3 rockN = texture2D(uRockNormal, nRockUv).xyz * 2.0 - 1.0;

           vec3 detailN = mix(marsN, soilN, smoothstep(0.1, 0.72, nClean));
           detailN = mix(detailN, grassN, nClean * smoothstep(0.08, 0.85, max(nVeg, uTerraProgress * 0.85)) * 0.8);
           detailN = mix(detailN, rockN, nCliff);

           // Compute thick Martian dust-edge bevel gradient from mask neighbors
           float eL = texture2D(uMaskTex, clamp(nMaskUv - vec2(uMaskStep * 1.3, 0.0), 0.002, 0.998)).r;
           float eR = texture2D(uMaskTex, clamp(nMaskUv + vec2(uMaskStep * 1.3, 0.0), 0.002, 0.998)).r;
           float eD = texture2D(uMaskTex, clamp(nMaskUv - vec2(0.0, uMaskStep * 1.3), 0.002, 0.998)).r;
           float eU = texture2D(uMaskTex, clamp(nMaskUv + vec2(0.0, uMaskStep * 1.3), 0.002, 0.998)).r;

           vec3 wn = normalize(vWorldNormal);
           // Perturb world normal with tangent-like horizontal detail (strength scaled smoothly)
           float nStrength = mix(0.88, 0.65, uTerraProgress * 0.25);
           wn = normalize(wn + vec3(detailN.x * nStrength + (eR - eL) * 1.85, 0.0, detailN.y * nStrength + (eU - eD) * 1.85));
           normal = normalize((viewMatrix * vec4(wn, 0.0)).xyz);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
           float rMaskWet = texture2D(uMaskTex, clamp((vWorldPos.xz / uTerrainSize) + 0.5, 0.002, 0.998)).r;
           float rWetBand = 1.0 - smoothstep(uWaterLevel - 0.1, uWaterLevel + 0.95, vWorldPos.y);
           roughnessFactor = mix(0.92, 0.66, rMaskWet * 0.68);
           roughnessFactor = mix(roughnessFactor, 0.14, rWetBand * smoothstep(-3.0, 1.0, uWaterLevel + 5.0));`)};const n=new V(t,i);return n.receiveShadow=!0,n.castShadow=!1,n.name="mars-terrain",n}raymarchHeight(t,e=24,i=new I){const n=t.origin.x,r=t.origin.y,a=t.origin.z,o=t.direction.x,l=t.direction.y,c=t.direction.z;let u=.4,d=r+l*u-ie(n+o*u,a+c*u);const h=.65;for(let p=u+h;p<=e;p+=h){const _=n+o*p,y=r+l*p,g=a+c*p,m=y-ie(_,g);if(m<=0&&d>0){let S=u,A=p;for(let v=0;v<6;v++){const b=(S+A)*.5;r+l*b-ie(n+o*b,a+c*b)>0?S=b:A=b}const x=(S+A)*.5;return i.set(n+o*x,ie(n+o*x,a+c*x),a+c*x)}u=p,d=m}return null}cleanCircle(t,e,i,n=1,r=0,a=.016){const o=ye,l=li/o,c=(t+Ui)/li*o,u=(e+Ui)/li*o,d=i/l,h=Math.max(0,Math.floor(c-d-1)),p=Math.min(o-1,Math.ceil(c+d+1)),_=Math.max(0,Math.floor(u-d-1)),y=Math.min(o-1,Math.ceil(u+d+1));let g=0,m=!1;const S=n*a*2.5,A=r*a*1.15;for(let x=_;x<=y;x++){const v=x+.5-u,b=Math.floor(x/o*this.gridDim);for(let f=h;f<=p;f++){const M=f+.5-c,C=Math.hypot(M,v);if(C>d)continue;const T=.88+.24*Math.sin(f*1.9+x*2.7),P=We(d,d*.22,C)*T,N=x*o+f,D=N*4,O=this.maskData[D],G=Math.max(1,Math.round(S*P*255)),Y=Math.min(255,O+G);if(Y>O){this.maskData[D]=Y,m=!0;const B=(Y-O)/255;if(this.playableCells[N]){const Q=this.cellSector[N];this.sectorCleaned[Q]+=B,this.totalCleaned+=B,g+=B;const X=Math.floor(f/o*this.gridDim),j=b*this.gridDim+X;this.coarseDirty[j]=Math.max(0,this.coarseDirty[j]-B)}}if(A>.001&&this.maskData[D]>90){const B=this.maskData[D+1],Q=Math.min(255,B+Math.round(A*P*255));Q>B&&(this.maskData[D+1]=Q,m=!0)}}}return m&&(this.maskTexture.needsUpdate=!0),{kgCollected:g*.68,cellsDelta:g,sectorId:xs(t,e)}}updateBioGrowth(t,e,i,n=0){const r=ye,a=16,o=this.bioRow,l=Math.min(r,o+a);if(this.bioRow=l>=r?0:l,e<.08&&n===0)return;const c=(.04+e*.28+n*.06)*t*16;let u=!1;for(let d=o;d<l;d++)for(let h=0;h<r;h++){const _=(d*r+h)*4,y=this.maskData[_];if(y<110)continue;const g=Math.min(255,Math.round(y*te((e-.06)*1.45+.14,0,1))),m=this.maskData[_+1];if(m<g&&(this.maskData[_+1]=Math.min(g,m+Math.max(1,Math.round(c*120))),u=!0),i>-6){const S=Math.round(te((i+6)/5.2,0,1)*255);this.maskData[_+2]<S&&(this.maskData[_+2]=S,u=!0)}}u&&(this.maskTexture.needsUpdate=!0)}sampleCleanAt(t,e){const i=ye,n=te(Math.floor((t+Ui)/li*i),0,i-1),a=(te(Math.floor((e+Ui)/li*i),0,i-1)*i+n)*4;return{clean:this.maskData[a]/255,veg:this.maskData[a+1]/255,moist:this.maskData[a+2]/255}}findNearestDirtyPoint(t,e,i=!1){const n=this.gridDim,r=li/n;let a=1/0,o=0,l=0,c=!1;for(let d=0;d<n;d++)for(let h=0;h<n;h++){const p=d*n+h;if(this.coarseDirty[p]<3)continue;const _=-Ui+(h+.5)*r,y=-Ui+(d+.5)*r,g=Math.hypot(_-t,y-e),m=i?g*(.4+Math.random()*1.4):g;m<a&&(a=m,o=_+(Math.random()-.5)*r*.65,l=y+(Math.random()-.5)*r*.65,c=!0)}if(!c)return{x:(Math.random()-.5)*80,z:(Math.random()-.5)*80};const u=Math.hypot(o,l);if(u>_s-6){const d=(_s-6)/u;o*=d,l*=d}return{x:o,z:l}}getGlobalCleanRatio(){return this.totalPlayable<=0?0:te(this.totalCleaned/this.totalPlayable,0,1)}getSectorCleanPercent(t){const e=ki.findIndex(i=>i.id===t);return e<0||this.sectorTotals[e]<=0?0:te(this.sectorCleaned[e]/this.sectorTotals[e]*100,0,100)}getBestSectorPercent(){let t=0;for(let e=0;e<ki.length;e++){if(this.sectorTotals[e]<=0)continue;const i=this.sectorCleaned[e]/this.sectorTotals[e]*100;i>t&&(t=i)}return t}boostCleanRegion(t=.5){const e=ye;this.sectorCleaned.fill(0),this.coarseDirty.fill(0),this.totalCleaned=0;for(let i=0;i<e;i++){const n=Math.floor(i/e*this.gridDim);for(let r=0;r<e;r++){const a=i*e+r,o=a*4;if(!this.playableCells[a])continue;const l=Math.floor(r/e*this.gridDim),c=Math.min(255,Math.round(te(t*255+Math.sin(r*.2)*Math.cos(i*.2)*35,0,255)));c>this.maskData[o]&&(this.maskData[o]=c,this.maskData[o+1]=Math.round(c*te(t*1.25,0,1)));const u=this.maskData[o]/255;this.sectorCleaned[this.cellSector[a]]+=u,this.totalCleaned+=u,this.coarseDirty[n*this.gridDim+l]+=1-u}}this.maskTexture.needsUpdate=!0}exportMaskArrays(){const t=ye*ye,e=new Uint8Array(t),i=new Uint8Array(t);for(let n=0;n<t;n++)e[n]=this.maskData[n*4],i[n]=this.maskData[n*4+1];return{r:e,g:i}}importMaskArrays(t,e){const i=ye;if(!(!t||t.length!==i*i)){this.sectorCleaned.fill(0),this.coarseDirty.fill(0),this.totalCleaned=0;for(let n=0;n<i;n++){const r=Math.floor(n/i*this.gridDim);for(let a=0;a<i;a++){const o=n*i+a,l=o*4,c=t[o],u=e?e[o]:0;if(this.maskData[l]=c,this.maskData[l+1]=u,this.maskData[l+3]=255,this.playableCells[o]){const d=c/255;this.sectorCleaned[this.cellSector[o]]+=d,this.totalCleaned+=d;const h=Math.floor(a/i*this.gridDim);this.coarseDirty[r*this.gridDim+h]+=1-d}}}this.maskTexture.needsUpdate=!0}}resetMask(){this.sectorCleaned.fill(0),this.coarseDirty.fill(0),this.totalCleaned=0,this.sectorTotals.fill(0),this.coarseTotal.fill(0),this.totalPlayable=0,this._initMaskAndStats()}}const Ea=["golden","noon","sunset","night","auto"],Ec={golden:"Altın Saat",noon:"Öğle",sunset:"Mavi Gün Batımı",night:"Phobos Gecesi",auto:"Otomatik Sol"};class fg{constructor(t,e,i){this.scene=t,this.renderer=e,this.textures=i,this.sunDir=new I(.64,.42,.64).normalize(),this.time=0,this.todMode="golden",this.solPhase=.14,this.nightFactor=0,this._lastEnvTerra=-1,this._lastEnvTod="",this.fog=new Oo("#c1764a",.0042),t.fog=this.fog,this.hemiLight=new Xu("#e39767","#553020",.92),t.add(this.hemiLight),this.sunLight=new Zl("#ffdec0",2.85),this.sunLight.position.copy(this.sunDir).multiplyScalar(125),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(1024,1024),this.sunLight.shadow.camera.near=12,this.sunLight.shadow.camera.far=290;const n=76;this.sunLight.shadow.camera.left=-n,this.sunLight.shadow.camera.right=n,this.sunLight.shadow.camera.top=n,this.sunLight.shadow.camera.bottom=-n,this.sunLight.shadow.bias=-5e-4,this.sunLight.shadow.normalBias=.055,t.add(this.sunLight),t.add(this.sunLight.target),this.rimLight=new Zl("#7ea5cc",.42),this.rimLight.position.set(-80,45,-70),t.add(this.rimLight),this.skyUniforms={uSunDir:{value:this.sunDir.clone()},uTerraProgress:{value:0},uNight:{value:0},uSunset:{value:0},uTime:{value:0}};const r=new Re(430,32,24);this.skyMat=new ke({uniforms:this.skyUniforms,side:Xe,depthWrite:!1,vertexShader:`
        varying vec3 vWorldDir;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldDir = normalize(position);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        uniform vec3 uSunDir;
        uniform float uTerraProgress;
        uniform float uNight;
        uniform float uSunset;
        uniform float uTime;
        varying vec3 vWorldDir;

        float hash(vec3 p) {
          p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3));
          p *= 17.0;
          return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
        }

        void main() {
          vec3 dir = normalize(vWorldDir);
          float h = clamp(dir.y, 0.0, 1.0);
          float t = uTerraProgress;

          // Mars daytime butterscotch sky
          vec3 marsHorizon = vec3(0.84, 0.51, 0.31);
          vec3 marsZenith = vec3(0.24, 0.14, 0.12);
          vec3 marsSky = mix(marsHorizon, marsZenith, pow(h, 0.52));

          // Transitional pale amber-teal sky
          vec3 midHorizon = vec3(0.75, 0.70, 0.62);
          vec3 midZenith = vec3(0.20, 0.40, 0.58);
          vec3 midSky = mix(midHorizon, midZenith, pow(h, 0.55));

          // Earth Rayleigh azure sky
          vec3 earthHorizon = vec3(0.65, 0.82, 0.96);
          vec3 earthZenith = vec3(0.10, 0.34, 0.70);
          vec3 earthSky = mix(earthHorizon, earthZenith, pow(h, 0.52));

          vec3 sky = t < 0.5
            ? mix(marsSky, midSky, t * 2.0)
            : mix(midSky, earthSky, (t - 0.5) * 2.0);

          // Real Mars Blue Sunset tint (dramatic copper horizon + cool steel-blue sun glow!)
          if (uSunset > 0.01) {
            vec3 setHorizon = mix(vec3(0.72, 0.34, 0.20), vec3(0.95, 0.52, 0.30), t);
            vec3 setZenith = mix(vec3(0.14, 0.12, 0.18), vec3(0.14, 0.24, 0.44), t);
            sky = mix(sky, mix(setHorizon, setZenith, pow(h, 0.48)), uSunset * 0.85);
          }

          // Night deep indigo sky
          vec3 nightSky = mix(vec3(0.08, 0.06, 0.09), vec3(0.02, 0.03, 0.06), pow(h, 0.5));
          sky = mix(sky, nightSky, uNight);

          // Subtle Milky Way / high-altitude dust band at night
          float band = exp(-pow(abs(dir.x * 0.6 + dir.z * 0.5 - dir.y * 0.3), 2.0) * 14.0);
          sky += vec3(0.05, 0.07, 0.12) * band * uNight * smoothstep(0.05, 0.4, h);

          // Sun disk & Mie halo
          float sunDot = max(dot(dir, normalize(uSunDir)), 0.0);
          vec3 marsHalo = vec3(0.56, 0.72, 0.94) * pow(sunDot, 10.0) * (0.48 + uSunset * 0.95);
          vec3 earthHalo = vec3(1.0, 0.90, 0.72) * pow(sunDot, 10.0) * (0.50 + uSunset * 0.6);
          sky += mix(marsHalo, earthHalo, t) * (1.0 - uNight * 0.92);

          float sunDisk = smoothstep(0.9980, 0.9993, sunDot) * (1.0 - uNight);
          vec3 diskCol = mix(vec3(0.88, 0.94, 1.0), vec3(1.0, 0.96, 0.86), t * 0.6);
          sky += diskCol * sunDisk * 3.0;

          // Starfield (stronger at night & visible faintly in thin Mars upper sky)
          float starField = step(0.9965, hash(floor(dir * 220.0)));
          float starTwinkle = 0.75 + 0.25 * sin(uTime * 2.5 + hash(floor(dir * 90.0)) * 20.0);
          float starVis = smoothstep(0.08, 0.55, h) * max(uNight * 0.95, (1.0 - smoothstep(0.15, 0.65, t)) * 0.42);
          sky += vec3(0.92, 0.95, 1.0) * starField * starVis * starTwinkle;

          // Below horizon blend
          float groundFade = smoothstep(-0.14, 0.02, dir.y);
          vec3 belowCol = mix(mix(vec3(0.30, 0.16, 0.10), vec3(0.18, 0.30, 0.40), t), vec3(0.03, 0.02, 0.04), uNight);
          sky = mix(belowCol, sky, groundFade);

          gl_FragColor = vec4(sky, 1.0);
        }
      `}),this.skyDome=new V(r,this.skyMat),t.add(this.skyDome),this.pmrem=new ws(e),this.pmrem.compileEquirectangularShader(),this._envScene=new jc,this._envDome=new V(new Re(20,16,12),this.skyMat),this._envScene.add(this._envDome),this._envRT=null,this._bakeEnvironment(0,"golden"),this.moonsGroup=new Gt;const a=new Xn(8.2,2);a.scale(1.28,.85,1),this.phobosMat=new Rt({color:"#a8978b",roughness:.94,transparent:!0,opacity:.94,fog:!1}),this.phobos=new V(a,this.phobosMat),this.phobos.position.set(-185,168,-245),this.moonsGroup.add(this.phobos);const o=new Xn(3.8,1);this.deimosMat=new Rt({color:"#b8aa9e",roughness:.94,transparent:!0,opacity:.88,fog:!1}),this.deimos=new V(o,this.deimosMat),this.deimos.position.set(165,205,-255),this.moonsGroup.add(this.deimos),t.add(this.moonsGroup),this.mirrorGroup=new Gt;const l=new V(new Lt(8.5,8.5,.3,6),new Zt({color:"#ffefc4"}));l.rotation.x=Math.PI*.32,this.mirrorGroup.add(l);const c=new V(new Lt(2.5,22,195,16,1,!0),new Zt({color:"#ffe6a3",transparent:!0,opacity:.08,depthWrite:!1,side:De,blending:Ji}));c.position.set(0,-96,0),this.mirrorGroup.add(c),this.mirrorGroup.position.set(-64,148,-14),this.mirrorGroup.visible=!1,t.add(this.mirrorGroup),this.waterUniforms={uTime:{value:0},uSunDir:{value:this.sunDir.clone()},uSkyTint:{value:new xt("#6db4e8")},uNight:{value:0}};const u=new Kn(oe.TERRAIN_SIZE,oe.TERRAIN_SIZE,1,1);u.rotateX(-Math.PI/2);const d=new ke({uniforms:this.waterUniforms,transparent:!0,depthWrite:!1,vertexShader:`
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform vec3 uSunDir;
        uniform vec3 uSkyTint;
        uniform float uNight;
        varying vec3 vWorldPos;

        void main() {
          vec2 p = vWorldPos.xz;
          float w1 = sin(p.x * 0.44 + uTime * 1.25) * cos(p.y * 0.38 - uTime * 0.9);
          float w2 = sin((p.x + p.y) * 0.85 - uTime * 1.75) * 0.52;
          float w3 = cos(p.x * 1.35 - p.y * 1.05 + uTime * 2.2) * 0.28;
          vec3 n = normalize(vec3((w1 + w2) * 0.11, 1.0, (w2 + w3) * 0.11));

          vec3 viewDir = normalize(cameraPosition - vWorldPos);
          float fresnel = pow(1.0 - max(dot(viewDir, n), 0.0), 3.0);

          vec3 deepCol = vec3(0.04, 0.20, 0.36);
          vec3 shallowCol = vec3(0.12, 0.48, 0.58);
          float depthWave = 0.45 + 0.35 * sin(p.x * 0.06 + p.y * 0.05);
          vec3 waterBase = mix(shallowCol, deepCol, depthWave);
          vec3 col = mix(waterBase, uSkyTint, fresnel * 0.72 + 0.10);

          // Crisp sunlit water sparkles
          vec3 halfVec = normalize(normalize(uSunDir) + viewDir);
          float spec = pow(max(dot(n, halfVec), 0.0), 110.0) * (1.0 - uNight * 0.85);
          col += vec3(1.0, 0.96, 0.86) * spec * 1.85;

          // Subtle drifting crest foam flecks
          float foam = smoothstep(0.65, 0.95, w1 * 0.6 + w2 * 0.5);
          col = mix(col, vec3(0.84, 0.94, 0.98), foam * 0.16 * (1.0 - uNight * 0.6));

          col *= mix(1.0, 0.28, uNight);
          float alpha = clamp(0.76 + fresnel * 0.2, 0.66, 0.94);
          gl_FragColor = vec4(col, alpha);
        }
      `});this.waterMesh=new V(u,d),this.waterMesh.position.y=oe.WATER_MIN_LEVEL,t.add(this.waterMesh),this.cloudGroup=new Gt,this.cloudMat=new Rt({color:"#f7f9fc",roughness:1,transparent:!0,opacity:0,depthWrite:!1,fog:!1});const h=$n(4455),p=new Re(1,8,6);for(let v=0;v<28;v++){const b=new Gt,f=h()*Math.PI*2,M=36+h()*148;b.position.set(Math.cos(f)*M,54+h()*24,Math.sin(f)*M),b.userData={angle:f,radius:M,speed:.008+h()*.012};const C=3+Math.floor(h()*4);for(let T=0;T<C;T++){const P=new V(p,this.cloudMat);P.scale.set(6+h()*8,2.6+h()*3,5+h()*7),P.position.set((h()-.5)*14,(h()-.5)*2.2,(h()-.5)*10),b.add(P)}this.cloudGroup.add(b)}this.cloudGroup.visible=!1,t.add(this.cloudGroup);const _=460;this.particlePos=new Float32Array(_*3),this.particleDrift=new Float32Array(_);for(let v=0;v<_;v++)this.particlePos[v*3]=(Math.random()-.5)*92,this.particlePos[v*3+1]=.8+Math.random()*22,this.particlePos[v*3+2]=(Math.random()-.5)*92,this.particleDrift[v]=.7+Math.random()*1.4;const y=new me;y.setAttribute("position",new Ke(this.particlePos,3)),this.dustMat=new Br({color:"#e59c6c",map:i.softParticleTex,size:.58,transparent:!0,opacity:.44,depthWrite:!1}),this.dustPoints=new zo(y,this.dustMat),this.dustPoints.frustumCulled=!1,t.add(this.dustPoints);const g=320,m=new Float32Array(g*6);this.rainSeeds=new Float32Array(g*3);for(let v=0;v<g;v++)this.rainSeeds[v*3]=(Math.random()-.5)*72,this.rainSeeds[v*3+1]=Math.random()*34,this.rainSeeds[v*3+2]=(Math.random()-.5)*72;const S=new me;S.setAttribute("position",new Ke(m,3)),this.rainMat=new nh({color:"#b4daf5",transparent:!0,opacity:.35}),this.rainLines=new ku(S,this.rainMat),this.rainLines.visible=!1,this.rainLines.frustumCulled=!1,t.add(this.rainLines),this.birdGroup=new Gt;const A=new Zt({color:"#1e2730",side:De}),x=new me;x.setAttribute("position",new Ke(new Float32Array([0,0,.25,.72,.08,-.15,0,0,-.35]),3)),x.computeVertexNormals(),this.birds=[];for(let v=0;v<16;v++){const b=new Gt,f=new V(x,A),M=new V(x,A);M.scale.x=-1,b.add(f,M),b.userData={angle:h()*Math.PI*2,rad:26+h()*58,y:26+h()*20,spd:.2+h()*.14,flapOff:h()*6,lw:f,rw:M},this.birdGroup.add(b),this.birds.push(b)}this.birdGroup.visible=!1,t.add(this.birdGroup),this._cMarsFog=new xt("#c1764a"),this._cEarthFog=new xt("#95bce0"),this._cSunsetFog=new xt("#b55e3c"),this._cNightFog=new xt("#131422"),this._cMarsHemiSky=new xt("#e39767"),this._cEarthHemiSky=new xt("#92c4f2"),this._cNightHemiSky=new xt("#30446b"),this._cMarsHemiGnd=new xt("#553020"),this._cEarthHemiGnd=new xt("#3d5b34"),this._cMarsSun=new xt("#ffdec0"),this._cSunsetSun=new xt("#ff9d66"),this._cEarthSun=new xt("#fff9ec"),this._cMarsDust=new xt("#e59c6c"),this._cEarthPollen=new xt("#eef7dc")}_bakeEnvironment(t,e){this._lastEnvTerra=t,this._lastEnvTod=e,this._envRT&&this._envRT.dispose();try{this._envRT=this.pmrem.fromScene(this._envScene,.04),this.scene.environment=this._envRT.texture}catch{}}cycleTimeOfDay(){const t=Ea.indexOf(this.todMode);return this.todMode=Ea[(t+1)%Ea.length],{mode:this.todMode,label:Ec[this.todMode]}}getTimeOfDayLabel(){return Ec[this.todMode]||"Altın Saat"}getNightFactor(){return this.nightFactor}update(t,e,i,n,r=0){this.time+=t;const a=te(e,0,1);let o=.42,l=.78;if(this.todMode==="noon")o=1.05,l=.4;else if(this.todMode==="sunset")o=.07,l=2.45;else if(this.todMode==="night")o=-.35,l=2.9;else if(this.todMode==="auto"){this.solPhase=(this.solPhase+t*.008)%1;const T=this.solPhase*Math.PI*2;o=Math.sin(T)*.95,l=T}this.sunDir.set(Math.cos(o)*Math.sin(l),Math.sin(o),Math.cos(o)*Math.cos(l)).normalize();const c=We(.32,.04,o)*(1-We(-.04,-.22,o)),u=We(.06,-.18,o);this.nightFactor=u,this.skyUniforms.uSunDir.value.copy(this.sunDir),this.skyUniforms.uTerraProgress.value=a,this.skyUniforms.uSunset.value=c,this.skyUniforms.uNight.value=u,this.skyUniforms.uTime.value=this.time,this.skyDome.position.set(n.x,0,n.z),(Math.abs(a-this._lastEnvTerra)>=.09||this.todMode!==this._lastEnvTod)&&this._bakeEnvironment(a,this.todMode);const d=1.5,h=Math.round(n.x/d)*d,p=Math.round(n.z/d)*d;this.sunLight.target.position.set(h,0,p);const _=o>-.05?this.sunDir:new I(-.6,.65,-.45).normalize();this.sunLight.position.set(h+_.x*125,_.y*125,p+_.z*125);const y=this._cMarsFog.clone().lerp(this._cEarthFog,a);y.lerp(this._cSunsetFog,c*.62),this.fog.color.lerpColors(y,this._cNightFog,u),this.fog.density=.0042-a*.0019+c*8e-4;const g=this._cMarsHemiSky.clone().lerp(this._cEarthHemiSky,a);this.hemiLight.color.lerpColors(g,this._cNightHemiSky,u),this.hemiLight.groundColor.lerpColors(this._cMarsHemiGnd,this._cEarthHemiGnd,a),this.hemiLight.intensity=Ta(.92+a*.25,.34,u);const m=this._cMarsSun.clone().lerp(this._cEarthSun,a).lerp(this._cSunsetSun,c*.72);this.sunLight.color.lerpColors(m,new xt("#7ca2db"),u),this.sunLight.intensity=Ta(2.75+a*.45-c*.55,.58,u),this.rimLight.intensity=Ta(.42,.16,u),this.mirrorGroup.visible=r>0,r>0&&(this.mirrorGroup.rotation.y=this.time*.08,this.mirrorGroup.children[1].material.opacity=Math.min(.18,.05+r*.032)),this.moonsGroup.position.set(n.x,0,n.z),this.moonsGroup.rotation.y=this.time*.008;const S=1-We(.35,.9,a)*.52;this.phobosMat.opacity=S*.95,this.deimosMat.opacity=S*.85,this.waterMesh.position.y=i,this.waterMesh.visible=i>oe.WATER_MIN_LEVEL+.05,this.waterUniforms.uTime.value=this.time,this.waterUniforms.uSunDir.value.copy(this.sunDir),this.waterUniforms.uNight.value=u,this.waterUniforms.uSkyTint.value.lerpColors(this._cMarsFog,this._cEarthFog,Math.max(.45,a));const A=We(.24,.78,a)*.82;if(this.cloudGroup.visible=A>.01,this.cloudGroup.visible){this.cloudMat.opacity=A,this.cloudMat.color.lerpColors(new xt("#fff1e6"),new xt("#f7f9fc"),a),this.cloudMat.color.lerp(new xt("#2c3a52"),u*.85);for(const T of this.cloudGroup.children)T.userData.angle+=T.userData.speed*t,T.position.x=Math.cos(T.userData.angle)*T.userData.radius,T.position.z=Math.sin(T.userData.angle)*T.userData.radius}this.dustMat.color.lerpColors(this._cMarsDust,this._cEarthPollen,a),this.dustMat.opacity=(.44-a*.16)*(1-u*.45);const x=this.dustPoints.geometry.attributes.position,v=x.array,b=(3.8-a*1.4)*t,f=(1.2-a*.4)*t;for(let T=0;T<v.length;T+=3){const P=this.particleDrift[T/3];v[T]+=b*P,v[T+1]+=Math.sin(this.time*.9+T)*.2*t,v[T+2]+=f*P,v[T]-n.x>46&&(v[T]-=92),v[T]-n.x<-46&&(v[T]+=92),v[T+2]-n.z>46&&(v[T+2]-=92),v[T+2]-n.z<-46&&(v[T+2]+=92),v[T+1]>23&&(v[T+1]=1),v[T+1]<.8&&(v[T+1]=22)}x.needsUpdate=!0;const M=a>=.42&&a<=.84;if(this.rainLines.visible=M,M){const T=this.rainLines.geometry.attributes.position.array;for(let P=0;P<this.rainSeeds.length/3;P++){let N=this.rainSeeds[P*3],D=this.rainSeeds[P*3+1]-26*t,O=this.rainSeeds[P*3+2];D<0&&(D+=34),this.rainSeeds[P*3+1]=D;const G=n.x+N,Y=n.z+O;T[P*6]=G,T[P*6+1]=n.y+D,T[P*6+2]=Y,T[P*6+3]=G-.3,T[P*6+4]=n.y+D-1.5,T[P*6+5]=Y}this.rainLines.geometry.attributes.position.needsUpdate=!0}const C=a>=.64;if(this.birdGroup.visible=C,C)for(const T of this.birds){const P=T.userData;P.angle+=P.spd*t;const N=Math.cos(P.angle)*P.rad,D=Math.sin(P.angle)*P.rad;T.position.set(N,P.y+Math.sin(this.time*.7+P.flapOff)*1.4,D),T.rotation.y=-P.angle;const O=Math.sin(this.time*6.5+P.flapOff)*.55;P.lw.rotation.z=O,P.rw.rotation.z=-O}}}function Ta(s,t,e){return s+(t-s)*e}const{BASE_Y:oi,BASE_PAD_POS:Tc,BASE_DEPOSIT_RADIUS:pg,FIELD_DEPOSIT_RADIUS:mg,PLAYABLE_RADIUS:gg}=oe;class _g{constructor(t,e){this.scene=t,this.textures=e,this.group=new Gt,this.scene.add(this.group),this.depots=[{id:"base",name:"Jezero Sabatier İstasyonu",x:Tc.x,y:oi,z:Tc.z,radius:pg,isBase:!0}],this.fieldDepotMeshes=[],this.facilityMeshes={ghgHeater:[],iceDrill:[],bioDome:[]},this.floodLights=[],this.animRefs={dish:null,intakeDrum:null,beaconRing:null,steamSprites:[],drills:[],heaterGlows:[],holoGlobe:null,holoUniforms:null},this.depositPulse=0,this.rocketState={active:!1,phase:"idle",timer:0,baseY:oi+.5},this.matHullWhite=new Rt({map:e.metalPanelAlbedo,normalMap:e.metalPanelNormal,color:"#e8edf2",roughness:.42,metalness:.28}),this.matMetalDark=new Rt({map:e.metalPanelAlbedo,normalMap:e.metalPanelNormal,color:"#3c454f",roughness:.5,metalness:.65}),this.matOrange=new Rt({map:e.metalPanelAlbedo,normalMap:e.metalPanelNormal,color:"#df6c36",roughness:.42,metalness:.22}),this._buildBasePlazaAndFloodlights(),this._buildHabitatDome(),this._buildSabatierDepot(),this._buildHoloGlobePedestal(),this._buildCargoRocketSilo(),this._buildSolarArray(),this._buildVehicleGarage(),this._buildMartianRocks(),this._initDepositStream()}_buildBasePlazaAndFloodlights(){const t=new V(new Lt(11.8,12.2,.14,16),new Rt({map:this.textures.metalPanelAlbedo,normalMap:this.textures.metalPanelNormal,color:"#333b44",roughness:.78,metalness:.35}));t.position.set(-2.5,oi-.04,-5.5),t.receiveShadow=!0,this.group.add(t),[[-6.5,4.5],[6.5,2.5],[-14.5,-2.5],[8.5,-9.5]].forEach(([i,n])=>{const r=new V(new Lt(.1,.14,5.2,8),this.matMetalDark);r.position.set(i,oi+2.6,n),r.castShadow=!0,this.group.add(r);const a=new Zt({color:"#ffefc8"}),o=new V(new At(.65,.28,.35),a);o.position.set(i,oi+5.2,n),this.group.add(o);const l=new ti("#ffdca8",2.2,22);l.position.set(i,oi+5,n),this.group.add(l),this.floodLights.push({pt:l,lampMat:a})})}_buildHabitatDome(){const t=new Gt;t.position.set(-10,oi,-9);const e=new V(new Lt(6.2,6.7,.85,16),this.matMetalDark);e.position.y=.22,e.castShadow=!0,e.receiveShadow=!0,t.add(e);const i=new V(new Lt(5.6,5.8,.9,20),this.matHullWhite);i.position.y=.92,i.castShadow=!0,t.add(i);const n=new V(new Lt(3.4,3.8,1.9,12),new Rt({color:"#ffe4b5",emissive:"#f5a553",emissiveIntensity:.72,roughness:.55}));n.position.y=1.9,t.add(n);const r=new V(new _n(4.1,.42,6,18),new Rt({color:"#458044",roughness:.9}));r.rotation.x=Math.PI*.5,r.position.y=1.38,t.add(r);const a=new Rt({color:"#cfe2f2",roughness:.08,metalness:.3,transparent:!0,opacity:.52}),o=new V(new Re(5.45,22,14,0,Math.PI*2,0,Math.PI*.5),a);o.position.y=1.15,o.castShadow=!0,t.add(o);const l=new V(new Xn(5.48,1),new Zt({color:"#2b323b",wireframe:!0,transparent:!0,opacity:.38}));l.scale.set(1,.95,1),l.position.y=1.15,t.add(l);const c=new V(new At(2.6,2.5,4.2),this.matHullWhite);c.position.set(4.5,1.5,2.8),c.rotation.y=Math.PI*.28,c.castShadow=!0,t.add(c);const u=new V(new At(1.5,1.9,.25),this.matOrange);u.position.set(6.05,1.35,3.9),u.rotation.y=Math.PI*.28,t.add(u);const d=new V(new Lt(.14,.2,5.2,8),this.matMetalDark);d.position.set(-2.5,6.2,-1.8),t.add(d);const h=new Gt;h.position.set(-2.5,8.8,-1.8);const p=new V(new Re(1.45,16,8,0,Math.PI*2,0,Math.PI*.4),this.matHullWhite);p.rotation.x=Math.PI*.65,h.add(p);const _=new V(new Lt(.05,.05,1.2,6),this.matMetalDark);_.rotation.x=-Math.PI*.35,_.position.set(0,.4,.55),h.add(_),t.add(h),this.animRefs.dish=h;const y=new ti("#ffbd7a",5,18);y.position.set(5.2,3.2,4.2),t.add(y),this.group.add(t)}_buildSabatierDepot(){const t=new Gt;t.position.set(0,oi,-10);const e=new Rt({color:"#46d8cc",emissive:"#1e9e92",emissiveIntensity:.72,roughness:.22,metalness:.45}),i=new V(new At(9.6,.65,7.6),this.matMetalDark);i.position.y=.14,i.receiveShadow=!0,i.castShadow=!0,t.add(i),[-2.8,0,2.8].forEach((c,u)=>{const d=u===1?6.1:4.8,h=new V(new Lt(1.15,1.25,d,18),u===1?this.matOrange:this.matHullWhite);h.position.set(c,d*.5+.3,-1.2),h.castShadow=!0,t.add(h);const p=new V(new Re(1.16,16,8,0,Math.PI*2,0,Math.PI*.5),this.matMetalDark);p.position.set(c,d+.3,-1.2),t.add(p)});const n=new V(new Lt(.66,.66,3,14),e);n.rotation.z=Math.PI*.5,n.position.set(0,1.35,1.65),t.add(n);const r=new V(new Lt(1.1,1.1,3.6,14),this.matMetalDark);r.rotation.z=Math.PI*.5,r.position.set(0,1.1,3.2),r.castShadow=!0,t.add(r),this.animRefs.intakeDrum=r;const a=new V(new Pr(4.6,5.28,48).rotateX(-Math.PI/2),new Zt({color:"#52f0c8",transparent:!0,opacity:.85,side:De}));a.position.set(0,.1,6),t.add(a),this.animRefs.beaconRing=a;const o=new V(new Lt(.18,.95,12,12,1,!0),new Zt({color:"#46e0b8",transparent:!0,opacity:.16,depthWrite:!1,side:De,blending:Ji}));o.position.set(0,6,6),t.add(o);for(let c=0;c<12;c++){const u=new go(new Tr({map:this.textures.softParticleTex,color:"#e5f9f6",transparent:!0,opacity:.42,depthWrite:!1}));u.userData={phase:c/12,originX:0,originZ:-1.2},t.add(u),this.animRefs.steamSprites.push(u)}const l=new ti("#46e0b8",4.5,18);l.position.set(0,2.8,6),t.add(l),this.group.add(t)}_buildHoloGlobePedestal(){const t=new Gt;t.position.set(-5.2,oi,1.5);const e=new V(new Lt(.85,1.1,1.15,12),this.matMetalDark);e.position.y=.58,e.castShadow=!0,t.add(e);const i=new V(new _n(.95,.06,8,24),new Zt({color:"#52e6ff"}));i.rotation.x=Math.PI*.5,i.position.y=1.18,t.add(i),this.animRefs.holoUniforms={uTerra:{value:0},uTime:{value:0}};const n=new ke({uniforms:this.animRefs.holoUniforms,transparent:!0,vertexShader:`
        varying vec3 vN;
        varying vec3 vP;
        void main() {
          vN = normalize(normalMatrix * normal);
          vP = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform float uTerra;
        uniform float uTime;
        varying vec3 vN;
        varying vec3 vP;
        void main() {
          float n = sin(vP.x * 5.2 + uTime * 0.2) * cos(vP.y * 4.4) * sin(vP.z * 5.8) + 0.5 * sin(vP.x * 11.0 + vP.z * 9.0);
          float land = smoothstep(-0.25, 0.35, n);
          vec3 marsCol = mix(vec3(0.55, 0.22, 0.12), vec3(0.86, 0.44, 0.22), land);
          vec3 earthCol = mix(vec3(0.08, 0.42, 0.78), mix(vec3(0.22, 0.62, 0.32), vec3(0.42, 0.72, 0.36), land), smoothstep(-0.1, 0.12, n));
          vec3 col = mix(marsCol, earthCol, uTerra);

          // Polar ice caps
          float ice = smoothstep(0.68, 0.88, abs(vP.y)) * (0.4 + uTerra * 0.6);
          col = mix(col, vec3(0.86, 0.94, 1.0), ice);

          // Swirling clouds at higher terraforming
          float cld = smoothstep(0.25, 0.65, sin(vP.x * 6.0 - uTime * 0.8) * cos(vP.z * 6.0 + vP.y * 3.0)) * smoothstep(0.2, 0.8, uTerra);
          col = mix(col, vec3(0.95, 0.98, 1.0), cld * 0.55);

          // Scanlines & atmospheric Fresnel glow
          float scan = 0.88 + 0.12 * sin(vP.y * 36.0 + uTime * 4.0);
          float fres = pow(1.0 - max(dot(normalize(vN), vec3(0.0, 0.0, 1.0)), 0.0), 2.5);
          col += mix(vec3(1.0, 0.5, 0.25), vec3(0.32, 0.80, 1.0), uTerra) * fres * 0.95;
          gl_FragColor = vec4(col * scan, 0.9);
        }
      `}),r=new V(new Re(.88,24,18),n);r.position.y=2.25,t.add(r),this.animRefs.holoGlobe=r;const a=new ti("#52d8ff",2.4,9);a.position.y=2.25,t.add(a),this.group.add(t)}_buildCargoRocketSilo(){const t=new Gt;t.position.set(10.5,oi,-13.5);const e=new V(new Lt(3.8,4.4,.5,16),this.matMetalDark);e.position.y=.25,e.receiveShadow=!0,e.castShadow=!0,t.add(e);const i=new V(new At(.7,10.5,.7),this.matMetalDark);i.position.set(-2.2,5.2,0),i.castShadow=!0,t.add(i),[3.2,6.2,8.8].forEach(u=>{const d=new V(new At(1.8,.22,.25),this.matOrange);d.position.set(-1.3,u,0),t.add(d)});const n=new Gt;n.position.set(0,.5,0);const r=new V(new Lt(.88,.96,7.6,16),this.matHullWhite);r.position.y=4,r.castShadow=!0,n.add(r);const a=new V(new Lt(.9,.9,.75,16),this.matOrange);a.position.y=6.2,n.add(a);const o=new V(new Bi(.88,2.2,16),this.matOrange);o.position.y=8.9,n.add(o);for(let u=0;u<4;u++){const d=new V(new At(.18,2,1.1),this.matMetalDark),h=u/4*Math.PI*2;d.position.set(Math.sin(h)*1.15,1,Math.cos(h)*1.15),d.rotation.y=h,n.add(d)}const l=new V(new Bi(.75,5.5,12),new Zt({color:"#ffae42",transparent:!0,opacity:.92}));l.rotation.x=Math.PI,l.position.y=-2.4,l.visible=!1,n.add(l);const c=new ti("#ff9933",0,28);c.position.y=-1.5,n.add(c),t.add(n),this.rocketMesh=n,this.rocketFlame=l,this.rocketLight=c,this.rocketSmoke=[];for(let u=0;u<16;u++){const d=new go(new Tr({map:this.textures.softParticleTex,color:"#e6dfd5",transparent:!0,opacity:0,depthWrite:!1}));d.position.set(0,.8,0),d.userData={ang:u/16*Math.PI*2,spd:2.5+Math.random()*2},t.add(d),this.rocketSmoke.push(d)}this.group.add(t)}triggerRocketLaunch(){this.rocketState.active||(this.rocketState={active:!0,phase:"liftoff",timer:0,baseY:.5})}_buildSolarArray(){const t=new Gt;t.position.set(-14,oi,4);const e=new Rt({map:this.textures.solarTex,roughness:.18,metalness:.65});for(let i=0;i<2;i++)for(let n=0;n<3;n++){const r=(n-1)*2.9,a=(i-.5)*3.1,o=new V(new Lt(.11,.14,1.8,8),this.matMetalDark);o.position.set(r,.9,a),o.castShadow=!0,t.add(o);const l=new V(new At(2.45,.09,1.95),e);l.position.set(r,1.85,a),l.rotation.x=.42,l.castShadow=!0,l.receiveShadow=!0,t.add(l)}this.group.add(t)}_buildVehicleGarage(){const t=new Gt;t.position.set(13,oi,-5);const e=new V(new At(8,.16,15),this.matMetalDark);e.position.set(0,.06,5.2),e.receiveShadow=!0,t.add(e);const i=new Zt({color:"#f0b143"});[-3.7,3.7].forEach(a=>{const o=new V(new At(.18,.18,14.6),i);o.position.set(a,.07,5.2),t.add(o)}),[-3.6,3.6].forEach(a=>{const o=new V(new At(.45,4.6,.45),this.matMetalDark);o.position.set(a,2.3,-1.8),o.castShadow=!0,t.add(o)});const n=new V(new At(8,.55,.6),this.matMetalDark);n.position.set(0,4.6,-1.8),n.castShadow=!0,t.add(n);const r=new V(new At(3.8,.3,.12),new Zt({color:"#df6c36"}));r.position.set(0,4.6,-1.48),t.add(r),this.group.add(t)}_buildMartianRocks(){const t=$n(88317),e=340,i=new dn(1,1),n=i.attributes.position;for(let d=0;d<n.count;d++){const h=n.getX(d),p=n.getY(d),_=n.getZ(d),y=.8+.34*Math.sin(h*4.2+p*3.1+_*2.7);n.setXYZ(d,h*y*1.15,p*y*.72,_*y)}i.computeVertexNormals();const r=new Rt({map:this.textures.rockAlbedo,normalMap:this.textures.rockNormal,normalScale:new vt(1.15,1.15),roughness:.92,metalness:.04}),a=new hn(i,r,e);a.castShadow=!0,a.receiveShadow=!0;const o=new Ce,l=new xt;let c=0,u=0;for(;c<e&&u<2e3;){u++;const d=t()*Math.PI*2,h=20+Math.pow(t(),.74)*(gg-18),p=Math.cos(d)*h,_=Math.sin(d)*h;if(Math.hypot(p,_)<19||p>6&&p<20&&_>-16&&_<15)continue;const y=ie(p,_),g=t()>.86,m=(g?1.8:.45)+t()*(g?2.6:1.15),S=m*(.48+t()*.42),A=m*(.7+t()*.55);o.position.set(p,y+S*.24,_),o.rotation.set(t()*.45,t()*Math.PI*2,t()*.45),o.scale.set(m,S,A),o.updateMatrix(),a.setMatrixAt(c,o.matrix);const x=.78+t()*.42;l.setRGB(x,x*.92,x*.88),a.setColorAt(c,l),c++}a.count=c,a.instanceMatrix.needsUpdate=!0,a.instanceColor&&(a.instanceColor.needsUpdate=!0),this.group.add(a)}_initDepositStream(){this.streamParticles=[];const t=new Re(.14,6,5),e=new Zt({color:"#52f0c8"});for(let i=0;i<18;i++){const n=new V(t,e);n.visible=!1,this.scene.add(n),this.streamParticles.push({mesh:n,t:i/18,active:!1})}}updateDepositStream(t,e,i,n){for(const r of this.streamParticles){if(!e){r.mesh.visible=!1;continue}r.mesh.visible=!0,r.t=(r.t+t*1.9)%1;const a=r.t,o=(i.x+n.x)*.5,l=(i.z+n.z-5.5)*.5,c=Math.max(i.y,n.y)+4.5,u=1-a;r.mesh.position.set(u*u*i.x+2*u*a*o+a*a*n.x,u*u*(i.y+1.2)+2*u*a*c+a*a*(n.y+2),u*u*i.z+2*u*a*l+a*a*(n.z-5.5))}}addFieldDepot(t,e,i=null){const n=ie(t,e),r={id:i||`depot_${this.depots.length}`,name:`Saha Deposu #${this.depots.length}`,x:t,y:n,z:e,radius:mg,isBase:!1};this.depots.push(r);const a=new Gt;a.position.set(t,n,e);const o=new V(new Lt(1.1,1.4,2.2,10),this.matHullWhite);o.position.y=1.1,o.castShadow=!0,a.add(o);const l=new V(new Bi(1.2,.9,10),this.matOrange);l.position.y=2.6,a.add(l);const c=new V(new Pr(3.8,4.3,36).rotateX(-Math.PI/2),new Zt({color:"#f2c94c",transparent:!0,opacity:.78,side:De}));c.position.y=.14,a.add(c);const u=new V(new Lt(.08,.08,5.2,6),this.matMetalDark);u.position.set(1.2,2.6,0),a.add(u);const d=new V(new Lt(.12,.55,16,8,1,!0),new Zt({color:"#f2c94c",transparent:!0,opacity:.16,depthWrite:!1,side:De,blending:Ji}));return d.position.y=8,a.add(d),this.group.add(a),this.fieldDepotMeshes.push(a),r}addFacility(t,e){const i=ag[t];if(!i||e>=i.length)return;const n=i[e],r=ie(n.x,n.z),a=new Gt;if(a.position.set(n.x,r,n.z),t==="ghgHeater"){const o=new V(new Lt(2.6,3,1.2,10),this.matMetalDark);o.position.y=.5,o.castShadow=!0,a.add(o),[-.85,.85].forEach(l=>{const c=new V(new Lt(.55,.72,6.2,10),this.matHullWhite);c.position.set(l,3.6,0),c.castShadow=!0,a.add(c);const u=new V(new Lt(.45,.45,.35,10),new Zt({color:"#ff8a3d"}));u.position.set(l,6.72,0),a.add(u),this.animRefs.heaterGlows.push(u)})}else if(t==="iceDrill"){const o=new V(new At(3.6,1.1,3.6),this.matMetalDark);o.position.y=.45,o.castShadow=!0,a.add(o);const l=new V(new Lt(.7,1.5,6.4,4),this.matHullWhite);l.position.y=3.9,l.rotation.y=Math.PI*.25,l.castShadow=!0,a.add(l);const c=new V(new Bi(.5,3.4,8),new Rt({color:"#78d2ff",metalness:.7,roughness:.2}));c.rotation.x=Math.PI,c.position.y=2.1,a.add(c),this.animRefs.drills.push(c)}else if(t==="bioDome"){const o=new V(new Lt(4.4,4.7,.9,18),this.matMetalDark);o.position.y=.35,o.castShadow=!0,a.add(o);const l=new Rt({color:"#3b7f42",roughness:.85}),c=new Rt({color:"#614632",roughness:.9});[{x:-1.1,z:-.6,s:1},{x:1.2,z:.5,s:.9},{x:.1,z:-1.3,s:1.15}].forEach(h=>{const p=new V(new Lt(.14,.2,1.5*h.s,6),c);p.position.set(h.x,1+.5*h.s,h.z),a.add(p);const _=new V(new Bi(1.1*h.s,2.5*h.s,7),l);_.position.set(h.x,2.2+.8*h.s,h.z),a.add(_)});const u=new V(new Re(4.2,18,12,0,Math.PI*2,0,Math.PI*.5),new Rt({color:"#b8eed0",roughness:.1,metalness:.2,transparent:!0,opacity:.42}));u.position.y=.7,a.add(u);const d=new V(new Xn(4.24,1),new Zt({color:"#d0e6d8",wireframe:!0,transparent:!0,opacity:.28}));d.scale.set(1,.95,1),d.position.y=.7,a.add(d)}this.group.add(a),this.facilityMeshes[t].push(a)}getNearestDepot(t,e){let i=this.depots[0],n=1/0;for(const r of this.depots){const a=Math.hypot(t-r.x,e-r.z);a<n&&(n=a,i=r)}return{depot:i,dist:n}}triggerDepositEffect(){this.depositPulse=1}clearDynamicStructures(){for(const t of this.fieldDepotMeshes)this.group.remove(t);this.fieldDepotMeshes=[],this.depots=[this.depots[0]];for(const t of Object.keys(this.facilityMeshes)){for(const e of this.facilityMeshes[t])this.group.remove(e);this.facilityMeshes[t]=[]}this.animRefs.drills=[],this.animRefs.heaterGlows=[]}update(t,e,i=0,n=0){for(const r of this.floodLights)r.pt.intensity=1.6+n*12;if(this.animRefs.dish&&(this.animRefs.dish.rotation.y=Math.sin(e*.45)*.9),this.animRefs.intakeDrum&&(this.animRefs.intakeDrum.rotation.x+=t*(.8+this.depositPulse*5.2)),this.animRefs.beaconRing){const r=1+Math.sin(e*2.8)*.04+this.depositPulse*.08;this.animRefs.beaconRing.scale.set(r,r,1),this.animRefs.beaconRing.material.opacity=.62+Math.sin(e*2.8)*.2+this.depositPulse*.2}this.depositPulse=Math.max(0,this.depositPulse-t*2.2),this.animRefs.holoGlobe&&(this.animRefs.holoGlobe.rotation.y+=t*.35,this.animRefs.holoUniforms.uTerra.value=i,this.animRefs.holoUniforms.uTime.value=e);for(let r=0;r<this.animRefs.steamSprites.length;r++){const a=this.animRefs.steamSprites[r];a.userData.phase=(a.userData.phase+t*(.28+this.depositPulse*.55))%1;const o=a.userData.phase;a.position.set(Math.sin(e+r)*o*1.4,6.4+o*7.5,-1.2+Math.cos(e*.8+r)*o*1.1);const l=1.2+o*3.8;a.scale.set(l,l,1),a.material.opacity=(1-o)*(.28+this.depositPulse*.34)}if(this.rocketState.active){this.rocketState.timer+=t;const r=this.rocketState.timer;if(r<4.2){const a=Math.pow(r/4.2,2.2)*95;this.rocketMesh.position.y=.5+a,this.rocketFlame.visible=!0,this.rocketFlame.scale.set(1+Math.sin(e*40)*.14,.9+Math.cos(e*35)*.25,1),this.rocketLight.intensity=18;for(const o of this.rocketSmoke){const l=1.5+r*o.userData.spd;o.position.set(Math.cos(o.userData.ang)*l,.8+r*1.1,Math.sin(o.userData.ang)*l);const c=2.4+r*1.6;o.scale.set(c,c,1),o.material.opacity=Math.max(0,.65-r*.14)}}else if(r<8.5){const a=(r-4.2)/4.3;this.rocketMesh.position.y=.5+Math.pow(1-a,1.8)*95,this.rocketFlame.visible=!0,this.rocketFlame.scale.set(.65,.6,.65),this.rocketLight.intensity=9;for(const o of this.rocketSmoke)o.material.opacity=Math.max(0,o.material.opacity-t*.5)}else{this.rocketState.active=!1,this.rocketMesh.position.y=.5,this.rocketFlame.visible=!1,this.rocketLight.intensity=0;for(const a of this.rocketSmoke)a.material.opacity=0}}for(const r of this.animRefs.drills)r.rotation.y+=t*4.5;for(let r=0;r<this.animRefs.heaterGlows.length;r++){const a=this.animRefs.heaterGlows[r],o=.88+Math.sin(e*5+r)*.12;a.scale.set(o,1,o)}}}const{PLAYABLE_RADIUS:Ac}=oe;class xg{constructor(t,e){this.scene=t,this.textures=e,this.group=new Gt,this.scene.add(this.group),this.dustPiles=[],this.geodes=[],this.geysers=[],this.relics=[],this.flyingShards=[],this.combo=0,this.comboTimer=0,this._buildRockArches(),this._buildDustPiles(),this._buildGeodeVeins(),this._buildIceGeysers(),this._buildAbandonedRelics(),this._initShardParticles()}_buildRockArches(){const t=new Rt({map:this.textures.rockAlbedo,normalMap:this.textures.rockNormal,normalScale:new vt(1.2,1.2),roughness:.9,metalness:.04});[{x:26,z:-38,rot:.55,scale:1.15},{x:-38,z:32,rot:-.7,scale:1.35},{x:62,z:12,rot:1.1,scale:1.05}].forEach(i=>{const n=ie(i.x,i.z),r=new _n(6.8,1.85,8,18,Math.PI),a=r.attributes.position;for(let l=0;l<a.count;l++){const c=a.getX(l),u=a.getY(l),d=a.getZ(l),h=.86+.24*Math.sin(c*1.1+u*1.5+d*2);a.setXYZ(l,c*h,u*(h*.92),d*h*1.25)}r.computeVertexNormals();const o=new V(r,t);o.position.set(i.x,n-.6,i.z),o.rotation.y=i.rot,o.scale.setScalar(i.scale),o.castShadow=!0,o.receiveShadow=!0,this.group.add(o)})}_buildDustPiles(){const t=$n(55129),e=new Rt({map:this.textures.marsAlbedo,normalMap:this.textures.marsNormal,normalScale:new vt(1.1,1.1),color:"#d97a45",roughness:.95,metalness:.02}),i=new dn(.95,1),n=i.attributes.position;for(let o=0;o<n.count;o++){const l=n.getX(o),c=n.getY(o),u=n.getZ(o),d=.84+.28*Math.sin(l*3.1+u*2.5);n.setXYZ(o,l*d*1.25,Math.max(-.08,c*.56*d),u*d*1.15)}i.computeVertexNormals(),[[0,5.2],[-2.2,4.4],[2.4,4.1],[-1.3,2.2],[1.9,1.8],[-3.8,1],[3.6,.9],[-4.5,-2.5],[4.8,-2],[.8,7.2],[-2.8,6.8],[3,6.2]].forEach(([o,l])=>this._spawnDustPile(o,l,i,e,.85+t()*.45));let a=0;for(;this.dustPiles.length<135&&a<1200;){a++;const o=t()*Math.PI*2,l=16+Math.pow(t(),.72)*(Ac-22),c=Math.cos(o)*l,u=Math.sin(o)*l;Math.hypot(c+10,u+9)<8||Math.hypot(c,u+10)<7||Math.hypot(c-10.5,u+13.5)<5.5||this._spawnDustPile(c,u,i,e,.75+t()*.75)}}_spawnDustPile(t,e,i,n,r){const a=ie(t,e),o=new V(i,n);o.position.set(t,a-.04,e),o.rotation.y=Math.random()*Math.PI*2,o.scale.setScalar(r),o.castShadow=!0,o.receiveShadow=!0,this.group.add(o),this.dustPiles.push({x:t,y:a,z:e,baseScale:r,hp:1,cleared:!1,mesh:o,jitter:0})}_buildGeodeVeins(){const t=$n(77312),e=new Rt({color:"#ffd166",emissive:"#ff9914",emissiveIntensity:1.15,roughness:.16,metalness:.65}),i=new Rt({color:"#88ecff",emissive:"#22b8e6",emissiveIntensity:1.2,roughness:.1,metalness:.25,transparent:!0,opacity:.9}),n=new Lt(.08,.34,1.45,6);this._spawnGeode(6.5,5.2,"gold",n,e),this._spawnGeode(-6.8,3.8,"ice",n,i);for(let r=0;r<30;r++){const a=t()*Math.PI*2,o=19+t()*(Ac-26),l=Math.cos(a)*o,c=Math.sin(a)*o,u=l<-18||t()>.56?"ice":"gold";this._spawnGeode(l,c,u,n,u==="ice"?i:e)}}_spawnGeode(t,e,i,n,r){const a=ie(t,e),o=new Gt;o.position.set(t,a,e);for(let c=0;c<4;c++){const u=new V(n,r),d=c/4*Math.PI*2+Math.random()*.5;u.position.set(Math.cos(d)*.35,.42,Math.sin(d)*.35),u.rotation.set((Math.random()-.5)*.55,d,(Math.random()-.5)*.55),u.scale.setScalar(.68+Math.random()*.52),o.add(u)}const l=new ti(i==="ice"?"#3dd8ff":"#ffb338",1.8,8);l.position.y=1,o.add(l),this.group.add(o),this.geodes.push({x:t,y:a,z:e,type:i,hp:1,cleared:!1,group:o,light:l,reward:i==="ice"?120:145})}_buildIceGeysers(){const t=[{id:"belva_g",name:"Belva Buzul Gayzeri",x:38,z:34},{id:"neretva_g",name:"Neretva Su Gayzeri",x:-3,z:-56},{id:"polar_g",name:"Buzul Sırtı Gayzeri",x:-56,z:-6},{id:"hellas_g",name:"Hellas Derin Gayzeri",x:-12,z:62}],e=new Rt({map:this.textures.marsAlbedo,normalMap:this.textures.marsNormal,color:"#c76c3f",roughness:.94}),i=new Rt({color:"#88e3ff",emissive:"#1e90c9",emissiveIntensity:.75,roughness:.25});t.forEach(n=>{const r=ie(n.x,n.z),a=new Gt;a.position.set(n.x,r,n.z);const o=new V(new _n(2.3,.7,8,18),i);o.rotation.x=Math.PI*.5,o.position.y=.25,a.add(o);const l=new V(new dn(2.25,1),e);l.scale.set(1.1,.72,1.1),l.position.y=.75,l.castShadow=!0,a.add(l);const c=new Gt,u=new Tr({map:this.textures.softParticleTex,color:"#dff6ff",transparent:!0,opacity:.52,depthWrite:!1}),d=[];for(let p=0;p<14;p++){const _=new go(u.clone());_.userData={phase:p/14},c.add(_),d.push(_)}c.visible=!1,a.add(c);const h=new ti("#52dcff",4.5,18);h.position.y=2.6,a.add(h),this.group.add(a),this.geysers.push({...n,y:r,hp:1,active:!1,group:a,cap:l,steamGroup:c,puffs:d,light:h})})}_buildAbandonedRelics(){const t=[{id:"ares0",name:"Ares-0 İniş Modülü",buff:"+%20 Alet Gücü",buffKey:"power",x:24,z:-18},{id:"lost_rover",name:"Kayıp Keşif Roverı",buff:"+%25 Dron Hızı",buffKey:"drone",x:32,z:22},{id:"relay",name:"Eski İletişim Kulesi",buff:"+%20 Satış Değeri",buffKey:"value",x:-46,z:-18}],e=new Rt({map:this.textures.metalPanelAlbedo,normalMap:this.textures.metalPanelNormal,color:"#cfd6de",roughness:.45,metalness:.45}),i=new Rt({map:this.textures.marsAlbedo,normalMap:this.textures.marsNormal,color:"#c86f3f",roughness:.96,transparent:!0,opacity:.92});t.forEach(n=>{const r=ie(n.x,n.z),a=new Gt;a.position.set(n.x,r,n.z);const o=new Gt;if(n.id==="ares0"){const h=new V(new Lt(1.1,1.5,2,8),e);h.position.y=1.1,h.castShadow=!0,o.add(h),[-1.8,1.8].forEach(p=>{const _=new V(new At(2.2,.1,1.1),new Rt({map:this.textures.solarTex}));_.position.set(p,1.3,0),_.rotation.z=p>0?-.35:.25,o.add(_)}),o.rotation.z=.22}else if(n.id==="lost_rover"){const h=new V(new At(1.6,.7,2.4),e);h.position.y=.65,h.rotation.x=.18,h.castShadow=!0,o.add(h);const p=new V(new Lt(.08,.1,1.5,6),e);p.position.set(.3,1.4,-.7),o.add(p)}else{const h=new V(new Lt(.4,.95,5.2,6),e);h.position.y=2.4,h.rotation.z=-.26,h.castShadow=!0,o.add(h);const p=new V(new Re(1.4,14,8,0,Math.PI*2,0,Math.PI*.4),e);p.position.set(.7,4.6,0),p.rotation.x=Math.PI*.6,o.add(p)}a.add(o);const l=new Zt({color:"#ffae33"}),c=new V(new Re(.24,10,8),l);c.position.y=n.id==="relay"?5.2:2.6,a.add(c);const u=new ti("#ffae33",3.5,16);u.position.y=c.position.y,a.add(u);const d=new V(new dn(n.id==="relay"?2.4:2.2,1),i.clone());d.scale.set(1.25,.72,1.25),d.position.y=.9,a.add(d),this.group.add(a),this.relics.push({...n,y:r,hp:1,restored:!1,group:a,body:o,dustShell:d,beaconMat:l,beaconLight:u})})}_initShardParticles(){this.shardPool=[];const t=new kr(.18,0);for(let e=0;e<42;e++){const i=new V(t,new Zt({color:"#ffd166"}));i.visible=!1,this.scene.add(i),this.shardPool.push({mesh:i,life:0,vel:new I,targetPos:null})}}_burstShards(t,e,i=7,n=null){let r=0;for(const a of this.shardPool)if(!(a.life>0)&&(a.life=.65+Math.random()*.35,a.mesh.visible=!0,a.mesh.material.color.set(e),a.mesh.position.set(t.x,t.y+.5,t.z),a.vel.set((Math.random()-.5)*6,3.5+Math.random()*3.5,(Math.random()-.5)*6),a.targetPos=n,r++,r>=i))break}interactAt(t,e,i,n,r,a){const o=e+.65;for(const l of this.dustPiles)if(!l.cleared&&!(Math.hypot(t.x-l.x,t.z-l.z)>o)&&(l.hp-=i*n*1.35,l.jitter=1,l.hp<=0)){l.cleared=!0,l.mesh.visible=!1,this.combo=Math.min(5,this.combo+1),this.comboTimer=4.2;const c=(12+Math.round(l.baseScale*8))*this.combo;this._burstShards(l,"#d97a45",5,r),a({type:"pile",pos:{x:l.x,y:l.y+1,z:l.z},kg:4.5*l.baseScale,credits:c,combo:this.combo})}for(const l of this.geodes)l.cleared||Math.hypot(t.x-l.x,t.z-l.z)>o||(l.hp-=i*n*.85,l.group.position.x=l.x+(Math.random()-.5)*.14,l.hp<=0&&(l.cleared=!0,l.group.visible=!1,this._burstShards(l,l.type==="ice"?"#52dcff":"#ffd166",10,r),a({type:"geode",geodeType:l.type,pos:{x:l.x,y:l.y+1.2,z:l.z},credits:l.reward})));for(const l of this.geysers)l.active||Math.hypot(t.x-l.x,t.z-l.z)>o+1.6||(l.hp-=i*n*.42,l.cap.position.x=(Math.random()-.5)*.18,l.hp<=0&&(l.active=!0,l.cap.visible=!1,l.steamGroup.visible=!0,this._burstShards(l,"#70e8ff",14,null),a({type:"geyser",id:l.id,name:l.name,pos:{x:l.x,y:l.y+3,z:l.z},credits:350,terraBonus:.04})));for(const l of this.relics)l.restored||Math.hypot(t.x-l.x,t.z-l.z)>o+1.8||(l.hp-=i*n*.36,l.hp<=0&&(l.restored=!0,l.dustShell.visible=!1,l.beaconMat.color.set("#46e0b8"),l.beaconLight.color.set("#46e0b8"),this._burstShards(l,"#46e0b8",14,null),a({type:"relic",id:l.id,name:l.name,buff:l.buff,buffKey:l.buffKey,pos:{x:l.x,y:l.y+3,z:l.z},credits:450})))}update(t,e){this.comboTimer>0&&(this.comboTimer-=t,this.comboTimer<=0&&(this.combo=0));for(const i of this.dustPiles)if(!i.cleared&&(i.jitter>0||i.hp<1)){const n=Math.max(.2,i.hp)*i.baseScale,r=i.jitter*.08;i.mesh.scale.set(n*(1+Math.sin(e*28)*r),n*(1-Math.sin(e*28)*r*.5),n),i.jitter=Math.max(0,i.jitter-t*4.5)}for(let i=0;i<this.geodes.length;i++){const n=this.geodes[i];n.cleared||(n.light.intensity=1.5+Math.sin(e*3.2+i)*.65)}for(const i of this.geysers){if(!i.active){i.light.intensity=2+Math.sin(e*2.5)*.8;continue}i.light.intensity=5.5+Math.sin(e*7)*1.2;for(const n of i.puffs){n.userData.phase=(n.userData.phase+t*.65)%1;const r=n.userData.phase;n.position.set(Math.sin(e*2+r*6)*r*1.8,.6+r*18,Math.cos(e*1.8+r*5)*r*1.8);const a=1.6+r*5.2;n.scale.set(a,a*1.25,a),n.material.opacity=(1-r)*.58}}for(const i of this.relics)if(i.restored)i.beaconLight.intensity=3.2+Math.sin(e*2)*.6,i.id==="relay"&&(i.body.rotation.y+=t*.3);else{const n=Math.max(.15,i.hp);i.dustShell.scale.set(1.25*n,.72*n,1.25*n),i.dustShell.material.opacity=.25+n*.67,i.beaconLight.intensity=Math.sin(e*5.2)>0?4.2:.6}for(const i of this.shardPool)if(!(i.life<=0)){if(i.life-=t,i.targetPos){const n=i.targetPos.x-i.mesh.position.x,r=i.targetPos.y+1.1-i.mesh.position.y,a=i.targetPos.z-i.mesh.position.z;i.mesh.position.x+=n*Math.min(1,t*6.5),i.mesh.position.y+=r*Math.min(1,t*6.5),i.mesh.position.z+=a*Math.min(1,t*6.5)}else i.vel.y-=9.5*t,i.mesh.position.addScaledVector(i.vel,t);i.mesh.rotation.x+=t*6,i.mesh.rotation.y+=t*8,i.life<=0&&(i.mesh.visible=!1)}}getWaypoints(){const t=[];for(const e of this.geysers)e.active||t.push({id:e.id,label:e.name,kind:"geyser",x:e.x,y:e.y+3.2,z:e.z,pct:Math.round((1-e.hp)*100)});for(const e of this.relics)e.restored||t.push({id:e.id,label:e.name,kind:"relic",x:e.x,y:e.y+3.4,z:e.z,pct:Math.round((1-e.hp)*100)});return t}getCounts(){return{geyserCount:this.geysers.filter(t=>t.active).length,relicCount:this.relics.filter(t=>t.restored).length,buffs:this.relics.filter(t=>t.restored).map(t=>t.buffKey)}}exportState(){return{geysers:this.geysers.filter(t=>t.active).map(t=>t.id),relics:this.relics.filter(t=>t.restored).map(t=>t.id)}}importState(t){t&&((t.geysers||[]).forEach(e=>{const i=this.geysers.find(n=>n.id===e);i&&(i.active=!0,i.hp=0,i.cap.visible=!1,i.steamGroup.visible=!0)}),(t.relics||[]).forEach(e=>{const i=this.relics.find(n=>n.id===e);i&&(i.restored=!0,i.hp=0,i.dustShell.visible=!1,i.beaconMat.color.set("#46e0b8"),i.beaconLight.color.set("#46e0b8"))}))}resetAll(){this.combo=0,this.comboTimer=0;for(const t of this.dustPiles)t.cleared=!1,t.hp=1,t.jitter=0,t.mesh.visible=!0,t.mesh.scale.setScalar(t.baseScale);for(const t of this.geodes)t.cleared=!1,t.hp=1,t.group.visible=!0,t.group.position.x=t.x;for(const t of this.geysers)t.active=!1,t.hp=1,t.cap.visible=!0,t.cap.position.x=0,t.steamGroup.visible=!1;for(const t of this.relics)t.restored=!1,t.hp=1,t.dustShell.visible=!0,t.dustShell.scale.set(1.25,.72,1.25),t.dustShell.material.opacity=.92,t.beaconMat.color.set("#ffae33"),t.beaconLight.color.set("#ffae33")}}const{PLAYABLE_RADIUS:vg}=oe;function Mg(){const s=[],t=[];for(let i=0;i<3;i++){const n=i/3*Math.PI,r=Math.cos(n),a=Math.sin(n),o=.16,l=.65+i%2*.14,c=.12;s.push(-r*o,0,-a*o,r*o,0,a*o,a*c,l,-r*c),t.push(0,1,0,0,1,0,0,1,0)}const e=new me;return e.setAttribute("position",new jt(s,3)),e.setAttribute("normal",new jt(t,3)),e}class Sg{constructor(t,e){this.scene=t,this.terrain=e,this.group=new Gt,this.scene.add(this.group),this.dummy=new Ce,this.cursor=0,this._initGrass(),this._initShrubs(),this._initWildflowers(),this._initTrees()}_buildCandidateList(t,e,i=14,n=.36){const r=$n(e),a=[],o=new I;let l=0;for(;a.length<t&&l<t*5;){l++;const c=r()*Math.PI*2,u=i+Math.pow(r(),.65)*(vg-i-3),d=Math.cos(c)*u,h=Math.sin(c)*u;Math.hypot(d,h+6)<11||d>6&&d<18&&h>-16&&h<12||Math.hypot(d+10,h+9)<8.5||(Hr(d,h,o),!(1-o.y>n)&&a.push({x:d,y:ie(d,h),z:h,rotY:r()*Math.PI*2,targetScale:.75+r()*.65,curScale:0,swayOffset:r()*Math.PI*2}))}return a}_initGrass(){this.grassList=this._buildCandidateList(1500,12004,12,.38);const t=Mg(),e=new Rt({color:"#5c8f43",roughness:.88,side:De});this.grassMesh=new hn(t,e,this.grassList.length),this.grassMesh.receiveShadow=!0,this.grassMesh.frustumCulled=!1;const i=new xt;for(let n=0;n<this.grassList.length;n++){this.dummy.position.set(this.grassList[n].x,this.grassList[n].y,this.grassList[n].z),this.dummy.scale.set(0,0,0),this.dummy.updateMatrix(),this.grassMesh.setMatrixAt(n,this.dummy.matrix);const r=n*.618033%1;i.setHSL(.24+(r-.5)*.08,.36+(r-.5)*.14,.34+r*.15),this.grassMesh.setColorAt(n,i)}this.grassMesh.instanceMatrix.needsUpdate=!0,this.grassMesh.instanceColor&&(this.grassMesh.instanceColor.needsUpdate=!0),this.group.add(this.grassMesh)}_initShrubs(){this.shrubList=this._buildCandidateList(360,22019,15,.34);const t=new dn(.56,1);t.scale(1.22,.78,1.08),t.translate(0,.34,0);const e=new Rt({color:"#426e34",roughness:.9});this.shrubMesh=new hn(t,e,this.shrubList.length),this.shrubMesh.castShadow=!0,this.shrubMesh.receiveShadow=!0,this.shrubMesh.frustumCulled=!1;const i=new xt;for(let n=0;n<this.shrubList.length;n++){this.dummy.position.set(this.shrubList[n].x,this.shrubList[n].y,this.shrubList[n].z),this.dummy.scale.set(0,0,0),this.dummy.updateMatrix(),this.shrubMesh.setMatrixAt(n,this.dummy.matrix);const r=n*.3819%1;i.setHSL(.26+(r-.5)*.06,.34,.27+r*.14),this.shrubMesh.setColorAt(n,i)}this.shrubMesh.instanceMatrix.needsUpdate=!0,this.shrubMesh.instanceColor&&(this.shrubMesh.instanceColor.needsUpdate=!0),this.group.add(this.shrubMesh)}_initWildflowers(){this.flowerList=this._buildCandidateList(420,44123,14,.36);const t=new kr(.22,0);t.scale(1.15,.55,1.15),t.translate(0,.44,0);const e=new Rt({color:"#ffffff",roughness:.65});this.flowerMesh=new hn(t,e,this.flowerList.length),this.flowerMesh.frustumCulled=!1;const i=["#f7d265","#e8eef5","#87b8f5","#f29e6d","#e5c8f0"],n=new xt;for(let r=0;r<this.flowerList.length;r++)this.dummy.position.set(this.flowerList[r].x,this.flowerList[r].y,this.flowerList[r].z),this.dummy.scale.set(0,0,0),this.dummy.updateMatrix(),this.flowerMesh.setMatrixAt(r,this.dummy.matrix),n.set(i[r%i.length]),this.flowerMesh.setColorAt(r,n);this.flowerMesh.instanceMatrix.needsUpdate=!0,this.flowerMesh.instanceColor&&(this.flowerMesh.instanceColor.needsUpdate=!0),this.group.add(this.flowerMesh)}_initTrees(){this.treeList=this._buildCandidateList(240,33091,20,.28);const t=new Lt(.14,.24,2.2,6);t.translate(0,1.05,0);const e=new Rt({color:"#5c4230",roughness:.95}),i=new Bi(1.48,3,7);i.translate(0,2.95,0);const n=new Bi(1.06,2.5,7);n.translate(0,4.45,0);const r=new Rt({color:"#2b5930",roughness:.88}),a=this.treeList.length;this.trunkMesh=new hn(t,e,a),this.crownLowerMesh=new hn(i,r,a),this.crownUpperMesh=new hn(n,r,a),[this.trunkMesh,this.crownLowerMesh,this.crownUpperMesh].forEach(l=>{l.castShadow=!0,l.receiveShadow=!0,l.frustumCulled=!1});const o=new xt;for(let l=0;l<a;l++){this.dummy.position.set(this.treeList[l].x,this.treeList[l].y,this.treeList[l].z),this.dummy.scale.set(0,0,0),this.dummy.updateMatrix(),this.trunkMesh.setMatrixAt(l,this.dummy.matrix),this.crownLowerMesh.setMatrixAt(l,this.dummy.matrix),this.crownUpperMesh.setMatrixAt(l,this.dummy.matrix);const c=l*.713%1;o.setHSL(.28+(c-.5)*.08,.36,.23+c*.14),this.crownLowerMesh.setColorAt(l,o),this.crownUpperMesh.setColorAt(l,o.clone().offsetHSL(0,.04,.06))}this.trunkMesh.instanceMatrix.needsUpdate=!0,this.crownLowerMesh.instanceMatrix.needsUpdate=!0,this.crownUpperMesh.instanceMatrix.needsUpdate=!0,this.crownLowerMesh.instanceColor&&(this.crownLowerMesh.instanceColor.needsUpdate=!0),this.crownUpperMesh.instanceColor&&(this.crownUpperMesh.instanceColor.needsUpdate=!0),this.group.add(this.trunkMesh,this.crownLowerMesh,this.crownUpperMesh)}_updatePool(t,e,i,n,r,a,o,l,c,u=null,d=0,h=0){let p=!1;const _=this.cursor%t.length,y=Math.min(l,t.length);for(let g=0;g<y;g++){const m=(_+g)%t.length,S=t[m],A=S.y>n+.55,x=this.terrain.sampleCleanAt(S.x,S.z),b=A&&x.clean>=r&&(x.veg>=a||i>=o)?S.targetScale*te(.45+Math.max(x.veg,i)*.65,.45,1.15):0;if(Math.abs(b-S.curScale)>.008){S.curScale+=(b-S.curScale)*Math.min(1,c*6),S.curScale<.01&&(S.curScale=0);const f=S.curScale,M=h>0&&f>.1?Math.sin(d*1.45+S.swayOffset)*h:0;if(this.dummy.position.set(S.x,S.y-.03,S.z),this.dummy.rotation.set(M,S.rotY,M*.6),this.dummy.scale.set(f,f,f),this.dummy.updateMatrix(),e.setMatrixAt(m,this.dummy.matrix),u)for(const C of u)C.setMatrixAt(m,this.dummy.matrix);p=!0}}if(p&&(e.instanceMatrix.needsUpdate=!0,u))for(const g of u)g.instanceMatrix.needsUpdate=!0}update(t,e,i,n){this._updatePool(this.grassList,this.grassMesh,i,n,.4,.15,.15,220,t,null,e,.06),this._updatePool(this.shrubList,this.shrubMesh,i,n,.5,.32,.3,90,t,null,e,.02),this._updatePool(this.flowerList,this.flowerMesh,i,n,.52,.42,.44,100,t,null,e,.04),this._updatePool(this.treeList,this.trunkMesh,i,n,.54,.48,.48,60,t,[this.crownLowerMesh,this.crownUpperMesh],e,.015),this.cursor+=90}forceSyncAll(t,e){this._updatePool(this.grassList,this.grassMesh,t,e,.4,.15,.15,this.grassList.length,1),this._updatePool(this.shrubList,this.shrubMesh,t,e,.5,.32,.3,this.shrubList.length,1),this._updatePool(this.flowerList,this.flowerMesh,t,e,.52,.42,.44,this.flowerList.length,1),this._updatePool(this.treeList,this.trunkMesh,t,e,.54,.48,.48,this.treeList.length,1,[this.crownLowerMesh,this.crownUpperMesh])}}const{PLAYABLE_RADIUS:Rc,MARS_GRAVITY:Cc}=oe;class yg{constructor(t,e,i){this.scene=t,this.camera=e,this.textures=i,this.pos=new I(0,ie(0,10.5),10.5),this.vel=new I,this.yaw=0,this.pitch=-.24,this.grounded=!0,this.thirdPerson=!1,this.eyeHeight=1.72,this.bobTime=0,this.sweepAnim=0,this.jetpackActive=!1,this.shake=0,this.mesh=this._buildAstronautMesh(),this.mesh.position.copy(this.pos),this.scene.add(this.mesh),this.viewModelRoot=new Gt,this.viewModelRoot.position.set(.32,-.28,-.52),this.camera.add(this.viewModelRoot),this.toolModels={},this._buildToolViewModels(),this.setActiveTool("brush"),this._initParticles(),this._initActiveBeamFX()}_buildAstronautMesh(){var m;const t=new Gt,e=new Rt({map:(m=this.textures)==null?void 0:m.metalPanelAlbedo,color:"#f0f3f7",roughness:.42,metalness:.14}),i=new Rt({color:"#df6c36",roughness:.46,metalness:.18}),n=new Rt({color:"#2b323b",roughness:.52,metalness:.55}),r=new Rt({color:"#f0b848",roughness:.08,metalness:.96,emissive:"#4f3305",emissiveIntensity:.25}),a=new Cr(.14,.46,5,8);this.leftLeg=new V(a,e),this.leftLeg.position.set(-.18,.42,0),this.leftLeg.castShadow=!0,t.add(this.leftLeg),this.rightLeg=new V(a,e),this.rightLeg.position.set(.18,.42,0),this.rightLeg.castShadow=!0,t.add(this.rightLeg);const o=new At(.24,.14,.34),l=new V(o,n);l.position.set(-.18,.08,-.04),t.add(l);const c=new V(o,n);c.position.set(.18,.08,-.04),t.add(c);const u=new V(new At(.58,.68,.36),e);u.position.set(0,1.12,0),u.castShadow=!0,t.add(u);const d=new V(new At(.6,.14,.38),i);d.position.set(0,1.24,0),t.add(d);const h=new Cr(.1,.42,4,8);this.leftArm=new V(h,e),this.leftArm.position.set(-.38,1.1,0),this.leftArm.rotation.z=.15,this.leftArm.castShadow=!0,t.add(this.leftArm),this.rightArm=new V(h,e),this.rightArm.position.set(.38,1.1,.12),this.rightArm.rotation.x=-.5,this.rightArm.castShadow=!0,t.add(this.rightArm);const p=new V(new Re(.27,16,12),e);p.position.set(0,1.72,0),p.castShadow=!0,t.add(p);const _=new V(new Re(.215,14,10),r);_.position.set(0,1.72,-.11),t.add(_);const y=new V(new At(.46,.62,.28),e);y.position.set(0,1.18,.3),y.castShadow=!0,t.add(y);const g=new V(new At(.14,.42,.05),n);return g.position.set(0,1.18,.44),t.add(g),this.backpackFillMat=new Zt({color:"#e59a47"}),this.backpackFill=new V(new At(.1,.36,.06),this.backpackFillMat),this.backpackFill.position.set(0,1.02,.45),t.add(this.backpackFill),t}_buildToolViewModels(){var C,T,P,N;const t=new Rt({map:(C=this.textures)==null?void 0:C.metalPanelAlbedo,normalMap:(T=this.textures)==null?void 0:T.metalPanelNormal,color:"#343d48",roughness:.42,metalness:.72}),e=new Rt({map:(P=this.textures)==null?void 0:P.metalPanelAlbedo,normalMap:(N=this.textures)==null?void 0:N.metalPanelNormal,color:"#e8edf2",roughness:.38,metalness:.25}),i=new Rt({color:"#df6c36",roughness:.42,metalness:.22}),n=new Rt({color:"#b56e3f",roughness:.9}),r=new Gt,a=new V(new At(.05,.05,.56),i);a.position.set(0,0,-.12),r.add(a);const o=new V(new At(.095,.04,.17),e);o.position.set(0,.01,-.44),r.add(o);const l=new V(new At(.085,.075,.15),n);l.position.set(0,-.04,-.44),r.add(l),this.toolModels.brush=r;const c=new Gt,u=new V(new Lt(.022,.025,.95,10),t);u.rotation.x=Math.PI*.42,u.position.set(0,-.04,-.25),c.add(u);const d=new V(new At(.44,.06,.12),i);d.position.set(0,-.15,-.68),c.add(d);const h=new V(new At(.42,.1,.09),t);h.position.set(0,-.22,-.68),c.add(h),this.toolModels.broom=c;const p=new Gt,_=new V(new Lt(.08,.1,.52,12),e);_.rotation.x=Math.PI*.48,_.position.set(0,0,-.14),p.add(_);const y=new V(new Lt(.106,.106,.08,12),new Zt({color:"#58e2ff"}));y.rotation.x=Math.PI*.48,y.position.set(0,0,-.24),p.add(y);const g=new V(new At(.32,.07,.16),t);g.position.set(0,-.04,-.48),p.add(g),this.toolModels.vacuum=p;const m=new Gt,S=new V(new At(.14,.15,.52),e);S.position.set(0,0,-.18),m.add(S);const A=new V(new Re(.095,14,10),new Zt({color:"#61f592"}));A.position.set(0,.11,-.15),m.add(A);const x=new V(new Lt(.04,.065,.34,10),t);x.rotation.x=Math.PI*.5,x.position.set(0,0,-.52),m.add(x),this.toolModels.plasma=m;const v=new Gt,b=new V(new At(.16,.16,.62),t);b.position.set(0,0,-.22),v.add(b);const f=new Zt({color:"#78d2ff"});[-.18,-.34,-.48].forEach(D=>{const O=new V(new _n(.105,.02,8,16),f);O.position.set(0,0,D),v.add(O)});const M=new V(new Lt(.028,.052,.22,10),e);M.rotation.x=Math.PI*.5,M.position.set(0,0,-.62),v.add(M),this.toolModels.laser=v;for(const D of Object.keys(this.toolModels))this.toolModels[D].visible=!1,this.viewModelRoot.add(this.toolModels[D])}_initParticles(){var e;this.pCount=180,this.pPos=new Float32Array(this.pCount*3),this.pVel=new Float32Array(this.pCount*3),this.pLife=new Float32Array(this.pCount),this.pTarget=new Uint8Array(this.pCount),this.pIdx=0;const t=new me;t.setAttribute("position",new Ke(this.pPos,3)),this.pMat=new Br({color:"#e5945c",map:(e=this.textures)==null?void 0:e.softParticleTex,size:.55,transparent:!0,opacity:.85,depthWrite:!1}),this.particles=new zo(t,this.pMat),this.particles.frustumCulled=!1,this.scene.add(this.particles)}_initActiveBeamFX(){const t=new Lt(.04,.09,1,10,1,!0);t.rotateX(Math.PI*.5),this.beamMat=new Zt({color:"#61f592",transparent:!0,opacity:.65,depthWrite:!1,blending:Ji}),this.beamMesh=new V(t,this.beamMat),this.beamMesh.visible=!1,this.scene.add(this.beamMesh),this.impactLight=new ti("#61f592",0,14),this.scene.add(this.impactLight)}addShake(t){this.shake=Math.min(.45,Math.max(this.shake,t))}getMuzzleWorldPos(t=new I){if(this.thirdPerson)return t.set(this.pos.x+Math.cos(this.yaw)*.45,this.pos.y+1.15,this.pos.z-Math.sin(this.yaw)*.45);this.viewModelRoot.getWorldPosition(t);const e=new I(0,0,-.58).applyQuaternion(this.camera.quaternion);return t.add(e)}emitSweepParticles(t,e,i=5){const n=Ai.find(a=>a.id===e)||Ai[0];this.pMat.color.set(n.bioBoost>.45?n.color:"#e28d54");const r=e==="vacuum";for(let a=0;a<i;a++){const o=this.pIdx%this.pCount;this.pIdx++;const l=Math.random()*1.15,c=Math.random()*Math.PI*2;this.pPos[o*3]=t.x+Math.cos(c)*l,this.pPos[o*3+1]=t.y+.1+Math.random()*.25,this.pPos[o*3+2]=t.z+Math.sin(c)*l,this.pVel[o*3]=(Math.random()-.5)*3,this.pVel[o*3+1]=1.6+Math.random()*2.5,this.pVel[o*3+2]=(Math.random()-.5)*3,this.pLife[o]=.42+Math.random()*.35,this.pTarget[o]=r?1:0}}setActiveTool(t){this.activeToolId=t;for(const e of Object.keys(this.toolModels))this.toolModels[e].visible=e===t}updateBeamFX(t,e,i){if(!t||!e||i!=="vacuum"&&i!=="plasma"&&i!=="laser"){this.beamMesh.visible=!1,this.impactLight.intensity=0;return}const n=this.getMuzzleWorldPos(this._mTmp||(this._mTmp=new I)),r=n.distanceTo(e);this.beamMesh.visible=!0,this.beamMesh.position.lerpVectors(n,e,.5),this.beamMesh.lookAt(e),i==="vacuum"?(this.beamMat.color.set("#58e2ff"),this.beamMat.opacity=.32,this.beamMesh.scale.set(2.8,2.8,r),this.impactLight.color.set("#58e2ff"),this.impactLight.intensity=3.5):i==="plasma"?(this.beamMat.color.set("#61f592"),this.beamMat.opacity=.45,this.beamMesh.scale.set(3.4,3.4,r),this.impactLight.color.set("#61f592"),this.impactLight.intensity=5.5):(this.beamMat.color.set("#78d2ff"),this.beamMat.opacity=.85,this.beamMesh.scale.set(1.2,1.2,r),this.impactLight.color.set("#ffaa52"),this.impactLight.intensity=8.5),this.impactLight.position.set(e.x,e.y+.5,e.z)}updateParticles(t){const e=this.getMuzzleWorldPos(this._pMuz||(this._pMuz=new I));let i=!1;for(let n=0;n<this.pCount;n++){if(this.pLife[n]<=0){this.pPos[n*3+1]=-999;continue}this.pLife[n]-=t,this.pTarget[n]===1?(this.pPos[n*3]+=(e.x-this.pPos[n*3])*Math.min(1,t*8),this.pPos[n*3+1]+=(e.y-this.pPos[n*3+1])*Math.min(1,t*8),this.pPos[n*3+2]+=(e.z-this.pPos[n*3+2])*Math.min(1,t*8)):(this.pVel[n*3+1]-=4.8*t,this.pPos[n*3]+=this.pVel[n*3]*t,this.pPos[n*3+1]+=this.pVel[n*3+1]*t,this.pPos[n*3+2]+=this.pVel[n*3+2]*t),i=!0}i&&(this.particles.geometry.attributes.position.needsUpdate=!0)}update(t,e,i,n,r,a){this.updateParticles(t),this.shake=Math.max(0,this.shake-t*1.4);const o=te(r,0,1);if(this.backpackFill.scale.y=Math.max(.05,o),this.backpackFill.position.y=1+o*.18,o>=.92?this.backpackFillMat.color.set("#e05348"):o>=.65?this.backpackFillMat.color.set("#e7b857"):this.backpackFillMat.color.set("#55c78a"),a){this.mesh.visible=!1,this.viewModelRoot.visible=!1,this.beamMesh.visible=!1,this.impactLight.intensity=0;return}const l=7.6+(i-1)*1.45,c=e.sprint?1.55:1,u=new I(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),d=new I(Math.cos(this.yaw),0,-Math.sin(this.yaw)),h=new I;e.forward&&h.add(u),e.backward&&h.sub(u),e.right&&h.add(d),e.left&&h.sub(d);const p=h.lengthSq()>.001;p&&h.normalize().multiplyScalar(l*c),this.pos.x+=h.x*t,this.pos.z+=h.z*t;const _=Math.hypot(this.pos.x,this.pos.z);if(_>Rc-1.5){const S=(Rc-1.5)/_;this.pos.x*=S,this.pos.z*=S}const y=ie(this.pos.x,this.pos.z);if(e.jump&&this.grounded?(this.vel.y=6.2,this.grounded=!1):e.jump&&!this.grounded&&i>=2&&this.vel.y<5.5?(this.vel.y+=(Cc+4.8+i*.9)*t,this.jetpackActive=!0):this.jetpackActive=!1,this.vel.y-=Cc*t,this.pos.y+=this.vel.y*t,this.pos.y<=y&&(this.pos.y=y,this.vel.y=0,this.grounded=!0),this.mesh.visible=this.thirdPerson,this.mesh.position.copy(this.pos),this.mesh.rotation.y=this.yaw,p&&this.grounded){this.bobTime+=t*(e.sprint?12:8.5);const S=Math.sin(this.bobTime)*.48;this.leftLeg.rotation.x=S,this.rightLeg.rotation.x=-S,this.leftArm.rotation.x=-S*.65}else this.leftLeg.rotation.x*=.85,this.rightLeg.rotation.x*=.85,this.leftArm.rotation.x*=.85;n?(this.sweepAnim+=t*13,this.rightArm.rotation.x=-.75+Math.sin(this.sweepAnim)*.25,this.rightArm.rotation.z=Math.cos(this.sweepAnim*.8)*.25):(this.rightArm.rotation.x+=(-.45-this.rightArm.rotation.x)*.15,this.rightArm.rotation.z+=(0-this.rightArm.rotation.z)*.15);const g=(Math.random()-.5)*this.shake,m=(Math.random()-.5)*this.shake;if(this.thirdPerson){this.viewModelRoot.visible=!1;const S=5.6,A=2.7-this.pitch*3,x=this.pos.x+Math.sin(this.yaw)*S,v=this.pos.z+Math.cos(this.yaw)*S,b=Math.max(ie(x,v)+.9,this.pos.y+A);this.camera.position.lerp(new I(x+g,b+m,v),Math.min(1,t*12)),this.camera.lookAt(this.pos.x,this.pos.y+1.45,this.pos.z)}else{this.viewModelRoot.visible=!0;const S=p&&this.grounded?Math.abs(Math.sin(this.bobTime))*.05:0;this.camera.position.set(this.pos.x+g,this.pos.y+this.eyeHeight+S+m,this.pos.z);const A=new Si().setFromEuler(new Wi(this.pitch,this.yaw,0,"YXZ"));this.camera.quaternion.copy(A);const x=n?Math.sin(this.sweepAnim)*.08:0,v=n?Math.abs(Math.cos(this.sweepAnim))*.035:0;this.viewModelRoot.position.set(.32+x,-.28-S*.6-v,-.52+(n?-.04:0)),this.viewModelRoot.rotation.set(n?-.14:0,n?Math.sin(this.sweepAnim)*.16:0,0)}}}const{PLAYABLE_RADIUS:Pc}=oe;class bg{constructor(t,e){this.scene=t,this.textures=e,this.vehicles=new Map,this.normalTmp=new I,this.upVec=new I(0,1,0),this.quatAlign=new Si,this.quatYaw=new Si,this.wakeCount=90,this.wPos=new Float32Array(this.wakeCount*3),this.wLife=new Float32Array(this.wakeCount),this.wIdx=0;const i=new me;i.setAttribute("position",new Ke(this.wPos,3)),this.wakePts=new zo(i,new Br({color:"#df8c56",map:e==null?void 0:e.softParticleTex,size:1.45,transparent:!0,opacity:.55,depthWrite:!1})),this.wakePts.frustumCulled=!1,this.scene.add(this.wakePts)}unlockVehicle(t){if(this.vehicles.has(t))return this.vehicles.get(t);const e=qo.find(a=>a.id===t);if(!e)return null;const i=t==="heavyCrawler"?this._buildHeavyCrawler():this._buildMiniRover(),n=new I(e.spawnPos.x,ie(e.spawnPos.x,e.spawnPos.z),e.spawnPos.z);i.group.position.copy(n),this.scene.add(i.group);const r={id:t,meta:e,group:i.group,wheels:i.wheels,brush:i.brush,fillBar:i.fillBar,fillMat:i.fillMat,headLight:i.headLight,beaconMat:i.beaconMat,pos:n,yaw:0,speed:0,cargo:0};return this.vehicles.set(t,r),r}_buildMiniRover(){var v,b;const t=new Gt,e=new Rt({map:(v=this.textures)==null?void 0:v.metalPanelAlbedo,normalMap:(b=this.textures)==null?void 0:b.metalPanelNormal,color:"#e8edf2",roughness:.4,metalness:.25}),i=new Rt({color:"#df6c36",roughness:.45,metalness:.2}),n=new Rt({color:"#2b323b",roughness:.65,metalness:.5}),r=new Rt({color:"#20242a",roughness:.9}),a=new V(new At(2.1,.72,3.2),e);a.position.set(0,.92,0),a.castShadow=!0,a.receiveShadow=!0,t.add(a);const o=new V(new At(2.12,.35,1),i);o.position.set(0,1.15,-1),t.add(o);const l=new V(new At(.85,.55,.75),n);l.position.set(0,1.5,-.2),t.add(l);const c=new V(new At(1.1,.08,1.1),n);c.position.set(0,2.35,-.1),t.add(c);const u=new Zt({color:"#ffbb33"}),d=new V(new Re(.14,8,6),u);d.position.set(0,2.5,-.1),t.add(d),[-.5,.5].forEach(f=>{const M=new V(new Lt(.05,.05,1.1,6),n);M.position.set(f,1.8,.35),t.add(M)});const h=new V(new At(1.85,.75,1.35),n);h.position.set(0,1.62,.9),h.castShadow=!0,t.add(h);const p=new Zt({color:"#55c78a"}),_=new V(new At(1.6,.14,.08),p);_.position.set(0,1.65,1.6),t.add(_);const y=[],g=new Lt(.54,.54,.42,16).rotateZ(Math.PI*.5);[[-1.25,.54,-1.05],[1.25,.54,-1.05],[-1.25,.54,1.05],[1.25,.54,1.05]].forEach(([f,M,C])=>{const T=new V(g,r);T.position.set(f,M,C),T.castShadow=!0,t.add(T),y.push(T)});const m=new Gt;m.position.set(0,.34,-2.05);const S=new V(new Lt(.28,.28,3.6,12).rotateZ(Math.PI*.5),i);m.add(S),m.add(new V(new At(3.65,.65,.12),n)),t.add(m);const A=new Zt({color:"#fff3c4"});[-.75,.75].forEach(f=>{const M=new V(new At(.28,.16,.1),A);M.position.set(f,1.15,-1.62),t.add(M)});const x=new ti("#fff0c8",2,18);return x.position.set(0,1.4,-3.5),t.add(x),{group:t,wheels:y,brush:m,fillBar:_,fillMat:p,headLight:x,beaconMat:u}}_buildHeavyCrawler(){var x,v;const t=new Gt,e=new Rt({map:(x=this.textures)==null?void 0:x.metalPanelAlbedo,normalMap:(v=this.textures)==null?void 0:v.metalPanelNormal,color:"#e6eaee",roughness:.42,metalness:.32}),i=new Rt({color:"#3b9cd9",roughness:.35,metalness:.4}),n=new Rt({color:"#272f38",roughness:.55,metalness:.65}),r=new Rt({color:"#ffcb73",roughness:.12,metalness:.9,transparent:!0,opacity:.78}),a=new Rt({color:"#1b1f24",roughness:.92}),o=new V(new At(3.4,1.4,5.8),e);o.position.set(0,1.55,0),o.castShadow=!0,t.add(o);const l=new V(new At(3,1.35,2.2),r);l.position.set(0,2.75,-1.45),t.add(l);const c=new V(new At(3.2,.25,2.4),i);c.position.set(0,3.48,-1.45),t.add(c);const u=new Zt({color:"#58e2ff"}),d=new V(new Re(.22,8,6),u);d.position.set(0,3.8,-1.45),t.add(d);const h=new V(new At(3.15,1.65,3.1),n);h.position.set(0,2.85,1.2),h.castShadow=!0,t.add(h);const p=new Zt({color:"#55c78a"}),_=new V(new At(2.6,.22,.12),p);_.position.set(0,2.85,2.8),t.add(_);const y=[],g=new Lt(.86,.86,.65,18).rotateZ(Math.PI*.5);[-2.05,2.05].forEach(b=>{[-1.95,0,1.95].forEach(f=>{const M=new V(g,a);M.position.set(b,.86,f),M.castShadow=!0,t.add(M),y.push(M)})});const m=new Gt;m.position.set(0,.52,-3.45),m.add(new V(new At(7.2,.38,.85),i));const S=new V(new Lt(.28,.28,7,12).rotateZ(Math.PI*.5),new Zt({color:"#61f592"}));S.position.y=-.22,m.add(S),t.add(m);const A=new ti("#d8f4ff",3,26);return A.position.set(0,2.5,-5),t.add(A),{group:t,wheels:y,brush:m,fillBar:_,fillMat:p,headLight:A,beaconMat:u}}_emitWake(t,e,i){const n=this.wIdx%this.wakeCount;this.wIdx++,this.wPos[n*3]=t+(Math.random()-.5)*2,this.wPos[n*3+1]=e+.35+Math.random()*.3,this.wPos[n*3+2]=i+(Math.random()-.5)*2,this.wLife[n]=.8}getNearestVehicle(t,e,i=6.5){let n=null,r=i;for(const a of this.vehicles.values()){const o=Math.hypot(a.pos.x-t,a.pos.z-e);o<r&&(r=o,n=a)}return n}updateActiveVehicle(t,e,i,n,r,a=0){const o=e.id==="heavyCrawler"?14:20,l=e.meta.maxSpeed,c=e.id==="heavyCrawler"?1.45:2.1;if(i.forward?e.speed+=o*t:i.backward?e.speed-=o*.75*t:e.speed*=Math.pow(.18,t),e.speed=te(e.speed,-l*.55,l),Math.abs(e.speed)>.25){const N=e.speed>=0?1:-1;i.left&&(e.yaw+=c*N*t),i.right&&(e.yaw-=c*N*t)}const u=-Math.sin(e.yaw),d=-Math.cos(e.yaw);e.pos.x+=u*e.speed*t,e.pos.z+=d*e.speed*t;const h=Math.hypot(e.pos.x,e.pos.z);if(h>Pc-3){const N=(Pc-3)/h;e.pos.x*=N,e.pos.z*=N,e.speed*=.2}e.pos.y=ie(e.pos.x,e.pos.z),this._applyPose(e);for(const N of e.wheels)N.rotation.x-=e.speed*t*1.4;e.brush&&(e.brush.rotation.x-=(2.5+Math.abs(e.speed)*1.6)*t),e.headLight.intensity=1.5+a*14,Math.abs(e.speed)>1.8&&this._emitWake(e.pos.x-u*1.8,e.pos.y,e.pos.z-d*1.8);const p=te(e.cargo/e.meta.tankCap,0,1);e.fillBar.scale.x=Math.max(.05,p),e.fillMat.color.set(p>=.92?"#e05348":p>=.65?"#e7b857":"#55c78a");let _=0,y=0,g="jezero";const m=e.id==="heavyCrawler"?3.5:2.1,S=Math.cos(e.yaw),A=-Math.sin(e.yaw),x=e.id==="heavyCrawler"?5:3,v=e.meta.sweepWidth*.44,b=e.id==="heavyCrawler"?2.4:1.75;if(e.cargo<e.meta.tankCap&&(Math.abs(e.speed)>.35||i.autoSweep)){for(let N=0;N<x;N++){const D=x===1?0:N/(x-1)*2-1,O=e.pos.x+u*m+S*D*v,G=e.pos.z+d*m+A*D*v,Y=r.cleanCircle(O,G,b,e.meta.power,e.meta.bioBoost,t);_+=Y.kgCollected,y+=Y.cellsDelta,g=Y.sectorId}_>0&&(e.cargo+=Math.min(e.meta.tankCap-e.cargo,_))}this._updateWake(t);const f=e.id==="heavyCrawler"?12.2:8.5,M=e.id==="heavyCrawler"?5.8:4.2,C=e.pos.x-u*f,T=e.pos.z-d*f,P=Math.max(ie(C,T)+1.5,e.pos.y+M);return n.position.lerp(new I(C,P,T),Math.min(1,t*6.5)),n.lookAt(e.pos.x+u*3,e.pos.y+1.6,e.pos.z+d*3),{collectedKg:_,cellsDelta:y,sectorId:g}}_updateWake(t){let e=!1;for(let i=0;i<this.wakeCount;i++){if(this.wLife[i]<=0){this.wPos[i*3+1]=-999;continue}this.wLife[i]-=t,this.wPos[i*3+1]+=.9*t,e=!0}e&&(this.wakePts.geometry.attributes.position.needsUpdate=!0)}_applyPose(t){t.group.position.copy(t.pos),Hr(t.pos.x,t.pos.z,this.normalTmp),this.quatAlign.setFromUnitVectors(this.upVec,this.normalTmp),this.quatYaw.setFromAxisAngle(this.upVec,t.yaw),t.group.quaternion.copy(this.quatAlign).multiply(this.quatYaw)}updateIdle(t,e=0){this._updateWake(t);for(const i of this.vehicles.values()){i.pos.y=ie(i.pos.x,i.pos.z),this._applyPose(i),i.headLight.intensity=1+e*10;const n=te(i.cargo/i.meta.tankCap,0,1);i.fillBar.scale.x=Math.max(.05,n),i.fillMat.color.set(n>=.92?"#e05348":n>=.65?"#e7b857":"#55c78a")}}clearAll(){for(const t of this.vehicles.values())this.scene.remove(t.group);this.vehicles.clear()}}class wg{constructor(t,e){this.scene=t,this.textures=e,this.units=[],this.normalTmp=new I,this.upVec=new I(0,1,0),this.quatAlign=new Si,this.quatYaw=new Si}spawnUnit(t,e){const i=Yo.find(p=>p.id===t);if(!i)return null;const n=t==="aeroDrone"?this._buildAeroDrone():this._buildMarsBot(),r=Math.random()*Math.PI*2,a=6+Math.random()*6,o=Math.cos(r)*a,l=Math.sin(r)*a,c=ie(o,l)+(t==="aeroDrone"?5.6:0),u=new I(o,c,l);n.group.position.copy(u),this.scene.add(n.group);const d=e.findNearestDirtyPoint(o,l,!0),h={type:t,meta:i,group:n.group,brush:n.brush||null,rotors:n.rotors||null,beam:n.beam||null,light:n.light||null,pos:u,target:d,state:"SEEK",cargo:0,yaw:0,sweepTimer:0};return this.units.push(h),h}_buildMarsBot(){var h;const t=new Gt,e=new Rt({map:(h=this.textures)==null?void 0:h.metalPanelAlbedo,color:"#e8edf2",roughness:.42,metalness:.25}),i=new Rt({color:"#58c4d9",roughness:.35,metalness:.4}),n=new Rt({color:"#2b323b",roughness:.6,metalness:.5}),r=new V(new At(1.1,.52,1.35),e);r.position.y=.52,r.castShadow=!0,t.add(r);const a=new V(new At(.95,.16,1.05),i);a.position.y=.84,t.add(a);const o=new V(new Lt(.04,.04,.55,6),n);o.position.set(0,1.12,-.35),t.add(o);const l=new V(new At(.28,.14,.14),new Zt({color:"#64e8ff"}));l.position.set(0,1.38,-.35),t.add(l);const c=new ti("#64e8ff",2,9);c.position.set(0,1.4,-.5),t.add(c);const u=new Lt(.22,.22,.18,10).rotateZ(Math.PI*.5);[-.64,.64].forEach(p=>{[-.45,0,.45].forEach(_=>{const y=new V(u,n);y.position.set(p,.22,_),t.add(y)})});const d=new V(new Lt(.16,.16,1.55,10).rotateZ(Math.PI*.5),new Rt({color:"#df6c36",roughness:.6}));return d.position.set(0,.18,-.82),t.add(d),{group:t,brush:d,light:c}}_buildAeroDrone(){var h;const t=new Gt,e=new Rt({map:(h=this.textures)==null?void 0:h.metalPanelAlbedo,color:"#f2f5f8",roughness:.35,metalness:.3}),i=new Zt({color:"#52f2c8"}),n=new Rt({color:"#242b33",roughness:.5,metalness:.6}),r=new V(new At(.95,.46,.95),e);r.castShadow=!0,t.add(r);const a=new V(new At(1.1,.05,.72),new Rt({color:"#142c52",metalness:.6,roughness:.2}));a.position.y=.85,t.add(a);const o=new V(new Lt(.05,.05,.65,8),n);o.position.y=.52,t.add(o);const l=new V(new At(2.8,.04,.18),n);l.position.y=.68,t.add(l);const c=new V(new At(.18,.04,2.8),i);c.position.y=.48,t.add(c);const u=new V(new Lt(.18,2.35,5.6,12,1,!0),new Zt({color:"#5ef2c2",transparent:!0,opacity:.26,depthWrite:!1,side:De,blending:Ji}));u.position.y=-2.85,u.visible=!1,t.add(u);const d=new ti("#5ef2c2",2.8,12);return d.position.y=-1.2,t.add(d),{group:t,rotors:[l,c],beam:u,light:d}}getCount(t){return this.units.filter(e=>e.type===t).length}update(t,e,i,n,r=1){for(let a=0;a<this.units.length;a++){const o=this.units[a],l=o.type==="aeroDrone",c=l?5.6:0,u=o.meta.speed*(l?r:1);if(o.rotors&&(o.rotors[0].rotation.y+=t*26,o.rotors[1].rotation.y-=t*28),o.brush&&(o.brush.rotation.x-=t*10),o.state==="SEEK"||o.state==="SWEEP"){const p=o.target.x-o.pos.x,_=o.target.z-o.pos.z,y=Math.hypot(p,_);if(y>1.8){const m=Math.min(y,u*t);o.pos.x+=p/y*m,o.pos.z+=_/y*m,o.yaw=Math.atan2(-p,-_),o.state="SEEK"}else o.state="SWEEP",o.sweepTimer+=t,o.sweepTimer>1.6&&(o.sweepTimer=0,o.target=e.findNearestDirtyPoint(o.pos.x,o.pos.z,!0));const g=e.cleanCircle(o.pos.x,o.pos.z,o.meta.sweepRadius,o.meta.power,o.meta.bioBoost,t);g.kgCollected>0&&(o.cargo+=g.kgCollected),o.beam&&(o.beam.visible=!0),o.cargo>=o.meta.tankCap&&(o.state="RETURN")}else if(o.state==="RETURN"){o.beam&&(o.beam.visible=!1);const{depot:p,dist:_}=i.getNearestDepot(o.pos.x,o.pos.z),y=p.x-o.pos.x,g=p.z-o.pos.z;if(_>p.radius*.72){const m=Math.min(_,u*1.15*t);o.pos.x+=y/_*m,o.pos.z+=g/_*m,o.yaw=Math.atan2(-y,-g)}else{const m=o.cargo;o.cargo=0,m>.1&&n(m,o.type,p),o.target=e.findNearestDirtyPoint(o.pos.x,o.pos.z,!0),o.state="SEEK"}}const d=ie(o.pos.x,o.pos.z),h=l?Math.sin(performance.now()*.004+a)*.25:0;o.pos.y=d+c+h,o.group.position.copy(o.pos),l?(o.group.rotation.set(.06,o.yaw,0),o.beam&&(o.beam.position.y=-(c+h)*.5)):(Hr(o.pos.x,o.pos.z,this.normalTmp),this.quatAlign.setFromUnitVectors(this.upVec,this.normalTmp),this.quatYaw.setFromAxisAngle(this.upVec,o.yaw),o.group.quaternion.copy(this.quatAlign).multiply(this.quatYaw))}}clearAll(){for(const t of this.units)this.scene.remove(t.group);this.units=[]}}class Eg{constructor(){this.ctx=null,this.muted=!1,this.initialized=!1,this.toolGain=null,this.toolFilter=null,this.windGain=null,this.windFilter=null,this.chimeTimer=0}init(){if(!this.initialized)try{const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:.45,this.master.connect(this.ctx.destination);const e=this.ctx.sampleRate*2,i=this.ctx.createBuffer(1,e,this.ctx.sampleRate),n=i.getChannelData(0);let r=0,a=0,o=0;for(let u=0;u<e;u++){const d=Math.random()*2-1;r=.997*r+d*.029,a=.985*a+d*.032,o=.95*o+d*.048,n[u]=(r+a+o+d*.12)*.45}this.noiseBuffer=i;const l=this.ctx.createBufferSource();l.buffer=i,l.loop=!0,this.windFilter=this.ctx.createBiquadFilter(),this.windFilter.type="lowpass",this.windFilter.frequency.value=340,this.windGain=this.ctx.createGain(),this.windGain.gain.value=.12,l.connect(this.windFilter),this.windFilter.connect(this.windGain),this.windGain.connect(this.master),l.start();const c=this.ctx.createBufferSource();c.buffer=i,c.loop=!0,this.toolFilter=this.ctx.createBiquadFilter(),this.toolFilter.type="bandpass",this.toolFilter.frequency.value=950,this.toolFilter.Q.value=1.2,this.toolGain=this.ctx.createGain(),this.toolGain.gain.value=0,c.connect(this.toolFilter),this.toolFilter.connect(this.toolGain),this.toolGain.connect(this.master),c.start(),this.initialized=!0}catch{}}resume(){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}setMuted(t){this.muted=t,this.master&&this.ctx&&this.master.gain.setTargetAtTime(t?0:.45,this.ctx.currentTime,.05)}updateContinuous(t,e,i,n,r=0){if(!this.initialized||!this.ctx)return;const a=this.ctx.currentTime;if(this.windFilter.frequency.setTargetAtTime(340-n*120,a,.4),this.windGain.gain.setTargetAtTime(.11-n*.05,a,.4),e){let o=1050,l=.14,c=1.1;i==="broom"?(o=780,l=.18):i==="vacuum"?(o=420,l=.24,c=2.2):i==="plasma"?(o=1650,l=.2,c=3):i==="laser"?(o=2200,l=.22,c=4.2):r>.3&&(o=240+Math.min(400,r*20),l=.22,c=1.6),this.toolFilter.frequency.setTargetAtTime(o,a,.06),this.toolFilter.Q.setTargetAtTime(c,a,.06),this.toolGain.gain.setTargetAtTime(l,a,.05)}else r>.4?(this.toolFilter.frequency.setTargetAtTime(160+Math.min(260,r*14),a,.08),this.toolFilter.Q.setTargetAtTime(1.5,a,.08),this.toolGain.gain.setTargetAtTime(.12,a,.06)):this.toolGain.gain.setTargetAtTime(0,a,.08);this.chimeTimer=Math.max(0,this.chimeTimer-t)}playDepositTick(t=.5){if(!this.initialized||!this.ctx||this.muted||this.chimeTimer>0)return;this.chimeTimer=.12;const e=this.ctx.currentTime,i=this.ctx.createOscillator(),n=this.ctx.createGain();i.type="sine",i.frequency.setValueAtTime(520+t*380,e),i.frequency.exponentialRampToValueAtTime(760+t*460,e+.09),n.gain.setValueAtTime(.09,e),n.gain.exponentialRampToValueAtTime(.001,e+.16),i.connect(n),n.connect(this.master),i.start(e),i.stop(e+.18)}playComboChime(t=1){if(!this.initialized||!this.ctx||this.muted)return;const e=this.ctx.currentTime,i=this.ctx.createOscillator(),n=this.ctx.createGain();i.type="triangle";const r=440*Math.pow(1.12,Math.min(8,t));i.frequency.setValueAtTime(r,e),i.frequency.exponentialRampToValueAtTime(r*1.25,e+.12),n.gain.setValueAtTime(.13,e),n.gain.exponentialRampToValueAtTime(.001,e+.22),i.connect(n),n.connect(this.master),i.start(e),i.stop(e+.24)}playCrystal(){if(!this.initialized||!this.ctx||this.muted)return;const t=this.ctx.currentTime;[987.77,1318.51,1760].forEach((e,i)=>{const n=this.ctx.createOscillator(),r=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(e,t+i*.04),r.gain.setValueAtTime(.1,t+i*.04),r.gain.exponentialRampToValueAtTime(.001,t+i*.04+.28),n.connect(r),r.connect(this.master),n.start(t+i*.04),n.stop(t+i*.04+.3)})}playRumble(){if(!this.initialized||!this.ctx||this.muted||!this.noiseBuffer)return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.noiseBuffer;const i=this.ctx.createBiquadFilter();i.type="lowpass",i.frequency.setValueAtTime(160,t),i.frequency.exponentialRampToValueAtTime(75,t+2.2);const n=this.ctx.createGain();n.gain.setValueAtTime(.001,t),n.gain.linearRampToValueAtTime(.45,t+.18),n.gain.exponentialRampToValueAtTime(.001,t+2.4),e.connect(i),i.connect(n),n.connect(this.master),e.start(t),e.stop(t+2.5)}playScanPing(){if(!this.initialized||!this.ctx||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),i=this.ctx.createGain();e.type="sine",e.frequency.setValueAtTime(880,t),e.frequency.exponentialRampToValueAtTime(420,t+.55),i.gain.setValueAtTime(.22,t),i.gain.exponentialRampToValueAtTime(.001,t+.65),e.connect(i),i.connect(this.master),e.start(t),e.stop(t+.68)}playBuy(){if(!this.initialized||!this.ctx||this.muted)return;const t=this.ctx.currentTime;[523.25,659.25,783.99].forEach((e,i)=>{const n=this.ctx.createOscillator(),r=this.ctx.createGain();n.type="triangle",n.frequency.setValueAtTime(e,t+i*.055),r.gain.setValueAtTime(.11,t+i*.055),r.gain.exponentialRampToValueAtTime(.001,t+i*.055+.25),n.connect(r),r.connect(this.master),n.start(t+i*.055),n.stop(t+i*.055+.28)})}playPhaseChord(){if(!this.initialized||!this.ctx||this.muted)return;const t=this.ctx.currentTime;[261.63,329.63,392,523.25].forEach((e,i)=>{const n=this.ctx.createOscillator(),r=this.ctx.createGain();n.type="triangle",n.frequency.setValueAtTime(e,t+i*.06),r.gain.setValueAtTime(.001,t+i*.06),r.gain.linearRampToValueAtTime(.11,t+i*.06+.2),r.gain.exponentialRampToValueAtTime(.001,t+i*.06+1.8),n.connect(r),r.connect(this.master),n.start(t+i*.06),n.stop(t+i*.06+1.9)})}}class Tg{constructor(t){this.cb=t,this.activeTab="tools",this.minimapTimer=0,this._projVec=new I,this._markerNodes=new Map,this.el={titleOverlay:document.getElementById("title-overlay"),btnStart:document.getElementById("btn-start"),btnContinue:document.getElementById("btn-continue"),hud:document.getElementById("hud"),crosshair:document.getElementById("crosshair"),worldMarkers:document.getElementById("world-markers"),floatingPopups:document.getElementById("floating-popups"),sectorName:document.getElementById("sector-name"),sectorPct:document.getElementById("sector-pct"),sectorBar:document.getElementById("sector-bar-fill"),missionTitle:document.getElementById("mission-title"),missionDesc:document.getElementById("mission-desc"),missionReward:document.getElementById("mission-reward"),missionBar:document.getElementById("mission-bar-fill"),missionProg:document.getElementById("mission-progress-text"),rocketVal:document.getElementById("rocket-val"),rocketBar:document.getElementById("rocket-bar-fill"),phaseLabel:document.getElementById("phase-label"),terraPct:document.getElementById("terra-pct"),terraBar:document.getElementById("terra-bar-fill"),telTemp:document.getElementById("tel-temp"),telPress:document.getElementById("tel-press"),telO2:document.getElementById("tel-o2"),telWater:document.getElementById("tel-water"),creditsVal:document.getElementById("credits-val"),tankTitle:document.getElementById("tank-title"),comboBadge:document.getElementById("combo-badge"),tankStatus:document.getElementById("tank-status"),tankVal:document.getElementById("tank-val"),tankBar:document.getElementById("tank-bar-fill"),toolSlots:document.getElementById("tool-slots"),btnAutoSweep:document.getElementById("btn-auto-sweep"),btnVehicle:document.getElementById("btn-vehicle"),btnShop:document.getElementById("btn-shop"),btnMap:document.getElementById("btn-map"),btnTod:document.getElementById("btn-tod"),todBadge:document.getElementById("tod-badge"),btnCam:document.getElementById("btn-cam"),btnScan:document.getElementById("btn-scan"),btnMute:document.getElementById("btn-mute"),btnHelp:document.getElementById("btn-help"),btnGfx:document.getElementById("btn-gfx"),contextPrompt:document.getElementById("context-prompt"),controlModeHint:document.getElementById("control-mode-hint"),phaseBanner:document.getElementById("phase-banner"),pbKicker:document.getElementById("pb-kicker"),pbTitle:document.getElementById("pb-title"),pbDesc:document.getElementById("pb-desc"),toastContainer:document.getElementById("toast-container"),shopModal:document.getElementById("shop-modal"),shopCredits:document.getElementById("shop-credits"),shopContent:document.getElementById("shop-content"),mapModal:document.getElementById("map-modal"),bigMapCanvas:document.getElementById("big-map-canvas"),mapSectorList:document.getElementById("map-sector-list"),fastTravelList:document.getElementById("fast-travel-list"),helpModal:document.getElementById("help-modal"),btnSaveNow:document.getElementById("btn-save-now"),btnResetSave:document.getElementById("btn-reset-save"),minimapCanvas:document.getElementById("minimap-canvas")},this.miniCtx=this.el.minimapCanvas.getContext("2d"),this.bigCtx=this.el.bigMapCanvas.getContext("2d"),this._miniImg=document.createElement("canvas"),this._miniImg.width=oe.MASK_RES,this._miniImg.height=oe.MASK_RES,this._miniImgCtx=this._miniImg.getContext("2d"),this._miniImgData=this._miniImgCtx.createImageData(oe.MASK_RES,oe.MASK_RES),this._bindEvents()}_bindEvents(){this.el.btnStart.addEventListener("click",()=>this.cb.onStartNew()),this.el.btnContinue.addEventListener("click",()=>this.cb.onContinue()),this.el.btnShop.addEventListener("click",()=>this.cb.onToggleModal("shop-modal")),this.el.btnMap.addEventListener("click",()=>this.cb.onToggleModal("map-modal")),this.el.btnHelp.addEventListener("click",()=>this.cb.onToggleModal("help-modal")),this.el.btnTod.addEventListener("click",()=>this.cb.onCycleTod()),this.el.btnCam.addEventListener("click",()=>this.cb.onToggleCamera()),this.el.btnScan.addEventListener("click",()=>this.cb.onScan()),this.el.btnMute.addEventListener("click",()=>this.cb.onToggleMute()),this.el.btnAutoSweep.addEventListener("click",()=>this.cb.onToggleAutoSweep()),this.el.btnVehicle.addEventListener("click",()=>this.cb.onToggleVehicle()),this.el.btnGfx.addEventListener("click",()=>this.cb.onToggleGfx()),this.el.btnSaveNow.addEventListener("click",()=>this.cb.onSaveNow()),this.el.btnResetSave.addEventListener("click",()=>this.cb.onResetSave()),document.querySelectorAll("[data-close]").forEach(t=>{t.addEventListener("click",()=>this.closeModal(t.getAttribute("data-close")))}),document.querySelectorAll(".tab-btn").forEach(t=>{t.addEventListener("click",()=>{document.querySelectorAll(".tab-btn").forEach(e=>e.classList.remove("active")),t.classList.add("active"),this.activeTab=t.getAttribute("data-tab"),this.cb.onRefreshShop()})})}showTitleScreen(t){this.el.titleOverlay.classList.remove("hidden"),this.el.hud.classList.add("hidden"),this.el.crosshair.classList.remove("visible"),this.el.worldMarkers.innerHTML="",this._markerNodes.clear(),this.el.btnContinue.classList.toggle("hidden",!t)}hideTitleScreen(){this.el.titleOverlay.classList.add("hidden"),this.el.hud.classList.remove("hidden")}isAnyModalOpen(){return!this.el.shopModal.classList.contains("hidden")||!this.el.mapModal.classList.contains("hidden")||!this.el.helpModal.classList.contains("hidden")}openModal(t){this.closeAllModals();const e=document.getElementById(t);e&&e.classList.remove("hidden"),t==="shop-modal"&&this.cb.onRefreshShop(),t==="map-modal"&&this.cb.onRefreshMap()}closeModal(t){const e=document.getElementById(t);e&&e.classList.add("hidden")}closeAllModals(){this.el.shopModal.classList.add("hidden"),this.el.mapModal.classList.add("hidden"),this.el.helpModal.classList.add("hidden")}setMuteIcon(t){this.el.btnMute.textContent=t?"🔇":"🔊"}setTodLabel(t){this.el.todBadge.textContent=t}setGfxLabel(t){this.el.btnGfx.textContent=`Grafik: ${t}`}setPointerModeText(t){this.el.crosshair.classList.toggle("visible",t&&!this.isAnyModalOpen()),this.el.controlModeHint.innerHTML=t?"FPS Modu Aktif: <b>ESC</b> Fareyi Serbest Bırak · <b>Sol Tık</b> Süpür · <b>T</b> Güneş Saati":"Serbest İmleç: <b>Sol Tık</b> Süpür · <b>Sağ Tık Sürükle</b> Bakış · <b>T</b> Güneş Saati · <b>P</b> FPS Kilidi"}buildHotbar(t){this.el.toolSlots.innerHTML="",Ai.forEach(e=>{const i=t.unlockedTools.includes(e.id),n=t.activeTool===e.id,r=document.createElement("button");r.type="button",r.className=`tool-slot${n?" active":""}${i?"":" locked"}`,r.title=i?`${e.name} (${e.key})`:`${e.name} — Mağazadan aç (${e.cost} ₡)`,r.innerHTML=`<span class="hk">${e.key}</span><span class="an">${e.short}</span>`,r.addEventListener("click",()=>{i?this.cb.onSelectTool(e.id):this.openModal("shop-modal")}),this.el.toolSlots.appendChild(r)})}updateHUD(t,e,i,n,r,a,o,l,c,u,d,h,p,_){const y=Eh(e.terraPercent);if(document.documentElement.style.setProperty("--accent",y.accent),this.el.sectorName.textContent=i.name,this.el.sectorPct.textContent=`${n.toFixed(1)}%`,this.el.sectorBar.style.width=`${Math.min(100,n)}%`,this.el.rocketVal.textContent=`${Math.floor(h)} / ${Math.round(p)} kg`,this.el.rocketBar.style.width=`${Math.min(100,h/p*100)}%`,this.el.phaseLabel.textContent=y.short,this.el.terraPct.textContent=`${e.terraPercent.toFixed(1)}%`,this.el.terraBar.style.width=`${Math.min(100,e.terraPercent)}%`,this.el.telTemp.textContent=`${e.tempC>=0?"+":""}${e.tempC.toFixed(1)}°C`,this.el.telPress.textContent=`${Math.round(e.pressureMbar)} mbar`,this.el.telO2.textContent=`${e.o2Pct.toFixed(2)}%`,this.el.telWater.textContent=e.waterLabel,this.el.creditsVal.textContent=`${Math.floor(t.credits).toLocaleString("tr-TR")} ₡`,r){this.el.missionTitle.textContent=r.title,this.el.missionDesc.textContent=r.desc,this.el.missionReward.textContent=`+${r.reward} ₡`;const m=Math.min(100,a/r.target*100);this.el.missionBar.style.width=`${m}%`,this.el.missionProg.textContent=`${Math.min(r.target,Math.floor(a))} / ${r.target}`}else this.el.missionTitle.textContent="Tüm Görevler Tamamlandı!",this.el.missionDesc.textContent="Mars artık yaşanabilir mavi bir dünya.",this.el.missionReward.textContent="★",this.el.missionBar.style.width="100%",this.el.missionProg.textContent="100%";const g=l>0?Math.min(1,o/l):0;this.el.tankTitle.textContent=c?"ARAÇ TANKI":"REGOLİT TANKI",this.el.tankVal.textContent=`${o.toFixed(1)} / ${l} kg`,this.el.tankBar.style.width=`${g*100}%`,this.el.tankStatus.classList.toggle("hidden",g<.88),d>=2?(this.el.comboBadge.textContent=`COMBO ×${d}`,this.el.comboBadge.classList.remove("hidden")):this.el.comboBadge.classList.add("hidden"),this.el.btnAutoSweep.classList.toggle("active",u),this.el.btnVehicle.classList.toggle("active",c),_?(this.el.contextPrompt.textContent=_,this.el.contextPrompt.classList.remove("hidden")):this.el.contextPrompt.classList.add("hidden")}updateWorldMarkers(t,e,i){if(this.isAnyModalOpen()){this.el.worldMarkers.style.opacity="0";return}this.el.worldMarkers.style.opacity="1";const n=window.innerWidth,r=window.innerHeight,a=new Set;for(const o of e){const l=Math.hypot(o.x-i.x,o.z-i.z);if(o.kind!=="depot"&&l>92||(this._projVec.set(o.x,o.y,o.z).project(t),this._projVec.z>1||this._projVec.z<-1))continue;const c=(this._projVec.x*.5+.5)*n,u=(-this._projVec.y*.5+.5)*r;if(c<40||c>n-40||u<90||u>r-120)continue;a.add(o.id);let d=this._markerNodes.get(o.id);d||(d=document.createElement("div"),d.className=`w-marker ${o.kind}`,d.innerHTML='<span class="wm-diamond"></span><span class="wm-label"></span>',this.el.worldMarkers.appendChild(d),this._markerNodes.set(o.id,d)),d.style.left=`${c}px`,d.style.top=`${u}px`;const h=o.pct>0?` · ${o.pct}%`:"";d.querySelector(".wm-label").textContent=`${o.label} · ${Math.round(l)}m${h}`}for(const[o,l]of this._markerNodes.entries())a.has(o)||(l.remove(),this._markerNodes.delete(o))}spawnFloatingPopup(t,e,i,n="#ffd166"){const r=this._projVec.set(e.x,e.y,e.z).project(t);if(r.z>1||r.z<-1)return;const a=(r.x*.5+.5)*window.innerWidth,o=(-r.y*.5+.5)*window.innerHeight,l=document.createElement("div");l.className="float-pop",l.style.left=`${Math.max(60,Math.min(window.innerWidth-60,a))}px`,l.style.top=`${Math.max(80,Math.min(window.innerHeight-130,o))}px`,l.style.color=n,l.textContent=i,this.el.floatingPopups.appendChild(l),setTimeout(()=>l.remove(),1260)}renderShop(t,e){this.el.shopCredits.textContent=`${Math.floor(t.credits).toLocaleString("tr-TR")} ₡`;const i=this.el.shopContent;i.innerHTML="";const n=({name:r,badge:a,badgeOk:o,desc:l,stats:c,btnLabel:u,disabled:d,secondary:h,owned:p,onClick:_})=>{const y=document.createElement("div");y.className=`shop-item${p?" owned":""}`,y.innerHTML=`
        <div class="si-head">
          <div class="si-name">${r}</div>
          ${a?`<span class="si-badge${o?" ok":""}">${a}</span>`:""}
        </div>
        <div class="si-desc">${l}</div>
        ${c?`<div class="si-stats">${c}</div>`:""}
      `;const g=document.createElement("button");g.type="button",g.className=`si-btn${h?" secondary":""}`,g.textContent=u,g.disabled=!!d,g.addEventListener("click",_),y.appendChild(g),i.appendChild(y)};this.activeTab==="tools"?Ai.forEach(r=>{const a=t.unlockedTools.includes(r.id),o=t.activeTool===r.id;n({name:r.name,badge:o?"Kuşanıldı":a?"Sahipsin":`Tuş ${r.key}`,badgeOk:a,desc:r.desc,stats:`Çap: ${(r.radius*2).toFixed(1)}m · Güç: ${r.power.toFixed(1)} · Verim: ${r.collectMult}×`,btnLabel:o?"Aktif Alet":a?"Kuşan":`Satın Al (${r.cost} ₡)`,disabled:o||!a&&t.credits<r.cost,secondary:a&&!o,owned:a,onClick:()=>a?this.cb.onSelectTool(r.id):this.cb.onBuyTool(r.id)})}):this.activeTab==="suit"?ms.forEach(r=>{const a=t.suitLevels[r.id]||0,o=a>=r.values.length-1,l=o?0:r.costs[a+1];n({name:r.name,badge:`Sv. ${a+1}/${r.values.length}`,badgeOk:o,desc:r.desc,stats:`Mevcut: ${r.values[a]} ${r.unit}${o?"":` → ${r.values[a+1]} ${r.unit}`}`,btnLabel:o?"Maksimum Seviye":`Geliştir (${l} ₡)`,disabled:o||t.credits<l,owned:o,onClick:()=>this.cb.onBuySuitUpgrade(r.id)})}):this.activeTab==="vehicles"?qo.forEach(r=>{const a=t.unlockedVehicles.includes(r.id);n({name:r.name,badge:a?"Garajda Hazır":"Kilitli",badgeOk:a,desc:r.desc,stats:`Genişlik: ${r.sweepWidth}m · Tank: ${r.tankCap} kg · Hız: ${r.maxSpeed} m/s`,btnLabel:a?"Aracı Sür (F)":`Satın Al (${r.cost} ₡)`,disabled:!a&&t.credits<r.cost,secondary:a,owned:a,onClick:()=>a?this.cb.onMountVehicle(r.id):this.cb.onBuyVehicle(r.id)})}):this.activeTab==="automation"?Yo.forEach(r=>{const a=t.botCounts[r.id]||0,o=a>=r.maxCount,l=Dr(r.baseCost,r.costScale,a);n({name:r.name,badge:`${a} / ${r.maxCount}`,badgeOk:a>0,desc:r.desc,stats:`Çap: ${(r.sweepRadius*2).toFixed(1)}m · Tank: ${r.tankCap} kg · Hız: ${r.speed} m/s`,btnLabel:o?"Maksimum Sayı":`Konuşlandır (${l} ₡)`,disabled:o||t.credits<l,owned:o,onClick:()=>this.cb.onBuyBot(r.id)})}):this.activeTab==="structures"?wh.forEach(r=>{const a=t.structureCounts[r.id]||0,o=a>=r.maxCount,l=Dr(r.baseCost,r.costScale,a);n({name:r.name,badge:`${a} / ${r.maxCount}`,badgeOk:a>0,desc:r.desc,stats:r.terraBonus>0?`Bonus: +${r.terraBonus}% Dünyalaştırma`:"Konumunuza kurulur · Hızlı seyahat noktası",btnLabel:o?"Tamamlandı":r.placeable?`Buraya Kur (${l} ₡)`:`İnşa Et (${l} ₡)`,disabled:o||t.credits<l,owned:o,onClick:()=>this.cb.onBuyStructure(r.id)})}):this.activeTab==="milestones"&&Mo.forEach(r=>{const a=t.completedMilestones.includes(r.id),o=e[r.type]||0;n({name:r.title,badge:a?"Tamamlandı":`+${r.reward} ₡`,badgeOk:a,desc:r.desc,stats:`İlerleme: ${Math.min(r.target,Math.floor(o))} / ${r.target}`,btnLabel:a?"Ödül Alındı":"Devam Ediyor",disabled:!0,owned:a,onClick:()=>{}})})}_drawMaskToOffscreen(t,e){const i=oe.MASK_RES,n=this._miniImgData.data,r=oe.TERRAIN_SIZE/i;for(let a=0;a<i;a++){const o=-130+(a+.5)*r;for(let l=0;l<i;l++){const c=-130+(l+.5)*r,u=a*i+l,d=u*4;if(Math.hypot(c,o)>oe.PLAYABLE_RADIUS){n[d]=46,n[d+1]=30,n[d+2]=24,n[d+3]=255;continue}const h=t.maskHeights[u];if(e>-7&&h<e){n[d]=42,n[d+1]=128,n[d+2]=188,n[d+3]=255;continue}const p=t.maskData[d]/255,_=t.maskData[d+1]/255;let y=176*(1-p)+58*p,g=96*(1-p)+48*p,m=58*(1-p)+42*p;y=y*(1-_)+72*_,g=g*(1-_)+148*_,m=m*(1-_)+64*_,n[d]=y,n[d+1]=g,n[d+2]=m,n[d+3]=255}}this._miniImgCtx.putImageData(this._miniImgData,0,0)}_drawOverlayMarkers(t,e,i,n,r,a,o=[]){const l=e/oe.TERRAIN_SIZE,c=e*.5,u=(h,p)=>({x:c+h*l,y:c+p*l});for(const h of o){const p=u(h.x,h.z);t.fillStyle=h.kind==="geyser"?"#52dcff":"#ffae33",t.beginPath(),t.arc(p.x,p.y,2.8,0,Math.PI*2),t.fill()}for(const h of r){const p=u(h.x,h.z);t.fillStyle=h.isBase?"#46e0b8":"#f2c94c",t.beginPath(),t.arc(p.x,p.y,h.isBase?4.5:3.5,0,Math.PI*2),t.fill()}t.fillStyle="#64e0e0";for(const h of a){const p=u(h.pos.x,h.pos.z);t.fillRect(p.x-1.5,p.y-1.5,3,3)}const d=u(i.x,i.z);t.save(),t.translate(d.x,d.y),t.rotate(-n),t.fillStyle="#ffffff",t.strokeStyle="#0c1016",t.lineWidth=1.5,t.beginPath(),t.moveTo(0,-6.5),t.lineTo(4.5,4.5),t.lineTo(0,2),t.lineTo(-4.5,4.5),t.closePath(),t.fill(),t.stroke(),t.restore()}updateMinimap(t,e,i,n,r,a,o,l=[],c=!1){if(this.minimapTimer-=t,!c&&this.minimapTimer>0)return;this.minimapTimer=.24,this._drawMaskToOffscreen(e,i);const u=this.el.minimapCanvas.width;this.miniCtx.clearRect(0,0,u,u),this.miniCtx.drawImage(this._miniImg,0,0,u,u),this._drawOverlayMarkers(this.miniCtx,u,n,r,a,o,l),this.el.mapModal.classList.contains("hidden")||this.renderBigMap(e,i,n,r,a,o,l)}renderBigMap(t,e,i,n,r,a,o=[]){this._drawMaskToOffscreen(t,e);const l=this.el.bigMapCanvas.width;this.bigCtx.clearRect(0,0,l,l),this.bigCtx.drawImage(this._miniImg,0,0,l,l);const c=l/oe.TERRAIN_SIZE,u=l*.5;this.bigCtx.font="bold 11px system-ui, sans-serif",this.bigCtx.textAlign="center",ki.forEach(d=>{const h=u+d.center.x*c,p=u+d.center.z*c;this.bigCtx.fillStyle="rgba(0,0,0,0.65)",this.bigCtx.fillText(d.short,h+1,p+1),this.bigCtx.fillStyle="#f2f5f8",this.bigCtx.fillText(d.short,h,p)}),this._drawOverlayMarkers(this.bigCtx,l,i,n,r,a,o),this.el.mapSectorList.innerHTML="",ki.forEach(d=>{const h=t.getSectorCleanPercent(d.id),p=document.createElement("div");p.className="sector-row",p.innerHTML=`
        <div class="sr-top"><span>${d.name}</span><span class="mono accent">${h.toFixed(1)}%</span></div>
        <div class="thin-bar"><div class="thin-bar-fill" style="width:${h}%"></div></div>
      `,this.el.mapSectorList.appendChild(p)}),this.el.fastTravelList.innerHTML="",r.forEach(d=>{const h=document.createElement("button");h.type="button",h.className="ft-btn",h.textContent=`⟶ ${d.name}`,h.addEventListener("click",()=>{this.cb.onFastTravel(d),this.closeModal("map-modal")}),this.el.fastTravelList.appendChild(h)})}toast(t,e="default"){const i=document.createElement("div");i.className=`toast${e==="gold"?" gold-toast":e==="ok"?" ok-toast":""}`,i.textContent=t,this.el.toastContainer.appendChild(i),setTimeout(()=>{i.style.opacity="0",i.style.transition="opacity 0.25s ease",setTimeout(()=>i.remove(),260)},3400)}showPhaseBanner(t){this.el.pbKicker.textContent=`YENİ FAZ ULAŞILDI · FAZ ${t.id}`,this.el.pbTitle.textContent=t.name,this.el.pbDesc.textContent=t.desc,this.el.phaseBanner.classList.remove("hidden"),clearTimeout(this._pbTimer),this._pbTimer=setTimeout(()=>this.el.phaseBanner.classList.add("hidden"),5200)}}const Vr="ares_mars_terraform_v1";function Lc(s){let t="";for(let i=0;i<s.length;i+=32768)t+=String.fromCharCode.apply(null,s.subarray(i,i+32768));return btoa(t)}function Dc(s){const t=atob(s),e=t.length,i=new Uint8Array(e);for(let n=0;n<e;n++)i[n]=t.charCodeAt(n);return i}function Ag(){try{return!!localStorage.getItem(Vr)}catch{return!1}}function Rg(s,t){try{const{r:e,g:i}=t.exportMaskArrays(),n={version:1,ts:Date.now(),state:s,maskR:Lc(e),maskG:Lc(i)};return localStorage.setItem(Vr,JSON.stringify(n)),!0}catch{return!1}}function Cg(){try{const s=localStorage.getItem(Vr);if(!s)return null;const t=JSON.parse(s);return!t||!t.state?null:{state:t.state,maskR:t.maskR?Dc(t.maskR):null,maskG:t.maskG?Dc(t.maskG):null}}catch{return null}}function Pg(){try{localStorage.removeItem(Vr)}catch{}}function Aa(){return{credits:0,activeTool:"brush",unlockedTools:["brush"],suitLevels:{tank:0,speed:0,value:0,range:0},unlockedVehicles:[],botCounts:{marsBot:0,aeroDrone:0},structureCounts:{fieldDepot:0,ghgHeater:0,iceDrill:0,bioDome:0},fieldDepots:[],completedMilestones:[],totalCollected:0,depositCount:0,launchCount:0,rocketProgress:0,rocketTarget:90,highestPhase:1,cargo:0,interactive:{geysers:[],relics:[]}}}class Lg{constructor(){this.container=document.getElementById("canvas-container"),this.state=Aa(),this.started=!1,this.autoSweep=!1,this.activeVehicle=null,this.fpsLocked=!1,this.rightDragging=!1,this.leftMouseDown=!1,this.mouseNDC=new vt(0,0),this.time=0,this.saveTimer=25,this.scanState={active:!1,radius:0,alpha:0},this.useBloom=!1,this.input={forward:!1,backward:!1,left:!1,right:!1,sprint:!1,jump:!1,autoSweep:!1},this._initThree(),this._initSystems(),this._bindInput(),this.ui.showTitleScreen(Ag()),this.ui.buildHotbar(this.state),this.ui.setTodLabel(this.atmosphere.getTimeOfDayLabel()),this.ui.setGfxLabel(this.useBloom?"Yüksek (Bloom)":"Akıcı"),this._exposeDebugHook(),this.lastFrame=performance.now(),this._loop(this.lastFrame)}_initThree(){this.scene=new jc,this.camera=new ci(62,window.innerWidth/window.innerHeight,.15,720),this.scene.add(this.camera),this.renderer=new Z0({antialias:!0,powerPreference:"high-performance"}),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Ic,this.renderer.toneMapping=Ur,this.renderer.toneMappingExposure=1.12,this.container.appendChild(this.renderer.domElement);let t=!1;try{const e=this.renderer.getContext(),i=e.getExtension("WEBGL_debug_renderer_info");if(i){const n=String(e.getParameter(i.UNMASKED_RENDERER_WEBGL)||"");t=/swiftshader|llvmpipe|software/i.test(n)}}catch{t=!1}this.useBloom=!t,this.composer=new ig(this.renderer),this.composer.addPass(new ng(this.scene,this.camera)),this.bloomPass=new Yn(new vt(window.innerWidth,window.innerHeight),.42,.55,.86),this.composer.addPass(this.bloomPass),this.composer.addPass(new rg),this.raycaster=new Ju}_initSystems(){this.textures=hg(),this.terrain=new dg(this.textures),this.scene.add(this.terrain.mesh),this.atmosphere=new fg(this.scene,this.renderer,this.textures),this.base=new _g(this.scene,this.textures),this.interactive=new xg(this.scene,this.textures),this.vegetation=new Sg(this.scene,this.terrain),this.player=new yg(this.scene,this.camera,this.textures),this.vehicles=new bg(this.scene,this.textures),this.automation=new wg(this.scene,this.textures),this.audio=new Eg,this.ui=new Tg({onStartNew:()=>this.startNewGame(),onContinue:()=>this.continueGame(),onToggleModal:t=>this.toggleModal(t),onRefreshShop:()=>this.ui.renderShop(this.state,this._getMilestoneMetrics()),onRefreshMap:()=>this.ui.renderBigMap(this.terrain,this._getTelemetry().waterLevel,this._getFocusPos(),this._getFocusYaw(),this.base.depots,this.automation.units,this.interactive.getWaypoints()),onSelectTool:t=>this.selectTool(t),onBuyTool:t=>this.buyTool(t),onBuySuitUpgrade:t=>this.buySuitUpgrade(t),onBuyVehicle:t=>this.buyVehicle(t),onMountVehicle:t=>this.mountVehicle(t),onBuyBot:t=>this.buyBot(t),onBuyStructure:t=>this.buyStructure(t),onCycleTod:()=>this.cycleTod(),onToggleCamera:()=>this.toggleCamera(),onScan:()=>this.triggerScan(),onToggleMute:()=>this.toggleMute(),onToggleAutoSweep:()=>this.toggleAutoSweep(),onToggleVehicle:()=>this.toggleVehicle(),onToggleGfx:()=>this.toggleGfx(),onFastTravel:t=>this.fastTravelTo(t),onSaveNow:()=>this.saveNow(!0),onResetSave:()=>this.resetSave()})}_bindInput(){window.addEventListener("resize",()=>{const e=window.innerWidth,i=window.innerHeight;this.camera.aspect=e/i,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,i),this.composer.setSize(e,i),this.bloomPass.setSize(e,i)});const t=this.renderer.domElement;t.addEventListener("contextmenu",e=>e.preventDefault()),t.addEventListener("pointerdown",e=>{this.audio.init(),this.audio.resume(),!(!this.started||this.ui.isAnyModalOpen())&&(e.button===0&&(this.leftMouseDown=!0),e.button===2&&(this.rightDragging=!0))}),window.addEventListener("pointerup",e=>{e.button===0&&(this.leftMouseDown=!1),e.button===2&&(this.rightDragging=!1)}),window.addEventListener("pointermove",e=>{this.mouseNDC.x=e.clientX/window.innerWidth*2-1,this.mouseNDC.y=-(e.clientY/window.innerHeight)*2+1,!(!this.started||this.ui.isAnyModalOpen())&&(this.fpsLocked||this.rightDragging)&&(this.player.yaw-=e.movementX*.0024,this.player.pitch=te(this.player.pitch-e.movementY*.0024,-1.15,.72))}),document.addEventListener("pointerlockchange",()=>{this.fpsLocked=document.pointerLockElement===t,this.ui.setPointerModeText(this.fpsLocked)}),window.addEventListener("keydown",e=>{if(!this.started)return;const i=e.code;if((i==="KeyW"||i==="ArrowUp")&&(this.input.forward=!0),(i==="KeyS"||i==="ArrowDown")&&(this.input.backward=!0),(i==="KeyA"||i==="ArrowLeft")&&(this.input.left=!0),(i==="KeyD"||i==="ArrowRight")&&(this.input.right=!0),(i==="ShiftLeft"||i==="ShiftRight")&&(this.input.sprint=!0),i==="Space"&&(this.input.jump=!0,e.preventDefault()),i==="KeyQ"&&this.toggleAutoSweep(),i==="KeyF"&&this.toggleVehicle(),i==="KeyV"&&this.toggleCamera(),i==="KeyG"&&this.triggerScan(),i==="KeyT"&&this.cycleTod(),i==="KeyB"&&this.toggleModal("shop-modal"),i==="KeyM"&&this.toggleModal("map-modal"),i==="KeyP"&&this.togglePointerLock(),i==="Escape"&&this.ui.isAnyModalOpen()&&this.ui.closeAllModals(),i.startsWith("Digit")){const n=parseInt(i.slice(5),10)-1;n>=0&&n<Ai.length&&this.state.unlockedTools.includes(Ai[n].id)&&this.selectTool(Ai[n].id)}}),window.addEventListener("keyup",e=>{const i=e.code;(i==="KeyW"||i==="ArrowUp")&&(this.input.forward=!1),(i==="KeyS"||i==="ArrowDown")&&(this.input.backward=!1),(i==="KeyA"||i==="ArrowLeft")&&(this.input.left=!1),(i==="KeyD"||i==="ArrowRight")&&(this.input.right=!1),(i==="ShiftLeft"||i==="ShiftRight")&&(this.input.sprint=!1),i==="Space"&&(this.input.jump=!1)})}cycleTod(){const t=this.atmosphere.cycleTimeOfDay();this.ui.setTodLabel(t.label),this.ui.toast(`Güneş Saati: ${t.label}`)}toggleGfx(){this.useBloom=!this.useBloom,this.ui.setGfxLabel(this.useBloom?"Yüksek (Bloom)":"Akıcı")}togglePointerLock(){var t,e,i;this.ui.isAnyModalOpen()||(document.pointerLockElement===this.renderer.domElement?(t=document.exitPointerLock)==null||t.call(document):(i=(e=this.renderer.domElement).requestPointerLock)==null||i.call(e))}toggleModal(t){var i;const e=document.getElementById(t);e&&(e.classList.contains("hidden")?(document.pointerLockElement&&((i=document.exitPointerLock)==null||i.call(document)),this.leftMouseDown=!1,this.rightDragging=!1,this.ui.openModal(t)):this.ui.closeModal(t),this.ui.setPointerModeText(this.fpsLocked))}startNewGame(){this.audio.init(),this.audio.resume(),this.state=Aa(),this.terrain.resetMask(),this.base.clearDynamicStructures(),this.interactive.resetAll(),this.vehicles.clearAll(),this.automation.clearAll(),this.vegetation.forceSyncAll(0,oe.WATER_MIN_LEVEL),this.activeVehicle=null,this.player.pos.set(0,ie(0,10.5),10.5),this.player.yaw=0,this.player.pitch=-.24,this.player.setActiveTool("brush"),this.started=!0,this.ui.hideTitleScreen(),this.ui.buildHotbar(this.state),this.ui.setPointerModeText(!1),this.ui.toast("Görev başladı! Önündeki kızıl yığınları ve kristalleri süpür.","ok")}continueGame(){this.audio.init(),this.audio.resume();const t=Cg();if(!t)return this.startNewGame();this.state=Object.assign(Aa(),t.state),this.terrain.resetMask(),t.maskR&&this.terrain.importMaskArrays(t.maskR,t.maskG),this.base.clearDynamicStructures(),(this.state.fieldDepots||[]).forEach(i=>this.base.addFieldDepot(i.x,i.z)),["ghgHeater","iceDrill","bioDome"].forEach(i=>{const n=this.state.structureCounts[i]||0;for(let r=0;r<n;r++)this.base.addFacility(i,r)}),this.interactive.resetAll(),this.interactive.importState(this.state.interactive),this.vehicles.clearAll(),(this.state.unlockedVehicles||[]).forEach(i=>this.vehicles.unlockVehicle(i)),this.automation.clearAll(),Object.entries(this.state.botCounts||{}).forEach(([i,n])=>{for(let r=0;r<n;r++)this.automation.spawnUnit(i,this.terrain)});const e=this._getTelemetry();this.vegetation.forceSyncAll(e.terraProgress,e.waterLevel),this.player.setActiveTool(this.state.activeTool),this.started=!0,this.ui.hideTitleScreen(),this.ui.buildHotbar(this.state),this.ui.setPointerModeText(!1),this.ui.toast("Görev kaydından devam ediliyor.","ok")}saveNow(t=!1){this.state.interactive=this.interactive.exportState();const e=Rg(this.state,this.terrain);t&&this.ui.toast(e?"Oyun kaydedildi.":"Kayıt başarısız.",e?"ok":"default")}resetSave(){Pg(),this.ui.closeAllModals(),this.startNewGame(),this.ui.toast("Kayıt sıfırlandı.")}selectTool(t){this.state.unlockedTools.includes(t)&&(this.state.activeTool=t,this.player.setActiveTool(t),this.ui.buildHotbar(this.state))}buyTool(t){const e=Ai.find(i=>i.id===t);!e||this.state.unlockedTools.includes(t)||this.state.credits<e.cost||(this.state.credits-=e.cost,this.state.unlockedTools.push(t),this.state.activeTool=t,this.player.setActiveTool(t),this.audio.playBuy(),this.ui.buildHotbar(this.state),this.ui.renderShop(this.state,this._getMilestoneMetrics()),this.ui.toast(`${e.name} alındı ve kuşanıldı!`,"gold"),this.saveNow(!1))}buySuitUpgrade(t){const e=ms.find(r=>r.id===t);if(!e)return;const i=this.state.suitLevels[t]||0;if(i>=e.values.length-1)return;const n=e.costs[i+1];this.state.credits<n||(this.state.credits-=n,this.state.suitLevels[t]=i+1,this.audio.playBuy(),this.ui.renderShop(this.state,this._getMilestoneMetrics()),this.ui.toast(`${e.name} → Sv. ${i+2}`,"gold"),this.saveNow(!1))}buyVehicle(t){const e=qo.find(i=>i.id===t);!e||this.state.unlockedVehicles.includes(t)||this.state.credits<e.cost||(this.state.credits-=e.cost,this.state.unlockedVehicles.push(t),this.vehicles.unlockVehicle(t),this.audio.playBuy(),this.ui.renderShop(this.state,this._getMilestoneMetrics()),this.ui.toast(`${e.name} garajda hazır! (F ile bin)`,"gold"),this.saveNow(!1))}mountVehicle(t){const e=this.vehicles.vehicles.get(t);e&&(this.activeVehicle=e,this.ui.closeAllModals(),this.ui.toast(`${e.meta.name} sürülüyor. (İnmek için F)`))}buyBot(t){const e=Yo.find(r=>r.id===t);if(!e)return;const i=this.state.botCounts[t]||0;if(i>=e.maxCount)return;const n=Dr(e.baseCost,e.costScale,i);this.state.credits<n||(this.state.credits-=n,this.state.botCounts[t]=i+1,this.automation.spawnUnit(t,this.terrain),this.audio.playBuy(),this.ui.renderShop(this.state,this._getMilestoneMetrics()),this.ui.toast(`${e.name} konuşlandırıldı!`,"ok"),this.saveNow(!1))}buyStructure(t){const e=wh.find(r=>r.id===t);if(!e)return;const i=this.state.structureCounts[t]||0;if(i>=e.maxCount)return;const n=Dr(e.baseCost,e.costScale,i);if(!(this.state.credits<n)){if(this.state.credits-=n,this.state.structureCounts[t]=i+1,e.placeable){const r=this._getFocusPos(),a=this._getFocusYaw(),o=te(r.x-Math.sin(a)*4.5,-96,96),l=te(r.z-Math.cos(a)*4.5,-96,96);this.base.addFieldDepot(o,l),this.state.fieldDepots.push({x:o,z:l}),this.ui.toast("Mobil Saha Deposu kuruldu!","ok")}else this.base.addFacility(t,i),this.ui.toast(`${e.name} inşa edildi (+${e.terraBonus}%)!`,"ok");this.audio.playBuy(),this.ui.renderShop(this.state,this._getMilestoneMetrics()),this.saveNow(!1)}}toggleCamera(){this.player.thirdPerson=!this.player.thirdPerson,this.ui.toast(this.player.thirdPerson?"3. şahıs kamera":"1. şahıs kamera")}toggleAutoSweep(){this.autoSweep=!this.autoSweep,this.input.autoSweep=this.autoSweep,this.ui.toast(this.autoSweep?"Oto-Süpürge açık":"Oto-Süpürge kapalı")}toggleVehicle(){if(this.activeVehicle){const e=this.activeVehicle;this.player.pos.set(e.pos.x+2.8,ie(e.pos.x+2.8,e.pos.z),e.pos.z),this.player.yaw=e.yaw,this.activeVehicle=null,this.ui.toast("Araçtan inildi.");return}const t=this.vehicles.getNearestVehicle(this.player.pos.x,this.player.pos.z,7.5);t?(this.activeVehicle=t,this.ui.toast(`${t.meta.name} sürülüyor!`)):this.vehicles.vehicles.size>0?(this.activeVehicle=this.vehicles.vehicles.values().next().value,this.ui.toast(`${this.activeVehicle.meta.name} devreye alındı!`)):this.ui.toast("Önce mağazadan bir rover açın (B).")}toggleMute(){const t=!this.audio.muted;this.audio.setMuted(t),this.ui.setMuteIcon(t)}triggerScan(){this.audio.init(),this.audio.playScanPing(),this.terrain.uniforms.uScanOrigin.value.copy(this._getFocusPos()),this.scanState={active:!0,radius:0,alpha:1}}fastTravelTo(t){const e=t.x,i=t.z+(t.isBase?8:5),n=ie(e,i);this.activeVehicle?(this.activeVehicle.pos.set(e,n,i),this.activeVehicle.speed=0):(this.player.pos.set(e,n,i),this.player.vel.set(0,0,0)),this.ui.toast(`${t.name} noktasına intikal edildi.`)}_getFocusPos(){return this.activeVehicle?this.activeVehicle.pos:this.player.pos}_getFocusYaw(){return this.activeVehicle?this.activeVehicle.yaw:this.player.yaw}_getTankCap(){return ms[0].values[this.state.suitLevels.tank||0]}_getRelicBuffs(){return this.interactive.getCounts().buffs}_getCreditValueMult(){return ms[2].values[this.state.suitLevels.value||0]*(this._getRelicBuffs().includes("value")?1.2:1)}_getRangeMult(){return ms[3].values[this.state.suitLevels.range||0]/100*(this._getRelicBuffs().includes("power")?1.2:1)}_getTelemetry(){const t=this.terrain.getGlobalCleanRatio(),e=this.interactive.getCounts().geyserCount,i=(this.state.structureCounts.ghgHeater||0)*.045+(this.state.structureCounts.iceDrill||0)*.05+(this.state.structureCounts.bioDome||0)*.06+e*.04,n=te(t*.85+i,0,1),r=n*100,a=-63+n*79.5,o=6+Math.pow(n,1.35)*1007,l=.13+Math.pow(n,1.55)*20.87,c=(this.state.structureCounts.iceDrill||0)*.04+e*.03,u=te((n+c-.36)/.5,0,1),d=oe.WATER_MIN_LEVEL+u*(oe.WATER_MAX_LEVEL-oe.WATER_MIN_LEVEL);let h="Buzul";return u>.72?h="Denizler":u>.35?h="Göller":u>.05&&(h="Erime"),{terraProgress:n,terraPercent:r,tempC:a,pressureMbar:o,o2Pct:l,waterLevel:d,waterLabel:h,cleanRatio:t}}_getMilestoneMetrics(){const t=this._getTelemetry(),e=this.interactive.getCounts();return{totalCollected:this.state.totalCollected,depositCount:this.state.depositCount,launchCount:this.state.launchCount,toolLevel:this.state.unlockedTools.length-1,terraPercent:t.terraPercent,geyserCount:e.geyserCount,relicCount:e.relicCount,vehicleCount:this.state.unlockedVehicles.length,botCount:(this.state.botCounts.marsBot||0)+(this.state.botCounts.aeroDrone||0),facilityCount:(this.state.structureCounts.ghgHeater||0)+(this.state.structureCounts.iceDrill||0)+(this.state.structureCounts.bioDome||0),bestSector:this.terrain.getBestSectorPercent()}}_onInteractiveEvent(t){if(t.type==="pile"){this.state.credits+=t.credits;const e=this._getTankCap();this.state.cargo=Math.min(e,this.state.cargo+t.kg),this.state.totalCollected+=t.kg,this.audio.playComboChime(t.combo),this.ui.spawnFloatingPopup(this.camera,t.pos,t.combo>=2?`+${t.credits} ₡ · ×${t.combo}`:`+${t.credits} ₡`,"#ffd166")}else if(t.type==="geode"){this.state.credits+=t.credits,this.audio.playCrystal(),this.player.addShake(.14);const e=t.geodeType==="ice"?"#6ae8ff":"#ffd166",i=t.geodeType==="ice"?`BUZ +${t.credits} ₡`:`İLMENİT +${t.credits} ₡`;this.ui.spawnFloatingPopup(this.camera,t.pos,i,e),this.ui.toast(`${t.geodeType==="ice"?"Su Buzu":"İlmenit"} kristali toplandı (+${t.credits} ₡)!`,"gold")}else t.type==="geyser"?(this.state.credits+=t.credits,this.audio.playRumble(),this.audio.playPhaseChord(),this.player.addShake(.32),this.ui.spawnFloatingPopup(this.camera,t.pos,`GAYZER AKTİF! +${t.credits} ₡`,"#6ae8ff"),this.ui.toast(`${t.name} açıldı! +4% Dünyalaştırma!`,"ok"),this.saveNow(!1)):t.type==="relic"&&(this.state.credits+=t.credits,this.audio.playPhaseChord(),this.player.addShake(.22),this.ui.spawnFloatingPopup(this.camera,t.pos,`${t.buff}! +${t.credits} ₡`,"#52f0c8"),this.ui.toast(`${t.name} kurtarıldı! Kalıcı Bonus: ${t.buff}`,"gold"),this.saveNow(!1))}_checkMilestonesAndPhases(t){const e=Eh(t.terraPercent);e.id>this.state.highestPhase&&(this.state.highestPhase=e.id,this.audio.playPhaseChord(),this.ui.showPhaseBanner(e));const i=this._getMilestoneMetrics();for(const n of Mo)this.state.completedMilestones.includes(n.id)||(i[n.type]||0)>=n.target&&(this.state.completedMilestones.push(n.id),this.state.credits+=n.reward,this.audio.playPhaseChord(),this.ui.toast(`Görev Tamam: ${n.title} (+${n.reward} ₡)`,"gold"))}_handleSweeping(t){const e=(this.leftMouseDown||this.autoSweep)&&!this.ui.isAnyModalOpen()&&!this.activeVehicle,i=Ai.find(h=>h.id===this.state.activeTool)||Ai[0],n=this._getRangeMult(),r=i.radius*n,a=13+n*2.5,o=this.fpsLocked?new vt(0,0):this.mouseNDC;this.raycaster.setFromCamera(o,this.camera);const l=a+(this.player.thirdPerson?7:3.5),c=this.terrain.raymarchHeight(this.raycaster.ray,l,this._hitTmp||(this._hitTmp=new I));c&&!this.activeVehicle&&!this.ui.isAnyModalOpen()?(this.terrain.uniforms.uBrushActive.value=1,this.terrain.uniforms.uBrushPos.value.copy(c),this.terrain.uniforms.uBrushRadius.value=r,this.terrain.uniforms.uBrushColor.value.set(i.color)):this.terrain.uniforms.uBrushActive.value=0;const u=this._getTankCap();let d=!1;if(e&&c&&(this.interactive.interactAt(c,r,i.power*n,t,this.player.pos,h=>this._onInteractiveEvent(h)),this.state.cargo<u)){const p=this.terrain.cleanCircle(c.x,c.z,r,i.power*n,i.bioBoost,t).kgCollected*i.collectMult;if(p>1e-4){const _=Math.min(u-this.state.cargo,p);this.state.cargo+=_,this.state.totalCollected+=_}d=!0,this.player.emitSweepParticles(c,i.id,i.id==="laser"?7:4)}return this.player.updateBeamFX(d,c,i.id),d}_addRocketProgress(t){if(this.state.rocketProgress+=t,this.state.rocketProgress>=this.state.rocketTarget){this.state.rocketProgress-=this.state.rocketTarget,this.state.launchCount+=1;const e=180+this.state.launchCount*75;this.state.rocketTarget=Math.round(this.state.rocketTarget*1.38),this.state.credits+=e,this.base.triggerRocketLaunch(),this.audio.playRumble(),this.player.addShake(.28),this.ui.spawnFloatingPopup(this.camera,{x:10.5,y:8,z:-13.5},`ROKET SEVKİYATI +${e} ₡!`,"#ffba42"),this.ui.toast(`Kargo Roketi Fırlatıldı! Sevkiyat primi: +${e} ₡`,"gold")}}_handleDeposits(t){const e=this._getFocusPos(),{depot:i,dist:n}=this.base.getNearestDepot(e.x,e.z),r=n<=i.radius,a=!!this.activeVehicle,o=a?this.activeVehicle.cargo:this.state.cargo,l=r&&o>.05;if(this.base.updateDepositStream(t,l&&i.isBase,e,i),l){const c=Math.max(45,o*2.8)*t,u=Math.min(o,c);a?this.activeVehicle.cargo-=u:this.state.cargo-=u;const d=wa(xs(e.x,e.z)),h=u*oe.BASE_CREDIT_PER_KG*this._getCreditValueMult()*d.creditMult;this.state.credits+=h,this._addRocketProgress(u),(a?this.activeVehicle.cargo:this.state.cargo)<=.06&&(a?this.activeVehicle.cargo=0:this.state.cargo=0,this.state.depositCount+=1,this.ui.toast("Teslimat tamamlandı!","ok")),this.base.triggerDepositEffect(),this.audio.playDepositTick(o/(a?this.activeVehicle.meta.tankCap:this._getTankCap()))}if(l)return"Sabatier İşleme: Regolit dönüştürülüyor...";if(a){if(this.activeVehicle.cargo>=this.activeVehicle.meta.tankCap*.92)return"Araç tankı doldu! Teslimat için depoya sürün."}else{const c=this.vehicles.getNearestVehicle(e.x,e.z,7);if(c)return`[F] ${c.meta.name} aracına bin`;if(this.state.cargo>=this._getTankCap()*.92)return"Tank doldu! Yeşil ışıklı Sabatier Deposuna dönün."}return""}_renderFrame(){this.useBloom?this.composer.render():this.renderer.render(this.scene,this.camera)}_loop(t){requestAnimationFrame(g=>this._loop(g));const e=Math.min(.05,(t-this.lastFrame)/1e3);this.lastFrame=t,this.time+=e;const i=this._getTelemetry(),n=this.atmosphere.getNightFactor();if(this.terrain.uniforms.uTime.value=this.time,this.terrain.uniforms.uTerraProgress.value=i.terraProgress,this.terrain.uniforms.uWaterLevel.value=i.waterLevel,this.terrain.uniforms.uTempNorm.value=te((i.tempC+63)/80,0,1),this.scanState.active&&(this.scanState.radius+=e*44,this.scanState.alpha=Math.max(0,1-this.scanState.radius/118),this.terrain.uniforms.uScanRadius.value=this.scanState.radius,this.terrain.uniforms.uScanAlpha.value=this.scanState.alpha,this.scanState.alpha<=.01&&(this.scanState.active=!1)),!this.started){const g=this.time*.14+.55,m=28;this.camera.position.set(Math.cos(g)*m,11.8+Math.sin(g*.7)*1.6,Math.sin(g)*m-4),this.camera.lookAt(0,3.2,-5.5),this.atmosphere.update(e,.06,oe.WATER_MIN_LEVEL,new I(0,2,0),0),this.base.update(e,this.time,.06,n),this.interactive.update(e,this.time),this._renderFrame();return}const r=this._handleSweeping(e);let a=0;if(this.activeVehicle){const g=this.vehicles.updateActiveVehicle(e,this.activeVehicle,this.input,this.camera,this.terrain,n);g.collectedKg>0&&(this.state.totalCollected+=g.collectedKg),Math.abs(this.activeVehicle.speed)>.4&&this.interactive.interactAt(this.activeVehicle.pos,this.activeVehicle.meta.sweepWidth*.55,this.activeVehicle.meta.power,e,this.activeVehicle.pos,m=>this._onInteractiveEvent(m)),a=Math.abs(this.activeVehicle.speed)}else this.vehicles.updateIdle(e,n),this.player.update(e,this.input,(this.state.suitLevels.speed||0)+1,r,this.state.cargo/this._getTankCap(),!1);const o=this._getRelicBuffs().includes("drone")?1.25:1;this.automation.update(e,this.terrain,this.base,(g,m,S)=>{const A=wa(xs(S.x,S.z));this.state.credits+=g*oe.BASE_CREDIT_PER_KG*this._getCreditValueMult()*A.creditMult,this.state.totalCollected+=g,this._addRocketProgress(g),this.base.triggerDepositEffect()},o),this.terrain.updateBioGrowth(e,i.terraProgress,i.waterLevel,this.state.structureCounts.bioDome||0),this.vegetation.update(e,this.time,i.terraProgress,i.waterLevel);const l=this._getFocusPos();this.atmosphere.update(e,i.terraProgress,i.waterLevel,l,this.state.structureCounts.ghgHeater||0),this.base.update(e,this.time,i.terraProgress,n),this.interactive.update(e,this.time);const c=this._handleDeposits(e);this._checkMilestonesAndPhases(i),this.audio.updateContinuous(e,r,this.state.activeTool,i.terraProgress,a);const u=xs(l.x,l.z),d=wa(u),h=this.terrain.getSectorCleanPercent(u),p=this._getMilestoneMetrics(),_=Mo.find(g=>!this.state.completedMilestones.includes(g.id))||null,y=this.interactive.getWaypoints();(this.activeVehicle?this.activeVehicle.cargo:this.state.cargo)>=this._getTankCap()*.88&&y.push({id:"base_dep",label:"Sabatier Deposu",kind:"depot",x:0,y:5.5,z:-4,pct:0}),this.ui.updateHUD(this.state,i,d,h,_,_&&p[_.type]||0,this.activeVehicle?this.activeVehicle.cargo:this.state.cargo,this.activeVehicle?this.activeVehicle.meta.tankCap:this._getTankCap(),!!this.activeVehicle,this.autoSweep,this.interactive.combo,this.state.rocketProgress,this.state.rocketTarget,c),this.ui.updateWorldMarkers(this.camera,y,l),this.ui.updateMinimap(e,this.terrain,i.waterLevel,l,this._getFocusYaw(),this.base.depots,this.automation.units,y),this.saveTimer-=e,this.saveTimer<=0&&(this.saveTimer=25,this.saveNow(!1)),this._renderFrame()}_exposeDebugHook(){window.__MARS_GAME__={getTelemetry:()=>this._getTelemetry(),getState:()=>({...this.state}),grantCredits:t=>{this.state.credits+=t},launchRocket:()=>this.base.triggerRocketLaunch(),previewPhase:t=>{this.terrain.boostCleanRegion(t);const e=this._getTelemetry();return this.vegetation.forceSyncAll(e.terraProgress,e.waterLevel),this.atmosphere.update(.016,e.terraProgress,e.waterLevel,this._getFocusPos(),2),e}}}}window.addEventListener("DOMContentLoaded",()=>{new Lg});
