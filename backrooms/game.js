var xu=0,Al=1,yu=2;var Rl=1,_u=2,kn=3,yn=0,ke=1,Te=2,hi=0,$i=1,Or=2,Cl=3,Pl=4,vu=5,Ai=100,Mu=101,bu=102,Su=103,wu=104,Tu=200,Eu=201,Au=202,Ru=203,Vo=204,Ho=205,Cu=206,Pu=207,Iu=208,Lu=209,Du=210,Uu=211,Nu=212,Fu=213,zu=214,ua=0,fa=1,da=2,Ji=3,pa=4,ma=5,ga=6,xa=7,Il=0,Bu=1,Ou=2,ui=0,ku=1,Vu=2,Hu=3,Gu=4,Wu=5,Xu=6,qu=7;var Ll=300,es=301,ns=302,ya=303,_a=304,kr=306,Ns=1e3,Ei=1001,Go=1002,ze=1003,Yu=1004;var Vr=1005;var We=1006,va=1007;var Vn=1008;var Hn=1009,Dl=1010,Ul=1011,Hs=1012,Ma=1013,Gn=1014,vn=1015,Ii=1016,ba=1017,Sa=1018,Gs=1020,Nl=35902,Fl=35899,zl=1021,Bl=1022,tn=1023,Fs=1026,Ws=1027,Ol=1028,wa=1029,kl=1030,Ta=1031;var Ea=1033,Hr=33776,Gr=33777,Wr=33778,Xr=33779,Aa=35840,Ra=35841,Ca=35842,Pa=35843,Ia=36196,La=37492,Da=37496,Ua=37808,Na=37809,Fa=37810,za=37811,Ba=37812,Oa=37813,ka=37814,Va=37815,Ha=37816,Ga=37817,Wa=37818,Xa=37819,qa=37820,Ya=37821,Za=36492,$a=36494,Ja=36495,Ka=36283,Qa=36284,ja=36285,tc=36286;var Tr=2300,Wo=2301,ko=2302,vl=2400,Ml=2401,bl=2402;var Zu=3200,$u=3201;var Ju=0,Ku=1,fi="",cn="srgb",oi="srgb-linear",Er="linear",se="srgb";var Yi=7680;var Sl=519,Qu=512,ju=513,tf=514,Vl=515,ef=516,nf=517,sf=518,rf=519,wl=35044;var Wn="300 es",In=2e3,Ar=2001;var ai=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},He=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Jc=Math.PI/180,Xo=180/Math.PI;function qr(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(He[s&255]+He[s>>8&255]+He[s>>16&255]+He[s>>24&255]+"-"+He[t&255]+He[t>>8&255]+"-"+He[t>>16&15|64]+He[t>>24&255]+"-"+He[e&63|128]+He[e>>8&255]+"-"+He[e>>16&255]+He[e>>24&255]+He[n&255]+He[n>>8&255]+He[n>>16&255]+He[n>>24&255]).toLowerCase()}function Ot(s,t,e){return Math.max(t,Math.min(e,s))}function ep(s,t){return(s%t+t)%t}function Kc(s,t,e){return(1-e)*s+e*t}function vr(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Qe(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Lt=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ot(this.x,t.x,e.x),this.y=Ot(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ot(this.x,t,e),this.y=Ot(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ot(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ot(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ln=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(u!==x||c!==f||l!==d||h!==g){let m=1-a,p=c*f+l*d+h*g+u*x,y=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let M=Math.sqrt(v),T=Math.atan2(M,p*y);m=Math.sin(m*T)/M,a=Math.sin(a*T)/M}let _=a*y;if(c=c*m+f*_,l=l*m+d*_,h=h*m+g*_,u=u*m+x*_,m===1-a){let M=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=M,l*=M,h*=M,u*=M}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-a*d,t[e+2]=l*g+h*d+a*f-c*u,t[e+3]=h*g-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),f=c(n/2),d=c(i/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ot(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Kh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Kh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ot(this.x,t.x,e.x),this.y=Ot(this.y,t.y,e.y),this.z=Ot(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ot(this.x,t,e),this.y=Ot(this.y,t,e),this.z=Ot(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ot(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Qc.copy(this).projectOnVector(t),this.sub(Qc)}reflect(t){return this.sub(Qc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ot(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Qc=new L,Kh=new Ln,Dt=class s{constructor(t,e,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l)}set(t,e,n,i,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=i[0],m=i[3],p=i[6],y=i[1],v=i[4],_=i[7],M=i[2],T=i[5],w=i[8];return r[0]=o*x+a*y+c*M,r[3]=o*m+a*v+c*T,r[6]=o*p+a*_+c*w,r[1]=l*x+h*y+u*M,r[4]=l*m+h*v+u*T,r[7]=l*p+h*_+u*w,r[2]=f*x+d*y+g*M,r[5]=f*m+d*v+g*T,r[8]=f*p+d*_+g*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=e*u+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(i*l-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=f*x,t[4]=(h*e-i*c)*x,t[5]=(i*r-a*e)*x,t[6]=d*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(jc.makeScale(t,e)),this}rotate(t){return this.premultiply(jc.makeRotation(-t)),this}translate(t,e){return this.premultiply(jc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},jc=new Dt;function Hl(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Rr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function of(){let s=Rr("canvas");return s.style.display="block",s}var Qh={};function zs(s){s in Qh||(Qh[s]=!0,console.warn(s))}function af(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var jh=new Dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tu=new Dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function np(){let s={enabled:!0,workingColorSpace:oi,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===se&&(i.r=ri(i.r),i.g=ri(i.g),i.b=ri(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===se&&(i.r=Us(i.r),i.g=Us(i.g),i.b=Us(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===fi?Er:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return zs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return zs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[oi]:{primaries:t,whitePoint:n,transfer:Er,toXYZ:jh,fromXYZ:tu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:t,whitePoint:n,transfer:se,toXYZ:jh,fromXYZ:tu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}}),s}var Jt=np();function ri(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Us(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var vs,qo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{vs===void 0&&(vs=Rr("canvas")),vs.width=t.width,vs.height=t.height;let i=vs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=vs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Rr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=ri(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ri(e[n]/255)*255):e[n]=ri(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ip=0,Bs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=qr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(tl(i[o].image)):r.push(tl(i[o]))}else r=tl(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function tl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?qo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var sp=0,el=new L,Xe=class s extends ai{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Ei,i=Ei,r=We,o=Vn,a=tn,c=Hn,l=s.DEFAULT_ANISOTROPY,h=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=qr(),this.name="",this.source=new Bs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Lt(0,0),this.repeat=new Lt(1,1),this.center=new Lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Dt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(el).x}get height(){return this.source.getSize(el).y}get depth(){return this.source.getSize(el).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ll)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ns:t.x=t.x-Math.floor(t.x);break;case Ei:t.x=t.x<0?0:1;break;case Go:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ns:t.y=t.y-Math.floor(t.y);break;case Ei:t.y=t.y<0?0:1;break;case Go:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Xe.DEFAULT_IMAGE=null;Xe.DEFAULT_MAPPING=Ll;Xe.DEFAULT_ANISOTROPY=1;var me=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,_=(d+1)/2,M=(p+1)/2,T=(h+f)/4,w=(u+x)/4,R=(g+m)/4;return v>_&&v>M?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=T/n,r=w/n):_>M?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=T/i,r=R/i):M<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(M),n=w/r,i=R/r),this.set(n,i,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ot(this.x,t.x,e.x),this.y=Ot(this.y,t.y,e.y),this.z=Ot(this.z,t.z,e.z),this.w=Ot(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ot(this.x,t,e),this.y=Ot(this.y,t,e),this.z=Ot(this.z,t,e),this.w=Ot(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ot(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yo=class extends ai{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:We,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e);let i={width:t,height:e,depth:n.depth},r=new Xe(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:We,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Bs(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends Yo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ki=class extends Xe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ze,this.minFilter=ze,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zo=class extends Xe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ze,this.minFilter=ze,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var le=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Rn):Rn.fromBufferAttribute(r,o),Rn.applyMatrix4(t.matrixWorld),this.expandByPoint(Rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_o.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_o.copy(n.boundingBox)),_o.applyMatrix4(t.matrixWorld),this.union(_o)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Rn),Rn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Mr),vo.subVectors(this.max,Mr),Ms.subVectors(t.a,Mr),bs.subVectors(t.b,Mr),Ss.subVectors(t.c,Mr),vi.subVectors(bs,Ms),Mi.subVectors(Ss,bs),Gi.subVectors(Ms,Ss);let e=[0,-vi.z,vi.y,0,-Mi.z,Mi.y,0,-Gi.z,Gi.y,vi.z,0,-vi.x,Mi.z,0,-Mi.x,Gi.z,0,-Gi.x,-vi.y,vi.x,0,-Mi.y,Mi.x,0,-Gi.y,Gi.x,0];return!nl(e,Ms,bs,Ss,vo)||(e=[1,0,0,0,1,0,0,0,1],!nl(e,Ms,bs,Ss,vo))?!1:(Mo.crossVectors(vi,Mi),e=[Mo.x,Mo.y,Mo.z],nl(e,Ms,bs,Ss,vo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ti=[new L,new L,new L,new L,new L,new L,new L,new L],Rn=new L,_o=new le,Ms=new L,bs=new L,Ss=new L,vi=new L,Mi=new L,Gi=new L,Mr=new L,vo=new L,Mo=new L,Wi=new L;function nl(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Wi.fromArray(s,r);let a=i.x*Math.abs(Wi.x)+i.y*Math.abs(Wi.y)+i.z*Math.abs(Wi.z),c=t.dot(Wi),l=e.dot(Wi),h=n.dot(Wi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var rp=new le,br=new L,il=new L,ci=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):rp.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;br.subVectors(t,this.center);let e=br.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(br,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(il.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(br.copy(t.center).add(il)),this.expandByPoint(br.copy(t.center).sub(il))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ei=new L,sl=new L,bo=new L,bi=new L,rl=new L,So=new L,ol=new L,li=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ei)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ei.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ei.copy(this.origin).addScaledVector(this.direction,e),ei.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){sl.copy(t).add(e).multiplyScalar(.5),bo.copy(e).sub(t).normalize(),bi.copy(this.origin).sub(sl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(bo),a=bi.dot(this.direction),c=-bi.dot(bo),l=bi.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(sl).addScaledVector(bo,f),d}intersectSphere(t,e){ei.subVectors(t.center,this.origin);let n=ei.dot(this.direction),i=ei.dot(ei)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,i=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,i=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ei)!==null}intersectTriangle(t,e,n,i,r){rl.subVectors(e,t),So.subVectors(n,t),ol.crossVectors(rl,So);let o=this.direction.dot(ol),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;bi.subVectors(this.origin,t);let c=a*this.direction.dot(So.crossVectors(bi,So));if(c<0)return null;let l=a*this.direction.dot(rl.cross(bi));if(l<0||c+l>o)return null;let h=-a*bi.dot(ol);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},kt=class s{constructor(t,e,n,i,r,o,a,c,l,h,u,f,d,g,x,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l,h,u,f,d,g,x,m)}set(t,e,n,i,r,o,a,c,l,h,u,f,d,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/ws.setFromMatrixColumn(t,0).length(),r=1/ws.setFromMatrixColumn(t,1).length(),o=1/ws.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,g=l*h,x=l*u;e[0]=f+x*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,g=l*h,x=l*u;e[0]=f-x*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(op,t,ap)}lookAt(t,e,n){let i=this.elements;return on.subVectors(t,e),on.lengthSq()===0&&(on.z=1),on.normalize(),Si.crossVectors(n,on),Si.lengthSq()===0&&(Math.abs(n.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),Si.crossVectors(n,on)),Si.normalize(),wo.crossVectors(on,Si),i[0]=Si.x,i[4]=wo.x,i[8]=on.x,i[1]=Si.y,i[5]=wo.y,i[9]=on.y,i[2]=Si.z,i[6]=wo.z,i[10]=on.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],y=n[3],v=n[7],_=n[11],M=n[15],T=i[0],w=i[4],R=i[8],S=i[12],b=i[1],C=i[5],P=i[9],U=i[13],N=i[2],O=i[6],k=i[10],Z=i[14],H=i[3],et=i[7],lt=i[11],ft=i[15];return r[0]=o*T+a*b+c*N+l*H,r[4]=o*w+a*C+c*O+l*et,r[8]=o*R+a*P+c*k+l*lt,r[12]=o*S+a*U+c*Z+l*ft,r[1]=h*T+u*b+f*N+d*H,r[5]=h*w+u*C+f*O+d*et,r[9]=h*R+u*P+f*k+d*lt,r[13]=h*S+u*U+f*Z+d*ft,r[2]=g*T+x*b+m*N+p*H,r[6]=g*w+x*C+m*O+p*et,r[10]=g*R+x*P+m*k+p*lt,r[14]=g*S+x*U+m*Z+p*ft,r[3]=y*T+v*b+_*N+M*H,r[7]=y*w+v*C+_*O+M*et,r[11]=y*R+v*P+_*k+M*lt,r[15]=y*S+v*U+_*Z+M*ft,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*c*u-i*l*u-r*a*f+n*l*f+i*a*d-n*c*d)+x*(+e*c*d-e*l*f+r*o*f-i*o*d+i*l*h-r*c*h)+m*(+e*l*u-e*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-i*a*h-e*c*u+e*a*f+i*o*u-n*o*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],y=u*m*l-x*f*l+x*c*d-a*m*d-u*c*p+a*f*p,v=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,_=h*x*l-g*u*l+g*a*d-o*x*d-h*a*p+o*u*p,M=g*u*c-h*x*c-g*a*f+o*x*f+h*a*m-o*u*m,T=e*y+n*v+i*_+r*M;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/T;return t[0]=y*w,t[1]=(x*f*r-u*m*r-x*i*d+n*m*d+u*i*p-n*f*p)*w,t[2]=(a*m*r-x*c*r+x*i*l-n*m*l-a*i*p+n*c*p)*w,t[3]=(u*c*r-a*f*r-u*i*l+n*f*l+a*i*d-n*c*d)*w,t[4]=v*w,t[5]=(h*m*r-g*f*r+g*i*d-e*m*d-h*i*p+e*f*p)*w,t[6]=(g*c*r-o*m*r-g*i*l+e*m*l+o*i*p-e*c*p)*w,t[7]=(o*f*r-h*c*r+h*i*l-e*f*l-o*i*d+e*c*d)*w,t[8]=_*w,t[9]=(g*u*r-h*x*r-g*n*d+e*x*d+h*n*p-e*u*p)*w,t[10]=(o*x*r-g*a*r+g*n*l-e*x*l-o*n*p+e*a*p)*w,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*d-e*a*d)*w,t[12]=M*w,t[13]=(h*x*i-g*u*i+g*n*f-e*x*f-h*n*m+e*u*m)*w,t[14]=(g*a*i-o*x*i-g*n*c+e*x*c+o*n*m-e*a*m)*w,t[15]=(o*u*i-h*a*i+h*n*c-e*u*c-o*n*f+e*a*f)*w,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,x=o*h,m=o*u,p=a*u,y=c*l,v=c*h,_=c*u,M=n.x,T=n.y,w=n.z;return i[0]=(1-(x+p))*M,i[1]=(d+_)*M,i[2]=(g-v)*M,i[3]=0,i[4]=(d-_)*T,i[5]=(1-(f+p))*T,i[6]=(m+y)*T,i[7]=0,i[8]=(g+v)*w,i[9]=(m-y)*w,i[10]=(1-(f+x))*w,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=ws.set(i[0],i[1],i[2]).length(),o=ws.set(i[4],i[5],i[6]).length(),a=ws.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Cn.copy(this);let l=1/r,h=1/o,u=1/a;return Cn.elements[0]*=l,Cn.elements[1]*=l,Cn.elements[2]*=l,Cn.elements[4]*=h,Cn.elements[5]*=h,Cn.elements[6]*=h,Cn.elements[8]*=u,Cn.elements[9]*=u,Cn.elements[10]*=u,e.setFromRotationMatrix(Cn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=In,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===In)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Ar)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=In,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-i),f=-(e+t)/(e-t),d=-(n+i)/(n-i),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===In)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Ar)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ws=new L,Cn=new kt,op=new L(0,0,0),ap=new L(1,1,1),Si=new L,wo=new L,on=new L,eu=new kt,nu=new Ln,_n=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ot(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ot(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ot(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return eu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(eu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return nu.setFromEuler(this),this.setFromQuaternion(nu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_n.DEFAULT_ORDER="XYZ";var Cr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},cp=0,iu=new L,Ts=new Ln,ni=new kt,To=new L,Sr=new L,lp=new L,hp=new Ln,su=new L(1,0,0),ru=new L(0,1,0),ou=new L(0,0,1),au={type:"added"},up={type:"removed"},Es={type:"childadded",child:null},al={type:"childremoved",child:null},hn=class s extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=qr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new L,e=new _n,n=new Ln,i=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new kt},normalMatrix:{value:new Dt}}),this.matrix=new kt,this.matrixWorld=new kt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ts.setFromAxisAngle(t,e),this.quaternion.multiply(Ts),this}rotateOnWorldAxis(t,e){return Ts.setFromAxisAngle(t,e),this.quaternion.premultiply(Ts),this}rotateX(t){return this.rotateOnAxis(su,t)}rotateY(t){return this.rotateOnAxis(ru,t)}rotateZ(t){return this.rotateOnAxis(ou,t)}translateOnAxis(t,e){return iu.copy(t).applyQuaternion(this.quaternion),this.position.add(iu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(su,t)}translateY(t){return this.translateOnAxis(ru,t)}translateZ(t){return this.translateOnAxis(ou,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?To.copy(t):To.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(Sr,To,this.up):ni.lookAt(To,Sr,this.up),this.quaternion.setFromRotationMatrix(ni),i&&(ni.extractRotation(i.matrixWorld),Ts.setFromRotationMatrix(ni),this.quaternion.premultiply(Ts.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(au),Es.child=t,this.dispatchEvent(Es),Es.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(up),al.child=t,this.dispatchEvent(al),al.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(au),Es.child=t,this.dispatchEvent(Es),Es.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,t,lp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,hp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};hn.DEFAULT_UP=new L(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pn=new L,ii=new L,cl=new L,si=new L,As=new L,Rs=new L,cu=new L,ll=new L,hl=new L,ul=new L,fl=new me,dl=new me,pl=new me,Ue=class s{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Pn.subVectors(t,e),i.cross(Pn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Pn.subVectors(i,e),ii.subVectors(n,e),cl.subVectors(t,e);let o=Pn.dot(Pn),a=Pn.dot(ii),c=Pn.dot(cl),l=ii.dot(ii),h=ii.dot(cl),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,si)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,si.x),c.addScaledVector(o,si.y),c.addScaledVector(a,si.z),c)}static getInterpolatedAttribute(t,e,n,i,r,o){return fl.setScalar(0),dl.setScalar(0),pl.setScalar(0),fl.fromBufferAttribute(t,e),dl.fromBufferAttribute(t,n),pl.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(fl,r.x),o.addScaledVector(dl,r.y),o.addScaledVector(pl,r.z),o}static isFrontFacing(t,e,n,i){return Pn.subVectors(n,e),ii.subVectors(t,e),Pn.cross(ii).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pn.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),Pn.cross(ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;As.subVectors(i,n),Rs.subVectors(r,n),ll.subVectors(t,n);let c=As.dot(ll),l=Rs.dot(ll);if(c<=0&&l<=0)return e.copy(n);hl.subVectors(t,i);let h=As.dot(hl),u=Rs.dot(hl);if(h>=0&&u<=h)return e.copy(i);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(As,o);ul.subVectors(t,r);let d=As.dot(ul),g=Rs.dot(ul);if(g>=0&&d<=g)return e.copy(r);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Rs,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return cu.subVectors(r,i),a=(u-h)/(u-h+(d-g)),e.copy(i).addScaledVector(cu,a);let p=1/(m+x+f);return o=x*p,a=f*p,e.copy(n).addScaledVector(As,o).addScaledVector(Rs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},cf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},Eo={h:0,s:0,l:0};function ml(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Jt.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Jt.workingColorSpace){if(t=ep(t,1),e=Ot(e,0,1),n=Ot(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ml(o,r,t+1/3),this.g=ml(o,r,t),this.b=ml(o,r,t-1/3)}return Jt.colorSpaceToWorking(this,i),this}setStyle(t,e=cn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=cn){let n=cf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ri(t.r),this.g=ri(t.g),this.b=ri(t.b),this}copyLinearToSRGB(t){return this.r=Us(t.r),this.g=Us(t.g),this.b=Us(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=cn){return Jt.workingToColorSpace(Ge.copy(this),t),Math.round(Ot(Ge.r*255,0,255))*65536+Math.round(Ot(Ge.g*255,0,255))*256+Math.round(Ot(Ge.b*255,0,255))}getHexString(t=cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.workingToColorSpace(Ge.copy(this),e);let n=Ge.r,i=Ge.g,r=Ge.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Jt.workingColorSpace){return Jt.workingToColorSpace(Ge.copy(this),e),t.r=Ge.r,t.g=Ge.g,t.b=Ge.b,t}getStyle(t=cn){Jt.workingToColorSpace(Ge.copy(this),t);let e=Ge.r,n=Ge.g,i=Ge.b;return t!==cn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(wi),this.setHSL(wi.h+t,wi.s+e,wi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(wi),t.getHSL(Eo);let n=Kc(wi.h,Eo.h,e),i=Kc(wi.s,Eo.s,e),r=Kc(wi.l,Eo.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ge=new Zt;Zt.NAMES=cf;var fp=0,Ri=class extends ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=qr(),this.name="",this.type="Material",this.blending=$i,this.side=yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vo,this.blendDst=Ho,this.blendEquation=Ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=Ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yi,this.stencilZFail=Yi,this.stencilZPass=Yi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==$i&&(n.blending=this.blending),this.side!==yn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Vo&&(n.blendSrc=this.blendSrc),this.blendDst!==Ho&&(n.blendDst=this.blendDst),this.blendEquation!==Ai&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ji&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Sl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Yi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Yi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Yi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Pr=class extends Ri{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=Il,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Re=new L,Ao=new Lt,dp=0,Gt=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=wl,this.updateRanges=[],this.gpuType=vn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ao.fromBufferAttribute(this,e),Ao.applyMatrix3(t),this.setXY(e,Ao.x,Ao.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=vr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Qe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=vr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=vr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=vr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=vr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),n=Qe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),n=Qe(n,this.array),i=Qe(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),n=Qe(n,this.array),i=Qe(i,this.array),r=Qe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==wl&&(t.usage=this.usage),t}};var Ir=class extends Gt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Lr=class extends Gt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Bn=class extends Gt{constructor(t,e,n){super(new Float32Array(t),e,n)}},pp=0,xn=new kt,gl=new hn,Cs=new L,an=new le,wr=new le,Le=new L,Be=class s extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=qr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Hl(t)?Lr:Ir)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Dt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return xn.makeRotationFromQuaternion(t),this.applyMatrix4(xn),this}rotateX(t){return xn.makeRotationX(t),this.applyMatrix4(xn),this}rotateY(t){return xn.makeRotationY(t),this.applyMatrix4(xn),this}rotateZ(t){return xn.makeRotationZ(t),this.applyMatrix4(xn),this}translate(t,e,n){return xn.makeTranslation(t,e,n),this.applyMatrix4(xn),this}scale(t,e,n){return xn.makeScale(t,e,n),this.applyMatrix4(xn),this}lookAt(t){return gl.lookAt(t),gl.updateMatrix(),this.applyMatrix4(gl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cs).negate(),this.translate(Cs.x,Cs.y,Cs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Bn(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new le);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];an.setFromBufferAttribute(r),this.morphTargetsRelative?(Le.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Le),Le.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Le)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(an.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];wr.setFromBufferAttribute(a),this.morphTargetsRelative?(Le.addVectors(an.min,wr.min),an.expandByPoint(Le),Le.addVectors(an.max,wr.max),an.expandByPoint(Le)):(an.expandByPoint(wr.min),an.expandByPoint(wr.max))}an.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Le.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Le));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Le.fromBufferAttribute(a,l),c&&(Cs.fromBufferAttribute(t,l),Le.add(Cs)),i=Math.max(i,n.distanceToSquared(Le))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Gt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new L,c[R]=new L;let l=new L,h=new L,u=new L,f=new Lt,d=new Lt,g=new Lt,x=new L,m=new L;function p(R,S,b){l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,b),f.fromBufferAttribute(r,R),d.fromBufferAttribute(r,S),g.fromBufferAttribute(r,b),h.sub(l),u.sub(l),d.sub(f),g.sub(f);let C=1/(d.x*g.y-g.x*d.y);isFinite(C)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(C),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(C),a[R].add(x),a[S].add(x),a[b].add(x),c[R].add(m),c[S].add(m),c[b].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let R=0,S=y.length;R<S;++R){let b=y[R],C=b.start,P=b.count;for(let U=C,N=C+P;U<N;U+=3)p(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let v=new L,_=new L,M=new L,T=new L;function w(R){M.fromBufferAttribute(i,R),T.copy(M);let S=a[R];v.copy(S),v.sub(M.multiplyScalar(M.dot(S))).normalize(),_.crossVectors(T,S);let C=_.dot(c[R])<0?-1:1;o.setXYZW(R,v.x,v.y,v.z,C)}for(let R=0,S=y.length;R<S;++R){let b=y[R],C=b.start,P=b.count;for(let U=C,N=C+P;U<N;U+=3)w(t.getX(U+0)),w(t.getX(U+1)),w(t.getX(U+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Gt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new L,r=new L,o=new L,a=new L,c=new L,l=new L,h=new L,u=new L;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Le.fromBufferAttribute(t,e),Le.normalize(),t.setXYZ(e,Le.x,Le.y,Le.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new Gt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},lu=new kt,Xi=new li,Ro=new ci,hu=new L,Co=new L,Po=new L,Io=new L,xl=new L,Lo=new L,uu=new L,Do=new L,be=class extends hn{constructor(t=new Be,e=new Pr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){Lo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(xl.fromBufferAttribute(u,t),o?Lo.addScaledVector(xl,h):Lo.addScaledVector(xl.sub(e),h))}e.add(Lo)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ro.copy(n.boundingSphere),Ro.applyMatrix4(r),Xi.copy(t.ray).recast(t.near),!(Ro.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(Ro,hu)===null||Xi.origin.distanceToSquared(hu)>(t.far-t.near)**2))&&(lu.copy(r).invert(),Xi.copy(t.ray).applyMatrix4(lu),!(n.boundingBox!==null&&Xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Xi)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),v=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,M=v;_<M;_+=3){let T=a.getX(_),w=a.getX(_+1),R=a.getX(_+2);i=Uo(this,p,t,n,l,h,u,T,w,R),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let y=a.getX(m),v=a.getX(m+1),_=a.getX(m+2);i=Uo(this,o,t,n,l,h,u,y,v,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),v=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,M=v;_<M;_+=3){let T=_,w=_+1,R=_+2;i=Uo(this,p,t,n,l,h,u,T,w,R),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let y=m,v=m+1,_=m+2;i=Uo(this,o,t,n,l,h,u,y,v,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function mp(s,t,e,n,i,r,o,a){let c;if(t.side===ke?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===yn,a),c===null)return null;Do.copy(a),Do.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Do);return l<e.near||l>e.far?null:{distance:l,point:Do.clone(),object:s}}function Uo(s,t,e,n,i,r,o,a,c,l){s.getVertexPosition(a,Co),s.getVertexPosition(c,Po),s.getVertexPosition(l,Io);let h=mp(s,t,e,n,Co,Po,Io,uu);if(h){let u=new L;Ue.getBarycoord(uu,Co,Po,Io,u),i&&(h.uv=Ue.getInterpolatedAttribute(i,a,c,l,u,new Lt)),r&&(h.uv1=Ue.getInterpolatedAttribute(r,a,c,l,u,new Lt)),o&&(h.normal=Ue.getInterpolatedAttribute(o,a,c,l,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new L,materialIndex:0};Ue.getNormal(Co,Po,Io,f.normal),h.face=f,h.barycoord=u}return h}var Os=class s extends Be{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Bn(l,3)),this.setAttribute("normal",new Bn(h,3)),this.setAttribute("uv",new Bn(u,2));function g(x,m,p,y,v,_,M,T,w,R,S){let b=_/w,C=M/R,P=_/2,U=M/2,N=T/2,O=w+1,k=R+1,Z=0,H=0,et=new L;for(let lt=0;lt<k;lt++){let ft=lt*C-U;for(let Nt=0;Nt<O;Nt++){let Kt=Nt*b-P;et[x]=Kt*y,et[m]=ft*v,et[p]=N,l.push(et.x,et.y,et.z),et[x]=0,et[m]=0,et[p]=T>0?1:-1,h.push(et.x,et.y,et.z),u.push(Nt/w),u.push(1-lt/R),Z+=1}}for(let lt=0;lt<R;lt++)for(let ft=0;ft<w;ft++){let Nt=f+ft+O*lt,Kt=f+ft+O*(lt+1),ae=f+(ft+1)+O*(lt+1),Wt=f+(ft+1)+O*lt;c.push(Nt,Kt,Wt),c.push(Kt,ae,Wt),H+=6}a.addGroup(d,H,S),d+=H,f+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function is(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function qe(s){let t={};for(let e=0;e<s.length;e++){let n=is(s[e]);for(let i in n)t[i]=n[i]}return t}function gp(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Gl(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}var lf={clone:is,merge:qe},xp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ne=class extends Ri{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xp,this.fragmentShader=yp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=is(t.uniforms),this.uniformsGroups=gp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Qi=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new kt,this.projectionMatrix=new kt,this.projectionMatrixInverse=new kt,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ti=new L,fu=new Lt,du=new Lt,De=class extends Qi{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Xo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Jc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xo*2*Math.atan(Math.tan(Jc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ti.x,Ti.y).multiplyScalar(-t/Ti.z),Ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ti.x,Ti.y).multiplyScalar(-t/Ti.z)}getViewSize(t,e){return this.getViewBounds(t,fu,du),e.subVectors(du,fu)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Jc*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ps=-90,Is=1,$o=class extends hn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new De(Ps,Is,t,e);i.layers=this.layers,this.add(i);let r=new De(Ps,Is,t,e);r.layers=this.layers,this.add(r);let o=new De(Ps,Is,t,e);o.layers=this.layers,this.add(o);let a=new De(Ps,Is,t,e);a.layers=this.layers,this.add(a);let c=new De(Ps,Is,t,e);c.layers=this.layers,this.add(c);let l=new De(Ps,Is,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===In)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ar)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Dr=class extends Xe{constructor(t=[],e=es,n,i,r,o,a,c,l,h){super(t,e,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Jo=class extends ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Dr(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Os(5,5,5),r=new Ne({name:"CubemapFromEquirect",uniforms:is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ke,blending:hi});r.uniforms.tEquirect.value=e;let o=new be(i,r),a=e.minFilter;return e.minFilter===Vn&&(e.minFilter=We),new $o(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},Zi=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},_p={type:"move"},ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(_p)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Zi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Vs=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Ur=class extends Xe{constructor(t=null,e=1,n=1,i,r,o,a,c,l=ze,h=ze,u,f){super(null,o,a,c,l,h,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yl=new L,vp=new L,Mp=new Dt,je=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=yl.subVectors(n,e).cross(vp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(yl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Mp.getNormalMatrix(t),i=this.coplanarPoint(yl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},qi=new ci,bp=new Lt(.5,.5),No=new L,Nr=class{constructor(t=new je,e=new je,n=new je,i=new je,r=new je,o=new je){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=In,n=!1){let i=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],y=r[12],v=r[13],_=r[14],M=r[15];if(i[0].setComponents(l-o,d-h,p-g,M-y).normalize(),i[1].setComponents(l+o,d+h,p+g,M+y).normalize(),i[2].setComponents(l+a,d+u,p+x,M+v).normalize(),i[3].setComponents(l-a,d-u,p-x,M-v).normalize(),n)i[4].setComponents(c,f,m,_).normalize(),i[5].setComponents(l-c,d-f,p-m,M-_).normalize();else if(i[4].setComponents(l-c,d-f,p-m,M-_).normalize(),e===In)i[5].setComponents(l+c,d+f,p+m,M+_).normalize();else if(e===Ar)i[5].setComponents(c,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(t){qi.center.set(0,0,0);let e=bp.distanceTo(t.center);return qi.radius=.7071067811865476+e,qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(No.x=i.normal.x>0?t.max.x:t.min.x,No.y=i.normal.y>0?t.max.y:t.min.y,No.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(No)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ko=class extends Ri{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},pu=new kt,Tl=new li,Fo=new ci,zo=new L,Fr=class extends hn{constructor(t=new Be,e=new Ko){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fo.copy(n.boundingSphere),Fo.applyMatrix4(i),Fo.radius+=r,t.ray.intersectsSphere(Fo)===!1)return;pu.copy(i).invert(),Tl.copy(t.ray).applyMatrix4(pu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let m=l.getX(g);zo.fromBufferAttribute(u,m),mu(zo,m,c,i,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,x=d;g<x;g++)zo.fromBufferAttribute(u,g),mu(zo,g,c,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function mu(s,t,e,n,i,r,o){let a=Tl.distanceSqToPoint(s);if(a<e){let c=new L;Tl.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ji=class extends Xe{constructor(t,e,n=Gn,i,r,o,a=ze,c=ze,l,h=Fs,u=1){if(h!==Fs&&h!==Ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Bs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},zr=class extends Xe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var On=class s extends Be{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=t/a,f=e/c,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let y=p*f-o;for(let v=0;v<l;v++){let _=v*u-r;g.push(_,-y,0),x.push(0,0,1),m.push(v/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){let v=y+l*p,_=y+l*(p+1),M=y+1+l*(p+1),T=y+1+l*p;d.push(v,_,T),d.push(_,M,T)}this.setIndex(d),this.setAttribute("position",new Bn(g,3)),this.setAttribute("normal",new Bn(x,3)),this.setAttribute("uv",new Bn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var Qo=class extends Ri{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},jo=class extends Ri{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Bo(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Sp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var ts=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ta=class extends ts{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vl,endingEnd:vl}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ml:r=t,a=2*e-n;break;case bl:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ml:o=t,c=2*n-e;break;case bl:o=1,c=n+i[1]-i[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(i-e),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,y=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,v=(-1-d)*m+(1.5+d)*x+.5*g,_=d*m-d*x;for(let M=0;M!==a;++M)r[M]=p*o[h+M]+y*o[l+M]+v*o[c+M]+_*o[u+M];return r}},ea=class extends ts{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},na=class extends ts{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},un=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Bo(e,this.TimeBufferType),this.values=Bo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Bo(t.times,Array),values:Bo(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new na(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ea(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ta(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Tr:e=this.InterpolantFactoryMethodDiscrete;break;case Wo:e=this.InterpolantFactoryMethodLinear;break;case ko:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Tr;case this.InterpolantFactoryMethodLinear:return Wo;case this.InterpolantFactoryMethodSmooth:return ko}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(i!==void 0&&Sp(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ko,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(i)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[d+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};un.prototype.ValueTypeName="";un.prototype.TimeBufferType=Float32Array;un.prototype.ValueBufferType=Float32Array;un.prototype.DefaultInterpolation=Wo;var Ci=class extends un{constructor(t,e,n){super(t,e,n)}};Ci.prototype.ValueTypeName="bool";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=Tr;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var ia=class extends un{constructor(t,e,n,i){super(t,e,n,i)}};ia.prototype.ValueTypeName="color";var sa=class extends un{constructor(t,e,n,i){super(t,e,n,i)}};sa.prototype.ValueTypeName="number";var ra=class extends ts{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e),l=t*a;for(let h=l+a;l!==h;l+=4)Ln.slerpFlat(r,0,o,l-a,o,l,c);return r}},Br=class extends un{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new ra(this.times,this.values,this.getValueSize(),t)}};Br.prototype.ValueTypeName="quaternion";Br.prototype.InterpolantFactoryMethodSmooth=void 0;var Pi=class extends un{constructor(t,e,n){super(t,e,n)}};Pi.prototype.ValueTypeName="string";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=Tr;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var oa=class extends un{constructor(t,e,n,i){super(t,e,n,i)}};oa.prototype.ValueTypeName="vector";var aa=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},hf=new aa,ca=class{constructor(t){this.manager=t!==void 0?t:hf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};ca.DEFAULT_MATERIAL_NAME="__DEFAULT";var la=class extends Qi{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var ha=class extends De{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Wl="\\[\\]\\.:\\/",wp=new RegExp("["+Wl+"]","g"),Xl="[^"+Wl+"]",Tp="[^"+Wl.replace("\\.","")+"]",Ep=/((?:WC+[\/:])*)/.source.replace("WC",Xl),Ap=/(WCOD+)?/.source.replace("WCOD",Tp),Rp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xl),Cp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xl),Pp=new RegExp("^"+Ep+Ap+Rp+Cp+"$"),Ip=["material","materials","bones","map"],El=class{constructor(t,e,n){let i=n||pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},pe=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(wp,"")}static parseTrackName(t){let e=Pp.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Ip.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[i];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pe.Composite=El;pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pe.prototype.GetterByBindingType=[pe.prototype._getValue_direct,pe.prototype._getValue_array,pe.prototype._getValue_arrayElement,pe.prototype._getValue_toArray];pe.prototype.SetterByBindingTypeAndVersioning=[[pe.prototype._setValue_direct,pe.prototype._setValue_direct_setNeedsUpdate,pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_array,pe.prototype._setValue_array_setNeedsUpdate,pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_arrayElement,pe.prototype._setValue_arrayElement_setNeedsUpdate,pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_fromArray,pe.prototype._setValue_fromArray_setNeedsUpdate,pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var b_=new Float32Array(1);var gu=new L,Oo=new L,Ls=new L,Ds=new L,_l=new L,Lp=new L,Dp=new L,Oe=class{constructor(t=new L,e=new L){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){gu.subVectors(t,this.start),Oo.subVectors(this.end,this.start);let n=Oo.dot(Oo),r=Oo.dot(gu)/n;return e&&(r=Ot(r,0,1)),r}closestPointToPoint(t,e,n){let i=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(t,e=Lp,n=Dp){let i=10000000000000001e-32,r,o,a=this.start,c=t.start,l=this.end,h=t.end;Ls.subVectors(l,a),Ds.subVectors(h,c),_l.subVectors(a,c);let u=Ls.dot(Ls),f=Ds.dot(Ds),d=Ds.dot(_l);if(u<=i&&f<=i)return e.copy(a),n.copy(c),e.sub(n),e.dot(e);if(u<=i)r=0,o=d/f,o=Ot(o,0,1);else{let g=Ls.dot(_l);if(f<=i)o=0,r=Ot(-g/u,0,1);else{let x=Ls.dot(Ds),m=u*f-x*x;m!==0?r=Ot((x*d-g*f)/m,0,1):r=0,o=(x*r+d)/f,o<0?(o=0,r=Ot(-g/u,0,1)):o>1&&(o=1,r=Ot((x-g)/u,0,1))}}return e.copy(a).add(Ls.multiplyScalar(r)),n.copy(c).add(Ds.multiplyScalar(o)),e.sub(n),e.dot(e)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function ql(s,t,e,n){let i=Up(n);switch(e){case zl:return s*t;case Ol:return s*t/i.components*i.byteLength;case wa:return s*t/i.components*i.byteLength;case kl:return s*t*2/i.components*i.byteLength;case Ta:return s*t*2/i.components*i.byteLength;case Bl:return s*t*3/i.components*i.byteLength;case tn:return s*t*4/i.components*i.byteLength;case Ea:return s*t*4/i.components*i.byteLength;case Hr:case Gr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Wr:case Xr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ra:case Pa:return Math.max(s,16)*Math.max(t,8)/4;case Aa:case Ca:return Math.max(s,8)*Math.max(t,8)/2;case Ia:case La:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Da:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ua:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Na:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Fa:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case za:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Ba:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Oa:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case ka:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Va:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Ha:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Ga:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Wa:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Xa:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case qa:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Ya:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Za:case $a:case Ja:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Ka:case Qa:return Math.ceil(s/4)*Math.ceil(t/4)*8;case ja:case tc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Up(s){switch(s){case Hn:case Dl:return{byteLength:1,components:1};case Hs:case Ul:case Ii:return{byteLength:2,components:1};case ba:case Sa:return{byteLength:2,components:4};case Gn:case Ma:case vn:return{byteLength:4,components:1};case Nl:case Fl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Uf(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Np(s){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var Fp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zp=`#ifdef USE_ALPHAHASH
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
#endif`,Bp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Op=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Gp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wp=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Xp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$p=`#ifdef USE_IRIDESCENCE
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
#endif`,Jp=`#ifdef USE_BUMPMAP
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
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,em=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,nm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,im=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,sm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,rm=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,om=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,am=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,cm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,um=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fm="gl_FragColor = linearToOutputTexel( gl_FragColor );",dm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,mm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,gm=`#ifdef USE_ENVMAP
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
#endif`,xm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ym=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,_m=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,wm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Am=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,Rm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Cm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Im=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Um=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Nm=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Fm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,zm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Om=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,km=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xm=`#if defined( USE_POINTS_UV )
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
#endif`,qm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ym=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$m=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Jm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Km=`#ifdef USE_MORPHTARGETS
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
#endif`,Qm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,t0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,e0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,s0=`#ifdef USE_NORMALMAP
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
#endif`,r0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,o0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,a0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,c0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,l0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,h0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,u0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,f0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,d0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,p0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,m0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,g0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,x0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,y0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,_0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,v0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,M0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,b0=`#ifdef USE_SKINNING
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
#endif`,S0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,w0=`#ifdef USE_SKINNING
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
#endif`,T0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,E0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,A0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,R0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,C0=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,P0=`#ifdef USE_TRANSMISSION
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
#endif`,I0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,N0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,F0=`uniform sampler2D t2D;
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
}`,z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V0=`#include <common>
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
}`,H0=`#if DEPTH_PACKING == 3200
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
}`,G0=`#define DISTANCE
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
}`,W0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,X0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,q0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y0=`uniform float scale;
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
}`,Z0=`uniform vec3 diffuse;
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
}`,$0=`#include <common>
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
}`,J0=`uniform vec3 diffuse;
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
}`,K0=`#define LAMBERT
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
}`,Q0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,j0=`#define MATCAP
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
}`,tg=`#define MATCAP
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
}`,eg=`#define NORMAL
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
}`,ng=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ig=`#define PHONG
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
}`,sg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,rg=`#define STANDARD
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
}`,og=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,ag=`#define TOON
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
}`,cg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,lg=`uniform float size;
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
}`,hg=`uniform vec3 diffuse;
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
}`,ug=`#include <common>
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
}`,fg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,dg=`uniform float rotation;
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
}`,pg=`uniform vec3 diffuse;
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
}`,Ht={alphahash_fragment:Fp,alphahash_pars_fragment:zp,alphamap_fragment:Bp,alphamap_pars_fragment:Op,alphatest_fragment:kp,alphatest_pars_fragment:Vp,aomap_fragment:Hp,aomap_pars_fragment:Gp,batching_pars_vertex:Wp,batching_vertex:Xp,begin_vertex:qp,beginnormal_vertex:Yp,bsdfs:Zp,iridescence_fragment:$p,bumpmap_pars_fragment:Jp,clipping_planes_fragment:Kp,clipping_planes_pars_fragment:Qp,clipping_planes_pars_vertex:jp,clipping_planes_vertex:tm,color_fragment:em,color_pars_fragment:nm,color_pars_vertex:im,color_vertex:sm,common:rm,cube_uv_reflection_fragment:om,defaultnormal_vertex:am,displacementmap_pars_vertex:cm,displacementmap_vertex:lm,emissivemap_fragment:hm,emissivemap_pars_fragment:um,colorspace_fragment:fm,colorspace_pars_fragment:dm,envmap_fragment:pm,envmap_common_pars_fragment:mm,envmap_pars_fragment:gm,envmap_pars_vertex:xm,envmap_physical_pars_fragment:Rm,envmap_vertex:ym,fog_vertex:_m,fog_pars_vertex:vm,fog_fragment:Mm,fog_pars_fragment:bm,gradientmap_pars_fragment:Sm,lightmap_pars_fragment:wm,lights_lambert_fragment:Tm,lights_lambert_pars_fragment:Em,lights_pars_begin:Am,lights_toon_fragment:Cm,lights_toon_pars_fragment:Pm,lights_phong_fragment:Im,lights_phong_pars_fragment:Lm,lights_physical_fragment:Dm,lights_physical_pars_fragment:Um,lights_fragment_begin:Nm,lights_fragment_maps:Fm,lights_fragment_end:zm,logdepthbuf_fragment:Bm,logdepthbuf_pars_fragment:Om,logdepthbuf_pars_vertex:km,logdepthbuf_vertex:Vm,map_fragment:Hm,map_pars_fragment:Gm,map_particle_fragment:Wm,map_particle_pars_fragment:Xm,metalnessmap_fragment:qm,metalnessmap_pars_fragment:Ym,morphinstance_vertex:Zm,morphcolor_vertex:$m,morphnormal_vertex:Jm,morphtarget_pars_vertex:Km,morphtarget_vertex:Qm,normal_fragment_begin:jm,normal_fragment_maps:t0,normal_pars_fragment:e0,normal_pars_vertex:n0,normal_vertex:i0,normalmap_pars_fragment:s0,clearcoat_normal_fragment_begin:r0,clearcoat_normal_fragment_maps:o0,clearcoat_pars_fragment:a0,iridescence_pars_fragment:c0,opaque_fragment:l0,packing:h0,premultiplied_alpha_fragment:u0,project_vertex:f0,dithering_fragment:d0,dithering_pars_fragment:p0,roughnessmap_fragment:m0,roughnessmap_pars_fragment:g0,shadowmap_pars_fragment:x0,shadowmap_pars_vertex:y0,shadowmap_vertex:_0,shadowmask_pars_fragment:v0,skinbase_vertex:M0,skinning_pars_vertex:b0,skinning_vertex:S0,skinnormal_vertex:w0,specularmap_fragment:T0,specularmap_pars_fragment:E0,tonemapping_fragment:A0,tonemapping_pars_fragment:R0,transmission_fragment:C0,transmission_pars_fragment:P0,uv_pars_fragment:I0,uv_pars_vertex:L0,uv_vertex:D0,worldpos_vertex:U0,background_vert:N0,background_frag:F0,backgroundCube_vert:z0,backgroundCube_frag:B0,cube_vert:O0,cube_frag:k0,depth_vert:V0,depth_frag:H0,distanceRGBA_vert:G0,distanceRGBA_frag:W0,equirect_vert:X0,equirect_frag:q0,linedashed_vert:Y0,linedashed_frag:Z0,meshbasic_vert:$0,meshbasic_frag:J0,meshlambert_vert:K0,meshlambert_frag:Q0,meshmatcap_vert:j0,meshmatcap_frag:tg,meshnormal_vert:eg,meshnormal_frag:ng,meshphong_vert:ig,meshphong_frag:sg,meshphysical_vert:rg,meshphysical_frag:og,meshtoon_vert:ag,meshtoon_frag:cg,points_vert:lg,points_frag:hg,shadow_vert:ug,shadow_frag:fg,sprite_vert:dg,sprite_frag:pg},at={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Dt},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Dt}},envmap:{envMap:{value:null},envMapRotation:{value:new Dt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Dt},normalScale:{value:new Lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0},uvTransform:{value:new Dt}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new Lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Dt},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0}}},Xn={basic:{uniforms:qe([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:qe([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Zt(0)}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:qe([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:qe([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:qe([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new Zt(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:qe([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:qe([at.points,at.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:qe([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:qe([at.common,at.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:qe([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:qe([at.sprite,at.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new Dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Dt}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distanceRGBA:{uniforms:qe([at.common,at.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distanceRGBA_vert,fragmentShader:Ht.distanceRGBA_frag},shadow:{uniforms:qe([at.lights,at.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};Xn.physical={uniforms:qe([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Dt},clearcoatNormalScale:{value:new Lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Dt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Dt},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Dt},transmissionSamplerSize:{value:new Lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Dt},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Dt},anisotropyVector:{value:new Lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Dt}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};var ec={r:0,b:0,g:0},ss=new _n,mg=new kt;function gg(s,t,e,n,i,r,o){let a=new Zt(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?e:t).get(_)),_}function x(v){let _=!1,M=g(v);M===null?p(a,c):M&&M.isColor&&(p(M,1),_=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(v,_){let M=g(_);M&&(M.isCubeTexture||M.mapping===kr)?(h===void 0&&(h=new be(new Os(1,1,1),new Ne({name:"BackgroundCubeMaterial",uniforms:is(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,w,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ss.copy(_.backgroundRotation),ss.x*=-1,ss.y*=-1,ss.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ss.y*=-1,ss.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(mg.makeRotationFromEuler(ss)),h.material.toneMapped=Jt.getTransfer(M.colorSpace)!==se,(u!==M||f!==M.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=M,f=M.version,d=s.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new be(new On(2,2),new Ne({name:"BackgroundMaterial",uniforms:is(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Jt.getTransfer(M.colorSpace)!==se,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=M,f=M.version,d=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,_){v.getRGB(ec,Gl(s)),n.buffers.color.setClear(ec.r,ec.g,ec.b,_,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:x,addToRenderList:m,dispose:y}}function xg(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(b,C,P,U,N){let O=!1,k=u(U,P,C);r!==k&&(r=k,l(r.object)),O=d(b,U,P,N),O&&g(b,U,P,N),N!==null&&t.update(N,s.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,_(b,C,P,U),N!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function c(){return s.createVertexArray()}function l(b){return s.bindVertexArray(b)}function h(b){return s.deleteVertexArray(b)}function u(b,C,P){let U=P.wireframe===!0,N=n[b.id];N===void 0&&(N={},n[b.id]=N);let O=N[C.id];O===void 0&&(O={},N[C.id]=O);let k=O[U];return k===void 0&&(k=f(c()),O[U]=k),k}function f(b){let C=[],P=[],U=[];for(let N=0;N<e;N++)C[N]=0,P[N]=0,U[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:P,attributeDivisors:U,object:b,attributes:{},index:null}}function d(b,C,P,U){let N=r.attributes,O=C.attributes,k=0,Z=P.getAttributes();for(let H in Z)if(Z[H].location>=0){let lt=N[H],ft=O[H];if(ft===void 0&&(H==="instanceMatrix"&&b.instanceMatrix&&(ft=b.instanceMatrix),H==="instanceColor"&&b.instanceColor&&(ft=b.instanceColor)),lt===void 0||lt.attribute!==ft||ft&&lt.data!==ft.data)return!0;k++}return r.attributesNum!==k||r.index!==U}function g(b,C,P,U){let N={},O=C.attributes,k=0,Z=P.getAttributes();for(let H in Z)if(Z[H].location>=0){let lt=O[H];lt===void 0&&(H==="instanceMatrix"&&b.instanceMatrix&&(lt=b.instanceMatrix),H==="instanceColor"&&b.instanceColor&&(lt=b.instanceColor));let ft={};ft.attribute=lt,lt&&lt.data&&(ft.data=lt.data),N[H]=ft,k++}r.attributes=N,r.attributesNum=k,r.index=U}function x(){let b=r.newAttributes;for(let C=0,P=b.length;C<P;C++)b[C]=0}function m(b){p(b,0)}function p(b,C){let P=r.newAttributes,U=r.enabledAttributes,N=r.attributeDivisors;P[b]=1,U[b]===0&&(s.enableVertexAttribArray(b),U[b]=1),N[b]!==C&&(s.vertexAttribDivisor(b,C),N[b]=C)}function y(){let b=r.newAttributes,C=r.enabledAttributes;for(let P=0,U=C.length;P<U;P++)C[P]!==b[P]&&(s.disableVertexAttribArray(P),C[P]=0)}function v(b,C,P,U,N,O,k){k===!0?s.vertexAttribIPointer(b,C,P,N,O):s.vertexAttribPointer(b,C,P,U,N,O)}function _(b,C,P,U){x();let N=U.attributes,O=P.getAttributes(),k=C.defaultAttributeValues;for(let Z in O){let H=O[Z];if(H.location>=0){let et=N[Z];if(et===void 0&&(Z==="instanceMatrix"&&b.instanceMatrix&&(et=b.instanceMatrix),Z==="instanceColor"&&b.instanceColor&&(et=b.instanceColor)),et!==void 0){let lt=et.normalized,ft=et.itemSize,Nt=t.get(et);if(Nt===void 0)continue;let Kt=Nt.buffer,ae=Nt.type,Wt=Nt.bytesPerElement,Y=ae===s.INT||ae===s.UNSIGNED_INT||et.gpuType===Ma;if(et.isInterleavedBufferAttribute){let J=et.data,pt=J.stride,Ct=et.offset;if(J.isInstancedInterleavedBuffer){for(let Mt=0;Mt<H.locationSize;Mt++)p(H.location+Mt,J.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Mt=0;Mt<H.locationSize;Mt++)m(H.location+Mt);s.bindBuffer(s.ARRAY_BUFFER,Kt);for(let Mt=0;Mt<H.locationSize;Mt++)v(H.location+Mt,ft/H.locationSize,ae,lt,pt*Wt,(Ct+ft/H.locationSize*Mt)*Wt,Y)}else{if(et.isInstancedBufferAttribute){for(let J=0;J<H.locationSize;J++)p(H.location+J,et.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let J=0;J<H.locationSize;J++)m(H.location+J);s.bindBuffer(s.ARRAY_BUFFER,Kt);for(let J=0;J<H.locationSize;J++)v(H.location+J,ft/H.locationSize,ae,lt,ft*Wt,ft/H.locationSize*J*Wt,Y)}}else if(k!==void 0){let lt=k[Z];if(lt!==void 0)switch(lt.length){case 2:s.vertexAttrib2fv(H.location,lt);break;case 3:s.vertexAttrib3fv(H.location,lt);break;case 4:s.vertexAttrib4fv(H.location,lt);break;default:s.vertexAttrib1fv(H.location,lt)}}}}y()}function M(){R();for(let b in n){let C=n[b];for(let P in C){let U=C[P];for(let N in U)h(U[N].object),delete U[N];delete C[P]}delete n[b]}}function T(b){if(n[b.id]===void 0)return;let C=n[b.id];for(let P in C){let U=C[P];for(let N in U)h(U[N].object),delete U[N];delete C[P]}delete n[b.id]}function w(b){for(let C in n){let P=n[C];if(P[b.id]===void 0)continue;let U=P[b.id];for(let N in U)h(U[N].object),delete U[N];delete P[b.id]}}function R(){S(),o=!0,r!==i&&(r=i,l(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:R,resetDefaultState:S,dispose:M,releaseStatesOfGeometry:T,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function yg(s,t,e){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function _g(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(w){return!(w!==tn&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let R=w===Ii&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Hn&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==vn&&!R)}function c(w){if(w==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,T=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:M,maxSamples:T}}function vg(s){let t=this,e=null,n=0,i=!1,r=!1,o=new je,a=new Dt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):l();else{let y=r?0:n,v=y*4,_=p.clippingState||null;c.value=_,_=h(g,f,v,d);for(let M=0;M!==v;++M)_[M]=e[M];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=d+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,_=d;v!==x;++v,_+=4)o.copy(u[v]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Mg(s){let t=new WeakMap;function e(o,a){return a===ya?o.mapping=es:a===_a&&(o.mapping=ns),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ya||a===_a)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Jo(c.height);return l.fromEquirectangularTexture(s,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var qs=4,uf=[.125,.215,.35,.446,.526,.582],as=20,Yl=new la,ff=new Zt,Zl=null,$l=0,Jl=0,Kl=!1,os=(1+Math.sqrt(5))/2,Xs=1/os,df=[new L(-os,Xs,0),new L(os,Xs,0),new L(-Xs,0,os),new L(Xs,0,os),new L(0,os,-Xs),new L(0,os,Xs),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],bg=new L,sc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){let{size:o=256,position:a=bg}=r;Zl=this._renderer.getRenderTarget(),$l=this._renderer.getActiveCubeFace(),Jl=this._renderer.getActiveMipmapLevel(),Kl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,i,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Zl,$l,Jl),this._renderer.xr.enabled=Kl,t.scissorTest=!1,nc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===es||t.mapping===ns?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Zl=this._renderer.getRenderTarget(),$l=this._renderer.getActiveCubeFace(),Jl=this._renderer.getActiveMipmapLevel(),Kl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:We,minFilter:We,generateMipmaps:!1,type:Ii,format:tn,colorSpace:oi,depthBuffer:!1},i=pf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Sg(r)),this._blurMaterial=wg(r,t,e)}return i}_compileMaterial(t){let e=new be(this._lodPlanes[0],t);this._renderer.compile(e,Yl)}_sceneToCubeUV(t,e,n,i,r){let c=new De(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(ff),u.toneMapping=ui,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let x=new Pr({name:"PMREM.Background",side:ke,depthWrite:!1,depthTest:!1}),m=new be(new Os,x),p=!1,y=t.background;y?y.isColor&&(x.color.copy(y),t.background=null,p=!0):(x.color.copy(ff),p=!0);for(let v=0;v<6;v++){let _=v%3;_===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[v],r.y,r.z)):_===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[v]));let M=this._cubeSize;nc(i,_*M,v>2?M:0,M,M),u.setRenderTarget(i),p&&u.render(m,c),u.render(t,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=y}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===es||t.mapping===ns;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=gf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mf());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new be(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;nc(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Yl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=df[(i-r-1)%df.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new be(this._lodPlanes[i],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*as-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):as;m>as&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${as}`);let p=[],y=0;for(let w=0;w<as;++w){let R=w/x,S=Math.exp(-R*R/2);p.push(S),w===0?y+=S:w<m&&(y+=2*S)}for(let w=0;w<p.length;w++)p[w]=p[w]/y;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-n;let _=this._sizeLods[i],M=3*_*(i>v-qs?i-v+qs:0),T=4*(this._cubeSize-_);nc(e,M,T,3*_,2*_),c.setRenderTarget(e),c.render(u,Yl)}};function Sg(s){let t=[],e=[],n=[],i=s,r=s-qs+1+uf.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let c=1/a;o>s-qs?c=uf[o-s+qs-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,y=new Float32Array(x*g*d),v=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let T=0;T<d;T++){let w=T%3*2/3-1,R=T>2?0:-1,S=[w,R,0,w+2/3,R,0,w+2/3,R+1,0,w,R,0,w+2/3,R+1,0,w,R+1,0];y.set(S,x*g*T),v.set(f,m*g*T);let b=[T,T,T,T,T,T];_.set(b,p*g*T)}let M=new Be;M.setAttribute("position",new Gt(y,x)),M.setAttribute("uv",new Gt(v,m)),M.setAttribute("faceIndex",new Gt(_,p)),t.push(M),i>qs&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function pf(s,t,e){let n=new ln(s,t,e);return n.texture.mapping=kr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function nc(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function wg(s,t,e){let n=new Float32Array(as),i=new L(0,1,0);return new Ne({name:"SphericalGaussianBlur",defines:{n:as,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ah(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function mf(){return new Ne({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ah(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function gf(){return new Ne({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ah(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function ah(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Tg(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===ya||c===_a,h=c===es||c===ns;if(l||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new sc(s)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new sc(s)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Eg(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&zs("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Ag(s,t,e,n){let i={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete i[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)t.update(f[d],s.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let y=d.array;x=d.version;for(let v=0,_=y.length;v<_;v+=3){let M=y[v+0],T=y[v+1],w=y[v+2];f.push(M,T,T,w,w,M)}}else if(g!==void 0){let y=g.array;x=g.version;for(let v=0,_=y.length/3-1;v<_;v+=3){let M=v+0,T=v+1,w=v+2;f.push(M,T,T,w,w,M)}}else return;let m=new(Hl(f)?Lr:Ir)(f,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Rg(s,t,e){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){s.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,g){g!==0&&(s.drawElementsInstanced(n,d,r,f*o,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let p=0;for(let y=0;y<g;y++)p+=d[y]*x[y];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Cg(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Pg(s,t,e){let n=new WeakMap,i=new me;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let S=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;d===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let _=a.attributes.position.count*v,M=1;_>t.maxTextureSize&&(M=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let T=new Float32Array(_*M*4*u),w=new Ki(T,_,M,u);w.type=vn,w.needsUpdate=!0;let R=v*4;for(let b=0;b<u;b++){let C=m[b],P=p[b],U=y[b],N=_*M*4*b;for(let O=0;O<C.count;O++){let k=O*R;d===!0&&(i.fromBufferAttribute(C,O),T[N+k+0]=i.x,T[N+k+1]=i.y,T[N+k+2]=i.z,T[N+k+3]=0),g===!0&&(i.fromBufferAttribute(P,O),T[N+k+4]=i.x,T[N+k+5]=i.y,T[N+k+6]=i.z,T[N+k+7]=0),x===!0&&(i.fromBufferAttribute(U,O),T[N+k+8]=i.x,T[N+k+9]=i.y,T[N+k+10]=i.z,T[N+k+11]=U.itemSize===4?i.w:1)}}f={count:u,texture:w,size:new Lt(_,M)},n.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Ig(s,t,e,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(i.get(u)!==l&&(t.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return u}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Nf=new Xe,xf=new ji(1,1),Ff=new Ki,zf=new Zo,Bf=new Dr,yf=[],_f=[],vf=new Float32Array(16),Mf=new Float32Array(9),bf=new Float32Array(4);function Zs(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=yf[i];if(r===void 0&&(r=new Float32Array(i),yf[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Ce(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Pe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function ac(s,t){let e=_f[t];e===void 0&&(e=new Int32Array(t),_f[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Lg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Dg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;s.uniform2fv(this.addr,t),Pe(e,t)}}function Ug(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;s.uniform3fv(this.addr,t),Pe(e,t)}}function Ng(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;s.uniform4fv(this.addr,t),Pe(e,t)}}function Fg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Pe(e,t)}else{if(Ce(e,n))return;bf.set(n),s.uniformMatrix2fv(this.addr,!1,bf),Pe(e,n)}}function zg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Pe(e,t)}else{if(Ce(e,n))return;Mf.set(n),s.uniformMatrix3fv(this.addr,!1,Mf),Pe(e,n)}}function Bg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Pe(e,t)}else{if(Ce(e,n))return;vf.set(n),s.uniformMatrix4fv(this.addr,!1,vf),Pe(e,n)}}function Og(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function kg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;s.uniform2iv(this.addr,t),Pe(e,t)}}function Vg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;s.uniform3iv(this.addr,t),Pe(e,t)}}function Hg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;s.uniform4iv(this.addr,t),Pe(e,t)}}function Gg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Wg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;s.uniform2uiv(this.addr,t),Pe(e,t)}}function Xg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;s.uniform3uiv(this.addr,t),Pe(e,t)}}function qg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;s.uniform4uiv(this.addr,t),Pe(e,t)}}function Yg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(xf.compareFunction=Vl,r=xf):r=Nf,e.setTexture2D(t||r,i)}function Zg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||zf,i)}function $g(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Bf,i)}function Jg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Ff,i)}function Kg(s){switch(s){case 5126:return Lg;case 35664:return Dg;case 35665:return Ug;case 35666:return Ng;case 35674:return Fg;case 35675:return zg;case 35676:return Bg;case 5124:case 35670:return Og;case 35667:case 35671:return kg;case 35668:case 35672:return Vg;case 35669:case 35673:return Hg;case 5125:return Gg;case 36294:return Wg;case 36295:return Xg;case 36296:return qg;case 35678:case 36198:case 36298:case 36306:case 35682:return Yg;case 35679:case 36299:case 36307:return Zg;case 35680:case 36300:case 36308:case 36293:return $g;case 36289:case 36303:case 36311:case 36292:return Jg}}function Qg(s,t){s.uniform1fv(this.addr,t)}function jg(s,t){let e=Zs(t,this.size,2);s.uniform2fv(this.addr,e)}function tx(s,t){let e=Zs(t,this.size,3);s.uniform3fv(this.addr,e)}function ex(s,t){let e=Zs(t,this.size,4);s.uniform4fv(this.addr,e)}function nx(s,t){let e=Zs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function ix(s,t){let e=Zs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function sx(s,t){let e=Zs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function rx(s,t){s.uniform1iv(this.addr,t)}function ox(s,t){s.uniform2iv(this.addr,t)}function ax(s,t){s.uniform3iv(this.addr,t)}function cx(s,t){s.uniform4iv(this.addr,t)}function lx(s,t){s.uniform1uiv(this.addr,t)}function hx(s,t){s.uniform2uiv(this.addr,t)}function ux(s,t){s.uniform3uiv(this.addr,t)}function fx(s,t){s.uniform4uiv(this.addr,t)}function dx(s,t,e){let n=this.cache,i=t.length,r=ac(e,i);Ce(n,r)||(s.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Nf,r[o])}function px(s,t,e){let n=this.cache,i=t.length,r=ac(e,i);Ce(n,r)||(s.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||zf,r[o])}function mx(s,t,e){let n=this.cache,i=t.length,r=ac(e,i);Ce(n,r)||(s.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Bf,r[o])}function gx(s,t,e){let n=this.cache,i=t.length,r=ac(e,i);Ce(n,r)||(s.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Ff,r[o])}function xx(s){switch(s){case 5126:return Qg;case 35664:return jg;case 35665:return tx;case 35666:return ex;case 35674:return nx;case 35675:return ix;case 35676:return sx;case 5124:case 35670:return rx;case 35667:case 35671:return ox;case 35668:case 35672:return ax;case 35669:case 35673:return cx;case 5125:return lx;case 36294:return hx;case 36295:return ux;case 36296:return fx;case 35678:case 36198:case 36298:case 36306:case 35682:return dx;case 35679:case 36299:case 36307:return px;case 35680:case 36300:case 36308:case 36293:return mx;case 36289:case 36303:case 36311:case 36292:return gx}}var jl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Kg(e.type)}},th=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=xx(e.type)}},eh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},Ql=/(\w+)(\])?(\[|\.)?/g;function Sf(s,t){s.seq.push(t),s.map[t.id]=t}function yx(s,t,e){let n=s.name,i=n.length;for(Ql.lastIndex=0;;){let r=Ql.exec(n),o=Ql.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Sf(e,l===void 0?new jl(a,s,t):new th(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new eh(a),Sf(e,u)),e=u}}}var Ys=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);yx(r,o,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function wf(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var _x=37297,vx=0;function Mx(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Tf=new Dt;function bx(s){Jt._getMatrix(Tf,Jt.workingColorSpace,s);let t=`mat3( ${Tf.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(s)){case Er:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Ef(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Mx(s.getShaderSource(t),a)}else return r}function Sx(s,t){let e=bx(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function wx(s,t){let e;switch(t){case ku:e="Linear";break;case Vu:e="Reinhard";break;case Hu:e="Cineon";break;case Gu:e="ACESFilmic";break;case Xu:e="AgX";break;case qu:e="Neutral";break;case Wu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ic=new L;function Tx(){Jt.getLuminanceCoefficients(ic);let s=ic.x.toFixed(4),t=ic.y.toFixed(4),e=ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ex(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yr).join(`
`)}function Ax(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Rx(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Yr(s){return s!==""}function Af(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Rf(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Cx=/^[ \t]*#include +<([\w\d./]+)>/gm;function nh(s){return s.replace(Cx,Ix)}var Px=new Map;function Ix(s,t){let e=Ht[t];if(e===void 0){let n=Px.get(t);if(n!==void 0)e=Ht[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return nh(e)}var Lx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cf(s){return s.replace(Lx,Dx)}function Dx(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Pf(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function Ux(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Rl?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===_u?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===kn&&(t="SHADOWMAP_TYPE_VSM"),t}function Nx(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case es:case ns:t="ENVMAP_TYPE_CUBE";break;case kr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Fx(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===ns&&(t="ENVMAP_MODE_REFRACTION"),t}function zx(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Il:t="ENVMAP_BLENDING_MULTIPLY";break;case Bu:t="ENVMAP_BLENDING_MIX";break;case Ou:t="ENVMAP_BLENDING_ADD";break}return t}function Bx(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Ox(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Ux(e),l=Nx(e),h=Fx(e),u=zx(e),f=Bx(e),d=Ex(e),g=Ax(r),x=i.createProgram(),m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Yr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Yr).join(`
`),p.length>0&&(p+=`
`)):(m=[Pf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yr).join(`
`),p=[Pf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ui?"#define TONE_MAPPING":"",e.toneMapping!==ui?Ht.tonemapping_pars_fragment:"",e.toneMapping!==ui?wx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,Sx("linearToOutputTexel",e.outputColorSpace),Tx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Yr).join(`
`)),o=nh(o),o=Af(o,e),o=Rf(o,e),a=nh(a),a=Af(a,e),a=Rf(a,e),o=Cf(o),a=Cf(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Wn?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Wn?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=y+m+o,_=y+p+a,M=wf(i,i.VERTEX_SHADER,v),T=wf(i,i.FRAGMENT_SHADER,_);i.attachShader(x,M),i.attachShader(x,T),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function w(C){if(s.debug.checkShaderErrors){let P=i.getProgramInfoLog(x)||"",U=i.getShaderInfoLog(M)||"",N=i.getShaderInfoLog(T)||"",O=P.trim(),k=U.trim(),Z=N.trim(),H=!0,et=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,M,T);else{let lt=Ef(i,M,"vertex"),ft=Ef(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+O+`
`+lt+`
`+ft)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(k===""||Z==="")&&(et=!1);et&&(C.diagnostics={runnable:H,programLog:O,vertexShader:{log:k,prefix:m},fragmentShader:{log:Z,prefix:p}})}i.deleteShader(M),i.deleteShader(T),R=new Ys(i,x),S=Rx(i,x)}let R;this.getUniforms=function(){return R===void 0&&w(this),R};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(x,_x)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=vx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=T,this}var kx=0,ih=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new sh(t),e.set(t,n)),n}},sh=class{constructor(t){this.id=kx++,this.code=t,this.usedTimes=0}};function Vx(s,t,e,n,i,r,o){let a=new Cr,c=new ih,l=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,b,C,P,U){let N=P.fog,O=U.geometry,k=S.isMeshStandardMaterial?P.environment:null,Z=(S.isMeshStandardMaterial?e:t).get(S.envMap||k),H=Z&&Z.mapping===kr?Z.image.height:null,et=g[S.type];S.precision!==null&&(d=i.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let lt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ft=lt!==void 0?lt.length:0,Nt=0;O.morphAttributes.position!==void 0&&(Nt=1),O.morphAttributes.normal!==void 0&&(Nt=2),O.morphAttributes.color!==void 0&&(Nt=3);let Kt,ae,Wt,Y;if(et){let ne=Xn[et];Kt=ne.vertexShader,ae=ne.fragmentShader}else Kt=S.vertexShader,ae=S.fragmentShader,c.update(S),Wt=c.getVertexShaderID(S),Y=c.getFragmentShaderID(S);let J=s.getRenderTarget(),pt=s.state.buffers.depth.getReversed(),Ct=U.isInstancedMesh===!0,Mt=U.isBatchedMesh===!0,qt=!!S.map,Ae=!!S.matcap,D=!!Z,ge=!!S.aoMap,zt=!!S.lightMap,Pt=!!S.bumpMap,yt=!!S.normalMap,xe=!!S.displacementMap,_t=!!S.emissiveMap,Vt=!!S.metalnessMap,Ie=!!S.roughnessMap,we=S.anisotropy>0,I=S.clearcoat>0,E=S.dispersion>0,V=S.iridescence>0,q=S.sheen>0,K=S.transmission>0,X=we&&!!S.anisotropyMap,wt=I&&!!S.clearcoatMap,st=I&&!!S.clearcoatNormalMap,vt=I&&!!S.clearcoatRoughnessMap,bt=V&&!!S.iridescenceMap,nt=V&&!!S.iridescenceThicknessMap,ut=q&&!!S.sheenColorMap,Rt=q&&!!S.sheenRoughnessMap,St=!!S.specularMap,ct=!!S.specularColorMap,Bt=!!S.specularIntensityMap,F=K&&!!S.transmissionMap,it=K&&!!S.thicknessMap,ot=!!S.gradientMap,mt=!!S.alphaMap,j=S.alphaTest>0,$=!!S.alphaHash,xt=!!S.extensions,Ft=ui;S.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Ft=s.toneMapping);let fe={shaderID:et,shaderType:S.type,shaderName:S.name,vertexShader:Kt,fragmentShader:ae,defines:S.defines,customVertexShaderID:Wt,customFragmentShaderID:Y,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:Mt,batchingColor:Mt&&U._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&U.instanceColor!==null,instancingMorph:Ct&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:J===null?s.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:oi,alphaToCoverage:!!S.alphaToCoverage,map:qt,matcap:Ae,envMap:D,envMapMode:D&&Z.mapping,envMapCubeUVHeight:H,aoMap:ge,lightMap:zt,bumpMap:Pt,normalMap:yt,displacementMap:f&&xe,emissiveMap:_t,normalMapObjectSpace:yt&&S.normalMapType===Ku,normalMapTangentSpace:yt&&S.normalMapType===Ju,metalnessMap:Vt,roughnessMap:Ie,anisotropy:we,anisotropyMap:X,clearcoat:I,clearcoatMap:wt,clearcoatNormalMap:st,clearcoatRoughnessMap:vt,dispersion:E,iridescence:V,iridescenceMap:bt,iridescenceThicknessMap:nt,sheen:q,sheenColorMap:ut,sheenRoughnessMap:Rt,specularMap:St,specularColorMap:ct,specularIntensityMap:Bt,transmission:K,transmissionMap:F,thicknessMap:it,gradientMap:ot,opaque:S.transparent===!1&&S.blending===$i&&S.alphaToCoverage===!1,alphaMap:mt,alphaTest:j,alphaHash:$,combine:S.combine,mapUv:qt&&x(S.map.channel),aoMapUv:ge&&x(S.aoMap.channel),lightMapUv:zt&&x(S.lightMap.channel),bumpMapUv:Pt&&x(S.bumpMap.channel),normalMapUv:yt&&x(S.normalMap.channel),displacementMapUv:xe&&x(S.displacementMap.channel),emissiveMapUv:_t&&x(S.emissiveMap.channel),metalnessMapUv:Vt&&x(S.metalnessMap.channel),roughnessMapUv:Ie&&x(S.roughnessMap.channel),anisotropyMapUv:X&&x(S.anisotropyMap.channel),clearcoatMapUv:wt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:st&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:vt&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Rt&&x(S.sheenRoughnessMap.channel),specularMapUv:St&&x(S.specularMap.channel),specularColorMapUv:ct&&x(S.specularColorMap.channel),specularIntensityMapUv:Bt&&x(S.specularIntensityMap.channel),transmissionMapUv:F&&x(S.transmissionMap.channel),thicknessMapUv:it&&x(S.thicknessMap.channel),alphaMapUv:mt&&x(S.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(yt||we),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!O.attributes.uv&&(qt||mt),fog:!!N,useFog:S.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:pt,skinning:U.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:Nt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ft,decodeVideoTexture:qt&&S.map.isVideoTexture===!0&&Jt.getTransfer(S.map.colorSpace)===se,decodeVideoTextureEmissive:_t&&S.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(S.emissiveMap.colorSpace)===se,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Te,flipSided:S.side===ke,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:xt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xt&&S.extensions.multiDraw===!0||Mt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return fe.vertexUv1s=l.has(1),fe.vertexUv2s=l.has(2),fe.vertexUv3s=l.has(3),l.clear(),fe}function p(S){let b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(let C in S.defines)b.push(C),b.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(y(b,S),v(b,S),b.push(s.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function y(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function v(S,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){let b=g[S.type],C;if(b){let P=Xn[b];C=lf.clone(P.uniforms)}else C=S.uniforms;return C}function M(S,b){let C;for(let P=0,U=h.length;P<U;P++){let N=h[P];if(N.cacheKey===b){C=N,++C.usedTimes;break}}return C===void 0&&(C=new Ox(s,b,S,r),h.push(C)),C}function T(S){if(--S.usedTimes===0){let b=h.indexOf(S);h[b]=h[h.length-1],h.pop(),S.destroy()}}function w(S){c.remove(S)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:M,releaseProgram:T,releaseShaderCache:w,programs:h,dispose:R}}function Hx(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Gx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function If(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Lf(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,f,d,g,x,m){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},s[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):e.push(p)}function c(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||Gx),n.length>1&&n.sort(f||If),i.length>1&&i.sort(f||If)}function h(){for(let u=t,f=s.length;u<f;u++){let d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function Wx(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new Lf,s.set(n,[o])):i>=r.length?(o=new Lf,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function Xx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Zt};break;case"SpotLight":e={position:new L,direction:new L,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new L,halfWidth:new L,halfHeight:new L};break}return s[t.id]=e,e}}}function qx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Yx=0;function Zx(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function $x(s){let t=new Xx,e=qx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);let i=new L,r=new kt,o=new kt;function a(l){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,y=0,v=0,_=0,M=0,T=0,w=0;l.sort(Zx);for(let S=0,b=l.length;S<b;S++){let C=l[S],P=C.color,U=C.intensity,N=C.distance,O=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=P.r*U,u+=P.g*U,f+=P.b*U;else if(C.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(C.sh.coefficients[k],U);w++}else if(C.isDirectionalLight){let k=t.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Z=C.shadow,H=e.get(C);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,n.directionalShadow[d]=H,n.directionalShadowMap[d]=O,n.directionalShadowMatrix[d]=C.shadow.matrix,y++}n.directional[d]=k,d++}else if(C.isSpotLight){let k=t.get(C);k.position.setFromMatrixPosition(C.matrixWorld),k.color.copy(P).multiplyScalar(U),k.distance=N,k.coneCos=Math.cos(C.angle),k.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),k.decay=C.decay,n.spot[x]=k;let Z=C.shadow;if(C.map&&(n.spotLightMap[M]=C.map,M++,Z.updateMatrices(C),C.castShadow&&T++),n.spotLightMatrix[x]=Z.matrix,C.castShadow){let H=e.get(C);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,n.spotShadow[x]=H,n.spotShadowMap[x]=O,_++}x++}else if(C.isRectAreaLight){let k=t.get(C);k.color.copy(P).multiplyScalar(U),k.halfWidth.set(C.width*.5,0,0),k.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=k,m++}else if(C.isPointLight){let k=t.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),k.distance=C.distance,k.decay=C.decay,C.castShadow){let Z=C.shadow,H=e.get(C);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,H.shadowCameraNear=Z.camera.near,H.shadowCameraFar=Z.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=O,n.pointShadowMatrix[g]=C.shadow.matrix,v++}n.point[g]=k,g++}else if(C.isHemisphereLight){let k=t.get(C);k.skyColor.copy(C.color).multiplyScalar(U),k.groundColor.copy(C.groundColor).multiplyScalar(U),n.hemi[p]=k,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=at.LTC_FLOAT_1,n.rectAreaLTC2=at.LTC_FLOAT_2):(n.rectAreaLTC1=at.LTC_HALF_1,n.rectAreaLTC2=at.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let R=n.hash;(R.directionalLength!==d||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==y||R.numPointShadows!==v||R.numSpotShadows!==_||R.numSpotMaps!==M||R.numLightProbes!==w)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+M-T,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=w,R.directionalLength=d,R.pointLength=g,R.spotLength=x,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=y,R.numPointShadows=v,R.numSpotShadows=_,R.numSpotMaps=M,R.numLightProbes=w,n.version=Yx++)}function c(l,h){let u=0,f=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){let v=l[p];if(v.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),u++}else if(v.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),d++}else if(v.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function Df(s){let t=new $x(s),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Jx(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new Df(s),t.set(i,[a])):r>=o.length?(a=new Df(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Kx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function jx(s,t,e){let n=new Nr,i=new Lt,r=new Lt,o=new me,a=new Qo({depthPacking:$u}),c=new jo,l={},h=e.maxTextureSize,u={[yn]:ke,[ke]:yn,[Te]:Te},f=new Ne({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Lt},radius:{value:4}},vertexShader:Kx,fragmentShader:Qx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Be;g.setAttribute("position",new Gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new be(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rl;let p=this.type;this.render=function(T,w,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let S=s.getRenderTarget(),b=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),P=s.state;P.setBlending(hi),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let U=p!==kn&&this.type===kn,N=p===kn&&this.type!==kn;for(let O=0,k=T.length;O<k;O++){let Z=T[O],H=Z.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);let et=H.getFrameExtents();if(i.multiply(et),r.copy(H.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/et.x),i.x=r.x*et.x,H.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/et.y),i.y=r.y*et.y,H.mapSize.y=r.y)),H.map===null||U===!0||N===!0){let ft=this.type!==kn?{minFilter:ze,magFilter:ze}:{};H.map!==null&&H.map.dispose(),H.map=new ln(i.x,i.y,ft),H.map.texture.name=Z.name+".shadowMap",H.camera.updateProjectionMatrix()}s.setRenderTarget(H.map),s.clear();let lt=H.getViewportCount();for(let ft=0;ft<lt;ft++){let Nt=H.getViewport(ft);o.set(r.x*Nt.x,r.y*Nt.y,r.x*Nt.z,r.y*Nt.w),P.viewport(o),H.updateMatrices(Z,ft),n=H.getFrustum(),_(w,R,H.camera,Z,this.type)}H.isPointLightShadow!==!0&&this.type===kn&&y(H,R),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(S,b,C)};function y(T,w){let R=t.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new ln(i.x,i.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(w,null,R,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(w,null,R,d,x,null)}function v(T,w,R,S){let b=null,C=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)b=C;else if(b=R.isPointLight===!0?c:a,s.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let P=b.uuid,U=w.uuid,N=l[P];N===void 0&&(N={},l[P]=N);let O=N[U];O===void 0&&(O=b.clone(),N[U]=O,w.addEventListener("dispose",M)),b=O}if(b.visible=w.visible,b.wireframe=w.wireframe,S===kn?b.side=w.shadowSide!==null?w.shadowSide:w.side:b.side=w.shadowSide!==null?w.shadowSide:u[w.side],b.alphaMap=w.alphaMap,b.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,b.map=w.map,b.clipShadows=w.clipShadows,b.clippingPlanes=w.clippingPlanes,b.clipIntersection=w.clipIntersection,b.displacementMap=w.displacementMap,b.displacementScale=w.displacementScale,b.displacementBias=w.displacementBias,b.wireframeLinewidth=w.wireframeLinewidth,b.linewidth=w.linewidth,R.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let P=s.properties.get(b);P.light=R}return b}function _(T,w,R,S,b){if(T.visible===!1)return;if(T.layers.test(w.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===kn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);let U=t.update(T),N=T.material;if(Array.isArray(N)){let O=U.groups;for(let k=0,Z=O.length;k<Z;k++){let H=O[k],et=N[H.materialIndex];if(et&&et.visible){let lt=v(T,et,S,b);T.onBeforeShadow(s,T,w,R,U,lt,H),s.renderBufferDirect(R,null,U,lt,T,H),T.onAfterShadow(s,T,w,R,U,lt,H)}}}else if(N.visible){let O=v(T,N,S,b);T.onBeforeShadow(s,T,w,R,U,O,null),s.renderBufferDirect(R,null,U,O,T,null),T.onAfterShadow(s,T,w,R,U,O,null)}}let P=T.children;for(let U=0,N=P.length;U<N;U++)_(P[U],w,R,S,b)}function M(T){T.target.removeEventListener("dispose",M);for(let R in l){let S=l[R],b=T.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}var ty={[ua]:fa,[da]:ga,[pa]:xa,[Ji]:ma,[fa]:ua,[ga]:da,[xa]:pa,[ma]:Ji};function ey(s,t){function e(){let F=!1,it=new me,ot=null,mt=new me(0,0,0,0);return{setMask:function(j){ot!==j&&!F&&(s.colorMask(j,j,j,j),ot=j)},setLocked:function(j){F=j},setClear:function(j,$,xt,Ft,fe){fe===!0&&(j*=Ft,$*=Ft,xt*=Ft),it.set(j,$,xt,Ft),mt.equals(it)===!1&&(s.clearColor(j,$,xt,Ft),mt.copy(it))},reset:function(){F=!1,ot=null,mt.set(-1,0,0,0)}}}function n(){let F=!1,it=!1,ot=null,mt=null,j=null;return{setReversed:function($){if(it!==$){let xt=t.get("EXT_clip_control");$?xt.clipControlEXT(xt.LOWER_LEFT_EXT,xt.ZERO_TO_ONE_EXT):xt.clipControlEXT(xt.LOWER_LEFT_EXT,xt.NEGATIVE_ONE_TO_ONE_EXT),it=$;let Ft=j;j=null,this.setClear(Ft)}},getReversed:function(){return it},setTest:function($){$?J(s.DEPTH_TEST):pt(s.DEPTH_TEST)},setMask:function($){ot!==$&&!F&&(s.depthMask($),ot=$)},setFunc:function($){if(it&&($=ty[$]),mt!==$){switch($){case ua:s.depthFunc(s.NEVER);break;case fa:s.depthFunc(s.ALWAYS);break;case da:s.depthFunc(s.LESS);break;case Ji:s.depthFunc(s.LEQUAL);break;case pa:s.depthFunc(s.EQUAL);break;case ma:s.depthFunc(s.GEQUAL);break;case ga:s.depthFunc(s.GREATER);break;case xa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}mt=$}},setLocked:function($){F=$},setClear:function($){j!==$&&(it&&($=1-$),s.clearDepth($),j=$)},reset:function(){F=!1,ot=null,mt=null,j=null,it=!1}}}function i(){let F=!1,it=null,ot=null,mt=null,j=null,$=null,xt=null,Ft=null,fe=null;return{setTest:function(ne){F||(ne?J(s.STENCIL_TEST):pt(s.STENCIL_TEST))},setMask:function(ne){it!==ne&&!F&&(s.stencilMask(ne),it=ne)},setFunc:function(ne,jn,zn){(ot!==ne||mt!==jn||j!==zn)&&(s.stencilFunc(ne,jn,zn),ot=ne,mt=jn,j=zn)},setOp:function(ne,jn,zn){($!==ne||xt!==jn||Ft!==zn)&&(s.stencilOp(ne,jn,zn),$=ne,xt=jn,Ft=zn)},setLocked:function(ne){F=ne},setClear:function(ne){fe!==ne&&(s.clearStencil(ne),fe=ne)},reset:function(){F=!1,it=null,ot=null,mt=null,j=null,$=null,xt=null,Ft=null,fe=null}}}let r=new e,o=new n,a=new i,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,y=null,v=null,_=null,M=null,T=null,w=new Zt(0,0,0),R=0,S=!1,b=null,C=null,P=null,U=null,N=null,O=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,Z=0,H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(H)[1]),k=Z>=1):H.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),k=Z>=2);let et=null,lt={},ft=s.getParameter(s.SCISSOR_BOX),Nt=s.getParameter(s.VIEWPORT),Kt=new me().fromArray(ft),ae=new me().fromArray(Nt);function Wt(F,it,ot,mt){let j=new Uint8Array(4),$=s.createTexture();s.bindTexture(F,$),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let xt=0;xt<ot;xt++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D(it,0,s.RGBA,1,1,mt,0,s.RGBA,s.UNSIGNED_BYTE,j):s.texImage2D(it+xt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,j);return $}let Y={};Y[s.TEXTURE_2D]=Wt(s.TEXTURE_2D,s.TEXTURE_2D,1),Y[s.TEXTURE_CUBE_MAP]=Wt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[s.TEXTURE_2D_ARRAY]=Wt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Y[s.TEXTURE_3D]=Wt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(s.DEPTH_TEST),o.setFunc(Ji),Pt(!1),yt(Al),J(s.CULL_FACE),ge(hi);function J(F){h[F]!==!0&&(s.enable(F),h[F]=!0)}function pt(F){h[F]!==!1&&(s.disable(F),h[F]=!1)}function Ct(F,it){return u[F]!==it?(s.bindFramebuffer(F,it),u[F]=it,F===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=it),F===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=it),!0):!1}function Mt(F,it){let ot=d,mt=!1;if(F){ot=f.get(it),ot===void 0&&(ot=[],f.set(it,ot));let j=F.textures;if(ot.length!==j.length||ot[0]!==s.COLOR_ATTACHMENT0){for(let $=0,xt=j.length;$<xt;$++)ot[$]=s.COLOR_ATTACHMENT0+$;ot.length=j.length,mt=!0}}else ot[0]!==s.BACK&&(ot[0]=s.BACK,mt=!0);mt&&s.drawBuffers(ot)}function qt(F){return g!==F?(s.useProgram(F),g=F,!0):!1}let Ae={[Ai]:s.FUNC_ADD,[Mu]:s.FUNC_SUBTRACT,[bu]:s.FUNC_REVERSE_SUBTRACT};Ae[Su]=s.MIN,Ae[wu]=s.MAX;let D={[Tu]:s.ZERO,[Eu]:s.ONE,[Au]:s.SRC_COLOR,[Vo]:s.SRC_ALPHA,[Du]:s.SRC_ALPHA_SATURATE,[Iu]:s.DST_COLOR,[Cu]:s.DST_ALPHA,[Ru]:s.ONE_MINUS_SRC_COLOR,[Ho]:s.ONE_MINUS_SRC_ALPHA,[Lu]:s.ONE_MINUS_DST_COLOR,[Pu]:s.ONE_MINUS_DST_ALPHA,[Uu]:s.CONSTANT_COLOR,[Nu]:s.ONE_MINUS_CONSTANT_COLOR,[Fu]:s.CONSTANT_ALPHA,[zu]:s.ONE_MINUS_CONSTANT_ALPHA};function ge(F,it,ot,mt,j,$,xt,Ft,fe,ne){if(F===hi){x===!0&&(pt(s.BLEND),x=!1);return}if(x===!1&&(J(s.BLEND),x=!0),F!==vu){if(F!==m||ne!==S){if((p!==Ai||_!==Ai)&&(s.blendEquation(s.FUNC_ADD),p=Ai,_=Ai),ne)switch(F){case $i:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Or:s.blendFunc(s.ONE,s.ONE);break;case Cl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Pl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case $i:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Or:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Cl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}y=null,v=null,M=null,T=null,w.set(0,0,0),R=0,m=F,S=ne}return}j=j||it,$=$||ot,xt=xt||mt,(it!==p||j!==_)&&(s.blendEquationSeparate(Ae[it],Ae[j]),p=it,_=j),(ot!==y||mt!==v||$!==M||xt!==T)&&(s.blendFuncSeparate(D[ot],D[mt],D[$],D[xt]),y=ot,v=mt,M=$,T=xt),(Ft.equals(w)===!1||fe!==R)&&(s.blendColor(Ft.r,Ft.g,Ft.b,fe),w.copy(Ft),R=fe),m=F,S=!1}function zt(F,it){F.side===Te?pt(s.CULL_FACE):J(s.CULL_FACE);let ot=F.side===ke;it&&(ot=!ot),Pt(ot),F.blending===$i&&F.transparent===!1?ge(hi):ge(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let mt=F.stencilWrite;a.setTest(mt),mt&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),_t(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?J(s.SAMPLE_ALPHA_TO_COVERAGE):pt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(F){b!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),b=F)}function yt(F){F!==xu?(J(s.CULL_FACE),F!==C&&(F===Al?s.cullFace(s.BACK):F===yu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):pt(s.CULL_FACE),C=F}function xe(F){F!==P&&(k&&s.lineWidth(F),P=F)}function _t(F,it,ot){F?(J(s.POLYGON_OFFSET_FILL),(U!==it||N!==ot)&&(s.polygonOffset(it,ot),U=it,N=ot)):pt(s.POLYGON_OFFSET_FILL)}function Vt(F){F?J(s.SCISSOR_TEST):pt(s.SCISSOR_TEST)}function Ie(F){F===void 0&&(F=s.TEXTURE0+O-1),et!==F&&(s.activeTexture(F),et=F)}function we(F,it,ot){ot===void 0&&(et===null?ot=s.TEXTURE0+O-1:ot=et);let mt=lt[ot];mt===void 0&&(mt={type:void 0,texture:void 0},lt[ot]=mt),(mt.type!==F||mt.texture!==it)&&(et!==ot&&(s.activeTexture(ot),et=ot),s.bindTexture(F,it||Y[F]),mt.type=F,mt.texture=it)}function I(){let F=lt[et];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function E(){try{s.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function V(){try{s.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function q(){try{s.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function K(){try{s.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function X(){try{s.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function wt(){try{s.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function st(){try{s.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function vt(){try{s.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function bt(){try{s.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function nt(){try{s.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ut(F){Kt.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),Kt.copy(F))}function Rt(F){ae.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),ae.copy(F))}function St(F,it){let ot=l.get(it);ot===void 0&&(ot=new WeakMap,l.set(it,ot));let mt=ot.get(F);mt===void 0&&(mt=s.getUniformBlockIndex(it,F.name),ot.set(F,mt))}function ct(F,it){let mt=l.get(it).get(F);c.get(it)!==mt&&(s.uniformBlockBinding(it,mt,F.__bindingPointIndex),c.set(it,mt))}function Bt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},et=null,lt={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,y=null,v=null,_=null,M=null,T=null,w=new Zt(0,0,0),R=0,S=!1,b=null,C=null,P=null,U=null,N=null,Kt.set(0,0,s.canvas.width,s.canvas.height),ae.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:pt,bindFramebuffer:Ct,drawBuffers:Mt,useProgram:qt,setBlending:ge,setMaterial:zt,setFlipSided:Pt,setCullFace:yt,setLineWidth:xe,setPolygonOffset:_t,setScissorTest:Vt,activeTexture:Ie,bindTexture:we,unbindTexture:I,compressedTexImage2D:E,compressedTexImage3D:V,texImage2D:bt,texImage3D:nt,updateUBOMapping:St,uniformBlockBinding:ct,texStorage2D:st,texStorage3D:vt,texSubImage2D:q,texSubImage3D:K,compressedTexSubImage2D:X,compressedTexSubImage3D:wt,scissor:ut,viewport:Rt,reset:Bt}}function ny(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Lt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,E){return d?new OffscreenCanvas(I,E):Rr("canvas")}function x(I,E,V){let q=1,K=we(I);if((K.width>V||K.height>V)&&(q=V/Math.max(K.width,K.height)),q<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let X=Math.floor(q*K.width),wt=Math.floor(q*K.height);u===void 0&&(u=g(X,wt));let st=E?g(X,wt):u;return st.width=X,st.height=wt,st.getContext("2d").drawImage(I,0,0,X,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+X+"x"+wt+")."),st}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){s.generateMipmap(I)}function y(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(I,E,V,q,K=!1){if(I!==null){if(s[I]!==void 0)return s[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let X=E;if(E===s.RED&&(V===s.FLOAT&&(X=s.R32F),V===s.HALF_FLOAT&&(X=s.R16F),V===s.UNSIGNED_BYTE&&(X=s.R8)),E===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(X=s.R8UI),V===s.UNSIGNED_SHORT&&(X=s.R16UI),V===s.UNSIGNED_INT&&(X=s.R32UI),V===s.BYTE&&(X=s.R8I),V===s.SHORT&&(X=s.R16I),V===s.INT&&(X=s.R32I)),E===s.RG&&(V===s.FLOAT&&(X=s.RG32F),V===s.HALF_FLOAT&&(X=s.RG16F),V===s.UNSIGNED_BYTE&&(X=s.RG8)),E===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(X=s.RG8UI),V===s.UNSIGNED_SHORT&&(X=s.RG16UI),V===s.UNSIGNED_INT&&(X=s.RG32UI),V===s.BYTE&&(X=s.RG8I),V===s.SHORT&&(X=s.RG16I),V===s.INT&&(X=s.RG32I)),E===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&(X=s.RGB8UI),V===s.UNSIGNED_SHORT&&(X=s.RGB16UI),V===s.UNSIGNED_INT&&(X=s.RGB32UI),V===s.BYTE&&(X=s.RGB8I),V===s.SHORT&&(X=s.RGB16I),V===s.INT&&(X=s.RGB32I)),E===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&(X=s.RGBA8UI),V===s.UNSIGNED_SHORT&&(X=s.RGBA16UI),V===s.UNSIGNED_INT&&(X=s.RGBA32UI),V===s.BYTE&&(X=s.RGBA8I),V===s.SHORT&&(X=s.RGBA16I),V===s.INT&&(X=s.RGBA32I)),E===s.RGB&&(V===s.UNSIGNED_INT_5_9_9_9_REV&&(X=s.RGB9_E5),V===s.UNSIGNED_INT_10F_11F_11F_REV&&(X=s.R11F_G11F_B10F)),E===s.RGBA){let wt=K?Er:Jt.getTransfer(q);V===s.FLOAT&&(X=s.RGBA32F),V===s.HALF_FLOAT&&(X=s.RGBA16F),V===s.UNSIGNED_BYTE&&(X=wt===se?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT_4_4_4_4&&(X=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(X=s.RGB5_A1)}return(X===s.R16F||X===s.R32F||X===s.RG16F||X===s.RG32F||X===s.RGBA16F||X===s.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function _(I,E){let V;return I?E===null||E===Gn||E===Gs?V=s.DEPTH24_STENCIL8:E===vn?V=s.DEPTH32F_STENCIL8:E===Hs&&(V=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Gn||E===Gs?V=s.DEPTH_COMPONENT24:E===vn?V=s.DEPTH_COMPONENT32F:E===Hs&&(V=s.DEPTH_COMPONENT16),V}function M(I,E){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==ze&&I.minFilter!==We?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function T(I){let E=I.target;E.removeEventListener("dispose",T),R(E),E.isVideoTexture&&h.delete(E)}function w(I){let E=I.target;E.removeEventListener("dispose",w),b(E)}function R(I){let E=n.get(I);if(E.__webglInit===void 0)return;let V=I.source,q=f.get(V);if(q){let K=q[E.__cacheKey];K.usedTimes--,K.usedTimes===0&&S(I),Object.keys(q).length===0&&f.delete(V)}n.remove(I)}function S(I){let E=n.get(I);s.deleteTexture(E.__webglTexture);let V=I.source,q=f.get(V);delete q[E.__cacheKey],o.memory.textures--}function b(I){let E=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(E.__webglFramebuffer[q]))for(let K=0;K<E.__webglFramebuffer[q].length;K++)s.deleteFramebuffer(E.__webglFramebuffer[q][K]);else s.deleteFramebuffer(E.__webglFramebuffer[q]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[q])}else{if(Array.isArray(E.__webglFramebuffer))for(let q=0;q<E.__webglFramebuffer.length;q++)s.deleteFramebuffer(E.__webglFramebuffer[q]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let q=0;q<E.__webglColorRenderbuffer.length;q++)E.__webglColorRenderbuffer[q]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[q]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let V=I.textures;for(let q=0,K=V.length;q<K;q++){let X=n.get(V[q]);X.__webglTexture&&(s.deleteTexture(X.__webglTexture),o.memory.textures--),n.remove(V[q])}n.remove(I)}let C=0;function P(){C=0}function U(){let I=C;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),C+=1,I}function N(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function O(I,E){let V=n.get(I);if(I.isVideoTexture&&Vt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&V.__version!==I.version){let q=I.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(V,I,E);return}}else I.isExternalTexture&&(V.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+E)}function k(I,E){let V=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){Y(V,I,E);return}e.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+E)}function Z(I,E){let V=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){Y(V,I,E);return}e.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+E)}function H(I,E){let V=n.get(I);if(I.version>0&&V.__version!==I.version){J(V,I,E);return}e.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+E)}let et={[Ns]:s.REPEAT,[Ei]:s.CLAMP_TO_EDGE,[Go]:s.MIRRORED_REPEAT},lt={[ze]:s.NEAREST,[Yu]:s.NEAREST_MIPMAP_NEAREST,[Vr]:s.NEAREST_MIPMAP_LINEAR,[We]:s.LINEAR,[va]:s.LINEAR_MIPMAP_NEAREST,[Vn]:s.LINEAR_MIPMAP_LINEAR},ft={[Qu]:s.NEVER,[rf]:s.ALWAYS,[ju]:s.LESS,[Vl]:s.LEQUAL,[tf]:s.EQUAL,[sf]:s.GEQUAL,[ef]:s.GREATER,[nf]:s.NOTEQUAL};function Nt(I,E){if(E.type===vn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===We||E.magFilter===va||E.magFilter===Vr||E.magFilter===Vn||E.minFilter===We||E.minFilter===va||E.minFilter===Vr||E.minFilter===Vn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,et[E.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,et[E.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,et[E.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,lt[E.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,lt[E.minFilter]),E.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,ft[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===ze||E.minFilter!==Vr&&E.minFilter!==Vn||E.type===vn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");s.texParameterf(I,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Kt(I,E){let V=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",T));let q=E.source,K=f.get(q);K===void 0&&(K={},f.set(q,K));let X=N(E);if(X!==I.__cacheKey){K[X]===void 0&&(K[X]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,V=!0),K[X].usedTimes++;let wt=K[I.__cacheKey];wt!==void 0&&(K[I.__cacheKey].usedTimes--,wt.usedTimes===0&&S(E)),I.__cacheKey=X,I.__webglTexture=K[X].texture}return V}function ae(I,E,V){return Math.floor(Math.floor(I/V)/E)}function Wt(I,E,V,q){let X=I.updateRanges;if(X.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,V,q,E.data);else{X.sort((nt,ut)=>nt.start-ut.start);let wt=0;for(let nt=1;nt<X.length;nt++){let ut=X[wt],Rt=X[nt],St=ut.start+ut.count,ct=ae(Rt.start,E.width,4),Bt=ae(ut.start,E.width,4);Rt.start<=St+1&&ct===Bt&&ae(Rt.start+Rt.count-1,E.width,4)===ct?ut.count=Math.max(ut.count,Rt.start+Rt.count-ut.start):(++wt,X[wt]=Rt)}X.length=wt+1;let st=s.getParameter(s.UNPACK_ROW_LENGTH),vt=s.getParameter(s.UNPACK_SKIP_PIXELS),bt=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let nt=0,ut=X.length;nt<ut;nt++){let Rt=X[nt],St=Math.floor(Rt.start/4),ct=Math.ceil(Rt.count/4),Bt=St%E.width,F=Math.floor(St/E.width),it=ct,ot=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Bt),s.pixelStorei(s.UNPACK_SKIP_ROWS,F),e.texSubImage2D(s.TEXTURE_2D,0,Bt,F,it,ot,V,q,E.data)}I.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,st),s.pixelStorei(s.UNPACK_SKIP_PIXELS,vt),s.pixelStorei(s.UNPACK_SKIP_ROWS,bt)}}function Y(I,E,V){let q=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(q=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(q=s.TEXTURE_3D);let K=Kt(I,E),X=E.source;e.bindTexture(q,I.__webglTexture,s.TEXTURE0+V);let wt=n.get(X);if(X.version!==wt.__version||K===!0){e.activeTexture(s.TEXTURE0+V);let st=Jt.getPrimaries(Jt.workingColorSpace),vt=E.colorSpace===fi?null:Jt.getPrimaries(E.colorSpace),bt=E.colorSpace===fi||st===vt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let nt=x(E.image,!1,i.maxTextureSize);nt=Ie(E,nt);let ut=r.convert(E.format,E.colorSpace),Rt=r.convert(E.type),St=v(E.internalFormat,ut,Rt,E.colorSpace,E.isVideoTexture);Nt(q,E);let ct,Bt=E.mipmaps,F=E.isVideoTexture!==!0,it=wt.__version===void 0||K===!0,ot=X.dataReady,mt=M(E,nt);if(E.isDepthTexture)St=_(E.format===Ws,E.type),it&&(F?e.texStorage2D(s.TEXTURE_2D,1,St,nt.width,nt.height):e.texImage2D(s.TEXTURE_2D,0,St,nt.width,nt.height,0,ut,Rt,null));else if(E.isDataTexture)if(Bt.length>0){F&&it&&e.texStorage2D(s.TEXTURE_2D,mt,St,Bt[0].width,Bt[0].height);for(let j=0,$=Bt.length;j<$;j++)ct=Bt[j],F?ot&&e.texSubImage2D(s.TEXTURE_2D,j,0,0,ct.width,ct.height,ut,Rt,ct.data):e.texImage2D(s.TEXTURE_2D,j,St,ct.width,ct.height,0,ut,Rt,ct.data);E.generateMipmaps=!1}else F?(it&&e.texStorage2D(s.TEXTURE_2D,mt,St,nt.width,nt.height),ot&&Wt(E,nt,ut,Rt)):e.texImage2D(s.TEXTURE_2D,0,St,nt.width,nt.height,0,ut,Rt,nt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){F&&it&&e.texStorage3D(s.TEXTURE_2D_ARRAY,mt,St,Bt[0].width,Bt[0].height,nt.depth);for(let j=0,$=Bt.length;j<$;j++)if(ct=Bt[j],E.format!==tn)if(ut!==null)if(F){if(ot)if(E.layerUpdates.size>0){let xt=ql(ct.width,ct.height,E.format,E.type);for(let Ft of E.layerUpdates){let fe=ct.data.subarray(Ft*xt/ct.data.BYTES_PER_ELEMENT,(Ft+1)*xt/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,Ft,ct.width,ct.height,1,ut,fe)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,0,ct.width,ct.height,nt.depth,ut,ct.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,j,St,ct.width,ct.height,nt.depth,0,ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?ot&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,0,ct.width,ct.height,nt.depth,ut,Rt,ct.data):e.texImage3D(s.TEXTURE_2D_ARRAY,j,St,ct.width,ct.height,nt.depth,0,ut,Rt,ct.data)}else{F&&it&&e.texStorage2D(s.TEXTURE_2D,mt,St,Bt[0].width,Bt[0].height);for(let j=0,$=Bt.length;j<$;j++)ct=Bt[j],E.format!==tn?ut!==null?F?ot&&e.compressedTexSubImage2D(s.TEXTURE_2D,j,0,0,ct.width,ct.height,ut,ct.data):e.compressedTexImage2D(s.TEXTURE_2D,j,St,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?ot&&e.texSubImage2D(s.TEXTURE_2D,j,0,0,ct.width,ct.height,ut,Rt,ct.data):e.texImage2D(s.TEXTURE_2D,j,St,ct.width,ct.height,0,ut,Rt,ct.data)}else if(E.isDataArrayTexture)if(F){if(it&&e.texStorage3D(s.TEXTURE_2D_ARRAY,mt,St,nt.width,nt.height,nt.depth),ot)if(E.layerUpdates.size>0){let j=ql(nt.width,nt.height,E.format,E.type);for(let $ of E.layerUpdates){let xt=nt.data.subarray($*j/nt.data.BYTES_PER_ELEMENT,($+1)*j/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,$,nt.width,nt.height,1,ut,Rt,xt)}E.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,ut,Rt,nt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,St,nt.width,nt.height,nt.depth,0,ut,Rt,nt.data);else if(E.isData3DTexture)F?(it&&e.texStorage3D(s.TEXTURE_3D,mt,St,nt.width,nt.height,nt.depth),ot&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,ut,Rt,nt.data)):e.texImage3D(s.TEXTURE_3D,0,St,nt.width,nt.height,nt.depth,0,ut,Rt,nt.data);else if(E.isFramebufferTexture){if(it)if(F)e.texStorage2D(s.TEXTURE_2D,mt,St,nt.width,nt.height);else{let j=nt.width,$=nt.height;for(let xt=0;xt<mt;xt++)e.texImage2D(s.TEXTURE_2D,xt,St,j,$,0,ut,Rt,null),j>>=1,$>>=1}}else if(Bt.length>0){if(F&&it){let j=we(Bt[0]);e.texStorage2D(s.TEXTURE_2D,mt,St,j.width,j.height)}for(let j=0,$=Bt.length;j<$;j++)ct=Bt[j],F?ot&&e.texSubImage2D(s.TEXTURE_2D,j,0,0,ut,Rt,ct):e.texImage2D(s.TEXTURE_2D,j,St,ut,Rt,ct);E.generateMipmaps=!1}else if(F){if(it){let j=we(nt);e.texStorage2D(s.TEXTURE_2D,mt,St,j.width,j.height)}ot&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ut,Rt,nt)}else e.texImage2D(s.TEXTURE_2D,0,St,ut,Rt,nt);m(E)&&p(q),wt.__version=X.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function J(I,E,V){if(E.image.length!==6)return;let q=Kt(I,E),K=E.source;e.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+V);let X=n.get(K);if(K.version!==X.__version||q===!0){e.activeTexture(s.TEXTURE0+V);let wt=Jt.getPrimaries(Jt.workingColorSpace),st=E.colorSpace===fi?null:Jt.getPrimaries(E.colorSpace),vt=E.colorSpace===fi||wt===st?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);let bt=E.isCompressedTexture||E.image[0].isCompressedTexture,nt=E.image[0]&&E.image[0].isDataTexture,ut=[];for(let $=0;$<6;$++)!bt&&!nt?ut[$]=x(E.image[$],!0,i.maxCubemapSize):ut[$]=nt?E.image[$].image:E.image[$],ut[$]=Ie(E,ut[$]);let Rt=ut[0],St=r.convert(E.format,E.colorSpace),ct=r.convert(E.type),Bt=v(E.internalFormat,St,ct,E.colorSpace),F=E.isVideoTexture!==!0,it=X.__version===void 0||q===!0,ot=K.dataReady,mt=M(E,Rt);Nt(s.TEXTURE_CUBE_MAP,E);let j;if(bt){F&&it&&e.texStorage2D(s.TEXTURE_CUBE_MAP,mt,Bt,Rt.width,Rt.height);for(let $=0;$<6;$++){j=ut[$].mipmaps;for(let xt=0;xt<j.length;xt++){let Ft=j[xt];E.format!==tn?St!==null?F?ot&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,xt,0,0,Ft.width,Ft.height,St,Ft.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,xt,Bt,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,xt,0,0,Ft.width,Ft.height,St,ct,Ft.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,xt,Bt,Ft.width,Ft.height,0,St,ct,Ft.data)}}}else{if(j=E.mipmaps,F&&it){j.length>0&&mt++;let $=we(ut[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,mt,Bt,$.width,$.height)}for(let $=0;$<6;$++)if(nt){F?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,ut[$].width,ut[$].height,St,ct,ut[$].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Bt,ut[$].width,ut[$].height,0,St,ct,ut[$].data);for(let xt=0;xt<j.length;xt++){let fe=j[xt].image[$].image;F?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,xt+1,0,0,fe.width,fe.height,St,ct,fe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,xt+1,Bt,fe.width,fe.height,0,St,ct,fe.data)}}else{F?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,St,ct,ut[$]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Bt,St,ct,ut[$]);for(let xt=0;xt<j.length;xt++){let Ft=j[xt];F?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,xt+1,0,0,St,ct,Ft.image[$]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,xt+1,Bt,St,ct,Ft.image[$])}}}m(E)&&p(s.TEXTURE_CUBE_MAP),X.__version=K.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function pt(I,E,V,q,K,X){let wt=r.convert(V.format,V.colorSpace),st=r.convert(V.type),vt=v(V.internalFormat,wt,st,V.colorSpace),bt=n.get(E),nt=n.get(V);if(nt.__renderTarget=E,!bt.__hasExternalTextures){let ut=Math.max(1,E.width>>X),Rt=Math.max(1,E.height>>X);K===s.TEXTURE_3D||K===s.TEXTURE_2D_ARRAY?e.texImage3D(K,X,vt,ut,Rt,E.depth,0,wt,st,null):e.texImage2D(K,X,vt,ut,Rt,0,wt,st,null)}e.bindFramebuffer(s.FRAMEBUFFER,I),_t(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,q,K,nt.__webglTexture,0,xe(E)):(K===s.TEXTURE_2D||K>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,q,K,nt.__webglTexture,X),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ct(I,E,V){if(s.bindRenderbuffer(s.RENDERBUFFER,I),E.depthBuffer){let q=E.depthTexture,K=q&&q.isDepthTexture?q.type:null,X=_(E.stencilBuffer,K),wt=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,st=xe(E);_t(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,st,X,E.width,E.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,st,X,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,X,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,wt,s.RENDERBUFFER,I)}else{let q=E.textures;for(let K=0;K<q.length;K++){let X=q[K],wt=r.convert(X.format,X.colorSpace),st=r.convert(X.type),vt=v(X.internalFormat,wt,st,X.colorSpace),bt=xe(E);V&&_t(E)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,bt,vt,E.width,E.height):_t(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,bt,vt,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,vt,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Mt(I,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=n.get(E.depthTexture);q.__renderTarget=E,(!q.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),O(E.depthTexture,0);let K=q.__webglTexture,X=xe(E);if(E.depthTexture.format===Fs)_t(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,K,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,K,0);else if(E.depthTexture.format===Ws)_t(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,K,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function qt(I){let E=n.get(I),V=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let q=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),q){let K=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,q.removeEventListener("dispose",K)};q.addEventListener("dispose",K),E.__depthDisposeCallback=K}E.__boundDepthTexture=q}if(I.depthTexture&&!E.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let q=I.texture.mipmaps;q&&q.length>0?Mt(E.__webglFramebuffer[0],I):Mt(E.__webglFramebuffer,I)}else if(V){E.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[q]),E.__webglDepthbuffer[q]===void 0)E.__webglDepthbuffer[q]=s.createRenderbuffer(),Ct(E.__webglDepthbuffer[q],I,!1);else{let K=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,X=E.__webglDepthbuffer[q];s.bindRenderbuffer(s.RENDERBUFFER,X),s.framebufferRenderbuffer(s.FRAMEBUFFER,K,s.RENDERBUFFER,X)}}else{let q=I.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),Ct(E.__webglDepthbuffer,I,!1);else{let K=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,X=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,X),s.framebufferRenderbuffer(s.FRAMEBUFFER,K,s.RENDERBUFFER,X)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ae(I,E,V){let q=n.get(I);E!==void 0&&pt(q.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&qt(I)}function D(I){let E=I.texture,V=n.get(I),q=n.get(E);I.addEventListener("dispose",w);let K=I.textures,X=I.isWebGLCubeRenderTarget===!0,wt=K.length>1;if(wt||(q.__webglTexture===void 0&&(q.__webglTexture=s.createTexture()),q.__version=E.version,o.memory.textures++),X){V.__webglFramebuffer=[];for(let st=0;st<6;st++)if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer[st]=[];for(let vt=0;vt<E.mipmaps.length;vt++)V.__webglFramebuffer[st][vt]=s.createFramebuffer()}else V.__webglFramebuffer[st]=s.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer=[];for(let st=0;st<E.mipmaps.length;st++)V.__webglFramebuffer[st]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(wt)for(let st=0,vt=K.length;st<vt;st++){let bt=n.get(K[st]);bt.__webglTexture===void 0&&(bt.__webglTexture=s.createTexture(),o.memory.textures++)}if(I.samples>0&&_t(I)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let st=0;st<K.length;st++){let vt=K[st];V.__webglColorRenderbuffer[st]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[st]);let bt=r.convert(vt.format,vt.colorSpace),nt=r.convert(vt.type),ut=v(vt.internalFormat,bt,nt,vt.colorSpace,I.isXRRenderTarget===!0),Rt=xe(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,Rt,ut,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+st,s.RENDERBUFFER,V.__webglColorRenderbuffer[st])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),Ct(V.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(X){e.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture),Nt(s.TEXTURE_CUBE_MAP,E);for(let st=0;st<6;st++)if(E.mipmaps&&E.mipmaps.length>0)for(let vt=0;vt<E.mipmaps.length;vt++)pt(V.__webglFramebuffer[st][vt],I,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+st,vt);else pt(V.__webglFramebuffer[st],I,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);m(E)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let st=0,vt=K.length;st<vt;st++){let bt=K[st],nt=n.get(bt),ut=s.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ut=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ut,nt.__webglTexture),Nt(ut,bt),pt(V.__webglFramebuffer,I,bt,s.COLOR_ATTACHMENT0+st,ut,0),m(bt)&&p(ut)}e.unbindTexture()}else{let st=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(st=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(st,q.__webglTexture),Nt(st,E),E.mipmaps&&E.mipmaps.length>0)for(let vt=0;vt<E.mipmaps.length;vt++)pt(V.__webglFramebuffer[vt],I,E,s.COLOR_ATTACHMENT0,st,vt);else pt(V.__webglFramebuffer,I,E,s.COLOR_ATTACHMENT0,st,0);m(E)&&p(st),e.unbindTexture()}I.depthBuffer&&qt(I)}function ge(I){let E=I.textures;for(let V=0,q=E.length;V<q;V++){let K=E[V];if(m(K)){let X=y(I),wt=n.get(K).__webglTexture;e.bindTexture(X,wt),p(X),e.unbindTexture()}}}let zt=[],Pt=[];function yt(I){if(I.samples>0){if(_t(I)===!1){let E=I.textures,V=I.width,q=I.height,K=s.COLOR_BUFFER_BIT,X=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,wt=n.get(I),st=E.length>1;if(st)for(let bt=0;bt<E.length;bt++)e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer);let vt=I.texture.mipmaps;vt&&vt.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let bt=0;bt<E.length;bt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(K|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(K|=s.STENCIL_BUFFER_BIT)),st){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,wt.__webglColorRenderbuffer[bt]);let nt=n.get(E[bt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,nt,0)}s.blitFramebuffer(0,0,V,q,0,0,V,q,K,s.NEAREST),c===!0&&(zt.length=0,Pt.length=0,zt.push(s.COLOR_ATTACHMENT0+bt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(zt.push(X),Pt.push(X),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Pt)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,zt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),st)for(let bt=0;bt<E.length;bt++){e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.RENDERBUFFER,wt.__webglColorRenderbuffer[bt]);let nt=n.get(E[bt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.TEXTURE_2D,nt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let E=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function xe(I){return Math.min(i.maxSamples,I.samples)}function _t(I){let E=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Vt(I){let E=o.render.frame;h.get(I)!==E&&(h.set(I,E),I.update())}function Ie(I,E){let V=I.colorSpace,q=I.format,K=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||V!==oi&&V!==fi&&(Jt.getTransfer(V)===se?(q!==tn||K!==Hn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),E}function we(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=P,this.setTexture2D=O,this.setTexture2DArray=k,this.setTexture3D=Z,this.setTextureCube=H,this.rebindTextures=Ae,this.setupRenderTarget=D,this.updateRenderTargetMipmap=ge,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=qt,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=_t}function iy(s,t){function e(n,i=fi){let r,o=Jt.getTransfer(i);if(n===Hn)return s.UNSIGNED_BYTE;if(n===ba)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Sa)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Nl)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Fl)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Dl)return s.BYTE;if(n===Ul)return s.SHORT;if(n===Hs)return s.UNSIGNED_SHORT;if(n===Ma)return s.INT;if(n===Gn)return s.UNSIGNED_INT;if(n===vn)return s.FLOAT;if(n===Ii)return s.HALF_FLOAT;if(n===zl)return s.ALPHA;if(n===Bl)return s.RGB;if(n===tn)return s.RGBA;if(n===Fs)return s.DEPTH_COMPONENT;if(n===Ws)return s.DEPTH_STENCIL;if(n===Ol)return s.RED;if(n===wa)return s.RED_INTEGER;if(n===kl)return s.RG;if(n===Ta)return s.RG_INTEGER;if(n===Ea)return s.RGBA_INTEGER;if(n===Hr||n===Gr||n===Wr||n===Xr)if(o===se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Hr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Hr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Aa||n===Ra||n===Ca||n===Pa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Aa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ra)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ca)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Pa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ia||n===La||n===Da)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ia||n===La)return o===se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Da)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ua||n===Na||n===Fa||n===za||n===Ba||n===Oa||n===ka||n===Va||n===Ha||n===Ga||n===Wa||n===Xa||n===qa||n===Ya)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ua)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Na)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fa)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===za)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ba)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Oa)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ka)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Va)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ha)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ga)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wa)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xa)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===qa)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ya)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Za||n===$a||n===Ja)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Za)return o===se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$a)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ja)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ka||n===Qa||n===ja||n===tc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ka)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Qa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ja)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===tc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Gs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var sy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ry=`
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

}`,rh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new zr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ne({vertexShader:sy,fragmentShader:ry,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new be(new On(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},oh=class extends ai{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new rh,p={},y=e.getContextAttributes(),v=null,_=null,M=[],T=[],w=new Lt,R=null,S=new De;S.viewport=new me;let b=new De;b.viewport=new me;let C=[S,b],P=new ha,U=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let J=M[Y];return J===void 0&&(J=new ks,M[Y]=J),J.getTargetRaySpace()},this.getControllerGrip=function(Y){let J=M[Y];return J===void 0&&(J=new ks,M[Y]=J),J.getGripSpace()},this.getHand=function(Y){let J=M[Y];return J===void 0&&(J=new ks,M[Y]=J),J.getHandSpace()};function O(Y){let J=T.indexOf(Y.inputSource);if(J===-1)return;let pt=M[J];pt!==void 0&&(pt.update(Y.inputSource,Y.frame,l||o),pt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function k(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",Z);for(let Y=0;Y<M.length;Y++){let J=T[Y];J!==null&&(T[Y]=null,M[Y].disconnect(J))}U=null,N=null,m.reset();for(let Y in p)delete p[Y];t.setRenderTarget(v),d=null,f=null,u=null,i=null,_=null,Wt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(v=t.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",k),i.addEventListener("inputsourceschange",Z),y.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(w),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,Ct=null,Mt=null;y.depth&&(Mt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=y.stencil?Ws:Fs,Ct=y.stencil?Gs:Gn);let qt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(qt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new ln(f.textureWidth,f.textureHeight,{format:tn,type:Hn,depthTexture:new ji(f.textureWidth,f.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let pt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,pt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new ln(d.framebufferWidth,d.framebufferHeight,{format:tn,type:Hn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),Wt.setContext(i),Wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(Y){for(let J=0;J<Y.removed.length;J++){let pt=Y.removed[J],Ct=T.indexOf(pt);Ct>=0&&(T[Ct]=null,M[Ct].disconnect(pt))}for(let J=0;J<Y.added.length;J++){let pt=Y.added[J],Ct=T.indexOf(pt);if(Ct===-1){for(let qt=0;qt<M.length;qt++)if(qt>=T.length){T.push(pt),Ct=qt;break}else if(T[qt]===null){T[qt]=pt,Ct=qt;break}if(Ct===-1)break}let Mt=M[Ct];Mt&&Mt.connect(pt)}}let H=new L,et=new L;function lt(Y,J,pt){H.setFromMatrixPosition(J.matrixWorld),et.setFromMatrixPosition(pt.matrixWorld);let Ct=H.distanceTo(et),Mt=J.projectionMatrix.elements,qt=pt.projectionMatrix.elements,Ae=Mt[14]/(Mt[10]-1),D=Mt[14]/(Mt[10]+1),ge=(Mt[9]+1)/Mt[5],zt=(Mt[9]-1)/Mt[5],Pt=(Mt[8]-1)/Mt[0],yt=(qt[8]+1)/qt[0],xe=Ae*Pt,_t=Ae*yt,Vt=Ct/(-Pt+yt),Ie=Vt*-Pt;if(J.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Ie),Y.translateZ(Vt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Mt[10]===-1)Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let we=Ae+Vt,I=D+Vt,E=xe-Ie,V=_t+(Ct-Ie),q=ge*D/I*we,K=zt*D/I*we;Y.projectionMatrix.makePerspective(E,V,q,K,we,I),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ft(Y,J){J===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(J.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let J=Y.near,pt=Y.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(pt=m.depthFar)),P.near=b.near=S.near=J,P.far=b.far=S.far=pt,(U!==P.near||N!==P.far)&&(i.updateRenderState({depthNear:P.near,depthFar:P.far}),U=P.near,N=P.far),P.layers.mask=Y.layers.mask|6,S.layers.mask=P.layers.mask&3,b.layers.mask=P.layers.mask&5;let Ct=Y.parent,Mt=P.cameras;ft(P,Ct);for(let qt=0;qt<Mt.length;qt++)ft(Mt[qt],Ct);Mt.length===2?lt(P,S,b):P.projectionMatrix.copy(S.projectionMatrix),Nt(Y,P,Ct)};function Nt(Y,J,pt){pt===null?Y.matrix.copy(J.matrixWorld):(Y.matrix.copy(pt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(J.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Xo*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Y){c=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(Y){return p[Y]};let Kt=null;function ae(Y,J){if(h=J.getViewerPose(l||o),g=J,h!==null){let pt=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let Ct=!1;pt.length!==P.cameras.length&&(P.cameras.length=0,Ct=!0);for(let D=0;D<pt.length;D++){let ge=pt[D],zt=null;if(d!==null)zt=d.getViewport(ge);else{let yt=u.getViewSubImage(f,ge);zt=yt.viewport,D===0&&(t.setRenderTargetTextures(_,yt.colorTexture,yt.depthStencilTexture),t.setRenderTarget(_))}let Pt=C[D];Pt===void 0&&(Pt=new De,Pt.layers.enable(D),Pt.viewport=new me,C[D]=Pt),Pt.matrix.fromArray(ge.transform.matrix),Pt.matrix.decompose(Pt.position,Pt.quaternion,Pt.scale),Pt.projectionMatrix.fromArray(ge.projectionMatrix),Pt.projectionMatrixInverse.copy(Pt.projectionMatrix).invert(),Pt.viewport.set(zt.x,zt.y,zt.width,zt.height),D===0&&(P.matrix.copy(Pt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Ct===!0&&P.cameras.push(Pt)}let Mt=i.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let D=u.getDepthInformation(pt[0]);D&&D.isValid&&D.texture&&m.init(D,i.renderState)}if(Mt&&Mt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let D=0;D<pt.length;D++){let ge=pt[D].camera;if(ge){let zt=p[ge];zt||(zt=new zr,p[ge]=zt);let Pt=u.getCameraImage(ge);zt.sourceTexture=Pt}}}}for(let pt=0;pt<M.length;pt++){let Ct=T[pt],Mt=M[pt];Ct!==null&&Mt!==void 0&&Mt.update(Ct,J,l||o)}Kt&&Kt(Y,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),g=null}let Wt=new Uf;Wt.setAnimationLoop(ae),this.setAnimationLoop=function(Y){Kt=Y},this.dispose=function(){}}},rs=new _n,oy=new kt;function ay(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Gl(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,y,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,y,v):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ke&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ke&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=t.get(p),v=y.envMap,_=y.envMapRotation;v&&(m.envMap.value=v,rs.copy(_),rs.x*=-1,rs.y*=-1,rs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),m.envMapRotation.value.setFromMatrix4(oy.makeRotationFromEuler(rs)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ke&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function cy(s,t,e,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,v){let _=v.program;n.uniformBlockBinding(y,_)}function l(y,v){let _=i[y.id];_===void 0&&(g(y),_=h(y),i[y.id]=_,y.addEventListener("dispose",m));let M=v.program;n.updateUBOMapping(y,M);let T=t.render.frame;r[y.id]!==T&&(f(y),r[y.id]=T)}function h(y){let v=u();y.__bindingPointIndex=v;let _=s.createBuffer(),M=y.__size,T=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,M,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,_),_}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let v=i[y.id],_=y.uniforms,M=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let T=0,w=_.length;T<w;T++){let R=Array.isArray(_[T])?_[T]:[_[T]];for(let S=0,b=R.length;S<b;S++){let C=R[S];if(d(C,T,S,M)===!0){let P=C.__offset,U=Array.isArray(C.value)?C.value:[C.value],N=0;for(let O=0;O<U.length;O++){let k=U[O],Z=x(k);typeof k=="number"||typeof k=="boolean"?(C.__data[0]=k,s.bufferSubData(s.UNIFORM_BUFFER,P+N,C.__data)):k.isMatrix3?(C.__data[0]=k.elements[0],C.__data[1]=k.elements[1],C.__data[2]=k.elements[2],C.__data[3]=0,C.__data[4]=k.elements[3],C.__data[5]=k.elements[4],C.__data[6]=k.elements[5],C.__data[7]=0,C.__data[8]=k.elements[6],C.__data[9]=k.elements[7],C.__data[10]=k.elements[8],C.__data[11]=0):(k.toArray(C.__data,N),N+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,P,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(y,v,_,M){let T=y.value,w=v+"_"+_;if(M[w]===void 0)return typeof T=="number"||typeof T=="boolean"?M[w]=T:M[w]=T.clone(),!0;{let R=M[w];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return M[w]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function g(y){let v=y.uniforms,_=0,M=16;for(let w=0,R=v.length;w<R;w++){let S=Array.isArray(v[w])?v[w]:[v[w]];for(let b=0,C=S.length;b<C;b++){let P=S[b],U=Array.isArray(P.value)?P.value:[P.value];for(let N=0,O=U.length;N<O;N++){let k=U[N],Z=x(k),H=_%M,et=H%Z.boundary,lt=H+et;_+=et,lt!==0&&M-lt<Z.storage&&(_+=M-lt),P.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=_,_+=Z.storage}}}let T=_%M;return T>0&&(_+=M-T),y.__size=_,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function m(y){let v=y.target;v.removeEventListener("dispose",m);let _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function p(){for(let y in i)s.deleteBuffer(i[y]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}var rc=class{constructor(t={}){let{canvas:e=of(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,y=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,M=!1;this._outputColorSpace=cn;let T=0,w=0,R=null,S=-1,b=null,C=new me,P=new me,U=null,N=new Zt(0),O=0,k=e.width,Z=e.height,H=1,et=null,lt=null,ft=new me(0,0,k,Z),Nt=new me(0,0,k,Z),Kt=!1,ae=new Nr,Wt=!1,Y=!1,J=new kt,pt=new L,Ct=new me,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qt=!1;function Ae(){return R===null?H:1}let D=n;function ge(A,z){return e.getContext(A,z)}try{let A={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",j,!1),D===null){let z="webgl2";if(D=ge(z,A),D===null)throw ge(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let zt,Pt,yt,xe,_t,Vt,Ie,we,I,E,V,q,K,X,wt,st,vt,bt,nt,ut,Rt,St,ct,Bt;function F(){zt=new Eg(D),zt.init(),St=new iy(D,zt),Pt=new _g(D,zt,t,St),yt=new ey(D,zt),Pt.reversedDepthBuffer&&f&&yt.buffers.depth.setReversed(!0),xe=new Cg(D),_t=new Hx,Vt=new ny(D,zt,yt,_t,Pt,St,xe),Ie=new Mg(_),we=new Tg(_),I=new Np(D),ct=new xg(D,I),E=new Ag(D,I,xe,ct),V=new Ig(D,E,I,xe),nt=new Pg(D,Pt,Vt),st=new vg(_t),q=new Vx(_,Ie,we,zt,Pt,ct,st),K=new ay(_,_t),X=new Wx,wt=new Jx(zt),bt=new gg(_,Ie,we,yt,V,d,c),vt=new jx(_,V,Pt),Bt=new cy(D,xe,Pt,yt),ut=new yg(D,zt,xe),Rt=new Rg(D,zt,xe),xe.programs=q.programs,_.capabilities=Pt,_.extensions=zt,_.properties=_t,_.renderLists=X,_.shadowMap=vt,_.state=yt,_.info=xe}F();let it=new oh(_,D);this.xr=it,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let A=zt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=zt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(A){A!==void 0&&(H=A,this.setSize(k,Z,!1))},this.getSize=function(A){return A.set(k,Z)},this.setSize=function(A,z,G=!0){if(it.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=A,Z=z,e.width=Math.floor(A*H),e.height=Math.floor(z*H),G===!0&&(e.style.width=A+"px",e.style.height=z+"px"),this.setViewport(0,0,A,z)},this.getDrawingBufferSize=function(A){return A.set(k*H,Z*H).floor()},this.setDrawingBufferSize=function(A,z,G){k=A,Z=z,H=G,e.width=Math.floor(A*G),e.height=Math.floor(z*G),this.setViewport(0,0,A,z)},this.getCurrentViewport=function(A){return A.copy(C)},this.getViewport=function(A){return A.copy(ft)},this.setViewport=function(A,z,G,W){A.isVector4?ft.set(A.x,A.y,A.z,A.w):ft.set(A,z,G,W),yt.viewport(C.copy(ft).multiplyScalar(H).round())},this.getScissor=function(A){return A.copy(Nt)},this.setScissor=function(A,z,G,W){A.isVector4?Nt.set(A.x,A.y,A.z,A.w):Nt.set(A,z,G,W),yt.scissor(P.copy(Nt).multiplyScalar(H).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(A){yt.setScissorTest(Kt=A)},this.setOpaqueSort=function(A){et=A},this.setTransparentSort=function(A){lt=A},this.getClearColor=function(A){return A.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(A=!0,z=!0,G=!0){let W=0;if(A){let B=!1;if(R!==null){let tt=R.texture.format;B=tt===Ea||tt===Ta||tt===wa}if(B){let tt=R.texture.type,ht=tt===Hn||tt===Gn||tt===Hs||tt===Gs||tt===ba||tt===Sa,gt=bt.getClearColor(),dt=bt.getClearAlpha(),At=gt.r,It=gt.g,Tt=gt.b;ht?(g[0]=At,g[1]=It,g[2]=Tt,g[3]=dt,D.clearBufferuiv(D.COLOR,0,g)):(x[0]=At,x[1]=It,x[2]=Tt,x[3]=dt,D.clearBufferiv(D.COLOR,0,x))}else W|=D.COLOR_BUFFER_BIT}z&&(W|=D.DEPTH_BUFFER_BIT),G&&(W|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",j,!1),bt.dispose(),X.dispose(),wt.dispose(),_t.dispose(),Ie.dispose(),we.dispose(),V.dispose(),ct.dispose(),Bt.dispose(),q.dispose(),it.dispose(),it.removeEventListener("sessionstart",zn),it.removeEventListener("sessionend",Xh),Vi.stop()};function ot(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let A=xe.autoReset,z=vt.enabled,G=vt.autoUpdate,W=vt.needsUpdate,B=vt.type;F(),xe.autoReset=A,vt.enabled=z,vt.autoUpdate=G,vt.needsUpdate=W,vt.type=B}function j(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function $(A){let z=A.target;z.removeEventListener("dispose",$),xt(z)}function xt(A){Ft(A),_t.remove(A)}function Ft(A){let z=_t.get(A).programs;z!==void 0&&(z.forEach(function(G){q.releaseProgram(G)}),A.isShaderMaterial&&q.releaseShaderCache(A))}this.renderBufferDirect=function(A,z,G,W,B,tt){z===null&&(z=Mt);let ht=B.isMesh&&B.matrixWorld.determinant()<0,gt=$d(A,z,G,W,B);yt.setMaterial(W,ht);let dt=G.index,At=1;if(W.wireframe===!0){if(dt=E.getWireframeAttribute(G),dt===void 0)return;At=2}let It=G.drawRange,Tt=G.attributes.position,Yt=It.start*At,re=(It.start+It.count)*At;tt!==null&&(Yt=Math.max(Yt,tt.start*At),re=Math.min(re,(tt.start+tt.count)*At)),dt!==null?(Yt=Math.max(Yt,0),re=Math.min(re,dt.count)):Tt!=null&&(Yt=Math.max(Yt,0),re=Math.min(re,Tt.count));let Me=re-Yt;if(Me<0||Me===1/0)return;ct.setup(B,W,gt,G,dt);let de,ce=ut;if(dt!==null&&(de=I.get(dt),ce=Rt,ce.setIndex(de)),B.isMesh)W.wireframe===!0?(yt.setLineWidth(W.wireframeLinewidth*Ae()),ce.setMode(D.LINES)):ce.setMode(D.TRIANGLES);else if(B.isLine){let Et=W.linewidth;Et===void 0&&(Et=1),yt.setLineWidth(Et*Ae()),B.isLineSegments?ce.setMode(D.LINES):B.isLineLoop?ce.setMode(D.LINE_LOOP):ce.setMode(D.LINE_STRIP)}else B.isPoints?ce.setMode(D.POINTS):B.isSprite&&ce.setMode(D.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)zs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ce.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(zt.get("WEBGL_multi_draw"))ce.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Et=B._multiDrawStarts,_e=B._multiDrawCounts,Qt=B._multiDrawCount,sn=dt?I.get(dt).bytesPerElement:1,_s=_t.get(W).currentProgram.getUniforms();for(let rn=0;rn<Qt;rn++)_s.setValue(D,"_gl_DrawID",rn),ce.render(Et[rn]/sn,_e[rn])}else if(B.isInstancedMesh)ce.renderInstances(Yt,Me,B.count);else if(G.isInstancedBufferGeometry){let Et=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,_e=Math.min(G.instanceCount,Et);ce.renderInstances(Yt,Me,_e)}else ce.render(Yt,Me)};function fe(A,z,G){A.transparent===!0&&A.side===Te&&A.forceSinglePass===!1?(A.side=ke,A.needsUpdate=!0,yo(A,z,G),A.side=yn,A.needsUpdate=!0,yo(A,z,G),A.side=Te):yo(A,z,G)}this.compile=function(A,z,G=null){G===null&&(G=A),p=wt.get(G),p.init(z),v.push(p),G.traverseVisible(function(B){B.isLight&&B.layers.test(z.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),A!==G&&A.traverseVisible(function(B){B.isLight&&B.layers.test(z.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let W=new Set;return A.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let tt=B.material;if(tt)if(Array.isArray(tt))for(let ht=0;ht<tt.length;ht++){let gt=tt[ht];fe(gt,G,B),W.add(gt)}else fe(tt,G,B),W.add(tt)}),p=v.pop(),W},this.compileAsync=function(A,z,G=null){let W=this.compile(A,z,G);return new Promise(B=>{function tt(){if(W.forEach(function(ht){_t.get(ht).currentProgram.isReady()&&W.delete(ht)}),W.size===0){B(A);return}setTimeout(tt,10)}zt.get("KHR_parallel_shader_compile")!==null?tt():setTimeout(tt,10)})};let ne=null;function jn(A){ne&&ne(A)}function zn(){Vi.stop()}function Xh(){Vi.start()}let Vi=new Uf;Vi.setAnimationLoop(jn),typeof self<"u"&&Vi.setContext(self),this.setAnimationLoop=function(A){ne=A,it.setAnimationLoop(A),A===null?Vi.stop():Vi.start()},it.addEventListener("sessionstart",zn),it.addEventListener("sessionend",Xh),this.render=function(A,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(z),z=it.getCamera()),A.isScene===!0&&A.onBeforeRender(_,A,z,R),p=wt.get(A,v.length),p.init(z),v.push(p),J.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),ae.setFromProjectionMatrix(J,In,z.reversedDepth),Y=this.localClippingEnabled,Wt=st.init(this.clippingPlanes,Y),m=X.get(A,y.length),m.init(),y.push(m),it.enabled===!0&&it.isPresenting===!0){let tt=_.xr.getDepthSensingMesh();tt!==null&&Zc(tt,z,-1/0,_.sortObjects)}Zc(A,z,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(et,lt),qt=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,qt&&bt.addToRenderList(m,A),this.info.render.frame++,Wt===!0&&st.beginShadows();let G=p.state.shadowsArray;vt.render(G,A,z),Wt===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=m.opaque,B=m.transmissive;if(p.setupLights(),z.isArrayCamera){let tt=z.cameras;if(B.length>0)for(let ht=0,gt=tt.length;ht<gt;ht++){let dt=tt[ht];Yh(W,B,A,dt)}qt&&bt.render(A);for(let ht=0,gt=tt.length;ht<gt;ht++){let dt=tt[ht];qh(m,A,dt,dt.viewport)}}else B.length>0&&Yh(W,B,A,z),qt&&bt.render(A),qh(m,A,z);R!==null&&w===0&&(Vt.updateMultisampleRenderTarget(R),Vt.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(_,A,z),ct.resetDefaultState(),S=-1,b=null,v.pop(),v.length>0?(p=v[v.length-1],Wt===!0&&st.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Zc(A,z,G,W){if(A.visible===!1)return;if(A.layers.test(z.layers)){if(A.isGroup)G=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(z);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||ae.intersectsSprite(A)){W&&Ct.setFromMatrixPosition(A.matrixWorld).applyMatrix4(J);let ht=V.update(A),gt=A.material;gt.visible&&m.push(A,ht,gt,G,Ct.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||ae.intersectsObject(A))){let ht=V.update(A),gt=A.material;if(W&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ct.copy(A.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),Ct.copy(ht.boundingSphere.center)),Ct.applyMatrix4(A.matrixWorld).applyMatrix4(J)),Array.isArray(gt)){let dt=ht.groups;for(let At=0,It=dt.length;At<It;At++){let Tt=dt[At],Yt=gt[Tt.materialIndex];Yt&&Yt.visible&&m.push(A,ht,Yt,G,Ct.z,Tt)}}else gt.visible&&m.push(A,ht,gt,G,Ct.z,null)}}let tt=A.children;for(let ht=0,gt=tt.length;ht<gt;ht++)Zc(tt[ht],z,G,W)}function qh(A,z,G,W){let B=A.opaque,tt=A.transmissive,ht=A.transparent;p.setupLightsView(G),Wt===!0&&st.setGlobalState(_.clippingPlanes,G),W&&yt.viewport(C.copy(W)),B.length>0&&xo(B,z,G),tt.length>0&&xo(tt,z,G),ht.length>0&&xo(ht,z,G),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function Yh(A,z,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new ln(1,1,{generateMipmaps:!0,type:zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float")?Ii:Hn,minFilter:Vn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Jt.workingColorSpace}));let tt=p.state.transmissionRenderTarget[W.id],ht=W.viewport||C;tt.setSize(ht.z*_.transmissionResolutionScale,ht.w*_.transmissionResolutionScale);let gt=_.getRenderTarget(),dt=_.getActiveCubeFace(),At=_.getActiveMipmapLevel();_.setRenderTarget(tt),_.getClearColor(N),O=_.getClearAlpha(),O<1&&_.setClearColor(16777215,.5),_.clear(),qt&&bt.render(G);let It=_.toneMapping;_.toneMapping=ui;let Tt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),Wt===!0&&st.setGlobalState(_.clippingPlanes,W),xo(A,G,W),Vt.updateMultisampleRenderTarget(tt),Vt.updateRenderTargetMipmap(tt),zt.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let re=0,Me=z.length;re<Me;re++){let de=z[re],ce=de.object,Et=de.geometry,_e=de.material,Qt=de.group;if(_e.side===Te&&ce.layers.test(W.layers)){let sn=_e.side;_e.side=ke,_e.needsUpdate=!0,Zh(ce,G,W,Et,_e,Qt),_e.side=sn,_e.needsUpdate=!0,Yt=!0}}Yt===!0&&(Vt.updateMultisampleRenderTarget(tt),Vt.updateRenderTargetMipmap(tt))}_.setRenderTarget(gt,dt,At),_.setClearColor(N,O),Tt!==void 0&&(W.viewport=Tt),_.toneMapping=It}function xo(A,z,G){let W=z.isScene===!0?z.overrideMaterial:null;for(let B=0,tt=A.length;B<tt;B++){let ht=A[B],gt=ht.object,dt=ht.geometry,At=ht.group,It=ht.material;It.allowOverride===!0&&W!==null&&(It=W),gt.layers.test(G.layers)&&Zh(gt,z,G,dt,It,At)}}function Zh(A,z,G,W,B,tt){A.onBeforeRender(_,z,G,W,B,tt),A.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),B.onBeforeRender(_,z,G,W,A,tt),B.transparent===!0&&B.side===Te&&B.forceSinglePass===!1?(B.side=ke,B.needsUpdate=!0,_.renderBufferDirect(G,z,W,B,A,tt),B.side=yn,B.needsUpdate=!0,_.renderBufferDirect(G,z,W,B,A,tt),B.side=Te):_.renderBufferDirect(G,z,W,B,A,tt),A.onAfterRender(_,z,G,W,B,tt)}function yo(A,z,G){z.isScene!==!0&&(z=Mt);let W=_t.get(A),B=p.state.lights,tt=p.state.shadowsArray,ht=B.state.version,gt=q.getParameters(A,B.state,tt,z,G),dt=q.getProgramCacheKey(gt),At=W.programs;W.environment=A.isMeshStandardMaterial?z.environment:null,W.fog=z.fog,W.envMap=(A.isMeshStandardMaterial?we:Ie).get(A.envMap||W.environment),W.envMapRotation=W.environment!==null&&A.envMap===null?z.environmentRotation:A.envMapRotation,At===void 0&&(A.addEventListener("dispose",$),At=new Map,W.programs=At);let It=At.get(dt);if(It!==void 0){if(W.currentProgram===It&&W.lightsStateVersion===ht)return Jh(A,gt),It}else gt.uniforms=q.getUniforms(A),A.onBeforeCompile(gt,_),It=q.acquireProgram(gt,dt),At.set(dt,It),W.uniforms=gt.uniforms;let Tt=W.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Tt.clippingPlanes=st.uniform),Jh(A,gt),W.needsLights=Kd(A),W.lightsStateVersion=ht,W.needsLights&&(Tt.ambientLightColor.value=B.state.ambient,Tt.lightProbe.value=B.state.probe,Tt.directionalLights.value=B.state.directional,Tt.directionalLightShadows.value=B.state.directionalShadow,Tt.spotLights.value=B.state.spot,Tt.spotLightShadows.value=B.state.spotShadow,Tt.rectAreaLights.value=B.state.rectArea,Tt.ltc_1.value=B.state.rectAreaLTC1,Tt.ltc_2.value=B.state.rectAreaLTC2,Tt.pointLights.value=B.state.point,Tt.pointLightShadows.value=B.state.pointShadow,Tt.hemisphereLights.value=B.state.hemi,Tt.directionalShadowMap.value=B.state.directionalShadowMap,Tt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Tt.spotShadowMap.value=B.state.spotShadowMap,Tt.spotLightMatrix.value=B.state.spotLightMatrix,Tt.spotLightMap.value=B.state.spotLightMap,Tt.pointShadowMap.value=B.state.pointShadowMap,Tt.pointShadowMatrix.value=B.state.pointShadowMatrix),W.currentProgram=It,W.uniformsList=null,It}function $h(A){if(A.uniformsList===null){let z=A.currentProgram.getUniforms();A.uniformsList=Ys.seqWithValue(z.seq,A.uniforms)}return A.uniformsList}function Jh(A,z){let G=_t.get(A);G.outputColorSpace=z.outputColorSpace,G.batching=z.batching,G.batchingColor=z.batchingColor,G.instancing=z.instancing,G.instancingColor=z.instancingColor,G.instancingMorph=z.instancingMorph,G.skinning=z.skinning,G.morphTargets=z.morphTargets,G.morphNormals=z.morphNormals,G.morphColors=z.morphColors,G.morphTargetsCount=z.morphTargetsCount,G.numClippingPlanes=z.numClippingPlanes,G.numIntersection=z.numClipIntersection,G.vertexAlphas=z.vertexAlphas,G.vertexTangents=z.vertexTangents,G.toneMapping=z.toneMapping}function $d(A,z,G,W,B){z.isScene!==!0&&(z=Mt),Vt.resetTextureUnits();let tt=z.fog,ht=W.isMeshStandardMaterial?z.environment:null,gt=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:oi,dt=(W.isMeshStandardMaterial?we:Ie).get(W.envMap||ht),At=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,It=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Tt=!!G.morphAttributes.position,Yt=!!G.morphAttributes.normal,re=!!G.morphAttributes.color,Me=ui;W.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Me=_.toneMapping);let de=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ce=de!==void 0?de.length:0,Et=_t.get(W),_e=p.state.lights;if(Wt===!0&&(Y===!0||A!==b)){let $e=A===b&&W.id===S;st.setState(W,A,$e)}let Qt=!1;W.version===Et.__version?(Et.needsLights&&Et.lightsStateVersion!==_e.state.version||Et.outputColorSpace!==gt||B.isBatchedMesh&&Et.batching===!1||!B.isBatchedMesh&&Et.batching===!0||B.isBatchedMesh&&Et.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Et.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Et.instancing===!1||!B.isInstancedMesh&&Et.instancing===!0||B.isSkinnedMesh&&Et.skinning===!1||!B.isSkinnedMesh&&Et.skinning===!0||B.isInstancedMesh&&Et.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Et.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Et.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Et.instancingMorph===!1&&B.morphTexture!==null||Et.envMap!==dt||W.fog===!0&&Et.fog!==tt||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==st.numPlanes||Et.numIntersection!==st.numIntersection)||Et.vertexAlphas!==At||Et.vertexTangents!==It||Et.morphTargets!==Tt||Et.morphNormals!==Yt||Et.morphColors!==re||Et.toneMapping!==Me||Et.morphTargetsCount!==ce)&&(Qt=!0):(Qt=!0,Et.__version=W.version);let sn=Et.currentProgram;Qt===!0&&(sn=yo(W,z,B));let _s=!1,rn=!1,_r=!1,ve=sn.getUniforms(),mn=Et.uniforms;if(yt.useProgram(sn.program)&&(_s=!0,rn=!0,_r=!0),W.id!==S&&(S=W.id,rn=!0),_s||b!==A){yt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ve.setValue(D,"projectionMatrix",A.projectionMatrix),ve.setValue(D,"viewMatrix",A.matrixWorldInverse);let Ke=ve.map.cameraPosition;Ke!==void 0&&Ke.setValue(D,pt.setFromMatrixPosition(A.matrixWorld)),Pt.logarithmicDepthBuffer&&ve.setValue(D,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ve.setValue(D,"isOrthographic",A.isOrthographicCamera===!0),b!==A&&(b=A,rn=!0,_r=!0)}if(B.isSkinnedMesh){ve.setOptional(D,B,"bindMatrix"),ve.setOptional(D,B,"bindMatrixInverse");let $e=B.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),ve.setValue(D,"boneTexture",$e.boneTexture,Vt))}B.isBatchedMesh&&(ve.setOptional(D,B,"batchingTexture"),ve.setValue(D,"batchingTexture",B._matricesTexture,Vt),ve.setOptional(D,B,"batchingIdTexture"),ve.setValue(D,"batchingIdTexture",B._indirectTexture,Vt),ve.setOptional(D,B,"batchingColorTexture"),B._colorsTexture!==null&&ve.setValue(D,"batchingColorTexture",B._colorsTexture,Vt));let gn=G.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&nt.update(B,G,sn),(rn||Et.receiveShadow!==B.receiveShadow)&&(Et.receiveShadow=B.receiveShadow,ve.setValue(D,"receiveShadow",B.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(mn.envMap.value=dt,mn.flipEnvMap.value=dt.isCubeTexture&&dt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&z.environment!==null&&(mn.envMapIntensity.value=z.environmentIntensity),rn&&(ve.setValue(D,"toneMappingExposure",_.toneMappingExposure),Et.needsLights&&Jd(mn,_r),tt&&W.fog===!0&&K.refreshFogUniforms(mn,tt),K.refreshMaterialUniforms(mn,W,H,Z,p.state.transmissionRenderTarget[A.id]),Ys.upload(D,$h(Et),mn,Vt)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Ys.upload(D,$h(Et),mn,Vt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ve.setValue(D,"center",B.center),ve.setValue(D,"modelViewMatrix",B.modelViewMatrix),ve.setValue(D,"normalMatrix",B.normalMatrix),ve.setValue(D,"modelMatrix",B.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let $e=W.uniformsGroups;for(let Ke=0,$c=$e.length;Ke<$c;Ke++){let Hi=$e[Ke];Bt.update(Hi,sn),Bt.bind(Hi,sn)}}return sn}function Jd(A,z){A.ambientLightColor.needsUpdate=z,A.lightProbe.needsUpdate=z,A.directionalLights.needsUpdate=z,A.directionalLightShadows.needsUpdate=z,A.pointLights.needsUpdate=z,A.pointLightShadows.needsUpdate=z,A.spotLights.needsUpdate=z,A.spotLightShadows.needsUpdate=z,A.rectAreaLights.needsUpdate=z,A.hemisphereLights.needsUpdate=z}function Kd(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,z,G){let W=_t.get(A);W.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),_t.get(A.texture).__webglTexture=z,_t.get(A.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:G,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,z){let G=_t.get(A);G.__webglFramebuffer=z,G.__useDefaultFramebuffer=z===void 0};let Qd=D.createFramebuffer();this.setRenderTarget=function(A,z=0,G=0){R=A,T=z,w=G;let W=!0,B=null,tt=!1,ht=!1;if(A){let dt=_t.get(A);if(dt.__useDefaultFramebuffer!==void 0)yt.bindFramebuffer(D.FRAMEBUFFER,null),W=!1;else if(dt.__webglFramebuffer===void 0)Vt.setupRenderTarget(A);else if(dt.__hasExternalTextures)Vt.rebindTextures(A,_t.get(A.texture).__webglTexture,_t.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Tt=A.depthTexture;if(dt.__boundDepthTexture!==Tt){if(Tt!==null&&_t.has(Tt)&&(A.width!==Tt.image.width||A.height!==Tt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(A)}}let At=A.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(ht=!0);let It=_t.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(It[z])?B=It[z][G]:B=It[z],tt=!0):A.samples>0&&Vt.useMultisampledRTT(A)===!1?B=_t.get(A).__webglMultisampledFramebuffer:Array.isArray(It)?B=It[G]:B=It,C.copy(A.viewport),P.copy(A.scissor),U=A.scissorTest}else C.copy(ft).multiplyScalar(H).floor(),P.copy(Nt).multiplyScalar(H).floor(),U=Kt;if(G!==0&&(B=Qd),yt.bindFramebuffer(D.FRAMEBUFFER,B)&&W&&yt.drawBuffers(A,B),yt.viewport(C),yt.scissor(P),yt.setScissorTest(U),tt){let dt=_t.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+z,dt.__webglTexture,G)}else if(ht){let dt=z;for(let At=0;At<A.textures.length;At++){let It=_t.get(A.textures[At]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+At,It.__webglTexture,G,dt)}}else if(A!==null&&G!==0){let dt=_t.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,dt.__webglTexture,G)}S=-1},this.readRenderTargetPixels=function(A,z,G,W,B,tt,ht,gt=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let dt=_t.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ht!==void 0&&(dt=dt[ht]),dt){yt.bindFramebuffer(D.FRAMEBUFFER,dt);try{let At=A.textures[gt],It=At.format,Tt=At.type;if(!Pt.textureFormatReadable(It)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pt.textureTypeReadable(Tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=A.width-W&&G>=0&&G<=A.height-B&&(A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+gt),D.readPixels(z,G,W,B,St.convert(It),St.convert(Tt),tt))}finally{let At=R!==null?_t.get(R).__webglFramebuffer:null;yt.bindFramebuffer(D.FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(A,z,G,W,B,tt,ht,gt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let dt=_t.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ht!==void 0&&(dt=dt[ht]),dt)if(z>=0&&z<=A.width-W&&G>=0&&G<=A.height-B){yt.bindFramebuffer(D.FRAMEBUFFER,dt);let At=A.textures[gt],It=At.format,Tt=At.type;if(!Pt.textureFormatReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pt.textureTypeReadable(Tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Yt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Yt),D.bufferData(D.PIXEL_PACK_BUFFER,tt.byteLength,D.STREAM_READ),A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+gt),D.readPixels(z,G,W,B,St.convert(It),St.convert(Tt),0);let re=R!==null?_t.get(R).__webglFramebuffer:null;yt.bindFramebuffer(D.FRAMEBUFFER,re);let Me=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await af(D,Me,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Yt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,tt),D.deleteBuffer(Yt),D.deleteSync(Me),tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,z=null,G=0){let W=Math.pow(2,-G),B=Math.floor(A.image.width*W),tt=Math.floor(A.image.height*W),ht=z!==null?z.x:0,gt=z!==null?z.y:0;Vt.setTexture2D(A,0),D.copyTexSubImage2D(D.TEXTURE_2D,G,0,0,ht,gt,B,tt),yt.unbindTexture()};let jd=D.createFramebuffer(),tp=D.createFramebuffer();this.copyTextureToTexture=function(A,z,G=null,W=null,B=0,tt=null){tt===null&&(B!==0?(zs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),tt=B,B=0):tt=0);let ht,gt,dt,At,It,Tt,Yt,re,Me,de=A.isCompressedTexture?A.mipmaps[tt]:A.image;if(G!==null)ht=G.max.x-G.min.x,gt=G.max.y-G.min.y,dt=G.isBox3?G.max.z-G.min.z:1,At=G.min.x,It=G.min.y,Tt=G.isBox3?G.min.z:0;else{let gn=Math.pow(2,-B);ht=Math.floor(de.width*gn),gt=Math.floor(de.height*gn),A.isDataArrayTexture?dt=de.depth:A.isData3DTexture?dt=Math.floor(de.depth*gn):dt=1,At=0,It=0,Tt=0}W!==null?(Yt=W.x,re=W.y,Me=W.z):(Yt=0,re=0,Me=0);let ce=St.convert(z.format),Et=St.convert(z.type),_e;z.isData3DTexture?(Vt.setTexture3D(z,0),_e=D.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Vt.setTexture2DArray(z,0),_e=D.TEXTURE_2D_ARRAY):(Vt.setTexture2D(z,0),_e=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,z.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,z.unpackAlignment);let Qt=D.getParameter(D.UNPACK_ROW_LENGTH),sn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),_s=D.getParameter(D.UNPACK_SKIP_PIXELS),rn=D.getParameter(D.UNPACK_SKIP_ROWS),_r=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,de.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,de.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,At),D.pixelStorei(D.UNPACK_SKIP_ROWS,It),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Tt);let ve=A.isDataArrayTexture||A.isData3DTexture,mn=z.isDataArrayTexture||z.isData3DTexture;if(A.isDepthTexture){let gn=_t.get(A),$e=_t.get(z),Ke=_t.get(gn.__renderTarget),$c=_t.get($e.__renderTarget);yt.bindFramebuffer(D.READ_FRAMEBUFFER,Ke.__webglFramebuffer),yt.bindFramebuffer(D.DRAW_FRAMEBUFFER,$c.__webglFramebuffer);for(let Hi=0;Hi<dt;Hi++)ve&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,_t.get(A).__webglTexture,B,Tt+Hi),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,_t.get(z).__webglTexture,tt,Me+Hi)),D.blitFramebuffer(At,It,ht,gt,Yt,re,ht,gt,D.DEPTH_BUFFER_BIT,D.NEAREST);yt.bindFramebuffer(D.READ_FRAMEBUFFER,null),yt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(B!==0||A.isRenderTargetTexture||_t.has(A)){let gn=_t.get(A),$e=_t.get(z);yt.bindFramebuffer(D.READ_FRAMEBUFFER,jd),yt.bindFramebuffer(D.DRAW_FRAMEBUFFER,tp);for(let Ke=0;Ke<dt;Ke++)ve?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,gn.__webglTexture,B,Tt+Ke):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,gn.__webglTexture,B),mn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,$e.__webglTexture,tt,Me+Ke):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,$e.__webglTexture,tt),B!==0?D.blitFramebuffer(At,It,ht,gt,Yt,re,ht,gt,D.COLOR_BUFFER_BIT,D.NEAREST):mn?D.copyTexSubImage3D(_e,tt,Yt,re,Me+Ke,At,It,ht,gt):D.copyTexSubImage2D(_e,tt,Yt,re,At,It,ht,gt);yt.bindFramebuffer(D.READ_FRAMEBUFFER,null),yt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else mn?A.isDataTexture||A.isData3DTexture?D.texSubImage3D(_e,tt,Yt,re,Me,ht,gt,dt,ce,Et,de.data):z.isCompressedArrayTexture?D.compressedTexSubImage3D(_e,tt,Yt,re,Me,ht,gt,dt,ce,de.data):D.texSubImage3D(_e,tt,Yt,re,Me,ht,gt,dt,ce,Et,de):A.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,tt,Yt,re,ht,gt,ce,Et,de.data):A.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,tt,Yt,re,de.width,de.height,ce,de.data):D.texSubImage2D(D.TEXTURE_2D,tt,Yt,re,ht,gt,ce,Et,de);D.pixelStorei(D.UNPACK_ROW_LENGTH,Qt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,sn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,_s),D.pixelStorei(D.UNPACK_SKIP_ROWS,rn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,_r),tt===0&&z.generateMipmaps&&D.generateMipmap(_e),yt.unbindTexture()},this.initRenderTarget=function(A){_t.get(A).__webglFramebuffer===void 0&&Vt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Vt.setTextureCube(A,0):A.isData3DTexture?Vt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Vt.setTexture2DArray(A,0):Vt.setTexture2D(A,0),yt.unbindTexture()},this.resetState=function(){T=0,w=0,R=null,yt.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}};var Zr={on:1.5992077589035034,amb:.09694574773311615};var Js=Math.pow(2,-24),$r=Symbol("SKIP_GENERATION"),cc={strategy:0,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[$r]:!1};function he(s,t,e){return e.min.x=t[s],e.min.y=t[s+1],e.min.z=t[s+2],e.max.x=t[s+3],e.max.y=t[s+4],e.max.z=t[s+5],e}function Jr(s){let t=-1,e=-1/0;for(let n=0;n<3;n++){let i=s[n+3]-s[n];i>e&&(e=i,t=n)}return t}function ch(s,t,e){for(let n=0;n<3;n++){let i=t[s+2*n],r=t[s+2*n+1],o=i-r,a=i+r;o<e[n]&&(e[n]=o),a>e[n+3]&&(e[n+3]=a)}}function lc(s){let t=s[3]-s[0],e=s[4]-s[1],n=s[5]-s[2];return 2*(t*e+e*n+n*t)}function $t(s,t){return t[s+15]===65535}function ie(s,t){return t[s+6]}function oe(s,t){return t[s+14]}function te(s){return s+8}function ee(s,t){let e=t[s+6];return s+e*8}function Ks(s,t){return t[s+7]}function hc(s,t,e,n,i){let r=1/0,o=1/0,a=1/0,c=-1/0,l=-1/0,h=-1/0,u=1/0,f=1/0,d=1/0,g=-1/0,x=-1/0,m=-1/0,p=s.offset||0;for(let y=(t-p)*6,v=(t+e-p)*6;y<v;y+=6){let _=s[y+0],M=s[y+1],T=_-M,w=_+M;T<r&&(r=T),w>c&&(c=w),_<u&&(u=_),_>g&&(g=_);let R=s[y+2],S=s[y+3],b=R-S,C=R+S;b<o&&(o=b),C>l&&(l=C),R<f&&(f=R),R>x&&(x=R);let P=s[y+4],U=s[y+5],N=P-U,O=P+U;N<a&&(a=N),O>h&&(h=O),P<d&&(d=P),P>m&&(m=P)}n[0]=r,n[1]=o,n[2]=a,n[3]=c,n[4]=l,n[5]=h,i[0]=u,i[1]=f,i[2]=d,i[3]=g,i[4]=x,i[5]=m}var Yn=8,hh=8,lh=new Int32Array(Yn),qn=new Float32Array(Yn*6),Qs=new Float32Array(Yn*6),Dn=new Float32Array(6),uc=new Float32Array(6),Li=new Int32Array(hh),kf=new Float32Array(hh*6);function fy(s,t,e,n){for(let i=0;i<3;i++){let r=t[s+2*i],o=t[s+2*i+1],a=r-o,c=r+o;a<e[n+i]&&(e[n+i]=a),c>e[n+i+3]&&(e[n+i+3]=c)}}function Vf(s,t){let e=s[t+3]-s[t],n=s[t+4]-s[t+1],i=s[t+5]-s[t+2];return 2*(e*n+n*i+i*e)}function Hf(s,t,e,n,i,r){let o=-1,a=0;if(r===0)o=Jr(t),o!==-1&&(a=(t[o]+t[o+3])/2);else if(r===1)o=Jr(s),o!==-1&&(a=dy(e,n,i,o));else if(r===2){let c=lc(s),l=1.25*i,h=e.offset||0,u=(n-h)*6,f=(n+i-h)*6;for(let d=0;d<3;d++){let g=t[d],p=(t[d+3]-g)/Yn;if(i<hh){for(let y=0;y<i;y++){let v=u+y*6,_=e[v+2*d],M=y;for(;M>0&&e[Li[M-1]+2*d]>_;)Li[M]=Li[M-1],M--;Li[M]=v}for(let y=0;y<3;y++)Dn[y]=1/0,Dn[y+3]=-1/0,uc[y]=1/0,uc[y+3]=-1/0;for(let y=i-1;y>=0;y--)ch(Li[y],e,uc),kf.set(uc,y*6);for(let y=0;y<i-1;y++){ch(Li[y],e,Dn);let v=e[Li[y+1]+2*d];if(e[Li[y]+2*d]===v)continue;let _=y+1,M=i-_,T=lc(Dn)/c,w=Vf(kf,_*6)/c,R=1+1.25*(T*_+w*M);R<l&&(o=d,l=R,a=v)}}else{for(let _=0;_<Yn;_++){lh[_]=0;for(let M=0;M<3;M++)qn[_*6+M]=1/0,qn[_*6+M+3]=-1/0}for(let _=u;_<f;_+=6){let w=~~((e[_+2*d]-g)/p);w>=Yn&&(w=Yn-1),lh[w]++,fy(_,e,qn,w*6)}let y=(Yn-1)*6;for(let _=0;_<6;_++)Qs[y+_]=qn[y+_];for(let _=Yn-2;_>=0;_--){let M=_*6,T=M+6;for(let w=0;w<3;w++)Qs[M+w]=Math.min(qn[M+w],Qs[T+w]),Qs[M+w+3]=Math.max(qn[M+w+3],Qs[T+w+3])}let v=0;for(let _=0;_<Yn-1;_++){let M=_*6,T=lh[_];if(T!==0)for(let C=0;C<3;C++)v===0?(Dn[C]=qn[M+C],Dn[C+3]=qn[M+C+3]):(Dn[C]=Math.min(Dn[C],qn[M+C]),Dn[C+3]=Math.max(Dn[C+3],qn[M+C+3]));v+=T;let w=0,R=0;v!==0&&(w=lc(Dn)/c);let S=i-v;S!==0&&(R=Vf(Qs,M+6)/c);let b=1+1.25*(w*v+R*S);b<l&&(o=d,l=b,a=g+p+_*p)}}}}else console.warn(`BVH: Invalid build strategy value ${r} used.`);return{axis:o,pos:a}}function dy(s,t,e,n){let i=0,r=s.offset;for(let o=t,a=t+e;o<a;o++)i+=s[(o-r)*6+n*2];return i/e}function Gf(s,t,e,n,i,r){let o=n,a=n+i-1,c=r.pos,l=r.axis*2,h=e.offset||0;for(;;){for(;o<=a&&e[(o-h)*6+l]<c;)o++;for(;o<=a&&e[(a-h)*6+l]>=c;)a--;if(o<a){for(let u=0;u<t;u++){let f=s[o*t+u];s[o*t+u]=s[a*t+u],s[a*t+u]=f}for(let u=0;u<6;u++){let f=o-h,d=a-h,g=e[f*6+u];e[f*6+u]=e[d*6+u],e[d*6+u]=g}o++,a--}else return o}}var py=Math.pow(2,32),js=new Float32Array(6),fc=new Float32Array(6);function my(s,t,e,n,i,r){let{maxDepth:o,verbose:a,targetLeafSize:c,_strictLeafSize:l=1/0,strategy:h,onProgress:u,useSharedArrayBuffer:f=!1}=i,d=s.primitiveBuffer,g=s.primitiveBufferStride,x=f?SharedArrayBuffer:ArrayBuffer,m=new x(32*Math.max(1,2*Math.ceil(n)-1)),p=new Float32Array(m),y=new Uint32Array(m),v=new Uint16Array(m),_=0,M=!1;return hc(t,e,n,js,fc),R(e,n,0),m.slice(0,_*32);function T(S){u&&u((S-r.offset)/r.count)}function w(S,b,C){let P=S*2;y[S+6]=b,v[P+14]=C,v[P+15]=65535,T(b+C)}function R(S,b,C){let P=_++,U=P*8;p.set(js,U),!M&&C>=o&&(M=!0,a&&console.warn(`BVH: Max depth of ${o} reached when generating BVH. Consider increasing maxDepth.`));let N=b>l;if(b<=c&&!N||C>=o){w(U,S,b);return}let O=Hf(js,fc,t,S,b,h),k=O.axis===-1?-1:Gf(d,g,t,S,b,O);if(O.axis===-1||k===S||k===S+b){if(!N){w(U,S,b);return}O.axis=Math.max(0,Jr(js)),k=S+Math.max(1,Math.floor(b/2))}y[U+7]=O.axis;let Z=k-S;hc(t,S,Z,js,fc),R(S,Z,C+1);let H=_-P;if(H>py)throw new Error("MeshBVH: Cannot store relative child node offset greater than 32 bits.");y[U+6]=H;let et=b-Z;hc(t,k,et,js,fc),R(k,et,C+1)}}function Wf(s,t){let e=s.getRootRanges(t.range),n=e[0],i=e[e.length-1],r={offset:n.offset,count:i.offset+i.count-n.offset},o=new Float32Array(6*r.count);o.offset=r.offset,s.computePrimitiveBounds(r.offset,r.count,o),s._roots=e.map(a=>my(s,o,a.offset,a.count,t,r))}var Di=class{constructor(t){this._getNewPrimitive=t,this._primitives=[]}getPrimitive(){let t=this._primitives;return t.length===0?this._getNewPrimitive():t.pop()}releasePrimitive(t){this._primitives.push(t)}};var uh=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let t=[],e=null;this.setBuffer=n=>{e&&t.push(e),e=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{e=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,t.length!==0&&this.setBuffer(t.pop())}}},Xt=new uh;var Ui,er,tr=[],dc=new Di(()=>new le);function Xf(s,t,e,n,i,r){Ui=dc.getPrimitive(),er=dc.getPrimitive(),tr.push(Ui,er),Xt.setBuffer(s._roots[t]);let o=fh(0,s.geometry,e,n,i,r);Xt.clearBuffer(),dc.releasePrimitive(Ui),dc.releasePrimitive(er),tr.pop(),tr.pop();let a=tr.length;return a>0&&(er=tr[a-1],Ui=tr[a-2]),o}function fh(s,t,e,n,i=null,r=0,o=0){let{float32Array:a,uint16Array:c,uint32Array:l}=Xt,h=s*2;if($t(h,c)){let f=ie(s,l),d=oe(h,c);return he(s,a,Ui),n(f,d,!1,o,r+s/8,Ui)}else{let b=function(P){let{uint16Array:U,uint32Array:N}=Xt,O=P*2;for(;!$t(O,U);)P=te(P),O=P*2;return ie(P,N)},C=function(P){let{uint16Array:U,uint32Array:N}=Xt,O=P*2;for(;!$t(O,U);)P=ee(P,N),O=P*2;return ie(P,N)+oe(O,U)},f=te(s),d=ee(s,l),g=f,x=d,m,p,y,v;if(i&&(y=Ui,v=er,he(g,a,y),he(x,a,v),m=i(y),p=i(v),p<m)){g=d,x=f;let P=m;m=p,p=P,y=v}y||(y=Ui,he(g,a,y));let _=$t(g*2,c),M=e(y,_,m,o+1,r+g/8),T;if(M===2){let P=b(g),N=C(g)-P;T=n(P,N,!0,o+1,r+g/8,y)}else T=M&&fh(g,t,e,n,i,r,o+1);if(T)return!0;v=er,he(x,a,v);let w=$t(x*2,c),R=e(v,w,p,o+1,r+x/8),S;if(R===2){let P=b(x),N=C(x)-P;S=n(P,N,!0,o+1,r+x/8,v)}else S=R&&fh(x,t,e,n,i,r,o+1);return!!S}}var Kr=new Xt.constructor,pc=new Xt.constructor,Ni=new Di(()=>new le),nr=new le,ir=new le,ph=new le,mh=new le,gh=!1;function qf(s,t,e,n){if(gh)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");gh=!0;let i=s._roots,r=t._roots,o,a=0,c=0,l=new kt().copy(e).invert();for(let h=0,u=i.length;h<u;h++){Kr.setBuffer(i[h]),c=0;let f=Ni.getPrimitive();he(0,Kr.float32Array,f),f.applyMatrix4(l);for(let d=0,g=r.length;d<g&&(pc.setBuffer(r[d]),o=Un(0,0,e,l,n,a,c,0,0,f),pc.clearBuffer(),c+=r[d].byteLength/32,!o);d++);if(Ni.releasePrimitive(f),Kr.clearBuffer(),a+=i[h].byteLength/32,o)break}return gh=!1,o}function Un(s,t,e,n,i,r=0,o=0,a=0,c=0,l=null,h=!1){let u,f;h?(u=pc,f=Kr):(u=Kr,f=pc);let d=u.float32Array,g=u.uint32Array,x=u.uint16Array,m=f.float32Array,p=f.uint32Array,y=f.uint16Array,v=s*2,_=t*2,M=$t(v,x),T=$t(_,y),w=!1;if(T&&M)h?w=i(ie(t,p),oe(t*2,y),ie(s,g),oe(s*2,x),c,o+t/8,a,r+s/8):w=i(ie(s,g),oe(s*2,x),ie(t,p),oe(t*2,y),a,r+s/8,c,o+t/8);else if(T){let R=Ni.getPrimitive();he(t,m,R),R.applyMatrix4(e);let S=te(s),b=ee(s,g);he(S,d,nr),he(b,d,ir);let C=R.intersectsBox(nr),P=R.intersectsBox(ir);w=C&&Un(t,S,n,e,i,o,r,c,a+1,R,!h)||P&&Un(t,b,n,e,i,o,r,c,a+1,R,!h),Ni.releasePrimitive(R)}else{let R=te(t),S=ee(t,p);he(R,m,ph),he(S,m,mh);let b=l.intersectsBox(ph),C=l.intersectsBox(mh);if(b&&C)w=Un(s,R,e,n,i,r,o,a,c+1,l,h)||Un(s,S,e,n,i,r,o,a,c+1,l,h);else if(b)if(M)w=Un(s,R,e,n,i,r,o,a,c+1,l,h);else{let P=Ni.getPrimitive();P.copy(ph).applyMatrix4(e);let U=te(s),N=ee(s,g);he(U,d,nr),he(N,d,ir);let O=P.intersectsBox(nr),k=P.intersectsBox(ir);w=O&&Un(R,U,n,e,i,o,r,c,a+1,P,!h)||k&&Un(R,N,n,e,i,o,r,c,a+1,P,!h),Ni.releasePrimitive(P)}else if(C)if(M)w=Un(s,S,e,n,i,r,o,a,c+1,l,h);else{let P=Ni.getPrimitive();P.copy(mh).applyMatrix4(e);let U=te(s),N=ee(s,g);he(U,d,nr),he(N,d,ir);let O=P.intersectsBox(nr),k=P.intersectsBox(ir);w=O&&Un(S,U,n,e,i,o,r,c,a+1,P,!h)||k&&Un(S,N,n,e,i,o,r,c,a+1,P,!h),Ni.releasePrimitive(P)}}return w}var mc=new class{constructor(){let s=null,t=null,e=null,n=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(r,o)=>{if(n)throw new Error("BVHTraversalHelper: cannot call setBVH during an active traversal.");this.root=o,this.buffer=s=r._roots[o],this.uint16Array=e=new Uint16Array(s),this.uint32Array=t=new Uint32Array(s)},this.reset=()=>{this.root=null,this.buffer=s=null,this.uint16Array=e=null,this.uint32Array=t=null},this.getRangeStart=r=>{let o=r*2;for(;!$t(o,e);)r=te(r),o=r*2;return ie(r,t)},this.getRangeEnd=r=>{let o=r*2;for(;!$t(o,e);)r=ee(r,t),o=r*2;return ie(r,t)+oe(o,e)};let i=(r,o,a)=>{let c=o*2,l=$t(c,e);if(!r(a,l,o)&&!l){let u=te(o),f=ee(o,t);i(r,u,a+1),i(r,f,a+1)}};this.traverseBuffer=r=>{if(n)throw new Error("BVHTraversalHelper: cannot start a traversal during an active traversal.");n=!0;try{i(r,0,0)}finally{n=!1}},this.traverse=r=>{this.traverseBuffer((o,a,c)=>{if(a){let l=c*2,h=t[c+6],u=e[l+14];return r(o,a,new Float32Array(s,c*4,6),h,u)}else{let l=Ks(c,t);return r(o,a,new Float32Array(s,c*4,6),l)}})}}};var Yf=new le,sr=new Float32Array(6),gc=class{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(t){t={...cc,...t},"maxLeafSize"in t&&(console.warn('BVH: "maxLeafSize" option has been deprecated. Use "targetLeafSize", instead.'),t={...t,targetLeafSize:t.maxLeafSize}),Wf(this,t)}getRootRanges(){throw new Error("BVH: getRootRanges() not implemented")}writePrimitiveBounds(){throw new Error("BVH: writePrimitiveBounds() not implemented")}writePrimitiveRangeBounds(t,e,n,i){let r=1/0,o=1/0,a=1/0,c=-1/0,l=-1/0,h=-1/0;for(let u=t,f=t+e;u<f;u++){this.writePrimitiveBounds(u,sr,0);let[d,g,x,m,p,y]=sr;d<r&&(r=d),m>c&&(c=m),g<o&&(o=g),p>l&&(l=p),x<a&&(a=x),y>h&&(h=y)}return n[i+0]=r,n[i+1]=o,n[i+2]=a,n[i+3]=c,n[i+4]=l,n[i+5]=h,n}computePrimitiveBounds(t,e,n){let i=n.offset||0;for(let r=t,o=t+e;r<o;r++){this.writePrimitiveBounds(r,sr,0);let[a,c,l,h,u,f]=sr,d=(a+h)/2,g=(c+u)/2,x=(l+f)/2,m=(h-a)/2,p=(u-c)/2,y=(f-l)/2,v=(r-i)*6;n[v+0]=d,n[v+1]=m+(Math.abs(d)+m)*Js,n[v+2]=g,n[v+3]=p+(Math.abs(g)+p)*Js,n[v+4]=x,n[v+5]=y+(Math.abs(x)+y)*Js}return n}shiftPrimitiveOffsets(t){let e=this._indirectBuffer;if(e)for(let n=0,i=e.length;n<i;n++)e[n]+=t;else{let n=this._roots;for(let i=0;i<n.length;i++){let r=n[i],o=new Uint32Array(r),a=new Uint16Array(r),c=r.byteLength/32;for(let l=0;l<c;l++){let h=8*l,u=2*h;$t(u,a)&&(o[h+6]+=t)}}}}traverse(t,e=0){mc.setBVH(this,e),mc.traverse(t),mc.reset()}refit(){let t=this._roots;for(let e=0,n=t.length;e<n;e++){let i=t[e],r=new Uint32Array(i),o=new Uint16Array(i),a=new Float32Array(i),c=i.byteLength/32;for(let l=c-1;l>=0;l--){let h=l*8,u=h*2;if($t(u,o)){let d=ie(h,r),g=oe(u,o);this.writePrimitiveRangeBounds(d,g,sr,0),a.set(sr,h)}else{let d=te(h),g=ee(h,r);for(let x=0;x<3;x++){let m=a[d+x],p=a[d+x+3],y=a[g+x],v=a[g+x+3];a[h+x]=m<y?m:y,a[h+x+3]=p>v?p:v}}}}}getBoundingBox(t){return t.makeEmpty(),this._roots.forEach(n=>{he(0,new Float32Array(n),Yf),t.union(Yf)}),t}shapecast(t){let{boundsTraverseOrder:e,intersectsBounds:n,intersectsRange:i,intersectsPrimitive:r,scratchPrimitive:o,iterate:a}=t;if(i&&r){let u=i;i=(f,d,g,x,m)=>u(f,d,g,x,m)?!0:a(f,d,this,r,g,x,o)}else i||(r?i=(u,f,d,g)=>a(u,f,this,r,d,g,o):i=(u,f,d)=>d);let c=!1,l=0,h=this._roots;for(let u=0,f=h.length;u<f;u++){let d=h[u];if(c=Xf(this,u,n,i,e,l),c)break;l+=d.byteLength/32}return c}bvhcast(t,e,n){let{intersectsRanges:i}=n;return qf(this,t,e,i)}};function Zf(){return typeof SharedArrayBuffer<"u"}function xh(s){return s.index?s.index.count:s.attributes.position.count}function Fi(s){return xh(s)/3}function xy(s,t=ArrayBuffer){return s>65535?new Uint32Array(new t(4*s)):new Uint16Array(new t(2*s))}function $f(s,t){if(!s.index){let e=s.attributes.position.count,n=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,i=xy(e,n);s.setIndex(new Gt(i,1));for(let r=0;r<e;r++)i[r]=r}}function yy(s,t,e){let n=xh(s)/e,i=t||s.drawRange,r=i.start/e,o=(i.start+i.count)/e,a=Math.max(0,r),c=Math.min(n,o)-a;return{offset:Math.floor(a),count:Math.floor(c)}}function _y(s,t){return s.groups.map(e=>({offset:e.start/t,count:e.count/t}))}function yh(s,t,e){let n=yy(s,t,e),i=_y(s,e);if(!i.length)return[n];let r=[],o=n.offset,a=n.offset+n.count,c=xh(s)/e,l=[];for(let f of i){let{offset:d,count:g}=f,x=d,m=isFinite(g)?g:c-d,p=d+m;x<a&&p>o&&(l.push({pos:Math.max(o,x),isStart:!0}),l.push({pos:Math.min(a,p),isStart:!1}))}l.sort((f,d)=>f.pos!==d.pos?f.pos-d.pos:f.type==="end"?-1:1);let h=0,u=null;for(let f of l){let d=f.pos;h!==0&&d!==u&&r.push({offset:u,count:d-u}),h+=f.isStart?1:-1,u=d}return r}function vy(s,t){let e=s[s.length-1],n=e.offset+e.count>2**16,i=s.reduce((l,h)=>l+h.count,0),r=n?4:2,o=t?new SharedArrayBuffer(i*r):new ArrayBuffer(i*r),a=n?new Uint32Array(o):new Uint16Array(o),c=0;for(let l=0;l<s.length;l++){let{offset:h,count:u}=s[l];for(let f=0;f<u;f++)a[c+f]=h+f;c+=u}return a}var xc=class extends gc{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(t){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(t){}constructor(t,e={}){if(t.isBufferGeometry){if(t.index&&t.index.isInterleavedBufferAttribute)throw new Error("BVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("BVH: Only BufferGeometries are supported.");if(e.useSharedArrayBuffer&&!Zf())throw new Error("BVH: SharedArrayBuffer is not available.");super(),this.geometry=t,this.resolvePrimitiveIndex=e.indirect?n=>this._indirectBuffer[n]:n=>n,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,e={...cc,...e},e[$r]||this.init(e)}init(t){let{geometry:e,primitiveStride:n}=this;if(t.indirect){let i=yh(e,t.range,n),r=vy(i,t.useSharedArrayBuffer);this._indirectBuffer=r}else $f(e,t);super.init(t),!e.boundingBox&&t.setBoundingBox&&(e.boundingBox=this.getBoundingBox(new le))}getRootRanges(t){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:yh(this.geometry,t,this.primitiveStride)}raycastObject3D(){throw new Error("BVH: raycastObject3D() not implemented")}};var dn=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(t,e){let n=1/0,i=-1/0;for(let r=0,o=t.length;r<o;r++){let c=t[r][e];n=c<n?c:n,i=c>i?c:i}this.min=n,this.max=i}setFromPoints(t,e){let n=1/0,i=-1/0;for(let r=0,o=e.length;r<o;r++){let a=e[r],c=t.dot(a);n=c<n?c:n,i=c>i?c:i}this.min=n,this.max=i}isSeparated(t){return this.min>t.max||t.min>this.max}};dn.prototype.setFromBox=(function(){let s=new L;return function(e,n){let i=n.min,r=n.max,o=1/0,a=-1/0;for(let c=0;c<=1;c++)for(let l=0;l<=1;l++)for(let h=0;h<=1;h++){s.x=i.x*c+r.x*(1-c),s.y=i.y*l+r.y*(1-l),s.z=i.z*h+r.z*(1-h);let u=e.dot(s);o=Math.min(u,o),a=Math.max(u,a)}this.min=o,this.max=a}})();var My=(function(){let s=new L,t=new L,e=new L;return function(i,r,o){let a=i.start,c=s,l=r.start,h=t;e.subVectors(a,l),s.subVectors(i.end,i.start),t.subVectors(r.end,r.start);let u=e.dot(h),f=h.dot(c),d=h.dot(h),g=e.dot(c),m=c.dot(c)*d-f*f,p,y;m!==0?p=(u*f-g*d)/m:p=0,y=(u+p*f)/d,o.x=p,o.y=y}})(),Qr=(function(){let s=new Lt,t=new L,e=new L;return function(i,r,o,a){My(i,r,s);let c=s.x,l=s.y;if(c>=0&&c<=1&&l>=0&&l<=1){i.at(c,o),r.at(l,a);return}else if(c>=0&&c<=1){l<0?r.at(0,a):r.at(1,a),i.closestPointToPoint(a,!0,o);return}else if(l>=0&&l<=1){c<0?i.at(0,o):i.at(1,o),r.closestPointToPoint(o,!0,a);return}else{let h;c<0?h=i.start:h=i.end;let u;l<0?u=r.start:u=r.end;let f=t,d=e;if(i.closestPointToPoint(u,!0,t),r.closestPointToPoint(h,!0,e),f.distanceToSquared(u)<=d.distanceToSquared(h)){o.copy(f),a.copy(u);return}else{o.copy(h),a.copy(d);return}}}})(),Jf=(function(){let s=new L,t=new L,e=new je,n=new Oe;return function(r,o){let{radius:a,center:c}=r,{a:l,b:h,c:u}=o;if(n.start=l,n.end=h,n.closestPointToPoint(c,!0,s).distanceTo(c)<=a||(n.start=l,n.end=u,n.closestPointToPoint(c,!0,s).distanceTo(c)<=a)||(n.start=h,n.end=u,n.closestPointToPoint(c,!0,s).distanceTo(c)<=a))return!0;let x=o.getPlane(e);if(Math.abs(x.distanceToPoint(c))<=a){let p=x.projectPoint(c,t);if(o.containsPoint(p))return!0}return!1}})();var by=["x","y","z"],di=1e-15,Kf=di*di;function Mn(s){return Math.abs(s)<di}var Ve=class extends Ue{constructor(...t){super(...t),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new L),this.satBounds=new Array(4).fill().map(()=>new dn),this.points=[this.a,this.b,this.c],this.plane=new je,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new Oe,this.needsUpdate=!0}intersectsSphere(t){return Jf(t,this)}update(){let t=this.a,e=this.b,n=this.c,i=this.points,r=this.satAxes,o=this.satBounds,a=r[0],c=o[0];this.getNormal(a),c.setFromPoints(a,i);let l=r[1],h=o[1];l.subVectors(t,e),h.setFromPoints(l,i);let u=r[2],f=o[2];u.subVectors(e,n),f.setFromPoints(u,i);let d=r[3],g=o[3];d.subVectors(n,t),g.setFromPoints(d,i);let x=l.length(),m=u.length(),p=d.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,x<di?m<di||p<di?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(n)):m<di?p<di?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(t)):p<di&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(e)),this.plane.setFromNormalAndCoplanarPoint(a,t),this.needsUpdate=!1}};Ve.prototype.closestPointToSegment=(function(){let s=new L,t=new L,e=new Oe;return function(i,r=null,o=null){this.needsUpdate&&this.update();let{start:a,end:c}=i,l=this.points,h,u=1/0,f=this.plane.distanceToPoint(a),d=this.plane.distanceToPoint(c);if(f*d<0&&this.plane.intersectLine(i,s)!==null&&this.containsPoint(s))return r&&r.copy(s),o&&o.copy(s),0;for(let g=0;g<3;g++){let x=(g+1)%3;e.start.copy(l[g]),e.end.copy(l[x]),Qr(e,i,s,t),h=s.distanceToSquared(t),h<u&&(u=h,r&&r.copy(s),o&&o.copy(t))}return this.closestPointToPoint(a,s),h=a.distanceToSquared(s),h<u&&(u=h,r&&r.copy(s),o&&o.copy(a)),this.closestPointToPoint(c,s),h=c.distanceToSquared(s),h<u&&(u=h,r&&r.copy(s),o&&o.copy(c)),Math.sqrt(u)}})();Ve.prototype.intersectsTriangle=(function(){let s=new Ve,t=new dn,e=new dn,n=new L,i=new L,r=new L,o=new L,a=new Oe,c=new Oe,l=new L,h=new Lt,u=new Lt;function f(v,_,M,T){let w=n;!v.isDegenerateIntoPoint&&!v.isDegenerateIntoSegment?w.copy(v.plane.normal):w.copy(_.plane.normal);let R=v.satBounds,S=v.satAxes;for(let P=1;P<4;P++){let U=R[P],N=S[P];if(t.setFromPoints(N,_.points),U.isSeparated(t)||(o.copy(w).cross(N),t.setFromPoints(o,v.points),e.setFromPoints(o,_.points),t.isSeparated(e)))return!1}let b=_.satBounds,C=_.satAxes;for(let P=1;P<4;P++){let U=b[P],N=C[P];if(t.setFromPoints(N,v.points),U.isSeparated(t)||(o.crossVectors(w,N),t.setFromPoints(o,v.points),e.setFromPoints(o,_.points),t.isSeparated(e)))return!1}return M&&(T||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),M.start.set(0,0,0),M.end.set(0,0,0)),!0}function d(v,_,M,T,w,R,S,b,C,P,U){let N=S/(S-b);P.x=T+(w-T)*N,U.start.subVectors(_,v).multiplyScalar(N).add(v),N=S/(S-C),P.y=T+(R-T)*N,U.end.subVectors(M,v).multiplyScalar(N).add(v)}function g(v,_,M,T,w,R,S,b,C,P,U){if(w>0)d(v.c,v.a,v.b,T,_,M,C,S,b,P,U);else if(R>0)d(v.b,v.a,v.c,M,_,T,b,S,C,P,U);else if(b*C>0||S!=0)d(v.a,v.b,v.c,_,M,T,S,b,C,P,U);else if(b!=0)d(v.b,v.a,v.c,M,_,T,b,S,C,P,U);else if(C!=0)d(v.c,v.a,v.b,T,_,M,C,S,b,P,U);else return!0;return!1}function x(v,_,M,T){let w=_.degenerateSegment,R=v.plane.distanceToPoint(w.start),S=v.plane.distanceToPoint(w.end);return Mn(R)?Mn(S)?f(v,_,M,T):(M&&(M.start.copy(w.start),M.end.copy(w.start)),v.containsPoint(w.start)):Mn(S)?(M&&(M.start.copy(w.end),M.end.copy(w.end)),v.containsPoint(w.end)):v.plane.intersectLine(w,n)!=null?(M&&(M.start.copy(n),M.end.copy(n)),v.containsPoint(n)):!1}function m(v,_,M){let T=_.a;return Mn(v.plane.distanceToPoint(T))&&v.containsPoint(T)?(M&&(M.start.copy(T),M.end.copy(T)),!0):!1}function p(v,_,M){let T=v.degenerateSegment,w=_.a;return T.closestPointToPoint(w,!0,n),w.distanceToSquared(n)<Kf?(M&&(M.start.copy(w),M.end.copy(w)),!0):!1}function y(v,_,M,T){if(v.isDegenerateIntoSegment)if(_.isDegenerateIntoSegment){let w=v.degenerateSegment,R=_.degenerateSegment,S=i,b=r;w.delta(S),R.delta(b);let C=n.subVectors(R.start,w.start),P=S.x*b.y-S.y*b.x;if(Mn(P))return!1;let U=(C.x*b.y-C.y*b.x)/P,N=-(S.x*C.y-S.y*C.x)/P;if(U<0||U>1||N<0||N>1)return!1;let O=w.start.z+S.z*U,k=R.start.z+b.z*N;return Mn(O-k)?(M&&(M.start.copy(w.start).addScaledVector(S,U),M.end.copy(w.start).addScaledVector(S,U)),!0):!1}else return _.isDegenerateIntoPoint?p(v,_,M):x(_,v,M,T);else{if(v.isDegenerateIntoPoint)return _.isDegenerateIntoPoint?_.a.distanceToSquared(v.a)<Kf?(M&&(M.start.copy(v.a),M.end.copy(v.a)),!0):!1:_.isDegenerateIntoSegment?p(_,v,M):m(_,v,M);if(_.isDegenerateIntoPoint)return m(v,_,M);if(_.isDegenerateIntoSegment)return x(v,_,M,T)}}return function(_,M=null,T=!1){this.needsUpdate&&this.update(),_.isExtendedTriangle?_.needsUpdate&&_.update():(s.copy(_),s.update(),_=s);let w=y(this,_,M,T);if(w!==void 0)return w;let R=this.plane,S=_.plane,b=S.distanceToPoint(this.a),C=S.distanceToPoint(this.b),P=S.distanceToPoint(this.c);Mn(b)&&(b=0),Mn(C)&&(C=0),Mn(P)&&(P=0);let U=b*C,N=b*P;if(U>0&&N>0)return!1;let O=R.distanceToPoint(_.a),k=R.distanceToPoint(_.b),Z=R.distanceToPoint(_.c);Mn(O)&&(O=0),Mn(k)&&(k=0),Mn(Z)&&(Z=0);let H=O*k,et=O*Z;if(H>0&&et>0)return!1;i.copy(R.normal),r.copy(S.normal);let lt=i.cross(r),ft=0,Nt=Math.abs(lt.x),Kt=Math.abs(lt.y);Kt>Nt&&(Nt=Kt,ft=1),Math.abs(lt.z)>Nt&&(ft=2);let Wt=by[ft],Y=this.a[Wt],J=this.b[Wt],pt=this.c[Wt],Ct=_.a[Wt],Mt=_.b[Wt],qt=_.c[Wt];if(g(this,Y,J,pt,U,N,b,C,P,h,a))return f(this,_,M,T);if(g(_,Ct,Mt,qt,H,et,O,k,Z,u,c))return f(this,_,M,T);if(h.y<h.x){let Ae=h.y;h.y=h.x,h.x=Ae,l.copy(a.start),a.start.copy(a.end),a.end.copy(l)}if(u.y<u.x){let Ae=u.y;u.y=u.x,u.x=Ae,l.copy(c.start),c.start.copy(c.end),c.end.copy(l)}return h.y<u.x||u.y<h.x?!1:(M&&(u.x>h.x?M.start.copy(c.start):M.start.copy(a.start),u.y<h.y?M.end.copy(c.end):M.end.copy(a.end)),!0)}})();Ve.prototype.distanceToPoint=(function(){let s=new L;return function(e){return this.closestPointToPoint(e,s),e.distanceTo(s)}})();Ve.prototype.distanceToTriangle=(function(){let s=new L,t=new L,e=["a","b","c"],n=new Oe,i=new Oe;return function(o,a=null,c=null){let l=a||c?n:null;if(this.intersectsTriangle(o,l,!0))return(a||c)&&(a&&l.getCenter(a),c&&l.getCenter(c)),0;let h=1/0;for(let u=0;u<3;u++){let f,d=e[u],g=o[d];this.closestPointToPoint(g,s),f=g.distanceToSquared(s),f<h&&(h=f,a&&a.copy(s),c&&c.copy(g));let x=this[d];o.closestPointToPoint(x,s),f=x.distanceToSquared(s),f<h&&(h=f,a&&a.copy(x),c&&c.copy(s))}for(let u=0;u<3;u++){let f=e[u],d=e[(u+1)%3];n.set(this[f],this[d]);for(let g=0;g<3;g++){let x=e[g],m=e[(g+1)%3];i.set(o[x],o[m]),Qr(n,i,s,t);let p=s.distanceToSquared(t);p<h&&(h=p,a&&a.copy(s),c&&c.copy(t))}}return Math.sqrt(h)}})();var Se=class{constructor(t,e,n){this.isOrientedBox=!0,this.min=new L,this.max=new L,this.matrix=new kt,this.invMatrix=new kt,this.points=new Array(8).fill().map(()=>new L),this.satAxes=new Array(3).fill().map(()=>new L),this.satBounds=new Array(3).fill().map(()=>new dn),this.alignedSatBounds=new Array(3).fill().map(()=>new dn),this.needsUpdate=!1,t&&this.min.copy(t),e&&this.max.copy(e),n&&this.matrix.copy(n)}set(t,e,n){this.min.copy(t),this.max.copy(e),this.matrix.copy(n),this.needsUpdate=!0}copy(t){this.min.copy(t.min),this.max.copy(t.max),this.matrix.copy(t.matrix),this.needsUpdate=!0}};Se.prototype.update=(function(){return function(){let t=this.matrix,e=this.min,n=this.max,i=this.points;for(let l=0;l<=1;l++)for(let h=0;h<=1;h++)for(let u=0;u<=1;u++){let f=1*l|2*h|4*u,d=i[f];d.x=l?n.x:e.x,d.y=h?n.y:e.y,d.z=u?n.z:e.z,d.applyMatrix4(t)}let r=this.satBounds,o=this.satAxes,a=i[0];for(let l=0;l<3;l++){let h=o[l],u=r[l],f=1<<l,d=i[f];h.subVectors(a,d),u.setFromPoints(h,i)}let c=this.alignedSatBounds;c[0].setFromPointsField(i,"x"),c[1].setFromPointsField(i,"y"),c[2].setFromPointsField(i,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();Se.prototype.intersectsBox=(function(){let s=new dn;return function(e){this.needsUpdate&&this.update();let n=e.min,i=e.max,r=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(s.min=n.x,s.max=i.x,a[0].isSeparated(s)||(s.min=n.y,s.max=i.y,a[1].isSeparated(s))||(s.min=n.z,s.max=i.z,a[2].isSeparated(s)))return!1;for(let c=0;c<3;c++){let l=o[c],h=r[c];if(s.setFromBox(l,e),h.isSeparated(s))return!1}return!0}})();Se.prototype.intersectsTriangle=(function(){let s=new Ve,t=new Array(3),e=new dn,n=new dn,i=new L;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(s.copy(o),s.update(),o=s);let a=this.satBounds,c=this.satAxes;t[0]=o.a,t[1]=o.b,t[2]=o.c;for(let f=0;f<3;f++){let d=a[f],g=c[f];if(e.setFromPoints(g,t),d.isSeparated(e))return!1}let l=o.satBounds,h=o.satAxes,u=this.points;for(let f=0;f<3;f++){let d=l[f],g=h[f];if(e.setFromPoints(g,u),d.isSeparated(e))return!1}for(let f=0;f<3;f++){let d=c[f];for(let g=0;g<4;g++){let x=h[g];if(i.crossVectors(d,x),e.setFromPoints(i,t),n.setFromPoints(i,u),e.isSeparated(n))return!1}}return!0}})();Se.prototype.closestPointToPoint=(function(){return function(t,e){return this.needsUpdate&&this.update(),e.copy(t).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),e}})();Se.prototype.distanceToPoint=(function(){let s=new L;return function(e){return this.closestPointToPoint(e,s),e.distanceTo(s)}})();Se.prototype.distanceToBox=(function(){let s=["x","y","z"],t=new Array(12).fill().map(()=>new Oe),e=new Array(12).fill().map(()=>new Oe),n=new L,i=new L;return function(o,a=0,c=null,l=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(c||l)&&(o.getCenter(i),this.closestPointToPoint(i,n),o.closestPointToPoint(n,i),c&&c.copy(n),l&&l.copy(i)),0;let h=a*a,u=o.min,f=o.max,d=this.points,g=1/0;for(let m=0;m<8;m++){let p=d[m];i.copy(p).clamp(u,f);let y=p.distanceToSquared(i);if(y<g&&(g=y,c&&c.copy(p),l&&l.copy(i),y<h))return Math.sqrt(y)}let x=0;for(let m=0;m<3;m++)for(let p=0;p<=1;p++)for(let y=0;y<=1;y++){let v=(m+1)%3,_=(m+2)%3,M=p<<v|y<<_,T=1<<m|p<<v|y<<_,w=d[M],R=d[T];t[x].set(w,R);let b=s[m],C=s[v],P=s[_],U=e[x],N=U.start,O=U.end;N[b]=u[b],N[C]=p?u[C]:f[C],N[P]=y?u[P]:f[P],O[b]=f[b],O[C]=p?u[C]:f[C],O[P]=y?u[P]:f[P],x++}for(let m=0;m<=1;m++)for(let p=0;p<=1;p++)for(let y=0;y<=1;y++){i.x=m?f.x:u.x,i.y=p?f.y:u.y,i.z=y?f.z:u.z,this.closestPointToPoint(i,n);let v=i.distanceToSquared(n);if(v<g&&(g=v,c&&c.copy(n),l&&l.copy(i),v<h))return Math.sqrt(v)}for(let m=0;m<12;m++){let p=t[m];for(let y=0;y<12;y++){let v=e[y];Qr(p,v,n,i);let _=n.distanceToSquared(i);if(_<g&&(g=_,c&&c.copy(n),l&&l.copy(i),_<h))return Math.sqrt(_)}}return Math.sqrt(g)}})();var _h=class extends Di{constructor(){super(()=>new Ve)}},Je=new _h;var jr=new L,vh=new L;function Qf(s,t,e={},n=0,i=1/0){let r=n*n,o=i*i,a=1/0,c=null;if(s.shapecast({boundsTraverseOrder:h=>(jr.copy(t).clamp(h.min,h.max),jr.distanceToSquared(t)),intersectsBounds:(h,u,f)=>f<a&&f<o,intersectsTriangle:(h,u)=>{h.closestPointToPoint(t,jr);let f=t.distanceToSquared(jr);return f<a&&(vh.copy(jr),a=f,c=u),f<r}}),a===1/0)return null;let l=Math.sqrt(a);return e.point?e.point.copy(vh):e.point=vh.clone(),e.distance=l,e.faceIndex=c,e}var yc=parseInt("180")>=169,Sy=parseInt("180")<=161,cs=new L,ls=new L,hs=new L,_c=new Lt,vc=new Lt,Mc=new Lt,jf=new L,td=new L,ed=new L,to=new L;function wy(s,t,e,n,i,r,o,a){let c;if(r===ke?c=s.intersectTriangle(n,e,t,!0,i):c=s.intersectTriangle(t,e,n,r!==Te,i),c===null)return null;let l=s.origin.distanceTo(i);return l<o||l>a?null:{distance:l,point:i.clone()}}function nd(s,t,e,n,i,r,o,a,c,l,h){cs.fromBufferAttribute(t,r),ls.fromBufferAttribute(t,o),hs.fromBufferAttribute(t,a);let u=wy(s,cs,ls,hs,to,c,l,h);if(u){if(n){_c.fromBufferAttribute(n,r),vc.fromBufferAttribute(n,o),Mc.fromBufferAttribute(n,a),u.uv=new Lt;let d=Ue.getInterpolation(to,cs,ls,hs,_c,vc,Mc,u.uv);yc||(u.uv=d)}if(i){_c.fromBufferAttribute(i,r),vc.fromBufferAttribute(i,o),Mc.fromBufferAttribute(i,a),u.uv1=new Lt;let d=Ue.getInterpolation(to,cs,ls,hs,_c,vc,Mc,u.uv1);yc||(u.uv1=d),Sy&&(u.uv2=u.uv1)}if(e){jf.fromBufferAttribute(e,r),td.fromBufferAttribute(e,o),ed.fromBufferAttribute(e,a),u.normal=new L;let d=Ue.getInterpolation(to,cs,ls,hs,jf,td,ed,u.normal);u.normal.dot(s.direction)>0&&u.normal.multiplyScalar(-1),yc||(u.normal=d)}let f={a:r,b:o,c:a,normal:new L,materialIndex:0};if(Ue.getNormal(cs,ls,hs,f.normal),u.face=f,u.faceIndex=r,yc){let d=new L;Ue.getBarycoord(to,cs,ls,hs,d),u.barycoord=d}}return u}function id(s){return s&&s.isMaterial?s.side:s}function rr(s,t,e,n,i,r,o){let a=n*3,c=a+0,l=a+1,h=a+2,{index:u,groups:f}=s;s.index&&(c=u.getX(c),l=u.getX(l),h=u.getX(h));let{position:d,normal:g,uv:x,uv1:m}=s.attributes;if(Array.isArray(t)){let p=n*3;for(let y=0,v=f.length;y<v;y++){let{start:_,count:M,materialIndex:T}=f[y];if(p>=_&&p<_+M){let w=id(t[T]),R=nd(e,d,g,x,m,c,l,h,w,r,o);if(R)if(R.faceIndex=n,R.face.materialIndex=T,i)i.push(R);else return R}}}else{let p=id(t),y=nd(e,d,g,x,m,c,l,h,p,r,o);if(y)if(y.faceIndex=n,y.face.materialIndex=0,i)i.push(y);else return y}return null}function ue(s,t,e,n){let i=s.a,r=s.b,o=s.c,a=t,c=t+1,l=t+2;e&&(a=e.getX(a),c=e.getX(c),l=e.getX(l)),i.x=n.getX(a),i.y=n.getY(a),i.z=n.getZ(a),r.x=n.getX(c),r.y=n.getY(c),r.z=n.getZ(c),o.x=n.getX(l),o.y=n.getY(l),o.z=n.getZ(l)}function sd(s,t,e,n,i,r,o,a){let{geometry:c,_indirectBuffer:l}=s;for(let h=n,u=n+i;h<u;h++)rr(c,t,e,h,r,o,a)}function rd(s,t,e,n,i,r,o){let{geometry:a,_indirectBuffer:c}=s,l=1/0,h=null;for(let u=n,f=n+i;u<f;u++){let d;d=rr(a,t,e,u,null,r,o),d&&d.distance<l&&(h=d,l=d.distance)}return h}function od(s,t,e,n,i,r,o){let{geometry:a}=e,{index:c}=a,l=a.attributes.position;for(let h=s,u=t+s;h<u;h++){let f;if(f=h,ue(o,f*3,c,l),o.needsUpdate=!0,n(o,f,i,r))return!0}return!1}function ad(s,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=s.geometry,n=e.index?e.index.array:null,i=e.attributes.position,r,o,a,c,l=0,h=s._roots;for(let f=0,d=h.length;f<d;f++)r=h[f],o=new Uint32Array(r),a=new Uint16Array(r),c=new Float32Array(r),u(0,l),l+=r.byteLength;function u(f,d,g=!1){let x=f*2;if($t(x,a)){let m=ie(f,o),p=oe(x,a),y=1/0,v=1/0,_=1/0,M=-1/0,T=-1/0,w=-1/0;for(let R=3*m,S=3*(m+p);R<S;R++){let b=n[R],C=i.getX(b),P=i.getY(b),U=i.getZ(b);C<y&&(y=C),C>M&&(M=C),P<v&&(v=P),P>T&&(T=P),U<_&&(_=U),U>w&&(w=U)}return c[f+0]!==y||c[f+1]!==v||c[f+2]!==_||c[f+3]!==M||c[f+4]!==T||c[f+5]!==w?(c[f+0]=y,c[f+1]=v,c[f+2]=_,c[f+3]=M,c[f+4]=T,c[f+5]=w,!0):!1}else{let m=te(f),p=ee(f,o),y=g,v=!1,_=!1;if(t){if(!y){let b=m/8+d/32,C=p/8+d/32;v=t.has(b),_=t.has(C),y=!v&&!_}}else v=!0,_=!0;let M=y||v,T=y||_,w=!1;M&&(w=u(m,d,y));let R=!1;T&&(R=u(p,d,y));let S=w||R;if(S)for(let b=0;b<3;b++){let C=m+b,P=p+b,U=c[C],N=c[C+3],O=c[P],k=c[P+3];c[f+b]=U<O?U:O,c[f+b+3]=N>k?N:k}return S}}}function Ye(s,t,e,n,i){let r,o,a,c,l,h,u=1/e.direction.x,f=1/e.direction.y,d=1/e.direction.z,g=e.origin.x,x=e.origin.y,m=e.origin.z,p=t[s],y=t[s+3],v=t[s+1],_=t[s+3+1],M=t[s+2],T=t[s+3+2];return u>=0?(r=(p-g)*u,o=(y-g)*u):(r=(y-g)*u,o=(p-g)*u),f>=0?(a=(v-x)*f,c=(_-x)*f):(a=(_-x)*f,c=(v-x)*f),r>c||a>o||((a>r||isNaN(r))&&(r=a),(c<o||isNaN(o))&&(o=c),d>=0?(l=(M-m)*d,h=(T-m)*d):(l=(T-m)*d,h=(M-m)*d),r>h||l>o)?!1:((l>r||r!==r)&&(r=l),(h<o||o!==o)&&(o=h),r<=i&&o>=n)}function cd(s,t,e,n,i,r,o,a){let{geometry:c,_indirectBuffer:l}=s;for(let h=n,u=n+i;h<u;h++){let f=l?l[h]:h;rr(c,t,e,f,r,o,a)}}function ld(s,t,e,n,i,r,o){let{geometry:a,_indirectBuffer:c}=s,l=1/0,h=null;for(let u=n,f=n+i;u<f;u++){let d;d=rr(a,t,e,c?c[u]:u,null,r,o),d&&d.distance<l&&(h=d,l=d.distance)}return h}function hd(s,t,e,n,i,r,o){let{geometry:a}=e,{index:c}=a,l=a.attributes.position;for(let h=s,u=t+s;h<u;h++){let f;if(f=e.resolveTriangleIndex(h),ue(o,f*3,c,l),o.needsUpdate=!0,n(o,f,i,r))return!0}return!1}function ud(s,t,e,n,i,r,o){Xt.setBuffer(s._roots[t]),Ye(0,Xt.float32Array,n,r,o)&&Mh(0,s,e,n,i,r,o),Xt.clearBuffer()}function Mh(s,t,e,n,i,r,o){let{float32Array:a,uint16Array:c,uint32Array:l}=Xt,h=s*2;if($t(h,c)){let f=ie(s,l),d=oe(h,c);sd(t,e,n,f,d,i,r,o)}else{let f=te(s);Ye(f,a,n,r,o)&&Mh(f,t,e,n,i,r,o);let d=ee(s,l);Ye(d,a,n,r,o)&&Mh(d,t,e,n,i,r,o)}}var Ty=["x","y","z"];function fd(s,t,e,n,i,r){Xt.setBuffer(s._roots[t]);let o=null;return Ye(0,Xt.float32Array,n,i,r)&&(o=bh(0,s,e,n,i,r)),Xt.clearBuffer(),o}function bh(s,t,e,n,i,r){let{float32Array:o,uint16Array:a,uint32Array:c}=Xt,l=s*2;if($t(l,a)){let u=ie(s,c),f=oe(l,a);return rd(t,e,n,u,f,i,r)}else{let u=Ks(s,c),f=Ty[u],g=n.direction[f]>=0,x,m;g?(x=te(s),m=ee(s,c)):(x=ee(s,c),m=te(s));let y=Ye(x,o,n,i,r)?bh(x,t,e,n,i,r):null;if(y){let M=y.point[f];if(g?M<=o[m+u]:M>=o[m+u+3])return y}let _=Ye(m,o,n,i,r)?bh(m,t,e,n,i,r):null;return y&&_?y.distance<=_.distance?y:_:y||_||null}}var bc=new le,or=new Ve,ar=new Ve,eo=new kt,dd=new Se,Sc=new Se;function pd(s,t,e,n){Xt.setBuffer(s._roots[t]);let i=Sh(0,s,e,n);return Xt.clearBuffer(),i}function Sh(s,t,e,n,i=null){let{float32Array:r,uint16Array:o,uint32Array:a}=Xt,c=s*2;if(i===null&&(e.boundingBox||e.computeBoundingBox(),dd.set(e.boundingBox.min,e.boundingBox.max,n),i=dd),$t(c,o)){let h=t.geometry,u=h.index,f=h.attributes.position,d=e.index,g=e.attributes.position,x=ie(s,a),m=oe(c,o);if(eo.copy(n).invert(),e.boundsTree)return he(s,r,Sc),Sc.matrix.copy(eo),Sc.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:y=>Sc.intersectsBox(y),intersectsTriangle:y=>{y.a.applyMatrix4(n),y.b.applyMatrix4(n),y.c.applyMatrix4(n),y.needsUpdate=!0;for(let v=x*3,_=(m+x)*3;v<_;v+=3)if(ue(ar,v,u,f),ar.needsUpdate=!0,y.intersectsTriangle(ar))return!0;return!1}});{let p=Fi(e);for(let y=x*3,v=(m+x)*3;y<v;y+=3){ue(or,y,u,f),or.a.applyMatrix4(eo),or.b.applyMatrix4(eo),or.c.applyMatrix4(eo),or.needsUpdate=!0;for(let _=0,M=p*3;_<M;_+=3)if(ue(ar,_,d,g),ar.needsUpdate=!0,or.intersectsTriangle(ar))return!0}}}else{let h=te(s),u=ee(s,a);return he(h,r,bc),!!(i.intersectsBox(bc)&&Sh(h,t,e,n,i)||(he(u,r,bc),i.intersectsBox(bc)&&Sh(u,t,e,n,i)))}}var wc=new kt,wh=new Se,no=new Se,Ey=new L,Ay=new L,Ry=new L,Cy=new L;function md(s,t,e,n={},i={},r=0,o=1/0){t.boundingBox||t.computeBoundingBox(),wh.set(t.boundingBox.min,t.boundingBox.max,e),wh.needsUpdate=!0;let a=s.geometry,c=a.attributes.position,l=a.index,h=t.attributes.position,u=t.index,f=Je.getPrimitive(),d=Je.getPrimitive(),g=Ey,x=Ay,m=null,p=null;i&&(m=Ry,p=Cy);let y=1/0,v=null,_=null;return wc.copy(e).invert(),no.matrix.copy(wc),s.shapecast({boundsTraverseOrder:M=>wh.distanceToBox(M),intersectsBounds:(M,T,w)=>w<y&&w<o?(T&&(no.min.copy(M.min),no.max.copy(M.max),no.needsUpdate=!0),!0):!1,intersectsRange:(M,T)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:R=>no.distanceToBox(R),intersectsBounds:(R,S,b)=>b<y&&b<o,intersectsRange:(R,S)=>{for(let b=R,C=R+S;b<C;b++){ue(d,3*b,u,h),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let P=M,U=M+T;P<U;P++){ue(f,3*P,l,c),f.needsUpdate=!0;let N=f.distanceToTriangle(d,g,m);if(N<y&&(x.copy(g),p&&p.copy(m),y=N,v=P,_=b),N<r)return!0}}}});{let w=Fi(t);for(let R=0,S=w;R<S;R++){ue(d,3*R,u,h),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let b=M,C=M+T;b<C;b++){ue(f,3*b,l,c),f.needsUpdate=!0;let P=f.distanceToTriangle(d,g,m);if(P<y&&(x.copy(g),p&&p.copy(m),y=P,v=b,_=R),P<r)return!0}}}}}),Je.releasePrimitive(f),Je.releasePrimitive(d),y===1/0?null:(n.point?n.point.copy(x):n.point=x.clone(),n.distance=y,n.faceIndex=v,i&&(i.point?i.point.copy(p):i.point=p.clone(),i.point.applyMatrix4(wc),x.applyMatrix4(wc),i.distance=x.sub(i.point).length(),i.faceIndex=_),n)}function gd(s,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=s.geometry,n=e.index?e.index.array:null,i=e.attributes.position,r,o,a,c,l=0,h=s._roots;for(let f=0,d=h.length;f<d;f++)r=h[f],o=new Uint32Array(r),a=new Uint16Array(r),c=new Float32Array(r),u(0,l),l+=r.byteLength;function u(f,d,g=!1){let x=f*2;if($t(x,a)){let m=ie(f,o),p=oe(x,a),y=1/0,v=1/0,_=1/0,M=-1/0,T=-1/0,w=-1/0;for(let R=m,S=m+p;R<S;R++){let b=3*s.resolveTriangleIndex(R);for(let C=0;C<3;C++){let P=b+C;P=n?n[P]:P;let U=i.getX(P),N=i.getY(P),O=i.getZ(P);U<y&&(y=U),U>M&&(M=U),N<v&&(v=N),N>T&&(T=N),O<_&&(_=O),O>w&&(w=O)}}return c[f+0]!==y||c[f+1]!==v||c[f+2]!==_||c[f+3]!==M||c[f+4]!==T||c[f+5]!==w?(c[f+0]=y,c[f+1]=v,c[f+2]=_,c[f+3]=M,c[f+4]=T,c[f+5]=w,!0):!1}else{let m=te(f),p=ee(f,o),y=g,v=!1,_=!1;if(t){if(!y){let b=m/8+d/32,C=p/8+d/32;v=t.has(b),_=t.has(C),y=!v&&!_}}else v=!0,_=!0;let M=y||v,T=y||_,w=!1;M&&(w=u(m,d,y));let R=!1;T&&(R=u(p,d,y));let S=w||R;if(S)for(let b=0;b<3;b++){let C=m+b,P=p+b,U=c[C],N=c[C+3],O=c[P],k=c[P+3];c[f+b]=U<O?U:O,c[f+b+3]=N>k?N:k}return S}}}function xd(s,t,e,n,i,r,o){Xt.setBuffer(s._roots[t]),Ye(0,Xt.float32Array,n,r,o)&&Th(0,s,e,n,i,r,o),Xt.clearBuffer()}function Th(s,t,e,n,i,r,o){let{float32Array:a,uint16Array:c,uint32Array:l}=Xt,h=s*2;if($t(h,c)){let f=ie(s,l),d=oe(h,c);cd(t,e,n,f,d,i,r,o)}else{let f=te(s);Ye(f,a,n,r,o)&&Th(f,t,e,n,i,r,o);let d=ee(s,l);Ye(d,a,n,r,o)&&Th(d,t,e,n,i,r,o)}}var Py=["x","y","z"];function yd(s,t,e,n,i,r){Xt.setBuffer(s._roots[t]);let o=null;return Ye(0,Xt.float32Array,n,i,r)&&(o=Eh(0,s,e,n,i,r)),Xt.clearBuffer(),o}function Eh(s,t,e,n,i,r){let{float32Array:o,uint16Array:a,uint32Array:c}=Xt,l=s*2;if($t(l,a)){let u=ie(s,c),f=oe(l,a);return ld(t,e,n,u,f,i,r)}else{let u=Ks(s,c),f=Py[u],g=n.direction[f]>=0,x,m;g?(x=te(s),m=ee(s,c)):(x=ee(s,c),m=te(s));let y=Ye(x,o,n,i,r)?Eh(x,t,e,n,i,r):null;if(y){let M=y.point[f];if(g?M<=o[m+u]:M>=o[m+u+3])return y}let _=Ye(m,o,n,i,r)?Eh(m,t,e,n,i,r):null;return y&&_?y.distance<=_.distance?y:_:y||_||null}}var Tc=new le,cr=new Ve,lr=new Ve,io=new kt,_d=new Se,Ec=new Se;function vd(s,t,e,n){Xt.setBuffer(s._roots[t]);let i=Ah(0,s,e,n);return Xt.clearBuffer(),i}function Ah(s,t,e,n,i=null){let{float32Array:r,uint16Array:o,uint32Array:a}=Xt,c=s*2;if(i===null&&(e.boundingBox||e.computeBoundingBox(),_d.set(e.boundingBox.min,e.boundingBox.max,n),i=_d),$t(c,o)){let h=t.geometry,u=h.index,f=h.attributes.position,d=e.index,g=e.attributes.position,x=ie(s,a),m=oe(c,o);if(io.copy(n).invert(),e.boundsTree)return he(s,r,Ec),Ec.matrix.copy(io),Ec.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:y=>Ec.intersectsBox(y),intersectsTriangle:y=>{y.a.applyMatrix4(n),y.b.applyMatrix4(n),y.c.applyMatrix4(n),y.needsUpdate=!0;for(let v=x,_=m+x;v<_;v++)if(ue(lr,3*t.resolveTriangleIndex(v),u,f),lr.needsUpdate=!0,y.intersectsTriangle(lr))return!0;return!1}});{let p=Fi(e);for(let y=x,v=m+x;y<v;y++){let _=t.resolveTriangleIndex(y);ue(cr,3*_,u,f),cr.a.applyMatrix4(io),cr.b.applyMatrix4(io),cr.c.applyMatrix4(io),cr.needsUpdate=!0;for(let M=0,T=p*3;M<T;M+=3)if(ue(lr,M,d,g),lr.needsUpdate=!0,cr.intersectsTriangle(lr))return!0}}}else{let h=te(s),u=ee(s,a);return he(h,r,Tc),!!(i.intersectsBox(Tc)&&Ah(h,t,e,n,i)||(he(u,r,Tc),i.intersectsBox(Tc)&&Ah(u,t,e,n,i)))}}var Ac=new kt,Rh=new Se,so=new Se,Iy=new L,Ly=new L,Dy=new L,Uy=new L;function Md(s,t,e,n={},i={},r=0,o=1/0){t.boundingBox||t.computeBoundingBox(),Rh.set(t.boundingBox.min,t.boundingBox.max,e),Rh.needsUpdate=!0;let a=s.geometry,c=a.attributes.position,l=a.index,h=t.attributes.position,u=t.index,f=Je.getPrimitive(),d=Je.getPrimitive(),g=Iy,x=Ly,m=null,p=null;i&&(m=Dy,p=Uy);let y=1/0,v=null,_=null;return Ac.copy(e).invert(),so.matrix.copy(Ac),s.shapecast({boundsTraverseOrder:M=>Rh.distanceToBox(M),intersectsBounds:(M,T,w)=>w<y&&w<o?(T&&(so.min.copy(M.min),so.max.copy(M.max),so.needsUpdate=!0),!0):!1,intersectsRange:(M,T)=>{if(t.boundsTree){let w=t.boundsTree;return w.shapecast({boundsTraverseOrder:R=>so.distanceToBox(R),intersectsBounds:(R,S,b)=>b<y&&b<o,intersectsRange:(R,S)=>{for(let b=R,C=R+S;b<C;b++){let P=w.resolveTriangleIndex(b);ue(d,3*P,u,h),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let U=M,N=M+T;U<N;U++){let O=s.resolveTriangleIndex(U);ue(f,3*O,l,c),f.needsUpdate=!0;let k=f.distanceToTriangle(d,g,m);if(k<y&&(x.copy(g),p&&p.copy(m),y=k,v=U,_=b),k<r)return!0}}}})}else{let w=Fi(t);for(let R=0,S=w;R<S;R++){ue(d,3*R,u,h),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let b=M,C=M+T;b<C;b++){let P=s.resolveTriangleIndex(b);ue(f,3*P,l,c),f.needsUpdate=!0;let U=f.distanceToTriangle(d,g,m);if(U<y&&(x.copy(g),p&&p.copy(m),y=U,v=b,_=R),U<r)return!0}}}}}),Je.releasePrimitive(f),Je.releasePrimitive(d),y===1/0?null:(n.point?n.point.copy(x):n.point=x.clone(),n.distance=y,n.faceIndex=v,i&&(i.point?i.point.copy(p):i.point=p.clone(),i.point.applyMatrix4(Ac),x.applyMatrix4(Ac),i.distance=x.sub(i.point).length(),i.faceIndex=_),n)}function Ch(s,t,e){return s===null?null:(s.point.applyMatrix4(t.matrixWorld),s.distance=s.point.distanceTo(e.ray.origin),s.object=t,s)}var Rc=new Se,Cc=new li,bd=new L,Sd=new kt,wd=new L,Ph=["getX","getY","getZ"],Pc=class s extends xc{static serialize(t,e={}){e={cloneBuffers:!0,...e};let n=t.geometry,i=t._roots,r=t._indirectBuffer,o=n.getIndex(),a={version:1,roots:null,index:null,indirectBuffer:null};return e.cloneBuffers?(a.roots=i.map(c=>c.slice()),a.index=o?o.array.slice():null,a.indirectBuffer=r?r.slice():null):(a.roots=i,a.index=o?o.array:null,a.indirectBuffer=r),a}static deserialize(t,e,n={}){n={setIndex:!0,indirect:!!t.indirectBuffer,...n};let{index:i,roots:r,indirectBuffer:o}=t;t.version||(console.warn("MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data."),c(r));let a=new s(e,{...n,[$r]:!0});if(a._roots=r,a._indirectBuffer=o||null,n.setIndex){let l=e.getIndex();if(l===null){let h=new Gt(t.index,1,!1);e.setIndex(h)}else l.array!==i&&(l.array.set(i),l.needsUpdate=!0)}return a;function c(l){for(let h=0;h<l.length;h++){let u=l[h],f=new Uint32Array(u),d=new Uint16Array(u);for(let g=0,x=u.byteLength/32;g<x;g++){let m=8*g,p=2*m;$t(p,d)||(f[m+6]=f[m+6]/8-g)}}}}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}constructor(t,e={}){e.maxLeafTris&&(console.warn('MeshBVH: "maxLeafTris" option has been deprecated. Use "targetLeafSize", instead.'),e={...e,targetLeafSize:e.maxLeafTris}),super(t,e)}shiftTriangleOffsets(t){return super.shiftPrimitiveOffsets(t)}writePrimitiveBounds(t,e,n){let i=this.geometry,r=this._indirectBuffer,o=i.attributes.position,a=i.index?i.index.array:null,l=(r?r[t]:t)*3,h=l+0,u=l+1,f=l+2;a&&(h=a[h],u=a[u],f=a[f]);for(let d=0;d<3;d++){let g=o[Ph[d]](h),x=o[Ph[d]](u),m=o[Ph[d]](f),p=g;x<p&&(p=x),m<p&&(p=m);let y=g;x>y&&(y=x),m>y&&(y=m),e[n+d]=p,e[n+d+3]=y}return e}computePrimitiveBounds(t,e,n){let i=this.geometry,r=this._indirectBuffer,o=i.attributes.position,a=i.index?i.index.array:null,c=o.normalized;if(t<0||e+t-n.offset>n.length/6)throw new Error("MeshBVH: compute triangle bounds range is invalid.");let l=o.array,h=o.offset||0,u=3;o.isInterleavedBufferAttribute&&(u=o.data.stride);let f=["getX","getY","getZ"],d=n.offset;for(let g=t,x=t+e;g<x;g++){let p=(r?r[g]:g)*3,y=(g-d)*6,v=p+0,_=p+1,M=p+2;a&&(v=a[v],_=a[_],M=a[M]),c||(v=v*u+h,_=_*u+h,M=M*u+h);for(let T=0;T<3;T++){let w,R,S;c?(w=o[f[T]](v),R=o[f[T]](_),S=o[f[T]](M)):(w=l[v+T],R=l[_+T],S=l[M+T]);let b=w;R<b&&(b=R),S<b&&(b=S);let C=w;R>C&&(C=R),S>C&&(C=S);let P=(C-b)/2,U=T*2;n[y+U+0]=b+P,n[y+U+1]=P+(Math.abs(b)+P)*Js}}return n}raycastObject3D(t,e,n=[]){let{material:i}=t;if(i===void 0)return;Sd.copy(t.matrixWorld).invert(),Cc.copy(e.ray).applyMatrix4(Sd),wd.setFromMatrixScale(t.matrixWorld),bd.copy(Cc.direction).multiply(wd);let r=bd.length(),o=e.near/r,a=e.far/r;if(e.firstHitOnly===!0){let c=this.raycastFirst(Cc,i,o,a);c=Ch(c,t,e),c&&n.push(c)}else{let c=this.raycast(Cc,i,o,a);for(let l=0,h=c.length;l<h;l++){let u=Ch(c[l],t,e);u&&n.push(u)}}return n}refit(t=null){return(this.indirect?gd:ad)(this,t)}raycast(t,e=yn,n=0,i=1/0){let r=this._roots,o=[],a=this.indirect?xd:ud;for(let c=0,l=r.length;c<l;c++)a(this,c,e,t,o,n,i);return o}raycastFirst(t,e=yn,n=0,i=1/0){let r=this._roots,o=null,a=this.indirect?yd:fd;for(let c=0,l=r.length;c<l;c++){let h=a(this,c,e,t,n,i);h!=null&&(o==null||h.distance<o.distance)&&(o=h)}return o}intersectsGeometry(t,e){let n=!1,i=this._roots,r=this.indirect?vd:pd;for(let o=0,a=i.length;o<a&&(n=r(this,o,t,e),!n);o++);return n}shapecast(t){let e=Je.getPrimitive(),n=super.shapecast({...t,intersectsPrimitive:t.intersectsTriangle,scratchPrimitive:e,iterate:this.indirect?hd:od});return Je.releasePrimitive(e),n}bvhcast(t,e,n){let{intersectsRanges:i,intersectsTriangles:r}=n,o=Je.getPrimitive(),a=this.geometry.index,c=this.geometry.attributes.position,l=this.indirect?g=>{let x=this.resolveTriangleIndex(g);ue(o,x*3,a,c)}:g=>{ue(o,g*3,a,c)},h=Je.getPrimitive(),u=t.geometry.index,f=t.geometry.attributes.position,d=t.indirect?g=>{let x=t.resolveTriangleIndex(g);ue(h,x*3,u,f)}:g=>{ue(h,g*3,u,f)};if(r){if(!(t instanceof s))throw new Error('MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.');let g=(x,m,p,y,v,_,M,T)=>{for(let w=p,R=p+y;w<R;w++){d(w),h.a.applyMatrix4(e),h.b.applyMatrix4(e),h.c.applyMatrix4(e),h.needsUpdate=!0;for(let S=x,b=x+m;S<b;S++)if(l(S),o.needsUpdate=!0,r(o,h,S,w,v,_,M,T))return!0}return!1};if(i){let x=i;i=function(m,p,y,v,_,M,T,w){return x(m,p,y,v,_,M,T,w)?!0:g(m,p,y,v,_,M,T,w)}}else i=g}return super.bvhcast(t,e,{intersectsRanges:i})}intersectsBox(t,e){return Rc.set(t.min,t.max,e),Rc.needsUpdate=!0,this.shapecast({intersectsBounds:n=>Rc.intersectsBox(n),intersectsTriangle:n=>Rc.intersectsTriangle(n)})}intersectsSphere(t){return this.shapecast({intersectsBounds:e=>t.intersectsBox(e),intersectsTriangle:e=>e.intersectsSphere(t)})}closestPointToGeometry(t,e,n={},i={},r=0,o=1/0){return(this.indirect?Md:md)(this,t,e,n,i,r,o)}closestPointToPoint(t,e={},n=0,i=1/0){return Qf(this,t,e,n,i)}};var us={lamps:[{p:[0,-5,2.6500000000000004],s:[1.2,.6],zone:0,k:.8,c:[1,.84,.5]},{p:[0,2,2.3000000000000003],s:[.6,.6],zone:0,k:.35,c:[1,.84,.5]},{p:[-14.4,13,7.55],s:[2.6,.5],zone:1,k:2.6,c:[1,.84,.5]},{p:[-14.4,30,7.55],s:[2.6,.5],zone:1,k:2.6,c:[1,.84,.5]},{p:[-7.4,13,7.55],s:[2.6,.5],zone:1,k:2.6,c:[1,.84,.5]},{p:[-7.4,21,7.55],s:[2.6,.5],zone:1,k:2.6,c:[1,.84,.5]},{p:[-7.4,30,7.55],s:[2.6,.5],zone:1,k:0,c:[1,.84,.5]},{p:[-7.4,40.5,7.55],s:[2.6,.5],zone:1,k:2.6,c:[1,.84,.5]},{p:[0,13,7.55],s:[2.6,.5],zone:1,k:2.6,c:[1,.84,.5]},{p:[0,21,7.55],s:[2.6,.5],zone:1,k:2.6,c:[1,.84,.5]},{p:[0,30,7.55],s:[2.6,.5],zone:1,k:2.6,c:[1,.84,.5]},{p:[0,40.5,7.55],s:[2.6,.5],zone:1,k:0,c:[1,.84,.5]},{p:[7.4,13,7.55],s:[2.6,.5],zone:1,k:2.6,c:[1,.84,.5]},{p:[7.4,21,7.55],s:[2.6,.5],zone:1,k:2.6,c:[1,.84,.5]},{p:[7.4,40.5,7.55],s:[2.6,.5],zone:1,k:0,c:[1,.84,.5]},{p:[14.4,13,7.55],s:[2.6,.5],zone:1,k:2.6,c:[1,.84,.5]},{p:[14.4,21,7.55],s:[2.6,.5],zone:1,k:0,c:[1,.84,.5]},{p:[14.4,30,7.55],s:[2.6,.5],zone:1,k:0,c:[1,.84,.5]},{p:[14.4,40.5,7.55],s:[2.6,.5],zone:1,k:0,c:[1,.84,.5]},{p:[20.6,13,7.55],s:[2.6,.5],zone:1,k:0,c:[1,.84,.5]},{p:[20.6,21,7.55],s:[2.6,.5],zone:1,k:2.6,c:[1,.84,.5]},{p:[20.6,30,7.55],s:[2.6,.5],zone:1,k:2.6,c:[1,.84,.5]},{p:[20.6,40.5,7.55],s:[2.6,.5],zone:1,k:2.6,c:[1,.84,.5]},{p:[-10.8,41,4],s:[1.2,.6],zone:1,k:0,c:[1,.84,.5]},{p:[0,41,4],s:[1.2,.6],zone:1,k:0,c:[1,.84,.5]},{p:[10.8,41,4],s:[1.2,.6],zone:1,k:0,c:[1,.84,.5]},{p:[18,41,4],s:[1.2,.6],zone:1,k:.8,c:[1,.84,.5]},{p:[-16,43.3,8.35],s:[1.2,.3],zone:1,k:.8,c:[1,.84,.5]},{p:[-5,43.3,8.35],s:[1.2,.3],zone:1,k:0,c:[1,.84,.5]},{p:[5,43.3,8.35],s:[1.2,.3],zone:1,k:.8,c:[1,.84,.5]},{p:[16,43.3,8.35],s:[1.2,.3],zone:1,k:.8,c:[1,.84,.5]},{p:[0,45.6,2.85],s:[.9,.9],zone:2,k:1.1,c:[.8,1,.85]},{p:[29,30,5.15],s:[1.4,.45],zone:3,k:1.25,c:[1,.84,.5]},{p:[33,30,5.15],s:[1.4,.45],zone:3,k:1.25,c:[1,.84,.5]},{p:[37,30,5.15],s:[1.4,.45],zone:3,k:1.25,c:[1,.84,.5]},{p:[41,30,5.15],s:[1.4,.45],zone:3,k:1.25,c:[1,.84,.5]},{p:[49,6,5.15],s:[.45,1.4],zone:3,k:1.25,c:[1,.84,.5]},{p:[49,10,5.15],s:[.45,1.4],zone:3,k:0,c:[1,.84,.5]},{p:[49,18,5.15],s:[.45,1.4],zone:3,k:0,c:[1,.84,.5]},{p:[49,22,5.15],s:[.45,1.4],zone:3,k:1.25,c:[1,.84,.5]},{p:[49,26,5.15],s:[.45,1.4],zone:3,k:0,c:[1,.84,.5]},{p:[41,-20.1,2.24],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[38.9,-18,2.24],s:[.5,.14],zone:4,k:0,c:[1,.84,.5]},{p:[45,-20.1,2.24],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[38.9,-14,2.24],s:[.5,.14],zone:4,k:0,c:[1,.84,.5]},{p:[59.1,-14,2.24],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[53,.1,2.24],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[38.9,-6,2.24],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[38.9,-2,2.24],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[59.1,-18,7.84],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[59.1,-10,7.84],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[53,.1,7.84],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[53,-20.1,7.84],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[38.9,-6,7.84],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[45,.1,13.439999999999998],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[38.9,-14,13.439999999999998],s:[.5,.14],zone:4,k:0,c:[1,.84,.5]},{p:[49,-20.1,13.439999999999998],s:[.5,.14],zone:4,k:0,c:[1,.84,.5]},{p:[38.9,-10,13.439999999999998],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[53,.1,13.439999999999998],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[41,.1,19.04],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[59.1,-18,19.04],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[49,.1,19.04],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[38.9,-10,19.04],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[57,.1,19.04],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[45,-14,22.45],s:[1.8,.5],zone:4,k:7,c:[.86,1,.82]},{p:[45,-10,22.45],s:[1.8,.5],zone:4,k:7,c:[.86,1,.82]},{p:[45,-6,22.45],s:[1.8,.5],zone:4,k:7,c:[.86,1,.82]},{p:[49,-14,22.45],s:[1.8,.5],zone:4,k:7,c:[.86,1,.82]},{p:[49,-10,22.45],s:[1.8,.5],zone:4,k:7,c:[.86,1,.82]},{p:[49,-6,22.45],s:[1.8,.5],zone:4,k:7,c:[.86,1,.82]},{p:[53,-14,22.45],s:[1.8,.5],zone:4,k:7,c:[.86,1,.82]},{p:[53,-10,22.45],s:[1.8,.5],zone:4,k:7,c:[.86,1,.82]},{p:[53,-6,22.45],s:[1.8,.5],zone:4,k:7,c:[.86,1,.82]},{p:[41,-10,5.05],s:[1,.4],zone:4,k:.8,c:[.86,1,.82]},{p:[57,-10,5.05],s:[1,.4],zone:4,k:.8,c:[.86,1,.82]},{p:[49,-1.6,5.05],s:[1,.4],zone:4,k:.8,c:[.86,1,.82]},{p:[49,-18.4,5.05],s:[1,.4],zone:4,k:.8,c:[.86,1,.82]},{p:[45,-10,-3.25],s:[1.2,.4],zone:4,k:0,c:[1,.6,.35]},{p:[53,-10,-3.25],s:[1.2,.4],zone:4,k:0,c:[1,.6,.35]},{p:[61,-2.6,3.1500000000000004],s:[.6,.6],zone:4,k:.5,c:[1,.84,.5]},{p:[61,-17.2,-3.4499999999999997],s:[.6,.6],zone:4,k:.6,c:[1,.5,.3]},{p:[13,-19.5,6.05],s:[2.2,.6],zone:5,k:1.7,c:[.78,1,.94]},{p:[13,-12.5,6.05],s:[2.2,.6],zone:5,k:1.7,c:[.78,1,.94]},{p:[20,-19.5,6.05],s:[2.2,.6],zone:5,k:1.7,c:[.78,1,.94]},{p:[20,-12.5,6.05],s:[2.2,.6],zone:5,k:1.7,c:[.78,1,.94]},{p:[27,-19.5,6.05],s:[2.2,.6],zone:5,k:0,c:[.78,1,.94]},{p:[27,-12.5,6.05],s:[2.2,.6],zone:5,k:1.7,c:[.78,1,.94]},{p:[10,-7.2,5.55],s:[1,.3],zone:5,k:.4,c:[.78,1,.94]},{p:[10,-24.8,5.55],s:[1,.3],zone:5,k:.4,c:[.78,1,.94]},{p:[18,-7.2,5.55],s:[1,.3],zone:5,k:.4,c:[.78,1,.94]},{p:[18,-24.8,5.55],s:[1,.3],zone:5,k:.4,c:[.78,1,.94]},{p:[26,-7.2,5.55],s:[1,.3],zone:5,k:.4,c:[.78,1,.94]},{p:[26,-24.8,5.55],s:[1,.3],zone:5,k:0,c:[.78,1,.94]},{p:[22.5,-28,3.1500000000000004],s:[.5,.5],zone:5,k:.35,c:[1,.55,.3]},{p:[-9,-16.2,4.1000000000000005],s:[1.2,.4],zone:6,k:0,c:[1,.84,.5]},{p:[-3,-16.2,4.1000000000000005],s:[1.2,.4],zone:6,k:0,c:[1,.84,.5]},{p:[3,-16.2,4.1000000000000005],s:[1.2,.4],zone:6,k:0,c:[1,.84,.5]},{p:[-15,-15,4.65],s:[.6,1.2],zone:6,k:1.1,c:[1,.84,.5]},{p:[-15,-9,4.65],s:[.6,1.2],zone:6,k:1.1,c:[1,.84,.5]},{p:[-15,-3,4.65],s:[.6,1.2],zone:6,k:1.1,c:[1,.84,.5]},{p:[-15,3,4.65],s:[.6,1.2],zone:6,k:0,c:[1,.84,.5]},{p:[-15,8,4.65],s:[.6,1.2],zone:6,k:0,c:[1,.84,.5]},{p:[-21.175,-13.25,2.8000000000000003],s:[1.2,.6],zone:7,k:.75,c:[1,.84,.5]},{p:[-21.175,-5.25,2.8000000000000003],s:[1.2,.6],zone:7,k:.75,c:[1,.84,.5]},{p:[-21.175,2.75,2.8000000000000003],s:[1.2,.6],zone:7,k:.75,c:[1,.84,.5]},{p:[-9.325,-9.3,2.8000000000000003],s:[1.2,.6],zone:7,k:.75,c:[1,.84,.5]},{p:[-9.325,-.7,2.8000000000000003],s:[1.2,.6],zone:7,k:.75,c:[1,.84,.5]}],doors:[[-17.17,-13.2,0,1.04,2.15,1],[-17.17,-5.2,0,1.04,2.15,1],[-17.17,2.8,0,1.04,2.15,1],[-12.83,-9.2,0,1.04,2.15,-1],[-12.83,-.6,0,1.04,2.15,-1]],props:[["desk",-19.472081353177455,-15.25717054034684,0,1.2000099727696667],["chair",-18.772081353177455,-14.65717054034684,0,2.850238728646945],["desk",-20.028377264283424,-14.005783327089452,0,2.267894129579238],["chair",-19.328377264283425,-13.405783327089452,0,5.805264565542815],["cabinet",-24.55,-15.3,0,1.57],["locker",-24.6,-11,0,1.57],["desk",-18.61198764264049,-5.665414220952854,0,5.660998275773757],["chair",-17.91198764264049,-5.065414220952855,0,2.0805954873448895],["desk",-23.53252708469807,-5.129770955436339,0,4.163319663037828],["chair",-22.83252708469807,-4.529770955436339,0,5.625801054438379],["cabinet",-24.55,-7.3,0,1.57],["locker",-24.6,-3,0,1.57],["desk",-18.546859859368976,3.964697046010916,0,4.782324445222754],["chair",-17.846859859368976,4.564697046010916,0,4.4733089983329615],["desk",-20.036226495915248,3.9529912150300253,0,6.138401716979557],["chair",-19.33622649591525,4.552991215030025,0,2.3544014595946066],["cabinet",-24.55,.7,0,1.57],["locker",-24.6,5,0,1.57],["desk",-11.263796839871231,-10.497653977783765,0,1.3953413882708694],["chair",-10.563796839871232,-9.897653977783765,0,2.290678719865868],["desk",-7.882038820677565,-11.32355761861479,0,2.833384414748303],["chair",-7.1820388206775645,-10.723557618614791,0,5.122974323145073],["cabinet",-6.45,-11.4,0,-1.57],["locker",-6.4,-7,0,-1.57],["desk",-10.421291558385983,-2.7083554829225043,0,1.5252783352123898],["chair",-9.721291558385984,-2.108355482922504,0,.5359439090263582],["desk",-7.893834925634813,-2.2168496520648224,0,1.2306711410433637],["chair",-7.193834925634813,-1.6168496520648223,0,5.13224467281452],["cabinet",-6.45,-2.8,0,-1.57],["locker",-6.4,1.6,0,-1.57]],nv:185634,nt:146288,cells:[[0,3242],[3242,3188],[6430,2118],[8548,1693],[10241,150],[10391,9039],[19430,6936],[26366,3964],[30330,3331],[33661,1576],[35237,9066],[44303,6916],[51219,3051],[54270,2901],[57171,3322],[60493,4503],[64996,6414],[71410,1446],[72856,2526],[75382,3891],[79273,343],[79616,7344],[86960,3508],[90468,16150],[106618,7774],[114392,1870],[116262,3344],[119606,18247],[137853,8435]]};var Ih={desk:[0,3312,[-.75,0,-.38,.75,.8,.394]],chair:[59616,1704,[-.22,-.001,-.249,.22,.98,.22]],cabinet:[90288,3180,[-.49,0,-.26,.49,2.05,.294]],locker:[147528,4020,[-.42,0,-.33,.42,2.12,.357]],door:[219888,3444,[0,.01,-.082,1.03,2.13,.082]],panel:[281880,5916,[-.42,.199,-.14,.42,4.2,.075]],lever:[388368,396,[-.07,-.03,-.03,.07,.03,.272]],lift:[395496,1620,[0,0,-.03,1.12,2.62,.04]],man0:[424656,10080,[-.293,.003,-.11,.303,1.795,.2]],man1:[606096,10080,[-.313,.003,-.36,.313,1.739,.784]],man2:[787536,10080,[-.503,.003,-.56,.503,.885,.624]],man3:[968976,13488,[-.7,.003,-.217,.76,1.82,.21]],phone:[1211760,1584,[-.154,0,-.1,.154,.154,.1]],note:[1240272,36,[-.105,-.148,-.002,.105,.148,.002]],film:[1240920,456,[-.018,0,-.018,.045,.055,.018]],batt:[1249128,528,[-.025,-.024,-.066,.025,.024,.055]]};var ro=typeof document>"u"?"":new URL(document.querySelector('script[src*="game.js"]').src).search,fr=(s=0,t=0,e=0)=>new L(s,t,e),Td=-26,Ed=-48,Nn=.5,Ad=180;var ps=-.35,bn=new li,Zn=fr(),fs=fr(),Rd=fr(),hr=fr(),Ic=new Ue,ur=new le,$n=new Oe,Cd=new kt,Lh=new le,jw=new Lt,Fe={x0:10.4,x1:29.6,z0:9,z1:23},dr=us.lamps.filter(s=>s.k>0).map(s=>({x:s.p[0],y:s.p[2],z:-s.p[1],k:s.k,zone:s.zone})),zy=["wood","soft","hard","hard","hard","hard","wood","metal","hard","hard","wood","metal","hard","soft","hard"],By={desk:[.76,.39,.78],chair:[.24,.24,.98],cabinet:[.47,.25,2.05],locker:[.42,.33,2.12]},Oy=[["desk",-12.5,13.6,0,.4],["chair",-11.4,13.2,0,2.2],["desk",-10.2,12.9,0,.1],["chair",-14.6,21.4,0,1.2],["chair",7.9,13.1,0,4],["desk",8.7,14.2,0,1.5],["cabinet",12.6,10.7,0,3.14],["cabinet",-7.4,10.7,0,3.14],["desk",14.2,28.4,0,2.6],["chair",13.3,27.5,0,5],["desk",15.6,29.6,0,2.2],["chair",-9.2,33.1,0,1],["cabinet",22.5,18,0,-1.57],["locker",22.5,14.2,0,-1.57],["locker",22.5,40.2,0,-1.57],["locker",-22.5,14,0,1.57],["locker",9.6,43.6,0,0],["cabinet",-10,43.6,0,0],["desk",8,41.8,4.5,1.6],["chair",9.2,41.2,4.5,4.9],["locker",20.6,43.6,4.5,0],["cabinet",17.2,43.6,4.5,0],["chair",-6,42,4.5,1],["locker",29,32.42,0,0],["locker",41,32.42,0,0],["chair",37,27.6,0,3.3],["locker",51.42,10,0,-1.57],["chair",46.6,18,0,1.3],["locker",51.42,18,0,-1.57],["desk",48,4.6,0,.3],["chair",49.9,6.1,0,2],["locker",39.5,-4,0,1.57],["desk",57.4,-12,0,1.4],["chair",41,-16,0,1],["locker",58.3,-7.4,-7,-1.57],["locker",39.7,-13,-7,1.57],["desk",47,-9.5,-7,.7],["chair",50,-12,-7,3.5],["cabinet",53,-19.5,-7,3.14],["chair",45.5,-14,-7,.4],["locker",7.5,-19.5,0,1.57],["locker",32.5,-15.5,0,-1.57],["chair",30.8,-8,0,4.1],["chair",9.2,-24.4,0,1.1],["locker",24.2,-29.5,0,3.14],["locker",-5.8,-17.55,0,3.14],["desk",1.6,-15.2,0,.2],["chair",.2,-15.4,0,1.9],["cabinet",-13.4,6.4,0,-1.57],["desk",1.6,-7.2,0,1.57],["chair",.7,-6.8,0,-1.2]],Dc=[[-3,-1,-9.8,3,3.5,9],[-23.6,-2,-27,0,10.6,-9.8],[0,-2,-27,23.2,10.6,-9.8],[-23.6,-2,-48,0,10.6,-27],[0,-2,-48,23.2,10.6,-27],[23.2,-1,-33,46.2,6.4,-27],[46.2,-1,-33,52.6,6.4,.2],[38.4,-.6,.2,63.4,25,21],[38.4,-8,-1,63.4,-.6,21],[6.4,-3,5.4,38.4,8,31],[-13,-1,13.8,6.4,6,18.6],[-25.6,-1,-9.8,-13,6,18.6]],ds=(s,t,e,n)=>{let i=0,r=0;for(let o=0;o<12;o++){let a=Dc[o],c=Math.min(t-a[0],a[3]-t,e-a[1],a[4]-e,n-a[2],a[5]-n),l=Math.max(0,Math.min(1,c/2.4+.5));i+=l*s[o],r+=l}return r>.01?i/r:1},ky=[{x:13,y:4.5,z:-43.84,a:0,name:"\u043D\u0430 \u0431\u0430\u043B\u043A\u043E\u043D\u0435 \u0431\u043E\u043B\u044C\u0448\u043E\u0433\u043E \u0437\u0430\u043B\u0430"},{x:49,y:-7,z:19.8,a:Math.PI,name:"\u043D\u0430 \u0434\u043D\u0435 \u043A\u043E\u043B\u043E\u0434\u0446\u0430"},{x:24.84,y:0,z:28,a:-Math.PI/2,name:"\u0432 \u043D\u0430\u0441\u043E\u0441\u043D\u043E\u0439 \u0437\u0430 \u0431\u0430\u0441\u0441\u0435\u0439\u043D\u0430\u043C\u0438"}],Lc=class{async load(t){this.R=t;let[e,n,i]=await Promise.all(["level","props","nav"].map(m=>fetch(`img/${m}.bin${ro}`).then(p=>{if(!p.ok)throw new Error(m);return p.arrayBuffer()}))),r=us.nv,o=new Float32Array(e,0,r*3),a=new Int8Array(e,r*12,r*4),c=new Uint16Array(e,r*16,r*2),l=new Uint8Array(e,r*20,r),h=new Uint32Array(e,Math.ceil(r*21/4)*4,us.nt*3),u={position:new Gt(o,3),normal:new Gt(a,4,!0),luv:new Gt(c,2,!0),mat:new Gt(l,1)};for(let[m,p]of us.cells){let y=new Be,v=h.slice(m*3,(m+p)*3);for(let M in u)y.setAttribute(M,u[M]);y.setIndex(new Gt(v,1)),ur.makeEmpty();for(let M of v)ur.expandByPoint(Zn.fromArray(o,M*3));y.boundingBox=ur.clone(),y.boundingSphere=ur.getBoundingSphere(new ci);let _=new be(y,t.level);_.matrixAutoUpdate=!1,t.scene.add(_)}let f=new Be;f.setAttribute("position",u.position),f.setIndex(new Gt(h.slice(),1)),this.geo=f,this.uv=c,this.mt=l,this.bvh=new Pc(f);let d=new DataView(i),g=d.getUint32(0,!0),x=this.nav={n:g,x:new Float32Array(g),y:new Float32Array(g),z:new Float32Array(g),l:new Int32Array(g*4),w:new Uint8Array(g),c:new Float32Array(g),col:new Map};for(let m=0;m<g;m++){let p=4+m*14,y=d.getUint8(p),v=d.getUint8(p+1);x.x[m]=Td+(y+.5)*Nn,x.z[m]=Ed+(v+.5)*Nn,x.y[m]=d.getInt16(p+2,!0)/100;for(let M=0;M<4;M++){let T=d.getUint16(p+4+M*2,!0);x.l[m*4+M]=T===65535?-1:T}x.c[m]=d.getUint8(p+12)/10,x.w[m]=d.getUint8(p+13);let _=v*Ad+y;x.col.has(_)||x.col.set(_,[]),x.col.get(_).push(m)}this.pg={};for(let m in Ih){let[p,y,v]=Ih[m],_=new Be,M=new Float32Array(n,p,y*3),T=new Int8Array(n,p+y*12,y*4),w=new Uint8Array(n,p+y*16,y*2),R=new Uint8Array(y),S=new Uint8Array(y);for(let b=0;b<y;b++)R[b]=w[b*2],S[b]=w[b*2+1];_.setAttribute("position",new Gt(M,3)),_.setAttribute("normal",new Gt(T,4,!0)),_.setAttribute("mat",new Gt(R,1)),_.setAttribute("ao",new Gt(S,1,!0)),this.pg[m]=_}this.water=t.water(Fe.x0,Fe.z0,Fe.x1,Fe.z1,ps),this.sampleAt(20,.3,8,this.water.material.uniforms.uOn.value,this.water.material.uniforms.uAmb.value),this.reset()}mesh(t,e,n,i,r){let o=new be(this.pg[t],this.R.propMat());return o.position.set(e,n,i),o.rotation.y=r,this.R.scene.add(o),o.userData.t=0,o}reset(){for(let t of[...this.props||[],...this.doors||[],...this.pan||[],...this.leaf||[]])this.R.scene.remove(t.m),t.m.material.dispose(),t.lever&&(this.R.scene.remove(t.lever),t.lever.material.dispose()),t.sh&&this.R.scene.remove(t.sh);this.extra||=[],this.blob||=new Ne({glslVersion:Wn,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:"out vec2 v; void main() { v = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"precision highp float; in vec2 v; out vec4 o; void main() { vec2 q = max(abs(v) - .45, 0.) / .55; o = vec4(0., 0., 0., .62 * pow(max(1. - length(q), 0.), 1.6)); }"}),this.blobG||=new On(1,1).rotateX(-Math.PI/2),this.props=[],this.doors=us.doors.map(([t,e,,,,n])=>({x:t,y:0,z:-(e-.52),s:n,a:Math.PI/2,t:0,open:0,hp:3,m:this.mesh("door",t,0,-(e-.52),Math.PI/2)})),this.props=[...us.props,...Oy].map(([t,e,n,i,r])=>{let[o,a,c]=By[t],l={kd:t,x:e,y:i,z:-n,a:r,w:o,d:a,h:c,vx:0,vz:0,va:0,fix:t==="locker",m:this.mesh(t,e,i,-n,r)},h=l.sh=new be(this.blobG,this.blob);h.scale.set(o*2+.5,1,a*2+.5),h.layers.set(1),this.R.scene.add(h);let u=this.ground(l.x,l.y+1,l.z,2);return u&&(l.y=u.y),l});for(let t of this.props)if(!t.fix)for(let e=0;e<12&&(this.hits(t)||this.touch(t));e++)t.x+=Math.cos(e*2.4)*.16*(e+1)*.4,t.z+=Math.sin(e*2.4)*.16*(e+1)*.4;for(let t of this.props)this.sync(t);this.blk=new Uint8Array(this.nav.n);for(let t=0;t<this.nav.n;t++)for(let e of this.props)Math.abs(e.y-this.nav.y[t])<1.4&&Math.hypot(e.x-this.nav.x[t],e.z-this.nav.z[t])<e.w+.2&&(this.blk[t]=e.fix?2:1);this.pan=ky.map(t=>{let e={...t,done:0,k:0,m:this.mesh("panel",t.x,t.y,t.z,t.a)};return e.lever=this.mesh("lever",t.x+Math.sin(t.a)*.1-Math.cos(t.a)*.16,t.y+1.31,t.z+Math.cos(t.a)*.1+Math.sin(t.a)*.16,t.a),e}),this.leaf=[-1,1].map(t=>{let e=this.mesh("lift",t<0?-1.12:0,0,-44.15,0);return{s:t,m:e,k:0}}),this.lift=0}sync(t){t.sh&&(t.m.position.set(t.x,t.y,t.z),t.m.rotation.y=t.a,t.sh.position.set(t.x,t.y+.012,t.z),t.sh.rotation.y=t.a)}first(t,e,n){return bn.origin.copy(t),bn.direction.copy(e),this.bvh.raycastFirst(bn,Te,0,n)}ground(t,e,n,i=4){bn.origin.set(t,e,n),bn.direction.set(0,-1,0);let r=this.bvh.raycastFirst(bn,Te,0,i);return r&&r.face.normal.y>.5?{y:e-r.distance,n:r.face.normal,m:zy[this.mt[r.face.a]]}:null}roof(t,e,n,i=6){bn.origin.set(t,e,n),bn.direction.set(0,1,0);let r=this.bvh.raycastFirst(bn,Te,0,i);return r?r.distance:i}sampleAt(t,e,n,i,r){bn.origin.set(t,e+.6,n),bn.direction.set(0,-1,0);let o=this.bvh.raycastFirst(bn,Te,0,14);if(!o)return i.set(.02,.02,.02),r.set(.004,.004,.004);let a=this.geo.attributes.position.array,{a:c,b:l,c:h}=o.face,u=this.uv;Ic.a.fromArray(a,c*3),Ic.b.fromArray(a,l*3),Ic.c.fromArray(a,h*3),Ic.getBarycoord(o.point,Zn),this.R.sample((u[c*2]*Zn.x+u[l*2]*Zn.y+u[h*2]*Zn.z)/65535,(u[c*2+1]*Zn.x+u[l*2+1]*Zn.y+u[h*2+1]*Zn.z)/65535,i,r)}light(t,e,n,i,r,o){let a=t.material.uniforms,c=t.userData;if((c.t=(c.t||0)-e)<=0||n){c.t=.12+Math.random()*.08,c.on||=fr(),c.am||=fr(),c.on.set(0,0,0),c.am.set(0,0,0);let h=t.position;for(let u=0;u<3;u++)this.sampleAt((i??h.x)+Math.cos(u*2.1)*.5,r??h.y+.5,(o??h.z)+Math.sin(u*2.1)*.5,fs,Rd),c.on.addScaledVector(fs,1/3),c.am.addScaledVector(Rd,1/3)}let l=n?1:Math.min(1,e*7);a.uOn.value.lerp(c.on,l),a.uAmb.value.lerp(c.am,l),a.uR&&a.uR.value.setFromMatrix4(t.matrixWorld),a.uZ&&(a.uZ.value=ds(this.R.g.uZP.value,i??t.position.x,(r??t.position.y)+.5,o??t.userData.z??t.position.z))}relight(t,e){this.tick=(this.tick||0)+1;let n=this.lights||=[];if(this.tick===1||this.dirty){this.dirty=0,n.length=0;for(let i of this.props)n.push(i.m);for(let i of this.doors)n.push(i.m);for(let i of this.pan)n.push(i.m,i.lever);for(let i of this.leaf)i.m.userData.z=-43,n.push(i.m);for(let i of this.extra)n.includes(i)||n.push(i);for(let i of n)i.updateMatrixWorld(),this.light(i,0,1,void 0,void 0,i.userData.z)}for(let i of this.props)i.hot>0&&(i.hot-=t,this.light(i.m,t));for(let i of this.doors)i.mv&&this.light(i.m,t);for(let i of n)i.visible=i.position.distanceToSquared(e)<2500,i.visible&&(i.material.uniforms.uZ.value=ds(this.R.g.uZP.value,i.position.x,i.position.y+.5,i.userData.z??i.position.z))}hits(t,e=t.x,n=t.z,i=t.a){return Cd.makeRotationY(i).setPosition(e,t.y,n),Lh.min.set(-t.w+.02,.14,-t.d+.02),Lh.max.set(t.w-.02,t.h-.04,t.d-.02),this.bvh.intersectsBox(Lh,Cd)}touch(t,e=t.x,n=t.z,i=t.a){for(let r of this.props)if(r!==t&&Math.abs(r.y-t.y)<1.5&&Math.hypot(r.x-e,r.z-n)<2&&Uh(e,n,i,t.w-.02,t.d-.02,r.x,r.z,r.a,r.w-.02,r.d-.02))return r;for(let r of this.doors)if(r.hp>0&&Math.abs(t.y)<1){let o=pi(r);if(Math.hypot(o.x-e,o.z-n)<2&&Uh(e,n,i,t.w-.02,t.d-.02,o.x,o.z,o.a,o.w,o.d))return r}return null}shove(t,e,n,i,r=1){let o=0,a=(c,l,h)=>{if(this.hits(t,c,l,h))return 0;let u=this.touch(t,c,l,h);if(u)if(u.kd&&!u.fix&&r&&this.shove(u,e*.9,n*.9,0,r-1)){if(this.touch(t,c,l,h))return 0}else return 0;let f=this.ground(c,t.y+.5,l,1.2);return!f||Math.abs(f.y-t.y)>.3?0:(t.x=c,t.z=l,t.a=h,t.y=f.y,1)};return a(t.x+e,t.z+n,t.a+i)?o=1:(e&&a(t.x+e,t.z,t.a)&&(o=1),n&&a(t.x,t.z+n,t.a)&&(o=1),i&&a(t.x,t.z,t.a+i)&&(o=1)),o&&(t.hot=1,this.sync(t)),o}los(t,e,n=1){hr.subVectors(e,t);let i=hr.length();if(i<.01)return!0;if(hr.divideScalar(i),this.first(t,hr,i-.05))return!1;if(n){for(let r of this.doors)if(r.hp>0){let o=pi(r);if(Dh(t,hr,i,o))return!1}for(let r of this.props)if(r.kd==="cabinet"&&Dh(t,hr,i,r))return!1}return!0}capsule(t,e,n,i){for(let r=0;r<3;r++){$n.start.set(t.x,t.y+n,t.z),$n.end.set(t.x,t.y+Math.max(i,n+.01),t.z),ur.setFromPoints([$n.start,$n.end]).expandByScalar(e);let o=0;if(this.bvh.shapecast({intersectsBounds:a=>a.intersectsBox(ur),intersectsTriangle:a=>{let c=a.closestPointToSegment($n,Zn,fs);if(c<e){let l=e-c;if(fs.sub(Zn).normalize(),fs.lengthSq()<.5)return!1;$n.start.addScaledVector(fs,l),$n.end.addScaledVector(fs,l),o=1}return!1}}),!o)break;t.x=$n.start.x,t.y=$n.start.y-n,t.z=$n.start.z}return t}solid(t,e,n,i){i.on=null;let r=(o,a)=>{if(t.y+n<o.y||Math.abs(o.x-t.x)>2||Math.abs(o.z-t.z)>2)return;let c=Math.sin(o.a),l=Math.cos(o.a),h=t.x-o.x,u=t.z-o.z,f=h*l-u*c,d=h*c+u*l,g=Math.max(-o.w,Math.min(o.w,f)),x=Math.max(-o.d,Math.min(o.d,d));if(t.y>o.y+o.h-.3){f===g&&d===x&&t.y<o.y+o.h+.5&&(i.on=o);return}let m=f-g,p=d-x,y=Math.hypot(m,p);if(y>=e)return;if(y<1e-4){let M=o.w-Math.abs(f),T=o.d-Math.abs(d);M<T?(m=Math.sign(f)*(M+e),p=0):(p=Math.sign(d)*(T+e),m=0)}else m*=(e-y)/y,p*=(e-y)/y;let v=m*l+p*c,_=-m*c+p*l;t.x+=v,t.z+=_,a&&i.push?.(o,-v,-_)};for(let o of this.props)r(o,!o.fix);for(let o of this.doors)o.hp>0&&r(pi(o));this.lift<.8&&r(Vy)}pick(t,e,n){let i=this.first(t,e,n),r=null,o=i?i.distance+.12:n,a=(c,l,h)=>{let u=Dh(t,e,o,l);u!==null&&u!==!1&&u<o&&(o=u,r={kind:h,q:c,d:u})};for(let c of this.props)Math.hypot(c.x-t.x,c.z-t.z)<n+1.5&&(c.deco||a(c,c,c.fix?"locker":"move"));for(let c of this.doors)c.hp>0&&a(c,pi(c),"door");for(let c of this.pan)a(c,{x:c.x,y:c.y+.9,z:c.z,a:c.a,w:.5,d:.25,h:1.3},"panel");return r}node(t,e,n,i=0,r=6){let o=this.nav,a=Math.floor((t-Td)/Nn),c=Math.floor((n-Ed)/Nn),l=-1,h=1e9;for(let u=0;u<=r;u++){for(let f=-u;f<=u;f++)for(let d=-u;d<=u;d+=Math.abs(f)===u?1:2*u||1)for(let g of o.col.get((c+f)*Ad+a+d)||[]){if(i&&!o.w[g])continue;let x=Math.hypot(o.x[g]-t,o.z[g]-n)+Math.abs(o.y[g]-e)*1.6;x<h&&(h=x,l=g)}if(l>=0&&h<(u+1)*Nn)break}return h<3.4?l:-1}path(t,e,n=1){let i=this.nav,r=i.n;if(this.gs||=new Float32Array(r),this.pv||=new Int32Array(r),this.st||=new Int32Array(r),this.run=(this.run||0)+1,t<0||e<0)return null;let o=[],a=[],{gs:c,pv:l,st:h,run:u}=this,f=i.x[e],d=i.y[e],g=i.z[e],x=v=>Math.hypot(i.x[v]-f,i.z[v]-g)+Math.abs(i.y[v]-d),m=(v,_)=>{let M=o.length;for(o.push(v),a.push(_);M;){let T=M-1>>1;if(a[T]<=a[M])break;[o[T],o[M]]=[o[M],o[T]],[a[T],a[M]]=[a[M],a[T]],M=T}},p=()=>{let v=o[0],_=o.pop(),M=a.pop();if(o.length){o[0]=_,a[0]=M;let T=0;for(;;){let w=T,R=T*2+1;if(R<o.length&&a[R]<a[w]&&(w=R),R+1<o.length&&a[R+1]<a[w]&&(w=R+1),w===T)break;[o[w],o[T]]=[o[T],o[w]],[a[w],a[T]]=[a[T],a[w]],T=w}}return v};c[t]=0,l[t]=-1,h[t]=u,m(t,x(t));let y=0;for(;o.length&&y++<14e3;){let v=p();if(v===e){let _=[];for(let M=e;M>=0;M=l[M])_.push(M);return _.reverse()}for(let _=0;_<4;_++){let M=i.l[v*4+_];if(M<0||(n?!i.w[M]||this.blk[M]>1:this.blk[M]))continue;let T=n?Math.max(0,4-i.w[M])*.35:0,w=c[v]+Nn*(1+T)+Math.abs(i.y[M]-i.y[v]);(h[M]!==u||w<c[M]-1e-4)&&(c[M]=w,l[M]=v,h[M]=u,m(M,w+x(M)))}}return null}update(t,e){for(let n of this.props){let i=Math.hypot(n.vx,n.vz);if(i>.05||Math.abs(n.va)>.05){!this.shove(n,n.vx*t,n.vz*t,n.va*t)&&i>1&&(e.snd.at("thud",n,Math.min(1,i*.2)),n.vx*=-.3,n.vz*=-.3);let r=Math.exp(-t*4);n.vx*=r,n.vz*=r,n.va*=r}}for(let n of this.doors){if(n.hp<=0)continue;let i=n.open?1:0;if(n.mv=Math.abs(n.t-i)>.004||n.jolt>0,n.mv){let r=n.t,o=n.a;n.t+=Math.sign(i-n.t)*Math.min(Math.abs(i-n.t),t*1.9),n.jolt=Math.max(0,(n.jolt||0)-t*3),n.a=Math.PI/2+n.s*(n.t*1.75+Math.sin(n.jolt*24)*n.jolt*.06);let a=pi(n);for(let c of this.props)if(c.y<1&&Math.hypot(c.x-a.x,c.z-a.z)<1.8&&Uh(c.x,c.z,c.a,c.w-.03,c.d-.03,a.x,a.z,a.a,a.w-.05,a.d)){n.t=r,n.a=o,n.stuck=1,n.open&&r<.3?n.open=0:n.open=r>.5?1:0;break}n.m.rotation.y=n.a}}for(let n of this.pan){let i=n.done?1.1:-.5;n.k+=(i-n.k)*Math.min(1,t*8),n.lever.rotation.set(n.k,n.a,0,"YXZ"),n.m.material.uniforms.uGlow.value=0}for(let n of this.leaf){let i=(n.s<0?-1.12:0)+n.s*this.lift*1.1;n.m.position.x!==i&&(n.m.position.x=i)}}},Vy={x:0,y:0,z:-44.05,a:0,w:1.15,d:.08,h:2.6},pi=s=>({x:s.x+Math.cos(s.a)*.52,y:s.y,z:s.z-Math.sin(s.a)*.52,a:s.a,w:.5,d:.04,h:2.13}),Dh=(s,t,e,n)=>{let i=Math.sin(n.a),r=Math.cos(n.a),o=s.x-n.x,a=s.z-n.z,c=[o*r-a*i,s.y-n.y,o*i+a*r],l=[t.x*r-t.z*i,t.y,t.x*i+t.z*r],h=[-n.w,0,-n.d],u=[n.w,n.h,n.d],f=0,d=e;for(let g=0;g<3;g++){if(Math.abs(l[g])<1e-6){if(c[g]<h[g]||c[g]>u[g])return null;continue}let x=(h[g]-c[g])/l[g],m=(u[g]-c[g])/l[g];if(x>m&&([x,m]=[m,x]),f=Math.max(f,x),d=Math.min(d,m),f>d)return null}return f+1e-6},Uh=(s,t,e,n,i,r,o,a,c,l)=>{let h=[[Math.cos(e),-Math.sin(e)],[Math.sin(e),Math.cos(e)],[Math.cos(a),-Math.sin(a)],[Math.sin(a),Math.cos(a)]],u=r-s,f=o-t;for(let[d,g]of h){let x=Math.abs(u*d+f*g),m=n*Math.abs(h[0][0]*d+h[0][1]*g)+i*Math.abs(h[1][0]*d+h[1][1]*g),p=c*Math.abs(h[2][0]*d+h[2][1]*g)+l*Math.abs(h[3][0]*d+h[3][1]*g);if(x>m+p)return!1}return!0};var oo=`
precision highp float;
precision highp sampler2DArray;
uniform vec3 uCam, uFogC, uFP, uFD, uFC, uKP;
uniform float uTime, uTrip, uUnder, uPow;
uniform mat4 uFM, uKM;
uniform float uKW;
uniform sampler2D tShadow, tKey;
uniform vec4 uPL[4];
uniform vec3 uPC[4];
uniform vec4 uDark[6];
float gloom(vec3 p) { float k = 1.; for (int i = 0; i < 6; i++) if (uDark[i].w > .1) k *= smoothstep(.1, 1., length(uDark[i].xyz - p) / uDark[i].w); return k; }
float hash(vec3 p) { p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float vn(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x), mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x), mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
float pcf(sampler2D t, vec3 c, float b, float px) { float r = 0.; for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) r += step(c.z - b, texture(t, c.xy + vec2(x, y) * px).r); return r / 9.; }
float torch(vec3 p, vec3 n) {
  vec4 s = uFM * vec4(p + n * .03, 1.);
  if (s.w <= 0.) return 0.;
  vec3 c = s.xyz / s.w * .5 + .5;
  if (c.x < 0. || c.y < 0. || c.x > 1. || c.y > 1.) return 0.;
  return pcf(tShadow, c, .00025, 1.1 / 1024.);
}
float key(vec3 p, vec3 n) {
  if (uKW <= 0.) return 1.;
  vec4 s = uKM * vec4(p + n * .05, 1.);
  if (s.w <= 0.) return 1.;
  vec3 c = s.xyz / s.w * .5 + .5;
  vec2 e = min(c.xy, 1. - c.xy);
  float in_ = smoothstep(0., .12, min(e.x, e.y));
  if (in_ <= 0. || c.z > 1.) return 1.;
  float r = pcf(tKey, c, .0006, 2.2 / 512.);
  return 1. - (1. - r) * in_ * uKW * smoothstep(26., 6., length(p - uKP));
}
vec3 lit(vec3 p, vec3 N, vec3 G, vec3 V, float rough, vec3 base, out vec3 spec) {
  vec3 sum = base;
  spec = vec3(0.);
  float gl = 1. - rough;
  float fr = pow(1. - max(dot(N, V), 0.), 5.);
  spec += base * (gl * gl * (.10 + fr * .9)) * 1.1;
  vec3 L = uFP - p;
  float d = length(L);
  L /= d;
  float c = dot(-L, uFD);
  float cone = smoothstep(.80, .95, c) * .42 + smoothstep(.93, .995, c) * .62;
  if (cone > 0. && uFC.r > 0.) {
    float at = 1. / (1. + .045 * d + .028 * d * d);
    float nl = max(dot(N, L), 0.);
    float s = dot(G, L) > 0. ? torch(p, G) : 0.;
    vec3 k = uFC * cone * at * s;
    sum += k * nl;
    vec3 H = normalize(L + V);
    float m = mix(5., 260., gl * gl);
    spec += k * pow(max(dot(N, H), 0.), m) * (m + 8.) * .012 * (gl * .9 + .04);
  }
  for (int i = 0; i < 4; i++) {
    if (uPL[i].w <= 0.) continue;
    vec3 q = uPL[i].xyz - p;
    float e = length(q);
    float a = max(0., 1. - e / uPL[i].w);
    vec3 H = normalize(q / e + V);
    sum += uPC[i] * a * a * (.25 + .75 * max(dot(N, q / max(e, .01)), 0.));
    spec += uPC[i] * a * a * pow(max(dot(N, H), 0.), mix(5., 120., gl)) * gl;
  }
  return sum;
}
vec3 haze(vec3 c, float d) {
  float f = 1. - exp(-d * .012 - d * d * .00022);
  c = mix(c, uFogC, f);
  if (uUnder > 0.) c = mix(c * vec3(.4, .85, .8), vec3(.006, .03, .032), clamp(d / 7., 0., 1.));
  return c;
}
`,Id=`
uniform sampler2DArray tA, tB;
void frame(vec3 N, vec3 p, out vec2 uv, out vec3 T, out vec3 B) {
  vec3 a = abs(N);
  if (a.y > .72) { uv = p.xz; T = vec3(1, 0, 0); B = vec3(0, 0, 1); }
  else if (a.x > a.z) { uv = vec2(-p.z * sign(N.x), -p.y); T = vec3(0, 0, -sign(N.x)); B = vec3(0, -1, 0); }
  else { uv = vec2(p.x * sign(N.z), -p.y); T = vec3(sign(N.z), 0, 0); B = vec3(0, -1, 0); }
}
void material(float mat, vec3 N, vec3 p, float sc, out vec3 alb, out vec3 nn, out float rough, out float em) {
  vec2 uv; vec3 T, B;
  frame(N, p, uv, T, B);
  if (mat > 5.5 && mat < 6.5 && abs(N.y) < .72) { uv = uv.yx * vec2(1., 1.7); vec3 q = T; T = B; B = q; }
  if (mat > 9.5 && mat < 10.5) { uv = uv.yx * vec2(1., 1.9); vec3 q = T; T = B; B = q; }
  uv *= sc / 2.4;
  float w = smoothstep(.42, .58, vn(p * .37 + 7.));
  vec4 A = texture(tA, vec3(uv, mat)), M = texture(tB, vec3(uv, mat));
  bool tiled = mat < .5 || (mat > 1.5 && mat < 2.5) || (mat > 4.5 && mat < 5.5) || (mat > 7.5 && mat < 9.5) || (mat > 11.5 && mat < 12.5);
  vec2 off = tiled ? vec2(.5, .25) : vec2(.37, .61);
  if (w > .01) { A = mix(A, texture(tA, vec3(uv + off, mat)), w); M = mix(M, texture(tB, vec3(uv + off, mat)), w); }
  alb = pow(A.rgb, vec3(2.2));
  if (mat < .5) alb = mix(vec3(dot(alb, vec3(.3, .6, .1))), alb, .8) * vec3(1.0, .98, 1.06);
  rough = M.a;
  vec2 q = (M.xy * 2. - 1.) * 1.1;
  float dt = vn(p * 63.) * .6 + vn(p * 140.) * .4;
  alb *= .88 + .24 * dt;
  float ma = vn(p * .55) * .6 + vn(p * 1.7 + 3.) * .4;
  alb *= mix(1.12, .62, smoothstep(.35, .8, ma));
  if (mat > 3.5 && mat < 4.5 && abs(N.y) < .4) {
    float h = p.y < -1. ? p.y + 7. : p.y < 5.3 ? p.y : p.y < 10.9 ? p.y - 5.6 : p.y < 16.4 ? p.y - 11.2 : p.y - 16.8;
    float e = vn(p * 9.) * .012 + vn(p * vec3(3., 21., 3.)) * .01;
    float g = 1. - smoothstep(1.52, 1.53, h + e);
    float chip = smoothstep(.70, .74, vn(p * 5.) * .55 + vn(p * 19.) * .45);
    alb = mix(alb, vec3(.055, .125, .085) * (.7 + .6 * ma), g * (1. - chip));
    float ln = smoothstep(.02, .012, abs(h + e - 1.555));
    alb = mix(alb, vec3(.16, .03, .02), ln * .8);
    rough = mix(rough, .24 + ma * .3, g * (1. - chip));
  }
  if (abs(N.y) < .4 && mat < .5) alb *= mix(.45, 1., smoothstep(0., 1.3, p.y < -1. ? p.y + 7. : p.y > 4.4 && p.z < -36.9 ? p.y - 4.5 : p.y + vn(p * 2.) * .5));
  nn = normalize(N + (T * q.x - B * q.y));
  em = mat > 7.5 && mat < 8.5 ? 1. : 0.;
}
`,Hy=`
vec3 watch(vec3 c, vec3 l, vec3 N, vec3 p, vec3 V) {
  if (uTrip < .02 || abs(N.y) > .4) return c;
  vec2 uv; vec3 T, B;
  vec3 a = abs(N);
  if (a.x > a.z) { uv = vec2(-p.z * sign(N.x), p.y); T = vec3(0, 0, -sign(N.x)); } else { uv = vec2(p.x * sign(N.z), p.y); T = vec3(sign(N.z), 0, 0); }
  B = vec3(0, 1, 0);
  vec2 g = uv * 1.45, id = floor(g), q = fract(g) * 2. - 1.;
  float h = hash(vec3(id, 3. + sign(N.x) + sign(N.z) * 2.));
  if (h > uTrip * .34) return c;
  float h2 = fract(h * 917.3);
  q = q * (1.2 + h2) + (vec2(h2, fract(h2 * 7.)) - .5) * .6;
  float op = smoothstep(0., .3, uTrip * .34 - h) * step(.05, fract(uTime * (.13 + h2 * .16) + h2)) * (.8 + .2 * sin(uTime * 1.3 + h2 * 30.));
  float lid = (1. - q.x * q.x * 1.5) * .5 * op, y = abs(q.y);
  if (y < lid) {
    vec2 z = vec2(dot(V, T), dot(V, B)) * .34;
    float r = length(q - z), an = atan(q.y - z.y, q.x - z.x);
    vec3 k = r < .10 ? vec3(.002) : r < .27 ? vec3(.42, .05, .02) * (.5 + .5 * sin(an * 23.) * .4 + .5 * smoothstep(.1, .27, r)) : vec3(.55, .44, .32) * (1. - .75 * smoothstep(.2, .85, length(q))) * (1. - .35 * smoothstep(.6, .9, vn(vec3(q * 14., h * 90.))));
    float sp = smoothstep(.05, .03, length(q - z * .8 - vec2(.06, .08)));
    return k * (l * 1.2 + .03) * smoothstep(0., .12, lid - y) + sp * (l * 1.5 + .05);
  }
  return c * mix(1., .35, smoothstep(.2, 0., y - lid) * op);
}
`,Gy="if (uTrip > .01) w.xyz += uTrip * .16 * vec3(sin(w.y * .9 + uTime * 1.1 + w.z * .3), sin(w.x * .5 + w.z * .6 + uTime * .8) * .6, cos(w.y * .8 - uTime * .9 + w.x * .4)) * smoothstep(.5, 3., length(w.xyz - uCam));",Wy=`
uniform float uZP[12];
const vec3 ZA[12] = vec3[12](${Dc.map(s=>`vec3(${s.slice(0,3).map(t=>t.toFixed(2)).join()})`).join()});
const vec3 ZB[12] = vec3[12](${Dc.map(s=>`vec3(${s.slice(3).map(t=>t.toFixed(2)).join()})`).join()});
float zone(vec3 p) { float s = 0., w = 0.; for (int i = 0; i < 12; i++) { vec3 a = min(p - ZA[i], ZB[i] - p); float k = clamp(min(a.x, min(a.y, a.z)) / 2.4 + .5, 0., 1.); s += k * uZP[i]; w += k; } return w > .01 ? s / w : 1.; }
`,Xy=Wy+`
in vec2 luv; in float mat; out float vZ;
uniform float uTrip, uTime; uniform vec3 uCam;
out vec3 vP, vN; out vec2 vL; flat out float vM;
void main() { vec4 w = vec4(position, 1.); vP = w.xyz; vN = normal; vL = luv; vM = mat; vZ = zone(position + normal * .3); ${Gy} gl_Position = projectionMatrix * viewMatrix * w; }`,qy=oo+Id+Hy+`
uniform sampler2D tOn, tAmb;
in vec3 vP, vN; in vec2 vL; flat in float vM; in float vZ;
out vec4 o;
void main() {
  vec3 G = normalize(vN), V = uCam - vP;
  float d = length(V);
  V /= d;
  vec3 alb, N, s; float r, em;
  material(floor(vM + .5), G, vP, 1., alb, N, r, em);
  float gm = gloom(vP);
  vec3 on = texture(tOn, vL).rgb, am = texture(tAmb, vL).rgb;
  float rel = clamp(1. + dot(N - G, abs(G.y) > .7 ? vec3(.35, 0., .2) : vec3(0., .8, 0.)), .3, 1.8);
  vec3 base = (on * on * ${(Zr.on*.56).toFixed(4)} * uPow * vZ * mix(.0, 1., gm) + am * am * ${Zr.amb.toFixed(4)} * 1.6 * (.3 + .7 * gm)) * rel * key(vP, G);
  vec3 l = lit(vP, N, G, V, r, base, s);
  vec3 c = alb * l * 1.55 + s;
  if (em > .5) c = alb * (on.r > .2 || G.y < -.5 ? 1. : .3) * vec3(1., .88, .62) * (3.4 * uPow * gm * vZ + .02);
  c = watch(c, l, G, vP, V);
  o = vec4(haze(c, d), 1.);
}`,Yy=`
in float mat, ao;
uniform float uTrip, uTime; uniform vec3 uCam;
out vec3 vP, vN, vO, vG; out float vA; flat out float vM;
void main() { vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vO = position; vG = normal; vN = normalize(mat3(modelMatrix) * normal); vM = mat; vA = ao; gl_Position = projectionMatrix * viewMatrix * w; }`,Zy=oo+Id+`
uniform vec3 uOn, uAmb; uniform mat3 uR; uniform float uGlow, uZ;
in vec3 vP, vN, vO, vG; in float vA; flat in float vM;
out vec4 o;
void main() {
  vec3 G = normalize(vN), V = uCam - vP;
  float d = length(V);
  V /= d;
  vec3 alb, n, s; float r, em;
  material(floor(vM + .5), normalize(vG), vO + 20., 1.6, alb, n, r, em);
  vec3 N = normalize(uR * n);
  vec3 base = (uOn * uPow * uZ * gloom(vP) + uAmb * 1.6) * (.55 + .45 * N.y + .25) * vA * vA * key(vP, G);
  vec3 l = lit(vP, N, G, V, r, base, s);
  vec3 c = alb * l * 1.55 + s * vA + uGlow * alb * .22;
  o = vec4(haze(c, d), 1.);
}`,Ld=`
uniform highp sampler2D tBones;
mat4 bm(float i) { int k = int(i + .5) * 3; vec4 a = texelFetch(tBones, ivec2(k, 0), 0), b = texelFetch(tBones, ivec2(k + 1, 0), 0), c = texelFetch(tBones, ivec2(k + 2, 0), 0); return mat4(a.x, b.x, c.x, 0., a.y, b.y, c.y, 0., a.z, b.z, c.z, 0., a.w, b.w, c.w, 1.); }
mat4 sk(vec4 i, vec4 w) { mat4 m = bm(i.x) * w.x; if (w.y > 0.) m += bm(i.y) * w.y; if (w.z > 0.) m += bm(i.z) * w.z; if (w.w > 0.) m += bm(i.w) * w.w; return m; }
`,$y=`
in vec4 col, bi, bw;
`+Ld+`
out vec3 vP, vN, vO; out vec4 vC;
void main() { mat4 m = sk(bi, bw); vec4 w = m * vec4(position, 1.); vP = w.xyz; vO = position; vC = col; vN = normalize(mat3(m) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`,Jy=oo+`
uniform vec3 uOn, uAmb; uniform float uHurt, uFade, uWet, uZ;
in vec3 vP, vN, vO; in vec4 vC;
out vec4 o;
void main() {
  if (uFade > 0. && vn(vO * 14.) < uFade) discard;
  vec3 V = uCam - vP;
  float d = length(V);
  V /= d;
  vec3 G = normalize(vN);
  float e = .004;
  float n0 = vn(vO * 46.) + .6 * vn(vO * vec3(120., 60., 120.)) + .5 * vn(vO * 15.);
  vec3 g = vec3(vn(vO * 46. + vec3(.35, 0, 0)) + .6 * vn(vO * vec3(120., 60., 120.) + vec3(.4, 0, 0)), vn(vO * 46. + vec3(0, .35, 0)) + .6 * vn(vO * vec3(120., 60., 120.) + vec3(0, .4, 0)), vn(vO * 46. + vec3(0, 0, .35)) + .6 * vn(vO * vec3(120., 60., 120.) + vec3(0, 0, .4))) + .5 * vn(vO * 15.) - n0;
  vec3 N = normalize(G - (g - G * dot(g, G)) * .55);
  vec3 alb = pow(vC.rgb, vec3(2.2)) * (.72 + .38 * n0);
  float vein = smoothstep(.06, .0, abs(vn(vO * 11.) - .5)) * smoothstep(.4, .7, vn(vO * 3.));
  alb = mix(alb, alb * vec3(.45, .32, .42), vein * .7);
  float eye = vC.a < .3 ? 1. : 0.;
  vec3 s;
  float ao = clamp(dot(vC.rgb, vec3(1.)) * .9, .2, 1.);
  vec3 base = (uOn * uPow * uZ * mix(.25, 1., gloom(vP)) + uAmb * 2.) * (.62 + .38 * N.y) * 1.1;
  vec3 l = lit(vP, N, G, V, mix(.62, .30, uWet), base, s);
  vec3 c = alb * l * 1.6 + s * (.55 * ao);
  float rim = pow(1. - max(dot(N, V), 0.), 3.);
  c += (uOn * uPow * uZ * .5 + uAmb) * rim * .16 * ao;
  if (eye > .5) { float b = max(dot(normalize(uFP - vP), -uFD), 0.); c = vec3(1., .82, .5) * (.35 + 5. * smoothstep(.75, .97, b) * step(.01, uFC.r)); }
  c = mix(c, vec3(1.2, .1, .05), uHurt * .5);
  o = vec4(haze(c, d), 1.);
}`,Ky=oo+`
uniform sampler2D tOn, tAmb; uniform vec3 uOn, uAmb; uniform float uZP[12];
in vec3 vP;
out vec4 o;
void main() {
  vec3 V = uCam - vP;
  float d = length(V);
  V /= d;
  vec2 q = vP.xz;
  vec2 k = vec2(vn(vec3(q * 1.7, uTime * .5)) - .5, vn(vec3(q * 1.7 + 9., uTime * .5)) - .5) * .10 + vec2(vn(vec3(q * 6., uTime * 1.1)) - .5, vn(vec3(q * 6. + 5., uTime * 1.1)) - .5) * .06;
  vec3 N = normalize(vec3(k.x, 1., k.y));
  if (!gl_FrontFacing) N = -N;
  vec3 s;
  float gm = gloom(vP) * uZP[9];
  vec3 b = (uOn * uPow * gm + uAmb * 1.6);
  vec3 l = lit(vP, N, vec3(0, 1, 0), V, .05, b, s);
  float fr = .04 + .96 * pow(1. - max(dot(N, V), 0.), 5.);
  vec3 R = reflect(-V, N);
  vec3 rc = b * vec3(.55, .7, .6) * (.5 + .5 * R.y);
  float t = (6.1 - vP.y) / max(R.y, .02);
  vec2 hp = vP.xz + R.xz * t;
  for (int i = 0; i < 6; i++) { vec2 c = vec2(13. + float(i % 3) * 7., i < 3 ? 12.5 : 19.5); vec2 e = abs(hp - c) - vec2(1.1, .3); rc += vec3(.8, 1., .92) * 2.2 * uPow * gm * smoothstep(.35, 0., max(e.x, e.y)) * step(0., R.y); }
  vec3 c = vec3(.012, .055, .05) * l * 1.4 + rc * fr + s * .8;
  o = vec4(haze(c, d), mix(.80, .97, fr));
}`,Qy=`
in float rnd; uniform vec3 uCam; uniform float uTime, uH; out float vD; out vec3 vP;
void main() { vec3 p = position * 14. + vec3(sin(uTime * .13 + rnd * 40.), -uTime * .05 * (.3 + rnd) , cos(uTime * .11 + rnd * 70.)) ; p = mod(p - uCam + 7., 14.) - 7. + uCam; vP = p; vec4 q = viewMatrix * vec4(p, 1.); vD = -q.z; gl_Position = projectionMatrix * q; gl_PointSize = clamp(uH * .0045 * (.5 + rnd) / max(-q.z, .3), 1., 5.); }`,jy=oo+`
in float vD; in vec3 vP; out vec4 o;
void main() { vec3 L = vP - uFP; float d = length(L); float c = dot(L / d, uFD); float k = (smoothstep(.80, .95, c) * .3 + smoothstep(.94, .99, c)) / (1. + d * d * .16) * uFC.r * .05; if (k < .004) discard; o = vec4(uFC / max(uFC.r, .01) * k, 1.); }`,t_="out vec2 v; void main() { v = uv; gl_Position = vec4(position.xy, 0., 1.); }",e_="precision highp float; uniform sampler2D t; uniform vec2 px; uniform float cut; in vec2 v; out vec4 o; void main() { vec3 c = vec3(0.); float w = 0.; for (int i = -6; i <= 6; i++) { float k = exp(-float(i * i) * .07); vec3 q = texture(t, v + px * float(i) * 1.5).rgb; float l = max(q.r, max(q.g, q.b)); c += q * (cut > 0. ? smoothstep(cut, cut * 2.4, l) : 1.) * k; w += k; } o = vec4(min(c / w, vec3(8.)), 1.); }",n_=`precision highp float;
uniform sampler2D t, tG, tG2; uniform vec2 res; uniform float uTime, uHit, uTrip2, uGain, uFadeK, uFear, uVhs, uTire;
in vec2 v; out vec4 o;
float r1(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
vec3 tone(vec3 x) { x = max(x, 0.); vec3 a = x * (x * 2.51 + .03), b = x * (x * 2.43 + .59) + .14; return clamp(a / b, 0., 1.); }
void main() {
  vec2 u = v, c = v - .5;
  u += c * dot(c, c) * .035;
  float m = uTrip2;
  u.x += sin(u.y * 7. + uTime * 1.7) * .010 * m + sin(u.y * 23. - uTime * 4.) * .003 * m;
  u.y += cos(u.x * 6. + uTime * 1.3) * .009 * m;
  float ln = floor(u.y * res.y * .5);
  float tr = smoothstep(.9985, 1., sin(u.y * 3. + uTime * .37)) * step(.86, sin(uTime * .9) * sin(uTime * 2.3 + 1.)) * uVhs;
  u.x += tr * (r1(vec2(ln, floor(uTime * 24.))) - .5) * .006 + (r1(vec2(ln, floor(uTime * 12.))) - .5) * .0009 * uVhs;
  u += c * uFear * .018 * sin(uTime * 9.);
  float ca = .0007 * uVhs + dot(c, c) * .0045 + .006 * m + .012 * uHit;
  vec3 q = vec3(texture(t, u + vec2(ca, 0.)).r, texture(t, u).g, texture(t, u - vec2(ca, 0.)).b);
  q += texture(tG, u).rgb * .30 + texture(tG2, u).rgb * .22;
  q *= uGain * (1. - dot(c, c) * (1.15 + uFear));
  q *= 1. - uTire * smoothstep(.08, .6, dot(c, c) * 2.2) * 1.0;
  q = tone(q * 1.15);
  q = pow(q, vec3(1. / 2.2));
  float l = dot(q, vec3(.3, .59, .11));
  q = mix(vec3(l), q, .90 - m * .35);
  q = mix(q, q * vec3(1.03, 1., .93), .8);
  float n = r1(v * res + fract(uTime * 7.13) * 91.) + r1(v * res * .5 + fract(uTime * 5.7) * 37.) - 1.;
  q += n * (.030 + .05 * m) * (1.15 - l);
  q.r += uHit * .3 * dot(c, c) * 3.;
  q.gb *= 1. - uHit * .5 * smoothstep(.1, .5, length(c));
  q *= 1. - uFadeK;
  o = vec4(q, 1.);
}`,Pd=()=>new kt,Uc=class{constructor(t){let e=this.r=new rc({canvas:t,antialias:!1,powerPreference:"high-performance"});e.outputColorSpace=oi,e.autoClear=!1,e.info.autoReset=!1,this.scene=new Vs,this.scene.matrixWorldAutoUpdate=!0,this.cam=new De(72,1,.06,160),this.cam.rotation.order="YXZ",this.cam.layers.enable(1),this.scene.add(this.cam),this.fcam=new De(74,1,.15,42),this.kcam=new De(104,1,.3,40),this.lines=620;let n=a=>{let c=new ln(a,a,{minFilter:ze,magFilter:ze});return c.depthTexture=new ji(a,a,Gn),c};this.s1=n(1024),this.s2=n(512);let i=()=>new L;this.g={uCam:{value:i()},uFogC:{value:i()},uFP:{value:i()},uFD:{value:new L(0,0,-1)},uFC:{value:i()},uKP:{value:i()},uTime:{value:0},uTrip:{value:0},uUnder:{value:0},uPow:{value:1},uFM:{value:Pd()},uKM:{value:Pd()},uKW:{value:0},tShadow:{value:this.s1.depthTexture},tKey:{value:this.s2.depthTexture},uPL:{value:Array.from({length:4},()=>new me)},uPC:{value:Array.from({length:4},i)},uDark:{value:Array.from({length:6},()=>new me)},tA:{value:null},tB:{value:null},tOn:{value:null},tAmb:{value:null},uH:{value:600},uZP:{value:new Float32Array(12).fill(1)}},this.depth=new Ne({glslVersion:Wn,vertexShader:"void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"precision mediump float; out vec4 o; void main() { o = vec4(1.); }",side:Te}),this.level=this.mat(Xy,qy,{}),this.flat=new Qi;let r=(a={})=>new ln(8,8,{type:Ii,depthBuffer:!1,minFilter:We,magFilter:We,...a});this.main=r({depthBuffer:!0}),this.b=[r(),r(),r(),r()];let o=(a,c)=>{let l=new Vs,h=new Ne({glslVersion:Wn,vertexShader:t_,fragmentShader:a,uniforms:c,depthTest:!1,depthWrite:!1}),u=new be(new On(2,2),h);return u.frustumCulled=!1,l.add(u),{s:l,u:c}};this.bl=o(e_,{t:{value:null},px:{value:new Lt},cut:{value:0}}),this.fx={t:{value:this.main.texture},tG:{value:this.b[1].texture},tG2:{value:this.b[3].texture},res:{value:new Lt},uTime:this.g.uTime,uHit:{value:0},uTrip2:{value:0},uGain:{value:1.25},uFadeK:{value:0},uFear:{value:0},uVhs:{value:1},uTire:{value:0}},this.post=o(n_,this.fx),this.beasts=[],this.size()}mat(t,e,n,i={}){return new Ne({glslVersion:Wn,vertexShader:t,fragmentShader:e,uniforms:{...this.g,...n},...i})}propMat(){return this.mat(Yy,Zy,{uOn:{value:new L},uAmb:{value:new L},uR:{value:new Dt},uGlow:{value:0},uZ:{value:1}})}beastMat(t){return this.mat($y,Jy,{tBones:{value:t},uOn:{value:new L},uAmb:{value:new L},uZ:{value:1},uHurt:{value:0},uFade:{value:0},uWet:{value:.55}})}beastDepth(t){return new Ne({glslVersion:Wn,uniforms:{tBones:{value:t}},vertexShader:"precision highp float; in vec4 bi, bw;"+Ld+"void main() { gl_Position = projectionMatrix * viewMatrix * (sk(bi, bw) * vec4(position, 1.)); }",fragmentShader:"precision mediump float; out vec4 o; void main() { o = vec4(1.); }",side:Te})}water(t,e,n,i,r){let o=new On(n-t,i-e);o.rotateX(-Math.PI/2),o.translate((t+n)/2,r,(e+i)/2);let a=new be(o,this.mat("out vec3 vP; void main() { vP = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",Ky,{uOn:{value:new L},uAmb:{value:new L}},{transparent:!0,side:Te,depthWrite:!1}));return a.layers.set(1),this.scene.add(a),a}dust(){let e=new Float32Array(2700),n=new Float32Array(900);for(let o=0;o<900;o++)e[o*3]=Math.random(),e[o*3+1]=Math.random(),e[o*3+2]=Math.random(),n[o]=Math.random();let i=new Be;i.setAttribute("position",new Gt(e,3)),i.setAttribute("rnd",new Gt(n,1));let r=new Fr(i,this.mat(Qy,jy,{},{blending:Or,transparent:!0,depthWrite:!1}));r.frustumCulled=!1,r.layers.set(1),this.scene.add(r)}async tex(t){let e=new Image;return e.src=t,await e.decode(),e}async load(){let[t,e,n,i]=await Promise.all(["a","b","lm_on","lm_amb"].map(l=>this.tex(`img/${l}.webp${ro}`))),r=t.width,o=t.height/r,a=document.createElement("canvas");a.width=r,a.height=r;let c=a.getContext("2d",{willReadFrequently:!0});for(let[l,h]of[["tA",t],["tB",e]]){let u=new Uint8Array(r*r*4*o);for(let d=0;d<o;d++)c.clearRect(0,0,r,r),c.drawImage(h,0,-d*r),u.set(c.getImageData(0,0,r,r).data,d*r*r*4);let f=new Ki(u,r,r,o);f.wrapS=f.wrapT=Ns,f.magFilter=We,f.minFilter=Vn,f.generateMipmaps=!0,f.anisotropy=Math.min(8,this.r.capabilities.getMaxAnisotropy()),f.needsUpdate=!0,this.g[l].value=f}this.lm={};for(let[l,h]of[["tOn",n],["tAmb",i]]){let u=new Xe(h);u.flipY=!1,u.generateMipmaps=!1,u.minFilter=u.magFilter=We,u.needsUpdate=!0,this.g[l].value=u;let f=document.createElement("canvas");f.width=f.height=1024;let d=f.getContext("2d",{willReadFrequently:!0});d.drawImage(h,0,0,1024,1024),this.lm[l]=d.getImageData(0,0,1024,1024).data}}sample(t,e,n,i){let r=(Math.min(1023,Math.floor(e*1024))*1024+Math.min(1023,Math.floor(t*1024)))*4,o=(a,c)=>(a[r+c]/255)**2;n.set(o(this.lm.tOn,0),o(this.lm.tOn,1),o(this.lm.tOn,2)).multiplyScalar(Zr.on*.56),i.set(o(this.lm.tAmb,0),o(this.lm.tAmb,1),o(this.lm.tAmb,2)).multiplyScalar(Zr.amb)}size(t=innerWidth,e=innerHeight){let n=Math.round(Math.min(this.lines,e*(devicePixelRatio||1))),i=Math.round(n*t/e);this.r.setSize(i,n,!1),this.main.setSize(i,n);let r=(o,a)=>o.setSize(Math.ceil(i/a),Math.ceil(n/a));r(this.b[0],3),r(this.b[1],3),r(this.b[2],12),r(this.b[3],12),this.fx.res.value.set(i,n),this.g.uH.value=n,this.cam.aspect=t/e,this.cam.updateProjectionMatrix(),this.w=i,this.h=n}shadow(t,e,n){let{r:i,scene:r}=this;t.updateMatrixWorld(),i.setRenderTarget(e),i.clear(),n?(r.overrideMaterial=this.depth,t.layers.set(0),i.render(r,t),r.overrideMaterial=null):(r.overrideMaterial=this.depth,t.layers.set(3),i.render(r,t),r.overrideMaterial=null),t.layers.set(2),i.render(r,t)}draw(){let{r:t,scene:e,cam:n,g:i,fcam:r,kcam:o}=this;t.info.reset(),n.updateMatrixWorld(),i.uCam.value.setFromMatrixPosition(n.matrixWorld),i.uFC.value.x>0&&(r.position.copy(i.uFP.value),r.lookAt(i.uFP.value.x+i.uFD.value.x,i.uFP.value.y+i.uFD.value.y,i.uFP.value.z+i.uFD.value.z),this.shadow(r,this.s1,!0),i.uFM.value.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse)),i.uKW.value>0&&(this.shadow(o,this.s2,!1),i.uKM.value.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),i.uKP.value.copy(o.position)),t.setClearColor(0,1),t.setRenderTarget(this.main),t.clear(),t.render(e,n);let a=(c,l,h,u,f)=>{this.bl.u.t.value=c.texture,this.bl.u.px.value.set(h/l.width,u/l.height),this.bl.u.cut.value=f,t.setRenderTarget(l),t.render(this.bl.s,this.flat)};a(this.main,this.b[0],1,0,.55),a(this.b[0],this.b[1],0,1,0),a(this.b[1],this.b[2],1,0,0),a(this.b[2],this.b[3],0,1,0),t.setRenderTarget(null),t.render(this.post.s,this.flat)}};var Dd=7,jt=()=>(Dd=Dd*16807%2147483647)/2147483647,Sn=s=>new Float32Array(Math.floor(s*22050)),ms=(s,t,e,n,i)=>{let r=Math.floor(t*22050),o=Math.min(s.length-r,Math.floor(n*6*22050));for(let a=0;a<o;a++)s[r+a]+=i*Math.exp(-a/22050/n)*Math.sin(2*Math.PI*e*a/22050)},zi=(s,t,e,n,i)=>{let r=Math.floor(t*22050),o=Math.min(s.length-r,Math.floor(e*22050)),a=0;for(let c=0;c<o;c++)a+=(jt()*2-1-a)*i,s[r+c]+=a*n*(1-c/o)**2},ao=(s,t,e)=>{let n=0,i=0,r=0,o=0,a=new Float32Array(s.length);for(let c=0;c<s.length;c++){let l=2*Math.PI*(typeof t=="function"?t(c/22050):t)/22050,h=Math.sin(l)/(2*e),u=1+h,f=(h*s[c]-h*i+2*Math.cos(l)*r-(1-h)*o)/u;i=n,n=s[c],o=r,r=f,a[c]=f}return a},co=(s,t,e)=>{for(let n=0;n<s.length;n++)s[n]+=(t[n]||0)*e;return s},lo=(s,t,e)=>{let n=s.length;for(let i=0;i<n;i++)s[i]*=Math.min(1,i/22050/t)*Math.min(1,(n-i)/22050/e);return s},Jn=(s,t)=>{let e=0;for(let n of s)e=Math.max(e,Math.abs(n));for(let n=0;n<s.length;n++)s[n]*=t/(e||1);return s},Nc=(s,t)=>{for(let e=0;e<s.length;e++)s[e]=Math.tanh(s[e]*t);return s},Nh=(s,t,e,n)=>{let i=Sn(s),r=.01;for(;r<s-.08;){let o=r/s,a=t+(e-t)*Math.sin(o*Math.PI*.8)**2,c=.4+.6*Math.sin(o*Math.PI);for(let[l,h,u]of[[310,1,.012],[735,.8,.008],[1240,.55,.006],[2150,.3,.004]])ms(i,r,l*n*(1+(jt()-.5)*.05+o*.12),u,h*c*(.6+jt()*.5));r+=1/a*(.75+jt()*.5)}return Jn(lo(i,.02,.12),.9)},Fh=s=>{let t=Sn(.34);for(let e=0;e<s;e++){let n=.005+jt()*.2*(e/s+.2),i=.5+jt()*.5;zi(t,n,.006,i*1.6,.9),ms(t,n,900+jt()*1500,.006,i),ms(t,n,420+jt()*200,.012,i*.7)}return Jn(t,.95)},zh=(s,t)=>{let e=Sn(t),n=0;for(let i=0;i<e.length;i++){let r=i/22050;n+=s*(.42+.58*Math.exp(-r*9))/22050,e[i]=Math.sin(2*Math.PI*n)*Math.exp(-r*5.2)*1.2}zi(e,0,.06,1.1,.35),zi(e,.02,.3,.5,.08);for(let i=0;i<9;i++)zi(e,.08+jt()*.4,.02,.14*jt()+.04,.7);return Jn(Nc(e,1.5),.98)},Ud=(s,t,e,n,i)=>{let r=Sn(s),o=0;for(let c=0;c<r.length;c++){let l=c/22050,h=1+n*(jt()-.5)+.05*Math.sin(l*31);o+=t(l)*h/22050,r[c]=(o%1*2-1)*(o%2<1?1:.45)+(jt()*2-1)*i}let a=Sn(s);for(let[c,l,h]of e)co(a,ao(r,c,l),h);return a},i_=()=>{let s=Ud(2,t=>46-t*6+Math.sin(t*5)*4,[[t=>260+120*Math.sin(t*2.4),4,1.4],[t=>760+260*Math.sin(t*1.7+1),6,.8],[2300,5,.25]],.5,.35);for(let t=0;t<s.length;t++)s[t]*=.6+.4*Math.sin(2*Math.PI*23*t/22050);return Jn(Nc(lo(s,.25,.6),3),.9)},s_=()=>{let s=Sn(1.5);for(let[e,n]of[[1,0],[1.063,.02],[1.51,.05],[.497,0]]){let i=0;for(let r=Math.floor(n*22050);r<s.length;r++){let o=r/22050,a=(420+900*Math.min(1,o*3.2)-380*Math.max(0,o-.5))*e*(1+.035*Math.sin(2*Math.PI*17*o)+.02*(jt()-.5));i+=a/22050,s[r]+=(i%1*2-1)*.3}}let t=Sn(1.5);for(let e=0;e<t.length;e++)t[e]=jt()*2-1;co(s,ao(t,e=>1400+1800*Math.min(1,e*2),1.6),1.5);for(let e=0;e<s.length;e++)s[e]*=.72+.28*Math.sign(Math.sin(2*Math.PI*41*e/22050));return Jn(lo(Nc(ao(s,1500,.5),2.4),.012,.6),.95)},r_=()=>{let s=Sn(2.2),t=Sn(2.2);for(let n=0;n<t.length;n++){let i=n/22050;t[n]=(jt()*2-1)*(i<1?Math.sin(i*Math.PI)**1.5:.8*Math.sin((i-1)/1.2*Math.PI)**1.3)}co(s,ao(t,n=>n<1?500+700*n:900-520*(n-1),3),1.6),co(s,ao(t,1700,9),.8);let e=1.05;for(;e<2;)ms(s,e,140+jt()*60,.01,.16),e+=.02+jt()*.03;return Jn(s,.8)},o_=()=>{let s=Sn(1.6);for(let t=0;t<34;t++){let e=Math.floor(jt()*1.35*22050),n=90+jt()*260,i=Math.floor((.03+jt()*.08)*22050),r=0;for(let o=0;o<i&&e+o<s.length;o++)r+=n*(1+2.2*(o/i)**2)/22050,s[e+o]+=Math.sin(2*Math.PI*r)*Math.sin(o/i*Math.PI)*(.4+jt()*.1)}return Jn(lo(s,.03,.3),.85)},a_=()=>{let s=Sn(3),t=[[720,1150],[420,1900],[310,2200],[500,900],[330,760]];for(let e=0;e<6;e++){let n=82+e*17,i=jt()*9,r=[];for(let c=0;c<26;c++)r.push(t[Math.floor(jt()*5)]);let o=c=>r[Math.floor(c*6.5+i)%26],a=Ud(3,c=>n*(1+.08*Math.sin(c*2.6+i)),[[c=>o(c)[0],7,1],[c=>o(c)[1],9,.7]],.12,.5);for(let c=0;c<a.length;c++){let l=c/22050;a[c]*=Math.max(0,Math.sin(Math.PI*((l*6.5+i)%1)))**.6*(Math.sin(l*1.7+e)>-.5?1:.1)}co(s,a,1)}return Jn(lo(s,.3,.5),.85)},c_=()=>{let s=zh(80,1.3);zi(s,0,.35,1.6,.5);for(let t=0;t<26;t++){let e=.05+jt()**1.6*1;zi(s,e,.02+jt()*.03,.5*(1-e),.3+jt()*.5),jt()<.4&&ms(s,e,300+jt()*900,.015,.25)}return Jn(Nc(s,1.6),.98)},l_=()=>{let s=Sn(.8);zi(s,0,.03,1.6,.95),zi(s,.005,.1,.7,.7);for(let t=0;t<16;t++)ms(s,.02+jt()**1.5*.55,2600+jt()*5200,.02+jt()*.03,.16*jt()+.05);return ms(s,0,100,.06,.5),Jn(s,.8)},Bh={creak:()=>[Nh(1.1,22,60,1),Nh(.8,40,95,1.25),Nh(1.5,14,38,.72)],crack:()=>[Fh(3),Fh(5),Fh(7)],stomp:()=>[zh(74,.8),zh(62,.9)],growl:()=>[i_()],shriek:()=>[s_()],breath:()=>[r_()],gurgle:()=>[o_()],mutter:()=>[a_()],breach:()=>[c_()],pop:()=>[l_()]},Nd=22050;var Fc=class{constructor(){this.on=!0;try{this.on=localStorage.getItem("corner-mute")!=="1"}catch{}this.last={},this.ear={x:0,y:0,z:0,yaw:0},this.muf=1}wake(){if(this.ac){this.ac.resume?.();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ac=new t;this.master=e.createGain(),this.master.gain.value=this.on?.55:0;let n=e.createDynamicsCompressor();n.threshold.value=-10,n.ratio.value=9,n.attack.value=.002,this.master.connect(n).connect(e.destination),this.lp=e.createBiquadFilter(),this.lp.type="lowpass",this.lp.frequency.value=18e3,this.lp.connect(this.master),this.bus=e.createGain(),this.bus.connect(this.lp);let i=e.sampleRate*3.4,r=e.createBuffer(2,i,e.sampleRate);for(let l=0;l<2;l++){let h=r.getChannelData(l);for(let u=0;u<i;u++)h[u]=(Math.random()*2-1)*Math.pow(1-u/i,3.6)*Math.min(1,u/900)}this.rev=e.createConvolver(),this.rev.buffer=r,this.wet=e.createGain(),this.wet.gain.value=.5,this.bus.connect(this.rev).connect(this.wet).connect(this.lp),this.buf=e.createBuffer(1,e.sampleRate*2,e.sampleRate);let o=this.buf.getChannelData(0);for(let l=0;l<o.length;l++)o[l]=Math.random()*2-1;let a=(l,h,u,f,d)=>{let g=e.createGain(),x=e.createBiquadFilter();return g.gain.value=0,x.type=u,x.frequency.value=f,x.Q.value=d,h.forEach(m=>{let p=e.createOscillator();p.type=l,p.frequency.value=m,p.connect(x),p.start()}),x.connect(g).connect(this.lp),{g,k:x}};this.hum=a("sawtooth",[100,200.6],"bandpass",420,3),this.dark=a("sawtooth",[41,43.4,61.7],"lowpass",170,1),this.low=a("triangle",[55,82.4,110.3],"lowpass",260,1);let c=e.createBufferSource();c.buffer=this.buf,c.loop=!0,this.air={g:e.createGain(),k:e.createBiquadFilter()},this.air.k.type="bandpass",this.air.k.frequency.value=500,this.air.k.Q.value=.4,this.air.g.gain.value=0,this.clips={},Object.keys(Bh).forEach((l,h)=>setTimeout(()=>{this.clips[l]=Bh[l]().map(u=>{let f=e.createBuffer(1,u.length,Nd);return f.getChannelData(0).set(u),f})},60+h*70)),c.connect(this.air.k).connect(this.air.g).connect(this.lp),c.start()}hush(t){this.ac&&(t?this.ac.suspend():this.ac.resume())?.catch?.(()=>{})}toggle(){this.on=!this.on;try{localStorage.setItem("corner-mute",this.on?"":"1")}catch{}return this.on&&this.wake(),this.master&&this.master.gain.setTargetAtTime(this.on?.55:0,this.ac.currentTime,.05),this.on}set(t,e,n=.4){let i=this[t];i&&Math.abs((this.last[t]??-1)-e)>.001&&(this.last[t]=e,i.g.gain.setTargetAtTime(e,this.ac.currentTime,n))}under(t){this.ac&&this.last.under!==t&&(this.last.under=t,this.lp.frequency.setTargetAtTime(t?480:18e3,this.ac.currentTime,.08))}out(t){if(!t||!this.ac.createStereoPanner)return this.bus;let e=this.ac.createStereoPanner();return e.pan.value=Math.max(-1,Math.min(1,t)),e.connect(this.bus),e}tone(t,e,n,i="square",r=.1,o=0,a=0){if(!this.ac||!this.on||r<.002)return;let c=this.ac,l=c.createOscillator(),h=c.createGain(),u=c.currentTime+e;l.type=i,l.frequency.setValueAtTime(t,u),a&&l.frequency.exponentialRampToValueAtTime(a,u+n),h.gain.setValueAtTime(r,u),h.gain.exponentialRampToValueAtTime(8e-4,u+n),l.connect(h).connect(this.out(o)),l.start(u),l.stop(u+n)}noise(t,e,n,i,r=i,o=0,a=.004,c=.9){if(!this.ac||!this.on||n<.002)return;let l=this.ac,h=l.createBufferSource(),u=l.createBiquadFilter(),f=l.createGain(),d=l.currentTime+t;h.buffer=this.buf,h.loop=!0,u.type="bandpass",u.Q.value=c,u.frequency.setValueAtTime(i,d),u.frequency.exponentialRampToValueAtTime(r,d+e),f.gain.setValueAtTime(1e-4,d),f.gain.exponentialRampToValueAtTime(n,d+a),f.gain.exponentialRampToValueAtTime(1e-4,d+e),h.connect(u).connect(f).connect(this.out(o)),h.start(d,Math.random()),h.stop(d+e)}at(t,e,n=1,i){let r=Math.hypot(e.x-this.ear.x,(e.y-this.ear.y)*1.5,e.z-this.ear.z);if(r>60)return;let o=Math.atan2(e.x-this.ear.x,e.z-this.ear.z)-this.ear.yaw,a=n/(1+r*.28+r*r*.012);this.play(t,a,-Math.sin(o)*Math.min(1,r/2)*.85,i)}clip(t,e,n=1,i=1){let r=this.clips?.[t];if(!r||!this.on)return;let o=e?Math.hypot(e.x-this.ear.x,(e.y-this.ear.y)*1.3,e.z-this.ear.z):0;if(o>60)return;let a=n/(1+o*.13+o*o*.006);if(this.live=this.live||0,a<.015||this.live>22)return;let c=this.ac,l=c.createBufferSource(),h=c.createGain(),u=e?Math.atan2(e.x-this.ear.x,e.z-this.ear.z)-this.ear.yaw:0;l.buffer=r[Math.floor(Math.random()*r.length)],l.playbackRate.value=i,h.gain.value=a;let f=h;if(o>7){let d=c.createBiquadFilter();d.type="lowpass",d.frequency.value=Math.max(500,9e3-o*240),h.connect(d),f=d}l.connect(h),f.connect(this.out(e?-Math.sin(u)*Math.min(1,o/2)*.85:0)),this.live++,l.onended=()=>{this.live--},l.start()}play(t,e=1,n=0,i){if(!this.ac||!this.on)return;let r=this.tone.bind(this),o=this.noise.bind(this),a=Math.random;({step:()=>{let l={soft:[420,200,.05],hard:[1500,700,.06],wood:[700,300,.08],metal:[2200,1200,.06]}[i]||[420,200,.05];r(66+a()*16,0,.08,"triangle",.13*e),o(0,.06,l[2]*e,l[0],l[1]),i==="metal"&&r(520+a()*90,0,.07,"triangle",.02*e)},foot:()=>{if(i==="stool")for(let l=0;l<2;l++)r(900+a()*500,l*.06,.03,"square",.09*e,n,300),o(l*.06,.03,.25*e,2400,1500,n);else if(i==="dust")r(700+a()*300,0,.03,"sine",.05*e,n,500);else{let l=i==="boss"?1.9:i==="listener"?1.3:1;r((62+a()*8)/Math.sqrt(l),0,.3,"sine",e*1.3*l,n,27),r(118,0,.07,"triangle",e*.6,n,45),o(.01,.16,e*.7,240,90,n),i==="boss"&&o(.02,.25,e*.25,5200,3600,n,.01,6)}},dig:()=>{let l={soft:[700,300],hard:[1900,800],wood:[900,350],metal:[2600,1500]}[i]||[800,300];r(130+a()*40,0,.07,"triangle",.22*e,n,60),o(0,.07,.32*e,l[0]*(.85+a()*.3),l[1],n),i==="metal"&&r(780+a()*200,0,.16,"triangle",.06*e,n)},crush:()=>{let l={soft:900,hard:1500,wood:1100,metal:2100}[i]||900;o(0,.22,.55*e,l,180,n),r(110,0,.2,"triangle",.35*e,n,38);for(let h=0;h<4;h++)o(.06+h*.05*a(),.04,.16*e,1800+a()*1800,900,n)},place:()=>{r(170,0,.08,"triangle",.3*e,n,80),o(0,.05,.22*e,i==="metal"?2400:1e3,400,n)},pick:()=>{r(520,0,.06,"triangle",.09*e),r(780,.05,.08,"triangle",.08*e)},craft:()=>{[392,523,659].forEach((l,h)=>r(l,h*.06,.14,"triangle",.12)),o(0,.1,.2,1500,500)},ui:()=>r(420,0,.04,"triangle",.09),no:()=>{r(170,0,.1,"square",.05),r(130,.09,.14,"square",.05)},click:()=>{o(0,.03,.3,3400,2e3),r(1400,0,.02,"square",.05)},swing:()=>o(0,.16,.16,500,1500,0,.05),hit:()=>{r(140,0,.16,"square",.3*e,n,50),o(0,.12,.6*e,900,200,n)},hurt:()=>{o(0,.12,.5,1300,300),r(190,0,.2,"sawtooth",.16,0,70)},bite:()=>{o(0,.22,.5*e,700,1900,n,.05),r(i==="boss"?60:160,.1,.3,"sawtooth",.22*e,n,50)},spot:()=>{if(i==="stool"){for(let l=0;l<5;l++)o(l*.045,.03,.5*e,2600,1300,n);r(300,0,.3,"sawtooth",.1*e,n,700)}else i==="boss"?([55,58,82].forEach(l=>r(l,0,2.2,"sawtooth",.28*e,n,l*.7)),o(0,1.6,.3*e,6e3,5e3,n,.3,5)):i==="swimmer"?([523,554,659].forEach((l,h)=>r(l,h*.11,.9,"sine",.12*e,n,l*.92)),o(0,.9,.2*e,900,2600,n,.3)):i==="listener"?([146,155,220].forEach(l=>r(l,0,1.3,"sawtooth",.16*e,n,l*1.4)),o(0,1,.2*e,500,1500,n,.3,3)):([98,104,147,155].forEach(l=>r(l,0,1.5,"sawtooth",.16*e,n,l*.7)),o(0,1.1,.3*e,300,2400,n,.7))},lose:()=>{for(let l=0;l<6;l++)o(l*.13+a()*.05,.11,.2*e,1800+a()*2600,1200+a()*1800,n,.03,4)},death:()=>{o(0,.7,.5*e,1700,160,n),r(i==="stool"?420:220,0,.8,"sawtooth",.18*e,n,45)},peel:()=>o(0,.3,.5*e,3200,1500,n,.08,2),zap:()=>{for(let l=0;l<4;l++)o(l*.05,.04,.5*e,4200,2400,n,.002,2),r(100,l*.05,.04,"square",.15*e,n)},squeak:()=>{r(1500,0,.09,"sine",.16*e,n,2300),r(2100,.1,.1,"sine",.14*e,n,1600)},alarm:()=>{for(let l=0;l<4;l++)r(2300,l*.11,.07,"sine",.22*e,n,2900)},staple:()=>{o(0,.05,.6*e,2600,900,n),r(420,0,.05,"square",.2*e,n,120)},empty:()=>r(900,0,.03,"square",.06),door:()=>{r(150,0,.5,"sawtooth",.05*e,n,230),o(.32,.08,.4*e,500,200,n)},bash:()=>{r(80,0,.3,"sine",.8*e,n,30),o(0,.16,.7*e,700,150,n),r(210,0,.08,"square",.16*e,n,80)},eat:()=>{for(let l=0;l<3;l++)o(l*.13,.07,.3,1400,600);r(330,.4,.2,"triangle",.08,0,440)},token:()=>{r(1320,0,.12,"triangle",.13),r(1760,.07,.3,"triangle",.12)},vend:()=>{r(100,0,.5,"sawtooth",.08,0,130),o(.45,.16,.6,500,160),r(90,.45,.2,"triangle",.4,0,45)},photo:()=>{o(0,.04,.5,4e3,2500),o(.09,.07,.4,2600,1200),r(1900,.2,.5,"sine",.03,0,3800)},splash:()=>{o(0,.5,.5*e,900,2600,n,.01),o(.1,.7,.25*e,2200,500,n,.05)},bub:()=>r(260+a()*200,0,.12,"sine",.1,0,640),siren:()=>{for(let l=0;l<3;l++)r(392,l*1.1,.55,"sawtooth",.07*e,0,523),r(523,l*1.1+.55,.5,"sawtooth",.07*e,0,392)},off:()=>{r(120,0,.5,"square",.12,0,32),o(0,.08,.5,1800),r(60,.1,2.2,"sine",.5,0,26)},lamps:()=>{for(let l=0;l<5;l++)o(l*.16+a()*.08,.03,.3,5e3,3e3),r(100,l*.16,.1,"square",.05)},gong:()=>[131,196,262,330].forEach((l,h)=>r(l,h*.05,1.8,"triangle",.16)),good:()=>[392,494,587,784].forEach((l,h)=>r(l,h*.1,.35,"triangle",.14)),sting:()=>{[880,932,1244].forEach(l=>r(l,0,.6,"sawtooth",.1,0,l*.9)),o(0,.4,.22,3200,900)},thud:()=>{r(70,0,.4,"sine",.7*e,n,28),o(0,.2,.5*e,500,120,n)},knock:()=>{for(let l=0;l<3;l++)r(140,l*.42,.16,"square",.3*e,n,50),o(l*.42,.12,.5*e,900,200,n)},whisper:()=>{for(let l=0;l<7;l++)o(l*.13+a()*.05,.11,.12*e,1800+a()*2600,1200+a()*1800,n,.03,4)},heart:()=>{r(52,0,.14,"sine",.5*e,0,36),r(47,.17,.16,"sine",.4*e,0,32)},motor:()=>{r(74+a()*6,0,.16,"sawtooth",.13*e,n,62),o(0,.1,.12*e,300,160,n)},drill:()=>{r(210,0,.12,"sawtooth",.12*e,n,190),o(0,.12,.2*e,2200,1800,n,.01,3)},radio:()=>{let l=[523,494,440,392,440,494,523,392,349,392,440,330],h=Math.floor(performance.now()/330)%l.length;r(l[h],0,.3,"triangle",.2*e,n),r(l[h]/2,0,.3,"square",.04*e,n),o(0,.3,.04*e,3e3,2600,n)},lift:()=>{r(48,0,1.4,"sawtooth",.16*e,n,66),o(0,1.3,.1*e,260,380,n,.3)},ding:()=>{r(1046,0,1.2,"sine",.2*e,n),r(784,.3,1.5,"sine",.2*e,n)},portal:()=>{r(300,0,.5,"sine",.2,0,1200),r(450,.05,.5,"sine",.12,0,1700),o(0,.5,.15,600,3800,0,.2)},win:()=>[523,659,784,1047,784,1047,1319].forEach((l,h)=>r(l,h*.16,.7,"triangle",.16)),beep:()=>r(1240,0,.08,"square",.06*e,n),scream:()=>{[610,653,927,1310].forEach((l,h)=>r(l,0,.9,"sawtooth",.13,h%2?.4:-.4,l*.55)),o(0,.9,.6,2600,900,0,.003,.5),r(82,0,1,"sawtooth",.3,0,36)},cast:()=>{o(0,.3,.15,1200,3e3,0,.05)},sub:()=>{r(44,0,3.2,"sine",.7*e,0,29),r(47.5,.1,3,"triangle",.22*e,0,31),o(0,2.6,.12*e,180,420,0,1.4,2)},bell:()=>{for(let l=0;l<16;l++)r(1180,(i||0)*1+l*.045,.06,"sine",.22*e,n),r(1475,(i||0)*1+l*.045+.02,.05,"sine",.16*e,n)},knock1:()=>{r(210+a()*60,0,.06,"triangle",.5*e,n,110),o(0,.05,.4*e,1500,700,n)},huff:()=>{let l=i||0;o(0,.3-l*.08,.1*e,1500,2600,0,.1,1.2),o(.34-l*.1,.36-l*.08,.15*e,1500,620,0,.05,1.1),r(150,.36-l*.1,.22,"sawtooth",.01*e,0,92)},gasp:()=>{o(0,.55,.22*e,900,3200,0,.32,1.6),o(.62,.6,.2*e,1700,480,0,.04,1.1)},hush1:()=>{let l=a()<.5?-.95:.95;for(let h=0;h<9;h++){let u=h*.105+a()*.05;o(u,.09,.1*e,2200+a()*2600,1500+a()*2200,l,.02,3.5),a()<.5&&o(u+.03,.05,.07*e,6200,5e3,l,.01,5)}},rumble:()=>{r(46,0,.55,"sine",.9*e,n,24),r(31,0,.7,"sine",.7*e,n,21),o(.01,.22,.35*e,150,60,n,.006,.8),o(.05,.5,.06*e,3200,2200,n,.08,2)},drip:()=>{r(900+a()*500,0,.05,"sine",.14*e,n,2100),o(0,.03,.08*e,2600,1800,n)},swim:()=>{o(0,.5,.12*e,500,1300,0,.2)},drag:()=>{o(0,.22,.34*e,300+a()*160,190,n,.05,2.5),r(92+a()*30,0,.2,"sawtooth",.05*e,n,70)},latch:()=>{o(0,.03,.5*e,2600,1400,n),r(240,0,.06,"square",.12*e,n,90),o(.07,.04,.35*e,1800,800,n)},page:()=>o(0,.16,.16,2600,4200,0,.04,1)})[t]?.()}};var zc={nv:22183,nt:43782,bones:[["hips",-1,[0,1.88,-.78],[0,2.15,-.45]],["sp1",0,[0,2.15,-.45],[0,2.48,-.05]],["sp2",1,[0,2.48,-.05],[0,2.72,.38]],["chest",2,[0,2.72,.38],[0,2.8,.78]],["nk1",3,[0,2.8,.78],[0,2.78,1.1]],["nk2",4,[0,2.78,1.1],[0,2.66,1.4]],["nk3",5,[0,2.66,1.4],[0,2.5,1.66]],["head",6,[0,2.5,1.66],[0,2.46,1.9]],["jaw",7,[0,2.24,1.74],[0,1.72,1.98]],["a0L",3,[.46,2.78,.42],[.98,1.92,.12]],["a1L",9,[.98,1.92,.12],[1.16,1.08,.55]],["a2L",10,[1.16,1.08,.55],[1.1,.36,.86]],["a3L",11,[1.1,.36,.86],[1.1,.12,1.12]],["f00L",12,[.9943,.12,1.02],[.8576,.25,1.1177]],["f01L",13,[.8576,.25,1.1177],[.7502,.15,1.1945]],["f02L",14,[.7502,.15,1.1945],[.6591,.03,1.2597]],["f10L",12,[1.0591,.12,1.1],[.9772,.25,1.3472]],["f11L",16,[.9772,.25,1.3472],[.9128,.15,1.5414]],["f12L",17,[.9128,.15,1.5414],[.8582,.03,1.7062]],["f20L",12,[1.0896,.12,1.1],[1.0661,.25,1.3931]],["f21L",19,[1.0661,.25,1.3931],[1.0477,.15,1.6233]],["f22L",20,[1.0477,.15,1.6233],[1.032,.03,1.8187]],["f30L",12,[1.122,.12,1.1],[1.1689,.25,1.3732]],["f31L",22,[1.1689,.25,1.3732],[1.2057,.15,1.5879]],["f32L",23,[1.2057,.15,1.5879],[1.237,.03,1.77]],["f40L",12,[1.153,.12,1.1],[1.2455,.25,1.3071]],["f41L",25,[1.2455,.25,1.3071],[1.3182,.15,1.4698]],["f42L",26,[1.3182,.15,1.4698],[1.3798,.03,1.6079]],["l0L",0,[.3,1.8,-.82],[.52,1.1,-.3]],["l1L",28,[.52,1.1,-.3],[.5,.52,-.98]],["l2L",29,[.5,.52,-.98],[.5,.1,-.7]],["l3L",30,[.5,.1,-.7],[.5,.05,-.32]],["a0R",3,[-.46,2.78,.42],[-.98,1.92,.12]],["a1R",32,[-.98,1.92,.12],[-1.16,1.08,.55]],["a2R",33,[-1.16,1.08,.55],[-1.1,.36,.86]],["a3R",34,[-1.1,.36,.86],[-1.1,.12,1.12]],["f00R",35,[-.9943,.12,1.02],[-.8576,.25,1.1177]],["f01R",36,[-.8576,.25,1.1177],[-.7502,.15,1.1945]],["f02R",37,[-.7502,.15,1.1945],[-.6591,.03,1.2597]],["f10R",35,[-1.0591,.12,1.1],[-.9772,.25,1.3472]],["f11R",39,[-.9772,.25,1.3472],[-.9128,.15,1.5414]],["f12R",40,[-.9128,.15,1.5414],[-.8582,.03,1.7062]],["f20R",35,[-1.0896,.12,1.1],[-1.0661,.25,1.3931]],["f21R",42,[-1.0661,.25,1.3931],[-1.0477,.15,1.6233]],["f22R",43,[-1.0477,.15,1.6233],[-1.032,.03,1.8187]],["f30R",35,[-1.122,.12,1.1],[-1.1689,.25,1.3732]],["f31R",45,[-1.1689,.25,1.3732],[-1.2057,.15,1.5879]],["f32R",46,[-1.2057,.15,1.5879],[-1.237,.03,1.77]],["f40R",35,[-1.153,.12,1.1],[-1.2455,.25,1.3071]],["f41R",48,[-1.2455,.25,1.3071],[-1.3182,.15,1.4698]],["f42R",49,[-1.3182,.15,1.4698],[-1.3798,.03,1.6079]],["l0R",0,[-.3,1.8,-.82],[-.52,1.1,-.3]],["l1R",51,[-.52,1.1,-.3],[-.5,.52,-.98]],["l2R",52,[-.5,.52,-.98],[-.5,.1,-.7]],["l3R",53,[-.5,.1,-.7],[-.5,.05,-.32]],["t0",1,[.1,2.66,-.3],[.42,3.28,-.62]],["t1",55,[.42,3.28,-.62],[.62,3.66,.12]],["t2",56,[.62,3.66,.12],[.5,3.4,.92]],["t3",57,[.5,3.4,.92],[.46,3.24,1.16]],["f00T",58,[.3811,3.24,1.16],[.2726,3.2568,1.3043]],["f01T",59,[.2726,3.2568,1.3043],[.1874,3.1591,1.3345]],["f02T",60,[.1874,3.1591,1.3345],[.1151,3.021,1.3187]],["f10T",58,[.4275,3.24,1.16],[.353,3.1756,1.4126]],["f11T",62,[.353,3.1756,1.4126],[.2945,3.0141,1.5279]],["f12T",63,[.2945,3.0141,1.5279],[.2449,2.8218,1.5843]],["f20T",58,[.4545,3.24,1.16],[.4402,3.1489,1.4482]],["f21T",65,[.4402,3.1489,1.4482],[.429,2.9664,1.5915]],["f22T",66,[.429,2.9664,1.5915],[.4195,2.7563,1.6716]],["f30T",58,[.4819,3.24,1.16],[.5353,3.1619,1.4308]],["f31T",68,[.5353,3.1619,1.4308],[.5772,2.9897,1.5603]],["f32T",69,[.5772,2.9897,1.5603],[.6128,2.7884,1.6288]],["f40T",58,[.5078,3.24,1.16],[.6028,3.202,1.3773]],["f41T",71,[.6028,3.202,1.3773],[.6775,3.0613,1.4649]],["f42T",72,[.6775,3.0613,1.4649],[.7408,2.8866,1.4978]],["s0a",2,[.3,2.34,.42],[.4,1.98,.46]],["s0b",74,[.4,1.98,.46],[.41,1.64,.56]],["s1a",2,[-.34,2.3,.3],[-.46,1.94,.34]],["s1b",76,[-.46,1.94,.34],[-.472,1.6,.44]],["s2a",1,[.33,2.1,-.1],[.49,1.74,-.06]],["s2b",78,[.49,1.74,-.06],[.506,1.4,.04]],["s3a",1,[-.28,1.98,-.26],[-.38,1.62,-.22]],["s3b",80,[-.38,1.62,-.22],[-.39,1.28,-.12]],["s4a",2,[.02,2.1,.05],[.02,1.74,.09]],["s4b",82,[.02,1.74,.09],[.02,1.4,.19]],["s5a",0,[-.08,1.8,-.58],[-.03,1.44,-.54]],["s5b",84,[-.03,1.44,-.54],[-.025,1.1,-.44]]]};var rt=(s=0,t=0,e=0)=>new L(s,t,e),Fn=()=>new Ln,po=()=>new kt,yi=zc.bones,Oh=yi.length,pn=Object.fromEntries(yi.map((s,t)=>[s[0],t])),wn=yi.map(s=>rt(...s[2])),uo=yi.map(s=>rt(...s[3])),ye=rt(),Ze=rt(),mi=rt(),hT=rt(),Oi=rt(),Kn=rt(),fo=rt(),Ut=rt(),gi=rt(),ho=rt(),kh=rt(),en=rt(),pr=rt(),Fd=rt(0,1,0),gr=po(),gs=po(),zd=Fn(),Bd=Fn(),u_=new _n,Bc=(s,t,e,n)=>(Kn.copy(s).normalize(),Oi.crossVectors(Kn,t),Oi.lengthSq()<1e-6&&Oi.set(1,0,0).cross(Kn),Oi.normalize(),fo.crossVectors(Oi,Kn),n.makeBasis(Oi,Kn,fo).setPosition(e)),Bi=(s,t,e)=>(Kn.copy(t).normalize(),fo.copy(s).addScaledVector(Kn,-s.dot(Kn)).normalize(),Oi.crossVectors(Kn,fo),e.setFromRotationMatrix(gr.makeBasis(Oi,Kn,fo))),xi=(s,t,e)=>Math.max(t,Math.min(e,s)),Vh=s=>(s=xi(s,0,1),s*s*(3-2*s)),mr=s=>Math.atan2(Math.sin(s),Math.cos(s)),Hh=[],mo=(s,t,e,n,i,r,o,a,c)=>{let l=t.map(p=>pn[p+n]),h=wn[l[0]],u=uo[l[2]],f=Bc(ye.subVectors(u,h),i,h,po()),d=f.clone().invert(),g=h.distanceTo(u),x=[wn[l[1]],wn[l[2]]].map(p=>p.clone().applyMatrix4(d)),m=l.map(p=>wn[p].distanceTo(uo[p]));Hh.push({name:s,s:l,end:pn[e+n],up:yi[l[0]][1],H0:h,wr:wn[pn[e+n]],pole:i,contact:r,q0:Bi(o,a,Fn()).invert(),J:x,D0:g,len:m,all:m.reduce((p,y)=>p+y),inv:l.map(p=>Bc(ye.subVectors(uo[p],wn[p]),i,wn[p],po()).invert()),fg:c.arm?[0,1,2,3,4].map(p=>{let y=[0,1,2].map(_=>pn[`f${p}${_}${n}`]),v=rt().subVectors(uo[y[2]],wn[y[0]]);return{i:y,ax:rt().crossVectors(v,a.clone().normalize()).normalize()}}):null,...c})};mo("aL",["a0","a1","a2"],"a3","L",rt(1,0,-.35).normalize(),rt(1.1,0,1.1),rt(0,0,1),rt(0,-1,0),{side:1,g:0,arm:1});mo("aR",["a0","a1","a2"],"a3","R",rt(-1,0,-.35).normalize(),rt(-1.1,0,1.1),rt(0,0,1),rt(0,-1,0),{side:-1,g:1,arm:1});mo("lL",["l0","l1","l2"],"l3","L",rt(0,0,1),rt(.5,0,-.5),rt(0,0,1),rt(0,-1,0),{side:1,g:1});mo("lR",["l0","l1","l2"],"l3","R",rt(0,0,1),rt(-.5,0,-.5),rt(0,0,1),rt(0,-1,0),{side:-1,g:0});mo("T",["t0","t1","t2"],"t3","",rt(.3,1,-.2).normalize(),rt(.46,3.12,1.12),rt(0,-.55,.83),rt(0,-.83,-.55),{side:1,g:2,top:1});var f_=[0,1,2,3,4].map(s=>[0,1,2].map(t=>pn[`f${s}${t}T`]));Hh[4].fg=f_.map(s=>({i:s,ax:rt().crossVectors(rt().subVectors(uo[s[2]],wn[s[0]]),rt(0,-.83,-.55)).normalize()}));var d_=[0,1,2,3,4,5].map(s=>[pn[`s${s}a`],pn[`s${s}b`]]),Od=async()=>{let s=await fetch("img/beast.bin"+ro);if(!s.ok)throw new Error("beast");let t=await s.arrayBuffer(),e=zc.nv,n=new Be;return n.setAttribute("position",new Gt(new Float32Array(t,0,e*3),3)),n.setAttribute("normal",new Gt(new Int8Array(t,e*12,e*4),4,!0)),n.setAttribute("col",new Gt(new Uint8Array(t,e*16,e*4),4,!0)),n.setAttribute("bi",new Gt(new Uint8Array(t,e*20,e*4),4)),n.setAttribute("bw",new Gt(new Uint8Array(t,e*24,e*4),4,!0)),n.setIndex(new Gt(new Uint32Array(t,e*28,zc.nt*3),1)),n},Oc=class{constructor(t,e){this.G=t,this.R=t.R,this.u=new Float32Array(Oh*12),this.tex=new Ur(this.u,Oh*3,1,tn,vn),this.mat=t.R.beastMat(this.tex),this.mesh=new be(e,this.mat),this.sh=new be(e,t.R.beastDepth(this.tex));for(let[n,i]of[[this.mesh,1],[this.sh,2]])n.frustumCulled=!1,n.matrixAutoUpdate=!1,n.layers.set(i),t.R.scene.add(n);this.W=yi.map(()=>po()),this.L=Hh.map(n=>({l:n,p:rt(),q:Fn(),from:rt(),to:rt(),q0:Fn(),qt:Fn(),t:1,hold:0,n:rt(0,1,0),fresh:1,curl:[0,0,0,0,0],ct:[0,0,0,0,0],mode:"walk",tip:rt(),w:0,J:[rt(),rt(),rt(),rt()],pole:rt()})),this.x=0,this.y=0,this.z=0,this.yaw=0,this.t=0,this.act="away",this.cool=1e9,this.vx=this.vz=this.vy=0,this.px=this.pz=0,this.turn=0,this.low=0,this.jaw=0,this.tilt=0,this.lean=0,this.look=1,this.tw=0,this.met=0,this.head=rt(0,-50,0),this.hd=rt(0,0,1),this.dark=[],this.show(0)}show(t){this.on=t,this.mesh.visible=this.sh.visible=!!t,t||(this.R.g.uKW.value=this.kw=0)}put(t,e,n,i){Object.assign(this,{x:t,y:e,z:n,yaw:i,px:t,pz:n,vx:0,vz:0});for(let r of this.L)r.fresh=1,r.mode="walk",r.w=0,r.t=1,r.ct.fill(0),r.curl.fill(0);this.low=0,this.sw=null,this.show(1)}loc(t,e,n,i){let r=Math.sin(this.yaw),o=Math.cos(this.yaw);return i.set(this.x+t*o+n*r,this.y+e,this.z-t*r+n*o)}pose(t){let e=this.G,n=this.W,i=e.eye,r=this.t+=t,o=1/Math.max(t,.004),a=(this.x-this.px)*o,c=(this.z-this.pz)*o,l=Math.min(1,t*7);this.vx+=(a-this.vx)*l,this.vz+=(c-this.vz)*l,this.px=this.x,this.pz=this.z;let h=this.sp=Math.hypot(this.vx,this.vz),u=e.world,f=u.roof(this.x,this.y+1.3,this.z,3.2)+1.3,d=this.forceLow??xi((3.75-f)/1.1,0,1.15);this.low+=(d-this.low)*Math.min(1,t*4),Math.random()<t*(this.act==="hunt"?.9:.35)&&(this.tw=.22,this.d<16&&Math.random()<.6&&e.snd.clip("crack",this.head,.5,.7+Math.random()*.3)),this.tw=Math.max(0,this.tw-t),this.gait(t,h);let g=0,x=0;for(let N of this.L)if(!N.l.top&&N.t<1&&N.mode==="walk"){let O=Math.sin(N.t*Math.PI);g+=O,x+=O*N.l.side}this.sag=(this.sag||0)+(g-(this.sag||0))*Math.min(1,t*9),this.roll=(this.roll||0)+(x-(this.roll||0))*Math.min(1,t*7);let m=this.hunt=(this.hunt||0)+((this.act==="hunt"||this.act==="grab"?1:0)-(this.hunt||0))*Math.min(1,t*3),p=Math.sin(r*(1.5+m*2.4)),y=this.tw>0?Math.sin(r*58)*this.tw*3:0,v=-this.low*.78-this.sag*.055+p*.02-m*.06,_=xi(this.turn,-1.4,1.4),M=(N,O,k,Z)=>{let H=pn[N],et=yi[H][1];zd.setFromEuler(u_.set(O,k,Z,"YXZ")),gr.makeRotationFromQuaternion(zd),ye.copy(wn[H]),gs.makeTranslation(ye.x,ye.y,ye.z).multiply(gr).multiply(gr.makeTranslation(-ye.x,-ye.y,-ye.z)),et<0?n[H].makeRotationY(this.yaw).setPosition(this.x,this.y+v,this.z).multiply(gs):n[H].multiplyMatrices(n[et],gs)},T=this.lean;M("hips",this.low*.12,-_*.12,this.roll*.05),M("sp1",this.low*.1+p*.02,_*.1,-this.roll*.05+T*.12),M("sp2",this.low*.12,_*.14,-this.roll*.06+T*.16+y*.05),M("chest",-.05*m+p*.035,_*.12,-this.roll*.05+T*.18),ye.copy(wn[pn.head]).applyMatrix4(n[pn.chest]),Ze.subVectors(this.gaze||i,ye);let w=xi(mr(Math.atan2(Ze.x,Ze.z)-this.yaw),-1.75,1.75),R=xi(-Math.atan2(Ze.y,Math.hypot(Ze.x,Ze.z)),-.7,1.1);this.ly=(this.ly||0)+(w*this.look-(this.ly||0))*Math.min(1,t*(this.tw>0?14:3.4)),this.lp=(this.lp||0)+(R*this.look-(this.lp||0))*Math.min(1,t*4);let S=Math.sin(r*.63)*.22*(1-m),b=this.tilt,C=this.nod||0,P=this.ext||0;M("nk1",-this.low*.18+this.lp*.2-P*.35,this.ly*.3,b*.22+T*.15),M("nk2",-this.low*.1+this.lp*.25+Math.sin(r*1.1)*.03+P*.2,this.ly*.3,b*.26+S*.3),M("nk3",this.lp*.25+C*.3,this.ly*.22,b*.26+S*.4),M("head",this.lp*.3+C*.4-.1,this.ly*.22,b*.5+S+y*.5),this.jaw+=((this.jawTo??0)+m*(.12+.1*Math.sin(r*13))-this.jaw)*Math.min(1,t*9),M("jaw",this.jaw-.34+p*.03,y*.2,0),d_.forEach(([N,O],k)=>{let Z=1.3+k*.23,H=.1+Math.min(.5,h*.1)+m*.2,et=Math.sin(r*Z*(1+m*2)+k*1.9);M(yi[N][0],et*H-h*.07,Math.cos(r*Z*.7+k)*.2,Math.sin(r*Z*.8+k*2)*H*.8),M(yi[O][0],-.2+Math.sin(r*Z*1.7+k)*H*1.4,0,et*.2)}),this.head.copy(Ze.set(0,2.46,1.86)).applyMatrix4(n[pn.head]),this.hd.set(0,-.05,1).transformDirection(n[pn.head]);for(let N of this.L)this.reach(N,t,m);let U=this.u;for(let N=0;N<Oh;N++){let O=n[N].elements,k=N*12;for(let Z=0;Z<3;Z++)for(let H=0;H<4;H++)U[k+Z*4+H]=O[H*4+Z]}this.tex.needsUpdate=!0}plant(t,e,n,i,r){let o=this.G.world,a=this.y+1.05;ye.set(this.x,a,this.z),Ze.set(e-this.x,0,n-this.z);let c=Ze.length();Ze.divideScalar(c||1);let l=o.first(ye,Ze,c+.12);if(l&&t.l.arm){pr.copy(l.face.normal),pr.dot(Ze)>0&&pr.negate(),pr.y=0,pr.normalize(),r.copy(pr);let g=1+Math.random()*1.1;mi.copy(l.point).addScaledVector(Ze,-.3),mi.y=this.y+g;let x=o.first(mi,Ze,.8);return x?(i.copy(x.point),i.addScaledVector(r,.02),1):(i.copy(l.point),1)}let h=l?Math.max(.2,l.distance-.22)/c:1,u=this.x+(e-this.x)*h,f=this.z+(n-this.z)*h,d=o.ground(u,this.y+1.5,f,3.6);return r.set(0,1,0),i.set(u,d&&Math.abs(d.y-this.y)<1.7?d.y:this.y,f),0}aim(t,e,n,i){return en.set(Math.sin(this.yaw+t.l.side*(t.l.arm?.18:.1)),0,Math.cos(this.yaw+t.l.side*.15)),n&&(en.multiplyScalar(.7),en.y=.75),Bi(en,ye.copy(e).negate(),i).multiply(t.l.q0)}gait(t,e){let n={thr:.62+e*.13,dur:xi(.42-e*.045,.2,.42),lift:.34+e*.05},i=[0,0,0];for(let r of this.L)r.t<1&&i[r.l.g]++;for(let r of this.L){let o=r.l;if(o.top||r.mode!=="walk")continue;let a=o.contact,c=xi(e*.24,0,1);if(this.loc(a.x*(o.arm?1-this.low*.1:1),0,a.z+(o.arm?.1:-.05),Ut),e>.15&&(Ut.x+=this.vx/e*c,Ut.z+=this.vz/e*c),r.fresh){r.fresh=0;let f=this.plant(r,Ut.x,Ut.z,r.p,r.n);this.aim(r,r.n,f,r.q),r.t=1,r.hold=Math.random()*.2,r.to.copy(r.p);continue}if(r.t<1){r.t+=t/n.dur;let f=Math.min(1,r.t),d=Vh(f);r.p.lerpVectors(r.from,r.to,d).addScaledVector(ye.copy(r.n).lerp(Fd,.5),Math.sin(f*Math.PI)*n.lift*(o.arm?1.25:1)),r.q.slerpQuaternions(r.q0,r.qt,d),o.arm&&r.ct.fill(Math.sin(f*Math.PI)*.7),f>=1&&(r.p.copy(r.to),r.hold=.04,r.ct.fill(0),this.G.stomp(r.p,o.arm?1:.55,this));continue}r.hold-=t;let l=Math.hypot(r.p.x-Ut.x,r.p.z-Ut.z);if(!(l>n.thr*2||Math.abs(r.p.y-this.y)>2.6)&&(l<n.thr||r.hold>0||i[o.g^1]>0))continue;r.from.copy(r.p),r.q0.copy(r.q);let u=this.plant(r,Ut.x+(Math.random()-.5)*.16,Ut.z+(Math.random()-.5)*.16,r.to,r.n);this.aim(r,r.n,u,r.qt),r.t=0,i[o.g]++}}reach(t,e,n){let i=t.l,r=this.W;if(gi.copy(i.H0).applyMatrix4(r[i.up]),t.mode==="walk"&&i.top){let f=this.t,d=.46+Math.sin(f*.8)*.12-n*.2,g=3.12-this.low*.55+Math.sin(f*1.3)*.08-n*.3,x=1.05+Math.sin(f*.6)*.16+n*(.55+.2*Math.sin(f*5));Ut.set(d,g,x).applyMatrix4(r[pn.chest]),t.fresh&&(t.p.copy(Ut),t.fresh=0),t.p.lerp(Ut,Math.min(1,e*9)),en.set(Math.sin(this.yaw+this.ly*.4),-.4-n*.2,Math.cos(this.yaw+this.ly*.4)),Bi(en,ye.set(-en.x*.3,-1,-en.z*.3),Bd).multiply(i.q0),t.q.slerp(Bd,Math.min(1,e*6));for(let m=0;m<5;m++)t.ct[m]=.25+.25*Math.sin(f*(2+n*5)+m*.9)}t.goal&&(t.p.lerp(t.goal,Math.min(1,e*(t.rate||6))),t.gq&&t.q.slerp(t.gq,Math.min(1,e*(t.rate||6)))),Ze.subVectors(i.wr,i.contact).applyQuaternion(t.q),Ut.copy(t.p).add(Ze),kh.subVectors(Ut,gi);let o=kh.length(),a=i.all*.985;o>a&&(Ut.copy(gi).addScaledVector(kh,a/o),o=a),t.mode!=="walk"&&t.poleW?ho.copy(t.poleW):(ho.copy(i.pole).transformDirection(r[i.up]),i.arm&&(ho.y+=.15));let c=t.J,l=Bc(mi.subVectors(Ut,gi),ho,gi,gs),h=Math.min(3,Math.sqrt(Math.max(0,i.all*i.all-o*o)/Math.max(.05,i.all*i.all-i.D0*i.D0)));c[0].copy(gi),c[3].copy(Ut);for(let f=0;f<2;f++)c[f+1].set(i.J[f].x*.6,i.J[f].y*o/i.D0,i.J[f].z*h).applyMatrix4(l);for(let f=0;f<7;f++){c[3].copy(Ut);for(let d=2;d>=0;d--)mi.subVectors(c[d],c[d+1]).normalize(),c[d].copy(c[d+1]).addScaledVector(mi,i.len[d]);c[0].copy(gi);for(let d=1;d<=3;d++)mi.subVectors(c[d],c[d-1]).normalize(),c[d].copy(c[d-1]).addScaledVector(mi,i.len[d-1])}for(let f=0;f<3;f++)r[i.s[f]].multiplyMatrices(Bc(mi.subVectors(c[f+1],c[f]),ho,c[f],gs),i.inv[f]);let u=r[i.end];u.makeRotationFromQuaternion(t.q),ye.copy(i.wr).applyMatrix4(u),u.setPosition(c[3].x-ye.x,c[3].y-ye.y,c[3].z-ye.z),t.tip.copy(i.contact).applyMatrix4(u),i.fg&&i.fg.forEach((f,d)=>{t.curl[d]+=(t.ct[d]-t.curl[d])*Math.min(1,e*(t.crate||11));let g=t.curl[d],x=u;f.i.forEach((m,p)=>{let y=(p===0?.55:p===1?.95:.65)*g;gr.makeRotationAxis(f.ax,y);let v=wn[m];r[m].copy(x).multiply(gs.makeTranslation(v.x,v.y,v.z)).multiply(gr).multiply(gs.makeTranslation(-v.x,-v.y,-v.z)),x=r[m]})})}corner(t,e,n=5,i=16){let r=this.G.world,o=r.nav,a=[],c=o.n,l=2,h=[],u=e.x,f=e.z,d=this.G.p.y;for(let x=0;x<c;x++){if(o.w[x]<3||o.y[x]-d>1.6||d-o.y[x]>1.6)continue;let m=o.x[x]-t.x,p=o.z[x]-t.z,y=Math.hypot(m,p);y<n||y>i||(m*u+p*f)/y<.7||h.push(x)}for(let x=0;x<44&&h.length;x++){let m=Math.floor(Math.random()*h.length);a.push(h[m]),h[m]=h[h.length-1],h.pop()}let g=null;for(let x of a){if(Ut.set(o.x[x],o.y[x]+l,o.z[x]),r.los(t,Ut,0))continue;let m=new Set([x]),p=[x],y=-1;for(let _=0;_<9&&y<0;_++){let M=[];for(let T of p)for(let w=0;w<4;w++){let R=o.l[T*4+w];R<0||m.has(R)||o.w[R]<2||(m.add(R),M.push(R),y<0&&r.los(t,gi.set(o.x[R],o.y[R]+l,o.z[R]),0)&&(y=R))}p=M}if(y<0)continue;let v=this.edge(t,Ut.set(o.x[x],o.y[x]+l,o.z[x]).clone(),gi.set(o.x[y],o.y[y]+l,o.z[y]).clone(),o.y[x]);v&&(!g||v.score>g.score)&&(g=v,g.vis=y)}return g}edge(t,e,n,i){let r=this.G.world,o=rt(t.x,i+2,t.z),a=rt(),c=0,l=1,h=0,u=C=>{a.lerpVectors(e,n,C).sub(o),a.y=0;let P=a.length();a.divideScalar(P);let U=r.first(o,a,P-.1);return U?U.distance:0};if(h=u(0),!h||u(1))return this.why=1,null;for(let C=0;C<9;C++){let P=(c+l)/2,U=u(P);U?(c=P,h=U):l=P}u(c);let f=a.clone(),d=o.clone().addScaledVector(a,h),g=rt(-f.z,0,f.x);g.dot(Ut.subVectors(n,e))<0&&g.negate();for(let C of[.7,1.5,2.3]){a.copy(d).addScaledVector(g,-C).addScaledVector(f,.1).sub(o);let P=a.length();if(a.divideScalar(P),!r.first(o,a,P+1.2))return this.why=2,null}let x=d.clone().addScaledVector(g,.45).addScaledVector(f,.9),m=r.first(x,a.copy(g).negate(),1.3),p=0;if(!m){if(p=1,x.copy(d).addScaledVector(g,.3).addScaledVector(f,1.1),r.first(x,a.copy(g).negate(),1.5))return this.why=3,null;if(x.addScaledVector(g,-1.5),m=r.first(x,a.copy(f).negate(),1.9),!m)return this.why=4,null}let y=m.face.normal.clone();if(y.y=0,y.dot(p?f:g)<0&&y.negate(),y.lengthSq()<.7)return this.why=5,null;y.normalize();let v=rt(-y.z,0,y.x);(p?v.dot(g)<0:v.dot(f)>0)&&v.negate();let _=m.point.clone().addScaledVector(y,.14),M=0;for(;M<1.9&&(ye.copy(_).addScaledVector(v,M),!!r.first(ye,a.copy(y).negate(),.42));M+=.05);if(M>=1.9)return this.why=6,null;let T=_.clone().addScaledVector(v,M-.02).addScaledVector(y,-.14),w=r.nav,R=rt(T.x,i+2.05,T.z),S=[y.clone(),y.clone().add(v).normalize(),y.clone().addScaledVector(v,-1).normalize(),v.clone(),v.clone().negate()],b=[[0,2.7,.4],[.3,2.4,1.95],[-.3,2.4,1.95],[0,1.9,-.8],[1.1,.9,1.1],[-1.1,.9,1.1],[.4,3.4,0],[.55,.1,-.7],[-.55,.1,-.7],[.5,.1,-.2],[-.5,.1,-.2]];for(let C of[-1.5,-1.9,-2.3])for(let P of[1.1,1.5,1.9]){let U=T.clone().addScaledVector(v,C).addScaledVector(y,P),N=r.node(U.x,i,U.z,1,3);if(N<0||Math.hypot(w.x[N]-U.x,w.z[N]-U.z)>.75||Math.abs(w.y[N]-i)>.3)continue;let O=rt(w.x[N],w.y[N],w.z[N]);for(let k of S){let Z=(ft,Nt,Kt,ae)=>ae.set(O.x+k.z*ft+k.x*Kt,O.y+Nt,O.z-k.x*ft+k.z*Kt),H=Z(.46,2.78,.42,rt()).distanceTo(R),et=Z(-.46,2.78,.42,rt()).distanceTo(R);if(Math.min(H,et)>2.45||b.some(ft=>r.los(t,Z(ft[0],ft[1],ft[2],Ut),0)))continue;let lt=Math.hypot(T.x-t.x,T.z-t.z);return{ed:T,f:v,nA:y,stand:O,yaw:Math.atan2(k.x,k.z),side:H<et?0:1,y:i,open:g,view:f,turn:p,score:1-Math.abs(lt-7.5)*.1+r.roof(T.x+y.x,i+1,T.z+y.z)*.05+Math.random()*.3}}}return this.why=8,null}begin(t){this.co=t,this.put(t.stand.x,t.stand.y,t.stand.z,t.yaw),this.go("corner"),this.met++,this.look=0,this.jawTo=0,this.hA=this.L[t.side],this.hB=this.L[4];let e=Math.min(this.G.world.roof(t.ed.x+t.nA.x*.6,t.y+1,t.ed.z+t.nA.z*.6)+1,5);for(let[n,i,r]of[[this.hA,Math.min(2.05,e-1.2),0],[this.hB,Math.min(2.95,e-.45),.35]])n.mode="hold",en.copy(t.f),en.y=n.l.top?-.12:.16,n.gq=Bi(en,ye.copy(t.nA).negate(),Fn()).multiply(n.l.q0),n.base=t.ed.clone().setY(t.y+i).addScaledVector(t.nA,.045),n.p.copy(n.base).addScaledVector(t.f,-1.1).addScaledVector(t.nA,.2),n.q.copy(n.gq),n.goal=n.p.clone(),n.rate=5,n.poleW=t.nA.clone().multiplyScalar(.8).addScaledVector(Fd,n.l.top?.8:-.5),n.fold=0}cornerTick(t){let e=this.co,n=this.G,i=this.at,r=(p,y,v)=>{i>=y&&!(this.cue||={})[p]&&(this.cue[p]=1,v())},o=(p,y,v,_)=>{let M=Vh((i-y)/v);p.goal.copy(p.base).addScaledVector(e.f,-1.1+M*(1.1+_)).addScaledVector(e.nA,(1-M)*.2)},a=(p,y)=>{for(let v=0;v<5;v++){let _=y+[0,.16,.34,.58,.86][v],M=[1,2,3,4,0][v];i>_?(p.fold&1<<v||(p.fold|=1<<v,n.snd.clip("crack",p.p,.8,.9+Math.random()*.5)),p.ct[M]=1.28):p.ct[M]=-.12}},c=this.hA,l=this.hB,h=this.met===1?.5:0;r("a",.05,()=>n.snd.clip("creak",e.ed,.9,.7)),o(c,.5,1.1,-.1),a(c,1.5),r("b",2.7,()=>{n.snd.clip("breath",e.ed,1.2,.62)});let u=2.9+h;if(o(l,u,.8,-.06),a(l,u+.7),i>u+1.8&&i<u+2.6)for(let p=1;p<5;p++){let y=Math.sin((i-u-1.8)*7.8-p*.8);c.ct[p]=y>.3?.9:1.28,y>.3&&!((this.tp||=0)&1<<p)&&(this.tp|=1<<p,n.snd.clip("crack",c.p,.45,1.8))}let f=u+2.5,d=Vh((i-f)/2.1);if(i>f){r("c",f,()=>{n.snd.clip("creak",e.ed,1.2,.5),n.snd.play("sub",.9)}),this.look=1,this.tilt=(e.f.x*Math.cos(this.yaw)-e.f.z*Math.sin(this.yaw)>=0,1*d*.5*c.l.side),Ut.copy(e.ed).addScaledVector(e.f,e.turn?-.85:-1.05).addScaledVector(e.nA,e.turn?1.4:1.1),this.x=e.stand.x+(Ut.x-e.stand.x)*d,this.z=e.stand.z+(Ut.z-e.stand.z)*d;let p=Math.atan2(e.f.x,e.f.z),y=mr(p+mr(Math.atan2(n.eye.x-Ut.x,n.eye.z-Ut.z)-p)*.22-e.yaw),v=e.yaw+y/2,_=Math.sin(v)*e.nA.x+Math.cos(v)*e.nA.z;this.yaw=e.yaw+(Math.abs(y)>1.7&&_<-.1?y-Math.sign(y)*Math.PI*2:y)*d,this.ext=d*.5}let g=f+2.4;r("d",g,()=>{this.jawTo=.3,this.tw=.4,n.snd.clip("mutter",this.head,1,.8)});let x=Math.hypot(n.eye.x-this.x,n.eye.z-this.z),m=x<3.4+(i>f?1:0)&&i>1.4;if(this.hidT=n.lookAt(e.ed)?0:(this.hidT||0)+t,n.mode==="cover"){i>g+3.4&&this.away(1e9);return}if(m||i>g+1.5){for(let p of[c,l])this.free(p);this.ext=0,this.tilt=0,m||this.met===1||n.p.hide||Math.random()<.55+this.met*.05?this.charge():(this.go("retreat"),this.jawTo=0)}}free(t){if(t.mode="walk",t.goal=null,t.gq=null,t.poleW=null,t.ct.fill(0),!t.l.top){t.from.copy(t.p),t.q0.copy(t.q),this.loc(t.l.contact.x,0,t.l.contact.z,Ut);let e=this.plant(t,Ut.x,Ut.z,t.to,t.n);this.aim(t,t.n,e,t.qt),t.t=0}}charge(){this.go("hunt"),this.jawTo=.35,this.know=0,this.last=rt(this.G.p.x,this.G.p.y,this.G.p.z),this.G.snd.clip("shriek",this.head,1.5,.55),this.G.snd.clip("growl",this.head,1.5,.6),this.G.seen(),this.wait=this.d<5?1.05:.5}go(t){this.act=t,this.at=0,this.cue=null,this.tp=0,this.pt=null,this.gaze=null,this.look=1,this.forceLow=void 0,this.nod=0}away(t){this.go("away"),this.show(0),this.cool=t,this.y=-90,this.head.set(0,-90,0)}watch(){let t=this.G.world,e=t.nav,n=this.G.p,i=this.G.eye,r=this.G.fwd;for(let o=0;o<160;o++){let a=Math.floor(Math.random()*e.n),c=e.x[a]-n.x,l=e.z[a]-n.z,h=Math.hypot(c,l);if(e.w[a]<3||h<15||h>32||Math.abs(e.y[a]-n.y)>6||(c*r.x+l*r.z)/h>.35||!t.los(i,Ut.set(e.x[a],e.y[a]+2.5,e.z[a]),0)||!t.los(i,Ut.set(e.x[a],e.y[a]+1.2,e.z[a]),0))continue;this.put(e.x[a],e.y[a],e.z[a],Math.atan2(-c,-l)),this.go("watch"),this.stare=0,this.tries=0;let u=null,f=9;for(let d of dr){let g=Math.hypot(d.x-this.x,d.z-this.z);g<f&&d.y>this.y+1&&(f=g,u=d)}return u&&this.dark.length<6&&!this.dark.some(d=>d.l===u)&&(this.dark.push({l:u,t:26,w:.1}),this.G.snd.clip("pop",u,1.2,.8)),1}return 0}hiddenNode(t,e){let n=this.G.world,i=n.nav,r=this.G.p,o=this.G.eye;for(let a=0;a<220;a++){let c=Math.floor(Math.random()*i.n);if(i.w[c]<3)continue;let l=Math.hypot(i.x[c]-r.x,i.z[c]-r.z)+Math.abs(i.y[c]-r.y)*2;if(!(l<t||l>e)&&!(n.los(o,Ut.set(i.x[c],i.y[c]+1.4,i.z[c]),0)||n.los(o,Ut.set(i.x[c],i.y[c]+2.8,i.z[c]),0)))return c}return-1}exit(t){let e=this.G.world.nav,n=[t],i=new Map([[t,-1]]);for(let r=0;r<n.length&&r<3e3;r++){let o=n[r];if(e.w[o]){let a=[];for(let c=o;c>=0;c=i.get(c))a.push(c);return a}for(let a=0;a<4;a++){let c=e.l[o*4+a];c>=0&&!i.has(c)&&(i.set(c,o),n.push(c))}}return null}walk(t,e,n,i,r){let o=this.G.world,a=o.nav;if(this.rp=(this.rp||0)-t,!this.pt||this.rp<=0||Math.hypot(e-this.gx,i-this.gz)>1.5){this.rp=.8,this.gx=e,this.gz=i;let M=o.node(this.x,this.y,this.z,1,8),T=o.node(e,n,i,1,8);this.pt=o.path(M,T,1),this.pi=0}if(!this.pt)return-1;let c=this.pt;for(;this.pi<c.length-1&&Math.hypot(a.x[c[this.pi]]-this.x,a.z[c[this.pi]]-this.z)<(this.tight>0?.3:1.1);)this.pi++;if(Math.hypot(this.x-(this.sx??1e9),this.z-(this.sz??1e9))>.35)this.sx=this.x,this.sz=this.z,this.sl=0;else if((this.sl=(this.sl||0)+t)>.7){this.tight=2.5,this.sl=0,this.pi=0;let M=1e9;for(let T=0;T<Math.min(c.length,12);T++){let w=Math.hypot(a.x[c[T]]-this.x,a.z[c[T]]-this.z);w<M&&(M=w,this.pi=T)}}this.tight=Math.max(0,(this.tight||0)-t);let l=c[c.length-1],h=Math.hypot(a.x[l]-this.x,a.z[l]-this.z);if(this.pi>=c.length-1&&h<.55)return 0;let u=this.tight>0,f=c[Math.min(c.length-1,this.pi+(u?0:1))],d=a.x[f]-this.x,g=a.z[f]-this.z,x=Math.hypot(d,g)||1,m=Math.atan2(d,g),p=mr(m-this.yaw),y=xi(p*3.2,-2.4,2.4);this.turn+=(y-this.turn)*Math.min(1,t*6),this.yaw+=this.turn*t*(r>3?1.35:1);let v=r*xi(1.15-Math.abs(p)*.75,.08,1)*Math.min(1,.55+.45*Math.sin(this.t*6.2)**2+(r>3?.25:0));if(u){let M=Math.min(x,r*.6*t);this.x+=d/x*M,this.z+=g/x*M}else this.x+=(d/x*.55+Math.sin(this.yaw)*.45)*v*t,this.z+=(g/x*.55+Math.cos(this.yaw)*.45)*v*t;let _=o.node(this.x,this.y,this.z,1,3);if(_>=0){let M=a.x[_]-this.x,T=a.z[_]-this.z,w=Math.hypot(M,T);w>.36&&!u&&(this.x+=M/w*(w-.36),this.z+=T/w*(w-.36)),this.y+=(a.y[_]-this.y)*Math.min(1,t*5)}return Math.max(h,(c.length-this.pi)*.5)}sees(){let t=this.G,e=t.p;if(e.hide||e.under)return 0;let n=this.head,i=n.distanceTo(t.eye);if(i>30||(Ut.subVectors(t.eye,n).normalize(),Ut.dot(this.hd)<(this.act==="hunt"?-.2:.25)&&i>3))return 0;let r=(t.lit*.8+(t.torch?.55:0)+(e.sp>3.4?.3:0)+.18)*(e.duck>.5?.55:1);return i>5+r*24?0:t.world.los(n,t.eye)||t.world.los(n,Ut.set(e.x,e.y+.5,e.z))?1:0}hear(t,e,n,i){if(this.act==="away"){this.cool-=i*.025;return}if(!["roam","search","retreat"].includes(this.act))return;Math.hypot(t-this.x,n-this.z)+Math.abs(e-this.y)*2<i&&(this.go("search"),this.last=rt(t,e,n),this.spots=2,Math.random()<.5&&this.G.snd.clip("growl",this.head,.8,.8))}think(t){let e=this.G,n=e.p,i=e.world,r=i.nav;this.at+=t,this.d=this.on?Math.hypot(this.x-n.x,this.z-n.z)+Math.abs(this.y-n.y)*1.5:99,this.act!=="corner"&&this.act!=="away"&&(this.turn*=Math.exp(-t*2));let o=1+e.done*.04;if(this.act==="away"){if(this.cool-=t,this.cool>0||n.hide||e.mode!=="play")return;if(this.cool=.45,this.tries=(this.tries||0)+1,this.met&&Math.random()<(this.tries>16?.5:.06)&&!n.hide){let l=this.hiddenNode(14,30);if(l>=0){this.put(r.x[l],r.y[l],r.z[l],Math.random()*6),this.go("roam"),this.spots=5,this.tries=0;return}}if(this.met&&Math.random()<.22&&this.watch()||!this.met&&Math.abs(n.x)<3&&n.z>-11.5&&n.z<9)return;let c=this.corner(e.eye,e.fwd,this.met?5:6,this.met?20:19);c&&(this.tries=0,this.begin(c));return}if(this.act==="corner")return this.cornerTick(t);if(this.act==="blind"){let c=this.head,l=Math.cos(this.yaw),h=-Math.sin(this.yaw);this.nod=.9,this.look=.2,this.tilt=Math.sin(this.at*9)*.5;for(let u of[this.L[0],this.L[1]])u.mode="hold",u.goal=rt(c.x+l*u.l.side*.2+Math.sin(this.yaw)*.1,c.y-.1,c.z+h*u.l.side*.2+Math.cos(this.yaw)*.1),u.rate=14,u.gq=Bi(en.set(-l*u.l.side*.2,1,-h*u.l.side*.2),ye.set(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),u.gq||Fn()).multiply(u.l.q0),u.ct.fill(.8);this.at>this.bl&&(this.free(this.L[0]),this.free(this.L[1]),this.tilt=0,this.jawTo=0,this.kind0==="corner"||Math.random()<.6?this.go("retreat"):(this.go("hunt"),this.last=rt(n.x,n.y,n.z),this.know=0,this.wait=.2,this.jawTo=.35));return}if(this.act==="watch"){let c=e.lookAt(this.head)&&i.los(e.eye,this.head,0);this.gaze=e.eye,this.look=1,this.tilt+=(Math.sin(this.at*.7)*.8-this.tilt)*Math.min(1,t),this.stare=c?(this.stare||0)+t:Math.max(0,(this.stare||0)-t*.3),c&&this.stare>.35&&!(this.cue||={}).s&&(this.cue.s=1,e.snd.clip("breath",this.head,1.6,.5),e.snd.play("sub",.7)),this.d<11||this.stare>2.6||n.sp>4.4&&this.stare>.8?(this.tilt=0,this.stare=0,this.d<11||Math.random()<.5?this.charge():(this.go("retreat"),e.snd.clip("creak",this.head,1.2,.5))):this.at>24&&(this.tilt=0,this.away(8));return}let a=this.sees();if(this.act==="hunt"){if(this.wait>0){this.wait-=t;return}a||n.hide&&this.know>0?(this.lost=0,this.last.set(n.x,n.y,n.z)):(this.lost=(this.lost||0)+t,this.lost<1.6&&!n.hide&&this.last.set(n.x,n.y,n.z)),this.know=a?1.6:Math.max(0,(this.know||0)-(n.hide?0:t)),n.hide&&this.lost>0&&this.know<=0&&(this.lost+=t);let c=i.node(n.x,n.y,n.z,0,4);if(c>=0&&!r.w[c]&&!n.hide&&this.lost<3){let u=this.exit(c);if(u){let f=u[0],d=this.walk(t,r.x[f],r.y[f],r.z[f],4.1*o);if(Math.hypot(r.x[f]-this.x,r.z[f]-this.z)<1.4&&Math.abs(r.y[f]-this.y)<1.5){this.go("reach"),this.ex=u;return}return this.catchable()?this.grab():void 0}}let h=this.walk(t,this.last.x,this.last.y,this.last.z,(this.met===1?3.7:4.25)*o);if(Math.random()<t*.22&&e.snd.clip(Math.random()<.5?"growl":"shriek",this.head,.9,.6),this.catchable())return this.grab();if(n.hide&&this.know>0&&this.d<2.6)return this.grab();(this.lost>4.5||h===-1||h===0&&!a)&&(this.go("search"),this.spots=3,this.jawTo=0),this.at>50&&!a&&this.go("retreat")}else if(this.act==="reach")this.arm(t,a);else if(this.act==="search"){if(a)return this.charge();let c=this.walk(t,this.last.x,this.last.y,this.last.z,2.6*o);if((c===0||c===-1||this.at>14)&&(this.idle=(this.idle||0)+t,this.gaze=this.gz1||=rt(),this.gz1.set(this.x+Math.sin(this.yaw+Math.sin(this.t*.9)*1.4)*5,this.y+1.2+Math.sin(this.t*.7),this.z+Math.cos(this.yaw+Math.sin(this.t*.9)*1.4)*5),n.hide&&this.d<3&&(this.gaze=e.eye,this.nod=.3,this.sn||(this.sn=1,e.snd.clip("breath",this.head,1.5,.7),e.snd.clip("gurgle",this.head,1,.7))),this.idle>(n.hide&&this.d<3?5:2.6))){if(this.idle=0,this.gaze=null,this.nod=0,this.at=0,this.sn=0,--this.spots<=0)return this.go("retreat");let l=n.hide&&Math.random()<.55&&this.d<16?i.node(n.x,n.y,n.z,1,6):-1;for(let h=0;h<60;h++){let u=l>=0?l:Math.floor(Math.random()*r.n);if(r.w[u]>1&&Math.hypot(r.x[u]-this.x,r.z[u]-this.z)<13&&Math.abs(r.y[u]-this.y)<2){this.last.set(r.x[u],r.y[u],r.z[u]);break}}}}else if(this.act==="roam"){if(a)return this.stare=(this.stare||0)+t,this.gaze=null,this.look=1,this.stare>.7?(this.stare=0,this.charge()):void 0;if(this.stare=0,!this.dest||this.leg<=0){if(this.leg=16,this.spots--,this.spots<0)return this.go("retreat");let l=-1;for(let h=0;h<300;h++){let u=Math.floor(Math.random()*r.n),f=Math.hypot(r.x[u]-n.x,r.z[u]-n.z)+Math.abs(r.y[u]-n.y)*2;if(r.w[u]>2&&f>3&&f<17){l=u;break}}if(l<0)return this.go("retreat");this.dest=rt(r.x[l],r.y[l],r.z[l])}this.leg-=t,this.gaze=this.gz1||=rt(),this.gz1.set(this.x+Math.sin(this.yaw+Math.sin(this.t*.5)*.9)*6,this.y+1.4,this.z+Math.cos(this.yaw+Math.sin(this.t*.5)*.9)*6);let c=this.walk(t,this.dest.x,this.dest.y,this.dest.z,1.9);c===-1?this.dest=null:c===0&&(this.leg=Math.min(this.leg,1.8)),Math.random()<t*.12&&e.snd.clip(["breath","mutter","gurgle","creak"][Math.floor(Math.random()*4)],this.head,.9,.75)}else if(this.act==="retreat"){if(a&&this.at>3&&this.d<7)return this.charge();if(!this.dest||this.at<.05){let h=this.hiddenNode(12,40);this.dest=h>=0?rt(r.x[h],r.y[h],r.z[h]):rt(this.x,this.y,this.z)}this.gaze=null,this.look=.4;let c=this.walk(t,this.dest.x,this.dest.y,this.dest.z,3);!(i.los(e.eye,Ut.set(this.x,this.y+1.5,this.z),0)||i.los(e.eye,Ut.set(this.x,this.y+2.9,this.z),0))&&this.at>1.5&&this.d>6||this.at>25?(this.dest=null,this.away(e.power?6:Math.max(9,30-e.done*6+Math.random()*14))):(c===0||c===-1)&&(this.dest=null)}else this.act==="grab"&&this.grabTick(t)}catchable(){let t=this.G,e=t.p;return!e.hide&&Math.abs(e.y-this.y)<2.3&&Math.hypot(this.x+Math.sin(this.yaw)*.7-e.x,this.z+Math.cos(this.yaw)*.7-e.z)<(e.under?1.1:1.75)&&t.world.los(Ut.set(this.x,this.y+1.6,this.z),t.eye)}arm(t,e){let n=this.G,i=n.p,r=n.world,o=r.nav,a=this.ex,c=this.at,l=(p,y)=>rt(o.x[a[Math.min(a.length-1,p)]],o.y[a[Math.min(a.length-1,p)]]+y,o.z[a[Math.min(a.length-1,p)]]);c<t*1.5&&(this.o0=rt(this.x,this.y,this.z),this.dir=l(3,0).sub(l(0,0)).setY(0).normalize(),this.goalY=Math.atan2(this.dir.x,this.dir.z),this.hits=0,this.swp=0,this.h1=this.L[Math.random()<.5?0:1],this.jawTo=.3);let h=l(0,0),u=r.doors.find(p=>p.hp>0&&p.t<.5&&Math.hypot(pi(p).x-h.x,pi(p).z-h.z)<2.6),f=u?1:.45,d=Math.min(1,t*3);this.x+=(h.x-this.dir.x*f-this.x)*d,this.z+=(h.z-this.dir.z*f-this.z)*d,this.yaw+=mr(this.goalY-this.yaw)*d,this.forceLow=u?.5:1.12;let g=this.h1;if(u){g.mode="hold";let p=c%1.5/1.5,y=pi(u);if(g.goal=rt(y.x,1.45+Math.random()*.02,y.z).addScaledVector(this.dir,p<.55?-1.1:-.08),g.rate=p<.55?6:26,g.gq=Bi(rt(0,1,.01),this.dir,Fn()).multiply(g.l.q0),p>.62&&!this.bang){this.bang=1;let v=r.props.some(_=>!_.fix&&_.kd!=="chair"&&Math.hypot(_.x-y.x,_.z-y.z)<1.3);u.hp-=v?.34:1,u.jolt=1,n.snd.at("bash",y,1.6),n.shake(.5),u.hp<=0&&(u.m.visible=!1,n.snd.clip("breach",y,1.5),n.tip("\u0414\u0432\u0435\u0440\u044C \u0441\u043B\u043E\u043C\u0430\u043D\u0430"),n.shake(1))}p<.3&&(this.bang=0)}else{g.mode!=="hold"&&(g.mode="hold",g.fresh=0),this.swp+=t;let p=Math.min(1,this.swp/1.1);Ut.set(i.x,i.y+.8,i.z);let y=rt().copy(g.l.H0).applyMatrix4(this.W[g.l.up]),v=l(2,1.1),_=Ut.clone().sub(v),M=Math.min(_.length(),2.1+Math.sin(this.swp*1.9)*.5);_.normalize();let T=v.clone().addScaledVector(_,M*p);T.addScaledVector(rt(-this.dir.z,0,this.dir.x),Math.sin(this.swp*2.6)*.55).setY(T.y+Math.sin(this.swp*3.3)*.3),g.goal=T,g.rate=5,g.gq=Bi(_,rt(0,-1,.01),Fn()).multiply(g.l.q0);for(let w=0;w<5;w++)g.ct[w]=.45+.45*Math.sin(this.swp*6+w);if(Math.random()<t*1.6&&n.snd.clip("creak",g.tip,.9,.8+Math.random()*.4),!i.hide&&g.tip.distanceTo(Ut)<.85)return this.pull=g,this.grab(1)}let x=r.node(i.x,i.y,i.z,0,4),m=x>=0&&o.w[x];if(c>(u?14:9)||m||i.hide&&c>5){if(this.free(g),this.forceLow=void 0,this.jawTo=0,m&&e)return this.charge();this.last=rt(i.x,i.y,i.z),this.go(m?"search":"retreat"),this.spots=1}}blind(t){if(this.act!=="blind"){this.kind0=this.act;for(let e of this.L)e.mode==="hold"&&this.free(e);this.ext=0,this.lean=0,this.forceLow=void 0,this.go("blind"),this.bl=t?3.6:2.7,this.jawTo=.5,this.G.snd.clip("shriek",this.head,1.6,.8),this.G.snd.clip("growl",this.head,1.2,.9),this.G.shake(.5)}}grab(t){let e=this.G;this.go("grab"),this.pulled=t,e.mode="dying",e.p.hide=null,this.jawTo=.55,e.snd.clip("shriek",this.head,1.6,.7),e.snd.play("scream",1),e.shake(1.4)}grabTick(t){let e=this.G,n=e.p,i=this.at,r=e.eye;this.look=1,this.ext=Math.min(.8,i*2);let o=Math.atan2(n.x-this.x,n.z-this.z);this.yaw+=mr(o-this.yaw)*Math.min(1,t*8);let a=Math.hypot(n.x-this.x,n.z-this.z),c=2.25;a>c&&!this.pulled&&(this.x+=Math.sin(o)*Math.min(a-c,t*6),this.z+=Math.cos(o)*Math.min(a-c,t*6)),this.forceLow=.2;for(let l of[this.L[0],this.L[1]])l.mode="hold",l.goal=rt(r.x+Math.cos(o)*l.l.side*.38,r.y-.25+i*.1,r.z-Math.sin(o)*l.l.side*.38),l.rate=16,en.set(Math.sin(o),.3,Math.cos(o)),l.gq=Bi(en,rt(-Math.cos(o)*l.l.side,0,Math.sin(o)*l.l.side),Fn()).multiply(l.l.q0),l.ct.fill(i>.3?.9:.1);i>.8&&!(this.cue||={}).c&&(this.cue.c=1,e.snd.clip("crack",r,1.5,.6),e.shake(1)),i>1.5&&e.dead()}lamp(t){return ds(this.G.zs,t.x,t.y-1,t.z)}lights(t){let e=this.R.g,n=this.dark,i=this.G;for(let r of n)r.t-=t,r.w=r.t>0?Math.min(1,r.w+t*14):r.w-t*1.5,r.t<0&&Math.random()<t*9&&(r.w*=.5);if(this.dark=n.filter(r=>r.w>0),this.on&&["hunt","roam","reach"].includes(this.act))for(let r of dr)Math.hypot(r.x-this.x,r.z-this.z)<4.6&&r.y-this.y>.5&&r.y-this.y<9&&!this.dark.some(o=>o.l===r)&&this.dark.length<6&&Math.random()<t*5&&this.lamp(r)>.4&&(this.dark.push({l:r,t:9+Math.random()*7,w:.1}),i.snd.clip("pop",r,.9,.8+Math.random()*.4));for(let r=0;r<6;r++){let o=this.dark[r];o?e.uDark.value[r].set(o.l.x,o.l.y-1.5,o.l.z,(o.l.zone===1||o.l.zone===4?13:8.5)*o.w):e.uDark.value[r].w=0}if(this.on){if(this.lt=(this.lt||0)-t,this.lt<=0){this.lt=.3;let r=null,o=13;for(let a of dr){if(this.dark.some(l=>l.l===a)||this.lamp(a)<.4)continue;let c=Math.hypot(a.x-this.x,a.z-this.z)+Math.abs(a.y-this.y-4)*.4;a.y>this.y+1.8&&a.y<this.y+11&&c<o&&Math.hypot(a.x-this.x,a.z-this.z)>.8&&(o=c,r=a)}this.want=r}if(this.kw=this.kw||0,this.want!==this.kl?(this.kw=Math.max(0,this.kw-t*4),this.kw===0&&(this.kl=this.want)):this.kw=Math.min(this.kl?.92:0,this.kw+t*4),e.uKW.value=this.kl?this.kw:0,this.kl){let r=this.R.kcam;r.position.set(this.kl.x,this.kl.y-.1,this.kl.z),r.lookAt(this.x+.01,this.y+1.5,this.z)}}}update(t){if(this.think(t),this.lights(t),!this.on)return;this.pose(t);let e=this.mesh;this.G.world.light(e,t,0,this.x,this.y+.5,this.z),e.matrix.identity(),e.matrixWorld.identity(),this.mat.uniforms.uWet.value=.55;let n=this.G.world;for(let i of n.props)if(!i.fix&&Math.abs(i.y-this.y)<1.5){let r=i.x-this.x,o=i.z-this.z,a=Math.hypot(r,o);if(a<1.35&&this.sp>.5){let c=(this.sp+1.5)/a;i.vx=r*c,i.vz=o*c,i.va=(Math.random()-.5)*5,(!i.kt||this.t-i.kt>1)&&(i.kt=this.t,this.G.snd.at("bash",i,.7))}}}};var Hc=(s=0,t=0,e=0)=>new L(s,t,e),Tn=Hc(),kd=Hc(),kc=Hc(),go=[["\u041D\u0430 \u0441\u0442\u0435\u043D\u0435 \u0443 \u0434\u0432\u0435\u0440\u0438","\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0442\u044B \u0443\u0432\u0438\u0434\u0438\u0448\u044C \u0440\u0443\u043A\u0443. \u0415\u0441\u043B\u0438 \u0443\u0432\u0438\u0434\u0435\u043B \u0440\u0443\u043A\u0443, \u0443 \u0442\u0435\u0431\u044F \u0435\u0449\u0451 \u0435\u0441\u0442\u044C \u0432\u0440\u0435\u043C\u044F. \u0415\u0441\u043B\u0438 \u0443\u0432\u0438\u0434\u0435\u043B \u043B\u0438\u0446\u043E, \u0431\u0435\u0433\u0438.",[1.72,1.5,2.06,0]],["\u041F\u043E\u0447\u0435\u0440\u043A \u044D\u043B\u0435\u043A\u0442\u0440\u0438\u043A\u0430","\u0412 \u0434\u0432\u0443\u0445 \u0449\u0438\u0442\u043A\u0430\u0445 \u043F\u0443\u0441\u0442\u043E. \u041F\u0440\u0435\u0434\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u0435\u043B\u0438 \u044F \u0441\u043F\u0440\u044F\u0442\u0430\u043B: \u043E\u0434\u0438\u043D \u043B\u0435\u0436\u0438\u0442 \u0432 \u0431\u043E\u043B\u044C\u0448\u043E\u043C \u0437\u0430\u043B\u0435, \u0432\u0442\u043E\u0440\u043E\u0439 \u0432 \u043A\u043E\u043C\u043D\u0430\u0442\u0430\u0445 \u0443 \u0448\u0430\u0445\u043C\u0430\u0442\u043D\u043E\u0433\u043E \u043A\u043E\u0440\u0438\u0434\u043E\u0440\u0430. \u0412 \u0441\u0442\u043E\u043B\u044B \u0438 \u0448\u043A\u0430\u0444\u044B \u043E\u043D\u043E \u043D\u0435 \u0437\u0430\u0433\u043B\u044F\u0434\u044B\u0432\u0430\u0435\u0442.",[2.6,1.5,-10.07,Math.PI]],["\u041B\u0438\u0441\u0442 \u043F\u043E\u0434 \u0442\u0440\u0443\u0431\u043E\u0439","\u0412\u0441\u043F\u044B\u0448\u043A\u0430 \u0435\u0433\u043E \u0441\u043B\u0435\u043F\u0438\u0442. \u041F\u043B\u0451\u043D\u043A\u0438 \u043C\u0430\u043B\u043E, \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u0441\u043D\u0438\u043C\u0430\u044E \u0442\u043E\u043B\u044C\u043A\u043E \u0442\u043E, \u0447\u0435\u0433\u043E \u0431\u044B\u0442\u044C \u043D\u0435 \u043C\u043E\u0436\u0435\u0442. \u0422\u0430\u043A\u0438\u0445 \u043C\u0435\u0441\u0442 \u043D\u0430 \u044D\u0442\u0430\u0436\u0435 \u0432\u043E\u0441\u0435\u043C\u044C, \u0438 \u0437\u0430 \u043A\u0430\u0436\u0434\u043E\u0435 \u043D\u0430\u0445\u043E\u0434\u0438\u0442\u0441\u044F \u0435\u0449\u0451 \u043A\u0430\u0434\u0440.",[50.92,1.55,-30,-Math.PI/2]],["\u041D\u0430\u043A\u043B\u0430\u0434\u043D\u0430\u044F","\u041C\u0430\u043D\u0435\u043A\u0435\u043D\u044B \u0443\u0447\u0435\u0431\u043D\u044B\u0435, \u043F\u044F\u0442\u044C \u0448\u0442\u0443\u043A. \u041F\u043E\u043A\u0430 \u0441\u043C\u043E\u0442\u0440\u0438\u0448\u044C, \u0441\u0442\u043E\u044F\u0442 \u043D\u0430 \u043C\u0435\u0441\u0442\u0435. \u041A\u043B\u0430\u0434\u043E\u0432\u0449\u0438\u043A \u043C\u043E\u0440\u0433\u043D\u0443\u043B.",[39.2,1.5,16,Math.PI/2]],["\u041F\u0430\u043C\u044F\u0442\u043A\u0430 \u043F\u043B\u043E\u0432\u0446\u0430","\u041F\u043E\u0434 \u0432\u043E\u0434\u0443 \u043E\u043D\u043E \u043D\u0435 \u0441\u043C\u043E\u0442\u0440\u0438\u0442. \u0412\u044B\u0434\u044B\u0445\u0430\u0439, \u043A\u043E\u0433\u0434\u0430 \u0442\u043E\u043F\u043E\u0442 \u0443\u0439\u0434\u0451\u0442 \u043A \u0430\u0440\u043A\u0430\u043C.",[7.08,1.5,12.2,Math.PI/2]],["\u0418\u0437 \u044F\u0449\u0438\u043A\u0430 \u0441\u0442\u043E\u043B\u0430","\u0414\u0432\u0435\u0440\u044C \u0432 \u043C\u0430\u043B\u0435\u043D\u044C\u043A\u0443\u044E \u043A\u043E\u043C\u043D\u0430\u0442\u0443 \u0434\u0435\u0440\u0436\u0438\u0442 \u0442\u0440\u0438 \u0443\u0434\u0430\u0440\u0430. \u0415\u0441\u043B\u0438 \u043F\u0440\u0438\u0434\u0432\u0438\u043D\u0443\u0442\u044C \u043A \u043D\u0435\u0439 \u0441\u0442\u043E\u043B, \u043E\u043D\u0430 \u0434\u0435\u0440\u0436\u0438\u0442 \u0434\u0435\u0432\u044F\u0442\u044C. \u042F \u0441\u0447\u0438\u0442\u0430\u043B \u0441 \u0442\u043E\u0439 \u0441\u0442\u043E\u0440\u043E\u043D\u044B."],["\u0421\u0430\u043B\u0444\u0435\u0442\u043A\u0430 \u0441 \u043D\u043E\u043C\u0435\u0440\u043E\u043C","\u0415\u0441\u043B\u0438 \u0442\u0435\u043B\u0435\u0444\u043E\u043D \u0437\u0432\u043E\u043D\u0438\u0442, \u0431\u0435\u0440\u0438 \u0442\u0440\u0443\u0431\u043A\u0443. \u041F\u043E\u043A\u0430 \u0442\u0430\u043C \u0433\u043E\u0432\u043E\u0440\u044F\u0442, \u043E\u043D\u043E \u0441\u0442\u043E\u0438\u0442 \u0438 \u0441\u043B\u0443\u0448\u0430\u0435\u0442."],["\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0439 \u043A\u0430\u0434\u0440","\u041A\u043E\u0433\u0434\u0430 \u043E\u043D\u043E \u0443\u0436\u0435 \u0434\u0435\u0440\u0436\u0438\u0442 \u0442\u0435\u0431\u044F, \u0432\u0441\u043F\u044B\u0448\u043A\u0430 \u0442\u043E\u0436\u0435 \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442. \u041F\u0440\u043E\u0432\u0435\u0440\u0435\u043D\u043E \u043E\u0434\u0438\u043D \u0440\u0430\u0437."]],Gh=[["\u0421\u0442\u0443\u043B\u044C\u044F \u043D\u0430 \u043F\u043E\u0442\u043E\u043B\u043A\u0435",0,9,-25.5],["\u0421\u0442\u043E\u043B\u044B \u0434\u0435\u0440\u0436\u0430\u0442 \u0431\u0430\u043B\u043A\u043E\u043D",16,2.4,-40.4],["\u0414\u0432\u0435\u0440\u044C \u0431\u0435\u0437 \u0441\u0442\u0435\u043D\u044B",49,-6,10],["\u0421\u043E\u0432\u0435\u0442 \u0441\u0442\u0443\u043B\u044C\u0435\u0432",-11,5,-40.6],["\u0428\u043A\u0430\u0444\u0447\u0438\u043A \u043D\u0430 \u0434\u043D\u0435",24,-2,16],["\u0428\u043A\u0430\u0444, \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u0432\u0438\u0441\u0438\u0442",49,6.4,10],["\u0422\u043E\u0442, \u043A\u0442\u043E \u0441\u0442\u043E\u0438\u0442 \u0432 \u0443\u0433\u043B\u0443",-6.7,1.1,3.2],["\u0420\u0443\u043A\u0430 \u0438\u0437-\u0437\u0430 \u0443\u0433\u043B\u0430",0,0,0]],p_=[["\u0410\u043B\u043B\u043E. \u041D\u0435 \u0432\u0435\u0448\u0430\u0439 \u0442\u0440\u0443\u0431\u043A\u0443.","\u041E\u043D\u043E \u0441\u0435\u0439\u0447\u0430\u0441 \u0441\u0442\u043E\u0438\u0442 \u0438 \u0441\u043B\u0443\u0448\u0430\u0435\u0442 \u043D\u0430\u0441 \u043E\u0431\u043E\u0438\u0445.","\u0423\u0445\u043E\u0434\u0438, \u043F\u043E\u043A\u0430 \u044F \u0433\u043E\u0432\u043E\u0440\u044E."],["\u0422\u044B \u0443\u0436\u0435 \u0431\u044B\u043B \u0437\u0434\u0435\u0441\u044C.","\u0422\u044B \u043A\u0430\u0436\u0434\u044B\u0439 \u0440\u0430\u0437 \u0431\u0435\u0440\u0451\u0448\u044C \u044D\u0442\u0443 \u0442\u0440\u0443\u0431\u043A\u0443.","\u0418\u0434\u0438 \u043A \u0449\u0438\u0442\u043A\u0443, \u044F \u043F\u043E\u0434\u0435\u0440\u0436\u0443 \u0435\u0433\u043E."],["\u042D\u0442\u043E \u0443\u043F\u0440\u0430\u0432\u0434\u043E\u043C. \u041A\u0442\u043E \u0440\u0430\u0437\u0440\u0435\u0448\u0438\u043B \u0441\u0432\u0435\u0442?","\u041D\u0435 \u043E\u0442\u0432\u0435\u0447\u0430\u0439. \u0414\u044B\u0448\u0438.","\u0423 \u0442\u0435\u0431\u044F \u043F\u043E\u043B\u043C\u0438\u043D\u0443\u0442\u044B."],["\u041C\u0430\u043C\u0430 \u043F\u0440\u043E\u0441\u0438\u043B\u0430 \u043F\u0435\u0440\u0435\u0434\u0430\u0442\u044C, \u0447\u0442\u043E \u0443\u0436\u0438\u043D \u043E\u0441\u0442\u044B\u043B.","\u041E\u043D\u0430 \u0433\u043E\u0432\u043E\u0440\u0438\u0442 \u044D\u0442\u043E \u0438\u0437 \u0441\u043E\u0441\u0435\u0434\u043D\u0435\u0439 \u043A\u043E\u043C\u043D\u0430\u0442\u044B.","\u041D\u0435 \u0445\u043E\u0434\u0438 \u0432 \u0441\u043E\u0441\u0435\u0434\u043D\u044E\u044E \u043A\u043E\u043C\u043D\u0430\u0442\u0443."]],m_=[[1.9,0,3.1],[-13.2,0,-21],[27.4,0,-28.7],[50.2,0,-14],[41.2,0,3],[45,-7,16.6],[31.6,0,21],[20.6,0,26.4],[-13.6,0,11],[-20,0,-11]],g_=[[44,-7,6,.6],[54.5,-7,15.5,3.9],[3,4.5,-41,3],[37,0,-27.7,3.14],[14,0,24.6,.2]],Vc=class{constructor(t){this.G=t,this.L=[],this.pl=Hc(),this.fl=0}add(t,e,n,i,r,o={}){let a=this.G.world,c=a.mesh(t,e,n,i,r);return o.rx&&c.rotation.set(o.rx,r,o.rz||0,"YXZ"),this.L.push(c),a.extra.push(c),o.box&&a.props.push({kd:t,x:e,y:n,z:i,a:r,w:o.box[0],d:o.box[1],h:o.box[2],vx:0,vz:0,va:0,fix:1,deco:1,m:c,sh:null}),c}reset(t){let e=this.G,n=e.world;for(let h of this.L)n.R.scene.remove(h),h.material.dispose();this.L=[],n.extra=[],this.film=t?.film??3,this.fuse=t?.fuse||0,this.notes=t?.notes||[],this.odd=t?.odd||{},this.seed=t?.seed??Math.floor(Math.random()*1e6),this.got=t?.got||[];let i=this.seed,r=()=>(i=(i*16807+11)%2147483647)/2147483647;r(),r();let o=n.props.filter(h=>h.kd==="desk"||h.kd==="cabinet");o.forEach((h,u)=>{h.id=u,h.loot=null,h.done=this.got.includes(u)?1:0});let a=h=>{let u=h.filter(f=>!f.loot);return u[Math.floor(r()*u.length)]},c=o.filter(h=>h.x>-19&&h.x<23&&h.z<-10&&h.y<1),l=o.filter(h=>h.x<-6&&h.z>-7&&h.z<17);a(c).loot="fuse",a(l).loot="fuse";for(let h of[5,6,7])a(o).loot="n"+h;for(let h=0;h<6;h++)a(o).loot="film";for(let h=0;h<9;h++)a(o).loot="batt";this.free=m_.map(([h,u,f],d)=>({i:d,x:h,y:u,z:f})).filter(h=>!(t?.free||[]).includes(h.i)),this.freeGot=t?.free||[],n.pan.forEach((h,u)=>{h.need=u>0,h.fused=u===0||h.done||(t?.fused||[])[u]?1:0}),this.paper=[],go.forEach((h,u)=>{if(!h[2]||this.notes.includes(u))return;let[f,d,g,x]=h[2],m=this.add("note",f,d,g,x);m.material.uniforms.uGlow.value=.5,this.paper.push({i:u,x:f,y:d,z:g,a:x,m,w:.16,d:.1,h:.34})});for(let h of this.free)h.m=this.add("batt",h.x,h.y+.025,h.z,h.i*1.7,{rx:0,rz:0}),h.m.rotation.set(0,h.i*1.7,Math.PI/2,"YXZ"),h.m.material.uniforms.uGlow.value=3;for(let h=0;h<6;h++)this.add("chair",-2.5+h%3*2.3+h*.2,9.98,-24-Math.floor(h/3)*2.4,h*1.3,{rx:Math.PI});for(let h=0;h<5;h++)this.add("desk",16+Math.sin(h*2.3)*.06,h*.785,-40.4+Math.cos(h*1.7)*.05,.2+h*.11,{box:[.76,.39,.78]});this.add("door",48.5,-7,10,.3,{box:null}),n.props.push({kd:"door",x:48.99,y:-7,z:9.85,a:.3,w:.52,d:.05,h:2.1,vx:0,vz:0,va:0,fix:1,deco:1,m:this.L[this.L.length-1],sh:null});for(let h=0;h<7;h++){let u=h/7*6.283;this.add("chair",-11+Math.sin(u)*1.5,4.5,-40.6+Math.cos(u)*1.5,u,{box:[.24,.24,.98]})}this.add("locker",24,-2.1,16.8,.5,{rx:-Math.PI/2}),this.fly=this.add("cabinet",49,5.4,10,0),this.fly.rotation.z=.3,this.add("man3",-6.55,0,3.6,Math.PI*.28),this.man=g_.map(([h,u,f,d],g)=>({i:g,x:h,y:u,z:f,a:d,hx:h,hy:u,hz:f,k:g%4,m:this.add("man"+g%4,h,u,f,d),t:0,down:0,st:0})),this.ph=[["desk",8.7,-14.2],["desk",57.4,12]].map(([h,u,f])=>{let d=n.props.find(g=>g.kd===h&&!g.deco&&Math.hypot(g.x-u,g.z-f)<1.6);return d&&{q:d,m:this.add("phone",d.x,d.y+.8,d.z,d.a),ring:0}}).filter(Boolean),this.pt=70,this.call=null,this.hug=null,this.fl=0,n.dirty=1}save(){return{film:this.film,fuse:this.fuse,notes:this.notes,odd:this.odd,seed:this.seed,got:this.got,free:this.freeGot,fused:this.G.world.pan.map(t=>t.fused)}}target(t,e,n){let i=null,r=n;for(let o of this.paper){Tn.set(o.x,o.y,o.z).sub(t);let a=Tn.length();a<r&&Tn.divideScalar(a).dot(e)>.96&&(r=a,i={kind:"note",q:o,d:a})}for(let o of this.free){Tn.set(o.x,o.y+.05,o.z).sub(t);let a=Tn.length();a<Math.min(r,2.5)&&Tn.divideScalar(a).dot(e)>.95&&(r=a,i={kind:"batt",q:o,d:a})}for(let o of this.ph)if(o.ring>0){Tn.set(o.m.position.x,o.m.position.y+.1,o.m.position.z).sub(t);let a=Tn.length();if(a<2.6&&Tn.divideScalar(a).dot(e)>.9)return{kind:"phone",q:o,d:a}}return i}read(t){this.notes.includes(t)||this.notes.push(t),this.G.snd.play("page"),this.G.save(),this.G.ui?.note(t)}take(t){let e=this.G;t.done=1,this.got.push(t.id);let n=t.loot;if(!n){e.snd.play("no",.5),e.tip(["\u041F\u0443\u0441\u0442\u043E","\u0422\u043E\u043B\u044C\u043A\u043E \u043F\u044B\u043B\u044C","\u0427\u0443\u0436\u0430\u044F \u0440\u0430\u0441\u0447\u0451\u0441\u043A\u0430. \u041F\u0443\u0441\u0442\u044C \u043B\u0435\u0436\u0438\u0442"][t.id%3]);return}n==="fuse"?(this.fuse++,e.snd.play("token"),e.tip("\u041F\u0440\u0435\u0434\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u0435\u043B\u044C")):n==="batt"?this.charge():n==="film"?(this.film++,e.snd.play("pick"),e.tip("\u041F\u043B\u0451\u043D\u043A\u0430: \u0435\u0449\u0451 \u043E\u0434\u0438\u043D \u043A\u0430\u0434\u0440")):this.read(+n[1]),e.save()}charge(){let t=this.G;t.spare=Math.min(5,(t.spare||0)+1),t.snd.play("pick"),t.tip("\u0411\u0430\u0442\u0430\u0440\u0435\u0439\u043A\u0430")}grabFree(t){this.G.R.scene.remove(t.m),this.free=this.free.filter(e=>e!==t),this.freeGot.push(t.i),this.charge(),this.G.save()}view(t,e,n,i,r=.75){let o=this.G;Tn.set(t,e,n).sub(o.eye);let a=Tn.length();return a<i&&Tn.divideScalar(a).dot(o.dir)>r&&o.world.los(o.eye,kd.set(t,e,n),0)}flash(){let t=this.G,e=t.g,n=t.p;if(this.cd>0||n.hide||t.fix||t.mode!=="play"&&t.mode!=="dying")return;if(this.film<=0){t.snd.play("empty"),t.tip("\u041F\u043B\u0451\u043D\u043A\u0430 \u043A\u043E\u043D\u0447\u0438\u043B\u0430\u0441\u044C"),this.cd=.5;return}if(t.mode==="dying"&&(e.act!=="grab"||e.at>.95))return;this.film--,this.cd=1.1,this.fl=1,this.pl.copy(t.eye),t.snd.play("photo"),t.noise(7);let i=t.mode==="dying",r=e.act==="corner"&&this.view(e.co.ed.x+e.co.f.x*.2,e.co.y+2.1,e.co.ed.z+e.co.f.z*.2,18,.7),o=0;Gh.forEach((a,c)=>{this.odd[c]||(c===7?!(r&&e.at>1.4):!this.view(a[1],a[2],a[3],15,.88))||(this.odd[c]=1,o=1,this.film++,this.snap=c,t.tip(`\u0421\u043D\u044F\u0442\u043E ${Object.keys(this.odd).length} \u0438\u0437 8: ${a[0].toLowerCase()}`),setTimeout(()=>t.snd.play("good",.7),350))});for(let a of this.man)!a.down&&this.view(a.x,a.y+1,a.z,9,.7)&&(a.down=45,a.st=0,t.snd.at("bash",a,1),t.snd.clip("crack",a,1,.7));i?(t.mode="play",t.black=0,e.blind(1),t.tip("\u0412\u044B\u0440\u0432\u0430\u043B\u0441\u044F")):(r||e.on&&e.act!=="away"&&this.view(e.head.x,e.head.y,e.head.z,17,.72))&&e.blind(),o&&t.save()}answer(t){let e=this.G,n=e.g;t.ring=0,this.pt=110+Math.random()*60,this.call={l:p_[(this.cn=(this.cn??Math.floor(Math.random()*4))+1)%4],i:0,t:.4},e.snd.play("latch",.8),n.act==="away"?n.cool+=34:n.act!=="grab"&&n.act!=="corner"&&(n.go("retreat"),n.hush=1)}update(t){let e=this.G,n=e.world,i=e.p,r=this.G.R.g,o=e.mode==="play",a=e.t;this.cd=Math.max(0,(this.cd||0)-t),this.fl=Math.max(0,this.fl-t*3.2);let c=this.fl>.75?1:(this.fl/.75)**2;r.uPL.value[0].set(this.pl.x,this.pl.y+.1,this.pl.z,c>.002?24:0),r.uPC.value[0].set(7*c,7.4*c,8*c),this.fly&&(this.fly.position.y=5.4+Math.sin(a*.5)*.25,this.fly.rotation.set(Math.sin(a*.3)*.2,a*.13,.3,"YXZ"));for(let l of this.ph)l.m.position.set(l.q.x,l.q.y+.775,l.q.z),l.m.rotation.y=l.q.a+.2+(l.ring>0&&Math.sin(a*5)>0?Math.sin(a*90)*.03:0);if(o){if(this.pt-=t,this.pt<=0&&this.ph.length&&e.g.met){let l=this.ph.slice().sort((h,u)=>Math.hypot(h.q.x-i.x,h.q.z-i.z)-Math.hypot(u.q.x-i.x,u.q.z-i.z))[0];Math.hypot(l.q.x-i.x,l.q.z-i.z)<34?(l.ring=16,this.pt=80+Math.random()*70):this.pt=8}for(let l of this.ph)l.ring>0&&(l.ring-=t,l.b=(l.b||0)-t,l.b<=0&&(l.b=3,e.snd.at("bell",l.m.position,1.8),e.snd.at("bell",l.m.position,1.8,.55)));if(this.call){let l=this.call;l.t-=t,l.t<=0&&(l.i>=l.l.length?(this.call=null,e.snd.play("latch",.6)):(e.tip(l.l[l.i++]),e.snd.clip("mutter",null,.5,1.25),l.t=3.6))}if(this.hug)return this.hold(t);if(!(i.hide||e.fix))for(let l of this.man)this.doll(l,t)}}doll(t,e){let n=this.G,i=n.world,r=n.p,o=i.nav;if(t.down>0){t.down-=e,t.fall=Math.min(1,(t.fall||0)+e*2.6),t.m.rotation.set(t.fall*t.fall*1.5,t.a,0,"YXZ"),t.down<=0&&(this.seen(t)?t.down=1:(t.fall=0,this.home(t)));return}let a=Math.hypot(t.x-r.x,t.z-r.z),c=Math.abs(t.y-r.y);if(!n.done||a>19||c>3)return;if(this.seen(t)){t.still=.12;return}if((t.still=(t.still||0)-e)>0||(t.rp=(t.rp||0)-e,(!t.path||t.rp<=0)&&(t.rp=.7,t.path=i.path(i.node(t.x,t.y,t.z,0,4),i.node(r.x,r.y,r.z,0,4),0),t.i=0,t.path&&t.path.length>60&&(t.path=null)),!t.path))return;let l=r.x,h=r.z;for(;t.i<t.path.length-1&&Math.hypot(o.x[t.path[t.i]]-t.x,o.z[t.path[t.i]]-t.z)<.45;)t.i++;a>1.6&&t.i<t.path.length&&(l=o.x[t.path[t.i]],h=o.z[t.path[t.i]]);let u=l-t.x,f=h-t.z,d=Math.hypot(u,f)||1,g=Math.min(d,3.1*e);t.x+=u/d*g,t.z+=f/d*g;let x=i.ground(t.x,t.y+.8,t.z,1.8);if(x&&(t.y=x.y),t.a=Math.atan2(r.x-t.x,r.z-t.z),t.st+=g,t.st>.75&&(t.st=0,n.snd.at("knock1",t,.8),t.k=Math.floor(Math.random()*4),t.m.geometry=i.pg["man"+t.k]),t.m.position.set(t.x,t.y,t.z),t.m.rotation.set(0,t.a,0),t.m.userData.t=0,i.light(t.m,e),a<.95&&c<1){this.hug={m:t,t:0},t.k=1,t.m.geometry=i.pg.man1,n.snd.play("scream",.6),n.shake(.9),n.trip=Math.max(n.trip,.8),n.hold=null,n.noise(40);let m=n.g;m.act==="away"&&(m.cool=Math.min(m.cool,5))}}hold(t){let e=this.hug,n=this.G,i=n.p,r=e.m;e.t+=t,n.keys={};let o=Math.atan2(-(r.x-i.x),-(r.z-i.z)),a=Math.min(1,t*12);i.yaw+=Math.atan2(Math.sin(o-i.yaw),Math.cos(o-i.yaw))*a,i.pitch+=(0-i.pitch)*a,Math.hypot(r.x-i.x,r.z-i.z)>.62&&(r.x+=(i.x-r.x)*a*.3,r.z+=(i.z-r.z)*a*.3),r.m.position.set(r.x+Math.sin(e.t*60)*.012,r.y,r.z),r.m.rotation.set(0,Math.atan2(i.x-r.x,i.z-r.z),Math.sin(e.t*43)*.04),e.t>1.25&&(this.hug=null,n.torch=0,n.bat=Math.max(0,n.bat-.12),n.black=.8,n.snd.play("off",.5),this.home(r),n.tip("\u0424\u043E\u043D\u0430\u0440\u0438\u043A \u043F\u043E\u0433\u0430\u0441. \u041E\u043D\u043E \u044D\u0442\u043E \u0441\u043B\u044B\u0448\u0430\u043B\u043E"))}home(t){let e=this.G.world;Object.assign(t,{x:t.hx,y:t.hy,z:t.hz,path:null,fall:0,down:0}),t.m.position.set(t.x,t.y,t.z),t.m.rotation.set(0,t.a,0),e.light(t.m,0,1)}seen(t){let e=this.G,n=e.R.cam,i=0;for(let r of[.4,1.1,1.65])kc.set(t.x,t.y+r,t.z).project(n),Math.abs(kc.x)<1.12&&Math.abs(kc.y)<1.15&&kc.z<1&&e.world.los(e.eye,kd.set(t.x,t.y+r,t.z),0)&&i++;return i>0}block(t,e){for(let n of this.man)if(!n.down&&Math.abs(n.y-t.y)<1.5){let i=t.x-n.x,r=t.z-n.z,o=Math.hypot(i,r),a=e+.24;o<a&&o>.01&&(t.x+=i/o*(a-o),t.z+=r/o*(a-o))}}};var _i=(s=0,t=0,e=0)=>new L(s,t,e),En=(s,t,e)=>Math.max(t,Math.min(e,s)),An=_i(),gT=_i(),Gc=_i(),x_=_i(),xT=new Zt,Wh="corner-save",y_=[[1,0],[1,0],[2,0],[0,1],[0,1],[1,0],[0,2],[1,0],[0,2],[2,3],[0,3],[2,0]],Wc=class{constructor(t,e){this.R=t,this.snd=e,this.world=new Lc,this.eye=_i(),this.fwd=_i(0,0,-1),this.dir=_i(0,0,-1),this.td=_i(0,0,-1),this.keys={},this.mode="cover",this.opts={sens:1,gain:1.25,lines:720},this.done=0,this.lit=0,this.time=0,this.sh=0,this.trip=0,this.fear=0,this.pow=1,this.flick=0,this.p=this.fresh(),this.zs=new Float32Array(12).fill(1),this.zt=Array.from({length:12},()=>({t:0,on:1})),this.bat=1,this.spare=0,this.box={on:null,push:(n,i,r)=>{this.hold!==n&&(n.vx+=En(i*9,-1,1),n.vz+=En(r*9,-1,1))}}}fresh(){return{x:0,y:0,z:6.4,vx:0,vz:0,vy:0,yaw:Math.PI*0,pitch:0,duck:0,stam:1,sp:0,hide:null,under:0,swim:0,step:0,land:0,gnd:1}}async load(t){await this.world.load(this.R),this.g=new Oc(this,await t),this.x=new Vc(this),this.x.reset(null),this.R.dust()}saved(){try{let t=JSON.parse(localStorage.getItem(Wh));return t&&t.v===2?t:null}catch{return null}}save(){try{localStorage.setItem(Wh,JSON.stringify({v:2,done:this.world.pan.map(t=>t.done),at:this.at,time:this.time,deaths:this.deaths,met:this.g.met,bat:this.bat,spare:this.spare,x:this.x.save()}))}catch{}}wipe(){try{localStorage.removeItem(Wh)}catch{}}start(t){let e=this.world;if(e.reset(),e.dirty=1,e.lights=[],this.p=this.fresh(),this.time=t?.time||0,this.deaths=t?.deaths||0,this.bat=Math.max(.35,t?.bat??1),this.spare=t?.spare||0,this.at=t?.at??-1,this.done=0,e.pan.forEach((n,i)=>{n.done=t?.done?.[i]||0,n.n=0,this.done+=n.done}),this.x.reset(t?.x),this.at>=0){let n=e.pan[this.at];Object.assign(this.p,{x:n.x+Math.sin(n.a)*1.3,y:n.y,z:n.z+Math.cos(n.a)*1.3,yaw:n.a+Math.PI})}this.power=0,this.pow=1,this.cut=0,this.leave=0,this.fix=null,this.rum=null,this.hold=null,this.torch=1,this.trip=0,this.fear=0,this.sh=0,this.black=1,this.g.met=t?.met||0,this.g.dark=[],this.g.away(this.at<0&&!this.g.met?14:18),this.first=this.at<0&&!t,this.mode="play",this.done===3&&this.final(1),this.hint=this.first?0:9,this.ht=1.2}tip(t){this.ui?.tip(t)}seen(){this.trip=Math.max(this.trip,.75),this.fear=1,this.shake(.7),this.snd.play("sub",1)}pulse(t,e){let n={step:[.05,0],run:[.16,0],stomp:[1,1],hit:[.8,.6],scare:[.9,.4],pant:[.1,0]}[t]||[.4,0];n[0]*e>.015&&this.shake(Math.min(1.5,n[0]*e)),n[1]&&(this.kick=Math.min(1,(this.kick||0)+n[1]*e*.6)),this.onpulse?.(t,e)}zones(t){let e=this.R.g.uZP.value;for(let n=0;n<12;n++){let[i,r]=y_[n],o=this.zt[n],a=r&&this.world.pan[r-1]?.done,c=1;i===0&&(c=a?1:0),i===2&&!a&&(o.t-=t,o.t<=0&&(o.on=o.on?0:1,o.t=o.on?Math.random()<.3?2+Math.random()*7:.05+Math.random()*.3:Math.random()<.25?.8+Math.random()*2.6:.04+Math.random()*.16),c=o.on?.85:.04),a&&o.k!==r&&(o.k=r,o.b=1.4),o.b>0&&(o.b-=t,c=Math.random()<.5?1:.1),this.zs[n]=c,e[n]+=(c-e[n])*Math.min(1,t*26)}}shake(t){this.sh=Math.min(1.6,Math.max(this.sh,t))}stomp(t,e,n){let i=Math.hypot(t.x-this.eye.x,t.y-this.eye.y,t.z-this.eye.z),r=e*(n.act==="hunt"?1.25:.8);this.snd.clip("stomp",t,1.25*r,.72+Math.random()*.12),Math.random()<.5&&this.snd.clip("creak",t,.32*r,.8+Math.random()*.5),this.snd.at("rumble",t,1.5*r),this.pulse("stomp",r*.72/(1+i*i*.014)),i<9&&(this.flick=Math.max(this.flick,.12*r))}lookAt(t){An.subVectors(t,this.eye);let e=An.length();return An.divideScalar(e).dot(this.dir)>.6}noise(t,e=this.p){this.g.hear(e.x,e.y,e.z,t)}target(){if(this.p.hide||this.fix||this.hold||this.x.hug)return null;let t=this.x.target(this.eye,this.dir,2.5);if(t)return t;let e=this.world.pick(this.eye,this.dir,2.5);if(e&&e.kind==="move"&&e.q.loot!==void 0&&!e.q.done&&(e.kind="search"),!e||e.d>1.2)for(let n of this.world.doors){if(n.hp<=0||n.t<.5)continue;let i=n.x-this.p.x,r=n.z-.52-this.p.z,o=Math.hypot(i,r);if(this.p.y<1&&o<1.7&&o>.55&&(i*this.fwd.x+r*this.fwd.z)/o>.86)return{kind:"door",q:n,d:o}}return!e||e.kind==="panel"&&e.q.done?null:e}use(){let t=this.p,e=this.world,n=this.snd;if(this.fix)return this.hit();if(t.hide){let o=t.hide;t.hide=null,Object.assign(t,{x:o.x+Math.sin(o.a)*.85,z:o.z+Math.cos(o.a)*.85,y:o.y}),n.play("latch",.7),this.noise(4);return}if(this.hold){this.hold=null,n.play("thud",.3);return}let i=this.target();if(!i)return;let r=i.q;if(i.kind==="note"){let o=r.m;return this.R.scene.remove(o),this.x.paper=this.x.paper.filter(a=>a!==r),this.x.read(r.i)}if(i.kind==="batt")return this.x.grabFree(r);if(i.kind==="phone")return this.x.answer(r);if(i.kind==="search"){this.rum={q:r,t:0},t.vx=t.vz=0,n.play("drag",.5);return}if(i.kind==="panel"&&!r.fused)if(this.x.fuse>0)this.x.fuse--,r.fused=1,n.play("latch",1.2),this.save();else return n.play("no"),this.tip("\u0413\u043D\u0435\u0437\u0434\u043E \u043F\u0443\u0441\u0442\u043E\u0435. \u041F\u0440\u0435\u0434\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u0435\u043B\u0438 \u043B\u0435\u0436\u0430\u0442 \u0432 \u0441\u0442\u043E\u043B\u0430\u0445 \u0438 \u0448\u043A\u0430\u0444\u0430\u0445");i.kind==="door"?(r.stuck=0,r.open=r.t>.5?0:1,n.at("door",{x:r.x,y:1,z:r.z},1),r.open||setTimeout(()=>n.at("latch",{x:r.x,y:1,z:r.z},.8),480),this.noise(6),setTimeout(()=>{r.stuck&&this.mode==="play"&&this.tip("\u0414\u0432\u0435\u0440\u044C \u0443\u043F\u0438\u0440\u0430\u0435\u0442\u0441\u044F \u0432 \u043C\u0435\u0431\u0435\u043B\u044C")},700)):i.kind==="move"?(this.hold=r,this.hd=En(Math.hypot(r.x-t.x,r.z-t.z),.8,1.7),n.play("drag",.6)):i.kind==="locker"?(t.hide=r,t.yaw=r.a+Math.PI,t.pitch=0,t.vx=t.vz=0,this.torch0=this.torch,this.torch=0,n.play("latch",.8),this.noise(3)):i.kind==="panel"&&(this.fix={q:r,x:0,s:1,z:.3+Math.random()*.4,w:.17,n:r.n||0},t.vx=t.vz=0,n.play("click",.6))}hit(){let t=this.fix,e=t.q;if(Math.abs(t.x-t.z)<t.w/2+.012){if(t.n++,e.n=t.n,this.snd.play("latch",1),this.snd.play("beep",.8),this.flick=.25,t.n>=4){this.fix=null,e.done=1,this.done++,this.at=this.world.pan.indexOf(e),this.snd.play("lamps"),this.snd.play("gong",.6),setTimeout(()=>this.snd.play("lamps",.8),700),this.shake(.25),this.noise(16),this.save(),this.g.cool=Math.min(this.g.cool,13),this.done===3?this.final():this.tip(["\u0414\u0430\u043B\u044C\u043D\u044F\u044F \u043F\u043E\u043B\u043E\u0432\u0438\u043D\u0430 \u0437\u0430\u043B\u0430 \u0441\u043D\u043E\u0432\u0430 \u0441\u0432\u0435\u0442\u0438\u0442\u0441\u044F","\u0421\u0432\u0435\u0442 \u0432 \u0441\u0432\u043E\u0434\u0447\u0430\u0442\u043E\u043C \u043A\u043E\u0440\u0438\u0434\u043E\u0440\u0435 \u0438 \u043D\u0430 \u0434\u043D\u0435 \u043A\u043E\u043B\u043E\u0434\u0446\u0430","\u0421\u0432\u0435\u0442 \u0443 \u0431\u0430\u0441\u0441\u0435\u0439\u043D\u043E\u0432"][this.at]);return}t.z=.15+Math.random()*.7,t.w=[.17,.15,.13,.11][t.n]}else this.snd.play("zap",1),this.shake(.35),this.flick=.6,this.noise(24),t.n=Math.max(0,t.n-1),e.n=t.n,this.tip("\u0418\u0441\u043A\u0440\u0430. \u042D\u0442\u043E \u0431\u044B\u043B\u043E \u0441\u043B\u044B\u0448\u043D\u043E \u0434\u0430\u043B\u0435\u043A\u043E")}final(t){this.power=1,this.cut=.01,t||(this.snd.play("off",1.3),this.tip("\u041B\u0438\u0444\u0442 \u043F\u043E\u0434 \u0442\u043E\u043A\u043E\u043C. \u0411\u0435\u0433\u0438 \u043A \u043D\u0435\u043C\u0443")),this.g.cool=Math.min(this.g.cool,7)}dead(){this.mode==="dying"&&(this.mode="dead",this.deaths++,this.save(),this.black=1,this.ui?.dead())}move(t){let e=this.p,n=this.world,i=this.keys,r=this.snd,o=Math.sin(e.yaw),a=Math.cos(e.yaw),c=(i.fwd?1:0)-(i.back?1:0),l=(i.right?1:0)-(i.left?1:0),h=Math.hypot(c,l)||1;c/=h,l/=h,this.fix&&((c||l)&&(this.fix=null),c=l=0),this.rum&&((c||l)&&(this.rum=null),c=l=0);let u=e.x>Fe.x0&&e.x<Fe.x1&&e.z>Fe.z0&&e.z<Fe.z1,f=u?ps-e.y:0;e.swim=u&&f>1.15?1:0;let d=e.duck>.3?n.roof(e.x,e.y+.5,e.z,1.5)+.5:9,g=i.crouch&&!e.swim||d<1.72?1:0;e.duck+=(g-e.duck)*Math.min(1,t*9);let x=i.run&&c>0&&e.duck<.4&&e.stam>0&&!this.hold&&!e.tired;e.stam=En(e.stam+(x&&(c||l)?-t/7.5:t/(e.sp>.5?12:8)),0,1),e.stam<=0&&(e.tired||r.play("gasp",1.3),e.tired=1),e.stam>.35&&(e.tired=0),e.run=x&&(c||l)?1:0;let m=x?5:e.tired?2.2:2.85;m*=1-e.duck*.52,this.hold&&(m*=this.hold.kd==="cabinet"?.38:.62),e.swim?m=2.1:f>.3&&(m*=.65);let p=(-o*c+a*l)*m,y=(-a*c-o*l)*m,v=Math.min(1,t*(e.gnd?11:e.swim?4:2));if(e.vx+=(p-e.vx)*v,e.vz+=(y-e.vz)*v,e.x+=e.vx*t,e.z+=e.vz*t,e.swim){let w=(i.jump?1:0)-(i.crouch?1:0),R=w>0?1.7:w<0?-1.7:e.y+1.62<ps-.25?.7:0;e.vy+=(R-e.vy)*Math.min(1,t*3),e.y+=e.vy*t;let S=ps+.16-1.62;if(e.y>S&&(e.y=S,e.vy=Math.min(0,e.vy)),(c||l)&&Math.random()<t*1.6&&r.play("swim",1),c>0||i.jump){let b=n.ground(e.x-o*.62,1.2,e.z-a*.62,1.6);b&&Math.abs(b.y)<.15&&e.y>ps-2.1&&(e.up={t:0,x0:e.x,y0:e.y,z0:e.z,x:e.x-o*.75,y:b.y,z:e.z-a*.75})}}if(e.up){let w=e.up;w.t+=t/.62;let R=Math.min(1,w.t);e.x=w.x0+(w.x-w.x0)*R*R,e.z=w.z0+(w.z-w.z0)*R*R,e.y=w.y0+(w.y-w.y0)*Math.min(1,R*1.5),e.vx=e.vz=e.vy=0,R>=1&&(e.up=null,r.play("splash",.4));return}let _=1.74-e.duck*.82,M=.27,T=e.duck>.5?.34:.42;if(e.swim||(i.jump&&e.gnd&&e.duck<.3&&!this.hold&&(e.vy=3.5,e.gnd=0,i.jump=!1,this.noise(4)),e.vy-=t*11.5,e.y+=e.vy*t),n.solid(e,M+.04,_,this.box),this.x.block(e,M),n.capsule(e,M,T+M,_-M),e.swim)e.wet||(r.play("splash",1.2),this.noise(12));else{let w=e.y,R=n.ground(e.x,e.y+Math.min(1,_*.7),e.z,3),S=R?R.y:-99,b=R?.m||"hard";this.box.on&&this.box.on.y+this.box.on.h>S&&e.y>this.box.on.y+this.box.on.h-.32&&(S=this.box.on.y+this.box.on.h,b="wood"),S>-90&&e.y<=S+(e.gnd&&e.vy<=0?.3:.001)?(!e.gnd&&e.vy<-4&&(r.play("step",1.6,0,b),e.land=Math.min(.3,-e.vy*.03),this.noise(9),e.vy<-10&&(this.sh=1)),e.y=S>w+.02?Math.min(S,w+t*5.5):S,e.vy=0,e.gnd=1):e.gnd=0,f>.1&&e.vy<-1&&!e.wet&&(r.play("splash",1),this.noise(10)),e.mat=b,e.y<-14&&Object.assign(e,{x:0,y:0,z:5})}if(e.wet=f>.1?1:0,e.sp=Math.hypot(e.vx,e.vz),e.gnd&&e.sp>.4){e.step+=e.sp*t;let w=x?1.3:e.duck>.5?.8:.82;e.L=w,e.step>w&&(e.step-=w,e.foot=-(e.foot||1),this.pulse(x?"run":"step",1),x&&r.play("rumble",.055),r.play("step",(x?2:e.duck>.5?.35:1)*1.1,e.foot*.12,f>.1?"hard":e.mat),f>.1&&r.play("swim",.8),this.noise(x?15:e.duck>.5?1.5:6))}if(this.hold){let w=this.hold,R=e.x-o*this.hd,S=e.z-a*this.hd,b=R-w.x,C=S-w.z,P=Math.hypot(b,C),U=Math.min(P,t*(w.kd==="cabinet"?1.5:2.6));P>.01&&n.shove(w,b/P*U,C/P*U,0)&&U>t*.3&&(this.dg=(this.dg||0)-t,this.dg<=0&&(this.dg=.16,r.at("drag",w,w.kd==="chair"?.5:1),this.noise(w.kd==="chair"?5:9))),(P>1.5||Math.abs(w.y-e.y)>.8)&&(this.hold=null)}}spin(t){let e=this.hold;e&&(this.world.shove(e,0,0,t),this.snd.play("drag",.5))}update(t){let e=this.p,n=this.world,i=this.R.g,r=this.R.fx,o=this.g,a=this.snd,c=this.mode==="play";if(this.t=(this.t||0)+t,i.uTime.value=this.t%1e3,c){if(this.time+=t,!e.hide)for(let p=t;p>0;p-=1/60)this.move(Math.min(p,1/60));if(this.fix){let p=this.fix,y=(.62+p.n*.13)*p.s;p.x+=y*t,p.x>1&&(p.x=2-p.x,p.s=-1),p.x<0&&(p.x=-p.x,p.s=1)}this.power&&n.lift<1&&!this.leave&&Math.hypot(e.x,e.z+44)<12&&e.y<1&&(n.lift||(a.at("ding",{x:0,y:1.5,z:-44},2.4),a.at("lift",{x:0,y:1.5,z:-44},2)),n.lift=Math.min(1,n.lift+t*.55)),this.power&&e.z<-44.55&&Math.abs(e.x)<1.7&&(this.leave+=t,this.leave>.5&&(n.lift=Math.max(.001,n.lift-t*.8)),this.leave>2.6&&(this.mode="won",this.wipe(),a.play("win",.8),this.ui?.won()))}if(c&&this.rum){let p=this.rum;p.t+=t,Math.random()<t*9&&a.play("drag",.35),p.t>.9&&(this.rum=null,this.noise(5),this.x.take(p.q))}if(this.zones(t),this.eyes(t),this.x.update(t),n.update(t,this),o.update(t),this.mode==="dying"){An.subVectors(o.head,this.eye);let p=Math.atan2(-An.x,-An.z),y=Math.min(1,t*10);e.yaw+=Math.atan2(Math.sin(p-e.yaw),Math.cos(p-e.yaw))*y,e.pitch+=(Math.atan2(An.y,Math.hypot(An.x,An.z))-e.pitch)*y,o.at>.75&&(this.black=Math.min(1,(this.black||0)+t*2.2))}n.relight(t,this.eye),n.sampleAt(e.x,e.y+.2,e.z,Gc,x_);let l=ds(i.uZP.value,e.x,e.y+1,e.z);this.zone=l;for(let p of i.uDark.value)p.w>.1&&(l*=En((Math.hypot(p.x-e.x,p.y-e.y-1,p.z-e.z)/p.w-.1)/.9,0,1));this.lit=En((Gc.x+Gc.y+Gc.z)*l*this.pow*1.4,0,1);let h=o.on&&o.d<26&&this.lookAt(o.head)&&n.los(this.eye,o.head,0),u=o.on?En(1-o.d/14,0,1):0;this.trip=En(this.trip+t*(h?.16+u*.25:-.045),0,1);let f=o.on&&["hunt","reach"].includes(o.act)?.55+u*.45:u*.5;this.fear+=(f-this.fear)*Math.min(1,t*2),this.hb=(this.hb||0)-t*(1+this.fear*1.4),this.fear>.15&&this.hb<=0&&c&&(this.hb=1.05,a.play("heart",this.fear*1.1)),this.flick=Math.max(0,this.flick-t),Math.random()<t*.05&&(this.flick=.1+Math.random()*.3),this.cut>0&&(this.cut+=t);let d=this.cut?this.cut<1.6?Math.random()<.3?.5:0:.2:1;this.pow+=(d*(this.flick>0?.45+Math.random()*.55:1)-this.pow)*Math.min(1,t*22),i.uPow.value=this.pow,i.uTrip.value=this.trip*this.trip,i.uUnder.value=this.eye.y<ps-.02&&e.x>Fe.x0&&e.x<Fe.x1&&e.z>Fe.z0&&e.z<Fe.z1?1:0,e.under=i.uUnder.value,a.under(e.under);let g=this.lit*.1;i.uFogC.value.set(.016+g*.7,.0145+g*.6,.01+g*.34),r.uTrip2.value=this.trip**3*.55,r.uFear.value=this.fear*.8,this.black=this.mode==="play"?Math.max(0,this.black-t*.9):this.black,r.uFadeK.value=this.mode==="won"?Math.min(1,this.wf=(this.wf||0)+t*.5):this.mode==="cover"?0:this.black||0;let x=Math.hypot(this.eye.x,this.eye.z),m=99;for(let p of dr){if(ds(this.zs,p.x,p.y-1,p.z)<.3)continue;let y=Math.hypot(p.x-this.eye.x,p.y-this.eye.y,p.z-this.eye.z);y<m&&(m=y)}if(a.set("hum",En(.05-m*.0045,.004,.05)*this.pow),a.set("dark",.03+this.fear*.12),a.set("low",.035+(1-this.lit)*.03),a.set("air",.03),c){this.torch&&!e.hide&&(this.bat=Math.max(0,this.bat-t/165),this.bat<=0&&(this.spare>0?(this.spare--,this.bat=1,this.dead2=.7,a.play("click"),this.tip("\u041F\u043E\u0441\u0442\u0430\u0432\u0438\u043B \u043D\u043E\u0432\u0443\u044E \u0431\u0430\u0442\u0430\u0440\u0435\u0439\u043A\u0443")):(this.torch=0,a.play("click"),this.tip("\u0411\u0430\u0442\u0430\u0440\u0435\u0439\u043A\u0430 \u0441\u0435\u043B\u0430. \u0418\u0449\u0438 \u043D\u043E\u0432\u0443\u044E \u0432 \u0441\u0442\u043E\u043B\u0430\u0445 \u0438 \u0448\u043A\u0430\u0444\u0430\u0445")))),this.dead2=Math.max(0,(this.dead2||0)-t);let y=1-e.stam,v=e.tired?1:En((y-.25)*1.35,0,1);this.tire=(this.tire||0)+(v-(this.tire||0))*Math.min(1,t*(v>(this.tire||0)?3:.55)),this.ht2=(this.ht2||0)-t,this.tire>.12&&this.ht2<=0&&!e.under&&(this.ht2=1.25-this.tire*.55,a.play("huff",.45+this.tire*1.25,0,this.tire),this.pulse("pant",this.tire*1.6),this.br=1),this.br=Math.max(0,(this.br||0)-t*1.5),this.wh=(this.wh??9)-t*(1+this.trip*2.5+(this.lit<.12?1.2:0)+u*2),this.wh<=0&&(this.wh=7+Math.random()*12,a.play("hush1",.55+this.trip*.8+u*.5))}else this.tire=(this.tire||0)*.98;if(r.uTire.value=(this.tire||0)*(.42+.3*Math.sin((this.br||0)*Math.PI)),c&&Math.random()<t*.045){let p=Math.random()*6.3,y=14+Math.random()*20;a.clip(["creak","stomp","creak","mutter","gurgle"][Math.floor(Math.random()*5)],{x:e.x+Math.cos(p)*y,y:e.y+3,z:e.z+Math.sin(p)*y},.7,.5+Math.random()*.3)}this.hint<5&&c&&(this.ht-=t,this.ht<=0&&(this.tip(["\u0412\u044B\u0431\u0435\u0440\u0438\u0441\u044C \u0438\u0437 \u043A\u043E\u043C\u043D\u0430\u0442\u044B: WASD, \u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C\u0441\u044F \u043C\u044B\u0448\u044C\u044E \u0438\u043B\u0438 \u0442\u0430\u0447\u043F\u0430\u0434\u043E\u043C","\u041D\u0443\u0436\u043D\u043E \u043E\u0436\u0438\u0432\u0438\u0442\u044C \u0442\u0440\u0438 \u0449\u0438\u0442\u043A\u0430. \u041F\u043B\u0430\u043D \u044D\u0442\u0430\u0436\u0430 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442 M","E \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442, \u043E\u0431\u044B\u0441\u043A\u0438\u0432\u0430\u0435\u0442 \u0438 \u0434\u0432\u0438\u0433\u0430\u0435\u0442. \u0412 \u0448\u043A\u0430\u0444\u0447\u0438\u043A \u043C\u043E\u0436\u043D\u043E \u0441\u043F\u0440\u044F\u0442\u0430\u0442\u044C\u0441\u044F","Q \u044D\u0442\u043E \u0432\u0441\u043F\u044B\u0448\u043A\u0430: \u043E\u043D\u0430 \u0441\u043B\u0435\u043F\u0438\u0442 \u0435\u0433\u043E, \u043D\u043E \u043F\u043B\u0451\u043D\u043A\u0438 \u043C\u0430\u043B\u043E","Shift \u0431\u0435\u0436\u0438\u0442, C \u043F\u0440\u0438\u0433\u0438\u0431\u0430\u0435\u0442\u0441\u044F, F \u0433\u0430\u0441\u0438\u0442 \u0444\u043E\u043D\u0430\u0440\u0438\u043A"][this.hint++]),this.ht=9))}eyes(t){let e=this.p,n=this.R,i=n.g,r=n.cam;e.land=Math.max(0,e.land-t*.9);let o=1.62-e.duck*.78,a=Math.min(1,e.sp/3),c=(e.foot>0?0:1)+e.step/(e.L||.82),l=e.gnd?Math.sin(e.step/(e.L||.82)*Math.PI)*a:0,h=e.gnd?Math.sin(c*Math.PI)*a:0;this.rk=(this.rk||0)+((e.run?1:0)-(this.rk||0))*Math.min(1,t*5),this.sy=(this.sy||0)+(h-(this.sy||0))*Math.min(1,t*12),this.kick=Math.max(0,(this.kick||0)-t*2.6);let u=this.rk,f=this.tire||0,d=this.sy;this.bb=(this.bb||0)+(l-(this.bb||0))*Math.min(1,t*14),this.sh=Math.max(0,this.sh-t*1.7*(.4+this.sh));let g=this.sh*this.sh,x=this.t*37,m=f*f*.01,p=Math.sin((this.br||0)*Math.PI)*f;if(e.hide){let w=e.hide,R=Math.atan2(Math.sin(e.yaw-w.a-Math.PI),Math.cos(e.yaw-w.a-Math.PI));e.yaw=w.a+Math.PI+En(R,-.62,.62),e.pitch=En(e.pitch,-.4,.35),this.eye.set(w.x+Math.sin(w.a)*.06,w.y+1.615+Math.sin(this.t*1.7)*.006,w.z+Math.cos(w.a)*.06),e.x=w.x,e.z=w.z,e.y=w.y}else this.mode!=="cover"&&this.eye.set(e.x,this.ey=e.y+o-Math.abs(this.bb)*(.032+u*.055)-(this.kick||0)*.05+p*.022-Math.sin(Math.min(1,e.land*4)*Math.PI)*.12,e.z);r.position.copy(this.eye),!e.hide&&this.mode!=="cover"&&(r.position.x+=Math.cos(e.yaw)*d*(.018+u*.05),r.position.z-=Math.sin(e.yaw)*d*(.018+u*.05)),r.position.x+=Math.sin(x*1.1)*g*.05,r.position.y+=Math.sin(x*1.7)*g*.07,r.position.z+=Math.cos(x*.9)*g*.05,r.rotation.set(e.pitch-Math.abs(this.bb)*u*.02+p*.016+Math.sin(x*.61)*m-(this.kick||0)*.018+Math.sin(x*1.3)*g*.035+this.trip**3*Math.sin(this.t*.8)*.03,e.yaw+d*u*.012+Math.cos(x*.47)*m+Math.sin(x)*g*.02,Math.sin(x*.8)*g*.04-d*(.004+u*.022)+Math.sin(this.t*1.9)*f*.016+this.trip**3*Math.sin(this.t*.6)*.09,"YXZ");let y=72+this.fear*5+(e.sp>3.6?4:0);Math.abs(r.fov-y)>.05&&this.mode!=="cover"&&(r.fov+=(y-r.fov)*Math.min(1,t*4),r.updateProjectionMatrix()),this.dir.set(0,0,-1).applyEuler(r.rotation),this.fwd.copy(this.dir).setY(0).normalize(),this.dir2=this.dir2||_i(),this.dir2.copy(this.dir).addScaledVector(An.set(Math.cos(e.yaw),0,-Math.sin(e.yaw)),-d*u*.09).y-=Math.abs(this.bb)*u*.1,this.td.lerp(this.dir2,Math.min(1,t*13)).normalize(),i.uFD.value.copy(this.td),i.uFD.value.y-=.02,An.set(Math.cos(e.yaw),0,-Math.sin(e.yaw)),i.uFP.value.copy(r.position).addScaledVector(An,.2).addScaledVector(this.td,.05),i.uFP.value.y-=.2;let v=this.g,_=v?.on&&v.d<9&&Math.random()<.1*(1-v.d/9)?.15:1;this.tl=(this.tl||0)+((this.torch&&!e.hide?1:0)-(this.tl||0))*Math.min(1,t*20);let M=this.bat<.22?Math.random()<.1+(.22-this.bat)*1.4?.12:.45+this.bat*2:1,T=this.tl*2.7*_*M*(this.dead2>0?0:1);i.uFC.value.set(T,T*.92,T*.76),T<.02&&i.uFC.value.set(0,0,0),Object.assign(this.snd.ear,{x:this.eye.x,y:this.eye.y,z:this.eye.z,yaw:e.yaw+Math.PI})}};var Qn=s=>document.getElementById(s),__={move:{desk:"\u0432\u0437\u044F\u0442\u044C\u0441\u044F \u0437\u0430 \u0441\u0442\u043E\u043B",chair:"\u0432\u0437\u044F\u0442\u044C\u0441\u044F \u0437\u0430 \u0441\u0442\u0443\u043B",cabinet:"\u0432\u0437\u044F\u0442\u044C\u0441\u044F \u0437\u0430 \u0448\u043A\u0430\u0444"}},Xc=class{constructor(t){this.G=t,t.ui=this,this.el={q:Qn("quest"),p:Qn("prompt"),c:Qn("cross"),f:Qn("fix"),t:Qn("tip"),s:Qn("stam"),b:Qn("slats"),i:Qn("items"),panel:Qn("panel")}}tip(t){let e=this.el.t;e.textContent=t,e.classList.add("on"),clearTimeout(this.tt),this.tt=setTimeout(()=>e.classList.remove("on"),4600)}text(t,e){t.dataset.s!==e&&(t.dataset.s=e,t.innerHTML=e)}tick(){let t=this.G,e=this.el,n=t.p,i=t.target(),r=t.world,o="";n.hide?o="<b>E</b> \u0432\u044B\u043B\u0435\u0437\u0442\u0438":t.hold?o="<b>E</b> \u043E\u0442\u043F\u0443\u0441\u0442\u0438\u0442\u044C, <b>Q</b> \u0438 <b>R</b> \u043F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u044C":n.up?o="":i&&(o=`<b>E</b> ${i.kind==="door"?i.q.t>.5?"\u0437\u0430\u043A\u0440\u044B\u0442\u044C \u0434\u0432\u0435\u0440\u044C":"\u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0434\u0432\u0435\u0440\u044C":i.kind==="locker"?"\u0441\u043F\u0440\u044F\u0442\u0430\u0442\u044C\u0441\u044F":i.kind==="note"?"\u043F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u044C":i.kind==="batt"?"\u0432\u0437\u044F\u0442\u044C \u0431\u0430\u0442\u0430\u0440\u0435\u0439\u043A\u0443":i.kind==="phone"?"\u0432\u0437\u044F\u0442\u044C \u0442\u0440\u0443\u0431\u043A\u0443":i.kind==="search"?i.q.kd==="desk"?"\u043E\u0431\u044B\u0441\u043A\u0430\u0442\u044C \u0441\u0442\u043E\u043B":"\u043E\u0431\u044B\u0441\u043A\u0430\u0442\u044C \u0448\u043A\u0430\u0444":i.kind==="panel"?i.q.fused||t.x.fuse?"\u0447\u0438\u043D\u0438\u0442\u044C \u0449\u0438\u0442\u043E\u043A":"\u0449\u0438\u0442\u043E\u043A \u0431\u0435\u0437 \u043F\u0440\u0435\u0434\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u0435\u043B\u044F":__.move[i.q.kd]}`),this.text(e.p,t.fix||t.x.hug?"":t.rum?"\u0420\u043E\u044E\u0441\u044C":o);let a=Math.ceil(t.bat*5);this.text(e.i,`<span class="bt${a<2?" low":""}">\u0444\u043E\u043D\u0430\u0440\u0438\u043A <em>${'<i class="f"></i>'.repeat(a)}${"<i></i>".repeat(5-a)}</em>${t.spare?`<b>+${t.spare}</b>`:""}</span><span>\u0432\u0441\u043F\u044B\u0448\u043A\u0430 <b>${t.x.film}</b></span>${t.x.fuse?`<span>\u043F\u0440\u0435\u0434\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u0435\u043B\u044C <b>${t.x.fuse}</b></span>`:""}`),e.c.classList.toggle("on",!!i),e.c.hidden=!!t.fix||!!n.hide;let c=r.pan.filter(h=>!h.done);this.text(e.q,t.power?"<b>\u041B\u0438\u0444\u0442 \u0432 \u0431\u043E\u043B\u044C\u0448\u043E\u043C \u0437\u0430\u043B\u0435</b><i>\u0434\u043E\u0431\u0435\u0433\u0438 \u0438 \u0441\u0442\u043E\u0439 \u0432 \u043A\u0430\u0431\u0438\u043D\u0435</i>":`<b>\u0429\u0438\u0442\u043A\u0438 ${t.done} \u0438\u0437 3</b><i>${c.map(h=>h.name).join("<br>")}</i>`),e.s.style.opacity=n.stam<.98?1:0,e.s.firstElementChild.style.transform=`scaleX(${n.stam.toFixed(3)})`,e.s.classList.toggle("low",!!n.tired),e.b.classList.toggle("on",!!n.hide);let l=t.fix;if(e.f.hidden=!l,l){let h=e.f.querySelector(".zone").style;h.left=(l.z-l.w/2)*100+"%",h.width=l.w*100+"%",e.f.querySelector(".pin").style.left=l.x*100+"%",[...e.f.querySelectorAll(".dots i")].forEach((u,f)=>u.classList.toggle("on",f<l.n))}}show(t,e=""){let n=this.el.panel;return n.className=e,n.innerHTML=`<div class="sheet">${t}</div>`,n.hidden=!1,n}close(){this.el.panel.hidden=!0,this.el.panel.innerHTML=""}resume(){this.close(),this.G.mode="play",this.G.capture()}pause(){let t=this.G,e=t.opts;if(t.mode!=="play")return;t.mode="panel",t.release();let n=this.show(`<h2>\u041F\u0430\u0443\u0437\u0430</h2><label>\u0427\u0443\u0432\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C<input type="range" data-k="sens" min=".3" max="3" step=".05" value="${e.sens}"></label><label>\u042F\u0440\u043A\u043E\u0441\u0442\u044C<input type="range" data-k="gain" min=".8" max="2.4" step=".05" value="${e.gain}"></label><label>\u0427\u0451\u0442\u043A\u043E\u0441\u0442\u044C<input type="range" data-k="lines" min="360" max="1080" step="60" value="${e.lines}"></label><div class="acts"><button class="big" data-a="go">\u0414\u0430\u043B\u044C\u0448\u0435</button><button class="mid" data-a="snd">${t.snd.on?"\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A":"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A"}</button><button class="mid" data-a="out">\u0412\u044B\u0439\u0442\u0438</button></div>`);n.oninput=i=>{let r=i.target.dataset.k;r&&(e[r]=+i.target.value,t.apply(),t.R.draw())},n.onclick=i=>{let r=i.target.dataset.a;r==="go"&&this.resume(),r==="snd"&&(i.target.textContent=t.snd.toggle()?"\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A":"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A"),r==="out"&&(t.save(),location.reload())}}map(){let t=this.G,e=t.world.nav,n=t.p;t.mode="panel",t.release();let i=this.show('<h2>\u041F\u043B\u0430\u043D \u044D\u0442\u0430\u0436\u0430</h2><canvas id="plan" width="1500" height="900"></canvas><div class="leg"><span><b>\u0436\u0451\u043B\u0442\u044B\u0439 \u0442\u0440\u0435\u0443\u0433\u043E\u043B\u044C\u043D\u0438\u043A</b> \u044D\u0442\u043E \u0442\u044B</span><span><b>\u043A\u0440\u0430\u0441\u043D\u044B\u0435 \u043A\u0432\u0430\u0434\u0440\u0430\u0442\u044B</b> \u0449\u0438\u0442\u043A\u0438 \u0431\u0435\u0437 \u0442\u043E\u043A\u0430</span><span><b>\u0433\u043E\u043B\u0443\u0431\u044B\u043C</b> \u0432\u043E\u0434\u0430</span><span><b>\u0442\u0435\u043C\u043D\u0435\u0435</b> \u043D\u0438\u0436\u043D\u0438\u0435 \u044D\u0442\u0430\u0436\u0438</span></div><div class="acts"><button class="big" data-a="go">\u0417\u0430\u043A\u0440\u044B\u0442\u044C</button></div>');i.onclick=u=>{u.target.dataset.a&&this.resume()};let r=Qn("plan").getContext("2d"),o=1500/91,a=u=>(u+27)*o,c=u=>(u+48)*o*1;r.canvas.height=Math.round(80*o);let l=[...Array(e.n).keys()].sort((u,f)=>e.y[u]-e.y[f]);for(let u of l){let f=e.y[u],d=e.x[u]>Fe.x0&&e.x[u]<Fe.x1&&e.z[u]>Fe.z0&&e.z[u]<Fe.z1&&f<-.2;r.fillStyle=d?"#2f5d5a":f<-4?"#4a3a20":f<-.6?"#6d5a30":f>3?"#e2cf98":"#a08a4e",r.fillRect(a(e.x[u]-Nn/2)-.5,c(e.z[u]-Nn/2)-.5,Nn*o+1,Nn*o+1)}r.font="700 30px CO, sans-serif",r.textAlign="center";let h=(u,f,d,g="#1a1205")=>{r.fillStyle=g,r.fillText(u,a(f),c(d))};h("\u0411\u043E\u043B\u044C\u0448\u043E\u0439 \u0437\u0430\u043B",0,-14),h("\u0431\u0430\u043B\u043A\u043E\u043D",14,-39.4),h("\u043A\u043E\u043B\u043E\u0434\u0435\u0446",49,9),h("\u0431\u0430\u0441\u0441\u0435\u0439\u043D\u044B",20,16.6,"#d8ece4"),h("\u043D\u0430\u0441\u043E\u0441\u043D\u0430\u044F",32,29.4,"#e9dfc4"),h("\u043B\u0438\u0444\u0442",5.4,-45.2,"#e9dfc4");for(let u of t.world.pan)r.fillStyle=u.done?"#7fae5a":"#c8402a",r.fillRect(a(u.x)-13,c(u.z)-13,26,26),r.strokeStyle="#0b0906",r.lineWidth=4,r.strokeRect(a(u.x)-13,c(u.z)-13,26,26);r.save(),r.translate(a(n.x),c(n.z)),r.rotate(-n.yaw),r.fillStyle="#ffd84a",r.strokeStyle="#0b0906",r.lineWidth=5,r.beginPath(),r.moveTo(0,-24),r.lineTo(16,18),r.lineTo(0,9),r.lineTo(-16,18),r.closePath(),r.stroke(),r.fill(),r.restore()}note(t){let e=this.G;e.mode="panel",e.release();let n=go[t],i=this.show(`<div class="sheetp"><h3>${n[0]}</h3><p>${n[1]}</p></div><div class="acts"><button class="big" data-a="go">\u0414\u0430\u043B\u044C\u0448\u0435</button></div>`,"read");i.onclick=r=>{r.target.dataset.a&&this.resume()}}album(){let t=this.G,e=t.x;t.mode="panel",t.release();let n=this.show(`<h2>\u0410\u043B\u044C\u0431\u043E\u043C</h2><div class="odd">${Gh.map((i,r)=>`<figure>${e.odd[r]?`<img alt="" src="${e.odd[r].length>9?e.odd[r]:""}">`:"<div></div>"}<figcaption>${e.odd[r]?i[0]:"\u043D\u0435 \u0441\u043D\u044F\u0442\u043E"}</figcaption></figure>`).join("")}</div>${e.notes.map(i=>`<p class="nt"><b>${go[i][0]}.</b> ${go[i][1]}</p>`).join("")}<div class="acts"><button class="big" data-a="go">\u0417\u0430\u043A\u0440\u044B\u0442\u044C</button></div>`,"alb");n.onclick=i=>{i.target.dataset.a&&this.resume()}}clock(t){return`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,"0")}`}dead(){let t=this.G;t.release(),setTimeout(()=>{let e=this.show(`<h2>\u041E\u043D\u043E \u0434\u043E\u0442\u044F\u043D\u0443\u043B\u043E\u0441\u044C</h2><p>${t.done?"\u041E\u0436\u0438\u0432\u043B\u0451\u043D\u043D\u044B\u0435 \u0449\u0438\u0442\u043A\u0438 \u043E\u0441\u0442\u0430\u043B\u0438\u0441\u044C \u043F\u043E\u0434 \u0442\u043E\u043A\u043E\u043C, \u0442\u044B \u043E\u0447\u043D\u0451\u0448\u044C\u0441\u044F \u0443 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0433\u043E.":"\u041F\u0440\u044F\u0447\u044C\u0441\u044F \u0432 \u0448\u043A\u0430\u0444\u0447\u0438\u043A\u0430\u0445, \u0432 \u043C\u0430\u043B\u0435\u043D\u044C\u043A\u0438\u0445 \u043A\u043E\u043C\u043D\u0430\u0442\u0430\u0445 \u0434\u0435\u0440\u0436\u0438\u0441\u044C \u043F\u043E\u0434\u0430\u043B\u044C\u0448\u0435 \u043E\u0442 \u0434\u0432\u0435\u0440\u0438, \u0430 \u0432 \u0431\u0430\u0441\u0441\u0435\u0439\u043D\u0435 \u043C\u043E\u0436\u043D\u043E \u043D\u044B\u0440\u043D\u0443\u0442\u044C."}</p><div class="acts"><button class="big" data-a="go">\u041E\u0447\u043D\u0443\u0442\u044C\u0441\u044F</button><button class="mid" data-a="out">\u0412\u044B\u0439\u0442\u0438</button></div>`,"dead");e.onclick=n=>{let i=n.target.dataset.a;i==="go"&&(this.close(),t.start(t.saved()),t.capture()),i==="out"&&location.reload()}},500)}won(){let t=this.G;t.release(),setTimeout(()=>{let e=this.show(`<h2>\u041B\u0438\u0444\u0442 \u043F\u043E\u0435\u0445\u0430\u043B</h2><p>\u0422\u044B \u0432\u044B\u0431\u0440\u0430\u043B\u0441\u044F \u0441 \u044D\u0442\u0430\u0436\u0430 \u0437\u0430 ${this.clock(t.time)}. \u041E\u043D\u043E \u0434\u043E\u0442\u044F\u043D\u0443\u043B\u043E\u0441\u044C \u0434\u043E \u0442\u0435\u0431\u044F \u0440\u0430\u0437: ${t.deaths}. \u0421\u0442\u0440\u0430\u043D\u043D\u043E\u0441\u0442\u0435\u0439 \u0441\u043D\u044F\u0442\u043E: ${Object.keys(t.x.odd).length} \u0438\u0437 8.</p><div class="acts"><button class="big" data-a="go">\u0415\u0449\u0451 \u0440\u0430\u0437</button><button class="mid" data-a="out">\u041D\u0430 \u043E\u0431\u043B\u043E\u0436\u043A\u0443</button></div>`,"won");e.onclick=n=>{let i=n.target.dataset.a;i==="go"&&(this.close(),t.wf=0,t.start(null),t.capture()),i==="out"&&location.reload()}},1800)}};var xs=s=>document.getElementById(s),ki=xs("cv"),Wd=s=>{document.querySelector(".enter p").textContent=s,xs("play").textContent="\u041D\u0435 \u0437\u0430\u043F\u0443\u0441\u0442\u0438\u043B\u043E\u0441\u044C"},nn;try{nn=new Uc(ki)}catch(s){throw Wd("\u042D\u0442\u043E\u0442 \u0431\u0440\u0430\u0443\u0437\u0435\u0440 \u043D\u0435 \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442 3D-\u0433\u0440\u0430\u0444\u0438\u043A\u0443. \u041E\u0442\u043A\u0440\u043E\u0439 \u0438\u0433\u0440\u0443 \u0432 \u0441\u0432\u0435\u0436\u0435\u043C Chrome, Edge, Safari \u0438\u043B\u0438 Firefox \u0438 \u0432\u043A\u043B\u044E\u0447\u0438 \u0430\u043F\u043F\u0430\u0440\u0430\u0442\u043D\u043E\u0435 \u0443\u0441\u043A\u043E\u0440\u0435\u043D\u0438\u0435."),s}var ys=new Fc,Q=new Wc(nn,ys),xr=new Xc(Q);window.game=Q;try{Object.assign(Q.opts,JSON.parse(localStorage.getItem("corner-opts")||"{}"))}catch{}Q.apply=()=>{nn.fx.uGain.value=Q.opts.gain,nn.lines=Q.opts.lines,nn.size();try{localStorage.setItem("corner-opts",JSON.stringify(Q.opts))}catch{}};Q.apply();addEventListener("resize",()=>nn.size());var Vd=(s,t,e)=>new L(s,t,e),Yc=null,v_=()=>{Q.p.yaw=-Math.PI/2-.28,Q.p.pitch=-.02,Q.eye.set(43.1,1.35,-30.2),Q.torch=1,nn.cam.fov=56,nn.cam.updateProjectionMatrix(),Yc=Q.g.edge(Q.eye,Vd(49.4,2,-24.6),Vd(48.2,2,-29.8),0),Q.g.met=5,Q.g.away(1e9)},M_=async()=>{let s=Od();await Promise.all([nn.load().then(()=>Q.load(s)),document.fonts.load("900 100px XC","\u0418\u0417").catch(()=>0)]),v_();let t=Q.saved(),e=xs("play");e.disabled=!1,e.textContent=t?"\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C":"\u0418\u0433\u0440\u0430\u0442\u044C",xs("again").hidden=!t,window.booted=1},Xd=s=>{ys.wake(),Yc=null,document.body.className="play",scrollTo(0,0),xs("hud").hidden=!1,nn.size(),Q.start(s),ki.focus({preventScroll:!0}),Q.capture()};xs("play").onclick=()=>Xd(Q.saved());xs("again").onclick=()=>{Q.wipe(),Xd(null)};var yr=()=>document.pointerLockElement===ki,qd=()=>!document.hidden&&document.hasFocus();Q.capture=()=>{if(Q.mode==="play"){ki.focus({preventScroll:!0});try{ki.requestPointerLock()?.catch?.(()=>{})}catch{}}};Q.release=()=>{Q.keys={},yr()&&document.exitPointerLock()};document.addEventListener("pointerlockchange",()=>{if(yr()){Q.off=!1;return}if(Q.keys={},Q.mode!=="play"||Q.free)return;let s=performance.now()-(Q.altAt||-9999)<700;setTimeout(()=>{yr()||Q.mode!=="play"||(qd()&&!s?xr.pause():Q.off=!0)},90)});document.addEventListener("mousemove",s=>{if(!yr()&&!Q.free||Q.mode!=="play"||Math.abs(s.movementX)>500||Math.abs(s.movementY)>500||Q.x.hug)return;let t=Q.p,e=.0021*Q.opts.sens*(Q.fix?.25:1);t.yaw-=s.movementX*e,t.pitch=Math.max(-1.5,Math.min(1.5,t.pitch-s.movementY*e))});ki.addEventListener("mousedown",s=>{if(Q.mode==="play"){if(!yr()&&!Q.free){Q.off=!1,Q.capture();return}s.button===0&&Q.use(),s.button===2&&Q.x.flash()}});ki.addEventListener("contextmenu",s=>s.preventDefault());addEventListener("wheel",s=>{Q.mode==="play"&&Q.hold&&Q.spin(Math.sign(s.deltaY)*.05)},{passive:!0});var Yd={KeyW:"fwd",ArrowUp:"fwd",KeyS:"back",ArrowDown:"back",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",Space:"jump",ShiftLeft:"run",ShiftRight:"run",KeyC:"crouch",ControlLeft:"crouch"};addEventListener("keydown",s=>{if(document.body.classList.contains("play")){if(s.key==="Alt"||s.key==="Meta"){Q.altAt=performance.now(),s.preventDefault();return}if(!(s.altKey||s.metaKey)){if(Q.mode==="dying"){s.code==="KeyQ"&&!s.repeat&&Q.x.flash();return}if(Q.mode==="play"){if(!yr()&&!Q.free&&(Q.off=!1,Q.capture()),s.code==="Space"&&Q.fix){s.preventDefault(),s.repeat||Q.use();return}let t=Yd[s.code];if(t){t==="jump"&&s.repeat||(Q.keys[t]=!0),s.preventDefault();return}if(s.code==="KeyQ"||s.code==="KeyR"){Q.hold?Q.spin(s.code==="KeyQ"?.13:-.13):s.code==="KeyQ"&&!s.repeat&&Q.x.flash();return}if(s.repeat)return;if(s.code==="KeyE")Q.use();else if(s.code==="KeyF"){if(!Q.p.hide){if(!Q.torch&&Q.bat<=0)if(Q.spare>0)Q.spare--,Q.bat=1;else{ys.play("empty"),Q.tip("\u0411\u0430\u0442\u0430\u0440\u0435\u0439\u043A\u0430 \u0441\u0435\u043B\u0430. \u0418\u0449\u0438 \u043D\u043E\u0432\u0443\u044E \u0432 \u0441\u0442\u043E\u043B\u0430\u0445 \u0438 \u0448\u043A\u0430\u0444\u0430\u0445");return}Q.torch=Q.torch?0:1,ys.play("click")}}else s.code==="KeyM"||s.code==="Tab"?(s.preventDefault(),xr.map()):s.code==="KeyJ"?xr.album():(s.code==="Escape"||s.code==="KeyP")&&xr.pause()}else Q.mode==="panel"&&["KeyM","KeyJ","Tab","Escape","KeyP","KeyE"].includes(s.code)&&(s.preventDefault(),xr.resume())}}});addEventListener("keyup",s=>{if(s.key==="Alt"||s.key==="Meta"){Q.altAt=performance.now(),s.preventDefault();return}let t=Yd[s.code];t&&(Q.keys[t]=!1)});addEventListener("blur",()=>{Q.keys={},ys.hush(!0)});addEventListener("focus",()=>{ys.hush(!1),Q.off&&Q.capture()});document.addEventListener("visibilitychange",()=>ys.hush(document.hidden));var Hd=0,qc=0,Gd=0,Zd=s=>{requestAnimationFrame(Zd);let t=Math.min(.05,(s-Hd)/1e3||0);if(Hd=s,!(!window.booted||Q.hand)){if(Yc){if(scrollY>innerHeight)return;let e=Q.g;e.act==="away"&&(Gd+=t)>1.2&&(Gd=0,e.begin({...Yc}))}else{if(Q.mode==="panel")return;if(Q.mode==="play"&&!Q.free&&(Q.off||!qd()))return}if(Q.update(t),Q.mode==="play"&&xr.tick(),nn.draw(),Q.x.snap!=null){let e=document.createElement("canvas");e.width=256,e.height=144,e.getContext("2d").drawImage(ki,0,0,256,144),Q.x.odd[Q.x.snap]=e.toDataURL("image/jpeg",.72),Q.x.snap=null,Q.save()}!Q.auto&&Q.mode==="play"&&(qc=qc*.97+t*.03,qc>.034&&nn.lines>420&&Q.time>4&&(nn.lines-=60,nn.size(),qc=.016))}};requestAnimationFrame(Zd);M_().catch(s=>{throw Wd("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0438\u0433\u0440\u0443. \u041E\u0431\u043D\u043E\u0432\u0438 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443."),s});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
