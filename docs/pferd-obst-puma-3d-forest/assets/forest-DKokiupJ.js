import{a as q,n as _r,o as e,r as ml}from"./words-_TFE76IP.js";var i=`attached`,a=1e3,o=1001,s=1002,c=1003,l=1004,u=1005,d=1006,f=1007,p=1008,m=1009,h=1010,g=1011,_=1012,v=1013,y=1014,b=1015,x=1016,S=1017,C=1018,w=1020,T=35902,E=35899,D=1021,O=1022,ee=1023,k=1026,A=1027,j=1028,te=1029,M=1030,ne=1031,re=1033,ie=33776,ae=33777,N=33778,oe=33779,P=35840,se=35841,ce=35842,le=35843,ue=36196,de=37492,fe=37496,pe=37488,me=37489,he=37490,ge=37491,_e=37808,ve=37809,ye=37810,be=37811,xe=37812,Se=37813,Ce=37814,we=37815,Te=37816,Ee=37817,et=37818,tt=37819,nt=37820,rt=37821,it=36492,at=36494,ot=36495,st=36283,ct=36284,lt=36285,ut=36286,F=2200,dt=2201,ft=2202,pt=2300,I=2301,mt=2302,L=2303,R=2400,ht=2401,gt=2402,_t=2500,vt=2501,yt=3200,bt=`srgb`,xt=`srgb-linear`,St=`linear`,Ct=`srgb`,wt=7680,Tt=35044,Et=35048,en=2e3;function tn(e,t){let n=e.length;for(e.push(t);n>0;){let r=n-1>>1;if(e[r]<=t)break;e[n]=e[r],n=r}e[n]=t}function nn(e){let t=e[0],n=e.pop(),r=e.length;if(r===0)return t;let i=0,a;for(;(a=2*i+1)<r&&(a+1<r&&e[a+1]<e[a]&&a++,!(e[a]>=n));)e[i]=e[a],i=a;return e[i]=n,t}function rn(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var an={};function on(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function sn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function z(...e){e=sn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function B(...e){e=sn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function cn(...e){let t=e.join(` `);t in an||(an[t]=!0,z(...e))}var ln={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},un=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},dn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),fn=1234567,pn=Math.PI/180,mn=180/Math.PI;function hn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(dn[e&255]+dn[e>>8&255]+dn[e>>16&255]+dn[e>>24&255]+`-`+dn[t&255]+dn[t>>8&255]+`-`+dn[t>>16&15|64]+dn[t>>24&255]+`-`+dn[n&63|128]+dn[n>>8&255]+`-`+dn[n>>16&255]+dn[n>>24&255]+dn[r&255]+dn[r>>8&255]+dn[r>>16&255]+dn[r>>24&255]).toLowerCase()}function V(e,t,n){return Math.max(t,Math.min(n,e))}function gn(e,t){return(e%t+t)%t}function _n(e,t,n){return(1-n)*e+n*t}function vn(e){return 2**Math.floor(Math.log2(e))}function yn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function bn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=yn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function xn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=yn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var Sn={DEG2RAD:pn,RAD2DEG:mn,generateUUID:hn,clamp:V,euclideanModulo:gn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:_n,damp:function(e,t,n,r){return _n(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(gn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(fn=e);let t=fn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*pn},radToDeg:function(e){return e*mn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:vn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:z(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:xn,denormalize:bn},H=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Cn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:z(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(V(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Tn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Tn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return wn.copy(this).projectOnVector(e),this.sub(wn)}reflect(e){return this.sub(wn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wn=new U,Tn=new Cn,W=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return cn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(En.makeScale(e,t)),this}rotate(e){return cn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(En.makeRotation(-e)),this}translate(e,t){return cn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(En.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},En=new W,er=new W().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tr=new W().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),nr=function(){let e={enabled:!0,workingColorSpace:xt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=rr(e.r),e.g=rr(e.g),e.b=rr(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ir(e.r),e.g=ir(e.g),e.b=ir(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?St:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[xt]:{primaries:t,whitePoint:r,transfer:St,toXYZ:er,fromXYZ:tr,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:bt},outputColorSpaceConfig:{drawingBufferColorSpace:bt}},[bt]:{primaries:t,whitePoint:r,transfer:Ct,toXYZ:er,fromXYZ:tr,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:bt}}}),e}();function rr(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ir(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var ar,or=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ar===void 0&&(ar=rn(`canvas`)),ar.width=e.width,ar.height=e.height;let t=ar.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=ar}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=rn(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=rr(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(rr(t[e]/255)*255):t[e]=rr(t[e]);return{data:t,width:e.width,height:e.height}}return z(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},sr=0,cr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:sr++}),this.uuid=hn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(lr(r[t].image)):e.push(lr(r[t]))}else e=lr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function lr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?or.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(z(`Texture: Unable to serialize Texture.`),{})}var ur=0,dr=new U,fr=class e extends un{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=o,i=o,a=d,s=p,c=ee,l=m,u=e.DEFAULT_ANISOTROPY,f=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ur++}),this.uuid=hn(),this.name=``,this.source=new cr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=s,this.anisotropy=u,this.format=c,this.internalFormat=null,this.type=l,this.offset=new H(0,0),this.repeat=new H(1,1),this.center=new H(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new W,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(dr).x}get height(){return this.source.getSize(dr).y}get depth(){return this.source.getSize(dr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){z(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case a:e.x-=Math.floor(e.x);break;case o:e.x=e.x<0?0:1;break;case s:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case a:e.y-=Math.floor(e.y);break;case o:e.y=e.y<0?0:1;break;case s:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};fr.DEFAULT_IMAGE=null,fr.DEFAULT_MAPPING=300,fr.DEFAULT_ANISOTROPY=1;var pr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=V(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this.w=V(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this.w=V(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},mr=class extends un{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:d,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pr(0,0,e,t),this.scissorTest=!1,this.viewport=new pr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new fr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:d,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new cr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},hr=class extends mr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},gr=class extends fr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=c,this.minFilter=c,this.wrapR=o,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},t=class extends fr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=c,this.minFilter=c,this.wrapR=o,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},G=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/vr.setFromMatrixColumn(e,0).length(),i=1/vr.setFromMatrixColumn(e,1).length(),a=1/vr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(br,e,xr)}lookAt(e,t,n){let r=this.elements;return wr.subVectors(e,t),wr.lengthSq()===0&&(wr.z=1),wr.normalize(),Sr.crossVectors(n,wr),Sr.lengthSq()===0&&(Math.abs(n.z)===1?wr.x+=1e-4:wr.z+=1e-4,wr.normalize(),Sr.crossVectors(n,wr)),Sr.normalize(),Cr.crossVectors(wr,Sr),r[0]=Sr.x,r[4]=Cr.x,r[8]=wr.x,r[1]=Sr.y,r[5]=Cr.y,r[9]=wr.y,r[2]=Sr.z,r[6]=Cr.z,r[10]=wr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],ee=r[2],k=r[6],A=r[10],j=r[14],te=r[3],M=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*ee+c*te,i[4]=a*S+o*E+s*k+c*M,i[8]=a*C+o*D+s*A+c*ne,i[12]=a*w+o*O+s*j+c*re,i[1]=l*x+u*T+d*ee+f*te,i[5]=l*S+u*E+d*k+f*M,i[9]=l*C+u*D+d*A+f*ne,i[13]=l*w+u*O+d*j+f*re,i[2]=p*x+m*T+h*ee+g*te,i[6]=p*S+m*E+h*k+g*M,i[10]=p*C+m*D+h*A+g*ne,i[14]=p*w+m*O+h*j+g*re,i[3]=_*x+v*T+y*ee+b*te,i[7]=_*S+v*E+y*k+b*M,i[11]=_*C+v*D+y*A+b*ne,i[15]=_*w+v*O+y*j+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,ee=_*O-v*D+y*E+b*T-x*w+S*C;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/ee;return e[0]=(o*O-s*D+c*E)*k,e[1]=(r*D-n*O-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*O-c*w)*k,e[5]=(t*O-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=vr.set(r[0],r[1],r[2]).length(),o=vr.set(r[4],r[5],r[6]).length(),s=vr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),yr.copy(this);let c=1/a,l=1/o,u=1/s;return yr.elements[0]*=c,yr.elements[1]*=c,yr.elements[2]*=c,yr.elements[4]*=l,yr.elements[5]*=l,yr.elements[6]*=l,yr.elements[8]*=u,yr.elements[9]*=u,yr.elements[10]*=u,t.setFromRotationMatrix(yr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=en,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=en,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},vr=new U,yr=new G,br=new U(0,0,0),xr=new U(1,1,1),Sr=new U,Cr=new U,wr=new U,Tr=new G,Er=new Cn,ei=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(V(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-V(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(V(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-V(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(V(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-V(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:z(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Tr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Tr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Er.setFromEuler(this),this.setFromQuaternion(Er,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ei.DEFAULT_ORDER=`XYZ`;var ti=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ni=0,ri=new U,ii=new Cn,ai=new G,oi=new U,si=new U,ci=new U,li=new Cn,ui=new U(1,0,0),di=new U(0,1,0),fi=new U(0,0,1),pi={type:`added`},mi={type:`removed`},hi={type:`childadded`,child:null},gi={type:`childremoved`,child:null},_i=!0,vi=!0,yi=class e extends un{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ni++}),this.uuid=hn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new ei,r=new Cn,i=new U(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new G},normalMatrix:{value:new W}}),this.matrix=new G,this.matrixWorld=new G,this.matrixAutoUpdate=_i,this.matrixWorldAutoUpdate=vi,this.matrixWorldNeedsUpdate=!1,this.layers=new ti,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ii.setFromAxisAngle(e,t),this.quaternion.multiply(ii),this}rotateOnWorldAxis(e,t){return ii.setFromAxisAngle(e,t),this.quaternion.premultiply(ii),this}rotateX(e){return this.rotateOnAxis(ui,e)}rotateY(e){return this.rotateOnAxis(di,e)}rotateZ(e){return this.rotateOnAxis(fi,e)}translateOnAxis(e,t){return ri.copy(e).applyQuaternion(this.quaternion),this.position.add(ri.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ui,e)}translateY(e){return this.translateOnAxis(di,e)}translateZ(e){return this.translateOnAxis(fi,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?oi.copy(e):oi.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),si.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(si,oi,this.up):ai.lookAt(oi,si,this.up),this.quaternion.setFromRotationMatrix(ai),r&&(ai.extractRotation(r.matrixWorld),ii.setFromRotationMatrix(ai),this.quaternion.premultiply(ii.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?B(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pi),hi.child=e,this.dispatchEvent(hi),hi.child=null):B(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(mi),gi.child=e,this.dispatchEvent(gi),gi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pi),hi.child=e,this.dispatchEvent(hi),hi.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(si,e,ci),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(si,li,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return cn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),_i}static set DEFAULT_MATRIX_AUTO_UPDATE(e){cn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),_i=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return cn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),vi}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){cn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),vi=e}};yi.DEFAULT_UP=new U(0,1,0);var bi=class extends yi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},xi={type:`move`},Si=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new bi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ci={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},wi={h:0,s:0,l:0},Ti={h:0,s:0,l:0};function Ei(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var K=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nr.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=nr.workingColorSpace){return this.r=e,this.g=t,this.b=n,nr.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=nr.workingColorSpace){if(e=gn(e,1),t=V(t,0,1),n=V(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Ei(i,r,e+1/3),this.g=Ei(i,r,e),this.b=Ei(i,r,e-1/3)}return nr.colorSpaceToWorking(this,r),this}setStyle(e,t=bt){function n(t){t!==void 0&&parseFloat(t)<1&&z(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:z(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);z(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bt){let n=Ci[e.toLowerCase()];return n===void 0?z(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=rr(e.r),this.g=rr(e.g),this.b=rr(e.b),this}copyLinearToSRGB(e){return this.r=ir(e.r),this.g=ir(e.g),this.b=ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bt){return nr.workingToColorSpace(ea.copy(this),e),Math.round(V(ea.r*255,0,255))*65536+Math.round(V(ea.g*255,0,255))*256+Math.round(V(ea.b*255,0,255))}getHexString(e=bt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nr.workingColorSpace){nr.workingToColorSpace(ea.copy(this),t);let n=ea.r,r=ea.g,i=ea.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=nr.workingColorSpace){return nr.workingToColorSpace(ea.copy(this),t),e.r=ea.r,e.g=ea.g,e.b=ea.b,e}getStyle(e=bt){nr.workingToColorSpace(ea.copy(this),e);let t=ea.r,n=ea.g,r=ea.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(wi),this.setHSL(wi.h+e,wi.s+t,wi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(wi),e.getHSL(Ti),wi.s===0&&(wi.h=Ti.h),Ti.s===0&&(Ti.h=wi.h);let n=_n(wi.h,Ti.h,t),r=_n(wi.s,Ti.s,t),i=_n(wi.l,Ti.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ea=new K;K.NAMES=Ci;var ta=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new K(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},na=class extends yi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ei,this.environmentIntensity=1,this.environmentRotation=new ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ra=new U,ia=new U,aa=new U,oa=new U,sa=new U,ca=new U,la=new U,ua=new U,da=new U,fa=new U,pa=new pr,ma=new pr,ha=new pr,ga=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ra.subVectors(e,t),r.cross(ra);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ra.subVectors(r,t),ia.subVectors(n,t),aa.subVectors(e,t);let a=ra.dot(ra),o=ra.dot(ia),s=ra.dot(aa),c=ia.dot(ia),l=ia.dot(aa),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,oa)!==null&&oa.x>=0&&oa.y>=0&&oa.x+oa.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,oa)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,oa.x),s.addScaledVector(a,oa.y),s.addScaledVector(o,oa.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return pa.setScalar(0),ma.setScalar(0),ha.setScalar(0),pa.fromBufferAttribute(e,t),ma.fromBufferAttribute(e,n),ha.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(pa,i.x),a.addScaledVector(ma,i.y),a.addScaledVector(ha,i.z),a}static isFrontFacing(e,t,n,r){return ra.subVectors(n,t),ia.subVectors(e,t),ra.cross(ia).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ra.subVectors(this.c,this.b),ia.subVectors(this.a,this.b),ra.cross(ia).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;sa.subVectors(r,n),ca.subVectors(i,n),ua.subVectors(e,n);let s=sa.dot(ua),c=ca.dot(ua);if(s<=0&&c<=0)return t.copy(n);da.subVectors(e,r);let l=sa.dot(da),u=ca.dot(da);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(sa,a);fa.subVectors(e,i);let f=sa.dot(fa),p=ca.dot(fa);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ca,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return la.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(la,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(sa,a).addScaledVector(ca,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},_a=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ya.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ya.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ya.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ya):ya.fromBufferAttribute(r,t),ya.applyMatrix4(e.matrixWorld),this.expandByPoint(ya);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ba.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ba.copy(e.boundingBox)),ba.applyMatrix4(e.matrixWorld),this.union(ba)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ya),ya.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(eo),to.subVectors(this.max,eo),xa.subVectors(e.a,eo),Sa.subVectors(e.b,eo),Ca.subVectors(e.c,eo),!ao(io,xa,Sa,Ca,to)))return!1;wa.subVectors(Sa,xa),Ta.subVectors(Ca,Sa),Ea.subVectors(xa,Ca);let t=[0,-wa.z,wa.y,0,-Ta.z,Ta.y,0,-Ea.z,Ea.y,wa.z,0,-wa.x,Ta.z,0,-Ta.x,Ea.z,0,-Ea.x,-wa.y,wa.x,0,-Ta.y,Ta.x,0,-Ea.y,Ea.x,0];return ao(t,xa,Sa,Ca,to)?(no.crossVectors(wa,Ta),t=[no.x,no.y,no.z],ao(t,xa,Sa,Ca,to)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ya).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ya).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(va[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),va[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),va[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),va[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),va[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),va[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),va[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),va[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(va)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},va=[new U,new U,new U,new U,new U,new U,new U,new U],ya=new U,ba=new _a,xa=new U,Sa=new U,Ca=new U,wa=new U,Ta=new U,Ea=new U,eo=new U,to=new U,no=new U,ro=new U,io=[1,0,0,0,1,0,0,0,1];function ao(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ro.fromArray(e,a);let o=i.x*Math.abs(ro.x)+i.y*Math.abs(ro.y)+i.z*Math.abs(ro.z),s=t.dot(ro),c=n.dot(ro),l=r.dot(ro);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var oo=new U,so=new H,co=0,lo=class extends un{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:co++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Tt,this.updateRanges=[],this.gpuType=b,this.version=0,this._normalizationScale=e===void 0?void 0:yn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)so.fromBufferAttribute(this,t),so.applyMatrix3(e),this.setXY(t,so.x,so.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)oo.fromBufferAttribute(this,t),oo.applyMatrix3(e),this.setXYZ(t,oo.x,oo.y,oo.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)oo.fromBufferAttribute(this,t),oo.applyMatrix4(e),this.setXYZ(t,oo.x,oo.y,oo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)oo.fromBufferAttribute(this,t),oo.applyNormalMatrix(e),this.setXYZ(t,oo.x,oo.y,oo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)oo.fromBufferAttribute(this,t),oo.transformDirection(e),this.setXYZ(t,oo.x,oo.y,oo.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?bn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?xn(e,this.array):Math.round(e*t)}},uo=class extends lo{constructor(e,t,n){super(new Uint16Array(e),t,n)}},fo=class extends lo{constructor(e,t,n){super(new Uint32Array(e),t,n)}},po=class extends lo{constructor(e,t,n){super(new Float32Array(e),t,n)}},mo=new _a,ho=new U,go=new U,_o=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?mo.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ho.subVectors(e,this.center);let t=ho.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ho,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(go.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ho.copy(e.center).add(go)),this.expandByPoint(ho.copy(e.center).sub(go)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},vo=0,yo=new G,bo=new yi,xo=new U,So=new _a,Co=new _a,wo=new U,To=new U,Eo=new U,es=class e extends un{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vo++}),this.uuid=hn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?fo:uo)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new W().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return yo.makeRotationFromQuaternion(e),this.applyMatrix4(yo),this}rotateX(e){return yo.makeRotationX(e),this.applyMatrix4(yo),this}rotateY(e){return yo.makeRotationY(e),this.applyMatrix4(yo),this}rotateZ(e){return yo.makeRotationZ(e),this.applyMatrix4(yo),this}translate(e,t,n){return yo.makeTranslation(e,t,n),this.applyMatrix4(yo),this}scale(e,t,n){return yo.makeScale(e,t,n),this.applyMatrix4(yo),this}lookAt(e){return bo.lookAt(e),bo.updateMatrix(),this.applyMatrix4(bo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xo).negate(),this.translate(xo.x,xo.y,xo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new po(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&z(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _a);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];So.setFromBufferAttribute(n),this.morphTargetsRelative?(To.addVectors(this.boundingBox.min,So.min),Eo.addVectors(this.boundingBox.max,So.max),this.boundingBox.expandByPoint(To),this.boundingBox.expandByPoint(Eo)):(this.boundingBox.expandByPoint(So.min),this.boundingBox.expandByPoint(So.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&B(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _o);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);else if(e){let n=this.boundingSphere.center;if(So.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Co.setFromBufferAttribute(n),this.morphTargetsRelative?(To.addVectors(So.min,Co.min),Eo.addVectors(So.max,Co.max),So.expandByPoint(To),So.expandByPoint(Eo)):(So.expandByPoint(Co.min),So.expandByPoint(Co.max))}So.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)wo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(wo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)wo.fromBufferAttribute(a,t),o&&(xo.fromBufferAttribute(e,t),wo.add(xo)),r=Math.max(r,n.distanceToSquared(wo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&B(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){B(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new lo(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let l=new U,u=new U,d=new U,f=new H,p=new H,m=new H,h=new U,g=new U;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new U,b=new U,x=new U,S=new U;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new lo(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)wo.fromBufferAttribute(e,t),wo.normalize(),e.setXYZ(t,wo.x,wo.y,wo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new lo(a,r,i)}if(this.index===null)return z(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},ts=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Tt,this.updateRanges=[],this.version=0,this.uuid=hn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ns(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ns(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ns(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=hn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var rs=new U,is=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:yn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)rs.fromBufferAttribute(this,t),rs.applyMatrix4(e),this.setXYZ(t,rs.x,rs.y,rs.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rs.fromBufferAttribute(this,t),rs.applyNormalMatrix(e),this.setXYZ(t,rs.x,rs.y,rs.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rs.fromBufferAttribute(this,t),rs.transformDirection(e),this.setXYZ(t,rs.x,rs.y,rs.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){on(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new lo(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){on(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?bn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?xn(e,this.data.array):Math.round(e*t)}},as=new U,os=new U,ss=new W,cs=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=as.subVectors(n,t).cross(os.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(as),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ss.getNormalMatrix(e),r=this.coplanarPoint(as).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ls=0,us=class extends un{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ls++}),this.uuid=hn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new K(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wt,this.stencilZFail=wt,this.stencilZPass=wt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){z(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new K().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new cs().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new H().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new H().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ds=new U,fs=new U,ps=new U,ms=new U,n=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ds)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ds.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ds.copy(this.origin).addScaledVector(this.direction,t),ds.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){fs.copy(e).add(t).multiplyScalar(.5),ps.copy(t).sub(e).normalize(),ms.copy(this.origin).sub(fs);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ps),o=ms.dot(this.direction),s=-ms.dot(ps),c=ms.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(fs).addScaledVector(ps,d),f}intersectSphere(e,t){if(e.radius<0)return null;ds.subVectors(e.center,this.origin);let n=ds.dot(this.direction),r=ds.dot(ds)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ds)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,ee,k,A,j,te;if(y>=b&&y>=x?(w=s,D=u,k=p,te=g,s>=0?(S=c,C=l,T=d,E=f,O=m,ee=h,A=_,j=v):(S=l,C=c,T=f,E=d,O=h,ee=m,A=v,j=_)):b>=x?(w=c,D=d,k=m,te=_,c>=0?(S=l,C=s,T=f,E=u,O=h,ee=p,A=v,j=g):(S=s,C=l,T=u,E=f,O=p,ee=h,A=g,j=v)):(w=l,D=f,k=h,te=v,l>=0?(S=s,C=c,T=u,E=d,O=p,ee=m,A=g,j=_):(S=c,C=s,T=d,E=u,O=m,ee=p,A=_,j=g)),w===0)return null;let M=S/w,ne=C/w,re=1/w,ie=T-M*D,ae=E-ne*D,N=O-M*k,oe=ee-ne*k,P=A-M*te,se=j-ne*te,ce=P*oe-se*N,le=ie*se-ae*P,ue=N*ae-oe*ie;if(r){if(ce<0||le<0||ue<0)return null}else if((ce<0||le<0||ue<0)&&(ce>0||le>0||ue>0))return null;let de=ce+le+ue;if(de===0)return null;let fe=re*(ce*D+le*k+ue*te);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},hs=class extends us{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new K(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},gs=new G,_s=new n,vs=new _o,ys=new U,bs=new U,xs=new U,Ss=new U,Cs=new U,ws=new U,Ts=new U,Es=new H,ec=new H,tc=new H,nc=new pr,rc=new pr,ic=new U,ac=new U,oc=class extends yi{constructor(e=new es,t=new hs){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){rc.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(nc.fromBufferAttribute(a[e],t),o?rc.addScaledVector(nc,r):rc.addScaledVector(nc.sub(n),r))}n.add(rc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vs.copy(n.boundingSphere),vs.applyMatrix4(i),_s.copy(e.ray).recast(e.near),vs.containsPoint(_s.origin)===!1&&(_s.intersectSphere(vs,ys)===null||_s.origin.distanceToSquared(ys)>(e.far-e.near)**2)||(gs.copy(i).invert(),_s.copy(e.ray).applyMatrix4(gs),(n.boundingBox===null||_s.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,_s)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=sc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=sc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=sc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=sc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function sc(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,bs),e.getVertexAttribute(`position`,c,xs),e.getVertexAttribute(`position`,l,Ss);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ac.copy(s),ac.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ac);return c<n.near||c>n.far?null:{distance:c,point:ac.clone(),object:e}}(e,t,n,r,bs,xs,Ss,ic);if(u){let t=new U;ga.getBarycoord(ic,bs,xs,Ss,t),i&&(e.getVertexAttribute(`uv`,s,Es),e.getVertexAttribute(`uv`,c,ec),e.getVertexAttribute(`uv`,l,tc),u.uv=new H().addScaledVector(Es,t.x).addScaledVector(ec,t.y).addScaledVector(tc,t.z)),a&&(e.getVertexAttribute(`uv1`,s,Es),e.getVertexAttribute(`uv1`,c,ec),e.getVertexAttribute(`uv1`,l,tc),u.uv1=new H().addScaledVector(Es,t.x).addScaledVector(ec,t.y).addScaledVector(tc,t.z)),o&&(e.getVertexAttribute(`normal`,s,Cs),e.getVertexAttribute(`normal`,c,ws),e.getVertexAttribute(`normal`,l,Ts),u.normal=new U().addScaledVector(Cs,t.x).addScaledVector(ws,t.y).addScaledVector(Ts,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new U,materialIndex:0};ga.getNormal(bs,xs,Ss,n.normal),u.face=n,u.barycoord=t}return u}var cc=new pr,lc=new pr,uc=new pr,dc=new pr,fc=new pr,pc=new U,mc=new _o,hc=new G,gc=new n,_c=class extends oc{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=i,this.bindMatrix=new G,this.bindMatrixInverse=new G,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new _a),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,pc),this.boundingBox.expandByPoint(pc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new _o),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,pc),this.boundingSphere.expandByPoint(pc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mc.copy(this.boundingSphere),mc.applyMatrix4(r),e.ray.intersectsSphere(mc)!==!1&&(hc.copy(r).invert(),gc.copy(e.ray).applyMatrix4(hc),this.boundingBox===null||gc.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,gc))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(fc.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,fc),n.x=fc.x,n.y=fc.y,n.z=fc.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new pr,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():z(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;lc.fromBufferAttribute(r.attributes.skinIndex,e),uc.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(cc.copy(t),t.set(0,0,0,0)):(cc.set(t.x,t.y,t.z,1),t.set(0,0,0)),cc.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=uc.getComponent(e);if(r!==0){let i=lc.getComponent(e);dc.copy(cc).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(dc,r)}}return t.isVector4&&(t.w=cc.w),t.applyMatrix4(this.bindMatrixInverse)}},vc=class extends yi{constructor(){super(),this.isBone=!0,this.type=`Bone`}},yc=class extends fr{constructor(e=null,t=1,n=1,r,i,a,o,s,l=c,u=c,d,f){super(null,a,o,s,l,u,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bc=new G,xc=new G,Sc=class e{constructor(e=[],t=[]){this.uuid=hn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){z(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new G)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new G;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:xc;bc.multiplyMatrices(i,t[r]),bc.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new yc(t,e,e,ee,b);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(z(`Skeleton: No bone found with UUID:`,r),i=new vc),this.bones.push(i),this.boneInverses.push(new G().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Cc=class extends lo{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},wc=new G,Tc=new G,Ec=[],el=new _a,tl=new G,nl=new oc,rl=new _o,il=class extends oc{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Cc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,tl)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new _a),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,wc),el.copy(e.boundingBox).applyMatrix4(wc),this.boundingBox.union(el)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _o),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,wc),rl.copy(e.boundingSphere).applyMatrix4(wc),this.boundingSphere.union(rl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(nl.geometry=this.geometry,nl.material=this.material,nl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rl.copy(this.boundingSphere),rl.applyMatrix4(n),e.ray.intersectsSphere(rl)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,wc),Tc.multiplyMatrices(n,wc),nl.matrixWorld=Tc,nl.raycast(e,Ec);for(let e=0,n=Ec.length;e<n;e++){let n=Ec[e];n.instanceId=i,n.object=this,t.push(n)}Ec.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Cc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new yc(new Float32Array(r*this.count),r,this.count,j,b));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},al=new _o,ol=new H(.5,.5),sl=new U,cl=class{constructor(e=new cs,t=new cs,n=new cs,r=new cs,i=new cs,a=new cs){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=en,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),al.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),al.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(al)}intersectsSprite(e){return al.center.set(0,0,0),al.radius=.7071067811865476+ol.distanceTo(e.center),al.applyMatrix4(e.matrixWorld),this.intersectsSphere(al)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(sl.x=r.normal.x>0?e.max.x:e.min.x,sl.y=r.normal.y>0?e.max.y:e.min.y,sl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(sl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ll=new G,ul=class e{constructor(){this.coordinateSystem=en,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];ll.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new cl),n[e].setFromProjectionMatrix(ll,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new cl),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}};function dl(e,t){return e-t}function fl(e,t){return e.z-t.z}function pl(e,t){return t.z-e.z}var r=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,r){let i=this.pool,a=this.list;this.index>=i.length&&i.push({start:-1,count:-1,z:-1,index:-1});let o=i[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=r}reset(){this.list.length=0,this.index=0}},hl=new G,gl=new K(1,1,1),_l=new cl,vl=new ul,yl=new _a,bl=new _o,xl=new U,Sl=new U,Cl=new U,wl=new U,Tl=new r,El=new oc,eu=[];function tu(e,t,n=0){let r=t.itemSize;if(e.isInterleavedBufferAttribute||e.array.constructor!==t.array.constructor){let i=e.count;for(let a=0;a<i;a++)for(let i=0;i<r;i++)t.setComponent(a+n,i,e.getComponent(a,i))}else t.array.set(e.array,n*r);t.needsUpdate=!0}function nu(e,t){if(e.constructor!==t.constructor){let n=Math.min(e.length,t.length);for(let r=0;r<n;r++)t[r]=e[r]}else{let n=Math.min(e.length,t.length);t.set(new e.constructor(e.buffer,0,n))}}var ru=class extends oc{constructor(e,t,n=t*2,r){super(new es,r),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(e),this._mergedDrawStarts=new Int32Array(e),this._mergedDrawInstanceCounts=new Int32Array(e),this._mergedDrawCount=0,this._matricesTexture=null,this._colorsTexture=null,this._indirectTexture=this._createIndirectTexture(),this._indirectTextures=[],this._previousMatricesTexture=null,this._initMatricesTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_getIndirectTexture(e){if(e===0)return this._indirectTexture;let t=this._indirectTextures,n=t[e-1];return n===void 0&&(n=this._createIndirectTexture(),t[e-1]=n),n}_createIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);return e=Math.ceil(e),new yc(new Uint32Array(e*e),e,e,te,y)}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new yc(new Float32Array(e*e*4),e,e,ee,b);this._matricesTexture=t}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new yc(new Float32Array(e*e*4).fill(1),e,e,ee,b);t.colorSpace=nr.workingColorSpace,this._colorsTexture=t}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,r=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in e.attributes){let{array:i,itemSize:a,normalized:o}=e.getAttribute(r),s=new lo(new i.constructor(n*a),a,o);t.setAttribute(r,s)}if(e.getIndex()!==null){let e=n>65535?new Uint32Array(r):new Uint16Array(r);t.setIndex(new lo(e,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw Error(`THREE.BatchedMesh: All geometries must consistently have "index".`);for(let n in t.attributes){if(!e.hasAttribute(n))throw Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let r=e.getAttribute(n),i=t.getAttribute(n);if(r.itemSize!==i.itemSize||r.normalized!==i.normalized)throw Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _a);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,r=t.length;n<r;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,hl),this.getBoundingBoxAt(r,yl).applyMatrix4(hl),e.union(yl)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _o);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,r=t.length;n<r;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,hl),this.getBoundingSphereAt(r,bl).applyMatrix4(hl),e.union(bl)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw Error(`THREE.BatchedMesh: Maximum item count reached.`);let t={visible:!0,active:!0,geometryIndex:e},n=null;this._availableInstanceIds.length>0?(n=nn(this._availableInstanceIds),this._instanceInfo[n]=t):(n=this._instanceInfo.length,this._instanceInfo.push(t));let r=this._matricesTexture;hl.identity().toArray(r.image.data,n*16),r.needsUpdate=!0;let i=this._colorsTexture;return i&&(gl.toArray(i.image.data,n*4),i.needsUpdate=!0),this._visibilityChanged=!0,n}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);let r={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},i=this._geometryInfo;r.vertexStart=this._nextVertexStart,r.reservedVertexCount=t===-1?e.getAttribute(`position`).count:t;let a=e.getIndex(),o;if(a!==null&&(r.indexStart=this._nextIndexStart,r.reservedIndexCount=n===-1?a.count:n),r.indexStart!==-1&&r.indexStart+r.reservedIndexCount>this._maxIndexCount||r.vertexStart+r.reservedVertexCount>this._maxVertexCount)throw Error(`THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.`);return this._availableGeometryIds.length>0?i[o=nn(this._availableGeometryIds)]=r:(o=this._geometryCount,this._geometryCount++,i.push(r)),this.setGeometryAt(o,e),this._nextIndexStart=r.indexStart+r.reservedIndexCount,this._nextVertexStart=r.vertexStart+r.reservedVertexCount,o}setGeometryAt(e,t){if(e>=this._geometryCount)throw Error(`THREE.BatchedMesh: Maximum geometry count reached.`);this._validateGeometry(t);let n=this.geometry,r=n.getIndex()!==null,i=n.getIndex(),a=t.getIndex(),o=this._geometryInfo[e];if(r&&a.count>o.reservedIndexCount||t.attributes.position.count>o.reservedVertexCount)throw Error(`THREE.BatchedMesh: Reserved space not large enough for provided geometry.`);let s=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=t.getAttribute(`position`).count;for(let e in n.attributes){let r=t.getAttribute(e),i=n.getAttribute(e);tu(r,i,s);let a=r.itemSize;for(let e=r.count,t=c;e<t;e++){let t=s+e;for(let e=0;e<a;e++)i.setComponent(t,e,0)}i.needsUpdate=!0,i.addUpdateRange(s*a,c*a)}if(r){let e=o.indexStart,n=o.reservedIndexCount;o.indexCount=t.getIndex().count;for(let t=0;t<a.count;t++)i.setX(e+t,s+a.getX(t));for(let t=a.count,r=n;t<r;t++)i.setX(e+t,s);i.needsUpdate=!0,i.addUpdateRange(e,o.reservedIndexCount)}return o.start=r?o.indexStart:o.vertexStart,o.count=r?o.indexCount:o.vertexCount,o.boundingBox=null,t.boundingBox!==null&&(o.boundingBox=t.boundingBox.clone()),o.boundingSphere=null,t.boundingSphere!==null&&(o.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let n=this._instanceInfo;for(let t=0,r=n.length;t<r;t++)n[t].active&&n[t].geometryIndex===e&&this.deleteInstance(t);return t[e].active=!1,tn(this._availableGeometryIds,e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,tn(this._availableInstanceIds,e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,n=this._geometryInfo,r=n.map((e,t)=>t).sort((e,t)=>n[e].vertexStart-n[t].vertexStart),i=this.geometry;for(let a=0,o=n.length;a<o;a++){let o=n[r[a]];if(o.active!==!1){if(i.index!==null){if(o.indexStart!==t){let{indexStart:n,vertexStart:r,reservedIndexCount:a}=o,s=i.index,c=s.array,l=e-r;for(let e=n;e<n+a;e++)c[e]=c[e]+l;s.array.copyWithin(t,n,n+a),s.addUpdateRange(t,a),s.needsUpdate=!0,o.indexStart=t}t+=o.reservedIndexCount}if(o.vertexStart!==e){let{vertexStart:t,reservedVertexCount:n}=o,r=i.attributes;for(let i in r){let a=r[i],{array:o,itemSize:s}=a;o.copyWithin(e*s,t*s,(t+n)*s),a.addUpdateRange(e*s,n*s),a.needsUpdate=!0}o.vertexStart=e}e+=o.reservedVertexCount,o.start=i.index?o.indexStart:o.vertexStart}}return this._nextIndexStart=t,this._nextVertexStart=e,this._visibilityChanged=!0,this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,r=this._geometryInfo[e];if(r.boundingBox===null){let e=new _a,t=n.index,i=n.attributes.position;for(let n=r.start,a=r.start+r.count;n<a;n++){let r=n;t&&(r=t.getX(r)),e.expandByPoint(xl.fromBufferAttribute(i,r))}r.boundingBox=e}return t.copy(r.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,r=this._geometryInfo[e];if(r.boundingSphere===null){let t=new _o;this.getBoundingBoxAt(e,yl),yl.getCenter(t.center);let i=n.index,a=n.attributes.position,o=0;for(let e=r.start,n=r.start+r.count;e<n;e++){let n=e;i&&(n=i.getX(n)),xl.fromBufferAttribute(a,n),o=Math.max(o,t.center.distanceToSquared(xl))}t.radius=Math.sqrt(o),r.boundingSphere=t}return t.copy(r.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let n=this._matricesTexture,r=this._matricesTexture.image.data;return t.toArray(r,e*16),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null?t.isVector4?t.set(1,1,1,1):t.setRGB(1,1,1):t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t||(this._instanceInfo[e].visible=t,this._visibilityChanged=!0),this}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this._visibilityChanged=!0,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){let t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(dl);t[t.length-1]===n.length-1;)n.pop(),t.pop();if(e<n.length)throw Error(`THREE.BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let r=new Int32Array(e),i=new Int32Array(e);nu(this._multiDrawCounts,r),nu(this._multiDrawStarts,i),this._multiDrawCounts=r,this._multiDrawStarts=i;let a=new Int32Array(e),o=new Int32Array(e),s=new Int32Array(e);nu(this._mergedDrawCounts,a),nu(this._mergedDrawStarts,o),nu(this._mergedDrawInstanceCounts,s),this._mergedDrawCounts=a,this._mergedDrawStarts=o,this._mergedDrawInstanceCounts=s,this._maxInstanceCount=e;let c=this._indirectTexture,l=this._matricesTexture,u=this._colorsTexture;c.dispose(),this._indirectTexture=this._createIndirectTexture(),nu(c.image.data,this._indirectTexture.image.data),this._disposeIndirectTextures(),l.dispose(),this._initMatricesTexture(),nu(l.image.data,this._matricesTexture.image.data),u&&(u.dispose(),this._initColorsTexture(),nu(u.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(e,t){let n=[...this._geometryInfo].filter(e=>e.active);if(Math.max(...n.map(e=>e.vertexStart+e.reservedVertexCount))>e)throw Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(e=>e.indexStart+e.reservedIndexCount))>t)throw Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new es,this._initializeGeometry(r));let i=this.geometry;r.index&&nu(r.index.array,i.index.array);for(let e in r.attributes)nu(r.attributes[e].array,i.attributes[e].array);this._visibilityChanged=!0}raycast(e,t){let n=this._instanceInfo,r=this._geometryInfo,i=this.matrixWorld,a=this.geometry;if(this.boundingSphere===null&&this.computeBoundingSphere(),bl.copy(this.boundingSphere),bl.applyMatrix4(i),e.ray.intersectsSphere(bl)!==!1){El.material=this.material,El.geometry.index=a.index,El.geometry.attributes=a.attributes,El.geometry.boundingBox===null&&(El.geometry.boundingBox=new _a),El.geometry.boundingSphere===null&&(El.geometry.boundingSphere=new _o);for(let a=0,o=n.length;a<o;a++){if(!n[a].visible||!n[a].active)continue;let o=n[a].geometryIndex,s=r[o];El.geometry.setDrawRange(s.start,s.count),this.getMatrixAt(a,El.matrixWorld).premultiply(i),this.getBoundingBoxAt(o,El.geometry.boundingBox),this.getBoundingSphereAt(o,El.geometry.boundingSphere),El.raycast(e,eu);for(let e=0,n=eu.length;e<n;e++){let n=eu[e];n.object=this,n.batchId=a,t.push(n)}eu.length=0}El.material=null,El.geometry.index=null,El.geometry.attributes={},El.geometry.setDrawRange(0,1/0)}}copy(e,t){return super.copy(e,t),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this.customSort=e.customSort,this._geometryInfo=e._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox===null?null:e.boundingBox.clone(),boundingSphere:e.boundingSphere===null?null:e.boundingSphere.clone()})),this._instanceInfo=e._instanceInfo.map(e=>({...e})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._visibilityChanged=!0,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._multiDrawBytesPerElement=e._multiDrawBytesPerElement,this._mergedDrawCounts=e._mergedDrawCounts.slice(),this._mergedDrawStarts=e._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=e._mergedDrawInstanceCounts.slice(),this._multiDrawCount=e._multiDrawCount,this._mergedDrawCount=e._mergedDrawCount,this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),e._colorsTexture===null?this._colorsTexture=null:(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null),this._disposeIndirectTextures()}_disposeIndirectTextures(){for(let e of this._indirectTextures)e!==void 0&&e.dispose();this._indirectTextures=[]}_updateDrawParameters(e,t,n,r=`multiDraw`,i=this._indirectTexture){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let a=t.getIndex(),o=a===null?1:a.array.BYTES_PER_ELEMENT,s=1;n.wireframe&&(s=2,o=t.attributes.position.count>65535?4:2);let c=this._instanceInfo,l=this._multiDrawStarts,u=this._multiDrawCounts,d=this._mergedDrawStarts,f=this._mergedDrawCounts,p=this._mergedDrawInstanceCounts,m=this._geometryInfo,h=this.perObjectFrustumCulled,g=i.image.data,_=e.isArrayCamera?vl:_l;h&&(e.isArrayCamera?_.setFromArrayCamera(e):(hl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).multiply(this.matrixWorld),_.setFromProjectionMatrix(hl,e.coordinateSystem,e.reversedDepth)));let v=0,y=0;if(this.sortObjects){hl.copy(this.matrixWorld).invert(),Sl.setFromMatrixPosition(e.matrixWorld).applyMatrix4(hl),Cl.set(0,0,-1).transformDirection(e.matrixWorld).transformDirection(hl);for(let e=0,t=c.length;e<t;e++)if(c[e].visible&&c[e].active){let t=c[e].geometryIndex;this.getMatrixAt(e,hl),this.getBoundingSphereAt(t,bl).applyMatrix4(hl);let n=!1;if(h&&(n=!_.intersectsSphere(bl)),!n){let n=m[t],r=wl.subVectors(bl.center,Sl).dot(Cl);Tl.push(n.start,n.count,r,e)}}let t=Tl.list,i=this.customSort;i===null?t.sort(n.transparent?pl:fl):i.call(this,t,e);for(let e=0,n=t.length;e<n;e++){let n=t[e],i=n.start*o*s,a=n.count*s;r===`merged`?y>0&&d[y-1]===i&&f[y-1]===a?p[y-1]++:(d[y]=i,f[y]=a,p[y]=1,y++):(l[v]=i,u[v]=a),g[v]=n.index,v++}Tl.reset()}else for(let e=0,t=c.length;e<t;e++)if(c[e].visible&&c[e].active){let t=c[e].geometryIndex,n=!1;if(h&&(this.getMatrixAt(e,hl),this.getBoundingSphereAt(t,bl).applyMatrix4(hl),n=!_.intersectsSphere(bl)),!n){let n=m[t],i=n.start*o*s,a=n.count*s;r===`merged`?y>0&&d[y-1]===i&&f[y-1]===a?p[y-1]++:(d[y]=i,f[y]=a,p[y]=1,y++):(l[v]=i,u[v]=a),g[v]=e,v++}}i.needsUpdate=!0,this._multiDrawCount=v,this._mergedDrawCount=y,this._multiDrawBytesPerElement=o,this._visibilityChanged=!1}onBeforeRender(e,t,n,r,i){e.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,r,i)}onBeforeShadow(e,t,n,r,i,a){e.isWebGPURenderer!==!0&&this._updateDrawParameters(r,i,a)}},iu=class extends us{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new K(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},au=new U,ou=new U,su=new G,cu=new n,lu=new _o,uu=new U,du=new U,fu=class extends yi{constructor(e=new es,t=new iu){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)au.fromBufferAttribute(t,e-1),ou.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=au.distanceTo(ou);e.setAttribute(`lineDistance`,new po(n,1))}else z(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lu.copy(n.boundingSphere),lu.applyMatrix4(r),lu.radius+=i,e.ray.intersectsSphere(lu)===!1)return;su.copy(r).invert(),cu.copy(e.ray).applyMatrix4(su);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=pu(this,e,cu,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=pu(this,e,cu,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=pu(this,e,cu,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=pu(this,e,cu,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function pu(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(au.fromBufferAttribute(s,i),ou.fromBufferAttribute(s,a),n.distanceSqToSegment(au,ou,uu,du)>r)return;uu.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(uu);if(!(c<t.near||c>t.far))return{distance:c,point:du.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var mu=new U,hu=new U,gu=class extends fu{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)mu.fromBufferAttribute(t,e),hu.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+mu.distanceTo(hu);e.setAttribute(`lineDistance`,new po(n,1))}else z(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},_u=class extends fu{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},vu=class extends us{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new K(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},yu=new G,bu=new n,xu=new _o,Su=new U,Cu=class extends yi{constructor(e=new es,t=new vu){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xu.copy(n.boundingSphere),xu.applyMatrix4(r),xu.radius+=i,e.ray.intersectsSphere(xu)===!1)return;yu.copy(r).invert(),bu.copy(e.ray).applyMatrix4(yu);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Su.fromBufferAttribute(l,n),wu(Su,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Su.fromBufferAttribute(l,a),wu(Su,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function wu(e,t,n,r,i,a,o){let s=bu.distanceSqToPoint(e);if(s<n){let n=new U;bu.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Tu=class extends fr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Eu=class extends fr{constructor(e,t,n=y,r,i,a,o=c,s=c,l,u=k,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,a,o,s,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new cr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ed=class extends Eu{constructor(e,t=y,n=301,r,i,a=c,o=c,s,l=k){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,i,a,o,s,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},td=class extends fr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},nd=class e extends es{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new po(c,3)),this.setAttribute(`normal`,new po(l,3)),this.setAttribute(`uv`,new po(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},rd=class e extends es{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new U,_=new U,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new po(u,3)),this.setAttribute(`normal`,new po(d,3)),this.setAttribute(`uv`,new po(f,2));function _(n){let i=p,a=new H,m=new U,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},id=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){z(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new H:new U);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,r=[],i=[],a=[],o=new U,s=new G;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new U)}i[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(V(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(V(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function ad(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var od=new U,sd=new U,cd=new ad,ld=new ad,ud=new ad,dd=class extends id{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new U){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(sd.subVectors(n[0],n[1]).add(n[0]),s=sd);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(od.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=od),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),cd.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),ld.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),ud.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(cd.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),ld.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),ud.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(cd.calc(o),ld.calc(o),ud.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}},fd=class e extends es{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new po(p,3)),this.setAttribute(`normal`,new po(m,3)),this.setAttribute(`uv`,new po(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},pd=class e extends es{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new U,d=new U,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new po(p,3)),this.setAttribute(`normal`,new po(m,3)),this.setAttribute(`uv`,new po(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function md(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(gd(i))i.isRenderTargetTexture?(z(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(gd(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function hd(e){let t={};for(let n=0;n<e.length;n++){let r=md(e[n]);for(let e in r)t[e]=r[e]}return t}function gd(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function _d(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:nr.workingColorSpace}var vd={clone:md,merge:hd},yd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xd=class extends us{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yd,this.fragmentShader=bd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=md(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new K().setHex(r.value);break;case`v2`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new pr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new G().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Sd=class extends xd{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Cd=class extends us{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new K(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},wd=class extends Cd{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new H(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new K(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new K(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new K(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return V(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return cn(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){cn(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Td=class extends us{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new K(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ed=class extends us{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=yt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ef=class extends us{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function tf(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function nf(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function rf(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function af(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}var of=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},sf=class extends of{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:R,endingEnd:R}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ht:i=e,o=2*t-n;break;case gt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ht:a=e,s=2*n-t;break;case gt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},cf=class extends of{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},lf=class extends of{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},uf=class extends of{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=pf(n,t,g,y,r);i[p]=df(x,o,_,b,m)}return i}};function df(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function ff(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function pf(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=df(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=ff(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var mf=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=tf(t,this.TimeBufferType),this.values=tf(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:tf(e.times,Array),values:tf(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),nf(e.settings)&&(n.settings={inTangents:tf(e.settings.inTangents,Array),outTangents:tf(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new lf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new cf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new sf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new uf(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case pt:t=this.InterpolantFactoryMethodDiscrete;break;case I:t=this.InterpolantFactoryMethodLinear;break;case mt:t=this.InterpolantFactoryMethodSmooth;break;case L:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return z(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pt;case this.InterpolantFactoryMethodLinear:return I;case this.InterpolantFactoryMethodSmooth:return mt;case this.InterpolantFactoryMethodBezier:return L}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;nf(this.settings)&&(hf(this.settings.inTangents,e),hf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;nf(this.settings)&&(gf(this.settings.inTangents,e),gf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(B(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(B(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){B(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){B(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){B(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===mt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,nf(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function hf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function gf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}mf.prototype.ValueTypeName=``,mf.prototype.TimeBufferType=Float32Array,mf.prototype.ValueBufferType=Float32Array,mf.prototype.DefaultInterpolation=I;var _f=class extends mf{constructor(e,t,n){super(e,t,n)}};_f.prototype.ValueTypeName=`bool`,_f.prototype.ValueBufferType=Array,_f.prototype.DefaultInterpolation=pt,_f.prototype.InterpolantFactoryMethodLinear=void 0,_f.prototype.InterpolantFactoryMethodSmooth=void 0;var vf=class extends mf{constructor(e,t,n,r){super(e,t,n,r)}};vf.prototype.ValueTypeName=`color`;var yf=class extends mf{constructor(e,t,n,r){super(e,t,n,r)}};yf.prototype.ValueTypeName=`number`;var bf=class extends of{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Cn.slerpFlat(i,0,a,c-o,a,c,s);return i}},xf=class extends mf{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new bf(this.times,this.values,this.getValueSize(),e)}};xf.prototype.ValueTypeName=`quaternion`,xf.prototype.InterpolantFactoryMethodSmooth=void 0;var Sf=class extends mf{constructor(e,t,n){super(e,t,n)}};Sf.prototype.ValueTypeName=`string`,Sf.prototype.ValueBufferType=Array,Sf.prototype.DefaultInterpolation=pt,Sf.prototype.InterpolantFactoryMethodLinear=void 0,Sf.prototype.InterpolantFactoryMethodSmooth=void 0;var Cf=class extends mf{constructor(e,t,n,r){super(e,t,n,r)}};Cf.prototype.ValueTypeName=`vector`;var wf=class{constructor(e=``,t=-1,n=[],r=_t){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=hn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(Tf(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(mf.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=rf(o);o=af(o,1,c),s=af(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new yf(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;Array.isArray(e)||(n=e.geometry&&e.geometry.animations||e.animations);for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Tf(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=function(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return yf;case`vector`:case`vector2`:case`vector3`:case`vector4`:return Cf;case`color`:return vf;case`quaternion`:return xf;case`bool`:case`boolean`:return _f;case`string`:return Sf}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}(e.type),n;if(e.times===void 0){let t=[],n=[];(function(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}})(e.keys,t,n,`value`),e.times=t,e.values=n}return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),nf(e.settings)&&(n.settings={inTangents:tf(e.settings.inTangents,Float32Array),outTangents:tf(e.settings.outTangents,Float32Array)}),n}var Ef={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(ep(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!ep(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function ep(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var tp=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},np=class{constructor(e){this.manager=e===void 0?tp:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};np.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var rp={},ip=class extends Error{constructor(e,t){super(e),this.response=t}},ap=class extends np{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=Ef.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(rp[e]!==void 0){rp[e].push({onLoad:t,onProgress:n,onError:r});return}rp[e]=[],rp[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&z(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=rp[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new ip(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{Ef.add(`file:${e}`,t);let n=rp[e];delete rp[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=rp[e];if(n===void 0)throw this.manager.itemError(e),t;delete rp[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},op=new WeakMap,sp=class extends np{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Ef.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=op.get(a);e===void 0&&(e=[],op.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=rn(`img`);function s(){l(),t&&t(this);let n=op.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}op.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),Ef.remove(`image:${e}`);let n=op.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}op.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ef.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},cp=class extends np{constructor(e){super(e)}load(e,t,n,r){let i=new fr,a=new sp(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},lp=class extends yi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new K(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},up=class extends lp{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(yi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new K(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},dp=new G,fp=new U,pp=new U,mp=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new H(512,512),this.mapType=m,this.map=null,this.mapPass=null,this.matrix=new G,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cl,this._frameExtents=new H(1,1),this._viewportCount=1,this._viewports=[new pr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;fp.setFromMatrixPosition(e.matrixWorld),t.position.copy(fp),pp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(pp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){dp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(dp,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(dp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},hp=new U,gp=new Cn,_p=new U,vp=class extends yi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new G,this.projectionMatrix=new G,this.projectionMatrixInverse=new G,this.coordinateSystem=en,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(hp,gp,_p),_p.x===1&&_p.y===1&&_p.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hp,gp,_p.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(hp,gp,_p),_p.x===1&&_p.y===1&&_p.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hp,gp,_p.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},yp=new U,bp=new H,xp=new H,Sp=class extends vp{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=mn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(pn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return mn*2*Math.atan(Math.tan(pn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){yp.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(yp.x,yp.y).multiplyScalar(-e/yp.z),yp.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yp.x,yp.y).multiplyScalar(-e/yp.z)}getViewSize(e,t){return this.getViewBounds(e,bp,xp),t.subVectors(xp,bp)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(pn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Cp=class extends mp{constructor(){super(new Sp(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=mn*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},wp=class extends lp{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(yi.DEFAULT_UP),this.updateMatrix(),this.target=new yi,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new Cp}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Tp=class extends mp{constructor(){super(new Sp(90,1,.5,500)),this.isPointLightShadow=!0}},Ep=class extends lp{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Tp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},em=class extends vp{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},tm=class extends mp{constructor(){super(new em(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},nm=class extends lp{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(yi.DEFAULT_UP),this.updateMatrix(),this.target=new yi,this.shadow=new tm}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},rm=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},im=new WeakMap,am=class extends np{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&z(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&z(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Ef.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{im.has(a)===!0?(r&&r(im.get(a)),i.manager.itemError(e)):t&&t(n),i.manager.itemEnd(e)});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return Ef.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),im.set(s,t),Ef.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});Ef.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},om=-90,sm=1,cm=class extends yi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Sp(om,sm,e,t);r.layers=this.layers,this.add(r);let i=new Sp(om,sm,e,t);i.layers=this.layers,this.add(i);let a=new Sp(om,sm,e,t);a.layers=this.layers,this.add(a);let o=new Sp(om,sm,e,t);o.layers=this.layers,this.add(o);let s=new Sp(om,sm,e,t);s.layers=this.layers,this.add(s);let c=new Sp(om,sm,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},lm=class extends Sp{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},um=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let r,i,a;switch(t){case`quaternion`:r=this._slerp,i=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case`string`:case`bool`:r=this._select,i=this._select,a=this._setAdditiveIdentityOther,this.buffer=Array(n*5);break;default:r=this._lerp,i=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=i,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,r=this.valueSize,i=e*r+r,a=this.cumulativeWeight;if(a===0){for(let e=0;e!==r;++e)n[i+e]=n[e];a=t}else{a+=t;let e=t/a;this._mixBufferRegion(n,i,0,e,r)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,r=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,r=e*t+t,i=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,i<1){let e=t*this._origIndex;this._mixBufferRegion(n,r,e,1-i,t)}a>0&&this._mixBufferRegionAdditive(n,r,this._addIndex*t,1,t);for(let e=t,i=t+t;e!==i;++e)if(n[e]!==n[e+t]){o.setValue(n,r);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,r=n*this._origIndex;e.getValue(t,r);for(let e=n,i=r;e!==i;++e)t[e]=t[r+e%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,r,i){if(r>=.5)for(let r=0;r!==i;++r)e[t+r]=e[n+r]}_slerp(e,t,n,r){Cn.slerpFlat(e,t,e,t,e,n,r)}_slerpAdditive(e,t,n,r,i){let a=this._workIndex*i;Cn.multiplyQuaternionsFlat(e,a,e,t,e,n),Cn.slerpFlat(e,t,e,t,e,a,r)}_lerp(e,t,n,r,i){let a=1-r;for(let o=0;o!==i;++o){let i=t+o;e[i]=e[i]*a+e[n+o]*r}}_lerpAdditive(e,t,n,r,i){for(let a=0;a!==i;++a){let i=t+a;e[i]=e[i]+e[n+a]*r}}},dm=RegExp(`[\\[\\]\\.:\\/]`,`g`),fm=`[^\\[\\]\\.:\\/]`,pm=`((?:WC+[\\/:])*)`.replace(`WC`,fm),mm=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,fm),hm=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,fm),gm=RegExp(`^`+pm+`([^\\[\\]:\\/]+)?`+mm+hm+`$`),_m=[`material`,`materials`,`bones`,`map`],vm=[`__proto__`,`constructor`,`prototype`],ym=class{constructor(e,t,n){let r=n||bm.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},bm=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(dm,``)}static parseTrackName(e){let t=gm.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);_m.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){z(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(vm.includes(r)||vm.includes(n.objectIndex)||vm.includes(i)||vm.includes(a)){B(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){B(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){B(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){B(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){B(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){B(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){B(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){B(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bm.Composite=ym,bm.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},bm.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},bm.prototype.GetterByBindingType=[bm.prototype._getValue_direct,bm.prototype._getValue_array,bm.prototype._getValue_arrayElement,bm.prototype._getValue_toArray],bm.prototype.SetterByBindingTypeAndVersioning=[[bm.prototype._setValue_direct,bm.prototype._setValue_direct_setNeedsUpdate,bm.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bm.prototype._setValue_array,bm.prototype._setValue_array_setNeedsUpdate,bm.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bm.prototype._setValue_arrayElement,bm.prototype._setValue_arrayElement_setNeedsUpdate,bm.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bm.prototype._setValue_fromArray,bm.prototype._setValue_fromArray_setNeedsUpdate,bm.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xm=class{constructor(e,t,n=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=r;let i=t.tracks,a=i.length,o=Array(a),s={endingStart:R,endingEnd:R};for(let e=0;e!==a;++e){let t=i[e].createInterpolant(null);o[e]=t,t.settings=s}this._interpolantSettings=s,this._interpolants=o,this._propertyBindings=Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=dt,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let n=this._clip.duration,r=e._clip.duration,i=r/n,a=n/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,i,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let r=this._mixer,i=r.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=r._lendControlInterpolant(),this._timeScaleInterpolant=o);let s=o.parameterPositions,c=o.sampleValues;return s[0]=i,s[1]=i+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,r){if(!this.enabled){this._updateWeight(e);return}let i=this._startTime;if(i!==null){let r=(e-i)*n;r<0||n===0?t=0:(this._startTime=null,t=n*r)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let e=this._interpolants,t=this._propertyBindings;switch(this.blendMode){case vt:for(let n=0,r=e.length;n!==r;++n)e[n].evaluate(a),t[n].accumulateAdditive(o);break;case _t:default:for(let n=0,i=e.length;n!==i;++n)e[n].evaluate(a),t[n].accumulate(r,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,r=this.time+e,i=this._loopCount,a=n===ft;if(e===0)return i===-1?r:a&&(i&1)==1?t-r:r;if(n===2200){i===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e<0?-1:1})}}else{if(i===-1&&(e>=0?(i=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),r>=t||r<0){let n=Math.floor(r/t);r-=t*n,i+=Math.abs(n);let o=this.repetitions-i;if(o<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e>0?1:-1});else{if(o===1){let t=e<0;this._setEndings(t,!t,a)}else this._setEndings(!1,!1,a);this._loopCount=i,this.time=r,this._mixer.dispatchEvent({type:`loop`,action:this,loopDelta:n})}}else this._loopCount=i,this.time=r;if(a&&(i&1)==1)return t-r}return r}_setEndings(e,t,n){let r=this._interpolantSettings,i=r.endingStart,a=r.endingEnd;if(n?(r.endingStart=ht,r.endingEnd=ht):(r.endingStart=e?this.zeroSlopeAtStart?ht:R:gt,r.endingEnd=t?this.zeroSlopeAtEnd?ht:R:gt),r.endingStart!==i||r.endingEnd!==a){let e=this._interpolants;for(let t=0,n=e.length;t!==n;++t)e[t]._cachedIndex=0}}_scheduleFading(e,t,n){let r=this._mixer,i=r.time,a=this._weightInterpolant;a===null&&(a=r._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,s=a.sampleValues;return o[0]=i,s[0]=t,o[1]=i+e,s[1]=n,this}},Sm=new Float32Array(1),Cm=class extends un{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,r=e._clip.tracks,i=r.length,a=e._propertyBindings,o=e._interpolants,s=n.uuid,c=this._bindingsByRootAndName,l=c.get(s);l===void 0&&(l=new Map,c.set(s,l));for(let e=0;e!==i;++e){let i=r[e],c=i.name,u=l.get(c);if(u!==void 0)++u.referenceCount,a[e]=u;else{if((u=a[e])!==void 0){u._cacheIndex===null&&(++u.referenceCount,this._addInactiveBinding(u,s,c));continue}let r=t&&t._propertyBindings[e].binding.parsedPath;u=new um(bm.create(n,c,r),i.ValueTypeName,i.getValueSize()),++u.referenceCount,this._addInactiveBinding(u,s,c),a[e]=u}o[e].resultBuffer=u.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let t=(e._localRoot||this._root).uuid,n=e._clip.uuid,r=this._actionsByClip.get(n);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,n,t)}let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];n.useCount++===0&&(this._lendBinding(n),n.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.useCount===0&&(n.restoreOriginalState(),this._takeBackBinding(n))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let r=this._actions,i=this._actionsByClip,a=i.get(t);if(a===void 0)a={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,i.set(t,a);else{let t=a.knownActions;e._byClipCacheIndex=t.length,t.push(e)}e._cacheIndex=r.length,r.push(e),a.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],r=e._cacheIndex;n._cacheIndex=r,t[r]=n,t.pop(),e._cacheIndex=null;let i=e._clip.uuid,a=this._actionsByClip,o=a.get(i),s=o.knownActions,c=s[s.length-1],l=e._byClipCacheIndex;c._byClipCacheIndex=l,s[l]=c,s.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,d=(e._localRoot||this._root).uuid;u.delete(d),s.length===0&&a.delete(i),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.referenceCount===0&&this._removeInactiveBinding(n)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,r=this._nActiveActions++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,r=--this._nActiveActions,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_addInactiveBinding(e,t,n){let r=this._bindingsByRootAndName,i=this._bindings,a=r.get(t);a===void 0&&(a=new Map,r.set(t,a)),a.set(n,e),e._cacheIndex=i.length,i.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,r=n.rootNode.uuid,i=n.path,a=this._bindingsByRootAndName,o=a.get(r),s=t[t.length-1],c=e._cacheIndex;s._cacheIndex=c,t[c]=s,t.pop(),o.delete(i),o.size===0&&a.delete(r)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,r=this._nActiveBindings++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,r=--this._nActiveBindings,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new cf(new Float32Array(2),new Float32Array(2),1,Sm),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,r=--this._nActiveControlInterpolants,i=t[r];e.__cacheIndex=r,t[r]=e,i.__cacheIndex=n,t[n]=i}clipAction(e,t,n){let r=t||this._root,i=r.uuid,a=typeof e==`string`?wf.findByName(r,e):e,o=a===null?e:a.uuid,s=this._actionsByClip.get(o),c=null;if(n===void 0&&(n=a===null?_t:a.blendMode),s!==void 0){let e=s.actionByRoot.get(i);if(e!==void 0&&e.blendMode===n)return e;c=s.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let l=new xm(this,a,t,n);return this._bindAction(l,c),this._addInactiveAction(l,o,i),l}existingAction(e,t){let n=t||this._root,r=n.uuid,i=typeof e==`string`?wf.findByName(n,e):e,a=i?i.uuid:e,o=this._actionsByClip.get(a);return o===void 0?null:o.actionByRoot.get(r)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,r=this.time+=e,i=Math.sign(e),a=this._accuIndex^=1;for(let o=0;o!==n;++o)t[o]._update(r,e,i,a);let o=this._bindings,s=this._nActiveBindings;for(let e=0;e!==s;++e)o[e].apply(a);return this}setTime(e){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0,this._actions[e]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,r=this._actionsByClip,i=r.get(n);if(i!==void 0){let e=i.knownActions;for(let n=0,r=e.length;n!==r;++n){let r=e[n];this._deactivateAction(r);let i=r._cacheIndex,a=t[t.length-1];r._cacheIndex=null,r._byClipCacheIndex=null,a._cacheIndex=i,t[i]=a,t.pop(),this._removeInactiveBindingsForAction(r)}r.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let e of n.values()){let n=e.actionByRoot.get(t);n!==void 0&&(this._deactivateAction(n),this._removeInactiveAction(n))}let r=this._bindingsByRootAndName.get(t);if(r!==void 0)for(let e of r.values())e.restoreOriginalState(),this._removeInactiveBinding(e)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};function wm(e,t,n,r){let i=function(e){switch(e){case m:case h:return{byteLength:1,components:1};case _:case g:case x:return{byteLength:2,components:1};case S:case C:return{byteLength:2,components:4};case y:case v:case b:return{byteLength:4,components:1};case T:case E:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case D:return e*t;case j:case te:return e*t/i.components*i.byteLength;case M:case ne:return e*t*2/i.components*i.byteLength;case O:return e*t*3/i.components*i.byteLength;case ee:case re:return e*t*4/i.components*i.byteLength;case ie:case ae:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case N:case oe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case se:case le:return Math.max(e,16)*Math.max(t,8)/4;case P:case ce:return Math.max(e,8)*Math.max(t,8)/2;case ue:case de:case pe:case me:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case fe:case he:case ge:case _e:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ve:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ye:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Ce:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case we:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ee:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case et:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case tt:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case nt:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case rt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case it:case at:case ot:return Math.ceil(e/4)*Math.ceil(t/4)*16;case st:case ct:return Math.ceil(e/4)*Math.ceil(t/4)*8;case lt:case ut:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}}),typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?z(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function Tm(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Em(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var eh={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},th=class extends hr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Tu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new nd(5,5,5),i=new xd({name:`CubemapFromEquirect`,uniforms:md(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new oc(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=d),new cm(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},nh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new cm(1,10,null),this._boxMesh=new oc(new nd(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=oh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ah(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=oh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ah(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function rh(e,t,n){return new th(e,{minFilter:p,generateMipmaps:t,type:x,colorSpace:xt,depthBuffer:n})}function ih(e,t,n){return new xd({name:e,uniforms:t,vertexShader:eh.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ah(e){return ih(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function oh(e){return ih(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var sh=256,ch=256,lh=512,uh=class{constructor(e){this._cubeMapGenerator=new nh(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(vn(6/i),16),sh),o=Math.min(2*a,ch),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=rh(a,!1,!1),n.texture.minFilter=d);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ih(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(l*l),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(vn(n),ch),lh);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=rh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},J={common:{diffuse:{value:new K(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new W}},envmap:{envMap:{value:null},envMapRotation:{value:new W},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new W}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new W}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new W},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new W},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new W},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new W}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new W}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new W}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new K(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new K(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0},uvTransform:{value:new W}},sprite:{diffuse:{value:new K(0xffffff)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}}},dh={basic:{uniforms:hd([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:eh.meshbasic_vert,fragmentShader:eh.meshbasic_frag},lambert:{uniforms:hd([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new K(0)},envMapIntensity:{value:1}}]),vertexShader:eh.meshlambert_vert,fragmentShader:eh.meshlambert_frag},phong:{uniforms:hd([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new K(0)},specular:{value:new K(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:eh.meshphong_vert,fragmentShader:eh.meshphong_frag},standard:{uniforms:hd([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new K(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:eh.meshphysical_vert,fragmentShader:eh.meshphysical_frag},toon:{uniforms:hd([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new K(0)}}]),vertexShader:eh.meshtoon_vert,fragmentShader:eh.meshtoon_frag},matcap:{uniforms:hd([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:eh.meshmatcap_vert,fragmentShader:eh.meshmatcap_frag},points:{uniforms:hd([J.points,J.fog]),vertexShader:eh.points_vert,fragmentShader:eh.points_frag},dashed:{uniforms:hd([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:eh.linedashed_vert,fragmentShader:eh.linedashed_frag},depth:{uniforms:hd([J.common,J.displacementmap]),vertexShader:eh.depth_vert,fragmentShader:eh.depth_frag},normal:{uniforms:hd([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:eh.meshnormal_vert,fragmentShader:eh.meshnormal_frag},sprite:{uniforms:hd([J.sprite,J.fog]),vertexShader:eh.sprite_vert,fragmentShader:eh.sprite_frag},background:{uniforms:{uvTransform:{value:new W},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:eh.background_vert,fragmentShader:eh.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new W}},vertexShader:eh.backgroundCube_vert,fragmentShader:eh.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:eh.cube_vert,fragmentShader:eh.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:eh.equirect_vert,fragmentShader:eh.equirect_frag},distance:{uniforms:hd([J.common,J.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:eh.distance_vert,fragmentShader:eh.distance_frag},shadow:{uniforms:hd([J.lights,J.fog,{color:{value:new K(0)},opacity:{value:1}}]),vertexShader:eh.shadow_vert,fragmentShader:eh.shadow_frag}};dh.physical={uniforms:hd([dh.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new W},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new W},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new W},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new W},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new W},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new W},sheen:{value:0},sheenColor:{value:new K(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new W},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new W},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new W},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new W},attenuationDistance:{value:0},attenuationColor:{value:new K(0)},specularColor:{value:new K(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new W},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new W},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new W}}]),vertexShader:eh.meshphysical_vert,fragmentShader:eh.meshphysical_frag};var fh={r:0,b:0,g:0},ph=new G,mh=new W;mh.set(-1,0,0,0,1,0,0,0,1);function hh(e,t,n,r,i,a){let o=new K(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new uh(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(fh,_d(e)),n.buffers.color.setClear(fh.r,fh.g,fh.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new oc(new nd(1,1,1),new xd({name:`BackgroundCubeMaterial`,uniforms:md(dh.backgroundCube.uniforms),vertexShader:dh.backgroundCube.vertexShader,fragmentShader:dh.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ph.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(mh),l.material.toneMapped=nr.getTransfer(i.colorSpace)!==Ct,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new oc(new fd(2,2),new xd({name:`BackgroundMaterial`,uniforms:md(dh.background.uniforms),vertexShader:dh.background.vertexShader,fragmentShader:dh.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=nr.getTransfer(i.colorSpace)!==Ct,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function gh(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function _h(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function vh(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(z(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&z(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&z(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function yh(e){let t=this,n=null,r=0,i=!1,a=!1,o=new cs,s=new W,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var bh=256,xh=3,Sh=20,Ch=256,wh=16,Th=3,Eh=new U,eg=new K,tg=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new nh(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Eh}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(eg));let h=new cm(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(bh,vn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?bh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=rh(e,!1,!1),n=Math.log2(e)-xh;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=rh(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ih(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ch}u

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
	`),this._integrationMaterial=ih(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wh}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/wh);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Th)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Ch*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ih(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Sh}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function ng(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new tg(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new tg(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new th(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function rg(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&cn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function ig(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?fo:uo)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function ag(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function og(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:B(`WebGLInfo: Unknown draw mode:`,r)}}}}function sg(e,t,n){let r=new WeakMap,i=new pr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new gr(h,p,m,u);g.type=b,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new H(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function cg(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var lg={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function ug(e,t,n,r,i,a){let o=new hr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new es;u.setAttribute(`position`,new po([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new po([0,2,0,0,2,0],2));let d=new Sd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new oc(u,d),p=new em(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,S=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new hr(t,n,{type:x,depthBuffer:!1,stencilBuffer:!1}),c=new hr(t,n,{type:x,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Eu(t,n),a===!0&&(l.format=A,l.type=w)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-S)/1e3;S=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},nr.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=lg[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var dg=new fr,fg=new Eu(1,1),pg=new ed(1),mg=new gr,hg=new t,gg=new Tu,_g=[],vg=[],yg=new Float32Array(16),bg=new Float32Array(9),xg=new Float32Array(4);function Sg(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=_g[i];if(a===void 0&&(a=new Float32Array(i),_g[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Cg(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function wg(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Tg(e,t){let n=vg[t];n===void 0&&(n=new Int32Array(t),vg[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Eg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function e_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Cg(n,t))return;e.uniform2fv(this.addr,t),wg(n,t)}}function t_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Cg(n,t))return;e.uniform3fv(this.addr,t),wg(n,t)}}function n_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Cg(n,t))return;e.uniform4fv(this.addr,t),wg(n,t)}}function r_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Cg(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),wg(n,t)}else{if(Cg(n,r))return;xg.set(r),e.uniformMatrix2fv(this.addr,!1,xg),wg(n,r)}}function i_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Cg(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),wg(n,t)}else{if(Cg(n,r))return;bg.set(r),e.uniformMatrix3fv(this.addr,!1,bg),wg(n,r)}}function a_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Cg(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),wg(n,t)}else{if(Cg(n,r))return;yg.set(r),e.uniformMatrix4fv(this.addr,!1,yg),wg(n,r)}}function o_(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function s_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Cg(n,t))return;e.uniform2iv(this.addr,t),wg(n,t)}}function c_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Cg(n,t))return;e.uniform3iv(this.addr,t),wg(n,t)}}function l_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Cg(n,t))return;e.uniform4iv(this.addr,t),wg(n,t)}}function u_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function d_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Cg(n,t))return;e.uniform2uiv(this.addr,t),wg(n,t)}}function f_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Cg(n,t))return;e.uniform3uiv(this.addr,t),wg(n,t)}}function p_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Cg(n,t))return;e.uniform4uiv(this.addr,t),wg(n,t)}}function m_(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function h_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?m_(fg):dg,n.setTexture2D(t||a,i)}function g_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||hg,i)}function __(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?m_(pg):gg,n.setTextureCube(t||a,i)}function v_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||mg,i)}function y_(e,t){e.uniform1fv(this.addr,t)}function b_(e,t){let n=Sg(t,this.size,2);e.uniform2fv(this.addr,n)}function x_(e,t){let n=Sg(t,this.size,3);e.uniform3fv(this.addr,n)}function S_(e,t){let n=Sg(t,this.size,4);e.uniform4fv(this.addr,n)}function C_(e,t){let n=Sg(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function w_(e,t){let n=Sg(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function T_(e,t){let n=Sg(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function E_(e,t){e.uniform1iv(this.addr,t)}function e1(e,t){e.uniform2iv(this.addr,t)}function t1(e,t){e.uniform3iv(this.addr,t)}function n1(e,t){e.uniform4iv(this.addr,t)}function r1(e,t){e.uniform1uiv(this.addr,t)}function i1(e,t){e.uniform2uiv(this.addr,t)}function a1(e,t){e.uniform3uiv(this.addr,t)}function o1(e,t){e.uniform4uiv(this.addr,t)}function s1(e,t,n){let r=this.cache,i=t.length,a=Tg(n,i),o;Cg(r,a)||(e.uniform1iv(this.addr,a),wg(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?m_(fg):dg;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function c1(e,t,n){let r=this.cache,i=t.length,a=Tg(n,i);Cg(r,a)||(e.uniform1iv(this.addr,a),wg(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||hg,a[e])}function l1(e,t,n){let r=this.cache,i=t.length,a=Tg(n,i),o;Cg(r,a)||(e.uniform1iv(this.addr,a),wg(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?m_(pg):gg;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function u1(e,t,n){let r=this.cache,i=t.length,a=Tg(n,i);Cg(r,a)||(e.uniform1iv(this.addr,a),wg(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||mg,a[e])}var d1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return Eg;case 35664:return e_;case 35665:return t_;case 35666:return n_;case 35674:return r_;case 35675:return i_;case 35676:return a_;case 5124:case 35670:return o_;case 35667:case 35671:return s_;case 35668:case 35672:return c_;case 35669:case 35673:return l_;case 5125:return u_;case 36294:return d_;case 36295:return f_;case 36296:return p_;case 35678:case 36198:case 36298:case 36306:case 35682:return h_;case 35679:case 36299:case 36307:return g_;case 35680:case 36300:case 36308:case 36293:return __;case 36289:case 36303:case 36311:case 36292:return v_}}(t.type)}},f1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return y_;case 35664:return b_;case 35665:return x_;case 35666:return S_;case 35674:return C_;case 35675:return w_;case 35676:return T_;case 5124:case 35670:return E_;case 35667:case 35671:return e1;case 35668:case 35672:return t1;case 35669:case 35673:return n1;case 5125:return r1;case 36294:return i1;case 36295:return a1;case 36296:return o1;case 35678:case 36198:case 36298:case 36306:case 35682:return s1;case 35679:case 36299:case 36307:return c1;case 35680:case 36300:case 36308:case 36293:return l1;case 36289:case 36303:case 36311:case 36292:return u1}}(t.type)}},p1=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},m1=/(\w+)(\])?(\[|\.)?/g;function h1(e,t){e.seq.push(t),e.map[t.id]=t}function g1(e,t,n){let r=e.name,i=r.length;for(m1.lastIndex=0;;){let a=m1.exec(r),o=m1.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){h1(n,l===void 0?new d1(s,e,t):new f1(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new p1(s),h1(n,e)),n=e}}}var _1=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);g1(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function v1(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var y1=37297,b1=0,x1=new W;function S1(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var C1={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},w1=new U;function T1(e){return e!==``}function E1(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function e0(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var t0=/^[ \t]*#include +<([\w\d./]+)>/gm;function n0(e){return e.replace(t0,r0)}function r0(e,t){let n=eh[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return n0(n)}var i0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function a0(e){return e.replace(i0,o0)}function o0(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function s0(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var c0={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},l0={302:`ENVMAP_MODE_REFRACTION`},u0={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function d0(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return c0[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:l0[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:u0[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(T1).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(T1).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(T1).join(`
`)).length>0&&(g+=`
`)):(h=[s0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(T1).join(`
`),g=[s0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:eh.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=C1[t];return n===void 0?(z(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,eh.colorspace_pars_fragment,function(e,t){let n=function(e){nr._getMatrix(x1,nr.workingColorSpace,e);let t=`mat3( ${x1.elements.map(e=>e.toFixed(4))} )`;switch(nr.getTransfer(e)){case St:return[t,`LinearTransferOETF`];case Ct:return[t,`sRGBTransferOETF`];default:return z(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(nr.getLuminanceCoefficients(w1),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${w1.x.toFixed(4)}, ${w1.y.toFixed(4)}, ${w1.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(T1).join(`
`)),o=n0(o),o=E1(o,n),o=e0(o,n),s=n0(s),s=E1(s,n),s=e0(s,n),o=a0(o),s=a0(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=v1(i,i.VERTEX_SHADER,v),x=v1(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=S1(i,b,`vertex`),n=S1(i,x,`fragment`);B(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):z(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new _1(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,y1)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=b1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var f0=0,p0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new m0(e),t.set(e,n)),n}},m0=class{constructor(e){this.id=f0++,this.code=e,this.usedTimes=0}};function h0(e,t,n,r,i,a){let o=new ti,s=new p0,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&z(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,ee,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=dh[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ee=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),te=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,ie=!!x,ae=ie&&x.isPMREMTexture===!0,N=!!i.aoMap,oe=!!i.lightMap,P=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=fe&&!!i.anisotropyMap,xe=pe&&!!i.clearcoatMap,Se=pe&&!!i.clearcoatNormalMap,Ce=pe&&!!i.clearcoatRoughnessMap,we=me&&!!i.diffuseRoughnessMap,Te=_e&&!!i.iridescenceMap,Ee=_e&&!!i.iridescenceThicknessMap,et=ve&&!!i.sheenColorMap,tt=ve&&!!i.sheenRoughnessMap,nt=!!i.specularMap,rt=!!i.specularColorMap,it=!!i.specularIntensityMap,at=ye&&!!i.transmissionMap,ot=ye&&!!i.thicknessMap,st=!!i.gradientMap,ct=!!i.alphaMap,lt=i.alphaTest>0,ut=!!i.alphaHash,F=!!i.extensions,dt=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(dt=e.toneMapping);let ft=ae?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,pt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:ee,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:te,instancingColor:te&&m.instanceColor!==null,instancingMorph:te&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:nr.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&x.mapping,envMapPMREM:ae,envMapMaxLod:ae?ft.length-1:null,envMapSize:ae?ft[0].width:null,aoMap:N,lightMap:oe,bumpMap:P,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:be,clearcoat:pe,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:me,diffuseRoughnessMap:we,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:Te,iridescenceThicknessMap:Ee,sheen:ve,sheenColorMap:et,sheenRoughnessMap:tt,specularMap:nt,specularColorMap:rt,specularIntensityMap:it,transmission:ye,transmissionMap:at,thicknessMap:ot,gradientMap:st,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ct,alphaTest:lt,alphaHash:ut,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:N&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:P&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:be&&p(i.anisotropyMap.channel),clearcoatMapUv:xe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Te&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:et&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:tt&&p(i.sheenRoughnessMap.channel),specularMapUv:nt&&p(i.specularMap.channel),specularColorMapUv:rt&&p(i.specularColorMap.channel),specularIntensityMapUv:it&&p(i.specularIntensityMap.channel),transmissionMapUv:at&&p(i.transmissionMap.channel),thicknessMapUv:ot&&p(i.thicknessMap.channel),alphaMapUv:ct&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(se||fe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||ct),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:dt,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&nr.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&nr.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:F&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(F&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return pt.vertexUv1s=c.has(1),pt.vertexUv2s=c.has(2),pt.vertexUv3s=c.has(3),c.clear(),pt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=dh[t];n=vd.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new d0(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function g0(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function _0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function v0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function y0(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||_0),r.length>1&&r.sort(t||v0),i.length>1&&i.sort(t||v0)}}}function b0(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new y0,e.set(t,[i])):n>=r.length?(i=new y0,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function x0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new U,color:new K};break;case`SpotLight`:n={position:new U,direction:new U,color:new K,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new K,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new K,groundColor:new K};break;case`RectAreaLight`:n={color:new K,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}var S0=0;function C0(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function w0(e){let t=new x0,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new U,a=new G,o=new G;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(C0);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=S0++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function T0(e){let t=new w0(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function E0(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new T0(e),t.set(n,[a])):r>=i.length?(a=new T0(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var ev=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tv=`uniform sampler2D shadow_pass;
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
}`,nv=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],rv=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],iv=new G,av=new U,ov=new U;function sv(e,t,n){let r=new cl,i=new H,a=new H,o=new pr,s=new Ed,l=new ef,u={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new xd({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:ev,fragmentShader:tv}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let g=new es;g.setAttribute(`position`,new lo(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new oc(g,m),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,s){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;this.type===2&&(z(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=S!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],p=u.shadow;if(p===void 0){z(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;i.copy(p.mapSize);let g=p.getFrameExtents();i.multiply(g),a.copy(p.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(a.x=Math.floor(f/g.x),i.x=a.x*g.x,p.mapSize.x=a.x),i.y>f&&(a.y=Math.floor(f/g.y),i.y=a.y*g.y,p.mapSize.y=a.y));let _=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=_,p.map===null||h===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(u.isPointLight){z(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new hr(i.x,i.y,{format:M,type:x,minFilter:d,magFilter:d,generateMipmaps:!1}),p.map.texture.name=u.name+`.shadowMap`,p.map.depthTexture=new Eu(i.x,i.y,b),p.map.depthTexture.name=u.name+`.shadowMapDepth`,p.map.depthTexture.format=k,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=c,p.map.depthTexture.magFilter=c}else u.isPointLight?(p.map=new th(i.x),p.map.depthTexture=new ed(i.x,y)):(p.map=new hr(i.x,i.y),p.map.depthTexture=new Eu(i.x,i.y,y)),p.map.depthTexture.name=u.name+`.shadowMap`,p.map.depthTexture.format=k,this.type===1?(p.map.depthTexture.compareFunction=_?518:515,p.map.depthTexture.minFilter=d,p.map.depthTexture.magFilter=d):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=c,p.map.depthTexture.magFilter=c);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==i.x||p.map.height!==i.y)&&p.map.setSize(i.x,i.y);let v=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();u.isPointLight!==!0&&p.updateMatrices(u,s);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:s.layers;for(let t=0;t<v;t++){let i=p.getCamera(t);if(u.isPointLight){let e=p.camera,n=p.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),av.setFromMatrixPosition(u.matrixWorld),e.position.copy(av),ov.copy(e.position),ov.add(nv[t]),e.up.copy(rv[t]),e.lookAt(ov),e.updateMatrixWorld(),n.makeTranslation(-av.x,-av.y,-av.z),iv.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(iv,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),m.viewport(o)}r=p.getFrustum(t),T(n,s,i,u,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,s),p.needsUpdate=!1}S=this.type,v.needsUpdate=!1,e.setRenderTarget(l,u,p)};function C(n,r){let a=t.update(_);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new hr(i.x,i.y,{format:M,type:x}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,m,_,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,_,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function cv(e,t){let n=new function(){let t=!1,n=new pr,r=null,i=new pr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?P(e.DEPTH_TEST):se(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ln[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?P(e.STENCIL_TEST):se(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new K(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,A=0,j=e.getParameter(e.VERSION);j.indexOf(`WebGL`)===-1?j.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),k=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(j)[1]),k=A>=1);let te=null,M={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new pr().fromArray(ne),ae=new pr().fromArray(re);function N(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=N(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=N(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=N(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=N(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),P(e.DEPTH_TEST),r.setFunc(3),de(!1),fe(1),P(e.CULL_FACE),ue(0);function P(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function se(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ce={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ce[103]=e.MIN,ce[104]=e.MAX;let le={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ue(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(se(e.BLEND),p=!1);else if(p===!1&&(P(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:B(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:B(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:B(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:B(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ce[n],ce[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(le[r],le[i],le[o],le[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function de(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function fe(t){t===0?se(e.CULL_FACE):(P(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function pe(t,n,i){t?(P(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):se(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:P,disable:se,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ue,setMaterial:function(t,a){t.side===2?se(e.CULL_FACE):P(e.CULL_FACE);let o=t.side===1;a&&(o=!o),de(o),t.blending===1&&t.transparent===!1?ue(0):ue(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),pe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?P(e.SAMPLE_ALPHA_TO_COVERAGE):se(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:de,setCullFace:fe,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:pe,setScissorTest:function(t){t?P(e.SCISSOR_TEST):se(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+ee-1),te!==t&&(e.activeTexture(t),te=t)},bindTexture:function(t,n,r){r===void 0&&(r=te===null?e.TEXTURE0+ee-1:te);let i=M[r];i===void 0&&(i={type:void 0,texture:void 0},M[r]=i),(i.type!==t||i.texture!==n)&&(te!==r&&(e.activeTexture(r),te=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=M[te];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},te=null,M={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new K(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ie.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function lv(e,t,n,r,i,m,h){let g=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new H,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):rn(`canvas`)}function D(e,t,n){let r=1,i=Te(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),z(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&z(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function ee(t){e.generateMipmap(t)}function k(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function j(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];z(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||z(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?St:nr.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function te(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,z(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function M(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ne(e){let t=new WeakRef(e);r.get(e).__ref=t,C.add(t),w.register(e,t,t)}function re(e){let t=r.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function ie(e){N(e.target)}function ae(e){oe(e.target)}function N(e){e.removeEventListener(`dispose`,ie),re(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&P(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function oe(t){t.removeEventListener(`dispose`,ae),re(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&N(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function P(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],h.memory.textures--}let se=0;function ce(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)z(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)z(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ge(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function le(t,a){let o=r.get(t);t.version>0&&o.__version!==t.version?function(t,a,o){if(a.image.length!==6)return;let s=me(t,a),c=a.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+o);let l=r.get(c);if(c.version!==l.__version||s===!0){n.activeTexture(e.TEXTURE0+o);let t=nr.getPrimaries(nr.workingColorSpace),r=a.colorSpace===``?null:nr.getPrimaries(a.colorSpace),u=a.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,a.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,a.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,u);let d=a.isCompressedTexture||a.image[0].isCompressedTexture,f=a.image[0]&&a.image[0].isDataTexture,p=[];for(let e=0;e<6;e++)!d&&!f?p[e]=D(a.image[e],!0,i.maxCubemapSize):p[e]=f?a.image[e].image:a.image[e],p[e]=we(a,p[e]);let h=p[0],g=m.convert(a.format,a.colorSpace),_=m.convert(a.type),v=j(a.internalFormat,g,_,a.normalized,a.colorSpace),y=a.isVideoTexture!==!0,b=l.__version===void 0||s===!0,x=c.dataReady,S=M(a,h),C;if(pe(e.TEXTURE_CUBE_MAP,a),a.isDepthTexture){if(v=te(a.format===A,a.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(d){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=p[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];a.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=a.mipmaps,y&&b){C.length>0&&S++;let t=Te(p[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(f){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,p[t].width,p[t].height,g,_,p[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,p[t].width,p[t].height,0,g,_,p[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,p[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,p[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(a)&&a.mipmapsAutoUpdate===!0&&ee(e.TEXTURE_CUBE_MAP),l.__version=c.version,a.onUpdate&&a.onUpdate(a)}t.__version=a.version}(o,t,a):n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture,e.TEXTURE0+a)}let ue={[a]:e.REPEAT,[o]:e.CLAMP_TO_EDGE,[s]:e.MIRRORED_REPEAT},de={[c]:e.NEAREST,[l]:e.NEAREST_MIPMAP_NEAREST,[u]:e.NEAREST_MIPMAP_LINEAR,[d]:e.LINEAR,[f]:e.LINEAR_MIPMAP_NEAREST,[p]:e.LINEAR_MIPMAP_LINEAR},fe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function pe(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&cn(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=c,s=s!==1003&&s!==1006&&a.mipmaps.length>0?l:c),e.texParameteri(n,e.TEXTURE_WRAP_S,ue[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ue[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ue[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,de[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,de[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,fe[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function me(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ie),ne(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&P(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function he(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ge(t,a,o){let s=e.TEXTURE_2D;(a.isDataArrayTexture||a.isCompressedArrayTexture)&&(s=e.TEXTURE_2D_ARRAY),a.isData3DTexture&&(s=e.TEXTURE_3D);let c=me(t,a),l=a.source;n.bindTexture(s,t.__webglTexture,e.TEXTURE0+o);let u=r.get(l);if(l.version!==u.__version||c===!0){if(n.activeTexture(e.TEXTURE0+o),!(typeof ImageBitmap<`u`&&a.image instanceof ImageBitmap)){let t=nr.getPrimaries(nr.workingColorSpace),r=a.colorSpace===``?null:nr.getPrimaries(a.colorSpace),i=a.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,a.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,a.unpackAlignment);let r=D(a.image,!1,i.maxTextureSize);r=we(a,r);let d=m.convert(a.format,a.colorSpace),f=m.convert(a.type),p=j(a.internalFormat,d,f,a.normalized,a.colorSpace,a.isVideoTexture);pe(s,a);let h,g=a.mipmaps,_=a.isVideoTexture!==!0,v=u.__version===void 0||c===!0,y=l.dataReady,x=M(a,r);if(a.isDepthTexture)p=te(a.format===A,a.type),v&&(_?n.texStorage2D(e.TEXTURE_2D,1,p,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,p,r.width,r.height,0,d,f,null));else if(a.isDataTexture){if(g.length>0){_&&v&&n.texStorage2D(e.TEXTURE_2D,x,p,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,d,f,h.data):n.texImage2D(e.TEXTURE_2D,t,p,h.width,h.height,0,d,f,h.data);a.generateMipmaps=!1}else _?(v&&n.texStorage2D(e.TEXTURE_2D,x,p,r.width,r.height),y&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=he(n.start,r.width,4),c=he(t.start,r.width,4);n.start<=i+1&&a===c&&he(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(a,r,d,f)):n.texImage2D(e.TEXTURE_2D,0,p,r.width,r.height,0,d,f,r.data)}else if(a.isCompressedTexture){if(a.isCompressedArrayTexture){_&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,p,g[0].width,g[0].height,r.depth);for(let t=0,i=g.length;t<i;t++)if(h=g[t],a.format!==1023){if(d!==null){if(_){if(y){if(a.layerUpdates.size>0){let r=wm(h.width,h.height,a.format,a.type);for(let i of a.layerUpdates){let a=h.data.subarray(i*r/h.data.BYTES_PER_ELEMENT,(i+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,h.width,h.height,1,d,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,d,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,p,h.width,h.height,r.depth,0,h.data,0,0)}else z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,d,f,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,p,h.width,h.height,r.depth,0,d,f,h.data);a.layerUpdates.size>0&&a.clearLayerUpdates()}else{_&&v&&n.texStorage2D(e.TEXTURE_2D,x,p,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],a.format===1023?_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,d,f,h.data):n.texImage2D(e.TEXTURE_2D,t,p,h.width,h.height,0,d,f,h.data):d===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,d,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,p,h.width,h.height,0,h.data)}}else if(a.isDataArrayTexture){if(_){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,p,r.width,r.height,r.depth),y){if(a.layerUpdates.size>0){let t=wm(r.width,r.height,a.format,a.type);for(let i of a.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,d,f,a)}a.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,d,f,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,p,r.width,r.height,r.depth,0,d,f,r.data)}else if(a.isData3DTexture)_?(v&&n.texStorage3D(e.TEXTURE_3D,x,p,r.width,r.height,r.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,d,f,r.data)):n.texImage3D(e.TEXTURE_3D,0,p,r.width,r.height,r.depth,0,d,f,r.data);else if(a.isFramebufferTexture){if(v){if(_)n.texStorage2D(e.TEXTURE_2D,x,p,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,p,t,i,0,d,f,null),t>>=1,i>>=1}}}else if(a.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,o;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),b.add(a),i.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{o=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(v||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=Te(g[0]);n.texStorage2D(e.TEXTURE_2D,x,p,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,d,f,h):n.texImage2D(e.TEXTURE_2D,t,p,d,f,h);a.generateMipmaps=!1}else if(_){if(v){let t=Te(r);n.texStorage2D(e.TEXTURE_2D,x,p,t.width,t.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,d,f,r)}else n.texImage2D(e.TEXTURE_2D,0,p,d,f,r);O(a)&&a.mipmapsAutoUpdate===!0&&ee(s),u.__version=l.version,a.onUpdate&&a.onUpdate(a)}t.__version=a.version}function _e(t,i,a,o,s,c){let l=m.convert(a.format,a.colorSpace),u=m.convert(a.type),d=j(a.internalFormat,l,u,a.normalized,a.colorSpace),f=r.get(i),p=r.get(a);if(p.__renderTarget=i,!f.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,d,t,r,i.depth,0,l,u,null):n.texImage2D(s,c,d,t,r,0,l,u,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Ce(i)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,p.__webglTexture,0,Se(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,p.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ve(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=te(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ce(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=j(a.internalFormat,o,s,a.normalized,a.colorSpace);Ce(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ye(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?le(i.depthTexture,0):ce(i.depthTexture,0);let l=s.__webglTexture,u=Se(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Ce(i)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)Ce(i)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function be(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ye(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ye(i.__webglFramebuffer[0],t,0):ye(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ve(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ve(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let xe=[];function Se(e){return Math.min(i.maxSamples,e.samples)}function Ce(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function we(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(nr.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&z(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):B(`WebGLTextures: Unsupported texture color space:`,n)),t}function Te(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=se;return e>=i.maxTextures&&z(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),se+=1,e},this.resetTextureUnits=function(){se=0},this.getTextureUnits=function(){return se},this.setTextureUnits=function(e){se=e},this.setTexture2D=ce,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ge(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ge(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=le,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&_e(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&be(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,ae),ne(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,h.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&Ce(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=m.convert(r.format,r.colorSpace),o=m.convert(r.type),c=j(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=Se(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),ve(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),pe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)_e(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else _e(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?ee(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),pe(l,o),_e(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),O(o)&&ee(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),pe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)_e(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else _e(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?ee(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&be(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=k(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),ee(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Ce(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),_===!0&&(xe.length=0,xe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&xe.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,xe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Ce,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?oe(t):N(t))}C.clear(),b.clear()}}function uv(e,t){return{convert:function(n,r=``){let i,a=nr.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var dv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fv=`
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

}`,pv=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new td(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new xd({vertexShader:dv,fragmentShader:fv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new oc(new fd(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mv=class extends un{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,h=typeof XRWebGLBinding<`u`,g=new pv,_={},v=t.getContextAttributes(),b=null,x=null,S=[],C=[],T=new H,E=null,D=null,O=new Sp;O.viewport=new pr;let j=new Sp;j.viewport=new pr;let te=[O,j],M=new lm,ne=null,re=null;function ie(e){let t=C.indexOf(e.inputSource);if(t===-1)return;let n=S[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ae(){r.removeEventListener(`select`,ie),r.removeEventListener(`selectstart`,ie),r.removeEventListener(`selectend`,ie),r.removeEventListener(`squeeze`,ie),r.removeEventListener(`squeezestart`,ie),r.removeEventListener(`squeezeend`,ie),r.removeEventListener(`end`,ae),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<S.length;e++){let t=C[e];t!==null&&(C[e]=null,S[e].disconnect(t))}ne=null,re=null,g.reset();for(let e in _)delete _[e];if(e.setRenderTarget(b),f=null,d=null,u=null,r=null,x=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(T.width,T.height,!1),D!==null){let e=D.camera;e.fov=D.fov,e.zoom=D.zoom,e.updateProjectionMatrix(),D=null}n.dispatchEvent({type:`sessionend`})}function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=C.indexOf(n);r>=0&&(C[r]=null,S[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=C.indexOf(n);if(r===-1){for(let e=0;e<S.length;e++)if(e>=C.length){C.push(n),r=e;break}else if(C[e]===null){C[e]=n,r=e;break}if(r===-1)break}let i=S[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=S[e];return t===void 0&&(t=new Si,S[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=S[e];return t===void 0&&(t=new Si,S[e]=t),t.getGripSpace()},this.getHand=function(e){let t=S[e];return t===void 0&&(t=new Si,S[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&h&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,ie),r.addEventListener(`selectstart`,ie),r.addEventListener(`selectend`,ie),r.addEventListener(`squeeze`,ie),r.addEventListener(`squeezestart`,ie),r.addEventListener(`squeezeend`,ie),r.addEventListener(`end`,ae),r.addEventListener(`inputsourceschange`,N),v.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(T),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;v.depth&&(o=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=v.stencil?A:k,a=v.stencil?w:y);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new hr(d.textureWidth,d.textureHeight,{format:ee,type:m,depthTexture:new Eu(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new hr(f.framebufferWidth,f.framebufferHeight,{format:ee,type:m,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),se.setContext(r),se.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;g.texture!==null&&(g.depthNear>0&&(t=g.depthNear),g.depthFar>0&&(n=g.depthFar)),M.near=j.near=O.near=t,M.far=j.far=O.far=n,(ne!==M.near||re!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ne=M.near,re=M.far),M.layers.mask=e.layers.mask|6,O.layers.mask=M.layers.mask&-5,j.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;oe(M,i);for(let e=0;e<a.length;e++)oe(a[e],i);M.projectionMatrix.copy(O.projectionMatrix),M.projectionMatrixInverse.copy(O.projectionMatrixInverse),D===null&&e.isPerspectiveCamera&&(D={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=mn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,M,i)},this.getCamera=function(){return M},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(M)},this.getCameraTexture=function(e){return _[e]};let P=null,se=new Tm;se.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(x,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(x))}let o=te[n];o===void 0&&(o=new Sp,o.layers.enable(n),o.viewport=new pr,te[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&g.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=_[n];e||(e=new td,_[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<S.length;e++){let t=C[e],n=S[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}P&&P(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){P=e},this.dispose=function(){}}},hv=new G,gv=new W;gv.set(-1,0,0,0,1,0,0,0,1);function _v(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(hv.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(gv),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,_d(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function vv(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?z(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):z(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var yv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),bv=null,xv=class{constructor(e={}){let{canvas:t=function(){let e=rn(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:g=m}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);v=n.getContextAttributes().alpha}else v=a;let b=g,T=new Set([re,ne,te]),E=new Set([m,y,_,w,S,C]),D=new Uint32Array(4),O=new Int32Array(4),ee={textures:[],min:[],max:[],resolution:[],intensity:[]},k=null,A=null,j=[],ie=[],ae=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,oe=!1,P=null,se=null,ce=null,le=null;this._outputColorSpace=bt;let ue=0,de=0,fe=null,pe=-1,me=null,he=new pr,ge=new pr,_e=null,ve=new K(0),ye=0,be=t.width,xe=t.height,Se=1,Ce=null,we=null,Te=new pr(0,0,be,xe),Ee=new pr(0,0,be,xe),et=!1,tt=new cl,nt=new ul,rt=!1,it=!1,at=new G,ot=new U,st=new pr,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function ut(){return fe===null?Se:1}let F=n;function dt(e,n){return t.getContext(e,n)}let ft,pt,I,mt,L,R,ht,gt,_t,vt,yt,xt,St,Ct,wt,Tt,Et,tn,nn,an,sn,cn,ln;try{let e={alpha:!0,depth:r,stencil:i,antialias:s,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,fn,!1),t.addEventListener(`webglcontextrestored`,pn,!1),t.addEventListener(`webglcontextcreationerror`,mn,!1),F===null){let t=`webgl2`;if((F=dt(t,e))===null)throw dt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}un()}catch(e){throw t.removeEventListener(`webglcontextlost`,fn,!1),t.removeEventListener(`webglcontextrestored`,pn,!1),t.removeEventListener(`webglcontextcreationerror`,mn,!1),B(`WebGLRenderer: `+e.message),e}function un(){ft=new rg(F),ft.init(),sn=new uv(F,ft),pt=new vh(F,ft,e,sn),I=new cv(F,ft),pt.reversedDepthBuffer&&h&&I.buffers.depth.setReversed(!0),se=F.createFramebuffer(),ce=F.createFramebuffer(),le=F.createFramebuffer(),mt=new og(F),L=new g0,R=new lv(F,ft,I,L,pt,sn,mt),ht=new ng(N),gt=new Em(F),cn=new gh(F,gt),_t=new ig(F,gt,mt,cn),vt=new cg(F,_t,gt,cn,mt),tn=new sg(F,pt,R),wt=new yh(L),yt=new h0(N,ht,ft,pt,cn,wt),xt=new _v(N,L),St=new b0,Ct=new E0(ft),Et=new hh(N,ht,I,vt,v,c),Tt=new sv(N,vt,pt),ln=new vv(F,mt,pt,I),nn=new _h(F,ft,mt),an=new ag(F,ft,mt),mt.programs=yt.programs,N.capabilities=pt,N.extensions=ft,N.properties=L,N.renderLists=St,N.shadowMap=Tt,N.state=I,N.info=mt}b!==1009&&(ae=new ug(b,t.width,t.height,s,r,i));let dn=new mv(N,F);function fn(e){e.preventDefault(),on(`WebGLRenderer: Context Lost.`),oe=!0}function pn(){on(`WebGLRenderer: Context Restored.`),oe=!1;let e=mt.autoReset,t=Tt.enabled,n=Tt.autoUpdate,r=Tt.needsUpdate,i=Tt.type;un(),mt.autoReset=e,Tt.enabled=t,Tt.autoUpdate=n,Tt.needsUpdate=r,Tt.type=i}function mn(e){B(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function hn(e){let t=e.target;t.removeEventListener(`dispose`,hn),function(e){(function(e){let t=L.get(e).programs;t!==void 0&&(t.forEach(function(e){yt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&yt.releaseShaderCache(e)})(e),L.remove(e)}(t)}function V(e,t,n,r){P!==null&&e.isNodeMaterial&&P.setObject(r,e),rt===!0&&wt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Tn(e,t,r),e.side=0,e.needsUpdate=!0,Tn(e,t,r),e.side=2):Tn(e,t,r)}this.xr=dn,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(e){e!==void 0&&e!==Se&&(Se=e,this.setSize(be,xe,!1))},this.getSize=function(e){return e.set(be,xe)},this.setSize=function(e,n,r=!0){dn.isPresenting?z(`WebGLRenderer: Can't change size while VR device is presenting.`):(be=e,xe=n,t.width=Math.floor(e*Se),t.height=Math.floor(n*Se),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ae!==null&&ae.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(be*Se,xe*Se).floor()},this.setDrawingBufferSize=function(e,n,r){be=e,xe=n,Se=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),ae!==null&&ae.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(b===1009)B(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){z(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ae.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(he)},this.getViewport=function(e){return e.copy(Te)},this.setViewport=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),I.viewport(he.copy(Te).multiplyScalar(ut()).round())},this.getScissor=function(e){return e.copy(Ee)},this.setScissor=function(e,t,n,r){e.isVector4?Ee.set(e.x,e.y,e.z,e.w):Ee.set(e,t,n,r),I.scissor(ge.copy(Ee).multiplyScalar(ut()).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(e){I.setScissorTest(et=e)},this.setOpaqueSort=function(e){Ce=e},this.setTransparentSort=function(e){we=e},this.getClearColor=function(e){return e.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(fe!==null){let t=fe.texture.format;e=T.has(t)}if(e){let e=fe.texture.type,t=E.has(e),n=Et.getClearColor(),r=Et.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(D[0]=i,D[1]=a,D[2]=o,D[3]=r,F.clearBufferuiv(F.COLOR,0,D)):(O[0]=i,O[1]=a,O[2]=o,O[3]=r,F.clearBufferiv(F.COLOR,0,O))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),P=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,fn,!1),t.removeEventListener(`webglcontextrestored`,pn,!1),t.removeEventListener(`webglcontextcreationerror`,mn,!1),ae!==null&&ae.dispose(),Et.dispose(),St.dispose(),Ct.dispose(),R.dispose(),L.dispose(),ht.dispose(),vt.dispose(),_t.dispose(),cn.dispose(),ln.dispose(),yt.dispose(),dn.dispose(),dn.removeEventListener(`sessionstart`,_n),dn.removeEventListener(`sessionend`,vn),yn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ct);let s=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=ct),R.resetTextureUnits();let a=t.fog,s=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=fe===null?N.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:nr.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=ht.get(r.envMap||s,l),f=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,p=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),m=!!n.morphAttributes.position,h=!!n.morphAttributes.normal,g=!!n.morphAttributes.color,_=0;r.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(_=N.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=L.get(r),S=A.state.lights;if(rt===!0&&(it===!0||e!==me)){let t=e===me&&r.id===pe;wt.setState(r,e,t)}let C=!1,w=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==S.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?C=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==wt.numPlanes||b.numIntersection!==wt.numIntersection)?C=!0:b.vertexAlphas===f&&b.vertexTangents===p&&b.morphTargets===m&&b.morphNormals===h&&b.morphColors===g&&b.morphTargetsCount===y&&b.numLightProbeGrids===wn(A.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==_)&&(w=!0):C=!0:C=!0:(C=!0,b.__version=r.version);let T=b.currentProgram;(C===!0||w===!0)&&(T=w===!0?function(e,t,n,r,i){let a=L.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Tn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,_):Tn(r,t,i),P&&r.isNodeMaterial&&P.onUpdateProgram(r,T,b));let E=!1,D=!1,O=!1,k=T.getUniforms(),j=b.uniforms;if(I.useProgram(T.program)&&(O=D=E=!0),r.id!==pe&&(pe=r.id,D=!0),E||me!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(F,`projectionMatrix`,e.projectionMatrix),k.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(F,ot.setFromMatrixPosition(e.matrixWorld)),pt.logarithmicDepthBuffer&&k.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),me!==e&&(me=e,O=D=!0)}if(b.needsLights&&(S.state.sunShadowMap.length>0&&k.setValue(F,`sunShadowMap`,S.state.sunShadowMap,R),S.state.directionalShadowMap.length>0&&k.setValue(F,`directionalShadowMap`,S.state.directionalShadowMap,R),S.state.spotShadowMap.length>0&&k.setValue(F,`spotShadowMap`,S.state.spotShadowMap,R),S.state.pointShadowMap.length>0&&k.setValue(F,`pointShadowMap`,S.state.pointShadowMap,R)),i.isSkinnedMesh){k.setOptional(F,i,`bindMatrix`),k.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(F,`boneTexture`,e.boneTexture,R))}i.isBatchedMesh&&(k.setOptional(F,i,`batchingTexture`),k.setValue(F,`batchingTexture`,i._matricesTexture,R),k.setOptional(F,i,`batchingIdTexture`),k.setValue(F,`batchingIdTexture`,i._indirectTexture,R),k.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(F,`batchingColorTexture`,i._colorsTexture,R));let te=n.morphAttributes;if((te.position!==void 0||te.normal!==void 0||te.color!==void 0)&&tn.update(i,n,T),(D||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,k.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(bv===null&&(bv=new yc(yv,16,16,M,x),bv.name=`DFG_LUT`,bv.minFilter=d,bv.magFilter=d,bv.wrapS=o,bv.wrapT=o,bv.generateMipmaps=!1,bv.needsUpdate=!0),bv)),D){if(k.setValue(F,`toneMappingExposure`,N.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,O),a&&r.fog===!0&&xt.refreshFogUniforms(j,a),xt.refreshMaterialUniforms(j,r,Se,xe,A.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=ee,t=0;for(let n of A.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}_1.upload(F,W(b),j,R)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(_1.upload(F,W(b),j,R),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(F,`center`,i.center),k.setValue(F,`modelViewMatrix`,i.modelViewMatrix),k.setValue(F,`normalMatrix`,i.normalMatrix),k.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ln.update(n,T),ln.bind(n,T)}}return T}(e,t,n,r,i);I.setMaterial(r,s);let l=n.index,u=1;if(r.wireframe===!0){if((l=_t.getWireframeAttribute(n))===void 0)return;u=2}let f=n.drawRange,p=n.attributes.position,m=f.start*u,h=(f.start+f.count)*u;a!==null&&(m=Math.max(m,a.start*u),h=Math.min(h,(a.start+a.count)*u)),l===null?p!=null&&(m=Math.max(m,0),h=Math.min(h,p.count)):(m=Math.max(m,0),h=Math.min(h,l.count));let g=h-m;if(g<0||g===1/0)return;cn.setup(i,r,c,n,l);let _,v=nn;if(l!==null&&(_=gt.get(l),(v=an).setIndex(_)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*ut()),v.setMode(F.LINES)):v.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*ut()),i.isLineSegments?v.setMode(F.LINES):i.isLineLoop?v.setMode(F.LINE_LOOP):v.setMode(F.LINE_STRIP)}else i.isPoints?v.setMode(F.POINTS):i.isSprite&&v.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(ft.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?gt.get(l).bytesPerElement:1,o=L.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(m,g,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(m,g,t)}else v.render(m,g)},this.compile=function(e,t,n=null){n===null&&(n=e),P!==null&&P.renderStart(e,t,n),A=Ct.get(n),A.init(t),ie.push(A),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),A.setupLights(),P!==null&&P.updateLights(A.state.lightsArray),it=this.localClippingEnabled,(rt=wt.init(this.clippingPlanes,it))===!0&&wt.setGlobalState(this.clippingPlanes,t),P!==null&&Tt.render(A.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];V(o,n,t,e),r.add(o)}else V(i,n,t,e),r.add(i)}}),A=ie.pop(),P!==null&&P.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=L.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ft.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let gn=null;function _n(){yn.stop()}function vn(){yn.start()}let yn=new Tm;function bn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)A.pushLight(e),e.castShadow&&A.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&st.setFromMatrixPosition(e.matrixWorld).applyMatrix4(at);let i=vt.update(e),a=e.material;a.visible&&k.push(e,i,a,n,st.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=vt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),st.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),st.copy(e.boundingSphere.center)),st.applyMatrix4(e.matrixWorld).applyMatrix4(at)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,st.z,s,t)}}else a.visible&&k.push(e,i,a,n,st.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)bn(i[e],t,n,r)}function xn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;A.setupLightsView(n),rt===!0&&wt.setGlobalState(N.clippingPlanes,n),r&&I.viewport(he.copy(r)),i.length>0&&H(i,t,n),a.length>0&&H(a,t,n),o.length>0&&H(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function Sn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[r.id]===void 0){let e=ft.has(`EXT_color_buffer_half_float`)||ft.has(`EXT_color_buffer_float`);A.state.transmissionRenderTarget[r.id]=new hr(1,1,{generateMipmaps:!0,type:e?x:m,minFilter:p,samples:Math.max(4,pt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:nr.workingColorSpace})}let a=A.state.transmissionRenderTarget[r.id],o=r.viewport||he;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),c=N.getActiveCubeFace(),l=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(ve),(ye=N.getClearAlpha())<1&&N.setClearColor(0xffffff,.5),N.clear(),lt&&Et.render(n);let u=N.toneMapping;N.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),A.setupLightsView(r),rt===!0&&wt.setGlobalState(N.clippingPlanes,r),H(e,n,r),R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a),ft.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Cn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a))}N.setRenderTarget(s,c,l),N.setClearColor(ve,ye),d!==void 0&&(r.viewport=d),N.toneMapping=u}function H(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Cn(o,t,n,s,l,c)}}function Cn(e,t,n,r,i,a){P!==null&&i.isNodeMaterial&&P.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function wn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Tn(e,t,n){t.isScene!==!0&&(t=ct);let r=L.get(e),i=A.state.lights,a=A.state.shadowsArray,o=i.state.version,s=yt.getParameters(e,i.state,a,t,n,A.state.lightProbeGridArray),c=yt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ht.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,hn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return En(e,s),d}else s.uniforms=yt.getUniforms(e),P!==null&&e.isNodeMaterial&&P.build(e,n,s),e.onBeforeCompile(s,N),d=yt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=wt.uniform),En(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=wn(A.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function W(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=_1.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function En(e,t){let n=L.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function er(e){let t=L.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=pt.textureFormatReadable(e.format),t.__typeReadable=pt.textureTypeReadable(e.type)),t}yn.setAnimationLoop(function(e){gn&&gn(e)}),typeof self<`u`&&yn.setContext(self),this.setAnimationLoop=function(e){gn=e,dn.setAnimationLoop(e),e===null?yn.stop():yn.start()},dn.addEventListener(`sessionstart`,_n),dn.addEventListener(`sessionend`,vn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){B(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(oe===!0)return;P!==null&&P.renderStart(e,t);let n=dn.enabled===!0&&dn.isPresenting===!0,r=ae!==null&&(fe===null||n)&&ae.begin(N,fe);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),dn.enabled===!0&&dn.isPresenting===!0&&(ae===null||ae.isCompositing()===!1)&&(dn.cameraAutoUpdate===!0&&dn.updateCamera(t),t=dn.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,fe),A=Ct.get(e,ie.length),A.init(t),A.state.textureUnits=R.getTextureUnits(),ie.push(A),at.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?nt.setFromArrayCamera(t):tt.setFromProjectionMatrix(at,en,t.reversedDepth),it=this.localClippingEnabled,rt=wt.init(this.clippingPlanes,it),k=St.get(e,j.length),k.init(),j.push(k),this.info.render.frame++,dn.enabled===!0&&dn.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&bn(e,t,-1/0,N.sortObjects)}bn(e,t,0,N.sortObjects),k.finish(),P!==null&&P.updateLights(A.state.lightsArray),N.sortObjects===!0&&k.sort(Ce,we),(lt=dn.enabled===!1||dn.isPresenting===!1||dn.hasDepthSensing()===!1)&&Et.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),rt===!0&&wt.beginShadows();let i=A.state.shadowsArray;if(Tt.render(i,e,t),rt===!0&&wt.endShadows(),(r&&ae.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(A.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Sn(n,r,e,i[t]);lt&&Et.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];xn(k,e,n,n.viewport)}}else r.length>0&&Sn(n,r,e,t),lt&&Et.render(e),xn(k,e,t)}fe!==null&&de===0&&(R.updateMultisampleRenderTarget(fe),R.updateRenderTargetMipmap(fe)),r&&ae.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),cn.resetDefaultState(),pe=-1,me=null,ie.pop(),ie.length>0?(A=ie[ie.length-1],R.setTextureUnits(A.state.textureUnits),rt===!0&&wt.setGlobalState(N.clippingPlanes,A.state.camera)):A=null,j.pop(),k=j.length>0?j[j.length-1]:null,P!==null&&P.renderEnd()},this.getActiveCubeFace=function(){return ue},this.getActiveMipmapLevel=function(){return de},this.getRenderTarget=function(){return fe},this.setRenderTargetTextures=function(e,t,n){let r=L.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),L.get(e.texture).__webglTexture=t,L.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=L.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){fe=e,ue=t,de=n;let r=null,i=!1,a=!1;if(e){let o=L.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),he.copy(e.viewport),ge.copy(e.scissor),_e=e.scissorTest,I.viewport(he),I.scissor(ge),I.setScissorTest(_e),pe=-1;return}if(o.__webglFramebuffer===void 0)R.setupRenderTarget(e);else if(o.__hasExternalTextures)R.rebindTextures(e,L.get(e.texture).__webglTexture,L.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&L.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);R.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=L.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&R.useMultisampledRTT(e)===!1?L.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,he.copy(e.viewport),ge.copy(e.scissor),_e=e.scissorTest}else he.copy(Te).multiplyScalar(Se).round(),ge.copy(Ee).multiplyScalar(Se).round(),_e=et;if(n!==0&&(r=se),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(he),I.scissor(ge),I.setScissorTest(_e),i){let r=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=L.get(e.textures[r]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}pe=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=er(o);if(u.__formatReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,sn.convert(c),sn.convert(l),a)}finally{I.bindFramebuffer(F.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let f=er(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,sn.convert(u),sn.convert(d),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),I.bindFramebuffer(F.READ_FRAMEBUFFER,o);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(p),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;R.setTexture2D(e,0),I.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=sn.convert(t.format),_=sn.convert(t.type),v;t.isData3DTexture?(R.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(R.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(R.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=L.get(e),r=L.get(t),h=L.get(n.__renderTarget),g=L.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||L.has(e)){let n=L.get(e),r=L.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,ce),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,le);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){L.get(e).__webglFramebuffer===void 0&&R.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?R.setTextureCube(e,0):e.isData3DTexture?R.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?R.setTexture2DArray(e,0):R.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){ue=0,de=0,fe=null,I.reset(),cn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return en}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nr._getDrawingBufferColorSpace(e),t.unpackColorSpace=nr._getUnpackColorSpace()}},Sv={_about:`The plan of zone 2, used by the game (game/src/forest/). Metres; x = east, y = north, 0,0 = middle of the zone. Checked by tools/open-world/check-levels.mjs, drawn by tools/open-world/draft-levels.mjs. Story and rules: zone-2.md.`,name:`Forest River`,half:240,start:`start`,levels:{high:[0,8,16],edges:[[[-240,-58],[-140,-50],[-60,-72],[0,-64],[60,-52],[120,-72],[176,-80],[240,-66]],[[-240,92],[-150,100],[-80,112],[-10,96],[40,108],[100,84],[160,72],[240,84]]]},ramps:[{id:`west-low`,from:[-176,-80],to:[-176,-32],levels:[0,1]},{id:`coach-road`,from:[136,-96],to:[136,-48],levels:[0,1],closed:`the fallen tree, until it is cleared`},{id:`west-high`,from:[-200,72],to:[-200,120],levels:[1,2]},{id:`east-high`,from:[144,56],to:[144,104],levels:[1,2]}],river:{deep:6,wide:18,bends:[[-20,340],[-16,252],[-44,176],[-10,100],[24,20],[-14,-60],[20,-136],[-16,-210],[-30,-340]],bridges:[`high-bridge`,`rope-bridge`,`stone-bridge`]},places:{start:{name:`Sunny Glade`,x:104,y:-216,r:12,level:0},coach:{name:`King's Coach`,x:128,y:-120,r:16,level:0},lynx:{name:`Lynx Rocks`,x:204,y:-168,r:24,level:0},"stone-bridge":{name:`Old Stone Bridge`,x:20,y:-136,r:12,level:0},roots:{name:`Old Roots`,x:-76,y:-120,r:16,level:0},lumberjack:{name:`Lumberjack's Cabin`,x:-160,y:-176,r:28,level:0},ravens:{name:`Raven Rock`,x:-200,y:12,r:16,level:1},giants:{name:`Giant Trees`,x:-96,y:28,r:44,level:1},"rope-bridge":{name:`Rope Bridge`,x:24,y:24,r:12,level:1},deer:{name:`Deer Glade`,x:88,y:0,r:24,level:1},witch:{name:`Witch's Hollow`,x:196,y:0,r:20,level:1},elf:{name:`Elf Castle`,x:-192,y:184,r:12,level:2},spring:{name:`Magic Spring`,x:-100,y:204,r:16,level:2},"high-bridge":{name:`High Bridge`,x:-44,y:176,r:12,level:2},stones:{name:`Stone Circle`,x:72,y:156,r:24,level:2},gate:{name:`Broken Arch`,x:168,y:220,r:16,level:2,deadEnd:!0}},exit:{name:`Rainbow Gate`,x:168,y:290,needs:`three golden apples`},gorge:{y:240,from:40,wide:32,deep:22},_roads:`From, to, and the bends between them, laid by hand like old paths: around humps and wet ground, never with a ruler. forks are crossings without a name. trail: a narrow footpath without bricks, trees stand close to it.`,wreck:{_:`The fallen tree closes the foot of this ramp until it is cut, and the king's coach lies before it.`,ramp:136},magic:{_:`The pool of the magic spring and its stream in cells of 4 m from west to east: - straight, ~ a little sway, l left, r right. It ends at the edge of the river gorge.`,x:-98,y:212,stream:`-~lr~-~lr-~~lr~-~`},forks:{"elf-fork":[-186,150],"tree-south":[136,-108],"tree-north":[136,-96.5],"south-fork":[85,-174],"north-fork":[139,21],arch:[168,245]},roads:[[`start`,`south-fork`,[[109,-204],[104,-191],[91,-185]]],[`south-fork`,`stone-bridge`,[[76,-164],[73,-152],[61,-147],[50,-139],[39,-136]]],[`south-fork`,`coach`,[[97,-162],[113,-154],[117,-139]]],[`coach`,`lynx`,[[144,-116],[160,-126],[172,-143],[190,-151]]],[`coach`,`deer`,[[136,-110],[136,-98],[136,-46],[134,-34],[122,-25],[108,-26],[99,-15],[98,-5]]],[`stone-bridge`,`roots`,[[1,-136],[-10,-133],[-22,-125],[-36,-124],[-47,-133],[-61,-135],[-69,-127]]],[`roots`,`lumberjack`,[[-88,-112],[-102,-115],[-109,-128],[-107,-143],[-118,-156],[-135,-156],[-146,-167]]],[`lumberjack`,`ravens`,[[-172,-164],[-186,-152],[-189,-136],[-180,-122],[-168,-112],[-169,-97],[-176,-84],[-176,-28],[-172,-16],[-180,-4],[-194,0]]],[`ravens`,`giants`,[[-187,20],[-170,17],[-152,6],[-134,9],[-118,22]]],[`giants`,`rope-bridge`,[[-80,25],[-64,14],[-46,9],[-28,18],[-12,25],[4,24]]],[`rope-bridge`,`deer`,[[44,24],[56,26],[66,18],[69,6],[78,-2]]],[`deer`,`north-fork`,[[98,10],[111,18],[125,15]]],[`north-fork`,`witch`,[[155,21],[168,10],[183,4]]],[`north-fork`,`stones`,[[147,32],[145,44],[144,54],[144,106],[140,119],[127,129],[116,141],[103,143],[91,154]]],[`ravens`,`elf-fork`,[[-207,25],[-212,39],[-204,53],[-200,68],[-200,124],[-205,134],[-199,145]]],[`elf-fork`,`spring`,[[-172,149],[-160,155],[-149,162],[-136,166],[-130,178],[-134,191],[-123,199],[-111,197]]],[`spring`,`high-bridge`,[[-89,200],[-82,189],[-71,186],[-63,176]]],[`high-bridge`,`stones`,[[-25,176],[-10,179],[6,188],[24,186],[40,173],[56,160]]],[`stones`,`gate`,[[88,163],[106,171],[118,188],[137,196],[155,206]]],[`gate`,`arch`,[[169,227],[168,233],[168,239]]],[`elf-fork`,`elf`,[[-181.5,157],[-185,164.5],[-195,167],[-203,171.5],[-201.5,178.5],[-194.5,179.5]],`trail`],[`tree-south`,`tree-north`,[[131,-106.8],[125.5,-105],[123.4,-101],[126,-98],[131,-97.4]],`trail`]],quests:[{id:`coach`,name:`The King's Coach`,colour:`#1FA6A0`,sign:`wheel`,start:`coach`,asks:`king`,tasks:[{stops:[`lynx`,`stone-bridge`,`coach`],text:`Find the two horses and lead them back`,steps:[{do:`find`,who:[`horse-a`,`horse-b`],at:[`lynx`,`stone-bridge`]},{do:`lead`,who:[`king`],at:[`coach`]}]},{stops:[`lumberjack`,`coach`],text:`Get the axe and clear the fallen tree`,steps:[{do:`talk`,who:[`lumberjack`],at:[`lumberjack`],gives:`axe`},{do:`use`,what:`cut-tree`,who:[`tree`],at:[`coach`]}]},{stops:[`coach`],text:`Pull the coach up with the horses`,steps:[{do:`pull`,who:[`coach`],at:[`coach`]}]}]},{id:`fawn`,name:`The Little Fawn`,colour:`#E86FA6`,sign:`leaf`,start:`roots`,asks:`fawn`,tasks:[{stops:[`elf`,`roots`],text:`Get the healing cream from the elf and bring it to the fawn`,steps:[{do:`talk`,who:[`elf`],at:[`elf`],gives:`cream`},{do:`use`,what:`heal`,takes:`cream`,who:[`fawn`],at:[`roots`]}]},{stops:[`deer`,`roots`],text:`Find the mother deer and lead her to the fawn`,steps:[{do:`find`,who:[`mother`],at:[`deer`]},{do:`lead`,who:[`fawn`],at:[`roots`]}]},{stops:[`lumberjack`,`roots`],text:`Free the fawn with the axe`,steps:[{do:`talk`,who:[`lumberjack`],at:[`lumberjack`],gives:`axe`},{do:`use`,what:`cut-root`,who:[`fawn`],at:[`roots`]}]}]},{id:`unicorn`,name:`The Unicorn Who Forgot`,colour:`#8B4FC8`,sign:`horn`,start:`stones`,asks:`unicorn`,soon:!0,tasks:[{stops:[`ravens`,`giants`],text:`Ask the boy for his ravens and get the magic fruit from the King Tree`,steps:[{do:`talk`,who:[`boy`],at:[`ravens`]},{do:`use`,what:`catch`,gives:`magic fruit`,who:[`king-tree`],at:[`giants`]}]},{stops:[`spring`],text:`Fill the water bag at the Magic Spring`,steps:[{do:`use`,what:`fill`,gives:`water bag`,who:[`spring`],at:[`spring`]}]},{stops:[`witch`,`stones`],text:`Get the spell from the witch and bring everything to the unicorn`,steps:[{do:`talk`,who:[`witch`],at:[`witch`],gives:`pink spell`},{do:`use`,what:`remember`,takes:`all`,who:[`unicorn`],at:[`stones`]}]}]}]},Cv={_about:`Written by tools/open-world/bake-roads.mjs, do not change by hand.`,lines:[{from:`start`,to:`south-fork`,line:[[104,-216],[105.9,-212.3],[107.6,-208.7],[108.7,-205],[108.6,-201.1],[107.5,-197.2],[105.8,-193.7],[103.2,-190.7],[99.8,-188.8],[96.1,-187.4],[92.5,-185.7],[89.6,-183.1],[87.6,-179.7],[85.9,-175.9],[85,-174]]},{from:`south-fork`,to:`stone-bridge`,line:[[85,-174],[82.1,-171.1],[79.3,-168.2],[76.9,-165.1],[75.4,-161.5],[74.6,-157.6],[73.6,-153.8],[71.2,-151],[67.6,-149.3],[63.8,-148.1],[60.2,-146.4],[57,-144.1],[53.8,-141.6],[50.5,-139.4],[46.9,-137.8],[43,-136.8],[39.1,-136.1],[35.1,-136],[31.1,-136],[27.2,-136],[23.1,-136],[20,-136]]},{from:`south-fork`,to:`coach`,line:[[85,-174],[87.8,-171],[90.5,-168.1],[93.3,-165.3],[96.4,-162.6],[99.8,-160.6],[103.4,-159],[107.2,-157.6],[110.7,-155.7],[113.3,-152.9],[114.8,-149.3],[115.6,-145.4],[116.3,-141.5],[117.6,-137.7],[119.4,-134.1],[121.4,-130.7],[123.5,-127.3],[125.7,-123.9],[128,-120]]},{from:`coach`,to:`lynx`,line:[[128,-120],[131.9,-118.7],[135.7,-117.4],[139.5,-116.4],[143.5,-116.2],[147.3,-117.1],[150.8,-118.8],[154.2,-121.1],[157.3,-123.6],[160.2,-126.3],[162.7,-129.4],[164.8,-132.8],[166.8,-136.2],[169,-139.5],[171.7,-142.5],[175,-144.7],[178.6,-146.3],[182.4,-147.5],[186.1,-148.9],[189.6,-150.9],[192.6,-153.5],[195.3,-156.5],[197.8,-159.6],[200.1,-162.8],[202.6,-166.2],[204,-168]]},{from:`coach`,to:`deer`,line:[[128,-120],[130.7,-117],[133.4,-114],[135.5,-110.6],[136.4,-106.8],[136.3,-102.8],[136,-98.7],[136,-94.9],[136,-90.9],[136,-87],[136,-82.9],[136,-78.7],[136,-74.9],[136,-70.8],[136,-66.7],[136,-62.7],[136,-58.9],[136,-54.7],[136,-50.8],[136,-46.8],[135.8,-42.8],[135.4,-38.9],[134.3,-35.2],[132.2,-31.8],[129.3,-29.1],[126,-26.9],[122.4,-25.4],[118.5,-25.1],[114.6,-25.7],[110.7,-26.1],[107,-25.1],[103.9,-22.6],[101.5,-19.5],[99.6,-16],[98.7,-12.2],[98.5,-8.3],[97.2,-4.8],[94.1,-2.5],[90.2,-.9],[88,0]]},{from:`stone-bridge`,to:`roots`,line:[[20,-136],[15.9,-136],[12,-136],[7.9,-136],[3.9,-136],[-.1,-135.8],[-4,-135],[-7.8,-133.8],[-11.4,-132.1],[-14.7,-129.8],[-17.8,-127.4],[-21.3,-125.5],[-25.1,-124.2],[-29,-123.6],[-32.9,-123.6],[-36.7,-124.6],[-39.9,-126.8],[-42.8,-129.6],[-45.8,-132.1],[-49.4,-133.8],[-53.3,-134.9],[-57.2,-135.3],[-61,-134.6],[-64.2,-132.5],[-66.9,-129.5],[-69.6,-126.5],[-72.4,-123.6],[-76,-120]]},{from:`roots`,to:`lumberjack`,line:[[-76,-120],[-79.2,-117.5],[-82.4,-115],[-85.8,-113],[-89.6,-112],[-93.6,-112.1],[-97.4,-112.9],[-101,-114.6],[-103.9,-117.1],[-106.2,-120.4],[-107.8,-124],[-108.7,-127.9],[-108.7,-131.8],[-107.8,-135.7],[-107.1,-139.6],[-107.4,-143.5],[-109,-147.1],[-111.3,-150.3],[-114.1,-153.2],[-117.3,-155.4],[-121,-156.4],[-125,-156.3],[-129,-155.8],[-132.9,-155.8],[-136.5,-157.1],[-139.5,-159.7],[-142.1,-162.7],[-144.8,-165.7],[-147.8,-168.3],[-151.1,-170.5],[-154.5,-172.6],[-158.1,-174.8],[-160,-176]]},{from:`lumberjack`,to:`ravens`,line:[[-160,-176],[-162.9,-173],[-165.7,-170.1],[-168.6,-167.3],[-171.5,-164.6],[-174.5,-162],[-177.7,-159.7],[-180.8,-157.3],[-183.8,-154.6],[-186.2,-151.4],[-187.8,-147.8],[-188.8,-143.9],[-189.2,-140],[-188.8,-136],[-187.5,-132.3],[-185.5,-128.8],[-183.1,-125.6],[-180.5,-122.6],[-177.6,-120],[-174.3,-117.7],[-171.1,-115.3],[-168.6,-112.4],[-167.4,-108.7],[-167.4,-104.7],[-168.1,-100.8],[-169.2,-97],[-170.9,-93.4],[-173,-90],[-174.9,-86.5],[-176,-82.8],[-176,-78.9],[-176,-74.9],[-176,-70.8],[-176,-67],[-176,-63],[-176,-58.9],[-176,-54.7],[-176,-50.9],[-176,-46.9],[-176,-43],[-176,-39],[-176,-34.8],[-176,-31],[-175.6,-27],[-174.4,-23.3],[-172.9,-19.6],[-172.4,-15.8],[-173.5,-12.1],[-175.6,-8.7],[-178.2,-5.7],[-181.4,-3.5],[-185.1,-2.4],[-189.1,-1.7],[-192.7,-.4],[-195.6,2.2],[-197.5,5.7],[-199.1,9.7],[-200,12]]},{from:`ravens`,to:`giants`,line:[[-200,12],[-196.7,14.4],[-193.5,16.7],[-190,18.7],[-186.2,19.9],[-182.3,20.1],[-178.4,19.5],[-174.5,18.5],[-170.7,17.2],[-167.1,15.4],[-163.8,13.2],[-160.6,10.8],[-157.3,8.5],[-153.8,6.7],[-150,5.9],[-146.1,5.8],[-142.1,6.4],[-138.2,7.4],[-134.5,8.9],[-131.1,10.9],[-128,13.5],[-125.1,16.3],[-122.2,18.9],[-119,21.3],[-115.4,23],[-111.7,24.4],[-107.8,25.4],[-103.9,26.2],[-99.9,27.1],[-96,28]]},{from:`giants`,to:`rope-bridge`,line:[[-96,28],[-91.9,27.4],[-87.9,26.9],[-84,26.2],[-80.3,24.9],[-76.7,23.1],[-73.5,20.7],[-70.4,18.3],[-67.2,15.9],[-63.7,13.9],[-60.1,12.2],[-56.3,10.8],[-52.5,9.7],[-48.6,9.1],[-44.6,9.4],[-40.9,10.7],[-37.3,12.5],[-33.9,14.6],[-30.5,16.6],[-27,18.5],[-23.4,20.3],[-19.8,22.2],[-16.1,23.7],[-12.3,24.8],[-8.4,25.1],[-4.4,24.9],[-.5,24.4],[3.5,24.1],[7.6,24],[11.6,24],[15.6,24],[19.5,24],[24,24]]},{from:`rope-bridge`,to:`deer`,line:[[24,24],[28.1,24],[32.2,24],[36.1,24],[40.1,24],[44.1,24.1],[48,24.9],[51.9,25.7],[55.8,25.7],[59.4,24.3],[62.6,21.9],[65.1,18.9],[66.8,15.4],[67.6,11.5],[68.5,7.6],[70.4,4.2],[73.1,1.2],[76.3,-1],[80,-1.8],[83.9,-1.2],[88,0]]},{from:`deer`,to:`north-fork`,line:[[88,0],[90.9,3],[93.6,5.9],[96.5,8.7],[99.6,11.2],[102.7,13.7],[106,15.9],[109.6,17.4],[113.5,17.7],[117.4,16.8],[121.1,15.7],[125.1,15.3],[128.9,16.1],[132.6,17.7],[136.1,19.6],[139,21]]},{from:`north-fork`,to:`witch`,line:[[139,21],[143.1,21.3],[147.1,21.6],[151,21.6],[154.9,20.8],[158.3,18.8],[161.3,16.1],[164.1,13.3],[167.1,10.8],[170.5,8.8],[174.1,7.1],[177.9,5.7],[181.7,4.4],[185.6,3.1],[189.4,2],[193.2,.8],[196,0]]},{from:`north-fork`,to:`stones`,line:[[139,21],[141.6,24.1],[144.2,27.2],[146.2,30.6],[146.9,34.4],[146.4,38.3],[145.4,42.2],[144.7,46.1],[144.3,50.1],[144,54],[144,58],[144,62],[144,66],[144,70.1],[144,74.1],[144,78.2],[144,82],[144,86.1],[144,90.1],[144,94],[144,98.1],[144,102],[144,106],[143.3,110],[142.3,113.8],[140.8,117.4],[138.4,120.6],[135.4,123.1],[132,125.4],[128.8,127.7],[125.8,130.3],[123.2,133.4],[120.8,136.5],[118,139.3],[114.6,141.3],[110.7,142],[106.7,142.3],[103,143.4],[99.8,145.7],[97.1,148.6],[94.3,151.4],[91.1,153.7],[87.4,155],[83.5,155.5],[79.5,155.7],[75.4,155.8],[72,156]]},{from:`ravens`,to:`elf-fork`,line:[[-200,12],[-202,15.6],[-204,19.1],[-205.8,22.6],[-207.6,26.2],[-209.3,29.8],[-210.9,33.4],[-211.7,37.3],[-211.2,41.2],[-209.4,44.7],[-207.1,48],[-205,51.3],[-203.3,54.9],[-202,58.7],[-201,62.5],[-200.3,66.5],[-200,70.4],[-200,74.5],[-200,78.5],[-200,82.5],[-200,86.4],[-200,90.4],[-200,94.3],[-200,98.4],[-200,102.5],[-200,106.5],[-200,110.3],[-200,114.4],[-200,118.3],[-200,122.2],[-201,126.1],[-202.9,129.5],[-204.4,133],[-204.2,136.9],[-202.6,140.4],[-200.2,143.6],[-197.1,146],[-193.5,147.6],[-189.7,148.8],[-186,150]]},{from:`elf-fork`,to:`spring`,line:[[-186,150],[-181.9,149.5],[-178,149],[-174,148.9],[-170.2,149.7],[-166.5,151.2],[-163,153.2],[-159.6,155.3],[-156.2,157.5],[-152.9,159.7],[-149.4,161.7],[-145.6,163],[-141.8,163.8],[-138,165.1],[-134.9,167.4],[-132.6,170.6],[-131,174.2],[-130.3,178.1],[-131.1,181.9],[-132.6,185.5],[-133.6,189.2],[-132.6,192.7],[-129.9,195.5],[-126.5,197.6],[-122.8,198.7],[-118.9,198.5],[-115.1,197.6],[-111.2,197.3],[-107.6,198.6],[-104.2,200.9],[-100,204]]},{from:`spring`,to:`high-bridge`,line:[[-100,204],[-96.1,202.9],[-92.3,201.6],[-89,199.5],[-86.6,196.4],[-84.7,192.9],[-82.4,189.8],[-79,188],[-75.1,187.2],[-71.5,185.8],[-68.7,183.2],[-66.5,179.9],[-63.9,177.1],[-60.4,176],[-56.5,176],[-52.5,176],[-48.4,176],[-44,176]]},{from:`high-bridge`,to:`stones`,line:[[-44,176],[-40,176],[-35.9,176],[-31.8,176],[-27.9,176],[-24,176.1],[-20,176.6],[-16,177.3],[-12.2,178.4],[-8.4,179.8],[-5,181.8],[-1.7,184.1],[1.8,186.2],[5.4,187.7],[9.3,188.3],[13.3,188.4],[17.2,187.9],[21.1,186.9],[24.8,185.5],[28.2,183.4],[31.3,180.9],[34.3,178.2],[37.2,175.5],[40.2,172.8],[43.2,170.2],[46.1,167.5],[49.1,164.9],[52.3,162.4],[55.6,160.3],[59.3,158.8],[63.2,157.7],[67.1,157],[72,156]]},{from:`stones`,to:`gate`,line:[[72,156],[75.8,157.7],[79.5,159.3],[83.1,160.9],[86.8,162.5],[90.5,164],[94.3,165.4],[98,166.7],[101.6,168.3],[105,170.4],[107.9,173.1],[110.2,176.4],[112.2,179.9],[114.2,183.3],[116.6,186.4],[119.6,189],[123.1,190.8],[126.8,192.3],[130.6,193.6],[134.4,195],[138.1,196.6],[141.7,198.3],[145.3,200.1],[148.8,202],[152.2,204.1],[155.4,206.4],[158.3,209.1],[161.1,212.1],[163.8,215.1],[166.5,218.3],[168,220]]},{from:`gate`,to:`arch`,line:[[168,220],[168.6,224.1],[168.7,228],[168,232],[168,236],[168,240],[168,245]]},{from:`elf-fork`,to:`elf`,trail:!0,line:[[-186,150],[-183.6,153.3],[-182,156.7],[-182.5,160.5],[-184.7,163.7],[-188,165.5],[-191.8,166.3],[-195.7,167.4],[-199.3,168.9],[-202.1,171.3],[-202.8,174.8],[-201.1,177.8],[-197.7,179.1],[-194.4,180.5],[-192,184]]},{from:`tree-south`,to:`tree-north`,trail:!0,line:[[136,-108],[132,-107],[128.2,-105.9],[125.1,-103.9],[124.3,-100.8],[126.6,-98.3],[130.3,-97.4],[136,-96.5]]}]},wv=(e,t)=>e*4099+t,Tv=class{constructor(){this.items=[],this.solids=new Map,this.gates=[]}put(e,t,n,r=0,i=0,a=0,o=0,s=1){this.items.push([e,t,n,r,i,a,o,s])}graph(e){this.points=[];let t=new Map;for(let{from:n,to:r,line:i,trail:a}of e){let e=null;i.forEach(([o,s],c)=>{let l=c===0?n:c===i.length-1?r:null,u=l===null?void 0:t.get(l);if(u===void 0&&l&&a){let e=2;this.points.forEach((t,n)=>{let r=Math.hypot(t.x-o,t.y-s);!t.trail&&r<e&&(e=r,u=n)})}u===void 0&&(u=this.points.length,this.points.push(a?{x:o,y:s,next:[],trail:a}:{x:o,y:s,next:[]}),l&&t.set(l,u)),e!==null&&e!==u&&(this.points[e].next.push(u),this.points[u].next.push(e)),e=u})}this.nodes=t,this.lines=e,this.grid=new Map,this.points.forEach((e,t)=>{let n=wv(Math.floor(e.x/8),Math.floor(e.y/8));this.grid.has(n)||this.grid.set(n,[]),this.grid.get(n).push(t)})}near(e,t){let n=-1,r=99,i=Math.floor(e/8),a=Math.floor(t/8);for(let o=i-1;o<=i+1;o++)for(let i=a-1;i<=a+1;i++)for(let a of this.grid.get(wv(o,i))??[]){let i=Math.hypot(this.points[a].x-e,this.points[a].y-t);i<r&&(r=i,n=a)}return{i:n,d:r}}ways(e){let t=typeof e==`number`?e:this.nodes.get(e);if(this.known??=new Map,this.known.has(t))return this.known.get(t);let n=new Float32Array(this.points.length).fill(1e9),r=[t];this.known.set(t,n),n[r[0]]=0;for(let e=0;e<r.length;e++){let t=r[e],i=this.points[t];for(let e of i.next){let a=n[t]+Math.hypot(this.points[e].x-i.x,this.points[e].y-i.y);a<n[e]-.01&&(n[e]=a,r.push(e))}}return n}metres(e,t,n){let{i:r,d:i}=this.nearest(t,n);return e[r]+i}nearest(e,t){let{i:n,d:r}=this.near(e,t);return n<0&&this.points.forEach((i,a)=>{let o=Math.hypot(i.x-e,i.y-t);(o<r||n<0)&&(r=o,n=a)}),{i:n,d:r}}way(e,t,n){let{i:r}=this.nearest(t,n),i=[[t,n],[this.points[r].x,this.points[r].y]];for(;;){let t=this.points[r].next.reduce((t,n)=>e[n]<e[t]?n:t,r);if(t===r)return i;r=t,i.push([this.points[r].x,this.points[r].y])}}solid(e,t,n,r,i,a,o=!1){let s={x:e,y:t,c:Math.cos(n),s:Math.sin(n),hx:r,hy:i,tall:a,low:o},c=Math.hypot(r,i)+1.2;for(let n=Math.floor((e-c)/8);n<=Math.floor((e+c)/8);n++)for(let e=Math.floor((t-c)/8);e<=Math.floor((t+c)/8);e++){let t=wv(n,e);this.solids.has(t)||this.solids.set(t,[]),this.solids.get(t).push(s)}return s}gateAt(e,t,n=.3){return this.gates.find(r=>!r.broken&&(r.turn?Math.abs(e-r.x)<n&&Math.abs(t-r.y)<2:Math.abs(t-r.y)<n&&Math.abs(e-r.x)<2))}lowAt(e,t,n=.3){for(let r of this.solids.get(wv(Math.floor(e/8),Math.floor(t/8)))??[])if(r.low&&!r.off){let i=e-r.x,a=t-r.y;if(Math.abs(i*r.c+a*r.s)<r.hx+n&&Math.abs(-i*r.s+a*r.c)<r.hy+n)return r}return null}tall(e,t,n){for(let r of this.solids.get(wv(Math.floor(e/8),Math.floor(t/8)))??[])if(r.tall){let i=e-r.x,a=t-r.y;if(Math.abs(i*r.c+a*r.s)<r.hx+n&&Math.abs(-i*r.s+a*r.c)<r.hy+n)return!0}return!1}push(e,t,n,r=!1){let i=0,a={x:e,y:t},o=(n,r)=>{i+=Math.hypot(n-e,r-t),a.x=e=n,a.y=t=r};for(let i=0;i<2;i++){for(let i of this.solids.get(wv(Math.floor(e/8),Math.floor(t/8)))??[]){if(i.off||r&&i.low)continue;let a=e-i.x,s=t-i.y,c=a*i.c+s*i.s,l=-a*i.s+s*i.c,u=Math.max(-i.hx,Math.min(i.hx,c)),d=Math.max(-i.hy,Math.min(i.hy,l)),f=c-u,p=l-d,m=Math.hypot(f,p),h,g;m>=n||(m>1e-6?(h=u+f/m*n,g=d+p/m*n):i.hx-Math.abs(c)<i.hy-Math.abs(l)?(h=Math.sign(c||1)*(i.hx+n),g=l):(h=c,g=Math.sign(l||1)*(i.hy+n)),o(i.x+h*i.c-g*i.s,i.y+h*i.s+g*i.c))}if(!r)for(let r of this.gates){if(r.broken)continue;let[i,a]=r.turn?[t-r.y,e-r.x]:[e-r.x,t-r.y];if(Math.abs(i)<2+n*.5&&Math.abs(a)<.15+n){let i=Math.sign(a||1)*(.15+n);o(r.turn?r.x+i:e,r.turn?t:r.y+i)}}this.walls(a,n,o)}return[e,t,i]}walls(){}blocked(e,t,n,r){return this.push(e,t,n,r)[2]>.02}};function Ev(e){let t=e>>>0,n=()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296};return Object.assign(n,{between:(e,t)=>e+(t-e)*n(),pick:e=>e[Math.floor(n()*e.length)],side:()=>n()<.5?-1:1})}function ey(e,t){let n=Ev(e),r=new Map,i=(e,t)=>{let i=e*100003+t;return r.has(i)||r.set(i,n()),r.get(i)};return(e,n)=>{e/=t,n/=t;let r=Math.floor(e),a=Math.floor(n),o=e-r,s=n-a;return o=o*o*(3-2*o),s=s*s*(3-2*s),(i(r,a)*(1-o)+i(r+1,a)*o)*(1-s)+(i(r,a+1)*(1-o)+i(r+1,a+1)*o)*s}}var ty=.6,ny=.5,ry=8,iy=(e,t)=>e*4099+t,ay=class{constructor(e){let t=[];e=[...e].sort((e,t)=>e[0]-t[0]);for(let n=1;n<e.length;n++){let[r,i]=e[n-1],[a,o]=e[n],s=(a-r)*ty;for(let e=+(n>1);e<=200;e++){let n=e/200,c=1-n;t.push([c**3*r+3*c*c*n*(r+s)+3*c*n*n*(a-s)+n**3*a,c*c*(c+3*n)*i+n*n*(n+3*c)*o])}}this.points=[t[0]];let n=ny;for(let e=1;e<t.length;e++){let[r,i]=t[e-1],[a,o]=t[e];for(let e;(e=Math.hypot(a-r,o-i))>=n;n=ny)r+=(a-r)*n/e,i+=(o-i)*n/e,this.points.push([r,i]);n-=Math.hypot(a-r,o-i)}this.line=this.points.filter((e,t)=>t%12==0).concat([this.points.at(-1)]),this.boxes=new Map,this.points.forEach(([e,t],n)=>{let r=iy(Math.floor(e/ry),Math.floor(t/ry));this.boxes.has(r)||this.boxes.set(r,[]),this.boxes.get(r).push(n)})}at(e,t){let n=1e9,r=-1,i=Math.floor(e/ry),a=Math.floor(t/ry);for(let o=i-1;o<=i+1;o++)for(let i=a-1;i<=a+1;i++)for(let a of this.boxes.get(iy(o,i))??[]){let i=this.points[a],o=(i[0]-e)**2+(i[1]-t)**2;o<n&&(n=o,r=a)}if(r<0||n>64)return null;let[o,s]=this.points[Math.max(0,r-1)],[c,l]=this.points[Math.min(this.points.length-1,r+1)],[u,d]=this.points[r],f=Math.hypot(c-o,l-s),p=(c-o)/f,m=(l-s)/f,h=Math.max(-.5,Math.min(ny,(e-u)*p+(t-d)*m)),g=u+p*h,_=d+m*h;return{d:Math.hypot(e-g,t-_),x:g,y:_,s:r*ny+h,u:p,v:m}}far(e,t){return this.at(e,t)?.d??99}y(e){let t=this.points,n=0,r=t.length-1;for(;r-n>1;){let i=n+r>>1;t[i][0]<=e?n=i:r=i}let i=Math.max(0,Math.min(1,(e-t[n][0])/(t[r][0]-t[n][0]||1)));return t[n][1]+(t[r][1]-t[n][1])*i}},oy=5,sy=4,cy=ey(5,22),ly=1.2;for(let e=-24;e<24;e++)for(let t=-24;t<24;t++)cy(e*22,t*22);var uy=class{constructor(e){this.data=e,this.half=e.half,this.river=new ay(e.river.bends.map(([e,t])=>[t,e])),this.bridges=e.river.bridges.map(t=>e.places[t]),this.roads=new Map}edge(e,t){let n=this.data.levels.edges[e],r=1;for(;r<n.length-1&&n[r][0]<t;)r++;let[i,a]=n[r-1],[o,s]=n[r];return a+(s-a)*Math.max(0,Math.min(1,(t-i)/(o-i)))}block(e){return(Math.floor(e/8)+.5)*8}wet(e,t){return this.fromRiver(this.block(e),this.block(t))<this.data.river.wide/2}level(e,t){[e,t]=[this.block(e),this.block(t)],[-1,0,1].some(n=>this.wet(e+n*8,t))&&(e=this.block(this.river.y(t)));for(let n of this.data.ramps)Math.abs(e-n.from[0])<16&&t>n.from[1]-8&&t<n.to[1]+8&&(e=n.from[0]+4);let n=(cy(e,t)-.5)*18;return this.data.levels.edges.reduce((r,i,a)=>r+ +(t+n>this.edge(a,e)),0)}fromRiver(e,t){let n=this.river.y(t);return Math.abs(e-n)<40?Math.min(this.river.far(t,e),Math.abs(e-n)):99}at(e,t){let{high:n}=this.data.levels,r=this.level(e,t);for(let r of this.data.ramps){let[i,a]=r.from,[,o]=r.to;if(Math.abs(e-i)<oy&&t>=a&&t<=o)return{h:n[r.levels[0]]+(n[r.levels[1]]-n[r.levels[0]])*(t-a)/(o-a),kind:`ramp`,level:r.levels[0],ramp:r.id}}for(let r of this.bridges)if(Math.abs(t-r.y)<sy&&Math.abs(e-r.x)<this.data.river.wide/2+3)return{h:n[r.level],kind:`bridge`,level:r.level};if(this.wet(e,t)){let r=this.level(e,t);return{h:n[r]-this.data.river.deep,kind:`water`,level:r-1,over:n[r]}}return{h:n[r],kind:`land`,level:r}}cell(e,t){let n=Math.floor(e/4)*1e3+Math.floor(t/4);return this.known??=new Map,this.known.has(n)||this.known.set(n,this.at((Math.floor(e/4)+.5)*4,(Math.floor(t/4)+.5)*4)),this.known.get(n)}ride(e,t,n=[]){let r=this.half*2/4,i=(e,t)=>e*r+t,a=new Float64Array(r*r).fill(1e9),o=new Int32Array(r*r).fill(-1),s=(e,t)=>this.cell((e-r/2+.5)*4,(t-r/2+.5)*4),c=[],l=(e,t)=>{let n=c.length;for(c.push([e,t]);n&&c[n-1>>1][0]>e;)c[n]=c[n-1>>1],n=n-1>>1;c[n]=[e,t]},u=()=>{let e=c[0],t=c.pop();if(c.length){let e=0;for(;;){let n=2*e+1;if(n>=c.length||(n+1<c.length&&c[n+1][0]<c[n][0]&&n++,c[n][0]>=t[0]))break;c[e]=c[n],e=n}c[e]=t}return e},d=i(Math.floor(e/4)+r/2,Math.floor(t/4)+r/2);for(a[d]=0,l(0,d);c.length;){let[e,t]=u();if(e>a[t])continue;let c=Math.floor(t/r),d=t%r,f=s(c,d);for(let[u,p]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){let m=c+u,h=d+p;if(m<1||h<1||m>=r-1||h>=r-1)continue;let g=s(m,h);if(g.kind===`water`||n.includes(g.ramp)||u&&f.ramp!==g.ramp||Math.abs(g.h-f.h)>ly*Math.hypot(u,p)||u&&p&&[s(c+u,d),s(c,d+p)].some(e=>e.kind===`water`||Math.abs(e.h-f.h)>ly))continue;let _=i(m,h),v=e+Math.hypot(u,p)*4;v<a[_]-.001&&(a[_]=v,o[_]=t,l(v,_))}}return{far:(e,t)=>a[i(Math.floor(e/4)+r/2,Math.floor(t/4)+r/2)],way:(e,t)=>{let n=[];for(let a=i(Math.floor(e/4)+r/2,Math.floor(t/4)+r/2);a>=0;a=o[a])n.push(a);return n},count:a.filter(e=>e<1e9).length}}build(e){let t=this.half*2/4;for(let{line:n}of e)n.forEach(([e,r],i)=>{let[a,o]=n[i-1]??[e,r];for(let n=0;n<=4;n++)this.roads.set((Math.floor((a+(e-a)*n/4)/4)+t/2)*t+Math.floor((o+(r-o)*n/4)/4)+t/2,!0)});return this}road(e,t){let n=this.half*2/4;return this.roads.has((Math.floor(e/4)+n/2)*n+Math.floor(t/4)+n/2)}},dy=.8,fy=40/dy,py=4,my=2,hy=[{bend:[3.6,1,.3,1.2],mouth:[5.5,3]},{bend:[-3.2,1.15,.2,-1],mouth:[3.2,6],gap:0},{bend:[3.8,.8,2.6,0],mouth:[4,5]},{bend:[-3.4,1.05,2.9,1.2],mouth:[6,2.6]}],gy=(e,t,n)=>{let r=Math.max(0,Math.min(1,(e-t)/(n-t)));return r*r*(3-2*r)},_y=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)},vy=e=>Math.round(e/.4)*.4,yy=class{constructor(e,t,n){Object.assign(this,{ramp:e,k:t,x0:e.x-20,x1:e.x+20,y0:e.y0-py,y1:e.y1+py});let{h0:r,h1:i}=e,a=e.y1-e.y0,o=fy*(this.ny=Math.round((this.y1-this.y0)/dy));this.nx=fy;let[s,c,l,u,d]=[[11,9],[5.5,1],[2.6,2],[7.5,3],[6,4]].map(([e,n])=>ey(300+t*10+n,e));this.mid=c,this.small=l;let f=this.kind=new Uint8Array(o),p=this.h=new Float32Array(o),m=e=>[this.x0+(e%fy+.5)*dy,this.y0+(Math.floor(e/fy)+.5)*dy],h=[],g=[];for(let t=0;t<o;t++){let[i,o]=m(t),c=o-e.y0;c>0&&c<a&&Math.abs(i-this.middle(o))<this.#e(c,Math.sign(i-this.middle(o)),a)&&(f[t]=1,h.push([i,o,this.slope(o)]));let l=gy(Math.min(i-this.x0,this.x1-i),.4,7)*gy(Math.min(o-this.y0,this.y1-o),0,6);n(i+(s(i,o)-.5)*13*l,o+(u(i,o)-.5)*15*l)>r+4&&g.push([i,o])}let _=(e,t,n)=>{let r=1e9,i=null;for(let a of e){let e=(a[0]-t)**2+(a[1]-n)**2;e<r&&(r=e,i=a)}return[Math.sqrt(r),i]},v=new Uint8Array(o),y=[];for(let e=0;e<o;e++){let[t,n]=m(e);_(g,t,n)[0]<my?v[e]=1:f[e]||y.push([t,n,r])}let b=(e,t,n,r,a)=>{let o=i-a;if(o<.5)return i;let s=r/(.9+5.8*Math.max(0,c(e,t)-.16)**1.4*Math.min(1,.3+o/5));if(s>=1)return i;let u=o>5?3:o>1.8?2:1,f=Math.ceil(s*u+.001)/u,p=d(e,t);return Math.max(a+.8,f>=1?i+(p>.62?vy((p-.58)*5):-.4*(_y(n,3)>.5)):a+o*f*(.72+.5*l(e,t))+(_y(n,7)-.5)*.9)};for(let n=0;n<o;n++){let[a,o]=m(n),s=o-e.y0;if(f[n]){p[n]=this.slope(o);continue}let[u,d]=_(h,a,o),x=Math.min(a-this.x0,this.x1-a);if(v[n]){let[e,t]=y.length?_(y,a,o):[99,[0,0,r]],s=Math.min(u<9?b(a,o,n,u,d[2]):i,e<9?b(a,o,n,e,t[2]):i);p[n]=s===i?i:vy(s),f[n]=p[n]===i&&(i-d[2]<.5||u>1.7)&&e>1?0:2;continue}let S=d[2]-r,C=1+S*(.45+1.7*c(a,o)),w=u<1.1+1.2*l(a,o)&&(s>0||Math.abs(a-e.x)>4),T=r+S*(1-u/C)+(_y(n,5)-.5)*.7*Math.min(1,S);if(u>=C&&(T=r),w&&s<11?T=Math.max(T,d[2]+.7+1.3*l(a+20,o)*(s<1?.7:1)):w&&(l(a+20,o)>.38||S>.5)&&(T=Math.max(T,d[2]+(l(a+20,o)>.38?.4+1.2*l(a,o+20):-.2))),T<r+.5&&x>2){let[e]=_(g,a,o);e<my+2.4*l(a+40,o)&&c(a+40,o)>.42&&(T=r+.4+1.3*_y(n,9)*(1-(e-my)/3))}s<(hy[t%hy.length].gap??-99)&&x>1&&(T=r),T=vy(T),p[n]=T<r+.3?r:T,f[n]=p[n]===r?0:2}}inside(e,t){return e>this.x0&&e<this.x1&&t>this.y0&&t<this.y1}index(e,t){return Math.min(this.ny-1,Math.max(0,Math.floor((t-this.y0)/dy)))*fy+Math.min(49,Math.max(0,Math.floor((e-this.x0)/dy)))}slope(e){let t=this.ramp;return t.h0+(t.h1-t.h0)*Math.max(0,Math.min(1,(e-t.y0)/(t.y1-t.y0)))}middle(e){let t=this.ramp,n=Math.max(0,Math.min(1,(e-t.y0)/(t.y1-t.y0))),[r,i,a,o]=hy[this.k%hy.length].bend;return t.x+Math.sin(Math.PI*n)**2*(r*Math.sin(n*i*Math.PI*2+a)+o)}#e(e,t,n){let[r,i]=hy[this.k%hy.length].mouth,a=e+this.ramp.y0,o=(e-n*.53)/7,s=gy(e,27,36);return 3.5+(3+(2.6+2.6*s)*this.mid(t*30+500,a)**(1.2+.5*s)+(.9+1.2*s)*this.small(t*30+500,a)+(t<0?r:i)*Math.exp(-o*o)-3.5)*gy(e,3,10)}*boxes(){let{kind:e,ny:t}=this,n=new Uint8Array(e.length),r=(t,r)=>e[r*fy+t]===2&&!n[r*fy+t];for(let e=0;e<t;e++)for(let i=0;i<fy;i++){if(!r(i,e))continue;let a=1,o=1;for(;i+a<fy&&a<10&&r(i+a,e);)a++;e:for(;e+o<t&&o<10;o++)for(let t=0;t<a;t++)if(!r(i+t,e+o))break e;for(let t=0;t<o;t++)n.fill(1,(e+t)*fy+i,(e+t)*fy+i+a);yield[this.x0+(i+a/2)*dy,this.y0+(e+o/2)*dy,a*dy/2,o*dy/2]}}*ledges(){let{h:e,kind:t,ny:n}=this;for(let r=1;r<n-2;r++)for(let n=1;n<48;n++){let i=r*fy+n;t[i]===2&&[1,fy,51].every(n=>t[i+n]===2&&Math.abs(e[i+n]-e[i])<.01)&&(yield[this.x0+(n+1)*dy,this.y0+(r+1)*dy,e[i],_y(i,21)])}}paint(e,t,n,r){let i=t*fy+e,{h1:a,h0:o}=this.ramp,s=this.h[i],c=this.x0+e*dy,l=this.y0+t*dy,u=_y(i,11),d=this.mid(c+60,l+n*.7),f=s>a+.2;if(r)return f?u>.6?`stone-light`:`stone-mid`:s>a-.9?u>.5?`meadow`:`moss`:d>.5?u>.4?`moss`:`meadow`:d<.28?`soil`:u>.6?`stone-light`:`stone-mid`;let p=s-n,m=this.small(c*1.3+90,l*1.3);if(!f&&s>a-.9){if(p<.5+.4*(u>.45)+.8*(u>.86))return u>.5?`meadow`:`moss`;if(p<1+1.5*m)return _y(i,Math.floor(n/.8))>.7?`soil-dark`:`soil`}else if(p<.3&&d>.5)return`moss`;if(s<o+2.4&&d<.26)return _y(i,17)>.6?`soil-dark`:`soil`;if(u>.8&&d>.52&&p<1.6+3*m)return`moss`;let h=_y(i,Math.floor((n+2*u)/1.8)+13);return h>.84?`stone-light`:h>.52?`stone-mid`:h>.2?`stone`:`stone-dark`}},by=Math.PI/2,xy=40,Sy=8,Cy=2.6,wy=.9,Ty={half:3.2,rail:.35},Ey={small:[1,.8],flat:[2,1.4],big:[2.4,2,1],tall:[1.6,1.6,1],den:[3.2,2,1]},e2={lynx:[[`den`,0,5,0],[`big`,-7.5,3.5,1],[`flat`,6.5,.5,0],[`tall`,6.6,7.6,1],[`big`,1.5,10.6,2],[`small`,-4.6,-1.2,1],[`small`,9.8,-2.2,0],[`flat`,-10.5,-3,1],[`small`,-7.2,8.6,2]],ravens:[[`flat`,0,3,0],[`tall`,0,3.4,0,1.6],[`big`,-4.6,4.8,0],[`flat`,5,4.4,1],[`small`,2.6,-.4,0],[`small`,-5.8,.4,3],[`big`,2.2,7.6,1]]},t2=[[`giant-tree_king`,3.6,3.6,1],[`giant-tree`,2.7,2.7,1],[`tree-birch`,.6,.6],[`forest-spruce_young`,.7,.7],[`forest-spruce_mast`,.45,.45],[`forest-spruce_broad`,1.3,1.3],[`forest-spruce`,1,1],...Object.entries(Ey).map(([e,[t,n,r]])=>[`boulder_`+e,t,n,r])],n2={slim:1.3,broad:1.8,mast:1.3,double:1.4,young:1.1},r2={"stones-a":3,"stones-b":3.2,"step-a":4.4,"step-b":4.4,bank:3.2,log:3.6},i2=Object.fromEntries(Object.entries({start:`0/0/2-3/2-9/2-9/2-9/2-9/2-3/0/0`,straight:`0/0/0/0-9/0-9/0-9/0-9/0/0/0`,sway:`0/0/2-7/0-9/0-9/0-9/0-1,8-9/0/0/0`,left:`3-6/3-6/2-6/1-6/0-4/0-3/0-2/0/0/0`,right:`0/0/0/0-2/0-3/0-4/1-6/2-6/3-6/3-6`,end:`0/0/0/0-7/0-7/0-7/0-7/0/0/0`}).map(([e,t])=>[e,t.split(`/`).flatMap((e,t)=>e===`0`?[]:e.split(`,`).flatMap(e=>{let[n,r]=e.split(`-`).map(Number);return Array.from({length:r-n+1},(e,r)=>[n+r-5,4-t])}))])),a2=.041,o2=[[`giant-tree_king`,7,16.4,43,2.5],[`elf-tower`,3.2,3,15,1.5],[`elf-castle_keep`,5,3,20,2],[`elf-castle_tower-a`,3,5,12,1],[`elf-castle_treehouse`,3.8,5,9,.5],[`old-roots`,5.2,5.4,12,1.5],[`giant-tree`,5.6,14.2,31,1.8],[`forest-spruce_mast`,1.5,6,13.5,.2],[`forest-spruce_broad`,2.2,.6,9.5,0],[`forest-spruce_young`,1,.3,3.7,0],[`forest-spruce`,1.5,1.2,10,0],[`tree-birch`,1.6,1.8,4.6,.3]],s2={a:[[-5.2,-4,-2,8,3.2],[-5.2,-4,-2.8,3.2,0],[-2.8,0,-2.8,8,0],[0,.8,-2.8,8,3.6],[.8,2.4,-2.8,8,0],[3.6,5.2,-2.4,8,0]],b:[[-4.8,-3.6,-2.8,8,0],[-3.6,-2.8,-2.8,8,4.4],[-2.8,-1.6,-2.8,8,0],[-.4,1.2,-2,8,4.4],[-.4,1.2,-2.8,4.4,0],[2.4,5.2,-2.8,8,0]]},c2=[-2.7,2.7,-2.7,2.7,1],l2=[[`elf-castle_keep`,6,16,0,[-5,5,-5.4,4.6,1]],[`elf-castle_gate`,6,-2,0,[-6,-2.6,-2,1.6,1],[2.6,6,-2,1.6,1],[-2.8,-2.6,1.6,3.6],[2.6,2.8,1.6,3.6]],[`elf-tower`,-4,4,0,[-3,3,-1.3,1.3,1],[-1.3,1.3,-3,3,1],[-2.3,2.3,-2.3,2.3,1],[-.9,.9,-3.3,-1.9]],[`elf-castle_tower-a`,17,6,0,[-2.8,-.6,-2.4,-1,1],[1.4,3.2,-2.6,-1.2,1],[-.6,.6,1.8,3.4,1],[-.8,.8,-2.2,-.2]],[`elf-castle_yard-slide`,17,6,0,[-3.6,-1.6,-8.8,-5.6]],[`elf-castle_treehouse-a`,17.5,18,0,[-1.6,-.6,-3.8,-3.6]],[`giant-tree_b`,17.5,18,-110,c2],[`elf-castle_treehouse-b`,-13,11,0,[-2.8,4,-4,-1.8],[2,4,-1.8,2]],[`giant-tree_a`,-13,11,0,c2],[`elf-castle_treehouse-c`,26.5,7.5,0],[`giant-tree_b`,26.5,7.5,0,c2],[`elf-castle_walk-tower`,-4,4,0],[`elf-castle_walk-d`,-4,4,0],[`elf-castle_walk-a`,6,16,0],[`elf-castle_walk-b`,6,16,0],[`elf-castle_walk-c`,17,6,0],[`elf-castle_wall-a`,13.6,1.3,62,[-2,2,-.6,.4]],[`elf-castle_wall-a`,-.7,.9,-50,[-2,2,-.6,.4]],[`elf-castle_wall-b`,-8.4,7.5,-38,[-1.6,2,-.8,.8]],[`elf-castle_wall-b`,17.6,11.9,90,[-1.6,2,-.8,.8]],[`elf-castle_yard-table`,.2,11.2,0,[-1.8,1.6,-1.8,1.6]],[`elf-castle_yard-fountain`,13.2,11.3,0,[-1.3,1.3,-1.3,1.3]],[`elf-castle_yard-garden`,-1.9,-2.2,0,[-1.2,1.2,-1.2,.8]],[`elf-castle_gnome`,11.2,-4.6,-8,[-.4,.4,-.3,.3]],[`elf-castle_yard-post`,1,-9.4,0,[-.2,.7,-.3,.2]],[`elf-castle_yard-post`,9.6,-7.2,180,[-.2,.7,-.3,.2]],[`elf-castle_yard-mushrooms`,-4.7,-4.3,90],[`elf-pot`,9.6,10,12,[-.5,.5,-.5,.5]],[`fern_large`,-5.6,-4.4,20],[`fern_large`,-7.2,.6,130],[`fern_large`,10.4,-8.6,70],[`fern_large`,16.8,-1.4,200],[`fern_large`,1.2,-7.9,300],[`fern_large`,22.9,4.2,40],[`fern_large`,21.3,10.6,160]],u2=[[`cook`,`cook`,8.35,10.85,0,40.8],[`guard`,`guard`,1.9,-4.7,0,0],[`gardener`,`gardener`,-3.85,-2.15,0,90],[`grandma`,`grandma`,5.2,11.1,3.6,0],[`acorn`,`child`,27.1,5.1,6.8,-15],[`swing`,`child`,17,4.8,5.6,0],[`nest`,`gardener`,-11.4,8.3,7.2,20]],d2=1.2,f2={block:[0,1],pile:[-1.65,-.85],seat:[0,1.25]},p2={u:6,v:6.2,r:4.6},m2=class extends Tv{constructor(e,t,n){super(),this.data=e,this.half=e.half,this.levels=new uy(e),this.river=this.levels.river,this.edge=this.far=1e9,this.fruits=[],this.shoes=[],this.logs=[],this.grass=[],this.data.cheetah={x:1e6,y:1e6,r:1},this.rough=ey(13,9),this.exit={x:e.exit.x,y:this.half,h:16,far:this.half+e.gorge.wide,from:e.gorge.from,water:16-e.gorge.deep},this.#t(),this.#n(),this.ravines=this.ramps.map((e,t)=>new yy(e,t,(e,t)=>this.blockAt(e,t).h)),this.graph(t.map(e=>({...e,line:this.#e(function(e){let t=0,n=e.map((n,r)=>t+=r?Math.hypot(n[0]-e[r-1][0],n[1]-e[r-1][1]):0),r=Math.round(t),i=[];for(let a=0,o=0;a<=r;a++){let s=t*a/r;for(;o<e.length-2&&n[o+1]<s;)o++;let c=Math.min(1,(s-n[o])/(n[o+1]-n[o]||1));i.push([0,1].map(t=>e[o][t]+(e[o+1][t]-e[o][t])*c))}return i}(e.line))}))),this.#a(),this.#o(),this.#g(),this.#m(),this.#_(),this.#y(n)}#e(e){return e.map(([e,t])=>{let n=this.ravines.find(({ramp:n})=>Math.abs(e-n.x)<2&&t>n.y0&&t<n.y1);return n?[e+n.middle(t)-n.ramp.x,t]:[e,t]})}ravineAt(e,t){for(let n of this.ravines)if(n.inside(e,t))return n;return null}#t(){let{levels:e,half:t}=this,n=this.blocks=[],r=e=>Math.max(-t+4,Math.min(t-4,e));for(let i=-40;i<xy;i++)for(let a=-40;a<xy;a++){let o=(i+.5)*8,s=(a+.5)*8,c=Math.max(Math.abs(o),Math.abs(s))-t,l=e.wet(o,s),u=e.level(r(o),r(s));if(c>0){let e=(Math.floor((Math.abs(o)>Math.abs(s)?s:o)/40)&1)*8;u+=l?+(s>0&&c>20):c<16+e?1:c<40+e?2:3}let d=this.exit,f=o>d.from&&s>d.y&&s<d.far;if(f)u=-1;else if(o>d.from&&s>d.far){let e=s-d.far,n=Math.abs(o-d.x);u=2+Math.max(e<16||n<24&&e<40?0:e<32?1:2,o<t?0:o<t+16?1:o<t+40?2:3)}n.push({n:u,h:u*Sy,wet:l,gorge:f})}for(let e=!0;e;){e=!1;for(let t=-39;t<xy;t++)for(let n=-39;n<xy;n++){let r=[[-1,-1],[0,-1],[0,0],[-1,0]].map(([e,r])=>this.block(t+e,n+r));for(let t=1;t<6;t++){let n=r.map(e=>e.n>=t);if(n[0]===n[2]&&n[1]===n[3]&&n[0]!==n[1]){let i=r.find((e,t)=>!n[t]&&!e.wet)??r.find((e,t)=>!n[t]);i.n=t,i.h=t*Sy,e=!0}}}}}block(e,t){return this.blocks[Math.max(0,Math.min(79,e+xy))*2*xy+Math.max(0,Math.min(79,t+xy))]}blockAt(e,t){return this.block(Math.floor(e/8),Math.floor(t/8))}#n(){let e=this.grounds=[];this.ramps=this.data.ramps.map(e=>({x:e.from[0],y0:e.from[1],y1:e.to[1],h0:e.levels[0]*Sy,h1:e.levels[1]*Sy}));for(let t=-80;t<80;t++)for(let n=-80;n<80;n++){let r=(t+.5)*4,i=(n+.5)*4,a=this.blockAt(r,i),o=this.ramps.find(e=>Math.abs(r-e.x)<4&&i>e.y0&&i<e.y1),s=a.wet&&this.data.river.bridges.some(e=>Math.abs(i-this.data.places[e].y)<4);if(a.gorge){let t=Math.abs(r-this.exit.x)<4&&i<this.exit.y+8;e.push({kind:t?`bridge`:`water`,h:t?this.exit.h:this.exit.water})}else e.push(o?{kind:`ramp`,ramp:o,h:this.#r(o,i)}:{kind:s?`bridge`:a.wet?`water`:`land`,h:a.wet&&!s?a.h-6:a.h})}}#r(e,t){return e.h0+(e.h1-e.h0)*Math.max(0,Math.min(1,(t-e.y0)/(e.y1-e.y0)))}cellAt(e,t){let n=this.ravineAt(e,t);if(!n)return this.#i(e,t);let r=n.index(e,t),i=n.kind[r];return i===1?{kind:`ramp`,ramp:n.ramp,h:n.slope(t)}:{kind:i?`rock`:`land`,h:n.h[r]}}#i(e,t){let n=Math.max(0,Math.min(159,Math.floor(e/4)+80)),r=Math.max(0,Math.min(159,Math.floor(t/4)+80));return this.grounds[n*2*80+r]}height(e,t){let n=this.cellAt(e,t);return n.ramp?this.#r(n.ramp,t):n.h}level(e,t){return this.height(e,t)}climb(e,t,n){let r=this.cellAt(e,t);return r.ramp?Math.cos(n)*(r.ramp.h1-r.ramp.h0)/(r.ramp.y1-r.ramp.y0):0}stream(){return!1}bridge(){return 0}deadEnd(){return!1}lost(){return!1}flat(e,t,n){let r=this.cellAt(e,t);return r.kind===`land`&&[[1,0],[-1,0],[0,1],[0,-1],[.7,.7],[-.7,.7],[.7,-.7],[-.7,-.7]].every(([i,a])=>{let o=this.cellAt(e+i*n,t+a*n);return o.kind===`land`&&o.h===r.h})}under(e,t){let n=this.cellAt(e,t);return this.dip(e,t)>.05?`water`:n.kind===`bridge`?Math.abs(t-this.data.places[`rope-bridge`].y)<5?`wood`:`stone`:this.near(e,t).d<2||this.yard(e,t)?`brick`:`grass`}#a(){this.bridges=this.data.river.bridges.map(e=>{let{x:t,y:n,level:r}=this.data.places[e],i=t,a=t;for(;this.blockAt(i-4,n+2).wet;)i-=8;for(;this.blockAt(a+4,n+2).wet;)a+=8;for(i=Math.round(i/8)*8,a=Math.round(a/8)*8;this.blockAt(i-4,n+2).wet;)i-=8;for(;!this.blockAt(i+4,n+2).wet;)i+=8;for(;this.blockAt(a+4,n+2).wet;)a+=8;for(;!this.blockAt(a-4,n+2).wet;)a-=8;return{id:e,y:n,x0:i,x1:a,h:r*Sy,wood:e===`rope-bridge`}});for(let e of this.bridges)for(let t of[-1,1])this.solid((e.x0+e.x1)/2,e.y+t*(Ty.half+Ty.rail),0,(e.x1-e.x0)/2+1,Ty.rail);for(let e of this.bridges)e.wood||this.put(e.id===`high-bridge`?`stone-bridge_high`:`stone-bridge_old`,(e.x0+e.x1)/2,e.y,0,e.h)}#o(){let e=this.half/4+1,t=e=>(e+.5)*4,n=(e,n)=>this.#i(t(e),t(n)),r=(e,n)=>this.ravineAt(t(e),t(n));for(let e of this.ravines)for(let[t,n,r,i]of e.boxes())this.solid(t,n,0,r,i);for(let i=-e;i<=e;i++)for(let a=-e;a<=e;a++){let e=n(i,a);for(let[o,s]of[[1,0],[0,1]]){let c=n(i+o,a+s),l=c.h-e.h;if(r(i,a)||r(i+o,a+s)||Math.abs(l)<.55)continue;let u=l>0?e:c,d=l>0?-1:1,f=e.kind+c.kind===`landland`?Cy:wy,p=t(i)+o*(2+d*f/2),m=t(a)+s*(2+d*f/2);this.solid(p,m,0,o?f/2:2,s?f/2:2,+(u.kind===`land`&&Math.abs(l)>3))}let o=[e,n(i+1,a),n(i+1,a+1),n(i,a+1)],s=Math.max(...o.map(e=>e.h)),c=o.filter(e=>e.h===s);if(!r(i,a)&&!r(i+1,a+1)&&!r(i+1,a)&&!r(i,a+1)&&c.length===1&&o.every(e=>e.kind===`land`)){let e=o.indexOf(c[0]),t=(i+1)*4,n=(a+1)*4;this.solid(t+(e===0||e===3?1:-1)*1.2,n+(e<2?1:-1)*1.2,0,1.2,1.2,1)}}}walls(e,t,n){let r=this.half-t-.1,i=Math.abs(e.x-this.exit.x)<3.4?this.exit.y+6.8-t:r;(Math.abs(e.x)>r||e.y<-r||e.y>i)&&n(Math.max(-r,Math.min(r,e.x)),Math.max(-r,Math.min(i,e.y)))}closed(e,t,n,r){return this.height(e,t)>r+2.5||this.tall(e,t,n)}lookout(e,t,n){let r=this.#s(e,t,n);if(r)return r;let i=Math.cos(n),a=Math.max(0,Math.min(1,(Math.abs(i)-.55)/.3)),o=this.exit;if(t>o.y+3&&Math.abs(e-o.x)<4)return a&&i>0?{much:a,x:o.x,y:o.far,z:o.h-2.5}:null;let s=this.bridges.find(n=>Math.abs(t-n.y)<4&&e>n.x0+1&&e<n.x1-1);if(!s)return null;let c=s.y+Math.sign(i)*27;return a?{much:a,x:e*.3+this.river.y(c)*.7,y:c,z:s.h-5}:null}#s(e,t,n){let r=this.roots,[i,a]=r.at(0,-1.7),o=i-e,s=a-t,c=Math.hypot(o,s);if(c>2.5&&c<9){let l=(-o*Math.sin(n)+s*Math.cos(n))/c,u=((e-r.x)*Math.sin(r.turn)-(t-r.y)*Math.cos(r.turn))/Math.hypot(e-r.x,t-r.y);if(l>.8&&u>.5)return{x:i,y:a,z:r.h+.4,much:1}}return null}#c(e){let t=this.data.places.elf,n=this.height(t.x,t.y),r=t.x-6*Math.cos(.06)-13*Math.sin(.06),i=t.y-6*Math.sin(.06)+13*Math.cos(.06);if(!this.flat(r,i,12)||!this.flat(r+15,i+10,12))throw Error(`No room for the elf castle`);let a=Math.PI/180,o=Math.cos(.06),s=Math.sin(.06),c=(e,t)=>[r+o*e-s*t,i+s*e+o*t],l=(e,t)=>{let[r,i]=c(e,t);return{x:r,y:i,h:n}};for(let[t,r,i,o,...s]of l2){let[l,u]=c(r,i),d=.06+o*a,f=Math.cos(d),p=Math.sin(d);if(this.put(t,l,u,d,n),t.startsWith(`giant`)&&this.put(t+`_crown`,l,u,d,n),!this.flat(l,u,3))throw Error(`The elf castle needs flat ground at `+t);e(l,u,t.startsWith(`giant`)?5:1);for(let[t,n,r,i,a=0]of s){let o=(t+n)/2,s=(r+i)/2,c=[l+f*o-p*s,u+p*o+f*s],m=(n-t)/2,h=(i-r)/2;this.solid(...c,d,m,h,a),m>.3&&e(...c,Math.max(m,h)+.3)}}for(let e of[-2.65,-1.9,-1.15])for(let t of[-2.55,-1.85])this.put(`magic-grass_`+(e<-2||t>-2?`a`:`b`),...c(e,t),.06+Math.round(e*3+t*5)%4*by,n+.2);for(let[,,e,t,n]of u2)n||this.solid(...c(e,t),.06,.4,.4);let u=this.points[this.near(...c(6,-13)).i],d=[];for(let[e,t]of[[[u.x,u.y],c(6,-8)],[c(6,-8),c(6,p2.v)]]){let n=Math.round(Math.hypot(t[0]-e[0],t[1]-e[1]));for(let r=0;r<n;r++)d.push([0,1].map(i=>e[i]+(t[i]-e[i])*r/n))}d.push(c(6,p2.v));for(let t of d)e(...t,2.6);for(let[t,n]of[[14.5,-4.5],[18,-2],[21.5,2],[12,-6],[.5,-5],[-5,-5]])e(...c(t,n),2.6);let f={...l(p2.u,p2.v),r:p2.r};e(f.x,f.y,5.5),this.castle={x:r,y:i,h:n,turn:.06,at:c,way:d,yard:f,tower:l(-4,4),keep:l(6,16),balcony:l(6,11.5),smoke:[[8.3,17.3,19.1],[-2.5,4.7,13.9]].map(([e,t,r])=>[...c(e,t),n+r]),elves:u2.map(([e,t,r,i,o,s])=>({id:e,look:t,...l(r,i),h:n+o,turn:.06+Math.PI+s*a})),inside:(e,t)=>{let n=(e-r)*o+(t-i)*s,a=(t-i)*o-(e-r)*s;return n>0&&n<13&&a>-1&&a<12}}}yard(e,t,n=0){let{yard:r,way:i}=this.castle;return Math.abs(e-r.x)>30||Math.abs(t-r.y)>30?!1:Math.hypot(e-r.x,t-r.y)<r.r+n||i.some(([r,i])=>Math.hypot(e-r,t-i)<2.05+n)}#l(e){let t=this.data.places.roots,n=this.height(t.x,t.y),r=null;for(let e=8;e<15;e+=.5)for(let n=0;n<6.28;n+=.1){let i=t.x+Math.cos(n)*e,a=t.y+Math.sin(n)*e,o=this.near(i,a);if(!this.flat(i,a,7)||o.d<9.5)continue;let s=this.points[o.i],c=Math.abs(o.d-10.5)+e*.2+(s.y-a)/o.d*2;(!r||c<r.e)&&(r={x:i,y:a,e:c,turn:Math.atan2(s.x-i,a-s.y)})}if(!r)throw Error(`No room for the Old Roots`);let{x:i,y:a,turn:o}=r,s=Math.cos(o),c=Math.sin(o),l=(e,t)=>[i+s*e-c*t,a+c*e+s*t];this.roots={x:i,y:a,h:n,turn:o,at:l,free:!1},this.put(`old-roots`,i,a,o,n),this.put(`old-roots_crown`,i,a,o,n),e(i,a,7.5),e(...l(0,-7),2.5),this.solid(...l(0,1.2),o,2,2,1);for(let[e,t,n]of[[4.6,2,.3],[2.2,4.15,.75],[3.6,3.5,.3]])this.solid(...l(0,n),o,e,t)}#u(e){let{x:t,y:n}=this.data.places.deer,r=this.solid(t+1,n+11,0,11,9);r.hx=.4,r.hy=.75,this.deer={body:r,bushes:[[-8,11],[-1,8],[6,15],[-3,17]].map(([r,i],a,o)=>{let[s,c]=o[(a+1)%o.length],l=Math.hypot(s-r,c-i),u=[t+r+(s-r)/l*1.5,n+i+(c-i)/l*1.5+(a&1?.8:-.8)];return this.put(`fern_small`,...u,a,this.height(...u)),e(...u,.6),e(t+r,n+i,1.2),{stand:[t+r,n+i],turn:Math.atan2(-(u[0]-t-r),u[1]-n-i),bush:u}})}}#d(e){let t=this.ramps.find(e=>e.x===this.data.wreck.ramp),n=t.x,r=t.y0-5,i=t.h0,a=(e,t,i,a)=>this.solid(n+(e+t)/2,r+(i+a)/2,0,(t-e)/2,(a-i)/2),o={x:n+1.4,y:r-10,turn:-2,lying:!0},s=Math.cos(o.turn),c=Math.sin(o.turn),l=o.at=(e,t)=>[o.x+s*e-c*t,o.y+c*e+s*t],u=this.wreck={x:n,y:r,h:i,coach:o,closed:!0,whole:[a(-6.5,6.4,-1,1)],cut:[a(-6.5,-2.6,-1.2,1.2),a(2.6,6.2,-1,1),a(2.8,4.4,-4.6,-2.2),a(-4.5,-2.9,-3.8,-2.2)]};for(let e of this.wreck.cut)e.off=!0;this.wreck.body=[this.solid(...l(0,2.5),o.turn,2.2,1.5),this.solid(...l(-3.3,1.7),o.turn,1.2,.5)],u.stands=[this.solid(...l(0,0),o.turn,2.2,1.05),this.solid(...l(-3.6,0),o.turn,1.5,1.05)];for(let e of u.stands)e.off=!0;let d=this.near(n,r).i,f=this.points[d].next.reduce((e,t)=>this.points[t].y>this.points[e].y?t:e,this.points[d].next[0]);this.wreck.link=[d,f];for(let[e,t]of[[d,f],[f,d]])this.points[e].next=this.points[e].next.filter(e=>e!==t);this.put(`fallen-tree_stump`,n-8.9,r,0,i),this.solid(n-8.9,r,0,.95,.95),e(n-8.9,r,2.6),this.put(`fallen-tree_branches`,n,r,0,i);for(let t of[-5.5,8,10])for(let i of[-3.5,0,2.5])e(n+t,r+i,1.6);for(let t=-7;t<=7;t+=3.5)for(let i=-12;i<=0;i+=3)e(n+t,r+i,1.8)}clear(e=!1){let t=this.wreck,[n,r]=t.link;if(t.closed!==e){t.closed=e;for(let n of t.whole)n.off=!e;for(let n of t.cut)n.off=e;for(let[t,i]of[[n,r],[r,n]])e?this.points[t].next=this.points[t].next.filter(e=>e!==i):this.points[t].next.push(i);this.known?.clear()}}raise(e=!0){let t=this.wreck;t.coach.lying=!e;for(let n of t.body)n.off=e;for(let n of t.stands)n.off=!e}#f(e){let t=this.spots={},{places:n}=this.data,{wreck:r,roots:i,castle:a}=this,o=(e,t,n,r)=>Math.atan2(-(n-e),r-t),s=(n,r,i,a={})=>{let o=t[n]={x:r,y:i,h:this.height(r,i),at:[r,i],turn:0,up:0,...a};if(o.i=this.nearest(r,i).i,!this.flat(r,i,1))throw Error(`No flat ground for `+n);return e(r,i,2.4),o},c=(e,t,n,r,i=0,a=20)=>{let s=null;for(let e=i;e<a;e+=.5)for(let i=0;i<6.28;i+=.1){let a=t+Math.cos(i)*e,o=n+Math.sin(i)*e,c=this.near(a,o);if(Math.abs(c.d-r)>.6||!this.flat(a,o,3.4)||this.blocked(a,o,1.7))continue;let l=Math.abs(c.d-r)+e*.12;(!s||l<s.c)&&(s={u:a,v:o,c:l,n:c})}if(!s)throw Error(`No room for `+e);let c=this.points[s.n.i];return{x:s.u,y:s.v,turn:o(s.u,s.v,c.x,c.y),road:[c.x,c.y]}},l=this.bodies={},u=(e,t,n,r,i,a,o=!0)=>{l[e]=this.solid(t,n,r,i,a),l[e].off=!o},{at:d,turn:f}=r.coach;s(`king`,...d(0,-5),{at:d(0,2.65),turn:f+Math.PI,up:.95}),t.king.turn=f-by,s(`coach`,...d(0,-5),{at:d(0,1),turn:f}),s(`tree`,r.x,r.y-4.3,{at:[r.x,r.y],turn:0,place:[r.x-.6,r.y-2.2],aside:Math.PI/2}),this.waits={"horse-a":[...d(-7.4,1.2),f+1.1],"horse-b":[...d(-7,4.4),f+1.9]};for(let[t,[n,r,i]]of Object.entries(this.waits))u(t+`-waits`,n,r,i,.45,1,!1),e(n,r,2);{let e=null;for(let[t,n,r,i]of this.items)if(t===`boulder_flat`&&Math.hypot(n-this.rocks.lynx.x,r-this.rocks.lynx.y)<9){let t=this.near(n,r).d;(!e||t<e.d)&&(e={x:n,y:r,a:i,d:t})}let t=this.points[this.near(e.x,e.y).i],n=Math.hypot(t.x-e.x,t.y-e.y),r=Math.min(n,3.6),i=e.x+(t.x-e.x)/n*r,a=e.y+(t.y-e.y)/n*r,c=[e.a+Math.PI/2,e.a-Math.PI/2].sort((n,r)=>Math.cos(r-o(e.x,e.y,t.x,t.y))-Math.cos(n-o(e.x,e.y,t.x,t.y)))[0];s(`horse-a`,i,a,{at:[e.x,e.y],turn:c,up:d2})}{let t=c(`horse-b`,n[`stone-bridge`].x+27,n[`stone-bridge`].y-2,7.6),[r,i]=t.road,a=Math.hypot(r-t.x,i-t.y),l=(r-t.x)/a,d=(i-t.y)/a,f=t.x+l*1.3,p=t.y+d*1.3,m=o(t.x,t.y,r,i)+Math.PI/2;this.put(`forest-spruce_mast`,f,p,.4,this.height(f,p),0,0,1.1),this.solid(f,p,0,.45,.45),e(f,p,1.4),u(`horse-b`,t.x,t.y,m,.45,1.2),s(`horse-b`,t.x+l*4,t.y+d*4,{at:[t.x,t.y],turn:m});for(let n of[2,4,6])e(t.x+l*n,t.y+d*n,1.6)}{let t=this.cabin,n=null;for(let e=6;e<16;e+=.5)for(let r=0;r<6.28;r+=.08){let i=t.x+Math.cos(r)*e,a=t.y+Math.sin(r)*e,o=this.near(i,a);o.d<4.6||o.d>5.9||!this.flat(i,a,3.4)||this.blocked(i,a,2.6)||(!n||e<n.d)&&(n={x:i,y:a,d:e,i:o.i})}if(!n)throw Error(`No room for the firewood`);let{x:r,y:i}=n,a=this.points[n.i],c=o(r,i,a.x,a.y),l=(e,t)=>[r+Math.cos(c)*e-Math.sin(c)*t,i+Math.sin(c)*e+Math.cos(c)*t],d=l(...f2.block),f=l(...f2.pile),p=this.height(r,i);this.put(`firewood_block`,...d,c,p),this.solid(...d,c,.35,.35),this.put(`firewood_pile`,...f,c+by,p),this.solid(...f,c+by,1.3,.5),e(...f,1.8),u(`lumberjack`,r,i,c,.5,.45),s(`lumberjack`,r,i,{turn:c,block:d,seat:l(...f2.seat)})}{let e=a.elves.find(e=>e.id===`cook`);s(`elf`,a.yard.x,a.yard.y,{at:[e.x,e.y],turn:e.turn})}s(`fawn`,...i.at(0,-6.4),{at:i.at(0,-1.6),turn:i.turn+Math.PI/2,place:i.at(1.5,-4.6),aside:Math.PI/2}),this.free={fawn:[...i.at(-1.7,-4.7),i.turn+Math.PI/2+.28],mother:[...i.at(-3.5,-5.3),i.turn-1.25]},u(`fawn`,...this.free.fawn,.35,.5,!1),u(`mother`,...this.free.mother,.4,.75,!1)}stands(e,t){this.bodies[e].off=!t}#p(e){let{x:t,y:n,stream:r}=this.data.magic,i=this.height(t,n),a=this.magic={x:t,y:n,h:i,line:[],holes:new Set,fall:null},o=t+4,s=n,c=0,l=r=>{let l=(e,t)=>[[e,t],[-t,e],[-e,-t],[t,-e]][c],u=`magic-spring_`+(r===`pool`?`pool`:`stream-`+r),[d,f]=r===`pool`?[t,n]:[o,s];for(let e of[u,u+`_water`])this.put(e,d,f,c*by,i);if(r===`pool`)return;for(let[e,t]of i2[r]){let n=e,r=t;for(let e=0;e<c;e++)[n,r]=[-r-1,n];a.holes.add((Math.round(o/.4)+n)*4099+Math.round(s/.4)+r)}for(let e=0;e<8;e++){let t=e/8,n=t*by,i=r===`left`?1:-1,u=r===`left`||r===`right`,[d,f]=u?[-2+2*Math.sin(n),i*(2-2*Math.cos(n))]:[-2+4*t,r===`sway`&&Math.abs(t-.5)<.3?.4:0],[p,m]=l(d,f);a.line.push([o+p,s+m,c*by+(u?i*n:0)])}if(!this.flat(o,s,1.5))throw Error(`The magic stream needs flat ground at ${o}, ${s}`);if(e(o,s,2.6),r===`end`){if(a.fall={x:o+4.3,y:s},c||!this.blockAt(o+4,s).wet||this.blockAt(o,s).wet)throw Error(`The magic stream ends at ${o}, ${s}, not at the gorge`);return}c=(c+(r===`left`?1:r===`right`?3:0))%4;let[p,m]=[[4,0],[0,4],[-4,0],[0,-4]][c];o+=p,s+=m};l(`pool`),l(`start`);for(let e of r)l({"-":`straight`,"~":`sway`,l:`left`,r:`right`}[e]);l(`end`),e(t,n,5);for(let[e,r,i,a]of[[0,0,3,1.3],[0,0,1.3,3],[0,0,2.3,2.3],[-.2,2.4,2.1,.9]])this.solid(t+e,n+r,0,i,a)}dip(e,t){let n=this.magic;if(Math.abs(t-n.y)>20||e<n.x+2||e>n.fall.x)return 0;let r=9;for(let[i,a]of n.line){let n=(i-e)**2+(a-t)**2;n<r&&(r=n)}return .2*Math.max(0,Math.min(1,(1.3-Math.sqrt(r))/.6))}#m(){let{x:e,y:t,h:n,far:r,from:i,water:a}=this.exit;for(let r of[`near`,`far`,`rubble`,`gate`])this.put(`broken-arch_`+r,e,t,0,n);this.arch={x:e,y:t-7,h:n};for(let n of[-1,1])this.solid(e+n*4.6,t-7,0,1.4,1.4,1),this.solid(e+n*3.55,t+4,0,.35,4.3);let o=(e,i)=>{this.put(`gorge-wall_`+i[0],e,t,Math.PI,n),this.put(`gorge-wall_`+i[1],e,r,0,n)};o(e,[`bridge`,`bridge`]);for(let t=0;t<18;t++){let n=[`abcacbab`[t%8],`cabbacba`[t%8]];for(let r of[-1,1]){let a=e+r*(10+8*t);a>i-3&&a<318&&o(a,n)}}for(let e=i+4,n=0;e<320;e+=8,n++)this.put(`gorge-river_`+`ab`[n%2],e,(t+r)/2,0,a);this.put(`rainbow-gate`,e,this.data.exit.y,0,n),this.put(`rainbow-gate_sign`,e+.1,this.data.exit.y-.7,0,n+4.8);let s=Ev(91);for(let t=0,a=[];t<900;t++){let t=s.between(i+4,this.half+14),o=s.between(r+3,r+40),c=this.cellAt(t,o);Math.abs(t-e)<8+(o<r+12?4:0)||c.h!==n||!this.flat(t,o,3)||a.some(([e,n])=>Math.hypot(e-t,n-o)<3.4)||(a.push([t,o]),this.put(`forest-spruce_`+s.pick([`slim`,`broad`,`mast`,`double`,`young`]),t,o,Math.floor(s()*4)*by,n,0,0,s.between(.9,1.2)))}}#h(){let e=Ev(85),t=(e,t)=>this.blockAt(e,t).wet,n=[`stones-a`,`bank`,`stones-b`,`step-a`,`log`,`stones-a`,`step-b`,`stones-b`];this.rapids=[];let r=0,i=(n,r,i)=>{if(Math.abs(r)>this.half-6||this.bridges.some(e=>Math.abs(r-e.y)<9)||this.falls.some(e=>r<e.y+7&&r>e.y-9))return!1;let a=r2[n],o=this.river.y(r),s=e=>[-4,0,4].every(n=>t(e,r+n)&&this.blockAt(e,r+n).n===this.blockAt(o,r).n);if(!s(o))return!1;let c=o,l=o;for(;s(c-.5);)c-=.5;for(;s(l+.5);)l+=.5;let u=/step|bank/.test(n)?1.4:2.6;if(c+=u+a,l-=u+a,c>l)return!1;let d=i<0?c:i>0?l:e.between(c,l);return!this.rapids.some(e=>Math.abs(e.y-r)<7&&Math.abs(e.x-d)<r2[e.kind]+a)&&(this.rapids.push({kind:n,x:d,y:r}),this.put(`river-rapids_`+n,d,r,0,this.blockAt(o,r).h-6),!0)};this.bridges.forEach((e,t)=>{for(let n of[-1,1])[[t%2?`stones-b`:`stones-a`,13,n],[t%2?`stones-a`:`stones-b`,18,-n],[t%2?`step-b`:`step-a`,27,n],[n>0?`log`:`bank`,35,-n],[`stones-b`,43,n]].forEach(([t,r,a])=>i(t,e.y+n*r,a))});for(let t=this.half-8;t>-this.half+6;t-=e.between(11,17))!this.rapids.some(e=>Math.abs(e.y-t)<10)&&i(n[r%n.length],t,/step|bank/.test(n[r%n.length])?e.side():0)&&r++}#g(){let e=new Set(this.bridges.flatMap(e=>[[e.x0,e.y],[e.x1,e.y]]).map(([e,t])=>e+`,`+t));for(let t=-39;t<xy;t++)for(let n=-39;n<xy;n++){let r=[[-1,-1],[0,-1],[0,0],[-1,0]].map(([e,r])=>this.block(t+e,n+r)),i=r.map(e=>e.h-6*e.wet),a=t*8,o=n*8;if(!i.every(e=>e===i[0]))for(let s=0;s<7;s++){let c=i.map(e=>e>=s*Sy),l=c.filter(Boolean).length;if(!l||l===4)continue;let u=r.filter((e,t)=>!c[t]).every(e=>e.wet&&e.n===s);if(s<3&&a>this.exit.from&&(o===this.exit.y||o===this.exit.far)||!u&&this.ramps.some(e=>Math.abs(e.x-a)<20&&o>=e.y0&&o<=e.y1))continue;let d=l===1?`out`:l===3?`in`:u?e.has(a+`,`+o)?`bridge`:`ab`[t+n&1]:`ababcabcacabcbc`[((t+4*n)%15+15)%15],f=l===1?(c.indexOf(!0)+1)%4:l===3?c.indexOf(!1):[0,1,2,3].find(e=>c[(2+e)%4]&&c[(3+e)%4]);if(this.put((u?`river-gorge_`:`forest-cliff_`)+d,a,o,f*by,u?s*Sy:(s-1)*Sy),f===void 0)throw Error(`No cliff fits at ${a}, ${o}`)}}this.falls=[];for(let e=-40;e<39;e++){let t=[];for(let n=-40;n<xy;n++)this.block(n,e).wet&&this.block(n,e+1).wet&&this.block(n,e+1).n>this.block(n,e).n&&t.push(n);if(t.length){let n=this.block(t[0],e),r=this.block(t[0],e+1);this.falls.push({x0:t[0]*8,x1:(t.at(-1)+1)*8,y:(e+1)*8,z0:n.h-6,z1:r.h-6,kind:`ab`[this.falls.length%2]})}}for(let e of this.falls){let t=(e.x0+e.x1)/2;if(e.x1-e.x0!==16)throw Error(`The river is ${e.x1-e.x0} m wide at its fall at ${e.y}, the waterfall 16 m`);this.items.splice(0,this.items.length,...this.items.filter(([,n,r])=>n!==t||r!==e.y)),this.put(`waterfall_`+e.kind,t,e.y,0,e.z0)}this.#h()}#_(){let{half:e,data:t}=this,n=t.places,r=Ev(22),i=ey(1,34),a=ey(2,6),o=ey(3,7),s=(t=e)=>r.between(-t,t),c=()=>Math.floor(r()*4)*by,l=new Map,u=(e,t)=>wv(Math.floor(e/8),Math.floor(t/8)),d=(e,t,n)=>{let r=u(e,t);l.has(r)||l.set(r,[]),l.get(r).push([e,t,n])},f=(e,t,n)=>{for(let r=-8;r<=8;r+=8)for(let i=-8;i<=8;i+=8)for(let[a,o,s]of l.get(u(e+r,t+i))??[])if(Math.hypot(e-a,t-o)<n+s)return!1;return!0},p=(e,t,n,r,i=c(),a=0,o=1)=>{let s=this.height(t,n);this.put(e,t,n,i,s,a,0,o),e.startsWith(`giant`)&&this.put(e+`_crown`,t,n,i,s),d(t,n,r);let l=t2.find(([t])=>e.startsWith(t));l&&this.solid(t,n,i,l[1]*(r>3?1:o),l[2]*(r>3?1:o),l[3],l[4]&&o<1.5?l[4]:!1)},m=Object.entries(n),h=(e,t,n=0)=>m.some(([r,i])=>Math.hypot(e-i.x,t-i.y)<(r===`giants`?9:i.r*.85)+n),g=(e,t)=>this.wayside(e,t);for(let e of this.ravines){let t=[];for(let[n,r,i,a]of e.ledges()){if(t.some(([e,t])=>Math.hypot(e-n,t-r)<1.7))continue;let o=i<e.ramp.h1+.2&&/moss|meadow/.test(e.paint(Math.floor((n-e.x0)/.8),Math.floor((r-e.y0)/.8),i,!0));if(a>(o?.62:.24))continue;t.push([n,r]);let l=.8+a;a<.05?this.put(`boulder_small`,n,r,c(),i-.15,0,0,.55+a*5):o&&(a<.15?this.put(`forest-spruce_young`,n,r,c(),i-.1,+(a>.1),0,.75+a*2):a<.5?this.put(a<.3?`fern_large`:`fern_small`,n,r,s(3.14),i,0,0,l):this.put(`grass-tuft_patch-`+`abc`[Math.floor(a*50)%3],n,r,c(),i))}}for(let{ramp:e,middle:t}of this.ravines.map(e=>({ramp:e.ramp,middle:t=>e.middle(t)})))for(let n=0;n<130;n++){let n=t(e.y0)+s(13),i=r.between(e.y0+2,e.y1-2),a=g(n,i),o=r();if(a<3.1||![[0,0],[.7,0],[-.7,0],[0,.7],[0,-.7]].every(([e,t])=>this.cellAt(n+e,i+t).kind===`ramp`)||!f(n,i,.7))continue;let l=this.height(n,i);o<.2&&a>4.2?(this.put(`boulder_small`,n,i,c(),l-.1,0,0,.5+o),this.solid(n,i,0,.6,.5)):o<.6?this.put(o<.4?`fern_large`:`fern_small`,n,i,s(3.14),l,0,0,.75+o*.6):this.put(`grass-tuft_patch-`+`abc`[Math.floor(o*90)%3],n,i,c(),l),d(n,i,.7)}for(let e of this.ramps)for(let t of[-1,1])for(let n=e.y0+3+r()*4;n<e.y1-6;n+=4+r()*8){let i=e.x+t*(6.2+r()*2.4);this.blockAt(i+t,n).h===e.h0&&this.flat(i,n,1.2)&&p(`boulder_`+(r()<.3?`flat`:`small`),i,n,1.6,c(),0,.7+r()*.5)}{let e=n.lumberjack,t=(e,t,n)=>([r,i])=>[e+Math.cos(n)*r-Math.sin(n)*i,t+Math.sin(n)*r+Math.cos(n)*i],r=[[-5.5,4.7],[4.9,4.7],[-5.5,-6],[4.9,-6],[0,-6],[-5.5,0],[4.9,0]],i=null;for(let n=9;n<19;n++)for(let a=0;a<6.28;a+=.2)for(let o=0;o<4;o++){let s=e.x+Math.cos(a)*n,c=e.y+Math.sin(a)*n,l=t(s,c,o*by);if(!this.flat(s,c,9)||r.some(e=>g(...l(e))<4.5))continue;let[u,d]=l([0,-12]),f=g(u,d)+n*.3;(!i||f<i.e)&&(i={x:s,y:c,t:o*by,at:l,e:f})}let{x:a,y:o,t:s,at:c}=i,l=this.height(a,o),u=(e,t,n,r,i)=>this.solid(...c([e,t]),s,n,r,i);this.cabin={x:a,y:o,h:l,turn:s,smoke:c([-1.7,1.5])},this.put(`lumberjack-cabin`,a,o,s,l),d(a,o,9),u(0,-.1,3.6,4.5,1),u(.1,-5.1,.7,.5),u(-4.3,.9,.9,2.3,1),u(4.1,-1.8,.5,.6)}this.rocks={};for(let[e,t]of Object.entries(e2)){let r=n[e],i=null;for(let e=2;e<22;e+=1.5)for(let n=0;n<6.28;n+=.2)for(let a=0;a<4;a++){let o=r.x+Math.cos(n)*e,s=r.y+Math.sin(n)*e,c=[1,0,-1,0][a],l=[0,1,0,-1][a],u=(e,t)=>[o+c*e-l*t,s+l*e+c*t];if(t.some(([,e,t])=>{let n=u(e,t);return g(...n)<5||!this.flat(...n,3.4)}))continue;let d=g(...u(0,-6))*1.5+e*.4;(!i||d<i.e)&&(i={e:d,t:a,at:u,x:o,y:s})}if(!i)throw Error(`No room for `+e);this.rocks[e]={x:i.x,y:i.y,turn:i.t*by};for(let[e,n,r,a,o=0]of t){let[t,s]=i.at(n,r),c=(a+i.t)%4*by,[l,u,f]=Ey[e];this.put(`boulder_`+e,t,s,c,this.height(t,s)+o),d(t,s,l+.6),this.solid(t,s,c,l,u,f)}}{let e=n.stones,t=this.height(e.x,e.y),r=(t,n)=>[e.x-Math.sin(t)*n,e.y+Math.cos(t)*n],i=e=>g(...r(e,10))>4.4,a=null;for(let e=0;e<.7;e+=.05){let t=Array.from({length:9},(t,n)=>e+n*Math.PI*2/9).filter(i);(!a||t.length>a.length)&&(a=t)}let o=a.reduce((e,t)=>Math.abs(g(...r(t,10))-5)<Math.abs(g(...r(e,10))-5)?t:e),s=[`a`,`b`,`c`,`b-brown`,`a`,`c`,`b`,`a`,`b-brown`];this.circle={x:e.x,y:e.y,h:t,stones:a.map((e,n)=>{let[i,a]=r(e,10),c=e===o?`horn`:s[n];return this.put(`standing-stone_`+c,i,a,e,t),d(i,a,1.6),this.solid(i,a,e,c[0]===`b`?.8:1.3,.8,1),{kind:c,x:i,y:a,turn:e}})};let c=null;for(let e=0;e<6.28;e+=.1)for(let t=2.5;t<7;t+=.5){let[n,i]=r(e,t),a=Math.abs(g(n,i)-3.9)+t*.1;(!c||a<c.e)&&(c={x:n,y:i,e:a,turn:e})}this.circle.altar=c,this.put(`standing-stone_altar`,c.x,c.y,c.turn,t),d(c.x,c.y,1.2),this.solid(c.x,c.y,c.turn,.85,.85);let l=null;for(let e=0;e<6.28;e+=.1){let[t,n]=r(e,15),i=g(t,n);i>5&&i<9&&(!l||i<l.d)&&(l={x:t,y:n,d:i,a:e})}l&&(this.put(`standing-stone_fallen`,l.x,l.y,l.a+.5,t),d(l.x,l.y,2.2),this.solid(l.x,l.y,l.a+.5,1.9,.8))}this.#c(d),this.#l(d),this.#d(d),this.#u(d),this.#f(d),this.#p(d);let _=this.giants=[],v=(e,t,n)=>{_.push({name:e,x:t,y:n}),p(e,t,n,e.endsWith(`king`)?5.5:4.6)};{let e=null;for(let t=0;t<6.28;t+=.1)for(let r of[10,13,16]){let i=n.giants.x+Math.cos(t)*r,a=n.giants.y+Math.sin(t)*r,o=Math.abs(g(i,a)-10)+Math.abs(t-1.6)*.3;this.flat(i,a,7)&&(!e||o<e.e)&&(e={x:i,y:a,e:o})}v(`giant-tree_king`,e.x,e.y),this.king=_[0]}for(let e=0,t=0;e<9e3&&t<30;e++){let e=t<10,i=s(3.14),a=n.giants.r*Math.sqrt(r()),o=e?n.giants.x+Math.cos(i)*a:s(),c=e?n.giants.y+Math.sin(i)*a:s(),l=g(o,c);l<7.5||!e&&l>24||!this.flat(o,c,6)||h(o,c,5)||Math.hypot(o-this.cabin.x,c-this.cabin.y)<16||!f(o,c,6)||Math.hypot(o-this.castle.x,c-this.castle.y)<34||_.some(t=>Math.hypot(t.x-o,t.y-c)<(e?15:42))||(v(`giant-tree_`+r.pick(`ab`),o,c),t++)}let y=e=>{let t=r()*e.reduce((e,[,t])=>e+t,0);return e.find(([,e])=>(t-=e)<0)[0]};for(let e=0;e<2600;e++){let e=s(),t=s(),n=!this.flat(e,t,5.5);if(g(e,t)<4.4||!this.flat(e,t,n?3.2:1.6)||h(e,t,-4)||r()>(n?.5:.12))continue;let i=y(n?[[`small`,46],[`flat`,24],[`big`,22],[`tall`,8]]:[[`small`,62],[`flat`,24],[`big`,14]]),a=Ey[i][0];g(e,t)>a+3.4&&this.flat(e,t,a+(n?1.6:.6))&&f(e,t,a)&&p(`boulder_`+i,e,t,a+.3,c(),0,r.between(.85,1.15))}let b=ey(4,52),x=(e,t)=>{let{x:n,y:r,turn:i}=this.castle,a=Math.cos(i),o=Math.sin(i),s=(e-n)*a+(t-r)*o,c=-(e-n)*o+(t-r)*a;return c>-5?s>-17&&s<31&&c<23:Math.abs(s-6)<9&&c>-12},S=(e,t)=>x(e,t)||Math.abs(e-this.wreck.x)<11&&t>this.wreck.y-15&&t<this.wreck.y+4||this.bridges.some(n=>Math.abs(t-n.y)<24&&e>n.x0-12&&e<n.x1+12)||this.falls.some(n=>t<n.y&&t>n.y-38&&e>n.x0-15&&e<n.x1+15)||Math.hypot(e-this.magic.x,t-this.magic.y+4)<11||t>this.exit.y-34&&Math.abs(e-this.exit.x)<17;for(let t=-e;t<e;t+=4.3)for(let n=-e;n<e;n+=4.3){let e=t+r()*3.2,a=n+r()*3.2,o=g(e,a),l=i(e,a),u=b(e,a)>.58;if(o<5.6||l<(o<9?.34:o<14?.24:.14)||h(e,a,1)||S(e,a)||!this.flat(e,a,3.3))continue;if(o>9&&!u&&r()<.2&&f(e,a,2.6)){let t=s(3.14);for(let n=0;n<3;n++){let i=e+Math.cos(t+n*2.1)*1.5,o=a+Math.sin(t+n*2.1)*1.5;p(`forest-spruce_`+(n?r.pick([`slim`,`double`,`young`]):`broad`),i,o,.9,c(),+(r()<.3),r.between(.87,1.15))}continue}if(r()<a2&&f(e,a,1.2)){p(`tree-birch`,e,a,1.3,c(),+(r()<.3),r.between(.95,1.4));continue}let d=y(u?[[`mast`,64],[`slim`,18],[`double`,6],[`young`,20]]:o<7.5?[[`slim`,42],[`mast`,14],[`double`,14],[`young`,30]]:[[`slim`,34],[`broad`,28],[`mast`,14],[`double`,12],[`young`,12]]),m=n2[d];f(e,a,m)?p(`forest-spruce_`+d,e,a,m,c(),+(r()<.3),r.between(d===`mast`?.96:.87,1.15)):f(e,a,1)&&p(`forest-spruce_young`,e,a,1.1,c(),0,r.between(.85,1.15))}{let t=this.castle;for(let n=-46;n<46;n+=2.9)for(let i=-46;i<4;i+=2.9){let a=t.x+n+r()*1.6,o=t.y+i+r()*1.6;if(Math.hypot(n,i)>46||g(a,o)<5.6||Math.max(Math.abs(a),Math.abs(o))>e||S(a,o)||!this.flat(a,o,2.6))continue;let s=y([[`broad`,40],[`double`,24],[`slim`,24],[`young`,12]]);f(a,o,n2[s]*.85)&&p(`forest-spruce_`+s,a,o,n2[s]*.85,c(),0,r.between(1,1.25))}let n=()=>this.items.filter(([e,n,r])=>/^(forest-spruce_(?!young)|giant-tree)/.test(e)&&!e.endsWith(`_crown`)&&Math.hypot(n-t.x,r-t.y)<90),i=n();for(let e of this.points)if(!(e.trail||Math.hypot(e.x-t.x,e.y-t.y)>90))for(let[r,a]of[[6,11],[-4,4],[6,-2],[17,6]]){let[o,s]=t.at(r,a),l=o-e.x,u=s-e.y,d=Math.hypot(l,u);if(!(d>66||i.some(([,t,n])=>{let r=((t-e.x)*l+(n-e.y)*u)/d;return r>1&&r<d-12&&Math.abs((t-e.x)*u-(n-e.y)*l)/d<1.1})))for(let t=6;t<d-16;t+=.7){let r=e.x+l/d*t,a=e.y+u/d*t;if(!(g(r,a)<5.2||S(r,a)||!this.flat(r,a,2.6)||!f(r,a,1.5))){p(`forest-spruce_broad`,r,a,1.5,c(),0,1.2),i=n();break}}}let{line:a}=this.lines.find(e=>e.trail&&e.to===`elf`);for(let e=9,t=1;e<a.length-3;e+=5+r()*3,t=-t){let[n,i]=a[Math.floor(e)],[o,s]=a[Math.floor(e)+1],l=Math.hypot(o-n,s-i)||1,u=n+t*(s-i)/l*1.9,p=i-t*(o-n)/l*1.9;f(u,p,.3)&&(this.put(`magic-grass_`+(r()<.6?`a`:`b`),u,p,c(),this.height(u,p)),d(u,p,.5))}}let C=(e,t,n)=>{g(e,t)>2.9&&this.near(e,t).d>1.3&&this.flat(e,t,.9)&&f(e,t,-.2)&&this.put(n?`fern_large`:`fern_small`,e,t,s(3.14),this.height(e,t),0,0,r.between(.85,1.2))};for(let e of _)for(let t=0;t<15;t++){let t=s(3.14),n=(e===this.king?5.7:4.7)+r()*2.6;C(e.x+Math.cos(t)*n,e.y+Math.sin(t)*n,r()<.5)}for(let[t,n,i,a]of this.items.filter(([e])=>e.startsWith(`forest-cliff`)))if(Math.max(Math.abs(n),Math.abs(i))<e&&r()<.75)for(let e=0;e<3;e++){let e=r.between(-3.5,3.5),t=r()<.6?r.between(1,2):-r.between(3.2,4.2);C(n+Math.cos(a)*e-Math.sin(a)*t,i+Math.sin(a)*e+Math.cos(a)*t,r()<.5)}for(let t=-e;t<e;t+=1.1)for(let n=-e;n<e;n+=1.1){let e=t+r(),i=n+r(),s=r(),l=r(),u=r();if(s>.3&&l>.5&&u>.14)continue;let d=g(e,i);if(S(e,i)&&(d=Math.min(d,13)),d<2.9||d>26||this.near(e,i).d<1.2)continue;let p=d<10?1:1-(d-10)/17,m=h(e,i)?.35:1;s<.62*p*m*Math.max(0,a(e,i)-.34)?C(e,i,r()<.4):l<.62*p*Math.max(0,o(e,i)-.3)&&this.flat(e,i,.9)&&f(e,i,-.9)?this.put(`grass-tuft_patch-`+r.pick(`abc`),e,i,c(),this.height(e,i)):u<.3*p*(1.3-m)*Math.max(0,a(e+90,i)-.4)&&this.flat(e,i,.9)&&f(e,i,-.9)&&this.put(`flowers_loose-`+r.pick([`white`,`blue`,`white`,`violet`]),e,i,c(),this.height(e,i))}}wayside(e,t){let{i:n,d:r}=this.near(e,t);return n<0||!this.points[n].trail?r:Math.min(r+2.4,this.#v(e,t))}#v(e,t){let n=99,r=Math.floor(e/8),i=Math.floor(t/8);for(let a=r-1;a<=r+1;a++)for(let r=i-1;r<=i+1;r++)for(let i of this.grid.get(wv(a,r))??[]){let r=this.points[i];r.trail||(n=Math.min(n,Math.hypot(r.x-e,r.y-t)))}return n}shades(){return this.items.filter(([e])=>!e.endsWith(`_crown`)).flatMap(([e,t,n,,r,,,i])=>{let a=o2.find(([t])=>e.startsWith(t));return a?[{x:t,y:n,z:r,r:a[1]*i,from:a[2]*i,to:a[3]*i,trunk:a[4]*i}]:[]})}#y(e){let t=new Map,n=Ev(5),r=(e,n)=>{let r=Math.floor(e),i=Math.floor(n);for(let a=r-1;a<=r+1;a++)for(let r=i-1;r<=i+1;r++)for(let[i,o]of t.get(wv(a,r))??[])if(Math.hypot(i-e,o-n)<.72)return!1;return!0};[...this.lines.filter(e=>!e.trail),{line:this.castle.way}].forEach(({line:i},a)=>{for(let o=2;o<i.length-2;o+=4)for(let[s,c,l,u]of e[((o+2)/4+a)%e.length|0]){let e=Math.max(0,Math.min(i.length-1.01,o+l)),a=Math.floor(e),[d,f]=i[a],[p,m]=i[a+1],h=Math.hypot(p-d,m-f)||1,g=(p-d)/h,_=(m-f)/h,v=d+(p-d)*(e-a)+_*c,y=f+(m-f)*(e-a)-g*c,{kind:b}=this.cellAt(v,y);if(n()<(b===`ramp`?.66:.14)||b===`bridge`||!r(v,y))continue;let x=wv(Math.floor(v),Math.floor(y));t.has(x)||t.set(x,[]),t.get(x).push([v,y]),this.put(`path-bricks_`+s,v,y,u-Math.atan2(g,_),this.height(v,y))}})}ground(e,t){let n=(this.rough(e*9,t*9)-.5)*1.1;if(this.yard(e,t,n))return`sand`;let r=this.near(e,t),i=r.i>=0&&this.points[r.i].trail,a=i?this.#v(e,t):r.d,{ramp:o}=this.cellAt(e,t);if(i&&!o&&r.d<1+(this.rough(e*9,t*9)-.5)*1.1)return`sand`;if(o){let n=this.rough(e*7,t*5),r=this.rough(e*2.3+50,t*1.7),i=Math.abs(e-this.ravineAt(e,t).middle(t));if(a<1.7+(n-.5)*2.2)return r>.74?`stone-mid`:`sand`;let o=this.rough(e*4.1+20,t*3.3);return i>3+(n-.5)*2.4?r>.62?o>.5?`stone`:`stone-mid`:o<.36?`soil`:r>.4?`moss`:`meadow`:r>.6?`moss`:o<.33?`soil`:`meadow`}if(a<2.05+(this.rough(e*9,t*9)-.5)*1.1)return`sand`;let s=this.rough(e,t);return s>.6?`moss`:s<.24?`needles`:`meadow`}},h2=16,g2=5.6,_2=class{constructor(e){this.land=e,this.known=new Map}from(e,t,n,r){let i=Math.floor(e/8),a=Math.floor(t/8),o=Math.ceil(n/2)*2,s=i+`,`+a+`,`+o,c=this.known.get(s);return c||(this.known.size>400&&this.known.clear(),this.known.set(s,c={eye:o+g2,x:i*8,y:a*8,boxes:new Map})),(e,t)=>{let n=Math.floor(e/h2)*4099+Math.floor(t/h2),r=c.boxes.get(n);return r===void 0&&c.boxes.set(n,r=this.#e(c,Math.floor(e/h2)*h2,Math.floor(t/h2)*h2)),r}}#e(e,t,n){let{land:r}=this,i=1e9;for(let[a,o]of[[4,4],[.5,.5],[7.5,.5],[.5,7.5],[7.5,7.5]])for(let[s,c]of[[8,8],[1,1],[15,1],[1,15],[15,15]]){let l=e.x+a,u=e.y+o,d=t+s,f=n+c,p=Math.hypot(d-l,f-u);if(p<24)return-99;let m=-9;for(let t=6;t<p-3;t+=3){let n=r.height(l+(d-l)*t/p,u+(f-u)*t/p);m=Math.max(m,(n-e.eye)/t)}i=Math.min(i,e.eye+m*p)}return i-.8}};function v2(e,t){let n=new Uint8Array(1638400),r=Math.hypot(t[0],t[1]),i=-t[0]/r,a=-t[1]/r,o=t[2]/r,s=new Float32Array(409600).fill(1),c=(e,t,n,r)=>{for(let i=Math.floor(e-n-1);i<=e+n+1;i++)for(let a=Math.floor(t-n-1);a<=t+n+1;a++){if(i<-320||a<-320||i>=320||a>=320)continue;let o=Math.hypot(i+.5-e,a+.5-t),c=Math.max(0,Math.min(1,n-o+.5))*r,l=(a+320)*640+i+320;1-c<s[l]&&(s[l]=1-c)}};for(let t of e.shades()){let e=t.to-t.from,n=t.from/o,r=t.to/o,s=(n+r)/2;if(t.trunk>1)for(let e=0;e<n;e+=1)c(t.x+i*e,t.y+a*e,t.trunk,.85);for(let s=n;s<=r;s+=1){let n=(s*o-t.from)/e,r=t.r*(t.trunk>1?.75+.25*Math.sin(s*1.9+t.x):1-.75*n);c(t.x+i*s,t.y+a*s,r,t.trunk>1?.8:.62)}if(s<0)return null}for(let t=0;t<640;t++)for(let r=0;r<640;r++){let c=r+.5-320,l=t+.5-320,u=Math.max(-8,e.height(c,l)),d=u-2;for(let t=2;t<30;t+=2)d=Math.max(d,e.height(c-i*t,l-a*t)-t*o);let f=t*640+r;n[f*4]=s[f]*255,n[f*4+1]=Math.min(255,(d+8)*3),n[f*4+2]=Math.min(255,(u+8)*3),n[f*4+3]=255}return{data:n,size:640,half:320}}var y2=[[/^giant-tree/,46],[/^(forest-cliff|river-gorge)/,30],[/^lumberjack/,42],[/^(stone-bridge|waterfall)/,48],[/^ramp-side/,28],[/^fallen-tree/,44],[/^boulder/,34],[/^river-rapids/,42],[/^broken-arch/,60],[/^(standing-stone|magic-spring)/,40],[/^elf-(tower|castle_(keep|gate|tower|treehouse|walk|yard-slide))/,62],[/^elf-castle/,50],[/^old-roots/,46],[/^magic-grass/,20],[/^fern/,13],[/^tree/,32],[/^fir-thicket/,20],[/^grass-tuft_patch/,14],[/^(cottage|witch-hut|fountain|stone-wall|bridge)/,40],[/^(field-gate|windmill)/,60],[/^path-bricks/,22],[/^(sand|cobbles|meadow|river|gap)/,24],[/^rise/,20],[/^cliff/,45],[/^(gorge|rope-bridge)/,62],[/./,18]],b2=[[/^elf-pot/,60],[/^magic-grass/,80],[/^fern/,62],[/^grass-tuft_[abc]$/,24],[/^grass-tuft_patch/,42],[/^flowers_loose/,60],[/^river_ripples/,90],[/^path-bricks/,110],[/^tall-grass/,105]],x2=/^(fern|magic-grass|rise|sand|cobbles|meadow|river|path-bricks|grass-tuft)/,S2=/^(fern|grass-tuft|flowers_loose)/,C2=150,w2=16,T2=new G,E2=new Cn,e4=new U,t4=new U(1,1,1),n4=new U(0,1,0),r4=new K,i4=class{constructor(e,t,n,r,i,a=[]){Object.assign(this,{models:t,level:r,camera:i}),this.kinds=new Map,this.boxes=new Map,this.special=new Map;let o={};for(let[e]of n)o[e]=(o[e]??0)+1;let s=[];for(let[n,i]of Object.entries(o)){let o=t.nodes[n+`_far`]?n+`_far`:null,c=o?[...a,...y2].find(([e])=>e.test(n))[1]*r.near:1e9,l=b2.find(([e])=>e.test(n))?.[1]??1e9,u={name:n,near:c,out:l<1e9?l*(r.near<1?.75:1):l,wide:/^gorge/.test(n)?34:14,tree:/^(tree|forest-spruce)/.test(n),high:t.geo(n).boundingBox?.max.y??(t.geo(n).computeBoundingBox(),t.geo(n).boundingBox.max.y),meshes:null,ids:null};this.kinds.set(n,u),i>C2?u.meshes=[n,o].filter(Boolean).map((t,r)=>this.#e(e,t,n,r,i)):s.push(u)}this.batches=[this.#t(e,s,e=>e.name,!0),this.#t(e,s,e=>t.nodes[e.name+`_far`]?e.name+`_far`:null,!1)],s.forEach(e=>{e.ids=this.batches.map(t=>t.ids.get(e.name))});for(let[e,t,i,a,o,s,,c=1]of n){let n=Math.abs(t*7.31+i*3.77)%1;if(S2.test(e)&&n>r.plants)continue;let l={k:this.kinds.get(e),x:t,z:-i,look:s,seed:n,m:new Float32Array(T2.compose(e4.set(t,o,-i),E2.setFromAxisAngle(n4,a),t4.setScalar(c)).elements),off:!1},u=Math.floor(t/w2),d=Math.floor(-i/w2),f=u*4099+d;this.boxes.has(f)||this.boxes.set(f,{x:(u+.5)*w2,z:(d+.5)*w2,list:[]}),this.boxes.get(f).list.push(l),/^field-gate/.test(e)&&this.special.set(Math.round(i),l)}}#e(e,t,n,r,i){let a=this.models.geo(t).clone(),o=Math.min(i,1500),s=new il(a,this.models.mat,o);return a.setAttribute(`inst`,s.userData.inst=new Cc(new Float32Array(o*2),2).setUsage(Et)),s.instanceMatrix.setUsage(Et),s.frustumCulled=!1,s.receiveShadow=!0,s.castShadow=!r&&!x2.test(n),s.name=t,s.count=0,e.add(s),s}#t(e,t,n,r){let i=t.map(e=>[e,n(e)]).filter(([,e])=>e),a=i.map(([,e])=>this.models.geo(e)),o=new ru(500,a.reduce((e,t)=>e+t.attributes.position.count,0),a.reduce((e,t)=>e+t.index.count,0),this.models.mat),s=new Map(i.map(([e],t)=>[e.name,o.addGeometry(a[t])]));for(let e=0;e<500;e++)o.addInstance(0),o.setColorAt(e,r4.setRGB(0,0,0)),o.setVisibleAt(e,!1);return Object.assign(o,{perObjectFrustumCulled:!1,sortObjects:!1,frustumCulled:!1,castShadow:r,receiveShadow:!0}),e.add(o),{mesh:o,ids:s,n:0,was:0}}place(e,t,n,r=0,i=null){let{level:a,camera:o}=this,s=Math.sin(n),c=Math.cos(n),l=Math.tan(o.fov*Math.PI/360)*o.aspect;for(let e of this.kinds.values())if(e.meshes)for(let t of e.meshes)t.count=0;for(let e of this.batches)e.n=0;for(let n of this.boxes.values()){let o=n.x-e,u=n.z-t,d=-o*s-u*c;if(Math.hypot(o,u)>a.see+12||d<-46&&Math.hypot(o,u)>27||Math.abs(o*c-u*s)>Math.max(0,d)*l+34+12*(1+l))continue;let f=i?i(n.x,-n.z):-1e9;for(let i of n.list){if(i.m[13]+i.k.high*i.m[5]<f)continue;let{k:n}=i,o=i.x-e,u=i.z-t,d=Math.hypot(o,u),p=-o*s-u*c;if(i.off||d>a.see||d>n.out||(p<4-n.wide||Math.abs(o*c-u*s)>p*l+n.wide)&&d>14||n.tree&&p<r&&p>-2.5&&Math.abs(o*c-u*s)<2.1)continue;let m=d>n.near+5;if(n.meshes){let e=n.meshes[m&&n.meshes[1]?1:0],t=e.count,r=e.instanceMatrix.array;if(t>=e.instanceMatrix.count)continue;if(e.count++,r.set(i.m,t*16),n.out<1e9&&d>n.out*.75){let e=(n.out-d)/(n.out*.25);for(let n=0;n<11;n++)r[t*16+n]*=e}e.userData.inst.array[t*2]=i.look,e.userData.inst.array[t*2+1]=i.seed}else{let e=m&&n.ids[1]!==void 0?1:0,t=this.batches[e];if(t.n>=500)continue;let r=t.n++;t.mesh.setGeometryIdAt(r,n.ids[e]),t.mesh.setMatrixAt(r,T2.fromArray(i.m)),t.mesh.setColorAt(r,r4.setRGB(i.look,i.seed,0))}}}for(let e of this.batches){for(let t=Math.min(e.n,e.was);t<Math.max(e.n,e.was);t++)e.mesh.setVisibleAt(t,t<e.n);e.was=e.n,e.mesh.visible=e.n>0}for(let e of this.kinds.values())if(e.meshes){for(let t of e.meshes)if(t.visible=t.count>0,t.count)for(let[e,n]of[[t.instanceMatrix,16],[t.userData.inst,2]])e.clearUpdateRanges(),e.addUpdateRange(0,t.count*n),e.needsUpdate=!0}}},a4={speed:[2.5,5,8],use:[-.05,1/30,1/9],need:[0,1,2],full:10,fruit:2,crash:2,bag:6,twice:.35,early:.3,pick:1.5,room:7.5},o4={time:1.1,peak:.5,runUp:6},s4={fall:2.5,sit:{gate:.4,cat:1.1},climb:3.1},c4={speed:8,high:3},l4={fov:52,back:5.1,up:3.35,ahead:4,look:1.25},u4={full:{see:155,haze:85,pixels:1947e3,near:1,plants:1,shadow:2048},light:{see:90,haze:45,pixels:599400,near:.6,plants:.5,shadow:0}},d4=new U(-.62,.8,.85).normalize(),f4=new U(.75,.75,-.8).normalize(),p4=`#E9EADF`,m4=`#8FBCE8`,h4=class{constructor(e,t,n={}){let r=n.haze??p4,i=n.blue??m4;this.level={...u4[t],...n[t]},this.quality=t,this.renderer=new xv({canvas:e,antialias:t===`full`,powerPreference:`high-performance`}),this.renderer.shadowMap.enabled=this.level.shadow>0,this.renderer.shadowMap.type=1,this.scene=new na,this.scene.fog=new ta(r,this.level.haze,this.level.see),this.camera=new Sp(l4.fov,1,.3,900),this.sun=new nm(new K().setRGB(1,.92,.78),3.1),this.level.shadow&&(this.sun.castShadow=!0,this.sun.shadow.mapSize.setScalar(this.level.shadow),Object.assign(this.sun.shadow.camera,{left:-34,right:34,top:34,bottom:-34,near:1,far:160}),this.sun.shadow.normalBias=.05),this.scene.add(this.sun,this.sun.target,new up(`#CFE0F0`,`#A9B58A`,2.5)),this.sky=new oc(new pd(800,24,16),new xd({side:1,depthWrite:!1,fog:!1,uniforms:{low:{value:new K(r)},high:{value:new K(i)}},vertexShader:`varying float h; void main() { h = normalize(position).y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`varying float h; uniform vec3 low, high; void main() { gl_FragColor = vec4(mix(low, high, smoothstep(0., .32, h)), 1.);
#include <colorspace_fragment>
}`})),this.sky.renderOrder=-1,this.scene.add(this.sky),this.across=new U(0,1,0).cross(d4).normalize(),this.upward=d4.clone().cross(this.across),this.resize(),addEventListener(`resize`,()=>this.resize())}resize(){this.renderer.setPixelRatio(Math.min(devicePixelRatio,2,Math.sqrt(this.level.pixels/(innerWidth*innerHeight)))),this.renderer.setSize(innerWidth,innerHeight,!1),this.camera.aspect=innerWidth/innerHeight,this.camera.fov=this.camera.aspect<1?66:l4.fov,this.camera.updateProjectionMatrix(),this.resized=!0}light(e,t,n=!1,r=0){let{target:i}=this.sun,a=68/(this.level.shadow||1);if(i.position.set(e,r,t),this.level.shadow)for(let e of[this.across,this.upward]){let t=i.position.dot(e);i.position.addScaledVector(e,Math.round(t/a)*a-t)}this.sun.position.copy(i.position).addScaledVector(n?f4:d4,79)}render(){this.sky.position.copy(this.camera.position),this.renderer.render(this.scene,this.camera)}},g4=80,_4={meadow:`#6C8F4E`,moss:`#648647`,needles:`#648A48`,sand:`#B08C64`,stone:`#8A8F98`,"stone-dark":`#777C86`,"stone-mid":`#979CA4`,"stone-light":`#B3B6BA`,soil:`#7A583C`,"soil-dark":`#5E432E`,wood:`#9A6A40`,"wood-dark":`#7E5433`,timber:`#5C3B26`,water:`#5C8FB0`,light:`#8DBCD2`,spray:`#DDECF2`},v4=[`start`,`coach`,`roots`,`giants`,`deer`,`stones`,`spring`],y4=new dd([[-3.4,1.6],[-2.3,3.1],[-.6,3.6],[.8,2.9],[.6,1.7],[-.5,1.35],[-1.45,1.4]].map(([e,t])=>new U(e,0,t))),b4=new G,x4=new U(0,1,0),S4=new ei,C4=new Cn,w4=new U,T4=new U,E4=(e,t)=>e+Math.random()*(t-e),e3=class{constructor(e,t,n){Object.assign(this,{stage:e,models:t,land:n,time:0,placed:[1e9,0,0]});let{scene:r}=e;this.sight=new _2(n);for(let e of[`a`,`b`,`king`])t.nodes[`giant-tree_${e}_crown_far`]=t.nodes[`giant-tree_${e}_far_crown`];t.nodes[`old-roots_crown_far`]=t.nodes[`old-roots_far_crown`];for(let e of Object.keys(t.nodes))/^magic-spring_.*_far_water$/.test(e)&&(t.nodes[e.replace(`_far_water`,`_water_far`)]=t.nodes[e]);this.#e(),this.#n(r),this.#r(r),this.#i(r),this.#s(r),this.#u(r),this.#d(r),this.#m(r),this.#h(r),this.copies=new i4(r,t,n.items,e.level,e.camera,[[/^(forest-spruce|tree-birch)/,24],[/^gorge/,36]])}#e(){let{image:e}=this.models.mat.map,t=document.createElement(`canvas`),n=t.width=e.width,r=t.height=e.height,i=t.getContext(`2d`,{willReadFrequently:!0});i.drawImage(e,0,0);let a=i.getImageData(0,0,n,r).data;this.uv={};for(let[e,t]of Object.entries(_4)){let i=parseInt(t.slice(1),16),o=1e9,s=0;for(let e=0;e<n*r;e++){if(a[e*4+3]<200)continue;let t=(a[e*4]-(i>>16))**2+(a[e*4+1]-(i>>8&255))**2+(a[e*4+2]-(i&255))**2;t<o&&(o=t,s=e)}this.uv[e]=[(s%n+.5)/n,(Math.floor(s/n)+.5)/r]}}#t(){let e=new Map;return{quad:(t,n,r,i,a,o,s=1)=>{let c=Math.floor(t/g4)*4099+Math.floor(n/g4);e.has(c)||e.set(c,{p:[],n:[],u:[],c:[],i:[]});let l=e.get(c),u=l.p.length/3,d=Math.abs(i[2])>.9?2:Math.abs(i[0])>.5?0:1;for(let e of r){l.p.push(e[0],e[2],-e[1]),l.n.push(i[0],i[2],-i[1]),l.u.push(...this.uv[a]);let t=e.map(e=>e/o);t[d]=-.5,l.c.push(t[0],t[2],t[1])}s>0?l.i.push(u,u+1,u+2,u,u+2,u+3):l.i.push(u,u+2,u+1,u,u+3,u+2)},add:(t,n=!1)=>{for(let r of e.values()){let e=new es;for(let[t,n,i]of[[`position`,r.p,3],[`normal`,r.n,3],[`uv`,r.u,2],[`_cell`,r.c,3]])e.setAttribute(t,new po(n,i));e.setIndex(r.i);let i=new oc(e,this.models.mat);i.receiveShadow=!0,i.castShadow=n,i.matrixAutoUpdate=!1,t.add(i)}}}}#n(e){let{land:t}=this,n=this.#t(),r=t.half/4+1,i=g4/4*10,a=[``,`meadow`,`moss`,`needles`,`sand`],o=new Map,s=(e,t,n,r,s,c,l)=>{let u=Math.floor((e+80)*4/g4)*64+Math.floor((t+80)*4/g4);o.has(u)||o.set(u,new Uint8Array(i*i));let d=o.get(u),f=(e+80)*10%i+n,p=(t+80)*10%i+r,m=a.indexOf(c)+8*Math.round(l/8);for(let e=p;e<p+s;e++)d.fill(m,e*i+f,e*i+f+s)};for(let e=-80;e<80;e++)for(let n=-80;n<80;n++){let i=e*4,a=n*4,o=t.cellAt(i+2,a+2);if(o.kind===`water`||o.kind===`bridge`||t.ravineAt(i+2,a+2))continue;if(Math.max(Math.abs(e+.5),Math.abs(n+.5))>r){let r=t.exit;if(a>r.y&&Math.abs(i+2-r.x)<4)for(let c=0;c<10;c++)for(let l=0;l<10;l++)s(e,n,c,l,1,Math.abs(i+(c+.5)*.4-r.x)<2+.6*(t.rough((i+c*.4)*9,(a+l*.4)*9)-.5)?`sand`:`moss`,o.h);else s(e,n,0,0,10,`moss`,o.h);continue}let c=Math.hypot(i-t.magic.x,a-t.magic.y)<90&&Array.from({length:100},(t,r)=>(e*10+r%10)*4099+n*10+Math.floor(r/10)).some(e=>t.magic.holes.has(e)),l=t.near(i+2,a+2).d,u=l<6||c?10:l<18?5:2,d=10/u,f=(e,n)=>t.ground(i+(e+.5)*d*.4,a+(n+.5)*d*.4);for(let r=0;r<u;r++)for(let i=0;i<u;i++)c&&t.magic.holes.has((e*10+i)*4099+n*10+r)||s(e,n,i*d,r*d,d,f(i,r),o.h)}for(let[e,t]of o){let r=Math.floor(e/64)*g4-320,o=e%64*g4-320;for(let e=0;e<i;e++)for(let s=0;s<i;s++){let c=t[e*i+s];if(!c)continue;let l=1,u=1;for(;s+l<i&&t[e*i+s+l]===c;)l++;e:for(;e+u<i;u++)for(let n=0;n<l;n++)if(t[(e+u)*i+s+n]!==c)break e;for(let n=0;n<u;n++)t.fill(0,(e+n)*i+s,(e+n)*i+s+l);let d=(c>>3)*8,f=r+s*.4,p=o+e*.4;n.quad(r+g4/2,o+g4/2,[[f,p,d],[f+l*.4,p,d],[f+l*.4,p+u*.4,d],[f,p+u*.4,d]],[0,0,1],a[c&7],.1)}}n.add(e)}#r(e){let{land:t}=this;this.lands=t.ravines.map(n=>{let r={p:[],n:[],u:[],c:[],i:[]},i=dy/2,{nx:a,ny:o,kind:s,h:c}=n,l=(e,t)=>t*a+e,u=(e,t,n,i)=>{let a=r.p.length/3,o=Math.abs(t[2])>.9?2:Math.abs(t[0])>.5?0:1;for(let a of e){r.p.push(a[0],a[2],-a[1]),r.n.push(t[0],t[2],-t[1]),r.u.push(...this.uv[n]);let e=a.map(e=>e/i);e[o]=Math.floor(e[o])-.5,r.c.push(e[0],e[2],e[1])}r.i.push(a,a+1,a+2,a,a+2,a+3)},d=(e,t,n,r,i,a,o,s)=>u([[e,n,i],[t,n,i],[t,r,a],[e,r,a]],[0,0,1],o,s);for(let e=0;e<a*2;e++)for(let r=0;r<o*2;){let a=l(e>>1,r>>1),u=s[a];if(u===2){r++;continue}let f=n.x0+e*i,p=e=>n.y0+e*i,m=t.ground(f+i/2,p(r+.5)),h=r+1;for(;h<o*2&&s[l(e>>1,h>>1)]===u&&c[l(e>>1,h>>1)]===(u?c[l(e>>1,h>>1)]:c[a])&&t.ground(f+i/2,p(h+.5))===m;)h++;d(f,f+i,p(r),p(h),u?n.slope(p(r)):c[a],u?n.slope(p(h)):c[a],m,.1),r=h}for(let e=0;e<o;e++)for(let r=0;r<a;r++){let i=l(r,e),f=s[i],p=n.x0+r*dy,m=n.y0+e*dy,h=c[i];f===2&&d(p,p+dy,m,m+dy,h,h,n.paint(r,e,h,!0),.4);for(let[i,d]of[[1,0],[-1,0],[0,1],[0,-1]]){let g=r+i,_=e+d,v=g<0||_<0||g>=a||_>=o?t.height(p+dy/2+i*dy,m+dy/2+d*dy):s[l(g,_)]===1?c[l(g,_)]-.2:c[l(g,_)];if(v>h-.05)continue;let y=(e,t,r)=>{let a=+(i>0||d>0),o=i?[[p+a*dy,m],[p+a*dy,m+dy]]:[[p+dy,m+a*dy],[p,m+a*dy]];(i<0||d<0)&&o.reverse();let s=f===1&&t===h?e=>n.slope(e[1]):()=>t;u([[...o[0],e],[...o[1],e],[...o[1],s(o[1])],[...o[0],s(o[0])]],[i,d,0],r,.4)};if(f===1){y(v,h,`soil`);continue}let b=h;for(;b>v+.01;){let t=n.paint(r,e,b-.2,!1),i=b-.4;for(;i>v+.01&&n.paint(r,e,i-.2,!1)===t;)i-=.4;i=Math.max(v,i),y(i,b,t),b=i}}}let f=new es;for(let[e,t,n]of[[`position`,r.p,3],[`normal`,r.n,3],[`uv`,r.u,2],[`_cell`,r.c,3]])f.setAttribute(e,new po(t,n));f.setIndex(r.i);let p=new oc(f,this.models.mat);return p.receiveShadow=p.castShadow=!0,p.matrixAutoUpdate=!1,e.add(p),p})}#i(e){let{land:t,models:n}=this,r=this.swing=t.bridges.find(e=>e.wood),i=(t,i)=>{let a=new bi;a.add(new oc(n.geo(t),n.mat));for(let[e,r]of[[`left`,1],[`right`,-1]]){let i=new oc(n.geo(t+`_ropes-`+e),n.mat);i.position.set(0,2,-3.7*r),a.add(i)}for(let e of a.children)e.castShadow=i,e.receiveShadow=!0;return a.position.set((r.x0+r.x1)/2,r.h,-r.y),e.add(a),a};if(r.x1-r.x0!==16)throw Error(`The rope bridge is 16 m long, its gorge `+(r.x1-r.x0));this.hanging=[i(`hanging-bridge`,!0),i(`hanging-bridge_far`,!1)],this.#a(e)}#a(e){let{land:{castle:t},models:n}=this,r=new Cn,i=new U,a=[];for(let[e,t,r,i]of this.land.items)if(/^elf-(castle_|tower)/.test(e))for(let o of Object.keys(n.nodes))o.startsWith(e+`_`)&&!/_far/.test(o)&&a.push([o,t,r,i,n.nodes[o].position.toArray()]);let o=a.map(([e])=>n.geo(e)),s=new ru(a.length,o.reduce((e,t)=>e+t.attributes.position.count,0),o.reduce((e,t)=>e+t.index.count,0),n.mat),c=new K(0,0,0);this.loose={mesh:s,x:t.yard.x,y:t.yard.y,swing:0,list:a.map(([e,n,a,l,u],d)=>{let f=s.addInstance(s.addGeometry(o[d]));return s.setColorAt(f,c),r.setFromAxisAngle(x4,l),i.fromArray(u).applyQuaternion(r),{id:f,kind:/(flag|swing|basket)/.exec(e)?.[1]??`lantern`,at:new U(n+i.x,t.h+i.y,-a+i.z),turn:r.clone(),seed:d*1.7}})},Object.assign(s,{castShadow:!0,receiveShadow:!0,frustumCulled:!1,sortObjects:!1}),e.add(s)}#o(){let{loose:e,time:t,stage:{camera:{position:n},level:r}}=this;if(e.mesh.visible=Math.hypot(e.x-n.x,e.y+n.z)<66*r.near,e.mesh.visible)for(let{id:n,kind:r,at:i,turn:a,seed:o}of e.list){let s=r===`flag`?[0,Math.sin(t*.5+o*.2)*.5+Math.sin(t*2.3+o)*.16,0]:r===`swing`?[e.swing,0,0]:r===`basket`?[Math.sin(t*.9+o)*.025,0,Math.sin(t*.7+o)*.03]:[Math.sin(t*1.7+o)*.07,0,Math.sin(t*1.3+o)*.06];e.mesh.setMatrixAt(n,b4.compose(i,C4.setFromEuler(S4.set(...s)).premultiply(a),T4.setScalar(1)))}}#s(e){let{land:t,models:n}=this,r=e=>{let t=new oc(n.geo(e),n.mat);return t.name=e,t.position.copy(n.nodes[e].position),t.receiveShadow=!0,t.castShadow=!/_far/.test(e),t},{roots:i,wreck:a}=t,o=(t,n,r,i,a)=>(t.position.set(n,i,-r),t.rotation.y=a,t.visible=!1,e.add(t),t),s=e=>{let t=new bi,n=r(`kings-coach`+e),i=r(`kings-coach${e}_wheel_fl`);for(let t of e?[`shaft`]:[`door`,`shaft`,`wheel_fr`,`wheel_rl`,`wheel_rr`])n.add(r(`kings-coach${e}_${t}`));return t.add(n,i),t.userData={body:n,loose:i,axle:i.position.clone(),shaft:n.children.find(e=>e.name.endsWith(`shaft`))},o(t,a.coach.x,a.coach.y,a.h,a.coach.turn)};this.things={root:o(r(`old-roots_root`),i.x,i.y,i.h,i.turn),cutRoot:o(r(`old-roots_cut`),i.x,i.y,i.h,i.turn),coach:s(``),coachFar:s(`_far`)};for(let[e,t]of[[`tree`,`whole`],[`treeFar`,`whole_far`],[`cut`,`cut`],[`cutFar`,`cut_far`],[`chips`,`chips`]])this.things[e]=o(r(`fallen-tree_`+t),a.x,a.y,a.h,0);for(let e of[this.things.coach,this.things.coachFar])this.pose(e,+!!a.coach.lying)}pose(e,t,n=+!t){let{body:r,loose:i,axle:a,shaft:o}=e.userData,s=-t*Math.PI/2,c=Math.cos(s),l=Math.sin(s);if(r.rotation.x=s,r.position.set(0,-l,-1+c),o.rotation.y=-.19*t,i.rotation.order=`YXZ`,n<=0)i.position.set(-3.4,.05,1.6),i.rotation.set(-Math.PI/2,0,0);else if(n>=1)i.position.copy(a),i.rotation.set(0,0,0);else if(n<.12){let e=n/.12;i.position.set(-3.4,.05+.5*e,1.6),i.rotation.set(-Math.PI/2*(1-e),0,0)}else if(n<.9){let e=(n-.12)/.78,t=y4.getPointAt(e,w4),r=y4.getTangentAt(e,T4);i.position.set(t.x,.55,t.z),i.rotation.set(0,Math.atan2(-r.z,r.x),-e*y4.getLength()/.55)}else{let e=(n-.9)/.1,t=y4.getPointAt(1,w4);i.position.set(t.x,.55+Math.sin(e*Math.PI)*.35,t.z+(a.z-t.z)*e),i.rotation.set(0,Math.PI,0)}}#c(){let{things:e,land:{roots:t,wreck:n},stage:{level:r,camera:{position:i}}}=this,a=e=>Math.hypot(e.x-i.x,e.y+i.z),o=a(t),s=a(n),c=(e,t,n)=>e>=t*(t?r.near:1)&&e<(n<1e3?n*r.near:r.see);e.root.visible=!t.free&&c(o,0,46),e.cutRoot.visible=t.free&&c(o,0,46),e.tree.visible=n.closed&&c(s,0,48),e.treeFar.visible=n.closed&&c(s,48,1e9),e.cut.visible=!n.closed&&c(s,0,48),e.cutFar.visible=!n.closed&&c(s,48,1e9),e.chips.visible=!n.closed&&c(s,0,40),e.coach.visible=c(s,0,48),e.coachFar.visible=c(s,48,1e9)}#l(e,t){let n=this.swing,r=this.hanging[0].position,i=Math.hypot(r.x-t.x,n.y-t.y),a=Math.abs(t.y-n.y)<4&&t.x>n.x0-1&&t.x<n.x1+1;this.hanging[0].visible=i<44,this.hanging[1].visible=i>=44&&i<this.stage.level.see,this.shake=(this.shake??0)+((a?Math.min(1,t.v/6):0)-(this.shake??0))*Math.min(1,e*2),this.rope=(this.rope??0)+e*(1.1+this.shake*2.2);let o=.006+this.shake*.018;i<44&&[1,2].forEach(e=>{this.hanging[0].children[e].rotation.x=Math.sin(this.rope+e*1.7)*o}),this.#o()}#u(e){let{land:t}=this,n=this.#t();for(let e=-40;e<40;e++)for(let r=-40;r<40;r++){let i=t.block(r,e);if(!i.wet)continue;let a=r;for(;t.block(a+1,e).wet&&t.block(a+1,e).h===i.h&&a<40;)a++;n.quad(r*8,e*8,[[r*8,e*8,i.h-6],[(a+1)*8,e*8,i.h-6],[(a+1)*8,e*8+8,i.h-6],[r*8,e*8+8,i.h-6]],[0,0,1],`water`,.4),r=a}{let e=t.exit,r=e.water-.9;for(let t=e.from;t<320;t+=40)n.quad(t+20,e.y+16,[[t,e.y,r],[t+40,e.y,r],[t+40,e.far,r],[t,e.far,r]],[0,0,1],`water`,.4)}n.add(e);let r=new Td({color:`#DDECF2`,emissive:`#5E7C88`}),i=new nd(1,1,1);this.drift=new il(i,new Td({color:`#86B9D2`}),260),this.fall=new il(i,r,400);for(let t of[this.drift,this.fall])t.frustumCulled=!1,e.add(t);this.bits=Array.from({length:260},()=>({y:E4(-300,300),side:E4(-.75,.75),long:E4(.3,1.2),wide:E4(.2,.7)})),this.drops=t.falls.flatMap(e=>{let t=(e.x0+e.x1)/2,n=[];for(let[r,i,a,o,s]of s2[e.kind]){let c=i-r;for(let l=0;l<Math.round(c*(o-s)*.45);l++){let c=E4(.12,.3);n.push({f:e,x:t+E4(r+c/2,i-c/2),y:e.y+a-.07,top:e.z0+Math.min(o,6.5),low:e.z0+s,t:Math.random(),w:c,long:E4(.5,1.5)})}for(let o=0;o<Math.round(c*5);o++)n.push({f:e,x:t+E4(r-.3,i+.3),y:e.y+a-E4(.1,s?.5:1.5),low:e.z0+s,t:Math.random(),w:E4(.3,.8),foot:!0})}return n})}#d(e){let t=new Td({emissive:`#6E6E76`}),n=[`#FFFFFF`,`#FFFFFF`,`#FFFFFF`,`#CFE2F8`,`#B9D6F5`,`#DCEBFA`,`#9DC3E8`],r=new K,{line:i}=this.land.magic;this.light=new il(new nd(1,1,1),t,150),this.light.frustumCulled=!1,e.add(this.light),this.lights=Array.from({length:150},(e,t)=>{this.light.setColorAt(t,r.set(n[t%n.length]));let a=t<96?`stream`:t<122?`pool`:`fall`;return{kind:a,t:a===`stream`?E4(0,i.length-2):Math.random(),side:E4(-.65,.65),long:E4(.3,.9),r:E4(.5,2),v:E4(.8,1.2)}})}#f(e,t,n){let{magic:r}=this.land,i=Math.hypot(r.x+30-t,r.y-n)<95;if(this.light.visible=i,!i)return;let{line:a,h:o,fall:s}=r;this.lights.forEach((t,n)=>{if(t.kind===`stream`){t.t+=e*1.6*t.v,t.t>a.length-3&&(t.t=0);let n=Math.floor(t.t),[r,i,s]=a[n],[c,l]=a[n+1],u=t.t-n,d=r+(c-r)*u-Math.sin(s)*t.side,f=i+(l-i)*u+Math.cos(s)*t.side;b4.compose(w4.set(d,o-.075,-f),C4.setFromAxisAngle(x4,s),T4.set(t.long,.02,.1))}else if(t.kind===`pool`){t.t+=e*.09*t.v;let n=t.t*Math.PI*2,i=t.r;b4.compose(w4.set(r.x+Math.cos(n)*i,o+.075,-(r.y+Math.sin(n)*i)),C4.setFromAxisAngle(x4,n+Math.PI/2),T4.set(t.long*.6,.02,.1))}else{t.t=(t.t+e*.75*t.v)%1;let n=-6*(.35*t.t+.65*t.t*t.t);b4.compose(w4.set(s.x,o+n,-(s.y+t.side*.75)),C4.identity(),T4.set(.1,t.long,.1))}this.light.setMatrixAt(n,b4)}),this.light.instanceMatrix.needsUpdate=!0}#p(e,t,n){let{land:r}=this,i=0;for(let t of this.bits){if(t.y-=e*2.4,t.y<-300&&(t.y=300),Math.abs(t.y-n)>95)continue;let a=r.river.y(t.y),o=a+t.side*7;r.blockAt(o,t.y).wet&&r.blockAt(o+Math.sign(t.side)*2.4,t.y).wet||(o=a);let s=r.blockAt(o,t.y);s.wet&&!r.falls.some(e=>t.y>e.y-4.5&&t.y<e.y+2)&&this.drift.setMatrixAt(i++,b4.compose(w4.set(o,s.h-5.93,-t.y),C4.identity(),T4.set(t.wide,.02,t.long)))}this.drift.count=i,this.drift.visible=i>0,this.drift.instanceMatrix.needsUpdate=i>0,i=0;for(let r of this.drops){let{f:a}=r;if(Math.hypot((a.x0+a.x1)/2-t,a.y-n)>125)continue;r.t+=e*(r.foot?.9:7/(r.top-r.low+2)),r.t>1&&--r.t;let o=r.t,s=Math.sin(o*Math.PI);if(r.foot)this.fall.setMatrixAt(i++,b4.compose(w4.set(r.x,r.low+.08+s*.35,-r.y),C4.identity(),T4.set(r.w*s,r.w*s*.55,r.w*s)));else{let e=r.top-(r.top-r.low)*(.35*o+.65*o*o),t=Math.min(r.top,e+r.long/2),n=Math.max(r.low,e-r.long/2);t>n&&this.fall.setMatrixAt(i++,b4.compose(w4.set(r.x,(t+n)/2,-r.y),C4.identity(),T4.set(r.w,t-n,.14)))}}this.fall.count=i,this.fall.visible=i>0,this.fall.instanceMatrix.needsUpdate=i>0}#m(e){let t=new xd({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{near:{value:0}},vertexShader:`varying vec2 at; varying float far; void main() { at = uv; vec4 p = modelViewMatrix * vec4(position, 1.); far = -p.z; gl_Position = projectionMatrix * p; }`,fragmentShader:`varying vec2 at; varying float far; void main() { float a = smoothstep(0., .3, at.x) * smoothstep(1., .7, at.x) * smoothstep(0., .3, at.y) * smoothstep(1., .45, at.y); gl_FragColor = vec4(1., .93, .70, a * .1 * smoothstep(5., 16., far) * smoothstep(75., 45., far)); }`}),{land:n}=this,r=new U(0,1,0).cross(d4).normalize(),i=d4.clone().cross(r);this.beams=v4.map(a=>{let o=n.data.places[a],s=new es,c=[],l=[],u=[];for(let e=0;e<4;e++){let t=new U(o.x+[-5,2,7,-1][e],n.height(o.x,o.y)-.5,-(o.y+[3,6,-2,-6][e])),a=[1.5,2.4,1.2,1.9][e];for(let e of[r,i]){let n=c.length/3;for(let[n,r]of[[-1,0],[1,0],[1,1],[-1,1]]){let i=t.clone().addScaledVector(e,n*a).addScaledVector(d4,r*30);c.push(i.x,i.y,i.z),l.push((n+1)/2,r)}u.push(n,n+1,n+2,n,n+2,n+3)}}s.setAttribute(`position`,new po(c,3)),s.setAttribute(`uv`,new po(l,2)),s.setIndex(u);let d=new oc(s,t);return d.renderOrder=5,e.add(d),{m:d,x:o.x,y:o.y}})}#h(e){let{models:t}=this,n=(e,n,r,i,a,o)=>{let s=new oc(t.geo(e),o);return s.position.set(Math.sin(n)*r,a,-Math.cos(n)*r),s.rotation.y=-n,s.scale.setScalar(i),s};for(let r=0;r<22;r++){let i=r/22*Math.PI*2,a=i<1.9||i>4.4,o=n(a?[`mountain_peak-a`,`mountain_ridge`,`mountain_peak-b`][r%3]:`mountain_ridge`,i,450+r*37%50,a?4.2+r*7%5*.2:3.4,a?2:-12,t.slope);o.matrixAutoUpdate=!1,o.updateMatrix(),e.add(o)}this.sky=new bi,[`cloud_large`,`cloud_medium`,`cloud_small`,`cloud_large`,`cloud_small`,`cloud_medium`,`cloud_large`,`cloud_small`].forEach((e,r)=>this.sky.add(n(e,r*.79+r%3*.1,420,3.2,130+r*31%46,t.back))),e.add(this.sky)}update(e,t,n){for(let[e,n]of this.land.ravines.entries())this.lands[e].castShadow=Math.hypot(Math.max(n.x0-t.x,t.x-n.x1,0),Math.max(n.y0-t.y,t.y-n.y1,0))<42;let{stage:r,land:i}=this,a=r.camera.position;this.time+=e,this.sky.rotation.y=this.time*.0012,this.#p(e,t.x,t.y),this.#l(e,t),this.#f(e,t.x,t.y),this.#c();let o=i.height(t.x,t.y);for(let e of this.beams)e.m.visible=Math.hypot(e.x-t.x,e.y-t.y)<80;if(r.light(t.x-Math.sin(n)*18,-t.y-Math.cos(n)*18,!1,o),r.resized||Math.hypot(a.x-this.placed[0],a.z-this.placed[1])>.7||Math.abs(n-this.placed[2])>.05){let e=this.blind?null:this.sight.from(a.x,-a.z,o);this.copies.place(a.x,a.z,n,6.2,e);for(let[t,n]of this.land.ravines.entries()){let i=Math.hypot(Math.max(n.x0-a.x,a.x-n.x1,0),Math.max(n.y0+a.z,-a.z-n.y1,0)),o=n.top??=Math.max(...n.h),s=i<r.level.see+6;if(s&&e&&i>24){s=!1;for(let t=n.x0+1;t<n.x1+15&&!s;t+=16)for(let r=n.y0+1;r<n.y1+15&&!s;r+=16)s=e(Math.min(t,n.x1-1),Math.min(r,n.y1-1))<o}this.lands[t].visible=s}this.placed=[a.x,a.z,n],r.resized=!1}}},t3=class{constructor(e,t){this.scene=t.scene,this.clips=t.animations,this.group=new bi,this.mixer=new Cm(t.scene),this.actions={},this.now=null,this.bones={},t.scene.traverse(e=>{e.isSkinnedMesh&&(e.frustumCulled=!1,e.castShadow=e.receiveShadow=!0)}),this.group.add(t.scene),e.add(this.group)}bone(e){return this.bones[e]??=this.scene.getObjectByName(e)}play(e,t=.2,{once:n=!1,from:r=0,speed:i=1}={}){if(this.now===e){this.actions[e].timeScale=i;return}let a=this.actions[e]??=this.mixer.clipAction(this.clips.find(t=>t.name===e));a.reset().setEffectiveWeight(1).play(),a.time=r,a.timeScale=i,a.setLoop(n?F:dt,n?1:1/0),a.clampWhenFinished=n,this.now&&t?this.actions[this.now].crossFadeTo(a,t,!1):this.now&&this.actions[this.now].stop(),this.now=e}},n3=(e,t)=>e+Math.random()*(t-e),r3=new G,i3=new Cn,a3=new U,o3=new U(0,1,0),s3=class{constructor(e,t,n,r){let i=t.geo(n).clone();i.setAttribute(`inst`,new Cc(new Float32Array(r*2),2)),this.mesh=new il(i,t.mat,r),this.mesh.frustumCulled=!1,e.add(this.mesh),this.next=0,this.puffs=Array.from({length:r},()=>({t:9,life:1,p:new U,up:0,size:1,turn:0}))}puff(e,t,n,r=1,i=.8,a=n3(.3,.8)){let o=this.puffs[this.next=(this.next+1)%this.puffs.length];o.t=0,o.life=i,o.p.set(e,t,n),o.size=r,o.up=a,o.turn=Math.floor(Math.random()*4)*Math.PI/2}update(e){let t=0;for(let n of this.puffs){if(n.t>=n.life)continue;n.t+=e,n.p.y+=n.up*e;let r=Math.min(1,.3+n.t/.15)*Math.min(1,(n.life-n.t)/(n.life*.6))*n.size;r>0&&this.mesh.setMatrixAt(t++,r3.compose(n.p,i3.setFromAxisAngle(o3,n.turn),a3.setScalar(r)))}this.mesh.count=t,this.mesh.visible=t>0,this.mesh.instanceMatrix.needsUpdate=!0}clear(){for(let e of this.puffs)e.t=9}},c3=class{constructor(e,t,n,r){this.root=t,this.floor=n,this.stay=r,this.t=-1,t.visible=!1,e.add(t),this.list=t.children.map(e=>({o:e,home:e.position.clone(),v:new U,spin:new U}))}start(e,t,n=0){this.root.position.copy(e),this.root.rotation.y=n,this.root.visible=!0,this.t=0;for(let e of this.list)e.o.position.copy(e.home),e.o.rotation.set(0,0,0),e.o.scale.setScalar(1),t(e),e.spin.set(n3(-7,7),n3(-3,3),n3(-4,4))}stop(){this.t=-1,this.root.visible=!1}update(e){if(this.t<0)return;this.t+=e;let t=this.root.position.y,n=this.stay>9;for(let r of this.list){let{o:i,v:a,spin:o}=r,s=i.rotation;if(a.y-=9*e,i.position.addScaledVector(a,e),s.x+=o.x*e,s.y+=o.y*e,s.z+=o.z*e,i.position.y+t<this.floor&&a.y<0&&(i.position.y=this.floor-t,a.set(a.x*.5,a.y<-1.2?-a.y*.3:0,a.z*.5),o.multiplyScalar(.35),a.y||o.set(0,0,0)),n&&i.position.y+t<this.floor+.02){let t=(e,t)=>(Math.round(e/Math.PI-t)+t)*Math.PI,n=Math.min(1,e*10);s.x+=(t(s.x,i.name.endsWith(`_6`)?.5:0)-s.x)*n,s.z+=(t(s.z,0)-s.z)*n}this.t>this.stay&&i.scale.setScalar(Math.max(.001,1-(this.t-this.stay)/.6))}this.t>this.stay+.8&&this.stop()}},l3=class{constructor(e,t){this.small=new s3(e,t,`puff_medium`,110),this.big=new s3(e,t,`puff_large`,60),this.smoke=new s3(e,t,`puff_small`,40),this.stars=[0,1,2].map(()=>{let n=t.mesh(`sparkle_large`,!1);return n.visible=!1,e.add(n),n}),this.gate=new c3(e,t.files[`field-gate`].scene.getObjectByName(`field-gate_pieces`),.1,60),this.rest=t.mesh(`field-gate_broken`),this.rest.visible=!1,e.add(this.rest),this.fruit=Object.fromEntries([`apple`,`orange`,`pear`].map(n=>[n,new c3(e,t.files[`fruit-burst`].scene.getObjectByName(`fruit-burst_`+n),.05,1.6)])),this.glitter=Array.from({length:14},()=>{let n=t.mesh(`sparkle_small`,!1);return n.visible=!1,e.add(n),{o:n,t:9,v:new U}})}crash(e,t,n=0,r=this.rest){r.position.set(e,0,t),r.rotation.y=n,r.visible=!0;let i=Math.sin(n),a=Math.cos(n);this.gate.start(r.position,e=>e.v.set(e.home.x*2+n3(-.5,.5),2.4+e.home.y*2+Math.random(),-n3(4.5,7)),n);for(let n=0;n<9;n++){let n=n3(-1.5,1.5);this.small.puff(e+n*a-.3*i,n3(.2,.9),t-n*i-.3*a,1.6,.9)}}splash(e,t,n=1){this.fruit[e].start(t,e=>{e.v.copy(e.home).normalize().multiplyScalar(n3(2.5,4)*n),e.v.y+=1.5*n})}sparkle(e,t=8,n=2){for(let r of this.glitter){if(t<=0)break;r.t<.7||(t--,r.t=0,r.o.position.copy(e),r.v.set(n3(-n,n),n3(.5,2.8),n3(-n,n)))}}ring(e,t,n,r,i){this.stars.forEach((a,o)=>{let s=i*r+o*2.094;a.visible=!!e,e&&(a.position.set(e.x+Math.cos(s)*n,e.y+t,e.z+Math.sin(s)*n),a.rotation.y=-s)})}update(e){for(let t of[this.small,this.big,this.smoke])t.update(e);this.gate.update(e);for(let t of Object.values(this.fruit))t.update(e);for(let t of this.glitter)t.t+=e,t.o.visible=t.t<.7,t.o.visible&&(t.v.y-=5*e,t.o.position.addScaledVector(t.v,e),t.o.scale.setScalar(1-t.t/.75),t.o.rotation.y+=e*6)}clear(){for(let e of[this.small,this.big,this.smoke])e.clear();this.gate.stop(),this.rest.visible=!1;for(let e of Object.values(this.fruit))e.stop();for(let e of this.stars)e.visible=!1}},u3={gain:[1/6,1/12,-1/9],need:[0,0,2],turn:[90,75,45],road:2.6,free:.25,arrive:10,body:.8,ram:3.5,hush:3,mend:180,grows:180,hidden:100},d3={over:1.5,ahead:11,brow:.3},f3={speed:2.1,brake:6,deep:.72,wide:2.7,edge:3.3,hush:45},p3={pounce:.9,run:3.2,dash:.5,rest:120,calm:2,near:24,far:46},m3={pick:2.2,shine:34},h3={back:5.1,up:3.35,ahead:4,look:1.25,pull:2,home:3.4,most:1,gaze:.5},g3={before:13,ring:3.5,stand:0,ride:4.5,first:1.3,every:1.25,wings:.8,up:.7,go:1.3,lift:1.2,plank:.08},_3=e=>Math.atan2(Math.sin(e),Math.cos(e)),v3=class{constructor(){this.reset()}reset(){this.yaw=null,this.speed=0,this.gaze=0}step(e,t,n=0,r=0){if(this.yaw===null)return this.yaw=t,this.speed=this.gaze=0,this.yaw;for(let i=Math.min(e,.25);i>1e-6;i-=1/60){let e=Math.min(i,1/60),a=_3(this.yaw-t),o=Math.abs(a)/h3.most,s=(h3.home+(h3.pull-h3.home)*n)*(1+.5*o*o)*(1+r),c=Math.exp(-s*e),l=(this.speed+s*a)*e;this.speed=(this.speed-s*l)*c,this.yaw=_3(t+(a+l)*c),this.gaze=_3(t-this.yaw)*h3.gaze}return this.yaw}},{clamp:y3,smoothstep:b3}=Sn,x3=(e,t)=>e+Math.random()*(t-e),S3=[`winginR`,`winginL`,`fruitbagR`,`fruitbagL`,`fruit`],C3=[`walk`,`trot`,`gallop`],w3=[2.5,5,8],T3={wait:.5,rise:2.4,back:1.2,behind:2.6,up:4.9,over:.7},E3=class{constructor(e,t,n,r){Object.assign(this,{stage:e,land:n,scenery:r}),this.horse=new t3(e.scene,t.files[`horse-rider`]),this.horse.scene.position.z=.55,this.horse.group.rotation.order=`YXZ`;for(let e of this.horse.clips)e.tracks=e.tracks.filter(e=>!S3.some(t=>e.name===t+`.scale`));this.fx=new l3(e.scene,t),this.trail=new v3,this.smokes=[[n.cabin,7.4,1]].map(([e,t,n])=>({x:e.smoke[0],y:e.smoke[1],z:e.h+t,size:n,due:0}));for(let[e,t,r]of n.castle.smoke)this.smokes.push({x:e,y:t,z:r,size:.6,due:0});e.level.shadow||(this.spot=new oc(new fd(.95,2.5).rotateX(-Math.PI/2),new hs({color:`#1C3318`,transparent:!0,opacity:.26,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8})),e.scene.add(this.spot)),this.reset()}reset(){this.trail.reset(),this.high=null,this.back=h3.back,this.lift=this.hoof=this.wow=this.brow=this.dive=this.stood=this.peek=this.up=this.cut=0,this.film=this.shot=null,this.calm=!1,this.sight=null,this.shakes=9,this.fx.clear(),this.scenery.placed[0]=1e9,this.horse.play(`stand`,0);for(let e of S3)this.horse.bone(e).scale.setScalar(.001)}on(e,t){if(e===`jump`&&this.horse.play(`jump`,.08,{once:!0,from:t.lead}),e===`land`)for(let e=0;e<6;e++)this.#e(x3(-.4,.4),x3(-.9,.9),1,.6);e===`refuse`&&!this.out&&(this.shakes=0)}get out(){let e=this.ride;return!!e&&!!this.land.lookout(e.x,e.y,e.turn)}#e(e,t,n,r){let{x:i,y:a,z:o}=this.horse.group.position,s=this.horse.group.rotation.y;this.fx.small.puff(i+Math.cos(s)*e+Math.sin(s)*t,a+.05,o-Math.sin(s)*e+Math.cos(s)*t,n,r)}update(e,t){this.ride=t;let{horse:n,land:r,stage:i,fx:a}=this,o=n.group,s=r.dip(t.x,t.y)*+(t.air<0),c=r.height(t.x,t.y);if(this.high=this.high===null||Math.abs(c-this.high)>3?c:this.high+(c-this.high)*Math.min(1,e*5),o.position.set(t.x,c+.05-s,-t.y),o.rotation.set(Math.atan(r.climb(t.x,t.y,t.turn)),t.turn,t.air<0?y3(t.spin*t.v*.012,-.09,.09):0),t.air<0){let r=t.v<.4?Math.abs(t.spin)>.4?0:-1:t.v<3.6?0:t.v<6.4?1:2;r<0?n.play(`stand`,.25):n.play(C3[r],.2,{speed:t.v<.4?.8:y3(t.v/w3[r],.7,1.3)}),this.hoof+=e*(r===2?9:r===1?3:0),this.hoof>1&&(this.hoof=0,this.#e(x3(-.3,.3),x3(.7,1.2),r===2?.7:.45,.5))}n.mixer.update(e),this.shakes<1.1&&(this.shakes+=e,n.bone(`neck`).rotateZ(Math.sin(this.shakes*17)*.3*(1-this.shakes/1.1))),this.spot&&(this.spot.position.set(t.x+.12,c+.12,-t.y),this.spot.rotation.set(o.rotation.x,t.turn,0,`YXZ`));let l=i.camera,u=this.trail.step(e,t.turn,Math.min(1,Math.abs(t.spin)/.6),1-this.back/h3.back),d=Math.sin(u),f=Math.cos(u),p=h3.back;for(let e=.8;e<=h3.back;e+=.3)if(r.closed(t.x+d*e,t.y-f*e,.4,c)){p=Math.max(1.5,e-.3);break}this.back+=(p-this.back)*Math.min(1,e*(p<this.back?14:2.5)),this.lift+=((h3.back-this.back)*.55-this.lift)*Math.min(1,e*8);let m=(e,n,r,i,a)=>{let o=e.x-t.x,s=e.y-t.y,c=Math.hypot(o,s);return b3((-o*Math.sin(t.turn)+s*Math.cos(t.turn))/(c||1),n,r)*b3(-c,-34,-24)*b3(c,i,a)},h=r.castle,g=Math.abs(c-h.h)<1,_=!this.calm&&g&&!h.inside(t.x,t.y)?m(h.tower,.78,.94,10,16):0,v=t.v<3&&!this.calm?Math.max(m(r.king,.72,.92,7,10),_*.75,g?h.inside(t.x,t.y)?m(h.balcony,.75,.95,3,6)*.35:m(h.keep,.85,.96,12,20)*.6:0):0;this.wow+=(v-this.wow)*Math.min(1,e*1.6);let y=r.arch,b=y.x-t.x,x=y.y-t.y,S=Math.hypot(b,x),C=(-b*Math.sin(t.turn)+x*Math.cos(t.turn))/(S||1);this.up+=((Math.abs(c-y.h)<1?b3(C,.8,.95)*b3(-S,-28,-18)*b3(S,3.5,7):_*.6)-this.up)*Math.min(1,e*1.8),l.position.set(t.x+d*(this.back+this.wow*1.5),this.high+h3.up+this.lift-this.wow*1.9,-t.y+f*(this.back+this.wow*1.5));let w=r.height(l.position.x,-l.position.z);w<c+2.5&&(l.position.y=Math.max(l.position.y,w+d3.over-this.wow*.6));let T=u+this.trail.gaze,E=[t.x-Math.sin(T)*h3.ahead,0,-t.y-Math.cos(T)*h3.ahead],D=r.climb(t.x,t.y,t.turn)*d3.ahead;this.brow+=(y3(D,-3,3)*d3.brow-this.brow)*Math.min(1,e*3),E[1]=this.high+h3.look+this.brow+this.wow*5.2+this.up*2.3;let O=t.v<.5&&t.air<0?r.lookout(t.x,t.y,t.turn):null;if(this.stood=O?this.stood+e:0,O){let t=[O.x,O.z,-O.y];this.sight=this.sight&&this.peek>.02?this.sight.map((n,r)=>n+(t[r]-n)*Math.min(1,e*2)):t}let ee=this.stood>T3.wait?O.much:0;if(this.peek+=y3(ee-this.peek,-e/T3.back,e/T3.rise),this.peek>0){let e=b3(this.peek,0,1),n=l.position,r=t.x+d*T3.behind,i=-t.y+f*T3.behind;n.set(n.x+(r-n.x)*e,n.y+(this.high+T3.up-n.y)*e+Math.sin(e*Math.PI)*T3.over,n.z+(i-n.z)*e);for(let t=0;t<3;t++)E[t]+=(this.sight[t]-E[t])*e}let k=this.film;if(this.cut=y3(this.cut+(k?e/1.3:-e/1.1),0,1),k&&(this.shot=k),this.cut>0&&this.shot){let e=b3(this.cut,0,1);l.position.lerp(this.shot.eye,e),this.shot.at.toArray().forEach((t,n)=>{E[n]+=(t-E[n])*e})}let[A,j,te]=E;l.lookAt(A,j,te);for(let n of this.smokes)Math.hypot(n.x-t.x,n.y-t.y)<80&&(n.due-=e)<0&&(n.due=x3(.5,.9),a.smoke.puff(n.x,n.z,-n.y,x3(1.2,2)*n.size,2.6,.9));a.update(e),this.scenery.update(e,t,Math.atan2(l.position.x-A,l.position.z-te))}},e6={new:[`.oooooo.`,`.o####o.`,`.o####o.`,`.o####o.`,`.o####o.`,`.oo##oo.`,`..o##o..`,`.oooooo.`,`.oo##oo.`,`..o##o..`,`..oooo..`],paw:[`...oooooooo...`,`..oo##oo##oo..`,`oooo##oo##oooo`,`o##o##oo##o##o`,`o##oooooooo##o`,`o##oo####oo##o`,`oooo######oooo`,`..o########o..`,`..o########o..`,`..oo######oo..`,`...oooooooo...`],bell:[`....oooo....`,`...oo##oo...`,`..oo#oo#oo..`,`..o######o..`,`.oo######oo.`,`.o########o.`,`.o########o.`,`oo########oo`,`o##########o`,`oooooooooooo`,`....o##o....`,`....oooo....`],shoe:[`..oooooooo..`,`.oo######oo.`,`oo########oo`,`o####oo####o`,`o###oooo###o`,`o#o#o..o#o#o`,`o###o..o###o`,`o#o#o..o#o#o`,`o###oooo###o`,`oo###oo###oo`,`.oooo..oooo.`],wheel:[`....ooooo....`,`..oo#####oo..`,`.oo##o#o##oo.`,`.o##oo#oo##o.`,`o##o#o#o#o##o`,`o#ooo###ooo#o`,`o###########o`,`o#ooo###ooo#o`,`o##o#o#o#o##o`,`.o##oo#oo##o.`,`.oo##o#o##oo.`,`..oo#####oo..`,`....ooooo....`],leaf:[`.....oooooo`,`...ooo####o`,`..oo##oo##o`,`.oo##oo###o`,`.o##oo####o`,`.o#oo####oo`,`.ooo####oo.`,`..o####oo..`,`.oo#oooo...`,`oo#oo......`,`o#oo.......`,`ooo........`],horn:[`....ooo....`,`....o#o....`,`...oo#oo...`,`...o#ooo...`,`...oo##o...`,`..oo###oo..`,`..o##oooo..`,`..ooo###o..`,`.oo#####oo.`,`.o###ooooo.`,`.oooo####o.`,`.ooooooooo.`],tick:[`.........ooo.`,`........oo#oo`,`.......oo##o.`,`ooo...oo##oo.`,`o#oo.oo##oo..`,`oo#ooo##oo...`,`.oo####oo....`,`..oo##oo.....`,`...oooo......`],done:[`...ooooo...`,`..o#####o..`,`.o#######o.`,`o######oo#o`,`o#####ooo#o`,`o#oo#ooo##o`,`o#ooooo###o`,`o##ooo####o`,`.o##o####o.`,`..o#####o..`,`...ooooo...`],arrow:[`..ooooo..`,`..o###o..`,`..o###o..`,`..o###o..`,`ooo###ooo`,`o#######o`,`oo#####oo`,`.oo###oo.`,`..oo#oo..`,`...ooo...`]},t6=(e,t,n=``)=>{let r=e6[e];return`<svg class="sign" viewBox="0 0 ${r[0].length} ${r.length}" ${n} shape-rendering="crispEdges">${r.flatMap((e,n)=>[...e].map((e,r)=>e===`.`?``:`<rect x="${r}" y="${n}" width="1.02" height="1.02" fill="${e===`#`?t:`#fff`}"/>`)).join(``)}</svg>`},n6={k:`#4A2F1C`,b:`#8A5531`,o:`#C98A4B`,y:`#F2C230`,w:`#FFF6E0`,p:`#EAD3A0`,g:`#6FAE3F`,u:`#3F93E0`,r:`#E23B2E`},r6={map:[`kkkk....kkkk`,`kggpkkkkgggk`,`kgggpwwkgggk`,`kgyggwwkggyk`,`kggyguukgygk`,`kgggyuukyggk`,`kwggguukgggk`,`kwwgguukggwk`,`kpwwguukgwwk`,`kppwwuukwrwk`,`kkkkwwwkkkkk`,`...kkkkk....`],bag:[`....kkkk....`,`...kb..bk...`,`..kb....bk..`,`.kkkkkkkkkk.`,`kbooooooooBk`,`kbooooooooBk`,`kbbbbbbbbbBk`,`kkkkbyybkkkk`,`kbooyyyyooBk`,`kboooyyoooBk`,`kbbbbbbbbbBk`,`.kkkkkkkkkk.`].map(e=>e.replace(/B/g,`b`)),quests:[`.kkkkkkkkkk.`,`kwwwwwwwwwpk`,`kpwwwwwwwwpk`,`.kwrrwwwwwk.`,`.kwrrwwwwwk.`,`.kwwwwwwwwk.`,`.kwrrwbbbwk.`,`.kwwwwwwwwk.`,`.kwrrwbbwwk.`,`.kwwwwwwwwkk`,`kpppppppppwk`,`.kkkkkkkkkk.`]},i6=e=>`<svg class="icon" viewBox="0 0 12 12" shape-rendering="crispEdges">${r6[e].flatMap((e,t)=>[...e].map((e,n)=>e===`.`?``:`<rect x="${n}" y="${t}" width="1.02" height="1.02" fill="${n6[e]}"/>`)).join(``)}</svg>`,a6=e=>document.getElementById(e),o6=2,s6=300,c6=[`#5F8F45`,`#7DAA55`,`#A3C673`,`#8B93A6`],l6=`#3F93E0`,u6=c6.map(e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16))),d6=`#E39A5C`,f6=`#D9D3C4`,p6=class{constructor(e){let t=s6*2/o6,n=this.picture=document.createElement(`canvas`),r=n.getContext(`2d`);n.width=n.height=t,this.canvas=a6(`land`),this.news=e.data.quests.filter(e=>!e.soon).map(t=>{let n=document.createElement(`i`),r=e.spots[t.asks];return n.className=`new`,n.innerHTML=t6(`new`,t.colour),a6(`marks`).append(n),{id:t.id,x:r.x,y:r.y,o:n}}),this.land=e,this.wreck=e.wreck;let i=new Float32Array(t*t);for(let n=0;n<t;n++)for(let r=0;r<t;r++){let a=e.blockAt((n+.5)*o6-s6,s6-(r+.5)*o6);i[r*t+n]=a.wet?NaN:Math.max(0,Math.min(2,a.n))}for(let[e,n]of[[1,0],[0,1],[1,0],[0,1]]){let r=new Float32Array(t*t);for(let a=0;a<t;a++)for(let o=0;o<t;o++){let s=0,c=0;for(let r=-3;r<=3;r++){let l=a+e*r,u=o+n*r,d=l<0||u<0||l>=t||u>=t?NaN:i[u*t+l];d===d&&(s+=d,c++)}r[o*t+a]=c?s/c:NaN}i=r}let a=e=>{let t=Math.min(1,Math.floor(e||0)),n=(e||0)-t;return`rgb(${u6[t].map((e,r)=>Math.round(e+(u6[t+1][r]-e)*n))})`};for(let n=0;n<t;n++)for(let o=0;o<t;o++){let s=(n+.5)*o6-s6,c=s6-(o+.5)*o6,l=e.cellAt(s,c),u=e.near(s,c),d=Math.max(Math.abs(s),Math.abs(c))>e.half;r.fillStyle=l.kind===`water`?l6:u.d<(e.points[u.i]?.trail?1.5:3)?l.kind===`bridge`?f6:d6:d?c6[3]:a(i[o*t+n]),r.fillRect(n,o,1,1)}for(let t of e.giants)r.beginPath(),r.arc((t.x+s6)/o6,(s6-t.y)/o6,t===e.king?4:2.4,0,7),r.fillStyle=`#2F5A3C`,r.fill()}update(e,t){let n=a6(`map`).clientWidth,r=Math.min(2,devicePixelRatio),{canvas:i}=this;if(!n)return;i.width!==Math.round(n*r)&&(i.width=i.height=Math.round(n*r));let a=i.getContext(`2d`),o=i.width/170,s=i.width/2;a.setTransform(1,0,0,1,0,0),a.fillStyle=c6[3],a.fillRect(0,0,i.width,i.width),a.imageSmoothingEnabled=!1,a.translate(s,s),a.rotate(e.turn),a.scale(o*o6,o*o6),a.drawImage(this.picture,-(e.x+s6)/o6,-(s6-e.y)/o6);let c=this.wreck;if(c.closed){let t=(c.x-e.x)/o6,n=(e.y-c.y)/o6;a.fillStyle=`#6B3F22`,a.fillRect(t-4.5,n-1.2,9,2.4)}for(let n of t.followers.list)a.beginPath(),a.arc((n.x-e.x)/o6,-(n.y-e.y)/o6,3,0,7),a.fillStyle=`#8A5531`,a.fill(),a.lineWidth=1.2,a.strokeStyle=`#fff`,a.stroke();let l=Math.cos(e.turn),u=Math.sin(e.turn),d=n/170,f=(t,n)=>{let r=t-e.x,i=n-e.y;return[r*l+i*u,-r*u+i*l]},{to:p}=t;for(let e of this.news){let[r,i]=f(e.x,e.y),a=t.quest(e.id).state===`new`&&p.quest?.id!==e.id&&Math.hypot(r,i)<85*1.15;e.o.style.display=a?``:`none`,a&&(e.o.style.transform=`translate(${n/2+r*d}px,${n/2-i*d}px)`)}let m=85*.84,[h,g]=f(...this.ahead(e,m)??e.to),_=Math.hypot(h,g);_>m&&(h*=m/_,g*=m/_),a6(`edge`).style.transform=`translate(${h*d}px,${-g*d}px)`;let v=p.kind===`new`?`new`:p.kind===`quest`?p.quest.sign:``,y=v+p.quest?.id+p.kind;a6(`edge`).style.visibility=p.kind===`none`?`hidden`:``,y!==this.key&&(this.key=y,a6(`edge`).className=v?`sign`:`place`,a6(`edge`).innerHTML=v?t6(v,p.quest.colour):``)}ahead(e,t){let{points:n}=this.land,r=e.toWays;if(!r||Math.hypot(e.to[0]-e.x,e.to[1]-e.y)<t)return null;let{i,d:a}=this.land.near(e.x,e.y);if(i<0||a>16)return null;for(let a=0;a<400;a++){let a=n[i].next.reduce((e,t)=>r[t]<r[e]?t:e,i);if(a===i)return null;if(i=a,Math.hypot(n[i].x-e.x,n[i].y-e.y)>t)return[n[i].x,n[i].y]}return null}},m6=1.8,h6=1.7,g6=5,_6=e=>Math.atan2(Math.sin(e),Math.cos(e)),v6=class{constructor(e,t,n,r=()=>{}){Object.assign(this,{land:n,tell:r,see:e.level.see,due:4});let{roots:i,deer:a}=n,[o,s]=i.at(0,-1.6),c=this.fawn=new t3(e.scene,t.files.fawn);c.group.position.set(o,i.h+.1,-s),c.group.rotation.y=i.turn+Math.PI/2,c.x=o,c.y=s,c.play(`stuck`,0);let[l,u]=a.bushes[0].stand,d=this.mother=new t3(e.scene,t.files[`deer-mother`]);Object.assign(d,{x:l,y:u,turn:a.bushes[0].turn,at:0,wait:4}),d.play(`look`,0)}update(e,t,n){n&&this.#e(e,n);let r=e=>Math.hypot(e.x-t.x,e.y-t.y);{let n=this.fawn,i=r(n);n.group.visible=i<46,this.free?n.mixer.update(e):i<46&&(this.due-=e,this.due<0&&i<16&&(this.due=9+Math.random()*7,n.play(`sneeze`,.1,{once:!0}),this.ends=1.75,this.tell(`fawn-sneeze`,{near:Math.max(0,1-i/20),side:((e,n)=>((e.x-t.x)*Math.cos(t.turn)+(e.y-t.y)*Math.sin(t.turn))/Math.max(n,4))(n,i)})),this.ends>0&&(this.ends-=e)<=0&&n.play(`stuck`,.1),n.mixer.update(e),this.healed&&n.bone(`scratch`).scale.setScalar(.001))}if(this.led)return;let i=this.mother,a=r(i),{bushes:o,body:s}=this.land.deer;if(i.group.visible=a<this.see,a>this.see+20)return;let c=i.turn,l=!1,u=o[i.at];if(a<g6)c=Math.atan2(-(t.x-i.x),t.y-i.y),i.play(`stand`,.3),i.wait=Math.max(i.wait,1.2);else if(i.wait>0)i.wait-=e,c=u.turn,i.play(`look`,.3),i.wait<=0&&(i.at=(i.at+1)%o.length);else{let t=u.stand[0]-i.x,n=u.stand[1]-i.y,r=Math.hypot(t,n);if(r<.15)i.wait=4;else{if(c=Math.atan2(-t,n),l=Math.abs(_6(c-i.turn))<.6){let a=Math.min(r,m6*e)/r;i.x+=t*a,i.y+=n*a}i.play(`walk`,.3,{speed:l?1:.6})}}let d=_6(c-i.turn);i.turn+=Math.sign(d)*Math.min(Math.abs(d),h6*e),i.group.position.set(i.x,this.land.height(i.x,i.y),-i.y),i.group.rotation.y=i.turn,i.mixer.update(e),Object.assign(s,{x:i.x,y:i.y,c:Math.cos(i.turn),s:Math.sin(i.turn)})}on(e,t){e===`hit`&&t.what===`heal`&&(this.due=.25)}#e(e,t){let{fawn:n,mother:r,land:i}=this,{roots:a,free:{fawn:[o,s,c]}}=i,l=t.act,u=l?.quest.id===`fawn`?l:null;this.healed=t.past(`fawn`,0,1)||u?.what===`heal`&&u.t>u.works;let d=a.free;if(d&&!this.free&&(this.out=t.quest(`fawn`).state===`done`&&!t.scene?99:0,n.play(this.out?`stand`:`stand_up`,.1,{once:!this.out})),!d&&this.free&&([n.x,n.y]=a.at(0,-1.6),n.group.position.set(n.x,a.h+.1,-n.y),n.group.rotation.y=a.turn+Math.PI/2,n.play(`stuck`,0)),this.free=d,d){this.out+=e;let t=this.out,[r,i]=a.at(0,-1.6),l=Math.max(0,Math.min(1,(t-2.2)/1.1));if(n.x=r+(o-r)*l,n.y=i+(s-i)*l,n.group.position.set(n.x,a.h+.1*(1-l),-n.y),n.group.rotation.y=t<2.2?a.turn+Math.PI/2:l<1?Math.atan2(-(o-r),s-i):n.group.rotation.y+_6(c-n.group.rotation.y)*Math.min(1,e*5),t>2.2){let e=(t<12||t%16<2.4)&&l===1;n.play(l<1?`gallop`:e?`happy`:`stand`,.2)}n.bone(`scratch`).scale.setScalar(.001)}let f=t.where(`mother`);if(!f){if(this.led){let e=i.deer.bushes[r.at=0];Object.assign(r,{x:e.stand[0],y:e.stand[1],turn:e.turn,wait:4})}this.led=!1;return}this.led=!0,Object.assign(r,{x:f.x,y:f.y,turn:f.turn});let p=Math.hypot(r.x-t.ride.x,r.y-t.ride.y)<this.see;r.group.visible=p,p&&(this.kiss=(this.kiss??3)-e,f.v>.4?r.play(f.v<3.2?`walk`:`gallop`,.25,{speed:Math.max(.6,f.v/(f.v<3.2?m6:6))}):this.kiss<0&&f.as===`home`?(r.play(`lick`,.25,{once:!0}),this.kiss<-3.5&&(this.kiss=d?7+Math.random()*6:4)):r.play(`stand`,.3),r.group.position.set(r.x,i.height(r.x,r.y),-r.y),r.group.rotation.y=r.turn,r.mixer.update(e))}};function y6(e){let t=new Map,n=new Map,r=e.clone();return b6(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=t.get(e),i=r.skeleton.bones;e.skeleton=r.skeleton.clone(),e.bindMatrix.copy(r.bindMatrix),e.skeleton.bones=i.map(function(e){return n.get(e)}),e.bind(e.skeleton,e.bindMatrix)}),r}function b6(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)b6(e.children[r],t.children[r],n)}var x6=24,S6=62,C6=9,w6=.8,T6={cook:{always:`stir`},guard:{always:`doze`,close:`stand`,at:6,greets:6},gardener:{always:`water`},grandma:{always:`stand`,greets:30},acorn:{always:`stand`,close:`happy`,at:16,greets:32},swing:{always:`sit`},nest:{always:`stand`,greets:34}},E6=class{constructor(e,t,n){this.land=n,this.time=this.swing=0;let r=t.files.elf;this.list=n.castle.elves.map(({id:t,look:n,x:i,y:a,h:o,turn:s},c)=>{let l=new t3(e.scene,{scene:y6(r.scene),animations:r.animations}),u=[];l.scene.traverse(e=>{e.isSkinnedMesh&&e.name!==`elf_`+n&&e.name!==`elf_${n}_far`&&u.push(e)});for(let e of u)e.removeFromParent();let d=e=>{let t=l.scene.getObjectByName(e);if(!t)throw Error(`No elf `+e);return t};return l.near=d(`elf_`+n),l.far=d(`elf_${n}_far`),l.far.castShadow=!1,l.group.position.set(i,o,-a),l.group.rotation.set(0,s,0,`YXZ`),n===`child`&&l.scene.scale.setScalar(w6),t===`swing`&&(l.scene.position.y=-5.08),Object.assign(l,{id:t,x:i,y:a,turn:s,does:T6[t],left:0,next:1+c*.7}),l.play(l.does.always,0),l.mixer.update(c*.83),l})}update(e,t){let{castle:n}=this.land;if(Math.hypot(n.x-t.x,n.y-t.y)>102)for(let e of this.list)e.group.visible=!1;else{this.time+=e,this.swing=Math.sin(this.time*1.25)*.2;for(let n of this.list){let r=Math.hypot(n.x-t.x,n.y-t.y),{always:i,close:a,at:o,greets:s}=n.does;n.group.visible=r<S6,r>=S6||(n.near.visible=r<x6,n.far.visible=!n.near.visible,n.near.castShadow=r<C6,n.left>0&&(n.left-=e),n.next-=e,n.left<=0&&(s&&r<s&&n.next<0?(n.now=n.now===`wave`?null:n.now,n.play(`wave`,.3,{once:!0}),n.left=1.5,n.next=5+Math.random()*4):n.play(a&&r<o?a:i,.3)),n.id===`swing`&&(n.group.rotation.x=-this.swing),n.mixer.update(e))}}}},eb={ring:3.5,reach:{mother:6,elf:4.4,"horse-a":4.5,"horse-b":5,tree:3.2},left:2,still:.5,help:90,near:16},tb={"cut-tree":{long:5.2,hits:[.9,1.9,2.9],works:3.3},"cut-root":{long:2.2,hits:[.9],works:1.1},heal:{long:4.6,hits:[1],works:1.6},catch:{long:5,hits:[2.6],works:3.4},fill:{long:3.2,hits:[.8],works:2.2},remember:{long:6,hits:[.8,1.5,2.2],works:3}},nb={coach:3.4,fawn:4.2,unicorn:3.5},rb={first:3.9,gap:3.1,top:9.4},ib={rope:5,way:5,slow:1.3,over:.8,fall:.55,wheel:3.2,side:1.9,left:.4},ab=.8,ob=e=>Math.atan2(Math.sin(e),Math.cos(e)),sb=class{constructor(e){this.land=e,this.reset()}reset(){this.list=[],this.track=[]}get(e){return this.list.find(t=>t.id===e)}add(e,t,n,r=0){let i={id:e,x:t,y:n,turn:r,v:0,air:-1,look:0,at:Math.max(0,this.track.length-1),to:null};return this.list.push(i),i}send(e,t,n,r,i=3){let a=this.get(e)??this.add(e,t,n,r);a.to={x:t,y:n,turn:r,speed:i}}remove(e){this.list=this.list.filter(t=>t.id!==e)}get row(){return this.list.filter(e=>!e.to)}#e(e,t,n,r){let i=Math.ceil(Math.hypot(n-e,r-t)/.6);for(let a=0;a<=i;a++)if(this.land.blocked(e+(n-e)*a/i,t+(r-t)*a/i,.5))return!1;return!0}#t(e,t,n,r,i){let a=Math.hypot(t-e.x,n-e.y);if(a>.02&&r>.05){let o=Math.min(1,r*i/a);e.x+=(t-e.x)*o,e.y+=(n-e.y)*o,e.turn=ob(e.turn+ob(Math.atan2(-(t-e.x),n-e.y)-e.turn)*(o<1?Math.min(1,i*7):0))}return e.v=r,a}step(e,t){if(!this.list.length){this.track=[];return}let{track:n}=this,r=n.at(-1);if((!r||Math.hypot(r[0]-t.x,r[1]-t.y)>=ab)&&n.push([t.x,t.y]),n.length>4e3){n.splice(0,1500);for(let e of this.list)e.at=Math.max(0,e.at-1500)}let i=0,a=n.length-1;for(let r of this.list){if(r.down<1.1){r.down+=e,r.v=0;continue}if(r.air>=0&&(r.air+=e)>1.1&&(r.air=-1),r.to){this.#t(r,r.to.x,r.to.y,Math.min(r.to.speed,Math.hypot(r.to.x-r.x,r.to.y-r.y)*2.5),e)<.15&&(r.v=0,r.turn=ob(r.turn+ob(r.to.turn-r.turn)*Math.min(1,e*4)));continue}let o=rb.first+i++*rb.gap;for(;r.at<a&&Math.hypot(n[r.at][0]-r.x,n[r.at][1]-r.y)<.75;)r.at++;let s=n[r.at],c=Math.hypot(s[0]-r.x,s[1]-r.y)+(a-r.at)*ab+Math.hypot(t.x-n[a][0],t.y-n[a][1]);if((r.look-=e)<0&&(r.look=.4,c>o+5))for(let e of[1,.66,.33]){let t=Math.floor(r.at+(a-Math.ceil(o/ab)-r.at)*e);if(t>r.at+4&&Math.hypot(n[t][0]-r.x,n[t][1]-r.y)<30&&this.#e(r.x,r.y,...n[t])){r.at=t;break}}let l=Math.min(rb.top,Math.max(0,(c-o)*1.6));r.air<0&&l>3&&this.land.lowAt(r.x-Math.sin(r.turn)*l*.45,r.y+Math.cos(r.turn)*l*.45,.5)&&(r.air=0),this.#t(r,s[0],s[1],l,e)}}behind(e,t){e.forEach((e,n)=>{let r=[t.x,t.y];for(let e=3.5+n*3;e>0;e-=.5){let n=t.x+Math.sin(t.turn)*e,i=t.y-Math.cos(t.turn)*e;if(this.#e(t.x,t.y,n,i)){r=[n,i];break}}this.add(e,...r,t.turn)})}},cb=[`ask`],lb=e=>Math.atan2(Math.sin(e),Math.cos(e)),ub=(e,t,n)=>Math.min(n,Math.max(t,e)),db=`axe`,fb=class{constructor(e,t,n=()=>{}){this.land=e,this.ride=t,this.emit=n,this.followers=new sb(e),t.tour=!1,this.reset()}reset(){this.list=this.land.data.quests.filter(e=>!e.soon).map(e=>({...e,state:`new`,task:0,step:0,found:[]})),this.active=null,this.apples=0,this.card=null,this.goal=null,this.asked=null,this.scene=null,this.act=null,this.pull=null,this.axe=!1,this.shut=new Map,this.still=0,this.best=1e9,this.stuck=0,this.told=new Set,this.key=``,this.ride.goal=-1,this.ride.tow=0,this.followers.reset(),this.#o(),this.#n()}quest(e){return this.list.find(t=>t.id===e)}get now(){return this.quest(this.active)}get flies(){return this.apples===this.land.data.quests.length}at(e){return e.state===`on`?e.tasks[e.task].steps[e.step]:null}past(e,t,n=0){let r=this.quest(e);return!!r&&(r.state===`done`||r.state===`on`&&(r.task>t||r.task===t&&r.step>n))}get things(){let e=this.axe?[{id:db,colour:`#8A5531`}]:[];for(let t of this.list)if(t.state===`on`)for(let[n,r]of t.tasks.entries())for(let[i,a]of r.steps.entries())a.gives&&a.gives!==db&&this.past(t.id,n,i)&&!t.tasks.some((e,n)=>e.steps.some((e,r)=>(e.takes===a.gives||e.takes===`all`)&&this.past(t.id,n,r)))&&e.push({id:a.gives,colour:t.colour});return e}thing(e){return this.things.findLast(t=>t.colour===e.colour)?.id??null}spot(e){if(e===`mother`){let{x:e,y:t}=this.land.deer.body;return{x:e,y:t,i:this.land.nearest(e,t).i}}return this.land.spots[e]}targets(e){let t=(e,t)=>{let{x:n,y:r,i}=this.spot(e);return{who:e,place:t,x:n,y:r,i}};if(e.state===`new`)return[t(e.asks,e.start)];let n=this.at(e);return n?n.who.map((e,r)=>t(e,n.at[r])).filter(t=>!e.found.includes(t.who)):[]}#e(e){let{ride:t,land:n}=this,r=Math.hypot(e.x-t.x,e.y-t.y);return r<25?r:Math.max(r,n.metres(n.ways(e.i),t.x,t.y))}#t(e){let t=null,n=1e12;for(let r of e){let e=this.#e(r);e<n&&(n=e,t=r)}return t}#n(){let{ride:e,land:t,now:n}=this,r;if(this.asked&&this.quest(this.asked)?.state!==`new`&&(this.asked=null),this.asked){let e=this.quest(this.asked);r={kind:`new`,quest:e,...this.targets(e)[0]}}else if(this.goal){let n=e.goals.find(e=>e.id===this.goal);r={kind:`place`,place:n.id,x:n.at[0],y:n.at[1],i:t.nodes.get(n.node)}}else if(n)r={kind:`quest`,quest:n,...this.#t(this.targets(n))};else{let t=this.#t(this.list.filter(e=>e.state!==`done`).flatMap(e=>this.targets(e).map(t=>({...t,quest:e}))));r=t?{kind:t.quest.state===`new`?`new`:`quest`,...t}:{kind:`none`,x:e.x,y:e.y,i:0}}let i=[r.kind,r.quest?.id,r.quest?.task,r.quest?.step,r.who,r.place].join(),a=i!==this.key;this.key=i,this.to=r,e.leadTo([r.x,r.y],t.ways(r.i>=0?r.i:0)),a&&(this.best=1e9,this.stuck=0,this.emit(`aim`,{to:r}))}rideTo(e){let t=this.list.find(t=>t.state===`new`&&t.start===e&&!this.shut.has(t.id));if(t)return this.askAt(t.id);let n=this.now;this.asked=null,this.goal=n&&this.targets(n).some(t=>t.place===e)?null:e,this.ride.goal=this.goal?this.ride.goals.findIndex(t=>t.id===e):-1,this.#n()}askAt(e){this.quest(e)?.state===`new`&&(this.shut.delete(e),this.goal=null,this.ride.goal=-1,this.asked=e,this.#n())}choose(e){this.quest(e)?.state===`on`&&(this.active=e,this.goal=this.asked=null,this.ride.goal=-1,this.#n())}#r(e){this.card=e,this.asked=null,this.ride.stop(),this.emit(`card`,{card:e})}yes(){let{kind:e,quest:t}=this.card??{};e===`ask`&&(this.card=null,t.state=`on`,this.#i(t),this.emit(`accept`,{quest:t}),this.choose(t.id))}later(){let e=this.card;cb.includes(e?.kind)&&(this.shut.set(e.quest.id,!1),this.card=null,this.still=0,this.emit(`later`))}ok(){let e=this.card;e&&!cb.includes(e.kind)&&(this.card=null,e.kind===`talk`?(e.gives===db&&(this.axe=!0),this.#a(e.quest)):this.emit(`won`,{apples:this.apples,all:this.flies}),this.#n())}#i(e){for(;e.state===`on`&&this.at(e).gives===db&&this.axe;)e.step++,e.found=[]}#a(e){let t=e.task;e.step++,e.found=[],this.told.clear(),e.step>=e.tasks[e.task].steps.length&&(e.task++,e.step=0),e.task<e.tasks.length?(this.#i(e),this.emit(e.task===t?`step`:`task`,{quest:e})):(e.state=`done`,e.task=e.tasks.length,this.apples++,this.active===e.id&&(this.active=this.list.find(e=>e.state===`on`)?.id??null),this.scene={quest:e,t:0},this.emit(`scene`,{quest:e})),this.#o(),this.#n()}#o(){let{land:e}=this,t=this.quest(`coach`),n=this.quest(`fawn`),r=this.past(`coach`,0,1),i=t?.state===`done`,a=n?.state===`done`;e.clear(!this.past(`coach`,1,1)),e.raise(i),e.roots.free=a,e.stands(`horse-b`,!this.past(`coach`,0,0)&&!t?.found.includes(`horse-b`));for(let t of[`horse-a`,`horse-b`])e.stands(t+`-waits`,r&&!i);e.stands(`fawn`,a),e.stands(`mother`,a||this.past(`fawn`,1,1)),e.deer.body.off=this.past(`fawn`,1,0)}where(e){let t=this.followers.get(e),{land:n}=this;if(t)return{...t,as:t.to?`rest`:`with`};if(e===`mother`){let[e,t,r]=n.free.mother;return this.past(`fawn`,1,1)?{x:e,y:t,turn:r,v:0,air:-1,as:`home`}:null}let r=n.spots[e],i=(e,t,n=0)=>({x:e[0],y:e[1],turn:e[2],v:0,air:-1,as:t,up:n});if(!this.quest(`coach`)||!this.past(`coach`,0,0)&&!this.quest(`coach`).found.includes(e))return i([...r.at,r.turn],e===`horse-a`?`scared`:`hide`,r.up);let{coach:a}=n.wreck;return this.quest(`coach`).state===`done`?i([...a.at(-3.5,e===`horse-a`?.7:-.7),a.turn+Math.PI/2],`home`):i(n.waits[e],`rest`)}#s(e){let{land:t}=this;if(e.id===`coach`)for(let[e,[n,r,i]]of Object.entries(t.waits))this.followers.send(e,n,r,i,2.6);else{let[e,n,r]=t.free.mother;this.followers.send(`mother`,e,n,r,2.6)}}#c(e,t){let{place:n,aside:r=0}=this.land.spots[t.who[0]];this.act={what:t.what,quest:e,t:0,gives:t.gives,aside:r,face:this.land.spots[t.who[0]].at,...tb[t.what]},this.ride.stop(),n&&this.ride.goTo([n]),this.emit(`act`,{what:t.what,quest:e})}#l(e){let t=this.act,{ride:n}=this;if(!this.#m()||(n.halt||n.stop(),n.joy=n.pull=0,this.#u(t.face,t.aside,e)>.15&&!t.t))return;let r=t.t;t.t+=e;for(let[e,n]of t.hits.entries())r<n&&t.t>=n&&this.emit(`hit`,{what:t.what,n:e+1,of:t.hits.length});r<t.works&&t.t>=t.works&&(t.what===`cut-tree`&&this.land.clear(),t.what===`cut-root`&&(this.land.roots.free=!0),this.emit(`works`,{what:t.what})),t.t>=t.long&&(this.act=null,this.#a(t.quest))}#u([e,t],n,r){let{ride:i}=this,a=lb(Math.atan2(-(e-i.x),t-i.y)+n-i.turn);return i.turn=lb(i.turn+ub(a,-2.4*r,2.4*r)),Math.abs(a)}#d(e){let{coach:t}=this.land.wreck;this.pull={mode:`hitch`,quest:e,p:0,t:0,lies:1,creak:0},this.ride.goTo([t.at(0,-ib.rope)]);for(let[e,n]of[[`horse-a`,-1],[`horse-b`,1]])this.followers.send(e,...t.at(n*ib.side,.6-ib.rope),this.#f,3.4);for(let e of[`horse-a`,`horse-b`])this.land.stands(e+`-waits`,!1);this.emit(`hitch`)}get#f(){let e=this.land.wreck.coach.turn;return Math.atan2(-Math.sin(e),-Math.cos(e))}#p(e){let t=this.pull,{ride:n,land:r,followers:i}=this,{coach:a}=r.wreck;if(t.t+=e,t.mode===`hitch`){if(n.walk)return;let[r,o]=a.at(0,-20),s=this.#u([r,o],0,e);if(n.joy=n.pull=0,n.halt||n.stop(),s<.08&&i.list.every(e=>Math.hypot(e.to.x-e.x,e.to.y-e.y)<.3)&&t.t>1.2)t.mode=`pull`,t.t=0,this.emit(`pull`);else if(t.t>9)for(let e of i.list)e.x=e.to.x,e.y=e.to.y}else if(t.mode===`pull`){Math.hypot(n.joy,n.pull)>.4&&n.pull>-.6&&(n.halt=!1),n.joy=0,this.#u(a.at(0,-20),0,e);let r=Math.hypot(n.x-a.x,n.y-a.y),o=t.p;n.tow=r>ib.rope+ib.way*t.p-.4?ib.slow:2.5,t.p=ub((r-ib.rope)/ib.way,t.p,1),t.moves=t.p>o,t.lies=1-.6*t.p/ib.over,Math.floor(t.p*6)>t.creak&&(t.creak=Math.floor(t.p*6),this.emit(`creak`,{n:t.creak}));for(let e of i.list){let n=e.id===`horse-a`?-1:1,[r,i]=a.at(n*ib.side,.6-ib.rope-ib.way*t.p);e.v=t.moves?ib.slow:0,e.x=r,e.y=i,e.to.x=r,e.to.y=i,e.turn=this.#f}t.p>=ib.over&&(t.mode=`tip`,t.t=0,t.from=t.lies,n.tow=0,n.stop())}else if(this.#m()){if(n.joy=n.pull=0,n.halt||n.stop(),t.mode===`tip`){let e=Math.min(1,t.t/ib.fall);t.lies=t.from*(1-e*e),e===1&&(t.mode=`wheel`,t.t=0,t.lies=0,r.raise(),this.emit(`stands`))}else if(this.#u([a.x,a.y],.3,e),t.t>ib.wheel){this.pull=null;let e=t.quest;for(let[e,t]of[[`horse-a`,.7],[`horse-b`,-.7]])i.send(e,...a.at(-3.5,t),a.turn+Math.PI/2,2.8);this.#a(e)}}}step(e){let{ride:t,land:n,followers:r}=this;if(this.card)return;let i=e=>Math.hypot(e.x-t.x,e.y-t.y),a=e=>i(this.spot(e))<(eb.reach[e]??eb.ring);r.step(e,t);for(let t of[...r.list])t.to&&t.v===0&&!this.pull&&Math.hypot(t.to.x-t.x,t.to.y-t.y)<.2&&(t.stood=(t.stood??0)+e,t.stood>1.5&&!this.scene&&r.remove(t.id));if(this.goal&&t.goal<0&&(this.goal=null),this.#n(),this.act)return this.#l(e);if(this.pull)return this.#p(e);if(this.scene){let r=this.scene;r.t+=e,this.#m()&&(t.halt||t.stop(),t.joy=t.pull=0,this.#u(r.quest.id===`coach`?[n.wreck.coach.x,n.wreck.coach.y]:n.spots[r.quest.asks].at,.35,e),r.t>nb[r.quest.id]&&(this.scene=null,this.#r({kind:`done`,quest:r.quest,who:r.quest.asks})));return}this.still=t.halt&&t.v<.3?this.still+e:0;for(let[e,t]of this.shut)!t&&i(this.spot(this.quest(e).asks))>eb.ring+eb.left&&this.shut.set(e,!0);let o=e=>!this.shut.has(e)||this.shut.get(e)&&this.still>eb.still;if(this.#m()){for(let e of[...this.list].sort((e,t)=>(t.id===this.active)-(e.id===this.active))){if(e.state===`done`)continue;if(e.state===`new`){if(o(e.id)&&a(e.asks))return this.shut.delete(e.id),this.#r({kind:`ask`,quest:e,who:e.asks});continue}this.#i(e);let t=this.at(e);if(t.do===`find`){for(let n of this.targets(e))if(a(n.who)){this.#h(e,n.who),e.found.length===t.who.length&&this.#a(e);return}}else if(a(t.who[0])){if(t.do===`talk`)return this.#r({kind:`talk`,quest:e,who:t.who[0],gives:t.gives});if(t.do===`lead`){if(r.row.every(e=>i(e)<eb.near)){this.#s(e),this.emit(`brought`,{quest:e}),this.#a(e);return}}else if(t.do===`use`)return this.#c(e,t);else if(t.do===`pull`)return this.#d(e)}}this.#_(e)}}#m(){let e=this.ride;return!e.fall&&!e.cat&&e.air<0&&!e.wait&&!e.soar&&!e.walk}#h(e,t){let n=this.where(t)??{...this.land.deer.body,turn:0},r=this.land.spots[t];e.found.push(t);let i=this.followers.add(t,...n.up?[r.x,r.y]:[n.x,n.y],n.turn??0);n.up&&(i.from=[n.x,n.y,n.up],i.down=0),this.#o(),this.emit(`touch`,{quest:e,who:t,n:e.found.length,of:this.at(e).who.length})}#g(e,t={}){this.told.has(e)||(this.told.add(e),this.emit(e,t))}#_(e){let{ride:t,land:n}=this,{wreck:r}=n,i=t.metres;r.closed&&!this.axe&&Math.abs(t.x-r.x)<5&&Math.abs(t.y-r.y)<3.4&&this.quest(`coach`)?.state===`on`?this.#g(`tree-hint`):Math.hypot(t.x-r.x,t.y-r.y)>30&&this.told.delete(`tree-hint`),i<this.best-4?(this.best=i,this.stuck=0):!t.halt&&(this.stuck+=e)>eb.help&&(this.stuck=0,this.best=i,this.emit(`help`))}save(){return{list:this.list.map(({id:e,state:t,task:n,step:r,found:i})=>({id:e,state:t,task:n,step:r,found:i})),active:this.active,goal:this.goal,asked:this.asked,axe:this.axe}}load(e){this.reset(),this.axe=!!e.axe;let t=[];for(let n of e.list){let e=this.quest(n.id);if(!e||![`new`,`on`,`done`].includes(n.state)||n.state===`on`&&!e.tasks[n.task]?.steps[n.step]||(Object.assign(e,{state:n.state,task:n.task,step:n.step,found:n.found??[]}),e.state!==`on`))continue;let r=this.at(e),i=e.tasks[e.task].steps[e.step-1];t.push(...r.do===`find`?e.found:r.do===`lead`?i.who:[])}this.apples=this.list.filter(e=>e.state===`done`).length,this.active=this.quest(e.active)?.state===`on`?e.active:null,this.followers.behind(t,this.ride),this.quest(e.asked)?.state===`new`&&(this.asked=e.asked),this.key=``,this.#o(),e.goal&&this.ride.goals.some(t=>t.id===e.goal)?this.rideTo(e.goal):(this.ride.goal=-1,this.#n())}},pb=1024,mb=512,hb=(e,t,n)=>((e+mb)*pb+t+mb)*pb+n+mb,gb=new K;function _b(e,t=.05){let n=new Map,r=[],i=[],a=[],o=[],s=[],c=[1e9,1e9,1e9],l=[-1e9,-1e9,-1e9],u=new Map,d=(e,n,c,l,d,f,p,m)=>{let h=(e+1)%3,g=(e+2)%3,_=r.length/3,v=(u.has(m)||(gb.set(m),u.set(m,[gb.r,gb.g,gb.b])),u.get(m));for(let[s,u]of n>0?[[l,f],[d,f],[d,p],[l,p]]:[[l,f],[l,p],[d,p],[d,f]]){let l=[];l[e]=c,l[h]=s,l[g]=u,r.push(l[0]*t,l[1]*t,l[2]*t),l[e]=c-n*.5,o.push(...l);let d=[0,0,0];d[e]=n,i.push(...d),a.push(...v)}s.push(_,_+1,_+2,_,_+2,_+3)};for(let t of e)if(t.slice(0,6).every(Number.isInteger)){for(let e=0;e<3;e++)c[e]=Math.min(c[e],t[e*2]),l[e]=Math.max(l[e],t[e*2+1]);for(let e=t[0];e<t[1];e++)for(let r=t[2];r<t[3];r++)for(let i=t[4];i<t[5];i++)n.set(hb(e,r,i),t[6])}else for(let e=0;e<3;e++){let n=(e+1)%3,r=(e+2)%3;for(let i of[0,1])d(e,i?1:-1,t[e*2+i],t[n*2],t[n*2+1],t[r*2],t[r*2+1],t[6])}let f=(e,t,r,i,a,o)=>{let s=[];return s[e]=i,s[t]=a,s[r]=o,n.get(hb(s[0],s[1],s[2]))};if(n.size)for(let e=0;e<3;e++){let t=(e+1)%3,n=(e+2)%3,r=l[t]-c[t],i=l[n]-c[n];for(let a=c[e];a<l[e];a++)for(let o of[-1,1]){let s=Array(r*i),l=!1;for(let u=0;u<i;u++)for(let i=0;i<r;i++){let d=f(e,t,n,a,i+c[t],u+c[n]);d&&!f(e,t,n,a+o,i+c[t],u+c[n])&&(s[u*r+i]=d,l=!0)}if(l)for(let l=0;l<i;l++)for(let u=0;u<r;u++){let f=s[l*r+u];if(!f)continue;let p=u+1;for(;p<r&&s[l*r+p]===f;)p++;let m=l+1;e:for(;m<i;m++)for(let e=u;e<p;e++)if(s[m*r+e]!==f)break e;for(let e=l;e<m;e++)for(let t=u;t<p;t++)s[e*r+t]=0;d(e,o,o>0?a+1:a,u+c[t],p+c[t],l+c[n],m+c[n],f)}}}let p=new es;for(let[e,t]of[[`position`,r],[`normal`,i],[`color`,a],[`_cell`,o]])p.setAttribute(e,new po(t,3));return p.setIndex(s),p.computeBoundingSphere(),p}function vb(e=0){let t=new Td({vertexColors:!0});return e&&(t.emissive.set(`#ffffff`),t.emissiveIntensity=e),t.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 _cell;
varying vec3 vCell;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vCell = _cell;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vCell;
float hash(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }`).replace(`#include <color_fragment>`,`#include <color_fragment>
        vec3 f = fract(vCell), w = fwidth(vCell); float size = max(w.x, max(w.y, w.z)), sharp = 1. - smoothstep(.15, .7, size);
        vec3 d = min(f, 1. - f); float edge = min(d.x, min(d.y, d.z));
        diffuseColor.rgb *= mix(1., mix(.92, 1.08, hash(floor(vCell))) * mix(.9, 1., smoothstep(0., .05 + size, edge)), sharp);`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance *= diffuseColor.rgb;`)},t.customProgramCacheKey=()=>`blocks`,t}var yb=class{constructor(e){this.scene=e,this.glow=vb(.16),this.signs=new Map,this.rings=new Map}hide(){for(let e of this.signs.values())e.visible=!1;for(let e of this.rings.values())e.visible=!1}sign(e,t,n=0){let r=e+t+n;if(n&&!this.signs.has(r)){let n=this.sign(e,t).clone();this.scene.add(n),this.signs.set(r,n)}if(!this.signs.has(r)){let n=e6[e],i=n[0].length,a=_b(n.flatMap((e,r)=>[...e].flatMap((e,i)=>e===`.`?[]:[[i,i+1,n.length-r-1,n.length-r,-1,2,e===`#`?t:`#FFFFFF`]])),.2);a.translate(-i*.1,-n.length*.1,-.1);let o=new oc(a,this.glow);o.castShadow=!0,this.scene.add(o),this.signs.set(r,o)}return this.signs.get(r)}ring(e,t,n=e){let r=e+t+n;if(!this.rings.has(r)){let i=Math.round(t*7),a=[];for(let r=0;r<i;r++){let o=_b([[-2,2,0,1,-1,1,r%2?n:e]],n===e?.13:.17);o.rotateY(-r/i*Math.PI*2),o.translate(Math.sin(r/i*Math.PI*2)*t,.06,Math.cos(r/i*Math.PI*2)*t),a.push(o)}let o=new oc(function(e){let t=new es,n=[],r=0;for(let t of e){for(let e of t.index.array)n.push(e+r);r+=t.attributes.position.count}for(let n of[`position`,`normal`,`color`,`_cell`]){let i=new Float32Array(r*3),a=0;for(let t of e)i.set(t.attributes[n].array,a),a+=t.attributes[n].array.length;t.setAttribute(n,new lo(i,3))}return t.setIndex(n),t.computeBoundingSphere(),t}(a),this.glow);this.scene.add(o),this.rings.set(r,o)}return this.rings.get(r)}},bb={king:{file:`king`,look:`king`,rest:`stand`,jokes:[`wave`,`share`],pause:3,high:1.9},lumberjack:{file:`lumberjack`,look:`lumberjack`,rest:`stand`,jokes:[`give`,`wave`],pause:3,high:2},elf:{file:`elf`,look:`elf_cook`,rest:`stand`,jokes:[`wave`,`talk`],pause:3,high:1.5},fawn:{file:`fawn`,look:`fawn_skin`,rest:`stand`,jokes:[`sneeze`],lying:`stuck`,pause:2.5,high:1.1},"horse-a":{file:`coach-horse`,look:`coach-horse_a`,rest:`stand`,high:2.35,wide:1.5},"horse-b":{file:`coach-horse`,look:`coach-horse_b`,rest:`stand`,high:2.35,wide:1.5},mother:{file:`deer-mother`,look:`deer-mother_skin`,rest:`look`,high:1.9,wide:1.3}};bb.coach=bb.tree=bb.king;function xb(e,t,n){let{file:r,look:i}=bb[n],a=t.files[r],o=new t3(e,{scene:y6(a.scene),animations:a.animations}),s=[];o.scene.traverse(e=>{e.isSkinnedMesh&&s.push(e)});let c=s.length===1?s[0]:null;if(o.near=c??s.find(e=>e.name===i||e.name===i+`_skin`),o.far=c??s.find(e=>e.name===i+`_far`)??o.near,!o.near)throw Error(`No ${i} in ${r}`);for(let e of s)e!==o.near&&e!==o.far&&e.removeFromParent();return o.far!==o.near&&(o.far.castShadow=!1),o}function Sb(e,t,n=()=>!1){let r=bb[t],i=new bi,a=xb({add(){}},e,t);a.far!==a.near&&(a.far.visible=!1),i.add(a.group);let o=0,s=1,c=0,l=()=>r.lying&&!n(t)?r.lying:r.rest;return a.play(l(),0),{o:i,pose:(e,i)=>{if(c>0)(c-=i)<=.12&&(c=0,a.play(l(),.12));else{let e=r.lying&&n(t)?[`happy`]:r.jokes;if(e&&(s-=i)<0){s=r.pause;let t=e[o++%e.length],n=a.clips.find(e=>e.name===t);a.play(t,.12,{once:!0}),c=n.duration}else a.play(l(),.2)}a.mixer.update(i)},high:r.high,wide:r.wide??1}}var{clamp:Cb,smoothstep:wb,lerp:Tb}=Sn,Eb=95,e8=26,t8=30,n8=`#23415C`;new U(0,1,0);var r8=new G,i8=new Cn,a8=new U,o8=new U,s8=new U(0,0,1),c8=new U,l8={king:3.1,coach:3.1,tree:2.3,"horse-a":2.4,"horse-b":2.5,lumberjack:2,elf:1.6,fawn:1.7,mother:1.7},u8=30,d8=[[`walk`,2.5],[`trot`,5],[`gallop`,8]],f8=e=>Math.atan2(Math.sin(e),Math.cos(e)),p8=9,m8=2,h8=class{constructor(e,t,n,r,i,a,o){Object.assign(this,{stage:e,models:t,land:n,scenery:r,horse:i,fx:a,tell:o});let{scene:s}=e;this.marks=new yb(s),this.cast=Object.fromEntries([`king`,`lumberjack`,`horse-a`,`horse-b`].map(e=>[e,xb(s,t,e)])),this.rope=new il(new nd(.06,.06,1),new Td({color:`#C9A66B`}),27),this.rope.frustumCulled=!1,this.rope.visible=!1,s.add(this.rope),this.held=Object.fromEntries([`axe`,`cream`].map(e=>{let n=t.mesh(e);return n.visible=!1,e===`axe`?(n.position.set(0,.36,0),n.rotation.set(2.007,-.523,3.142)):(n.position.set(.12,.4,.12),n.rotation.set(1.571,0,-.807),n.scale.setScalar(.5)),i.bone(`armlowR`).add(n),[e,n]}));{let e=n.wreck.coach,t=(t,r,i)=>{let[a,o]=e.at(t,r);return new U(a,n.wreck.h+i,-o)},r=(t,r)=>!n.tall(...e.at(t,r),1.5),[i,a]=[[-7,-9],[7,-9],[-8,-6],[8,-6],[-5,-12],[5,-12]].find(([e,t])=>r(e,t)&&r(e*.6,t*.6))??[-7,-9],o=n.roots,s=(e,t,n)=>{let[r,i]=o.at(e,t);return new U(r,o.h+n,-i)},c=(e,t,r)=>new U(n.wreck.x+e,n.wreck.h+r,-(n.wreck.y+t)),l={eye:t(i,a,4.2),at:t(0,-2.6,1)},u={eye:s(-4.6,-7.4,2.5),at:s(.4,-2.6,.7)};this.films={pull:l,coach:l,"cut-tree":{eye:c(-5.6,-5.4,2.7),at:c(-.3,-1.2,.9)},heal:u,"cut-root":{eye:s(-.4,-9,3.1),at:s(.5,-2.6,.7)},fawn:{eye:s(.6,-10.4,3),at:s(-1.8,-4,.6)}}}this.reset()}reset(){this.time=0,this.done=null,this.wave=9,this.kingIn=0,this.greet=3,this.chop=-1,this.sits=void 0,this.once={};for(let e of Object.values(this.cast))e.now=null,e.mixer.stopAllAction()}#e(e,t,n,r,i,a=.8){for(let o=0;o<r;o++)this.fx.small.puff(e+(Math.random()-.5)*i,n+Math.random()*.5,-t+(Math.random()-.5)*i,a,.8)}on(e,t){let{land:n,fx:r}=this,i=n.wreck;if(e===`help`&&(this.wave=0),(e===`task`||e===`scene`)&&(this.done={t:0,at:(this.last??a8.set(0,-50,0)).clone(),colour:t.quest.colour}),e===`accept`){let e=n.spots[t.quest.asks];r.sparkle(a8.set(e.at[0],e.h+1.6,-e.at[1]),12,3)}if(e===`hit`&&t.what===`cut-tree`&&this.#e(i.x-.4,i.y-.9,.9,7,1.2,.6),e===`works`&&t.what===`cut-tree`&&this.#e(i.x,i.y,.3,26,5,1.3),e===`works`&&t.what===`heal`){let[e,t]=n.roots.at(-.2,-1.8);r.sparkle(a8.set(e,n.roots.h+.7,-t),14,2)}if(e===`works`&&t.what===`cut-root`){let[e,t]=n.roots.at(.4,-2.4);this.#e(e,t,n.roots.h+.3,12,1.2,.7)}if(e===`stands`)for(let[e,t]of[[-1.4,-.9],[1.4,-.9],[-1.4,.9],[1.4,.9]])this.#e(...i.coach.at(e,t),i.h,8,1.4,1.2);e===`card`&&t.card.who===`lumberjack`&&(this.once.lumberjack=`give`),e===`scene`&&t.quest.id===`coach`&&(this.once.king=`share`)}#t(e,t,n,r,i,a,o,[s,c=1],{tilt:l=0,near:u=Eb}={}){let d=this.cast[e],f=Math.hypot(r-t.x,i-t.y);if(d.group.visible=f<u&&!this.front,!d.group.visible)return d;d.far!==d.near&&(d.near.visible=f<e8,d.far.visible=!d.near.visible),d.near.castShadow=f<t8,d.group.position.set(r,a,-i),d.group.rotation.set(l,o,0,`YXZ`);let p=this.once[e];return p?(d.left=d.clips.find(e=>e.name===p).duration,d.play(p,.15,{once:!0}),this.once[e]=null):d.left>0&&(d.left-=n)>.12||(d.left=0,d.play(s,.28,{speed:c})),d.mixer.update(n),d}update(e,t,n,r,i){let{land:a,scenery:o}=this,s=this.time+=e,c=a.wreck,l=c.coach,{pull:u,scene:d}=n,f=n.past(`coach`,2,0)||n.quest(`coach`).state===`done`;this.front=i;for(let r of[`horse-a`,`horse-b`]){let i=n.where(r),o=n.followers.get(r),c=r===`horse-a`?0:5,{x:l,y:f,turn:p}=i,m=a.level(l,f)+(i.up??0),h=0,g=[`stand`];if(o?.from&&o.down<1.1){let e=wb(o.down,.15,.95),[t,n,r]=o.from;l=Tb(t,l,e),f=Tb(n,f,e),m=a.level(o.x,o.y)+r*(1-e)+Math.sin(e*Math.PI)*.5,g=[`jump`]}else if(u?.mode===`pull`&&i.v)g=[`pull`,i.v];else if(i.air>=0)g=[`jump`];else if(i.v>.4){let e=d8[i.v<3.6?0:i.v<6.4?1:2];g=[e[0],Cb(i.v/e[1],.6,1.3)],h=Math.atan(a.climb(l,f,p))}else i.as===`scared`||i.as===`hide`?g=[i.as]:d?.quest.id===`coach`&&d.t>.6?g=[`happy`]:i.as===`rest`&&!u&&(s+c)%17>6&&(g=[`eat`]);this.#t(r,t,e,l,f,m,p,g,{tilt:h})}let p=f||u?.mode===`wheel`&&u.t>.5,m=u&&!p&&u.mode!==`hitch`;if(this.kingIn=Cb(this.kingIn+(m?e:-e)*1.8,0,1),p){if(!this.out&&!i){let[e,t]=l.at(-.6,-2.1);this.#e(e,t,c.h+.3,8,1,.8)}let[n,r]=l.at(-.6,-2.1);this.out=!0,this.greet-=e,Math.hypot(n-t.x,r-t.y)<14&&this.greet<0&&!d&&!u&&(this.greet=9,this.once.king=`wave`),this.#t(`king`,t,e,n,r,c.h,l.turn+Math.PI,[d?.quest.id===`coach`||u?`happy`:`stand`])}else{let n=a.spots.king;this.out=!1;let r=this.#t(`king`,t,e,...n.at,n.h+n.up-1.5*this.kingIn,n.turn,[`window`]);this.kingIn>.95&&(r.group.visible=!1)}let{coach:h,coachFar:g}=o.things,_=f?0:u?u.lies:1,v=f?1:u?.mode===`wheel`?Cb((u.t-.6)/(ib.wheel-.7),0,1):0,y=_+v*2;y!==this.pose&&(this.pose=y,o.pose(h,_,v),o.pose(g,_,v)),this.#r(u,t);{let r=a.spots.lumberjack,i=r.x-t.x,o=r.y-t.y,s=Math.hypot(i,o);this.sits=n.axe&&(this.sits??s>5)||n.axe&&s>11;let c=s<5.5&&!this.sits,l=c?Math.atan2(i,-o):r.turn;this.jack=this.jack===void 0||s>60?l:this.jack+Cb(f8(l-this.jack),-2.2*e,2.2*e);let u=this.#t(`lumberjack`,t,e,...this.sits?r.seat:r.at,r.h,this.sits?r.turn:this.jack,[this.sits?`rest`:c||n.axe||Math.abs(f8(l-this.jack))>.2?`stand`:`chop`]),d=u.now===`chop`?u.actions.chop.time:-1;d>=m8&&this.chop<m8&&this.chop>=0&&s<40&&this.tell(`firewood`,{near:1-s/40,side:(i*Math.cos(t.turn)+o*Math.sin(t.turn))/Math.max(s,1)}),this.chop=d}this.#n(n.act),this.#i(e,s,t,n,r,i)}film({pull:e,act:t,scene:n}){return e?e.mode===`hitch`?null:this.films.pull:t?this.films[t.what]:n?this.films[n.quest.id]:null}relax(){for(let[e,t]of this.moved??[])e.quaternion.copy(t);this.moved=null}#n(e){let t=e&&/cut/.test(e.what),n=e?.what===`heal`,r=e?Cb(e.t/.3,0,1)*Cb((e.long-e.t)/.4,0,1):0;if(this.held.axe.visible=t&&r>.5,this.held.cream.visible=n&&r>.5&&e.t<e.works,!t&&!n)return;let i=this.horse.bone(`armupR`),a=this.horse.bone(`armlowR`),o=this.horse.bone(`torso`),s=.25;if(t)for(let t of e.hits){let n=e.t-t;n>-.55&&n<.35&&(s=n<-.16?wb(n,-.55,-.2):n<0?1+n/-.16*0-(n+.16)/.16:.02+n/.35*.2)}else s=.12+.1*Math.sin(e.t*3);this.moved=[i,a,o].map(e=>[e,e.quaternion.clone()]),i.rotateY(-r*Tb(.75,2.5,s)),a.rotateY(-r*s*.7),o.rotateY(r*Tb(.28,-.1,s))}#r(e,t){let n=e&&(e.mode===`pull`||e.mode===`hitch`&&e.t>1.2);if(this.rope.visible=!!n,!n)return;let{body:r}=this.scenery.things.coach.userData;r.updateWorldMatrix(!0,!1);let i=0,a=(t,n)=>{let r=Math.max(.03,.9-(t.distanceTo(n)-3)*.3*(e.mode===`pull`?3:1))*.5;for(let e=0;e<p8;e++){let a=(e,i)=>(i.lerpVectors(t,n,e),i.y=Math.max(.05+this.land.wreck.h,i.y-Math.sin(e*Math.PI)*r),i),o=a(e/p8,a8),s=a((e+1)/p8,o8),c=o.distanceTo(s);i8.setFromUnitVectors(s8,c8.copy(s).sub(o).normalize()),this.rope.setMatrixAt(i++,r8.compose(o.add(s).multiplyScalar(.5),i8,c8.set(1,1,c+.02)))}};for(let[e,t]of[[`horse-a`,-.9],[`horse-b`,.9]]){let n=this.cast[e];n.group.updateMatrixWorld(!0);let i=n.bone(`ropeR`).getWorldPosition(new U).add(n.bone(`ropeL`).getWorldPosition(new U)).multiplyScalar(.5);a(r.localToWorld(new U(t,2.15,1.1)),i)}let o=Math.cos(t.turn),s=Math.sin(t.turn);a(r.localToWorld(new U(0,2.15,1.1)),new U(t.x+s*.55,this.land.wreck.h+1.3,-t.y+o*.55)),this.rope.count=i,this.rope.instanceMatrix.needsUpdate=!0}#i(e,t,n,r,i,a){let{land:o,marks:s}=this;if(s.hide(),this.wave+=e,a)return;let c=(e,t)=>o.height(e,t),l=(e,r,a,o,l,u=0)=>{let d=Math.hypot(a-n.x,o-n.y),f=s.sign(e,r,u),p=this.wave<1.2?Math.abs(Math.sin(this.wave*5.2))*1.2:0;return f.visible=d<120,f.position.set(a,c(a,o)+Math.max(l+1.3,2.6+3*Cb((d-25)/15,0,1))+.15*Math.sin(t*2.4)+p,-o),f.rotation.y=Math.atan2(i.x-a,i.z+o),f.scale.setScalar(Cb(d/9,.5,1)),f.position},u=(e,r,i,a)=>{if(Math.hypot(r-n.x,i-n.y)>70)return;let o=s.ring(e,a);o.visible=!0,o.position.set(r,.02+c(r,i),-i),o.rotation.y=t*.35};if(this.last=null,!r.scene&&!r.act&&!r.pull){for(let e of r.list)if(e.state===`new`){let t=o.spots[e.asks];l(`new`,e.colour,...t.at,l8[e.asks]),u(e.colour,t.x,t.y,eb.ring)}let{to:e,now:t}=r;if(e.kind===`place`&&(this.last=l(`arrow`,n8,e.x,e.y,0)),t)for(let[i,a]of r.targets(t).entries()){let r=o.spots[a.who],s=Math.hypot(a.x-n.x,a.y-n.y),[c,d]=r?.at??[a.x,a.y],f=a.who===`horse-b`;if(r&&u(t.colour,a.x,a.y,Math.min(eb.reach[a.who]??eb.ring,3.6)),f&&s<u8)continue;let p=f?o.data.places[a.place]:{x:c,y:d},m=l(t.sign,t.colour,p.x,p.y,(l8[a.who]??1.6)+(r?.up&&a.who===`horse-a`?r.up:0),i);(a.who===e.who||e.kind===`place`)&&(this.last=m)}}if(this.done){let t=this.done;t.t+=e;let n=s.sign(`tick`,t.colour);n.visible=t.t<1,n.position.copy(t.at),n.position.y+=Math.abs(Math.sin(t.t*6))*.5,n.rotation.y=Math.atan2(i.x-t.at.x,i.z-t.at.z),n.scale.setScalar(Cb(t.t*5,.1,1)*.8),t.t>=1&&(this.fx.sparkle(n.position,14,4),this.done=null)}}},g8=(e,t,n)=>Math.min(n,Math.max(t,e)),_8=(e,t,n)=>e+(t-e)*n,v8=(e,t,n)=>{let r=g8((e-t)/(n-t),0,1);return r*r*(3-2*r)},y8=Math.PI/180,b8=e=>Math.atan2(Math.sin(e),Math.cos(e)),x8=[15,30,45,60,75].map(e=>e*y8),S8=class{constructor(e,t,n=()=>{}){this.land=e,this.emit=n,this.agile=1,this.tour=!0,this.arch=e.items.find(([e])=>e===`rainbow-gate`)?.[2]??e.far+18,this.goals=t.map(t=>{let n=t===`labyrinth`?`labyrinth-door`:t,r=e.points[e.nodes.get(n)];return{id:t,...e.data.places[t],node:n,at:[r.x,r.y],ways:null}}),this.reset()}reset(e=0,t=-this.land.half+24,n=0){Object.assign(this,{t:0,x:e,y:t,turn:n,walk:null,walked:0,skirt:null,low:null,lowGap:99,through:!1,balk:null,jam:0,wedge:null,spot:[e,t],sulk:-99,spin:0,v:0,ford:!1,told:-99,joy:0,pull:0,gait:0,halt:!0,slow:0,tap:-9,energy:a4.full,air:-1,lead:0,wait:null,over:null,idle:9,gap:99,gate:null,end:!1,tired:!1,goal:0,wild:!1,tow:0,flying:!1,height:0,golden:!1,soar:null,done:!1,peace:!1,fall:null,kinds:[],wings:!1,seen:new Set,fruits:this.land.fruits.map(e=>({...e,taken:!1,back:0})),shoes:new Set,thrown:-1,flight:0,cat:null,rest:0,calm:0,look:0,stats:{time:0,metres:0,found:0,clean:0,crashed:0,empty:0,fruit:0,eaten:0,scared:0,caught:0}});for(let e of this.land.gates)e.broken=0;this.aim(0)}get bag(){return this.kinds.length}set bag(e){for(;this.kinds.length<e;)this.kinds.push([`apple`,`orange`,`pear`][this.kinds.length%3]);this.kinds.length=e}save(){let e=e=>Math.round(e*100)/100,{x:t,y:n,turn:r,energy:i,kinds:a,seen:o,stats:s}=this;return{x:e(t),y:e(n),turn:e(r),energy:e(i),kinds:a,seen:[...o],shoes:[...this.shoes],stats:s,fruits:this.fruits.map(e=>e.taken?Math.max(1,Math.round(e.back-this.t)):0)}}load(e){let[t,n]=this.land.push(e.x,e.y,u3.body);this.land.lost(t,n)&&({x:t,y:n}=this.land.points[this.land.nearest(t,n).i]),this.reset(t,n,e.turn),this.energy=g8(e.energy,0,a4.full),this.kinds=e.kinds.filter(e=>[`apple`,`orange`,`pear`].includes(e)).slice(0,a4.bag),this.seen=new Set(e.seen.filter(e=>this.goals.some(t=>t.id===e))),this.shoes=new Set((e.shoes??[]).filter(e=>this.land.shoes[e]));for(let t in this.stats)Number.isFinite(e.stats[t])&&(this.stats[t]=e.stats[t]);this.fruits.forEach((t,n)=>{t.taken=e.fruits[n]>0,t.back=e.fruits[n]})}get lucky(){return this.shoes.size===this.land.shoes.length}get gateNear(){return!this.fall&&!this.walk&&this.air<0&&(!!this.wait||this.gap<Math.max(this.v*1.5,5))}get lowNear(){return!this.fall&&!this.walk&&this.air<0&&this.lowGap<Math.max(this.v*1.5,4.5)}get catNear(){return!!this.cat&&this.thrown<0&&!this.fall&&(this.cat.mode===`pounce`||this.cat.mode===`attack`)}aim(e){this.goal=e%this.goals.length;let t=this.goals[this.goal];this.leadTo(t.at,this.#e(t))}leadTo(e,t){this.to=e,this.toWays=t}#e(e){return e.ways??=this.land.ways(e.node)}next(){this.aim(this.goal+1),this.emit(`goal`)}aimAt(e){this.aim(this.goals.findIndex(t=>t.id===e)),this.emit(`goal`)}way(e){let t=this.#e(this.goals.find(t=>t.id===e));return{metres:this.land.metres(t,this.x,this.y),line:this.land.way(t,this.x,this.y)}}get metres(){let e=Math.hypot(this.to[0]-this.x,this.to[1]-this.y);return e<25?e:Math.max(e,this.land.metres(this.toWays,this.x,this.y))}jump(){if(!(this.fall||this.air>=0||this.wait||this.soar||this.walk||this.tow)){if(this.ford||this.land.stream(this.x,this.y))return this.emit(`denied`,{button:`jump`,why:`careful`});this.gate&&this.gap<Math.max(this.v*1.5,5)+this.v*a4.early?(this.wait=this.gate,this.halt=!1):this.lowNear||this.lowGap<Math.max(this.v*1.5,4.5)+this.v*a4.early?(this.wait=this.low,this.halt=!1):this.halt||this.#t(0)}}#t(e){this.over=this.wait?.low===!0?null:this.wait,this.through=!0,this.wait=null,this.air=e,this.lead=e,this.emit(`jump`,{lead:e})}fruit(){if(this.fall||this.soar||this.walk)return;if(!this.bag)return this.emit(`denied`,{button:`fruit`,why:`none`});if(!this.catNear)return this.cat&&this.cat.mode!==`flee`?void 0:this.energy>a4.full-a4.fruit?this.emit(`denied`,{button:`fruit`,why:`full`}):(this.energy+=a4.fruit,this.stats.eaten++,this.emit(`eat`,{kind:this.kinds.shift()}));let e=this.kinds.shift();this.thrown=0,this.flight=.21+g8(Math.hypot(this.cat.x-this.x,this.cat.y-this.y)/45,.3,.8),this.emit(`throw`,{kind:e,left:this.#f(this.cat.x,this.cat.y)[1]<0})}speed(){if(this.fall||this.soar||this.walk)return;let e=this.t-this.tap<a4.twice,t=this.halt?-1:this.gait;this.tap=e?-9:this.t;let n=e?2:t===1?0:1;n<t?this.slow=this.t+a4.twice:this.energy>=u3.need[n]?(this.slow=0,this.halt=!1,this.#n(n),this.ford&&n&&this.#r()):(this.slow=0,this.emit(`denied`,{button:`speed`,why:this.bag?`hungry`:`tired`}))}#n(e){e!==this.gait&&(this.gait=e,this.emit(`gait`,{gait:e}))}#r(){this.t-this.told>f3.hush&&(this.told=this.t,this.emit(`careful`))}#i(){let{land:e}=this,t=Math.sin(this.turn),n=Math.cos(this.turn),r=r=>e.stream(this.x-t*r,this.y+n*r),i=this.ford;if(this.ford=this.air<0&&(r(0)||r(.9)||r(-.9)),this.ford!==i&&this.emit(this.ford?`ford`:`bank`,{fast:this.gait>0}),this.ford)return this.gait>0&&!i&&this.#r(),f3.speed;if(this.air>=0||this.halt)return 99;for(let e=1.3;e<8;e+=.3)if(r(e))return Math.sqrt(f3.speed**2+2*f3.brake*Math.max(0,e-1.3));return 99}stop(){this.halt=!0,this.slow=0,this.wait=null,this.#n(0)}#a(e,t,n){let r=Math.sin(e),i=Math.cos(e);for(let e=.6;e<=t;e+=.45)if(this.land.blocked(this.x-r*e,this.y+i*e,u3.body-.08,n))return e-.45;return t}step(e){this.t+=e,this.stats.time+=e;let{land:t}=this;if(this.#o(e),this.soar)return this.#c(e);if(this.fall){this.#d(e),this.#h(e);return}if(this.walk)return this.#s(e);if(this.through&&this.air<0&&!this.wait&&!t.blocked(this.x,this.y,u3.body)&&(this.through=!1),this.pull<-.6&&-this.pull>Math.abs(this.joy)&&this.air<0?this.halt||this.stop():this.pull>.6&&this.halt&&!this.balk&&(this.halt=!1),Math.hypot(this.x-this.spot[0],this.y-this.spot[1])>.7||this.air>=0||this.wait?(this.spot=[this.x,this.y],this.jam=0):Math.abs(this.joy)>.3&&(!this.halt||this.pull>.6)&&(this.jam+=e),this.jam>1.8&&!this.wedge){let e=null;for(let t=-12;t<12;t++){let n=t*Math.PI/12,r=this.#a(this.turn+n,5)-Math.abs(n)*.3+(n*this.joy<0?.6:0);(!e||r>e.n)&&(e={n:r,turn:this.turn+n})}this.wedge={turn:e.turn,t:this.t+3.5,x:this.x,y:this.y},this.jam=0}this.wedge&&(this.halt=!1,this.balk=null),this.balk&&(this.pull<.3||Math.abs(b8(this.turn-this.balk.turn))>.5)&&(this.balk=null),this.slow&&this.t>=this.slow&&(this.slow=0,this.#n(+(this.gait===2))),this.energy=Math.min(a4.full,this.energy+e*u3.gain[this.halt||this.ford?0:this.gait]),this.energy<=0&&(this.energy=0,this.#n(1),this.stats.empty++,this.emit(`empty`));let n=this.air>=0||!!this.wait||this.through,r=(this.v<5?u3.turn[0]+(u3.turn[1]-u3.turn[0])*g8((this.v-2.5)/2.5,0,1):u3.turn[1]+(u3.turn[2]-u3.turn[1])*g8((this.v-5)/3,0,1))*y8,i=r*this.agile,a=this.halt?0:Math.max(a4.speed[this.gait],this.wait||this.air>=0?o4.runUp:0),o=-this.joy*i;if(a=Math.min(a,this.wait?99:this.#i(),this.tow||99),this.gap=99,this.gate=null,this.air<0){for(let e of t.gates)if(!(Math.abs(e.x-this.x)+Math.abs(e.y-this.y)>22)){for(let n=.3;n<14;n+=.3)if(t.gateAt(this.x-Math.sin(this.turn)*n,this.y+Math.cos(this.turn)*n)){this.gap=n,this.gate=e;break}}}if(this.lowGap=99,this.low=null,this.air<0)for(let e=.6;e<15;e+=.3){let n=t.lowAt(this.x-Math.sin(this.turn)*e,this.y+Math.cos(this.turn)*e,.45);if(n){this.lowGap=e+.9,this.low=n;break}}let s=this.wait?.low?this.lowGap:this.gap;if(this.idle=this.joy?0:this.idle+e,!this.halt&&!this.wild&&!this.tow&&this.idle>u3.free&&this.air<0){let e=this.#v();e!==null&&(o=g8(b8(e-this.turn)*3.2,-r,r))}let c=Math.abs(this.joy)<.35?this.#g():this.skirt=null;c&&(o=g8(b8(c.turn-this.turn)*3.2,-r,r),c.slow&&(a=Math.min(a,2.6)));let l=this.gate&&!this.halt&&this.air<0&&!this.wait&&this.v>u3.ram&&this.#a(this.turn,this.gap+1.5,!0)>=this.gap+1.5;if(l&&this.gap<1.7)return this.#l(this.gate);if(!this.halt&&this.air<0&&!this.wait&&!l&&!this.wedge){let e=1.4+this.v*.7,t=this.#a(this.turn,e,n);if(t<e){let i=Math.max(e,t*2.2),s=this.joy>.1||Math.abs(this.joy)<=.1&&o<0?-1:1,c=0,l=Math.abs(this.joy)>.3;if(l||!this.gate)for(let e of l?x8:x8.slice(0,3)){for(let t of[s,-s])if(this.#a(this.turn+t*e,i,n)>=i){c=t;break}if(c)break}if(c){let n=r*1.5*g8(1.5-t/e,.5,1.4);o=c*Math.max(n,o*c),a=Math.min(a,Math.max(2.5,t*2.2))}else if(a=Math.min(a,Math.max(0,(t-.7)*2)),t<1&&this.v<1.2){let e=this.gate&&this.gap<4;this.stop(),this.balk={turn:this.turn},this.t-this.sulk>u3.hush&&(this.sulk=this.t,this.emit(`refuse`,{gate:e}))}}}if(this.wedge){let e=this.wedge,t=b8(e.turn-this.turn);this.t>e.t||this.pull<-.6||Math.hypot(this.x-e.x,this.y-e.y)>2?this.wedge=null:(o=g8(t*4,-r*1.5,r*1.5),a=Math.abs(t)>.25?.2:2.5)}this.air>=0&&(o*=.35),this.spin+=(o-this.spin)*Math.min(1,e*9),this.turn=b8(this.turn+this.spin*e),this.v+=g8(a-this.v,-13*e,(this.wait?16:7)*e),this.halt&&this.v<.05&&(this.v=0);let u=this.x,d=this.y,f=u-Math.sin(this.turn)*this.v*e,p=d+Math.cos(this.turn)*this.v*e;if([f,p]=t.push(f,p,u3.body,n),this.v>.2){let e=f-Math.sin(this.turn),r=p+Math.cos(this.turn),[i,a,o]=t.push(e,r,.5,n);o>.001&&(f+=(i-e)*.7,p+=(a-r)*.7)}this.x=f,this.y=p,this.stats.metres+=Math.hypot(f-u,p-d),this.wait&&s<=Math.max(this.v,3)*o4.peak?this.#t(g8(o4.peak-s/Math.max(this.v,3),0,.25)):this.wait&&s>20?this.wait=null:this.air>=0&&(this.air+=e,this.air>o4.time&&(this.air=-1,this.emit(`land`),this.over&&=(this.stats.clean++,this.emit(`clean`),null)));for(let[e,t]of this.goals.entries())if((e===this.goal||!this.seen.has(t.id))&&Math.hypot(t.at[0]-this.x,t.at[1]-this.y)<u3.arrive){let n=e===this.goal,r=!this.seen.has(t.id);if(this.seen.add(t.id),this.stats.found=this.seen.size,n&&!this.tour)this.goal=-1;else if(n){let e=this.goal+1;for(let t=1;t<this.goals.length;t++)if(!this.seen.has(this.goals[(this.goal+t)%this.goals.length].id)){e=this.goal+t;break}this.aim(e)}this.emit(`found`,{place:t,goal:n,all:r&&this.seen.size===this.goals.length})}if(this.bag<a4.bag)for(let e of this.fruits)!e.taken&&this.bag<a4.bag&&Math.hypot(e.x-this.x,e.y-this.y)<a4.pick&&(e.taken=!0,e.back=this.t+u3.grows,this.kinds.push(e.kind),this.stats.fruit++,this.emit(`pick`,{fruit:e}));t.shoes.forEach((e,n)=>{!this.shoes.has(n)&&Math.hypot(e.x-this.x,e.y-this.y)<m3.pick&&(this.shoes.add(n),this.emit(`shoe`,{i:n,n:this.shoes.size,of:t.shoes.length}))});let m=t.deadEnd(this.x,this.y)&&(this.end||Math.abs(b8(this.turn))<1.4)||this.end&&this.y>t.edge-25;m!==this.end&&(this.end=m,m&&!this.golden&&this.emit(`dead-end`)),this.#h(e)}#o(){for(let e of this.land.gates)e.broken&&this.t>e.broken&&Math.hypot(e.x-this.x,e.y-this.y)>u3.hidden&&(e.broken=0,this.emit(`mended`,{gate:e}));for(let e of this.fruits)e.taken&&this.t>e.back&&Math.hypot(e.x-this.x,e.y-this.y)>u3.hidden&&(e.taken=!1)}goTo(e){this.walk=e,this.walked=0,this.wait=this.over=null,this.joy=this.pull=0}#s(e){let[[t,n]]=this.walk,r=Math.hypot(t-this.x,n-this.y),i=b8(Math.atan2(-(t-this.x),n-this.y)-this.turn);if(this.joy=this.pull=this.spin=0,this.halt=!1,this.gait=0,r<.5||(this.walked+=e)>5){this.walk.shift(),this.walked=0,this.walk.length||(this.walk=null,this.stop());return}this.turn=b8(this.turn+g8(i,-2.8*e,2.8*e)),this.v+=g8((Math.abs(i)<.7?2.8:.5)-this.v,-13*e,7*e);let a=this.x-Math.sin(this.turn)*this.v*e,o=this.y+Math.cos(this.turn)*this.v*e;[this.x,this.y]=this.land.push(a,o,.6)}fly(){this.walk=null,this.soar={t:0,line:!1,on:-1,ate:0},this.stop(),this.joy=this.pull=0,this.emit(`soar`)}#c(e){let t=this.soar,{land:n}=this,r=n.data.exit.x,i=n.edge-g3.stand;t.t+=e,this.spin=0,this.halt=!0,this.gait=0;let a=g3.plank*v8(this.y,n.edge-3.6,n.edge-2.6),o=(t,n,r)=>{let i=b8(Math.atan2(-(t-this.x),n-this.y)-this.turn);this.turn=b8(this.turn+g8(i,-2.6*e,2.6*e)),this.v+=g8((Math.abs(i)<.6?r:Math.min(r,.5))-this.v,-13*e,7*e),this.x-=Math.sin(this.turn)*this.v*e,this.y+=Math.cos(this.turn)*this.v*e,this.stats.metres+=this.v*e};if(t.on<0){t.line||=Math.abs(r-this.x)<.5,this.height=a;let e=i-this.y;t.line?e>.05?o(r,this.y+2,Math.min(g3.ride,.4+e*1.6)):t.on=0:o(r,n.edge-7,g3.ride);return}t.on+=e,t.ate<3&&t.on>g3.first+t.ate*g3.every&&this.emit(`bite`,{n:++t.ate});let s=t.on-g3.first-2*g3.every-g3.wings;!this.wings&&s>0&&(this.wings=!0,this.golden=!1,this.emit(`golden`));let c=g3.lift*v8(s,g3.up,g3.up+.8);s>g3.go&&(this.halt=!1,this.gait=2),o(r,this.y+14,s>g3.go?c4.speed:0),this.flying=c>.05&&this.y<n.far+5,this.height=Math.max(a*(1-v8(this.y,i+1,i+3)),(c+(c4.high-g3.lift)*v8(this.y,i,i+9))*(1-v8(this.y,n.far-9,n.far+5))),!this.done&&this.y>this.arch+.5&&(this.done=!0,this.emit(`finish`))}#l(e){e.broken=this.t+u3.mend,this.gate=null,this.gap=99,this.stats.crashed=(this.stats.crashed??0)+1,this.emit(`crash`,{gate:e,turn:this.turn}),this.#u(`gate`)}#u(e=`cat`){this.fall={t:0,why:e,rest:s4.sit[e],v:this.v,act:`fall`},this.air=-1,this.wait=this.over=null,this.stop(),this.spin=0,this.energy=Math.max(0,this.energy-a4.crash),this.emit(`fall`,{why:e})}#d(e){let t=this.fall;t.t+=e,this.v=t.v*Math.max(0,.55-t.t*2.2),[this.x,this.y]=this.land.push(this.x-Math.sin(this.turn)*this.v*e,this.y+Math.cos(this.turn)*this.v*e,u3.body),t.act=t.t<s4.fall?`fall`:t.t<s4.fall+t.rest?`sit`:`climb`,t.t>s4.fall+t.rest+s4.climb&&(this.fall=null,this.v=0,this.emit(`up`))}#f(e,t){let n=Math.sin(this.turn),r=Math.cos(this.turn),i=e-this.x,a=t-this.y;return[-i*n+a*r,i*r+a*n]}#p(e,t){let n=Math.sin(this.turn),r=Math.cos(this.turn);return[this.x-n*e+r*t,this.y+r*e+n*t]}#m(){let{land:e}=this,t=e.data.cheetah,[n,r]=this.#p(this.v*2,0),i=null,a=p3.near;for(let[o,s]of e.grass){let[c,l]=this.#f(o,s),u=Math.hypot(c,l);if(c<0||u<a||u>p3.far||Math.abs(l)>c*.36||Math.hypot(o-t.x,s-t.y)>t.r)continue;let d=!0;for(let t=0;t<=1&&d;t+=.05)d=!e.blocked(o+(n-o)*t,s+(r-s)*t,.5);d&&(i=[o,s],a=u)}return i}#h(e){let t=this.land.data.cheetah;if(!this.cat){this.rest-=e;let n=Math.hypot(this.x-t.x,this.y-t.y)<t.r-4;if(this.calm=n&&this.v>2?this.calm+e:0,this.peace||this.rest>0||this.calm<p3.calm||this.fall||this.air>=0||(this.look-=e)>0)return;this.look=.25;let r=this.#m();if(!r)return;let i=Math.atan2(r[0]-this.x,this.y-r[1]);this.cat={mode:`pounce`,t:0,x:r[0],y:r[1],from:r,turn:i,side:1,speed:0},this.emit(`cat`,{cat:this.cat});return}let n=this.cat;n.t+=e;let r=e=>{n.mode=e,n.t=0,this.emit(`cat-`+e,{cat:n})},i=(t,r)=>{n.turn+=b8(t-n.turn)*Math.min(1,e*r)},a=()=>Math.atan2(n.x-this.x,this.y-n.y);if(n.mode===`pounce`){let t=g8((n.t-.5)/.4,0,1)*2.5,o=a();n.x=n.from[0]-Math.sin(o)*t,n.y=n.from[1]+Math.cos(o)*t,i(o,9),this.thrown>=0&&(this.thrown=Math.min(this.thrown+e,this.flight-.05)),n.t>=p3.pounce&&(n.from=[n.x,n.y],r(`attack`))}else if(n.mode===`attack`){let t=g8(n.t/p3.run,0,1),[o,s]=this.#p(1.9,_8(-2.6,-1.3,v8(t,.7,1))),[c,l]=this.#f(_8(n.from[0],o,t),_8(n.from[1],s,t)),u=Math.max(2.6,c*.4),d=g8(l,-u,u)-l;n.shift=(n.shift??0)+g8(d-(n.shift??0),-(14+Math.abs(c)*.6)*e,(14+Math.abs(c)*.6)*e),[n.x,n.y]=this.#p(c,l+n.shift),i(a(),9),this.thrown>=0?(this.thrown+=e,this.thrown>=this.flight&&(this.thrown=-1,n.side=this.#f(n.x,n.y)[1]<0?-1:1,this.stats.scared++,r(`hit`),this.emit(`splat`,{cat:n}))):t>=1&&this.air<0&&(n.from=[n.x,n.y],this.stats.caught++,r(`arrive`),this.emit(`caught`),this.#u())}else if(n.mode===`hit`){let[t,a]=this.#f(n.x,n.y);t>-3&&(t<6&&(t=Math.min(6,t+(this.v+7)*e)),a+=(2.2*n.side-a)*Math.min(1,e*3),[n.x,n.y]=this.#p(t,a)),n.t>1.9&&i(this.turn-n.side*.4,n.t<2.167?8:14),n.t>2.55&&r(`flee`)}else if(n.mode===`arrive`){let e=v8(n.t,0,1),[t,a]=this.#p(1.15,-2.45);n.x=_8(n.from[0],t,e),n.y=_8(n.from[1],a,e),i(this.turn-2.06,6),n.t>s4.fall+s4.sit.cat-.8&&r(`leave`)}else n.mode===`leave`?(i(this.turn+.5,12),n.t>.6&&r(`flee`)):(n.speed=_8(9,16,g8(n.t/.35,0,1))*(1-.7*v8(n.t,p3.dash-.1,p3.dash+.3)),n.x-=Math.sin(n.turn)*n.speed*e,n.y+=Math.cos(n.turn)*n.speed*e,n.t>p3.dash+.45&&(r(`gone`),this.cat=null,this.rest=p3.rest,this.calm=0))}#g(){let{land:e}=this;if(this.wait||this.air>=0||this.halt)return this.skirt=null;let t=({l:e,f:t})=>{let n=Math.sin(e.turn),r=Math.cos(e.turn),i=this.x-e.x,a=this.y-e.y;return[(a*r-i*n)*t,i*r+a*n]};if(!this.skirt)for(let n of e.logs){if(Math.abs(n.x-this.x)+Math.abs(n.y-this.y)>14)continue;let r=Math.cos(this.turn-n.turn),i={l:n,f:Math.sign(r),side:1},[a,o]=t(i);if(!(Math.abs(r)<.5||a>-.3||a<-2.8-this.v*.45||Math.abs(o)>2.4)){i.side=o<0?-1:1,(t=>!e.blocked(n.x+Math.cos(n.turn)*2.9*t,n.y+Math.sin(n.turn)*2.9*t,u3.body))(i.side)||(i.side=-i.side),this.skirt=i;break}}let n=this.skirt;if(!n)return null;let[r,i]=t(n);if(r>5.5||r<-9||Math.abs(i)>6)return this.skirt=null;let[a,o]=r<.7?[1,n.side*2.9]:[7.5,0],{l:s,f:c}=n,l=Math.sin(s.turn),u=Math.cos(s.turn),d=s.x-l*a*c+u*o,f=s.y+u*a*c+l*o;return{turn:Math.atan2(-(d-this.x),f-this.y),slow:r<.7}}#_(e,t){let{points:n}=this.land,r=n[e];for(let r=0,i=e;r<14;r++){let e=n[t].next.find(e=>e!==i);if(e===void 0)break;i=t,t=e}return Math.cos(b8(Math.atan2(-(n[t].x-r.x),n[t].y-r.y)-this.turn))}#v(){let{points:e}=this.land,{i:t,d:n}=this.land.near(this.x,this.y);if(n>u3.road)return null;let r=(t,n)=>{let r=e[t],i=e[n];return Math.cos(b8(Math.atan2(-(i.x-r.x),i.y-r.y)-this.turn))},i=-1,a=3+this.v*.55;for(let n=0;n<a;n++){let a=-1,o=n?.1:.4;for(let n of e[t].next)if(n!==i){let i=e[t].next.length>2?this.#_(t,n):r(t,n);i>o&&(o=i,a=n)}if(a<0){if(!n)return null;break}i=t,t=a}return Math.atan2(-(e[t].x-this.x),e[t].y-this.y)}},C8=e=>document.getElementById(e),Y=(e,t,n)=>{let r=document.createElement(e);return t&&(r.className=t),n!==void 0&&(r.textContent=n),r},w8=`#E86FA6`,T8={wolf:`boy`,cows:`cow-hay`,friend:`girl`,coach:`king`,fawn:`fawn`},E8=class{constructor({quests:e,ride:t,land:n,portrait:r,small:i,act:a}){Object.assign(this,{quests:e,ride:t,land:n,portrait:r,small:i,act:a}),this.box=C8(`page`),this.paper=C8(`paper`);for(let e of[`map`,`bag`,`quests`])C8(`nav-`+e).firstElementChild.innerHTML=i6(e)}hide(){this.box.hidden=!0,this.portrait.hide(),this.paper.replaceChildren(),this.paper.className=``}#e(e,t){this.portrait.hide(),this.paper.replaceChildren(),this.paper.className=e,this.paper.style.setProperty(`--q`,t??`#23415C`),this.box.hidden=!1}#t(e,t=e){let n=Y(`div`,`seek`),r=Y(`div`,`view`);return n.append(r,Y(`b`,``,q.names[e])),queueMicrotask(()=>this.portrait.show(t,r)),n}#n(e){let t=Y(`ol`,`tasks`);return e.tasks.forEach((n,r)=>{let i=e.state===`done`||e.state===`on`&&r<e.task,a=Y(`li`,i?`ok`:e.state===`on`&&r>e.task?`later`:``);a.append(Y(`i`,``,i?`✓`:r+1),Y(`span`,``,q.quests[e.id].tasks[r]+(e.state===`on`&&r===e.task&&!n.steps&&n.who.length>1&&n.do===`find`?` (${q.count(e.found.length,n.who.length)})`:``))),t.append(a)}),t}#r(e){let t=Y(`h2`);return t.innerHTML=t6(e.sign,e.colour),t.append(q.quests[e.id].name),t}#i(e,t,n,r=500){let i=Y(`button`,t,e);return i.disabled=r>0,r&&setTimeout(()=>{i.disabled=!1,t===`go`&&!this.box.hidden&&i.focus({preventScroll:!0})},r),i.onclick=n,i}#a(e){if(e.state===`new`)return e.asks;if(e.state===`done`)return T8[e.id];let t=e.tasks[e.task],n=(t.steps?.[e.step]??t).who.filter(t=>!e.found.includes(t));return n[0]===`pen`?`farmer`:n[0]}card(e){if(!e.quest)return this.#o(e);let t=e.quest,n=Y(`div`,`text`),r=Y(`div`,`foot`),i=Y(`div`,`reward`);if(this.#e(`card `+e.kind,t.colour),e.kind===`ask`)i.innerHTML=`<span>${q.page.reward}</span>`+this.#s(),n.append(this.#r(t),Y(`p`,``,q.story[t.id]),this.#n(t)),r.append(i,this.#i(q.page.later,`soft`,this.act.later),this.#i(q.page.yes,`go`,this.act.yes)),this.paper.append(this.#t(e.who),n,r);else if(e.kind===`talk`){let i=q.quests[t.id],a=i.steps?i.steps[t.task][t.step+1]??i.steps[t.task+1]?.[0]:i.tasks[t.task+1];if(n.append(this.#r(t),Y(`p`,`says`,q.talk[e.who][0])),e.gives){let t=Y(`div`,`gift`);t.innerHTML=`<span class="slot"><img alt="" src="${this.small.pictures[e.gives]}"></span>`,t.append(Y(`span`,``,q.gets[e.gives])),n.append(t)}a&&n.append(Y(`p`,`next`,q.page.next(a))),r.append(this.#i(q.talk[e.who][1],`go`,this.act.ok)),this.paper.append(this.#t(e.who),n,r)}else{let[e,i]=q.end[t.id],a=Y(`h2`);a.innerHTML=t6(`tick`,t.colour),a.append(e),n.append(a,Y(`p`,``,i));let o=Y(`div`,`gift`);o.innerHTML=`<span class="parts">${this.small.parts(this.quests.apples)}</span>`,o.append(Y(`span`,``,this.quests.flies?q.page.allGolden:q.page.oneGolden(q.count(this.quests.apples,3)))),n.append(o),r.append(this.#i(q.page.hooray,`go`,this.act.ok)),this.paper.append(this.#t(T8[t.id]),n,r)}}#o(e){let t=Y(`div`,`text`),n=Y(`div`,`foot`),r=q.cards,i=Y(`h2`);e.kind===`race`||e.kind;let a=(n,r,a,o,s)=>{this.#e(`card `+e.kind,r),n&&(i.innerHTML=t6(n,r)),i.append(a),t.append(i,Y(`p`,s?`says`:``,o))},o=(e,t)=>n.append(this.#i(e,`soft`,this.act.later),this.#i(t,`go`,this.act.yes));if(e.kind===`fly`){let[n,i,s]=e.again?r.again:r.fly;a(``,`#C98A1B`,n,i);let c=Y(`div`,`gift`);c.innerHTML=`<span class="parts">${this.small.parts(3)}</span>`,t.append(c),o(q.page.later,s)}else if(e.kind===`race`)a(`shoe`,w8,r.race[e.to],r.race.says,!0),o(q.page.later,r.race.yes);else if(e.kind===`raced`){let[n,i]=e.won?r.won:r.lost;a(`shoe`,w8,n,i),!e.first&&(e.best||e.faster)&&t.append(Y(`p`,`better`,e.best?r.best:r.faster)),o(r.enough,r.back)}else{a(`tick`,`#C98A1B`,...r.lucky);let e=Y(`div`,`slots eight`);e.append(...Array.from({length:8},()=>{let e=Y(`span`,`slot`);return e.innerHTML=`<img alt="" src="${this.small.pictures.horseshoe}">`,e})),t.append(e),n.append(this.#i(q.page.hooray,`go`,this.act.ok))}this.paper.append(this.#t(e.who,e.kind===`fly`?`pegasus`:e.who),t,n)}#s(){return`<span class="parts one"><span class="have"><img alt="${q.ui.goldenOne}" src="${this.small.golden}"></span></span>`}info(e){let t=Y(`div`,`text`),n=Y(`div`,`foot`);this.#e(`card ask`,e.colour),t.append(this.#r(e),Y(`p`,``,q.story[e.id]),this.#n(e)),n.append(this.#i(q.page.toMap,`soft`,()=>this.act.map(e.start),0),this.#i(q.page.showWay,`go`,()=>this.act.rideTo(e.start),0)),this.paper.append(this.#t(e.asks),t,n)}list(e=this.quests.active??this.quests.list.find(e=>e.state!==`done`)?.id??this.quests.list[0].id){let t=this.quests.quest(e),n=Y(`div`,`names`),r=Y(`div`,`text`);this.#e(`list`,t.colour);for(let t of this.quests.list){let r=Y(`button`,(t.id===e?`sel `:``)+`is-`+t.state);r.innerHTML=t6(t.state===`new`?`new`:t.state===`done`?`tick`:t.sign,t.colour);let i=Y(`span`,``,q.quests[t.id].name);i.append(Y(`small`,``,t.state===`new`?q.newAt(t.start):t.state===`done`?q.page.done:t.id===this.quests.active?q.page.active(t.task+1):q.page.task(t.task+1))),r.append(i),r.setAttribute(`aria-pressed`,t.id===e),r.onclick=()=>{t.state===`on`&&this.act.choose(t.id),this.list(t.id)},n.append(r)}if(r.append(Y(`h2`,``,q.quests[t.id].name),this.#n(t)),t.state===`done`)r.append(Y(`p`,``,q.end[t.id][1]));else{let e=this.quests.targets(t)[0];r.append(this.act.map?this.#i(q.page.onMap,`blue`,()=>this.act.map(e.place),0):this.#i(q.page.showWay,`blue`,()=>this.act.way(t),0))}this.paper.append(n,r,this.#t(this.#a(t)))}bag(){this.#e(`bag`);let{kinds:e}=this.ride,t=this.small.pictures,n=(e,t=``,n)=>{let r=Y(`span`,`slot `+t);if(n&&r.style.setProperty(`--q`,n),e){let t=new Image;t.src=e,t.alt=``,r.append(t)}return r},r=(e,t)=>{let n=Y(`div`,`slots `+e);return n.append(...t),n},i=this.quests.things,a=Y(`p`,`note`,q.page.note),o=(i?[0,1,2,3,4].map(e=>i[e]??{}):this.quests.list.map(e=>({id:this.quests.thing(e),colour:e.colour}))).map(({id:e,colour:r})=>{if(!e)return n(null,`no`);let i=Y(`button`,`slot thing`);return i.style.setProperty(`--q`,r),i.innerHTML=`<img alt="${q.things[e]}" src="${t[e]}">`,i.onclick=()=>{a.textContent=q.things[e]},i}),s=Y(`div`,``),c=Y(`div`,``),l=Y(`span`,`parts wide`);l.innerHTML=this.small.parts(this.quests.apples),s.append(Y(`h2`,``,q.page.forQuests),r(i?`five`:`three`,o)),c.append(Y(`h2`,``,q.page.golden(q.count(this.quests.apples,3))),l);let u=Y(`div`,`two`);if(u.append(s,c),i){this.paper.append(u,a);return}let{shoes:d}=this.ride,f=this.land.shoes.length;this.paper.append(Y(`h2`,``,q.page.fruit(q.count(e.length,6))),r(`six`,Array.from({length:6},(r,i)=>n(e[i]?t[e[i]]:null,e[i]?``:`no`))),u,Y(`h2`,``,q.page.shoes(q.count(d.size,f))),r(`eight`,Array.from({length:f},(e,r)=>n(r<d.size?t.horseshoe:null,r<d.size?``:`no`))),a)}},ex={wolf:{rest:`sit`,jokes:[`scratch`],high:1.36},boy:{rest:`stand`,jokes:[`tail`,`wave`],high:1.41},witch:{rest:`stand`,jokes:[`brew`,`brew`,`forget`],pause:1.2,always:!0,high:2.15},farmer:{rest:`stand`,jokes:[`call`],later:[`spill`,`wave`],comes:`milk`,pause:5,always:!0,high:1.76},miller:{rest:`stand`,jokes:[`ring`,`sneeze`,`ring`],later:[`sneeze`,`wave`,`wave`],goes:`bell`,pause:8,always:!0,high:1.85},grandma:{rest:`stand`,jokes:[`knit`,`knit`,`measure`],goes:`wool`,pause:.8,always:!0,high:1.8},bird:{file:`blue-bird`,rest:`stand`,jokes:[`sing`,`worry`],later:[`sing`],goes:`ribbon`,first:.5,pause:4,always:!0,high:.96}},tx=.55,nx=[`walk`,`trot`,`gallop`],rx=[2.5,5,8],{clamp:ix}=Sn,ax=new _o(new U(0,1.1,0),2.6);function ox(e){return e.scene.traverse(e=>{e.isSkinnedMesh&&(e.frustumCulled=!0,e.boundingSphere=ax.clone())}),e}var sx=new Map,cx={"cow-hay":[`hay`,`hay_back`,`hay_stalk`],"cow-willow":[`reeds`],"cow-bees":[`bees`]},lx=[`walk`,`trot`,`gallop`],ux=[2.5,5,6.5],dx=[[`mane-flowers`,`neck`],[`tail-ribbon`,`tail`]];function fx(e,t){let n=new bi,r=()=>{};if(t===`girl`){let t=e.files[`black-horse`],i=ox(new t3({add(){}},{scene:y6(t.scene),animations:t.animations}));i.scene.position.z=.55,n.add(i.group),i.play(`stand`,0);let a=!1,o=0;return r=(e,t,{v:n=0,air:r=-1,happy:s=!1,waits:c=!1,alone:l=!1}={})=>{let u=c||l;if(r>=0)o=0,a||i.play(`jump`,.08,{once:!0,from:r}),a=!0;else{a=!1;let e=n<.4?-1:n<3.6?0:n<6.4?1:2;e>=0?(o=0,i.play(nx[e],.2,{speed:ix(n/rx[e],.7,1.4)})):s?(o=0,i.play(`happy`,.2)):o>0?(o-=t)<=.1&&(o=0,i.play(`stand`,.1)):i.play(u?`cards`:`stand`,.25)}if(i.mixer.update(t),!u)for(let e of[`cards`,`card_horse`])i.bone(e).scale.setScalar(.001)},{o:n,pose:r,act:e=>{i.now=null;for(let e of Object.values(i.actions))e.fadeOut(.12);i.play(e,0,{once:!0}),i.actions[e].fadeIn(.12),o=i.clips.find(t=>t.name===e).duration},bone:e=>i.bone(e),high:2.6}}if(t===`horse`||t===`pegasus`){let i=e.files[`horse-rider`],a=ox(new t3({add(){}},{scene:y6(i.scene),animations:i.animations})),o=[`winginR`,`winginL`,`fruitbagR`,`fruitbagL`,`fruit`];a.scene.position.z=.55;for(let e of a.clips)e.tracks=e.tracks.filter(e=>!o.some(t=>e.name===t+`.scale`));n.add(a.group),a.play(`stand`,0);let s=function(e,t){let n=dx.map(([n,r])=>{let i=e.mesh(n);return i.rotation.x=Math.PI/2,i.visible=!1,t.bone(r).add(i),i});return e=>{for(let t of n)t.visible=e}}(e,a);return r=(e,n,{lucky:r=!1}={})=>{a.mixer.update(n);let i=t===`pegasus`?Math.min(1,Math.max(.001,e-.6)):.001;for(let e of o)a.bone(e).scale.setScalar(e.startsWith(`wing`)?i:.001);s(r)},{o:n,pose:r,high:2.6}}if(ex[t]){let{rest:i,jokes:a,high:o,pause:s=6,always:c,later:l,comes:u,goes:d,first:f=.8,file:p=t}=ex[t],m=e.files[p],h=ox(new t3({add(){}},{scene:y6(m.scene),animations:m.animations}));n.add(h.group),h.play(i,0);let g=0,_=f,v=0,y=e=>{C.did=e,h.now=null;for(let e of Object.values(h.actions))e.fadeOut(.12);h.play(e,0,{once:!0}),h.actions[e].fadeIn(.12),g=h.clips.find(t=>t.name===e).duration};r=(e,t,{happy:n=!1,alone:r=!1,turned:o=!1,flies:u=!1}={})=>{if(u)g=0,h.play(`fly`,.15);else if(n)g=0,h.play(`happy`,.2);else if(g>0)(g-=t)<=.1&&(g=0,h.play(i,.1));else if(h.play(i,.2),(r||c)&&(_-=t)<0){_=s;let e=o&&l?l:a;y(e[v++%e.length])}if(h.mixer.update(t),S?.(e),b){let e=o===!!d;e?h.bone(b).scale.setScalar(.001):x&&h.bone(b).scale.setScalar(1),x=e}};let b=u??d,x=!1,S=null;if(t===`witch`){let t=e.files[`witch-pot`].scene.clone();t.position.set(.7,0,-.5),t.traverse(e=>{e.isMesh&&(e.castShadow=e.receiveShadow=!0)}),n.add(t);let r=[1,2,3].map(e=>t.getObjectByName(`witch-pot_bubble`+e));S=e=>r.forEach((t,n)=>{let r=(e*(.45+n*.13)+n*.37)%1;t.position.y=tx+Math.max(0,r-.6)*.7,t.scale.setScalar(r>.94?.001:.35+r*.9)})}let C={o:n,pose:r,act:y,did:null,bone:e=>h.bone(e),high:o};return C}if(t.startsWith(`cow`))return function(e,t){let n=e.files.cow,r=new bi,i=ox(new t3({add(){}},{scene:y6(n.scene),animations:n.animations})),a=Object.entries(cx).flatMap(([e,n])=>e===t?[]:n),o=t.length%3;(function(e,t,n){let r=null;if(e.scene.traverse(e=>{e.isSkinnedMesh&&(r=e)}),!sx.has(t)){let i=r.skeleton.bones,a=new Set;for(let t of n)e.bone(t).traverse(e=>a.add(i.indexOf(e)));let o=r.geometry,s=o.attributes.skinIndex,c=o.index.array,l=[];for(let e=0;e<c.length;e+=3)a.has(s.getX(c[e]))||l.push(c[e],c[e+1],c[e+2]);let u=new es;for(let[e,t]of Object.entries(o.attributes))u.setAttribute(e,t);u.setIndex(l),sx.set(t,u)}r.geometry=sx.get(t)})(i,t,a),r.add(i.group),i.play(`stand`,0);let s=0,c=o*2.5,l=2.5,u=e=>{if(!(d.v>.4)){i.now=null;for(let e of Object.values(i.actions))e.fadeOut(.12);i.play(e,0,{once:!0}),i.actions[e].fadeIn(.12),s=i.clips.find(t=>t.name===e).duration}},d={o:r,pose:(e,t,{v:n=0,happy:r=!1,alone:a=!1,deep:o=!1}={})=>{if(d.v=n,n>.4){s=0;let e=n<3.6?0:n<5.8?1:2;i.play(lx[e],.25,{speed:ix(n/ux[e],.45,1.4)})}else r?(s=0,i.play(`happy`,.25)):s>0?(s-=t)<=.1&&(s=0,i.play(`stand`,.1)):(c+=t,i.play(!a&&!o&&c%14>6?`eat`:`stand`,.5),a&&(l-=t)<0&&(l=7,u(`moo`)));i.mixer.update(t)},act:u,v:0,bone:e=>i.bone(e),high:1.6};return d}(e,t);let i=e.mesh(`purple-apple`);return i.receiveShadow=!0,i.scale.setScalar(1.3),n.add(i),r=(e,t)=>{i.position.y=.2+Math.sin(e*2)*.08,n.rotation.y+=t*1.2},{o:n,pose:r,high:1.55}}var px=class{constructor(e,t=()=>!1,n=()=>{},r=()=>!1,i=fx){this.story=t,this.lucky=r,this.make=i,this.tell=n,this.models=e,this.cast=new Map;let a=this.canvas=document.createElement(`canvas`);a.className=`model`;let o=this.renderer=new xv({canvas:a,antialias:!0,alpha:!0});o.shadowMap.enabled=!0;let s=this.scene=new na;this.camera=new Sp(30,1,.1,60);let c=this.ground=new oc(new rd(1.35,1.35,.2,40),new Td({color:`#7FB347`}));c.position.y=-.1,c.receiveShadow=!0,s.add(c);for(let[t,n,r]of[[`grass-tuft_a`,-1,.3],[`grass-tuft_b`,1.05,.1],[`flowers_loose-white`,-.85,-.6],[`flowers_loose-blue`,.95,-.5]]){let i=e.mesh(t);i.position.set(n,.1,r),c.add(i)}let l=new nm(`#FFF0D2`,3.1);l.position.set(-3,6,5),l.castShadow=!0,l.shadow.mapSize.setScalar(1024),Object.assign(l.shadow.camera,{left:-3,right:3,top:3,bottom:-3}),l.shadow.normalBias=.02,s.add(l,new up(`#E4F0FF`,`#B9B58A`,2.5));let u=null;a.addEventListener(`pointerdown`,e=>{u=e.clientX,a.setPointerCapture(e.pointerId)}),a.addEventListener(`pointermove`,e=>{u!==null&&(this.turned+=(e.clientX-u)*.012,u=e.clientX)});for(let e of[`pointerup`,`pointercancel`])a.addEventListener(e,()=>{u=null})}show(e,t){this.hide(),this.cast.has(e)||this.cast.set(e,this.make(this.models,e));let n=this.now=this.cast.get(e);this.scene.add(n.o),n.o.rotation.y=0,this.turned=0,this.id=e,t.prepend(this.canvas);let r=[`girl`,`horse`,`pegasus`].includes(e),i=n.wide??(r?1.75:e.startsWith(`cow`)?1.25:1);this.ground.scale.set(i,1,i);let a=Math.max(n.high,1.15)*(r?1.12:e.startsWith(`cow`)?1.4:n.wide??1);this.camera.position.set(0,a*.5+.75*a,a*2.75),this.camera.lookAt(0,a*.42,0);let o=performance.now(),s=o,c=r=>{if(this.now!==n)return;requestAnimationFrame(c);let i=t.clientWidth,a=t.clientHeight,l=Math.min(2,devicePixelRatio);if(!i||!a)return;this.size!==i+`x`+a&&(this.size=i+`x`+a,this.renderer.setPixelRatio(l),this.renderer.setSize(i,a,!1),this.camera.aspect=i/a,this.camera.updateProjectionMatrix());let u=(r-s)/1e3,d=Math.min(.05,(r-o)/1e3);o=r,n.pose(u,d,{alone:!0,turned:this.story(e),lucky:this.lucky()}),n.did&&=(this.tell(n.did),null),n.o.rotation.y=Math.PI-.45+(e===`horse`?u*.8:Math.sin(u*.5)*.35)+this.turned,this.renderer.render(this.scene,this.camera)};requestAnimationFrame(c)}hide(){this.now&&this.scene.remove(this.now.o),this.now=null,this.canvas.remove()}};function mx(e,t,n){let r=new xv({antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),i={};r.setSize(128,128);for(let[a,o]of[[`golden`,`golden-apple`],...Object.entries(t),...n.map(e=>[e,e+`_path`])]){let n=new na,s=o===`golden-apple`?e.files[o].scene.children[0].clone(!0):e.mesh(o,!1);a===`golden`&&s.traverse(e=>{/wing/.test(e.name)&&(e.visible=!1)}),s.position.set(0,0,0),n.add(s),s.updateMatrixWorld(!0);let c=a===`golden`?new _a().setFromObject(s.isMesh?new oc(s.geometry):s):new _a().setFromObject(n),l=c.getCenter(new U),u=c.getSize(new U).length()*(a===`golden`?.36:.42),d=new nm(`#FFF1D8`,3);d.position.set(-3,5,4),n.add(d,new up(`#DCE8F4`,`#A9B58A`,2.4));let f=new em(-u,u,u,-u,.1,300);f.position.copy(l).add(a===`golden`?new U(0,4,60):a in t?new U(-12,12,40):new U(-14,22,40)),f.lookAt(l),r.render(n,f),i[a]=r.domElement.toDataURL()}return r.dispose(),r.forceContextLoss(),i}var hx=(e,t)=>[0,1,2].map(n=>`<span class="${n<t?`have`:``}"><img alt="" src="${e}"></span>`).join(``);new Int32Array(new Float64Array(1).buffer);function gx(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}var _x=class extends np{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new wx(e)}),this.register(function(e){return new Tx(e)}),this.register(function(e){return new Ex(e)}),this.register(function(e){return new c5(e)}),this.register(function(e){return new l5(e)}),this.register(function(e){return new u5(e)}),this.register(function(e){return new t5(e)}),this.register(function(e){return new n5(e)}),this.register(function(e){return new r5(e)}),this.register(function(e){return new i5(e)}),this.register(function(e){return new Cx(e)}),this.register(function(e){return new a5(e)}),this.register(function(e){return new e5(e)}),this.register(function(e){return new s5(e)}),this.register(function(e){return new o5(e)}),this.register(function(e){return new xx(e)}),this.register(function(e){return new d5(e,bx.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new d5(e,bx.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new f5(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=rm.extractUrlBase(e);a=rm.resolveURL(t,this.path)}else a=rm.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new ap(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===p5){try{a[bx.KHR_BINARY_GLTF]=new g5(e)}catch(e){r&&r(e);return}i=JSON.parse(a[bx.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new p7(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case bx.KHR_MATERIALS_UNLIT:a[t]=new Sx;break;case bx.KHR_DRACO_MESH_COMPRESSION:a[t]=new _5(i,this.dracoLoader);break;case bx.KHR_TEXTURE_TRANSFORM:a[t]=new v5;break;case bx.KHR_MESH_QUANTIZATION:a[t]=new y5;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function vx(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function yx(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var bx={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},xx=class{constructor(e){this.parser=e,this.name=bx.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new K(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],xt);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:(o=new nm(s)).target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new Ep(s),o.distance=c;break;case`spot`:o=new wp(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),s7(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},Sx=class{constructor(){this.name=bx.KHR_MATERIALS_UNLIT}getMaterialType(){return hs}extendParams(e,t,n){let r=[];e.color=new K(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],xt),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,bt))}return Promise.all(r)}},Cx=class{constructor(e){this.parser=e,this.name=bx.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=yx(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},wx=class{constructor(e){this.parser=e,this.name=bx.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return yx(this.parser,e,this.name)===null?null:wd}extendMaterialParams(e,t){let n=yx(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new H(e,e)}return Promise.all(r)}},Tx=class{constructor(e){this.parser=e,this.name=bx.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return yx(this.parser,e,this.name)===null?null:wd}extendMaterialParams(e,t){let n=yx(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},Ex=class{constructor(e){this.parser=e,this.name=bx.KHR_MATERIALS_DISPERSION}getMaterialType(e){return yx(this.parser,e,this.name)===null?null:wd}extendMaterialParams(e,t){let n=yx(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},e5=class{constructor(e){this.parser=e,this.name=bx.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return yx(this.parser,e,this.name)===null?null:wd}extendMaterialParams(e,t){let n=yx(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},t5=class{constructor(e){this.parser=e,this.name=bx.KHR_MATERIALS_SHEEN}getMaterialType(e){return yx(this.parser,e,this.name)===null?null:wd}extendMaterialParams(e,t){let n=yx(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new K(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],xt)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,bt)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},n5=class{constructor(e){this.parser=e,this.name=bx.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return yx(this.parser,e,this.name)===null?null:wd}extendMaterialParams(e,t){let n=yx(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},r5=class{constructor(e){this.parser=e,this.name=bx.KHR_MATERIALS_VOLUME}getMaterialType(e){return yx(this.parser,e,this.name)===null?null:wd}extendMaterialParams(e,t){let n=yx(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new K().setRGB(i[0],i[1],i[2],xt),Promise.all(r)}},i5=class{constructor(e){this.parser=e,this.name=bx.KHR_MATERIALS_IOR}getMaterialType(e){return yx(this.parser,e,this.name)===null?null:wd}extendMaterialParams(e,t){let n=yx(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},a5=class{constructor(e){this.parser=e,this.name=bx.KHR_MATERIALS_SPECULAR}getMaterialType(e){return yx(this.parser,e,this.name)===null?null:wd}extendMaterialParams(e,t){let n=yx(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new K().setRGB(i[0],i[1],i[2],xt),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,bt)),Promise.all(r)}},o5=class{constructor(e){this.parser=e,this.name=bx.EXT_MATERIALS_BUMP}getMaterialType(e){return yx(this.parser,e,this.name)===null?null:wd}extendMaterialParams(e,t){let n=yx(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},s5=class{constructor(e){this.parser=e,this.name=bx.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return yx(this.parser,e,this.name)===null?null:wd}extendMaterialParams(e,t){let n=yx(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},c5=class{constructor(e){this.parser=e,this.name=bx.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},l5=class{constructor(e){this.parser=e,this.name=bx.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},u5=class{constructor(e){this.parser=e,this.name=bx.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},d5=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},f5=class{constructor(e){this.name=bx.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==C5.TRIANGLES&&e.mode!==C5.TRIANGLE_STRIP&&e.mode!==C5.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new G,n=new U,a=new Cn,s=new U(1,1,1),c=new il(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new Cc(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new es,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new Cc(t.array,t.itemSize,t.normalized))}yi.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},p5=`glTF`,m5=12,h5={JSON:0x4e4f534a,BIN:5130562},g5=class{constructor(e){this.name=bx.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,m5),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==p5)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-m5,i=new DataView(e,m5),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===h5.JSON){let r=new Uint8Array(e,m5+a,t);this.content=n.decode(r)}else if(r===h5.BIN){let n=m5+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},_5=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=bx.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=t7[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=t7[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=w5[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,xt,n)})})}},v5=class{constructor(){this.name=bx.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},y5=class{constructor(){this.name=bx.KHR_MESH_QUANTIZATION}},b5=class extends of{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},x5=new Cn,S5=class extends b5{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return x5.fromArray(i).normalize().toArray(i),i}},C5={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},w5={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},T5={9728:c,9729:d,9984:l,9985:f,9986:u,9987:p},E5={33071:o,33648:s,10497:a},e7={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},t7={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},n7={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},r7={CUBICSPLINE:void 0,LINEAR:I,STEP:pt},i7={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function a7(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new Cd({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function o7(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function s7(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function c7(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function l7(e){let t,n=e.extensions&&e.extensions[bx.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+u7(n.attributes):e.indices+`:`+u7(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+u7(e.targets[n]);return t}function u7(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function d7(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}var f7=new G,p7=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new vx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}this.textureLoader=typeof createImageBitmap>`u`||n&&r<17||i&&a<98?new cp(this.options.manager):new am(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ap(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return o7(i,a,r),s7(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(!(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)})))throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[bx.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(rm.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=e7[r.type],t=w5[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new lo(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=e7[r.type],o=w5[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new ts(f,u/s),t.cache.add(n,c)),p=new is(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new lo(f,a,d);if(r.sparse!==void 0){let t=e7.SCALAR,n=w5[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new lo(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=T5[n.magFilter]||1006,t.minFilter=T5[n.minFilter]||1008,t.wrapS=E5[n.wrapS]||1e3,t.wrapT=E5[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new fr(e);t.needsUpdate=!0,n(t)}),t.load(rm.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){var t;return c===!0&&o.revokeObjectURL(s),s7(e,a),e.userData.mimeType=a.mimeType||((t=a.uri).search(/\.jpe?g($|\?)/i)>0||t.search(/^data\:image\/jpeg/)===0?`image/jpeg`:t.search(/\.webp($|\?)/i)>0||t.search(/^data\:image\/webp/)===0?`image/webp`:t.search(/\.ktx2($|\?)/i)>0||t.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[bx.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[bx.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[bx.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new vu,us.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new iu,us.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return Cd}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[bx.KHR_MATERIALS_UNLIT]){let e=r[bx.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new K(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],xt),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,bt)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||i7.OPAQUE;if(l===i7.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===i7.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==hs&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new H(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==hs&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==hs){let e=i.emissiveFactor;o.emissive=new K().setRGB(e[0],e[1],e[2],xt)}return i.emissiveTexture!==void 0&&a!==hs&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,bt)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),s7(n,i),t.associations.set(n,{materials:e}),i.extensions&&o7(r,n,i),n})}createUniqueName(e){let t=bm.sanitizeNodeName(e||``);if(this.nodeNamesUsed.has(t)){let e=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,e),t+`_`+e}return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[bx.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return m7(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=l7(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[bx.KHR_DRACO_MESH_COMPRESSION]?i(o):m7(new es,o,t),o.mode===C5.TRIANGLE_STRIP?e=e.then(e=>gx(e,1)):o.mode===C5.TRIANGLE_FAN&&(e=e.then(e=>gx(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?a7(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===C5.TRIANGLES||u.mode===C5.TRIANGLE_STRIP||u.mode===C5.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new _c(l,f):new oc(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===C5.LINES)d=new gu(l,f);else if(u.mode===C5.LINE_STRIP)d=new fu(l,f);else if(u.mode===C5.LINE_LOOP)d=new _u(l,f);else if(u.mode===C5.POINTS)d=new Cu(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&c7(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),s7(d,i),u.extensions&&o7(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&o7(r,c[0],i),c[0];let l=new bi;i.extensions&&o7(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new Sp(Sn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new em(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),s7(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=[],i=[];for(let a=0,o=e.length;a<o;a++){let o=e[a];if(o){r.push(o);let e=new G;n!==null&&e.fromArray(n.array,a*16),i.push(e)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[a])}return new Sc(r,i)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new wf(i,void 0,l);return s7(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,f7)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new U().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if((o=i.isBone===!0?new vc:t.length>1?new bi:t.length===1?t[0]:new yi)!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),s7(o,i),i.extensions&&o7(n,o,i),i.matrix!==void 0){let e=new G;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new bi;n.name&&(i.name=r.createUniqueName(n.name)),s7(i,n),n.extensions&&o7(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(y6(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof us||e instanceof fr)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[],c;function l(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}switch(n7[i.path]===n7.weights?(l(e),e.isGroup&&e.children.forEach(l)):s.push(o),n7[i.path]){case n7.weights:c=yf;break;case n7.rotation:c=xf;break;case n7.translation:case n7.scale:c=Cf;break;default:c=n.itemSize===1?yf:Cf}let u=r.interpolation===void 0?I:r7[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+n7[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=d7(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof xf?S5:b5)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function m7(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=t7[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return nr.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${nr.workingColorSpace}" not supported.`),s7(e,t),function(e,t,n){let r=t.attributes,i=new _a;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new U(t[0],t[1],t[2]),new U(a[0],a[1],a[2])),e.normalized){let t=d7(w5[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new U,t=new U;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=d7(w5[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new _o;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:function(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}(e,t.targets,n)})}function h7(e,t,n,r=!1,i=null){let a=new Td({map:e,fog:n});return a.onBeforeCompile=e=>{e.uniforms.glowMap={value:t},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 _cell;
varying vec3 vCell;
varying float vSeed, vLook, vDeep;
#ifdef USE_INSTANCING
attribute vec2 inst;
#endif`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        vCell = _cell; vSeed = 0.; vLook = 0.;
        #ifdef USE_INSTANCING
        vLook = inst.x; vSeed = inst.y;
        #endif
        #ifdef USE_BATCHING_COLOR
        vec4 own = getBatchingColor(getIndirectIndex(gl_DrawID)); vLook = own.r; vSeed = own.g;
        #endif`).replace(`#include <project_vertex>`,`#include <project_vertex>
        vec4 deep = vec4(transformed, 1.);
        #ifdef USE_INSTANCING
        deep = instanceMatrix * deep;
        #endif
        #ifdef USE_BATCHING
        deep = batchingMatrix * deep;
        #endif
        vDeep = -(modelMatrix * deep).y;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        varying vec3 vCell; varying float vSeed, vLook, vDeep; uniform sampler2D glowMap;
        float hash(vec3 p) { p = fract(p * .1031 + vSeed); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }`).replace(`#include <map_fragment>`,`vec2 at = vMapUv + vec2(0., step(.5, vLook) * .5);
        diffuseColor *= texture2D(map, at);
        vec3 f = fract(vCell), w = fwidth(vCell); float size = max(w.x, max(w.y, w.z)), sharp = 1. - smoothstep(.15, .7, size);
        vec3 d = min(f, 1. - f); float edge = min(d.x, min(d.y, d.z));
        diffuseColor.rgb *= mix(1., mix(.90, 1.09, hash(floor(vCell))) * mix(.9, 1., smoothstep(0., .05 + size, edge)), sharp);`).replace(`#include <color_fragment>`,``).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance += texture2D(glowMap, at).rgb;`).replace(`#include <opaque_fragment>`,`outgoingLight = mix(outgoingLight, vec3(.50, .64, .80), .42 * smoothstep(3., 24., vDeep));
#include <opaque_fragment>`),i&&(e.uniforms.shadeMap={value:i.map},e.vertexShader=e.vertexShader.replace(`varying vec3 vCell;`,`varying vec3 vCell, vAt;`).replace(`vDeep = -(modelMatrix * deep).y;`,`vAt = (modelMatrix * deep).xyz; vDeep = 0.;`),e.fragmentShader=e.fragmentShader.replace(`varying vec3 vCell;`,`varying vec3 vCell, vAt; uniform sampler2D shadeMap;`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
        vec3 sh = texture2D(shadeMap, vec2(vAt.x, -vAt.z) / ${(i.half*2).toFixed(1)} + .5).rgb; float above = vAt.y - (sh.b * 85. - 8.);
        reflectedLight.directDiffuse *= mix(.12, 1., min(mix(sh.r, 1., smoothstep(2.2, 7., above)), smoothstep(-.5, .5, vAt.y - (sh.g * 85. - 8.))));`)),r&&(e.fragmentShader=e.fragmentShader.replace(`#include <fog_fragment>`,`gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(.62, .71, .82), .62 * smoothstep(60., 420., vFogDepth));`))},a.customProgramCacheKey=()=>`valley`+n+r+!!i,a}async function g7(e,t=()=>{},{palette:n=`flower-valley/flower-valley`,shade:r=null}={}){let i=e=>new cp().loadAsync(`models/${n}-${e}.png`).then(e=>Object.assign(e,{flipY:!1,magFilter:c,minFilter:c,generateMipmaps:!1,colorSpace:bt})),[a,o]=await Promise.all([i(`colour`),i(`glow`)]),s=h7(a,o,!0,!1,r),l=h7(a,o,!1),u=h7(a,o,!0,!0),d={},f={},p=new _x,m=0;await Promise.all(e.map(async n=>{(f[n.split(`/`).at(-1)]=await p.loadAsync((n.includes(`/`)?`models/${n}`:`models/flower-valley/`+n)+`.glb`)).scene.traverse(e=>{e.isMesh&&(e.material=s,d[e.name]=e)}),t(++m/e.length)}));let h=e=>{if(!d[e])throw Error(`No model `+e);return d[e].geometry};return{mat:s,back:l,slope:u,nodes:d,files:f,geo:h,mesh(e,t=!0){let n=new oc(h(e),s);return n.castShadow=t,n}}}var _7={valley:[`saddle-up-for-sunrise`,`windmills-on-the-ridge`,`the-high-meadow-trail`],forest:[`sunlight-on-the-ridge`,`hoofbeats-in-the-glade`]},v7=.35,y7=class{constructor(e,t,n=`valley`){this.tracks=_7[n],this.context=e,this.track=0,this.failed=0,this.on=!1,this.volume=0;let r=this.element=new Audio;r.preload=`none`;let i=e.createBiquadFilter();i.type=`highshelf`,i.frequency.value=2500,i.gain.value=-5,this.fade=e.createGain(),this.duck=e.createGain(),this.fade.gain.value=0,e.createMediaElementSource(r).connect(i).connect(this.fade).connect(this.duck).connect(t),r.addEventListener(`playing`,()=>{this.failed=0}),r.addEventListener(`ended`,()=>this.#e()),r.addEventListener(`error`,()=>{++this.failed<this.tracks.length?this.#e():(this.failed=0,r.removeAttribute(`src`))});for(let e of[`play`,`pause`])try{navigator.mediaSession?.setActionHandler(e,()=>e===`play`&&this.on?this.#t():r.pause())}catch{}}set(e,t){let n=this.on;this.on=e&&t>0,this.volume=t,this.on?(this.fade.gain.setTargetAtTime(t,this.context.currentTime,n?.05:.8),(this.element.paused||!this.element.getAttribute(`src`))&&this.#t()):(this.element.pause(),this.fade.gain.cancelScheduledValues(0),this.fade.gain.value=0)}stepBack(e){let t=this.duck.gain,n=this.context.currentTime;t.cancelScheduledValues(n),t.setTargetAtTime(v7,n,.06),t.setTargetAtTime(1,n+e,.7)}#e(){this.track=(this.track+1)%this.tracks.length,this.element.removeAttribute(`src`),this.on&&this.#t()}#t(){let e=this.element;e.getAttribute(`src`)||(e.src=`music/${this.tracks[this.track]}.mp3`),e.play().catch(e=>{if(e.name!==`NotAllowedError`||this.waits)return;this.waits=!0;let t=()=>{this.waits=!1;for(let e of[`pointerup`,`keydown`])removeEventListener(e,t);this.on&&this.#t()};for(let e of[`pointerup`,`keydown`])addEventListener(e,t)})}},b7={river:[[.05,6.9]],fountain:[[7,6.4]],bees:[[13.45,5.8]],mill:[[19.3,6.96]],wind:[[26.31,8]],owl:[[34.36,4.55],[38.96,2.8]],creak:[[41.81,1.6667],[43.5267,2.4445],[46.0211,.9444]],floor:[[47.0155,1.1412]],chaffinch:[[48.2067,2.2],[50.4567,3]],finch:[[53.5067,.95],[54.5067,.95],[55.5067,1.1]],tit:[[56.6567,1.6]],blackbird:[[58.3067,4.7],[63.0567,3.4],[66.5067,3.2]],boyhowl:[[69.7567,3.47]],whine:[[73.2767,2.65],[75.9767,2.4],[78.4267,1.8]],beg:[[80.2767,1.7],[82.0267,1.4]]},x7={river:.12,fountain:.1,bees:.12,mill:.11,wind:.12},S7=[`chaffinch`,`chaffinch`,`finch`,`tit`,`blackbird`,`blackbird`],C7=(e,t)=>e+Math.random()*(t-e),w7=class{constructor(e,t,n,r){Object.assign(this,{context:e,bank:n,play:r}),this.out=e.createGain(),this.out.connect(t),this.loops={},this.look=0,this.bird=2,this.owl=6,this.creak=3,this.near=null}update(e,t){if((this.look-=e)<0){this.look=.2,this.near=t?.()??null;for(let e in x7)this.#e(e,this.near?.[e])}let n=this.near?.wood.near??0,r=this.near?.hut;(this.bird-=e)<0&&(this.bird=C7(5,12),Math.random()>n*1.2&&this.play(S7[Math.floor(Math.random()*S7.length)],{volume:C7(.035,.08),rate:C7(.96,1.05),side:C7(-.9,.9)})),n>.5&&(this.owl-=e)<0&&(this.owl=C7(14,26),this.play(`owl`,{volume:C7(.07,.11),side:C7(-.8,.8),dull:.25})),r?.near>.25&&(this.creak-=e)<0&&(this.creak=C7(6,13),this.play(Math.random()<.3?`floor`:`creak`,{volume:.04+.12*r.near,side:r.side}))}rest(){for(let e in this.loops)this.#e(e,null)}#e(e,t){let{context:n}=this,r=n.currentTime,i=t?t.near**2*x7[e]:0,a=this.loops[e];if(i<5e-4)a&&(a.gain.gain.setTargetAtTime(0,r,.25),a.src.stop(r+1.5),delete this.loops[e]);else{if(!a){let[t,i]=b7[e][0],o=n.createBufferSource(),s=n.createGain(),c=n.createStereoPanner?.();o.buffer=this.bank,o.loop=!0,o.loopStart=t,o.loopEnd=t+i,s.gain.value=0,(c?o.connect(s).connect(c):o.connect(s)).connect(this.out),o.start(r,t+Math.random()*i*.9),a=this.loops[e]={src:o,gain:s,pan:c}}a.gain.gain.setTargetAtTime(i,r,.3),a.pan?.pan.setTargetAtTime(t.side*.7,r,.3)}}},T7=.36,E7=523.25,e9={marimba:{long:.9,parts:[[1,1,.75],[3.93,.28,.16],[9.4,.1,.06]],knock:.25,hall:.18},bell:{long:1.7,parts:[[1,1,1.5],[2.005,.32,1],[3.01,.2,.6],[4.2,.12,.35],[6.3,.05,.2]],knock:.03,hall:.4},harp:{long:1.4,parts:[[1,1,1.2],[2,.5,.7],[3,.26,.45],[4,.14,.3],[5,.08,.2],[6,.05,.15]],knock:.06,hall:.34}},t9=class{constructor(e,t){this.context=e,this.out=t;let n=e.sampleRate;this.tones={};for(let[t,r]of Object.entries(e9)){let i=e.createBuffer(1,Math.ceil(r.long*n),n),a=i.getChannelData(0),o=0;for(let e=0;e<a.length;e++){let t=e/n,i=0;for(let[e,n,a]of r.parts)i+=n*Math.sin(2*Math.PI*E7*e*t)*Math.exp(-5*t/a);t<.012&&(i+=r.knock*(Math.random()*2-1)*(1-t/.012)),a[e]=i*Math.min(1,t/.002)*Math.min(1,(r.long-t)/.05),o=Math.max(o,Math.abs(a[e]))}for(let e=0;e<a.length;e++)a[e]/=o;this.tones[t]=i}let r=e.createBuffer(2,Math.ceil(1.5*n),n);for(let e of[0,1]){let t=r.getChannelData(e),n=0;for(let e=0;e<t.length;e++){let r=e/t.length;n+=(Math.random()*2-1-n)*(.5-.35*r),t[e]=n*(1-r)**3}}this.room=e.createConvolver(),this.room.buffer=r,this.room.connect(t)}play(e,t,{volume:n=.12,delay:r=0,side:i=0,slide:a=1}={}){let{context:o}=this,s=o.currentTime+r,c=o.createBufferSource(),l=o.createGain(),u=o.createGain(),d=t/E7;c.buffer=this.tones[e],c.playbackRate.setValueAtTime(d,s),a!==1&&c.playbackRate.exponentialRampToValueAtTime(d*a,s+.35),l.gain.value=n*T7,u.gain.value=e9[e].hall;let f=c.connect(l);if(i&&o.createStereoPanner){let e=o.createStereoPanner();e.pan.value=i,f=f.connect(e)}f.connect(this.out),f.connect(u).connect(this.room),c.start(s)}},n9={grass:[[.05,.128],[.228,.08],[.358,.13],[.538,.124],[.712,.1],[.862,.13],[1.042,.12],[1.212,.13]],brick:[[1.392,.108],[1.55,.15],[1.75,.15],[1.95,.15],[2.15,.15],[2.35,.15],[2.55,.15],[2.75,.144]],stone:[[2.944,.16],[3.154,.16],[3.364,.16],[3.574,.16],[3.784,.16]],wood:[[3.994,.2353],[4.2793,.108],[4.4373,.2353],[4.7226,.2353],[5.0078,.2353],[5.2931,.2353]],splash:[[5.5784,.152],[5.7804,.168],[5.9984,.4],[6.4484,.4],[6.8984,.4],[7.3484,.4]],wade:[[7.7984,.5],[8.3484,.41],[8.8084,.43],[9.2884,.47],[9.8084,.45],[10.3084,.4]],whinny:[[10.7584,2.12]],call:[[12.9284,1.36]],snort:[[14.3384,.57],[14.9584,.48]],breath:[[15.4884,.48],[16.0184,.46],[16.5284,.46],[17.0384,.45]],"cow-hay":[[17.5384,2.24]],"cow-willow":[[19.8284,1.71]],"cow-bees":[[21.5884,1.1792]],howl:[[22.8177,2.7678]],growl:[[25.6355,.8031]],bite:[[26.4886,.95]],crunch:[[27.4886,.55],[28.0886,.5],[28.6386,.55],[29.2386,.6],[29.8886,.6]],swish:[[30.5386,.55],[31.1386,.55],[31.7386,.6],[32.3886,.5]],splat:[[32.9386,.42]],squish:[[33.4086,.55],[34.0086,.6]],yowl:[[34.6586,1.2273],[35.9359,1]],crash:[[36.9859,1.25]],crack:[[38.2859,.4706],[38.8064,.5647],[39.4212,.4941]],clatter:[[39.9653,1.6]],tickle:[[41.6153,.55]],gasp:[[42.2153,.6]],achoo:[[42.8653,1.23]],knock:[[44.1453,.2]]},r9=1.25,i9=.075,a9=(e,t)=>(e/100)**2*t,o9={neigh:2.5,howl:3,splat:2,cat:3,caught:2,crash:1.5,"dead-end":2,found:1.5,card:2,accept:1.5,task:2,scene:2.5,touch:2.5,hit:1,works:2.5,stands:4,brought:2,step:1.5,early:2,"left-behind":2,comes:2,listen:3,"pen-shut":3,bird:2,won:2.5,bye:2,golden:2.5,finish:4,count:1.2,go:2,"race-first":1.5,"race-end":2.5,"race-open":2,shoe:2},s9={tap:.05,refuse:2.5,"dead-end":6,"left-behind":1.5,comes:1.5,early:1.5,neigh:1.5,sneeze:3},c9=.09,l9={},u9=null,d9=null,f9=null,p9=null,m9=!1,h9=!1,g9=0,_9=2,v9={effects:80,music:50};function y9({from:e,to:t=e,time:n=.1,type:r=`triangle`,volume:i=.08,delay:a=0,side:o=0}){if(h9||!u9)return;let s=u9.currentTime+a,c=u9.createOscillator(),l=u9.createGain();if(c.type=r,c.frequency.setValueAtTime(e,s),c.frequency.exponentialRampToValueAtTime(t,s+n),l.gain.setValueAtTime(i,s),l.gain.exponentialRampToValueAtTime(1e-4,s+n),o&&u9.createStereoPanner){let e=u9.createStereoPanner();e.pan.value=o,c.connect(l).connect(e).connect(d9)}else c.connect(l).connect(d9);c.start(s),c.stop(s+n)}var b9={},x9=null,S9=`grass`,C9=0,w9=12,T9={},E9=async e=>{try{b9[e]=await u9.decodeAudioData(await(await fetch(`sounds/${e}.wav`)).arrayBuffer())}catch{}};function X(e,{volume:t=1,rate:n=1,side:r=0,delay:i=0,dull:a=0,glide:o=!1}={}){let s=n9[e]?b9.effects:b9.places;if(!s)return!1;if(h9)return!0;let c=n9[e]??b7[e],l=Math.floor(Math.random()*c.length);c.length>1&&l===T9[e]&&(l=(l+1)%c.length),T9[e]=l;let[u,d]=c[l],f=u9.currentTime+i,p=u9.createBufferSource(),m=u9.createGain(),h=p;p.buffer=s,p.playbackRate.value=n,m.gain.value=t;let g=d/n;if(o){let e=p.playbackRate;e.setValueAtTime(n*.72,f),e.linearRampToValueAtTime(n,f+g*.3),e.setValueAtTime(n,f+g*.65),e.linearRampToValueAtTime(n*.8,f+g*1.1)}if(a){let e=u9.createBiquadFilter();e.type=`lowpass`,e.frequency.value=9e3*.12**a,h=h.connect(e)}if(r&&u9.createStereoPanner){let e=u9.createStereoPanner();e.pan.value=r*.85,h=h.connect(e)}return h.connect(m).connect(d9),p.start(f,u,d),!0}var eS=null;function tS({time:e=.1,volume:t=.1,pitch:n=800,delay:r=0}){if(h9||!u9)return;if(!eS){eS=u9.createBuffer(1,u9.sampleRate,u9.sampleRate);let e=eS.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}let i=u9.currentTime+r,a=u9.createBufferSource(),o=u9.createBiquadFilter(),s=u9.createGain();a.buffer=eS,o.type=`bandpass`,o.frequency.value=n,o.Q.value=.9,s.gain.setValueAtTime(t,i),s.gain.exponentialRampToValueAtTime(1e-4,i+e),a.connect(o).connect(s).connect(d9),a.start(i,Math.random()*.5,e)}var Z=(e,t,{volume:n=.12,delay:r=0,kind:i=`both`,side:a=0}={})=>{!h9&&p9&&e.forEach((e,o)=>{let s={volume:n,delay:r+o*t,side:a};if(i!==`both`)return p9.play(i,e,s);p9.play(`marimba`,e,s),p9.play(`bell`,e,{...s,volume:n*.45})})},nS=(e,t={})=>Z(e,.018,{kind:`bell`,...t}),rS=(e,t,n,r={})=>Z(Array.from({length:n},(n,r)=>e*2**((t[r%t.length]+12*Math.floor(r/t.length))/12)),.045,{kind:`harp`,volume:.07,...r}),iS=(e,t=0)=>{y9({from:130,to:42,time:.22,type:`sine`,volume:e,delay:t}),tS({time:.1,volume:e*.5,pitch:260,delay:t})},aS=1.8,oS=(e,t=0)=>{let n=t=>e*aS*t*(.8+Math.random()*.4);X(`splash`,{volume:n(1.1),rate:.9+Math.random()*.25,delay:t})||tS({time:.22,volume:e*1.6,pitch:1500,delay:t}),Math.random()<.6&&X(`wade`,{volume:n(.7),rate:.92+Math.random()*.2,delay:t+.05}),Math.random()<.7&&X(`stone`,{volume:n(.55),rate:.72+Math.random()*.16,dull:.55,delay:t+.03})},sS=(e,t=S9,n=0)=>{if(t===`water`)return oS(e*1.5,n);let r=t===`wood`;X(t,{volume:e*aS*(.82+Math.random()*.36),rate:.93+Math.random()*.14,delay:n+Math.random()*.012})||(y9({from:r?210:120,to:r?120:55,time:.07,volume:e}),tS({time:.05,volume:e*.8,pitch:r?900:420}))},cS=[{time:1.167,beats:[0,.25,.5,.75],loud:.05},{time:.667,beats:[0,.5],loud:.09},{time:.5,beats:[0,.2,.4],loud:.11}],lS=(e,t=`cow-hay`)=>{X(n9[t]?t:`cow-hay`,{volume:.26,rate:.97+Math.random()*.06,delay:e})||(y9({from:130,to:175,time:.35,type:`sawtooth`,volume:.07,delay:e}),y9({from:175,to:105,time:.75,type:`sawtooth`,volume:.07,delay:e+.28}))},uS=(e,t=0,n=`whinny`)=>X(n,{volume:.07+.3*e,side:t,dull:1-e,rate:.98+Math.random()*.04})||[0,.11,.22,.33,.44,.55].forEach((n,r)=>y9({from:1050-r*95,to:800-r*85,time:.12,type:`sawtooth`,volume:.015+.055*e,delay:n,side:t})),dS={jump:()=>{tS({time:.35,volume:.05,pitch:1200}),y9({from:260,to:520,time:.18,volume:.08})},ford:()=>oS(.16),land:()=>{S9===`water`?(oS(.34),oS(.24,.09)):(sS(.2),sS(.16,S9,.05))},clean:()=>Z([784,1047],.08,{volume:.09}),pick:()=>Z([659,988],.06),tap:({kind:e})=>{X(`knock`,{volume:.16,rate:e===`go`?.85:1}),Z(e===`go`?[523,784,1047]:e===`back`?[659,494]:[784],.055,{volume:.15,kind:`marimba`})},eat:()=>{X(`bite`,{volume:.24,delay:.22,rate:.95})?[.95,1.4].forEach(e=>X(`crunch`,{volume:.17,delay:e,rate:.92})):[.3,.45,.6].forEach(e=>tS({time:.07,volume:.22,pitch:1500,delay:e})),Z([659,880,1319],.08,{volume:.11,kind:`bell`,delay:1.15})},throw:()=>{X(`swish`,{volume:.26,delay:.08})||tS({time:.3,volume:.1,pitch:1500,delay:.15})},splat:()=>{X(`splat`,{volume:.3})?(X(`squish`,{volume:.18,delay:.05}),X(`yowl`,{volume:.2,delay:.3})):tS({time:.18,volume:.4,pitch:500}),iS(.12),p9&&!h9&&p9.play(`marimba`,196,{volume:.2,slide:1.5}),Z([1047,1568],.09,{volume:.2,kind:`bell`,delay:.1}),Z([2093,2349,2093,2637],.13,{volume:.025,kind:`bell`,delay:.9}),y9({from:900,to:480,time:.45,type:`sawtooth`,volume:.04,delay:1.9})},cat:()=>{X(`growl`,{volume:.4})||(y9({from:85,to:170,time:.4,type:`sawtooth`,volume:.13}),y9({from:170,to:70,time:.45,type:`sawtooth`,volume:.13,delay:.38}))},crash:()=>{iS(.16),X(`crash`,{volume:.36})?(X(`crack`,{volume:.28,delay:.02}),X(`crack`,{volume:.17,delay:.17,rate:1.15}),X(`clatter`,{volume:.17,delay:.3}),sS(.12,`wood`,.75),sS(.08,`wood`,1.05)):(tS({time:.4,volume:.5,pitch:350}),[0,.08,.2,.33].forEach(e=>y9({from:240,to:90,time:.1,type:`square`,volume:.07,delay:e})))},fall:()=>iS(.12,.95),caught:()=>Z([392,330,262],.13,{kind:`marimba`}),up:()=>Z([392,523],.1,{volume:.08}),gait:({gait:e})=>e&&Z(e>1?[523,659,784]:[523,659],.05,{volume:.06,kind:`marimba`}),denied:()=>Z([262,220],.08,{volume:.09,kind:`marimba`}),refuse:()=>{w9=12,X(`snort`,{volume:.22})||(tS({time:.22,volume:.16,pitch:700}),tS({time:.3,volume:.12,pitch:500,delay:.24}))},found:()=>Z([523,659,784,1047],.09),"dead-end":()=>Z([392,330,262],.16,{volume:.1,kind:`marimba`}),card:({card:e})=>{if(tS({time:.16,volume:.07,pitch:2400}),e?.kind!==`ask`)return Z([587,784],.09,{volume:.08});let t=e.who,n=t===`wolf`,r=n?220:t===`farmer`?262:294;rS(r,n?[0,3,5,7,10]:[0,2,4,7,9],11),nS((n?[0,7,12,15,19]:[0,7,12,16,19]).map(e=>r*2**(e/12)*2),{volume:.075,delay:.52}),Z([2093,2637,3136],.07,{kind:`bell`,volume:.02,delay:.75}),n?X(`whine`,{volume:.17,delay:.9}):t===`king`?Z([523,523,523,784],.13,{volume:.09,delay:.95}):t===`fawn`?dS[`fawn-sneeze`]({}):t===`farmer`?[.9,1.06].forEach(e=>y9({from:1240,to:1180,time:.3,type:`sine`,volume:.05,delay:e})):dS.bird(.9)},accept:()=>{Z([523,659,784],.09),nS([1047,1319,1568],{delay:.3,volume:.07})},task:()=>{Z([659,784,1047],.09,{volume:.11}),nS([1319,1568],{delay:.3,volume:.05})},scene:()=>Z([523,659,784,1047,784,1047,1319],.11),won:()=>Z([784,988,1175,1568],.09,{kind:`bell`}),touch:({who:e})=>{e.startsWith(`horse-`)?(uS(.9,0,`call`),Z([784,1047,1319],.08,{delay:.5})):e.startsWith(`cow`)?([0,.16,.32].forEach(e=>y9({from:1240,to:1180,time:.3,type:`sine`,volume:.07,delay:e})),lS(.5,e)):Z([784,1047,1319],.08)},comes:({id:e})=>e===`girl`?uS(.6,0,`call`):lS(0,e),early:({who:e})=>e===`girl`?uS(.8,0,`call`):lS(0,e),"left-behind":({id:e})=>e===`girl`?uS(.6,0,`call`):lS(0,e),hit:({what:e,n:t=1})=>{if(e===`heal`)return Z([1047,1319],.1,{kind:`bell`,volume:.09});iS(.15),X(`crack`,{volume:.3,rate:.8+t*.07})||tS({time:.12,volume:.4,pitch:700}),X(`knock`,{volume:.34,rate:.62+t*.05})},works:({what:e})=>{e===`cut-tree`?(X(`crack`,{volume:.36,rate:.7}),X(`crash`,{volume:.24,delay:.12,rate:.85}),iS(.2,.3),X(`clatter`,{volume:.16,delay:.5})):e===`cut-root`?(p9&&!h9&&p9.play(`marimba`,175,{volume:.3,slide:2.1}),tS({time:.16,volume:.2,pitch:500})):e===`heal`&&(dS[`fawn-sneeze`]({}),Z([1319,1568,2093],.09,{kind:`bell`,volume:.08,delay:1.1}))},firewood:({near:e,side:t})=>{X(`crack`,{volume:.03+.2*e*e,side:t,dull:1-e,rate:1.05+Math.random()*.1}),X(`knock`,{volume:.03+.18*e*e,side:t,dull:1-e,rate:.8})},hitch:()=>{[0,.22].forEach(e=>tS({time:.18,volume:.09,pitch:1900,delay:e})),X(`snort`,{volume:.16,delay:.7})},pull:()=>Z([392,523],.12,{volume:.1}),creak:({n:e=1})=>{y9({from:150+e*22,to:205+e*30,time:.34,type:`sawtooth`,volume:.035}),X(`crack`,{volume:.07,rate:.6+e*.05,delay:.1})},stands:()=>{iS(.34),X(`crash`,{volume:.2,rate:.75}),[.16,.3].forEach(e=>sS(.16,`wood`,e)),Z([523,659,784,1047],.1,{delay:.45}),Array.from({length:9},(e,t)=>X(`knock`,{volume:.09,rate:.7+t%2*.08,delay:.8+t*.22})),X(`knock`,{volume:.34,rate:.55,delay:2.9})},brought:()=>Z([659,784,988],.1,{volume:.1}),step:()=>Z([659,880],.09,{volume:.1}),"tree-hint":()=>Z([392,330],.14,{volume:.09,kind:`marimba`}),howl:({near:e,side:t,boy:n})=>X(n?`boyhowl`:`howl`,{volume:.05+.22*e*e,side:t,dull:(1-e)*.6,glide:!n,rate:n?1.12:1}),whine:({near:e,side:t})=>X(`whine`,{volume:.16*e,side:t,rate:.96+Math.random()*.1}),beg:({near:e,side:t})=>X(`beg`,{volume:.16*e,side:t}),"fawn-sneeze":({near:e=1,side:t=0})=>{let n=e*e;X(`achoo`,{volume:.2*n,side:t,delay:.64,rate:1.7})||tS({time:.12,volume:.1*n,pitch:3200,delay:.85})},sneeze:({near:e=1,side:t=0})=>{let n=e*e,r=.93+Math.random()*.08;X(`tickle`,{volume:.13*n,side:t,delay:.08,rate:r})&&(X(`gasp`,{volume:.16*n,side:t,delay:.42,rate:r*1.05}),X(`achoo`,{volume:.34*n,side:t,delay:1.02-.36/r,rate:r})),Z([392,440,494,587,659,784],.075,{kind:`marimba`,volume:.07*n,side:t,delay:.5}),tS({time:.45,volume:.14*n,pitch:1300,delay:1.03}),p9&&!h9&&p9.play(`marimba`,165,{volume:.16*n,slide:1.6,delay:1.2,side:t}),Z([784,1175],.07,{volume:.06*n,side:t,delay:2.05})},neigh:({near:e,side:t})=>uS(e,t),"at-home":({id:e})=>e.startsWith(`cow`)&&lS(0,e),"pen-shut":()=>{sS(.2,`wood`),[.1,.3].forEach(e=>tS({time:.08,volume:.2,pitch:900,delay:e})),[`cow-bees`,`cow-hay`,`cow-willow`].forEach((e,t)=>lS(.5+t*.7,e))},bye:()=>uS(.7,0,`call`),hello:()=>Z([523,659],.12,{volume:.06}),bird:e=>[0,.12,.24,.42].forEach((t,n)=>y9({from:2200+n*180,to:2700+n*180,time:.09,type:`sine`,volume:.05,delay:t+(typeof e==`number`?e:0)})),count:({n:e})=>{Z([e>1?392:494],.1,{volume:.16}),X(`knock`,{volume:.14,rate:.8})},go:()=>{nS([784,988,1175,1568],{volume:.1}),rS(392,[0,4,7],6,{volume:.08}),uS(.8,.4,`call`)},"race-first":()=>{Z([784,659],.12,{volume:.08,kind:`marimba`}),uS(.5,0,`call`)},"race-end":({won:e})=>{e?(rS(523,[0,2,4,7,9],9,{volume:.08}),Z([784,1047,1319,1568],.11,{delay:.3})):Z([659,784,880,784],.12,{volume:.09})},"race-open":()=>uS(.35,0,`call`),"race-off":()=>Z([523,392],.12,{volume:.07,kind:`marimba`}),shoe:({n:e})=>{y9({from:1568,to:1560,time:.5,volume:.09}),y9({from:2349,to:2340,time:.35,type:`sine`,volume:.05}),Z([784,988,1175,1568].map(t=>t*2**((e-1)/12)),.07,{delay:.12,volume:.1,kind:`bell`})},soar:()=>Z([392,523,659],.16,{kind:`bell`}),bite:({n:e})=>{X(`bite`,{volume:.34,delay:.42})||tS({time:.09,volume:.14,pitch:1500,delay:.5}),Z([[523,659],[659,784],[784,1047]][e-1],.1,{kind:`bell`,volume:.1})},empty:()=>{Z([330,262],.16,{volume:.09,kind:`marimba`}),X(`snort`,{volume:.18,delay:.35})},part:({part:e})=>e&&Z([523,659,784],.1,{volume:.05,kind:`bell`}),golden:()=>{rS(523,[0,4,7],7,{volume:.09}),nS([1047,1319,1568,2093],{delay:.36,volume:.08})},finish:()=>Z([523,523,659,784,659,784,1047,1319],.13)},fS={zone:`valley`,unlock(){u9||(u9=new AudioContext,(d9=u9.createGain()).connect(u9.destination),f9=new y7(u9,u9.destination,this.zone),p9=new t9(u9,d9),E9(`effects`).then(()=>E9(`places`)).then(()=>{b9.places&&(x9=new w7(u9,d9,b9.places,X))}),document.addEventListener(`visibilitychange`,()=>document.hidden?this.sleep():this.unlock())),document.hidden||(m9=!0,u9.state!==`running`&&u9.resume(),this.mix())},levels(e,t,n){h9=!e,v9.effects=t,v9.music=n,this.mix()},mix(){u9&&(d9.gain.setTargetAtTime(a9(v9.effects,r9),u9.currentTime,.02),f9.set(m9&&!h9,a9(v9.music,i9)))},rest(){x9?.rest()},sleep(){m9=!1,this.mix(),u9?.suspend()},on(e,t={}){if(!dS[e])return;let n=u9?.currentTime??0;l9[e]!==void 0&&n-l9[e]<(s9[e]??c9)||(l9[e]=n,dS[e](t),o9[e]&&u9&&!h9&&v9.effects&&f9.stepBack(o9[e]))},update(e,t,n,r){if(S9=n,!u9||h9)return;if(x9)x9.update(e,r);else if((_9-=e)<0){_9=3+Math.random()*6;let e=2200+Math.random()*1200;for(let t=0;t<2+Math.random()*3;t++)y9({from:e,to:e*1.25,time:.07,type:`sine`,volume:.018,delay:t*.11})}if(t.flying){let t=g9;(g9=(g9+e/.9)%1)<t&&tS({time:.4,volume:.09,pitch:400});return}if(t.air>=0||t.fall||(t.energy<3&&(t.v>.5||t.energy<1.5)&&(C9-=e)<0&&(C9=t.v>6.4?.75:t.v>3.6?1:1.5,X(`breath`,{volume:.05+.03*(3-t.energy),rate:.95+Math.random()*.1})),t.v<3.6&&(w9-=e)<0&&(w9=18+Math.random()*20,X(`snort`,{volume:.1,rate:.95+Math.random()*.1})),t.v<.5))return;let i=cS[t.v<3.6?0:t.v<6.4?1:2],a=g9,o=g9+e/i.time;for(let e of i.beats)(a<=e&&o>e||o>1+e)&&sS(i.loud);g9=o%1}},Q=e=>document.getElementById(e),pS=(e,t,n)=>Math.min(n,Math.max(t,e)),mS=(e,t,n)=>e+(t-e)*n,hS=5.45,gS={stick:[44,40,48],jump:[33,29,33],fruit:[68,46,27],speed:[27,70,24],pause:[13,13,13],w:166},_S={stick:[25,20,28],jump:[18,15.5,19.5],fruit:[39,25.5,16],speed:[14.5,39.5,15],pause:[7.5,7.4,8.5],w:92},vS=`pferd-obst-puma`,yS=matchMedia(`(pointer: coarse)`).matches,bS={size:100,see:100,lefty:!1,buzz:!0,sound:!0,effects:80,music:50,turn:100,rate:!1,light:Math.min(screen.width,screen.height)<500};try{Object.assign(bS,JSON.parse(localStorage.getItem(vS)||`{}`))}catch{}var xS=()=>{try{localStorage.setItem(vS,JSON.stringify(bS))}catch{}},SS=e=>{if(bS.buzz)try{navigator.vibrate?.(e)}catch{}},CS=class{constructor(e,t){this.game=e,this.old={},this.stick={x:0,y:0,r:50,hx:0,hy:0},this.open=!t,t&&this.#a(t),this.#t(),this.#n(),this.#r(),this.#i(),Q(`pad`).hidden=!0,this.layout(),addEventListener(`resize`,()=>this.layout()),addEventListener(`contextmenu`,e=>e.preventDefault())}layout(){document.body.classList.toggle(`lefty`,bS.lefty),this.game.ride.agile=bS.turn/100,Q(`turnOut`).textContent=bS.turn+`%`;for(let e of[`effects`,`music`])Q(`${e}Out`).textContent=bS[e]+`%`,Q(e).disabled=!bS.sound;let e=innerWidth,t=innerHeight,n=pS((Math.min(e,t)-360)/500,0,1),r=Math.min(1,e/(mS(_S.w,gS.w,n)*hS)),i=hS*r,a=bS.size/100;for(let r of[`stick`,`jump`,`fruit`,`speed`,`pause`]){let[o,s,c]=gS[r].map((e,t)=>mS(_S[r][t],e,n)),l=Q(r),u=r===`pause`?1:a,d=r===`pause`?1:mS(1,a,.8),f=r===`stick`===bS.lefty?e-o*i*d:o*i*d,p=r===`pause`?s*i:t-s*i*d;l.style.left=f+`px`,l.style.top=p+`px`,l.style.setProperty(`--d`,c*i*u+`px`),r===`stick`&&Object.assign(this.stick,{hx:f,x:f,hy:p,y:p,r:c*i*u/2})}document.documentElement.style.setProperty(`--map`,mS(21,32,n)*i+`px`),document.documentElement.style.setProperty(`--text`,mS(.78,1,n)*Math.max(.8,r)),Q(`zone`).style.cssText=`${bS.lefty?`right`:`left`}:0;bottom:0;width:46%;height:78%`,Q(`pad`).style.setProperty(`--see`,bS.see/100),Q(`sizeOut`).textContent=bS.size+`%`,Q(`seeOut`).textContent=bS.see+`%`}#e(e,t=0){Q(`knob`).style.transform=`translate(${e*this.stick.r*.62}px,${-t*this.stick.r*.62}px)`}touched(){Q(`pad`).classList.remove(`quiet`),clearTimeout(this.quiet),this.quiet=setTimeout(()=>this.game.playing()&&Q(`pad`).classList.add(`quiet`),5e3)}#t(){let e=Q(`zone`),t=this.stick,n=null,r=()=>{Q(`stick`).style.left=t.x+`px`,Q(`stick`).style.top=t.y+`px`},i=e=>{if(e.pointerId!==n)return;let r=pS((e.clientX-t.x)/(t.r*.62),-1,1),i=Math.abs(r),a=this.open?pS((t.y-e.clientY)/(t.r*.62),-1,1):0;this.game.ride.pull=a,this.game.ride.joy=i<.08?0:Math.sign(r)*((i-.08)/.92)**1.25;let o=Math.max(1,Math.hypot(r,a));this.#e(r/o,a/o),this.touched()},a=e=>{e.pointerId===n&&(n=null,this.game.ride.joy=this.game.ride.pull=0,this.#e(0),t.x=t.hx,t.y=t.hy,r())};e.addEventListener(`pointerdown`,a=>{if(n===null&&this.game.playing()){n=a.pointerId;try{e.setPointerCapture(n)}catch{}t.x=pS(a.clientX,t.r+4,innerWidth-t.r-4),t.y=pS(a.clientY,t.r+4,innerHeight-t.r-4),r(),i(a)}}),e.addEventListener(`pointermove`,i);for(let t of[`pointerup`,`pointercancel`,`lostpointercapture`])e.addEventListener(t,a)}press(e){this.game.playing()&&(this.touched(),SS(15),Q(e).classList.add(`press`),setTimeout(()=>Q(e).classList.remove(`press`),130),this.game.ride[e]())}#n(){document.addEventListener(`click`,e=>{let t=e.target.closest?.(`button`);t&&!t.disabled&&![`jump`,`fruit`,`speed`].includes(t.id)&&this.game.tap?.(/^(play|resume|again|fresh|replay|onward|mapGo)$/.test(t.id)||t.classList.contains(`go`)?`go`:t.id===`mapClose`||t.classList.contains(`soft`)?`back`:``)});for(let e of[`jump`,`fruit`,`speed`])Q(e).addEventListener(`pointerdown`,t=>{t.preventDefault(),this.press(e)}),Q(e).addEventListener(`click`,t=>{t.detail===0&&this.press(e)});Q(`pause`).addEventListener(`click`,()=>this.game.pause(!0))}#r(){let e={},t=!1,n=()=>{let n=(e.ArrowRight||e.KeyD?1:0)-(e.ArrowLeft||e.KeyA?1:0),r=this.open?(e.ArrowUp||e.KeyW?1:0)-(e.ArrowDown||e.KeyS?1:0):0;(n||r||t)&&(this.game.ride.joy=n,this.game.ride.pull=r,this.#e(n,r)),t=!!(n||r)};addEventListener(`keydown`,t=>{t.target.matches?.(`input`)&&t.code!==`Escape`||(e[t.code]=!0,t.repeat||(t.code===`Escape`||t.code===`KeyP`?this.game.playing()?this.game.pause(!0):Q(`menu`).hidden||this.game.pause(!1):this.game.playing()&&((t.code===`Space`||t.code===`ArrowUp`&&!this.open)&&(t.preventDefault(),this.press(`jump`)),t.code===`KeyF`&&this.press(`fruit`),(t.code===`KeyG`||t.code===`ShiftLeft`)&&this.press(`speed`),n())))}),addEventListener(`keyup`,t=>{e[t.code]=!1,this.game.playing()&&n()}),addEventListener(`blur`,()=>{for(let t in e)e[t]=!1;n()})}#i(){let{game:e}=this;Q(`resume`).onclick=()=>e.pause(!1),Q(`again`).onclick=()=>e.restart(),Q(`replay`).onclick=()=>e.restart(),Q(`play`).onclick=()=>{Q(`play`).blur(),yS&&this.full(!0),e.start()},Q(`full`).onclick=()=>this.full(!document.fullscreenElement),document.addEventListener(`fullscreenchange`,()=>_r(Q(`full`),()=>document.fullscreenElement?q.ui.fullOff:q.ui.full)),document.documentElement.requestFullscreen||(Q(`full`).hidden=!0);for(let e of[`size`,`see`,`turn`])Q(e).value=bS[e],Q(e).oninput=()=>{bS[e]=+Q(e).value,xS(),this.layout()};for(let t of[`effects`,`music`])Q(t).value=bS[t],Q(t).oninput=()=>{bS[t]=+Q(t).value,xS(),this.layout(),e.sound()};Q(`effects`).onchange=()=>e.sound(!0);for(let t of[`lefty`,`buzz`,`sound`,`rate`])Q(t).checked=bS[t],Q(t).onchange=()=>{bS[t]=Q(t).checked,xS(),this.layout(),e.sound()};Q(`light`).checked=bS.light,Q(`light`).onchange=()=>{bS.light=Q(`light`).checked,xS(),location.reload()};let t=()=>Q(`keys`).replaceChildren(...wS(this.open?q.keysOpen:q.keysPath));t(),ml(()=>{t(),Q(`say`).style.opacity=0,Q(`menu`).hidden||Q(`stats`).replaceChildren(...wS(e.stats()))}),yS&&(Q(`keys`).hidden=Q(`keysTitle`).hidden=!0);for(let[e,t]of[[`stick`,this.open?`steerStop`:`steer`],[`jump`,`jump`],[`fruit`,`fruit`],[`speed`,`speed`]])_r(Q(e).querySelector(`b`),()=>q.ui[t]+(yS?``:` (${q.keyOf[e]})`))}async full(e){try{e&&!document.fullscreenElement?(await document.documentElement.requestFullscreen({navigationUI:`hide`}),await screen.orientation?.lock?.(`landscape`)):e||await document.exitFullscreen()}catch{}}#a({parts:e,arch:t}){this.parts=e.map((n,r)=>({...n,to:e[r+1]?.y??t})),Q(`wayBar`).replaceChildren(...this.parts.map(e=>{let t=document.createElement(`li`);return t.style.setProperty(`--w`,e.to-e.y),t.append(document.createElement(`i`)),t}))}part(e,t=this.parts[e].y){_r(Q(`wayName`),()=>q.parts[this.parts[e].name]),Q(`way`).classList.add(`on`),clearTimeout(this.wayQuiet),this.wayQuiet=setTimeout(()=>Q(`way`).classList.remove(`on`),3e3),[...Q(`wayBar`).children].forEach((n,r)=>{n.firstChild.style.width=r<e?`100%`:r===e?pS((t-this.parts[e].y)/(this.parts[e].to-this.parts[e].y)*100,6,100)+`%`:`0`})}say(e,t=1400){let n=Q(`say`);n.textContent=e,n.style.opacity=1,clearTimeout(this.sayQuiet),this.sayQuiet=setTimeout(()=>{n.style.opacity=0},t)}wiggle(e,t){let n=Q(e);n.classList.remove(t),n.offsetWidth,n.classList.add(t)}progress(e){Q(`bar`).firstElementChild.style.width=Math.round(e*100)+`%`}ready(e=!1){Q(`bar`).hidden=!0,Q(`play`).disabled=!1,_r(Q(`play`),()=>e?q.ui.goOn:q.ui.start)}failed(){_r(Q(`intro`),()=>q.ui.failedWhy),Q(`bar`).hidden=!0,_r(Q(`play`),()=>q.ui.failed)}begin(){Q(`start`).hidden=Q(`end`).hidden=Q(`menu`).hidden=!0,document.body.classList.add(`riding`),Q(`pad`).hidden=!1,Q(`pad`).classList.remove(`go`),setTimeout(()=>Q(`pad`).classList.add(`go`),7e3),this.touched()}paused(e){Q(`menu`).hidden=!e,this.#e(0),e?(Q(`pad`).classList.remove(`quiet`),Q(`stats`).replaceChildren(...wS(this.game.stats())),Q(`resume`).focus({preventScroll:!0})):this.touched()}end(e,t,n=null,r=null){Q(`pad`).hidden=!0,Q(`end`).hidden=!1,Q(`result`).replaceChildren(...wS(t)),document.body.classList.remove(`riding`),Q(`stars`).innerHTML=[0,1,2].map(t=>{let r=n?e[t]:t<e,i=`<svg viewBox="0 0 24 24" class="${r?`on`:``}" aria-hidden="true"><path d="M10 2h4v4h2v2h6v4h-4v2h2v6h-4v-2h-2v-2h-4v2H8v2H4v-6h2v-2H2V8h6V6h2z"/></svg>`;return n?`<figure class="${r?`on`:``}">${i}<figcaption>${r?`✓ `:``}${n[t]}</figcaption></figure>`:i}).join(``),Q(`onward`).hidden=!r,r&&(Q(`onward`).onclick=r),Q(r?`onward`:`replay`).focus({preventScroll:!0})}update(e){let t=(e,t,n)=>{this.old[e]!==t&&(this.old[e]=t,n(t))},n=(e,t)=>n=>Q(e).classList.toggle(t,n),r=e.gateNear||!!e.lowNear,i=e.catNear;t(`jump`,r,n(`jump`,`on`)),t(`cat`,i&&e.bag>0,n(`fruit`,`cat`)),t(`bare`,i&&!e.bag,n(`fruit`,`bare`)),(r||i)&&Q(`pad`).classList.contains(`quiet`)&&this.touched(),t(`empty`,!e.bag,n(`fruit`,`empty`)),t(`full`,!i&&e.energy>8,n(`fruit`,`full`)),t(`bag`,e.bag,e=>{Q(`count`).textContent=e}),t(`wings`,!!(e.wings||e.soar),n(`pad`,`flying`)),t(`gait`,e.gait,e=>{Q(`speed`).classList.toggle(`trot`,e===1),Q(`speed`).classList.toggle(`on`,e===2)}),t(`energy`,Math.round(e.energy*20)/20,e=>{Q(`arc`).setAttribute(`stroke-dasharray`,e+` 20`),Q(`arc`).setAttribute(`stroke`,e>4?`#78D660`:e>2?`#FFB038`:`#F0483C`)})}},wS=e=>e.flatMap(([e,t])=>{let n=document.createElement(`dt`),r=document.createElement(`dd`);return n.textContent=e,r.textContent=t,[n,r]});fS.zone=`forest`;var TS=[`horse-rider`,`puff`,`sparkle`,`field-gate`,`fruit-burst`,`path-bricks`,`tree-birch`,`grass-tuft`,`flowers`,`mountain`,`cloud`,`gorge-wall`,`gorge-river`,`rainbow-gate`,`golden-apple`,...`giant-tree.forest-cliff.river-gorge.fern.forest-spruce.stone-bridge.waterfall.hanging-bridge.boulder.river-rapids.broken-arch.standing-stone.magic-spring.magic-grass.old-roots.kings-coach.fallen-tree.fawn.deer-mother.elf-tower.elf-castle.elf.elf-pot.lumberjack-cabin.coach-horse.king.lumberjack.axe.cream.firewood`.split(`.`).map(e=>`forest-river/`+e)],ES=[`coach`,`lynx`,`stone-bridge`,`roots`,`lumberjack`,`ravens`,`giants`,`rope-bridge`,`deer`,`witch`,`gate`,`stones`,`high-bridge`,`spring`,`elf`,`start`],eC={haze:`#DCE3CB`,blue:`#8DBBDD`,full:{see:130,haze:16},light:{see:84,haze:12}},tC=e=>document.getElementById(e),nC={frames:0,since:0,low:999,sum:0,n:0},rC=`pferd-obst-puma-forest`,iC=`#23415C`;e(`forest`),document.body.classList.add(`roam`,`forest`),_r(tC(`menuTitle`),()=>q.ui.thisGame),_r(tC(`again`),()=>q.ui.fresh),_r(tC(`intro`),()=>q.ui.intro);for(let e of[`fruit`,`dead`])tC(e).style.display=`none`;var aC=await(await fetch(`models/flower-valley/path-layout.json`)).json(),oC=new m2(Sv,Cv.lines,aC.path.straight.variants),sC=!1,cC=!1,lC=null,uC=null,dC=null,fC=1,pC=null,mC=null,hC=30,gC=0,_C=0,vC=(e,t={})=>{if(!lC)return;lC.on(e,t),uC.on(e,t),dC.on(e,t),fS.on(e,t);let n=q.say;e===`refuse`&&!lC.out&&(rw.say(n.notHere),SS(30)),e!==`found`||yC.card||yC.scene||mC||(rw.say(t.all?n.allPlaces:n.place(q.places[t.place.id]),2e3),SS(40)),e===`card`&&(mC=t.card,SS(40)),e===`aim`&&xC(!0),e===`accept`&&rw.say(n.accept,1800),e===`touch`&&(SS(60),rw.say(n.together[t.who],2600)),e===`brought`&&(SS(40),rw.say(n.brought[t.quest.id],2200)),e===`hit`&&(SS(50),t.what===`cut-tree`&&rw.say(n.chop[t.n-1],800)),e===`works`&&(SS(80),rw.say(n.works[t.what],2e3)),e===`tree-hint`&&rw.say(n.treeHint,3e3),e===`hitch`&&rw.say(n.hitch,2200),e===`pull`&&(_C=0,rw.say(n.haul,3600)),e===`creak`&&SS(20),e===`stands`&&(SS(140),rw.say(n.stands,1800)),e===`help`&&(tC(`map`).classList.remove(`help`),tC(`map`).offsetWidth,tC(`map`).classList.add(`help`)),[`accept`,`task`,`step`,`touch`,`scene`,`won`].includes(e)&&(hC=.5)},$=new S8(oC,ES,vC),yC=new fb(oC,$,vC),bC=()=>{let e=oC.data.places.start;$.reset(e.x,e.y,.1),yC.reset()},xC=e=>{let{to:t}=yC,n=t.quest,r=tC(`strip`),i=q.strip.free,a=``,o=``;if(t.kind===`place`)i=q.rideTo(t.place);else if(t.kind===`new`)i=q.quests[n.id].fresh,a=t6(`new`,n.colour);else if(n){let e=yC.at(n)?.who.length??1;i=e>1?`${q.names[t.who]}: ${q.places[t.place]} (${q.count(n.found.length,e)})`:q.quests[n.id].steps[n.task]?.[n.step]??``,a=t6(n.sign,n.colour),o=n.tasks.map((e,t)=>`<i class="${t<n.task?`ok`:``}"></i>`).join(``)}r.style.setProperty(`--q`,n?.colour??iC),tC(`goalName`).textContent=i,tC(`goalSign`).innerHTML=a,tC(`dots`).innerHTML=o,e&&(r.classList.remove(`short`,`news`),r.offsetWidth,r.classList.add(`news`),gC=7)},SC=()=>{if(!cC)return!1;try{localStorage.setItem(rC,JSON.stringify({v:1,ride:$.save(),quests:yC.save()}))}catch{}return!0},CC=()=>{try{let e=JSON.parse(localStorage.getItem(rC));return e?.v===1?e:null}catch{return null}},wC=()=>{try{localStorage.removeItem(rC)}catch{}},TC=()=>{let e=CC();if(bC(),e)try{$.load(e.ride),yC.load(e.quests)}catch(e){console.warn(`The saved game could not be read`,e),bC()}return!!e},EC={ride:$,playing:()=>sC,tap(e){fS.on(`tap`,{kind:e})},sound(e){fS.levels(bS.sound,bS.effects,bS.music),e&&fS.on(`pick`)},stats:()=>[[q.stats.time,(e=>`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,`0`)}`)($.stats.time)],[q.stats.way,q.stats.km($.stats.metres/1e3)],[q.ui.golden,q.count(yC.apples,3)],[q.stats.places,q.count($.seen.size,ES.length)],[q.stats.rate,nC.n?q.stats.rateOf(Math.round(nC.sum/nC.n),nC.low):`-`],[q.stats.sharp,Math.round(fC*100)+`%`]],start(){cC=!0,mC=null,hC=30,fS.unlock();let e=TC();lC.reset(),uC.reset(),Object.assign(nC,{frames:0,since:performance.now(),low:999,sum:0,n:0}),sC=!0,rw.begin(),tC(`open`).hidden=tC(`speedometer`).hidden=!1,xC(!0),rw.say(e?q.say.welcome:q.say.howTo,e?1800:4200)},restart(){wC(),this.start()},pause(e){cC&&(sC=!e,$.joy=$.pull=0,e&&SC(),rw.paused(e),tC(`open`).hidden=e,ew(tC(`again`),!0),nC.frames=0,nC.since=performance.now(),e?fS.rest():fS.unlock())},page(e,t){if(!cC||!pC&&!sC||e&&pC===`card`&&e!==`card`)return;let n=pC;pC=e,sC=!e,$.joy=$.pull=0,n&&!e&&nw.hide(),document.body.classList.toggle(`carded`,e===`card`),tC(`nav`).hidden=!e||e===`card`;for(let t of[`bag`,`quests`])tC(`nav-`+t).classList.toggle(`on`,t===e),tC(`nav-`+t).setAttribute(`aria-pressed`,t===e);e===`bag`?nw.bag():e===`quests`?nw.list(t):e===`card`&&nw.card(t),e?!tC(`nav`).hidden&&!n&&tC(`mapClose`).focus({preventScroll:!0}):(fS.unlock(),nC.frames=0,nC.since=performance.now(),SC(),n&&tC(`mapClose`).blur())}},ew=(e,t=!1)=>{let n=!t&&!!e.sure;return e.sure=!t&&!n,_r(e,()=>e.sure?q.ui.really:q.ui.fresh),n},tw=e=>()=>{e.call(yC),EC.page(null)},nw=null,rw=new CS(EC);EC.sound(),bC(),tC(`again`).onclick=()=>{ew(tC(`again`))&&EC.restart()},tC(`fresh`).onclick=()=>{ew(tC(`fresh`))&&(wC(),tC(`play`).click())},tC(`mapClose`).onclick=()=>EC.page(null);for(let e of[`bag`,`quests`])tC(`nav-`+e).onclick=()=>{pC!==e&&EC.page(e)};for(let e of[`map`,`strip`])tC(e).onclick=()=>{tC(e).blur(),EC.page(`quests`)};addEventListener(`keydown`,e=>{if(e.repeat)return;let t={KeyB:`bag`,KeyQ:`quests`}[e.code];t&&pC!==`card`?EC.page(pC===t?null:t):e.code===`Escape`&&pC&&pC!==`card`&&EC.page(null)});try{let e=v2(oC,[d4.x,-d4.z,d4.y]),t=new yc(e.data,e.size,e.size);t.magFilter=t.minFilter=d,t.needsUpdate=!0;let n=new h4(tC(`view`),bS.light?`light`:`full`,eC),r=await g7(TS,e=>rw.progress(e),{palette:`forest-river/forest-river`,shade:{map:t,half:e.half}}),i=(e,t)=>{sC&&fS.on(e,t)},a=new e3(n,r,oC),o=new p6(oC);dC=new v6(n,r,oC,i);let s=new E6(n,r,oC);lC=new E3(n,r,oC,a),uC=new h8(n,r,oC,a,lC.horse,lC.fx,i);let c=mx(r,{axe:`axe`,cream:`cream`},[]),l=e=>e===`fawn`&&yC.quest(`fawn`).state===`done`,u=new px(r,l,()=>{},()=>!1,(e,t)=>Sb(e,t,l));nw=new E8({quests:yC,ride:$,land:oC,portrait:u,small:{pictures:c,golden:c.golden,parts:e=>hx(c.golden,e)},act:{yes:tw(yC.yes),later:tw(yC.later),ok:tw(yC.ok),choose:e=>yC.choose(e),way:e=>{e.state===`new`?yC.askAt(e.id):yC.choose(e.id),EC.page(null)}}}),await document.fonts.ready,TC();let f=(e,t=!1)=>{dC.update(e,$,yC),s.update(e,$),a.loose.swing=s.swing,lC.film=uC.film(yC),lC.calm=yC.to.kind===`quest`&&Math.hypot(yC.to.x-$.x,yC.to.y-$.y)<22,uC.relax(),lC.update(e,$),uC.update(e,$,yC,n.camera.position,t)};f(.016),f(.016,!0),await n.renderer.compileAsync(n.scene,n.camera),n.render(),rw.ready(!!CC()),tC(`fresh`).hidden=!CC(),ml(()=>{cC&&xC(!1)});let p=()=>{let e=Math.cos($.turn),t=Math.sin($.turn),n=(n,r,i,a)=>({near:Math.max(0,Math.min(1,1-(n-8)/a)),side:(r*e+i*t)/Math.max(n,8)}),r=oC.river.y($.y)-$.x,i=oC.falls.map(e=>[(e.x0+e.x1)/2-$.x,e.y-$.y]).sort((e,t)=>Math.hypot(...e)-Math.hypot(...t))[0];return{river:n(Math.abs(r),r,0,30),fountain:n(Math.hypot(...i),...i,60),wood:{near:.35,side:0}}},m=performance.now(),h=0,g=bS.light?30:0,_=n.level.pixels,v=e=>{if(sC){for(let t=e;t>1e-5;t-=1/60){let e=Math.min(t,1/60);$.energy=10,mC&&($.joy=$.pull=0),$.step(e),yC.step(e)}fS.update(e,$,oC.under($.x,$.y),p)}if((sC||!cC)&&f(e,!cC),sC){if(rw.update($),o.update($,yC),mC&&$.v<.3){let e=mC;mC=null,EC.page(`card`,e);return}(hC-=e)<0&&SC()&&(hC=30),gC&&(gC-=e)<=0&&(gC=0,tC(`strip`).classList.add(`short`)),yC.pull?.mode===`pull`&&(_C=yC.pull.moves?0:_C+e)>6&&(_C=0,rw.say(q.say.haul,3600));let t=$.metres,n=yC.act||yC.pull||yC.scene||yC.to.kind===`none`?``:t<25?`${Math.round(t)} m`:`${Math.round(t/10)*10} m`;tC(`goalFar`).textContent!==n&&(tC(`goalFar`).textContent=n)}},y=e=>{if(requestAnimationFrame(y),window.game?.hold||e-m<g)return;let t=(e-m)/1e3;if(m=e,v(Math.max(0,Math.min(.05,t))),!pC){if(n.render(),sC&&++nC.frames&&e-nC.since>1e3){let t=Math.round(nC.frames*1e3/(e-nC.since));nC.frames=0,nC.since=e,$.stats.time>3&&(nC.low=Math.min(nC.low,t),nC.sum+=t,nC.n++),tC(`speedometer`).textContent=q.stats.now(t)}h=Math.max(0,h+(t>(g?.045:.026)&&t<.25?1:-1)),sC&&h>90&&fC>.5&&(h=0,fC*=.82,n.level={...n.level,pixels:_*fC},n.resize())}};document.addEventListener(`visibilitychange`,()=>{document.hidden&&(sC?EC.pause(!0):SC())}),new URLSearchParams(location.search).has(`test`)&&(window.game={sound:(e,t)=>fS.on(e,t),quests:yC,folk:uC,pages:nw,portrait:u,keep:SC,ride:$,land:oC,view:lC,scenery:a,stage:n,hud:rw,control:EC,wildlife:dC,elves:s,pace:nC,step:v,draw:()=>n.render(),go(e,t,n=0){$.reset(e,t,n),yC.reset(),lC.reset(),uC.reset()},jump(e,t,n=0){let r=$.save();$.load({...r,x:e,y:t,turn:n}),lC.reset()}}),requestAnimationFrame(y)}catch(e){console.error(e),rw.failed()}