var Bh=0,Lc=1,Dh=2;var Ei=1,Rh=2,cs=3,ci=0,Ye=1,qe=2,Si=0,ls=1,Uc=2,Fc=3,Nc=4,Ih=5;var bi=100,Lh=101,Uh=102,Fh=103,Nh=104,Oh=200,zh=201,Hh=202,Qh=203,Oc=204,zc=205,Gh=206,kh=207,Xh=208,Vh=209,Yh=210,Wh=211,Jh=212,jh=213,Kh=214,eo=0,no=1,io=2,Ki=3,so=4,ro=5,oo=6,ao=7,Ho=0,qh=1,Zh=2,In=0,Hc=1,Qc=2,Gc=3,sr=4,kc=5,Xc=6,Vc=7;var Yc=300,Jn=301,li=302,rr=303,or=304,co=1e3,Sn=1001,lo=1002,we=1003,Qo=1004;var Wc=1005;var Ge=1006,$h=1007;var Ci=1008;var Ze=1009,Jc=1010,jc=1011,hs=1012,Go=1013,vn=1014,We=1015,xn=1016,ko=1017,Xo=1018,_i=1020,Kc=35902,qc=35899,Zc=1021,$c=1022,wn=1023,_n=1026,Ln=1027,Vo=1028,Yo=1029,hi=1030,Wo=1031;var Jo=1033,ar=33776,cr=33777,lr=33778,hr=33779,jo=35840,Ko=35841,qo=35842,Zo=35843,$o=36196,ta=37492,ea=37496,na=37488,ia=37489,ur=37490,sa=37491,ra=37808,oa=37809,aa=37810,ca=37811,la=37812,ha=37813,ua=37814,fa=37815,da=37816,pa=37817,ga=37818,ma=37819,Aa=37820,va=37821,xa=36492,wa=36494,Ma=36495,ya=36283,Ea=36284,fr=36285,Sa=36286;var Ts=2300,ho=2301,$r=2302,Ec=2303,Sc=2400,bc=2401,Cc=2402;var tu=3200;var ba=0,eu=1,jn="",Re="srgb",Ps="srgb-linear",Bs="linear",ce="srgb";var to=7680;var nu=519,iu=512,su=513,ru=514,tl=515,ou=516,au=517,el=518,nl=519,cu=35044;var il="300 es",cn=2e3,qi=2001;function Pf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Bf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Bf.Float16Array=Float16Array);function Df(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ds(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function lu(){let i=Ds("canvas");return i.style.display="block",i}var Kl={},Zi=null;function sl(...i){let t="THREE."+i.shift();Zi?Zi("log",t,...i):console.log(t,...i)}function hu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ot(...i){i=hu(i);let t="THREE."+i.shift();if(Zi)Zi("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ft(...i){i=hu(i);let t="THREE."+i.shift();if(Zi)Zi("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function bn(...i){let t=i.join(" ");t in Kl||(Kl[t]=!0,Ot(...i))}function uu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var fu={[eo]:eo,[io]:oo,[so]:so,[Ki]:ro,[no]:no,[oo]:io,[ao]:ao,[ro]:Ki},Tn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ue=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ka=Math.PI/180,uo=180/Math.PI;function us(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ue[i&255]+Ue[i>>8&255]+Ue[i>>16&255]+Ue[i>>24&255]+"-"+Ue[t&255]+Ue[t>>8&255]+"-"+Ue[t>>16&15|64]+Ue[t>>24&255]+"-"+Ue[e&63|128]+Ue[e>>8&255]+"-"+Ue[e>>16&255]+Ue[e>>24&255]+Ue[n&255]+Ue[n>>8&255]+Ue[n>>16&255]+Ue[n>>24&255]).toLowerCase()}function $t(i,t,e){return Math.max(t,Math.min(e,i))}function Rf(i,t){return(i%t+t)%t}function qa(i,t,e){return(1-e)*i+e*t}function Ca(i){return Math.pow(2,Math.floor(Math.log2(i)))}function rl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function If(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=rl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Lf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=rl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var rt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],m=r[o+2],M=r[o+3];if(f!==M||c!==u||l!==d||h!==m){let p=c*u+l*d+h*m+f*M;p<0&&(u=-u,d=-d,m=-m,M=-M,p=-p);let g=1-a;if(p<.9995){let v=Math.acos(p),b=Math.sin(v);g=Math.sin(g*v)/b,a=Math.sin(a*v)/b,c=c*g+u*a,l=l*g+d*a,h=h*g+m*a,f=f*g+M*a}else{c=c*g+u*a,l=l*g+d*a,h=h*g+m*a,f=f*g+M*a;let v=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=v,l*=v,h*=v,f*=v}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+h*f+c*d-l*u,t[e+1]=c*m+h*u+l*f-a*d,t[e+2]=l*m+h*d+a*u-c*f,t[e+3]=h*m-a*f-c*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),f=a(r/2),u=c(n/2),d=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=u*h*f+l*d*m,this._y=l*d*f-u*h*m,this._z=l*h*m+u*d*f,this._w=l*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+l*d*m,this._y=l*d*f-u*h*m,this._z=l*h*m-u*d*f,this._w=l*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-l*d*m,this._y=l*d*f+u*h*m,this._z=l*h*m+u*d*f,this._w=l*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-l*d*m,this._y=l*d*f+u*h*m,this._z=l*h*m-u*d*f,this._w=l*h*f+u*d*m;break;case"YZX":this._x=u*h*f+l*d*m,this._y=l*d*f+u*h*m,this._z=l*h*m-u*d*f,this._w=l*h*f-u*d*m;break;case"XZY":this._x=u*h*f-l*d*m,this._y=l*d*f-u*h*m,this._z=l*h*m+u*d*f,this._w=l*h*f+u*d*m;break;default:Ot("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ql.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ql.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+c*l+o*f-a*h,this.y=n+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Za.copy(this).projectOnVector(t),this.sub(Za)}reflect(t){return this.sub(Za.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Za=new R,ql=new Pn,Gt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],d=n[5],m=n[8],M=s[0],p=s[3],g=s[6],v=s[1],b=s[4],x=s[7],C=s[2],S=s[5],A=s[8];return r[0]=o*M+a*v+c*C,r[3]=o*p+a*b+c*S,r[6]=o*g+a*x+c*A,r[1]=l*M+h*v+f*C,r[4]=l*p+h*b+f*S,r[7]=l*g+h*x+f*A,r[2]=u*M+d*v+m*C,r[5]=u*p+d*b+m*S,r[8]=u*g+d*x+m*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,u=a*c-h*r,d=l*r-o*c,m=e*f+n*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/m;return t[0]=f*M,t[1]=(s*l-h*n)*M,t[2]=(a*n-s*o)*M,t[3]=u*M,t[4]=(h*e-s*c)*M,t[5]=(s*r-a*e)*M,t[6]=d*M,t[7]=(n*c-l*e)*M,t[8]=(o*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return bn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($a.makeScale(t,e)),this}rotate(t){return bn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($a.makeRotation(-t)),this}translate(t,e){return bn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($a.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},$a=new Gt,Zl=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$l=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Uf(){let i={enabled:!0,workingColorSpace:Ps,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ce&&(s.r=Vn(s.r),s.g=Vn(s.g),s.b=Vn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ce&&(s.r=ji(s.r),s.g=ji(s.g),s.b=ji(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===jn?Bs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ps]:{primaries:t,whitePoint:n,transfer:Bs,toXYZ:Zl,fromXYZ:$l,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Re},outputColorSpaceConfig:{drawingBufferColorSpace:Re}},[Re]:{primaries:t,whitePoint:n,transfer:ce,toXYZ:Zl,fromXYZ:$l,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Re}}}),i}var ne=Uf();function Vn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ji(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ui,fo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ui===void 0&&(Ui=Ds("canvas")),Ui.width=t.width,Ui.height=t.height;let s=Ui.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ui}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ds("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Vn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Vn(e[n]/255)*255):e[n]=Vn(e[n]);return{data:e,width:t.width,height:t.height}}else return Ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ff=0,$i=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=us(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(tc(s[o].image)):r.push(tc(s[o]))}else r=tc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function tc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?fo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ot("Texture: Unable to serialize Texture."),{})}var Nf=0,ec=new R,ke=class i extends Tn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Sn,s=Sn,r=Ge,o=Ci,a=wn,c=Ze,l=i.DEFAULT_ANISOTROPY,h=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=us(),this.name="",this.source=new $i(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ec).x}get height(){return this.source.getSize(ec).y}get depth(){return this.source.getSize(ec).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ot(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ot(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case co:t.x=t.x-Math.floor(t.x);break;case Sn:t.x=t.x<0?0:1;break;case lo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case co:t.y=t.y-Math.floor(t.y);break;case Sn:t.y=t.y<0?0:1;break;case lo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ke.DEFAULT_IMAGE=null;ke.DEFAULT_MAPPING=Yc;ke.DEFAULT_ANISOTROPY=1;var fe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=$t(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],m=c[9],M=c[2],p=c[6],g=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-M)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+M)<.1&&Math.abs(m+p)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(l+1)/2,x=(d+1)/2,C=(g+1)/2,S=(h+u)/4,A=(f+M)/4,E=(m+p)/4;return b>x&&b>C?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=S/n,r=A/n):x>C?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=S/s,r=E/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=A/r,s=E/r),this.set(n,s,r,e),this}let v=Math.sqrt((p-m)*(p-m)+(f-M)*(f-M)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(p-m)/v,this.y=(f-M)/v,this.z=(u-h)/v,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},po=class extends Tn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ge,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ke({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ge,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=t,c.height=e,c.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new $i(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},sn=class extends po{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Rs=class extends ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=we,this.minFilter=we,this.wrapR=Sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var go=class extends ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=we,this.minFilter=we,this.wrapR=Sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ae=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,c,l,h,f,u,d,m,M,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,f,u,d,m,M,p)}set(t,e,n,s,r,o,a,c,l,h,f,u,d,m,M,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=m,g[11]=M,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Fi.setFromMatrixColumn(t,0).length(),r=1/Fi.setFromMatrixColumn(t,1).length(),o=1/Fi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,m=a*h,M=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=d+m*l,e[5]=u-M*l,e[9]=-a*c,e[2]=M-u*l,e[6]=m+d*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*h,d=c*f,m=l*h,M=l*f;e[0]=u+M*a,e[4]=m*a-d,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=M+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*h,d=c*f,m=l*h,M=l*f;e[0]=u-M*a,e[4]=-o*f,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=M-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*h,d=o*f,m=a*h,M=a*f;e[0]=c*h,e[4]=m*l-d,e[8]=u*l+M,e[1]=c*f,e[5]=M*l+u,e[9]=d*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,d=o*l,m=a*c,M=a*l;e[0]=c*h,e[4]=M-u*f,e[8]=m*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*f+m,e[10]=u-M*f}else if(t.order==="XZY"){let u=o*c,d=o*l,m=a*c,M=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+M,e[5]=o*h,e[9]=d*f-m,e[2]=m*f-d,e[6]=a*h,e[10]=M*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Of,t,zf)}lookAt(t,e,n){let s=this.elements;return en.subVectors(t,e),en.lengthSq()===0&&(en.z=1),en.normalize(),qn.crossVectors(n,en),qn.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),qn.crossVectors(n,en)),qn.normalize(),br.crossVectors(en,qn),s[0]=qn.x,s[4]=br.x,s[8]=en.x,s[1]=qn.y,s[5]=br.y,s[9]=en.y,s[2]=qn.z,s[6]=br.z,s[10]=en.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],d=n[13],m=n[2],M=n[6],p=n[10],g=n[14],v=n[3],b=n[7],x=n[11],C=n[15],S=s[0],A=s[4],E=s[8],B=s[12],T=s[1],U=s[5],F=s[9],L=s[13],O=s[2],G=s[6],X=s[10],N=s[14],j=s[3],V=s[7],Z=s[11],ot=s[15];return r[0]=o*S+a*T+c*O+l*j,r[4]=o*A+a*U+c*G+l*V,r[8]=o*E+a*F+c*X+l*Z,r[12]=o*B+a*L+c*N+l*ot,r[1]=h*S+f*T+u*O+d*j,r[5]=h*A+f*U+u*G+d*V,r[9]=h*E+f*F+u*X+d*Z,r[13]=h*B+f*L+u*N+d*ot,r[2]=m*S+M*T+p*O+g*j,r[6]=m*A+M*U+p*G+g*V,r[10]=m*E+M*F+p*X+g*Z,r[14]=m*B+M*L+p*N+g*ot,r[3]=v*S+b*T+x*O+C*j,r[7]=v*A+b*U+x*G+C*V,r[11]=v*E+b*F+x*X+C*Z,r[15]=v*B+b*L+x*N+C*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],d=t[14],m=t[3],M=t[7],p=t[11],g=t[15],v=c*d-l*u,b=a*d-l*f,x=a*u-c*f,C=o*d-l*h,S=o*u-c*h,A=o*f-a*h;return e*(M*v-p*b+g*x)-n*(m*v-p*C+g*S)+s*(m*b-M*C+g*A)-r*(m*x-M*S+p*A)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],d=t[11],m=t[12],M=t[13],p=t[14],g=t[15],v=e*a-n*o,b=e*c-s*o,x=e*l-r*o,C=n*c-s*a,S=n*l-r*a,A=s*l-r*c,E=h*M-f*m,B=h*p-u*m,T=h*g-d*m,U=f*p-u*M,F=f*g-d*M,L=u*g-d*p,O=v*L-b*F+x*U+C*T-S*B+A*E;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/O;return t[0]=(a*L-c*F+l*U)*G,t[1]=(s*F-n*L-r*U)*G,t[2]=(M*A-p*S+g*C)*G,t[3]=(u*S-f*A-d*C)*G,t[4]=(c*T-o*L-l*B)*G,t[5]=(e*L-s*T+r*B)*G,t[6]=(p*x-m*A-g*b)*G,t[7]=(h*A-u*x+d*b)*G,t[8]=(o*F-a*T+l*E)*G,t[9]=(n*T-e*F-r*E)*G,t[10]=(m*S-M*x+g*v)*G,t[11]=(f*x-h*S-d*v)*G,t[12]=(a*B-o*U-c*E)*G,t[13]=(e*U-n*B+s*E)*G,t[14]=(M*b-m*C-p*v)*G,t[15]=(h*C-f*b+u*v)*G,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,u=r*l,d=r*h,m=r*f,M=o*h,p=o*f,g=a*f,v=c*l,b=c*h,x=c*f,C=n.x,S=n.y,A=n.z;return s[0]=(1-(M+g))*C,s[1]=(d+x)*C,s[2]=(m-b)*C,s[3]=0,s[4]=(d-x)*S,s[5]=(1-(u+g))*S,s[6]=(p+v)*S,s[7]=0,s[8]=(m+b)*A,s[9]=(p-v)*A,s[10]=(1-(u+M))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Fi.set(s[0],s[1],s[2]).length(),a=Fi.set(s[4],s[5],s[6]).length(),c=Fi.set(s[8],s[9],s[10]).length();r<0&&(o=-o),pn.copy(this);let l=1/o,h=1/a,f=1/c;return pn.elements[0]*=l,pn.elements[1]*=l,pn.elements[2]*=l,pn.elements[4]*=h,pn.elements[5]*=h,pn.elements[6]*=h,pn.elements[8]*=f,pn.elements[9]*=f,pn.elements[10]*=f,e.setFromRotationMatrix(pn),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=cn,c=!1){let l=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),m,M;if(c)m=r/(o-r),M=o*r/(o-r);else if(a===cn)m=-(o+r)/(o-r),M=-2*o*r/(o-r);else if(a===qi)m=-o/(o-r),M=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=M,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=cn,c=!1){let l=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),m,M;if(c)m=1/(o-r),M=o/(o-r);else if(a===cn)m=-2/(o-r),M=-(o+r)/(o-r);else if(a===qi)m=-1/(o-r),M=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=M,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Fi=new R,pn=new ae,Of=new R(0,0,0),zf=new R(1,1,1),qn=new R,br=new R,en=new R,th=new ae,eh=new Pn,Yn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin($t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-$t(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin($t(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-$t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return th.makeRotationFromQuaternion(t),this.setFromRotationMatrix(th,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return eh.setFromEuler(this),this.setFromQuaternion(eh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yn.DEFAULT_ORDER="XYZ";var Is=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Hf=0,nh=new R,Ni=new Pn,Hn=new ae,Cr=new R,xs=new R,Qf=new R,Gf=new Pn,ih=new R(1,0,0),sh=new R(0,1,0),rh=new R(0,0,1),oh={type:"added"},kf={type:"removed"},Oi={type:"childadded",child:null},nc={type:"childremoved",child:null},ic=!0,sc=!0,je=class i extends Tn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new R,e=new Yn,n=new Pn,s=new R(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ae},normalMatrix:{value:new Gt}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=ic,this.matrixWorldAutoUpdate=sc,this.matrixWorldNeedsUpdate=!1,this.layers=new Is,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ni.setFromAxisAngle(t,e),this.quaternion.multiply(Ni),this}rotateOnWorldAxis(t,e){return Ni.setFromAxisAngle(t,e),this.quaternion.premultiply(Ni),this}rotateX(t){return this.rotateOnAxis(ih,t)}rotateY(t){return this.rotateOnAxis(sh,t)}rotateZ(t){return this.rotateOnAxis(rh,t)}translateOnAxis(t,e){return nh.copy(t).applyQuaternion(this.quaternion),this.position.add(nh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ih,t)}translateY(t){return this.translateOnAxis(sh,t)}translateZ(t){return this.translateOnAxis(rh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Cr.copy(t):Cr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(xs,Cr,this.up):Hn.lookAt(Cr,xs,this.up),this.quaternion.setFromRotationMatrix(Hn),s&&(Hn.extractRotation(s.matrixWorld),Ni.setFromRotationMatrix(Hn),this.quaternion.premultiply(Ni.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ft("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(oh),Oi.child=t,this.dispatchEvent(Oi),Oi.child=null):Ft("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(kf),nc.child=t,this.dispatchEvent(nc),nc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(oh),Oi.child=t,this.dispatchEvent(Oi),Oi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xs,t,Qf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xs,Gf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return bn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ic}static set DEFAULT_MATRIX_AUTO_UPDATE(t){bn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ic=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return bn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),sc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){bn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),sc=t}};je.DEFAULT_UP=new R(0,1,0);var Je=class extends je{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xf={type:"move"},ts=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let M of t.hand.values()){let p=e.getJointPose(M,n),g=this._getHandJoint(l,M);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;l.inputState.pinching&&u>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Xf)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Je;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},du={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gn={h:0,s:0,l:0},pi={h:0,s:0,l:0};function rc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Vt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Re){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ne.workingColorSpace){if(t=Rf(t,1),e=$t(e,0,1),n=$t(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=rc(o,r,t+1/3),this.g=rc(o,r,t),this.b=rc(o,r,t-1/3)}return ne.colorSpaceToWorking(this,s),this}setStyle(t,e=Re){function n(r){r!==void 0&&parseFloat(r)<1&&Ot("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ot("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ot("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Re){let n=du[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ot("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Vn(t.r),this.g=Vn(t.g),this.b=Vn(t.b),this}copyLinearToSRGB(t){return this.r=ji(t.r),this.g=ji(t.g),this.b=ji(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Re){return ne.workingToColorSpace(Fe.copy(this),t),Math.round($t(Fe.r*255,0,255))*65536+Math.round($t(Fe.g*255,0,255))*256+Math.round($t(Fe.b*255,0,255))}getHexString(t=Re){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.workingToColorSpace(Fe.copy(this),e);let n=Fe.r,s=Fe.g,r=Fe.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.workingToColorSpace(Fe.copy(this),e),t.r=Fe.r,t.g=Fe.g,t.b=Fe.b,t}getStyle(t=Re){ne.workingToColorSpace(Fe.copy(this),t);let e=Fe.r,n=Fe.g,s=Fe.b;return t!==Re?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(gn),this.setHSL(gn.h+t,gn.s+e,gn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(gn),t.getHSL(pi),gn.s===0&&(gn.h=pi.h),pi.s===0&&(pi.h=gn.h);let n=qa(gn.h,pi.h,e),s=qa(gn.s,pi.s,e),r=qa(gn.l,pi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fe=new Vt;Vt.NAMES=du;var Ls=class extends je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},mn=new R,Qn=new R,oc=new R,Gn=new R,zi=new R,Hi=new R,ah=new R,ac=new R,cc=new R,lc=new R,hc=new fe,uc=new fe,fc=new fe,Us=class i{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),mn.subVectors(t,e),s.cross(mn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){mn.subVectors(s,e),Qn.subVectors(n,e),oc.subVectors(t,e);let o=mn.dot(mn),a=mn.dot(Qn),c=mn.dot(oc),l=Qn.dot(Qn),h=Qn.dot(oc),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(l*c-a*h)*u,m=(o*h-a*c)*u;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Gn)===null?!1:Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Gn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Gn.x),c.addScaledVector(o,Gn.y),c.addScaledVector(a,Gn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return hc.setScalar(0),uc.setScalar(0),fc.setScalar(0),hc.fromBufferAttribute(t,e),uc.fromBufferAttribute(t,n),fc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(hc,r.x),o.addScaledVector(uc,r.y),o.addScaledVector(fc,r.z),o}static isFrontFacing(t,e,n,s){return mn.subVectors(n,e),Qn.subVectors(t,e),mn.cross(Qn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mn.subVectors(this.c,this.b),Qn.subVectors(this.a,this.b),mn.cross(Qn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;zi.subVectors(s,n),Hi.subVectors(r,n),ac.subVectors(t,n);let c=zi.dot(ac),l=Hi.dot(ac);if(c<=0&&l<=0)return e.copy(n);cc.subVectors(t,s);let h=zi.dot(cc),f=Hi.dot(cc);if(h>=0&&f<=h)return e.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(n).addScaledVector(zi,o);lc.subVectors(t,r);let d=zi.dot(lc),m=Hi.dot(lc);if(m>=0&&d<=m)return e.copy(r);let M=d*l-c*m;if(M<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(Hi,a);let p=h*m-d*f;if(p<=0&&f-h>=0&&d-m>=0)return ah.subVectors(r,s),a=(f-h)/(f-h+(d-m)),e.copy(s).addScaledVector(ah,a);let g=1/(p+M+u);return o=M*g,a=u*g,e.copy(n).addScaledVector(zi,o).addScaledVector(Hi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Bn=class{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(An.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(An.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=An.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,An):An.fromBufferAttribute(r,o),An.applyMatrix4(t.matrixWorld),this.expandByPoint(An);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_r.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_r.copy(n.boundingBox)),_r.applyMatrix4(t.matrixWorld),this.union(_r)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,An),An.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ws),Tr.subVectors(this.max,ws),Qi.subVectors(t.a,ws),Gi.subVectors(t.b,ws),ki.subVectors(t.c,ws),!dc(Vf,Qi,Gi,ki,Tr)))return!1;Zn.subVectors(Gi,Qi),$n.subVectors(ki,Gi),gi.subVectors(Qi,ki);let e=[0,-Zn.z,Zn.y,0,-$n.z,$n.y,0,-gi.z,gi.y,Zn.z,0,-Zn.x,$n.z,0,-$n.x,gi.z,0,-gi.x,-Zn.y,Zn.x,0,-$n.y,$n.x,0,-gi.y,gi.x,0];return dc(e,Qi,Gi,ki,Tr)?(Pr.crossVectors(Zn,$n),e=[Pr.x,Pr.y,Pr.z],dc(e,Qi,Gi,ki,Tr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,An).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(An).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},kn=[new R,new R,new R,new R,new R,new R,new R,new R],An=new R,_r=new Bn,Qi=new R,Gi=new R,ki=new R,Zn=new R,$n=new R,gi=new R,ws=new R,Tr=new R,Pr=new R,mi=new R,Vf=[1,0,0,0,1,0,0,0,1];function dc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){mi.fromArray(i,r);let a=s.x*Math.abs(mi.x)+s.y*Math.abs(mi.y)+s.z*Math.abs(mi.z),c=t.dot(mi),l=e.dot(mi),h=n.dot(mi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var be=new R,Br=new rt,Yf=0,Ce=class extends Tn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=cu,this.updateRanges=[],this.gpuType=We,this.version=0,this._normalizationScale=t!==void 0?rl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Br.fromBufferAttribute(this,e),Br.applyMatrix3(t),this.setXY(e,Br.x,Br.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix3(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix4(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyNormalMatrix(t),this.setXYZ(e,be.x,be.y,be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.transformDirection(t),this.setXYZ(e,be.x,be.y,be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):If(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Lf(t,this.array)}};var es=class extends Ce{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ns=class extends Ce{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ue=class extends Ce{constructor(t,e,n){super(new Float32Array(t),e,n)}},Wf=new Bn,Ms=new R,pc=new R,ei=class{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Wf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ms.subVectors(t,this.center);let e=Ms.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ms,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(pc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ms.copy(t.center).add(pc)),this.expandByPoint(Ms.copy(t.center).sub(pc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Jf=0,an=new ae,gc=new je,Xi=new R,nn=new Bn,ys=new Bn,yn=new R,Dr=new R,Rr=new R,Xe=class i extends Tn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Pf(t)?ns:es)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Gt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return an.makeRotationFromQuaternion(t),this.applyMatrix4(an),this}rotateX(t){return an.makeRotationX(t),this.applyMatrix4(an),this}rotateY(t){return an.makeRotationY(t),this.applyMatrix4(an),this}rotateZ(t){return an.makeRotationZ(t),this.applyMatrix4(an),this}translate(t,e,n){return an.makeTranslation(t,e,n),this.applyMatrix4(an),this}scale(t,e,n){return an.makeScale(t,e,n),this.applyMatrix4(an),this}lookAt(t){return gc.lookAt(t),gc.updateMatrix(),this.applyMatrix4(gc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xi).negate(),this.translate(Xi.x,Xi.y,Xi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ue(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];nn.setFromBufferAttribute(r),this.morphTargetsRelative?(Dr.addVectors(this.boundingBox.min,nn.min),Rr.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Dr),this.boundingBox.expandByPoint(Rr)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){let n=this.boundingSphere.center;if(nn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ys.setFromBufferAttribute(a),this.morphTargetsRelative?(Dr.addVectors(nn.min,ys.min),Rr.addVectors(nn.max,ys.max),nn.expandByPoint(Dr),nn.expandByPoint(Rr)):(nn.expandByPoint(ys.min),nn.expandByPoint(ys.max))}nn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)yn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(yn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)yn.fromBufferAttribute(a,l),c&&(Xi.fromBufferAttribute(t,l),yn.add(Xi)),s=Math.max(s,n.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ce(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let B=0;B<n.count;B++)a[B]=new R,c[B]=new R;let h=new R,f=new R,u=new R,d=new rt,m=new rt,M=new rt,p=new R,g=new R;function v(B,T,U){l[B]=l[T]=l[U]=1,h.fromBufferAttribute(n,B),f.fromBufferAttribute(n,T),u.fromBufferAttribute(n,U),d.fromBufferAttribute(r,B),m.fromBufferAttribute(r,T),M.fromBufferAttribute(r,U),f.sub(h),u.sub(h),m.sub(d),M.sub(d);let F=1/(m.x*M.y-M.x*m.y);isFinite(F)&&(p.copy(f).multiplyScalar(M.y).addScaledVector(u,-m.y).multiplyScalar(F),g.copy(u).multiplyScalar(m.x).addScaledVector(f,-M.x).multiplyScalar(F),a[B].add(p),a[T].add(p),a[U].add(p),c[B].add(g),c[T].add(g),c[U].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let B=0,T=b.length;B<T;++B){let U=b[B],F=U.start,L=U.count;for(let O=F,G=Math.min(t.count,F+L);O<G;O+=3)v(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let x=new R,C=new R,S=new R,A=new R;function E(B){S.fromBufferAttribute(s,B),A.copy(S);let T=a[B];x.copy(T),x.sub(S.multiplyScalar(S.dot(T))).normalize(),x.lengthSq()===0&&(Math.abs(A.x)<.9?x.set(1,0,0):x.set(0,1,0),x.crossVectors(A,x).normalize()),C.crossVectors(A,T);let F=C.dot(c[B])<0?-1:1;o.setXYZW(B,x.x,x.y,x.z,F)}for(let B=0,T=n.count;B<T;++B)l[B]&&E(B);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ce(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new R,r=new R,o=new R,a=new R,c=new R,l=new R,h=new R,f=new R;if(t)for(let u=0,d=t.count;u<d;u+=3){let m=t.getX(u+0),M=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,M),o.fromBufferAttribute(e,p),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,M),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)yn.fromBufferAttribute(t,e),yn.normalize(),t.setXYZ(e,yn.x,yn.y,yn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,f=a.normalized,u=new l.constructor(c.length*h),d=0,m=0;for(let M=0,p=c.length;M<p;M++){a.isInterleavedBufferAttribute?d=c[M]*a.data.stride+a.offset:d=c[M]*h;for(let g=0;g<h;g++)u[m++]=l[d++]}return new Ce(u,h,f)}if(this.index===null)return Ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let u=l[h],d=t(u,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let d=l[f];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var mc=new R,jf=new R,Kf=new Gt,Ne=class{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=mc.subVectors(n,e).cross(jf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(mc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Kf.getNormalMatrix(t),s=this.coplanarPoint(mc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},qf=0,ni=class extends Tn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=us(),this.name="",this.type="Material",this.blending=ls,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oc,this.blendDst=zc,this.blendEquation=bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=Ki,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=to,this.stencilZFail=to,this.stencilZPass=to,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ot(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ot(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Vt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ne().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new rt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new rt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Xn=new R,Ac=new R,Ir=new R,Lr=new R,mo=class{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Xn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xn.copy(this.origin).addScaledVector(this.direction,e),Xn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ac.copy(t).add(e).multiplyScalar(.5),Ir.copy(e).sub(t).normalize(),Lr.copy(this.origin).sub(Ac);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ir),a=Lr.dot(this.direction),c=-Lr.dot(Ir),l=Lr.lengthSq(),h=Math.abs(1-o*o),f,u,d,m;if(h>0)if(f=o*c-a,u=o*a-c,m=r*h,f>=0)if(u>=-m)if(u<=m){let M=1/h;f*=M,u*=M,d=f*(f+o*u+2*a)+u*(o*f+u+2*c)+l}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;else u<=-m?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l):u<=m?(f=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ac).addScaledVector(Ir,u),d}intersectSphere(t,e){if(t.radius<0)return null;Xn.subVectors(t.center,this.origin);let n=Xn.dot(this.direction),s=Xn.dot(Xn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Xn)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,d=t.z-o.z,m=e.x-o.x,M=e.y-o.y,p=e.z-o.z,g=n.x-o.x,v=n.y-o.y,b=n.z-o.z,x=Math.abs(c),C=Math.abs(l),S=Math.abs(h),A,E,B,T,U,F,L,O,G,X,N,j;if(x>=C&&x>=S?(B=c,F=f,G=m,j=g,c>=0?(A=l,E=h,T=u,U=d,L=M,O=p,X=v,N=b):(A=h,E=l,T=d,U=u,L=p,O=M,X=b,N=v)):C>=S?(B=l,F=u,G=M,j=v,l>=0?(A=h,E=c,T=d,U=f,L=p,O=m,X=b,N=g):(A=c,E=h,T=f,U=d,L=m,O=p,X=g,N=b)):(B=h,F=d,G=p,j=b,h>=0?(A=c,E=l,T=f,U=u,L=m,O=M,X=g,N=v):(A=l,E=c,T=u,U=f,L=M,O=m,X=v,N=g)),B===0)return null;let V=A/B,Z=E/B,ot=1/B,yt=T-V*F,kt=U-Z*F,W=L-V*G,mt=O-Z*G,St=X-V*j,Rt=N-Z*j,At=St*mt-Rt*W,It=yt*Rt-kt*St,ge=W*kt-mt*yt;if(s){if(At<0||It<0||ge<0)return null}else if((At<0||It<0||ge<0)&&(At>0||It>0||ge>0))return null;let Lt=At+It+ge;if(Lt===0)return null;let jt=ot*(At*F+It*G+ge*j);return(Lt>0?jt<0:jt>0)?null:this.at(jt/Lt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xi=class extends ni{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=Ho,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ch=new ae,Ai=new mo,Ur=new ei,lh=new R,Fr=new R,Nr=new R,Or=new R,hh=new R,uh=new R,fh=new R,zr=new rt,Hr=new rt,Qr=new rt,vc=new fe,Gr=new fe,dh=new R,kr=new R,pe=class extends je{constructor(t=new Xe,e=new xi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(o&&c){Gr.setScalar(0);for(let l=0,h=o.length;l<h;l++){let f=c[l];f!==0&&(vc.fromBufferAttribute(o[l],e),a?Gr.addScaledVector(vc,f):Gr.addScaledVector(vc.sub(n),f))}n.add(Gr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ur.copy(n.boundingSphere),Ur.applyMatrix4(r),Ai.copy(t.ray).recast(t.near),!(Ur.containsPoint(Ai.origin)===!1&&(Ai.intersectSphere(Ur,lh)===null||Ai.origin.distanceToSquared(lh)>(t.far-t.near)**2))&&(ch.copy(r).invert(),Ai.copy(t.ray).applyMatrix4(ch),!(n.boundingBox!==null&&Ai.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ai)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,M=u.length;m<M;m++){let p=u[m],g=o[p.materialIndex],v=Math.max(p.start,d.start),b=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let x=v,C=b;x<C;x+=3){let S=a.getX(x),A=a.getX(x+1),E=a.getX(x+2);s=Xr(this,g,t,n,l,h,f,S,A,E),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),M=Math.min(a.count,d.start+d.count);for(let p=m,g=M;p<g;p+=3){let v=a.getX(p),b=a.getX(p+1),x=a.getX(p+2);s=Xr(this,o,t,n,l,h,f,v,b,x),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,M=u.length;m<M;m++){let p=u[m],g=o[p.materialIndex],v=Math.max(p.start,d.start),b=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let x=v,C=b;x<C;x+=3){let S=x,A=x+1,E=x+2;s=Xr(this,g,t,n,l,h,f,S,A,E),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),M=Math.min(c.count,d.start+d.count);for(let p=m,g=M;p<g;p+=3){let v=p,b=p+1,x=p+2;s=Xr(this,o,t,n,l,h,f,v,b,x),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Zf(i,t,e,n,s,r,o,a){let c;if(t.side===Ye?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===ci,a),c===null)return null;kr.copy(a),kr.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(kr);return l<e.near||l>e.far?null:{distance:l,point:kr.clone(),object:i}}function Xr(i,t,e,n,s,r,o,a,c,l){i.getVertexAttribute("position",a,Fr),i.getVertexAttribute("position",c,Nr),i.getVertexAttribute("position",l,Or);let h=Zf(i,t,e,n,Fr,Nr,Or,dh);if(h){let f=new R;Us.getBarycoord(dh,Fr,Nr,Or,f),s&&(i.getVertexAttribute("uv",a,zr),i.getVertexAttribute("uv",c,Hr),i.getVertexAttribute("uv",l,Qr),h.uv=new rt().addScaledVector(zr,f.x).addScaledVector(Hr,f.y).addScaledVector(Qr,f.z)),r&&(i.getVertexAttribute("uv1",a,zr),i.getVertexAttribute("uv1",c,Hr),i.getVertexAttribute("uv1",l,Qr),h.uv1=new rt().addScaledVector(zr,f.x).addScaledVector(Hr,f.y).addScaledVector(Qr,f.z)),o&&(i.getVertexAttribute("normal",a,hh),i.getVertexAttribute("normal",c,uh),i.getVertexAttribute("normal",l,fh),h.normal=new R().addScaledVector(hh,f.x).addScaledVector(uh,f.y).addScaledVector(fh,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new R,materialIndex:0};Us.getNormal(Fr,Nr,Or,u.normal),h.face=u,h.barycoord=f}return h}var Fs=class extends ke{constructor(t=null,e=1,n=1,s,r,o,a,c,l=we,h=we,f,u){super(null,o,a,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var is=class extends Ce{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Vi=new ae,ph=new ae,Vr=[],gh=new Bn,$f=new ae,Es=new pe,Ss=new ei,Ns=class extends pe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new is(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,$f)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Bn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vi),gh.copy(t.boundingBox).applyMatrix4(Vi),this.boundingBox.union(gh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ei),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vi),Ss.copy(t.boundingSphere).applyMatrix4(Vi),this.boundingSphere.union(Ss)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Es.geometry=this.geometry,Es.material=this.material,Es.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ss.copy(this.boundingSphere),Ss.applyMatrix4(n),t.ray.intersectsSphere(Ss)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vi),ph.multiplyMatrices(n,Vi),Es.matrixWorld=ph,Es.raycast(t,Vr);for(let o=0,a=Vr.length;o<a;o++){let c=Vr[o];c.instanceId=r,c.object=this,e.push(c)}Vr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new is(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Fs(new Float32Array(s*this.count),s,this.count,Vo,We));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},vi=new ei,td=new rt(.5,.5),Yr=new R,ii=class{constructor(t=new Ne,e=new Ne,n=new Ne,s=new Ne,r=new Ne,o=new Ne){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=cn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],f=r[5],u=r[6],d=r[7],m=r[8],M=r[9],p=r[10],g=r[11],v=r[12],b=r[13],x=r[14],C=r[15];if(s[0].setComponents(l-o,d-h,g-m,C-v).normalize(),s[1].setComponents(l+o,d+h,g+m,C+v).normalize(),s[2].setComponents(l+a,d+f,g+M,C+b).normalize(),s[3].setComponents(l-a,d-f,g-M,C-b).normalize(),n)s[4].setComponents(c,u,p,x).normalize(),s[5].setComponents(l-c,d-u,g-p,C-x).normalize();else if(s[4].setComponents(l-c,d-u,g-p,C-x).normalize(),e===cn)s[5].setComponents(l+c,d+u,g+p,C+x).normalize();else if(e===qi)s[5].setComponents(c,u,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vi)}intersectsSprite(t){vi.center.set(0,0,0);let e=td.distanceTo(t.center);return vi.radius=.7071067811865476+e,vi.applyMatrix4(t.matrixWorld),this.intersectsSphere(vi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Yr.x=s.normal.x>0?t.max.x:t.min.x,Yr.y=s.normal.y>0?t.max.y:t.min.y,Yr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Yr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},mh=new ae,Ao=class i{constructor(){this.coordinateSystem=cn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];mh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ii),n[s].setFromProjectionMatrix(mh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ii),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Os=class extends ke{constructor(t=[],e=Jn,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},wi=class extends ke{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Wn=class extends ke{constructor(t,e,n=vn,s,r,o,a=we,c=we,l,h=_n,f=1){if(h!==_n&&h!==Ln)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new $i(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},zs=class extends Wn{constructor(t,e=vn,n=Jn,s,r,o=we,a=we,c,l=_n){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Hs=class extends ke{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ke=class i extends Xe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],u=0,d=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ue(l,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(f,2));function m(M,p,g,v,b,x,C,S,A,E,B){let T=x/A,U=C/E,F=x/2,L=C/2,O=S/2,G=A+1,X=E+1,N=0,j=0,V=new R;for(let Z=0;Z<X;Z++){let ot=Z*U-L;for(let yt=0;yt<G;yt++){let kt=yt*T-F;V[M]=kt*v,V[p]=ot*b,V[g]=O,l.push(V.x,V.y,V.z),V[M]=0,V[p]=0,V[g]=S>0?1:-1,h.push(V.x,V.y,V.z),f.push(yt/A),f.push(1-Z/E),N+=1}}for(let Z=0;Z<E;Z++)for(let ot=0;ot<A;ot++){let yt=u+ot+G*Z,kt=u+ot+G*(Z+1),W=u+(ot+1)+G*(Z+1),mt=u+(ot+1)+G*Z;c.push(yt,kt,mt),c.push(kt,W,mt),j+=6}a.addGroup(d,j,B),d+=j,u+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ss=class i extends Xe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],m=0,M=[],p=n/2,g=0;v(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new ue(f,3)),this.setAttribute("normal",new ue(u,3)),this.setAttribute("uv",new ue(d,2));function v(){let x=new R,C=new R,S=0,A=(e-t)/n;for(let E=0;E<=r;E++){let B=[],T=E/r,U=T*(e-t)+t;for(let F=0;F<=s;F++){let L=F/s,O=L*c+a,G=Math.sin(O),X=Math.cos(O);C.x=U*G,C.y=-T*n+p,C.z=U*X,f.push(C.x,C.y,C.z),x.set(G,A,X).normalize(),u.push(x.x,x.y,x.z),d.push(L,1-T),B.push(m++)}M.push(B)}for(let E=0;E<s;E++)for(let B=0;B<r;B++){let T=M[B][E],U=M[B+1][E],F=M[B+1][E+1],L=M[B][E+1];(t>0||B!==0)&&(h.push(T,U,L),S+=3),(e>0||B!==r-1)&&(h.push(U,F,L),S+=3)}l.addGroup(g,S,0),g+=S}function b(x){let C=m,S=new rt,A=new R,E=0,B=x===!0?t:e,T=x===!0?1:-1;for(let F=1;F<=s;F++)f.push(0,p*T,0),u.push(0,T,0),d.push(.5,.5),m++;let U=m;for(let F=0;F<=s;F++){let O=F/s*c+a,G=Math.cos(O),X=Math.sin(O);A.x=B*X,A.y=p*T,A.z=B*G,f.push(A.x,A.y,A.z),u.push(0,T,0),S.x=G*.5+.5,S.y=X*.5*T+.5,d.push(S.x,S.y),m++}for(let F=0;F<s;F++){let L=C+F,O=U+F;x===!0?h.push(O,O+1,L):h.push(O+1,O,L),E+=3}l.addGroup(g,E,x===!0?1:2),g+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var vo=class i extends Xe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new ue(r,3)),this.setAttribute("normal",new ue(r.slice(),3)),this.setAttribute("uv",new ue(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let b=new R,x=new R,C=new R;for(let S=0;S<e.length;S+=3)d(e[S+0],b),d(e[S+1],x),d(e[S+2],C),c(b,x,C,v)}function c(v,b,x,C){let S=C+1,A=[];for(let E=0;E<=S;E++){A[E]=[];let B=v.clone().lerp(x,E/S),T=b.clone().lerp(x,E/S),U=S-E;for(let F=0;F<=U;F++)F===0&&E===S?A[E][F]=B:A[E][F]=B.clone().lerp(T,F/U)}for(let E=0;E<S;E++)for(let B=0;B<2*(S-E)-1;B++){let T=Math.floor(B/2);B%2===0?(u(A[E][T+1]),u(A[E+1][T]),u(A[E][T])):(u(A[E][T+1]),u(A[E+1][T+1]),u(A[E+1][T]))}}function l(v){let b=new R;for(let x=0;x<r.length;x+=3)b.x=r[x+0],b.y=r[x+1],b.z=r[x+2],b.normalize().multiplyScalar(v),r[x+0]=b.x,r[x+1]=b.y,r[x+2]=b.z}function h(){let v=new R;for(let b=0;b<r.length;b+=3){v.x=r[b+0],v.y=r[b+1],v.z=r[b+2];let x=p(v)/2/Math.PI+.5,C=g(v)/Math.PI+.5;o.push(x,1-C)}m(),f()}function f(){for(let v=0;v<o.length;v+=6){let b=o[v+0],x=o[v+2],C=o[v+4],S=Math.max(b,x,C),A=Math.min(b,x,C);S>.9&&A<.1&&(b<.2&&(o[v+0]+=1),x<.2&&(o[v+2]+=1),C<.2&&(o[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function d(v,b){let x=v*3;b.x=t[x+0],b.y=t[x+1],b.z=t[x+2]}function m(){let v=new R,b=new R,x=new R,C=new R,S=new rt,A=new rt,E=new rt;for(let B=0,T=0;B<r.length;B+=9,T+=6){v.set(r[B+0],r[B+1],r[B+2]),b.set(r[B+3],r[B+4],r[B+5]),x.set(r[B+6],r[B+7],r[B+8]),S.set(o[T+0],o[T+1]),A.set(o[T+2],o[T+3]),E.set(o[T+4],o[T+5]),C.copy(v).add(b).add(x).divideScalar(3);let U=p(C);M(S,T+0,v,U),M(A,T+2,b,U),M(E,T+4,x,U)}}function M(v,b,x,C){C<0&&v.x===1&&(o[b]=v.x-1),x.x===0&&x.z===0&&(o[b]=C/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ot("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new rt:new R);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new R,s=[],r=[],o=[],a=new R,c=new ae;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new R)}r[0]=new R,o[0]=new R;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos($t(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos($t(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},rs=class extends rn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new rt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,d=l-this.aY;c=u*h-d*f+this.aX,l=u*f+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},xo=class extends rs{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ol(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+f)+(c-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Ah=new R,vh=new R,xc=new ol,wc=new ol,Mc=new ol,wo=class extends rn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new R){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(vh.subVectors(s[0],s[1]).add(s[0]),l=vh);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ah.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ah),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(f),d),M=Math.pow(f.distanceToSquared(u),d),p=Math.pow(u.distanceToSquared(h),d);M<1e-4&&(M=1),m<1e-4&&(m=M),p<1e-4&&(p=M),xc.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,m,M,p),wc.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,m,M,p),Mc.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,m,M,p)}else this.curveType==="catmullrom"&&(xc.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),wc.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),Mc.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return n.set(xc.calc(c),wc.calc(c),Mc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new R().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function xh(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function ed(i,t){let e=1-i;return e*e*t}function nd(i,t){return 2*(1-i)*i*t}function id(i,t){return i*i*t}function Cs(i,t,e,n){return ed(i,t)+nd(i,e)+id(i,n)}function sd(i,t){let e=1-i;return e*e*e*t}function rd(i,t){let e=1-i;return 3*e*e*i*t}function od(i,t){return 3*(1-i)*i*i*t}function ad(i,t){return i*i*i*t}function _s(i,t,e,n,s){return sd(i,t)+rd(i,e)+od(i,n)+ad(i,s)}var Qs=class extends rn{constructor(t=new rt,e=new rt,n=new rt,s=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(_s(t,s.x,r.x,o.x,a.x),_s(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Mo=class extends rn{constructor(t=new R,e=new R,n=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new R){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(_s(t,s.x,r.x,o.x,a.x),_s(t,s.y,r.y,o.y,a.y),_s(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Gs=class extends rn{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yo=class extends rn{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ks=class extends rn{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Cs(t,s.x,r.x,o.x),Cs(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Eo=class extends rn{constructor(t=new R,e=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new R){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Cs(t,s.x,r.x,o.x),Cs(t,s.y,r.y,o.y),Cs(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xs=class extends rn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(xh(a,c.x,l.x,h.x,f.x),xh(a,c.y,l.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new rt().fromArray(s))}return this}},_c=Object.freeze({__proto__:null,ArcCurve:xo,CatmullRomCurve3:wo,CubicBezierCurve:Qs,CubicBezierCurve3:Mo,EllipseCurve:rs,LineCurve:Gs,LineCurve3:yo,QuadraticBezierCurve:ks,QuadraticBezierCurve3:Eo,SplineCurve:Xs}),So=class extends rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _c[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new _c[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Vs=class extends So{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Gs(this.currentPoint.clone(),new rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ks(this.currentPoint.clone(),new rt(t,e),new rt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Qs(this.currentPoint.clone(),new rt(t,e),new rt(n,s),new rt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Xs(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new rs(t,e,n,s,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Mi=class extends Vs{constructor(t){super(t),this.uuid=us(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Vs().fromJSON(s))}return this}};function cd(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=pu(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=dd(i,t,r,e)),i.length>80*e){a=i[0],c=i[1];let h=a,f=c;for(let u=e;u<s;u+=e){let d=i[u],m=i[u+1];d<a&&(a=d),m<c&&(c=m),d>h&&(h=d),m>f&&(f=m)}l=Math.max(h-a,f-c),l=l!==0?32767/l:0}return Ys(r,o,e,a,c,l,0),o}function pu(i,t,e,n,s){let r;if(s===Sd(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=wh(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=wh(o/n|0,i[o],i[o+1],r);return r&&os(r,r.next)&&(Js(r),r=r.next),r}function yi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(os(e,e.next)||xe(e.prev,e,e.next)===0)){if(Js(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ys(i,t,e,n,s,r,o){if(!i)return;!o&&r&&vd(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?hd(i,n,s,r):ld(i)){t.push(c.i,i.i,l.i),Js(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=ud(yi(i),t),Ys(i,t,e,n,s,r,2)):o===2&&fd(i,t,e,n,s,r):Ys(yi(i),t,e,n,s,r,1);break}}}function ld(i){let t=i.prev,e=i,n=i.next;if(xe(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),f=Math.min(a,c,l),u=Math.max(s,r,o),d=Math.max(a,c,l),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=f&&m.y<=d&&bs(s,a,r,c,o,l,m.x,m.y)&&xe(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function hd(i,t,e,n){let s=i.prev,r=i,o=i.next;if(xe(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,f=r.y,u=o.y,d=Math.min(a,c,l),m=Math.min(h,f,u),M=Math.max(a,c,l),p=Math.max(h,f,u),g=Tc(d,m,t,e,n),v=Tc(M,p,t,e,n),b=i.prevZ,x=i.nextZ;for(;b&&b.z>=g&&x&&x.z<=v;){if(b.x>=d&&b.x<=M&&b.y>=m&&b.y<=p&&b!==s&&b!==o&&bs(a,h,c,f,l,u,b.x,b.y)&&xe(b.prev,b,b.next)>=0||(b=b.prevZ,x.x>=d&&x.x<=M&&x.y>=m&&x.y<=p&&x!==s&&x!==o&&bs(a,h,c,f,l,u,x.x,x.y)&&xe(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;b&&b.z>=g;){if(b.x>=d&&b.x<=M&&b.y>=m&&b.y<=p&&b!==s&&b!==o&&bs(a,h,c,f,l,u,b.x,b.y)&&xe(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;x&&x.z<=v;){if(x.x>=d&&x.x<=M&&x.y>=m&&x.y<=p&&x!==s&&x!==o&&bs(a,h,c,f,l,u,x.x,x.y)&&xe(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function ud(i,t){let e=i;do{let n=e.prev,s=e.next.next;!os(n,s)&&mu(n,e,e.next,s)&&Ws(n,s)&&Ws(s,n)&&(t.push(n.i,e.i,s.i),Js(e),Js(e.next),e=i=s),e=e.next}while(e!==i);return yi(e)}function fd(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Md(o,a)){let c=Au(o,a);o=yi(o,o.next),c=yi(c,c.next),Ys(o,t,e,n,s,r,0),Ys(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function dd(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=pu(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(wd(l))}s.sort(pd);for(let r=0;r<s.length;r++)e=gd(s[r],e);return e}function pd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function gd(i,t){let e=md(i,t);if(!e)return t;let n=Au(e,i);return yi(n,n.next),yi(e,e.next)}function md(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(os(i,e))return e;do{if(os(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&gu(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);Ws(e,i)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&Ad(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function Ad(i,t){return xe(i.prev,i,t.prev)<0&&xe(t.next,i,i.next)<0}function vd(i,t,e,n){let s=i;do s.z===0&&(s.z=Tc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,xd(s)}function xd(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Tc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function wd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function gu(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function bs(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&gu(i,t,e,n,s,r,o,a)}function Md(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!yd(i,t)&&(Ws(i,t)&&Ws(t,i)&&Ed(i,t)&&(xe(i.prev,i,t.prev)||xe(i,t.prev,t))||os(i,t)&&xe(i.prev,i,i.next)>0&&xe(t.prev,t,t.next)>0)}function xe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function os(i,t){return i.x===t.x&&i.y===t.y}function mu(i,t,e,n){let s=Jr(xe(i,t,e)),r=Jr(xe(i,t,n)),o=Jr(xe(e,n,i)),a=Jr(xe(e,n,t));return!!(s!==r&&o!==a||s===0&&Wr(i,e,t)||r===0&&Wr(i,n,t)||o===0&&Wr(e,i,n)||a===0&&Wr(e,t,n))}function Wr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Jr(i){return i>0?1:i<0?-1:0}function yd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&mu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ws(i,t){return xe(i.prev,i,i.next)<0?xe(i,t,i.next)>=0&&xe(i,i.prev,t)>=0:xe(i,t,i.prev)<0||xe(i,i.next,t)<0}function Ed(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Au(i,t){let e=Pc(i.i,i.x,i.y),n=Pc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function wh(i,t,e,n){let s=Pc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Js(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Pc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Sd(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Bc=class{static triangulate(t,e,n=2){return cd(t,e,n)}},Cn=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Mh(t),yh(n,t);let o=t.length;e.forEach(Mh);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,yh(n,e[c]);let a=Bc.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Mh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function yh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var js=class i extends Xe{constructor(t=new Mi([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new ue(s,3)),this.setAttribute("uv",new ue(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,M=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:bd,b,x=!1,C,S,A,E;if(g){b=g.getSpacedPoints(h),x=!0,u=!1;let $=g.isCatmullRomCurve3?g.closed:!1;C=g.computeFrenetFrames(h,$),S=new R,A=new R,E=new R}u||(p=0,d=0,m=0,M=0);let B=a.extractPoints(l),T=B.shape,U=B.holes;!Cn.isClockWise(T)&&(T=T.reverse());for(let $=0,lt=U.length;$<lt;$++){let st=U[$];Cn.isClockWise(st)&&(U[$]=st.reverse())}function L($){let st=10000000000000001e-36,Et=$[0];for(let pt=1;pt<=$.length;pt++){let Xt=pt%$.length,Bt=$[Xt],Kt=Bt.x-Et.x,te=Bt.y-Et.y,re=Kt*Kt+te*te,I=Math.max(Math.abs(Bt.x),Math.abs(Bt.y),Math.abs(Et.x),Math.abs(Et.y)),Ee=st*I*I;if(re<=Ee){$.splice(Xt,1),pt--;continue}Et=Bt}}L(T),U.forEach(L);let O=U.length,G=T;for(let $=0;$<O;$++){let lt=U[$];T=T.concat(lt)}function X($,lt,st){return lt||Ft("ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(lt,st)}let N=T.length;function j($,lt,st){let Et,pt,Xt,Bt=$.x-lt.x,Kt=$.y-lt.y,te=st.x-$.x,re=st.y-$.y,I=Bt*Bt+Kt*Kt,Ee=Bt*re-Kt*te;if(Math.abs(Ee)>Number.EPSILON){let qt=Math.sqrt(I),le=Math.sqrt(te*te+re*re),at=lt.x-Kt/qt,Me=lt.y+Bt/qt,Ut=st.x-re/le,Qt=st.y+te/le,_=((Ut-at)*re-(Qt-Me)*te)/(Bt*re-Kt*te);Et=at+Bt*_-$.x,pt=Me+Kt*_-$.y;let w=Et*Et+pt*pt;if(w<=2)return new rt(Et,pt);Xt=Math.sqrt(w/2)}else{let qt=!1;Bt>Number.EPSILON?te>Number.EPSILON&&(qt=!0):Bt<-Number.EPSILON?te<-Number.EPSILON&&(qt=!0):Math.sign(Kt)===Math.sign(re)&&(qt=!0),qt?(Et=-Kt,pt=Bt,Xt=Math.sqrt(I)):(Et=Bt,pt=Kt,Xt=Math.sqrt(I/2))}return new rt(Et/Xt,pt/Xt)}let V=[];for(let $=0,lt=G.length,st=lt-1,Et=$+1;$<lt;$++,st++,Et++)st===lt&&(st=0),Et===lt&&(Et=0),V[$]=j(G[$],G[st],G[Et]);let Z=[],ot,yt=V.concat();for(let $=0,lt=O;$<lt;$++){let st=U[$];ot=[];for(let Et=0,pt=st.length,Xt=pt-1,Bt=Et+1;Et<pt;Et++,Xt++,Bt++)Xt===pt&&(Xt=0),Bt===pt&&(Bt=0),ot[Et]=j(st[Et],st[Xt],st[Bt]);Z.push(ot),yt=yt.concat(ot)}let kt;if(p===0)kt=Cn.triangulateShape(G,U);else{let $=[],lt=[];for(let st=0;st<p;st++){let Et=st/p,pt=d*Math.cos(Et*Math.PI/2),Xt=m*Math.sin(Et*Math.PI/2)+M;for(let Bt=0,Kt=G.length;Bt<Kt;Bt++){let te=X(G[Bt],V[Bt],Xt);It(te.x,te.y,-pt),Et===0&&$.push(te)}for(let Bt=0,Kt=O;Bt<Kt;Bt++){let te=U[Bt];ot=Z[Bt];let re=[];for(let I=0,Ee=te.length;I<Ee;I++){let qt=X(te[I],ot[I],Xt);It(qt.x,qt.y,-pt),Et===0&&re.push(qt)}Et===0&&lt.push(re)}}kt=Cn.triangulateShape($,lt)}let W=kt.length,mt=m+M;for(let $=0;$<N;$++){let lt=u?X(T[$],yt[$],mt):T[$];x?(A.copy(C.normals[0]).multiplyScalar(lt.x),S.copy(C.binormals[0]).multiplyScalar(lt.y),E.copy(b[0]).add(A).add(S),It(E.x,E.y,E.z)):It(lt.x,lt.y,0)}for(let $=1;$<=h;$++)for(let lt=0;lt<N;lt++){let st=u?X(T[lt],yt[lt],mt):T[lt];x?(A.copy(C.normals[$]).multiplyScalar(st.x),S.copy(C.binormals[$]).multiplyScalar(st.y),E.copy(b[$]).add(A).add(S),It(E.x,E.y,E.z)):It(st.x,st.y,f/h*$)}for(let $=p-1;$>=0;$--){let lt=$/p,st=d*Math.cos(lt*Math.PI/2),Et=m*Math.sin(lt*Math.PI/2)+M;for(let pt=0,Xt=G.length;pt<Xt;pt++){let Bt=X(G[pt],V[pt],Et);It(Bt.x,Bt.y,f+st)}for(let pt=0,Xt=U.length;pt<Xt;pt++){let Bt=U[pt];ot=Z[pt];for(let Kt=0,te=Bt.length;Kt<te;Kt++){let re=X(Bt[Kt],ot[Kt],Et);x?It(re.x,re.y+b[h-1].y,b[h-1].x+st):It(re.x,re.y,f+st)}}}St(),Rt();function St(){let $=s.length/3;if(u){let lt=0,st=N*lt;for(let Et=0;Et<W;Et++){let pt=kt[Et];ge(pt[2]+st,pt[1]+st,pt[0]+st)}lt=h+p*2,st=N*lt;for(let Et=0;Et<W;Et++){let pt=kt[Et];ge(pt[0]+st,pt[1]+st,pt[2]+st)}}else{for(let lt=0;lt<W;lt++){let st=kt[lt];ge(st[2],st[1],st[0])}for(let lt=0;lt<W;lt++){let st=kt[lt];ge(st[0]+N*h,st[1]+N*h,st[2]+N*h)}}n.addGroup($,s.length/3-$,0)}function Rt(){let $=s.length/3,lt=0;At(G,lt),lt+=G.length;for(let st=0,Et=U.length;st<Et;st++){let pt=U[st];At(pt,lt),lt+=pt.length}n.addGroup($,s.length/3-$,1)}function At($,lt){let st=$.length;for(;--st>=0;){let Et=st,pt=st-1;pt<0&&(pt=$.length-1);for(let Xt=0,Bt=h+p*2;Xt<Bt;Xt++){let Kt=N*Xt,te=N*(Xt+1),re=lt+Et+Kt,I=lt+pt+Kt,Ee=lt+pt+te,qt=lt+Et+te;Lt(re,I,Ee,qt)}}}function It($,lt,st){c.push($),c.push(lt),c.push(st)}function ge($,lt,st){jt($),jt(lt),jt(st);let Et=s.length/3,pt=v.generateTopUV(n,s,Et-3,Et-2,Et-1);ie(pt[0]),ie(pt[1]),ie(pt[2])}function Lt($,lt,st,Et){jt($),jt(lt),jt(Et),jt(lt),jt(st),jt(Et);let pt=s.length/3,Xt=v.generateSideWallUV(n,s,pt-6,pt-3,pt-2,pt-1);ie(Xt[0]),ie(Xt[1]),ie(Xt[3]),ie(Xt[1]),ie(Xt[2]),ie(Xt[3])}function jt($){s.push(c[$*3+0]),s.push(c[$*3+1]),s.push(c[$*3+2])}function ie($){r.push($.x),r.push($.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Cd(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new _c[s.type]().fromJSON(s)),new i(n,t.options)}},bd={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new rt(r,o),new rt(a,c),new rt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],m=t[s*3+2],M=t[r*3],p=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new rt(o,1-c),new rt(l,1-f),new rt(u,1-m),new rt(M,1-g)]:[new rt(a,1-c),new rt(h,1-f),new rt(d,1-m),new rt(p,1-g)]}};function Cd(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var si=class i extends vo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Dn=class i extends Xe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,f=t/a,u=e/c,d=[],m=[],M=[],p=[];for(let g=0;g<h;g++){let v=g*u-o;for(let b=0;b<l;b++){let x=b*f-r;m.push(x,-v,0),M.push(0,0,1),p.push(b/a),p.push(1-g/c)}}for(let g=0;g<c;g++)for(let v=0;v<a;v++){let b=v+l*g,x=v+l*(g+1),C=v+1+l*(g+1),S=v+1+l*g;d.push(b,x,S),d.push(x,C,S)}this.setIndex(d),this.setAttribute("position",new ue(m,3)),this.setAttribute("normal",new ue(M,3)),this.setAttribute("uv",new ue(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ks=class i extends Xe{constructor(t=new Mi([new rt(0,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new ue(s,3)),this.setAttribute("normal",new ue(r,3)),this.setAttribute("uv",new ue(o,2));function l(h){let f=s.length/3,u=h.extractPoints(e),d=u.shape,m=u.holes;Cn.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,g=m.length;p<g;p++){let v=m[p];Cn.isClockWise(v)===!0&&(m[p]=v.reverse())}let M=Cn.triangulateShape(d,m);for(let p=0,g=m.length;p<g;p++){let v=m[p];d=d.concat(v)}for(let p=0,g=d.length;p<g;p++){let v=d[p];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let p=0,g=M.length;p<g;p++){let v=M[p],b=v[0]+f,x=v[1]+f,C=v[2]+f;n.push(b,x,C),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return _d(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function _d(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var qs=class i extends Xe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new R,u=new R,d=[],m=[],M=[],p=[];for(let g=0;g<=n;g++){let v=[],b=g/n,x=o+b*a,C=t*Math.cos(x),S=Math.sqrt(t*t-C*C),A=0;g===0&&o===0?A=.5/e:g===n&&c===Math.PI&&(A=-.5/e);for(let E=0;E<=e;E++){let B=E/e,T=s+B*r;f.x=-S*Math.cos(T),f.y=C,f.z=S*Math.sin(T),m.push(f.x,f.y,f.z),u.copy(f).normalize(),M.push(u.x,u.y,u.z),p.push(B+A,1-b),v.push(l++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let b=h[g][v+1],x=h[g][v],C=h[g+1][v],S=h[g+1][v+1];(g!==0||o>0)&&d.push(b,x,S),(g!==n-1||c<Math.PI)&&d.push(x,C,S)}this.setIndex(d),this.setAttribute("position",new ue(m,3)),this.setAttribute("normal",new ue(M,3)),this.setAttribute("uv",new ue(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Ti(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Eh(s))s.isRenderTargetTexture?(Ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Eh(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Oe(i){let t={};for(let e=0;e<i.length;e++){let n=Ti(i[e]);for(let s in n)t[s]=n[s]}return t}function Eh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Td(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function al(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var vu={clone:Ti,merge:Oe},Pd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Rn=class extends ni{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pd,this.fragmentShader=Bd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ti(t.uniforms),this.uniformsGroups=Td(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Vt().setHex(s.value);break;case"v2":this.uniforms[n].value=new rt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new R().fromArray(s.value);break;case"v4":this.uniforms[n].value=new fe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Gt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ae().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},bo=class extends Rn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ve=class extends ni{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ba,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=Ho,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Co=class extends ni{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},_o=class extends ni{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Yi(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function jr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ri=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},To=class extends ri{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sc,endingEnd:Sc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case bc:r=t,a=2*e-n;break;case Cc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case bc:o=t,c=2*n-e;break;case Cc:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),M=m*m,p=M*m,g=-u*p+2*u*M-u*m,v=(1+u)*p+(-1.5-2*u)*M+(-.5+u)*m+1,b=(-1-d)*p+(1.5+d)*M+.5*m,x=d*p-d*M;for(let C=0;C!==a;++C)r[C]=g*o[h+C]+v*o[l+C]+b*o[c+C]+x*o[f+C];return r}},Po=class extends ri{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*f+o[c+u]*h;return r}},Bo=class extends ri{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Do=class extends ri{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(n-e)/(s-e),M=1-m;for(let p=0;p!==a;++p)r[p]=o[l+p]*M+o[c+p]*m;return r}let u=a*2,d=t-1;for(let m=0;m!==a;++m){let M=o[l+m],p=o[c+m],g=d*u+m*2,v=f[g],b=f[g+1],x=t*u+m*2,C=h[x],S=h[x+1],A=Rd(n,e,v,C,s);r[m]=xu(A,M,b,S,p)}return r}};function xu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Dd(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Rd(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=xu(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=Dd(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var on=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Yi(e,this.TimeBufferType),this.values=Yi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Yi(t.times,Array),values:Yi(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),jr(t.settings)&&(n.settings={inTangents:Yi(t.settings.inTangents,Array),outTangents:Yi(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Bo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Po(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new To(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Do(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ts:e=this.InterpolantFactoryMethodDiscrete;break;case ho:e=this.InterpolantFactoryMethodLinear;break;case $r:e=this.InterpolantFactoryMethodSmooth;break;case Ec:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ot("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ts;case this.InterpolantFactoryMethodLinear:return ho;case this.InterpolantFactoryMethodSmooth:return $r;case this.InterpolantFactoryMethodBezier:return Ec}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;jr(this.settings)&&(Sh(this.settings.inTangents,t),Sh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;jr(this.settings)&&(bh(this.settings.inTangents,t),bh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ft("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ft("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Ft("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Ft("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Df(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Ft("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===$r,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*n,u=f-n,d=f+n;for(let m=0;m!==n;++m){let M=e[f+m];if(M!==e[u+m]||M!==e[d+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,jr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Sh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function bh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}on.prototype.ValueTypeName="";on.prototype.TimeBufferType=Float32Array;on.prototype.ValueBufferType=Float32Array;on.prototype.DefaultInterpolation=ho;var oi=class extends on{constructor(t,e,n){super(t,e,n)}};oi.prototype.ValueTypeName="bool";oi.prototype.ValueBufferType=Array;oi.prototype.DefaultInterpolation=Ts;oi.prototype.InterpolantFactoryMethodLinear=void 0;oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ro=class extends on{constructor(t,e,n,s){super(t,e,n,s)}};Ro.prototype.ValueTypeName="color";var Io=class extends on{constructor(t,e,n,s){super(t,e,n,s)}};Io.prototype.ValueTypeName="number";var Lo=class extends ri{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Pn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Zs=class extends on{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Lo(this.times,this.values,this.getValueSize(),t)}};Zs.prototype.ValueTypeName="quaternion";Zs.prototype.InterpolantFactoryMethodSmooth=void 0;var ai=class extends on{constructor(t,e,n){super(t,e,n)}};ai.prototype.ValueTypeName="string";ai.prototype.ValueBufferType=Array;ai.prototype.DefaultInterpolation=Ts;ai.prototype.InterpolantFactoryMethodLinear=void 0;ai.prototype.InterpolantFactoryMethodSmooth=void 0;var Uo=class extends on{constructor(t,e,n,s){super(t,e,n,s)}};Uo.prototype.ValueTypeName="vector";var Fo=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let d=l[f],m=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},wu=new Fo,No=class{constructor(t){this.manager=t!==void 0?t:wu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};No.DEFAULT_MATERIAL_NAME="__DEFAULT";var $s=class extends je{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},tr=class extends $s{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},yc=new ae,Ch=new R,_h=new R,Oo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=Ze,this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ii,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ch.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ch),_h.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(_h),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){yc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(yc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===qi||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(yc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Kr=new R,qr=new Pn,En=new R,er=class extends je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Kr,qr,En),En.x===1&&En.y===1&&En.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kr,qr,En.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Kr,qr,En),En.x===1&&En.y===1&&En.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kr,qr,En.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ti=new R,Th=new rt,Ph=new rt,Qe=class extends er{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=uo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ka*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return uo*2*Math.atan(Math.tan(Ka*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ti.x,ti.y).multiplyScalar(-t/ti.z),ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ti.x,ti.y).multiplyScalar(-t/ti.z)}getViewSize(t,e){return this.getViewBounds(t,Th,Ph),e.subVectors(Ph,Th)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ka*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var nr=class extends er{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Dc=class extends Oo{constructor(){super(new nr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ir=class extends $s{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.target=new je,this.shadow=new Dc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Wi=-90,Ji=1,as=class extends je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qe(Wi,Ji,t,e);s.layers=this.layers,this.add(s);let r=new Qe(Wi,Ji,t,e);r.layers=this.layers,this.add(r);let o=new Qe(Wi,Ji,t,e);o.layers=this.layers,this.add(o);let a=new Qe(Wi,Ji,t,e);a.layers=this.layers,this.add(a);let c=new Qe(Wi,Ji,t,e);c.layers=this.layers,this.add(c);let l=new Qe(Wi,Ji,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===cn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===qi)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},zo=class extends Qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var cl="\\[\\]\\.:\\/",Id=new RegExp("["+cl+"]","g"),ll="[^"+cl+"]",Ld="[^"+cl.replace("\\.","")+"]",Ud=/((?:WC+[\/:])*)/.source.replace("WC",ll),Fd=/(WCOD+)?/.source.replace("WCOD",Ld),Nd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ll),Od=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ll),zd=new RegExp("^"+Ud+Fd+Nd+Od+"$"),Hd=["material","materials","bones","map"],Zr=["__proto__","constructor","prototype"],Rc=class{constructor(t,e,n){let s=n||Ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ae=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Id,"")}static parseTrackName(t){let e=zd.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Hd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ot("PropertyBinding: No target node found for track: "+this.path+".");return}if(Zr.includes(n)||Zr.includes(e.objectIndex)||Zr.includes(s)||Zr.includes(r)){Ft("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;Ft("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Ft("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=Rc;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sv=new Float32Array(1);var Ic=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function hl(i,t,e,n){let s=Qd(n);switch(e){case Zc:return i*t;case Vo:return i*t/s.components*s.byteLength;case Yo:return i*t/s.components*s.byteLength;case hi:return i*t*2/s.components*s.byteLength;case Wo:return i*t*2/s.components*s.byteLength;case $c:return i*t*3/s.components*s.byteLength;case wn:return i*t*4/s.components*s.byteLength;case Jo:return i*t*4/s.components*s.byteLength;case ar:case cr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case lr:case hr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ko:case Zo:return Math.max(i,16)*Math.max(t,8)/4;case jo:case qo:return Math.max(i,8)*Math.max(t,8)/2;case $o:case ta:case na:case ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ea:case ur:case sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case aa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ca:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case la:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ha:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ua:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case fa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case da:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case pa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ga:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ma:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Aa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case va:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case xa:case wa:case Ma:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ya:case Ea:return Math.ceil(i/4)*Math.ceil(t/4)*8;case fr:case Sa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Qd(i){switch(i){case Ze:case Jc:return{byteLength:1,components:1};case hs:case jc:case xn:return{byteLength:2,components:1};case ko:case Xo:return{byteLength:2,components:4};case vn:case Go:case We:return{byteLength:4,components:1};case Kc:case qc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Gu(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function jd(i){let t=new WeakMap;function e(c,l){let h=c.array,f=c.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,h,f),c.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,l,h){let f=l.array,u=l.updateRanges;if(i.bindBuffer(h,c),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let m=1;m<u.length;m++){let M=u[d],p=u[m];p.start<=M.start+M.count+1?M.count=Math.max(M.count,p.start+p.count-M.start):(++d,u[d]=p)}u.length=d+1;for(let m=0,M=u.length;m<M;m++){let p=u[m];i.bufferSubData(h,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(i.deleteBuffer(l.buffer),t.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let f=t.get(c);(!f||f.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,e(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:o,update:a}}var Kd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qd=`#ifdef USE_ALPHAHASH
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
#endif`,Zd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$d=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ep=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,np=`#ifdef USE_AOMAP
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
#endif`,ip=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sp=`#ifdef USE_BATCHING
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
#endif`,rp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,op=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ap=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lp=`#ifdef USE_IRIDESCENCE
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
#endif`,hp=`#ifdef USE_BUMPMAP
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
#endif`,up=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,mp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ap=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,vp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,xp=`#define PI 3.141592653589793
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
} // validated`,wp=`vec3 transformedNormal = objectNormal;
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
#endif`,Mp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ep=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_p=`#ifdef USE_ENVMAP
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
#endif`,Tp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Pp=`#ifdef USE_ENVMAP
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
#endif`,Bp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dp=`#ifdef USE_ENVMAP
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
#endif`,Rp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ip=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Up=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fp=`#ifdef USE_GRADIENTMAP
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
}`,Np=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Op=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Qp=`#ifdef USE_ANISOTROPY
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
#endif`,Gp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yp=`PhysicalMaterial material;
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
#endif`,Wp=`uniform sampler2D dfgLUT;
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
}`,Jp=`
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
#endif`,jp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Kp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Zp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$p=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ng=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ig=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rg=`#if defined( USE_POINTS_UV )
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
#endif`,og=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ag=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lg=`#if defined( USE_MORPHCOLORS )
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
#endif`,hg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ug=`#ifdef USE_MORPHTARGETS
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
#endif`,fg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,pg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ag=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,vg=`#ifdef USE_NORMALMAP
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
#endif`,xg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Eg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_g=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Pg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ig=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lg=`float getShadowMask() {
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
}`,Ug=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fg=`#ifdef USE_SKINNING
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
#endif`,Ng=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Og=`#ifdef USE_SKINNING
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
#endif`,zg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kg=`#ifdef USE_TRANSMISSION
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
#endif`,Xg=`#ifdef USE_TRANSMISSION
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
#endif`,Vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kg=`uniform sampler2D t2D;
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
}`,qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zg=`uniform float backgroundBlurriness;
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
}`,$g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,em=`#include <common>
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
}`,nm=`#if DEPTH_PACKING == 3200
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
}`,im=`#define DISTANCE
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
}`,sm=`#define DISTANCE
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
}`,rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,om=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,am=`uniform float scale;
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
}`,cm=`uniform vec3 diffuse;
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
}`,lm=`#include <common>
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
}`,hm=`uniform vec3 diffuse;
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
}`,um=`#define LAMBERT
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
}`,fm=`#define LAMBERT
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
}`,dm=`#define MATCAP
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
}`,pm=`#define MATCAP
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
}`,gm=`#define NORMAL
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
}`,mm=`#define NORMAL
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
}`,Am=`#define PHONG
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
}`,vm=`#define PHONG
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
}`,xm=`#define STANDARD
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
}`,wm=`#define STANDARD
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
}`,Mm=`#define TOON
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
}`,ym=`#define TOON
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
}`,Em=`uniform float size;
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
}`,Sm=`uniform vec3 diffuse;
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
}`,bm=`#include <common>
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
}`,Cm=`uniform vec3 color;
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
}`,_m=`uniform float rotation;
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
}`,Tm=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:Kd,alphahash_pars_fragment:qd,alphamap_fragment:Zd,alphamap_pars_fragment:$d,alphatest_fragment:tp,alphatest_pars_fragment:ep,aomap_fragment:np,aomap_pars_fragment:ip,batching_pars_vertex:sp,batching_vertex:rp,begin_vertex:op,beginnormal_vertex:ap,bsdfs:cp,iridescence_fragment:lp,bumpmap_pars_fragment:hp,clipping_planes_fragment:up,clipping_planes_pars_fragment:fp,clipping_planes_pars_vertex:dp,clipping_planes_vertex:pp,color_fragment:gp,color_pars_fragment:mp,color_pars_vertex:Ap,color_vertex:vp,common:xp,defaultnormal_vertex:wp,displacementmap_pars_vertex:Mp,displacementmap_vertex:yp,emissivemap_fragment:Ep,emissivemap_pars_fragment:Sp,colorspace_fragment:bp,colorspace_pars_fragment:Cp,envmap_fragment:_p,envmap_common_pars_fragment:Tp,envmap_pars_fragment:Pp,envmap_pars_vertex:Bp,envmap_physical_pars_fragment:Qp,envmap_vertex:Dp,fog_vertex:Rp,fog_pars_vertex:Ip,fog_fragment:Lp,fog_pars_fragment:Up,gradientmap_pars_fragment:Fp,lightmap_pars_fragment:Np,lights_lambert_fragment:Op,lights_lambert_pars_fragment:zp,lights_pars_begin:Hp,lights_toon_fragment:Gp,lights_toon_pars_fragment:kp,lights_phong_fragment:Xp,lights_phong_pars_fragment:Vp,lights_physical_fragment:Yp,lights_physical_pars_fragment:Wp,lights_fragment_begin:Jp,lights_fragment_maps:jp,lights_fragment_end:Kp,lightprobes_pars_fragment:qp,logdepthbuf_fragment:Zp,logdepthbuf_pars_fragment:$p,logdepthbuf_pars_vertex:tg,logdepthbuf_vertex:eg,map_fragment:ng,map_pars_fragment:ig,map_particle_fragment:sg,map_particle_pars_fragment:rg,metalnessmap_fragment:og,metalnessmap_pars_fragment:ag,morphinstance_vertex:cg,morphcolor_vertex:lg,morphnormal_vertex:hg,morphtarget_pars_vertex:ug,morphtarget_vertex:fg,normal_fragment_begin:dg,normal_fragment_maps:pg,normal_pars_fragment:gg,normal_pars_vertex:mg,normal_vertex:Ag,normalmap_pars_fragment:vg,clearcoat_normal_fragment_begin:xg,clearcoat_normal_fragment_maps:wg,clearcoat_pars_fragment:Mg,iridescence_pars_fragment:yg,opaque_fragment:Eg,packing:Sg,premultiplied_alpha_fragment:bg,project_vertex:Cg,dithering_fragment:_g,dithering_pars_fragment:Tg,roughnessmap_fragment:Pg,roughnessmap_pars_fragment:Bg,shadowmap_pars_fragment:Dg,shadowmap_pars_vertex:Rg,shadowmap_vertex:Ig,shadowmask_pars_fragment:Lg,skinbase_vertex:Ug,skinning_pars_vertex:Fg,skinning_vertex:Ng,skinnormal_vertex:Og,specularmap_fragment:zg,specularmap_pars_fragment:Hg,tonemapping_fragment:Qg,tonemapping_pars_fragment:Gg,transmission_fragment:kg,transmission_pars_fragment:Xg,uv_pars_fragment:Vg,uv_pars_vertex:Yg,uv_vertex:Wg,worldpos_vertex:Jg,background_vert:jg,background_frag:Kg,backgroundCube_vert:qg,backgroundCube_frag:Zg,cube_vert:$g,cube_frag:tm,depth_vert:em,depth_frag:nm,distance_vert:im,distance_frag:sm,equirect_vert:rm,equirect_frag:om,linedashed_vert:am,linedashed_frag:cm,meshbasic_vert:lm,meshbasic_frag:hm,meshlambert_vert:um,meshlambert_frag:fm,meshmatcap_vert:dm,meshmatcap_frag:pm,meshnormal_vert:gm,meshnormal_frag:mm,meshphong_vert:Am,meshphong_frag:vm,meshphysical_vert:xm,meshphysical_frag:wm,meshtoon_vert:Mm,meshtoon_frag:ym,points_vert:Em,points_frag:Sm,shadow_vert:bm,shadow_frag:Cm,sprite_vert:_m,sprite_frag:Tm},gr=class extends sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Os(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ke(5,5,5),r=new Rn({name:"CubemapFromEquirect",uniforms:Ti(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ye,blending:Si});r.uniforms.tEquirect.value=e;let o=new pe(s,r),a=e.minFilter;return e.minFilter===Ci&&(e.minFilter=Ge),new as(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Pa=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new as(1,10,null),this._boxMesh=new pe(new Ke(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Jn||t.mapping===li?(this._cubemapMaterial===null&&(this._cubemapMaterial=yu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Mu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ba(i,t,e){return new gr(i,{minFilter:Ci,generateMipmaps:t,type:xn,colorSpace:Ps,depthBuffer:e})}function ds(i,t,e){return new Rn({name:i,uniforms:t,vertexShader:Jt.cube_vert,fragmentShader:e,side:Ye,blending:Si,depthTest:!1,depthWrite:!1})}function Mu(i){return ds(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function yu(i){return ds(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Pm=256,Eu=256,Bm=512,dl=class{constructor(t){this._cubeMapGenerator=new Pa(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ca(6/r),16),Pm),a=Math.min(2*o,Eu),c=2/a,l=2/o,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Ba(o,!1,!1),n.texture.minFilter=Ge);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Dm());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Jn||t.mapping===li?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ca(s),Eu),Bm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ba(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Dm(){return ds("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var wt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},Fn={basic:{uniforms:Oe([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:Oe([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Vt(0)},envMapIntensity:{value:1}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:Oe([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:Oe([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:Oe([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:Oe([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:Oe([wt.points,wt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:Oe([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:Oe([wt.common,wt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:Oe([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:Oe([wt.sprite,wt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distance:{uniforms:Oe([wt.common,wt.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distance_vert,fragmentShader:Jt.distance_frag},shadow:{uniforms:Oe([wt.lights,wt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Fn.physical={uniforms:Oe([Fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Gt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var _a={r:0,b:0,g:0},Rm=new ae,ku=new Gt;ku.set(-1,0,0,0,1,0,0,0,1);function Im(i,t,e,n,s,r){let o=new Vt(0),a=s===!0?0:1,c,l,h=null,f=0,u=null,d=new WeakMap,m=null;function M(C){let S=C.isScene===!0?C.background:null;if(S&&S.isTexture){let A=S.mapping;(A===Jn||A===li||A===rr||A===or)&&C.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=p(C):S=t.get(S)}return S}function p(C){let S=C.background,A=d.get(C);A===void 0&&(A={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){A.texture.removeEventListener("dispose",A.onTextureDispose),A.texture=null,A.renderTarget.dispose(),A.renderTarget=null}},d.set(C,A));let E=C.backgroundBlurriness;if(A.texture!==S||A.version!==S.pmremVersion||A.blurriness!==E){let B=S.image;if(!(B&&(S.isCubeTexture===!0?B.length===6&&B.includes(void 0)===!1:B.height>0)))return null;m===null&&(m=new dl(i)),A.renderTarget=m.fromTexture(S,E,A.renderTarget),A.texture!==S&&(A.texture!==null&&A.texture.removeEventListener("dispose",A.onTextureDispose),S.addEventListener("dispose",A.onTextureDispose),A.texture=S),A.version=S.pmremVersion,A.blurriness=E}return A.renderTarget.texture}function g(C){let S=!1,A=M(C);A===null?b(o,a):A&&A.isColor&&(b(A,1),S=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(C,S){let A=M(S);A&&A.isCubeTexture?(l===void 0&&(l=new pe(new Ke(1,1,1),new Rn({name:"BackgroundCubeMaterial",uniforms:Ti(Fn.backgroundCube.uniforms),vertexShader:Fn.backgroundCube.vertexShader,fragmentShader:Fn.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,B,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=A,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Rm.makeRotationFromEuler(S.backgroundRotation)).transpose(),A.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ku),l.material.toneMapped=ne.getTransfer(A.colorSpace)!==ce,(h!==A||f!==A.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=A,f=A.version,u=i.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new pe(new Dn(2,2),new Rn({name:"BackgroundMaterial",uniforms:Ti(Fn.background.uniforms),vertexShader:Fn.background.vertexShader,fragmentShader:Fn.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=ne.getTransfer(A.colorSpace)!==ce,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(h!==A||f!==A.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=A,f=A.version,u=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null))}function b(C,S){C.getRGB(_a,al(i)),e.buffers.color.setClear(_a.r,_a.g,_a.b,S,r)}function x(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(C,S=1){o.set(C),a=S,b(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(C){a=C,b(o,a)},render:g,addToRenderList:v,dispose:x}}function Lm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(U,F,L,O,G){let X=!1,N=f(U,O,L,F);r!==N&&(r=N,l(r.object)),X=d(U,O,L,G),X&&m(U,O,L,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,x(U,F,L,O),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function c(){return i.createVertexArray()}function l(U){return i.bindVertexArray(U)}function h(U){return i.deleteVertexArray(U)}function f(U,F,L,O){let G=O.wireframe===!0,X=n[F.id];X===void 0&&(X={},n[F.id]=X);let N=U.isInstancedMesh===!0?U.id:0,j=X[N];j===void 0&&(j={},X[N]=j);let V=j[L.id];V===void 0&&(V={},j[L.id]=V);let Z=V[G];return Z===void 0&&(Z=u(c()),V[G]=Z),Z}function u(U){let F=[],L=[],O=[];for(let G=0;G<e;G++)F[G]=0,L[G]=0,O[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:L,attributeDivisors:O,object:U,attributes:{},index:null}}function d(U,F,L,O){let G=r.attributes,X=F.attributes,N=0,j=L.getAttributes();for(let V in j)if(j[V].location>=0){let ot=G[V],yt=X[V];if(yt===void 0&&(V==="instanceMatrix"&&U.instanceMatrix&&(yt=U.instanceMatrix),V==="instanceColor"&&U.instanceColor&&(yt=U.instanceColor)),ot===void 0||ot.attribute!==yt||yt&&ot.data!==yt.data)return!0;N++}return r.attributesNum!==N||r.index!==O}function m(U,F,L,O){let G={},X=F.attributes,N=0,j=L.getAttributes();for(let V in j)if(j[V].location>=0){let ot=X[V];ot===void 0&&(V==="instanceMatrix"&&U.instanceMatrix&&(ot=U.instanceMatrix),V==="instanceColor"&&U.instanceColor&&(ot=U.instanceColor));let yt={};yt.attribute=ot,ot&&ot.data&&(yt.data=ot.data),G[V]=yt,N++}r.attributes=G,r.attributesNum=N,r.index=O}function M(){let U=r.newAttributes;for(let F=0,L=U.length;F<L;F++)U[F]=0}function p(U){g(U,0)}function g(U,F){let L=r.newAttributes,O=r.enabledAttributes,G=r.attributeDivisors;L[U]=1,O[U]===0&&(i.enableVertexAttribArray(U),O[U]=1),G[U]!==F&&(i.vertexAttribDivisor(U,F),G[U]=F)}function v(){let U=r.newAttributes,F=r.enabledAttributes;for(let L=0,O=F.length;L<O;L++)F[L]!==U[L]&&(i.disableVertexAttribArray(L),F[L]=0)}function b(U,F,L,O,G,X,N){N===!0?i.vertexAttribIPointer(U,F,L,G,X):i.vertexAttribPointer(U,F,L,O,G,X)}function x(U,F,L,O){M();let G=O.attributes,X=L.getAttributes(),N=F.defaultAttributeValues;for(let j in X){let V=X[j];if(V.location>=0){let Z=G[j];if(Z===void 0&&(j==="instanceMatrix"&&U.instanceMatrix&&(Z=U.instanceMatrix),j==="instanceColor"&&U.instanceColor&&(Z=U.instanceColor)),Z!==void 0){let ot=Z.normalized,yt=Z.itemSize,kt=t.get(Z);if(kt===void 0)continue;let W=kt.buffer,mt=kt.type,St=kt.bytesPerElement,Rt=mt===i.INT||mt===i.UNSIGNED_INT||Z.gpuType===Go;if(Z.isInterleavedBufferAttribute){let At=Z.data,It=At.isInterleavedBuffer===!0?At.stride:At.itemSize,ge=Z.offset;if(At.isInstancedInterleavedBuffer||At.isInstancedBufferAttribute){for(let Lt=0;Lt<V.locationSize;Lt++)g(V.location+Lt,At.meshPerAttribute);U.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=At.meshPerAttribute*At.count)}else for(let Lt=0;Lt<V.locationSize;Lt++)p(V.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,W);for(let Lt=0;Lt<V.locationSize;Lt++)b(V.location+Lt,yt/V.locationSize,mt,ot,It*St,(ge+yt/V.locationSize*Lt)*St,Rt)}else{if(Z.isInstancedBufferAttribute){for(let At=0;At<V.locationSize;At++)g(V.location+At,Z.meshPerAttribute);U.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let At=0;At<V.locationSize;At++)p(V.location+At);i.bindBuffer(i.ARRAY_BUFFER,W);for(let At=0;At<V.locationSize;At++)b(V.location+At,yt/V.locationSize,mt,ot,yt*St,yt/V.locationSize*At*St,Rt)}}else if(N!==void 0){let ot=N[j];if(ot!==void 0)switch(ot.length){case 2:i.vertexAttrib2fv(V.location,ot);break;case 3:i.vertexAttrib3fv(V.location,ot);break;case 4:i.vertexAttrib4fv(V.location,ot);break;default:i.vertexAttrib1fv(V.location,ot)}}}}v()}function C(){B();for(let U in n){let F=n[U];for(let L in F){let O=F[L];for(let G in O){let X=O[G];for(let N in X)h(X[N].object),delete X[N];delete O[G]}}delete n[U]}}function S(U){if(n[U.id]===void 0)return;let F=n[U.id];for(let L in F){let O=F[L];for(let G in O){let X=O[G];for(let N in X)h(X[N].object),delete X[N];delete O[G]}}delete n[U.id]}function A(U){for(let F in n){let L=n[F];for(let O in L){let G=L[O];if(G[U.id]===void 0)continue;let X=G[U.id];for(let N in X)h(X[N].object),delete X[N];delete G[U.id]}}}function E(U){for(let F in n){let L=n[F],O=U.isInstancedMesh===!0?U.id:0,G=L[O];if(G!==void 0){for(let X in G){let N=G[X];for(let j in N)h(N[j].object),delete N[j];delete G[X]}delete L[O],Object.keys(L).length===0&&delete n[F]}}}function B(){T(),o=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:B,resetDefaultState:T,dispose:C,releaseStatesOfGeometry:S,releaseStatesOfObject:E,releaseStatesOfProgram:A,initAttributes:M,enableAttribute:p,disableUnusedAttributes:v}}function Um(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let d=0;d<h;d++)u+=l[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Fm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==wn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let E=A===xn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Ze&&A!==We&&!E&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Ot("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Ot("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:M,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:x,maxSamples:C,samples:S}}function Nm(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Ne,a=new Gt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let m=f.clippingPlanes,M=f.clipIntersection,p=f.clipShadows,g=i.get(f);if(!s||m===null||m.length===0||r&&!p)r?h(null):l();else{let v=r?0:n,b=v*4,x=g.clippingState||null;c.value=x,x=h(m,u,b,d);for(let C=0;C!==b;++C)x[C]=e[C];g.clippingState=x,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,m){let M=f!==null?f.length:0,p=null;if(M!==0){if(p=c.value,m!==!0||p===null){let g=d+M*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<g)&&(p=new Float32Array(g));for(let b=0,x=d;b!==M;++b,x+=4)o.copy(f[b]).applyMatrix4(v,a),o.normal.toArray(p,x),p[x+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,p}}var Su=256,Om=3,zm=20,Xu=256,Vu=16,Hm=3,Qm=new R,Gm=new Vt,Da=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Pa(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Qm}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,u=c.autoClearColor,d=c.autoClearDepth,m=c.autoClearStencil,M=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,M===null&&(t.background=c.getClearColor(Gm));let p=new as(n,s,h);return p.position.copy(a),p.update(c,t),c.autoClear=f,c.autoClearColor=u,c.autoClearDepth=d,c.autoClearStencil=m,t.background=M,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Su,Ca(t))}_fromTexture(t,e){t.mapping===Jn||t.mapping===li?this._setSize(t.image.length===0?Su:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ba(t,!1,!1),n=Math.log2(t)-Om;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ba(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=km(),this._integrationMaterial=Xm());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Vu);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Hm)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(Xu*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Vm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function km(){return ds("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Xu}u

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
	`)}function Xm(){return ds("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Vu}},`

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
	`)}function Vm(){return ds("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${zm}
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
	`)}function Ym(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===rr||d===or)if(t.has(u)){let m=t.get(u).texture;return a(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let M=new gr(m.height);return M.fromEquirectangularTexture(i,u),t.set(u,M),u.addEventListener("dispose",l),a(M.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,m=d===rr||d===or,M=d===Jn||d===li;if(m||M){let p=e.get(u),g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Da(i)),p=m?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let v=u.image;return m&&v&&v.height>0||M&&v&&c(v)?(n===null&&(n=new Da(i)),p=m?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function a(u,d){return d===rr?u.mapping=Jn:d===or&&(u.mapping=li),u}function c(u){let d=0,m=6;for(let M=0;M<m;M++)u[M]!==void 0&&d++;return d===m}function l(u){let d=u.target;d.removeEventListener("dispose",l);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Wm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&bn("WebGLRenderer: "+n+" extension not supported."),s}}}function Jm(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){c(m.target)}function c(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let M=r.get(m);M&&(t.remove(M),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function l(m,M){return s[M.id]!==void 0||(M.addEventListener("dispose",a),s[M.id]=new WeakRef(M),o.register(M,M.id,M),e.memory.geometries++),M}function h(m){let M=m.attributes;for(let p in M)t.update(M[p],i.ARRAY_BUFFER)}function f(m){let M=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let v=M!==null?M.count:p.count-1,b=p.count>=65535?ns:es,x=new b(Math.ceil(v/3)*6,1),C=x.array;if(M!==null){let A=M.array;g=M.version;for(let E=0,B=0;E<v;E+=3){let T=A[E+0],U=A[E+1],F=A[E+2];C[B++]=T,C[B++]=U,C[B++]=U,C[B++]=F,C[B++]=F,C[B++]=T}}else{g=p.version;for(let A=0,E=0;A<v;A+=3){let B=A+0,T=A+1,U=A+2;C[E++]=B,C[E++]=T,C[E++]=T,C[E++]=U,C[E++]=U,C[E++]=B}}x.version=g;let S=r.get(m);S&&t.remove(S),r.set(m,x)}function u(m){let M=r.get(m);if(M){let p=m.index;p!==null&&M.version<p.version&&f(m)}else f(m);return r.get(m)}function d(){for(let m in s){let M=s[m].deref();M!==void 0&&c(M)}}return{get:l,update:h,getWireframeAttribute:u,dispose:d}}function jm(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,u){i.drawElements(n,u,r,f*o),e.update(u,n,1)}function l(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*o,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let M=0;for(let p=0;p<d;p++)M+=u[p];e.update(M,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Km(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Ft("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function qm(i,t,e){let n=new WeakMap,s=new fe;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let B=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",B)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],b=0;d===!0&&(b=1),m===!0&&(b=2),M===!0&&(b=3);let x=a.attributes.position.count*b,C=1;x>t.maxTextureSize&&(C=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let S=new Float32Array(x*C*4*f),A=new Rs(S,x,C,f);A.type=We,A.needsUpdate=!0;let E=b*4;for(let T=0;T<f;T++){let U=p[T],F=g[T],L=v[T],O=x*C*4*T;for(let G=0;G<U.count;G++){let X=G*E;d===!0&&(s.fromBufferAttribute(U,G),S[O+X+0]=s.x,S[O+X+1]=s.y,S[O+X+2]=s.z,S[O+X+3]=0),m===!0&&(s.fromBufferAttribute(F,G),S[O+X+4]=s.x,S[O+X+5]=s.y,S[O+X+6]=s.z,S[O+X+7]=0),M===!0&&(s.fromBufferAttribute(L,G),S[O+X+8]=s.x,S[O+X+9]=s.y,S[O+X+10]=s.z,S[O+X+11]=L.itemSize===4?s.w:1)}}u={count:f,texture:A,size:new rt(x,C)},n.set(a,u),a.addEventListener("dispose",B)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let M=0;M<l.length;M++)d+=l[M];let m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Zm(i,t,e,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,f=l.geometry,u=t.get(l,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var $m={[Hc]:"LINEAR_TONE_MAPPING",[Qc]:"REINHARD_TONE_MAPPING",[Gc]:"CINEON_TONE_MAPPING",[sr]:"ACES_FILMIC_TONE_MAPPING",[Xc]:"AGX_TONE_MAPPING",[Vc]:"NEUTRAL_TONE_MAPPING",[kc]:"CUSTOM_TONE_MAPPING"};function tA(i,t,e,n,s,r){let o=new sn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new Xe;h.setAttribute("position",new ue([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ue([0,2,0,0,2,0],2));let f=new bo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new pe(h,f),d=new nr(-1,1,1,-1,0,1),m=null,M=null,p=!1,g,v=null,b=[],x=!1,C=performance.now();this.setSize=function(S,A){o.setSize(S,A),a!==null&&a.setSize(S,A),c!==null&&c.setSize(S,A);for(let E=0;E<b.length;E++){let B=b[E];B.setSize&&B.setSize(S,A)}},this.setEffects=function(S){b=S,x=b.length>0&&b[0].isRenderPass===!0;let A=o.width,E=o.height;b.length>0&&a===null&&(a=new sn(A,E,{type:xn,depthBuffer:!1,stencilBuffer:!1}),c=new sn(A,E,{type:xn,depthBuffer:!1,stencilBuffer:!1}));let B=s===!0&&b.some(T=>T.needsDepthTexture===!0);B!==(o.depthTexture!==null)&&(B===!0&&l===null&&(l=new Wn(A,E),r===!0&&(l.format=Ln,l.type=_i)),o.dispose(),o.depthTexture=B?l:null,o.resolveDepthBuffer=B,o.storeMultisampledDepthBuffer=B);for(let T=0;T<b.length;T++){let U=b[T];U.setSize&&U.setSize(A,E),B&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(l)}},this.begin=function(S,A){if(p||S.toneMapping===In&&b.length===0)return!1;if(v=A,A!==null){let E=A.width,B=A.height;(o.width!==E||o.height!==B)&&this.setSize(E,B)}return x===!1&&S.setRenderTarget(o),g=S.toneMapping,S.toneMapping=In,!0},this.hasRenderPass=function(){return x},this.end=function(S){S.toneMapping=g,p=!0;let A=performance.now(),E=(A-C)/1e3;C=A;let B=o,T=a;for(let U=0;U<b.length;U++){let F=b[U];F.enabled!==!1&&(F.render(S,T,B,E),F.needsSwap!==!1&&(B=T,T=T===a?c:a))}if(m!==S.outputColorSpace||M!==S.toneMapping){m=S.outputColorSpace,M=S.toneMapping,f.defines={},ne.getTransfer(m)===ce&&(f.defines.SRGB_TRANSFER="");let U=$m[M];U&&(f.defines[U]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=B.texture,S.setRenderTarget(v),S.render(u,d),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var Yu=new ke,Wu=new Wn(1,1),Ju=new zs(1),ju=new Rs,Ku=new go,qu=new Os,bu=[],Cu=[],_u=new Float32Array(16),Tu=new Float32Array(9),Pu=new Float32Array(4);function ps(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=bu[s];if(r===void 0&&(r=new Float32Array(s),bu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Te(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Pe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ia(i,t){let e=Cu[t];e===void 0&&(e=new Int32Array(t),Cu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function eA(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function nA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2fv(this.addr,t),Pe(e,t)}}function iA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Te(e,t))return;i.uniform3fv(this.addr,t),Pe(e,t)}}function sA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4fv(this.addr,t),Pe(e,t)}}function rA(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Pe(e,t)}else{if(Te(e,n))return;Pu.set(n),i.uniformMatrix2fv(this.addr,!1,Pu),Pe(e,n)}}function oA(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Pe(e,t)}else{if(Te(e,n))return;Tu.set(n),i.uniformMatrix3fv(this.addr,!1,Tu),Pe(e,n)}}function aA(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Pe(e,t)}else{if(Te(e,n))return;_u.set(n),i.uniformMatrix4fv(this.addr,!1,_u),Pe(e,n)}}function cA(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function lA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2iv(this.addr,t),Pe(e,t)}}function hA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;i.uniform3iv(this.addr,t),Pe(e,t)}}function uA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4iv(this.addr,t),Pe(e,t)}}function fA(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function dA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2uiv(this.addr,t),Pe(e,t)}}function pA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;i.uniform3uiv(this.addr,t),Pe(e,t)}}function gA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4uiv(this.addr,t),Pe(e,t)}}function La(i){return i.version===0&&(i.compareFunction=nl,i.needsUpdate=!0),i}function mA(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=La(Wu):r=Yu,e.setTexture2D(t||r,s)}function AA(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ku,s)}function vA(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=La(Ju):r=qu,e.setTextureCube(t||r,s)}function xA(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ju,s)}function wA(i){switch(i){case 5126:return eA;case 35664:return nA;case 35665:return iA;case 35666:return sA;case 35674:return rA;case 35675:return oA;case 35676:return aA;case 5124:case 35670:return cA;case 35667:case 35671:return lA;case 35668:case 35672:return hA;case 35669:case 35673:return uA;case 5125:return fA;case 36294:return dA;case 36295:return pA;case 36296:return gA;case 35678:case 36198:case 36298:case 36306:case 35682:return mA;case 35679:case 36299:case 36307:return AA;case 35680:case 36300:case 36308:case 36293:return vA;case 36289:case 36303:case 36311:case 36292:return xA}}function MA(i,t){i.uniform1fv(this.addr,t)}function yA(i,t){let e=ps(t,this.size,2);i.uniform2fv(this.addr,e)}function EA(i,t){let e=ps(t,this.size,3);i.uniform3fv(this.addr,e)}function SA(i,t){let e=ps(t,this.size,4);i.uniform4fv(this.addr,e)}function bA(i,t){let e=ps(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function CA(i,t){let e=ps(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function _A(i,t){let e=ps(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function TA(i,t){i.uniform1iv(this.addr,t)}function PA(i,t){i.uniform2iv(this.addr,t)}function BA(i,t){i.uniform3iv(this.addr,t)}function DA(i,t){i.uniform4iv(this.addr,t)}function RA(i,t){i.uniform1uiv(this.addr,t)}function IA(i,t){i.uniform2uiv(this.addr,t)}function LA(i,t){i.uniform3uiv(this.addr,t)}function UA(i,t){i.uniform4uiv(this.addr,t)}function FA(i,t,e){let n=this.cache,s=t.length,r=Ia(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=La(Wu):o=Yu;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function NA(i,t,e){let n=this.cache,s=t.length,r=Ia(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Ku,r[o])}function OA(i,t,e){let n=this.cache,s=t.length,r=Ia(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=La(Ju):o=qu;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function zA(i,t,e){let n=this.cache,s=t.length,r=Ia(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ju,r[o])}function HA(i){switch(i){case 5126:return MA;case 35664:return yA;case 35665:return EA;case 35666:return SA;case 35674:return bA;case 35675:return CA;case 35676:return _A;case 5124:case 35670:return TA;case 35667:case 35671:return PA;case 35668:case 35672:return BA;case 35669:case 35673:return DA;case 5125:return RA;case 36294:return IA;case 36295:return LA;case 36296:return UA;case 35678:case 36198:case 36298:case 36306:case 35682:return FA;case 35679:case 36299:case 36307:return NA;case 35680:case 36300:case 36308:case 36293:return OA;case 36289:case 36303:case 36311:case 36292:return zA}}var pl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=wA(e.type)}},gl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=HA(e.type)}},ml=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},ul=/(\w+)(\])?(\[|\.)?/g;function Bu(i,t){i.seq.push(t),i.map[t.id]=t}function QA(i,t,e){let n=i.name,s=n.length;for(ul.lastIndex=0;;){let r=ul.exec(n),o=ul.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Bu(e,l===void 0?new pl(a,i,t):new gl(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new ml(a),Bu(e,f)),e=f}}}var fs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);QA(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Du(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var GA=37297,kA=0;function XA(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Ru=new Gt;function VA(i){ne._getMatrix(Ru,ne.workingColorSpace,i);let t=`mat3( ${Ru.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(i)){case Bs:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return Ot("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Iu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+XA(i.getShaderSource(t),a)}else return r}function YA(i,t){let e=VA(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var WA={[Hc]:"Linear",[Qc]:"Reinhard",[Gc]:"Cineon",[sr]:"ACESFilmic",[Xc]:"AgX",[Vc]:"Neutral",[kc]:"Custom"};function JA(i,t){let e=WA[t];return e===void 0?(Ot("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ta=new R;function jA(){ne.getLuminanceCoefficients(Ta);let i=Ta.x.toFixed(4),t=Ta.y.toFixed(4),e=Ta.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function KA(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pr).join(`
`)}function qA(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ZA(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function pr(i){return i!==""}function Lu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Uu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var $A=/^[ \t]*#include +<([\w\d./]+)>/gm;function Al(i){return i.replace($A,t0)}function t0(i,t){let e=Jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Al(e)}var e0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fu(i){return i.replace(e0,n0)}function n0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Nu(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var i0={[Ei]:"SHADOWMAP_TYPE_PCF",[cs]:"SHADOWMAP_TYPE_VSM"};function s0(i){return i0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var r0={[li]:"ENVMAP_MODE_REFRACTION"};function o0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":r0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var a0={[Ho]:"ENVMAP_BLENDING_MULTIPLY",[qh]:"ENVMAP_BLENDING_MIX",[Zh]:"ENVMAP_BLENDING_ADD"};function c0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":a0[i.combine]||"ENVMAP_BLENDING_NONE"}function l0(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=s0(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=o0(e),f=c0(e),u=KA(e),d=qA(r),m=s.createProgram(),M,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(pr).join(`
`),M.length>0&&(M+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(pr).join(`
`),p.length>0&&(p+=`
`)):(M=[Nu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pr).join(`
`),p=[Nu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==In?"#define TONE_MAPPING":"",e.toneMapping!==In?Jt.tonemapping_pars_fragment:"",e.toneMapping!==In?JA("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,YA("linearToOutputTexel",e.outputColorSpace),jA(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(pr).join(`
`)),o=Al(o),o=Lu(o,e),o=Uu(o,e),a=Al(a),a=Lu(a,e),a=Uu(a,e),o=Fu(o),a=Fu(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,p=["#define varying in",e.glslVersion===il?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===il?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=g+M+o,b=g+p+a,x=Du(s,s.VERTEX_SHADER,v),C=Du(s,s.FRAGMENT_SHADER,b);s.attachShader(m,x),s.attachShader(m,C),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function S(T){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(m)||"",F=s.getShaderInfoLog(x)||"",L=s.getShaderInfoLog(C)||"",O=U.trim(),G=F.trim(),X=L.trim(),N=!0,j=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,x,C);else{let V=Iu(s,x,"vertex"),Z=Iu(s,C,"fragment");Ft("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+O+`
`+V+`
`+Z)}else O!==""?Ot("WebGLProgram: Program Info Log:",O):(G===""||X==="")&&(j=!1);j&&(T.diagnostics={runnable:N,programLog:O,vertexShader:{log:G,prefix:M},fragmentShader:{log:X,prefix:p}})}s.deleteShader(x),s.deleteShader(C),A=new fs(s,m),E=ZA(s,m)}let A;this.getUniforms=function(){return A===void 0&&S(this),A};let E;this.getAttributes=function(){return E===void 0&&S(this),E};let B=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(m,GA)),B},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=kA++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=x,this.fragmentShader=C,this}var h0=0,vl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new xl(t),e.set(t,n)),n}},xl=class{constructor(t){this.id=h0++,this.code=t,this.usedTimes=0}};function u0(i){return i===hi||i===ur||i===fr}function f0(i,t,e,n,s,r){let o=new Is,a=new vl,c=new Set,l=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(A){return c.add(A),A===0?"uv":`uv${A}`}function m(A,E,B,T,U,F){let L=T.fog,O=U.geometry,G=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?T.environment:null,X=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap,N=t.get(A.envMap||G,X),j=u[A.type],V=n.precision;A.precision!==null&&(V=n.getMaxPrecision(A.precision),V!==A.precision&&Ot("WebGLProgram.getParameters:",A.precision,"not supported, using",V,"instead."));let Z=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ot=Z!==void 0?Z.length:0,yt=0;O.morphAttributes.position!==void 0&&(yt=1),O.morphAttributes.normal!==void 0&&(yt=2),O.morphAttributes.color!==void 0&&(yt=3);let kt,W,mt,St;if(j){let xt=Fn[j];kt=xt.vertexShader,W=xt.fragmentShader}else{kt=A.vertexShader,W=A.fragmentShader;let xt=a.getVertexShaderStage(A),Wt=a.getFragmentShaderStage(A);a.update(A,xt,Wt),mt=xt.id,St=Wt.id}let Rt=i.getRenderTarget(),At=i.state.buffers.depth.getReversed(),It=U.isInstancedMesh===!0,ge=U.isBatchedMesh===!0,Lt=!!A.map,jt=!!A.matcap,ie=!!N,$=ie&&N.isPMREMTexture===!0,lt=!!A.aoMap,st=!!A.lightMap,Et=!!A.bumpMap&&A.wireframe===!1,pt=!!A.normalMap,Xt=!!A.displacementMap,Bt=!!A.emissiveMap,Kt=!!A.metalnessMap,te=!!A.roughnessMap,re=A.anisotropy>0,I=A.clearcoat>0,Ee=A.diffuseRoughness>0,qt=A.dispersion>0,le=A.retroreflectivity>0,at=A.iridescence>0,Me=A.sheen>0,Ut=A.transmission>0,Qt=re&&!!A.anisotropyMap,_=I&&!!A.clearcoatMap,w=I&&!!A.clearcoatNormalMap,z=I&&!!A.clearcoatRoughnessMap,tt=Ee&&!!A.diffuseRoughnessMap,q=at&&!!A.iridescenceMap,ct=at&&!!A.iridescenceThicknessMap,ut=Me&&!!A.sheenColorMap,J=Me&&!!A.sheenRoughnessMap,K=!!A.specularMap,ht=!!A.specularColorMap,bt=!!A.specularIntensityMap,P=Ut&&!!A.transmissionMap,Y=Ut&&!!A.thicknessMap,et=!!A.gradientMap,it=!!A.alphaMap,gt=A.alphaTest>0,vt=!!A.alphaHash,Nt=!!A.extensions,nt=In;A.toneMapped&&(Rt===null||Rt.isXRRenderTarget===!0)&&(nt=i.toneMapping);let Yt=$?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,Pt={shaderID:j,shaderType:A.type,shaderName:A.name,vertexShader:kt,fragmentShader:W,defines:A.defines,customVertexShaderID:mt,customFragmentShaderID:St,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:V,batching:ge,batchingColor:ge&&U._colorsTexture!==null,instancing:It,instancingColor:It&&U.instanceColor!==null,instancingMorph:It&&U.morphTexture!==null,outputColorSpace:Rt===null?i.outputColorSpace:Rt.isXRRenderTarget===!0?Rt.texture.colorSpace:ne.workingColorSpace,alphaToCoverage:!!A.alphaToCoverage,map:Lt,matcap:jt,envMap:ie,envMapMode:ie&&N.mapping,envMapPMREM:$,envMapMaxLod:$?Yt.length-1:null,envMapSize:$?Yt[0].width:null,aoMap:lt,lightMap:st,bumpMap:Et,normalMap:pt,displacementMap:Xt,emissiveMap:Bt,normalMapObjectSpace:pt&&A.normalMapType===eu,normalMapTangentSpace:pt&&A.normalMapType===ba,packedNormalMap:pt&&A.normalMapType===ba&&u0(A.normalMap.format),metalnessMap:Kt,roughnessMap:te,anisotropy:re,anisotropyMap:Qt,clearcoat:I,clearcoatMap:_,clearcoatNormalMap:w,clearcoatRoughnessMap:z,diffuseRoughness:Ee,diffuseRoughnessMap:tt,dispersion:qt,retroreflection:le,iridescence:at,iridescenceMap:q,iridescenceThicknessMap:ct,sheen:Me,sheenColorMap:ut,sheenRoughnessMap:J,specularMap:K,specularColorMap:ht,specularIntensityMap:bt,transmission:Ut,transmissionMap:P,thicknessMap:Y,gradientMap:et,opaque:A.transparent===!1&&A.blending===ls&&A.alphaToCoverage===!1,alphaMap:it,alphaTest:gt,alphaHash:vt,combine:A.combine,mapUv:Lt&&d(A.map.channel),aoMapUv:lt&&d(A.aoMap.channel),lightMapUv:st&&d(A.lightMap.channel),bumpMapUv:Et&&d(A.bumpMap.channel),normalMapUv:pt&&d(A.normalMap.channel),displacementMapUv:Xt&&d(A.displacementMap.channel),emissiveMapUv:Bt&&d(A.emissiveMap.channel),metalnessMapUv:Kt&&d(A.metalnessMap.channel),roughnessMapUv:te&&d(A.roughnessMap.channel),anisotropyMapUv:Qt&&d(A.anisotropyMap.channel),clearcoatMapUv:_&&d(A.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&d(A.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&d(A.diffuseRoughnessMap.channel),iridescenceMapUv:q&&d(A.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&d(A.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&d(A.sheenColorMap.channel),sheenRoughnessMapUv:J&&d(A.sheenRoughnessMap.channel),specularMapUv:K&&d(A.specularMap.channel),specularColorMapUv:ht&&d(A.specularColorMap.channel),specularIntensityMapUv:bt&&d(A.specularIntensityMap.channel),transmissionMapUv:P&&d(A.transmissionMap.channel),thicknessMapUv:Y&&d(A.thicknessMap.channel),alphaMapUv:it&&d(A.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(pt||re),vertexNormals:!!O.attributes.normal,vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!O.attributes.uv&&(Lt||it),fog:!!L,useFog:A.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:A.wireframe===!1&&(A.flatShading===!0||O.attributes.normal===void 0&&pt===!1&&(A.isMeshLambertMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isMeshPhysicalMaterial)),sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:At,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:yt,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(xt=>xt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:A.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:nt,decodeVideoTexture:Lt&&A.map.isVideoTexture===!0&&ne.getTransfer(A.map.colorSpace)===ce,decodeVideoTextureEmissive:Bt&&A.emissiveMap.isVideoTexture===!0&&ne.getTransfer(A.emissiveMap.colorSpace)===ce,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===qe,flipSided:A.side===Ye,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:Nt&&A.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&A.extensions.multiDraw===!0||ge)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return Pt.vertexUv1s=c.has(1),Pt.vertexUv2s=c.has(2),Pt.vertexUv3s=c.has(3),c.clear(),Pt}function M(A){let E=[];if(A.shaderID?E.push(A.shaderID):(E.push(A.customVertexShaderID),E.push(A.customFragmentShaderID)),A.defines!==void 0)for(let B in A.defines)E.push(B),E.push(A.defines[B]);return A.isRawShaderMaterial===!1&&(p(E,A),g(E,A)),E.push(A.customProgramCacheKey),E.join()}function p(A,E){A.push(E.precision),A.push(E.outputColorSpace),A.push(E.envMapMode),A.push(E.envMapPMREM),A.push(E.envMapMaxLod),A.push(E.envMapSize),A.push(E.mapUv),A.push(E.alphaMapUv),A.push(E.lightMapUv),A.push(E.aoMapUv),A.push(E.bumpMapUv),A.push(E.normalMapUv),A.push(E.displacementMapUv),A.push(E.emissiveMapUv),A.push(E.metalnessMapUv),A.push(E.roughnessMapUv),A.push(E.anisotropyMapUv),A.push(E.clearcoatMapUv),A.push(E.clearcoatNormalMapUv),A.push(E.clearcoatRoughnessMapUv),A.push(E.diffuseRoughnessMapUv),A.push(E.iridescenceMapUv),A.push(E.iridescenceThicknessMapUv),A.push(E.sheenColorMapUv),A.push(E.sheenRoughnessMapUv),A.push(E.specularMapUv),A.push(E.specularColorMapUv),A.push(E.specularIntensityMapUv),A.push(E.transmissionMapUv),A.push(E.thicknessMapUv),A.push(E.combine),A.push(E.fogExp2),A.push(E.sizeAttenuation),A.push(E.morphTargetsCount),A.push(E.numSunLights),A.push(E.numDirLights),A.push(E.numPointLights),A.push(E.numSpotLights),A.push(E.numSpotLightMaps),A.push(E.numHemiLights),A.push(E.numRectAreaLights),A.push(E.numSunLightShadows),A.push(E.numDirLightShadows),A.push(E.numPointLightShadows),A.push(E.numSpotLightShadows),A.push(E.numSpotLightShadowsWithMaps),A.push(E.numLightProbeGrids),A.push(E.shadowMapType),A.push(E.toneMapping),A.push(E.numClippingPlanes),A.push(E.numClipIntersection),A.push(E.depthPacking)}function g(A,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),A.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),A.push(o.mask)}function v(A){let E=u[A.type],B;if(E){let T=Fn[E];B=vu.clone(T.uniforms)}else B=A.uniforms;return B}function b(A,E){let B=h.get(E);return B!==void 0?++B.usedTimes:(B=new l0(i,E,A,s),l.push(B),h.set(E,B)),B}function x(A){if(--A.usedTimes===0){let E=l.indexOf(A);l[E]=l[l.length-1],l.pop(),h.delete(A.cacheKey),A.destroy()}}function C(A){a.remove(A)}function S(){a.dispose()}return{getParameters:m,getProgramCacheKey:M,getUniforms:v,acquireProgram:b,releaseProgram:x,releaseShaderCache:C,programs:l,dispose:S}}function d0(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function p0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Ou(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function zu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,m,M,p,g){let v=i[t];return v===void 0?(v={id:u.id,object:u,geometry:d,material:m,materialVariant:o(u),groupOrder:M,renderOrder:u.renderOrder,z:p,group:g},i[t]=v):(v.id=u.id,v.object=u,v.geometry=d,v.material=m,v.materialVariant=o(u),v.groupOrder=M,v.renderOrder=u.renderOrder,v.z=p,v.group=g),t++,v}function c(u,d,m,M,p,g,v){v.reversedDepth===!0&&(p=-p);let b=a(u,d,m,M,p,g);m.transmission>0?n.push(b):m.transparent===!0?s.push(b):e.push(b)}function l(u,d,m,M,p,g){let v=a(u,d,m,M,p,g);m.transmission>0?n.unshift(v):m.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,d){e.length>1&&e.sort(u||p0),n.length>1&&n.sort(d||Ou),s.length>1&&s.sort(d||Ou)}function f(){for(let u=t,d=i.length;u<d;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:f,sort:h}}function g0(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new zu,i.set(n,[o])):s>=r.length?(o=new zu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function m0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new R,color:new Vt};break;case"SpotLight":e={position:new R,direction:new R,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new R,halfWidth:new R,halfHeight:new R};break}return i[t.id]=e,e}}}function A0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var v0=0;function x0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function w0(i){let t=new m0,e=A0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new R,r=new ae,o=new ae;function a(l){let h=0,f=0,u=0,d=0,m=0,M=0,p=0,g=0,v=0,b=0,x=0,C=0,S=0,A=0,E=0,B=0;l.sort(x0);for(let U=0,F=l.length;U<F;U++){let L=l[U],O=L.color,G=L.intensity,X=L.distance,N=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===hi?N=L.shadow.map.texture:N=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=O.r*G,f+=O.g*G,u+=O.b*G;else if(L.isSunLight){let j=t.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let V=L.shadow,Z=e.get(L);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[m]=Z,n.sunShadowMap[m]=N;let ot=V.getViewportCount();for(let yt=0;yt<ot;yt++)n.sunShadowMatrix[M+yt]=V.getMatrix(yt),n.sunShadowCascade[M+yt]=V._cascadeData[yt];M+=ot,m++}n.sun[d]=j,d++}else if(L.isDirectionalLight){let j=t.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let V=L.shadow,Z=e.get(L);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,n.directionalShadow[p]=Z,n.directionalShadowMap[p]=N,n.directionalShadowMatrix[p]=L.shadow.matrix,C++}n.directional[p]=j,p++}else if(L.isSpotLight){let j=t.get(L);j.position.setFromMatrixPosition(L.matrixWorld),j.color.copy(O).multiplyScalar(G),j.distance=X,j.coneCos=Math.cos(L.angle),j.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),j.decay=L.decay,n.spot[v]=j;let V=L.shadow;if(L.map&&(n.spotLightMap[E]=L.map,E++,V.updateMatrices(L),L.castShadow&&B++),n.spotLightMatrix[v]=V.matrix,L.castShadow){let Z=e.get(L);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,n.spotShadow[v]=Z,n.spotShadowMap[v]=N,A++}v++}else if(L.isRectAreaLight){let j=t.get(L);j.color.copy(O).multiplyScalar(G),j.halfWidth.set(L.width*.5,0,0),j.halfHeight.set(0,L.height*.5,0),n.rectArea[b]=j,b++}else if(L.isPointLight){let j=t.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),j.distance=L.distance,j.decay=L.decay,L.castShadow){let V=L.shadow,Z=e.get(L);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,Z.shadowCameraNear=V.camera.near,Z.shadowCameraFar=V.camera.far,n.pointShadow[g]=Z,n.pointShadowMap[g]=N,n.pointShadowMatrix[g]=L.shadow.matrix,S++}n.point[g]=j,g++}else if(L.isHemisphereLight){let j=t.get(L);j.skyColor.copy(L.color).multiplyScalar(G),j.groundColor.copy(L.groundColor).multiplyScalar(G),n.hemi[x]=j,x++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let T=n.hash;(T.sunLength!==d||T.directionalLength!==p||T.pointLength!==g||T.spotLength!==v||T.rectAreaLength!==b||T.hemiLength!==x||T.numSunShadows!==m||T.numDirectionalShadows!==C||T.numPointShadows!==S||T.numSpotShadows!==A||T.numSpotMaps!==E)&&(n.sun.length=d,n.directional.length=p,n.spot.length=v,n.rectArea.length=b,n.point.length=g,n.hemi.length=x,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=A,n.spotShadowMap.length=A,n.spotLightMatrix.length=A+E-B,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=B,T.sunLength=d,T.directionalLength=p,T.pointLength=g,T.spotLength=v,T.rectAreaLength=b,T.hemiLength=x,T.numSunShadows=m,T.numDirectionalShadows=C,T.numPointShadows=S,T.numSpotShadows=A,T.numSpotMaps=E,n.version=v0++)}function c(l,h){let f=0,u=0,d=0,m=0,M=0,p=0,g=h.matrixWorldInverse;for(let v=0,b=l.length;v<b;v++){let x=l[v];if(x.isSunLight){let C=n.sun[f];C.direction.setFromMatrixPosition(x.matrixWorld),C.direction.transformDirection(g),f++}else if(x.isDirectionalLight){let C=n.directional[u];C.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),u++}else if(x.isSpotLight){let C=n.spot[m];C.position.setFromMatrixPosition(x.matrixWorld),C.position.applyMatrix4(g),C.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),m++}else if(x.isRectAreaLight){let C=n.rectArea[M];C.position.setFromMatrixPosition(x.matrixWorld),C.position.applyMatrix4(g),o.identity(),r.copy(x.matrixWorld),r.premultiply(g),o.extractRotation(r),C.halfWidth.set(x.width*.5,0,0),C.halfHeight.set(0,x.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),M++}else if(x.isPointLight){let C=n.point[d];C.position.setFromMatrixPosition(x.matrixWorld),C.position.applyMatrix4(g),d++}else if(x.isHemisphereLight){let C=n.hemi[p];C.direction.setFromMatrixPosition(x.matrixWorld),C.direction.transformDirection(g),p++}}}return{setup:a,setupView:c,state:n}}function Hu(i){let t=new w0(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function c(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function l(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function M0(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Hu(i),t.set(s,[a])):r>=o.length?(a=new Hu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var y0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,E0=`uniform sampler2D shadow_pass;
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
}`,S0=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],b0=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],Qu=new ae,dr=new R,fl=new R;function C0(i,t,e){let n=new ii,s=new rt,r=new rt,o=new fe,a=new Co,c=new _o,l={},h=e.maxTextureSize,f={[ci]:Ye,[Ye]:ci,[qe]:qe},u=new Rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:y0,fragmentShader:E0}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new Xe;m.setAttribute("position",new Ce(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new pe(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ei;let g=this.type;this.render=function(S,A,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===Rh&&(Ot("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ei);let B=i.getRenderTarget(),T=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Si),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let L=g!==this.type;L&&A.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(G=>G.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,G=S.length;O<G;O++){let X=S[O],N=X.shadow;if(N===void 0){Ot("WebGLShadowMap:",X,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let j=N.getFrameExtents();s.multiply(j),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,N.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=V,N.map===null||L===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===cs){if(X.isPointLight){Ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new sn(s.x,s.y,{format:hi,type:xn,minFilter:Ge,magFilter:Ge,generateMipmaps:!1}),N.map.texture.name=X.name+".shadowMap",N.map.depthTexture=new Wn(s.x,s.y,We),N.map.depthTexture.name=X.name+".shadowMapDepth",N.map.depthTexture.format=_n,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=we,N.map.depthTexture.magFilter=we}else X.isPointLight?(N.map=new gr(s.x),N.map.depthTexture=new zs(s.x,vn)):(N.map=new sn(s.x,s.y),N.map.depthTexture=new Wn(s.x,s.y,vn)),N.map.depthTexture.name=X.name+".shadowMap",N.map.depthTexture.format=_n,this.type===Ei?(N.map.depthTexture.compareFunction=V?el:tl,N.map.depthTexture.minFilter=Ge,N.map.depthTexture.magFilter=Ge):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=we,N.map.depthTexture.magFilter=we);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let Z=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();X.isPointLight!==!0&&N.updateMatrices(X,E);let ot=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:E.layers;for(let yt=0;yt<Z;yt++){let kt=N.getCamera(yt);if(X.isPointLight){let W=N.camera,mt=N.matrix,St=X.distance||W.far;St!==W.far&&(W.far=St,W.updateProjectionMatrix()),dr.setFromMatrixPosition(X.matrixWorld),W.position.copy(dr),fl.copy(W.position),fl.add(S0[yt]),W.up.copy(b0[yt]),W.lookAt(fl),W.updateMatrixWorld(),mt.makeTranslation(-dr.x,-dr.y,-dr.z),Qu.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),N._frustum.setFromProjectionMatrix(Qu,W.coordinateSystem,W.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,yt),i.clear();else{yt===0&&(i.setRenderTarget(N.map),i.clear());let W=N.getViewport(yt);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),F.viewport(o)}n=N.getFrustum(yt),x(A,E,kt,X,ot,this.type)}N.isPointLightShadow!==!0&&this.type===cs&&v(N,E),N.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(B,T,U)};function v(S,A){let E=t.update(M);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new sn(s.x,s.y,{format:hi,type:xn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(A,null,E,u,M,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(A,null,E,d,M,null)}function b(S,A,E,B){let T=null,U=E.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(U!==void 0)T=U;else if(T=E.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let F=T.uuid,L=A.uuid,O=l[F];O===void 0&&(O={},l[F]=O);let G=O[L];G===void 0&&(G=T.clone(),O[L]=G,A.addEventListener("dispose",C)),T=G}if(T.visible=A.visible,T.wireframe=A.wireframe,B===cs?T.side=A.shadowSide!==null?A.shadowSide:A.side:T.side=A.shadowSide!==null?A.shadowSide:f[A.side],T.alphaMap=A.alphaMap,T.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,T.map=A.map,T.clipShadows=A.clipShadows,T.clippingPlanes=A.clippingPlanes,T.clipIntersection=A.clipIntersection,T.displacementMap=A.displacementMap,T.displacementScale=A.displacementScale,T.displacementBias=A.displacementBias,T.wireframeLinewidth=A.wireframeLinewidth,T.linewidth=A.linewidth,E.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let F=i.properties.get(T);F.light=E}return T}function x(S,A,E,B,T,U){if(S.visible===!1)return;if(S.layers.test(T)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&U===cs)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,S.matrixWorld);let O=t.update(S),G=S.material;if(Array.isArray(G)){let X=O.groups;for(let N=0,j=X.length;N<j;N++){let V=X[N],Z=G[V.materialIndex];if(Z&&Z.visible){let ot=b(S,Z,B,U);S.onBeforeShadow(i,S,A,E,O,ot,V),i.renderBufferDirect(E,null,O,ot,S,V),S.onAfterShadow(i,S,A,E,O,ot,V)}}}else if(G.visible){let X=b(S,G,B,U);S.onBeforeShadow(i,S,A,E,O,X,null),i.renderBufferDirect(E,null,O,X,S,null),S.onAfterShadow(i,S,A,E,O,X,null)}}let L=S.children;for(let O=0,G=L.length;O<G;O++)x(L[O],A,E,B,T,U)}function C(S){S.target.removeEventListener("dispose",C);for(let E in l){let B=l[E],T=S.target.uuid;T in B&&(B[T].dispose(),delete B[T])}}}function _0(i,t){function e(){let P=!1,Y=new fe,et=null,it=new fe(0,0,0,0);return{setMask:function(gt){et!==gt&&!P&&(i.colorMask(gt,gt,gt,gt),et=gt)},setLocked:function(gt){P=gt},setClear:function(gt,vt,Nt,nt,Yt){Yt===!0&&(gt*=nt,vt*=nt,Nt*=nt),Y.set(gt,vt,Nt,nt),it.equals(Y)===!1&&(i.clearColor(gt,vt,Nt,nt),it.copy(Y))},reset:function(){P=!1,et=null,it.set(-1,0,0,0)}}}function n(){let P=!1,Y=!1,et=null,it=null,gt=null;return{setReversed:function(vt){if(Y!==vt){let Nt=t.get("EXT_clip_control");vt?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),Y=vt;let nt=gt;gt=null,this.setClear(nt)}},getReversed:function(){return Y},setTest:function(vt){vt?At(i.DEPTH_TEST):It(i.DEPTH_TEST)},setMask:function(vt){et!==vt&&!P&&(i.depthMask(vt),et=vt)},setFunc:function(vt){if(Y&&(vt=fu[vt]),it!==vt){switch(vt){case eo:i.depthFunc(i.NEVER);break;case no:i.depthFunc(i.ALWAYS);break;case io:i.depthFunc(i.LESS);break;case Ki:i.depthFunc(i.LEQUAL);break;case so:i.depthFunc(i.EQUAL);break;case ro:i.depthFunc(i.GEQUAL);break;case oo:i.depthFunc(i.GREATER);break;case ao:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}it=vt}},setLocked:function(vt){P=vt},setClear:function(vt){gt!==vt&&(gt=vt,Y&&(vt=1-vt),i.clearDepth(vt))},reset:function(){P=!1,et=null,it=null,gt=null,Y=!1}}}function s(){let P=!1,Y=null,et=null,it=null,gt=null,vt=null,Nt=null,nt=null,Yt=null;return{setTest:function(Pt){P||(Pt?At(i.STENCIL_TEST):It(i.STENCIL_TEST))},setMask:function(Pt){Y!==Pt&&!P&&(i.stencilMask(Pt),Y=Pt)},setFunc:function(Pt,xt,Wt){(et!==Pt||it!==xt||gt!==Wt)&&(i.stencilFunc(Pt,xt,Wt),et=Pt,it=xt,gt=Wt)},setOp:function(Pt,xt,Wt){(vt!==Pt||Nt!==xt||nt!==Wt)&&(i.stencilOp(Pt,xt,Wt),vt=Pt,Nt=xt,nt=Wt)},setLocked:function(Pt){P=Pt},setClear:function(Pt){Yt!==Pt&&(i.clearStencil(Pt),Yt=Pt)},reset:function(){P=!1,Y=null,et=null,it=null,gt=null,vt=null,Nt=null,nt=null,Yt=null}}}let r=new e,o=new n,a=new s,c={},l=new WeakMap,h={},f={},u={},d=new WeakMap,m=[],M=null,p=!1,g=null,v=null,b=null,x=null,C=null,S=null,A=null,E=new Vt(0,0,0),B=0,T=!1,U=null,F=null,L=null,O=null,G=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,j=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(V)[1]),N=j>=1):V.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),N=j>=2);let Z=null,ot={},yt=i.getParameter(i.SCISSOR_BOX),kt=i.getParameter(i.VIEWPORT),W=new fe().fromArray(yt),mt=new fe().fromArray(kt);function St(P,Y,et,it){let gt=new Uint8Array(4),vt=i.createTexture();i.bindTexture(P,vt),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Nt=0;Nt<et;Nt++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(Y,0,i.RGBA,1,1,it,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D(Y+Nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return vt}let Rt={};Rt[i.TEXTURE_2D]=St(i.TEXTURE_2D,i.TEXTURE_2D,1),Rt[i.TEXTURE_CUBE_MAP]=St(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Rt[i.TEXTURE_2D_ARRAY]=St(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Rt[i.TEXTURE_3D]=St(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),At(i.DEPTH_TEST),o.setFunc(Ki),pt(!1),Xt(Lc),At(i.CULL_FACE),st(Si);function At(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function It(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function ge(P,Y){return P===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Y&&u[i.READ_FRAMEBUFFER]===Y?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Y),u[i.DRAW_FRAMEBUFFER]=Y,u[i.READ_FRAMEBUFFER]=Y,!0):u[P]===Y?!1:(i.bindFramebuffer(P,Y),u[P]=Y,!0)}function Lt(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),u[P]||null}function jt(P,Y){let et=m,it=!1;if(P){et=d.get(Y),et===void 0&&(et=[],d.set(Y,et));let gt=P.textures;if(et.length!==gt.length||et[0]!==i.COLOR_ATTACHMENT0){for(let vt=0,Nt=gt.length;vt<Nt;vt++)et[vt]=i.COLOR_ATTACHMENT0+vt;et.length=gt.length,it=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,it=!0);it&&i.drawBuffers(et)}function ie(P){return M!==P?(i.useProgram(P),M=P,!0):!1}let $={[bi]:i.FUNC_ADD,[Lh]:i.FUNC_SUBTRACT,[Uh]:i.FUNC_REVERSE_SUBTRACT};$[Fh]=i.MIN,$[Nh]=i.MAX;let lt={[Oh]:i.ZERO,[zh]:i.ONE,[Hh]:i.SRC_COLOR,[Oc]:i.SRC_ALPHA,[Yh]:i.SRC_ALPHA_SATURATE,[Xh]:i.DST_COLOR,[Gh]:i.DST_ALPHA,[Qh]:i.ONE_MINUS_SRC_COLOR,[zc]:i.ONE_MINUS_SRC_ALPHA,[Vh]:i.ONE_MINUS_DST_COLOR,[kh]:i.ONE_MINUS_DST_ALPHA,[Wh]:i.CONSTANT_COLOR,[Jh]:i.ONE_MINUS_CONSTANT_COLOR,[jh]:i.CONSTANT_ALPHA,[Kh]:i.ONE_MINUS_CONSTANT_ALPHA};function st(P,Y,et,it,gt,vt,Nt,nt,Yt,Pt){if(P===Si){p===!0&&(It(i.BLEND),p=!1);return}if(p===!1&&(At(i.BLEND),p=!0),P!==Ih){if(P!==g||Pt!==T){if((v!==bi||C!==bi)&&(i.blendEquation(i.FUNC_ADD),v=bi,C=bi),Pt)switch(P){case ls:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Uc:i.blendFunc(i.ONE,i.ONE);break;case Fc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ft("WebGLState: Invalid blending: ",P);break}else switch(P){case ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Uc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Fc:Ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nc:Ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ft("WebGLState: Invalid blending: ",P);break}b=null,x=null,S=null,A=null,E.set(0,0,0),B=0,g=P,T=Pt}return}gt=gt||Y,vt=vt||et,Nt=Nt||it,(Y!==v||gt!==C)&&(i.blendEquationSeparate($[Y],$[gt]),v=Y,C=gt),(et!==b||it!==x||vt!==S||Nt!==A)&&(i.blendFuncSeparate(lt[et],lt[it],lt[vt],lt[Nt]),b=et,x=it,S=vt,A=Nt),(nt.equals(E)===!1||Yt!==B)&&(i.blendColor(nt.r,nt.g,nt.b,Yt),E.copy(nt),B=Yt),g=P,T=!1}function Et(P,Y){P.side===qe?It(i.CULL_FACE):At(i.CULL_FACE);let et=P.side===Ye;Y&&(et=!et),pt(et),P.blending===ls&&P.transparent===!1?st(Si):st(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),r.setMask(P.colorWrite);let it=P.stencilWrite;a.setTest(it),it&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Kt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?At(i.SAMPLE_ALPHA_TO_COVERAGE):It(i.SAMPLE_ALPHA_TO_COVERAGE)}function pt(P){U!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),U=P)}function Xt(P){P!==Bh?(At(i.CULL_FACE),P!==F&&(P===Lc?i.cullFace(i.BACK):P===Dh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):It(i.CULL_FACE),F=P}function Bt(P){P!==L&&(N&&i.lineWidth(P),L=P)}function Kt(P,Y,et){P?(At(i.POLYGON_OFFSET_FILL),(O!==Y||G!==et)&&(O=Y,G=et,o.getReversed()&&(Y=-Y,et=-et),i.polygonOffset(Y,et))):It(i.POLYGON_OFFSET_FILL)}function te(P){P?At(i.SCISSOR_TEST):It(i.SCISSOR_TEST)}function re(P){P===void 0&&(P=i.TEXTURE0+X-1),Z!==P&&(i.activeTexture(P),Z=P)}function I(P,Y,et){et===void 0&&(Z===null?et=i.TEXTURE0+X-1:et=Z);let it=ot[et];it===void 0&&(it={type:void 0,texture:void 0},ot[et]=it),(it.type!==P||it.texture!==Y)&&(Z!==et&&(i.activeTexture(et),Z=et),i.bindTexture(P,Y||Rt[P]),it.type=P,it.texture=Y)}function Ee(){let P=ot[Z];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function qt(){try{i.compressedTexImage2D(...arguments)}catch(P){Ft("WebGLState:",P)}}function le(){try{i.compressedTexImage3D(...arguments)}catch(P){Ft("WebGLState:",P)}}function at(){try{i.texSubImage2D(...arguments)}catch(P){Ft("WebGLState:",P)}}function Me(){try{i.texSubImage3D(...arguments)}catch(P){Ft("WebGLState:",P)}}function Ut(){try{i.compressedTexSubImage2D(...arguments)}catch(P){Ft("WebGLState:",P)}}function Qt(){try{i.compressedTexSubImage3D(...arguments)}catch(P){Ft("WebGLState:",P)}}function _(){try{i.texStorage2D(...arguments)}catch(P){Ft("WebGLState:",P)}}function w(){try{i.texStorage3D(...arguments)}catch(P){Ft("WebGLState:",P)}}function z(){try{i.texImage2D(...arguments)}catch(P){Ft("WebGLState:",P)}}function tt(){try{i.texImage3D(...arguments)}catch(P){Ft("WebGLState:",P)}}function q(P){return f[P]!==void 0?f[P]:i.getParameter(P)}function ct(P,Y){f[P]!==Y&&(i.pixelStorei(P,Y),f[P]=Y)}function ut(P){W.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),W.copy(P))}function J(P){mt.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),mt.copy(P))}function K(P,Y){let et=l.get(Y);et===void 0&&(et=new WeakMap,l.set(Y,et));let it=et.get(P);it===void 0&&(it=i.getUniformBlockIndex(Y,P.name),i.uniformBlockBinding(Y,it,it),et.set(P,it))}function ht(P,Y,et){let gt=l.get(Y).get(P);c[gt]!==et&&(i.bindBufferBase(i.UNIFORM_BUFFER,gt,et),c[gt]=et)}function bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},Z=null,ot={},u={},c={},d=new WeakMap,m=[],M=null,p=!1,g=null,v=null,b=null,x=null,C=null,S=null,A=null,E=new Vt(0,0,0),B=0,T=!1,U=null,F=null,L=null,O=null,G=null,W.set(0,0,i.canvas.width,i.canvas.height),mt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:At,disable:It,bindFramebuffer:ge,getBoundFramebuffer:Lt,drawBuffers:jt,useProgram:ie,setBlending:st,setMaterial:Et,setFlipSided:pt,setCullFace:Xt,setLineWidth:Bt,setPolygonOffset:Kt,setScissorTest:te,activeTexture:re,bindTexture:I,unbindTexture:Ee,compressedTexImage2D:qt,compressedTexImage3D:le,texImage2D:z,texImage3D:tt,pixelStorei:ct,getParameter:q,updateUBOMapping:K,uniformBlockBinding:ht,texStorage2D:_,texStorage3D:w,texSubImage2D:at,texSubImage3D:Me,compressedTexSubImage2D:Ut,compressedTexSubImage3D:Qt,scissor:ut,viewport:J,reset:bt}}function T0(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new rt,h=new WeakMap,f=new Set,u,d=new WeakMap,m=new Set,M=new FinalizationRegistry(_=>m.delete(_)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(_,w){return p?new OffscreenCanvas(_,w):Ds("canvas")}function v(_,w,z){let tt=1,q=Qt(_);if((q.width>z||q.height>z)&&(tt=z/Math.max(q.width,q.height)),tt<1)if(typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&_ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&_ instanceof ImageBitmap||typeof VideoFrame<"u"&&_ instanceof VideoFrame){let ct=Math.floor(tt*q.width),ut=Math.floor(tt*q.height);u===void 0&&(u=g(ct,ut));let J=w?g(ct,ut):u;return J.width=ct,J.height=ut,J.getContext("2d").drawImage(_,0,0,ct,ut),Ot("WebGLRenderer: Texture has been resized from ("+q.width+"x"+q.height+") to ("+ct+"x"+ut+")."),J}else return"data"in _&&Ot("WebGLRenderer: Image in DataTexture is too big ("+q.width+"x"+q.height+")."),_;return _}function b(_){return _.type===We&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:_.generateMipmaps}function x(_){i.generateMipmap(_)}function C(_){return _.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:_.isWebGL3DRenderTarget?i.TEXTURE_3D:_.isWebGLArrayRenderTarget||_.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(_,w,z,tt,q,ct=!1){if(_!==null){if(i[_]!==void 0)return i[_];Ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+_+"'")}let ut;tt&&(ut=t.get("EXT_texture_norm16"),ut||Ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=w;if(w===i.RED&&(z===i.FLOAT&&(J=i.R32F),z===i.HALF_FLOAT&&(J=i.R16F),z===i.UNSIGNED_BYTE&&(J=i.R8),z===i.UNSIGNED_SHORT&&ut&&(J=ut.R16_EXT),z===i.SHORT&&ut&&(J=ut.R16_SNORM_EXT)),w===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(J=i.R8UI),z===i.UNSIGNED_SHORT&&(J=i.R16UI),z===i.UNSIGNED_INT&&(J=i.R32UI),z===i.BYTE&&(J=i.R8I),z===i.SHORT&&(J=i.R16I),z===i.INT&&(J=i.R32I)),w===i.RG&&(z===i.FLOAT&&(J=i.RG32F),z===i.HALF_FLOAT&&(J=i.RG16F),z===i.UNSIGNED_BYTE&&(J=i.RG8),z===i.UNSIGNED_SHORT&&ut&&(J=ut.RG16_EXT),z===i.SHORT&&ut&&(J=ut.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(J=i.RG8UI),z===i.UNSIGNED_SHORT&&(J=i.RG16UI),z===i.UNSIGNED_INT&&(J=i.RG32UI),z===i.BYTE&&(J=i.RG8I),z===i.SHORT&&(J=i.RG16I),z===i.INT&&(J=i.RG32I)),w===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(J=i.RGB8UI),z===i.UNSIGNED_SHORT&&(J=i.RGB16UI),z===i.UNSIGNED_INT&&(J=i.RGB32UI),z===i.BYTE&&(J=i.RGB8I),z===i.SHORT&&(J=i.RGB16I),z===i.INT&&(J=i.RGB32I)),w===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),z===i.UNSIGNED_INT&&(J=i.RGBA32UI),z===i.BYTE&&(J=i.RGBA8I),z===i.SHORT&&(J=i.RGBA16I),z===i.INT&&(J=i.RGBA32I)),w===i.RGB&&(z===i.UNSIGNED_SHORT&&ut&&(J=ut.RGB16_EXT),z===i.SHORT&&ut&&(J=ut.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),w===i.RGBA){let K=ct?Bs:ne.getTransfer(q);z===i.FLOAT&&(J=i.RGBA32F),z===i.HALF_FLOAT&&(J=i.RGBA16F),z===i.UNSIGNED_BYTE&&(J=K===ce?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&ut&&(J=ut.RGBA16_EXT),z===i.SHORT&&ut&&(J=ut.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function A(_,w){let z;return _?w===null||w===vn||w===_i?z=i.DEPTH24_STENCIL8:w===We?z=i.DEPTH32F_STENCIL8:w===hs&&(z=i.DEPTH24_STENCIL8,Ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===vn||w===_i?z=i.DEPTH_COMPONENT24:w===We?z=i.DEPTH_COMPONENT32F:w===hs&&(z=i.DEPTH_COMPONENT16),z}function E(_,w){return b(_)===!0||_.isFramebufferTexture&&_.minFilter!==we&&_.minFilter!==Ge?Math.log2(Math.max(w.width,w.height))+1:_.mipmaps.length>0?_.mipmaps.length:_.isCompressedTexture&&Array.isArray(_.image)?w.mipmaps.length:1}function B(_){let w=new WeakRef(_);n.get(_).__ref=w,m.add(w),M.register(_,w,w)}function T(_){let w=n.get(_).__ref;w!==void 0&&(m.delete(w),M.unregister(w))}function U(_){L(_.target)}function F(_){O(_.target)}function L(_){_.removeEventListener("dispose",U),T(_),X(_),_.isVideoTexture&&h.delete(_),_.isHTMLTexture&&f.delete(_)}function O(_){_.removeEventListener("dispose",F),T(_),j(_)}function G(){for(let _ of m){let w=_.deref();w!==void 0&&(w.isRenderTarget===!0?O(w):L(w))}m.clear(),f.clear()}function X(_){let w=n.get(_);if(w.__webglInit===void 0)return;let z=_.source,tt=d.get(z);if(tt){let q=tt[w.__cacheKey];q.usedTimes--,q.usedTimes===0&&N(_),Object.keys(tt).length===0&&d.delete(z)}n.remove(_)}function N(_){let w=n.get(_);i.deleteTexture(w.__webglTexture);let z=_.source,tt=d.get(z);delete tt[w.__cacheKey],o.memory.textures--}function j(_){let w=n.get(_);w.__depthDisposeCallback&&w.__depthDisposeCallback();let z=_.depthTexture;if(z&&z.renderTarget===_&&L(z),_.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(w.__webglFramebuffer[q]))for(let ct=0;ct<w.__webglFramebuffer[q].length;ct++)i.deleteFramebuffer(w.__webglFramebuffer[q][ct]);else i.deleteFramebuffer(w.__webglFramebuffer[q]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[q])}else{if(Array.isArray(w.__webglFramebuffer))for(let q=0;q<w.__webglFramebuffer.length;q++)i.deleteFramebuffer(w.__webglFramebuffer[q]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let q=0;q<w.__webglColorRenderbuffer.length;q++)w.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[q]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let tt=_.textures;for(let q=0,ct=tt.length;q<ct;q++){let ut=n.get(tt[q]);ut.__webglTexture&&(i.deleteTexture(ut.__webglTexture),o.memory.textures--),n.remove(tt[q])}n.remove(_)}let V=0;function Z(){V=0}function ot(){return V}function yt(_){V=_}function kt(){let _=V;return _>=s.maxTextures&&Ot("WebGLTextures: Trying to use "+(_+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,_}function W(_){let w=[];return w.push(_.wrapS),w.push(_.wrapT),w.push(_.wrapR||0),w.push(_.magFilter),w.push(_.minFilter),w.push(_.anisotropy),w.push(_.internalFormat),w.push(_.format),w.push(_.type),w.push(_.generateMipmaps),w.push(_.mipmapsAutoUpdate),w.push(_.premultiplyAlpha),w.push(_.flipY),w.push(_.unpackAlignment),w.push(_.colorSpace),w.join()}function mt(_,w){let z=n.get(_);if(_.isVideoTexture&&Me(_),_.isRenderTargetTexture===!1&&_.isExternalTexture!==!0&&_.version>0&&z.__version!==_.version){let tt=_.image;if(tt===null)Ot("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)Ot("WebGLRenderer: Texture marked for update but image is incomplete");else{st(z,_,w);return}}else _.isExternalTexture&&(z.__webglTexture=_.sourceTexture?_.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+w)}function St(_,w){let z=n.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&z.__version!==_.version){st(z,_,w);return}else _.isExternalTexture&&(z.__webglTexture=_.sourceTexture?_.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+w)}function Rt(_,w){let z=n.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&z.__version!==_.version){st(z,_,w);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+w)}function At(_,w){let z=n.get(_);if(_.version>0&&z.__version!==_.version){Et(z,_,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+w)}let It={[co]:i.REPEAT,[Sn]:i.CLAMP_TO_EDGE,[lo]:i.MIRRORED_REPEAT},ge={[we]:i.NEAREST,[Qo]:i.NEAREST_MIPMAP_NEAREST,[Wc]:i.NEAREST_MIPMAP_LINEAR,[Ge]:i.LINEAR,[$h]:i.LINEAR_MIPMAP_NEAREST,[Ci]:i.LINEAR_MIPMAP_LINEAR},Lt={[iu]:i.NEVER,[nl]:i.ALWAYS,[su]:i.LESS,[tl]:i.LEQUAL,[ru]:i.EQUAL,[el]:i.GEQUAL,[ou]:i.GREATER,[au]:i.NOTEQUAL};function jt(_,w){let z=w.magFilter,tt=w.minFilter;if(w.type===We&&w.format!==_n&&w.format!==Ln&&t.has("OES_texture_float_linear")===!1&&((z!==we||tt!==we&&tt!==Qo)&&bn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=we,tt=tt!==we&&tt!==Ge&&w.mipmaps.length>0?Qo:we),i.texParameteri(_,i.TEXTURE_WRAP_S,It[w.wrapS]),i.texParameteri(_,i.TEXTURE_WRAP_T,It[w.wrapT]),(_===i.TEXTURE_3D||_===i.TEXTURE_2D_ARRAY)&&i.texParameteri(_,i.TEXTURE_WRAP_R,It[w.wrapR]),i.texParameteri(_,i.TEXTURE_MAG_FILTER,ge[z]),i.texParameteri(_,i.TEXTURE_MIN_FILTER,ge[tt]),w.compareFunction&&(i.texParameteri(_,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(_,i.TEXTURE_COMPARE_FUNC,Lt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===we||w.minFilter!==Wc&&w.minFilter!==Ci||w.type===We&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(_,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ie(_,w){let z=!1;_.__webglInit===void 0&&(_.__webglInit=!0,w.addEventListener("dispose",U),B(w));let tt=w.source,q=d.get(tt);q===void 0&&(q={},d.set(tt,q));let ct=W(w);if(ct!==_.__cacheKey){q[ct]===void 0&&(q[ct]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),q[ct].usedTimes++;let ut=q[_.__cacheKey];ut!==void 0&&(q[_.__cacheKey].usedTimes--,ut.usedTimes===0&&N(w)),_.__cacheKey=ct,_.__webglTexture=q[ct].texture}return z}function $(_,w,z){return Math.floor(Math.floor(_/z)/w)}function lt(_,w,z,tt){let ct=_.updateRanges;if(ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,z,tt,w.data);else{ct.sort((bt,P)=>bt.start-P.start);let ut=0;for(let bt=1;bt<ct.length;bt++){let P=ct[ut],Y=ct[bt],et=P.start+P.count,it=$(Y.start,w.width,4),gt=$(P.start,w.width,4);Y.start<=et+1&&it===gt&&$(Y.start+Y.count-1,w.width,4)===it?P.count=Math.max(P.count,Y.start+Y.count-P.start):(++ut,ct[ut]=Y)}ct.length=ut+1;let J=e.getParameter(i.UNPACK_ROW_LENGTH),K=e.getParameter(i.UNPACK_SKIP_PIXELS),ht=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let bt=0,P=ct.length;bt<P;bt++){let Y=ct[bt],et=Math.floor(Y.start/4),it=Math.ceil(Y.count/4),gt=et%w.width,vt=Math.floor(et/w.width),Nt=it,nt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt),e.texSubImage2D(i.TEXTURE_2D,0,gt,vt,Nt,nt,z,tt,w.data)}_.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,J),e.pixelStorei(i.UNPACK_SKIP_PIXELS,K),e.pixelStorei(i.UNPACK_SKIP_ROWS,ht)}}function st(_,w,z){let tt=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(tt=i.TEXTURE_3D);let q=ie(_,w),ct=w.source;e.bindTexture(tt,_.__webglTexture,i.TEXTURE0+z);let ut=n.get(ct);if(ct.version!==ut.__version||q===!0){if(e.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let nt=ne.getPrimaries(ne.workingColorSpace),Yt=w.colorSpace===jn?null:ne.getPrimaries(w.colorSpace),Pt=w.colorSpace===jn||nt===Yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let K=v(w.image,!1,s.maxTextureSize);K=Ut(w,K);let ht=r.convert(w.format,w.colorSpace),bt=r.convert(w.type),P=S(w.internalFormat,ht,bt,w.normalized,w.colorSpace,w.isVideoTexture);jt(tt,w);let Y,et=w.mipmaps,it=w.isVideoTexture!==!0,gt=ut.__version===void 0||q===!0,vt=ct.dataReady,Nt=E(w,K);if(w.isDepthTexture)P=A(w.format===Ln,w.type),gt&&(it?e.texStorage2D(i.TEXTURE_2D,1,P,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,P,K.width,K.height,0,ht,bt,null));else if(w.isDataTexture)if(et.length>0){it&&gt&&e.texStorage2D(i.TEXTURE_2D,Nt,P,et[0].width,et[0].height);for(let nt=0,Yt=et.length;nt<Yt;nt++)Y=et[nt],it?vt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,Y.width,Y.height,ht,bt,Y.data):e.texImage2D(i.TEXTURE_2D,nt,P,Y.width,Y.height,0,ht,bt,Y.data);w.generateMipmaps=!1}else it?(gt&&e.texStorage2D(i.TEXTURE_2D,Nt,P,K.width,K.height),vt&&lt(w,K,ht,bt)):e.texImage2D(i.TEXTURE_2D,0,P,K.width,K.height,0,ht,bt,K.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){it&&gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,P,et[0].width,et[0].height,K.depth);for(let nt=0,Yt=et.length;nt<Yt;nt++)if(Y=et[nt],w.format!==wn)if(ht!==null)if(it){if(vt)if(w.layerUpdates.size>0){let Pt=hl(Y.width,Y.height,w.format,w.type);for(let xt of w.layerUpdates){let Wt=Y.data.subarray(xt*Pt/Y.data.BYTES_PER_ELEMENT,(xt+1)*Pt/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,xt,Y.width,Y.height,1,ht,Wt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,Y.width,Y.height,K.depth,ht,Y.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,P,Y.width,Y.height,K.depth,0,Y.data,0,0);else Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?vt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,Y.width,Y.height,K.depth,ht,bt,Y.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,P,Y.width,Y.height,K.depth,0,ht,bt,Y.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{it&&gt&&e.texStorage2D(i.TEXTURE_2D,Nt,P,et[0].width,et[0].height);for(let nt=0,Yt=et.length;nt<Yt;nt++)Y=et[nt],w.format!==wn?ht!==null?it?vt&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,Y.width,Y.height,ht,Y.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,P,Y.width,Y.height,0,Y.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?vt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,Y.width,Y.height,ht,bt,Y.data):e.texImage2D(i.TEXTURE_2D,nt,P,Y.width,Y.height,0,ht,bt,Y.data)}else if(w.isDataArrayTexture)if(it){if(gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,P,K.width,K.height,K.depth),vt)if(w.layerUpdates.size>0){let nt=hl(K.width,K.height,w.format,w.type);for(let Yt of w.layerUpdates){let Pt=K.data.subarray(Yt*nt/K.data.BYTES_PER_ELEMENT,(Yt+1)*nt/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Yt,K.width,K.height,1,ht,bt,Pt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ht,bt,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,P,K.width,K.height,K.depth,0,ht,bt,K.data);else if(w.isData3DTexture)it?(gt&&e.texStorage3D(i.TEXTURE_3D,Nt,P,K.width,K.height,K.depth),vt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ht,bt,K.data)):e.texImage3D(i.TEXTURE_3D,0,P,K.width,K.height,K.depth,0,ht,bt,K.data);else if(w.isFramebufferTexture){if(gt)if(it)e.texStorage2D(i.TEXTURE_2D,Nt,P,K.width,K.height);else{let nt=K.width,Yt=K.height;for(let Pt=0;Pt<Nt;Pt++)e.texImage2D(i.TEXTURE_2D,Pt,P,nt,Yt,0,ht,bt,null),nt>>=1,Yt>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let nt=i.canvas;if(nt.getAttribute("content")!=="drawable"&&nt.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==nt){nt.appendChild(K),f.add(w),nt.onpaint=Wt=>{let Se=Wt.changedElements;for(let fn of f)Se.includes(fn.image)&&(fn.needsUpdate=!0)},nt.requestPaint();return}let Yt;try{Yt=nt.getElementImageDefaultSize(K)}catch(Wt){if(Wt.name!=="InvalidStateError")throw Wt;nt.requestPaint();return}let Pt=Math.ceil(Yt.width),xt=Math.ceil(Yt.height);if(Pt===0||xt===0)return;(gt||_.__width!==Pt||_.__height!==xt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Pt,xt,0,i.RGBA,i.UNSIGNED_BYTE,null),_.__width=Pt,_.__height=xt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:Pt,height:xt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(et.length>0){if(it&&gt){let nt=Qt(et[0]);e.texStorage2D(i.TEXTURE_2D,Nt,P,nt.width,nt.height)}for(let nt=0,Yt=et.length;nt<Yt;nt++)Y=et[nt],it?vt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,ht,bt,Y):e.texImage2D(i.TEXTURE_2D,nt,P,ht,bt,Y);w.generateMipmaps=!1}else if(it){if(gt){let nt=Qt(K);e.texStorage2D(i.TEXTURE_2D,Nt,P,nt.width,nt.height)}vt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht,bt,K)}else e.texImage2D(i.TEXTURE_2D,0,P,ht,bt,K);b(w)&&w.mipmapsAutoUpdate===!0&&x(tt),ut.__version=ct.version,w.onUpdate&&w.onUpdate(w)}_.__version=w.version}function Et(_,w,z){if(w.image.length!==6)return;let tt=ie(_,w),q=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,_.__webglTexture,i.TEXTURE0+z);let ct=n.get(q);if(q.version!==ct.__version||tt===!0){e.activeTexture(i.TEXTURE0+z);let ut=ne.getPrimaries(ne.workingColorSpace),J=w.colorSpace===jn?null:ne.getPrimaries(w.colorSpace),K=w.colorSpace===jn||ut===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ht=w.isCompressedTexture||w.image[0].isCompressedTexture,bt=w.image[0]&&w.image[0].isDataTexture,P=[];for(let xt=0;xt<6;xt++)!ht&&!bt?P[xt]=v(w.image[xt],!0,s.maxCubemapSize):P[xt]=bt?w.image[xt].image:w.image[xt],P[xt]=Ut(w,P[xt]);let Y=P[0],et=r.convert(w.format,w.colorSpace),it=r.convert(w.type),gt=S(w.internalFormat,et,it,w.normalized,w.colorSpace),vt=w.isVideoTexture!==!0,Nt=ct.__version===void 0||tt===!0,nt=q.dataReady,Yt=E(w,Y);jt(i.TEXTURE_CUBE_MAP,w);let Pt;if(w.isDepthTexture){if(gt=A(w.format===Ln,w.type),Nt)if(vt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,gt,Y.width,Y.height);else for(let xt=0;xt<6;xt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,gt,Y.width,Y.height,0,et,it,null)}else if(ht){vt&&Nt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,gt,Y.width,Y.height);for(let xt=0;xt<6;xt++){Pt=P[xt].mipmaps;for(let Wt=0;Wt<Pt.length;Wt++){let Se=Pt[Wt];w.format!==wn?et!==null?vt?nt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Wt,0,0,Se.width,Se.height,et,Se.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Wt,gt,Se.width,Se.height,0,Se.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):vt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Wt,0,0,Se.width,Se.height,et,it,Se.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Wt,gt,Se.width,Se.height,0,et,it,Se.data)}}}else{if(Pt=w.mipmaps,vt&&Nt){Pt.length>0&&Yt++;let xt=Qt(P[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,gt,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(bt){vt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,P[xt].width,P[xt].height,et,it,P[xt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,gt,P[xt].width,P[xt].height,0,et,it,P[xt].data);for(let Wt=0;Wt<Pt.length;Wt++){let fn=Pt[Wt].image[xt].image;vt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Wt+1,0,0,fn.width,fn.height,et,it,fn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Wt+1,gt,fn.width,fn.height,0,et,it,fn.data)}}else{vt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,et,it,P[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,gt,et,it,P[xt]);for(let Wt=0;Wt<Pt.length;Wt++){let Se=Pt[Wt];vt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Wt+1,0,0,et,it,Se.image[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Wt+1,gt,et,it,Se.image[xt])}}}b(w)&&w.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),ct.__version=q.version,w.onUpdate&&w.onUpdate(w)}_.__version=w.version}function pt(_,w,z,tt,q,ct){let ut=r.convert(z.format,z.colorSpace),J=r.convert(z.type),K=S(z.internalFormat,ut,J,z.normalized,z.colorSpace),ht=n.get(w),bt=n.get(z);if(bt.__renderTarget=w,!ht.__hasExternalTextures){let P=Math.max(1,w.width>>ct),Y=Math.max(1,w.height>>ct);q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?e.texImage3D(q,ct,K,P,Y,w.depth,0,ut,J,null):e.texImage2D(q,ct,K,P,Y,0,ut,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,_),at(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,q,bt.__webglTexture,0,le(w)):(q===i.TEXTURE_2D||q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,q,bt.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Xt(_,w,z){if(i.bindRenderbuffer(i.RENDERBUFFER,_),w.depthBuffer){let tt=w.depthTexture,q=tt&&tt.isDepthTexture?tt.type:null,ct=A(w.stencilBuffer,q),ut=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;at(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le(w),ct,w.width,w.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,le(w),ct,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ct,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,_)}else{let tt=w.textures;for(let q=0;q<tt.length;q++){let ct=tt[q],ut=r.convert(ct.format,ct.colorSpace),J=r.convert(ct.type),K=S(ct.internalFormat,ut,J,ct.normalized,ct.colorSpace);at(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le(w),K,w.width,w.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,le(w),K,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,K,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Bt(_,w,z){let tt=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,_),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let q=n.get(w.depthTexture);q.__renderTarget=w;let ct=tt?w.depthTexture.image[0]:w.depthTexture.image;(!q.__webglTexture||ct.width!==w.width||ct.height!==w.height)&&(ct.width=w.width,ct.height=w.height,w.depthTexture.needsUpdate=!0),tt?At(w.depthTexture,0):mt(w.depthTexture,0);let ut=q.__webglTexture,J=le(w),K=tt?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,ht=w.depthTexture.format===Ln?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===_n)at(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,K,ut,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ht,K,ut,0);else if(w.depthTexture.format===Ln)at(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,K,ut,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ht,K,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Kt(_){let w=n.get(_),z=_.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==_.depthTexture){let tt=_.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),tt){let q=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,tt.removeEventListener("dispose",q)};tt.addEventListener("dispose",q),w.__depthDisposeCallback=q}w.__boundDepthTexture=tt}if(_.depthTexture&&!w.__autoAllocateDepthBuffer)if(z)for(let tt=0;tt<6;tt++)Bt(w.__webglFramebuffer[tt],_,tt);else _.texture.mipmaps.length>0?Bt(w.__webglFramebuffer[0],_,0):Bt(w.__webglFramebuffer,_,0);else if(z){w.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[tt]),w.__webglDepthbuffer[tt]===void 0)w.__webglDepthbuffer[tt]=i.createRenderbuffer(),Xt(w.__webglDepthbuffer[tt],_,!1);else{let q=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=w.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,ct)}}else if(_.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Xt(w.__webglDepthbuffer,_,!1);else{let q=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function te(_,w,z){let tt=n.get(_);w!==void 0&&pt(tt.__webglFramebuffer,_,_.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Kt(_)}function re(_){let w=_.texture,z=n.get(_),tt=n.get(w);_.addEventListener("dispose",F),B(_);let q=_.textures,ct=_.isWebGLCubeRenderTarget===!0,ut=q.length>1;if(ut||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=w.version,o.memory.textures++),ct){z.__webglFramebuffer=[];for(let J=0;J<6;J++)if(w.mipmaps.length>0){z.__webglFramebuffer[J]=[];for(let K=0;K<w.mipmaps.length;K++)z.__webglFramebuffer[J][K]=i.createFramebuffer()}else z.__webglFramebuffer[J]=i.createFramebuffer()}else{if(w.mipmaps.length>0){z.__webglFramebuffer=[];for(let J=0;J<w.mipmaps.length;J++)z.__webglFramebuffer[J]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(ut)for(let J=0,K=q.length;J<K;J++){let ht=n.get(q[J]);ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture(),o.memory.textures++)}if(_.samples>0&&at(_)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let J=0;J<q.length;J++){let K=q[J];z.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[J]);let ht=r.convert(K.format,K.colorSpace),bt=r.convert(K.type),P=S(K.internalFormat,ht,bt,K.normalized,K.colorSpace,_.isXRRenderTarget===!0),Y=le(_);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,P,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,z.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),_.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Xt(z.__webglDepthRenderbuffer,_,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),jt(i.TEXTURE_CUBE_MAP,w);for(let J=0;J<6;J++)if(w.mipmaps.length>0)for(let K=0;K<w.mipmaps.length;K++)pt(z.__webglFramebuffer[J][K],_,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,K);else pt(z.__webglFramebuffer[J],_,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);b(w)?x(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let J=0,K=q.length;J<K;J++){let ht=q[J],bt=n.get(ht),P=i.TEXTURE_2D;(_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(P=_.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(P,bt.__webglTexture),jt(P,ht),pt(z.__webglFramebuffer,_,ht,i.COLOR_ATTACHMENT0+J,P,0),b(ht)&&x(P)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(J=_.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,tt.__webglTexture),jt(J,w),w.mipmaps.length>0)for(let K=0;K<w.mipmaps.length;K++)pt(z.__webglFramebuffer[K],_,w,i.COLOR_ATTACHMENT0,J,K);else pt(z.__webglFramebuffer,_,w,i.COLOR_ATTACHMENT0,J,0);b(w)?x(J):w.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}_.depthBuffer&&Kt(_)}function I(_){let w=_.textures;for(let z=0,tt=w.length;z<tt;z++){let q=w[z];if(b(q)&&q.mipmapsAutoUpdate===!0){let ct=C(_),ut=n.get(q).__webglTexture;e.bindTexture(ct,ut),x(ct),e.unbindTexture()}}}let Ee=[];function qt(_){if(_.samples>0){if(at(_)===!1){let w=_.textures,z=_.width,tt=_.height,q=i.COLOR_BUFFER_BIT,ct=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=n.get(_),J=w.length>1;if(J)for(let ht=0;ht<w.length;ht++)e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),_.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let ht=0;ht<w.length;ht++){if(_.resolveDepthBuffer&&(_.depthBuffer&&(q|=i.DEPTH_BUFFER_BIT),_.stencilBuffer&&_.resolveStencilBuffer&&(q|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ut.__webglColorRenderbuffer[ht]);let bt=n.get(w[ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,bt,0)}i.blitFramebuffer(0,0,z,tt,0,0,z,tt,q,i.NEAREST),c===!0&&(Ee.length=0,Ee.push(i.COLOR_ATTACHMENT0+ht),_.depthBuffer&&_.storeMultisampledDepthBuffer===!1&&Ee.push(ct),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ee))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let ht=0;ht<w.length;ht++){e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,ut.__webglColorRenderbuffer[ht]);let bt=n.get(w[ht]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,bt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(_.depthBuffer&&_.storeMultisampledDepthBuffer===!1&&c){let w=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function le(_){return Math.min(s.maxSamples,_.samples)}function at(_){let w=n.get(_);return _.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Me(_){let w=o.render.frame;h.get(_)!==w&&(h.set(_,w),_.update())}function Ut(_,w){let z=_.colorSpace,tt=_.format,q=_.type;return _.isCompressedTexture===!0||_.isVideoTexture===!0||z!==Ps&&z!==jn&&(ne.getTransfer(z)===ce?(tt!==wn||q!==Ze)&&Ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ft("WebGLTextures: Unsupported texture color space:",z)),w}function Qt(_){return typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement?(l.width=_.naturalWidth||_.width,l.height=_.naturalHeight||_.height):typeof VideoFrame<"u"&&_ instanceof VideoFrame?(l.width=_.displayWidth,l.height=_.displayHeight):(l.width=_.width,l.height=_.height),l}this.allocateTextureUnit=kt,this.resetTextureUnits=Z,this.getTextureUnits=ot,this.setTextureUnits=yt,this.setTexture2D=mt,this.setTexture2DArray=St,this.setTexture3D=Rt,this.setTextureCube=At,this.rebindTextures=te,this.setupRenderTarget=re,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=qt,this.setupDepthRenderbuffer=Kt,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=at,this.dispose=G}function P0(i,t){function e(n,s=jn){let r,o=ne.getTransfer(s);if(n===Ze)return i.UNSIGNED_BYTE;if(n===ko)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Kc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===qc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Jc)return i.BYTE;if(n===jc)return i.SHORT;if(n===hs)return i.UNSIGNED_SHORT;if(n===Go)return i.INT;if(n===vn)return i.UNSIGNED_INT;if(n===We)return i.FLOAT;if(n===xn)return i.HALF_FLOAT;if(n===Zc)return i.ALPHA;if(n===$c)return i.RGB;if(n===wn)return i.RGBA;if(n===_n)return i.DEPTH_COMPONENT;if(n===Ln)return i.DEPTH_STENCIL;if(n===Vo)return i.RED;if(n===Yo)return i.RED_INTEGER;if(n===hi)return i.RG;if(n===Wo)return i.RG_INTEGER;if(n===Jo)return i.RGBA_INTEGER;if(n===ar||n===cr||n===lr||n===hr)if(o===ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ar)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ar)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===lr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===hr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===jo||n===Ko||n===qo||n===Zo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===jo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ko)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===qo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Zo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$o||n===ta||n===ea||n===na||n===ia||n===ur||n===sa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$o||n===ta)return o===ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ea)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===na)return r.COMPRESSED_R11_EAC;if(n===ia)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ur)return r.COMPRESSED_RG11_EAC;if(n===sa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ra||n===oa||n===aa||n===ca||n===la||n===ha||n===ua||n===fa||n===da||n===pa||n===ga||n===ma||n===Aa||n===va)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ra)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===oa)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===aa)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ca)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===la)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ha)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ua)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fa)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===da)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===pa)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ga)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ma)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Aa)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===va)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xa||n===wa||n===Ma)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===xa)return o===ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ma)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ya||n===Ea||n===fr||n===Sa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ya)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ea)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_i?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var B0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,D0=`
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

}`,wl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Hs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Rn({vertexShader:B0,fragmentShader:D0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new pe(new Dn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ml=class extends Tn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,m=null,M=typeof XRWebGLBinding<"u",p=new wl,g={},v=e.getContextAttributes(),b=null,x=null,C=[],S=[],A=new rt,E=null,B=null,T=new Qe;T.viewport=new fe;let U=new Qe;U.viewport=new fe;let F=[T,U],L=new zo,O=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let mt=C[W];return mt===void 0&&(mt=new ts,C[W]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(W){let mt=C[W];return mt===void 0&&(mt=new ts,C[W]=mt),mt.getGripSpace()},this.getHand=function(W){let mt=C[W];return mt===void 0&&(mt=new ts,C[W]=mt),mt.getHandSpace()};function X(W){let mt=S.indexOf(W.inputSource);if(mt===-1)return;let St=C[mt];St!==void 0&&(St.update(W.inputSource,W.frame,l||o),St.dispatchEvent({type:W.type,data:W.inputSource}))}function N(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",j);for(let W=0;W<C.length;W++){let mt=S[W];mt!==null&&(S[W]=null,C[W].disconnect(mt))}O=null,G=null,p.reset();for(let W in g)delete g[W];if(t.setRenderTarget(b),d=null,u=null,f=null,s=null,x=null,kt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(A.width,A.height,!1),B!==null){let W=B.camera;W.fov=B.fov,W.zoom=B.zoom,W.updateProjectionMatrix(),B=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&Ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&Ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&M&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",N),s.addEventListener("inputsourceschange",j),v.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(A),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Rt=null,At=null;v.depth&&(At=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=v.stencil?Ln:_n,Rt=v.stencil?_i:vn);let It={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(It),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),x=new sn(u.textureWidth,u.textureHeight,{format:wn,type:Ze,depthTexture:new Wn(u.textureWidth,u.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let St={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,St),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new sn(d.framebufferWidth,d.framebufferHeight,{format:wn,type:Ze,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),kt.setContext(s),kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function j(W){for(let mt=0;mt<W.removed.length;mt++){let St=W.removed[mt],Rt=S.indexOf(St);Rt>=0&&(S[Rt]=null,C[Rt].disconnect(St))}for(let mt=0;mt<W.added.length;mt++){let St=W.added[mt],Rt=S.indexOf(St);if(Rt===-1){for(let It=0;It<C.length;It++)if(It>=S.length){S.push(St),Rt=It;break}else if(S[It]===null){S[It]=St,Rt=It;break}if(Rt===-1)break}let At=C[Rt];At&&At.connect(St)}}function V(W,mt){mt===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(mt.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let mt=W.near,St=W.far;p.texture!==null&&(p.depthNear>0&&(mt=p.depthNear),p.depthFar>0&&(St=p.depthFar)),L.near=U.near=T.near=mt,L.far=U.far=T.far=St,(O!==L.near||G!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),O=L.near,G=L.far),L.layers.mask=W.layers.mask|6,T.layers.mask=L.layers.mask&-5,U.layers.mask=L.layers.mask&-3;let Rt=W.parent,At=L.cameras;V(L,Rt);for(let It=0;It<At.length;It++)V(At[It],Rt);L.projectionMatrix.copy(T.projectionMatrix),L.projectionMatrixInverse.copy(T.projectionMatrixInverse),B===null&&W.isPerspectiveCamera&&(B={camera:W,fov:W.fov,zoom:W.zoom}),Z(W,L,Rt)};function Z(W,mt,St){St===null?W.matrix.copy(mt.matrixWorld):(W.matrix.copy(St.matrixWorld),W.matrix.invert(),W.matrix.multiply(mt.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(mt.projectionMatrix),W.projectionMatrixInverse.copy(mt.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=uo*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(W){c=W,u!==null&&(u.fixedFoveation=W),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=W)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(L)},this.getCameraTexture=function(W){return g[W]};let ot=null;function yt(W,mt){if(h=mt.getViewerPose(l||o),m=mt,h!==null){let St=h.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let Rt=!1;St.length!==L.cameras.length&&(L.cameras.length=0,Rt=!0);for(let Lt=0;Lt<St.length;Lt++){let jt=St[Lt],ie=null;if(d!==null)ie=d.getViewport(jt);else{let lt=f.getViewSubImage(u,jt);ie=lt.viewport,Lt===0&&(t.setRenderTargetTextures(x,lt.colorTexture,lt.depthStencilTexture),t.setRenderTarget(x))}let $=F[Lt];$===void 0&&($=new Qe,$.layers.enable(Lt),$.viewport=new fe,F[Lt]=$),$.matrix.fromArray(jt.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(jt.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(ie.x,ie.y,ie.width,ie.height),Lt===0&&(L.matrix.copy($.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Rt===!0&&L.cameras.push($)}let At=s.enabledFeatures;if(At&&At.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){f=n.getBinding();let Lt=f.getDepthInformation(St[0]);Lt&&Lt.isValid&&Lt.texture&&p.init(Lt,s.renderState)}if(At&&At.includes("camera-access")&&M){t.state.unbindTexture(),f=n.getBinding();for(let Lt=0;Lt<St.length;Lt++){let jt=St[Lt].camera;if(jt){let ie=g[jt];ie||(ie=new Hs,g[jt]=ie);let $=f.getCameraImage(jt);ie.sourceTexture=$}}}}for(let St=0;St<C.length;St++){let Rt=S[St],At=C[St];Rt!==null&&At!==void 0&&At.update(Rt,mt,l||o)}ot&&ot(W,mt),mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:mt}),m=null}let kt=new Gu;kt.setAnimationLoop(yt),this.setAnimationLoop=function(W){ot=W},this.dispose=function(){}}},R0=new ae,Zu=new Gt;Zu.set(-1,0,0,0,1,0,0,0,1);function I0(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,al(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,v,b,x){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),f(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),u(p,g),g.isMeshPhysicalMaterial&&d(p,g,x)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),M(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?c(p,g,v,b):g.isSpriteMaterial?l(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Ye&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Ye&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let v=t.get(g),b=v.envMap,x=v.envMapRotation;b&&(p.envMap.value=b,p.envMapRotation.value.setFromMatrix4(R0.makeRotationFromEuler(x)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Zu),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function c(p,g,v,b){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*v,p.scale.value=b*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function l(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function f(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,v){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ye&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function M(p,g){let v=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function L0(i,t,e,n){let s={},r={};function o(v,b){let x=b.program;n.uniformBlockBinding(v,x,s[v.id])}function a(v,b){let x=s[v.id];x===void 0&&(m(v),x=c(v),s[v.id]=x,v.addEventListener("dispose",p));let C=b.program;n.updateUBOMapping(v,C);let S=t.render.frame;r[v.id]!==S&&(l(v),r[v.id]=S)}function c(v){let b=i.createBuffer(),x=v.__size,C=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,x,C),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function l(v){let b=s[v.id],x=v.uniforms,C=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let S=0,A=x.length;S<A;S++){let E=x[S];if(Array.isArray(E))for(let B=0,T=E.length;B<T;B++)h(E[B],S,B,C);else h(E,S,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,b,x,C){if(u(v,b,x,C)===!0){let S=v.__offset,A=v.value;if(Array.isArray(A)){let E=0;for(let B=0;B<A.length;B++){let T=A[B],U=M(T,!0);f(T,v.__data,E),E+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else f(A,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,v.__data)}}function f(v,b,x){typeof v=="number"||typeof v=="boolean"?b[x]=v:v.isMatrix3?(b[x]=v.elements[0],b[x+1]=v.elements[1],b[x+2]=v.elements[2],b[x+3]=0,b[x+4]=v.elements[3],b[x+5]=v.elements[4],b[x+6]=v.elements[5],b[x+7]=0,b[x+8]=v.elements[6],b[x+9]=v.elements[7],b[x+10]=v.elements[8],b[x+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-x),x):v.toArray(b,x)}function u(v,b,x,C){let S=v.value,A=b+"_"+x;if(Array.isArray(S)){C[A]===void 0&&(C[A]=[]);let E=C[A],B=!1;for(let T=0;T<S.length;T++)d(S[T],E,T)===!0&&(B=!0);return B}return d(S,C,A)}function d(v,b,x){if(b[x]===void 0)return typeof v=="number"||typeof v=="boolean"?b[x]=v:ArrayBuffer.isView(v)?b[x]=v.slice():b[x]=v.clone(),!0;{let C=b[x];if(typeof v=="number"||typeof v=="boolean"){if(C!==v)return b[x]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(C.equals(v)===!1)return C.copy(v),!0}}return!1}function m(v){let b=v.uniforms,x=0,C=16;for(let A=0,E=b.length;A<E;A++){let B=Array.isArray(b[A])?b[A]:[b[A]];for(let T=0,U=B.length;T<U;T++){let F=B[T],L=Array.isArray(F.value)?F.value:[F.value],O=Array.isArray(b[A])||Array.isArray(F.value),G=x;for(let N=0,j=L.length;N<j;N++){let V=L[N],Z=M(V,O),ot=x%C,yt=ot%Z.boundary,kt=ot+yt;x+=yt,kt!==0&&C-kt<Z.storage&&(x+=C-kt),N===0&&(G=x),x+=Z.storage}let X=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new X((x-G)/Float32Array.BYTES_PER_ELEMENT),F.__offset=G}}let S=x%C;return S>0&&(x+=C-S),v.__size=x,v.__cache={},this}function M(v,b){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=16,x.storage=48):v.isMatrix4?(x.boundary=16,x.storage=64):v.isTexture?Ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(x.boundary=16,x.storage=v.byteLength):Ot("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function p(v){let b=v.target;b.removeEventListener("dispose",p),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:g}}var U0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Un=null;function F0(){return Un===null&&(Un=new Fs(U0,16,16,hi,xn),Un.name="DFG_LUT",Un.minFilter=Ge,Un.magFilter=Ge,Un.wrapS=Sn,Un.wrapT=Sn,Un.generateMipmaps=!1,Un.needsUpdate=!0),Un}var Ra=class{constructor(t={}){let{canvas:e=lu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Ze}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let M=d,p=new Set([Jo,Wo,Yo]),g=new Set([Ze,vn,hs,_i,ko,Xo]),v=new Uint32Array(4),b=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,S=null,A=[],E=[],B=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=In,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,U=!1,F=null,L=null,O=null,G=null;this._outputColorSpace=Re;let X=0,N=0,j=null,V=-1,Z=null,ot=new fe,yt=new fe,kt=null,W=new Vt(0),mt=0,St=e.width,Rt=e.height,At=1,It=null,ge=null,Lt=new fe(0,0,St,Rt),jt=new fe(0,0,St,Rt),ie=!1,$=new ii,lt=new Ao,st=!1,Et=!1,pt=new ae,Xt=new R,Bt=new fe,Kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},te=!1;function re(){return j===null?At:1}let I=n;function Ee(y,D){return e.getContext(y,D)}let qt,le,at,Me,Ut,Qt,_,w,z,tt,q,ct,ut,J,K,ht,bt,P,Y,et,it,gt,vt;try{let y={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Yt,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),I===null){let D="webgl2";if(I=Ee(D,y),I===null)throw Ee(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Nt()}catch(y){throw e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),Ft("WebGLRenderer: "+y.message),y}function Nt(){qt=new Wm(I),qt.init(),it=new P0(I,qt),le=new Fm(I,qt,t,it),at=new _0(I,qt),le.reversedDepthBuffer&&u&&at.buffers.depth.setReversed(!0),L=I.createFramebuffer(),O=I.createFramebuffer(),G=I.createFramebuffer(),Me=new Km(I),Ut=new d0,Qt=new T0(I,qt,at,Ut,le,it,Me),_=new Ym(T),w=new jd(I),gt=new Lm(I,w),z=new Jm(I,w,Me,gt),tt=new Zm(I,z,w,gt,Me),P=new qm(I,le,Qt),K=new Nm(Ut),q=new f0(T,_,qt,le,gt,K),ct=new I0(T,Ut),ut=new g0,J=new M0(qt),bt=new Im(T,_,at,tt,m,c),ht=new C0(T,tt,le),vt=new L0(I,Me,le,at),Y=new Um(I,qt,Me),et=new jm(I,qt,Me),Me.programs=q.programs,T.capabilities=le,T.extensions=qt,T.properties=Ut,T.renderLists=ut,T.shadowMap=ht,T.state=at,T.info=Me}M!==Ze&&(B=new tA(M,e.width,e.height,a,s,r));let nt=new Ml(T,I);this.xr=nt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let y=qt.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=qt.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return At},this.setPixelRatio=function(y){y===void 0||y===At||(At=y,this.setSize(St,Rt,!1))},this.getSize=function(y){return y.set(St,Rt)},this.setSize=function(y,D,k=!0){if(nt.isPresenting){Ot("WebGLRenderer: Can't change size while VR device is presenting.");return}St=y,Rt=D,e.width=Math.floor(y*At),e.height=Math.floor(D*At),k===!0&&(e.style.width=y+"px",e.style.height=D+"px"),B!==null&&B.setSize(e.width,e.height),this.setViewport(0,0,y,D)},this.getDrawingBufferSize=function(y){return y.set(St*At,Rt*At).floor()},this.setDrawingBufferSize=function(y,D,k){St=y,Rt=D,At=k,e.width=Math.floor(y*k),e.height=Math.floor(D*k),B!==null&&B.setSize(e.width,e.height),this.setViewport(0,0,y,D)},this.setEffects=function(y){if(M===Ze){Ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let D=0;D<y.length;D++)if(y[D].isOutputPass===!0){Ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(ot)},this.getViewport=function(y){return y.copy(Lt)},this.setViewport=function(y,D,k,H){y.isVector4?Lt.set(y.x,y.y,y.z,y.w):Lt.set(y,D,k,H),at.viewport(ot.copy(Lt).multiplyScalar(re()).round())},this.getScissor=function(y){return y.copy(jt)},this.setScissor=function(y,D,k,H){y.isVector4?jt.set(y.x,y.y,y.z,y.w):jt.set(y,D,k,H),at.scissor(yt.copy(jt).multiplyScalar(re()).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(y){at.setScissorTest(ie=y)},this.setOpaqueSort=function(y){It=y},this.setTransparentSort=function(y){ge=y},this.getClearColor=function(y){return y.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(y=!0,D=!0,k=!0){let H=0;if(y){let Q=!1;if(j!==null){let ft=j.texture.format;Q=p.has(ft)}if(Q){let ft=j.texture.type,Ct=g.has(ft),dt=bt.getClearColor(),Mt=bt.getClearAlpha(),Dt=dt.r,Ht=dt.g,ee=dt.b;Ct?(v[0]=Dt,v[1]=Ht,v[2]=ee,v[3]=Mt,I.clearBufferuiv(I.COLOR,0,v)):(b[0]=Dt,b[1]=Ht,b[2]=ee,b[3]=Mt,I.clearBufferiv(I.COLOR,0,b))}else H|=I.COLOR_BUFFER_BIT}D&&(H|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),k&&(H|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&I.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),F=y},this.dispose=function(){e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),B!==null&&B.dispose(),bt.dispose(),ut.dispose(),J.dispose(),Qt.dispose(),Ut.dispose(),_.dispose(),tt.dispose(),z.dispose(),gt.dispose(),vt.dispose(),q.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",Hl),nt.removeEventListener("sessionend",Ql),ui.stop()};function Yt(y){y.preventDefault(),sl("WebGLRenderer: Context Lost."),U=!0}function Pt(){sl("WebGLRenderer: Context Restored."),U=!1;let y=Me.autoReset,D=ht.enabled,k=ht.autoUpdate,H=ht.needsUpdate,Q=ht.type;Nt(),Me.autoReset=y,ht.enabled=D,ht.autoUpdate=k,ht.needsUpdate=H,ht.type=Q}function xt(y){Ft("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Wt(y){let D=y.target;D.removeEventListener("dispose",Wt),Se(D)}function Se(y){fn(y),Ut.remove(y)}function fn(y){let D=Ut.get(y).programs;D!==void 0&&(D.forEach(function(k){q.releaseProgram(k)}),(y.isShaderMaterial||y.isNodeMaterial)&&q.releaseShaderCache(y))}this.renderBufferDirect=function(y,D,k,H,Q,ft){D===null&&(D=Kt);let Ct=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,dt=Cf(y,D,k,H,Q);at.setMaterial(H,Ct);let Mt=k.index,Dt=1;if(H.wireframe===!0){if(Mt=z.getWireframeAttribute(k),Mt===void 0)return;Dt=2}let Ht=k.drawRange,ee=k.attributes.position,Tt=Ht.start*Dt,Zt=(Ht.start+Ht.count)*Dt;ft!==null&&(Tt=Math.max(Tt,ft.start*Dt),Zt=Math.min(Zt,(ft.start+ft.count)*Dt)),Mt!==null?(Tt=Math.max(Tt,0),Zt=Math.min(Zt,Mt.count)):ee!=null&&(Tt=Math.max(Tt,0),Zt=Math.min(Zt,ee.count));let ye=Zt-Tt;if(ye<0||ye===1/0)return;gt.setup(Q,H,dt,k,Mt);let de,he=Y;if(Mt!==null&&(de=w.get(Mt),he=et,he.setIndex(de)),Q.isMesh)H.wireframe===!0?(at.setLineWidth(H.wireframeLinewidth*re()),he.setMode(I.LINES)):he.setMode(I.TRIANGLES);else if(Q.isLine){let Ie=H.linewidth;Ie===void 0&&(Ie=1),at.setLineWidth(Ie*re()),Q.isLineSegments?he.setMode(I.LINES):Q.isLineLoop?he.setMode(I.LINE_LOOP):he.setMode(I.LINE_STRIP)}else Q.isPoints?he.setMode(I.POINTS):Q.isSprite&&he.setMode(I.TRIANGLES);if(Q.isBatchedMesh)if(qt.get("WEBGL_multi_draw"))he.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let Ie=Q._multiDrawStarts,_t=Q._multiDrawCounts,He=Q._multiDrawCount,oe=Mt?w.get(Mt).bytesPerElement:1,fi=Ut.get(H).currentProgram.getUniforms();for(let Le=0;Le<He;Le++)fi.setValue(I,"_gl_DrawID",Le),he.render(Ie[Le]/oe,_t[Le])}else if(Q.isInstancedMesh)he.renderInstances(Tt,ye,Q.count);else if(k.isInstancedBufferGeometry){let Ie=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,_t=Math.min(k.instanceCount,Ie);he.renderInstances(Tt,ye,_t)}else he.render(Tt,ye)};function zl(y,D,k,H){F!==null&&y.isNodeMaterial&&F.setObject(H,y),st===!0&&K.setState(y,k,!1),y.transparent===!0&&y.side===qe&&y.forceSinglePass===!1?(y.side=Ye,y.needsUpdate=!0,vs(y,D,H),y.side=ci,y.needsUpdate=!0,vs(y,D,H),y.side=qe):vs(y,D,H)}this.compile=function(y,D,k=null){k===null&&(k=y),F!==null&&F.renderStart(y,D,k),S=J.get(k),S.init(D),E.push(S),k.traverseVisible(function(Q){Q.isLight&&Q.layers.test(D.layers)&&(S.pushLight(Q),Q.castShadow&&S.pushShadow(Q))}),y!==k&&y.traverseVisible(function(Q){Q.isLight&&Q.layers.test(D.layers)&&(S.pushLight(Q),Q.castShadow&&S.pushShadow(Q))}),S.setupLights(),F!==null&&F.updateLights(S.state.lightsArray),Et=this.localClippingEnabled,st=K.init(this.clippingPlanes,Et),st===!0&&K.setGlobalState(this.clippingPlanes,D),F!==null&&ht.render(S.state.shadowsArray,k,D);let H=new Set;return y.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let ft=Q.material;if(ft)if(Array.isArray(ft))for(let Ct=0;Ct<ft.length;Ct++){let dt=ft[Ct];zl(dt,k,D,Q),H.add(dt)}else zl(ft,k,D,Q),H.add(ft)}),S=E.pop(),F!==null&&F.renderEnd(),H},this.compileAsync=function(y,D,k=null){let H=this.compile(y,D,k);return new Promise(Q=>{function ft(){if(H.forEach(function(Ct){let Mt=Ut.get(Ct).currentProgram;(Mt===void 0||Mt.isReady())&&H.delete(Ct)}),H.size===0){Q(y);return}setTimeout(ft,10)}qt.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let Ja=null;function Sf(y){Ja&&Ja(y)}function Hl(){ui.stop()}function Ql(){ui.start()}let ui=new Gu;ui.setAnimationLoop(Sf),typeof self<"u"&&ui.setContext(self),this.setAnimationLoop=function(y){Ja=y,nt.setAnimationLoop(y),y===null?ui.stop():ui.start()},nt.addEventListener("sessionstart",Hl),nt.addEventListener("sessionend",Ql),this.render=function(y,D){if(D!==void 0&&D.isCamera!==!0){Ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;F!==null&&F.renderStart(y,D);let k=nt.enabled===!0&&nt.isPresenting===!0,H=B!==null&&(j===null||k)&&B.begin(T,j);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(D),D=nt.getCamera()),y.isScene===!0&&y.onBeforeRender(T,y,D,j),S=J.get(y,E.length),S.init(D),S.state.textureUnits=Qt.getTextureUnits(),E.push(S),pt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?lt.setFromArrayCamera(D):$.setFromProjectionMatrix(pt,cn,D.reversedDepth),Et=this.localClippingEnabled,st=K.init(this.clippingPlanes,Et),C=ut.get(y,A.length),C.init(),A.push(C),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let Ct=T.xr.getDepthSensingMesh();Ct!==null&&ja(Ct,D,-1/0,T.sortObjects)}ja(y,D,0,T.sortObjects),C.finish(),F!==null&&F.updateLights(S.state.lightsArray),T.sortObjects===!0&&C.sort(It,ge),te=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,te&&bt.addToRenderList(C,y),this.info.autoReset===!0&&this.info.reset(),st===!0&&K.beginShadows();let Q=S.state.shadowsArray;if(ht.render(Q,y,D),st===!0&&K.endShadows(),(H&&B.hasRenderPass())===!1){let Ct=C.opaque,dt=C.transmissive;if(S.setupLights(),D.isArrayCamera){let Mt=D.cameras;if(dt.length>0)for(let Dt=0,Ht=Mt.length;Dt<Ht;Dt++){let ee=Mt[Dt];kl(Ct,dt,y,ee)}te&&bt.render(y);for(let Dt=0,Ht=Mt.length;Dt<Ht;Dt++){let ee=Mt[Dt];Gl(C,y,ee,ee.viewport)}}else dt.length>0&&kl(Ct,dt,y,D),te&&bt.render(y),Gl(C,y,D)}j!==null&&N===0&&(Qt.updateMultisampleRenderTarget(j),Qt.updateRenderTargetMipmap(j)),H&&B.end(T),y.isScene===!0&&y.onAfterRender(T,y,D),gt.resetDefaultState(),V=-1,Z=null,E.pop(),E.length>0?(S=E[E.length-1],Qt.setTextureUnits(S.state.textureUnits),st===!0&&K.setGlobalState(T.clippingPlanes,S.state.camera)):S=null,A.pop(),A.length>0?C=A[A.length-1]:C=null,F!==null&&F.renderEnd()};function ja(y,D,k,H){if(y.visible===!1)return;if(y.layers.test(D.layers)){if(y.isGroup)k=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(D);else if(y.isLight)S.pushLight(y),y.castShadow&&S.pushShadow(y);else if(y.isSprite){let Ct=D.isArrayCamera?lt:$;if(!y.frustumCulled||y.intersectsFrustum(Ct)){H&&Bt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(pt);let dt=tt.update(y),Mt=y.material;Mt.visible&&C.push(y,dt,Mt,k,Bt.z,null,D)}}else if(y.isMesh||y.isLine||y.isPoints){let Ct=D.isArrayCamera?lt:$;if(!y.frustumCulled||y.intersectsFrustum(Ct)){let dt=tt.update(y),Mt=y.material;if(H&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Bt.copy(y.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),Bt.copy(dt.boundingSphere.center)),Bt.applyMatrix4(y.matrixWorld).applyMatrix4(pt)),Array.isArray(Mt)){let Dt=dt.groups;for(let Ht=0,ee=Dt.length;Ht<ee;Ht++){let Tt=Dt[Ht],Zt=Mt[Tt.materialIndex];Zt&&Zt.visible&&C.push(y,dt,Zt,k,Bt.z,Tt,D)}}else Mt.visible&&C.push(y,dt,Mt,k,Bt.z,null,D)}}}let ft=y.children;for(let Ct=0,dt=ft.length;Ct<dt;Ct++)ja(ft[Ct],D,k,H)}function Gl(y,D,k,H){let{opaque:Q,transmissive:ft,transparent:Ct}=y;S.setupLightsView(k),st===!0&&K.setGlobalState(T.clippingPlanes,k),H&&at.viewport(ot.copy(H)),Q.length>0&&Er(Q,D,k),ft.length>0&&Er(ft,D,k),Ct.length>0&&Er(Ct,D,k),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function kl(y,D,k,H){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[H.id]===void 0){let Tt=qt.has("EXT_color_buffer_half_float")||qt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[H.id]=new sn(1,1,{generateMipmaps:!0,type:Tt?xn:Ze,minFilter:Ci,samples:Math.max(4,le.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ne.workingColorSpace})}let ft=S.state.transmissionRenderTarget[H.id],Ct=H.viewport||ot;ft.setSize(Ct.z*T.transmissionResolutionScale,Ct.w*T.transmissionResolutionScale);let dt=T.getRenderTarget(),Mt=T.getActiveCubeFace(),Dt=T.getActiveMipmapLevel();T.setRenderTarget(ft),T.getClearColor(W),mt=T.getClearAlpha(),mt<1&&T.setClearColor(16777215,.5),T.clear(),te&&bt.render(k);let Ht=T.toneMapping;T.toneMapping=In;let ee=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),S.setupLightsView(H),st===!0&&K.setGlobalState(T.clippingPlanes,H),Er(y,k,H),Qt.updateMultisampleRenderTarget(ft),Qt.updateRenderTargetMipmap(ft),qt.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let Zt=0,ye=D.length;Zt<ye;Zt++){let de=D[Zt],{object:he,geometry:Ie,material:_t,group:He}=de;if(_t.side===qe&&he.layers.test(H.layers)){let oe=_t.side;_t.side=Ye,_t.needsUpdate=!0,Xl(he,k,H,Ie,_t,He),_t.side=oe,_t.needsUpdate=!0,Tt=!0}}Tt===!0&&(Qt.updateMultisampleRenderTarget(ft),Qt.updateRenderTargetMipmap(ft))}T.setRenderTarget(dt,Mt,Dt),T.setClearColor(W,mt),ee!==void 0&&(H.viewport=ee),T.toneMapping=Ht}function Er(y,D,k){let H=D.isScene===!0?D.overrideMaterial:null;for(let Q=0,ft=y.length;Q<ft;Q++){let Ct=y[Q],{object:dt,geometry:Mt,group:Dt}=Ct,Ht=Ct.material;Ht.allowOverride===!0&&H!==null&&(Ht=H),dt.layers.test(k.layers)&&Xl(dt,D,k,Mt,Ht,Dt)}}function Xl(y,D,k,H,Q,ft){F!==null&&Q.isNodeMaterial&&F.setObject(y,Q),y.onBeforeRender(T,D,k,H,Q,ft),y.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),Q.onBeforeRender(T,D,k,H,y,ft),Q.transparent===!0&&Q.side===qe&&Q.forceSinglePass===!1?(Q.side=Ye,Q.needsUpdate=!0,T.renderBufferDirect(k,D,H,Q,y,ft),Q.side=ci,Q.needsUpdate=!0,T.renderBufferDirect(k,D,H,Q,y,ft),Q.side=qe):T.renderBufferDirect(k,D,H,Q,y,ft),y.onAfterRender(T,D,k,H,Q,ft)}function Vl(y){let D=0;for(let k of y)k.texture!==null&&D++;return D}function vs(y,D,k){D.isScene!==!0&&(D=Kt);let H=Ut.get(y),Q=S.state.lights,ft=S.state.shadowsArray,Ct=Q.state.version,dt=q.getParameters(y,Q.state,ft,D,k,S.state.lightProbeGridArray),Mt=q.getProgramCacheKey(dt),Dt=H.programs;H.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?D.environment:null,H.fog=D.fog;let Ht=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;H.envMap=_.get(y.envMap||H.environment,Ht),H.envMapRotation=H.environment!==null&&y.envMap===null?D.environmentRotation:y.envMapRotation,Dt===void 0&&(y.addEventListener("dispose",Wt),Dt=new Map,H.programs=Dt,H.programVariants=new Map);let ee=Dt.get(Mt);if(ee!==void 0){if(H.currentProgram===ee&&H.lightsStateVersion===Ct)return Wl(y,dt),ee}else dt.uniforms=q.getUniforms(y),F!==null&&y.isNodeMaterial&&F.build(y,k,dt),y.onBeforeCompile(dt,T),ee=q.acquireProgram(dt,Mt),Dt.set(Mt,ee),H.uniforms=dt.uniforms;let Tt=H.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Tt.clippingPlanes=K.uniform),Wl(y,dt),H.needsLights=Tf(y),H.lightsStateVersion=Ct,H.needsLights&&(Tt.ambientLightColor.value=Q.state.ambient,Tt.sunLights.value=Q.state.sun,Tt.sunLightShadows.value=Q.state.sunShadow,Tt.directionalLights.value=Q.state.directional,Tt.directionalLightShadows.value=Q.state.directionalShadow,Tt.spotLights.value=Q.state.spot,Tt.spotLightShadows.value=Q.state.spotShadow,Tt.rectAreaLights.value=Q.state.rectArea,Tt.ltc_1.value=Q.state.rectAreaLTC1,Tt.ltc_2.value=Q.state.rectAreaLTC2,Tt.pointLights.value=Q.state.point,Tt.pointLightShadows.value=Q.state.pointShadow,Tt.hemisphereLights.value=Q.state.hemi,Tt.sunShadowMatrix.value=Q.state.sunShadowMatrix,Tt.sunShadowCascade.value=Q.state.sunShadowCascade,Tt.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Tt.spotLightMatrix.value=Q.state.spotLightMatrix,Tt.spotLightMap.value=Q.state.spotLightMap,Tt.pointShadowMatrix.value=Q.state.pointShadowMatrix),H.numLightProbeGrids=Vl(S.state.lightProbeGridArray),H.currentProgram=ee,H.uniformsList=null,ee}function bf(y,D,k,H,Q){let ft=Ut.get(y),Ct=ft.currentProgram.id+","+H+","+Q,dt=ft.programVariants.get(Ct);return dt===void 0?(dt=vs(y,D,k),ft.programVariants.set(Ct,dt)):(ft.currentProgram=dt,ft.uniformsList=null,ft.outputColorSpace=H,ft.toneMapping=Q),dt}function Yl(y){if(y.uniformsList===null){let D=y.currentProgram.getUniforms();y.uniformsList=fs.seqWithValue(D.seq,y.uniforms)}return y.uniformsList}function Wl(y,D){let k=Ut.get(y);k.outputColorSpace=D.outputColorSpace,k.batching=D.batching,k.batchingColor=D.batchingColor,k.instancing=D.instancing,k.instancingColor=D.instancingColor,k.instancingMorph=D.instancingMorph,k.skinning=D.skinning,k.morphTargets=D.morphTargets,k.morphNormals=D.morphNormals,k.morphColors=D.morphColors,k.morphTargetsCount=D.morphTargetsCount,k.numClippingPlanes=D.numClippingPlanes,k.numIntersection=D.numClipIntersection,k.vertexAlphas=D.vertexAlphas,k.vertexTangents=D.vertexTangents,k.toneMapping=D.toneMapping}function Cf(y,D,k,H,Q){D.isScene!==!0&&(D=Kt),Qt.resetTextureUnits();let ft=D.fog,Ct=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?D.environment:null,dt=j===null?T.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ne.workingColorSpace,Mt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Dt=_.get(H.envMap||Ct,Mt),Ht=H.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,ee=!!k.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Tt=!!k.morphAttributes.position,Zt=!!k.morphAttributes.normal,ye=!!k.morphAttributes.color,de=In;H.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(de=T.toneMapping);let he=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Ie=he!==void 0?he.length:0,_t=Ut.get(H),He=S.state.lights;if(st===!0&&(Et===!0||y!==Z)){let me=y===Z&&H.id===V;K.setState(H,y,me)}let oe=!1,fi=!1;H.version===_t.__version?_t.needsLights&&_t.lightsStateVersion!==He.state.version||Q.isBatchedMesh&&_t.batching===!1||!Q.isBatchedMesh&&_t.batching===!0||Q.isBatchedMesh&&_t.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&_t.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&_t.instancing===!1||!Q.isInstancedMesh&&_t.instancing===!0||Q.isSkinnedMesh&&_t.skinning===!1||!Q.isSkinnedMesh&&_t.skinning===!0||Q.isInstancedMesh&&_t.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&_t.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&_t.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&_t.instancingMorph===!1&&Q.morphTexture!==null||_t.envMap!==Dt||H.fog===!0&&_t.fog!==ft||_t.numClippingPlanes!==void 0&&(_t.numClippingPlanes!==K.numPlanes||_t.numIntersection!==K.numIntersection)||_t.vertexAlphas!==Ht||_t.vertexTangents!==ee||_t.morphTargets!==Tt||_t.morphNormals!==Zt||_t.morphColors!==ye||_t.morphTargetsCount!==Ie||_t.numLightProbeGrids!==Vl(S.state.lightProbeGridArray)?oe=!0:(_t.outputColorSpace!==dt||_t.toneMapping!==de)&&(fi=!0):(oe=!0,_t.__version=H.version);let Le=_t.currentProgram;(oe===!0||fi===!0)&&(Le=fi===!0?bf(H,D,Q,dt,de):vs(H,D,Q),F&&H.isNodeMaterial&&F.onUpdateProgram(H,Le,_t));let Sr=!1,Kn=!1,di=!1,se=Le.getUniforms(),Be=_t.uniforms;if(at.useProgram(Le.program)&&(Sr=!0,Kn=!0,di=!0),H.id!==V&&(V=H.id,Kn=!0),Sr||Z!==y){at.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),se.setValue(I,"projectionMatrix",y.projectionMatrix),se.setValue(I,"viewMatrix",y.matrixWorldInverse);let _e=se.map.cameraPosition;_e!==void 0&&_e.setValue(I,Xt.setFromMatrixPosition(y.matrixWorld)),le.logarithmicDepthBuffer&&se.setValue(I,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&se.setValue(I,"isOrthographic",y.isOrthographicCamera===!0),Z!==y&&(Z=y,Kn=!0,di=!0)}if(_t.needsLights&&(He.state.sunShadowMap.length>0&&se.setValue(I,"sunShadowMap",He.state.sunShadowMap,Qt),He.state.directionalShadowMap.length>0&&se.setValue(I,"directionalShadowMap",He.state.directionalShadowMap,Qt),He.state.spotShadowMap.length>0&&se.setValue(I,"spotShadowMap",He.state.spotShadowMap,Qt),He.state.pointShadowMap.length>0&&se.setValue(I,"pointShadowMap",He.state.pointShadowMap,Qt)),Q.isSkinnedMesh){se.setOptional(I,Q,"bindMatrix"),se.setOptional(I,Q,"bindMatrixInverse");let me=Q.skeleton;me&&(me.boneTexture===null&&me.computeBoneTexture(),se.setValue(I,"boneTexture",me.boneTexture,Qt))}Q.isBatchedMesh&&(se.setOptional(I,Q,"batchingTexture"),se.setValue(I,"batchingTexture",Q._matricesTexture,Qt),se.setOptional(I,Q,"batchingIdTexture"),se.setValue(I,"batchingIdTexture",Q._indirectTexture,Qt),se.setOptional(I,Q,"batchingColorTexture"),Q._colorsTexture!==null&&se.setValue(I,"batchingColorTexture",Q._colorsTexture,Qt));let dn=k.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&P.update(Q,k,Le),(Kn||_t.receiveShadow!==Q.receiveShadow)&&(_t.receiveShadow=Q.receiveShadow,se.setValue(I,"receiveShadow",Q.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&D.environment!==null&&(Be.envMapIntensity.value=D.environmentIntensity),Be.dfgLUT!==void 0&&(Be.dfgLUT.value=F0()),Kn){if(se.setValue(I,"toneMappingExposure",T.toneMappingExposure),_t.needsLights&&_f(Be,di),ft&&H.fog===!0&&ct.refreshFogUniforms(Be,ft),ct.refreshMaterialUniforms(Be,H,At,Rt,S.state.transmissionRenderTarget[y.id]),_t.needsLights&&_t.numLightProbeGrids>0){let me=x,_e=0;for(let Mn of S.state.lightProbeGridArray)Mn.texture!==null&&(me.textures[_e]=Mn.texture,me.min[_e]=Mn.boundingBox.min,me.max[_e]=Mn.boundingBox.max,me.resolution[_e]=Mn.resolution,me.intensity[_e]=Mn.intensity,_e++);for(let Mn in me)me[Mn].length=_e;Be.probesSH.value=me.textures,Be.probesMin.value=me.min,Be.probesMax.value=me.max,Be.probesResolution.value=me.resolution,Be.probesIntensity.value=me.intensity}fs.upload(I,Yl(_t),Be,Qt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(fs.upload(I,Yl(_t),Be,Qt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&se.setValue(I,"center",Q.center),se.setValue(I,"modelViewMatrix",Q.modelViewMatrix),se.setValue(I,"normalMatrix",Q.normalMatrix),se.setValue(I,"modelMatrix",Q.matrixWorld),H.uniformsGroups!==void 0){let me=H.uniformsGroups;for(let _e=0,Mn=me.length;_e<Mn;_e++){let jl=me[_e];vt.update(jl,Le),vt.bind(jl,Le)}}return Le}function _f(y,D){y.ambientLightColor.needsUpdate=D,y.sunLights.needsUpdate=D,y.sunLightShadows.needsUpdate=D,y.directionalLights.needsUpdate=D,y.directionalLightShadows.needsUpdate=D,y.pointLights.needsUpdate=D,y.pointLightShadows.needsUpdate=D,y.spotLights.needsUpdate=D,y.spotLightShadows.needsUpdate=D,y.rectAreaLights.needsUpdate=D,y.hemisphereLights.needsUpdate=D}function Tf(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(y,D,k){let H=Ut.get(y);H.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ut.get(y.texture).__webglTexture=D,Ut.get(y.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:k,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,D){let k=Ut.get(y);k.__webglFramebuffer=D,k.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(y,D=0,k=0){j=y,X=D,N=k;let H=null,Q=!1,ft=!1;if(y){let dt=Ut.get(y);if(dt.__useDefaultFramebuffer!==void 0){at.bindFramebuffer(I.FRAMEBUFFER,dt.__webglFramebuffer),ot.copy(y.viewport),yt.copy(y.scissor),kt=y.scissorTest,at.viewport(ot),at.scissor(yt),at.setScissorTest(kt),V=-1;return}else if(dt.__webglFramebuffer===void 0)Qt.setupRenderTarget(y);else if(dt.__hasExternalTextures)Qt.rebindTextures(y,Ut.get(y.texture).__webglTexture,Ut.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Ht=y.depthTexture;if(dt.__boundDepthTexture!==Ht){if(Ht!==null&&Ut.has(Ht)&&(y.width!==Ht.image.width||y.height!==Ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qt.setupDepthRenderbuffer(y)}}let Mt=y.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(ft=!0);let Dt=Ut.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Dt[D])?H=Dt[D][k]:H=Dt[D],Q=!0):y.samples>0&&Qt.useMultisampledRTT(y)===!1?H=Ut.get(y).__webglMultisampledFramebuffer:Array.isArray(Dt)?H=Dt[k]:H=Dt,ot.copy(y.viewport),yt.copy(y.scissor),kt=y.scissorTest}else ot.copy(Lt).multiplyScalar(At).round(),yt.copy(jt).multiplyScalar(At).round(),kt=ie;if(k!==0&&(H=L),at.bindFramebuffer(I.FRAMEBUFFER,H)&&at.drawBuffers(y,H),at.viewport(ot),at.scissor(yt),at.setScissorTest(kt),Q){let dt=Ut.get(y.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+D,dt.__webglTexture,k)}else if(ft){let dt=D;for(let Mt=0;Mt<y.textures.length;Mt++){let Dt=Ut.get(y.textures[Mt]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Mt,Dt.__webglTexture,k,dt)}}else if(y!==null&&k!==0){let dt=Ut.get(y.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,dt.__webglTexture,k)}V=-1};function Jl(y){let D=Ut.get(y);return(D.__readFormat!==y.format||D.__readType!==y.type)&&(D.__readFormat=y.format,D.__readType=y.type,D.__formatReadable=le.textureFormatReadable(y.format),D.__typeReadable=le.textureTypeReadable(y.type)),D}this.readRenderTargetPixels=function(y,D,k,H,Q,ft,Ct,dt=0){if(!(y&&y.isWebGLRenderTarget)){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=Ut.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ct!==void 0&&(Mt=Mt[Ct]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt){let Dt=at.getBoundFramebuffer(I.READ_FRAMEBUFFER);at.bindFramebuffer(I.READ_FRAMEBUFFER,Mt);try{let Ht=y.textures[dt],ee=Ht.format,Tt=Ht.type;y.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+dt);let Zt=Jl(Ht);if(Zt.__formatReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Zt.__typeReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=y.width-H&&k>=0&&k<=y.height-Q&&I.readPixels(D,k,H,Q,it.convert(ee),it.convert(Tt),ft)}finally{at.bindFramebuffer(I.READ_FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(y,D,k,H,Q,ft,Ct,dt=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=Ut.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ct!==void 0&&(Mt=Mt[Ct]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt)if(D>=0&&D<=y.width-H&&k>=0&&k<=y.height-Q){let Dt=at.getBoundFramebuffer(I.READ_FRAMEBUFFER);at.bindFramebuffer(I.READ_FRAMEBUFFER,Mt);let Ht=y.textures[dt],ee=Ht.format,Tt=Ht.type;y.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+dt);let Zt=Jl(Ht);if(Zt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Zt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ye=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,ye),I.bufferData(I.PIXEL_PACK_BUFFER,ft.byteLength,I.STREAM_READ),I.readPixels(D,k,H,Q,it.convert(ee),it.convert(Tt),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),at.bindFramebuffer(I.READ_FRAMEBUFFER,Dt);let de=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await uu(I,de,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,ye),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ft),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(ye),I.deleteSync(de),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,D=null,k=0){let H=Math.pow(2,-k),Q=Math.floor(y.image.width*H),ft=Math.floor(y.image.height*H),Ct=D!==null?D.x:0,dt=D!==null?D.y:0;Qt.setTexture2D(y,0),at.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,k,0,0,Ct,dt,Q,ft),at.unbindTexture()},this.copyTextureToTexture=function(y,D,k=null,H=null,Q=0,ft=0){let Ct,dt,Mt,Dt,Ht,ee,Tt,Zt,ye,de=y.isCompressedTexture?y.mipmaps[ft]:y.image;if(k!==null)Ct=k.max.x-k.min.x,dt=k.max.y-k.min.y,Mt=k.isBox3?k.max.z-k.min.z:1,Dt=k.min.x,Ht=k.min.y,ee=k.isBox3?k.min.z:0;else{let se=Math.pow(2,-Q);Ct=Math.floor(y.width*se),dt=Math.floor(y.height*se),y.isDataArrayTexture?Mt=de.depth:y.isData3DTexture?Mt=Math.floor(de.depth*se):Mt=1,Dt=0,Ht=0,ee=0}H!==null?(Tt=H.x,Zt=H.y,ye=H.z):(Tt=0,Zt=0,ye=0);let he=it.convert(D.format),Ie=it.convert(D.type),_t;D.isData3DTexture?(Qt.setTexture3D(D,0),_t=I.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Qt.setTexture2DArray(D,0),_t=I.TEXTURE_2D_ARRAY):(Qt.setTexture2D(D,0),_t=I.TEXTURE_2D),at.activeTexture(I.TEXTURE0),at.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,D.flipY),at.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),at.pixelStorei(I.UNPACK_ALIGNMENT,D.unpackAlignment);let He=at.getParameter(I.UNPACK_ROW_LENGTH),oe=at.getParameter(I.UNPACK_IMAGE_HEIGHT),fi=at.getParameter(I.UNPACK_SKIP_PIXELS),Le=at.getParameter(I.UNPACK_SKIP_ROWS),Sr=at.getParameter(I.UNPACK_SKIP_IMAGES);at.pixelStorei(I.UNPACK_ROW_LENGTH,de.width),at.pixelStorei(I.UNPACK_IMAGE_HEIGHT,de.height),at.pixelStorei(I.UNPACK_SKIP_PIXELS,Dt),at.pixelStorei(I.UNPACK_SKIP_ROWS,Ht),at.pixelStorei(I.UNPACK_SKIP_IMAGES,ee);let Kn=y.isDataArrayTexture||y.isData3DTexture,di=D.isDataArrayTexture||D.isData3DTexture;if(y.isDepthTexture){let se=Ut.get(y),Be=Ut.get(D),dn=Ut.get(se.__renderTarget),me=Ut.get(Be.__renderTarget);at.bindFramebuffer(I.READ_FRAMEBUFFER,dn.__webglFramebuffer),at.bindFramebuffer(I.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let _e=0;_e<Mt;_e++)Kn&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ut.get(y).__webglTexture,Q,ee+_e),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ut.get(D).__webglTexture,ft,ye+_e)),I.blitFramebuffer(Dt,Ht,Dt+Ct,Ht+dt,Tt,Zt,Tt+Ct,Zt+dt,I.DEPTH_BUFFER_BIT,I.NEAREST);at.bindFramebuffer(I.READ_FRAMEBUFFER,null),at.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(Q!==0||y.isRenderTargetTexture||Ut.has(y)){let se=Ut.get(y),Be=Ut.get(D);at.bindFramebuffer(I.READ_FRAMEBUFFER,O),at.bindFramebuffer(I.DRAW_FRAMEBUFFER,G);for(let dn=0;dn<Mt;dn++)Kn?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,se.__webglTexture,Q,ee+dn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,se.__webglTexture,Q),di?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Be.__webglTexture,ft,ye+dn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Be.__webglTexture,ft),Q!==0?I.blitFramebuffer(Dt,Ht,Dt+Ct,Ht+dt,Tt,Zt,Tt+Ct,Zt+dt,I.COLOR_BUFFER_BIT,I.NEAREST):di?I.copyTexSubImage3D(_t,ft,Tt,Zt,ye+dn,Dt,Ht,Ct,dt):I.copyTexSubImage2D(_t,ft,Tt,Zt,Dt,Ht,Ct,dt);at.bindFramebuffer(I.READ_FRAMEBUFFER,null),at.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else di?y.isDataTexture||y.isData3DTexture?I.texSubImage3D(_t,ft,Tt,Zt,ye,Ct,dt,Mt,he,Ie,de.data):D.isCompressedArrayTexture?I.compressedTexSubImage3D(_t,ft,Tt,Zt,ye,de.width,de.height,Mt,he,de.data):I.texSubImage3D(_t,ft,Tt,Zt,ye,Ct,dt,Mt,he,Ie,de):y.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ft,Tt,Zt,Ct,dt,he,Ie,de.data):y.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ft,Tt,Zt,de.width,de.height,he,de.data):I.texSubImage2D(I.TEXTURE_2D,ft,Tt,Zt,Ct,dt,he,Ie,de);at.pixelStorei(I.UNPACK_ROW_LENGTH,He),at.pixelStorei(I.UNPACK_IMAGE_HEIGHT,oe),at.pixelStorei(I.UNPACK_SKIP_PIXELS,fi),at.pixelStorei(I.UNPACK_SKIP_ROWS,Le),at.pixelStorei(I.UNPACK_SKIP_IMAGES,Sr),ft===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&I.generateMipmap(_t),at.unbindTexture()},this.initRenderTarget=function(y){Ut.get(y).__webglFramebuffer===void 0&&Qt.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Qt.setTextureCube(y,0):y.isData3DTexture?Qt.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Qt.setTexture2DArray(y,0):Qt.setTexture2D(y,0),at.unbindTexture()},this.resetState=function(){X=0,N=0,j=null,at.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}};var ef=[Math.PI/2*8,26,Math.PI/2*18],Sl={bike:{L:2,W:.75,v:12,a:2.8,side:.45,share:.46},rickshaw:{L:2.7,W:1.3,v:9,a:1.5,side:.12,share:.17},car:{L:4.1,W:1.65,v:12,a:2.1,side:0,share:.22},pickup:{L:3.8,W:1.5,v:10,a:1.6,side:0,share:.07},bus:{L:7.4,W:2.3,v:9.5,a:1.1,side:0,share:.05},truck:{L:7.8,W:2.4,v:8.5,a:.9,side:0,share:.03}},mr=Object.keys(Sl),Ua=[[0],[1],[2],[3]],N0=2,O0=1.5,$u=4,z0=6;function Ar(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var H0=[1,0,-1,0],Q0=[0,1,0,-1],G0=i=>70+ef[i]+70,k0=(i,t)=>(i+3+t*3)%4;function tf(i,t,e,n,s){let r,o,a,c,l=e-70,h=ef[t];if(l<=0)r=-5+n,o=-13+l,a=0,c=1;else if(t===1)r=-5+n,o=-13+l,a=0,c=1;else if(t===0)if(l<h){let d=l/8,m=8+n;a=-Math.sin(d),c=Math.cos(d),r=-13+m*c,o=-13-m*a}else r=-13-(l-h),o=-5+n,a=-1,c=0;else if(l<h){let d=l/18,m=18-n;a=Math.sin(d),c=Math.cos(d),r=13-m*c,o=-13+m*a}else r=13+(l-h),o=5-n,a=1,c=0;let f=H0[i],u=Q0[i];return s.x=r*f-o*u,s.y=r*u+o*f,s.hx=a*f-c*u,s.hy=a*u+c*f,s}var Fa=class{constructor(t,e=1){this.r=Ar(t),this.level=e,this.t=0,this.rate=[0,0,0,0],this.until=0,this.burst=[0,0,0,0],this.id=0,this.auto=!0}shift(){let t=this.r,e=[0,0,0,0].map(()=>.25+t()**1.5*2),n=e[0]+e[1]+e[2]+e[3],s=(.75+.5*t())*this.level;this.rate=e.map(r=>r/n*s),this.until=this.t+60+t()*150,this.auto&&t()<.3&&this.crowd(Math.floor(t()*4),15+Math.floor(t()*25))}crowd(t,e){this.burst[t]+=e}step(t){this.t>=this.until&&this.shift(),this.t+=t;let e=this.r,n=[];for(let s=0;s<4;s++)e()<this.rate[s]*t&&n.push(this.make(s,!1)),this.burst[s]>0&&e()<1.6*t&&(this.burst[s]--,n.push(this.make(s,!0)));return n}make(t,e){let n=this.r,s=n(),r=0;if(e)r=s<.7?0:s<.88?1:2;else for(;r<mr.length-1&&(s-=Sl[mr[r]].share)>0;)r++;let o=n();return{id:this.id++,arm:t,kind:r,turn:o<.25?0:o<.75?1:2,tint:n(),taste:n(),pace:.9+.2*n()}}},Pi={},El={},Bi=(i,t,e)=>i<t?t:i>e?e:i,X0=[0,.4,-.4,.9,-.9,1.6,-1.6,2.6,-2.6,4,-4],Na=class{constructor(){this.t=0,this.cars=[],this.wait=[[],[],[],[]],this.phase=0,this.next=0,this.stage="green",this.clock=0,this.lost=0,this.passed=0,this.arrived=0,this.tripLost=0,this.worst=0,this.squeezed=0,this.tick=0}arrive(t){for(let e of t)this.arrived++,this.wait[e.arm].push({...e,born:this.t})}ask(t){this.stage==="green"&&t!==this.phase&&this.clock>=$u&&(this.next=t,this.stage="yellow",this.clock=0)}get ready(){return this.stage==="green"&&this.clock>=$u}light(t){return!Ua[this.phase].includes(t)||this.stage==="red"?"r":this.stage==="green"||Ua[this.next].includes(t)?"g":"y"}signals(t){if(this.clock+=t,this.stage==="yellow"&&this.clock>=N0?(this.stage="red",this.clock=0):this.stage==="red"&&this.clock>=(this.busy()?z0:O0)&&(this.stage="green",this.phase=this.next,this.clock=0),this.lamp=[0,1,2,3].map(e=>this.light(e)),this.stage==="red")for(let e of Ua[this.phase])Ua[this.next].includes(e)&&(this.lamp[e]="g")}busy(){for(let t of this.cars)if(t.s>73&&t.s-t.L<t.len-70-7)return!0;return!1}enter(){for(let t=0;t<4;t++){let e=this.wait[t];if(!e.length)continue;let n=e[0],s=Sl[mr[n.kind]],r=4.5-s.W/2-.15,o=null,a=0,c=n.turn===0?[this.side(n,r),-r,-.6*r]:n.turn===2?[this.side(n,r),r,.6*r]:[n.taste-.5,-.9,-.45,0,.45,.9].map(l=>l*r);for(let l of c){let h=40,f=s.v;for(let u of this.cars)if(u.arm===t&&u.s<79&&Math.abs(u.d-l)<(u.W+s.W)/2+.25){let d=u.s-u.L;d<h&&(h=d,f=u.v)}h>a+1&&(a=h,o={d:l,vj:f})}!o||a<1.5||(e.shift(),this.cars.push({...n,L:s.L,W:s.W,s:0,d:o.d,goal:o.d,v:Math.min(s.v,Math.sqrt(o.vj**2+5*Math.max(0,a-1.5))),vd:0,vmax:s.v*n.pace,acc:s.a,side:s.side,len:G0(n.turn),out:k0(n.arm,n.turn),stuck:0,push:0,nose:n.kind===0?2.2*n.taste:n.kind===1?.8*n.taste:0,x:0,y:0,hx:0,hy:1,late:this.t-n.born}),this.sit(this.cars[this.cars.length-1]))}}side(t,e){return t.turn===0?-e*(.55+.45*t.taste):t.turn===2?e*(.55+.45*t.taste):t.d}sit(t){tf(t.arm,t.turn,t.s-t.L/2,t.d,Pi),t.x=Pi.x,t.y=Pi.y;let e=t.v>.3?Bi(t.vd/t.v,-.45,.45):0,n=Math.hypot(1,e);t.hx=(Pi.hx+e*Pi.hy)/n,t.hy=(Pi.hy-e*Pi.hx)/n}same(t,e){if(e.arm===t.arm&&(e.turn===t.turn||t.s<70&&e.s-e.L<70))return e.s;if(e.out===t.out){let n=e.s-e.len;if(n>-75&&t.s-t.len>-75)return n+t.len}return NaN}step(t){this.t+=t,this.tick++,this.signals(t),this.enter();let e=this.cars,n=e.length,s=this.near||(this.near=[]),r=this.nearS||(this.nearS=[]);for(let a=0;a<n;a++){let c=e[a],l=c.s>64&&c.s-c.L<c.len-70,h=0,f=-4.5+c.W/2+.1,u=-f,d=this.cross||(this.cross=[]);d.length=0;for(let x=0;x<n;x++){if(x===a)continue;let C=e[x],S=C.x-c.x,A=C.y-c.y;if(S*S+A*A>900)continue;let E=this.same(c,C);if(E===E){if(E>c.s-c.L-.4)if(E-C.L<c.s+.25){let B=(C.W+c.W)/2+.12;C.d>=c.d?C.d-B<u&&(u=C.d-B):C.d+B>f&&(f=C.d+B)}else s[h]=C,r[h++]=E-C.L-c.s}else l&&d.push(C)}if((this.tick+c.id)%3===0){let x=4.5-c.W/2-.15,C=c.s>70?c.goal:this.side(c,x),S=-1e9,A=c.d;for(let E of X0){let B=Bi(c.d+E,-x,x);if(E&&Math.abs(B-c.d)<.05||B>Math.max(u,c.d)||B<Math.min(f,c.d))continue;let T=25;for(let F=0;F<h;F++)if(Math.abs(s[F].d-B)<(s[F].W+c.W)/2+.18){let L=r[F]+s[F].v*1.5;L<T&&(T=L)}let U=T-.9*Math.abs(E)-1.6*Math.abs(B-C);U>S&&(S=U,A=B)}c.goal=A}let m=Bi((c.goal-c.d)*1.5,-1.6,1.6),M=Math.max(c.side,.3*c.v);m=Bi(m,-M,M);let p=c.d+m*t;f>u?p=c.d+Bi((f+u)/2-c.d,-.5*t,.5*t):p=Bi(p,Math.min(f,c.d+.5*t),Math.max(u,c.d-.5*t)),c.vd=(p-c.d)/t,c.d=p;let g=4,v=.45,b=Math.min(c.vmax*(c.s>66&&c.s-c.L<c.len-70&&c.turn!==1?.62:1),c.v+c.acc*t);for(let x=0;x<h;x++){let C=s[x],S=Math.abs(C.d-c.d),A=(C.W+c.W)/2+.08;if(S<A||Math.abs(C.d-c.goal)<A&&S<A+.35){let E=r[x]-(c.kind?.7:.4),B=E<=0?0:-g*v+Math.sqrt(g*g*v*v+C.v*C.v+2*g*E);B<b&&(b=B)}}if(this.lamp[c.arm]!=="g"){let x=70+c.nose-c.s;if(x>-.3&&(this.lamp[c.arm]==="r"||x>c.v*c.v/7)&&x>c.v*c.v/13-.3){let C=x<=.05?0:-g*.2+Math.sqrt(g*g*.04+2*g*x);C<b&&(b=C)}}d.length&&(b=Math.min(b,this.weave(c,d))),b=Math.max(b,c.v-9*t,0),c.v=b,c.s+=b*t,c.stuck=b<.2&&c.s>73&&c.s-c.L<c.len-70?c.stuck+t:0,c.push>0?c.push-=t:c.stuck>5+3*c.taste&&(c.push=2.5,this.squeezed++),this.sit(c)}let o=0;for(let a of this.wait)o+=a.length;for(let a of e){let c=1-Math.min(1,a.v/a.vmax);a.s<100&&(o+=c,a.late+=c*t)}this.now=o,this.lost+=o*t;for(let a=n-1;a>=0;a--)if(e[a].s-e[a].L>=e[a].len){let c=e[a];this.passed++,this.tripLost+=c.late,c.late>this.worst&&(this.worst=c.late),e.splice(a,1)}}weave(t,e){let n=1.5+t.v*t.v/8+t.v*.5,s=Math.max(t.v,2.5),r=t.stuck>2?0:.25;if(t.push>0)return 1.5;let o=99;for(let c=.4;c<n&&o>c;c+=1.1){tf(t.arm,t.turn,t.s+c,t.d,El);let l=c/s;for(let h of e){if(h.arm===t.arm&&h.s<t.s)continue;let f=(h.W+t.W)/2+r,u=h.L/2-h.W/2,d=El.x-h.x,m=El.y-h.y,M=d*h.hx+m*h.hy,p=d*h.hy-m*h.hx,g=Math.max(0,Math.abs(M)-u);if(g*g+p*p<f*f){if(h.v<1||c<2.6){o=c;break}continue}if(h.v<.5||Math.abs(p)>f||M<0)continue;let v=(M-h.L/2)/h.v,b=(M+h.L/2+1)/h.v;if(l>v-.2&&l<b+.2&&(v<l||v===l&&h.id<t.id)){o=c;break}}}if(o===99)return 99;let a=o-.9;return a<=0?0:-2+Math.sqrt(4+10*a)}},$e=7,Di=4*($e*2+3)+5;function gs(i,t=new Float32Array(Di)){t.fill(0);let e=$e*2+3,n=20*4.5*.6;for(let s of i.cars){let r=s.arm*e,o=s.L*s.W/n;if(s.s<71){let a=Bi(Math.floor((70-s.s+s.L/2)/10),0,$e-1);t[r+a]+=o,s.v<1&&(t[r+$e+a]+=o),s.late/90>t[r+15]&&(t[r+15]=Math.min(2,s.late/90))}else s.s-s.L<s.len-70&&(t[r+16]+=o)}for(let s=0;s<4;s++)t[s*e+14]=Math.min(3,i.wait[s].length/15);return t[4*e+i.phase]=1,t[4*e+4]=Math.min(2,i.clock/20),t}var vr=$e*2+3,Nn=64,gM=(Di+1)*Nn+(Nn+1)*Nn+(Nn+1)*5,bl=class{constructor(t){this.w=t,this.h1=new Float32Array(Nn),this.h2=new Float32Array(Nn),this.q=new Float32Array(4)}run(t){let{w:e,h1:n,h2:s,q:r}=this,o=0;for(let l=0;l<Nn;l++){let h=e[o++];for(let f=0;f<Di;f++)h+=e[o++]*t[f];n[l]=h>0?h:.01*h}for(let l=0;l<Nn;l++){let h=e[o++];for(let f=0;f<Nn;f++)h+=e[o++]*n[f];s[l]=h>0?h:.01*h}let a=0,c=0;for(let l=0;l<5;l++){let h=e[o++];for(let f=0;f<Nn;f++)h+=e[o++]*s[f];l?(r[l-1]=h,c+=h/4):a=h}for(let l=0;l<4;l++)r[l]+=a-c;return r}},V0=1,nf=i=>{let t=e=>e.clock>=i?(e.phase+1)%4:e.phase;return t.every=.1,t},Cl=i=>{let t=new Float32Array(Di);return e=>{gs(e,t);let n=o=>{let a=t[o*vr+14];for(let c=0;c<$e;c++)a+=t[o*vr+c];return a},s=e.phase,r=n(e.phase)+i;for(let o=0;o<4;o++)o!==e.phase&&n(o)>r&&(r=n(o),s=o);return s}},sf=(i,t)=>{let e=new Float32Array(Di),n=Cl(-9);return s=>{gs(s,e);let r=s.phase*vr,o=0;for(let l=0;l<4;l++)o+=e[r+l];if(o>i&&s.clock<t)return s.phase;let a=s.phase,c=0;for(let l=0;l<4;l++)if(l!==s.phase){let h=e[l*vr+14];for(let f=0;f<$e;f++)h+=e[l*vr+f];h>c&&(c=h,a=l)}return a}},rf=i=>{let t=new bl(i),e=new Float32Array(Di),n=s=>{let r=t.run(gs(s,e)),o=0;for(let a=1;a<4;a++)r[a]>r[o]&&(o=a);return o};return n.net=t,n.seen=e,n};function of(i,t){if(!i.ready){i.due=0;return}i.t<(i.due||0)||(i.due=i.t+(t.every||V0)-.05,i.ask(t(i)))}var xr=new R;function ln(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;xr.copy(t),xr[n]=0,xr.normalize();let l=.5*o/(o+a),h=1-xr.angleTo(i)/c;return Math.sign(xr[e])===1?h*l:a/(o+a)+l+l*(1-h)}var Oa=class i extends Ke{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new R,l=new R,h=new R(t,e,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,m=f.length/6,M=new R,p=.5/o;for(let g=0,v=0;g<f.length;g+=3,v+=2)switch(c.fromArray(f,g),l.copy(c),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),f[g+0]=h.x*Math.sign(c.x)+l.x*r,f[g+1]=h.y*Math.sign(c.y)+l.y*r,f[g+2]=h.z*Math.sign(c.z)+l.z*r,u[g+0]=l.x,u[g+1]=l.y,u[g+2]=l.z,Math.floor(g/m)){case 0:M.set(1,0,0),d[v+0]=ln(M,l,"z","y",r,n),d[v+1]=1-ln(M,l,"y","z",r,e);break;case 1:M.set(-1,0,0),d[v+0]=1-ln(M,l,"z","y",r,n),d[v+1]=1-ln(M,l,"y","z",r,e);break;case 2:M.set(0,1,0),d[v+0]=1-ln(M,l,"x","z",r,t),d[v+1]=ln(M,l,"z","x",r,n);break;case 3:M.set(0,-1,0),d[v+0]=1-ln(M,l,"x","z",r,t),d[v+1]=1-ln(M,l,"z","x",r,n);break;case 4:M.set(0,0,1),d[v+0]=1-ln(M,l,"x","y",r,t),d[v+1]=1-ln(M,l,"y","x",r,e);break;case 5:M.set(0,0,-1),d[v+0]=ln(M,l,"x","y",r,t),d[v+1]=1-ln(M,l,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function cf(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Xe;c.morphTargetsRelative=a;let l=0;for(let h=0;h<i.length;++h){let f=i[h],u=0,d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in f.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in f.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(f.morphAttributes[m]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,h),l+=m}}if(e){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let m=0;m<d.count;++m)f.push(d.getX(m)+h);h+=i[u].attributes.position.count}c.setIndex(f)}for(let h in r){let f=af(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let M=0;M<o[h].length;++M)d.push(o[h][M][u]);let m=af(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}}return c}function af(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?We:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Ce(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let f=c/e;for(let u=0,d=h.count;u<d;u++)for(let m=0;m<e;m++){let M=h.getComponent(u,m);a.setComponent(u+f,m,M)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Y0=new Float64Array(1),wM=new Int32Array(Y0.buffer);var za=new Vt,lf=[.995,.005];function Ga(i,t){i=i.index?i.toNonIndexed():i;let e=i.attributes.position.count,n=new Float32Array(e*3),s=new Float32Array(e*2);za.set(t);for(let r=0;r<e;r++)n.set([za.r,za.g,za.b],r*3),s.set(lf,r*2);return i.setAttribute("color",new Ce(n,3)),i.setAttribute("uv",new Ce(s,2)),i}var zt=(i,t,e,n,s,r,o)=>Ga(new Ke(i,t,e).translate(n,s+t/2,r),o),Ri=(i,t,e,n,s,r,o=10,a=i)=>Ga(new ss(a,i,t,o).translate(e,n+t/2,s),r),De=(i,t,e,n)=>Ga(new ss(i,i,t,9).rotateZ(Math.PI/2).translate(e,i,n),"#1d1a1f"),Ha=(i,t,e,n,s)=>Ga(new si(i,1).translate(t,e,n),s),ze=i=>cf(i);function Qa(i,t,e,n,s,r,o,a){let c=new Ke(i,t,e).toNonIndexed(),l=c.attributes.uv,h=l.count,f=new Float32Array(h*3).fill(1);for(let u=0;u<h;u++){let d=Math.floor(u/6),m=d<2?o:d>3?a:null;m?l.setXY(u,m[0]+(m[2]-m[0])*l.getX(u),m[1]+(m[3]-m[1])*l.getY(u)):l.setXY(u,...lf)}return c.setAttribute("color",new Ce(f,3)),c.translate(n,s+t/2,r)}function hf(){let t=document.createElement("canvas");t.width=t.height=1024;let e=t.getContext("2d"),n=Ar(11);e.fillStyle="#fff",e.fillRect(0,0,1024,1024);let s=["#d7263d","#ffc21a","#0b8f6a","#1c6dd0","#ff5d9e","#ff7a1a","#ffffff"],r=(l,h,f,u,d)=>{e.fillStyle=u;for(let m=0;m<8;m++)e.beginPath(),e.ellipse(l+Math.cos(m*Math.PI/4)*f*.62,h+Math.sin(m*Math.PI/4)*f*.62,f*.42,f*.24,m*Math.PI/4,0,7),e.fill();e.fillStyle=d,e.beginPath(),e.arc(l,h,f*.3,0,7),e.fill()},o=(l,h,f)=>{for(let[u,d]of[[1,"#0b8f6a"],[.74,"#ffc21a"],[.5,"#1c6dd0"],[.24,"#1a1130"]])e.fillStyle=d,e.beginPath(),e.ellipse(l,h,f*u,f*u*1.15,0,0,7),e.fill()},a=(l,h,f,u,d,m,M)=>{e.save(),e.beginPath(),e.rect(l,h,f,u),e.clip(),e.fillStyle=d,e.fillRect(l,h,f,u);let p=u*.1;for(let x of[h,h+u-p]){e.fillStyle=m,e.fillRect(l,x,f,p);for(let C=0;C*p<f;C++)e.fillStyle=s[(C*2+1)%7],e.beginPath(),e.arc(l+(C+.5)*p,x+p/2,p*.36,0,7),e.fill()}if(M){let x=Math.max(1,Math.round(f/(u*.5))),C=f/x;for(let S=0;S<x;S++)e.fillStyle="#ffc21a",e.fillRect(l+S*C+C*.06,h+u*.14,C*.88,u*.36),e.fillStyle="#23313f",e.fillRect(l+S*C+C*.13,h+u*.18,C*.74,u*.28)}let g=h+u*(M?.55:.14),v=h+u*.86-g,b=Math.round(f/(v*1.15));for(let x=0;x<b;x++){let C=l+(x+.5)*f/b,S=g+v/2,A=Math.min(v*.5,f/b*.5);e.fillStyle=s[(x*3+2)%7],e.beginPath(),e.moveTo(C-A,S),e.lineTo(C,S-A),e.lineTo(C+A,S),e.lineTo(C,S+A),e.fill(),x%3===1?o(C,S,A*.62):r(C,S,A*.78,s[(x+(n()*3|0))%6],x%2?"#fff":"#ffc21a")}e.restore()};a(0,0,1e3,250,"#d7263d","#0b8f6a",!0),a(0,256,400,250,"#d7263d","#ffc21a",!0),a(0,512,1e3,250,"#0b8f6a","#d7263d",!1),a(420,256,400,250,"#1c6dd0","#ff5d9e",!1),a(0,768,800,150,"#ff5d9e","#ffc21a",!1),e.fillStyle="#fff",e.fillRect(1004,1004,20,20);let c=new wi(t);return c.colorSpace=Re,c.anisotropy=4,c}var wr=(i,t,e,n)=>[i/1024,1-(t+n)/1024,(i+e)/1024,1-t/1024];function uf(){let i={};i.bike={paint:ze([zt(.42,.62,.34,0,.86,-.15,"#fff"),zt(.24,.26,.55,0,.62,.25,"#fff")]),fixed:ze([De(.33,.13,0,.66),De(.33,.13,0,-.66),zt(.18,.24,.95,0,.42,-.05,"#3a3640"),zt(.7,.07,.08,0,1.02,.52,"#8c8790"),zt(.13,.12,.62,.27,1.12,.18,"#a8704a"),zt(.13,.12,.62,-.27,1.12,.18,"#a8704a"),zt(.5,.3,.42,0,.55,-.02,"#e9e1d2"),Ha(.2,0,1.66,-.1,"#241a1e"),zt(.14,.12,.05,0,.8,.76,"#fff2b0")])},i.rickshaw={paint:ze([zt(1.24,.62,1.7,0,.34,-.42,"#fff"),zt(.72,.6,.7,0,.34,.85,"#fff")]),fixed:ze([De(.24,.13,0,1),De(.24,.14,.55,-.8),De(.24,.14,-.55,-.8),zt(1.3,.14,1.75,0,1.66,-.35,"#26222b"),zt(1.26,.8,.14,0,.9,-1.2,"#26222b"),zt(1.28,.12,1.74,0,.86,-.42,"#ffd23c"),zt(.08,.75,.08,.56,.95,.5,"#ffd23c"),zt(.08,.75,.08,-.56,.95,.5,"#ffd23c"),zt(1.04,.5,.05,0,1.12,.62,"#bfe3ea"),zt(.4,.5,.3,0,.95,.05,"#e9e1d2"),Ha(.17,0,1.52,.08,"#3a2a28"),zt(.2,.2,.06,0,.72,1.22,"#fff2b0")])},i.car={paint:ze([zt(1.62,.62,4,0,.3,0,"#fff"),zt(1.4,.1,1.9,0,1.4,-.3,"#fff")]),fixed:ze([zt(1.44,.5,2.25,0,.92,-.3,"#27303d"),De(.3,.2,.7,1.25),De(.3,.2,-.7,1.25),De(.3,.2,.7,-1.25),De(.3,.2,-.7,-1.25),zt(1.4,.16,.06,0,.62,2,"#fff2b0"),zt(1.4,.16,.06,0,.62,-2,"#c22536"),zt(1.66,.14,4.06,0,.26,0,"#2a2730")])},i.pickup={paint:ze([zt(1.46,1.05,1.15,0,.42,1.25,"#fff"),zt(1.46,.45,2.4,0,.5,-.65,"#fff")]),fixed:ze([zt(1.3,.44,.06,0,.98,1.83,"#27303d"),zt(1.5,.36,.6,0,1,1.25,"#27303d"),De(.29,.18,.62,1.2),De(.29,.18,-.62,1.2),De(.29,.18,.62,-1.1),De(.29,.18,-.62,-1.1),zt(1.2,.5,.9,0,.75,-.2,"#e2b04a"),zt(1.1,.42,.8,0,.75,-1.2,"#7a9b45"),zt(.5,.36,.6,.2,1.2,-.4,"#c8713a"),zt(1.2,.14,.05,0,.62,1.84,"#fff2b0")])};let t=wr(0,0,1e3,250),e=wr(0,256,400,250),n=wr(0,512,1e3,250),s=wr(420,256,400,250),r=wr(0,768,800,150);return i.bus={paint:ze([zt(2.05,.1,6.7,0,2.72,0,"#fff"),zt(1.4,.16,.9,0,2.8,-1.8,"#fff")]),fixed:ze([Qa(2.2,2.25,7.2,0,.45,0,t,e),zt(1.96,.8,.06,0,1.55,3.61,"#27303d"),zt(2.3,.16,7.36,0,.42,0,"#d9d4cc"),zt(2.3,.1,7.3,0,2.62,0,"#ffc21a"),zt(1.5,.34,.12,0,2.72,3.4,"#1a6b45"),...[1,-1].flatMap(o=>[De(.42,.26,o,2.3),De(.42,.26,o,-2.2)]),zt(1.9,.2,.06,0,.8,3.64,"#fff2b0"),...[-2.6,-1.3,0,1.3,2.6].flatMap(o=>[Ha(.09,1.1,2.78,o,"#ff5d9e"),Ha(.09,-1.1,2.78,o,"#1c6dd0")])])},i.truck={paint:ze([zt(1.9,.7,3.6,0,2.15,-1.7,"#fff"),zt(1.5,.5,2.6,0,2.8,-1.8,"#fff")]),fixed:ze([Qa(2.35,1.75,5.1,0,.75,-1.3,n,s),Qa(2.2,1.7,1.9,0,.6,2.75,s,s),Qa(2.5,.95,1.7,0,2.55,2.5,r,r),zt(1.9,.62,.06,0,1.45,3.72,"#27303d"),zt(2.4,.22,7.7,0,.5,0,"#2a2730"),...[1,-1].flatMap(o=>[De(.48,.3,o,2.6),De(.48,.3,o,-1.9),De(.48,.3,o,-2.95)]),zt(1.9,.2,.06,0,.8,3.74,"#fff2b0")])},i}var _l={bike:["#e8354a","#1c6dd0","#f4f1ea","#0b8f6a","#ffc21a","#7a4fbf","#27303d","#ff7a1a","#9fd3e6"],rickshaw:["#0f9a62","#1c6dd0","#d7263d","#0f9a62","#118a8a"],car:["#f7f5f0","#f7f5f0","#c9ccd0","#8b9098","#33363f","#b3202f","#2b4a7a","#d8c9a4"],pickup:["#f7f5f0","#7fb7d6","#f7f5f0","#d8c9a4"],bus:["#f7f5f0","#ffc21a","#9fd3e6"],truck:["#c8a56a","#b98a55","#d9c7a0"]};var ve=45,TM=10,Tl={r:"#ff2b3a",y:"#ffb300",g:"#19e07a"},Bl=i=>i*Math.PI/2,Rl=(i={})=>new Ve({vertexColors:!0,...i}),df=[new Ne(new R(1,0,0),ve),new Ne(new R(-1,0,0),ve),new Ne(new R(0,0,1),ve),new Ne(new R(0,0,-1),ve)],Pl;function W0(){if(Pl)return Pl;let i=hf();return Pl={art:i,cars:uf(),body:new Ve({vertexColors:!0,map:i,clippingPlanes:df,clipShadows:!0})}}function J0(i,t,e,n,s,r="Rakkas"){let o=document.createElement("canvas");o.width=512,o.height=Math.round(512*s/n);let a=o.getContext("2d");a.fillStyle=t,a.fillRect(0,0,512,o.height),a.strokeStyle=e,a.lineWidth=12,a.strokeRect(14,14,484,o.height-28),a.fillStyle=e,a.textAlign="center",a.textBaseline="middle";let c=o.height*.66;a.font=`${c}px ${r}`;let l=a.measureText(i).width;l>430&&(c*=430/l,a.font=`${c}px ${r}`),a.fillText(i,256,o.height*.54);let h=new wi(o);return h.colorSpace=Re,h.anisotropy=4,new pe(new Dn(n,s),new Ve({map:h,emissive:"#ffffff",emissiveMap:h,emissiveIntensity:.25}))}function j0(i){let t=new Je,e=[],n=Ar(42+i),s=l=>l[Math.floor(n()*l.length)],r=["#f2dcb8","#e9c39a","#f3b9a0","#bfd8c8","#f0e4cf","#d9b38c","#a9cfd6"],o=["#d7263d","#0b8f6a","#1c6dd0","#ff7a1a","#ff5d9e"],a=(...l)=>e.push(zt(...l));for(let l=0;l<4;l++){let h=l%2?1:-1,f=l<2?1:-1,u=f>0,d=[];for(let p=0;p<2;p++)d.push([19.5+p*12.4,20.5,11.2,9.5]);for(let p=0;p<1;p++)d.push([20.5,33.5+p*11.8,9.5,10.8]);d.forEach(([p,g,v,b],x)=>{let C=h*(p+v/2-3),S=f*(g+b/2-3),A=u?1+(n()<.45):2+Math.floor(n()*3),E=s(r),B=A*3.2;a(v,B,b,C,.3,S,E),a(v+.4,.35,b+.4,C,.3+B,S,"#fff6e2"),a(v-.8,.12,b-.8,C,.66+B,S,"#c9b79b");let T=x<2?[0,-f]:[-h,0],U=x<2?v:b,F=(x<2?b:v)/2,L=(X,N,j,V,Z,ot,yt)=>x<2?a(V,Z,ot,C+X,N,S+T[1]*(F+j),yt):a(ot,Z,V,C+T[0]*(F+j),N,S+X,yt),O=3,G=U/O;for(let X=0;X<O;X++){let N=(X-1)*G;L(N,.35,.03,G*.8,2.1,.1,s(["#5a6b78","#3b3340","#7a8b8f","#3b3340"])),L(N,2.45,.7,G*.94,.14,1.5,s(o));for(let j=1;j<A;j++)L(N,.3+j*3.2+.9,.03,G*.42,1.5,.08,"#3e5663"),(X+j+x)%2&&L(N,.3+j*3.2+.1,.5,G*.8,.85,1,s(["#0b8f6a","#1c6dd0","#fff6e2","#b9654a"]))}if(n()<.75){let X=C+(n()-.5)*v*.5,N=S+(n()-.5)*b*.5;e.push(Ri(.9,1.7,X,1.1+B,N,s(["#1c6dd0","#2b2f3a","#e9e4da"]))),a(1.5,.4,1.5,X,.7+B,N,"#8c7f72")}if(n()<.5){let X=C+(n()-.5)*4,N=S+(n()-.5)*3;for(let j=0;j<4;j++)a(.8,.9,.06,X-1.6+j*1.05,1.5+B,N,s(["#ff5d9e","#fff","#ffc21a","#9fd3e6","#d7263d"]));a(4.6,.05,.05,X,2.4+B,N,"#5a4a40")}});for(let[p,g]of[[14.3,15],[15.2,29],[31,14.6],[15,42]]){let v=h*p,b=f*g,x=.8+n()*.45;e.push(Ri(.24,2.4*x,v,.3,b,"#7a5538",6));for(let C=0;C<4;C++){let S=new si((1.35+n()*.5)*x,0);S.translate(v+(n()-.5)*1.9*x,.3+(3+n()*1.3)*x,b+(n()-.5)*1.9*x),e.push(ff(S,s(["#4d9a4c","#3c8746","#6cae4f"])))}}if(l===0||l===3){let p=h*24.5,g=f*14.4;a(3.2,.12,1.9,p,2.6,g,"#d7263d");for(let v of[-1.4,1.4])a(.1,2.3,.1,p+v,.3,g,"#5a4a40");a(2.4,.95,.8,p,.3,g,"#0b8f6a"),e.push(Ri(.28,.45,p-.6,1.25,g,"#c9ccd0"),Ri(.2,.3,p+.5,1.25,g,"#b98a55"));for(let v of[-3,-4.4,3.2])a(1,.4,.5,p+v,.3,g,"#b98a55")}let m=h*35.5,M=f*35.5;if(l===0){a(16,.06,16,m,.3,M,"#8fae58"),a(2.2,.05,10.5,m,.36,M,"#d9b98a");for(let p of[-4.6,4.6])for(let g of[-.25,0,.25])a(.1,.85,.1,m+g,.4,M+p,"#fff6e2");for(let[p,g,v]of[[.6,-4,"#ff7a1a"],[-.5,5.4,"#1c6dd0"],[-.7,8,"#1c6dd0"],[5,2,"#fff6e2"],[-5.5,-3,"#ff5d9e"],[6,-6,"#ffc21a"],[-6,6,"#0b8f6a"],[.8,4,"#ff7a1a"]])a(.5,1.2,.35,m+p,.36,M+g,v),a(.28,.3,.28,m+p,1.58,M+g,"#4a3228");a(.12,.9,.12,m+1.05,.5,M-4,"#b98a55")}else if(l===1)for(let p=0;p<3;p++)for(let g=0;g<3;g++){let v=m-5+p*5,b=M-5+g*5;a(3.4,.7,2,v,.3,b,"#8a6242");for(let x=0;x<6;x++)a(.95,.35,.8,v-1.05+x%3*1.05,1,b-.45+(x>2?.9:0),s(["#d7263d","#ff7a1a","#6cae4f","#ffc21a","#7a4fbf"]));if((p+g)%2){a(3.8,.1,2.6,v,2.7,b,s(o));for(let x of[-1.7,1.7])a(.1,2.4,.1,v+x,.3,b-1,"#5a4a40")}}else if(l===2){a(17,.06,17,m,.3,M,"#7fa854");for(let p=0;p<9;p++){let g=m-6+p%3*6+n(),v=M-6+Math.floor(p/3)*6+n(),b=.8+n()*.5;e.push(Ri(.24,2.4*b,g,.3,v,"#7a5538",6));let x=new si(1.9*b,0);x.translate(g,3.6*b,v),e.push(ff(x,s(["#4d9a4c","#3c8746","#6cae4f"])))}}else for(let p=0;p<5;p++)for(let g=0;g<3;g++)if(n()<.85){let v=m-6.4+p*3,b=M-5+g*5,x=s(_l.rickshaw);a(1.3,1,2.3,v,.5,b,x),a(1.3,.14,1.8,v,1.95,b-.2,"#26222b"),a(1.32,.12,2.3,v,1.1,b,"#ffd23c"),a(1.2,.8,.12,v,1.2,b-1,"#26222b")}for(let p=0;p<9;p++){let g=13.5+n()*29,v=12.1+n()*1.6,[b,x]=p%2?[h*g,f*v]:[h*v,f*g];a(.42,1.15,.3,b,.3,x,s(["#f4f1ea","#9fc3a9","#ff5d9e","#1c6dd0","#ffc21a","#8a6b4f"])),a(.26,.28,.26,b,1.46,x,"#4a3228")}}let c=new pe(ze(e),Rl());return c.castShadow=c.receiveShadow=!0,t.add(c),t}function ff(i,t){i=i.index?i.toNonIndexed():i;let e=new Vt(t),n=i.attributes.position.count,s=new Float32Array(n*3),r=new Float32Array(n*2);for(let o=0;o<n;o++)s.set([e.r,e.g,e.b],o*3);return i.setAttribute("color",new Ce(s,3)),i.setAttribute("uv",new Ce(r,2)),i}function K0(){let i=new Je,t=(c,l,h,f={})=>{let u=new pe(new Ks(c,10),new Ve({color:h,...f}));return u.rotation.x=-Math.PI/2,u.position.y=l,u.receiveShadow=!0,i.add(u),u},e=new pe(new Ke(ve*2,5,ve*2),[0,1,2,3,4,5].map(c=>new Ve({color:c===2?"#6b6470":"#a4563a"})));e.position.y=-2.5,e.receiveShadow=!0,i.add(e);let n=new pe(new Ke(ve*2+.02,.8,ve*2+.02),new Ve({color:"#4c3a44"}));n.position.y=-.41,i.add(n);let s=5+4.5+.4,r=5.5;for(let[c,l]of[[1,1],[1,-1],[-1,1],[-1,-1]]){let h=new Mi;h.moveTo(c*s,l*ve),h.lineTo(c*s,l*(s+r)),h.quadraticCurveTo(c*s,l*s,c*(s+r),l*s),h.lineTo(c*ve,l*s),h.lineTo(c*ve,l*ve);let f=new pe(new js(h,{depth:.3,bevelEnabled:!1,curveSegments:10}),[new Ve({color:"#dcc6a2"}),new Ve({color:"#f4ead4",side:qe})]);f.rotation.x=-Math.PI/2,f.receiveShadow=!0,i.add(f)}let o=[];for(let c=0;c<4;c++){let l=(h,f,u,d,m,M)=>{let p=zt(h,f,u,d,0,m,M);p.rotateY(Bl(c)),o.push(p)};for(let h=13+.8;h<ve-1;h+=2)l(.36,.42,2,0,h+.2,Math.round(h/2)%2?"#ffc21a":"#2a2730");l(4.5*2,.03,.5,-5,13+.2,"#f4ead4");for(let h=0;h<6;h++)l(.75,.03,2,-5-4.5+.9+h*1.45,13+2.2,"#cfc6bd")}let a=new pe(ze(o),Rl());return a.receiveShadow=!0,i.add(a),i}var Mr=class{constructor(t){let e=this.scene=new Ls,n=W0();e.add(new tr("#fff3dc","#c98f6a",1.55));let s=new ir("#ffe2b0",3.1);s.position.set(-62,70,38),s.castShadow=!0,s.shadow.mapSize.set(2048,2048);let r=s.shadow.camera;r.left=r.bottom=-82,r.right=r.top=82,r.near=5,r.far=220,s.shadow.bias=-6e-4,s.shadow.normalBias=.05,e.add(s,K0(),j0(1)),this.camera=new Qe(20,1,10,900);for(let[o,a,c,l,h,f,u,d,m]of[["\u0686\u0627\u0626\u06D2","#d7263d","#fff6e2",-24.5,3.9,13.4,3.4,1.7,0],["CHOWK STORE","#0b8f6a","#ffe9a8",25,4.2,-16.9,8,1.7,0],["\u0628\u0631\u06CC\u0627\u0646\u06CC","#ffc21a","#7a1020",-25,4.2,-16.9,6,1.7,0],["TYRE SHOP","#1c6dd0","#fff6e2",37,4.2,-16.9,7,1.6,0]]){let M=J0(o,a,c,u,d);M.position.set(l,h,f),M.rotation.y=m,e.add(M)}this.fleet=mr.map((o,a)=>{let c=[200,90,110,50,40,30][a],l=u=>{let d=new Ns(u,n.body,c);return d.castShadow=d.receiveShadow=!0,d.frustumCulled=!1,e.add(d),d},h=l(n.cars[o].paint),f=l(n.cars[o].fixed);return h.setColorAt(0,new Vt("#fff")),{paint:h,fixed:f,n:c,colours:_l[o].map(u=>new Vt(u))}}),this.lamps=[];for(let o=0;o<4;o++){let a=new Je;a.rotation.y=Bl(o);let c=new pe(ze([Ri(.22,7.2,0,0,0,"#2a2730",8),zt(.24,.24,5.6,0,7,0,"#2a2730").rotateY(Math.PI/2).translate(0,0,0),zt(1.7,4.3,1,2.6,5.2,0,"#17141b")]),Rl());c.position.set(-5-4.5-1.6,.3,13-.4),c.castShadow=!0,a.add(c);let l={};["r","y","g"].forEach((f,u)=>{let d=new pe(new qs(.62,14,10),new xi({color:Tl[f]}));d.position.set(-5-4.5+1,8.95-u*1.32,13-.4),d.scale.z=1.35,a.add(d),l[f]=d.material});let h=new pe(new Dn(4.5*2,1.5),new xi({transparent:!0,opacity:.85,depthWrite:!1}));h.rotation.x=-Math.PI/2,h.position.set(-5,.05,13-.6),a.add(h),l.glow=h.material,e.add(a),this.lamps.push(l)}this.sight=new Je,this.sight.visible=!1,e.add(this.sight),this.bars=[];for(let o=0;o<4;o++)for(let a=0;a<$e;a++){let c=new pe(new Oa(4.5*2-.6,1,9,2,.3),new Ve({color:"#19b5a5",clippingPlanes:df,transparent:!0,opacity:.93})),l=new Je;l.rotation.y=Bl(o),c.position.set(-5,0,18+a*10),c.castShadow=!0,l.add(c),this.sight.add(l),this.bars.push(c)}this.kites=[0,1].map(o=>{let a=new Je,c=new pe(new Dn(2.6,2.6),new Ve({color:["#ff5d9e","#1c6dd0"][o],side:qe}));c.rotation.z=Math.PI/4;let l=new pe(new Dn(1.1,1.1),new Ve({color:"#ffc21a",side:qe}));return l.position.z=.03,l.rotation.z=Math.PI/4,a.add(c,l),e.add(a),a}),this.M=new ae,this.x=new R,this.y=new R(0,1,0),this.z=new R}show(t,e,n){let s=this.fleet.map(()=>0),{M:r,x:o,y:a,z:c}=this,l=!!n;this.sight.visible=l;for(let h of t.cars){let f=this.fleet[h.kind],u=s[h.kind];if(!(u>=f.n||Math.abs(h.x)>ve+5||Math.abs(h.y)>ve+5)&&!(l&&h.s<70)){if(s[h.kind]++,c.set(h.hx,0,-h.hy),o.crossVectors(a,c),r.makeBasis(o,a,c),r.setPosition(h.x,.02,-h.y),h.kind===0&&r.scale(q0),h.kind===0&&h.v>1){let d=-h.vd*.12;r.multiply(Z0.makeRotationZ(d))}f.paint.setMatrixAt(u,r),f.fixed.setMatrixAt(u,r),f.paint.setColorAt(u,f.colours[Math.floor(h.tint*f.colours.length)])}}this.fleet.forEach((h,f)=>{h.paint.count=h.fixed.count=s[f],h.paint.instanceMatrix.needsUpdate=h.fixed.instanceMatrix.needsUpdate=h.paint.instanceColor.needsUpdate=!0});for(let h=0;h<4;h++){let f=(t.lamp||"rrrr")[h],u=this.lamps[h];for(let d of["r","y","g"])u[d].color.set(Tl[d]),d!==f&&u[d].color.multiplyScalar(.13);u.glow.color.set(Tl[f])}l&&this.bars.forEach((h,f)=>{let u=Math.floor(f/$e),d=f%$e,m=$e*2+3,M=n[u*m+d],p=n[u*m+$e+d],g=.25+M*9;h.scale.y+=(g-h.scale.y)*.25,h.position.y=h.scale.y/2,h.material.color.set("#19b5a5").lerp($0,M>0?p/M:0)}),this.kites.forEach((h,f)=>{h.position.set(-30+f*62+Math.sin(e*.5+f*2)*5,21+f*3+Math.sin(e*.9+f)*2,-36+f*5+Math.cos(e*.4)*3),h.rotation.set(-.5,Math.sin(e+f)*.4,Math.sin(e*1.3+f)*.25)})}frame(t,e,{yaw:n=-.3,pitch:s=.9,zoom:r=1,at:o=[0,0,0]}={}){let a=this.camera;a.zoom=1,a.aspect=t,a.clearViewOffset(),a.updateProjectionMatrix();let c=new R(Math.sin(n)*Math.cos(s),Math.sin(s),Math.cos(n)*Math.cos(s)),l=new R,h=60,f=850,u;for(let M=0;M<19;M++){let p=M<18?(h+f)/2:f;a.position.copy(c).multiplyScalar(p),a.lookAt(0,0,0),a.updateMatrixWorld(),u=[1,-1,1,-1];for(let g of[-ve,ve])for(let v of[-ve,ve])for(let b of[-5,v<0?14:4])l.set(g,b,v).project(a),u=[Math.min(u[0],l.x),Math.max(u[1],l.x),Math.min(u[2],l.y),Math.max(u[3],l.y)];u[1]-u[0]<1.94&&u[3]-u[2]<2*(1-e)-.05?f=p:h=p}let d=(u[0]+u[1])/2,m=(u[2]+u[3])/2;if(a.setViewOffset(1e3,1e3,d*500,-(m-e)*500,1e3,1e3),r!==1){a.zoom=r;let M=new R(...o);a.position.add(M),a.setViewOffset(1e3,1e3,0,e*500,1e3,1e3)}else a.zoom=1;a.updateProjectionMatrix(),a.updateMatrixWorld()}},q0=new R(1.18,1.15,1.12),Z0=new ae,$0=new Vt("#ff4d3d");var tv=[{hours:0,scale:20432163718986085e-21,data:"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"},{hours:1,scale:19633528419848774e-21,data:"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"},{hours:3,scale:2224045262278667e-20,data:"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"},{hours:10,scale:3069002358307389e-20,data:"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"},{hours:30,scale:43509116879889664e-21,data:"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"},{hours:100,scale:6034340984919475e-20,data:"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"},{hours:300,scale:7586351562820385e-20,data:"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"}],pf=()=>tv.map(({hours:i,scale:t,data:e})=>{let n=atob(e),s=new Uint8Array(n.length);for(let r=0;r<n.length;r++)s[r]=n.charCodeAt(r);return{hours:i,w:Float32Array.from(new Int16Array(s.buffer),r=>r*t)}});var ka=class{constructor(){this.on=!1,this.was=[],this.rest=0}toggle(){if(this.on=!this.on,this.on&&!this.ac){let t=this.ac=new(window.AudioContext||window.webkitAudioContext);this.out=t.createGain(),this.out.gain.value=.5,this.out.connect(t.destination);let e=t.createBuffer(1,t.sampleRate*2,t.sampleRate),n=e.getChannelData(0),s=0;for(let a=0;a<n.length;a++)s=s*.985+(Math.random()-.5)*.12,n[a]=s;let r=t.createBufferSource();r.buffer=e,r.loop=!0;let o=t.createBiquadFilter();o.type="lowpass",o.frequency.value=220,this.hum=t.createGain(),this.hum.gain.value=0,r.connect(o).connect(this.hum).connect(this.out),r.start()}return this.ac&&(this.on?this.ac.resume():this.ac.suspend()),this.on}toot(t,e=.13,n="square",s=.05){t.forEach((r,o)=>{let a=this.ac.currentTime+o*e,c=this.ac.createOscillator(),l=this.ac.createGain();c.type=n,c.frequency.value=r,l.gain.setValueAtTime(0,a),l.gain.linearRampToValueAtTime(s,a+.015),l.gain.setValueAtTime(s,a+e*.8),l.gain.linearRampToValueAtTime(0,a+e),c.connect(l).connect(this.out),c.start(a),c.stop(a+e+.02)})}listen(t,e){if(!this.on)return;let n=0;for(let s of t)for(let r of s.cars)n+=r.v;this.hum.gain.value+=(Math.min(1,n/500)-this.hum.gain.value)*.05,this.rest-=e,t.forEach((s,r)=>{let o=s.phase*10+(s.stage==="green"?1:0);o!==this.was[r]&&s.stage==="green"&&this.rest<=0&&(s.cars.find(c=>c.arm===s.phase&&c.s<72&&c.kind>=4)?this.toot([523,659,784,659,880,784],.12):this.toot([740,740],.09,"square",.03),this.rest=1.5),this.was[r]=o})}};var zn=i=>document.querySelector(i),Xa=pf(),mf=[["Calm",.6],["Busy",1],["Rush",1.35]],Af=[["1\xD7",1],["2\xD7",2],["5\xD7",5]],ev=[["timer","A timer, 15 s each"],["fullest","Fullest road goes first"],["empty","Empty one queue at a time"],["ai","The AI"],["you","You"]],hn={level:1,speed:2,sight:!1,seed:+new URLSearchParams(location.search).get("seed")||1+Math.floor(Math.random()*9999)},NM=matchMedia("(prefers-reduced-motion: reduce)").matches,un=new Ra({canvas:zn("#view"),antialias:!0,alpha:!0});un.shadowMap.enabled=!0;un.shadowMap.type=Ei;un.localClippingEnabled=!0;un.setScissorTest(!0);un.toneMapping=sr;un.toneMappingExposure=.92;var Va=class{constructor(t,e){this.el=zn("#"+t),this.id=t,this.runner=e,this.stage=Xa.length-1,this.scene=new Mr(t==="A"?0:1),this.el.innerHTML=`<div class="plate"><label>Lights run by<select>${ev.map(([r,o])=>`<option value="${r}">${o}</option>`).join("")}</select></label>
      <div class="num"><b>0</b><span>seconds lost per driver</span></div>
      <label class="practice">Practice<input type="range" min="0" max="${Xa.length-1}" step="1"><output></output></label></div>`,this.go=[0,1,2,3].map(r=>{let o=document.createElement("button");return o.className="go",o.type="button",o.textContent="Go",o.setAttribute("aria-label",`Give the ${["near","right","far","left"][r]} road the green light`),o.onclick=()=>{this.want=r},this.el.append(o),o}),this.votes=[0,1,2,3].map(()=>{let r=document.createElement("div");return r.className="vote",this.el.append(r),r}),this.tails=[0,1,2,3].map(()=>{let r=document.createElement("div");return r.className="tail",this.el.append(r),r});let n=this.el.querySelector("select"),s=this.el.querySelector("input");n.value=e,n.onchange=()=>{this.runner=n.value,n.value==="you"&&hn.speed>2&&xf(1),As()},s.value=this.stage,s.oninput=()=>{this.stage=+s.value,this.label()},s.onchange=()=>As(),this.label(),this.reset()}label(){this.el.querySelector(".practice").style.display=this.runner==="ai"?"":"none";let t=Xa[this.stage].hours;this.el.querySelector("output").textContent=t?`${t.toLocaleString("en")} ${t===1?"hour":"hours"}`:"none yet"}reset(){this.j=new Na,this.want=0,this.label(),this.control={timer:()=>nf(15),fullest:()=>Cl(1),empty:()=>sf(.4,60),ai:()=>rf(Xa[this.stage].w),you:()=>Object.assign(t=>this.want,{every:.1})}[this.runner](),this.place()}get name(){return{timer:"the timer",fullest:"fullest-road-first",empty:"one-queue-at-a-time",ai:"the AI",you:"you"}[this.runner]}step(t){this.j.arrive(t),this.j.step(.1),of(this.j,this.control)}place(){let t=this.el.getBoundingClientRect();if(!t.width)return;let e=new R,n=t.width<460?36:30;[[-5,n],[n,5],[5,-n],[-n,-5]].forEach(([s,r],o)=>{e.set(s,6,r).project(this.scene.camera);let a=Math.max(46,Math.min(t.width-46,(e.x+1)/2*t.width)),c=Math.max(24,(1-e.y)/2*t.height);e.set(...[[-5,0,ve],[ve,0,5],[5,0,-ve],[-ve,0,-5]][o]).project(this.scene.camera),this.tails[o].style.left=Math.max(40,Math.min(t.width-40,(e.x+1)/2*t.width))+"px",this.tails[o].style.top=Math.max(12,(1-e.y)/2*t.height+(o?0:14))+"px";for(let l of[this.go[o],this.votes[o]])l.style.left=a+"px",l.style.top=c+"px"})}draw(t){let e=this.j,n=this.runner==="ai",s=hn.sight&&n;s&&gs(e,this.control.seen),this.scene.show(e,t,s&&this.control.seen);let r=e.wait.map(o=>o.length);for(let o of e.cars)o.s<83-ve&&o.v<2&&r[o.arm]++;if(this.tails.forEach((o,a)=>{o.style.display=r[a]>2&&!s&&this.runner!=="you"?"":"none",o.textContent=`+${r[a]} waiting`}),this.go.forEach((o,a)=>{o.style.display=this.runner==="you"?"":"none",o.textContent=r[a]>2?`Go +${r[a]}`:"Go",o.dataset.on=e.phase===a&&e.stage==="green"?1:0}),s){let o=this.control.net.run(this.control.seen),a=Math.max(...o);this.votes.forEach((c,l)=>{c.dataset.on=o[l]===a?1:0,c.textContent=o[l]===a?"Best choice":`${Math.round((a-o[l])*1e3)} s worse`})}this.votes.forEach(o=>{o.style.display=s?"":"none"})}get lost(){return this.j.arrived?this.j.lost/this.j.arrived:0}},Wa,yr,tn=[],Fl=new ka;tn=[new Va("A","timer"),new Va("B","ai")];function As(){Wa=new Fa(hn.seed,mf[hn.level][1]),yr=0,ms=0;for(let i of tn)i.reset();for(let i=0;i<250;i++)Nl();zn("#sight").disabled=!tn.some(i=>i.runner==="ai"),Ol()}function Nl(){let i=Wa.step(.1);for(let t of tn)t.step(i);yr+=.1}function nv(i){return i=Math.round(i),i<90?`${i} seconds`:i<5400?`${Math.round(i/60)} minutes`:`${(i/3600).toFixed(1)} hours`}function Ol(){for(let a of tn)a.el.querySelector("b").textContent=Math.round(a.lost);let[i,t]=tn,e=i.j.lost-t.j.lost,n=e>0?t:i,s=e>0?i:t,r=n.name[0].toUpperCase()+n.name.slice(1),o=n.runner==="you"?"have":"has";zn("#score").textContent=yr<60?"Watch the bikes slip through to the front.":i.runner===t.runner&&i.stage===t.stage?"Both sides are doing the same thing.":Math.abs(e)<60?"Nothing in it so far.":`${r} ${o} saved these drivers ${nv(Math.abs(e))} of waiting so far, compared with ${s.name}.`}function vf(i,t,e,n){t.forEach(([s],r)=>{let o=document.createElement("label");o.innerHTML=`<input type="radio" name="${i}" ${r===e?"checked":""}><span>${s}</span>`,o.firstChild.onchange=()=>n(r),zn("#"+i).append(o)})}var xf=i=>{hn.speed=Af[i][1],zn("#speed").querySelectorAll("input")[i].checked=!0};vf("level",mf,1,i=>{hn.level=i,As()});vf("speed",Af,1,xf);zn("#crowd").onclick=()=>{Wa.crowd([0,2,1,3][iv++%4],45)};zn("#sight").onclick=i=>{hn.sight=!hn.sight,i.currentTarget.setAttribute("aria-pressed",hn.sight)};zn("#sound").onclick=i=>{i.currentTarget.setAttribute("aria-pressed",Fl.toggle())};zn("#again").onclick=()=>{hn.seed=1+Math.floor(Math.random()*9999),As()};addEventListener("keydown",i=>{let t={ArrowDown:0,ArrowRight:1,ArrowUp:2,ArrowLeft:3}[i.key];if(!(t===void 0||/INPUT|SELECT/.test(document.activeElement?.tagName)))for(let e of tn)e.runner==="you"&&(e.want=t,i.preventDefault())});var iv=0,ms=0,Il=0,Ya=0;function Ll(){Il=innerWidth,Ya=innerHeight,un.setPixelRatio(Math.min(devicePixelRatio,Il<800?2:1.75)),un.setSize(Il,Ya,!1);let i=Math.max(...tn.map(t=>t.el.querySelector(".plate").offsetHeight));for(let t of tn){let e=t.el.getBoundingClientRect();t.r=e,t.scene.frame(e.width/e.height,Math.min(.5,(i+4)/e.height*.82),t.shot),t.place()}}addEventListener("resize",Ll);function wf(){for(let i of tn){i.draw(yr);let t=i.r;un.setViewport(t.left,Ya-t.bottom,t.width,t.height),un.setScissor(t.left,Ya-t.bottom,t.width,t.height),un.render(i.scene.scene,i.scene.camera)}}var Ul=0,gf=0;function Mf(i){let t=Math.min(.1,(i-Ul)/1e3);Ul=i,ms+=t*hn.speed;let e=0;for(;ms>=.1&&e++<8;)Nl(),ms-=.1;e>8&&(ms=0),yf(ms),wf(),Fl.listen(tn.map(n=>n.j),t),i-gf>400&&(gf=i,Ol()),Ef||requestAnimationFrame(Mf)}function yf(i){for(let t of tn)for(let e of t.j.cars){let n=e.s,s=e.d;e.s+=e.v*i,e.d+=e.vd*i,t.j.sit(e),e.s=n,e.d=s}}var Ef=!1;document.fonts.load("40px Rakkas").then(()=>document.fonts.load("40px Rakkas","\u0686\u0627\u0626\u06D2")).finally(()=>{for(let i of tn)i.scene=new Mr(i.id==="A"?0:1);As(),Ll(),window.chowk={sides:tn,tick:Nl,draw:wf,words:Ol,glide:yf,resize:Ll,restart:As,state:hn,horns:Fl,renderer:un,get clock(){return yr},get people(){return Wa},stop(){Ef=!0}},window.FILM||requestAnimationFrame(i=>{Ul=i,Mf(i)})});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
