var Lc=0,nl=1,Dc=2;var il=1,Uc=2,_n=3,On=0,He=1,Ve=2,Xn=0,wi=1,sl=2,rl=3,ol=4,Fc=5,ai=100,Nc=101,kc=102,Oc=103,Bc=104,zc=200,Gc=201,Hc=202,Vc=203,kr=204,Or=205,Wc=206,Xc=207,qc=208,Yc=209,$c=210,Zc=211,Jc=212,Kc=213,jc=214,lo=0,co=1,ho=2,Si=3,uo=4,fo=5,po=6,mo=7,al=0,Qc=1,th=2,qn=0,eh=1,nh=2,ih=3,sh=4,rh=5,oh=6,ah=7;var ll=300,Pi=301,Li=302,go=303,yo=304,$s=306,is=1e3,oi=1001,Br=1002,Ae=1003,lh=1004;var Di=1005;var dn=1006,xo=1007;var Mn=1008;var bn=1009,cl=1010,hl=1011,us=1012,vo=1013,wn=1014,Sn=1015,En=1016,_o=1017,Mo=1018,fs=1020,ul=35902,fl=35899,dl=1021,pl=1022,$e=1023,ss=1026,ds=1027,ml=1028,bo=1029,gl=1030,wo=1031;var So=1033,Zs=33776,Js=33777,Ks=33778,js=33779,Eo=35840,To=35841,Ao=35842,Ro=35843,Co=36196,Io=37492,Po=37496,Lo=37808,Do=37809,Uo=37810,Fo=37811,No=37812,ko=37813,Oo=37814,Bo=37815,zo=37816,Go=37817,Ho=37818,Vo=37819,Wo=37820,Xo=37821,qo=36492,Yo=36494,$o=36495,Zo=36283,Jo=36284,Ko=36285,jo=36286;var Ps=2300,zr=2301,Fr=2302,Za=2400,Ja=2401,Ka=2402;var ch=3200,hh=3201;var uh=0,fh=1,Yn="",en="srgb",Bn="srgb-linear",Ls="linear",ce="srgb";var bi=7680;var ja=519,dh=512,ph=513,mh=514,yl=515,gh=516,yh=517,xh=518,vh=519,Qa=35044;var Tn="300 es",fn=2e3,Ds=2001;var zn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}},Ne=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Nr=Math.PI/180,Gr=180/Math.PI;function Qs(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ne[r&255]+Ne[r>>8&255]+Ne[r>>16&255]+Ne[r>>24&255]+"-"+Ne[t&255]+Ne[t>>8&255]+"-"+Ne[t>>16&15|64]+Ne[t>>24&255]+"-"+Ne[e&63|128]+Ne[e>>8&255]+"-"+Ne[e>>16&255]+Ne[e>>24&255]+Ne[n&255]+Ne[n>>8&255]+Ne[n>>16&255]+Ne[n>>24&255]).toLowerCase()}function Qt(r,t,e){return Math.max(t,Math.min(e,r))}function Pu(r,t){return(r%t+t)%t}function Ea(r,t,e){return(1-e)*r+e*t}function Es(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Xe(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var ie=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Gn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],f=s[o+0],p=s[o+1],m=s[o+2],y=s[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=p,t[e+2]=m,t[e+3]=y;return}if(u!==y||c!==f||l!==p||h!==m){let g=1-a,d=c*f+l*p+h*m+u*y,_=d>=0?1:-1,v=1-d*d;if(v>Number.EPSILON){let R=Math.sqrt(v),S=Math.atan2(R,d*_);g=Math.sin(g*S)/R,a=Math.sin(a*S)/R}let x=a*_;if(c=c*g+f*x,l=l*g+p*x,h=h*g+m*x,u=u*g+y*x,g===1-a){let R=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=R,l*=R,h*=R,u*=R}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=s[o],f=s[o+1],p=s[o+2],m=s[o+3];return t[e]=a*m+h*u+c*p-l*f,t[e+1]=c*m+h*f+l*u-a*p,t[e+2]=l*m+h*p+a*f-c*u,t[e+3]=h*m-a*u-c*f-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(s/2),f=c(n/2),p=c(i/2),m=c(s/2);switch(o){case"XYZ":this._x=f*h*u+l*p*m,this._y=l*p*u-f*h*m,this._z=l*h*m+f*p*u,this._w=l*h*u-f*p*m;break;case"YXZ":this._x=f*h*u+l*p*m,this._y=l*p*u-f*h*m,this._z=l*h*m-f*p*u,this._w=l*h*u+f*p*m;break;case"ZXY":this._x=f*h*u-l*p*m,this._y=l*p*u+f*h*m,this._z=l*h*m+f*p*u,this._w=l*h*u-f*p*m;break;case"ZYX":this._x=f*h*u-l*p*m,this._y=l*p*u+f*h*m,this._z=l*h*m-f*p*u,this._w=l*h*u+f*p*m;break;case"YZX":this._x=f*h*u+l*p*m,this._y=l*p*u+f*h*m,this._z=l*h*m-f*p*u,this._w=l*h*u-f*p*m;break;case"XZY":this._x=f*h*u-l*p*m,this._y=l*p*u-f*h*m,this._z=l*h*m+f*p*u,this._w=l*h*u+f*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-c)*p,this._y=(s-l)*p,this._z=(o-i)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-c)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(s+l)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(s-l)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-i)/p,this._x=(s+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-s*c,this._y=i*h+o*c+s*a-n*l,this._z=s*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*i+e*this._y,this._z=p*s+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class r{constructor(t=0,e=0,n=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(cc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(cc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-s*i),u=2*(s*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-s*u,this.z=i+c*u+s*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-s*a,this.y=s*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ta.copy(this).projectOnVector(t),this.sub(Ta)}reflect(t){return this.sub(Ta.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ta=new z,cc=new Gn,Yt=class r{constructor(t,e,n,i,s,o,a,c,l){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,c,l)}set(t,e,n,i,s,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],p=n[5],m=n[8],y=i[0],g=i[3],d=i[6],_=i[1],v=i[4],x=i[7],R=i[2],S=i[5],T=i[8];return s[0]=o*y+a*_+c*R,s[3]=o*g+a*v+c*S,s[6]=o*d+a*x+c*T,s[1]=l*y+h*_+u*R,s[4]=l*g+h*v+u*S,s[7]=l*d+h*x+u*T,s[2]=f*y+p*_+m*R,s[5]=f*g+p*v+m*S,s[8]=f*d+p*x+m*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*s*h+n*a*c+i*s*l-i*o*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*s,p=l*s-o*c,m=e*u+n*f+i*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return t[0]=u*y,t[1]=(i*l-h*n)*y,t[2]=(a*n-i*o)*y,t[3]=f*y,t[4]=(h*e-i*c)*y,t[5]=(i*s-a*e)*y,t[6]=p*y,t[7]=(n*c-l*e)*y,t[8]=(o*e-n*s)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Aa.makeScale(t,e)),this}rotate(t){return this.premultiply(Aa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Aa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Aa=new Yt;function xl(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Us(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function _h(){let r=Us("canvas");return r.style.display="block",r}var hc={};function rs(r){r in hc||(hc[r]=!0,console.warn(r))}function Mh(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var uc=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fc=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lu(){let r={enabled:!0,workingColorSpace:Bn,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ce&&(i.r=kn(i.r),i.g=kn(i.g),i.b=kn(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ce&&(i.r=ns(i.r),i.g=ns(i.g),i.b=ns(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Yn?Ls:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return rs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return rs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Bn]:{primaries:t,whitePoint:n,transfer:Ls,toXYZ:uc,fromXYZ:fc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:t,whitePoint:n,transfer:ce,toXYZ:uc,fromXYZ:fc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),r}var ne=Lu();function kn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ns(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Wi,Hr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Wi===void 0&&(Wi=Us("canvas")),Wi.width=t.width,Wi.height=t.height;let i=Wi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Wi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Us("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=kn(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(kn(e[n]/255)*255):e[n]=kn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Du=0,os=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Du++}),this.uuid=Qs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Ra(i[o].image)):s.push(Ra(i[o]))}else s=Ra(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function Ra(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Hr.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Uu=0,Ca=new z,qe=class r extends zn{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=oi,i=oi,s=dn,o=Mn,a=$e,c=bn,l=r.DEFAULT_ANISOTROPY,h=Yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Uu++}),this.uuid=Qs(),this.name="",this.source=new os(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ca).x}get height(){return this.source.getSize(Ca).y}get depth(){return this.source.getSize(Ca).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ll)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case is:t.x=t.x-Math.floor(t.x);break;case oi:t.x=t.x<0?0:1;break;case Br:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case is:t.y=t.y-Math.floor(t.y);break;case oi:t.y=t.y<0?0:1;break;case Br:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};qe.DEFAULT_IMAGE=null;qe.DEFAULT_MAPPING=ll;qe.DEFAULT_ANISOTROPY=1;var ue=class r{constructor(t=0,e=0,n=0,i=1){r.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],p=c[5],m=c[9],y=c[2],g=c[6],d=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(m+g)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,x=(p+1)/2,R=(d+1)/2,S=(h+f)/4,T=(u+y)/4,P=(m+g)/4;return v>x&&v>R?v<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(v),i=S/n,s=T/n):x>R?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=S/i,s=P/i):R<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(R),n=T/s,i=P/s),this.set(n,i,s,e),this}let _=Math.sqrt((g-m)*(g-m)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(u-y)/_,this.z=(f-h)/_,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Vr=class extends zn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e);let i={width:t,height:e,depth:n.depth},s=new qe(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:dn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new os(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},De=class extends Vr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ei=class extends qe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ae,this.minFilter=Ae,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wr=class extends qe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ae,this.minFilter=Ae,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var li=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,cn):cn.fromBufferAttribute(s,o),cn.applyMatrix4(t.matrixWorld),this.expandByPoint(cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),hr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),hr.copy(n.boundingBox)),hr.applyMatrix4(t.matrixWorld),this.union(hr)}let i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,cn),cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ts),ur.subVectors(this.max,Ts),Xi.subVectors(t.a,Ts),qi.subVectors(t.b,Ts),Yi.subVectors(t.c,Ts),ti.subVectors(qi,Xi),ei.subVectors(Yi,qi),xi.subVectors(Xi,Yi);let e=[0,-ti.z,ti.y,0,-ei.z,ei.y,0,-xi.z,xi.y,ti.z,0,-ti.x,ei.z,0,-ei.x,xi.z,0,-xi.x,-ti.y,ti.x,0,-ei.y,ei.x,0,-xi.y,xi.x,0];return!Ia(e,Xi,qi,Yi,ur)||(e=[1,0,0,0,1,0,0,0,1],!Ia(e,Xi,qi,Yi,ur))?!1:(fr.crossVectors(ti,ei),e=[fr.x,fr.y,fr.z],Ia(e,Xi,qi,Yi,ur))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Pn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Pn=[new z,new z,new z,new z,new z,new z,new z,new z],cn=new z,hr=new li,Xi=new z,qi=new z,Yi=new z,ti=new z,ei=new z,xi=new z,Ts=new z,ur=new z,fr=new z,vi=new z;function Ia(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){vi.fromArray(r,s);let a=i.x*Math.abs(vi.x)+i.y*Math.abs(vi.y)+i.z*Math.abs(vi.z),c=t.dot(vi),l=e.dot(vi),h=n.dot(vi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Fu=new li,As=new z,Pa=new z,xn=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Fu.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;As.subVectors(t,this.center);let e=As.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(As,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Pa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(As.copy(t.center).add(Pa)),this.expandByPoint(As.copy(t.center).sub(Pa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ln=new z,La=new z,dr=new z,ni=new z,Da=new z,pr=new z,Ua=new z,as=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ln)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ln.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ln.copy(this.origin).addScaledVector(this.direction,e),Ln.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){La.copy(t).add(e).multiplyScalar(.5),dr.copy(e).sub(t).normalize(),ni.copy(this.origin).sub(La);let s=t.distanceTo(e)*.5,o=-this.direction.dot(dr),a=ni.dot(this.direction),c=-ni.dot(dr),l=ni.lengthSq(),h=Math.abs(1-o*o),u,f,p,m;if(h>0)if(u=o*c-a,f=o*a-c,m=s*h,u>=0)if(f>=-m)if(f<=m){let y=1/h;u*=y,f*=y,p=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=s,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;else f=-s,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-c),s),p=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-s,-c),s),p=f*(f+2*c)+l):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-c),s),p=-u*u+f*(f+2*c)+l);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(La).addScaledVector(dr,f),p}intersectSphere(t,e){Ln.subVectors(t.center,this.origin);let n=Ln.dot(this.direction),i=Ln.dot(Ln)-n*n,s=t.radius*t.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,i=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,i=(t.min.x-f.x)*l),h>=0?(s=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Ln)!==null}intersectTriangle(t,e,n,i,s){Da.subVectors(e,t),pr.subVectors(n,t),Ua.crossVectors(Da,pr);let o=this.direction.dot(Ua),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ni.subVectors(this.origin,t);let c=a*this.direction.dot(pr.crossVectors(ni,pr));if(c<0)return null;let l=a*this.direction.dot(Da.cross(ni));if(l<0||c+l>o)return null;let h=-a*ni.dot(Ua);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},be=class r{constructor(t,e,n,i,s,o,a,c,l,h,u,f,p,m,y,g){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,c,l,h,u,f,p,m,y,g)}set(t,e,n,i,s,o,a,c,l,h,u,f,p,m,y,g){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=i,d[1]=s,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=m,d[11]=y,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/$i.setFromMatrixColumn(t,0).length(),s=1/$i.setFromMatrixColumn(t,1).length(),o=1/$i.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let f=o*h,p=o*u,m=a*h,y=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+m*l,e[5]=f-y*l,e[9]=-a*c,e[2]=y-f*l,e[6]=m+p*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,p=c*u,m=l*h,y=l*u;e[0]=f+y*a,e[4]=m*a-p,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-m,e[6]=y+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,p=c*u,m=l*h,y=l*u;e[0]=f-y*a,e[4]=-o*u,e[8]=m+p*a,e[1]=p+m*a,e[5]=o*h,e[9]=y-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,p=o*u,m=a*h,y=a*u;e[0]=c*h,e[4]=m*l-p,e[8]=f*l+y,e[1]=c*u,e[5]=y*l+f,e[9]=p*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,p=o*l,m=a*c,y=a*l;e[0]=c*h,e[4]=y-f*u,e[8]=m*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=p*u+m,e[10]=f-y*u}else if(t.order==="XZY"){let f=o*c,p=o*l,m=a*c,y=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+y,e[5]=o*h,e[9]=p*u-m,e[2]=m*u-p,e[6]=a*h,e[10]=y*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Nu,t,ku)}lookAt(t,e,n){let i=this.elements;return Qe.subVectors(t,e),Qe.lengthSq()===0&&(Qe.z=1),Qe.normalize(),ii.crossVectors(n,Qe),ii.lengthSq()===0&&(Math.abs(n.z)===1?Qe.x+=1e-4:Qe.z+=1e-4,Qe.normalize(),ii.crossVectors(n,Qe)),ii.normalize(),mr.crossVectors(Qe,ii),i[0]=ii.x,i[4]=mr.x,i[8]=Qe.x,i[1]=ii.y,i[5]=mr.y,i[9]=Qe.y,i[2]=ii.z,i[6]=mr.z,i[10]=Qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],p=n[13],m=n[2],y=n[6],g=n[10],d=n[14],_=n[3],v=n[7],x=n[11],R=n[15],S=i[0],T=i[4],P=i[8],b=i[12],w=i[1],L=i[5],D=i[9],V=i[13],$=i[2],J=i[6],K=i[10],nt=i[14],H=i[3],rt=i[7],j=i[11],ut=i[15];return s[0]=o*S+a*w+c*$+l*H,s[4]=o*T+a*L+c*J+l*rt,s[8]=o*P+a*D+c*K+l*j,s[12]=o*b+a*V+c*nt+l*ut,s[1]=h*S+u*w+f*$+p*H,s[5]=h*T+u*L+f*J+p*rt,s[9]=h*P+u*D+f*K+p*j,s[13]=h*b+u*V+f*nt+p*ut,s[2]=m*S+y*w+g*$+d*H,s[6]=m*T+y*L+g*J+d*rt,s[10]=m*P+y*D+g*K+d*j,s[14]=m*b+y*V+g*nt+d*ut,s[3]=_*S+v*w+x*$+R*H,s[7]=_*T+v*L+x*J+R*rt,s[11]=_*P+v*D+x*K+R*j,s[15]=_*b+v*V+x*nt+R*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],p=t[14],m=t[3],y=t[7],g=t[11],d=t[15];return m*(+s*c*u-i*l*u-s*a*f+n*l*f+i*a*p-n*c*p)+y*(+e*c*p-e*l*f+s*o*f-i*o*p+i*l*h-s*c*h)+g*(+e*l*u-e*a*p-s*o*u+n*o*p+s*a*h-n*l*h)+d*(-i*a*h-e*c*u+e*a*f+i*o*u-n*o*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],p=t[11],m=t[12],y=t[13],g=t[14],d=t[15],_=u*g*l-y*f*l+y*c*p-a*g*p-u*c*d+a*f*d,v=m*f*l-h*g*l-m*c*p+o*g*p+h*c*d-o*f*d,x=h*y*l-m*u*l+m*a*p-o*y*p-h*a*d+o*u*d,R=m*u*c-h*y*c-m*a*f+o*y*f+h*a*g-o*u*g,S=e*_+n*v+i*x+s*R;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/S;return t[0]=_*T,t[1]=(y*f*s-u*g*s-y*i*p+n*g*p+u*i*d-n*f*d)*T,t[2]=(a*g*s-y*c*s+y*i*l-n*g*l-a*i*d+n*c*d)*T,t[3]=(u*c*s-a*f*s-u*i*l+n*f*l+a*i*p-n*c*p)*T,t[4]=v*T,t[5]=(h*g*s-m*f*s+m*i*p-e*g*p-h*i*d+e*f*d)*T,t[6]=(m*c*s-o*g*s-m*i*l+e*g*l+o*i*d-e*c*d)*T,t[7]=(o*f*s-h*c*s+h*i*l-e*f*l-o*i*p+e*c*p)*T,t[8]=x*T,t[9]=(m*u*s-h*y*s-m*n*p+e*y*p+h*n*d-e*u*d)*T,t[10]=(o*y*s-m*a*s+m*n*l-e*y*l-o*n*d+e*a*d)*T,t[11]=(h*a*s-o*u*s-h*n*l+e*u*l+o*n*p-e*a*p)*T,t[12]=R*T,t[13]=(h*y*i-m*u*i+m*n*f-e*y*f-h*n*g+e*u*g)*T,t[14]=(m*a*i-o*y*i-m*n*c+e*y*c+o*n*g-e*a*g)*T,t[15]=(o*u*i-h*a*i+h*n*c-e*u*c-o*n*f+e*a*f)*T,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,c=t.z,l=s*o,h=s*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,h=o+o,u=a+a,f=s*l,p=s*h,m=s*u,y=o*h,g=o*u,d=a*u,_=c*l,v=c*h,x=c*u,R=n.x,S=n.y,T=n.z;return i[0]=(1-(y+d))*R,i[1]=(p+x)*R,i[2]=(m-v)*R,i[3]=0,i[4]=(p-x)*S,i[5]=(1-(f+d))*S,i[6]=(g+_)*S,i[7]=0,i[8]=(m+v)*T,i[9]=(g-_)*T,i[10]=(1-(f+y))*T,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=$i.set(i[0],i[1],i[2]).length(),o=$i.set(i[4],i[5],i[6]).length(),a=$i.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],hn.copy(this);let l=1/s,h=1/o,u=1/a;return hn.elements[0]*=l,hn.elements[1]*=l,hn.elements[2]*=l,hn.elements[4]*=h,hn.elements[5]*=h,hn.elements[6]*=h,hn.elements[8]*=u,hn.elements[9]*=u,hn.elements[10]*=u,e.setFromRotationMatrix(hn),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=fn,c=!1){let l=this.elements,h=2*s/(e-t),u=2*s/(n-i),f=(e+t)/(e-t),p=(n+i)/(n-i),m,y;if(c)m=s/(o-s),y=o*s/(o-s);else if(a===fn)m=-(o+s)/(o-s),y=-2*o*s/(o-s);else if(a===Ds)m=-o/(o-s),y=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=fn,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-i),f=-(e+t)/(e-t),p=-(n+i)/(n-i),m,y;if(c)m=1/(o-s),y=o/(o-s);else if(a===fn)m=-2/(o-s),y=-(o+s)/(o-s);else if(a===Ds)m=-1/(o-s),y=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},$i=new z,hn=new be,Nu=new z(0,0,0),ku=new z(1,1,1),ii=new z,mr=new z,Qe=new z,dc=new be,pc=new Gn,vn=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Qt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return dc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(dc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return pc.setFromEuler(this),this.setFromQuaternion(pc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vn.DEFAULT_ORDER="XYZ";var Fs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ou=0,mc=new z,Zi=new Gn,Dn=new be,gr=new z,Rs=new z,Bu=new z,zu=new Gn,gc=new z(1,0,0),yc=new z(0,1,0),xc=new z(0,0,1),vc={type:"added"},Gu={type:"removed"},Ji={type:"childadded",child:null},Fa={type:"childremoved",child:null},Ye=class r extends zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ou++}),this.uuid=Qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new z,e=new vn,n=new Gn,i=new z(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new be},normalMatrix:{value:new Yt}}),this.matrix=new be,this.matrixWorld=new be,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Zi.setFromAxisAngle(t,e),this.quaternion.multiply(Zi),this}rotateOnWorldAxis(t,e){return Zi.setFromAxisAngle(t,e),this.quaternion.premultiply(Zi),this}rotateX(t){return this.rotateOnAxis(gc,t)}rotateY(t){return this.rotateOnAxis(yc,t)}rotateZ(t){return this.rotateOnAxis(xc,t)}translateOnAxis(t,e){return mc.copy(t).applyQuaternion(this.quaternion),this.position.add(mc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(gc,t)}translateY(t){return this.translateOnAxis(yc,t)}translateZ(t){return this.translateOnAxis(xc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Dn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?gr.copy(t):gr.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Rs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dn.lookAt(Rs,gr,this.up):Dn.lookAt(gr,Rs,this.up),this.quaternion.setFromRotationMatrix(Dn),i&&(Dn.extractRotation(i.matrixWorld),Zi.setFromRotationMatrix(Dn),this.quaternion.premultiply(Zi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(vc),Ji.child=t,this.dispatchEvent(Ji),Ji.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Gu),Fa.child=t,this.dispatchEvent(Fa),Fa.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Dn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Dn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Dn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(vc),Ji.child=t,this.dispatchEvent(Ji),Ji.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,t,Bu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,zu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(t.shapes,u)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(s(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),p=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Ye.DEFAULT_UP=new z(0,1,0);Ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var un=new z,Un=new z,Na=new z,Fn=new z,Ki=new z,ji=new z,_c=new z,ka=new z,Oa=new z,Ba=new z,za=new ue,Ga=new ue,Ha=new ue,Nn=class r{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),un.subVectors(t,e),i.cross(un);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){un.subVectors(i,e),Un.subVectors(n,e),Na.subVectors(t,e);let o=un.dot(un),a=un.dot(Un),c=un.dot(Na),l=Un.dot(Un),h=Un.dot(Na),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;let f=1/u,p=(l*c-a*h)*f,m=(o*h-a*c)*f;return s.set(1-p-m,m,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Fn)===null?!1:Fn.x>=0&&Fn.y>=0&&Fn.x+Fn.y<=1}static getInterpolation(t,e,n,i,s,o,a,c){return this.getBarycoord(t,e,n,i,Fn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Fn.x),c.addScaledVector(o,Fn.y),c.addScaledVector(a,Fn.z),c)}static getInterpolatedAttribute(t,e,n,i,s,o){return za.setScalar(0),Ga.setScalar(0),Ha.setScalar(0),za.fromBufferAttribute(t,e),Ga.fromBufferAttribute(t,n),Ha.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(za,s.x),o.addScaledVector(Ga,s.y),o.addScaledVector(Ha,s.z),o}static isFrontFacing(t,e,n,i){return un.subVectors(n,e),Un.subVectors(t,e),un.cross(Un).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return un.subVectors(this.c,this.b),Un.subVectors(this.a,this.b),un.cross(Un).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,o,a;Ki.subVectors(i,n),ji.subVectors(s,n),ka.subVectors(t,n);let c=Ki.dot(ka),l=ji.dot(ka);if(c<=0&&l<=0)return e.copy(n);Oa.subVectors(t,i);let h=Ki.dot(Oa),u=ji.dot(Oa);if(h>=0&&u<=h)return e.copy(i);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Ki,o);Ba.subVectors(t,s);let p=Ki.dot(Ba),m=ji.dot(Ba);if(m>=0&&p<=m)return e.copy(s);let y=p*l-c*m;if(y<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(ji,a);let g=h*m-p*u;if(g<=0&&u-h>=0&&p-m>=0)return _c.subVectors(s,i),a=(u-h)/(u-h+(p-m)),e.copy(i).addScaledVector(_c,a);let d=1/(g+y+f);return o=y*d,a=f*d,e.copy(n).addScaledVector(Ki,o).addScaledVector(ji,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},bh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},yr={h:0,s:0,l:0};function Va(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var te=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=en){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ne.workingColorSpace){if(t=Pu(t,1),e=Qt(e,0,1),n=Qt(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Va(o,s,t+1/3),this.g=Va(o,s,t),this.b=Va(o,s,t-1/3)}return ne.colorSpaceToWorking(this,i),this}setStyle(t,e=en){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=en){let n=bh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=kn(t.r),this.g=kn(t.g),this.b=kn(t.b),this}copyLinearToSRGB(t){return this.r=ns(t.r),this.g=ns(t.g),this.b=ns(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=en){return ne.workingToColorSpace(ke.copy(this),t),Math.round(Qt(ke.r*255,0,255))*65536+Math.round(Qt(ke.g*255,0,255))*256+Math.round(Qt(ke.b*255,0,255))}getHexString(t=en){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.workingToColorSpace(ke.copy(this),e);let n=ke.r,i=ke.g,s=ke.b,o=Math.max(n,i,s),a=Math.min(n,i,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-s)/u+(i<s?6:0);break;case i:c=(s-n)/u+2;break;case s:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.workingToColorSpace(ke.copy(this),e),t.r=ke.r,t.g=ke.g,t.b=ke.b,t}getStyle(t=en){ne.workingToColorSpace(ke.copy(this),t);let e=ke.r,n=ke.g,i=ke.b;return t!==en?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(si),this.setHSL(si.h+t,si.s+e,si.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(si),t.getHSL(yr);let n=Ea(si.h,yr.h,e),i=Ea(si.s,yr.s,e),s=Ea(si.l,yr.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ke=new te;te.NAMES=bh;var Hu=0,Hn=class extends zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hu++}),this.uuid=Qs(),this.name="",this.type="Material",this.blending=wi,this.side=On,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kr,this.blendDst=Or,this.blendEquation=ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=Si,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ja,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bi,this.stencilZFail=bi,this.stencilZPass=bi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==wi&&(n.blending=this.blending),this.side!==On&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==kr&&(n.blendSrc=this.blendSrc),this.blendDst!==Or&&(n.blendDst=this.blendDst),this.blendEquation!==ai&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Si&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ja&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==bi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==bi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(e){let s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ns=class extends Hn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=al,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Te=new z,xr=new ie,Vu=0,ee=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Qa,this.updateRanges=[],this.gpuType=Sn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)xr.fromBufferAttribute(this,e),xr.applyMatrix3(t),this.setXY(e,xr.x,xr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Es(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Xe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Es(e,this.array)),e}setX(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Es(e,this.array)),e}setY(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Es(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Es(e,this.array)),e}setW(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Xe(e,this.array),n=Xe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Xe(e,this.array),n=Xe(n,this.array),i=Xe(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=Xe(e,this.array),n=Xe(n,this.array),i=Xe(i,this.array),s=Xe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Qa&&(t.usage=this.usage),t}};var ks=class extends ee{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Os=class extends ee{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Re=class extends ee{constructor(t,e,n){super(new Float32Array(t),e,n)}},Wu=0,ln=new be,Wa=new Ye,Qi=new z,tn=new li,Cs=new li,Pe=new z,Se=class r extends zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=Qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(xl(t)?Os:ks)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Yt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ln.makeRotationFromQuaternion(t),this.applyMatrix4(ln),this}rotateX(t){return ln.makeRotationX(t),this.applyMatrix4(ln),this}rotateY(t){return ln.makeRotationY(t),this.applyMatrix4(ln),this}rotateZ(t){return ln.makeRotationZ(t),this.applyMatrix4(ln),this}translate(t,e,n){return ln.makeTranslation(t,e,n),this.applyMatrix4(ln),this}scale(t,e,n){return ln.makeScale(t,e,n),this.applyMatrix4(ln),this}lookAt(t){return Wa.lookAt(t),Wa.updateMatrix(),this.applyMatrix4(Wa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qi).negate(),this.translate(Qi.x,Qi.y,Qi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Re(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];tn.setFromBufferAttribute(s),this.morphTargetsRelative?(Pe.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(Pe),Pe.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(Pe)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(tn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];Cs.setFromBufferAttribute(a),this.morphTargetsRelative?(Pe.addVectors(tn.min,Cs.min),tn.expandByPoint(Pe),Pe.addVectors(tn.max,Cs.max),tn.expandByPoint(Pe)):(tn.expandByPoint(Cs.min),tn.expandByPoint(Cs.max))}tn.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)Pe.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Pe));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Pe.fromBufferAttribute(a,l),c&&(Qi.fromBufferAttribute(t,l),Pe.add(Qi)),i=Math.max(i,n.distanceToSquared(Pe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ee(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<n.count;P++)a[P]=new z,c[P]=new z;let l=new z,h=new z,u=new z,f=new ie,p=new ie,m=new ie,y=new z,g=new z;function d(P,b,w){l.fromBufferAttribute(n,P),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,w),f.fromBufferAttribute(s,P),p.fromBufferAttribute(s,b),m.fromBufferAttribute(s,w),h.sub(l),u.sub(l),p.sub(f),m.sub(f);let L=1/(p.x*m.y-m.x*p.y);isFinite(L)&&(y.copy(h).multiplyScalar(m.y).addScaledVector(u,-p.y).multiplyScalar(L),g.copy(u).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(L),a[P].add(y),a[b].add(y),a[w].add(y),c[P].add(g),c[b].add(g),c[w].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let P=0,b=_.length;P<b;++P){let w=_[P],L=w.start,D=w.count;for(let V=L,$=L+D;V<$;V+=3)d(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let v=new z,x=new z,R=new z,S=new z;function T(P){R.fromBufferAttribute(i,P),S.copy(R);let b=a[P];v.copy(b),v.sub(R.multiplyScalar(R.dot(b))).normalize(),x.crossVectors(S,b);let L=x.dot(c[P])<0?-1:1;o.setXYZW(P,v.x,v.y,v.z,L)}for(let P=0,b=_.length;P<b;++P){let w=_[P],L=w.start,D=w.count;for(let V=L,$=L+D;V<$;V+=3)T(t.getX(V+0)),T(t.getX(V+1)),T(t.getX(V+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ee(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let i=new z,s=new z,o=new z,a=new z,c=new z,l=new z,h=new z,u=new z;if(t)for(let f=0,p=t.count;f<p;f+=3){let m=t.getX(f+0),y=t.getX(f+1),g=t.getX(f+2);i.fromBufferAttribute(e,m),s.fromBufferAttribute(e,y),o.fromBufferAttribute(e,g),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,p=e.count;f<p;f+=3)i.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Pe.fromBufferAttribute(t,e),Pe.normalize(),t.setXYZ(e,Pe.x,Pe.y,Pe.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),p=0,m=0;for(let y=0,g=c.length;y<g;y++){a.isInterleavedBufferAttribute?p=c[y]*a.data.stride+a.offset:p=c[y]*h;for(let d=0;d<h;d++)f[m++]=l[p++]}return new ee(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=t(c,n);e.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],p=t(f,n);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(i[c]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(e))}let s=t.morphAttributes;for(let l in s){let h=[],u=s[l];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mc=new be,_i=new as,vr=new xn,bc=new z,_r=new z,Mr=new z,br=new z,Xa=new z,wr=new z,wc=new z,Sr=new z,Jt=class extends Ye{constructor(t=new Se,e=new Ns){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(s&&a){wr.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=a[c],u=s[c];h!==0&&(Xa.fromBufferAttribute(u,t),o?wr.addScaledVector(Xa,h):wr.addScaledVector(Xa.sub(e),h))}e.add(wr)}return e}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vr.copy(n.boundingSphere),vr.applyMatrix4(s),_i.copy(t.ray).recast(t.near),!(vr.containsPoint(_i.origin)===!1&&(_i.intersectSphere(vr,bc)===null||_i.origin.distanceToSquared(bc)>(t.far-t.near)**2))&&(Mc.copy(s).invert(),_i.copy(t.ray).applyMatrix4(Mc),!(n.boundingBox!==null&&_i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,_i)))}_computeIntersections(t,e,n){let i,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=f.length;m<y;m++){let g=f[m],d=o[g.materialIndex],_=Math.max(g.start,p.start),v=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let x=_,R=v;x<R;x+=3){let S=a.getX(x),T=a.getX(x+1),P=a.getX(x+2);i=Er(this,d,t,n,l,h,u,S,T,P),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let g=m,d=y;g<d;g+=3){let _=a.getX(g),v=a.getX(g+1),x=a.getX(g+2);i=Er(this,o,t,n,l,h,u,_,v,x),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,y=f.length;m<y;m++){let g=f[m],d=o[g.materialIndex],_=Math.max(g.start,p.start),v=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let x=_,R=v;x<R;x+=3){let S=x,T=x+1,P=x+2;i=Er(this,d,t,n,l,h,u,S,T,P),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,p.start),y=Math.min(c.count,p.start+p.count);for(let g=m,d=y;g<d;g+=3){let _=g,v=g+1,x=g+2;i=Er(this,o,t,n,l,h,u,_,v,x),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function Xu(r,t,e,n,i,s,o,a){let c;if(t.side===He?c=n.intersectTriangle(o,s,i,!0,a):c=n.intersectTriangle(i,s,o,t.side===On,a),c===null)return null;Sr.copy(a),Sr.applyMatrix4(r.matrixWorld);let l=e.ray.origin.distanceTo(Sr);return l<e.near||l>e.far?null:{distance:l,point:Sr.clone(),object:r}}function Er(r,t,e,n,i,s,o,a,c,l){r.getVertexPosition(a,_r),r.getVertexPosition(c,Mr),r.getVertexPosition(l,br);let h=Xu(r,t,e,n,_r,Mr,br,wc);if(h){let u=new z;Nn.getBarycoord(wc,_r,Mr,br,u),i&&(h.uv=Nn.getInterpolatedAttribute(i,a,c,l,u,new ie)),s&&(h.uv1=Nn.getInterpolatedAttribute(s,a,c,l,u,new ie)),o&&(h.normal=Nn.getInterpolatedAttribute(o,a,c,l,u,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new z,materialIndex:0};Nn.getNormal(_r,Mr,br,f.normal),h.face=f,h.barycoord=u}return h}var Vn=class r extends Se{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,p=0;m("z","y","x",-1,-1,n,e,t,o,s,0),m("z","y","x",1,-1,n,e,-t,o,s,1),m("x","z","y",1,1,t,n,e,i,o,2),m("x","z","y",1,-1,t,n,-e,i,o,3),m("x","y","z",1,-1,t,e,n,i,s,4),m("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new Re(l,3)),this.setAttribute("normal",new Re(h,3)),this.setAttribute("uv",new Re(u,2));function m(y,g,d,_,v,x,R,S,T,P,b){let w=x/T,L=R/P,D=x/2,V=R/2,$=S/2,J=T+1,K=P+1,nt=0,H=0,rt=new z;for(let j=0;j<K;j++){let ut=j*L-V;for(let wt=0;wt<J;wt++){let Kt=wt*w-D;rt[y]=Kt*_,rt[g]=ut*v,rt[d]=$,l.push(rt.x,rt.y,rt.z),rt[y]=0,rt[g]=0,rt[d]=S>0?1:-1,h.push(rt.x,rt.y,rt.z),u.push(wt/T),u.push(1-j/P),nt+=1}}for(let j=0;j<P;j++)for(let ut=0;ut<T;ut++){let wt=f+ut+J*j,Kt=f+ut+J*(j+1),O=f+(ut+1)+J*(j+1),W=f+(ut+1)+J*j;c.push(wt,Kt,W),c.push(Kt,O,W),H+=6}a.addGroup(p,H,b),p+=H,f+=nt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ui(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Oe(r){let t={};for(let e=0;e<r.length;e++){let n=Ui(r[e]);for(let i in n)t[i]=n[i]}return t}function qu(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function vl(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var wh={clone:Ui,merge:Oe},Yu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$u=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ue=class extends Hn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yu,this.fragmentShader=$u,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ui(t.uniforms),this.uniformsGroups=qu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ti=class extends Ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new be,this.projectionMatrix=new be,this.projectionMatrixInverse=new be,this.coordinateSystem=fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ri=new z,Sc=new ie,Ec=new ie,Le=class extends Ti{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Gr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Nr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Gr*2*Math.atan(Math.tan(Nr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ri.x,ri.y).multiplyScalar(-t/ri.z),ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ri.x,ri.y).multiplyScalar(-t/ri.z)}getViewSize(t,e){return this.getViewBounds(t,Sc,Ec),e.subVectors(Ec,Sc)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Nr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ts=-90,es=1,Xr=class extends Ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Le(ts,es,t,e);i.layers=this.layers,this.add(i);let s=new Le(ts,es,t,e);s.layers=this.layers,this.add(s);let o=new Le(ts,es,t,e);o.layers=this.layers,this.add(o);let a=new Le(ts,es,t,e);a.layers=this.layers,this.add(a);let c=new Le(ts,es,t,e);c.layers=this.layers,this.add(c);let l=new Le(ts,es,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,c]=e;for(let l of e)this.remove(l);if(t===fn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ds)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Bs=class extends qe{constructor(t=[],e=Pi,n,i,s,o,a,c,l,h){super(t,e,n,i,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},qr=class extends De{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Bs(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Vn(5,5,5),s=new Ue({name:"CubemapFromEquirect",uniforms:Ui(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:He,blending:Xn});s.uniforms.tEquirect.value=e;let o=new Jt(i,s),a=e.minFilter;return e.minFilter===Mn&&(e.minFilter=dn),new Xr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}},Ge=class extends Ye{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zu={type:"move"},ls=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,n),d=this._getHandJoint(l,y);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,m=.005;l.inputState.pinching&&f>p+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=p-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Zu)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ge;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Wn=class extends Ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var qa=new z,Ju=new z,Ku=new Yt,yn=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=qa.subVectors(n,e).cross(Ju.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(qa),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ku.getNormalMatrix(t),i=this.coplanarPoint(qa).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Mi=new xn,ju=new ie(.5,.5),Tr=new z,zs=class{constructor(t=new yn,e=new yn,n=new yn,i=new yn,s=new yn,o=new yn){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=fn,n=!1){let i=this.planes,s=t.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],u=s[5],f=s[6],p=s[7],m=s[8],y=s[9],g=s[10],d=s[11],_=s[12],v=s[13],x=s[14],R=s[15];if(i[0].setComponents(l-o,p-h,d-m,R-_).normalize(),i[1].setComponents(l+o,p+h,d+m,R+_).normalize(),i[2].setComponents(l+a,p+u,d+y,R+v).normalize(),i[3].setComponents(l-a,p-u,d-y,R-v).normalize(),n)i[4].setComponents(c,f,g,x).normalize(),i[5].setComponents(l-c,p-f,d-g,R-x).normalize();else if(i[4].setComponents(l-c,p-f,d-g,R-x).normalize(),e===fn)i[5].setComponents(l+c,p+f,d+g,R+x).normalize();else if(e===Ds)i[5].setComponents(c,f,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Mi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Mi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Mi)}intersectsSprite(t){Mi.center.set(0,0,0);let e=ju.distanceTo(t.center);return Mi.radius=.7071067811865476+e,Mi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Mi)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Tr.x=i.normal.x>0?t.max.x:t.min.x,Tr.y=i.normal.y>0?t.max.y:t.min.y,Tr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Tr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ai=class extends Hn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new te(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Yr=new z,$r=new z,Tc=new be,Is=new as,Ar=new xn,Ya=new z,Ac=new z,cs=class extends Ye{constructor(t=new Se,e=new Ai){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)Yr.fromBufferAttribute(e,i-1),$r.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Yr.distanceTo($r);t.setAttribute("lineDistance",new Re(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ar.copy(n.boundingSphere),Ar.applyMatrix4(i),Ar.radius+=s,t.ray.intersectsSphere(Ar)===!1)return;Tc.copy(i).invert(),Is.copy(t.ray).applyMatrix4(Tc);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let y=p,g=m-1;y<g;y+=l){let d=h.getX(y),_=h.getX(y+1),v=Rr(this,t,Is,c,d,_,y);v&&e.push(v)}if(this.isLineLoop){let y=h.getX(m-1),g=h.getX(p),d=Rr(this,t,Is,c,y,g,m-1);d&&e.push(d)}}else{let p=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let y=p,g=m-1;y<g;y+=l){let d=Rr(this,t,Is,c,y,y+1,y);d&&e.push(d)}if(this.isLineLoop){let y=Rr(this,t,Is,c,m-1,p,m-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Rr(r,t,e,n,i,s,o){let a=r.geometry.attributes.position;if(Yr.fromBufferAttribute(a,i),$r.fromBufferAttribute(a,s),e.distanceSqToSegment(Yr,$r,Ya,Ac)>n)return;Ya.applyMatrix4(r.matrixWorld);let l=t.ray.origin.distanceTo(Ya);if(!(l<t.near||l>t.far))return{distance:l,point:Ac.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}var Rc=new z,Cc=new z,Gs=class extends cs{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)Rc.fromBufferAttribute(e,i),Cc.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Rc.distanceTo(Cc);t.setAttribute("lineDistance",new Re(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Zr=class extends Hn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ic=new be,tl=new as,Cr=new xn,Ir=new z,Hs=class extends Ye{constructor(t=new Se,e=new Zr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Cr.copy(n.boundingSphere),Cr.applyMatrix4(i),Cr.radius+=s,t.ray.intersectsSphere(Cr)===!1)return;Ic.copy(i).invert(),tl.copy(t.ray).applyMatrix4(Ic);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let m=f,y=p;m<y;m++){let g=l.getX(m);Ir.fromBufferAttribute(u,g),Pc(Ir,g,c,i,t,e,this)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let m=f,y=p;m<y;m++)Ir.fromBufferAttribute(u,m),Pc(Ir,m,c,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Pc(r,t,e,n,i,s,o){let a=tl.distanceSqToPoint(r);if(a<e){let c=new z;tl.closestPointToPoint(r,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Vs=class extends qe{constructor(t,e,n,i,s,o,a,c,l){super(t,e,n,i,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ri=class extends qe{constructor(t,e,n=wn,i,s,o,a=Ae,c=Ae,l,h=ss,u=1){if(h!==ss&&h!==ds)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,i,s,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new os(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ws=class extends qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Pr=new z,Lr=new z,$a=new z,Dr=new Nn,Xs=class extends Se{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let i=Math.pow(10,4),s=Math.cos(Nr*e),o=t.getIndex(),a=t.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),f={},p=[];for(let m=0;m<c;m+=3){o?(l[0]=o.getX(m),l[1]=o.getX(m+1),l[2]=o.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);let{a:y,b:g,c:d}=Dr;if(y.fromBufferAttribute(a,l[0]),g.fromBufferAttribute(a,l[1]),d.fromBufferAttribute(a,l[2]),Dr.getNormal($a),u[0]=`${Math.round(y.x*i)},${Math.round(y.y*i)},${Math.round(y.z*i)}`,u[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,u[2]=`${Math.round(d.x*i)},${Math.round(d.y*i)},${Math.round(d.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let _=0;_<3;_++){let v=(_+1)%3,x=u[_],R=u[v],S=Dr[h[_]],T=Dr[h[v]],P=`${x}_${R}`,b=`${R}_${x}`;b in f&&f[b]?($a.dot(f[b].normal)<=s&&(p.push(S.x,S.y,S.z),p.push(T.x,T.y,T.z)),f[b]=null):P in f||(f[P]={index0:l[_],index1:l[v],normal:$a.clone()})}}for(let m in f)if(f[m]){let{index0:y,index1:g}=f[m];Pr.fromBufferAttribute(a,y),Lr.fromBufferAttribute(a,g),p.push(Pr.x,Pr.y,Pr.z),p.push(Lr.x,Lr.y,Lr.z)}this.setAttribute("position",new Re(p,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};var Ci=class r extends Se{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=t/a,f=e/c,p=[],m=[],y=[],g=[];for(let d=0;d<h;d++){let _=d*f-o;for(let v=0;v<l;v++){let x=v*u-s;m.push(x,-_,0),y.push(0,0,1),g.push(v/a),g.push(1-d/c)}}for(let d=0;d<c;d++)for(let _=0;_<a;_++){let v=_+l*d,x=_+l*(d+1),R=_+1+l*(d+1),S=_+1+l*d;p.push(v,x,S),p.push(x,R,S)}this.setIndex(p),this.setAttribute("position",new Re(m,3)),this.setAttribute("normal",new Re(y,3)),this.setAttribute("uv",new Re(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}};var qs=class r extends Se{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new z,f=new z,p=[],m=[],y=[],g=[];for(let d=0;d<=n;d++){let _=[],v=d/n,x=0;d===0&&o===0?x=.5/e:d===n&&c===Math.PI&&(x=-.5/e);for(let R=0;R<=e;R++){let S=R/e;u.x=-t*Math.cos(i+S*s)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(i+S*s)*Math.sin(o+v*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),y.push(f.x,f.y,f.z),g.push(S+x,1-v),_.push(l++)}h.push(_)}for(let d=0;d<n;d++)for(let _=0;_<e;_++){let v=h[d][_+1],x=h[d][_],R=h[d+1][_],S=h[d+1][_+1];(d!==0||o>0)&&p.push(v,x,S),(d!==n-1||c<Math.PI)&&p.push(x,R,S)}this.setIndex(p),this.setAttribute("position",new Re(m,3)),this.setAttribute("normal",new Re(y,3)),this.setAttribute("uv",new Re(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Jr=class extends Hn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ch,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Kr=class extends Hn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ur(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function Qu(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var Ii=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},jr=class extends Ii{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Za,endingEnd:Za}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,o=t+1,a=i[s],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ja:s=t,a=2*e-n;break;case Ka:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ja:o=t,c=2*n-e;break;case Ka:o=1,c=n+i[1]-i[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,m=(n-e)/(i-e),y=m*m,g=y*m,d=-f*g+2*f*y-f*m,_=(1+f)*g+(-1.5-2*f)*y+(-.5+f)*m+1,v=(-1-p)*g+(1.5+p)*y+.5*m,x=p*g-p*y;for(let R=0;R!==a;++R)s[R]=d*o[h+R]+_*o[l+R]+v*o[c+R]+x*o[u+R];return s}},Qr=class extends Ii{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==a;++f)s[f]=o[l+f]*u+o[c+f]*h;return s}},to=class extends Ii{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},nn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ur(e,this.TimeBufferType),this.values=Ur(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ur(t.times,Array),values:Ur(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new to(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Qr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new jr(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ps:e=this.InterpolantFactoryMethodDiscrete;break;case zr:e=this.InterpolantFactoryMethodLinear;break;case Fr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ps;case this.InterpolantFactoryMethodLinear:return zr;case this.InterpolantFactoryMethodSmooth:return Fr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(i!==void 0&&Qu(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Fr,s=t.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(i)c=!0;else{let u=a*n,f=u-n,p=u+n;for(let m=0;m!==n;++m){let y=e[u+m];if(y!==e[f+m]||y!==e[p+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let p=0;p!==n;++p)e[f+p]=e[u+p]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};nn.prototype.ValueTypeName="";nn.prototype.TimeBufferType=Float32Array;nn.prototype.ValueBufferType=Float32Array;nn.prototype.DefaultInterpolation=zr;var ci=class extends nn{constructor(t,e,n){super(t,e,n)}};ci.prototype.ValueTypeName="bool";ci.prototype.ValueBufferType=Array;ci.prototype.DefaultInterpolation=Ps;ci.prototype.InterpolantFactoryMethodLinear=void 0;ci.prototype.InterpolantFactoryMethodSmooth=void 0;var eo=class extends nn{constructor(t,e,n,i){super(t,e,n,i)}};eo.prototype.ValueTypeName="color";var no=class extends nn{constructor(t,e,n,i){super(t,e,n,i)}};no.prototype.ValueTypeName="number";var io=class extends Ii{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e),l=t*a;for(let h=l+a;l!==h;l+=4)Gn.slerpFlat(s,0,o,l-a,o,l,c);return s}},Ys=class extends nn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new io(this.times,this.values,this.getValueSize(),t)}};Ys.prototype.ValueTypeName="quaternion";Ys.prototype.InterpolantFactoryMethodSmooth=void 0;var hi=class extends nn{constructor(t,e,n){super(t,e,n)}};hi.prototype.ValueTypeName="string";hi.prototype.ValueBufferType=Array;hi.prototype.DefaultInterpolation=Ps;hi.prototype.InterpolantFactoryMethodLinear=void 0;hi.prototype.InterpolantFactoryMethodSmooth=void 0;var so=class extends nn{constructor(t,e,n,i){super(t,e,n,i)}};so.prototype.ValueTypeName="vector";var ro=class{constructor(t,e,n){let i=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let p=l[u],m=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Sh=new ro,oo=class{constructor(t){this.manager=t!==void 0?t:Sh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};oo.DEFAULT_MATERIAL_NAME="__DEFAULT";var hs=class extends Ti{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var ao=class extends Le{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var _l="\\[\\]\\.:\\/",tf=new RegExp("["+_l+"]","g"),Ml="[^"+_l+"]",ef="[^"+_l.replace("\\.","")+"]",nf=/((?:WC+[\/:])*)/.source.replace("WC",Ml),sf=/(WCOD+)?/.source.replace("WCOD",ef),rf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ml),of=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ml),af=new RegExp("^"+nf+sf+rf+of+"$"),lf=["material","materials","bones","map"],el=class{constructor(t,e,n){let i=n||xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},xe=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(tf,"")}static parseTrackName(t){let e=af.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);lf.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[i];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xe.Composite=el;xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xe.prototype.GetterByBindingType=[xe.prototype._getValue_direct,xe.prototype._getValue_array,xe.prototype._getValue_arrayElement,xe.prototype._getValue_toArray];xe.prototype.SetterByBindingTypeAndVersioning=[[xe.prototype._setValue_direct,xe.prototype._setValue_direct_setNeedsUpdate,xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_array,xe.prototype._setValue_array_setNeedsUpdate,xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_arrayElement,xe.prototype._setValue_arrayElement_setNeedsUpdate,xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_fromArray,xe.prototype._setValue_fromArray_setNeedsUpdate,xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cg=new Float32Array(1);function bl(r,t,e,n){let i=cf(n);switch(e){case dl:return r*t;case ml:return r*t/i.components*i.byteLength;case bo:return r*t/i.components*i.byteLength;case gl:return r*t*2/i.components*i.byteLength;case wo:return r*t*2/i.components*i.byteLength;case pl:return r*t*3/i.components*i.byteLength;case $e:return r*t*4/i.components*i.byteLength;case So:return r*t*4/i.components*i.byteLength;case Zs:case Js:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Ks:case js:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case To:case Ro:return Math.max(r,16)*Math.max(t,8)/4;case Eo:case Ao:return Math.max(r,8)*Math.max(t,8)/2;case Co:case Io:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Po:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Lo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Do:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Uo:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Fo:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case No:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case ko:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Oo:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Bo:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case zo:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Go:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Ho:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Vo:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Wo:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Xo:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case qo:case Yo:case $o:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Zo:case Jo:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Ko:case jo:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function cf(r){switch(r){case bn:case cl:return{byteLength:1,components:1};case us:case hl:case En:return{byteLength:2,components:1};case _o:case Mo:return{byteLength:2,components:4};case wn:case vo:case Sn:return{byteLength:4,components:1};case ul:case fl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function $h(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function uf(r){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=r.createBuffer();r.bindBuffer(c,f),r.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=r.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=r.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=r.HALF_FLOAT:p=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=r.SHORT;else if(l instanceof Uint32Array)p=r.UNSIGNED_INT;else if(l instanceof Int32Array)p=r.INT;else if(l instanceof Int8Array)p=r.BYTE;else if(l instanceof Uint8Array)p=r.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(r.bindBuffer(l,a),u.length===0)r.bufferSubData(l,0,h);else{u.sort((p,m)=>p.start-m.start);let f=0;for(let p=1;p<u.length;p++){let m=u[f],y=u[p];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++f,u[f]=y)}u.length=f+1;for(let p=0,m=u.length;p<m;p++){let y=u[p];r.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(r.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:s,update:o}}var ff=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,df=`#ifdef USE_ALPHAHASH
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
#endif`,pf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xf=`#ifdef USE_AOMAP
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
#endif`,vf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_f=`#ifdef USE_BATCHING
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
#endif`,Mf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ef=`#ifdef USE_IRIDESCENCE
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
#endif`,Tf=`#ifdef USE_BUMPMAP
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
#endif`,Af=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,If=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Lf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Df=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Uf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ff=`#define PI 3.141592653589793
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
} // validated`,Nf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,kf=`vec3 transformedNormal = objectNormal;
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
#endif`,Of=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wf=`#ifdef USE_ENVMAP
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
#endif`,Xf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qf=`#ifdef USE_ENVMAP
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
#endif`,Yf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$f=`#ifdef USE_ENVMAP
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
#endif`,Zf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qf=`#ifdef USE_GRADIENTMAP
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
}`,td=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ed=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,nd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,id=`uniform bool receiveShadow;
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
#endif`,sd=`#ifdef USE_ENVMAP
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
#endif`,rd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,od=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ad=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ld=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cd=`PhysicalMaterial material;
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
#endif`,hd=`struct PhysicalMaterial {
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
}`,ud=`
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
#endif`,fd=`#if defined( RE_IndirectDiffuse )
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
#endif`,dd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,md=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_d=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Md=`#if defined( USE_POINTS_UV )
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
#endif`,bd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ed=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Td=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ad=`#ifdef USE_MORPHTARGETS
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
#endif`,Rd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Id=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Pd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ld=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ud=`#ifdef USE_NORMALMAP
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
#endif`,Fd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Nd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Od=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$d=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jd=`float getShadowMask() {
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
}`,Kd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jd=`#ifdef USE_SKINNING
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
#endif`,Qd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tp=`#ifdef USE_SKINNING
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
#endif`,ep=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,np=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ip=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rp=`#ifdef USE_TRANSMISSION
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
#endif`,op=`#ifdef USE_TRANSMISSION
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
#endif`,ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,up=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fp=`uniform sampler2D t2D;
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
}`,dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yp=`#include <common>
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
}`,xp=`#if DEPTH_PACKING == 3200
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
}`,vp=`#define DISTANCE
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
}`,_p=`#define DISTANCE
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
}`,Mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wp=`uniform float scale;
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
}`,Sp=`uniform vec3 diffuse;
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
}`,Ep=`#include <common>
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
}`,Tp=`uniform vec3 diffuse;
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
}`,Ap=`#define LAMBERT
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
}`,Rp=`#define LAMBERT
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
}`,Cp=`#define MATCAP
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
}`,Ip=`#define MATCAP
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
}`,Pp=`#define NORMAL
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
}`,Lp=`#define NORMAL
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
}`,Dp=`#define PHONG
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
}`,Up=`#define PHONG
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
}`,Fp=`#define STANDARD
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
}`,Np=`#define STANDARD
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
}`,kp=`#define TOON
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
}`,Op=`#define TOON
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
}`,Bp=`uniform float size;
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
}`,zp=`uniform vec3 diffuse;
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
}`,Gp=`#include <common>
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
}`,Hp=`uniform vec3 color;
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
}`,Vp=`uniform float rotation;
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
}`,Wp=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:ff,alphahash_pars_fragment:df,alphamap_fragment:pf,alphamap_pars_fragment:mf,alphatest_fragment:gf,alphatest_pars_fragment:yf,aomap_fragment:xf,aomap_pars_fragment:vf,batching_pars_vertex:_f,batching_vertex:Mf,begin_vertex:bf,beginnormal_vertex:wf,bsdfs:Sf,iridescence_fragment:Ef,bumpmap_pars_fragment:Tf,clipping_planes_fragment:Af,clipping_planes_pars_fragment:Rf,clipping_planes_pars_vertex:Cf,clipping_planes_vertex:If,color_fragment:Pf,color_pars_fragment:Lf,color_pars_vertex:Df,color_vertex:Uf,common:Ff,cube_uv_reflection_fragment:Nf,defaultnormal_vertex:kf,displacementmap_pars_vertex:Of,displacementmap_vertex:Bf,emissivemap_fragment:zf,emissivemap_pars_fragment:Gf,colorspace_fragment:Hf,colorspace_pars_fragment:Vf,envmap_fragment:Wf,envmap_common_pars_fragment:Xf,envmap_pars_fragment:qf,envmap_pars_vertex:Yf,envmap_physical_pars_fragment:sd,envmap_vertex:$f,fog_vertex:Zf,fog_pars_vertex:Jf,fog_fragment:Kf,fog_pars_fragment:jf,gradientmap_pars_fragment:Qf,lightmap_pars_fragment:td,lights_lambert_fragment:ed,lights_lambert_pars_fragment:nd,lights_pars_begin:id,lights_toon_fragment:rd,lights_toon_pars_fragment:od,lights_phong_fragment:ad,lights_phong_pars_fragment:ld,lights_physical_fragment:cd,lights_physical_pars_fragment:hd,lights_fragment_begin:ud,lights_fragment_maps:fd,lights_fragment_end:dd,logdepthbuf_fragment:pd,logdepthbuf_pars_fragment:md,logdepthbuf_pars_vertex:gd,logdepthbuf_vertex:yd,map_fragment:xd,map_pars_fragment:vd,map_particle_fragment:_d,map_particle_pars_fragment:Md,metalnessmap_fragment:bd,metalnessmap_pars_fragment:wd,morphinstance_vertex:Sd,morphcolor_vertex:Ed,morphnormal_vertex:Td,morphtarget_pars_vertex:Ad,morphtarget_vertex:Rd,normal_fragment_begin:Cd,normal_fragment_maps:Id,normal_pars_fragment:Pd,normal_pars_vertex:Ld,normal_vertex:Dd,normalmap_pars_fragment:Ud,clearcoat_normal_fragment_begin:Fd,clearcoat_normal_fragment_maps:Nd,clearcoat_pars_fragment:kd,iridescence_pars_fragment:Od,opaque_fragment:Bd,packing:zd,premultiplied_alpha_fragment:Gd,project_vertex:Hd,dithering_fragment:Vd,dithering_pars_fragment:Wd,roughnessmap_fragment:Xd,roughnessmap_pars_fragment:qd,shadowmap_pars_fragment:Yd,shadowmap_pars_vertex:$d,shadowmap_vertex:Zd,shadowmask_pars_fragment:Jd,skinbase_vertex:Kd,skinning_pars_vertex:jd,skinning_vertex:Qd,skinnormal_vertex:tp,specularmap_fragment:ep,specularmap_pars_fragment:np,tonemapping_fragment:ip,tonemapping_pars_fragment:sp,transmission_fragment:rp,transmission_pars_fragment:op,uv_pars_fragment:ap,uv_pars_vertex:lp,uv_vertex:cp,worldpos_vertex:hp,background_vert:up,background_frag:fp,backgroundCube_vert:dp,backgroundCube_frag:pp,cube_vert:mp,cube_frag:gp,depth_vert:yp,depth_frag:xp,distanceRGBA_vert:vp,distanceRGBA_frag:_p,equirect_vert:Mp,equirect_frag:bp,linedashed_vert:wp,linedashed_frag:Sp,meshbasic_vert:Ep,meshbasic_frag:Tp,meshlambert_vert:Ap,meshlambert_frag:Rp,meshmatcap_vert:Cp,meshmatcap_frag:Ip,meshnormal_vert:Pp,meshnormal_frag:Lp,meshphong_vert:Dp,meshphong_frag:Up,meshphysical_vert:Fp,meshphysical_frag:Np,meshtoon_vert:kp,meshtoon_frag:Op,points_vert:Bp,points_frag:zp,shadow_vert:Gp,shadow_frag:Hp,sprite_vert:Vp,sprite_frag:Wp},yt={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},An={basic:{uniforms:Oe([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:Oe([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new te(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:Oe([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:Oe([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:Oe([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new te(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:Oe([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:Oe([yt.points,yt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:Oe([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:Oe([yt.common,yt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:Oe([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:Oe([yt.sprite,yt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:Oe([yt.common,yt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:Oe([yt.lights,yt.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};An.physical={uniforms:Oe([An.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};var Qo={r:0,b:0,g:0},Fi=new vn,Xp=new be;function qp(r,t,e,n,i,s,o){let a=new te(0),c=s===!0?0:1,l,h,u=null,f=0,p=null;function m(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?e:t).get(x)),x}function y(v){let x=!1,R=m(v);R===null?d(a,c):R&&R.isColor&&(d(R,1),x=!0);let S=r.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function g(v,x){let R=m(x);R&&(R.isCubeTexture||R.mapping===$s)?(h===void 0&&(h=new Jt(new Vn(1,1,1),new Ue({name:"BackgroundCubeMaterial",uniforms:Ui(An.backgroundCube.uniforms),vertexShader:An.backgroundCube.vertexShader,fragmentShader:An.backgroundCube.fragmentShader,side:He,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,T,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Fi.copy(x.backgroundRotation),Fi.x*=-1,Fi.y*=-1,Fi.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Fi.y*=-1,Fi.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Xp.makeRotationFromEuler(Fi)),h.material.toneMapped=ne.getTransfer(R.colorSpace)!==ce,(u!==R||f!==R.version||p!==r.toneMapping)&&(h.material.needsUpdate=!0,u=R,f=R.version,p=r.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new Jt(new Ci(2,2),new Ue({name:"BackgroundMaterial",uniforms:Ui(An.background.uniforms),vertexShader:An.background.vertexShader,fragmentShader:An.background.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ne.getTransfer(R.colorSpace)!==ce,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||f!==R.version||p!==r.toneMapping)&&(l.material.needsUpdate=!0,u=R,f=R.version,p=r.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function d(v,x){v.getRGB(Qo,vl(r)),n.buffers.color.setClear(Qo.r,Qo.g,Qo.b,x,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,x=1){a.set(v),c=x,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,d(a,c)},render:y,addToRenderList:g,dispose:_}}function Yp(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=f(null),s=i,o=!1;function a(w,L,D,V,$){let J=!1,K=u(V,D,L);s!==K&&(s=K,l(s.object)),J=p(w,V,D,$),J&&m(w,V,D,$),$!==null&&t.update($,r.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,x(w,L,D,V),$!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get($).buffer))}function c(){return r.createVertexArray()}function l(w){return r.bindVertexArray(w)}function h(w){return r.deleteVertexArray(w)}function u(w,L,D){let V=D.wireframe===!0,$=n[w.id];$===void 0&&($={},n[w.id]=$);let J=$[L.id];J===void 0&&(J={},$[L.id]=J);let K=J[V];return K===void 0&&(K=f(c()),J[V]=K),K}function f(w){let L=[],D=[],V=[];for(let $=0;$<e;$++)L[$]=0,D[$]=0,V[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:D,attributeDivisors:V,object:w,attributes:{},index:null}}function p(w,L,D,V){let $=s.attributes,J=L.attributes,K=0,nt=D.getAttributes();for(let H in nt)if(nt[H].location>=0){let j=$[H],ut=J[H];if(ut===void 0&&(H==="instanceMatrix"&&w.instanceMatrix&&(ut=w.instanceMatrix),H==="instanceColor"&&w.instanceColor&&(ut=w.instanceColor)),j===void 0||j.attribute!==ut||ut&&j.data!==ut.data)return!0;K++}return s.attributesNum!==K||s.index!==V}function m(w,L,D,V){let $={},J=L.attributes,K=0,nt=D.getAttributes();for(let H in nt)if(nt[H].location>=0){let j=J[H];j===void 0&&(H==="instanceMatrix"&&w.instanceMatrix&&(j=w.instanceMatrix),H==="instanceColor"&&w.instanceColor&&(j=w.instanceColor));let ut={};ut.attribute=j,j&&j.data&&(ut.data=j.data),$[H]=ut,K++}s.attributes=$,s.attributesNum=K,s.index=V}function y(){let w=s.newAttributes;for(let L=0,D=w.length;L<D;L++)w[L]=0}function g(w){d(w,0)}function d(w,L){let D=s.newAttributes,V=s.enabledAttributes,$=s.attributeDivisors;D[w]=1,V[w]===0&&(r.enableVertexAttribArray(w),V[w]=1),$[w]!==L&&(r.vertexAttribDivisor(w,L),$[w]=L)}function _(){let w=s.newAttributes,L=s.enabledAttributes;for(let D=0,V=L.length;D<V;D++)L[D]!==w[D]&&(r.disableVertexAttribArray(D),L[D]=0)}function v(w,L,D,V,$,J,K){K===!0?r.vertexAttribIPointer(w,L,D,$,J):r.vertexAttribPointer(w,L,D,V,$,J)}function x(w,L,D,V){y();let $=V.attributes,J=D.getAttributes(),K=L.defaultAttributeValues;for(let nt in J){let H=J[nt];if(H.location>=0){let rt=$[nt];if(rt===void 0&&(nt==="instanceMatrix"&&w.instanceMatrix&&(rt=w.instanceMatrix),nt==="instanceColor"&&w.instanceColor&&(rt=w.instanceColor)),rt!==void 0){let j=rt.normalized,ut=rt.itemSize,wt=t.get(rt);if(wt===void 0)continue;let Kt=wt.buffer,O=wt.type,W=wt.bytesPerElement,U=O===r.INT||O===r.UNSIGNED_INT||rt.gpuType===vo;if(rt.isInterleavedBufferAttribute){let k=rt.data,Z=k.stride,Q=rt.offset;if(k.isInstancedInterleavedBuffer){for(let X=0;X<H.locationSize;X++)d(H.location+X,k.meshPerAttribute);w.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let X=0;X<H.locationSize;X++)g(H.location+X);r.bindBuffer(r.ARRAY_BUFFER,Kt);for(let X=0;X<H.locationSize;X++)v(H.location+X,ut/H.locationSize,O,j,Z*W,(Q+ut/H.locationSize*X)*W,U)}else{if(rt.isInstancedBufferAttribute){for(let k=0;k<H.locationSize;k++)d(H.location+k,rt.meshPerAttribute);w.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let k=0;k<H.locationSize;k++)g(H.location+k);r.bindBuffer(r.ARRAY_BUFFER,Kt);for(let k=0;k<H.locationSize;k++)v(H.location+k,ut/H.locationSize,O,j,ut*W,ut/H.locationSize*k*W,U)}}else if(K!==void 0){let j=K[nt];if(j!==void 0)switch(j.length){case 2:r.vertexAttrib2fv(H.location,j);break;case 3:r.vertexAttrib3fv(H.location,j);break;case 4:r.vertexAttrib4fv(H.location,j);break;default:r.vertexAttrib1fv(H.location,j)}}}}_()}function R(){P();for(let w in n){let L=n[w];for(let D in L){let V=L[D];for(let $ in V)h(V[$].object),delete V[$];delete L[D]}delete n[w]}}function S(w){if(n[w.id]===void 0)return;let L=n[w.id];for(let D in L){let V=L[D];for(let $ in V)h(V[$].object),delete V[$];delete L[D]}delete n[w.id]}function T(w){for(let L in n){let D=n[L];if(D[w.id]===void 0)continue;let V=D[w.id];for(let $ in V)h(V[$].object),delete V[$];delete D[w.id]}}function P(){b(),o=!0,s!==i&&(s=i,l(s.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:P,resetDefaultState:b,dispose:R,releaseStatesOfGeometry:S,releaseStatesOfProgram:T,initAttributes:y,enableAttribute:g,disableUnusedAttributes:_}}function $p(r,t,e){let n;function i(l){n=l}function s(l,h){r.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(r.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let p=0;for(let m=0;m<u;m++)p+=h[m];e.update(p,n,1)}function c(l,h,u,f){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<l.length;m++)o(l[m],h[m],f[m]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let m=0;for(let y=0;y<u;y++)m+=h[y]*f[y];e.update(m,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Zp(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==$e&&n.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let P=T===En&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==bn&&n.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Sn&&!P)}function c(T){if(T==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),d=r.getParameter(r.MAX_VERTEX_ATTRIBS),_=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),v=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),R=m>0,S=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:R,maxSamples:S}}function Jp(r){let t=this,e=null,n=0,i=!1,s=!1,o=new yn,a=new Yt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||i;return i=f,n=u.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let m=u.clippingPlanes,y=u.clipIntersection,g=u.clipShadows,d=r.get(u);if(!i||m===null||m.length===0||s&&!g)s?h(null):l();else{let _=s?0:n,v=_*4,x=d.clippingState||null;c.value=x,x=h(m,f,v,p);for(let R=0;R!==v;++R)x[R]=e[R];d.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,p,m){let y=u!==null?u.length:0,g=null;if(y!==0){if(g=c.value,m!==!0||g===null){let d=p+y*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<d)&&(g=new Float32Array(d));for(let v=0,x=p;v!==y;++v,x+=4)o.copy(u[v]).applyMatrix4(_,a),o.normal.toArray(g,x),g[x+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}function Kp(r){let t=new WeakMap;function e(o,a){return a===go?o.mapping=Pi:a===yo&&(o.mapping=Li),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===go||a===yo)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new qr(c.height);return l.fromEquirectangularTexture(r,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}var ms=4,Eh=[.125,.215,.35,.446,.526,.582],Oi=20,wl=new hs,Th=new te,Sl=null,El=0,Tl=0,Al=!1,ki=(1+Math.sqrt(5))/2,ps=1/ki,Ah=[new z(-ki,ps,0),new z(ki,ps,0),new z(-ps,0,ki),new z(ps,0,ki),new z(0,ki,-ps),new z(0,ki,ps),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],jp=new z,na=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,s={}){let{size:o=256,position:a=jp}=s;Sl=this._renderer.getRenderTarget(),El=this._renderer.getActiveCubeFace(),Tl=this._renderer.getActiveMipmapLevel(),Al=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,i,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ih(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ch(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Sl,El,Tl),this._renderer.xr.enabled=Al,t.scissorTest=!1,ta(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Pi||t.mapping===Li?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Sl=this._renderer.getRenderTarget(),El=this._renderer.getActiveCubeFace(),Tl=this._renderer.getActiveMipmapLevel(),Al=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:dn,minFilter:dn,generateMipmaps:!1,type:En,format:$e,colorSpace:Bn,depthBuffer:!1},i=Rh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rh(t,e,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qp(s)),this._blurMaterial=tm(s,t,e)}return i}_compileMaterial(t){let e=new Jt(this._lodPlanes[0],t);this._renderer.compile(e,wl)}_sceneToCubeUV(t,e,n,i,s){let c=new Le(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(Th),u.toneMapping=qn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let y=new Ns({name:"PMREM.Background",side:He,depthWrite:!1,depthTest:!1}),g=new Jt(new Vn,y),d=!1,_=t.background;_?_.isColor&&(y.color.copy(_),t.background=null,d=!0):(y.color.copy(Th),d=!0);for(let v=0;v<6;v++){let x=v%3;x===0?(c.up.set(0,l[v],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[v],s.y,s.z)):x===1?(c.up.set(0,0,l[v]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[v],s.z)):(c.up.set(0,l[v],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[v]));let R=this._cubeSize;ta(i,x*R,v>2?R:0,R,R),u.setRenderTarget(i),d&&u.render(g,c),u.render(t,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=p,u.autoClear=f,t.background=_}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Pi||t.mapping===Li;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ih()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ch());let s=i?this._cubemapMaterial:this._equirectMaterial,o=new Jt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let c=this._cubeSize;ta(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,wl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Ah[(i-s-1)%Ah.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Jt(this._lodPlanes[i],l),f=l.uniforms,p=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Oi-1),y=s/m,g=isFinite(s)?1+Math.floor(h*y):Oi;g>Oi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Oi}`);let d=[],_=0;for(let T=0;T<Oi;++T){let P=T/y,b=Math.exp(-P*P/2);d.push(b),T===0?_+=b:T<g&&(_+=2*b)}for(let T=0;T<d.length;T++)d[T]=d[T]/_;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=m,f.mipInt.value=v-n;let x=this._sizeLods[i],R=3*x*(i>v-ms?i-v+ms:0),S=4*(this._cubeSize-x);ta(e,R,S,3*x,2*x),c.setRenderTarget(e),c.render(u,wl)}};function Qp(r){let t=[],e=[],n=[],i=r,s=r-ms+1+Eh.length;for(let o=0;o<s;o++){let a=Math.pow(2,i);e.push(a);let c=1/a;o>r-ms?c=Eh[o-r+ms-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,m=6,y=3,g=2,d=1,_=new Float32Array(y*m*p),v=new Float32Array(g*m*p),x=new Float32Array(d*m*p);for(let S=0;S<p;S++){let T=S%3*2/3-1,P=S>2?0:-1,b=[T,P,0,T+2/3,P,0,T+2/3,P+1,0,T,P,0,T+2/3,P+1,0,T,P+1,0];_.set(b,y*m*S),v.set(f,g*m*S);let w=[S,S,S,S,S,S];x.set(w,d*m*S)}let R=new Se;R.setAttribute("position",new ee(_,y)),R.setAttribute("uv",new ee(v,g)),R.setAttribute("faceIndex",new ee(x,d)),t.push(R),i>ms&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Rh(r,t,e){let n=new De(r,t,e);return n.texture.mapping=$s,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ta(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function tm(r,t,e){let n=new Float32Array(Oi),i=new z(0,1,0);return new Ue({name:"SphericalGaussianBlur",defines:{n:Oi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:kl(),fragmentShader:`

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
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function Ch(){return new Ue({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:kl(),fragmentShader:`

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
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function Ih(){return new Ue({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:kl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function kl(){return`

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
	`}function em(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===go||c===yo,h=c===Pi||c===Li;if(l||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new na(r)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return l&&p&&p.height>0||h&&p&&i(p)?(e===null&&(e=new na(r)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function nm(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&rs("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function im(r,t,e,n){let i={},s=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete i[f.id];let p=s.get(f);p&&(t.remove(p),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let p in f)t.update(f[p],r.ARRAY_BUFFER)}function l(u){let f=[],p=u.index,m=u.attributes.position,y=0;if(p!==null){let _=p.array;y=p.version;for(let v=0,x=_.length;v<x;v+=3){let R=_[v+0],S=_[v+1],T=_[v+2];f.push(R,S,S,T,T,R)}}else if(m!==void 0){let _=m.array;y=m.version;for(let v=0,x=_.length/3-1;v<x;v+=3){let R=v+0,S=v+1,T=v+2;f.push(R,S,S,T,T,R)}}else return;let g=new(xl(f)?Os:ks)(f,1);g.version=y;let d=s.get(u);d&&t.remove(d),s.set(u,g)}function h(u){let f=s.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function sm(r,t,e){let n;function i(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function c(f,p){r.drawElements(n,p,s,f*o),e.update(p,n,1)}function l(f,p,m){m!==0&&(r.drawElementsInstanced(n,p,s,f*o,m),e.update(p,n,m))}function h(f,p,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,f,0,m);let g=0;for(let d=0;d<m;d++)g+=p[d];e.update(g,n,1)}function u(f,p,m,y){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<f.length;d++)l(f[d]/o,p[d],y[d]);else{g.multiDrawElementsInstancedWEBGL(n,p,0,s,f,0,y,0,m);let d=0;for(let _=0;_<m;_++)d+=p[_]*y[_];e.update(d,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function rm(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function om(r,t,e){let n=new WeakMap,i=new ue;function s(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let b=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],v=0;p===!0&&(v=1),m===!0&&(v=2),y===!0&&(v=3);let x=a.attributes.position.count*v,R=1;x>t.maxTextureSize&&(R=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let S=new Float32Array(x*R*4*u),T=new Ei(S,x,R,u);T.type=Sn,T.needsUpdate=!0;let P=v*4;for(let w=0;w<u;w++){let L=g[w],D=d[w],V=_[w],$=x*R*4*w;for(let J=0;J<L.count;J++){let K=J*P;p===!0&&(i.fromBufferAttribute(L,J),S[$+K+0]=i.x,S[$+K+1]=i.y,S[$+K+2]=i.z,S[$+K+3]=0),m===!0&&(i.fromBufferAttribute(D,J),S[$+K+4]=i.x,S[$+K+5]=i.y,S[$+K+6]=i.z,S[$+K+7]=0),y===!0&&(i.fromBufferAttribute(V,J),S[$+K+8]=i.x,S[$+K+9]=i.y,S[$+K+10]=i.z,S[$+K+11]=V.itemSize===4?i.w:1)}}f={count:u,texture:T,size:new ie(x,R)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let p=0;for(let y=0;y<l.length;y++)p+=l[y];let m=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(r,"morphTargetBaseInfluence",m),c.getUniforms().setValue(r,"morphTargetInfluences",l)}c.getUniforms().setValue(r,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function am(r,t,e,n){let i=new WeakMap;function s(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(i.get(u)!==l&&(t.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return u}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:o}}var Zh=new qe,Ph=new Ri(1,1),Jh=new Ei,Kh=new Wr,jh=new Bs,Lh=[],Dh=[],Uh=new Float32Array(16),Fh=new Float32Array(9),Nh=new Float32Array(4);function ys(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=Lh[i];if(s===void 0&&(s=new Float32Array(i),Lh[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function Ce(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function Ie(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function sa(r,t){let e=Dh[t];e===void 0&&(e=new Int32Array(t),Dh[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function lm(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function cm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;r.uniform2fv(this.addr,t),Ie(e,t)}}function hm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;r.uniform3fv(this.addr,t),Ie(e,t)}}function um(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;r.uniform4fv(this.addr,t),Ie(e,t)}}function fm(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Ie(e,t)}else{if(Ce(e,n))return;Nh.set(n),r.uniformMatrix2fv(this.addr,!1,Nh),Ie(e,n)}}function dm(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Ie(e,t)}else{if(Ce(e,n))return;Fh.set(n),r.uniformMatrix3fv(this.addr,!1,Fh),Ie(e,n)}}function pm(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Ie(e,t)}else{if(Ce(e,n))return;Uh.set(n),r.uniformMatrix4fv(this.addr,!1,Uh),Ie(e,n)}}function mm(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function gm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;r.uniform2iv(this.addr,t),Ie(e,t)}}function ym(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;r.uniform3iv(this.addr,t),Ie(e,t)}}function xm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;r.uniform4iv(this.addr,t),Ie(e,t)}}function vm(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function _m(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;r.uniform2uiv(this.addr,t),Ie(e,t)}}function Mm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;r.uniform3uiv(this.addr,t),Ie(e,t)}}function bm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;r.uniform4uiv(this.addr,t),Ie(e,t)}}function wm(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(Ph.compareFunction=yl,s=Ph):s=Zh,e.setTexture2D(t||s,i)}function Sm(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Kh,i)}function Em(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||jh,i)}function Tm(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Jh,i)}function Am(r){switch(r){case 5126:return lm;case 35664:return cm;case 35665:return hm;case 35666:return um;case 35674:return fm;case 35675:return dm;case 35676:return pm;case 5124:case 35670:return mm;case 35667:case 35671:return gm;case 35668:case 35672:return ym;case 35669:case 35673:return xm;case 5125:return vm;case 36294:return _m;case 36295:return Mm;case 36296:return bm;case 35678:case 36198:case 36298:case 36306:case 35682:return wm;case 35679:case 36299:case 36307:return Sm;case 35680:case 36300:case 36308:case 36293:return Em;case 36289:case 36303:case 36311:case 36292:return Tm}}function Rm(r,t){r.uniform1fv(this.addr,t)}function Cm(r,t){let e=ys(t,this.size,2);r.uniform2fv(this.addr,e)}function Im(r,t){let e=ys(t,this.size,3);r.uniform3fv(this.addr,e)}function Pm(r,t){let e=ys(t,this.size,4);r.uniform4fv(this.addr,e)}function Lm(r,t){let e=ys(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Dm(r,t){let e=ys(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function Um(r,t){let e=ys(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function Fm(r,t){r.uniform1iv(this.addr,t)}function Nm(r,t){r.uniform2iv(this.addr,t)}function km(r,t){r.uniform3iv(this.addr,t)}function Om(r,t){r.uniform4iv(this.addr,t)}function Bm(r,t){r.uniform1uiv(this.addr,t)}function zm(r,t){r.uniform2uiv(this.addr,t)}function Gm(r,t){r.uniform3uiv(this.addr,t)}function Hm(r,t){r.uniform4uiv(this.addr,t)}function Vm(r,t,e){let n=this.cache,i=t.length,s=sa(e,i);Ce(n,s)||(r.uniform1iv(this.addr,s),Ie(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Zh,s[o])}function Wm(r,t,e){let n=this.cache,i=t.length,s=sa(e,i);Ce(n,s)||(r.uniform1iv(this.addr,s),Ie(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Kh,s[o])}function Xm(r,t,e){let n=this.cache,i=t.length,s=sa(e,i);Ce(n,s)||(r.uniform1iv(this.addr,s),Ie(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||jh,s[o])}function qm(r,t,e){let n=this.cache,i=t.length,s=sa(e,i);Ce(n,s)||(r.uniform1iv(this.addr,s),Ie(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Jh,s[o])}function Ym(r){switch(r){case 5126:return Rm;case 35664:return Cm;case 35665:return Im;case 35666:return Pm;case 35674:return Lm;case 35675:return Dm;case 35676:return Um;case 5124:case 35670:return Fm;case 35667:case 35671:return Nm;case 35668:case 35672:return km;case 35669:case 35673:return Om;case 5125:return Bm;case 36294:return zm;case 36295:return Gm;case 36296:return Hm;case 35678:case 36198:case 36298:case 36306:case 35682:return Vm;case 35679:case 36299:case 36307:return Wm;case 35680:case 36300:case 36308:case 36293:return Xm;case 36289:case 36303:case 36311:case 36292:return qm}}var Cl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Am(e.type)}},Il=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ym(e.type)}},Pl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(t,e[a.id],n)}}},Rl=/(\w+)(\])?(\[|\.)?/g;function kh(r,t){r.seq.push(t),r.map[t.id]=t}function $m(r,t,e){let n=r.name,i=n.length;for(Rl.lastIndex=0;;){let s=Rl.exec(n),o=Rl.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){kh(e,l===void 0?new Cl(a,r,t):new Il(a,r,t));break}else{let u=e.map[a];u===void 0&&(u=new Pl(a),kh(e,u)),e=u}}}var gs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);$m(s,o,this)}}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){let a=e[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function Oh(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var Zm=37297,Jm=0;function Km(r,t){let e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Bh=new Yt;function jm(r){ne._getMatrix(Bh,ne.workingColorSpace,r);let t=`mat3( ${Bh.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(r)){case Ls:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function zh(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Km(r.getShaderSource(t),a)}else return s}function Qm(r,t){let e=jm(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function t0(r,t){let e;switch(t){case eh:e="Linear";break;case nh:e="Reinhard";break;case ih:e="Cineon";break;case sh:e="ACESFilmic";break;case oh:e="AgX";break;case ah:e="Neutral";break;case rh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ea=new z;function e0(){ne.getLuminanceCoefficients(ea);let r=ea.x.toFixed(4),t=ea.y.toFixed(4),e=ea.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function n0(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(tr).join(`
`)}function i0(r){let t=[];for(let e in r){let n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function s0(r,t){let e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(t,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function tr(r){return r!==""}function Gh(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Hh(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var r0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ll(r){return r.replace(r0,a0)}var o0=new Map;function a0(r,t){let e=Zt[t];if(e===void 0){let n=o0.get(t);if(n!==void 0)e=Zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ll(e)}var l0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vh(r){return r.replace(l0,c0)}function c0(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Wh(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function h0(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===il?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===Uc?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===_n&&(t="SHADOWMAP_TYPE_VSM"),t}function u0(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Pi:case Li:t="ENVMAP_TYPE_CUBE";break;case $s:t="ENVMAP_TYPE_CUBE_UV";break}return t}function f0(r){let t="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===Li&&(t="ENVMAP_MODE_REFRACTION"),t}function d0(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case al:t="ENVMAP_BLENDING_MULTIPLY";break;case Qc:t="ENVMAP_BLENDING_MIX";break;case th:t="ENVMAP_BLENDING_ADD";break}return t}function p0(r){let t=r.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function m0(r,t,e,n){let i=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,c=h0(e),l=u0(e),h=f0(e),u=d0(e),f=p0(e),p=n0(e),m=i0(s),y=i.createProgram(),g,d,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(tr).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(tr).join(`
`),d.length>0&&(d+=`
`)):(g=[Wh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(tr).join(`
`),d=[Wh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qn?"#define TONE_MAPPING":"",e.toneMapping!==qn?Zt.tonemapping_pars_fragment:"",e.toneMapping!==qn?t0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,Qm("linearToOutputTexel",e.outputColorSpace),e0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(tr).join(`
`)),o=Ll(o),o=Gh(o,e),o=Hh(o,e),a=Ll(a),a=Gh(a,e),a=Hh(a,e),o=Vh(o),a=Vh(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",e.glslVersion===Tn?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Tn?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let v=_+g+o,x=_+d+a,R=Oh(i,i.VERTEX_SHADER,v),S=Oh(i,i.FRAGMENT_SHADER,x);i.attachShader(y,R),i.attachShader(y,S),e.index0AttributeName!==void 0?i.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(y,0,"position"),i.linkProgram(y);function T(L){if(r.debug.checkShaderErrors){let D=i.getProgramInfoLog(y)||"",V=i.getShaderInfoLog(R)||"",$=i.getShaderInfoLog(S)||"",J=D.trim(),K=V.trim(),nt=$.trim(),H=!0,rt=!0;if(i.getProgramParameter(y,i.LINK_STATUS)===!1)if(H=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,y,R,S);else{let j=zh(i,R,"vertex"),ut=zh(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(y,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+J+`
`+j+`
`+ut)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):(K===""||nt==="")&&(rt=!1);rt&&(L.diagnostics={runnable:H,programLog:J,vertexShader:{log:K,prefix:g},fragmentShader:{log:nt,prefix:d}})}i.deleteShader(R),i.deleteShader(S),P=new gs(i,y),b=s0(i,y)}let P;this.getUniforms=function(){return P===void 0&&T(this),P};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(y,Zm)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Jm++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=R,this.fragmentShader=S,this}var g0=0,Dl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ul(t),e.set(t,n)),n}},Ul=class{constructor(t){this.id=g0++,this.code=t,this.usedTimes=0}};function y0(r,t,e,n,i,s,o){let a=new Fs,c=new Dl,l=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(b){return l.add(b),b===0?"uv":`uv${b}`}function g(b,w,L,D,V){let $=D.fog,J=V.geometry,K=b.isMeshStandardMaterial?D.environment:null,nt=(b.isMeshStandardMaterial?e:t).get(b.envMap||K),H=nt&&nt.mapping===$s?nt.image.height:null,rt=m[b.type];b.precision!==null&&(p=i.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let j=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,ut=j!==void 0?j.length:0,wt=0;J.morphAttributes.position!==void 0&&(wt=1),J.morphAttributes.normal!==void 0&&(wt=2),J.morphAttributes.color!==void 0&&(wt=3);let Kt,O,W,U;if(rt){let ae=An[rt];Kt=ae.vertexShader,O=ae.fragmentShader}else Kt=b.vertexShader,O=b.fragmentShader,c.update(b),W=c.getVertexShaderID(b),U=c.getFragmentShaderID(b);let k=r.getRenderTarget(),Z=r.state.buffers.depth.getReversed(),Q=V.isInstancedMesh===!0,X=V.isBatchedMesh===!0,ct=!!b.map,At=!!b.matcap,I=!!nt,kt=!!b.aoMap,Ot=!!b.lightMap,zt=!!b.bumpMap,Ct=!!b.normalMap,pe=!!b.displacementMap,Et=!!b.emissiveMap,qt=!!b.metalnessMap,ve=!!b.roughnessMap,fe=b.anisotropy>0,C=b.clearcoat>0,M=b.dispersion>0,q=b.iridescence>0,st=b.sheen>0,lt=b.transmission>0,it=fe&&!!b.anisotropyMap,Nt=C&&!!b.clearcoatMap,mt=C&&!!b.clearcoatNormalMap,Dt=C&&!!b.clearcoatRoughnessMap,Ut=q&&!!b.iridescenceMap,dt=q&&!!b.iridescenceThicknessMap,Mt=st&&!!b.sheenColorMap,Vt=st&&!!b.sheenRoughnessMap,Ft=!!b.specularMap,vt=!!b.specularColorMap,$t=!!b.specularIntensityMap,F=lt&&!!b.transmissionMap,pt=lt&&!!b.thicknessMap,gt=!!b.gradientMap,Rt=!!b.alphaMap,ht=b.alphaTest>0,ot=!!b.alphaHash,Pt=!!b.extensions,Xt=qn;b.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Xt=r.toneMapping);let me={shaderID:rt,shaderType:b.type,shaderName:b.name,vertexShader:Kt,fragmentShader:O,defines:b.defines,customVertexShaderID:W,customFragmentShaderID:U,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:X,batchingColor:X&&V._colorsTexture!==null,instancing:Q,instancingColor:Q&&V.instanceColor!==null,instancingMorph:Q&&V.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:k===null?r.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Bn,alphaToCoverage:!!b.alphaToCoverage,map:ct,matcap:At,envMap:I,envMapMode:I&&nt.mapping,envMapCubeUVHeight:H,aoMap:kt,lightMap:Ot,bumpMap:zt,normalMap:Ct,displacementMap:f&&pe,emissiveMap:Et,normalMapObjectSpace:Ct&&b.normalMapType===fh,normalMapTangentSpace:Ct&&b.normalMapType===uh,metalnessMap:qt,roughnessMap:ve,anisotropy:fe,anisotropyMap:it,clearcoat:C,clearcoatMap:Nt,clearcoatNormalMap:mt,clearcoatRoughnessMap:Dt,dispersion:M,iridescence:q,iridescenceMap:Ut,iridescenceThicknessMap:dt,sheen:st,sheenColorMap:Mt,sheenRoughnessMap:Vt,specularMap:Ft,specularColorMap:vt,specularIntensityMap:$t,transmission:lt,transmissionMap:F,thicknessMap:pt,gradientMap:gt,opaque:b.transparent===!1&&b.blending===wi&&b.alphaToCoverage===!1,alphaMap:Rt,alphaTest:ht,alphaHash:ot,combine:b.combine,mapUv:ct&&y(b.map.channel),aoMapUv:kt&&y(b.aoMap.channel),lightMapUv:Ot&&y(b.lightMap.channel),bumpMapUv:zt&&y(b.bumpMap.channel),normalMapUv:Ct&&y(b.normalMap.channel),displacementMapUv:pe&&y(b.displacementMap.channel),emissiveMapUv:Et&&y(b.emissiveMap.channel),metalnessMapUv:qt&&y(b.metalnessMap.channel),roughnessMapUv:ve&&y(b.roughnessMap.channel),anisotropyMapUv:it&&y(b.anisotropyMap.channel),clearcoatMapUv:Nt&&y(b.clearcoatMap.channel),clearcoatNormalMapUv:mt&&y(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Dt&&y(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ut&&y(b.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&y(b.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&y(b.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&y(b.sheenRoughnessMap.channel),specularMapUv:Ft&&y(b.specularMap.channel),specularColorMapUv:vt&&y(b.specularColorMap.channel),specularIntensityMapUv:$t&&y(b.specularIntensityMap.channel),transmissionMapUv:F&&y(b.transmissionMap.channel),thicknessMapUv:pt&&y(b.thicknessMap.channel),alphaMapUv:Rt&&y(b.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(Ct||fe),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!J.attributes.uv&&(ct||Rt),fog:!!$,useFog:b.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Z,skinning:V.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:wt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:r.shadowMap.enabled&&L.length>0,shadowMapType:r.shadowMap.type,toneMapping:Xt,decodeVideoTexture:ct&&b.map.isVideoTexture===!0&&ne.getTransfer(b.map.colorSpace)===ce,decodeVideoTextureEmissive:Et&&b.emissiveMap.isVideoTexture===!0&&ne.getTransfer(b.emissiveMap.colorSpace)===ce,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ve,flipSided:b.side===He,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Pt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pt&&b.extensions.multiDraw===!0||X)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return me.vertexUv1s=l.has(1),me.vertexUv2s=l.has(2),me.vertexUv3s=l.has(3),l.clear(),me}function d(b){let w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(let L in b.defines)w.push(L),w.push(b.defines[L]);return b.isRawShaderMaterial===!1&&(_(w,b),v(w,b),w.push(r.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function _(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapCubeUVHeight),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.morphAttributeCount),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function v(b,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),b.push(a.mask)}function x(b){let w=m[b.type],L;if(w){let D=An[w];L=wh.clone(D.uniforms)}else L=b.uniforms;return L}function R(b,w){let L;for(let D=0,V=h.length;D<V;D++){let $=h[D];if($.cacheKey===w){L=$,++L.usedTimes;break}}return L===void 0&&(L=new m0(r,w,b,s),h.push(L)),L}function S(b){if(--b.usedTimes===0){let w=h.indexOf(b);h[w]=h[h.length-1],h.pop(),b.destroy()}}function T(b){c.remove(b)}function P(){c.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:x,acquireProgram:R,releaseProgram:S,releaseShaderCache:T,programs:h,dispose:P}}function x0(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,c){r.get(o)[a]=c}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function v0(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function Xh(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function qh(){let r=[],t=0,e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(u,f,p,m,y,g){let d=r[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:m,renderOrder:u.renderOrder,z:y,group:g},r[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=m,d.renderOrder=u.renderOrder,d.z=y,d.group=g),t++,d}function a(u,f,p,m,y,g){let d=o(u,f,p,m,y,g);p.transmission>0?n.push(d):p.transparent===!0?i.push(d):e.push(d)}function c(u,f,p,m,y,g){let d=o(u,f,p,m,y,g);p.transmission>0?n.unshift(d):p.transparent===!0?i.unshift(d):e.unshift(d)}function l(u,f){e.length>1&&e.sort(u||v0),n.length>1&&n.sort(f||Xh),i.length>1&&i.sort(f||Xh)}function h(){for(let u=t,f=r.length;u<f;u++){let p=r[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:c,finish:h,sort:l}}function _0(){let r=new WeakMap;function t(n,i){let s=r.get(n),o;return s===void 0?(o=new qh,r.set(n,[o])):i>=s.length?(o=new qh,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function M0(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new te};break;case"SpotLight":e={position:new z,direction:new z,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new z,halfWidth:new z,halfHeight:new z};break}return r[t.id]=e,e}}}function b0(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var w0=0;function S0(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function E0(r){let t=new M0,e=b0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new z);let i=new z,s=new be,o=new be;function a(l){let h=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let p=0,m=0,y=0,g=0,d=0,_=0,v=0,x=0,R=0,S=0,T=0;l.sort(S0);for(let b=0,w=l.length;b<w;b++){let L=l[b],D=L.color,V=L.intensity,$=L.distance,J=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=D.r*V,u+=D.g*V,f+=D.b*V;else if(L.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(L.sh.coefficients[K],V);T++}else if(L.isDirectionalLight){let K=t.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let nt=L.shadow,H=e.get(L);H.shadowIntensity=nt.intensity,H.shadowBias=nt.bias,H.shadowNormalBias=nt.normalBias,H.shadowRadius=nt.radius,H.shadowMapSize=nt.mapSize,n.directionalShadow[p]=H,n.directionalShadowMap[p]=J,n.directionalShadowMatrix[p]=L.shadow.matrix,_++}n.directional[p]=K,p++}else if(L.isSpotLight){let K=t.get(L);K.position.setFromMatrixPosition(L.matrixWorld),K.color.copy(D).multiplyScalar(V),K.distance=$,K.coneCos=Math.cos(L.angle),K.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),K.decay=L.decay,n.spot[y]=K;let nt=L.shadow;if(L.map&&(n.spotLightMap[R]=L.map,R++,nt.updateMatrices(L),L.castShadow&&S++),n.spotLightMatrix[y]=nt.matrix,L.castShadow){let H=e.get(L);H.shadowIntensity=nt.intensity,H.shadowBias=nt.bias,H.shadowNormalBias=nt.normalBias,H.shadowRadius=nt.radius,H.shadowMapSize=nt.mapSize,n.spotShadow[y]=H,n.spotShadowMap[y]=J,x++}y++}else if(L.isRectAreaLight){let K=t.get(L);K.color.copy(D).multiplyScalar(V),K.halfWidth.set(L.width*.5,0,0),K.halfHeight.set(0,L.height*.5,0),n.rectArea[g]=K,g++}else if(L.isPointLight){let K=t.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),K.distance=L.distance,K.decay=L.decay,L.castShadow){let nt=L.shadow,H=e.get(L);H.shadowIntensity=nt.intensity,H.shadowBias=nt.bias,H.shadowNormalBias=nt.normalBias,H.shadowRadius=nt.radius,H.shadowMapSize=nt.mapSize,H.shadowCameraNear=nt.camera.near,H.shadowCameraFar=nt.camera.far,n.pointShadow[m]=H,n.pointShadowMap[m]=J,n.pointShadowMatrix[m]=L.shadow.matrix,v++}n.point[m]=K,m++}else if(L.isHemisphereLight){let K=t.get(L);K.skyColor.copy(L.color).multiplyScalar(V),K.groundColor.copy(L.groundColor).multiplyScalar(V),n.hemi[d]=K,d++}}g>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let P=n.hash;(P.directionalLength!==p||P.pointLength!==m||P.spotLength!==y||P.rectAreaLength!==g||P.hemiLength!==d||P.numDirectionalShadows!==_||P.numPointShadows!==v||P.numSpotShadows!==x||P.numSpotMaps!==R||P.numLightProbes!==T)&&(n.directional.length=p,n.spot.length=y,n.rectArea.length=g,n.point.length=m,n.hemi.length=d,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=x+R-S,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=T,P.directionalLength=p,P.pointLength=m,P.spotLength=y,P.rectAreaLength=g,P.hemiLength=d,P.numDirectionalShadows=_,P.numPointShadows=v,P.numSpotShadows=x,P.numSpotMaps=R,P.numLightProbes=T,n.version=w0++)}function c(l,h){let u=0,f=0,p=0,m=0,y=0,g=h.matrixWorldInverse;for(let d=0,_=l.length;d<_;d++){let v=l[d];if(v.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(g),u++}else if(v.isSpotLight){let x=n.spot[p];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(g),p++}else if(v.isRectAreaLight){let x=n.rectArea[m];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(g),o.identity(),s.copy(v.matrixWorld),s.premultiply(g),o.extractRotation(s),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),m++}else if(v.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){let x=n.hemi[y];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(g),y++}}}return{setup:a,setupView:c,state:n}}function Yh(r){let t=new E0(r),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function T0(r){let t=new WeakMap;function e(i,s=0){let o=t.get(i),a;return o===void 0?(a=new Yh(r),t.set(i,[a])):s>=o.length?(a=new Yh(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var A0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,R0=`uniform sampler2D shadow_pass;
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
}`;function C0(r,t,e){let n=new zs,i=new ie,s=new ie,o=new ue,a=new Jr({depthPacking:hh}),c=new Kr,l={},h=e.maxTextureSize,u={[On]:He,[He]:On,[Ve]:Ve},f=new Ue({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:A0,fragmentShader:R0}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Se;m.setAttribute("position",new ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Jt(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=il;let d=this.type;this.render=function(S,T,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let b=r.getRenderTarget(),w=r.getActiveCubeFace(),L=r.getActiveMipmapLevel(),D=r.state;D.setBlending(Xn),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let V=d!==_n&&this.type===_n,$=d===_n&&this.type!==_n;for(let J=0,K=S.length;J<K;J++){let nt=S[J],H=nt.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",nt,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);let rt=H.getFrameExtents();if(i.multiply(rt),s.copy(H.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/rt.x),i.x=s.x*rt.x,H.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/rt.y),i.y=s.y*rt.y,H.mapSize.y=s.y)),H.map===null||V===!0||$===!0){let ut=this.type!==_n?{minFilter:Ae,magFilter:Ae}:{};H.map!==null&&H.map.dispose(),H.map=new De(i.x,i.y,ut),H.map.texture.name=nt.name+".shadowMap",H.camera.updateProjectionMatrix()}r.setRenderTarget(H.map),r.clear();let j=H.getViewportCount();for(let ut=0;ut<j;ut++){let wt=H.getViewport(ut);o.set(s.x*wt.x,s.y*wt.y,s.x*wt.z,s.y*wt.w),D.viewport(o),H.updateMatrices(nt,ut),n=H.getFrustum(),x(T,P,H.camera,nt,this.type)}H.isPointLightShadow!==!0&&this.type===_n&&_(H,P),H.needsUpdate=!1}d=this.type,g.needsUpdate=!1,r.setRenderTarget(b,w,L)};function _(S,T){let P=t.update(y);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new De(i.x,i.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,r.setRenderTarget(S.mapPass),r.clear(),r.renderBufferDirect(T,null,P,f,y,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,r.setRenderTarget(S.map),r.clear(),r.renderBufferDirect(T,null,P,p,y,null)}function v(S,T,P,b){let w=null,L=P.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)w=L;else if(w=P.isPointLight===!0?c:a,r.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let D=w.uuid,V=T.uuid,$=l[D];$===void 0&&($={},l[D]=$);let J=$[V];J===void 0&&(J=w.clone(),$[V]=J,T.addEventListener("dispose",R)),w=J}if(w.visible=T.visible,w.wireframe=T.wireframe,b===_n?w.side=T.shadowSide!==null?T.shadowSide:T.side:w.side=T.shadowSide!==null?T.shadowSide:u[T.side],w.alphaMap=T.alphaMap,w.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,w.map=T.map,w.clipShadows=T.clipShadows,w.clippingPlanes=T.clippingPlanes,w.clipIntersection=T.clipIntersection,w.displacementMap=T.displacementMap,w.displacementScale=T.displacementScale,w.displacementBias=T.displacementBias,w.wireframeLinewidth=T.wireframeLinewidth,w.linewidth=T.linewidth,P.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let D=r.properties.get(w);D.light=P}return w}function x(S,T,P,b,w){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&w===_n)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,S.matrixWorld);let V=t.update(S),$=S.material;if(Array.isArray($)){let J=V.groups;for(let K=0,nt=J.length;K<nt;K++){let H=J[K],rt=$[H.materialIndex];if(rt&&rt.visible){let j=v(S,rt,b,w);S.onBeforeShadow(r,S,T,P,V,j,H),r.renderBufferDirect(P,null,V,j,S,H),S.onAfterShadow(r,S,T,P,V,j,H)}}}else if($.visible){let J=v(S,$,b,w);S.onBeforeShadow(r,S,T,P,V,J,null),r.renderBufferDirect(P,null,V,J,S,null),S.onAfterShadow(r,S,T,P,V,J,null)}}let D=S.children;for(let V=0,$=D.length;V<$;V++)x(D[V],T,P,b,w)}function R(S){S.target.removeEventListener("dispose",R);for(let P in l){let b=l[P],w=S.target.uuid;w in b&&(b[w].dispose(),delete b[w])}}}var I0={[lo]:co,[ho]:po,[uo]:mo,[Si]:fo,[co]:lo,[po]:ho,[mo]:uo,[fo]:Si};function P0(r,t){function e(){let F=!1,pt=new ue,gt=null,Rt=new ue(0,0,0,0);return{setMask:function(ht){gt!==ht&&!F&&(r.colorMask(ht,ht,ht,ht),gt=ht)},setLocked:function(ht){F=ht},setClear:function(ht,ot,Pt,Xt,me){me===!0&&(ht*=Xt,ot*=Xt,Pt*=Xt),pt.set(ht,ot,Pt,Xt),Rt.equals(pt)===!1&&(r.clearColor(ht,ot,Pt,Xt),Rt.copy(pt))},reset:function(){F=!1,gt=null,Rt.set(-1,0,0,0)}}}function n(){let F=!1,pt=!1,gt=null,Rt=null,ht=null;return{setReversed:function(ot){if(pt!==ot){let Pt=t.get("EXT_clip_control");ot?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT),pt=ot;let Xt=ht;ht=null,this.setClear(Xt)}},getReversed:function(){return pt},setTest:function(ot){ot?k(r.DEPTH_TEST):Z(r.DEPTH_TEST)},setMask:function(ot){gt!==ot&&!F&&(r.depthMask(ot),gt=ot)},setFunc:function(ot){if(pt&&(ot=I0[ot]),Rt!==ot){switch(ot){case lo:r.depthFunc(r.NEVER);break;case co:r.depthFunc(r.ALWAYS);break;case ho:r.depthFunc(r.LESS);break;case Si:r.depthFunc(r.LEQUAL);break;case uo:r.depthFunc(r.EQUAL);break;case fo:r.depthFunc(r.GEQUAL);break;case po:r.depthFunc(r.GREATER);break;case mo:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Rt=ot}},setLocked:function(ot){F=ot},setClear:function(ot){ht!==ot&&(pt&&(ot=1-ot),r.clearDepth(ot),ht=ot)},reset:function(){F=!1,gt=null,Rt=null,ht=null,pt=!1}}}function i(){let F=!1,pt=null,gt=null,Rt=null,ht=null,ot=null,Pt=null,Xt=null,me=null;return{setTest:function(ae){F||(ae?k(r.STENCIL_TEST):Z(r.STENCIL_TEST))},setMask:function(ae){pt!==ae&&!F&&(r.stencilMask(ae),pt=ae)},setFunc:function(ae,In,gn){(gt!==ae||Rt!==In||ht!==gn)&&(r.stencilFunc(ae,In,gn),gt=ae,Rt=In,ht=gn)},setOp:function(ae,In,gn){(ot!==ae||Pt!==In||Xt!==gn)&&(r.stencilOp(ae,In,gn),ot=ae,Pt=In,Xt=gn)},setLocked:function(ae){F=ae},setClear:function(ae){me!==ae&&(r.clearStencil(ae),me=ae)},reset:function(){F=!1,pt=null,gt=null,Rt=null,ht=null,ot=null,Pt=null,Xt=null,me=null}}}let s=new e,o=new n,a=new i,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,p=[],m=null,y=!1,g=null,d=null,_=null,v=null,x=null,R=null,S=null,T=new te(0,0,0),P=0,b=!1,w=null,L=null,D=null,V=null,$=null,J=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,nt=0,H=r.getParameter(r.VERSION);H.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(H)[1]),K=nt>=1):H.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),K=nt>=2);let rt=null,j={},ut=r.getParameter(r.SCISSOR_BOX),wt=r.getParameter(r.VIEWPORT),Kt=new ue().fromArray(ut),O=new ue().fromArray(wt);function W(F,pt,gt,Rt){let ht=new Uint8Array(4),ot=r.createTexture();r.bindTexture(F,ot),r.texParameteri(F,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(F,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Pt=0;Pt<gt;Pt++)F===r.TEXTURE_3D||F===r.TEXTURE_2D_ARRAY?r.texImage3D(pt,0,r.RGBA,1,1,Rt,0,r.RGBA,r.UNSIGNED_BYTE,ht):r.texImage2D(pt+Pt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ht);return ot}let U={};U[r.TEXTURE_2D]=W(r.TEXTURE_2D,r.TEXTURE_2D,1),U[r.TEXTURE_CUBE_MAP]=W(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),U[r.TEXTURE_2D_ARRAY]=W(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),U[r.TEXTURE_3D]=W(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),k(r.DEPTH_TEST),o.setFunc(Si),zt(!1),Ct(nl),k(r.CULL_FACE),kt(Xn);function k(F){h[F]!==!0&&(r.enable(F),h[F]=!0)}function Z(F){h[F]!==!1&&(r.disable(F),h[F]=!1)}function Q(F,pt){return u[F]!==pt?(r.bindFramebuffer(F,pt),u[F]=pt,F===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=pt),F===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=pt),!0):!1}function X(F,pt){let gt=p,Rt=!1;if(F){gt=f.get(pt),gt===void 0&&(gt=[],f.set(pt,gt));let ht=F.textures;if(gt.length!==ht.length||gt[0]!==r.COLOR_ATTACHMENT0){for(let ot=0,Pt=ht.length;ot<Pt;ot++)gt[ot]=r.COLOR_ATTACHMENT0+ot;gt.length=ht.length,Rt=!0}}else gt[0]!==r.BACK&&(gt[0]=r.BACK,Rt=!0);Rt&&r.drawBuffers(gt)}function ct(F){return m!==F?(r.useProgram(F),m=F,!0):!1}let At={[ai]:r.FUNC_ADD,[Nc]:r.FUNC_SUBTRACT,[kc]:r.FUNC_REVERSE_SUBTRACT};At[Oc]=r.MIN,At[Bc]=r.MAX;let I={[zc]:r.ZERO,[Gc]:r.ONE,[Hc]:r.SRC_COLOR,[kr]:r.SRC_ALPHA,[$c]:r.SRC_ALPHA_SATURATE,[qc]:r.DST_COLOR,[Wc]:r.DST_ALPHA,[Vc]:r.ONE_MINUS_SRC_COLOR,[Or]:r.ONE_MINUS_SRC_ALPHA,[Yc]:r.ONE_MINUS_DST_COLOR,[Xc]:r.ONE_MINUS_DST_ALPHA,[Zc]:r.CONSTANT_COLOR,[Jc]:r.ONE_MINUS_CONSTANT_COLOR,[Kc]:r.CONSTANT_ALPHA,[jc]:r.ONE_MINUS_CONSTANT_ALPHA};function kt(F,pt,gt,Rt,ht,ot,Pt,Xt,me,ae){if(F===Xn){y===!0&&(Z(r.BLEND),y=!1);return}if(y===!1&&(k(r.BLEND),y=!0),F!==Fc){if(F!==g||ae!==b){if((d!==ai||x!==ai)&&(r.blendEquation(r.FUNC_ADD),d=ai,x=ai),ae)switch(F){case wi:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case sl:r.blendFunc(r.ONE,r.ONE);break;case rl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case ol:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case wi:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case sl:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case rl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ol:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}_=null,v=null,R=null,S=null,T.set(0,0,0),P=0,g=F,b=ae}return}ht=ht||pt,ot=ot||gt,Pt=Pt||Rt,(pt!==d||ht!==x)&&(r.blendEquationSeparate(At[pt],At[ht]),d=pt,x=ht),(gt!==_||Rt!==v||ot!==R||Pt!==S)&&(r.blendFuncSeparate(I[gt],I[Rt],I[ot],I[Pt]),_=gt,v=Rt,R=ot,S=Pt),(Xt.equals(T)===!1||me!==P)&&(r.blendColor(Xt.r,Xt.g,Xt.b,me),T.copy(Xt),P=me),g=F,b=!1}function Ot(F,pt){F.side===Ve?Z(r.CULL_FACE):k(r.CULL_FACE);let gt=F.side===He;pt&&(gt=!gt),zt(gt),F.blending===wi&&F.transparent===!1?kt(Xn):kt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);let Rt=F.stencilWrite;a.setTest(Rt),Rt&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Et(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?k(r.SAMPLE_ALPHA_TO_COVERAGE):Z(r.SAMPLE_ALPHA_TO_COVERAGE)}function zt(F){w!==F&&(F?r.frontFace(r.CW):r.frontFace(r.CCW),w=F)}function Ct(F){F!==Lc?(k(r.CULL_FACE),F!==L&&(F===nl?r.cullFace(r.BACK):F===Dc?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Z(r.CULL_FACE),L=F}function pe(F){F!==D&&(K&&r.lineWidth(F),D=F)}function Et(F,pt,gt){F?(k(r.POLYGON_OFFSET_FILL),(V!==pt||$!==gt)&&(r.polygonOffset(pt,gt),V=pt,$=gt)):Z(r.POLYGON_OFFSET_FILL)}function qt(F){F?k(r.SCISSOR_TEST):Z(r.SCISSOR_TEST)}function ve(F){F===void 0&&(F=r.TEXTURE0+J-1),rt!==F&&(r.activeTexture(F),rt=F)}function fe(F,pt,gt){gt===void 0&&(rt===null?gt=r.TEXTURE0+J-1:gt=rt);let Rt=j[gt];Rt===void 0&&(Rt={type:void 0,texture:void 0},j[gt]=Rt),(Rt.type!==F||Rt.texture!==pt)&&(rt!==gt&&(r.activeTexture(gt),rt=gt),r.bindTexture(F,pt||U[F]),Rt.type=F,Rt.texture=pt)}function C(){let F=j[rt];F!==void 0&&F.type!==void 0&&(r.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function M(){try{r.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function q(){try{r.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function st(){try{r.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function lt(){try{r.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function it(){try{r.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Nt(){try{r.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function mt(){try{r.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Dt(){try{r.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ut(){try{r.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function dt(){try{r.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Mt(F){Kt.equals(F)===!1&&(r.scissor(F.x,F.y,F.z,F.w),Kt.copy(F))}function Vt(F){O.equals(F)===!1&&(r.viewport(F.x,F.y,F.z,F.w),O.copy(F))}function Ft(F,pt){let gt=l.get(pt);gt===void 0&&(gt=new WeakMap,l.set(pt,gt));let Rt=gt.get(F);Rt===void 0&&(Rt=r.getUniformBlockIndex(pt,F.name),gt.set(F,Rt))}function vt(F,pt){let Rt=l.get(pt).get(F);c.get(pt)!==Rt&&(r.uniformBlockBinding(pt,Rt,F.__bindingPointIndex),c.set(pt,Rt))}function $t(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},rt=null,j={},u={},f=new WeakMap,p=[],m=null,y=!1,g=null,d=null,_=null,v=null,x=null,R=null,S=null,T=new te(0,0,0),P=0,b=!1,w=null,L=null,D=null,V=null,$=null,Kt.set(0,0,r.canvas.width,r.canvas.height),O.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:k,disable:Z,bindFramebuffer:Q,drawBuffers:X,useProgram:ct,setBlending:kt,setMaterial:Ot,setFlipSided:zt,setCullFace:Ct,setLineWidth:pe,setPolygonOffset:Et,setScissorTest:qt,activeTexture:ve,bindTexture:fe,unbindTexture:C,compressedTexImage2D:M,compressedTexImage3D:q,texImage2D:Ut,texImage3D:dt,updateUBOMapping:Ft,uniformBlockBinding:vt,texStorage2D:mt,texStorage3D:Dt,texSubImage2D:st,texSubImage3D:lt,compressedTexSubImage2D:it,compressedTexSubImage3D:Nt,scissor:Mt,viewport:Vt,reset:$t}}function L0(r,t,e,n,i,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ie,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,M){return p?new OffscreenCanvas(C,M):Us("canvas")}function y(C,M,q){let st=1,lt=fe(C);if((lt.width>q||lt.height>q)&&(st=q/Math.max(lt.width,lt.height)),st<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let it=Math.floor(st*lt.width),Nt=Math.floor(st*lt.height);u===void 0&&(u=m(it,Nt));let mt=M?m(it,Nt):u;return mt.width=it,mt.height=Nt,mt.getContext("2d").drawImage(C,0,0,it,Nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+it+"x"+Nt+")."),mt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),C;return C}function g(C){return C.generateMipmaps}function d(C){r.generateMipmap(C)}function _(C){return C.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?r.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function v(C,M,q,st,lt=!1){if(C!==null){if(r[C]!==void 0)return r[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let it=M;if(M===r.RED&&(q===r.FLOAT&&(it=r.R32F),q===r.HALF_FLOAT&&(it=r.R16F),q===r.UNSIGNED_BYTE&&(it=r.R8)),M===r.RED_INTEGER&&(q===r.UNSIGNED_BYTE&&(it=r.R8UI),q===r.UNSIGNED_SHORT&&(it=r.R16UI),q===r.UNSIGNED_INT&&(it=r.R32UI),q===r.BYTE&&(it=r.R8I),q===r.SHORT&&(it=r.R16I),q===r.INT&&(it=r.R32I)),M===r.RG&&(q===r.FLOAT&&(it=r.RG32F),q===r.HALF_FLOAT&&(it=r.RG16F),q===r.UNSIGNED_BYTE&&(it=r.RG8)),M===r.RG_INTEGER&&(q===r.UNSIGNED_BYTE&&(it=r.RG8UI),q===r.UNSIGNED_SHORT&&(it=r.RG16UI),q===r.UNSIGNED_INT&&(it=r.RG32UI),q===r.BYTE&&(it=r.RG8I),q===r.SHORT&&(it=r.RG16I),q===r.INT&&(it=r.RG32I)),M===r.RGB_INTEGER&&(q===r.UNSIGNED_BYTE&&(it=r.RGB8UI),q===r.UNSIGNED_SHORT&&(it=r.RGB16UI),q===r.UNSIGNED_INT&&(it=r.RGB32UI),q===r.BYTE&&(it=r.RGB8I),q===r.SHORT&&(it=r.RGB16I),q===r.INT&&(it=r.RGB32I)),M===r.RGBA_INTEGER&&(q===r.UNSIGNED_BYTE&&(it=r.RGBA8UI),q===r.UNSIGNED_SHORT&&(it=r.RGBA16UI),q===r.UNSIGNED_INT&&(it=r.RGBA32UI),q===r.BYTE&&(it=r.RGBA8I),q===r.SHORT&&(it=r.RGBA16I),q===r.INT&&(it=r.RGBA32I)),M===r.RGB&&(q===r.UNSIGNED_INT_5_9_9_9_REV&&(it=r.RGB9_E5),q===r.UNSIGNED_INT_10F_11F_11F_REV&&(it=r.R11F_G11F_B10F)),M===r.RGBA){let Nt=lt?Ls:ne.getTransfer(st);q===r.FLOAT&&(it=r.RGBA32F),q===r.HALF_FLOAT&&(it=r.RGBA16F),q===r.UNSIGNED_BYTE&&(it=Nt===ce?r.SRGB8_ALPHA8:r.RGBA8),q===r.UNSIGNED_SHORT_4_4_4_4&&(it=r.RGBA4),q===r.UNSIGNED_SHORT_5_5_5_1&&(it=r.RGB5_A1)}return(it===r.R16F||it===r.R32F||it===r.RG16F||it===r.RG32F||it===r.RGBA16F||it===r.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function x(C,M){let q;return C?M===null||M===wn||M===fs?q=r.DEPTH24_STENCIL8:M===Sn?q=r.DEPTH32F_STENCIL8:M===us&&(q=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===wn||M===fs?q=r.DEPTH_COMPONENT24:M===Sn?q=r.DEPTH_COMPONENT32F:M===us&&(q=r.DEPTH_COMPONENT16),q}function R(C,M){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ae&&C.minFilter!==dn?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function S(C){let M=C.target;M.removeEventListener("dispose",S),P(M),M.isVideoTexture&&h.delete(M)}function T(C){let M=C.target;M.removeEventListener("dispose",T),w(M)}function P(C){let M=n.get(C);if(M.__webglInit===void 0)return;let q=C.source,st=f.get(q);if(st){let lt=st[M.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&b(C),Object.keys(st).length===0&&f.delete(q)}n.remove(C)}function b(C){let M=n.get(C);r.deleteTexture(M.__webglTexture);let q=C.source,st=f.get(q);delete st[M.__cacheKey],o.memory.textures--}function w(C){let M=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(M.__webglFramebuffer[st]))for(let lt=0;lt<M.__webglFramebuffer[st].length;lt++)r.deleteFramebuffer(M.__webglFramebuffer[st][lt]);else r.deleteFramebuffer(M.__webglFramebuffer[st]);M.__webglDepthbuffer&&r.deleteRenderbuffer(M.__webglDepthbuffer[st])}else{if(Array.isArray(M.__webglFramebuffer))for(let st=0;st<M.__webglFramebuffer.length;st++)r.deleteFramebuffer(M.__webglFramebuffer[st]);else r.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&r.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&r.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let st=0;st<M.__webglColorRenderbuffer.length;st++)M.__webglColorRenderbuffer[st]&&r.deleteRenderbuffer(M.__webglColorRenderbuffer[st]);M.__webglDepthRenderbuffer&&r.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let q=C.textures;for(let st=0,lt=q.length;st<lt;st++){let it=n.get(q[st]);it.__webglTexture&&(r.deleteTexture(it.__webglTexture),o.memory.textures--),n.remove(q[st])}n.remove(C)}let L=0;function D(){L=0}function V(){let C=L;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),L+=1,C}function $(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function J(C,M){let q=n.get(C);if(C.isVideoTexture&&qt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&q.__version!==C.version){let st=C.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{U(q,C,M);return}}else C.isExternalTexture&&(q.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,q.__webglTexture,r.TEXTURE0+M)}function K(C,M){let q=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){U(q,C,M);return}e.bindTexture(r.TEXTURE_2D_ARRAY,q.__webglTexture,r.TEXTURE0+M)}function nt(C,M){let q=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){U(q,C,M);return}e.bindTexture(r.TEXTURE_3D,q.__webglTexture,r.TEXTURE0+M)}function H(C,M){let q=n.get(C);if(C.version>0&&q.__version!==C.version){k(q,C,M);return}e.bindTexture(r.TEXTURE_CUBE_MAP,q.__webglTexture,r.TEXTURE0+M)}let rt={[is]:r.REPEAT,[oi]:r.CLAMP_TO_EDGE,[Br]:r.MIRRORED_REPEAT},j={[Ae]:r.NEAREST,[lh]:r.NEAREST_MIPMAP_NEAREST,[Di]:r.NEAREST_MIPMAP_LINEAR,[dn]:r.LINEAR,[xo]:r.LINEAR_MIPMAP_NEAREST,[Mn]:r.LINEAR_MIPMAP_LINEAR},ut={[dh]:r.NEVER,[vh]:r.ALWAYS,[ph]:r.LESS,[yl]:r.LEQUAL,[mh]:r.EQUAL,[xh]:r.GEQUAL,[gh]:r.GREATER,[yh]:r.NOTEQUAL};function wt(C,M){if(M.type===Sn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===dn||M.magFilter===xo||M.magFilter===Di||M.magFilter===Mn||M.minFilter===dn||M.minFilter===xo||M.minFilter===Di||M.minFilter===Mn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(C,r.TEXTURE_WRAP_S,rt[M.wrapS]),r.texParameteri(C,r.TEXTURE_WRAP_T,rt[M.wrapT]),(C===r.TEXTURE_3D||C===r.TEXTURE_2D_ARRAY)&&r.texParameteri(C,r.TEXTURE_WRAP_R,rt[M.wrapR]),r.texParameteri(C,r.TEXTURE_MAG_FILTER,j[M.magFilter]),r.texParameteri(C,r.TEXTURE_MIN_FILTER,j[M.minFilter]),M.compareFunction&&(r.texParameteri(C,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(C,r.TEXTURE_COMPARE_FUNC,ut[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Ae||M.minFilter!==Di&&M.minFilter!==Mn||M.type===Sn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");r.texParameterf(C,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Kt(C,M){let q=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",S));let st=M.source,lt=f.get(st);lt===void 0&&(lt={},f.set(st,lt));let it=$(M);if(it!==C.__cacheKey){lt[it]===void 0&&(lt[it]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,q=!0),lt[it].usedTimes++;let Nt=lt[C.__cacheKey];Nt!==void 0&&(lt[C.__cacheKey].usedTimes--,Nt.usedTimes===0&&b(M)),C.__cacheKey=it,C.__webglTexture=lt[it].texture}return q}function O(C,M,q){return Math.floor(Math.floor(C/q)/M)}function W(C,M,q,st){let it=C.updateRanges;if(it.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,M.width,M.height,q,st,M.data);else{it.sort((dt,Mt)=>dt.start-Mt.start);let Nt=0;for(let dt=1;dt<it.length;dt++){let Mt=it[Nt],Vt=it[dt],Ft=Mt.start+Mt.count,vt=O(Vt.start,M.width,4),$t=O(Mt.start,M.width,4);Vt.start<=Ft+1&&vt===$t&&O(Vt.start+Vt.count-1,M.width,4)===vt?Mt.count=Math.max(Mt.count,Vt.start+Vt.count-Mt.start):(++Nt,it[Nt]=Vt)}it.length=Nt+1;let mt=r.getParameter(r.UNPACK_ROW_LENGTH),Dt=r.getParameter(r.UNPACK_SKIP_PIXELS),Ut=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,M.width);for(let dt=0,Mt=it.length;dt<Mt;dt++){let Vt=it[dt],Ft=Math.floor(Vt.start/4),vt=Math.ceil(Vt.count/4),$t=Ft%M.width,F=Math.floor(Ft/M.width),pt=vt,gt=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,$t),r.pixelStorei(r.UNPACK_SKIP_ROWS,F),e.texSubImage2D(r.TEXTURE_2D,0,$t,F,pt,gt,q,st,M.data)}C.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,mt),r.pixelStorei(r.UNPACK_SKIP_PIXELS,Dt),r.pixelStorei(r.UNPACK_SKIP_ROWS,Ut)}}function U(C,M,q){let st=r.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(st=r.TEXTURE_2D_ARRAY),M.isData3DTexture&&(st=r.TEXTURE_3D);let lt=Kt(C,M),it=M.source;e.bindTexture(st,C.__webglTexture,r.TEXTURE0+q);let Nt=n.get(it);if(it.version!==Nt.__version||lt===!0){e.activeTexture(r.TEXTURE0+q);let mt=ne.getPrimaries(ne.workingColorSpace),Dt=M.colorSpace===Yn?null:ne.getPrimaries(M.colorSpace),Ut=M.colorSpace===Yn||mt===Dt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,M.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,M.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);let dt=y(M.image,!1,i.maxTextureSize);dt=ve(M,dt);let Mt=s.convert(M.format,M.colorSpace),Vt=s.convert(M.type),Ft=v(M.internalFormat,Mt,Vt,M.colorSpace,M.isVideoTexture);wt(st,M);let vt,$t=M.mipmaps,F=M.isVideoTexture!==!0,pt=Nt.__version===void 0||lt===!0,gt=it.dataReady,Rt=R(M,dt);if(M.isDepthTexture)Ft=x(M.format===ds,M.type),pt&&(F?e.texStorage2D(r.TEXTURE_2D,1,Ft,dt.width,dt.height):e.texImage2D(r.TEXTURE_2D,0,Ft,dt.width,dt.height,0,Mt,Vt,null));else if(M.isDataTexture)if($t.length>0){F&&pt&&e.texStorage2D(r.TEXTURE_2D,Rt,Ft,$t[0].width,$t[0].height);for(let ht=0,ot=$t.length;ht<ot;ht++)vt=$t[ht],F?gt&&e.texSubImage2D(r.TEXTURE_2D,ht,0,0,vt.width,vt.height,Mt,Vt,vt.data):e.texImage2D(r.TEXTURE_2D,ht,Ft,vt.width,vt.height,0,Mt,Vt,vt.data);M.generateMipmaps=!1}else F?(pt&&e.texStorage2D(r.TEXTURE_2D,Rt,Ft,dt.width,dt.height),gt&&W(M,dt,Mt,Vt)):e.texImage2D(r.TEXTURE_2D,0,Ft,dt.width,dt.height,0,Mt,Vt,dt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){F&&pt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Rt,Ft,$t[0].width,$t[0].height,dt.depth);for(let ht=0,ot=$t.length;ht<ot;ht++)if(vt=$t[ht],M.format!==$e)if(Mt!==null)if(F){if(gt)if(M.layerUpdates.size>0){let Pt=bl(vt.width,vt.height,M.format,M.type);for(let Xt of M.layerUpdates){let me=vt.data.subarray(Xt*Pt/vt.data.BYTES_PER_ELEMENT,(Xt+1)*Pt/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ht,0,0,Xt,vt.width,vt.height,1,Mt,me)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ht,0,0,0,vt.width,vt.height,dt.depth,Mt,vt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ht,Ft,vt.width,vt.height,dt.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?gt&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,ht,0,0,0,vt.width,vt.height,dt.depth,Mt,Vt,vt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,ht,Ft,vt.width,vt.height,dt.depth,0,Mt,Vt,vt.data)}else{F&&pt&&e.texStorage2D(r.TEXTURE_2D,Rt,Ft,$t[0].width,$t[0].height);for(let ht=0,ot=$t.length;ht<ot;ht++)vt=$t[ht],M.format!==$e?Mt!==null?F?gt&&e.compressedTexSubImage2D(r.TEXTURE_2D,ht,0,0,vt.width,vt.height,Mt,vt.data):e.compressedTexImage2D(r.TEXTURE_2D,ht,Ft,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?gt&&e.texSubImage2D(r.TEXTURE_2D,ht,0,0,vt.width,vt.height,Mt,Vt,vt.data):e.texImage2D(r.TEXTURE_2D,ht,Ft,vt.width,vt.height,0,Mt,Vt,vt.data)}else if(M.isDataArrayTexture)if(F){if(pt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Rt,Ft,dt.width,dt.height,dt.depth),gt)if(M.layerUpdates.size>0){let ht=bl(dt.width,dt.height,M.format,M.type);for(let ot of M.layerUpdates){let Pt=dt.data.subarray(ot*ht/dt.data.BYTES_PER_ELEMENT,(ot+1)*ht/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ot,dt.width,dt.height,1,Mt,Vt,Pt)}M.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,Mt,Vt,dt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Ft,dt.width,dt.height,dt.depth,0,Mt,Vt,dt.data);else if(M.isData3DTexture)F?(pt&&e.texStorage3D(r.TEXTURE_3D,Rt,Ft,dt.width,dt.height,dt.depth),gt&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,Mt,Vt,dt.data)):e.texImage3D(r.TEXTURE_3D,0,Ft,dt.width,dt.height,dt.depth,0,Mt,Vt,dt.data);else if(M.isFramebufferTexture){if(pt)if(F)e.texStorage2D(r.TEXTURE_2D,Rt,Ft,dt.width,dt.height);else{let ht=dt.width,ot=dt.height;for(let Pt=0;Pt<Rt;Pt++)e.texImage2D(r.TEXTURE_2D,Pt,Ft,ht,ot,0,Mt,Vt,null),ht>>=1,ot>>=1}}else if($t.length>0){if(F&&pt){let ht=fe($t[0]);e.texStorage2D(r.TEXTURE_2D,Rt,Ft,ht.width,ht.height)}for(let ht=0,ot=$t.length;ht<ot;ht++)vt=$t[ht],F?gt&&e.texSubImage2D(r.TEXTURE_2D,ht,0,0,Mt,Vt,vt):e.texImage2D(r.TEXTURE_2D,ht,Ft,Mt,Vt,vt);M.generateMipmaps=!1}else if(F){if(pt){let ht=fe(dt);e.texStorage2D(r.TEXTURE_2D,Rt,Ft,ht.width,ht.height)}gt&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,Mt,Vt,dt)}else e.texImage2D(r.TEXTURE_2D,0,Ft,Mt,Vt,dt);g(M)&&d(st),Nt.__version=it.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function k(C,M,q){if(M.image.length!==6)return;let st=Kt(C,M),lt=M.source;e.bindTexture(r.TEXTURE_CUBE_MAP,C.__webglTexture,r.TEXTURE0+q);let it=n.get(lt);if(lt.version!==it.__version||st===!0){e.activeTexture(r.TEXTURE0+q);let Nt=ne.getPrimaries(ne.workingColorSpace),mt=M.colorSpace===Yn?null:ne.getPrimaries(M.colorSpace),Dt=M.colorSpace===Yn||Nt===mt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,M.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,M.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let Ut=M.isCompressedTexture||M.image[0].isCompressedTexture,dt=M.image[0]&&M.image[0].isDataTexture,Mt=[];for(let ot=0;ot<6;ot++)!Ut&&!dt?Mt[ot]=y(M.image[ot],!0,i.maxCubemapSize):Mt[ot]=dt?M.image[ot].image:M.image[ot],Mt[ot]=ve(M,Mt[ot]);let Vt=Mt[0],Ft=s.convert(M.format,M.colorSpace),vt=s.convert(M.type),$t=v(M.internalFormat,Ft,vt,M.colorSpace),F=M.isVideoTexture!==!0,pt=it.__version===void 0||st===!0,gt=lt.dataReady,Rt=R(M,Vt);wt(r.TEXTURE_CUBE_MAP,M);let ht;if(Ut){F&&pt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,Rt,$t,Vt.width,Vt.height);for(let ot=0;ot<6;ot++){ht=Mt[ot].mipmaps;for(let Pt=0;Pt<ht.length;Pt++){let Xt=ht[Pt];M.format!==$e?Ft!==null?F?gt&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Pt,0,0,Xt.width,Xt.height,Ft,Xt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Pt,$t,Xt.width,Xt.height,0,Xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?gt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Pt,0,0,Xt.width,Xt.height,Ft,vt,Xt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Pt,$t,Xt.width,Xt.height,0,Ft,vt,Xt.data)}}}else{if(ht=M.mipmaps,F&&pt){ht.length>0&&Rt++;let ot=fe(Mt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,Rt,$t,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(dt){F?gt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Mt[ot].width,Mt[ot].height,Ft,vt,Mt[ot].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,$t,Mt[ot].width,Mt[ot].height,0,Ft,vt,Mt[ot].data);for(let Pt=0;Pt<ht.length;Pt++){let me=ht[Pt].image[ot].image;F?gt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Pt+1,0,0,me.width,me.height,Ft,vt,me.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Pt+1,$t,me.width,me.height,0,Ft,vt,me.data)}}else{F?gt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Ft,vt,Mt[ot]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,$t,Ft,vt,Mt[ot]);for(let Pt=0;Pt<ht.length;Pt++){let Xt=ht[Pt];F?gt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Pt+1,0,0,Ft,vt,Xt.image[ot]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Pt+1,$t,Ft,vt,Xt.image[ot])}}}g(M)&&d(r.TEXTURE_CUBE_MAP),it.__version=lt.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function Z(C,M,q,st,lt,it){let Nt=s.convert(q.format,q.colorSpace),mt=s.convert(q.type),Dt=v(q.internalFormat,Nt,mt,q.colorSpace),Ut=n.get(M),dt=n.get(q);if(dt.__renderTarget=M,!Ut.__hasExternalTextures){let Mt=Math.max(1,M.width>>it),Vt=Math.max(1,M.height>>it);lt===r.TEXTURE_3D||lt===r.TEXTURE_2D_ARRAY?e.texImage3D(lt,it,Dt,Mt,Vt,M.depth,0,Nt,mt,null):e.texImage2D(lt,it,Dt,Mt,Vt,0,Nt,mt,null)}e.bindFramebuffer(r.FRAMEBUFFER,C),Et(M)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,st,lt,dt.__webglTexture,0,pe(M)):(lt===r.TEXTURE_2D||lt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,st,lt,dt.__webglTexture,it),e.bindFramebuffer(r.FRAMEBUFFER,null)}function Q(C,M,q){if(r.bindRenderbuffer(r.RENDERBUFFER,C),M.depthBuffer){let st=M.depthTexture,lt=st&&st.isDepthTexture?st.type:null,it=x(M.stencilBuffer,lt),Nt=M.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,mt=pe(M);Et(M)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,mt,it,M.width,M.height):q?r.renderbufferStorageMultisample(r.RENDERBUFFER,mt,it,M.width,M.height):r.renderbufferStorage(r.RENDERBUFFER,it,M.width,M.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Nt,r.RENDERBUFFER,C)}else{let st=M.textures;for(let lt=0;lt<st.length;lt++){let it=st[lt],Nt=s.convert(it.format,it.colorSpace),mt=s.convert(it.type),Dt=v(it.internalFormat,Nt,mt,it.colorSpace),Ut=pe(M);q&&Et(M)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ut,Dt,M.width,M.height):Et(M)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ut,Dt,M.width,M.height):r.renderbufferStorage(r.RENDERBUFFER,Dt,M.width,M.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function X(C,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let st=n.get(M.depthTexture);st.__renderTarget=M,(!st.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),J(M.depthTexture,0);let lt=st.__webglTexture,it=pe(M);if(M.depthTexture.format===ss)Et(M)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,lt,0,it):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,lt,0);else if(M.depthTexture.format===ds)Et(M)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,lt,0,it):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function ct(C){let M=n.get(C),q=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let st=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),st){let lt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,st.removeEventListener("dispose",lt)};st.addEventListener("dispose",lt),M.__depthDisposeCallback=lt}M.__boundDepthTexture=st}if(C.depthTexture&&!M.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");let st=C.texture.mipmaps;st&&st.length>0?X(M.__webglFramebuffer[0],C):X(M.__webglFramebuffer,C)}else if(q){M.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer[st]),M.__webglDepthbuffer[st]===void 0)M.__webglDepthbuffer[st]=r.createRenderbuffer(),Q(M.__webglDepthbuffer[st],C,!1);else{let lt=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,it=M.__webglDepthbuffer[st];r.bindRenderbuffer(r.RENDERBUFFER,it),r.framebufferRenderbuffer(r.FRAMEBUFFER,lt,r.RENDERBUFFER,it)}}else{let st=C.texture.mipmaps;if(st&&st.length>0?e.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=r.createRenderbuffer(),Q(M.__webglDepthbuffer,C,!1);else{let lt=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,it=M.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,it),r.framebufferRenderbuffer(r.FRAMEBUFFER,lt,r.RENDERBUFFER,it)}}e.bindFramebuffer(r.FRAMEBUFFER,null)}function At(C,M,q){let st=n.get(C);M!==void 0&&Z(st.__webglFramebuffer,C,C.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),q!==void 0&&ct(C)}function I(C){let M=C.texture,q=n.get(C),st=n.get(M);C.addEventListener("dispose",T);let lt=C.textures,it=C.isWebGLCubeRenderTarget===!0,Nt=lt.length>1;if(Nt||(st.__webglTexture===void 0&&(st.__webglTexture=r.createTexture()),st.__version=M.version,o.memory.textures++),it){q.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(M.mipmaps&&M.mipmaps.length>0){q.__webglFramebuffer[mt]=[];for(let Dt=0;Dt<M.mipmaps.length;Dt++)q.__webglFramebuffer[mt][Dt]=r.createFramebuffer()}else q.__webglFramebuffer[mt]=r.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){q.__webglFramebuffer=[];for(let mt=0;mt<M.mipmaps.length;mt++)q.__webglFramebuffer[mt]=r.createFramebuffer()}else q.__webglFramebuffer=r.createFramebuffer();if(Nt)for(let mt=0,Dt=lt.length;mt<Dt;mt++){let Ut=n.get(lt[mt]);Ut.__webglTexture===void 0&&(Ut.__webglTexture=r.createTexture(),o.memory.textures++)}if(C.samples>0&&Et(C)===!1){q.__webglMultisampledFramebuffer=r.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let mt=0;mt<lt.length;mt++){let Dt=lt[mt];q.__webglColorRenderbuffer[mt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,q.__webglColorRenderbuffer[mt]);let Ut=s.convert(Dt.format,Dt.colorSpace),dt=s.convert(Dt.type),Mt=v(Dt.internalFormat,Ut,dt,Dt.colorSpace,C.isXRRenderTarget===!0),Vt=pe(C);r.renderbufferStorageMultisample(r.RENDERBUFFER,Vt,Mt,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+mt,r.RENDERBUFFER,q.__webglColorRenderbuffer[mt])}r.bindRenderbuffer(r.RENDERBUFFER,null),C.depthBuffer&&(q.__webglDepthRenderbuffer=r.createRenderbuffer(),Q(q.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(it){e.bindTexture(r.TEXTURE_CUBE_MAP,st.__webglTexture),wt(r.TEXTURE_CUBE_MAP,M);for(let mt=0;mt<6;mt++)if(M.mipmaps&&M.mipmaps.length>0)for(let Dt=0;Dt<M.mipmaps.length;Dt++)Z(q.__webglFramebuffer[mt][Dt],C,M,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Dt);else Z(q.__webglFramebuffer[mt],C,M,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);g(M)&&d(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Nt){for(let mt=0,Dt=lt.length;mt<Dt;mt++){let Ut=lt[mt],dt=n.get(Ut),Mt=r.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Mt=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(Mt,dt.__webglTexture),wt(Mt,Ut),Z(q.__webglFramebuffer,C,Ut,r.COLOR_ATTACHMENT0+mt,Mt,0),g(Ut)&&d(Mt)}e.unbindTexture()}else{let mt=r.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(mt=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(mt,st.__webglTexture),wt(mt,M),M.mipmaps&&M.mipmaps.length>0)for(let Dt=0;Dt<M.mipmaps.length;Dt++)Z(q.__webglFramebuffer[Dt],C,M,r.COLOR_ATTACHMENT0,mt,Dt);else Z(q.__webglFramebuffer,C,M,r.COLOR_ATTACHMENT0,mt,0);g(M)&&d(mt),e.unbindTexture()}C.depthBuffer&&ct(C)}function kt(C){let M=C.textures;for(let q=0,st=M.length;q<st;q++){let lt=M[q];if(g(lt)){let it=_(C),Nt=n.get(lt).__webglTexture;e.bindTexture(it,Nt),d(it),e.unbindTexture()}}}let Ot=[],zt=[];function Ct(C){if(C.samples>0){if(Et(C)===!1){let M=C.textures,q=C.width,st=C.height,lt=r.COLOR_BUFFER_BIT,it=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Nt=n.get(C),mt=M.length>1;if(mt)for(let Ut=0;Ut<M.length;Ut++)e.bindFramebuffer(r.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ut,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,Nt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ut,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer);let Dt=C.texture.mipmaps;Dt&&Dt.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Ut=0;Ut<M.length;Ut++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(lt|=r.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(lt|=r.STENCIL_BUFFER_BIT)),mt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Nt.__webglColorRenderbuffer[Ut]);let dt=n.get(M[Ut]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,dt,0)}r.blitFramebuffer(0,0,q,st,0,0,q,st,lt,r.NEAREST),c===!0&&(Ot.length=0,zt.length=0,Ot.push(r.COLOR_ATTACHMENT0+Ut),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Ot.push(it),zt.push(it),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,zt)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Ot))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),mt)for(let Ut=0;Ut<M.length;Ut++){e.bindFramebuffer(r.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ut,r.RENDERBUFFER,Nt.__webglColorRenderbuffer[Ut]);let dt=n.get(M[Ut]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,Nt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ut,r.TEXTURE_2D,dt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let M=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[M])}}}function pe(C){return Math.min(i.maxSamples,C.samples)}function Et(C){let M=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function qt(C){let M=o.render.frame;h.get(C)!==M&&(h.set(C,M),C.update())}function ve(C,M){let q=C.colorSpace,st=C.format,lt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||q!==Bn&&q!==Yn&&(ne.getTransfer(q)===ce?(st!==$e||lt!==bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),M}function fe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=V,this.resetTextureUnits=D,this.setTexture2D=J,this.setTexture2DArray=K,this.setTexture3D=nt,this.setTextureCube=H,this.rebindTextures=At,this.setupRenderTarget=I,this.updateRenderTargetMipmap=kt,this.updateMultisampleRenderTarget=Ct,this.setupDepthRenderbuffer=ct,this.setupFrameBufferTexture=Z,this.useMultisampledRTT=Et}function D0(r,t){function e(n,i=Yn){let s,o=ne.getTransfer(i);if(n===bn)return r.UNSIGNED_BYTE;if(n===_o)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Mo)return r.UNSIGNED_SHORT_5_5_5_1;if(n===ul)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===fl)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===cl)return r.BYTE;if(n===hl)return r.SHORT;if(n===us)return r.UNSIGNED_SHORT;if(n===vo)return r.INT;if(n===wn)return r.UNSIGNED_INT;if(n===Sn)return r.FLOAT;if(n===En)return r.HALF_FLOAT;if(n===dl)return r.ALPHA;if(n===pl)return r.RGB;if(n===$e)return r.RGBA;if(n===ss)return r.DEPTH_COMPONENT;if(n===ds)return r.DEPTH_STENCIL;if(n===ml)return r.RED;if(n===bo)return r.RED_INTEGER;if(n===gl)return r.RG;if(n===wo)return r.RG_INTEGER;if(n===So)return r.RGBA_INTEGER;if(n===Zs||n===Js||n===Ks||n===js)if(o===ce)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Zs)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Js)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ks)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===js)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Zs)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Js)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ks)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===js)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Eo||n===To||n===Ao||n===Ro)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Eo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===To)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ao)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ro)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Co||n===Io||n===Po)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Co||n===Io)return o===ce?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Po)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Lo||n===Do||n===Uo||n===Fo||n===No||n===ko||n===Oo||n===Bo||n===zo||n===Go||n===Ho||n===Vo||n===Wo||n===Xo)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Lo)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Do)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Uo)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fo)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===No)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ko)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Oo)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bo)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===zo)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Go)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ho)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Vo)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wo)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xo)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===qo||n===Yo||n===$o)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===qo)return o===ce?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$o)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zo||n===Jo||n===Ko||n===jo)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Zo)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Jo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ko)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===jo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fs?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}var U0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,F0=`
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

}`,Fl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ws(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ue({vertexShader:U0,fragmentShader:F0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Jt(new Ci(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nl=class extends zn{constructor(t,e){super();let n=this,i=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,p=null,m=null,y=typeof XRWebGLBinding<"u",g=new Fl,d={},_=e.getContextAttributes(),v=null,x=null,R=[],S=[],T=new ie,P=null,b=new Le;b.viewport=new ue;let w=new Le;w.viewport=new ue;let L=[b,w],D=new ao,V=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let k=R[U];return k===void 0&&(k=new ls,R[U]=k),k.getTargetRaySpace()},this.getControllerGrip=function(U){let k=R[U];return k===void 0&&(k=new ls,R[U]=k),k.getGripSpace()},this.getHand=function(U){let k=R[U];return k===void 0&&(k=new ls,R[U]=k),k.getHandSpace()};function J(U){let k=S.indexOf(U.inputSource);if(k===-1)return;let Z=R[k];Z!==void 0&&(Z.update(U.inputSource,U.frame,l||o),Z.dispatchEvent({type:U.type,data:U.inputSource}))}function K(){i.removeEventListener("select",J),i.removeEventListener("selectstart",J),i.removeEventListener("selectend",J),i.removeEventListener("squeeze",J),i.removeEventListener("squeezestart",J),i.removeEventListener("squeezeend",J),i.removeEventListener("end",K),i.removeEventListener("inputsourceschange",nt);for(let U=0;U<R.length;U++){let k=S[U];k!==null&&(S[U]=null,R[U].disconnect(k))}V=null,$=null,g.reset();for(let U in d)delete d[U];t.setRenderTarget(v),p=null,f=null,u=null,i=null,x=null,W.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){s=U,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){a=U,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(U){l=U},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(U){if(i=U,i!==null){if(v=t.getRenderTarget(),i.addEventListener("select",J),i.addEventListener("selectstart",J),i.addEventListener("selectend",J),i.addEventListener("squeeze",J),i.addEventListener("squeezestart",J),i.addEventListener("squeezeend",J),i.addEventListener("end",K),i.addEventListener("inputsourceschange",nt),_.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(T),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Z=null,Q=null,X=null;_.depth&&(X=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Z=_.stencil?ds:ss,Q=_.stencil?fs:wn);let ct={colorFormat:e.RGBA8,depthFormat:X,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(ct),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new De(f.textureWidth,f.textureHeight,{format:$e,type:bn,depthTexture:new Ri(f.textureWidth,f.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Z={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(i,e,Z),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new De(p.framebufferWidth,p.framebufferHeight,{format:$e,type:bn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),W.setContext(i),W.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function nt(U){for(let k=0;k<U.removed.length;k++){let Z=U.removed[k],Q=S.indexOf(Z);Q>=0&&(S[Q]=null,R[Q].disconnect(Z))}for(let k=0;k<U.added.length;k++){let Z=U.added[k],Q=S.indexOf(Z);if(Q===-1){for(let ct=0;ct<R.length;ct++)if(ct>=S.length){S.push(Z),Q=ct;break}else if(S[ct]===null){S[ct]=Z,Q=ct;break}if(Q===-1)break}let X=R[Q];X&&X.connect(Z)}}let H=new z,rt=new z;function j(U,k,Z){H.setFromMatrixPosition(k.matrixWorld),rt.setFromMatrixPosition(Z.matrixWorld);let Q=H.distanceTo(rt),X=k.projectionMatrix.elements,ct=Z.projectionMatrix.elements,At=X[14]/(X[10]-1),I=X[14]/(X[10]+1),kt=(X[9]+1)/X[5],Ot=(X[9]-1)/X[5],zt=(X[8]-1)/X[0],Ct=(ct[8]+1)/ct[0],pe=At*zt,Et=At*Ct,qt=Q/(-zt+Ct),ve=qt*-zt;if(k.matrixWorld.decompose(U.position,U.quaternion,U.scale),U.translateX(ve),U.translateZ(qt),U.matrixWorld.compose(U.position,U.quaternion,U.scale),U.matrixWorldInverse.copy(U.matrixWorld).invert(),X[10]===-1)U.projectionMatrix.copy(k.projectionMatrix),U.projectionMatrixInverse.copy(k.projectionMatrixInverse);else{let fe=At+qt,C=I+qt,M=pe-ve,q=Et+(Q-ve),st=kt*I/C*fe,lt=Ot*I/C*fe;U.projectionMatrix.makePerspective(M,q,st,lt,fe,C),U.projectionMatrixInverse.copy(U.projectionMatrix).invert()}}function ut(U,k){k===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(k.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(i===null)return;let k=U.near,Z=U.far;g.texture!==null&&(g.depthNear>0&&(k=g.depthNear),g.depthFar>0&&(Z=g.depthFar)),D.near=w.near=b.near=k,D.far=w.far=b.far=Z,(V!==D.near||$!==D.far)&&(i.updateRenderState({depthNear:D.near,depthFar:D.far}),V=D.near,$=D.far),D.layers.mask=U.layers.mask|6,b.layers.mask=D.layers.mask&3,w.layers.mask=D.layers.mask&5;let Q=U.parent,X=D.cameras;ut(D,Q);for(let ct=0;ct<X.length;ct++)ut(X[ct],Q);X.length===2?j(D,b,w):D.projectionMatrix.copy(b.projectionMatrix),wt(U,D,Q)};function wt(U,k,Z){Z===null?U.matrix.copy(k.matrixWorld):(U.matrix.copy(Z.matrixWorld),U.matrix.invert(),U.matrix.multiply(k.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(k.projectionMatrix),U.projectionMatrixInverse.copy(k.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=Gr*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(U){c=U,f!==null&&(f.fixedFoveation=U),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=U)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(U){return d[U]};let Kt=null;function O(U,k){if(h=k.getViewerPose(l||o),m=k,h!==null){let Z=h.views;p!==null&&(t.setRenderTargetFramebuffer(x,p.framebuffer),t.setRenderTarget(x));let Q=!1;Z.length!==D.cameras.length&&(D.cameras.length=0,Q=!0);for(let I=0;I<Z.length;I++){let kt=Z[I],Ot=null;if(p!==null)Ot=p.getViewport(kt);else{let Ct=u.getViewSubImage(f,kt);Ot=Ct.viewport,I===0&&(t.setRenderTargetTextures(x,Ct.colorTexture,Ct.depthStencilTexture),t.setRenderTarget(x))}let zt=L[I];zt===void 0&&(zt=new Le,zt.layers.enable(I),zt.viewport=new ue,L[I]=zt),zt.matrix.fromArray(kt.transform.matrix),zt.matrix.decompose(zt.position,zt.quaternion,zt.scale),zt.projectionMatrix.fromArray(kt.projectionMatrix),zt.projectionMatrixInverse.copy(zt.projectionMatrix).invert(),zt.viewport.set(Ot.x,Ot.y,Ot.width,Ot.height),I===0&&(D.matrix.copy(zt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Q===!0&&D.cameras.push(zt)}let X=i.enabledFeatures;if(X&&X.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let I=u.getDepthInformation(Z[0]);I&&I.isValid&&I.texture&&g.init(I,i.renderState)}if(X&&X.includes("camera-access")&&y){t.state.unbindTexture(),u=n.getBinding();for(let I=0;I<Z.length;I++){let kt=Z[I].camera;if(kt){let Ot=d[kt];Ot||(Ot=new Ws,d[kt]=Ot);let zt=u.getCameraImage(kt);Ot.sourceTexture=zt}}}}for(let Z=0;Z<R.length;Z++){let Q=S[Z],X=R[Z];Q!==null&&X!==void 0&&X.update(Q,k,l||o)}Kt&&Kt(U,k),k.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:k}),m=null}let W=new $h;W.setAnimationLoop(O),this.setAnimationLoop=function(U){Kt=U},this.dispose=function(){}}},Ni=new vn,N0=new be;function k0(r,t){function e(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function n(g,d){d.color.getRGB(g.fogColor.value,vl(r)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function i(g,d,_,v,x){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(g,d):d.isMeshToonMaterial?(s(g,d),u(g,d)):d.isMeshPhongMaterial?(s(g,d),h(g,d)):d.isMeshStandardMaterial?(s(g,d),f(g,d),d.isMeshPhysicalMaterial&&p(g,d,x)):d.isMeshMatcapMaterial?(s(g,d),m(g,d)):d.isMeshDepthMaterial?s(g,d):d.isMeshDistanceMaterial?(s(g,d),y(g,d)):d.isMeshNormalMaterial?s(g,d):d.isLineBasicMaterial?(o(g,d),d.isLineDashedMaterial&&a(g,d)):d.isPointsMaterial?c(g,d,_,v):d.isSpriteMaterial?l(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,e(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===He&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,e(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===He&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,e(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,e(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let _=t.get(d),v=_.envMap,x=_.envMapRotation;v&&(g.envMap.value=v,Ni.copy(x),Ni.x*=-1,Ni.y*=-1,Ni.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ni.y*=-1,Ni.z*=-1),g.envMapRotation.value.setFromMatrix4(N0.makeRotationFromEuler(Ni)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,g.aoMapTransform))}function o(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform))}function a(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function c(g,d,_,v){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*_,g.scale.value=v*.5,d.map&&(g.map.value=d.map,e(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function l(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function h(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function u(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function f(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function p(g,d,_){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===He&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,d){d.matcap&&(g.matcap.value=d.matcap)}function y(g,d){let _=t.get(d).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function O0(r,t,e,n){let i={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,v){let x=v.program;n.uniformBlockBinding(_,x)}function l(_,v){let x=i[_.id];x===void 0&&(m(_),x=h(_),i[_.id]=x,_.addEventListener("dispose",g));let R=v.program;n.updateUBOMapping(_,R);let S=t.render.frame;s[_.id]!==S&&(f(_),s[_.id]=S)}function h(_){let v=u();_.__bindingPointIndex=v;let x=r.createBuffer(),R=_.__size,S=_.usage;return r.bindBuffer(r.UNIFORM_BUFFER,x),r.bufferData(r.UNIFORM_BUFFER,R,S),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,v,x),x}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let v=i[_.id],x=_.uniforms,R=_.__cache;r.bindBuffer(r.UNIFORM_BUFFER,v);for(let S=0,T=x.length;S<T;S++){let P=Array.isArray(x[S])?x[S]:[x[S]];for(let b=0,w=P.length;b<w;b++){let L=P[b];if(p(L,S,b,R)===!0){let D=L.__offset,V=Array.isArray(L.value)?L.value:[L.value],$=0;for(let J=0;J<V.length;J++){let K=V[J],nt=y(K);typeof K=="number"||typeof K=="boolean"?(L.__data[0]=K,r.bufferSubData(r.UNIFORM_BUFFER,D+$,L.__data)):K.isMatrix3?(L.__data[0]=K.elements[0],L.__data[1]=K.elements[1],L.__data[2]=K.elements[2],L.__data[3]=0,L.__data[4]=K.elements[3],L.__data[5]=K.elements[4],L.__data[6]=K.elements[5],L.__data[7]=0,L.__data[8]=K.elements[6],L.__data[9]=K.elements[7],L.__data[10]=K.elements[8],L.__data[11]=0):(K.toArray(L.__data,$),$+=nt.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,D,L.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function p(_,v,x,R){let S=_.value,T=v+"_"+x;if(R[T]===void 0)return typeof S=="number"||typeof S=="boolean"?R[T]=S:R[T]=S.clone(),!0;{let P=R[T];if(typeof S=="number"||typeof S=="boolean"){if(P!==S)return R[T]=S,!0}else if(P.equals(S)===!1)return P.copy(S),!0}return!1}function m(_){let v=_.uniforms,x=0,R=16;for(let T=0,P=v.length;T<P;T++){let b=Array.isArray(v[T])?v[T]:[v[T]];for(let w=0,L=b.length;w<L;w++){let D=b[w],V=Array.isArray(D.value)?D.value:[D.value];for(let $=0,J=V.length;$<J;$++){let K=V[$],nt=y(K),H=x%R,rt=H%nt.boundary,j=H+rt;x+=rt,j!==0&&R-j<nt.storage&&(x+=R-j),D.__data=new Float32Array(nt.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=x,x+=nt.storage}}}let S=x%R;return S>0&&(x+=R-S),_.__size=x,_.__cache={},this}function y(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function g(_){let v=_.target;v.removeEventListener("dispose",g);let x=o.indexOf(v.__bindingPointIndex);o.splice(x,1),r.deleteBuffer(i[v.id]),delete i[v.id],delete s[v.id]}function d(){for(let _ in i)r.deleteBuffer(i[_]);o=[],i={},s={}}return{bind:c,update:l,dispose:d}}var ia=class{constructor(t={}){let{canvas:e=_h(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let m=new Uint32Array(4),y=new Int32Array(4),g=null,d=null,_=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,R=!1;this._outputColorSpace=en;let S=0,T=0,P=null,b=-1,w=null,L=new ue,D=new ue,V=null,$=new te(0),J=0,K=e.width,nt=e.height,H=1,rt=null,j=null,ut=new ue(0,0,K,nt),wt=new ue(0,0,K,nt),Kt=!1,O=new zs,W=!1,U=!1,k=new be,Z=new z,Q=new ue,X={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function At(){return P===null?H:1}let I=n;function kt(E,B){return e.getContext(E,B)}try{let E={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",gt,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",ht,!1),I===null){let B="webgl2";if(I=kt(B,E),I===null)throw kt(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Ot,zt,Ct,pe,Et,qt,ve,fe,C,M,q,st,lt,it,Nt,mt,Dt,Ut,dt,Mt,Vt,Ft,vt,$t;function F(){Ot=new nm(I),Ot.init(),Ft=new D0(I,Ot),zt=new Zp(I,Ot,t,Ft),Ct=new P0(I,Ot),zt.reversedDepthBuffer&&f&&Ct.buffers.depth.setReversed(!0),pe=new rm(I),Et=new x0,qt=new L0(I,Ot,Ct,Et,zt,Ft,pe),ve=new Kp(x),fe=new em(x),C=new uf(I),vt=new Yp(I,C),M=new im(I,C,pe,vt),q=new am(I,M,C,pe),dt=new om(I,zt,qt),mt=new Jp(Et),st=new y0(x,ve,fe,Ot,zt,vt,mt),lt=new k0(x,Et),it=new _0,Nt=new T0(Ot),Ut=new qp(x,ve,fe,Ct,q,p,c),Dt=new C0(x,q,zt),$t=new O0(I,pe,zt,Ct),Mt=new $p(I,Ot,pe),Vt=new sm(I,Ot,pe),pe.programs=st.programs,x.capabilities=zt,x.extensions=Ot,x.properties=Et,x.renderLists=it,x.shadowMap=Dt,x.state=Ct,x.info=pe}F();let pt=new Nl(x,I);this.xr=pt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let E=Ot.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Ot.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(E){E!==void 0&&(H=E,this.setSize(K,nt,!1))},this.getSize=function(E){return E.set(K,nt)},this.setSize=function(E,B,tt=!0){if(pt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=E,nt=B,e.width=Math.floor(E*H),e.height=Math.floor(B*H),tt===!0&&(e.style.width=E+"px",e.style.height=B+"px"),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(K*H,nt*H).floor()},this.setDrawingBufferSize=function(E,B,tt){K=E,nt=B,H=tt,e.width=Math.floor(E*tt),e.height=Math.floor(B*tt),this.setViewport(0,0,E,B)},this.getCurrentViewport=function(E){return E.copy(L)},this.getViewport=function(E){return E.copy(ut)},this.setViewport=function(E,B,tt,et){E.isVector4?ut.set(E.x,E.y,E.z,E.w):ut.set(E,B,tt,et),Ct.viewport(L.copy(ut).multiplyScalar(H).round())},this.getScissor=function(E){return E.copy(wt)},this.setScissor=function(E,B,tt,et){E.isVector4?wt.set(E.x,E.y,E.z,E.w):wt.set(E,B,tt,et),Ct.scissor(D.copy(wt).multiplyScalar(H).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(E){Ct.setScissorTest(Kt=E)},this.setOpaqueSort=function(E){rt=E},this.setTransparentSort=function(E){j=E},this.getClearColor=function(E){return E.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor(...arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha(...arguments)},this.clear=function(E=!0,B=!0,tt=!0){let et=0;if(E){let G=!1;if(P!==null){let ft=P.texture.format;G=ft===So||ft===wo||ft===bo}if(G){let ft=P.texture.type,_t=ft===bn||ft===wn||ft===us||ft===fs||ft===_o||ft===Mo,It=Ut.getClearColor(),Tt=Ut.getClearAlpha(),Ht=It.r,Wt=It.g,Bt=It.b;_t?(m[0]=Ht,m[1]=Wt,m[2]=Bt,m[3]=Tt,I.clearBufferuiv(I.COLOR,0,m)):(y[0]=Ht,y[1]=Wt,y[2]=Bt,y[3]=Tt,I.clearBufferiv(I.COLOR,0,y))}else et|=I.COLOR_BUFFER_BIT}B&&(et|=I.DEPTH_BUFFER_BIT),tt&&(et|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),Ut.dispose(),it.dispose(),Nt.dispose(),Et.dispose(),ve.dispose(),fe.dispose(),q.dispose(),vt.dispose(),$t.dispose(),st.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",gn),pt.removeEventListener("sessionend",ic),gi.stop()};function gt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Rt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let E=pe.autoReset,B=Dt.enabled,tt=Dt.autoUpdate,et=Dt.needsUpdate,G=Dt.type;F(),pe.autoReset=E,Dt.enabled=B,Dt.autoUpdate=tt,Dt.needsUpdate=et,Dt.type=G}function ht(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ot(E){let B=E.target;B.removeEventListener("dispose",ot),Pt(B)}function Pt(E){Xt(E),Et.remove(E)}function Xt(E){let B=Et.get(E).programs;B!==void 0&&(B.forEach(function(tt){st.releaseProgram(tt)}),E.isShaderMaterial&&st.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,tt,et,G,ft){B===null&&(B=X);let _t=G.isMesh&&G.matrixWorld.determinant()<0,It=Eu(E,B,tt,et,G);Ct.setMaterial(et,_t);let Tt=tt.index,Ht=1;if(et.wireframe===!0){if(Tt=M.getWireframeAttribute(tt),Tt===void 0)return;Ht=2}let Wt=tt.drawRange,Bt=tt.attributes.position,jt=Wt.start*Ht,he=(Wt.start+Wt.count)*Ht;ft!==null&&(jt=Math.max(jt,ft.start*Ht),he=Math.min(he,(ft.start+ft.count)*Ht)),Tt!==null?(jt=Math.max(jt,0),he=Math.min(he,Tt.count)):Bt!=null&&(jt=Math.max(jt,0),he=Math.min(he,Bt.count));let we=he-jt;if(we<0||we===1/0)return;vt.setup(G,et,It,tt,Tt);let ye,de=Mt;if(Tt!==null&&(ye=C.get(Tt),de=Vt,de.setIndex(ye)),G.isMesh)et.wireframe===!0?(Ct.setLineWidth(et.wireframeLinewidth*At()),de.setMode(I.LINES)):de.setMode(I.TRIANGLES);else if(G.isLine){let Gt=et.linewidth;Gt===void 0&&(Gt=1),Ct.setLineWidth(Gt*At()),G.isLineSegments?de.setMode(I.LINES):G.isLineLoop?de.setMode(I.LINE_LOOP):de.setMode(I.LINE_STRIP)}else G.isPoints?de.setMode(I.POINTS):G.isSprite&&de.setMode(I.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)rs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),de.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(Ot.get("WEBGL_multi_draw"))de.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Gt=G._multiDrawStarts,_e=G._multiDrawCounts,se=G._multiDrawCount,Ke=Tt?C.get(Tt).bytesPerElement:1,Vi=Et.get(et).currentProgram.getUniforms();for(let je=0;je<se;je++)Vi.setValue(I,"_gl_DrawID",je),de.render(Gt[je]/Ke,_e[je])}else if(G.isInstancedMesh)de.renderInstances(jt,we,G.count);else if(tt.isInstancedBufferGeometry){let Gt=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,_e=Math.min(tt.instanceCount,Gt);de.renderInstances(jt,we,_e)}else de.render(jt,we)};function me(E,B,tt){E.transparent===!0&&E.side===Ve&&E.forceSinglePass===!1?(E.side=He,E.needsUpdate=!0,cr(E,B,tt),E.side=On,E.needsUpdate=!0,cr(E,B,tt),E.side=Ve):cr(E,B,tt)}this.compile=function(E,B,tt=null){tt===null&&(tt=E),d=Nt.get(tt),d.init(B),v.push(d),tt.traverseVisible(function(G){G.isLight&&G.layers.test(B.layers)&&(d.pushLight(G),G.castShadow&&d.pushShadow(G))}),E!==tt&&E.traverseVisible(function(G){G.isLight&&G.layers.test(B.layers)&&(d.pushLight(G),G.castShadow&&d.pushShadow(G))}),d.setupLights();let et=new Set;return E.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ft=G.material;if(ft)if(Array.isArray(ft))for(let _t=0;_t<ft.length;_t++){let It=ft[_t];me(It,tt,G),et.add(It)}else me(ft,tt,G),et.add(ft)}),d=v.pop(),et},this.compileAsync=function(E,B,tt=null){let et=this.compile(E,B,tt);return new Promise(G=>{function ft(){if(et.forEach(function(_t){Et.get(_t).currentProgram.isReady()&&et.delete(_t)}),et.size===0){G(E);return}setTimeout(ft,10)}Ot.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let ae=null;function In(E){ae&&ae(E)}function gn(){gi.stop()}function ic(){gi.start()}let gi=new $h;gi.setAnimationLoop(In),typeof self<"u"&&gi.setContext(self),this.setAnimationLoop=function(E){ae=E,pt.setAnimationLoop(E),E===null?gi.stop():gi.start()},pt.addEventListener("sessionstart",gn),pt.addEventListener("sessionend",ic),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(B),B=pt.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,B,P),d=Nt.get(E,v.length),d.init(B),v.push(d),k.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),O.setFromProjectionMatrix(k,fn,B.reversedDepth),U=this.localClippingEnabled,W=mt.init(this.clippingPlanes,U),g=it.get(E,_.length),g.init(),_.push(g),pt.enabled===!0&&pt.isPresenting===!0){let ft=x.xr.getDepthSensingMesh();ft!==null&&wa(ft,B,-1/0,x.sortObjects)}wa(E,B,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(rt,j),ct=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,ct&&Ut.addToRenderList(g,E),this.info.render.frame++,W===!0&&mt.beginShadows();let tt=d.state.shadowsArray;Dt.render(tt,E,B),W===!0&&mt.endShadows(),this.info.autoReset===!0&&this.info.reset();let et=g.opaque,G=g.transmissive;if(d.setupLights(),B.isArrayCamera){let ft=B.cameras;if(G.length>0)for(let _t=0,It=ft.length;_t<It;_t++){let Tt=ft[_t];rc(et,G,E,Tt)}ct&&Ut.render(E);for(let _t=0,It=ft.length;_t<It;_t++){let Tt=ft[_t];sc(g,E,Tt,Tt.viewport)}}else G.length>0&&rc(et,G,E,B),ct&&Ut.render(E),sc(g,E,B);P!==null&&T===0&&(qt.updateMultisampleRenderTarget(P),qt.updateRenderTargetMipmap(P)),E.isScene===!0&&E.onAfterRender(x,E,B),vt.resetDefaultState(),b=-1,w=null,v.pop(),v.length>0?(d=v[v.length-1],W===!0&&mt.setGlobalState(x.clippingPlanes,d.state.camera)):d=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function wa(E,B,tt,et){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)tt=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)d.pushLight(E),E.castShadow&&d.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||O.intersectsSprite(E)){et&&Q.setFromMatrixPosition(E.matrixWorld).applyMatrix4(k);let _t=q.update(E),It=E.material;It.visible&&g.push(E,_t,It,tt,Q.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||O.intersectsObject(E))){let _t=q.update(E),It=E.material;if(et&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Q.copy(E.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Q.copy(_t.boundingSphere.center)),Q.applyMatrix4(E.matrixWorld).applyMatrix4(k)),Array.isArray(It)){let Tt=_t.groups;for(let Ht=0,Wt=Tt.length;Ht<Wt;Ht++){let Bt=Tt[Ht],jt=It[Bt.materialIndex];jt&&jt.visible&&g.push(E,_t,jt,tt,Q.z,Bt)}}else It.visible&&g.push(E,_t,It,tt,Q.z,null)}}let ft=E.children;for(let _t=0,It=ft.length;_t<It;_t++)wa(ft[_t],B,tt,et)}function sc(E,B,tt,et){let G=E.opaque,ft=E.transmissive,_t=E.transparent;d.setupLightsView(tt),W===!0&&mt.setGlobalState(x.clippingPlanes,tt),et&&Ct.viewport(L.copy(et)),G.length>0&&lr(G,B,tt),ft.length>0&&lr(ft,B,tt),_t.length>0&&lr(_t,B,tt),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function rc(E,B,tt,et){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[et.id]===void 0&&(d.state.transmissionRenderTarget[et.id]=new De(1,1,{generateMipmaps:!0,type:Ot.has("EXT_color_buffer_half_float")||Ot.has("EXT_color_buffer_float")?En:bn,minFilter:Mn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));let ft=d.state.transmissionRenderTarget[et.id],_t=et.viewport||L;ft.setSize(_t.z*x.transmissionResolutionScale,_t.w*x.transmissionResolutionScale);let It=x.getRenderTarget(),Tt=x.getActiveCubeFace(),Ht=x.getActiveMipmapLevel();x.setRenderTarget(ft),x.getClearColor($),J=x.getClearAlpha(),J<1&&x.setClearColor(16777215,.5),x.clear(),ct&&Ut.render(tt);let Wt=x.toneMapping;x.toneMapping=qn;let Bt=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),d.setupLightsView(et),W===!0&&mt.setGlobalState(x.clippingPlanes,et),lr(E,tt,et),qt.updateMultisampleRenderTarget(ft),qt.updateRenderTargetMipmap(ft),Ot.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let he=0,we=B.length;he<we;he++){let ye=B[he],de=ye.object,Gt=ye.geometry,_e=ye.material,se=ye.group;if(_e.side===Ve&&de.layers.test(et.layers)){let Ke=_e.side;_e.side=He,_e.needsUpdate=!0,oc(de,tt,et,Gt,_e,se),_e.side=Ke,_e.needsUpdate=!0,jt=!0}}jt===!0&&(qt.updateMultisampleRenderTarget(ft),qt.updateRenderTargetMipmap(ft))}x.setRenderTarget(It,Tt,Ht),x.setClearColor($,J),Bt!==void 0&&(et.viewport=Bt),x.toneMapping=Wt}function lr(E,B,tt){let et=B.isScene===!0?B.overrideMaterial:null;for(let G=0,ft=E.length;G<ft;G++){let _t=E[G],It=_t.object,Tt=_t.geometry,Ht=_t.group,Wt=_t.material;Wt.allowOverride===!0&&et!==null&&(Wt=et),It.layers.test(tt.layers)&&oc(It,B,tt,Tt,Wt,Ht)}}function oc(E,B,tt,et,G,ft){E.onBeforeRender(x,B,tt,et,G,ft),E.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),G.onBeforeRender(x,B,tt,et,E,ft),G.transparent===!0&&G.side===Ve&&G.forceSinglePass===!1?(G.side=He,G.needsUpdate=!0,x.renderBufferDirect(tt,B,et,G,E,ft),G.side=On,G.needsUpdate=!0,x.renderBufferDirect(tt,B,et,G,E,ft),G.side=Ve):x.renderBufferDirect(tt,B,et,G,E,ft),E.onAfterRender(x,B,tt,et,G,ft)}function cr(E,B,tt){B.isScene!==!0&&(B=X);let et=Et.get(E),G=d.state.lights,ft=d.state.shadowsArray,_t=G.state.version,It=st.getParameters(E,G.state,ft,B,tt),Tt=st.getProgramCacheKey(It),Ht=et.programs;et.environment=E.isMeshStandardMaterial?B.environment:null,et.fog=B.fog,et.envMap=(E.isMeshStandardMaterial?fe:ve).get(E.envMap||et.environment),et.envMapRotation=et.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,Ht===void 0&&(E.addEventListener("dispose",ot),Ht=new Map,et.programs=Ht);let Wt=Ht.get(Tt);if(Wt!==void 0){if(et.currentProgram===Wt&&et.lightsStateVersion===_t)return lc(E,It),Wt}else It.uniforms=st.getUniforms(E),E.onBeforeCompile(It,x),Wt=st.acquireProgram(It,Tt),Ht.set(Tt,Wt),et.uniforms=It.uniforms;let Bt=et.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Bt.clippingPlanes=mt.uniform),lc(E,It),et.needsLights=Au(E),et.lightsStateVersion=_t,et.needsLights&&(Bt.ambientLightColor.value=G.state.ambient,Bt.lightProbe.value=G.state.probe,Bt.directionalLights.value=G.state.directional,Bt.directionalLightShadows.value=G.state.directionalShadow,Bt.spotLights.value=G.state.spot,Bt.spotLightShadows.value=G.state.spotShadow,Bt.rectAreaLights.value=G.state.rectArea,Bt.ltc_1.value=G.state.rectAreaLTC1,Bt.ltc_2.value=G.state.rectAreaLTC2,Bt.pointLights.value=G.state.point,Bt.pointLightShadows.value=G.state.pointShadow,Bt.hemisphereLights.value=G.state.hemi,Bt.directionalShadowMap.value=G.state.directionalShadowMap,Bt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Bt.spotShadowMap.value=G.state.spotShadowMap,Bt.spotLightMatrix.value=G.state.spotLightMatrix,Bt.spotLightMap.value=G.state.spotLightMap,Bt.pointShadowMap.value=G.state.pointShadowMap,Bt.pointShadowMatrix.value=G.state.pointShadowMatrix),et.currentProgram=Wt,et.uniformsList=null,Wt}function ac(E){if(E.uniformsList===null){let B=E.currentProgram.getUniforms();E.uniformsList=gs.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function lc(E,B){let tt=Et.get(E);tt.outputColorSpace=B.outputColorSpace,tt.batching=B.batching,tt.batchingColor=B.batchingColor,tt.instancing=B.instancing,tt.instancingColor=B.instancingColor,tt.instancingMorph=B.instancingMorph,tt.skinning=B.skinning,tt.morphTargets=B.morphTargets,tt.morphNormals=B.morphNormals,tt.morphColors=B.morphColors,tt.morphTargetsCount=B.morphTargetsCount,tt.numClippingPlanes=B.numClippingPlanes,tt.numIntersection=B.numClipIntersection,tt.vertexAlphas=B.vertexAlphas,tt.vertexTangents=B.vertexTangents,tt.toneMapping=B.toneMapping}function Eu(E,B,tt,et,G){B.isScene!==!0&&(B=X),qt.resetTextureUnits();let ft=B.fog,_t=et.isMeshStandardMaterial?B.environment:null,It=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Bn,Tt=(et.isMeshStandardMaterial?fe:ve).get(et.envMap||_t),Ht=et.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,Wt=!!tt.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),Bt=!!tt.morphAttributes.position,jt=!!tt.morphAttributes.normal,he=!!tt.morphAttributes.color,we=qn;et.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(we=x.toneMapping);let ye=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,de=ye!==void 0?ye.length:0,Gt=Et.get(et),_e=d.state.lights;if(W===!0&&(U===!0||E!==w)){let ze=E===w&&et.id===b;mt.setState(et,E,ze)}let se=!1;et.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==_e.state.version||Gt.outputColorSpace!==It||G.isBatchedMesh&&Gt.batching===!1||!G.isBatchedMesh&&Gt.batching===!0||G.isBatchedMesh&&Gt.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Gt.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Gt.instancing===!1||!G.isInstancedMesh&&Gt.instancing===!0||G.isSkinnedMesh&&Gt.skinning===!1||!G.isSkinnedMesh&&Gt.skinning===!0||G.isInstancedMesh&&Gt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Gt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Gt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Gt.instancingMorph===!1&&G.morphTexture!==null||Gt.envMap!==Tt||et.fog===!0&&Gt.fog!==ft||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==mt.numPlanes||Gt.numIntersection!==mt.numIntersection)||Gt.vertexAlphas!==Ht||Gt.vertexTangents!==Wt||Gt.morphTargets!==Bt||Gt.morphNormals!==jt||Gt.morphColors!==he||Gt.toneMapping!==we||Gt.morphTargetsCount!==de)&&(se=!0):(se=!0,Gt.__version=et.version);let Ke=Gt.currentProgram;se===!0&&(Ke=cr(et,B,G));let Vi=!1,je=!1,Ss=!1,Me=Ke.getUniforms(),on=Gt.uniforms;if(Ct.useProgram(Ke.program)&&(Vi=!0,je=!0,Ss=!0),et.id!==b&&(b=et.id,je=!0),Vi||w!==E){Ct.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Me.setValue(I,"projectionMatrix",E.projectionMatrix),Me.setValue(I,"viewMatrix",E.matrixWorldInverse);let We=Me.map.cameraPosition;We!==void 0&&We.setValue(I,Z.setFromMatrixPosition(E.matrixWorld)),zt.logarithmicDepthBuffer&&Me.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&Me.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),w!==E&&(w=E,je=!0,Ss=!0)}if(G.isSkinnedMesh){Me.setOptional(I,G,"bindMatrix"),Me.setOptional(I,G,"bindMatrixInverse");let ze=G.skeleton;ze&&(ze.boneTexture===null&&ze.computeBoneTexture(),Me.setValue(I,"boneTexture",ze.boneTexture,qt))}G.isBatchedMesh&&(Me.setOptional(I,G,"batchingTexture"),Me.setValue(I,"batchingTexture",G._matricesTexture,qt),Me.setOptional(I,G,"batchingIdTexture"),Me.setValue(I,"batchingIdTexture",G._indirectTexture,qt),Me.setOptional(I,G,"batchingColorTexture"),G._colorsTexture!==null&&Me.setValue(I,"batchingColorTexture",G._colorsTexture,qt));let an=tt.morphAttributes;if((an.position!==void 0||an.normal!==void 0||an.color!==void 0)&&dt.update(G,tt,Ke),(je||Gt.receiveShadow!==G.receiveShadow)&&(Gt.receiveShadow=G.receiveShadow,Me.setValue(I,"receiveShadow",G.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(on.envMap.value=Tt,on.flipEnvMap.value=Tt.isCubeTexture&&Tt.isRenderTargetTexture===!1?-1:1),et.isMeshStandardMaterial&&et.envMap===null&&B.environment!==null&&(on.envMapIntensity.value=B.environmentIntensity),je&&(Me.setValue(I,"toneMappingExposure",x.toneMappingExposure),Gt.needsLights&&Tu(on,Ss),ft&&et.fog===!0&&lt.refreshFogUniforms(on,ft),lt.refreshMaterialUniforms(on,et,H,nt,d.state.transmissionRenderTarget[E.id]),gs.upload(I,ac(Gt),on,qt)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(gs.upload(I,ac(Gt),on,qt),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&Me.setValue(I,"center",G.center),Me.setValue(I,"modelViewMatrix",G.modelViewMatrix),Me.setValue(I,"normalMatrix",G.normalMatrix),Me.setValue(I,"modelMatrix",G.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){let ze=et.uniformsGroups;for(let We=0,Sa=ze.length;We<Sa;We++){let yi=ze[We];$t.update(yi,Ke),$t.bind(yi,Ke)}}return Ke}function Tu(E,B){E.ambientLightColor.needsUpdate=B,E.lightProbe.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function Au(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(E,B,tt){let et=Et.get(E);et.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),Et.get(E.texture).__webglTexture=B,Et.get(E.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:tt,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,B){let tt=Et.get(E);tt.__webglFramebuffer=B,tt.__useDefaultFramebuffer=B===void 0};let Ru=I.createFramebuffer();this.setRenderTarget=function(E,B=0,tt=0){P=E,S=B,T=tt;let et=!0,G=null,ft=!1,_t=!1;if(E){let Tt=Et.get(E);if(Tt.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(I.FRAMEBUFFER,null),et=!1;else if(Tt.__webglFramebuffer===void 0)qt.setupRenderTarget(E);else if(Tt.__hasExternalTextures)qt.rebindTextures(E,Et.get(E.texture).__webglTexture,Et.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Bt=E.depthTexture;if(Tt.__boundDepthTexture!==Bt){if(Bt!==null&&Et.has(Bt)&&(E.width!==Bt.image.width||E.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(E)}}let Ht=E.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(_t=!0);let Wt=Et.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Wt[B])?G=Wt[B][tt]:G=Wt[B],ft=!0):E.samples>0&&qt.useMultisampledRTT(E)===!1?G=Et.get(E).__webglMultisampledFramebuffer:Array.isArray(Wt)?G=Wt[tt]:G=Wt,L.copy(E.viewport),D.copy(E.scissor),V=E.scissorTest}else L.copy(ut).multiplyScalar(H).floor(),D.copy(wt).multiplyScalar(H).floor(),V=Kt;if(tt!==0&&(G=Ru),Ct.bindFramebuffer(I.FRAMEBUFFER,G)&&et&&Ct.drawBuffers(E,G),Ct.viewport(L),Ct.scissor(D),Ct.setScissorTest(V),ft){let Tt=Et.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+B,Tt.__webglTexture,tt)}else if(_t){let Tt=B;for(let Ht=0;Ht<E.textures.length;Ht++){let Wt=Et.get(E.textures[Ht]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Ht,Wt.__webglTexture,tt,Tt)}}else if(E!==null&&tt!==0){let Tt=Et.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Tt.__webglTexture,tt)}b=-1},this.readRenderTargetPixels=function(E,B,tt,et,G,ft,_t,It=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=Et.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&_t!==void 0&&(Tt=Tt[_t]),Tt){Ct.bindFramebuffer(I.FRAMEBUFFER,Tt);try{let Ht=E.textures[It],Wt=Ht.format,Bt=Ht.type;if(!zt.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!zt.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-et&&tt>=0&&tt<=E.height-G&&(E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+It),I.readPixels(B,tt,et,G,Ft.convert(Wt),Ft.convert(Bt),ft))}finally{let Ht=P!==null?Et.get(P).__webglFramebuffer:null;Ct.bindFramebuffer(I.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(E,B,tt,et,G,ft,_t,It=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=Et.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&_t!==void 0&&(Tt=Tt[_t]),Tt)if(B>=0&&B<=E.width-et&&tt>=0&&tt<=E.height-G){Ct.bindFramebuffer(I.FRAMEBUFFER,Tt);let Ht=E.textures[It],Wt=Ht.format,Bt=Ht.type;if(!zt.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!zt.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let jt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,jt),I.bufferData(I.PIXEL_PACK_BUFFER,ft.byteLength,I.STREAM_READ),E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+It),I.readPixels(B,tt,et,G,Ft.convert(Wt),Ft.convert(Bt),0);let he=P!==null?Et.get(P).__webglFramebuffer:null;Ct.bindFramebuffer(I.FRAMEBUFFER,he);let we=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Mh(I,we,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,jt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ft),I.deleteBuffer(jt),I.deleteSync(we),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,B=null,tt=0){let et=Math.pow(2,-tt),G=Math.floor(E.image.width*et),ft=Math.floor(E.image.height*et),_t=B!==null?B.x:0,It=B!==null?B.y:0;qt.setTexture2D(E,0),I.copyTexSubImage2D(I.TEXTURE_2D,tt,0,0,_t,It,G,ft),Ct.unbindTexture()};let Cu=I.createFramebuffer(),Iu=I.createFramebuffer();this.copyTextureToTexture=function(E,B,tt=null,et=null,G=0,ft=null){ft===null&&(G!==0?(rs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ft=G,G=0):ft=0);let _t,It,Tt,Ht,Wt,Bt,jt,he,we,ye=E.isCompressedTexture?E.mipmaps[ft]:E.image;if(tt!==null)_t=tt.max.x-tt.min.x,It=tt.max.y-tt.min.y,Tt=tt.isBox3?tt.max.z-tt.min.z:1,Ht=tt.min.x,Wt=tt.min.y,Bt=tt.isBox3?tt.min.z:0;else{let an=Math.pow(2,-G);_t=Math.floor(ye.width*an),It=Math.floor(ye.height*an),E.isDataArrayTexture?Tt=ye.depth:E.isData3DTexture?Tt=Math.floor(ye.depth*an):Tt=1,Ht=0,Wt=0,Bt=0}et!==null?(jt=et.x,he=et.y,we=et.z):(jt=0,he=0,we=0);let de=Ft.convert(B.format),Gt=Ft.convert(B.type),_e;B.isData3DTexture?(qt.setTexture3D(B,0),_e=I.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(qt.setTexture2DArray(B,0),_e=I.TEXTURE_2D_ARRAY):(qt.setTexture2D(B,0),_e=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,B.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,B.unpackAlignment);let se=I.getParameter(I.UNPACK_ROW_LENGTH),Ke=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Vi=I.getParameter(I.UNPACK_SKIP_PIXELS),je=I.getParameter(I.UNPACK_SKIP_ROWS),Ss=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,ye.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ye.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ht),I.pixelStorei(I.UNPACK_SKIP_ROWS,Wt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Bt);let Me=E.isDataArrayTexture||E.isData3DTexture,on=B.isDataArrayTexture||B.isData3DTexture;if(E.isDepthTexture){let an=Et.get(E),ze=Et.get(B),We=Et.get(an.__renderTarget),Sa=Et.get(ze.__renderTarget);Ct.bindFramebuffer(I.READ_FRAMEBUFFER,We.__webglFramebuffer),Ct.bindFramebuffer(I.DRAW_FRAMEBUFFER,Sa.__webglFramebuffer);for(let yi=0;yi<Tt;yi++)Me&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Et.get(E).__webglTexture,G,Bt+yi),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Et.get(B).__webglTexture,ft,we+yi)),I.blitFramebuffer(Ht,Wt,_t,It,jt,he,_t,It,I.DEPTH_BUFFER_BIT,I.NEAREST);Ct.bindFramebuffer(I.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(G!==0||E.isRenderTargetTexture||Et.has(E)){let an=Et.get(E),ze=Et.get(B);Ct.bindFramebuffer(I.READ_FRAMEBUFFER,Cu),Ct.bindFramebuffer(I.DRAW_FRAMEBUFFER,Iu);for(let We=0;We<Tt;We++)Me?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,an.__webglTexture,G,Bt+We):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,an.__webglTexture,G),on?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ze.__webglTexture,ft,we+We):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ze.__webglTexture,ft),G!==0?I.blitFramebuffer(Ht,Wt,_t,It,jt,he,_t,It,I.COLOR_BUFFER_BIT,I.NEAREST):on?I.copyTexSubImage3D(_e,ft,jt,he,we+We,Ht,Wt,_t,It):I.copyTexSubImage2D(_e,ft,jt,he,Ht,Wt,_t,It);Ct.bindFramebuffer(I.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else on?E.isDataTexture||E.isData3DTexture?I.texSubImage3D(_e,ft,jt,he,we,_t,It,Tt,de,Gt,ye.data):B.isCompressedArrayTexture?I.compressedTexSubImage3D(_e,ft,jt,he,we,_t,It,Tt,de,ye.data):I.texSubImage3D(_e,ft,jt,he,we,_t,It,Tt,de,Gt,ye):E.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ft,jt,he,_t,It,de,Gt,ye.data):E.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ft,jt,he,ye.width,ye.height,de,ye.data):I.texSubImage2D(I.TEXTURE_2D,ft,jt,he,_t,It,de,Gt,ye);I.pixelStorei(I.UNPACK_ROW_LENGTH,se),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ke),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Vi),I.pixelStorei(I.UNPACK_SKIP_ROWS,je),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ss),ft===0&&B.generateMipmaps&&I.generateMipmap(_e),Ct.unbindTexture()},this.initRenderTarget=function(E){Et.get(E).__webglFramebuffer===void 0&&qt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?qt.setTextureCube(E,0):E.isData3DTexture?qt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?qt.setTexture2DArray(E,0):qt.setTexture2D(E,0),Ct.unbindTexture()},this.resetState=function(){S=0,T=0,P=null,Ct.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}};var Ol=["wall","wallb","wallt","walld","wallx","wallr","wallrb","wallrt","carpet","carpetw","ceil","ceild","lamp","lampoff","conc","concx","concw","brick","brickr","cfloor","metal","plate","corr","cast","matte","glow","plank","desk","door","card","cardt","cards","locker","lockers","cloth","fur","gen","hazard","grate","vent","screen","screenoff","keys","glass","portal","reinf","tile","tileb","tiled","tilef","mosaic","white","green","greent","greenb","lino","files","paper","soil","coal","orecoal","oremetal","goo","brass","hatch","sign0","sign1","sign2","sign3","sign4","sign5","sign6","sign7","plan","liftd","liftb","liftbon","vend"];var Bl=Object.fromEntries(Ol.map((r,t)=>[r,t])),Qh=Ol.length,A={},Lt=[],le={},er="#ffffff",N=(r,t,e,n,i,s,o,a=er,c=0)=>({b:[r,t,e,n,i,s],tex:o,tint:a,glow:c}),z0=(r="#7a3a30")=>[N(3,7,3,13,9,13,"cloth",r),N(3,9,12,13,19,14,"cloth",r),N(3,0,3,4.5,7,4.5,"desk"),N(11.5,0,3,13,7,4.5,"desk"),N(3,0,11.5,4.5,12,13,"desk"),N(11.5,0,11.5,13,12,13,"desk")],xt=(r,t,e={})=>{let n=Lt.length;A[r]=n;let i={id:n,key:r,name:t,tex:r,hard:1,tough:6,solid:!0,opaque:!e.model&&!e.clear,drop:{[r]:1},light:null,glow:0,model:null,col:null,tall:1,conducts:!1,use:null,step:"soft",...e};return Lt.push(i),e.hidden||(le[r]={key:r,name:i.name,block:n,stack:99,note:e.note||""}),n},ge=(r,t,e,n={})=>{le[r]={key:r,name:t,model:e,stack:99,note:"",...n}},tu=(r,t)=>{let e=0;for(let[n,i]of t)if(e+=i,r<e)return n;return t[0][0]};xt("air","\u041F\u0443\u0441\u0442\u043E",{solid:!1,opaque:!1,hidden:!0,drop:{}});xt("base","\u041E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u0435",{tex:"cfloor",hard:1/0,tough:1/0,hidden:!0});xt("part","\u0427\u0430\u0441\u0442\u044C",{hidden:!0,opaque:!1,model:()=>[],drop:{}});xt("wall","\u0421\u0442\u0435\u043D\u0430 \u0441 \u043E\u0431\u043E\u044F\u043C\u0438",{note:"\u0413\u043B\u0430\u0432\u043D\u044B\u0439 \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B. \u0416\u0438\u043B\u0435\u0446 \u043B\u043E\u043C\u0430\u0435\u0442 \u0435\u0451 \u0434\u043E\u043B\u0433\u043E.",tough:18,hard:.7,face:(r,t)=>r>1?"wallx":t.meta?t.meta>100?"plan":"sign"+(t.meta-1):t.low?"wallb":t.high?"wallt":tu(t.h,[["wall",.84],["walld",.07],["wallx",.04]])});xt("wallr","\u041A\u0440\u0430\u0441\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",{tough:18,hard:.7,face:(r,t)=>r>1?"wallx":t.low?"wallrb":t.high?"wallrt":"wallr"});xt("carpet","\u041A\u043E\u0432\u0440\u043E\u043B\u0438\u043D",{note:"\u0413\u043B\u0443\u0448\u0438\u0442 \u0448\u0430\u0433\u0438 \u0438 \u0448\u0443\u043C.",tough:5,hard:.5,face:(r,t)=>t.h<.16?"carpetw":"carpet"});xt("ceil","\u041F\u043B\u0438\u0442\u0430 \u043F\u043E\u0442\u043E\u043B\u043A\u0430",{tough:4,hard:.4,face:(r,t)=>t.h<.1?"ceild":"ceil"});xt("gridlamp","\u041A\u0430\u0437\u0451\u043D\u043D\u0430\u044F \u043B\u0430\u043C\u043F\u0430",{tough:4,hard:.5,glow:1,grid:15,face:r=>r===3?"lamp":"ceil",drop:{tube:1,wire:1},hidden:!0,conducts:!0,step:"hard"});xt("deadlamp","\u0411\u0438\u0442\u0430\u044F \u043B\u0430\u043C\u043F\u0430",{tough:4,hard:.5,face:r=>r===3?"lampoff":"ceil",drop:{wire:1},hidden:!0,step:"hard"});xt("conc","\u0411\u0435\u0442\u043E\u043D",{tough:40,hard:2.2,step:"hard",face:(r,t)=>tu(t.h,[["conc",.7],["concx",.14],["concw",.16]])});xt("brick","\u041A\u0438\u0440\u043F\u0438\u0447",{tough:34,hard:1.8,step:"hard"});xt("brickr","\u041A\u0440\u0430\u0441\u043D\u044B\u0439 \u043A\u0438\u0440\u043F\u0438\u0447",{tough:34,hard:1.8,step:"hard"});xt("cfloor","\u041F\u043B\u0438\u0442\u0430 \u043F\u043E\u043B\u0430",{tough:40,hard:2,step:"hard"});xt("metal","\u041B\u0438\u0441\u0442 \u043C\u0435\u0442\u0430\u043B\u043B\u0430",{tough:60,hard:2.4,step:"metal"});xt("plate","\u0420\u0438\u0444\u043B\u0451\u043D\u044B\u0439 \u043D\u0430\u0441\u0442\u0438\u043B",{tough:60,hard:2.4,step:"metal"});xt("corr","\u041F\u0440\u043E\u0444\u043D\u0430\u0441\u0442\u0438\u043B",{tough:44,hard:2,step:"metal"});xt("plank","\u0414\u043E\u0449\u0430\u0442\u044B\u0439 \u0431\u043B\u043E\u043A",{tough:12,hard:.6,step:"wood",note:"\u0414\u0451\u0448\u0435\u0432\u043E \u0438 \u0431\u044B\u0441\u0442\u0440\u043E. \u0414\u0435\u0440\u0436\u0438\u0442 \u043D\u0435\u0434\u043E\u043B\u0433\u043E."});xt("reinf","\u0423\u0441\u0438\u043B\u0435\u043D\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",{tough:95,hard:2.6,step:"metal",note:"\u0416\u0438\u043B\u0435\u0446 \u0437\u0430\u0441\u0442\u0440\u044F\u043D\u0435\u0442 \u043D\u0430\u0434\u043E\u043B\u0433\u043E."});xt("glass","\u0421\u0442\u0435\u043A\u043B\u043E",{tough:6,hard:.4,clear:!0,step:"hard",note:"\u0412\u0438\u0434\u043D\u043E, \u043A\u0442\u043E \u043F\u0440\u0438\u0448\u0451\u043B."});xt("tile","\u0411\u0435\u043B\u0430\u044F \u043F\u043B\u0438\u0442\u043A\u0430",{tough:26,hard:1.4,step:"hard",face:(r,t)=>t.h<.14?"tiled":"tile"});xt("tileb","\u0411\u0438\u0440\u044E\u0437\u043E\u0432\u0430\u044F \u043F\u043B\u0438\u0442\u043A\u0430",{tough:26,hard:1.4,step:"hard"});xt("tilef","\u041F\u043B\u0438\u0442\u043A\u0430 \u043F\u043E\u043B\u0430",{tough:26,hard:1.4,step:"hard"});xt("mosaic","\u041C\u043E\u0437\u0430\u0438\u043A\u0430",{tough:26,hard:1.4,step:"hard"});xt("white","\u041F\u043E\u0431\u0435\u043B\u043A\u0430",{tough:20,hard:1,step:"hard"});xt("green","\u041F\u043E\u0434\u044A\u0435\u0437\u0434\u043D\u0430\u044F \u043A\u0440\u0430\u0441\u043A\u0430",{tough:20,hard:1,step:"hard",face:(r,t)=>r>1?"white":t.low?"greenb":t.above===t.id?"green":"greent"});xt("lino","\u041B\u0438\u043D\u043E\u043B\u0435\u0443\u043C",{tough:8,hard:.6,step:"soft"});xt("files","\u0421\u0442\u0435\u043B\u043B\u0430\u0436 \u0441 \u0434\u0435\u043B\u0430\u043C\u0438",{tough:14,hard:.8,step:"wood",face:r=>r>1?"desk":"files",drop:{plank:1,paper:2}});xt("orecoal","\u0423\u0433\u043E\u043B\u044C \u0432 \u0441\u0442\u0435\u043D\u0435",{tough:20,hard:1.6,drop:{coal:3},step:"hard"});xt("oremetal","\u0410\u0440\u043C\u0430\u0442\u0443\u0440\u0430 \u0432 \u0441\u0442\u0435\u043D\u0435",{tough:20,hard:1.8,drop:{scrap:3},step:"hard"});xt("goo","\u0427\u0435\u0440\u043D\u043E\u0442\u0430",{tough:1/0,hard:1/0,hidden:!0,solid:!1});xt("hazard","\u041F\u043E\u043B\u043E\u0441\u0430\u0442\u044B\u0439 \u0431\u043B\u043E\u043A",{tough:24,hard:1,step:"metal"});xt("soil","\u0421\u044B\u0440\u043E\u0439 \u0432\u043E\u0440\u0441",{tough:5,hard:.5});var Ee=r=>t=>r;xt("box","\u041A\u0430\u0440\u0442\u043E\u043D\u043D\u0430\u044F \u043A\u043E\u0440\u043E\u0431\u043A\u0430",{model:Ee([N(1,0,1,15,13,15,{side:"cards",top:"cardt",bottom:"card"})]),col:[1,0,1,15,13,15],hard:.25,tough:2,use:"loot",drop:{card:1},hidden:!0,step:"wood",verb:"\u043E\u0442\u043A\u0440\u044B\u0442\u044C \u043A\u043E\u0440\u043E\u0431\u043A\u0443"});xt("locker","\u0428\u043A\u0430\u0444\u0447\u0438\u043A",{model:Ee([N(1,0,3,15,32,15,{front:"locker",side:"lockers",top:"lockers",bottom:"lockers"},er,0)]),stretch:2,tall:2,col:[1,0,3,15,32,15],hard:1.2,tough:14,use:"loot",drop:{scrap:3},hidden:!0,step:"metal",verb:"\u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0448\u043A\u0430\u0444\u0447\u0438\u043A"});xt("table","\u0421\u0442\u043E\u043B",{model:Ee([N(0,11,1,16,13,15,"desk"),N(1,0,2,5,11,14,"desk"),N(12,0,2,14,11,14,"desk")]),col:[0,0,1,16,13,15],hard:.6,tough:5,use:"loot",drop:{board:3},hidden:!0,step:"wood",verb:"\u043F\u043E\u0440\u044B\u0442\u044C\u0441\u044F \u0432 \u0441\u0442\u043E\u043B\u0435"});xt("chair","\u0421\u0442\u0443\u043B",{model:Ee(z0()),col:[3,0,3,13,9,14],hard:.3,tough:2,drop:{board:2},hidden:!0,step:"wood"});xt("shelf","\u041F\u043E\u043B\u043A\u0430",{model:Ee([N(0,0,4,1.5,32,14,"metal"),N(14.5,0,4,16,32,14,"metal"),...[1,11,21,30].map(r=>N(1.5,r,4,14.5,r+1,14,"metal")),N(3,12,5,8,17,12,"cards"),N(9,22,5,13,27,12,"card"),N(4,2,5,12,7,12,"cardt")]),tall:2,col:[0,0,4,16,32,14],hard:.9,tough:8,use:"loot",drop:{scrap:4},hidden:!0,step:"metal",verb:"\u043E\u0431\u044B\u0441\u043A\u0430\u0442\u044C \u043F\u043E\u043B\u043A\u0443"});xt("cooler","\u041A\u0443\u043B\u0435\u0440",{model:Ee([N(4,0,4,12,14,12,"cast","#d8dcd2"),N(5,14,5,11,23,11,"cast","#5aa7c8"),N(6,8,3,7.5,10,4,"cast","#2a5fb0"),N(8.5,8,3,10,10,4,"cast","#b02a2a")]),col:[4,0,4,12,22,12],tall:2,hard:.7,tough:5,use:"cooler",drop:{scrap:1,glass:1},hidden:!0,step:"metal",verb:"\u043D\u0430\u043B\u0438\u0442\u044C \u0432\u043E\u0434\u044B"});xt("vend","\u0410\u0432\u0442\u043E\u043C\u0430\u0442",{model:Ee([N(0,0,2,16,32,15,{front:"vend",side:"cast",top:"cast",bottom:"cast"},"#b8332a",2)]),stretch:2,tall:2,col:[0,0,2,16,32,15],hard:1/0,tough:1/0,use:"vend",light:[6,3,2],hidden:!0,step:"metal",verb:"\u043A\u0443\u043F\u0438\u0442\u044C \u0437\u0430 \u0436\u0435\u0442\u043E\u043D\u044B"});xt("term","\u0422\u0435\u0440\u043C\u0438\u043D\u0430\u043B",{model:Ee([N(1,0,6,15,10,14,"matte","#3a4046"),N(2,10,7,14,20,13,{front:"screen",side:"matte",top:"matte",bottom:"matte"},er,2),N(2,10,3,14,11,7,"keys")]),col:[1,0,3,15,18,14],tall:2,hard:1/0,tough:1/0,light:[1,5,2],use:"term",hidden:!0,step:"metal",verb:"\u0447\u0438\u0442\u0430\u0442\u044C \u044D\u043A\u0440\u0430\u043D"});xt("liftdoor","\u0414\u0432\u0435\u0440\u044C \u043B\u0438\u0444\u0442\u0430",{tex:"liftd",hard:1/0,tough:1/0,hidden:!0,step:"metal"});xt("liftbtn","\u041A\u043D\u043E\u043F\u043A\u0430 \u043B\u0438\u0444\u0442\u0430",{hard:1/0,tough:1/0,hidden:!0,conducts:!0,use:"lift",step:"metal",face:(r,t)=>t.meta&4?"liftbon":"liftb",glow:2,verb:"\u0432\u044B\u0437\u0432\u0430\u0442\u044C \u043B\u0438\u0444\u0442"});xt("liftframe","\u0428\u0430\u0445\u0442\u0430 \u043B\u0438\u0444\u0442\u0430",{tex:"plate",hard:1/0,tough:1/0,hidden:!0,step:"metal",conducts:!0});xt("door","\u0414\u0432\u0435\u0440\u044C",{tall:2,tough:12,hard:.5,step:"wood",use:"door",verb:"\u0434\u0432\u0435\u0440\u044C",note:"\u041E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043D\u0430 E. \u0416\u0438\u043B\u0435\u0446 \u0435\u0451 \u0432\u044B\u0431\u0438\u0432\u0430\u0435\u0442.",model:r=>{let t=r&4?[0,0,0,2.5,32,16]:[0,0,0,16,32,2.5],e=r&4?[2.5,14,12.5,4,16,14.5]:[12.5,14,2.5,14.5,16,4];return[N(...t,"door"),N(...e,"brass")]},colf:r=>r&4?null:[0,0,0,16,32,2.5],stretch:2});xt("ladder","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430",{model:Ee([N(2,0,0,3.5,16,1.5,"plank"),N(12.5,0,0,14,16,1.5,"plank"),...[2,6,10,14].map(r=>N(3.5,r,.3,12.5,r+1.2,1.2,"plank"))]),col:"none",tough:4,hard:.3,climb:!0,step:"wood",note:"\u0421\u0442\u0430\u0432\u044C \u043D\u0430 \u0441\u0442\u0435\u043D\u0443 \u0438 \u043B\u0435\u0437\u044C \u0432\u0432\u0435\u0440\u0445, \u0434\u0435\u0440\u0436\u0430 W."});xt("bench","\u0412\u0435\u0440\u0441\u0442\u0430\u043A",{model:Ee([N(0,10,0,16,13,16,"plank"),N(1,0,1,4,10,4,"desk"),N(12,0,1,15,10,4,"desk"),N(1,0,12,4,10,15,"desk"),N(12,0,12,15,10,15,"desk"),N(2,13,9,8,14,14,"metal"),N(10,13,4,12,15,12,"cast","#a5241c")]),col:[0,0,0,16,13,16],tough:8,use:"craft",step:"wood",verb:"\u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0441\u043C\u0435\u0442\u0443",note:"\u0420\u044F\u0434\u043E\u043C \u0441 \u043D\u0438\u043C \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u044E\u0442\u0441\u044F \u0441\u043B\u043E\u0436\u043D\u044B\u0435 \u0440\u0435\u0446\u0435\u043F\u0442\u044B."});xt("chest","\u042F\u0449\u0438\u043A",{model:Ee([N(1,0,2,15,9,14,"plank"),N(1,9.4,2,15,12,14,"plank"),N(7,7,1.2,9,11,2,"brass")]),col:[1,0,2,15,12,14],tough:8,use:"chest",tube:!0,step:"wood",verb:"\u043E\u0442\u043A\u0440\u044B\u0442\u044C \u044F\u0449\u0438\u043A",note:"\u0425\u0440\u0430\u043D\u0438\u0442 \u0432\u0435\u0449\u0438. \u0422\u0440\u0443\u0431\u044B \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0430\u044E\u0442\u0441\u044F \u043A \u043D\u0435\u043C\u0443."});xt("seat","\u041A\u0440\u0435\u0441\u043B\u043E",{model:Ee([N(1,2,2,15,7,15,"cloth","#3f7f6d"),N(1,7,12,15,18,15.5,"cloth","#3f7f6d"),N(0,2,2,3,11,15,"cloth","#326857"),N(13,2,2,16,11,15,"cloth","#326857"),N(1,0,3,3,2,5,"desk"),N(13,0,3,15,2,5,"desk"),N(1,0,12,3,2,14,"desk"),N(13,0,12,15,2,14,"desk")]),col:[0,0,2,16,9,15.5],tough:8,use:"seat",step:"wood",verb:"\u043F\u0440\u0438\u0441\u0435\u0441\u0442\u044C",note:"\u0417\u0434\u0435\u0441\u044C \u0442\u044B \u043E\u0447\u043D\u0451\u0448\u044C\u0441\u044F, \u0435\u0441\u043B\u0438 \u043F\u043E\u0433\u0438\u0431\u043D\u0435\u0448\u044C. \u0421\u0438\u0434\u044F, \u0431\u044B\u0441\u0442\u0440\u0435\u0435 \u043B\u0435\u0447\u0438\u0448\u044C\u0441\u044F."});xt("lantern","\u041A\u0435\u0440\u043E\u0441\u0438\u043D\u043A\u0430",{model:Ee([N(5,0,5,11,2,11,"cast","#7a2018"),N(6,2,6,10,8,10,"glow","#ffbf60",2),N(5,8,5,11,9.5,11,"cast","#7a2018"),N(7,9.5,7,9,11,9,"cast","#7a2018")]),col:"none",light:[13,8,3],tough:2,hard:.15,step:"metal",note:"\u0421\u0432\u0435\u0442\u0438\u0442 \u0441\u0430\u043C\u0430, \u0431\u0435\u0437 \u043F\u0440\u043E\u0432\u043E\u0434\u043E\u0432. \u0420\u044F\u0434\u043E\u043C \u0441 \u043D\u0435\u0439 \u0440\u0430\u0441\u0441\u0443\u0434\u043E\u043A \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442\u0441\u044F."});xt("cable","\u041A\u0430\u0431\u0435\u043B\u044C",{model:(r,t=0)=>{let e="#2a2c30",n=[N(6.5,0,6.5,9.5,1.6,9.5,"matte","#c0281c")];return t&1&&n.push(N(9.5,0,7.2,16,1.2,8.8,"matte",e)),t&2&&n.push(N(0,0,7.2,6.5,1.2,8.8,"matte",e)),t&4&&n.push(N(7.2,0,9.5,8.8,1.2,16,"matte",e)),t&8&&n.push(N(7.2,0,0,8.8,1.2,6.5,"matte",e)),t&16&&n.push(N(7.2,1.2,7.2,8.8,16,8.8,"matte",e)),n},col:"none",conducts:!0,tough:2,hard:.1,link:"conducts",drop:{cable:1},step:"metal",note:"\u0422\u044F\u043D\u0438 \u043E\u0442 \u0433\u0435\u043D\u0435\u0440\u0430\u0442\u043E\u0440\u0430. \u041C\u043E\u0436\u0435\u0442 \u0438\u0434\u0442\u0438 \u0432\u0432\u0435\u0440\u0445."});xt("gen","\u0413\u0435\u043D\u0435\u0440\u0430\u0442\u043E\u0440",{model:Ee([N(0,0,1,16,13,15,"gen"),N(3,13,4,13,15,12,"vent"),N(12,13,11,14.5,20,13.5,"cast","#5a5f62")]),col:[0,0,1,16,15,15],conducts:!0,tube:!0,tough:24,hard:1,use:"gen",step:"metal",verb:"\u0437\u0430\u043F\u0440\u0430\u0432\u0438\u0442\u044C",note:"\u0414\u0430\u0451\u0442 10 \u0435\u0434\u0438\u043D\u0438\u0446 \u0442\u043E\u043A\u0430. \u0415\u0441\u0442 \u0434\u043E\u0441\u043A\u0438, \u0443\u0433\u043E\u043B\u044C \u0438 \u0431\u0443\u043C\u0430\u0433\u0443. \u0428\u0443\u043C\u0438\u0442."});xt("bulb","\u041B\u0430\u043C\u043F\u0430",{model:r=>[N(3,14,3,13,16,13,"cast","#cfc9b2"),N(4,12,4,12,14,12,"glow",r&4?"#fff0c0":"#6a675a",r&4?2:0)],col:"none",lightf:r=>r&4?[14,12,9]:null,conducts:!0,need:1,tough:3,hard:.2,step:"metal",note:"\u041A\u0440\u0435\u043F\u0438\u0442\u0441\u044F \u043F\u043E\u0434 \u043F\u043E\u0442\u043E\u043B\u043E\u043A. \u0411\u0435\u0440\u0451\u0442 1 \u0442\u043E\u043A."});xt("turret","\u0421\u0442\u0435\u043F\u043B\u0435\u0440-\u0442\u0443\u0440\u0435\u043B\u044C",{model:Ee([N(3,0,3,13,2,13,"plate"),N(6,2,6,10,9,10,"cast","#5a5f62")]),col:[3,0,3,13,16,13],conducts:!0,tube:!0,need:2,tough:14,hard:.8,use:"turret",step:"metal",verb:"\u0437\u0430\u0440\u044F\u0434\u0438\u0442\u044C \u0441\u043A\u043E\u0431\u0430\u043C\u0438",note:"\u0421\u0430\u043C\u0430 \u0441\u0442\u0440\u0435\u043B\u044F\u0435\u0442 \u0441\u043A\u043E\u0431\u0430\u043C\u0438. \u0411\u0435\u0440\u0451\u0442 2 \u0442\u043E\u043A\u0430."});xt("shock","\u042D\u043B\u0435\u043A\u0442\u0440\u043E\u043A\u043E\u0432\u0440\u0438\u043A",{model:r=>[N(0,0,0,16,1,16,"matte","#22262a"),...[2,6,10,14].map(t=>N(t-.7,1,1,t+.7,1.6,15,r&4?"glow":"metal",r&4?"#70d8ff":er,r&4?2:0))],col:"none",lightf:r=>r&4?[1,3,5]:null,conducts:!0,need:1,tough:10,hard:.3,step:"metal",note:"\u0411\u044C\u0451\u0442 \u0442\u043E\u043A\u043E\u043C \u0432\u0441\u0435\u0445, \u043A\u0440\u043E\u043C\u0435 \u0442\u0435\u0431\u044F. \u0411\u0435\u0440\u0451\u0442 1 \u0442\u043E\u043A."});xt("spikes","\u0414\u043E\u0441\u043A\u0430 \u0441 \u0433\u0432\u043E\u0437\u0434\u044F\u043C\u0438",{model:Ee([N(1,0,1,15,1.5,15,"plank"),...[4,8,12].flatMap(r=>[4,8,12].map(t=>N(r-.4,1.5,t-.4,r+.4,5,t+.4,"cast","#b9bfc2")))]),col:"none",tough:4,hard:.3,step:"wood",note:"\u0420\u0430\u043D\u0438\u0442 \u0438 \u0437\u0430\u043C\u0435\u0434\u043B\u044F\u0435\u0442. \u0421\u043E \u0432\u0440\u0435\u043C\u0435\u043D\u0435\u043C \u043B\u043E\u043C\u0430\u0435\u0442\u0441\u044F."});xt("radio","\u0420\u0430\u0434\u0438\u043E-\u043F\u0440\u0438\u043C\u0430\u043D\u043A\u0430",{model:r=>[N(2,0,5,14,9,11,"desk"),N(3,1.5,4.6,8,7.5,5,"vent"),N(9,5,4.6,13,7.5,5,"glow",r&4?"#ffb030":"#55402a",r&4?2:0),N(12,9,9,12.6,18,9.6,"cast","#b9bfc2")],col:[2,0,5,14,9,11],tough:6,hard:.3,use:"radio",step:"wood",verb:"\u0432\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0440\u0430\u0434\u0438\u043E",note:"\u0412\u043A\u043B\u044E\u0447\u0438 \u0438 \u0443\u0445\u043E\u0434\u0438: \u0432\u0441\u0435 \u043F\u043E\u0439\u0434\u0443\u0442 \u043D\u0430 \u0437\u0432\u0443\u043A."});xt("drill","\u0411\u0443\u0440",{model:Ee([N(1,0,1,15,8,15,"hazard"),N(3,8,3,13,14,13,"cast","#5a5f62"),N(6.5,14,6.5,9.5,16,9.5,"metal")]),col:[1,0,1,15,14,15],conducts:!0,tube:!0,need:3,tough:14,hard:.8,use:"chest",step:"metal",verb:"\u0437\u0430\u0431\u0440\u0430\u0442\u044C \u0434\u043E\u0431\u044B\u0447\u0443",note:"\u0421\u0430\u043C \u0434\u043E\u0431\u044B\u0432\u0430\u0435\u0442 \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B \u044D\u0442\u043E\u0433\u043E \u044D\u0442\u0430\u0436\u0430. \u0411\u0435\u0440\u0451\u0442 3 \u0442\u043E\u043A\u0430. \u0428\u0443\u043C\u0438\u0442."});xt("press","\u0421\u0442\u0430\u043D\u043E\u043A",{model:r=>[N(1,0,1,15,6,15,"cast","#3f6d78"),N(2,6,10,14,15,15,"cast","#3f6d78"),N(4,6,3,12,7,9,"metal"),N(5,9,4,11,13,10,"hazard"),N(3,11,9.6,5,13,10,"glow",r&4?"#4aff8a":"#40201c",r&4?2:0)],col:[1,0,1,15,15,15],conducts:!0,tube:!0,need:3,tough:14,hard:.8,use:"press",step:"metal",verb:"\u043D\u0430\u0441\u0442\u0440\u043E\u0438\u0442\u044C \u0441\u0442\u0430\u043D\u043E\u043A",note:"\u0411\u0435\u0440\u0451\u0442 \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B \u043F\u043E \u0442\u0440\u0443\u0431\u0430\u043C \u0438 \u0441\u0430\u043C \u0434\u0435\u043B\u0430\u0435\u0442 \u0432\u0435\u0449\u0438. \u0411\u0435\u0440\u0451\u0442 3 \u0442\u043E\u043A\u0430."});xt("tube","\u041F\u043D\u0435\u0432\u043C\u043E\u0442\u0440\u0443\u0431\u0430",{model:(r,t=0)=>{let e="#9cc4c0",n=[N(5,5,5,11,11,11,"brass")];return t&1&&n.push(N(11,6,6,16,10,10,"cast",e)),t&2&&n.push(N(0,6,6,5,10,10,"cast",e)),t&4&&n.push(N(6,6,11,10,10,16,"cast",e)),t&8&&n.push(N(6,6,0,10,10,5,"cast",e)),t&16&&n.push(N(6,11,6,10,16,10,"cast",e)),t&32&&n.push(N(6,0,6,10,5,10,"cast",e)),n},col:[5,5,5,11,11,11],tube:!0,tough:6,hard:.2,link:"tube",drop:{tube1:1},hidden:!0,step:"metal"});le.tube1={key:"tube1",name:"\u041F\u043D\u0435\u0432\u043C\u043E\u0442\u0440\u0443\u0431\u0430",block:A.tube,stack:99,note:"\u0421\u043E\u0435\u0434\u0438\u043D\u044F\u0435\u0442 \u044F\u0449\u0438\u043A\u0438, \u0431\u0443\u0440\u044B, \u0441\u0442\u0430\u043D\u043A\u0438, \u0442\u0443\u0440\u0435\u043B\u0438 \u0438 \u0433\u0435\u043D\u0435\u0440\u0430\u0442\u043E\u0440\u044B \u0432 \u043E\u0434\u043D\u0443 \u0441\u0435\u0442\u044C."};xt("bed","\u0413\u0440\u044F\u0434\u043A\u0430",{model:r=>{let t=r>>3,e=[N(0,0,0,16,5,16,"plank"),N(1,5,1,15,6,15,"soil")];return[[4,4],[11,5],[6,11],[12,12]].forEach(([n,i],s)=>{let o=Math.min(6,t*1.8+s%2*.6);t>0&&(e.push(N(n-.6,6,i-.6,n+.6,6+o,i+.6,"matte","#e6dcc0")),e.push(N(n-1.8,6+o,i-1.8,n+1.8,7.4+o,i+1.8,"glow",t>=3?"#5ad8c0":"#5a7a70",t>=3?2:0)))}),e},lightf:r=>r>>3>=3?[1,5,4]:null,col:[0,0,0,16,6,16],tough:6,hard:.5,use:"bed",step:"soft",verb:"\u0433\u0440\u044F\u0434\u043A\u0430",drop:{bed:1},note:"\u041F\u043E\u0441\u0430\u0434\u0438 \u0441\u043F\u043E\u0440\u044B: \u0432\u044B\u0440\u0430\u0441\u0442\u0443\u0442 \u0441\u0432\u0435\u0442\u044F\u0449\u0438\u0435\u0441\u044F \u0433\u0440\u0438\u0431\u044B. \u041D\u0430 \u0441\u0432\u0435\u0442\u0443 \u0440\u0430\u0441\u0442\u0443\u0442 \u0431\u044B\u0441\u0442\u0440\u0435\u0435."});xt("gate","\u0414\u0432\u0435\u0440\u044C-\u0431\u043B\u0438\u0437\u043D\u0435\u0446",{model:r=>[N(0,0,6,2,32,10,"brass"),N(14,0,6,16,32,10,"brass"),N(2,30,6,14,32,10,"brass"),N(2,0,7.5,14,30,8.5,r&4?"portal":"matte",r&4?er:"#1a1626",r&4?2:0)],stretch:2,tall:2,col:"none",lightf:r=>r&4?[5,3,9]:null,tough:12,hard:.6,step:"metal",note:"\u041F\u043E\u0441\u0442\u0430\u0432\u044C \u0434\u0432\u0435: \u0432\u043E\u0439\u0434\u0451\u0448\u044C \u0432 \u043E\u0434\u043D\u0443, \u0432\u044B\u0439\u0434\u0435\u0448\u044C \u0438\u0437 \u0434\u0440\u0443\u0433\u043E\u0439."});xt("siren","\u0414\u0430\u0442\u0447\u0438\u043A \u0448\u0430\u0433\u043E\u0432",{model:r=>[N(5,0,5,11,2,11,"plate"),N(6,2,6,10,7,10,"glow",r&4?"#ff3020":"#5a1a14",r&4?2:0),N(5,7,5,11,8,11,"plate")],lightf:r=>r&4?[12,1,1]:null,col:"none",tough:3,hard:.2,step:"metal",note:"\u041A\u0440\u0430\u0441\u043D\u0435\u0435\u0442 \u0438 \u043F\u0438\u0449\u0438\u0442, \u043A\u043E\u0433\u0434\u0430 \u0440\u044F\u0434\u043E\u043C \u0447\u0443\u0436\u0438\u0435."});xt("bag","\u0422\u0432\u043E\u0438 \u0432\u0435\u0449\u0438",{model:Ee([N(3,0,4,13,8,12,"cloth","#8c1510"),N(5,8,7,11,11,9,"cloth","#5a1010")]),col:"none",light:[7,2,2],hidden:!0,hard:.1,tough:1/0,use:"bag",drop:{},verb:"\u0437\u0430\u0431\u0440\u0430\u0442\u044C \u0441\u0432\u043E\u0438 \u0432\u0435\u0449\u0438"});xt("water","\u0412\u043E\u0434\u0430",{solid:!1,opaque:!1,hidden:!0,liquid:!0,hard:1/0,tough:1/0,drop:{},model:()=>[]});xt("shroom","\u0414\u0438\u043A\u0438\u0435 \u0433\u0440\u0438\u0431\u044B",{model:Ee([[5,5,5],[10,8,7],[6,11,4]].flatMap(([r,t,e])=>[N(r-.6,0,t-.6,r+.6,e,t+.6,"matte","#e6dcc0"),N(r-2,e,t-2,r+2,e+1.6,t+2,"glow","#5ad8c0",2)])),col:"none",light:[1,6,5],hidden:!0,hard:.1,tough:1,drop:{shroom:1,spore:1}});xt("nest","\u0413\u043D\u0435\u0437\u0434\u043E",{model:Ee([N(2,0,2,14,7,14,"fur","#4a4038"),N(4,7,4,12,10,12,"fur","#3a322c"),N(6,3,1,10,7,2.2,"matte","#0a0808")]),col:[2,0,2,14,9,14],hard:1.6,tough:1/0,hidden:!0,drop:{token:3,cloth:2}});xt("note","\u0417\u0430\u043F\u0438\u0441\u043A\u0430",{model:Ee([N(4,0,4,12,.4,13,"paper")]),col:"none",hidden:!0,hard:.1,tough:1,use:"note",drop:{},verb:"\u043F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u044C"});xt("valve","\u0412\u0435\u043D\u0442\u0438\u043B\u044C",{model:r=>[N(6,0,6,10,16,10,"cast","#6a4a34"),N(2,6,3,14,8,5,"cast",r&4?"#2f9a48":"#c02020"),N(7,2,3,9,12,5,"cast",r&4?"#2f9a48":"#c02020")],col:[3,0,3,13,16,11],hidden:!0,hard:1/0,tough:1/0,use:"valve",verb:"\u043A\u0440\u0443\u0442\u0438\u0442\u044C \u0432\u0435\u043D\u0442\u0438\u043B\u044C",step:"metal"});xt("pipe","\u0422\u0440\u0443\u0431\u0430",{model:r=>r&1?[N(0,5,5,16,11,11,"cast","#7a5a44"),N(0,4,4,2,12,12,"cast","#5a4030")]:[N(5,5,0,11,11,16,"cast","#7a5a44"),N(4,4,0,12,12,2,"cast","#5a4030")],col:[4,4,4,12,12,12],hidden:!0,hard:.8,tough:10,drop:{scrap:2},step:"metal"});xt("hatch","\u041B\u044E\u043A",{hidden:!0,hard:1/0,tough:1/0,glow:2,light:[15,15,14]});xt("exitlight","\u0421\u0432\u0435\u0442",{hidden:!0,tex:"glow",hard:1/0,tough:1/0,glow:2,light:[15,15,15]});xt("cage","\u0420\u0435\u0448\u0451\u0442\u043A\u0430",{tex:"grate",clear:!0,hard:2.4,tough:70,step:"metal",note:"\u041F\u0440\u043E\u0447\u043D\u0430\u044F \u0438 \u043F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u0430\u044F."});ge("board","\u0414\u043E\u0441\u043A\u0430",[N(1,7,4,15,9,12,"plank")],{fuel:14});ge("scrap","\u041C\u0435\u0442\u0430\u043B\u043B\u043E\u043B\u043E\u043C",[N(2,5,4,14,7,9,"metal"),N(4,7,6,9,10,13,"corr")]);ge("wire","\u041F\u0440\u043E\u0432\u043E\u0434",[N(3,5,3,13,7,5,"matte","#c0281c"),N(3,5,11,13,7,13,"matte","#c0281c"),N(3,5,5,5,7,11,"matte","#c0281c"),N(11,5,5,13,7,11,"matte","#c0281c"),N(6,5,7,10,9,9,"brass")]);ge("tube","\u041B\u0430\u043C\u043F\u0430-\u0442\u0440\u0443\u0431\u043A\u0430",[N(1,7,7,15,9,9,"glow","#fff0c8",2),N(0,6.6,6.6,1.5,9.4,9.4,"cast","#9aa0a2"),N(14.5,6.6,6.6,16,9.4,9.4,"cast","#9aa0a2")]);ge("cloth","\u0422\u043A\u0430\u043D\u044C",[N(3,5,3,13,7,13,"cloth","#b9a878"),N(4,7,4,13,9,12,"cloth","#a8935c")]);ge("paper","\u0411\u0443\u043C\u0430\u0433\u0430",[N(3,6,3,13,7.4,13,"paper")],{fuel:4});ge("card","\u041A\u0430\u0440\u0442\u043E\u043D",[N(2,6,3,14,7,13,"card")],{fuel:5});ge("coal","\u0423\u0433\u043E\u043B\u044C",[N(4,4,4,12,11,12,"coal")],{fuel:45});ge("battery","\u0411\u0430\u0442\u0430\u0440\u0435\u0439\u043A\u0430",[N(5.5,3,5.5,10.5,12,10.5,"cast","#1f3f6a"),N(5.5,9,5.5,10.5,12,10.5,"brass"),N(7,12,7,9,13,9,"cast","#b9bfc2")],{use:"battery",note:"\u0417\u0430\u0440\u044F\u0436\u0430\u0435\u0442 \u0444\u043E\u043D\u0430\u0440\u0438\u043A \u043D\u0430 60%."});ge("staple","\u0421\u043A\u043E\u0431\u044B",[N(3,6,6,13,9,10,"metal")],{note:"\u041F\u0430\u0442\u0440\u043E\u043D\u044B \u0434\u043B\u044F \u0441\u0442\u0435\u043F\u043B\u0435\u0440\u0430 \u0438 \u0442\u0443\u0440\u0435\u043B\u0438."});ge("token","\u0416\u0435\u0442\u043E\u043D",[N(4,6.8,4,12,8,12,"brass"),N(5,6.4,5,11,8.4,11,"brass")],{note:"\u0412\u0430\u043B\u044E\u0442\u0430 \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u043E\u0432."});ge("water","\u0411\u0443\u0442\u044B\u043B\u043A\u0430 \u0432\u043E\u0434\u044B",[N(5.5,2,5.5,10.5,11,10.5,"cast","#7fc0d8"),N(7,11,7,9,13,9,"cast","#23407a")],{use:"eat",hp:8,mind:18,note:"\u041E\u0441\u0432\u0435\u0436\u0430\u0435\u0442: \u0436\u0438\u0437\u043D\u044C +8, \u0440\u0430\u0441\u0441\u0443\u0434\u043E\u043A +18."});ge("can","\u041A\u043E\u043D\u0441\u0435\u0440\u0432\u044B",[N(4.5,3,4.5,11.5,12,11.5,"cast","#b9bfc2"),N(4.3,5,4.3,11.7,10,11.7,"matte","#a5241c")],{use:"eat",hp:35,mind:4,note:"\u0416\u0438\u0437\u043D\u044C +35."});ge("shroom","\u0413\u0440\u0438\u0431",[N(7,3,7,9,9,9,"matte","#e6dcc0"),N(4.5,9,4.5,11.5,12,11.5,"glow","#5ad8c0",2)],{use:"eat",hp:12,mind:8,note:"\u0416\u0438\u0437\u043D\u044C +12, \u0440\u0430\u0441\u0441\u0443\u0434\u043E\u043A +8. \u041F\u044B\u043B\u044C\u043D\u0438\u043A\u0438 \u0435\u0433\u043E \u043E\u0431\u043E\u0436\u0430\u044E\u0442."});ge("spore","\u0421\u043F\u043E\u0440\u044B",[N(5,5,5,11,9,11,"paper"),N(6,9,6,10,10,10,"glow","#5ad8c0",2)],{plant:!0,note:"\u041F\u043E\u0441\u0430\u0434\u0438 \u0432 \u0433\u0440\u044F\u0434\u043A\u0443."});ge("crowbar","\u041B\u043E\u043C",[N(7,0,7,9,14,9,"cast","#a5241c"),N(7,14,5,9,16,9,"cast","#a5241c"),N(7,13,3,9,15,5,"cast","#d0d6d8")],{stack:1,tool:1,dmg:12,keep:!0,note:"\u041B\u043E\u043C\u0430\u0435\u0442 \u0441\u0442\u0435\u043D\u044B \u0438 \u0432\u0441\u0451 \u043E\u0441\u0442\u0430\u043B\u044C\u043D\u043E\u0435."});ge("perf","\u041F\u0435\u0440\u0444\u043E\u0440\u0430\u0442\u043E\u0440",[N(5,6,6,11,11,10,"cast","#d9a916"),N(6,2,6.5,9,6,9.5,"matte","#1d1d1d"),N(0,7.5,7,5,9.5,9,"metal")],{stack:1,tool:3.2,dmg:18,keep:!0,loud:16,note:"\u041B\u043E\u043C\u0430\u0435\u0442 \u0432\u0442\u0440\u043E\u0435 \u0431\u044B\u0441\u0442\u0440\u0435\u0435. \u0421\u043B\u044B\u0448\u043D\u043E \u0437\u0430 \u0442\u0440\u0438 \u043A\u043E\u043C\u043D\u0430\u0442\u044B."});ge("stapler","\u0421\u0442\u0435\u043F\u043B\u0435\u0440",[N(2,6,6,14,8,10,"cast","#a5241c"),N(2,9,6,13,11.5,10,"cast","#a5241c"),N(12,7,6.5,14,10,9.5,"cast","#1d1d1d")],{stack:1,gun:!0,keep:!0,dmg:14,note:"\u0421\u0442\u0440\u0435\u043B\u044F\u0435\u0442 \u0441\u043A\u043E\u0431\u0430\u043C\u0438."});ge("hammer","\u041A\u0443\u0432\u0430\u043B\u0434\u0430",[N(7.2,0,7.2,8.8,13,8.8,"plank"),N(4,11,5.5,12,16,10.5,"metal")],{stack:1,tool:1.6,dmg:34,slow:!0,keep:!0,note:"\u0411\u044C\u0451\u0442 \u0442\u044F\u0436\u0435\u043B\u043E \u0438 \u043E\u0442\u0431\u0440\u0430\u0441\u044B\u0432\u0430\u0435\u0442."});ge("camera","\u0424\u043E\u0442\u043E\u0430\u043F\u043F\u0430\u0440\u0430\u0442",[N(3,5,5,13,12,10,"matte","#24201c"),N(6,6,3,10,10.5,5,"cast","#4a4e52"),N(10.5,12,6,12.5,13,8,"cast","#c02418"),N(4,10,4.7,6,11.5,5,"glow","#fff0c8",2)],{stack:1,keep:!0,camera:!0,note:"\u0421\u043D\u0438\u043C\u0430\u0439 \u0436\u0438\u043B\u044C\u0446\u043E\u0432 \u044D\u0442\u043E\u0433\u043E \u043C\u0435\u0441\u0442\u0430 \u0434\u043B\u044F \u043B\u0438\u0447\u043D\u043E\u0433\u043E \u0434\u0435\u043B\u0430. \u0417\u0430 \u043A\u0430\u0436\u0434\u044B\u0439 \u043D\u043E\u0432\u044B\u0439 \u0441\u043D\u0438\u043C\u043E\u043A \u0436\u0435\u0442\u043E\u043D\u044B."});ge("rod","\u0423\u0434\u043E\u0447\u043A\u0430",[N(7.5,0,7.5,8.5,16,8.5,"plank"),N(6.5,3,6,9.5,5.5,8,"cast","#23407a")],{stack:1,keep:!0,rod:!0,note:"\u0417\u0430\u043A\u0438\u043D\u044C \u0432 \u0432\u043E\u0434\u0443 \u0438 \u0436\u0434\u0438 \u043F\u043E\u043F\u043B\u0430\u0432\u043E\u043A."});ge("fish","\u0420\u044B\u0431\u0430 \u0431\u0435\u0437 \u0433\u043B\u0430\u0437",[N(2,6,6.5,12,10,9.5,"cast","#d8cfc8"),N(12,5,7.5,15,11,8.5,"cast","#c8a8a0")],{use:"eat",hp:45,mind:10,note:"\u0416\u0438\u0437\u043D\u044C +45, \u0440\u0430\u0441\u0441\u0443\u0434\u043E\u043A +10."});ge("valvekey","\u041C\u0430\u0445\u043E\u0432\u0438\u043A",[N(3,7,3,13,9,5,"cast","#c02020"),N(3,7,11,13,9,13,"cast","#c02020"),N(3,7,5,5,9,11,"cast","#c02020"),N(11,7,5,13,9,11,"cast","#c02020")],{keep:!0});ge("liftkey","\u041A\u043D\u043E\u043F\u043A\u0430 \u043B\u0438\u0444\u0442\u0430",[N(4,6,4,12,8,12,"cast","#b9bfc2"),N(5.5,8,5.5,10.5,9.5,10.5,"glow","#4aff8a",2)],{keep:!0,note:"\u0423\u0442\u043E\u043D\u0443\u0432\u0448\u0430\u044F \u043A\u043D\u043E\u043F\u043A\u0430 \u0441 \u044D\u0442\u0430\u0436\u0430 \u22122. \u0412\u0441\u0442\u0430\u0432\u044C \u0435\u0451 \u0432 \u043F\u0430\u043D\u0435\u043B\u044C \u043B\u0438\u0444\u0442\u0430."});ge("stamp","\u041F\u0435\u0447\u0430\u0442\u044C",[N(5,2,5,11,5,11,"cast","#1d1d1d"),N(7,5,7,9,10,9,"plank"),N(6,10,6,10,13,10,"plank")],{keep:!0,note:"\u0411\u0435\u0437 \u043D\u0435\u0451 \u043B\u0438\u0444\u0442 \u0432 \u043A\u043E\u043D\u0442\u043E\u0440\u0435 \u043D\u0435 \u043F\u043E\u0435\u0434\u0435\u0442."});ge("whistle","\u0421\u0432\u0438\u0441\u0442\u043E\u043A",[N(4,6,6,12,10,10,"brass"),N(2,7.5,7,4,9.5,9,"brass")],{stack:1,keep:!0,use:"whistle",note:"\u0417\u043E\u0432\u0451\u0442 \u043F\u0440\u0438\u0440\u0443\u0447\u0435\u043D\u043D\u043E\u0433\u043E \u043F\u044B\u043B\u044C\u043D\u0438\u043A\u0430."});xt("step","\u0421\u0442\u0443\u043F\u0435\u043D\u044C",{model:()=>[N(0,0,0,16,8,16,"plank")],col:[0,0,0,16,8,16],hard:.4,tough:6,step:"wood",note:"\u041F\u043E\u043B\u043E\u0432\u0438\u043D\u0430 \u0431\u043B\u043E\u043A\u0430. \u0417\u0430\u0445\u043E\u0434\u0438\u0448\u044C \u0431\u0435\u0437 \u043F\u0440\u044B\u0436\u043A\u0430."});xt("stair","\u0421\u0442\u0443\u043F\u0435\u043D\u044C",{hidden:!0,model:()=>[N(0,0,0,16,8,16,"conc"),N(0,7,14.5,16,8.2,16,"cast","#8a2a1c")],col:[0,0,0,16,8,16],hard:1/0,tough:1/0,step:"hard"});xt("home","\u041A\u0432\u0430\u0440\u0442\u0438\u0440\u0430 37",{hidden:!0,model:Ee([N(0,0,0,16,31,4,"cloth","#6a2018"),N(1,1,4,15,15,4.8,"cloth","#7e2a1f"),N(1,16,4,15,30,4.8,"cloth","#7e2a1f"),N(12,13,4.8,14,17,6.4,"brass"),N(5.5,24,4.8,10.5,27.5,5.3,"brass")]),col:[0,0,0,16,31,5],tall:2,stretch:2,hard:1/0,tough:1/0,use:"home",verb:"\u0434\u043E\u043C\u043E\u0439",step:"wood"});var nr=[["board",4,{plank:1},0,"base"],["plank",1,{board:4},0,"base"],["door",1,{board:5},0,"base"],["bench",1,{board:6},0,"base"],["ladder",3,{board:2},0,"base"],["step",2,{board:2},0,"base"],["lantern",1,{tube:1,scrap:1},0,"light"],["spikes",1,{board:2,scrap:1},0,"def"],["chest",1,{board:6,scrap:1},0,"base"],["seat",1,{board:4,cloth:3},1,"base"],["cloth",2,{carpet:1},0,"mat"],["staple",12,{scrap:1},1,"mat"],["cable",6,{wire:1,scrap:1},1,"tech"],["gen",1,{scrap:8,wire:3},1,"tech"],["bulb",1,{tube:1,wire:1},1,"light"],["stapler",1,{scrap:5,board:1},1,"def"],["hammer",1,{scrap:6,board:3},1,"def"],["shock",1,{scrap:2,wire:2},1,"def"],["turret",1,{scrap:7,wire:3},1,"def"],["reinf",2,{wall:2,scrap:2},1,"def"],["siren",1,{wire:1,tube:1,scrap:1},1,"def"],["radio",1,{wire:2,board:2,battery:1},1,"def"],["bed",1,{board:4,carpet:2},0,"base"],["camera",1,{scrap:3,wire:2,tube:1},1,"tech"],["glass",2,{tube:1},1,"base"],["cage",2,{scrap:2},1,"def"],["tube1",6,{scrap:2},1,"tech"],["drill",1,{scrap:10,wire:4,battery:1},1,"tech"],["press",1,{scrap:10,wire:5,tube:1},1,"tech"],["perf",1,{scrap:10,wire:4,battery:2},1,"tech"],["gate",2,{scrap:6,wire:6,tube:4,token:4},1,"tech"],["rod",1,{board:2,wire:1,cloth:1},0,"tech"],["battery",1,{scrap:1,wire:1,coal:1},1,"mat"],["whistle",1,{scrap:2},1,"tech"]].map(([r,t,e,n,i])=>({key:r,n:t,need:e,bench:n,tab:i})),eu=["staple","board","cable","reinf","battery","cloth"],pn=r=>le[r]?.name||r;var iu=`
precision highp float;
precision highp sampler2DArray;
uniform vec3 uCam, uFogC, uGridC, uFP, uFD, uFC;
uniform float uGrid, uFogN, uFogF, uTime, uAmb, uUnder;
uniform mat4 uFM;
uniform sampler2D tShadow;
uniform vec4 uPL[4];
uniform vec3 uPC[4];
float shade(vec3 p, vec3 n) {
  vec4 s = uFM * vec4(p + n * .035, 1.);
  if (s.w <= 0.) return 0.;
  vec3 c = s.xyz / s.w * .5 + .5;
  if (c.x < 0. || c.y < 0. || c.x > 1. || c.y > 1.) return 0.;
  float z = c.z - .0006;
  vec2 e = vec2(1. / 640.);
  float r = step(z, texture(tShadow, c.xy).r) * .4;
  r += step(z, texture(tShadow, c.xy + e * vec2(1., .4)).r) * .15;
  r += step(z, texture(tShadow, c.xy + e * vec2(-.4, 1.)).r) * .15;
  r += step(z, texture(tShadow, c.xy + e * vec2(-1., -.4)).r) * .15;
  r += step(z, texture(tShadow, c.xy + e * vec2(.4, -1.)).r) * .15;
  return r;
}
vec3 lamps(vec3 p, vec3 N, vec3 G, vec4 l, float ao, float gloss, vec3 V, out vec3 spec) {
  spec = vec3(0.);
  float up = .8 + .2 * N.y;
  vec3 sum = uGridC * (pow(l.a, 2.6) * .92 * uGrid) * up * ao;
  sum += pow(l.rgb, vec3(1.9)) * 1.5 * (.85 + .15 * N.y) * ao;
  sum += vec3(uAmb) * ao;
  vec3 L = uFP - p;
  float d = length(L);
  L /= d;
  float c = dot(-L, uFD);
  float cone = smoothstep(.79, .93, c) * .5 + smoothstep(.93, .992, c) * .8;
#ifndef HAND
  if (cone > 0. && uFC.r > 0.) {
    float at = 1. / (1. + .10 * d + .034 * d * d);
    float nl = max(dot(N, L), 0.);
    float s = dot(G, L) > 0. ? shade(p, G) : 0.;
    vec3 k = uFC * cone * at * s;
    sum += k * (nl * .85 + .15);
    vec3 Hh = normalize(L + V);
    spec += k * pow(max(dot(N, Hh), 0.), mix(6., 90., gloss)) * gloss * 1.6;
  }
#endif
  for (int i = 0; i < 4; i++) {
    if (uPL[i].w <= 0.) continue;
    vec3 q = uPL[i].xyz - p;
    float e = length(q);
    float a = max(0., 1. - e / uPL[i].w);
    sum += uPC[i] * a * a * (.4 + .6 * max(dot(N, q / max(e, .01)), 0.));
  }
  spec += (uGridC * pow(l.a, 2.) * uGrid + l.rgb * l.rgb) * gloss * pow(1. - max(dot(N, V), 0.), 4.) * .5;
  return sum;
}
vec3 haze(vec3 c, float d, float a) {
  float f = clamp((d - uFogN) / (uFogF - uFogN), 0., 1.);
  c = mix(c, uFogC * (uGrid * .92 + .015), f * f);
  if (uUnder > 0.) c = mix(c * vec3(.45, .9, .85), vec3(.01, .06, .06), clamp(d / 9., 0., 1.));
  return c;
}
`,zl=`
in vec3 uvl; in vec4 dat; in vec4 lit; in vec4 tin;
uniform vec4 uL; uniform float uTime; uniform vec3 uCam;
out vec3 vU; out vec3 vP; out vec4 vL; out vec3 vT; out vec3 vN; out vec3 vA; out vec3 vE; out float vAo; flat out float vG; flat out float vW;
const vec3 NN[6] = vec3[6](vec3(1,0,0), vec3(-1,0,0), vec3(0,1,0), vec3(0,-1,0), vec3(0,0,1), vec3(0,0,-1));
const vec3 AA[6] = vec3[6](vec3(0,0,-1), vec3(0,0,1), vec3(1,0,0), vec3(1,0,0), vec3(1,0,0), vec3(-1,0,0));
const vec3 EE[6] = vec3[6](vec3(0,1,0), vec3(0,1,0), vec3(0,0,-1), vec3(0,0,1), vec3(0,1,0), vec3(0,1,0));
void main() {
  int f = int(dat.x + .5);
  vec4 w = modelMatrix * vec4(position, 1.);
  mat3 m = mat3(modelMatrix);
  vW = dat.w;
  if (dat.w > .5) w.y += sin(w.x * 2.1 + uTime * 1.3) * .03 + cos(w.z * 1.7 + uTime) * .03;
#ifdef HAND
  vP = uCam + w.xyz;
#else
  vP = w.xyz;
#endif
  vU = uvl; vT = tin.rgb; vAo = dat.y / 255.; vG = dat.z;
  vN = normalize(m * NN[f]); vA = normalize(m * AA[f]); vE = normalize(m * EE[f]);
#ifdef OBJ
  vL = uL;
#else
  vL = lit;
#endif
  gl_Position = projectionMatrix * viewMatrix * w;
}`,Gl=iu+`
uniform sampler2DArray tA, tB;
#ifdef TITLE
uniform sampler2D tT;
#endif
uniform float uHurt, uFade;
in vec3 vU; in vec3 vP; in vec4 vL; in vec3 vT; in vec3 vN; in vec3 vA; in vec3 vE; in float vAo; flat in float vG; flat in float vW;
out vec4 o;
void main() {
  vec3 V = uCam - vP;
  float dist = length(V);
  V /= dist;
  if (vW > .5) {
    vec2 q = vP.xz;
    vec3 N = normalize(vec3(cos(q.x * 2.1 + uTime * 1.3) * .10 + sin(q.y * 6. + uTime * 2.) * .04, 1., -sin(q.y * 1.7 + uTime) * .10 + cos(q.x * 5. - uTime * 1.7) * .04));
    if (!gl_FrontFacing) N = -N;
    vec3 s;
    vec3 l = lamps(vP, N, vec3(0., 1., 0.), vL, 1., .95, V, s);
    float fr = pow(1. - max(dot(N, V), 0.), 3.);
    float ca = pow(abs(sin(q.x * 3. + sin(q.y * 2. + uTime)) * sin(q.y * 3. + sin(q.x * 2.3 - uTime * .8))), 3.);
    vec3 c = vec3(.05, .34, .34) * l + s * 1.3 + l * (fr * .5 + ca * .12);
    o = vec4(haze(c, dist, 1.), mix(.62, .93, fr));
    return;
  }
#ifdef TITLE
  if (texture(tT, vU.xy).a < .5) discard;
  vec4 A = vec4(1.);
  vec4 M = vec4(.5, .5, 0., .75);
#else
  vec4 A = texture(tA, vU);
  if (A.a < .08) discard;
  vec4 M = texture(tB, vU);
#endif
  vec2 n2 = (M.xy * 2. - 1.) * 1.15;
  vec3 N = normalize(vN + vA * n2.x + vE * n2.y);
  vec3 alb = pow(A.rgb * vT, vec3(2.2));
  vec3 s;
  vec3 l = lamps(vP, N, vN, vL, vAo * vAo * .3 + vAo * .7, 1. - M.a, V, s);
  vec3 c = alb * l + s * (.35 + alb * .65);
  float e = M.b * (vG < .5 ? 0. : vG < 1.5 ? uGrid : 1.);
  c += alb * e * 2.4;
  c = mix(c, vec3(1.4, .06, .03), uHurt * .6);
  c = haze(c, dist, 1.);
#ifdef GHOST
  if (mod(floor(gl_FragCoord.x) + floor(gl_FragCoord.y), 2.) > .5) discard;
  c = mix(c, vec3(.55, .5, .3), .25);
#endif
  o = vec4(c, A.a > .9 ? 1. : A.a);
}`,G0=`
in vec4 color;
out vec3 vP; out vec3 vN; out vec4 vC; out vec3 vO;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.);
  vP = w.xyz; vO = position; vC = color;
  vN = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * w;
}`,H0=iu+`
uniform vec4 uL; uniform float uHurt, uFade;
in vec3 vP; in vec3 vN; in vec4 vC; in vec3 vO;
out vec4 o;
float hh(vec3 p) { return fract(sin(dot(floor(p), vec3(12.99, 78.2, 37.7))) * 43758.5); }
void main() {
  vec3 V = uCam - vP;
  float dist = length(V);
  V /= dist;
  float g1 = hh(vO * 38.), g2 = hh(vO * 13. + 9.);
  if (uFade > hh(vO * 24.)) discard;
  vec3 N = normalize(normalize(vN) + (vec3(g1, g2, hh(vO * 21. + 4.)) - .5) * .45);
  vec3 alb = pow(vC.rgb, vec3(2.2)) * (.72 + .3 * g1 + .22 * g2);
  vec3 s;
  float em = vC.a < .5 ? 1. : 0.;
  vec3 l = lamps(vP, N, normalize(vN), uL, 1., .35, V, s);
  vec3 c = alb * l + s * .3;
  c += alb * em * 2.2;
  c = mix(c, vec3(1.6, .08, .03), uHurt);
  o = vec4(haze(c, dist, 1.), 1.);
}`,V0="out vec2 v; void main() { v = uv; gl_Position = vec4(position.xy, 0., 1.); }",nu=`precision highp float; uniform sampler2D t; uniform vec2 px; in vec2 v; out vec4 o;
void main() { vec3 c = vec3(0.); float w = 0.; for (int i = -4; i <= 4; i++) { float k = exp(-float(i * i) * .12); vec3 q = texture(t, v + px * float(i)).rgb; c += max(q - vec3(FIRST > 0 ? .75 : 0.), vec3(0.)) * k; w += k; } o = vec4(min(c / w, vec3(6.)), 1.); }`,W0=`precision highp float;
uniform sampler2D t, tG; uniform vec2 res; uniform float uTime, uHit, uMad, uNight, uVhs, uGain, uSleep;
in vec2 v; out vec4 o;
float r1(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
const float BY[16] = float[16](0., 8., 2., 10., 12., 4., 14., 6., 3., 11., 1., 9., 15., 7., 13., 5.);
void main() {
  vec2 u = v;
  vec2 c = u - .5;
  u.x += sin(u.y * 9. + uTime * 2.) * .008 * uMad + sin(u.y * 31. - uTime * 5.) * .003 * uMad;
  u.y += cos(u.x * 7. + uTime * 1.6) * .007 * uMad;
  float band = step(.985, r1(vec2(floor(u.y * 90.), floor(uTime * 9.)))) * uVhs;
  u.x += band * (r1(vec2(floor(uTime * 20.), 3.)) - .5) * .03;
  float ca = (.0009 + .006 * uMad + .010 * uHit) * uVhs + dot(c, c) * .0035;
  vec3 q = vec3(texture(t, u + vec2(ca, 0.)).r, texture(t, u).g, texture(t, u - vec2(ca, 0.)).b);
  q += texture(tG, u).rgb * .55;
  q *= uGain;
  float vg = 1. - dot(c, c) * (1.05 + uNight * .5);
  q *= clamp(vg, 0., 1.);
  q = (q * (2.51 * q + .03)) / (q * (2.43 * q + .59) + .14);
  q = pow(clamp(q, 0., 1.), vec3(1. / 2.2));
  q = mix(vec3(dot(q, vec3(.3, .59, .11))), q, .86);
  float gr = dot(q, vec3(.3, .59, .11));
  q = mix(q, vec3(gr) * vec3(.9, .95, 1.05), uMad * .45);
  q.r += uHit * .35 * (1. - vg * .8);
  q.gb *= 1. - uHit * .35;
  ivec2 p = ivec2(gl_FragCoord.xy) % 4;
  float n = (r1(gl_FragCoord.xy + fract(uTime) * 61.) - .5) * (.022 + .05 * uMad);
  float b = (BY[p.y * 4 + p.x] + .5) / 16. - .5;
  q += n;
  q = floor(q * 30. + b * .9 + .5) / 30.;
  q *= 1. - uSleep;
  o = vec4(q, 1.);
}`,ra=class{constructor(t){this.r=new ia({canvas:t,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1}),this.r.autoClear=!0,this.r.outputColorSpace=Bn,this.r.info.autoReset=!1,this.scene=new Wn,this.cam=new Le(74,1,.05,120),this.cam.rotation.order="YXZ",this.cam.layers.enable(1),this.scene.add(this.cam),this.hand=new Wn,this.handCam=new Le(55,1,.01,10),this.fcam=new Le(80,1,.12,34),this.lines=300,this.shadows=!0,this.g={uCam:{value:new z},uFogC:{value:new z},uGridC:{value:new z(1,.85,.5)},uFP:{value:new z},uFD:{value:new z(0,0,-1)},uFC:{value:new z},uGrid:{value:1},uFogN:{value:10},uFogF:{value:46},uTime:{value:0},uAmb:{value:.012},uUnder:{value:0},uFM:{value:new be},tShadow:{value:null},uPL:{value:Array.from({length:4},()=>new ue)},uPC:{value:Array.from({length:4},()=>new z)},tA:{value:null},tB:{value:null}},this.shadow=new De(640,640,{depthBuffer:!0,minFilter:Ae,magFilter:Ae}),this.shadow.depthTexture=new Ri(640,640,wn),this.g.tShadow.value=this.shadow.depthTexture,this.depth=new Ue({glslVersion:Tn,vertexShader:"void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"precision mediump float; out vec4 o; void main() { o = vec4(1.); }",side:Ve}),this.mats={solid:this.mat(zl,Gl,{},{uHurt:{value:0},uFade:{value:0},uL:{value:new ue}}),clear:this.mat(zl,Gl,{transparent:!0,depthWrite:!1,side:Ve},{uHurt:{value:0},uFade:{value:0},uL:{value:new ue}})};let e=(n,i,s)=>{let o=new Wn,a=new Ue({glslVersion:Tn,vertexShader:V0,fragmentShader:n,uniforms:i,defines:s,depthTest:!1,depthWrite:!1}),c=new Jt(new Ci(2,2),a);return c.frustumCulled=!1,o.add(c),{s:o,m:a}};this.flat=new Ti,this.main=new De(16,16,{type:En,minFilter:Ae,magFilter:Ae}),this.ga=new De(16,16,{type:En,depthBuffer:!1}),this.gb=new De(16,16,{type:En,depthBuffer:!1}),this.out=new De(16,16,{minFilter:Ae,magFilter:Ae,depthBuffer:!1}),this.q1=e(nu,{t:{value:null},px:{value:new ie}},{FIRST:1}),this.q2=e(nu,{t:{value:null},px:{value:new ie}},{FIRST:0}),this.fx={uHit:{value:0},uMad:{value:0},uNight:{value:0},uVhs:{value:1},uGain:{value:1.15},uSleep:{value:0},uTime:this.g.uTime,res:{value:new ie},t:{value:this.main.texture},tG:{value:this.gb.texture}},this.q3=e(W0,this.fx,{}),this.size()}mat(t,e,n,i,s={}){return new Ue({glslVersion:Tn,vertexShader:t,fragmentShader:e,uniforms:{...this.g,...i},defines:s,...n})}objMat(t={}){return this.mat(zl,Gl,{},{uL:{value:new ue},uHurt:{value:0},uFade:{value:0}},{OBJ:1,...t})}entMat(){return this.mat(G0,H0,{vertexColors:!1},{uL:{value:new ue},uHurt:{value:0},uFade:{value:0}})}async load(t){let e=new Image;e.src=t,await e.decode();let n=document.createElement("canvas"),i=64,s=Qh;n.width=i*3,n.height=i*s;let o=n.getContext("2d",{willReadFrequently:!0});o.drawImage(e,0,0);let a=o.getImageData(0,0,i*3,i*s).data,c=new Uint8Array(i*i*s*4),l=new Uint8Array(i*i*s*4);for(let h=0;h<i*s;h++)for(let u=0;u<i;u++){let f=(h*i+u)*4,p=(h*i*3+u)*4,m=p+i*4,y=p+i*8;c[f]=a[p],c[f+1]=a[p+1],c[f+2]=a[p+2],c[f+3]=a[y],l[f]=a[m],l[f+1]=a[m+1],l[f+2]=a[m+2],l[f+3]=a[y+1]}for(let[h,u]of[["tA",c],["tB",l]]){let f=new Ei(u,i,i,s);f.format=$e,f.wrapS=f.wrapT=is,f.magFilter=Ae,f.minFilter=Di,f.generateMipmaps=!0,f.anisotropy=4,f.needsUpdate=!0,this.g[h].value=f}}size(t=innerWidth,e=innerHeight){let n=Math.min(this.lines,e),i=Math.max(160,Math.round(n*t/e));this.r.setSize(i,n,!1),this.w=i,this.h=n,this.main.setSize(i,n);let s=Math.ceil(i/4),o=Math.ceil(n/4);this.ga.setSize(s,o),this.gb.setSize(s,o),this.q1.m.uniforms.px.value.set(1/s,0),this.q2.m.uniforms.px.value.set(0,1/o),this.cam.aspect=this.handCam.aspect=i/n,this.baseFov=i<n?88:74,this.cam.fov=this.baseFov,this.cam.updateProjectionMatrix(),this.handCam.updateProjectionMatrix()}draw(t=null){let{r:e,scene:n,cam:i,g:s,fcam:o}=this;e.info.reset(),i.updateMatrixWorld(),s.uCam.value.setFromMatrixPosition(i.matrixWorld),s.uFC.value.x>0&&(o.position.copy(s.uFP.value),o.up.set(0,1,0),o.lookAt(s.uFP.value.x+s.uFD.value.x,s.uFP.value.y+s.uFD.value.y,s.uFP.value.z+s.uFD.value.z),o.updateMatrixWorld(),s.uFM.value.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),(this.shadows||!this.once)&&(this.once=1,n.overrideMaterial=this.depth,e.setRenderTarget(this.shadow),e.clear(),e.render(n,o),n.overrideMaterial=null)),e.setClearColor(new te(s.uFogC.value.x*s.uGrid.value,s.uFogC.value.y*s.uGrid.value,s.uFogC.value.z*s.uGrid.value),1),e.setRenderTarget(this.main),e.clear(),e.render(n,i),this.hand.visible&&(e.autoClear=!1,e.clearDepth(),e.render(this.hand,this.handCam),e.autoClear=!0),this.q1.m.uniforms.t.value=this.main.texture,e.setRenderTarget(this.ga),e.render(this.q1.s,this.flat),this.q2.m.uniforms.t.value=this.ga.texture,e.setRenderTarget(this.gb),e.render(this.q2.s,this.flat),e.setRenderTarget(t),e.render(this.q3.s,this.flat),e.setRenderTarget(null)}snap(t,e){this.draw();let n=document.createElement("canvas");n.width=t,n.height=e;let i=this.r.domElement,s=Math.max(t/i.width,e/i.height);return n.getContext("2d").drawImage(i,(t-i.width*s)/2,(e-i.height*s)/2,i.width*s,i.height*s),n.toDataURL("image/jpeg",.72)}};var oa=class{constructor(){this.on=!0;try{this.on=localStorage.getItem("pereplan-mute")!=="1"}catch{}this.last={},this.ear={x:0,y:0,z:0,yaw:0},this.muf=1}wake(){if(this.ac){this.ac.resume?.();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ac=new t;this.master=e.createGain(),this.master.gain.value=this.on?.55:0;let n=e.createDynamicsCompressor();n.threshold.value=-10,n.ratio.value=9,n.attack.value=.002,this.master.connect(n).connect(e.destination),this.lp=e.createBiquadFilter(),this.lp.type="lowpass",this.lp.frequency.value=18e3,this.lp.connect(this.master),this.bus=e.createGain(),this.bus.connect(this.lp);let i=e.sampleRate*1.6,s=e.createBuffer(2,i,e.sampleRate);for(let l=0;l<2;l++){let h=s.getChannelData(l);for(let u=0;u<i;u++)h[u]=(Math.random()*2-1)*Math.pow(1-u/i,3.2)}this.rev=e.createConvolver(),this.rev.buffer=s,this.wet=e.createGain(),this.wet.gain.value=.22,this.bus.connect(this.rev).connect(this.wet).connect(this.lp),this.buf=e.createBuffer(1,e.sampleRate*2,e.sampleRate);let o=this.buf.getChannelData(0);for(let l=0;l<o.length;l++)o[l]=Math.random()*2-1;let a=(l,h,u,f,p)=>{let m=e.createGain(),y=e.createBiquadFilter();return m.gain.value=0,y.type=u,y.frequency.value=f,y.Q.value=p,h.forEach(g=>{let d=e.createOscillator();d.type=l,d.frequency.value=g,d.connect(y),d.start()}),y.connect(m).connect(this.lp),{g:m,k:y}};this.hum=a("sawtooth",[100,200.6],"bandpass",420,3),this.dark=a("sawtooth",[41,43.4,61.7],"lowpass",170,1),this.low=a("triangle",[55,82.4,110.3],"lowpass",260,1);let c=e.createBufferSource();c.buffer=this.buf,c.loop=!0,this.air={g:e.createGain(),k:e.createBiquadFilter()},this.air.k.type="bandpass",this.air.k.frequency.value=500,this.air.k.Q.value=.4,this.air.g.gain.value=0,c.connect(this.air.k).connect(this.air.g).connect(this.lp),c.start()}hush(t){this.ac&&(t?this.ac.suspend():this.ac.resume())?.catch?.(()=>{})}toggle(){this.on=!this.on;try{localStorage.setItem("pereplan-mute",this.on?"":"1")}catch{}return this.on&&this.wake(),this.master&&this.master.gain.setTargetAtTime(this.on?.55:0,this.ac.currentTime,.05),this.on}set(t,e,n=.4){let i=this[t];i&&Math.abs((this.last[t]??-1)-e)>.001&&(this.last[t]=e,i.g.gain.setTargetAtTime(e,this.ac.currentTime,n))}under(t){this.ac&&this.last.under!==t&&(this.last.under=t,this.lp.frequency.setTargetAtTime(t?480:18e3,this.ac.currentTime,.08))}out(t){if(!t||!this.ac.createStereoPanner)return this.bus;let e=this.ac.createStereoPanner();return e.pan.value=Math.max(-1,Math.min(1,t)),e.connect(this.bus),e}tone(t,e,n,i="square",s=.1,o=0,a=0){if(!this.ac||!this.on||s<.002)return;let c=this.ac,l=c.createOscillator(),h=c.createGain(),u=c.currentTime+e;l.type=i,l.frequency.setValueAtTime(t,u),a&&l.frequency.exponentialRampToValueAtTime(a,u+n),h.gain.setValueAtTime(s,u),h.gain.exponentialRampToValueAtTime(8e-4,u+n),l.connect(h).connect(this.out(o)),l.start(u),l.stop(u+n)}noise(t,e,n,i,s=i,o=0,a=.004,c=.9){if(!this.ac||!this.on||n<.002)return;let l=this.ac,h=l.createBufferSource(),u=l.createBiquadFilter(),f=l.createGain(),p=l.currentTime+t;h.buffer=this.buf,h.loop=!0,u.type="bandpass",u.Q.value=c,u.frequency.setValueAtTime(i,p),u.frequency.exponentialRampToValueAtTime(s,p+e),f.gain.setValueAtTime(1e-4,p),f.gain.exponentialRampToValueAtTime(n,p+a),f.gain.exponentialRampToValueAtTime(1e-4,p+e),h.connect(u).connect(f).connect(this.out(o)),h.start(p,Math.random()),h.stop(p+e)}at(t,e,n=1,i){let s=Math.hypot(e.x-this.ear.x,(e.y-this.ear.y)*1.5,e.z-this.ear.z);if(s>34)return;let o=Math.atan2(e.x-this.ear.x,e.z-this.ear.z)-this.ear.yaw,a=n/(1+s*.28+s*s*.012);this.play(t,a,-Math.sin(o)*Math.min(1,s/2)*.85,i)}play(t,e=1,n=0,i){if(!this.ac||!this.on)return;let s=this.tone.bind(this),o=this.noise.bind(this),a=Math.random;({step:()=>{let l={soft:[420,200,.05],hard:[1500,700,.06],wood:[700,300,.08],metal:[2200,1200,.06]}[i]||[420,200,.05];s(66+a()*16,0,.08,"triangle",.13*e),o(0,.06,l[2]*e,l[0],l[1]),i==="metal"&&s(520+a()*90,0,.07,"triangle",.02*e)},foot:()=>{if(i==="stool")for(let l=0;l<2;l++)s(900+a()*500,l*.06,.03,"square",.09*e,n,300),o(l*.06,.03,.25*e,2400,1500,n);else if(i==="dust")s(700+a()*300,0,.03,"sine",.05*e,n,500);else{let l=i==="boss"?1.9:i==="listener"?1.3:1;s((62+a()*8)/Math.sqrt(l),0,.3,"sine",e*1.3*l,n,27),s(118,0,.07,"triangle",e*.6,n,45),o(.01,.16,e*.7,240,90,n),i==="boss"&&o(.02,.25,e*.25,5200,3600,n,.01,6)}},dig:()=>{let l={soft:[700,300],hard:[1900,800],wood:[900,350],metal:[2600,1500]}[i]||[800,300];s(130+a()*40,0,.07,"triangle",.22*e,n,60),o(0,.07,.32*e,l[0]*(.85+a()*.3),l[1],n),i==="metal"&&s(780+a()*200,0,.16,"triangle",.06*e,n)},crush:()=>{let l={soft:900,hard:1500,wood:1100,metal:2100}[i]||900;o(0,.22,.55*e,l,180,n),s(110,0,.2,"triangle",.35*e,n,38);for(let h=0;h<4;h++)o(.06+h*.05*a(),.04,.16*e,1800+a()*1800,900,n)},place:()=>{s(170,0,.08,"triangle",.3*e,n,80),o(0,.05,.22*e,i==="metal"?2400:1e3,400,n)},pick:()=>{s(520,0,.06,"triangle",.09*e),s(780,.05,.08,"triangle",.08*e)},craft:()=>{[392,523,659].forEach((l,h)=>s(l,h*.06,.14,"triangle",.12)),o(0,.1,.2,1500,500)},ui:()=>s(420,0,.04,"triangle",.09),no:()=>{s(170,0,.1,"square",.05),s(130,.09,.14,"square",.05)},click:()=>{o(0,.03,.3,3400,2e3),s(1400,0,.02,"square",.05)},swing:()=>o(0,.16,.16,500,1500,0,.05),hit:()=>{s(140,0,.16,"square",.3*e,n,50),o(0,.12,.6*e,900,200,n)},hurt:()=>{o(0,.12,.5,1300,300),s(190,0,.2,"sawtooth",.16,0,70)},bite:()=>{o(0,.22,.5*e,700,1900,n,.05),s(i==="boss"?60:160,.1,.3,"sawtooth",.22*e,n,50)},spot:()=>{if(i==="stool"){for(let l=0;l<5;l++)o(l*.045,.03,.5*e,2600,1300,n);s(300,0,.3,"sawtooth",.1*e,n,700)}else i==="boss"?([55,58,82].forEach(l=>s(l,0,2.2,"sawtooth",.28*e,n,l*.7)),o(0,1.6,.3*e,6e3,5e3,n,.3,5)):i==="swimmer"?([523,554,659].forEach((l,h)=>s(l,h*.11,.9,"sine",.12*e,n,l*.92)),o(0,.9,.2*e,900,2600,n,.3)):i==="listener"?([146,155,220].forEach(l=>s(l,0,1.3,"sawtooth",.16*e,n,l*1.4)),o(0,1,.2*e,500,1500,n,.3,3)):([98,104,147,155].forEach(l=>s(l,0,1.5,"sawtooth",.16*e,n,l*.7)),o(0,1.1,.3*e,300,2400,n,.7))},lose:()=>{for(let l=0;l<6;l++)o(l*.13+a()*.05,.11,.2*e,1800+a()*2600,1200+a()*1800,n,.03,4)},death:()=>{o(0,.7,.5*e,1700,160,n),s(i==="stool"?420:220,0,.8,"sawtooth",.18*e,n,45)},peel:()=>o(0,.3,.5*e,3200,1500,n,.08,2),zap:()=>{for(let l=0;l<4;l++)o(l*.05,.04,.5*e,4200,2400,n,.002,2),s(100,l*.05,.04,"square",.15*e,n)},squeak:()=>{s(1500,0,.09,"sine",.16*e,n,2300),s(2100,.1,.1,"sine",.14*e,n,1600)},alarm:()=>{for(let l=0;l<4;l++)s(2300,l*.11,.07,"sine",.22*e,n,2900)},staple:()=>{o(0,.05,.6*e,2600,900,n),s(420,0,.05,"square",.2*e,n,120)},empty:()=>s(900,0,.03,"square",.06),door:()=>{s(150,0,.5,"sawtooth",.05*e,n,230),o(.32,.08,.4*e,500,200,n)},bash:()=>{s(80,0,.3,"sine",.8*e,n,30),o(0,.16,.7*e,700,150,n),s(210,0,.08,"square",.16*e,n,80)},eat:()=>{for(let l=0;l<3;l++)o(l*.13,.07,.3,1400,600);s(330,.4,.2,"triangle",.08,0,440)},token:()=>{s(1320,0,.12,"triangle",.13),s(1760,.07,.3,"triangle",.12)},vend:()=>{s(100,0,.5,"sawtooth",.08,0,130),o(.45,.16,.6,500,160),s(90,.45,.2,"triangle",.4,0,45)},photo:()=>{o(0,.04,.5,4e3,2500),o(.09,.07,.4,2600,1200),s(1900,.2,.5,"sine",.03,0,3800)},splash:()=>{o(0,.5,.5*e,900,2600,n,.01),o(.1,.7,.25*e,2200,500,n,.05)},bub:()=>s(260+a()*200,0,.12,"sine",.1,0,640),siren:()=>{for(let l=0;l<3;l++)s(392,l*1.1,.55,"sawtooth",.07*e,0,523),s(523,l*1.1+.55,.5,"sawtooth",.07*e,0,392)},off:()=>{s(120,0,.5,"square",.12,0,32),o(0,.08,.5,1800),s(60,.1,2.2,"sine",.5,0,26)},lamps:()=>{for(let l=0;l<5;l++)o(l*.16+a()*.08,.03,.3,5e3,3e3),s(100,l*.16,.1,"square",.05)},gong:()=>[131,196,262,330].forEach((l,h)=>s(l,h*.05,1.8,"triangle",.16)),good:()=>[392,494,587,784].forEach((l,h)=>s(l,h*.1,.35,"triangle",.14)),sting:()=>{[880,932,1244].forEach(l=>s(l,0,.6,"sawtooth",.1,0,l*.9)),o(0,.4,.22,3200,900)},thud:()=>{s(70,0,.4,"sine",.7*e,n,28),o(0,.2,.5*e,500,120,n)},knock:()=>{for(let l=0;l<3;l++)s(140,l*.42,.16,"square",.3*e,n,50),o(l*.42,.12,.5*e,900,200,n)},whisper:()=>{for(let l=0;l<7;l++)o(l*.13+a()*.05,.11,.12*e,1800+a()*2600,1200+a()*1800,n,.03,4)},heart:()=>{s(52,0,.14,"sine",.5*e,0,36),s(47,.17,.16,"sine",.4*e,0,32)},motor:()=>{s(74+a()*6,0,.16,"sawtooth",.13*e,n,62),o(0,.1,.12*e,300,160,n)},drill:()=>{s(210,0,.12,"sawtooth",.12*e,n,190),o(0,.12,.2*e,2200,1800,n,.01,3)},radio:()=>{let l=[523,494,440,392,440,494,523,392,349,392,440,330],h=Math.floor(performance.now()/330)%l.length;s(l[h],0,.3,"triangle",.2*e,n),s(l[h]/2,0,.3,"square",.04*e,n),o(0,.3,.04*e,3e3,2600,n)},lift:()=>{s(48,0,1.4,"sawtooth",.16*e,n,66),o(0,1.3,.1*e,260,380,n,.3)},ding:()=>{s(1046,0,1.2,"sine",.2*e,n),s(784,.3,1.5,"sine",.2*e,n)},portal:()=>{s(300,0,.5,"sine",.2,0,1200),s(450,.05,.5,"sine",.12,0,1700),o(0,.5,.15,600,3800,0,.2)},win:()=>[523,659,784,1047,784,1047,1319].forEach((l,h)=>s(l,h*.16,.7,"triangle",.16)),beep:()=>s(1240,0,.08,"square",.06*e,n),scream:()=>{[610,653,927,1310].forEach((l,h)=>s(l,0,.9,"sawtooth",.13,h%2?.4:-.4,l*.55)),o(0,.9,.6,2600,900,0,.003,.5),s(82,0,1,"sawtooth",.3,0,36)},cast:()=>{o(0,.3,.15,1200,3e3,0,.05)},page:()=>o(0,.16,.16,2600,4200,0,.04,1)})[t]?.()}};var at=16,St=4,fi=(r,t,e,n=0)=>{let i=Math.imul(r|0,374761393)^Math.imul(t|0,668265263)^Math.imul(e|0,2147483647)^Math.imul(n|0,1274126177)|0;return i=Math.imul(i^i>>>13,1274126177),i=Math.imul(i^i>>>16,2246822519),(i^i>>>15)>>>0},vs=(r,t,e,n)=>fi(r,t,e,n)/4294967296,aa=r=>()=>{r=r+1831565813|0;let t=Math.imul(r^r>>>15,1|r);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Be=[{name:"\u041E\u0431\u043E\u0438",sub:"\u044D\u0442\u0430\u0436 0",H:12,hy:8,wall:"wall",floor:"carpet",ceil:"ceil",fill:"conc",grid:[1,.86,.5],fog:[.2,.16,.06],step:4,lit:.8,view:46},{name:"\u041A\u043E\u0442\u0435\u043B\u044C\u043D\u0430\u044F",sub:"\u044D\u0442\u0430\u0436 \u22121",H:12,hy:8,wall:"brick",floor:"cfloor",ceil:"conc",fill:"conc",grid:[1,.62,.32],fog:[.1,.07,.045],step:5,lit:.5,view:40},{name:"\u0411\u0430\u0441\u0441\u0435\u0439\u043D\u044B",sub:"\u044D\u0442\u0430\u0436 \u22122",H:14,hy:11,wall:"tile",floor:"tilef",ceil:"white",fill:"tileb",grid:[.8,1,.95],fog:[.26,.36,.34],step:5,lit:.92,view:50},{name:"\u041A\u043E\u043D\u0442\u043E\u0440\u0430",sub:"\u044D\u0442\u0430\u0436 \u22123",H:12,hy:8,wall:"green",floor:"lino",ceil:"white",fill:"brickr",grid:[.86,1,.78],fog:[.11,.14,.1],step:5,lit:.62,view:44},{name:"\u0428\u0430\u0445\u0442\u0430",sub:"\u0432\u044B\u0445\u043E\u0434",H:76,hy:74,wall:"conc",floor:"plate",ceil:"conc",fill:"conc",grid:[.8,.9,1],fog:[.02,.025,.035],step:4,lit:0,view:80},{name:"\u041F\u043E\u0434\u044A\u0435\u0437\u0434",sub:"\u0441\u043D\u0430\u0440\u0443\u0436\u0438",H:14,hy:11,wall:"green",floor:"cfloor",ceil:"white",fill:"conc",grid:[1,.9,.7],fog:[.5,.55,.6],step:4,lit:1,view:90}],xs=6,X0=(r,t,e,n)=>{let i=aa(fi(e,r,n,t^77)),s=new Set(e===0&&n===0?["0,0","1,0","0,1","1,1"]:[]),o={},a=(c,l,h=()=>!0)=>{o[c]=[];for(let u=0,f=0;u<l&&f<400;f++){let p=Math.floor(i()*xs),m=Math.floor(i()*xs);s.has(p+","+m)||f<300&&!h(p,m)||(s.add(p+","+m),o[c].push([e*xs+p,n*xs+m]),u++)}};return a("lift",1,(c,l)=>e||n?!0:c+l>=4&&c+l<=5),a("plan",1,(c,l)=>e||n?!0:c+l>=2&&c+l<=3),a("vend",2),a("vault",3),a("nest",2,(c,l)=>e||n||c+l>3),a("cozy",1),r===1&&a("boiler",3),r===2&&a("deep",2),r===3&&(a("hall",1),a("office",1),a("registry",1)),r!==3&&a("hall",r===0?1:0),o},Hl=new Map,su=(r,t,e,n)=>{let i=r+":"+t+":"+e+":"+n;return Hl.has(i)||Hl.set(i,X0(r,t,e,n)),Hl.get(i)},$n=(r,t,e,n)=>{if(r===4)return null;let i=su(r,t,Math.floor(e/xs),Math.floor(n/xs));for(let s in i)if(i[s].some(([o,a])=>o===e&&a===n))return s;return e===0&&n===0?"start":null};var Bi=(r,t,e)=>su(r,t,0,0)[e]||[],ru=(r,t,e,n)=>{let i=Be[r],s=i.H,o=i.hy,a=St,c=new Uint8Array(at*at*s),l=new Uint8Array(at*at*s),h=[],u=(O,W,U)=>(W*at+U)*at+O,f=(O,W,U)=>c[u(O,W,U)],p=(O,W,U,k,Z=0)=>{if(O<0||U<0||O>=at||U>=at||W<0||W>=s)return;let Q=u(O,W,U);c[Q]=k,l[Q]=Z},m=aa(fi(e,r+11,n,t)),y=(O,W)=>O+Math.floor(m()*(W-O+1)),g=O=>O[Math.floor(m()*O.length)];if(r===4)return Y0(c,l,p,f,m,e,n,s,t);if(r===5)return q0(c,l,p,e,n,s);let d=$n(r,t,e,n),_=fi(Math.floor(e/2),r,Math.floor(n/2),t^5)%100,v=A[i.wall];r===0&&_<9&&!d&&(v=A.wallr),r===1&&_%3===0&&(v=A.conc),r===1&&_%7===3&&(v=A.brickr),r===2&&_%4===1&&(v=A.tileb);let x=A[i.floor],R=A[i.ceil],S=A[i.fill];for(let O=0;O<at;O++)for(let W=0;W<at;W++){p(W,0,O,A.base);for(let U=1;U<a;U++)p(W,U,O,S);p(W,a,O,x),p(W,o,O,R),p(W,s-1,O,A.base)}let T=(O,W,U=o-1)=>{for(let k=a+1;k<=U;k++)p(O,k,W,v)},P=(O,W,U=o-1)=>{for(let k=a+1;k<=U;k++)p(O,k,W,0)},b=r===2,w=(O,W,U)=>{let k=aa(fi(O,U,W,t^r*991+13)),Z=$n(r,t,O,W),Q=U?$n(r,t,O,W-1):$n(r,t,O-1,W),X=new Uint8Array(at).fill(1);if(Z==="start"||Q==="start"){for(let At=4;At<13;At++)X[At]=0;return X}if(k()<(b?.5:r===1?.16:.24)){for(let At=1;At<at;At++)X[At]=At%5===0&&k()<.4?1:0;return X}let ct=k()<.45?2:1;for(let At=0;At<ct;At++){let I=b?4+Math.floor(k()*4):2+Math.floor(k()*2),kt=1+Math.floor(k()*(at-1-I));for(let Ot=kt;Ot<kt+I;Ot++)X[Ot]=0}return X},L=w(e,n,0),D=w(e,n,1),V=b||r===1;for(let O=0;O<at;O++){if(L[O])T(0,O);else if(V)for(let W=a+4;W<o;W++)p(0,W,O,v);if(D[O])T(O,0);else if(V)for(let W=a+4;W<o;W++)p(O,W,0,v)}T(0,0);let $=[],J=(O,W,U,k,Z)=>{let Q=U-O+1,X=k-W+1;if(Z>3||Q<7&&X<7||Z>1&&m()<.22)return;let ct=Q>X?!0:Q<X?!1:m()<.5,At=ct?Q:X;if(At<7)return;let I=(ct?O:W)+y(3,At-4),kt=ct?W:O,Ot=ct?k:U,zt=m()<.3?1:2,Ct=y(kt,Ot-zt+1),pe=m()<.12;for(let Et=kt;Et<=Ot;Et++){let qt=Et>=Ct&&Et<Ct+zt,[ve,fe]=ct?[I,Et]:[Et,I];if(!qt)T(ve,fe,pe?a+2:o-1);else if($.push([ve,fe]),zt===1){for(let C=a+3;C<o;C++)p(ve,C,fe,v);m()<(r===3?.8:.45)&&(p(ve,a+1,fe,A.door,ct?1:0),p(ve,a+2,fe,A.part,0))}}ct?(J(O,W,I-1,k,Z+1),J(I+1,W,U,k,Z+1)):(J(O,W,U,I-1,Z+1),J(O,I+1,U,k,Z+1))},K=()=>{let O=new Set(["0,0"]),W=[[0,0]],U=new Set;for(;W.length;){let[k,Z]=W[W.length-1],Q=[[1,0],[-1,0],[0,1],[0,-1]].filter(([At,I])=>k+At>=0&&Z+I>=0&&k+At<5&&Z+I<5&&!O.has(k+At+","+(Z+I)));if(!Q.length){W.pop();continue}let[X,ct]=g(Q);U.add([Math.min(k,k+X),Math.min(Z,Z+ct),X?0:1].join()),O.add(k+X+","+(Z+ct)),W.push([k+X,Z+ct])}for(let k=0;k<5;k++)for(let Z=0;Z<5;Z++){let Q=1+k*3,X=1+Z*3;if(k<4&&!U.has([k,Z,0].join())&&m()>.25)for(let ct=0;ct<3;ct++)T(Q+2,X+ct);if(Z<4&&!U.has([k,Z,1].join())&&m()>.25)for(let ct=0;ct<3;ct++)T(Q+ct,X+2)}},nt=(O,W,U,k,Z=a-1,Q=0)=>{for(let X=W;X<=k;X++)for(let ct=O;ct<=U;ct++)if(!f(ct,a+1,X))for(let At=a;At>a-Z;At--)p(ct,At,X,Q&&At<a?A.water:Q?A.water:0)},H=(O,W,U,k,Z=v,Q=o-1)=>{for(let X=W;X<=k;X++)for(let ct=O;ct<=U;ct++)for(let At=a+1;At<=Q;At++)p(ct,At,X,ct===O||ct===U||X===W||X===k?Z:0)},rt={n:0,e:1,s:2,w:3},j=(O,W,U,k=0,Z=a+1)=>f(O,Z,W)||!f(O,Z-1,W)?!1:(p(O,Z,W,U,k),(U===A.locker||U===A.shelf||U===A.vend||U===A.cooler||U===A.term||U===A.door)&&p(O,Z+1,W,A.part,0),!0),ut=!0,wt=O=>{for(let W=a+1;W<o;W++)for(let U=6;U<=10;U++)for(let k=6;k<=10;k++)p(k,W,U,k===6||k===10||U===6||U===10?U===10&&k>6&&k<10&&W<a+4?O?0:A.liftdoor:A.liftframe:0);for(let W=6;W<=10;W++)for(let U=6;U<=10;U++)p(U,a,W,A.liftframe),p(U,o,W,U===8&&W===8?A.gridlamp:A.liftframe);p(10,a+2,10,A.liftbtn,O?4:0)};if(d==="start")ut=!1,r===0?(H(5,5,11,11),nt(2,2,14,4),nt(2,12,14,14),nt(2,5,4,11),nt(12,5,14,11),p(7,a+2,5,v,6),p(9,a+2,11,v,3),p(5,a+2,8,v,1),j(6,6,A.table,2),j(7,7,A.chair,0),h.push(["crowbar",1,8.5,a+1.3,8.5]),j(3,3,A.box,0,2),j(13,13,A.box,0,2)):(wt(!0),j(4,5,A.box,3),j(12,9,A.locker,1));else if(d==="lift"){ut=!1,wt(!1);for(let[O,W]of[[3,3],[12,3],[3,13],[12,13]])T(O,W);j(12,8,A.box,3),r<3&&p(3,a+2,13,v===A.wall?v:f(3,a+2,13),v===A.wall?8:0)}else if(d==="vault"){ut=!1;let O=y(3,5),W=y(3,5),U=O+y(5,7),k=W+y(5,7);H(O,W,U,k),j(O+1,W+1,A.locker,2),j(O+2,W+1,A.locker,2),j(U-1,W+1,A.shelf,2),j(U-1,k-1,A.box,0),j(O+1,k-1,A.table,0),j(O+2,k-2,A.note,0),m()<.5&&j(O+1,k-2,A.lantern,0)}else if(d==="vend"){ut=!1;for(let O=0;O<3;O++)T(6+O,6);j(7,7,A.vend,2),j(6,7,A.cooler,2),j(8,7,A.box,2),j(10,10,A.chair,0)}else if(d==="plan"){ut=!1,T(8,7),T(8,8),T(7,7),T(7,8);for(let[O,W]of[[8,7],[8,8],[7,7],[7,8]])p(O,a+2,W,v===A.wall?v:A.wall,101);j(5,12,A.box,0),j(12,4,A.table,0)}else if(d==="nest"){ut=!1,J(1,1,15,15,2),j(8,8,A.nest,0)||(P(8,8),j(8,8,A.nest,0));for(let O=0;O<26;O++){let W=y(3,13),U=y(3,13);f(W,a,U)===x&&Math.hypot(W-8,U-8)<5&&p(W,a,U,A.soil)}j(6,8,A.box,1),j(10,9,A.box,3)}else if(d==="cozy"){ut=!1,H(4,4,11,11),P(7,11);for(let O=a+3;O<o;O++)p(7,O,11,v);j(7,11,A.door,0),j(5,5,A.seat,2),j(6,5,A.table,2),j(10,5,A.shelf,2),j(10,10,A.bed,0),j(5,10,A.bench,0),j(6,10,A.note,0),p(6,a+2,5,A.lantern,0)}else if(d==="boiler"){ut=!1;for(let O=5;O<=10;O++)for(let W=5;W<=10;W++){let U=W===5||W===10||O===5||O===10;for(let k=a+1;k<o;k++)p(W,k,O,U?A.corr:A.orecoal)}j(8,11,A.valve,2),p(6,a+1,11,A.gen,2);for(let O=1;O<5;O++)p(O,a+3,7,A.pipe,1);for(let O=11;O<15;O++)p(O,a+3,8,A.pipe,1);j(12,12,A.box,0),j(3,12,A.locker,3)}else if(d==="deep"){ut=!1,nt(2,2,13,13,a-1,1),j(1,8,A.box,1);for(let[O,W]of[[7,7],[8,8],[7,8],[8,7]])for(let U=1;U<=a;U++)p(O,U,W,0);for(let[O,W]of[[7,7],[8,8],[7,8],[8,7]])for(let U=1;U<=a;U++)p(O,U,W,A.water);p(7,1,7,A.locker,0),p(7,2,7,A.part,0)}else if(d==="hall")ut=!1,H(2,3,13,12),P(2,7),P(2,8),j(12,7,A.term,1),j(12,5,A.locker,1),j(12,10,A.shelf,1);else if(d==="office"||d==="registry"){ut=!1,H(3,3,12,12),P(8,12);for(let O=a+3;O<o;O++)p(8,O,12,v);j(8,12,A.door,0);for(let O=4;O<12;O+=2)for(let W=a+1;W<a+4;W++)p(O,W,6,A.files),d==="registry"&&p(O,W,9,A.files);j(7,4,A.term,2),j(10,4,A.table,2),j(4,4,A.locker,2)}if(ut){let O=m();if(r===0)if(O<.42)J(1,1,15,15,0);else if(O<.58)K();else if(O<.74)for(let Z=3;Z<15;Z+=5)for(let Q=3;Q<15;Q+=5)m()<.85&&(T(Q,Z),m()<.5&&(T(Q+1,Z),T(Q,Z+1),T(Q+1,Z+1)));else if(O<.83){let Z=y(3,5),Q=y(3,5);nt(Z,Q,Z+y(3,6),Q+y(3,6)),m()<.6&&j(Z+1,Q+1,A.box,0,2)}else{let Z=y(2,4);for(let Q=0;Q<Z;Q++){let X=y(2,13),ct=y(2,13),At=y(3,7),I=m()<.5;for(let kt=0;kt<At;kt++)(I?ct+kt<15:X+kt<15)&&T(I?X:X+kt,I?ct+kt:ct)}}else if(r===1){if(O<.45)K();else if(O<.75)J(1,1,15,15,0);else if(O<.88){let Q=y(2,5),X=y(2,5);nt(Q,X,Q+y(4,8),X+y(2,4))}else for(let Q=4;Q<15;Q+=4)for(let X=4;X<15;X+=4)T(X,Q);let Z=a+3;if(m()<.7){let Q=y(2,13);for(let X=0;X<at;X++)f(X,Z,Q)||p(X,Z,Q,A.pipe,1)}if(m()<.5){let Q=y(2,13);for(let X=0;X<at;X++)f(Q,Z,X)||p(Q,Z,X,A.pipe,0)}for(let Q=0;Q<at;Q++)for(let X=0;X<at;X++)for(let ct=a+1;ct<o;ct++)if(f(X,ct,Q)===v){let At=vs(e*5+(X>>1),ct>>1,n*5+(Q>>1),t^31^X+Q*7>>2);At<.07?p(X,ct,Q,A.orecoal):At<.125&&p(X,ct,Q,A.oremetal)}for(let Q=0;Q<3;Q++)m()<.4&&j(y(1,14),y(1,14),A.shroom)}else if(r===2)if(O<.55){let Z=y(2,4),Q=y(2,4),X=y(9,13),ct=y(9,13);if(nt(Z,Q,X,ct,y(1,3),1),m()<.4){let At=Z+X>>1;for(let I=Q;I<=ct;I++)for(let kt=1;kt<=a;kt++)p(At,kt,I,A.mosaic)}}else if(O<.8)for(let Z=3;Z<15;Z+=5)for(let Q=3;Q<15;Q+=5)for(let X=a+1;X<o;X++)p(Q,X,Z,A.mosaic);else J(1,1,15,15,1),m()<.5&&nt(6,6,9,9,1,1);else if(O<.7)J(1,1,15,15,0);else for(let Z=3;Z<14;Z+=3)for(let Q=2;Q<14;Q++)if(Q!==7&&Q!==8&&!f(Q,a+1,Z))for(let X=a+1;X<a+4;X++)p(Q,X,Z,A.files);let W=[[["table",3],["chair",4],["box",5],["locker",2],["shelf",2],["cooler",1]],[["box",4],["locker",4],["shelf",4]],[["box",2],["locker",3],["chair",2]],[["table",5],["chair",5],["box",3],["shelf",2],["locker",1],["cooler",1]]][r],U=W.reduce((Z,Q)=>Z+Q[1],0),k=y(2,r===2?3:6);for(let Z=0;Z<60&&k>0;Z++){let Q=y(1,14),X=y(1,14);if(f(Q,a+1,X)||!f(Q,a,X)||f(Q,a,X)===A.water)continue;let ct=[[0,-1,0],[-1,0,1],[0,1,2],[1,0,3]].filter(([kt,Ot])=>f(Q+kt,a+2,X+Ot)===v&&f(Q+kt,a+1,X+Ot)===v);if(!ct.length||$.some(([kt,Ot])=>Math.abs(kt-Q)+Math.abs(Ot-X)<2))continue;let At=m()*U,I="box";for(let kt of W)if(At-=kt[1],At<=0){I=kt[0];break}j(Q,X,A[I],[2,3,0,1][ct[0][2]])&&k--}if(r===0){for(let Z=0;Z<2;Z++)if(m()<.35){let Q=y(1,14),X=y(1,14);f(Q,a+2,X)===v&&f(Q,a+1,X)===v&&p(Q,a+2,X,v,1+y(0,7))}}}let Kt=_>=88?.06:_>=70?.4:i.lit;for(let O=0;O<at;O++)for(let W=0;W<at;W++){let U=e*at+W,k=n*at+O,Z=i.step,Q=(U%Z+Z)%Z,X=(k%Z+Z)%Z;if(Q===2&&X===2&&f(W,o,O)===R&&!f(W,o-1,O)){let ct=d==="start"||d==="plan"||vs(U,1,k,t^3)<(d==="vault"?.2:Kt);if(p(W,o,O,ct?A.gridlamp:A.deadlamp),r===2&&ct)for(let[At,I]of[[1,0],[0,1],[1,1]])f(W+At,o,O+I)===R&&W+At<at&&O+I<at&&p(W+At,o,O+I,A.gridlamp)}}if(s-1-o>2){for(let O=y(0,3);O>0;O--){let W=y(1,14);for(let U=0;U<at;U++)m()<.92&&p(U,o+1,W,A.pipe,1)}m()<.16&&p(y(2,13),o+1,y(2,13),A.box,y(0,3)),m()<.08&&p(y(2,13),o+1,y(2,13),A.shroom,0)}return{b:c,m:l,drops:h}},q0=(r,t,e,n,i,s)=>{let o=n===0&&i===0,a=St+1;for(let c=0;c<s;c++)for(let l=0;l<at;l++)for(let h=0;h<at;h++){let u=h<4||h>11||l<3||l>13;e(h,c,l,!o||c===0||c>11?A.base:u?c<St+1?A.conc:c<(l<8?St+5:St+3)?A.green:A.white:c<St?A.conc:c===St?A.cfloor:c===11?A.white:0)}if(!o)return{b:r,m:t,drops:[]};for(let c=4;c<12;c++){e(c,a,9,A.stair,2),e(c,a,8,A.conc),e(c,a,7,A.conc),e(c,a+1,7,A.stair,2);for(let l=3;l<7;l++)e(c,a,l,A.conc),e(c,a+1,l,A.cfloor)}for(let c=6;c<10;c++)for(let l=St+4;l<St+7;l++)e(c,l,2,c===7&&l!==St+5?A.glass:A.glass),e(c,l,1,A.exitlight);for(let c=6;c<10;c++)e(c,St+3,3,A.corr);return e(3,St+3,5,0),e(3,St+4,5,0),e(3,St+3,5,A.home,1),e(3,St+4,5,A.part),e(11,St+3,4,A.chair,3),e(11,a,12,A.box,3),e(4,a,12,A.shroom),e(8,11,11,A.gridlamp),e(8,St,12,A.hatch),e(5,St+2,5,A.carpet),{b:r,m:t,drops:[]}},Y0=(r,t,e,n,i,s,o,a,c)=>{let l=[],h=s===0&&o===0;for(let u=0;u<a;u++)for(let f=0;f<at;f++)for(let p=0;p<at;p++){let m=p<1||f<1||p>14||f>14;e(p,u,f,!h||u===0||m?A.base:u===St?A.plate:u<St?A.conc:u===a-1?A.base:0)}if(!h)return{b:r,m:t,drops:l};for(let u=St+4;u<a-6;u+=5){let f=Math.floor(u/5)%4,p=4+Math.floor(i()*4),m=1+Math.floor(i()*8),y=2;for(let _=m;_<m+p;_++)for(let v=0;v<y;v++){let[x,R]=[[_,1+v],[14-v,_],[_,14-v],[1+v,_]][f];e(x,u,R,A.plank)}let[g,d]=[[m+1,1],[14,m+1],[m+1,14],[1,m+1]][f];e(g,u+1,d,u%2?A.box:A.lantern,0)}for(let u=6;u<=9;u++)for(let f=6;f<=9;f++)e(f,a-2,u,A.exitlight);return{b:r,m:t,drops:l}},$0=[[["board",3,1,4],["scrap",3,1,3],["wire",2,1,2],["cloth",1,1,3],["paper",1,1,3],["battery",2,1,1],["can",1.4,1,1],["water",1.8,1,1],["token",2,1,2],["staple",1,4,10],["tube",.8,1,2],["spore",.5,1,2]],[["coal",4,2,5],["scrap",4,2,5],["wire",2,1,3],["battery",2,1,2],["can",1.4,1,1],["water",1,1,1],["token",2,1,3],["staple",2,6,14],["spore",1,1,2]],[["tube",2,1,3],["scrap",2,1,4],["cloth",3,1,4],["battery",2,1,2],["can",1.5,1,1],["water",3,1,2],["token",2.5,1,3],["staple",2,6,14],["fish",.7,1,1]],[["paper",3,2,6],["wire",3,1,4],["scrap",2,2,4],["battery",2.5,1,2],["can",1.5,1,1],["water",1.5,1,1],["token",3,1,4],["staple",3,8,18],["board",2,2,5]],[["plank",6,6,12],["can",1,1,1],["water",1,1,1],["staple",1,6,12]]],la=(r,t,e,n,i,s)=>{let o=aa(fi(e,n,i,t^20907)),a=$0[r],c=a.reduce((u,f)=>u+f[1],0),l={},h=(s?3:1)+Math.floor(o()*2.4);for(let u=0;u<h;u++){let f=o()*c;for(let[p,m,y,g]of a)if(f-=m,f<=0){l[p]=(l[p]||0)+y+Math.floor(o()*(g-y+1));break}}return l};var au=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],Vl=[[0,0,-1],[0,0,1],[1,0,0],[1,0,0],[1,0,0],[-1,0,0]],Wl=[[0,1,0],[0,1,0],[0,0,-1],[0,0,1],[0,1,0],[0,1,0]],Rn=new Uint8Array(256),Z0=new Uint8Array(256);Lt.forEach(r=>{Rn[r.id]=r.opaque&&r.id?1:0,Z0[r.id]=r.clear?1:0});var ir=class{constructor(t){this.n=0,this.cap=t,this.pos=new Float32Array(t*12),this.uvl=new Float32Array(t*12),this.dat=new Uint8Array(t*16),this.lit=new Uint8Array(t*16),this.tin=new Uint8Array(t*16),this.flip=new Uint8Array(t)}grow(){for(let[t,e]of[["pos",12],["uvl",12],["dat",16],["lit",16],["tin",16],["flip",1]]){let n=this[t];this[t]=new n.constructor(this.cap*2*e),this[t].set(n)}this.cap*=2}geo(){let t=new Se,e=this.n*4;t.setAttribute("position",new ee(this.pos.slice(0,e*3),3)),t.setAttribute("uvl",new ee(this.uvl.slice(0,e*3),3)),t.setAttribute("dat",new ee(this.dat.slice(0,e*4),4)),t.setAttribute("lit",new ee(this.lit.slice(0,e*4),4,!0)),t.setAttribute("tin",new ee(this.tin.slice(0,e*4),4,!0));let n=e>65535?new Uint32Array(this.n*6):new Uint16Array(this.n*6);for(let i=0;i<this.n;i++){let s=i*4,o=i*6;this.flip[i]?(n[o]=s+1,n[o+1]=s+2,n[o+2]=s+3,n[o+3]=s+1,n[o+4]=s+3,n[o+5]=s):(n[o]=s,n[o+1]=s+1,n[o+2]=s+2,n[o+3]=s,n[o+4]=s+2,n[o+5]=s+3)}return t.setIndex(new ee(n,1)),t}},ca=new ir(6e3),ha=new ir(1e3),J0={},K0=r=>J0[r]||=[1,3,5].map(t=>parseInt(r.slice(t,t+2),16)),ua=[0,1,1,0],fa=[0,0,1,1],ou=(r,t,e)=>r===0?[t,e]:r===1?[e,16-t]:r===2?[16-t,16-e]:[16-e,t],_s=(r,t)=>{let e=ou(t,r[0],r[2]),n=ou(t,r[3],r[5]);return[Math.min(e[0],n[0]),r[1],Math.min(e[1],n[1]),Math.max(e[0],n[0]),r[4],Math.max(e[1],n[1])]},j0=[5,1,4,0],lu=(r,t,e,n,i,s,o,a,c=0)=>{for(let l of t){let[h,u,f,p,m,y]=_s(l.b,e),g=K0(l.tint);for(let d=0;d<6;d++){r.n>=r.cap&&r.grow();let _=typeof l.tex=="string"?l.tex:d===2?l.tex.top:d===3?l.tex.bottom:d===j0[e]&&l.tex.front?l.tex.front:l.tex.side,v=Bl[_],x=au[d],R=Vl[d],S=Wl[d],T=r.n*4;for(let P=0;P<4;P++){let b=ua[P],w=fa[P],L=x[0]?x[0]>0?p:h:R[0]*(b*2-1)+S[0]*(w*2-1)>0?p:h,D=x[1]?x[1]>0?m:u:S[1]*(w*2-1)>0?m:u,V=x[2]?x[2]>0?y:f:R[2]*(b*2-1)+S[2]*(w*2-1)>0?y:f,$=T+P,J=n+L/16,K=i+D/16,nt=s+V/16;r.pos[$*3]=J,r.pos[$*3+1]=K,r.pos[$*3+2]=nt;let H,rt;o&&d!==2&&d!==3?(H=b,rt=1-w):(H=d===0?1-V/16:d===1?V/16:d===5?1-L/16:L/16,rt=d===2?V/16:d===3?1-V/16:1-D/16),r.uvl[$*3]=H,r.uvl[$*3+1]=rt,r.uvl[$*3+2]=v,r.dat[$*4]=d,r.dat[$*4+1]=255-(D<.5&&d!==2?50:0),r.dat[$*4+2]=l.glow||c,r.dat[$*4+3]=0,r.tin[$*4]=g[0],r.tin[$*4+1]=g[1],r.tin[$*4+2]=g[2],r.tin[$*4+3]=255,a&&a(J+x[0]*.06,K+x[1]*.06,nt+x[2]*.06,r.lit,$*4)}r.flip[r.n++]=0}}},Ze=(r,t=0,e=0)=>{let n=new ir(r.length*6+6);return lu(n,r,e,-.5,-.5,-.5,t,null),n.geo()},ql=r=>{let t=Lt[r],e={meta:0,h:.5,low:0,high:0,id:r},n=i=>t.face?t.face(i,e):t.tex;return[{b:[0,0,0,16,16,16],tex:{side:n(1),top:n(2),bottom:n(3)},tint:"#ffffff",glow:t.glow}]},Xl=Array.from({length:16},()=>({a:new Int32Array(4096),n:0})),zi=(r,t)=>{let e=Xl[r];if(e.n>=e.a.length){let n=new Int32Array(e.a.length*2);n.set(e.a),e.a=n}e.a[e.n++]=t},Ms=class{constructor(t,e,n,i,s){Object.assign(this,{floor:t,seed:e,F:Be[t],H:Be[t].H,edits:n,mats:i,scene:s}),this.chunks=new Map,this.group=new Ge,s.add(this.group),this.drops=[],this.vers=0,this.gone=new Set}key(t,e){return(t+5e3)*1e4+e+5e3}chunk(t,e,n=!0){let i=this.key(t,e),s=this.chunks.get(i);if(!s&&n){let o=ru(this.floor,this.seed,t,e);s={cx:t,cz:e,k:i,b:o.b,m:o.m,l:new Uint8Array(at*at*this.H*4),lit:!1,mesh:null,wet:null,dirty:!0};let a=this.edits[t+","+e];if(a)for(let c in a)s.b[c]=a[c][0],s.m[c]=a[c][1];if(this.chunks.set(i,s),o.drops.length)for(let c of o.drops)this.drops.push([c[0],c[1],c[2]+t*at,c[3],c[4]+e*at,t+","+e+":"+c[0]]);this.onchunk?.(s)}return s}get(t,e,n){return e<0||e>=this.H?A.base:this.chunk(t>>4,n>>4).b[(e*at+(n&15))*at+(t&15)]}meta(t,e,n){return e<0||e>=this.H?0:this.chunk(t>>4,n>>4).m[(e*at+(n&15))*at+(t&15)]}def(t,e,n){return Lt[this.get(t,e,n)]}opaque(t,e,n){return Rn[this.get(t,e,n)]===1}set(t,e,n,i,s=0,o=!0){if(e<0||e>=this.H)return;let a=this.chunk(t>>4,n>>4),c=(e*at+(n&15))*at+(t&15),l=a.b[c],h=a.m[c];if(l===i&&h===s)return;a.b[c]=i,a.m[c]=s,o&&((this.edits[a.cx+","+a.cz]||={})[c]=[i,s]),this.vers++;let u=Lt[l],f=Lt[i],p=u.lightf?u.lightf(h):u.light,m=f.lightf?f.lightf(s):f.light;if(Rn[l]!==Rn[i]||(p||m?JSON.stringify(p)!==JSON.stringify(m):!1)||u.grid!==f.grid){this.dirtyLight=this.dirtyLight||[1e9,1e9,-1e9,-1e9];let d=this.dirtyLight;d[0]=Math.min(d[0],t-14>>4),d[1]=Math.min(d[1],n-14>>4),d[2]=Math.max(d[2],t+14>>4),d[3]=Math.max(d[3],n+14>>4)}for(let g=-1;g<=1;g++)for(let d=-1;d<=1;d++){let _=this.chunk(t+g>>4,n+d>>4,!1);_&&(_.dirty=!0)}this.onset?.(t,e,n,l,i,h,s)}light(t,e,n,i){if(t=Math.floor(t),e=Math.floor(e),n=Math.floor(n),e<0||e>=this.H)return i[0]=i[1]=i[2]=i[3]=0,i;let s=this.chunk(t>>4,n>>4,!1);if(!s||!s.lit)return i[0]=i[1]=i[2]=i[3]=0,i;let o=((e*at+(n&15))*at+(t&15))*4;for(let a=0;a<4;a++)i[a]=s.l[o+a];return i}relight(t,e,n,i){let s=this.H,o=t-1,a=e-1,c=n-t+3,l=i-e+3,h=c*at,u=l*at,f=h*u*s;(!this.op||this.op.length<f)&&(this.op=new Uint8Array(f),this.lv=new Uint8Array(f));let p=this.op,m=this.lv,y=[[],[],[],[]];for(let d=0;d<l;d++)for(let _=0;_<c;_++){let v=this.chunk(o+_,a+d);for(let x=0;x<s;x++)for(let R=0;R<at;R++){let S=(x*at+R)*at,T=(x*u+d*at+R)*h+_*at;for(let P=0;P<at;P++,S++,T++){let b=v.b[S];if(p[T]=Rn[b],!b)continue;let w=Lt[b];w.grid&&y[3].push(T,w.grid);let L=w.lightf?w.lightf(v.m[S]):w.light;if(L)for(let D=0;D<3;D++)L[D]&&y[D].push(T,L[D])}}}let g=h*u;for(let d=0;d<4;d++){let _=y[d];if(_.length){m.fill(0,0,f);for(let v=0;v<_.length;v+=2)m[_[v]]<_[v+1]&&(m[_[v]]=_[v+1],zi(_[v+1],_[v]));for(let v=15;v>1;v--){let x=Xl[v];for(let R=0;R<x.n;R++){let S=x.a[R];if(m[S]!==v)continue;let T=S%h,P=S/g|0,b=S%g/h|0,w=v-1;T<h-1&&!p[S+1]&&m[S+1]<w&&(m[S+1]=w,zi(w,S+1)),T>0&&!p[S-1]&&m[S-1]<w&&(m[S-1]=w,zi(w,S-1)),b<u-1&&!p[S+h]&&m[S+h]<w&&(m[S+h]=w,zi(w,S+h)),b>0&&!p[S-h]&&m[S-h]<w&&(m[S-h]=w,zi(w,S-h)),P<s-1&&!p[S+g]&&m[S+g]<w&&(m[S+g]=w,zi(w,S+g)),P>0&&!p[S-g]&&m[S-g]<w&&(m[S-g]=w,zi(w,S-g))}x.n=0}Xl[1].n=0}for(let v=1;v<l-1;v++)for(let x=1;x<c-1;x++){let R=this.chunk(o+x,a+v);for(let S=0;S<s;S++)for(let T=0;T<at;T++){let P=(S*at+T)*at*4+d,b=(S*u+v*at+T)*h+x*at;for(let w=0;w<at;w++,P+=4,b++)R.l[P]=_.length?m[b]*17:0}R.lit=!0,R.dirty=!0}}}build(t){let e=this.H,n=18,i=this.pb||=new Uint8Array(n*n*80),s=this.pl||=new Uint8Array(n*n*80*4);for(let g=-1;g<=at;g++)for(let d=-1;d<=at;d++){let _=d<0||g<0||d>=at||g>=at?this.chunk(t.cx+(d>>4),t.cz+(g>>4)):t,v=d&15,x=g&15;for(let R=0;R<e;R++){let S=(R*at+x)*at+v,T=(R*n+g+1)*n+d+1;i[T]=_.b[S];let P=S*4,b=T*4;s[b]=_.l[P],s[b+1]=_.l[P+1],s[b+2]=_.l[P+2],s[b+3]=_.l[P+3]}}let o=[1,-1,n*n,-n*n,n,-n],a=Vl.map(g=>g[0]+g[1]*n*n+g[2]*n),c=Wl.map(g=>g[0]+g[1]*n*n+g[2]*n);ca.n=0,ha.n=0;let l=t.cx*at,h=t.cz*at,u=5,f=this.F.hy-1,p=(g,d,_,v,x)=>{let R=g-l+.5,S=d-.5,T=_-h+.5,P=Math.floor(R),b=Math.floor(S),w=Math.floor(T),L=0,D=0,V=0,$=0,J=0;for(let K=0;K<8;K++){let nt=P+(K&1),H=b+(K>>1&1),rt=w+(K>>2);if(nt<0||rt<0||nt>=n||rt>=n||H<0||H>=e)continue;let j=(H*n+rt)*n+nt;if(Rn[i[j]])continue;let ut=(K&1?R-P:1-R+P)*(K>>1&1?S-b:1-S+b)*(K>>2?T-w:1-T+w)+.001;L+=ut,D+=s[j*4]*ut,V+=s[j*4+1]*ut,$+=s[j*4+2]*ut,J+=s[j*4+3]*ut}L?(v[x]=D/L,v[x+1]=V/L,v[x+2]=$/L,v[x+3]=J/L):v[x]=v[x+1]=v[x+2]=v[x+3]=0},m={meta:0,h:0,low:!1,high:!1,above:0,id:0},y=null;for(let g=0;g<e;g++)for(let d=0;d<at;d++)for(let _=0;_<at;_++){let v=(g*n+d+1)*n+_+1,x=i[v];if(!x)continue;let R=Lt[x],S=t.m[(g*at+d)*at+_];if(x===A.water){if(i[v+o[2]]!==A.water){let P=ha;P.n>=P.cap&&P.grow();for(let b=0;b<4;b++){let w=P.n*4+b,L=ua[b],D=1-fa[b];P.pos.set([l+_+L,g+.82,h+d+D],w*3),P.uvl.set([L,D,0],w*3),P.dat.set([2,255,0,1],w*4),P.tin.set([255,255,255,255],w*4),p(l+_+L,g+1.1,h+d+D,P.lit,w*4)}P.flip[P.n++]=0}continue}if(R.model){let P=0;if(R.link)for(let b=0;b<6;b++){let w=Lt[i[v+o[b]]],L=w.id===A.part?i[v+o[b]-n*n]:w.id;Lt[L][R.link]&&(P|=1<<[0,1,4,5,2,3][b])}lu(ca,R.model(S,P),R.link?0:S&3,l+_,g,h+d,R.stretch,p);continue}m.meta=S,m.id=x,m.low=g===u,m.high=g===f,m.above=i[v+o[2]],m.h=vs(l+_,g,h+d,9);let T=R.clear&&x!==A.cage?ha:ca;for(let P=0;P<6;P++){let b=i[v+o[P]];if(Rn[b]||R.clear&&b===x||g===0&&P===3||g===e-1&&P===2)continue;T.n>=T.cap&&T.grow();let w=P===2?2:P===3?3:1,L=Bl[R.face?R.face(w,m):R.tex],D=au[P],V=Vl[P],$=Wl[P],J=v+o[P],K=T.n*4,nt=0,H=0;for(let rt=0;rt<4;rt++){let j=ua[rt]?1:-1,ut=fa[rt]?1:-1,wt=K+rt;T.pos[wt*3]=l+_+.5+(D[0]+V[0]*j+$[0]*ut)*.5,T.pos[wt*3+1]=g+.5+(D[1]+V[1]*j+$[1]*ut)*.5,T.pos[wt*3+2]=h+d+.5+(D[2]+V[2]*j+$[2]*ut)*.5,T.uvl[wt*3]=ua[rt],T.uvl[wt*3+1]=1-fa[rt],T.uvl[wt*3+2]=L;let Kt=J+a[P]*j,O=J+c[P]*ut,W=Kt+c[P]*ut,U=Rn[i[Kt]]||0,k=Rn[i[O]]||0,Z=Rn[i[W]]||0,Q=U&&k?0:3-U-k-Z,X=1,ct=s[J*4],At=s[J*4+1],I=s[J*4+2],kt=s[J*4+3];U||(X++,ct+=s[Kt*4],At+=s[Kt*4+1],I+=s[Kt*4+2],kt+=s[Kt*4+3]),k||(X++,ct+=s[O*4],At+=s[O*4+1],I+=s[O*4+2],kt+=s[O*4+3]),!Z&&!(U&&k)&&(X++,ct+=s[W*4],At+=s[W*4+1],I+=s[W*4+2],kt+=s[W*4+3]),T.lit[wt*4]=ct/X,T.lit[wt*4+1]=At/X,T.lit[wt*4+2]=I/X,T.lit[wt*4+3]=kt/X,T.dat[wt*4]=P,T.dat[wt*4+1]=[90,150,205,255][Q],T.dat[wt*4+2]=R.glow,T.dat[wt*4+3]=0,T.tin[wt*4]=T.tin[wt*4+1]=T.tin[wt*4+2]=T.tin[wt*4+3]=255,rt===0||rt===2?nt+=Q:H+=Q}T.flip[T.n++]=H>nt?1:0}}for(let[g,d,_]of[["mesh",ca,this.mats.solid],["wet",ha,this.mats.clear]]){if(t[g]&&(this.group.remove(t[g]),t[g].geometry.dispose(),t[g]=null),!d.n)continue;let v=d.geo();v.boundingSphere=new xn(new z(l+8,e/2,h+8),Math.hypot(8,8,e/2));let x=new Jt(v,_);x.matrixAutoUpdate=!1,g==="wet"&&(x.renderOrder=5,x.layers.set(1)),this.group.add(x),t[g]=x}t.dirty=!1}stream(t,e,n=5,i=3){let s=performance.now(),o=Math.floor(t/at),a=Math.floor(e/at);if(this.dirtyLight){let l=this.dirtyLight;this.dirtyLight=null;let h=Math.max(l[0],o-i),u=Math.max(l[1],a-i),f=Math.min(l[2],o+i),p=Math.min(l[3],a+i);h<=f&&u<=p&&this.relight(h,u,f,p);for(let m of this.chunks.values())m.cx>=l[0]&&m.cx<=l[2]&&m.cz>=l[1]&&m.cz<=l[3]&&(m.cx<h||m.cx>f||m.cz<u||m.cz>p)&&(m.lit=!1)}let c=0;if(!this.ring||this.ringR!==i){this.ringR=i,this.ring=[];for(let l=-i;l<=i;l++)for(let h=-i;h<=i;h++)this.ring.push([l,h,l*l+h*h]);this.ring.sort((l,h)=>l[2]-h[2])}for(let[l,h,u]of this.ring){let f=this.chunk(o+l,a+h);if(f.lit&&!f.dirty)continue;let p=performance.now()-s>n;if(p&&!(u<=1&&f.mesh)){c++;continue}p&&(c++,u>0)||(f.lit||this.relight(f.cx,f.cz,f.cx,f.cz),f.dirty&&this.build(f))}if(this.chunks.size>(2*i+7)**2){for(let[l,h]of this.chunks)if(Math.max(Math.abs(h.cx-o),Math.abs(h.cz-a))>i+2){for(let u of["mesh","wet"])h[u]&&(this.group.remove(h[u]),h[u].geometry.dispose());this.chunks.delete(l),this.offchunk?.(h)}}return c}dispose(){for(let t of this.chunks.values())for(let e of["mesh","wet"])t[e]&&t[e].geometry.dispose();this.scene.remove(this.group),this.chunks.clear()}boxes(t,e,n,i){let s=this.get(t,e,n);if(!s)return;let o=Lt[s];if(!o.solid||o.col==="none"||s===A.part)return;let a=this.meta(t,e,n);if(o.colf){let c=o.colf(a);c&&i.push(this.shift(_s(c,a&3),t,e,n));return}if(o.col){i.push(this.shift(o.link?o.col:_s(o.col,a&3),t,e,n));return}i.push([t,e,n,t+1,e+1,n+1])}shift(t,e,n,i){return[e+t[0]/16,n+t[1]/16,i+t[2]/16,e+t[3]/16,n+t[4]/16,i+t[5]/16]}hull(t,e,n){let i=this.get(t,e,n),s=Lt[i],o=this.meta(t,e,n);if(!s.model)return[t,e,n,t+1,e+1,n+1];if(s.colf){let l=s.colf(o)||[0,0,0,2.5,32,16];return this.shift(_s(l,o&3),t,e,n)}if(s.col&&s.col!=="none")return this.shift(s.link?s.col:_s(s.col,o&3),t,e,n);let a=s.model(o,0),c=[16,16,16,0,0,0];for(let{b:l}of a)for(let h=0;h<3;h++)c[h]=Math.min(c[h],l[h]),c[h+3]=Math.max(c[h+3],l[h+3]);if(!a.length)return[t,e,n,t+1,e+1,n+1];for(let l of[0,2])c[l+3]-c[l]<5&&(c[l]-=1.5,c[l+3]+=1.5);return c[4]-c[1]<3&&(c[4]+=2),this.shift(_s(c,o&3),t,e,n)}base(t,e,n){return this.get(t,e,n)===A.part?[t,e-1,n]:[t,e,n]}ray(t,e,n,i){let s=Math.floor(t.x),o=Math.floor(t.y),a=Math.floor(t.z),c=[Math.sign(e.x),Math.sign(e.y),Math.sign(e.z)],l=[Math.abs(1/e.x),Math.abs(1/e.y),Math.abs(1/e.z)],h=[(c[0]>0?s+1-t.x:t.x-s)*l[0],(c[1]>0?o+1-t.y:t.y-o)*l[1],(c[2]>0?a+1-t.z:t.z-a)*l[2]].map(f=>Number.isNaN(f)?1/0:f),u=0;for(;u<=n;){let f=this.get(s,o,a);if(f&&(f!==A.water||i)){let[m,y,g]=this.base(s,o,a),d=f===A.water?[s,o,a,s+1,o+.82,a+1]:this.hull(m,y,g),_=0,v=n,x=1,R=0,S=[t.x,t.y,t.z],T=[e.x,e.y,e.z],P=!0;for(let b=0;b<3;b++){let w=(d[b]-S[b])/T[b],L=(d[b+3]-S[b])/T[b];if(Math.abs(T[b])<1e-9){(S[b]<d[b]||S[b]>d[b+3])&&(P=!1);continue}let D=-1;w>L&&([w,L]=[L,w],D=1),w>_&&(_=w,x=b,R=D),v=Math.min(v,L)}if(P&&_<=v&&_<=n){let b=[0,0,0];return b[x]=R,{x:m,y,z:g,id:this.get(m,y,g),n:b,t:_,cx:s,cy:o,cz:a}}}let p=h[0]<h[1]?h[0]<h[2]?0:2:h[1]<h[2]?1:2;u=h[p],h[p]+=l[p],p===0?s+=c[0]:p===1?o+=c[1]:a+=c[2]}return null}see(t,e,n,i,s,o){let a=Math.hypot(i-t,s-e,o-n),c=Math.ceil(a*3);for(let l=1;l<c;l++)if(this.opaque(Math.floor(t+(i-t)*l/c),Math.floor(e+(s-e)*l/c),Math.floor(n+(o-n)*l/c)))return!1;return!0}};var da={tenant:[["body",null,[0,1,-0],0,1102,2200],["head","body",[0,1.8,.04],35240,1804,3525],["armR","body",[-.19,1.68,-0],92472,177,350],["foreR","armR",[-.25,1.28,-.03],98112,504,1e3],["legR","body",[-.09,.98,-0],114192,177,350],["shinR","legR",[-.1,.52,.03],119832,352,700],["armL","body",[.19,1.68,-0],131072,177,350],["foreL","armL",[.25,1.28,-.03],136712,504,1e3],["legL","body",[.09,.98,-0],152792,177,350],["shinL","legL",[.1,.52,.03],158432,352,700]],dust:[["body",null,[0,.19,-0],169672,5502,4812],["legFR","body",[-.06,.1,.05],308584,82,160],["legBR","body",[-.06,.1,-.05],311184,82,160],["legFL","body",[.06,.1,.05],313784,82,160],["legBL","body",[.06,.1,-.05],316384,82,160]],listener:[["body",null,[0,.95,-0],318984,960,1900],["head","body",[0,1.66,-.02],349584,1134,2180],["armR","body",[-.3,1.55,-.02],385344,177,350],["foreR","armR",[-.4,1.05,-.04],390984,400,800],["legR","body",[-.11,.9,-0],403784,177,350],["shinR","legR",[-.13,.48,.05],409424,252,500],["armL","body",[.3,1.55,-.02],417464,177,350],["foreL","armL",[.4,1.05,-.04],423104,400,800],["legL","body",[.11,.9,-0],435904,177,350],["shinL","legL",[.13,.48,.05],441544,252,500]],swimmer:[["body",null,[0,.9,-0],449584,854,1700],["head","body",[0,1.6,.01],476864,1597,3168],["armR","body",[-.18,1.45,-0],527812,152,300],["foreR","armR",[-.23,1,-0],532652,352,700],["legR","body",[-.08,.85,-0],543892,152,300],["shinR","legR",[-.09,.45,.01],548732,202,400],["armL","body",[.18,1.45,-0],555172,152,300],["foreL","armL",[.23,1,-0],560012,352,700],["legL","body",[.08,.85,-0],571252,152,300],["shinL","legL",[.09,.45,.01],576092,202,400]],boss:[["body",null,[0,1.35,-0],582532,5155,3214],["head","body",[0,2.4,-.02],704916,174,224],["armR","body",[-.37,2.24,-.02],709740,177,350],["foreR","armR",[-.47,1.55,-.04],715380,556,1100],["legR","body",[-.14,1.3,-.02],733100,152,300],["shinR","legR",[-.16,.68,.02],737940,279,550],["armL","body",[.37,2.24,-.02],746820,177,350],["foreL","armL",[.47,1.55,-.04],752460,556,1100],["legL","body",[.14,1.3,-.02],770180,152,300],["shinL","legL",[.16,.68,.02],775020,279,550]]};var bs={},hu=async r=>{let t=await(await fetch(r)).arrayBuffer();for(let e in da){bs[e]={};for(let[n,,,i,s,o]of da[e]){let a=new Se;a.setAttribute("position",new ee(new Float32Array(t,i,s*3),3)),a.setAttribute("normal",new ee(new Int8Array(t,i+s*12,s*4),4,!0)),a.setAttribute("color",new ee(new Uint8Array(t,i+s*16,s*4),4,!0)),a.setIndex(new ee(new Uint16Array(t.slice(i+s*20,i+s*20+o*6)),1)),bs[e][n]=a}}},Je=(r,t,e,n,i,s,o,a="#ffffff",c=0)=>({b:[r,t,e,n,i,s],tex:o,tint:a,glow:c}),tg={},sr=(r,t)=>tg[r]||=t(),eg=(r,t)=>{let e=new Ge,n={},i=[];if(bs[r]){let s=t.entMat();i.push(s);let o={};for(let[a,c,l]of da[r]){let h=new Jt(bs[r][a],s);o[a]=l;let u=c?o[c]:[0,0,0];h.position.set(l[0]-u[0],l[1]-u[1],l[2]-u[2]),h.userData.home=h.position.clone(),h.rotation.order="YXZ",n[a]=h,(c?n[c]:e).add(h)}}if(r==="stool"){let s=t.objMat(),o=t.entMat();i.push(s,o);let a="#7a3a30",c=new Jt(sr("stool",()=>Ze([Je(3,8,3,13,10,13,"cloth",a),Je(3,10,3,13,20,5,"cloth",a),Je(4,6.5,11,12,8,13.2,"matte","#1a0806"),...[4.4,6,7.6,9.2,10.8].flatMap(l=>[Je(l,5.2,12.4,l+.8,8,13.4,"matte","#e0d4a8")])])),s);c.position.y=.5,n.body=c,e.add(c),[[3.7,3.7],[12.3,3.7],[3.7,12.3],[12.3,12.3]].forEach(([l,h],u)=>{let f=new Jt(sr("stoolleg",()=>Ze([Je(7.2,0,7.2,8.8,8,8.8,"desk")])),s),p=new Ge;p.position.set(l/16-.5,0,h/16-.5),f.position.y=0,p.add(f),c.add(p),n["leg"+u]=p});for(let l of[-1,1]){let h=new Jt(sr("eye",()=>{let u=new qs(.05,8,6),f=u.attributes.position.count;return u.setAttribute("color",new ee(new Uint8Array(Array.from({length:f},(p,m)=>u.attributes.position.getZ(m)>.036?[10,6,6,255]:[240,230,200,0]).flat()),4,!0)),u}),o);h.position.set(l*.15,.23,-.19),c.add(h)}}if(r==="paper"){let s=t.objMat(),o=t.entMat();i.push(s,o);let a=new Jt(sr("paper",()=>Ze([Je(0,0,5,16,16,11,{side:"wallb",top:"wallx",bottom:"wallx"}),Je(0,16,5,16,32,11,{side:"wall",top:"wallx",bottom:"wallx"})])),s);a.position.y=.5,n.body=a,e.add(a);let c=new Jt(sr("paperface",()=>Ze([Je(4,22,10.6,7,26,11.3,"matte","#0a0605"),Je(9,22,10.6,12,26,11.3,"matte","#0a0605"),Je(5,23.4,11,6,24.6,11.5,"glow","#ffd9a0",2),Je(10,23.4,11,11,24.6,11.5,"glow","#ffd9a0",2),Je(5,12,10.6,11,19,11.3,"matte","#0a0605"),...[5,6.5,8,9.5].flatMap(l=>[Je(l,17,11,l+.9,19.4,11.6,"matte","#e6d8b0"),Je(l+.3,11.6,11,l+1.1,13.6,11.6,"matte","#e6d8b0")])])),s);c.position.y=0,a.add(c),n.face=c;for(let l of["R","L"]){let h=new Jt(bs.tenant["arm"+l],o),u=new Jt(bs.tenant["fore"+l],o),f=l==="L"?1:-1;h.position.set(f*.5,1,.1),u.position.set(f*.06,-.4,-.03),h.rotation.order=u.rotation.order="YXZ",h.add(u),a.add(h),n["arm"+l]=h,n["fore"+l]=u}}return{root:e,p:n,mats:i}},di={tenant:{name:"\u0416\u0438\u043B\u0435\u0446",hp:80,h:2,r:.3,tall:2.2,roam:1.25,hunt:3.15,dmg:20,rate:1.1,bash:3,eye:2.05,note:"\u041E\u0434\u0438\u043D \u0433\u043B\u0430\u0437 \u0438 \u0434\u043B\u0438\u043D\u043D\u044B\u0435 \u0440\u0443\u043A\u0438. \u0418\u0434\u0451\u0442 \u043D\u0430 \u0441\u0432\u0435\u0442 \u0438 \u0448\u0443\u043C, \u0434\u0432\u0435\u0440\u0438 \u0432\u044B\u0431\u0438\u0432\u0430\u0435\u0442, \u0441\u0442\u0435\u043D\u0443 \u043B\u043E\u043C\u0430\u0435\u0442 \u0434\u043E\u043B\u0433\u043E.",drop:{cloth:2,token:2}},stool:{name:"\u0428\u0430\u0440\u043A\u0443\u043D",hp:24,h:1,r:.28,tall:1.2,roam:1.1,hunt:3.9,dmg:8,rate:.8,bash:1.4,eye:.7,note:"\u0412\u044B\u0433\u043B\u044F\u0434\u0438\u0442 \u043A\u0430\u043A \u0441\u0442\u0443\u043B, \u043F\u043E\u043A\u0430 \u043D\u0435 \u043F\u043E\u0434\u043E\u0439\u0434\u0451\u0448\u044C. \u0411\u0435\u0433\u0430\u0435\u0442 \u0441\u0442\u0430\u044F\u043C\u0438 \u0438 \u043F\u0440\u043E\u043B\u0435\u0437\u0430\u0435\u0442 \u0432 \u043B\u0430\u0437\u044B.",drop:{board:2}},paper:{name:"\u041E\u0431\u043E\u0439\u043D\u0438\u043A",hp:60,h:2,r:.35,tall:2,roam:0,hunt:5.2,dmg:26,rate:1.2,bash:2,eye:1.5,note:"\u041F\u0440\u0438\u0442\u0432\u043E\u0440\u044F\u0435\u0442\u0441\u044F \u043A\u0443\u0441\u043A\u043E\u043C \u0441\u0442\u0435\u043D\u044B. \u0417\u0430\u043C\u0438\u0440\u0430\u0435\u0442, \u043F\u043E\u043A\u0430 \u043D\u0430 \u043D\u0435\u0433\u043E \u0441\u043C\u043E\u0442\u0440\u0438\u0448\u044C.",drop:{wall:3,token:2}},listener:{name:"\u0421\u043B\u0443\u0445\u0430\u0447",hp:150,h:2,r:.4,tall:2,roam:1.1,hunt:3.9,dmg:28,rate:1.3,bash:6,eye:1.8,note:"\u0421\u043B\u0435\u043F\u043E\u0439. \u0418\u0434\u0451\u0442 \u043D\u0430 \u0431\u0435\u0433, \u043F\u0435\u0440\u0444\u043E\u0440\u0430\u0442\u043E\u0440, \u0433\u0435\u043D\u0435\u0440\u0430\u0442\u043E\u0440 \u0438 \u0432\u044B\u0441\u0442\u0440\u0435\u043B\u044B. \u0421\u0442\u043E\u0439 \u0442\u0438\u0445\u043E \u0438\u043B\u0438 \u0432\u043A\u043B\u044E\u0447\u0438 \u0440\u0430\u0434\u0438\u043E.",drop:{scrap:5,token:3}},swimmer:{name:"\u041F\u043B\u043E\u0432\u0447\u0438\u0445\u0430",hp:70,h:2,r:.3,tall:1.8,roam:1,hunt:3.6,dmg:16,rate:1,bash:0,eye:1.6,water:!0,note:"\u0416\u0438\u0432\u0451\u0442 \u0432 \u0431\u0430\u0441\u0441\u0435\u0439\u043D\u0430\u0445. \u041D\u0430 \u0431\u0435\u0440\u0435\u0433 \u043D\u0435 \u0432\u044B\u0445\u043E\u0434\u0438\u0442, \u043D\u043E \u0440\u0443\u043A\u0438 \u0443 \u043D\u0435\u0451 \u0434\u043B\u0438\u043D\u043D\u044B\u0435.",drop:{fish:2,token:3}},dust:{name:"\u041F\u044B\u043B\u044C\u043D\u0438\u043A",hp:14,h:1,r:.18,tall:.4,roam:1.1,hunt:4.6,dmg:0,rate:1,bash:0,eye:.3,note:"\u0411\u0435\u0437\u043E\u0431\u0438\u0434\u043D\u044B\u0439. \u0417\u0430 \u0433\u0440\u0438\u0431 \u043F\u043E\u0439\u0434\u0451\u0442 \u0441\u043B\u0435\u0434\u043E\u043C, \u0431\u0443\u0434\u0435\u0442 \u0442\u0430\u0441\u043A\u0430\u0442\u044C \u0432\u0435\u0449\u0438 \u0438 \u043F\u0438\u0449\u0430\u0442\u044C, \u043A\u043E\u0433\u0434\u0430 \u0440\u044F\u0434\u043E\u043C \u0447\u0443\u0436\u0438\u0435.",drop:{cloth:1}},boss:{name:"\u0423\u043F\u0440\u0430\u0432\u0434\u043E\u043C",hp:700,h:3,r:.55,tall:2.8,roam:1.3,hunt:2.5,dmg:38,rate:1.6,bash:26,eye:2.6,note:"\u0412\u043C\u0435\u0441\u0442\u043E \u043B\u0438\u0446\u0430 \u043A\u0430\u0437\u0451\u043D\u043D\u0430\u044F \u043B\u0430\u043C\u043F\u0430. \u041F\u0440\u0438\u0445\u043E\u0434\u0438\u0442 \u0441 \u043E\u0431\u0445\u043E\u0434\u043E\u043C \u0438 \u0441\u043D\u043E\u0441\u0438\u0442 \u043D\u0435\u0437\u0430\u043A\u043E\u043D\u043D\u044B\u0435 \u0441\u0442\u0435\u043D\u044B.",drop:{token:25,scrap:12,battery:4}}},re=60,cu=30,$l=class{constructor(t){this.H=t;let e=re*re*t;this.d=new Uint16Array(e),this.t=-9}},pa=class{constructor(t){this.G=t,this.f={},this.Q=Array.from({length:128},()=>[]),this.st=-9}grid(){let{world:t,player:e,time:n}=this.G;if(n-this.st<.3)return;this.st=n;let i=this.H=t.H;(!this.s||this.s.length!==re*re*i)&&(this.s=new Uint8Array(re*re*i)),this.ox=Math.floor(e.x)-cu,this.oz=Math.floor(e.z)-cu;let s=this.s;for(let o=0;o<re;o++)for(let a=0;a<re;a++){let c=this.ox+a,l=this.oz+o,h=t.chunk(c>>4,l>>4),u=(l&15)*16+(c&15),f=o*re+a;for(let p=0;p<i;p++,u+=256,f+=re*re){let m=h.b[u],y=h.m[u];m===A.part&&(m=h.b[u-256],y=h.m[u-256]);let g=Lt[m];s[f]=!g.solid||g.col==="none"||g.colf&&!g.colf(y)?m===A.water?255:0:g.tough===1/0?254:Math.min(250,g.tough)}}}field(t,e,n){let i=this.f[t]||=new $l(this.G.world.H);if(this.G.time-i.t<.45)return i;i.t=this.G.time,this.grid();let{s,H:o,ox:a,oz:c,Q:l}=this;i.ox=a,i.oz=c;let h=i.d,u=re*re;h.fill(65535);let f=m=>{let y=0;for(let g=0;g<n;g++){let d=s[m+g*u];if(d===void 0||d===254)return-1;d!==255&&(y+=d)}return y};for(let[m,y,g]of e){let d=Math.floor(m)-a,_=Math.floor(g)-c;if(d<1||_<1||d>=re-1||_>=re-1)continue;let v=Math.floor(y+.1);for(;v>1&&!s[(v-1)*u+_*re+d];)v--;let x=v*u+_*re+d;h[x]=0,l[0].push(x)}let p=[1,-1,re,-re];for(let m=0,y=0;m<400&&y<128;m++){let g=l[m&127];y=g.length?0:y+1;for(let d=0;d<g.length;d++){let _=g[d];if(h[_]!==m)continue;let v=f(_);if(v<0)continue;let x=_%re,R=(_/re|0)%re;if(!(x<1||R<1||x>re-2||R>re-2))for(let S=0;S<4;S++)for(let T=-1;T<=3;T++){if(T&&v)continue;let P=_+p[S]+T*u;if(P<u||P>=u*(o-1))continue;let b=s[P-u];if(!b||b===255)continue;if(T){if(f(P)||T<0&&s[P+n*u])continue;let L=0;for(let D=0;D<T;D++)s[_+(n+D)*u]&&(L=1);if(L)continue}let w=m+1+Math.min(110,v)+(T?1:0);w<h[P]&&(h[P]=w,l[w&127].push(P))}}g.length=0}for(let m of l)m.length=0;return i}at(t,e,n,i){let s=e-t.ox,o=i-t.oz;return s<0||o<0||s>=re||o>=re||n<0||n>=t.H?65535:t.d[(n*re+o)*re+s]}toll(t,e,n,i,s){let o=e-this.ox,a=i-this.oz;if(o<0||a<0||o>=re||a>=re)return 0;let c=0;for(let l=0;l<s;l++){let h=this.s[((n+l)*re+a)*re+o];if(h===254)return 9999;h&&h!==255&&(c+=h)}return Math.min(110,c)}},Yl=[[1,0],[-1,0],[0,1],[0,-1]],ng=1,Zl=[0,0,0,0],sn=class{constructor(t,e,n,i,s,o={}){Object.assign(this,{G:t,kind:e,x:n,y:i,z:s,vy:0,yaw:Math.random()*6.3,id:ng++,t:Math.random()*9,act:"roam",st:0,cool:0,hurtT:0,stun:0,step:0,slow:0,lost:0,seen:0,stuck:0,gait:0,swing:0,...o}),this.K=di[e],this.hp=o.hp??this.K.hp*(1+(e==="dust"?0:t.floor*.15));let a=eg(e,t.R);this.root=a.root,this.p=a.p,this.mats=a.mats,t.R.scene.add(this.root),this.next=null}die(t){let e=this.G;if(this.dead=!0,e.R.scene.remove(this.root),this.mats.forEach(n=>n.dispose()),!t){e.puff(this.x,this.y+this.K.tall*.5,this.z,this.kind==="paper"?"#d9bd4a":this.kind==="stool"?"#7a4a2a":"#3a2f24",26,this.K.tall*.3);for(let n in this.K.drop)e.drop(n,this.K.drop[n],this.x,this.y+.6,this.z);e.snd.at("death",this,1,this.kind),e.stat.kills++,e.onkill?.(this)}}hurt(t,e=0,n=0,i=""){let s=this.G;if(this.dead||this.kind==="dust"&&this.tame&&i!=="mob")return;this.hp-=t,this.hurtT=.18;let o=this.kind==="boss"?.1:this.kind==="stool"||this.kind==="dust"?1:.5;this.push(e*o,n*o),s.snd.at("hit",this,1),s.puff(this.x,this.y+this.K.tall*.6,this.z,"#4a1a12",6,.15),this.kind==="dust"?(this.act="flee",this.st=0):this.act!=="hunt"&&(this.act="hunt",this.st=0,this.lost=0),t>25&&(this.stun=Math.max(this.stun,.5)),this.hp<=0&&this.die()}push(t,e){for(let n=0;n<6;n++){let i=this.x+t/6,s=this.z+e/6;if(this.solid(i,this.y,s))break;this.x=i,this.z=s}this.next=null}solid(t,e,n){for(let i=0;i<this.K.h;i++)if(this.block(Math.floor(t),Math.floor(e+.05)+i,Math.floor(n)))return!0;return!1}block(t,e,n){let i=this.G.world,s=i.get(t,e,n),o=i.meta(t,e,n);s===A.part&&(s=i.get(t,e-1,n),o=i.meta(t,e-1,n));let a=Lt[s];return a.solid&&a.col!=="none"&&!(a.colf&&!a.colf(o))?a:null}far(t=this.G.player){return Math.hypot(t.x-this.x,(t.y-this.y)*.7,t.z-this.z)}sees(){let t=this.G.player;return this.G.world.see(this.x,this.y+this.K.eye,this.z,t.x,t.y+t.eye*.9,t.z)}turn(t,e,n,i=8){let o=Math.atan2(t,e)-this.yaw;return o=Math.atan2(Math.sin(o),Math.cos(o)),this.yaw+=o*Math.min(1,i*n),Math.abs(o)}ground(){let t=Math.floor(this.x),e=Math.floor(this.z),n=Math.floor(this.y+.3);for(;n>1&&!this.block(t,n-1,e);)n--;let i=this.G.world,s=i.get(t,n-1,e),o=Lt[s].col;return n-(o&&o!=="none"&&o[4]<16?1-o[4]/16:0)}fall(t){let e=this.ground();this.y>e+.02?(this.vy-=22*t,this.y=Math.max(e,this.y+this.vy*t)):(this.vy=0,this.y+=(e-this.y)*Math.min(1,t*12))}walk(t,e,n){let i=this.G,s=Math.floor(this.x),o=Math.floor(this.y+.3),a=Math.floor(this.z);if(!this.next){let d=null,_=t?i.nav.at(t,s,o,a):0;if(t){_===65535&&(_=65534);let v=1e9;for(let[x,R]of Yl)for(let S=1;S>=-3;S--){let T=i.nav.at(t,s+x,o+S,a+R);if(T>=_)continue;let P=T+i.nav.toll(t,s+x,o+S,a+R,this.K.h)+(S?1:0);P<v&&(v=P,d=[s+x,o+S,a+R])}d&&d[1]>o&&this.block(s,o+this.K.h,a)&&(d=null)}else{let v=Yl.filter(([R,S])=>this.open(s+R,o,a+S)&&!(this.from&&this.from[0]===s+R&&this.from[1]===a+S)),x=this.dir&&v.some(([R,S])=>R===this.dir[0]&&S===this.dir[1])&&Math.random()<.82?this.dir:v[Math.floor(Math.random()*v.length)]||Yl.find(([R,S])=>this.open(s+R,o,a+S));x&&(this.dir=x,d=[s+x[0],o,a+x[1]])}if(!d)return this.stuck+=n,!1;this.from=[s,a],this.next=d,this.nt=0}this.stuck=0;let[c,l,h]=this.next;for(let d=0;d<this.K.h;d++){let _=this.block(c,l+d,h);if(_&&(c!==s||h!==a)){if(!t||!this.K.bash||_.tough===1/0)return this.next=null,!1;this.turn(c+.5-this.x,h+.5-this.z,n);let v=s+.5+(c-s)*(.42-this.K.r*.5),x=a+.5+(h-a)*(.42-this.K.r*.5);return this.x+=(v-this.x)*Math.min(1,n*4),this.z+=(x-this.z)*Math.min(1,n*4),this.nt=0,this.cool<=0&&(this.cool=.75,this.swing=1,i.bash(c,l+d,h,this.K.bash*.75,this)),i.nav.f&&Math.random()<n*.7&&(this.next=null),!0}}let u=c+.5,f=h+.5,p=u-this.x,m=f-this.z,y=Math.hypot(p,m),g=e*(this.slow>0?.4:1);if(this.turn(p,m,n)<1.4||y<.3){let d=Math.min(y,g*n);y>.001&&(this.x+=p/y*d,this.z+=m/y*d),this.gait+=d}return l>this.y+.2&&(this.y+=Math.min(l-this.y,n*5)),this.nt+=n,(y<.08||this.nt>2.5)&&(this.next=null),!0}open(t,e,n){for(let s=0;s<this.K.h;s++)if(this.block(t,e+s,n))return!1;let i=this.G.world;return i.get(t,e-1,n)===A.water||i.get(t,e,n)===A.water?!1:!!this.block(t,e-1,n)}rush(t,e){let n=this.G.player,i=n.x-this.x,s=n.z-this.z,o=Math.hypot(i,s);if(this.turn(i,s,e,12),o>.75){let a=t*e,c=this.x+i/o*a,l=this.z+s/o*a;this.solid(c,this.y,l)||(this.x=c,this.z=l,this.gait+=a)}this.next=null}update(t){let e=this.G,n=e.player,i=this.K;this.t+=t,this.st+=t,this.cool-=t,this.hurtT=Math.max(0,this.hurtT-t),this.swing=Math.max(0,this.swing-t*2.4),this.slow=Math.max(0,this.slow-t);let s=this.far();if(this.d=s,s>62)return this.die(!0);let o=this.gait;if(this.stun>0?this.stun-=t:this.kind==="dust"?this.dust(t,s):i.water?this.swim(t,s):this.think(t,s),this.dead||(i.water||this.fall(t),this.tiles(t),this.dead))return;this.moved=this.gait-o,this.step+=this.moved;let a=this.kind==="boss"?1.3:this.kind==="stool"?.45:this.kind==="dust"?.5:.95;this.step>a&&(this.step=0,this.kind!=="paper"&&e.snd.at("foot",this,this.act==="hunt"?1:.6,this.kind),this.kind==="boss"&&s<16&&e.shake(.5*(1-s/16))),this.pose(t)}tiles(t){let e=this.G,n=e.world,i=Math.floor(this.x),s=Math.floor(this.y+.1),o=Math.floor(this.z);if(this.tt=(this.tt||0)-t,this.tt>0||this.kind==="dust")return;this.tt=.4;let a=n.get(i,s,o);if(a===A.shock&&n.meta(i,s,o)&4&&(this.hurt(9,0,0,"shock"),this.stun=.28,e.snd.at("zap",this,1),e.spark(this.x,this.y+.4,this.z,"#70d8ff")),a===A.spikes){this.hurt(6,0,0,"spikes"),this.slow=1.2;let c=n.meta(i,s,o);Math.random()<.16&&(n.set(i,s,o,0),e.puff(i+.5,s+.2,o+.5,"#b98a4c",8,.2))}}bite(t,e){let n=this.G,i=this.K,s=n.player;return e<i.r+1.15&&Math.abs(s.y-this.y)<1.9&&this.cool<=0&&(this.kind!=="tenant"||this.sees())?(this.cool=i.rate,this.swing=1,n.snd.at("bite",this,1,this.kind),setTimeout(()=>{!this.dead&&this.far()<i.r+1.7&&n.mode==="play"&&n.hurt(i.dmg*(1+n.floor*.1),this)},190),!0):e<i.r+.95}target(){let t=this.G,e=t.player;return t.decoy&&Math.hypot(t.decoy[0]-this.x,t.decoy[2]-this.z)<34&&this.kind!=="boss"?["d",[t.decoy]]:this.raid&&t.raidGoal?["r",[[e.x,e.y,e.z],t.raidGoal]]:["p",[[e.x,e.y,e.z]]]}think(t,e){let n=this.G,i=this.K,s=n.player;if(this.kind==="paper")return this.creep(t,e);let o=this.kind==="listener";if(n.creative)this.act==="hunt"&&(this.act="roam");else if(this.act!=="hunt"&&(this.seen-=t,this.seen<=0)){this.seen=.25;let a=0;if(!o){let c=n.world.light(s.x,s.y+1,s.z,Zl),l=Math.max(c[0],c[1],c[2],c[3]*n.grid)/255;a=s.lamp?17:s.crouch?3.2+l*4:5+l*8,Math.sin(this.yaw)*(s.x-this.x)+Math.cos(this.yaw)*(s.z-this.z)<0&&e>3&&(a*=.45)}(this.raid||e<a&&this.sees())&&this.spot()}if(this.act==="hunt"){let[a,c]=this.target(),l=n.nav.field(a+i.h,c,i.h),h=e<2.4&&Math.abs(s.y-this.y)<1.2&&a!=="d"&&this.sees();this.bite(t,e)?this.turn(s.x-this.x,s.z-this.z,t,10):h?this.rush(i.hunt,t):this.walk(l,i.hunt*(this.raid&&e>24?1.3:1),t),a==="r"&&this.gnaw(t),!this.raid&&!o&&(e<14&&this.sees()?this.lost=0:this.lost+=t,this.lost>9&&(this.act="roam",this.st=0,this.next=null,n.snd.at("lose",this,1))),o&&(this.lost+=t,this.lost>6&&(this.act="roam",this.st=0,this.next=null)),this.stuck>6&&(this.stuck=0,this.next=null,e>9&&this.die(!0))}else this.st>4+this.id%5&&this.act==="roam"?(this.act="idle",this.st=0):this.act==="idle"&&this.st>1.5&&(this.act="roam",this.st=0),this.act==="roam"&&this.walk(null,i.roam,t)}gnaw(){let t=this.G,e=t.raidGoal;this.cool>0||!e||Math.hypot(e[0]-this.x,e[2]-this.z)<1.7&&Math.abs(e[1]-this.y)<2.5&&(this.cool=.8,this.swing=1,t.bash(Math.floor(e[0]),Math.floor(e[1]),Math.floor(e[2]),Math.max(2,this.K.bash*.5),this))}spot(){this.act="hunt",this.st=0,this.lost=0,this.next=null,(!this.raid||Math.random()<.3)&&this.G.snd.at("spot",this,1,this.kind),this.G.onspot?.(this)}hear(t,e,n,i){if(this.kind==="dust"||this.kind==="paper"||this.K.water||this.G.creative)return;let s=this.kind==="listener"?1.8:1;Math.hypot(this.x-t,this.z-n)>i*s||(this.act!=="hunt"&&this.spot(),this.lost=0)}creep(t,e){let n=this.G,i=n.player,s=this.K,o=n.inview(this.x,this.y+1.2,this.z,.9)&&this.sees()&&(i.lamp||n.lum(this.x,this.y+1,this.z)>.06||e<3);if(this.still=o,!n.creative&&(e<13&&!this.woke&&(e<7||!o)&&(this.woke=!0),!(!this.woke||e>26))){if(o){this.froze=(this.froze||0)+t;return}if(!this.bite(t,e)){let a=n.nav.field("p2",[[i.x,i.y,i.z]],2);e<2.6&&this.sees()?this.rush(s.hunt,t):this.walk(a,s.hunt,t)}Math.random()<t*2&&n.snd.at("peel",this,.7)}}swim(t,e){let n=this.G,i=n.player,s=n.world,o=(h,u)=>s.get(Math.floor(h),3,Math.floor(u))===A.water||s.get(Math.floor(h),2,Math.floor(u))===A.water,a=e<11&&!n.creative&&(i.wet||e<6),c=(h,u)=>{let f=this.x+Math.sin(h)*(u*t+.3),p=this.z+Math.cos(h)*(u*t+.3);return o(f,p)?(this.x+=Math.sin(h)*u*t,this.z+=Math.cos(h)*u*t,this.gait+=u*t,!0):!1};if(a){this.act!=="hunt"&&(this.act="hunt",n.snd.at("spot",this,1,this.kind),n.onspot?.(this));let h=Math.atan2(i.x-this.x,i.z-this.z);if(this.turn(i.x-this.x,i.z-this.z,t),e>1&&(c(h,i.wet?3.3:2.2)||c(h+.8,2)||c(h-.8,2)),e<2.1&&this.cool<=0&&(this.cool=1.3,this.swing=1,n.snd.at("bite",this,1,this.kind),n.hurt(this.K.dmg,this),!i.wet)){let u=Math.max(.5,e);i.vx+=(this.x-i.x)/u*7,i.vz+=(this.z-i.z)/u*7,i.vy=3}}else this.act="roam",this.wa=this.wa??Math.random()*6,c(this.wa,.9)||(this.wa+=1.7),this.turn(Math.sin(this.wa),Math.cos(this.wa),t,3);let l=a&&e<4&&!i.wet?3.3:i.wet&&a?Math.max(1,Math.min(3.1,i.y-.3)):2.35+Math.sin(this.t)*.15;this.y+=(l-this.y)*t*2.5}dust(t,e){let n=this.G,i=n.player,s=n.inv.held()?.k==="shroom";if(!this.tame){if(this.act==="flee"){let o=Math.atan2(this.x-i.x,this.z-i.z);this.away(o,4.4,t),this.st>2.5&&(this.act="roam");return}if(e<7&&s){this.turn(i.x-this.x,i.z-this.z,t),e>1.3&&this.rush(2.2,t);return}if(e<4&&!i.crouch&&i.speed>2.4){this.act="flee",this.st=0,n.snd.at("squeak",this,1);return}this.st%6<3.4&&this.walk(null,1.1,t);return}if(this.sit){this.turn(i.x-this.x,i.z-this.z,t,2);return}if(e>26){this.x=i.x,this.z=i.z,this.y=i.y+.2,this.next=null;return}if(this.sniff=(this.sniff||0)-t,this.sniff<0&&(this.sniff=.8,n.ents.find(a=>a.kind!=="dust"&&!a.dead&&Math.hypot(a.x-i.x,a.z-i.z)<15&&(a.kind!=="paper"||a.woke))&&this.t-(this.barked||-9)>5&&(this.barked=this.t,n.snd.at("alarm",this,1),n.say("\u041F\u044B\u043B\u044C\u043D\u0438\u043A \u043F\u0438\u0449\u0438\u0442: \u0440\u044F\u0434\u043E\u043C \u0447\u0443\u0436\u043E\u0439.",1800)),this.want=n.items.find(a=>a.age>.8&&Math.hypot(a.x-this.x,a.z-this.z)<9&&Math.abs(a.y-this.y)<1.5)),this.want&&!this.want.dead){let o=this.want,a=Math.hypot(o.x-this.x,o.z-this.z);if(this.turn(o.x-this.x,o.z-this.z,t),a<.7)n.grab(o,!0),this.want=null,n.snd.at("squeak",this,1);else{let c=4.4*t,l=this.x+(o.x-this.x)/a*c,h=this.z+(o.z-this.z)/a*c;this.solid(l,this.y,h)?this.want=null:(this.x=l,this.z=h,this.gait+=c)}return}e>2.4?this.walk(n.nav.field("p1",[[i.x,i.y,i.z]],1),e>7?5:3.4,t):this.next=null}away(t,e,n){for(let i of[0,.7,-.7,1.5,-1.5]){let s=this.x+Math.sin(t+i)*e*n,o=this.z+Math.cos(t+i)*e*n;if(!this.solid(s+Math.sin(t+i)*.2,this.y,o+Math.cos(t+i)*.2)){this.x=s,this.z=o,this.gait+=e*n,this.turn(Math.sin(t+i),Math.cos(t+i),n);return}}}pose(t){let{p:e,root:n,t:i}=this,s=this.G;n.position.set(this.x,this.y,this.z),n.rotation.y=this.yaw;let o=s.world.light(this.x,this.y+Math.min(1.2,this.K.tall*.6),this.z,Zl);for(let h of this.mats){let u=h.uniforms;u.uL.value.set(o[0]/255,o[1]/255,o[2]/255,o[3]/255),u.uHurt.value=this.hurtT>0?.8:0}let a=Math.min(1,(this.moved||0)/Math.max(t,.001)/1.2);this.mv=(this.mv||0)+(a-(this.mv||0))*Math.min(1,t*9);let c=this.mv,l=Math.sin(this.swing*Math.PI);if(e.legR&&e.shinR){let h=this.gait*(this.kind==="boss"?2.3:3.1),u=this.act==="hunt"?1:0;this.hh=(this.hh||0)+(u-(this.hh||0))*Math.min(1,t*4);let f=this.hh;if(this.K.water){e.body.rotation.x=f*.5+Math.sin(i*1.3)*.08;for(let[m,y]of[["R",0],["L",Math.PI]])e["leg"+m].rotation.x=.25+Math.sin(i*4+y)*.35,e["shin"+m].rotation.x=.2+Math.sin(i*4+y+1)*.2,e["arm"+m].rotation.x=-f*2.2+Math.sin(i*2+y)*.5*(1-f)-l,e["fore"+m].rotation.x=-.3-Math.sin(i*2+y)*.2;e.head.rotation.x=-f*.4;return}for(let[m,y]of[["R",0],["L",Math.PI]]){let g=Math.sin(h+y);e["leg"+m].rotation.x=g*.62*c,e["shin"+m].rotation.x=Math.max(0,Math.sin(h+y-1.5))*1*c+.06;let d=m==="R"?-1:1;e["arm"+m].rotation.x=-g*.5*c*(1-f*.7)-f*(1.15+Math.sin(i*5+y)*.12)-l*(m==="R"?1.2:.7),e["arm"+m].rotation.z=d*(.06+f*.12),e["fore"+m].rotation.x=-.18-f*.5+l*.5-Math.max(0,-g)*.3*c}e.body.rotation.x=.1+f*.22+(this.kind==="listener"?.22:0),e.body.position.y=e.body.userData.home.y-Math.abs(Math.cos(h))*.04*c,e.body.rotation.z=Math.sin(h)*.05*c;let p=s.player;if(this.kind==="listener")e.head.rotation.y=Math.sin(i*1.7)*.7*(1-f),e.head.rotation.x=-.2;else{let m=Math.atan2(p.x-this.x,p.z-this.z)-this.yaw,y=Math.atan2(Math.sin(m),Math.cos(m));e.head.rotation.y=this.d<14?Math.max(-1.2,Math.min(1.2,y)):Math.sin(i*.8)*.5,e.head.rotation.x=-e.body.rotation.x,e.head.rotation.z=Math.sin(i*2.1)*.06+(Math.sin(i*13)>.93?.3:0)}this.kind==="boss"&&(e.head.rotation.z=Math.sin(i*1.1)*.08)}else if(this.kind==="stool"){let h=this.gait*7;[0,Math.PI,Math.PI,0].forEach((u,f)=>{e["leg"+f].rotation.x=Math.sin(h+u)*.8*c,e["leg"+f].rotation.z=Math.cos(h+u)*.2*c}),e.body.position.y=.5+Math.abs(Math.sin(h))*.07*c+l*.3,e.body.rotation.x=l*.5,e.body.rotation.z=Math.sin(h)*.08*c}else if(this.kind==="dust"){let h=this.gait*11;e.body.position.y=e.body.userData.home.y+Math.abs(Math.sin(h))*.05*c+Math.sin(i*3)*.004,e.body.scale.setScalar(1+Math.sin(i*3)*.02),["legFR","legFL","legBR","legBL"].forEach((u,f)=>{e[u].rotation.x=Math.sin(h+(f%3?Math.PI:0))*.8*c})}else if(this.kind==="paper"){let h=this.woke&&!this.still?1:this.woke&&this.op||0;this.op=(this.op||0)+(h-(this.op||0))*Math.min(1,t*7);let u=this.op;e.face.visible=this.woke===!0;for(let f of["R","L"])e["arm"+f].visible=u>.05,e["arm"+f].rotation.x=-1.4*u-l*.6+Math.sin(this.gait*3+(f==="R"?0:3))*.3,e["fore"+f].rotation.x=-.4;e.body.rotation.z=this.still?e.body.rotation.z:Math.sin(this.gait*3.4)*.1}}},uu=(r,t,e,n,i=40)=>{let s=r.player,o=r.world,a=r.nav.field("p"+n,[[s.x,s.y,s.z]],n);for(let c=0;c<i;c++){let l=Math.random()*6.283,h=t+Math.random()*(e-t),u=Math.floor(s.x+Math.cos(l)*h),f=Math.floor(s.z+Math.sin(l)*h),p=St+1;if(Math.max(Math.abs(u-s.x),Math.abs(f-s.z))>28)continue;let m=!!o.get(u,p-1,f)&&o.get(u,p-1,f)!==A.water;for(let g=0;g<n;g++)o.get(u,p+g,f)&&(m=!1);if(!m)continue;let y=o.light(u,p,f,Zl);if(!(Math.max(y[0],y[1],y[2])>60)&&!(r.nav.at(a,u,p,f)<t||r.nav.at(a,u,p,f)===65535)&&!(o.see(u+.5,p+1,f+.5,s.x,s.y+s.eye,s.z)&&r.inview(u+.5,p+1,f+.5,1.3)&&(s.lamp||r.grid>.3)))return[u+.5,p,f+.5]}return null};var ma=new Set(Lt.filter(r=>r.conducts||r.tube||["radio","siren","bed","gate","bench","seat","bulb","lantern","door"].includes(r.key)).map(r=>r.id));ma.delete(A.gridlamp);var fu=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],pi=(r,t,e)=>r+","+t+","+e,ig=[[["wall",3],["carpet",2],["scrap",2],["board",2],["wire",1]],[["coal",4],["scrap",4],["conc",2]],[["tile",3],["glass",2],["scrap",2],["water",1]],[["paper",3],["wire",3],["scrap",2],["board",2]],[["plank",1]]],du={board:14,paper:4,card:5,coal:45,plank:55,cloth:6},ga=class{constructor(t){this.G=t,this.list=new Map,this.heads=new Map,this.reset()}reset(){this.list.clear();for(let t of this.heads.values())this.G.R.scene.remove(t);this.heads.clear(),this.dirty=!0,this.on=new Set,this.nets=[],this.t=0}tiles(){return this.G.s.tiles[this.G.floor]}tile(t,e,n,i){let s=this.tiles(),o=pi(t,e,n);return s[o]||(i?s[o]={}:null)}scan(t){for(let e=0;e<t.b.length;e++)if(ma.has(t.b[e])){let n=t.cx*16+(e&15),i=t.cz*16+(e>>4&15),s=e>>8;this.list.set(pi(n,s,i),{x:n,y:s,z:i,id:t.b[e],c:t.k}),this.dirty=!0}}unscan(t){for(let[e,n]of this.list)n.c===t.k&&(this.list.delete(e),this.unhead(e),this.dirty=!0)}change(t,e,n,i,s){let o=pi(t,e,n);if(ma.has(i)&&i!==s&&(this.list.delete(o),this.unhead(o),this.dirty=!0),ma.has(s)&&i!==s&&(this.list.set(o,{x:t,y:e,z:n,id:s,c:this.G.world.key(t>>4,n>>4)}),this.dirty=!0,s===A.gate&&this.gateOn(t,e,n)),(i===A.gridlamp||s===A.gridlamp)&&(this.dirty=!0),Lt[i].link||Lt[s].link||Lt[i].conducts||Lt[s].conducts||Lt[i].tube||Lt[s].tube)for(let[a,c,l]of fu){let h=this.G.world.chunk(t+a>>4,n+l>>4,!1);h&&(h.dirty=!0)}}kill(t,e,n){let i=this.G.world.get(t,e,n);i===A.gate&&this.gateOff(t,e,n),i===A.radio&&this.G.decoy&&this.G.decoy[3]===pi(t,e,n)&&(this.G.decoy=null);let s=this.G.s;i===A.seat&&s.seat&&s.seat[0]===this.G.floor&&s.seat[1]===t&&s.seat[3]===n&&(s.seat=null,this.G.say("\u0422\u0432\u043E\u0451 \u043A\u0440\u0435\u0441\u043B\u043E \u0441\u043B\u043E\u043C\u0430\u043B\u0438. \u041F\u043E\u0433\u0438\u0431\u043D\u0435\u0448\u044C, \u043E\u0447\u043D\u0451\u0448\u044C\u0441\u044F \u0432 \u043D\u0430\u0447\u0430\u043B\u0435 \u044D\u0442\u0430\u0436\u0430.",3200)),delete this.tiles()[pi(t,e,n)]}gates(){let t=this.G.s;return(t.gates||=[[],[],[],[],[]])[this.G.floor]}gateOn(t,e,n){let i=this.gates();if(i.some(o=>o&&o[0]===t&&o[1]===e&&o[2]===n))return;let s=i.findIndex((o,a)=>!o&&i[a^1]);if(s<0){for(s=0;i[s];)s++;i[s^1]===void 0&&s%2&&(s=s)}i[s]=[t,e,n],this.gateSync(s),this.G.say(i[s^1]?"\u0414\u0432\u0435\u0440\u0438 \u0441\u0432\u044F\u0437\u0430\u043D\u044B. \u0417\u0430\u0445\u043E\u0434\u0438.":"\u041E\u0434\u043D\u0430 \u0434\u0432\u0435\u0440\u044C \u0435\u0441\u0442\u044C. \u041F\u043E\u0441\u0442\u0430\u0432\u044C \u0432\u0442\u043E\u0440\u0443\u044E, \u0438 \u043E\u043D\u0438 \u0441\u0432\u044F\u0436\u0443\u0442\u0441\u044F.",2600)}gateOff(t,e,n){let i=this.gates(),s=i.findIndex(o=>o&&o[0]===t&&o[1]===e&&o[2]===n);s>=0&&(i[s]=null,this.gateSync(s))}gateSync(t){let e=this.gates(),n=this.G.world,i=e[t]&&e[t^1];setTimeout(()=>{for(let s of[e[t],e[t^1]])s&&n.get(...s)===A.gate&&n.set(s[0],s[1],s[2],A.gate,n.meta(...s)&3|(i?4:0))},0)}twin(t,e,n){let i=this.gates(),s=i.findIndex(o=>o&&o[0]===t&&o[1]===e&&o[2]===n);return s>=0?i[s^1]:null}flood(t){let e=new Set,n=[];for(let[i,s]of this.list){if(e.has(i)||!Lt[s.id][t])continue;let o=[],a=[s],c=0;for(e.add(i);a.length;){let l=a.shift();o.push(l);for(let[h,u,f]of fu){let p=l.x+h,m=l.y+u,y=l.z+f,g=pi(p,m,y);if(e.has(g))continue;let d=this.list.get(g);d&&Lt[d.id][t]?(e.add(g),a.push(d)):t==="conducts"&&l.id===A.cable&&this.G.world.get(p,m,y)===A.gridlamp&&(e.add(g),c++)}}n.push({m:o,lamps:c})}return n}rebuild(){this.dirty=!1,this.nets=this.flood("conducts"),this.pipes=this.flood("tube");for(let t of this.pipes)t.m=t.m.filter(e=>e.id!==A.tube)}bench(){let t=this.G.player;for(let e of this.list.values())if(e.id===A.bench&&Math.hypot(e.x+.5-t.x,e.y-t.y,e.z+.5-t.z)<4.6)return!0;return this.G.creative}home(t=7){let e=this.G.player,n={};for(let i of this.list.values())Math.hypot(i.x+.5-e.x,i.z+.5-e.z)<t&&(n[Lt[i.id].key]=1);return n}update(t){this.t+=t,this.dirty&&this.rebuild(),this.acc=(this.acc||0)+t;for(let[o,a]of this.list)a.id===A.turret&&this.turret(o,a,t);if(this.acc<.25)return;let e=this.acc,n=this.G,i=n.world;this.acc=0;let s=new Set;for(let o of this.nets){let a=o.lamps&&n.grid>.5?o.lamps*2:0,c=o.m.filter(m=>m.id===A.gen),l=o.m.filter(m=>Lt[m.id].need),h=o.m.find(m=>m.id===A.liftbtn),u=h?n.story.liftNeed():0,f=l.reduce((m,y)=>m+Lt[y.id].need,0)+(h&&n.story.lift?.called&&!n.story.lift.here?u:0);for(let m of c){let y=this.tile(m.x,m.y,m.z,!0);(y.fuel||0)<5&&this.refuel(m,y),y.fuel>0?(a+=10,f>0?(y.fuel=Math.max(0,y.fuel-e),m.run=1,m.s=(m.s||0)-e,m.s<=0&&(m.s=.3,n.snd.at("motor",{x:m.x,y:m.y,z:m.z},.8)),Math.random()<e*.6&&(n.noise(m.x+.5,m.y,m.z+.5,13),n.puff(m.x+.8,m.y+1.3,m.z+.8,"#5a5a58",2,.1,.7))):m.run=0):m.run=0}o.sup=a,o.need=f;let p=a;h&&(o.lift=a>=u,n.story.lift?.called&&!n.story.lift.here&&o.lift&&(p-=u));for(let m of l){let y=Lt[m.id].need;p>=y&&(p-=y,s.add(pi(m.x,m.y,m.z)))}h&&n.story.power(a,a>=u,h)}this.on=s;for(let[o,a]of this.list){let c=Lt[a.id];if(a.id===A.bulb||a.id===A.shock||a.id===A.press){let l=i.meta(a.x,a.y,a.z),h=l&3|(s.has(o)?4:0);h!==l&&i.set(a.x,a.y,a.z,a.id,h,!1)}a.id===A.drill&&s.has(o)&&this.drill(a,e),a.id===A.press&&s.has(o)&&this.press(a,e),a.id===A.siren&&this.siren(a),a.id===A.radio&&this.radio(o,a,e),a.id===A.bed&&this.grow(a,e)}}pipe(t){return this.pipes.find(e=>e.m.some(n=>n.x===t.x&&n.y===t.y&&n.z===t.z))}pull(t,e,n){let i=this.pipe(t);if(!i)return 0;let s=0;for(let o of i.m){if(o.id!==A.chest&&o.id!==A.drill&&o.id!==A.press)continue;let a=this.tile(o.x,o.y,o.z)?.inv;if(a){for(let c=0;c<a.length&&s<n;c++)if(a[c]?.k===e){let l=Math.min(n-s,a[c].n);a[c].n-=l,s+=l,a[c].n||(a[c]=null)}}}return s}stock(t,e){let n=this.pipe(t),i=0;if(n){for(let s of n.m)if(s.id===A.chest||s.id===A.drill||s.id===A.press)for(let o of this.tile(s.x,s.y,s.z)?.inv||[])o?.k===e&&(i+=o.n)}return i}put(t,e,n){for(let i of t)if(i?.k===e&&i.n<99){let s=Math.min(n,99-i.n);if(i.n+=s,n-=s,!n)return 0}for(let i=0;i<t.length;i++)if(!t[i])return t[i]={k:e,n},0;return n}send(t,e,n){let i=this.pipe(t);if(i){for(let o of i.m)if(o.id===A.chest){let a=this.tile(o.x,o.y,o.z,!0);if(n=this.put(a.inv||=Array(24).fill(null),e,n),!n)return 0}}let s=this.tile(t.x,t.y,t.z,!0);return this.put(s.inv||=Array(6).fill(null),e,n)}refuel(t,e){for(let n of["coal","paper","card","board","plank"])if(this.pull(t,n,1)){e.fuel=(e.fuel||0)+du[n];return}}drill(t,e){let n=this.G,i=this.tile(t.x,t.y,t.z,!0);if(i.p=(i.p||0)+e/6,t.s=(t.s||0)-e,t.s<=0&&(t.s=.5,n.snd.at("drill",{x:t.x,y:t.y,z:t.z},.5),Math.random()<.25&&n.noise(t.x+.5,t.y,t.z+.5,11)),Math.random()<.3&&n.puff(t.x+.5,t.y+.1,t.z+.5,"#8d7a4a",2,.4,.4),i.p>=1){i.p=0;let s=ig[n.floor],o=Math.random()*s.reduce((a,c)=>a+c[1],0);for(let[a,c]of s)if(o-=c,o<=0){this.send(t,a,1);break}}}press(t,e){let n=this.tile(t.x,t.y,t.z,!0),i=this.G;if(!n.rec)return;let s=nr.find(o=>o.key===n.rec);if(!n.busy){if(!Object.entries(s.need).every(([o,a])=>this.stock(t,o)>=a))return;for(let o in s.need)this.pull(t,o,s.need[o]);n.busy=1,n.p=0}n.p+=e/4,t.s=(t.s||0)-e,t.s<=0&&(t.s=1,i.snd.at("place",{x:t.x,y:t.y,z:t.z},.6,"metal")),n.p>=1&&(n.busy=0,this.send(t,s.key,s.n))}siren(t){let e=this.G,n=e.world,i=e.ents.some(o=>o.kind!=="dust"&&!o.dead&&Math.hypot(o.x-t.x-.5,o.z-t.z-.5)<10),s=n.meta(t.x,t.y,t.z)&3|(i?4:0);s!==n.meta(t.x,t.y,t.z)&&n.set(t.x,t.y,t.z,A.siren,s,!1),i&&(t.s=(t.s||0)+1,t.s%3===0&&e.snd.at("beep",{x:t.x,y:t.y,z:t.z},1))}radio(t,e,n){let i=this.G,s=i.world;if(!(s.meta(e.x,e.y,e.z)&4)){i.decoy?.[3]===t&&(i.decoy=null);return}let o=this.tile(e.x,e.y,e.z,!0);o.life=(o.life??70)-n,i.decoy=[e.x+.5,e.y,e.z+.5,t],e.s=(e.s||0)-n,e.s<=0&&(e.s=.33,i.snd.at("radio",{x:e.x,y:e.y,z:e.z},1)),Math.random()<n&&i.noise(e.x+.5,e.y,e.z+.5,24),o.life<=0&&(o.life=70,i.decoy=null,s.set(e.x,e.y,e.z,A.radio,s.meta(e.x,e.y,e.z)&3))}grow(t,e){let n=this.G,i=n.world,s=i.meta(t.x,t.y,t.z),o=s>>3;if(o<1||o>=3)return;let a=this.tile(t.x,t.y,t.z,!0);a.g=(a.g||0)+e*(n.lum(t.x,t.y+1,t.z)>.25?1:.4),a.g>42&&(a.g=0,i.set(t.x,t.y,t.z,A.bed,s&7|o+1<<3))}unhead(t){let e=this.heads.get(t);e&&(this.G.R.scene.remove(e),this.heads.delete(t))}turret(t,e,n){let i=this.G,s=this.heads.get(t);s||(s=new Jt(this.hg||=Ze([{b:[5,5,3,11,11,12],tex:"cast",tint:"#a5241c",glow:0},{b:[6.5,7,12,9.5,9.5,17],tex:"metal",tint:"#ffffff",glow:0},{b:[5.5,11,5,7,12.4,6.5],tex:"glow",tint:"#ff5030",glow:2}]),i.R.objMat()),s.position.set(e.x+.5,e.y+.72,e.z+.5),i.R.scene.add(s),this.heads.set(t,s),e.yaw=0,e.cool=0);let o=i.world.light(e.x+.5,e.y+1,e.z+.5,[0,0,0,0]);s.material.uniforms.uL.value.set(o[0]/255,o[1]/255,o[2]/255,o[3]/255);let a=this.on.has(t),c=this.tile(e.x,e.y,e.z,!0);e.cool-=n,(c.ammo||0)<12&&(e.look=(e.look||0)-n)<0&&(e.look=1,c.ammo=(c.ammo||0)+this.pull(e,"staple",24));let l=null,h=13;if(a&&c.ammo>0)for(let u of i.ents){if(u.kind==="dust"||u.dead||u.kind==="paper"&&!u.woke)continue;let f=Math.hypot(u.x-e.x-.5,u.z-e.z-.5);f<h&&i.world.see(e.x+.5,e.y+1,e.z+.5,u.x,u.y+u.K.tall*.6,u.z)&&(h=f,l=u)}if(l){let u=Math.atan2(l.x-e.x-.5,l.z-e.z-.5),f=u-e.yaw;if(f=Math.atan2(Math.sin(f),Math.cos(f)),e.yaw+=f*Math.min(1,n*9),s.rotation.y=e.yaw,Math.abs(f)<.2&&e.cool<=0){e.cool=.42,c.ammo--;let p=new z(e.x+.5+Math.sin(u)*.6,e.y+.75,e.z+.5+Math.cos(u)*.6),m=new z(l.x,l.y+l.K.tall*.55,l.z).sub(p).normalize();i.shoot(p,m,10,"turret"),i.snd.at("staple",p,1)}}else e.yaw+=a?Math.sin(this.t*.6+e.x)*n*.8:0,s.rotation.y=e.yaw;s.rotation.x=a?0:.35}use(t,e,n,i,s,o){let a=this.G,c=a.world,l=a.s,h=c.meta(e,n,i),u=a.inv.held(),f={x:e+.5,y:n+.5,z:i+.5};if(t==="loot"){let p=this.tile(e,n,i,!0);if(p.open)return a.say("\u041F\u0443\u0441\u0442\u043E.",900),!0;p.open=1,a.snd.at(s===A.locker||s===A.shelf?"door":"page",f,1);let y={...a.story.rich?.(e,n,i,s)||la(a.floor,l.seed,e,n,i,s===A.locker)};a.story.first&&(y.board=(y.board||0)+2);for(let g in y)a.give(g,y[g]);return a.stat.loot=(a.stat.loot||0)+1,!0}if(t==="door")return c.set(e,n,i,A.door,h^4),a.snd.at("door",f,1),a.noise(e,n,i,5),!0;if(t==="craft")return a.ui.open("craft"),!0;if(t==="chest"){let p=this.tile(e,n,i,!0);return p.inv||=Array(s===A.drill?6:24).fill(null),a.ui.open("chest",{inv:p.inv,name:o.name}),a.snd.at("door",f,.6),!0}if(t==="press")return a.ui.open("press",{t:this.tile(e,n,i,!0)}),!0;if(t==="seat"){l.seat=[a.floor,e,n,i];let p=a.player;return p.sit={x:e,y:n,z:i},p.x=e+.5,p.y=n+.57,p.z=i+.5,p.yaw=[0,1,2,3][h&3]*Math.PI/2,p.vx=p.vz=p.vy=0,a.say("\u0422\u0435\u043F\u0435\u0440\u044C \u044D\u0442\u043E \u0442\u0432\u043E\u0451 \u043C\u0435\u0441\u0442\u043E. \u0421\u0438\u0434\u044F, \u0442\u044B \u043B\u0435\u0447\u0438\u0448\u044C\u0441\u044F, \u0430 \u0432\u0440\u0435\u043C\u044F \u0438\u0434\u0451\u0442 \u0431\u044B\u0441\u0442\u0440\u0435\u0435.",3200),a.save(),!0}if(t==="gen"){let p=this.tile(e,n,i,!0),m=u&&du[u.k];if(m){let g=Math.min(u.n,Math.max(1,Math.ceil((400-(p.fuel||0))/m)));if((p.fuel||0)>395)return a.say("\u0411\u0430\u043A \u043F\u043E\u043B\u043D\u044B\u0439.",1200),!0;p.fuel=(p.fuel||0)+m*g,a.inv.use(g),a.snd.at("place",f,1,"metal")}let y=this.nets.find(g=>g.m.some(d=>d.x===e&&d.y===n&&d.z===i));return a.say(p.fuel>0?`\u0422\u043E\u043F\u043B\u0438\u0432\u0430 \u043D\u0430 ${Math.ceil(p.fuel)} \u0441. \u0422\u043E\u043A: ${y?.need||0} \u0438\u0437 ${y?.sup||10}.`:"\u0411\u0430\u043A \u043F\u0443\u0441\u0442\u043E\u0439. \u0412\u043E\u0437\u044C\u043C\u0438 \u0432 \u0440\u0443\u043A\u0443 \u0434\u043E\u0441\u043A\u0438, \u0443\u0433\u043E\u043B\u044C \u0438\u043B\u0438 \u0431\u0443\u043C\u0430\u0433\u0443 \u0438 \u043D\u0430\u0436\u043C\u0438 \u0435\u0449\u0451 \u0440\u0430\u0437.",2600),!0}if(t==="turret"){let p=this.tile(e,n,i,!0),m=Math.min(60,a.inv.count("staple"));return m&&(a.inv.take("staple",m),p.ammo=(p.ammo||0)+m,a.snd.at("place",f,1,"metal"),a.ui.bar()),a.say(`\u0421\u043A\u043E\u0431 \u0432 \u0442\u0443\u0440\u0435\u043B\u0438: ${p.ammo||0}.${this.on.has(pi(e,n,i))?"":" \u041D\u0435\u0442 \u0442\u043E\u043A\u0430."}`,2e3),!0}if(t==="radio")return c.set(e,n,i,A.radio,h^4),a.snd.at("click",f,1),!0;if(t==="bed"){let p=h>>3;return p>=3?(c.set(e,n,i,A.bed,h&7),a.give("shroom",2+Math.floor(Math.random()*2)),a.give("spore",1+Math.floor(Math.random()*2)),a.snd.play("pick")):p?a.say(a.lum(e,n+1,i)>.25?"\u0413\u0440\u0438\u0431\u044B \u0440\u0430\u0441\u0442\u0443\u0442.":"\u0413\u0440\u0438\u0431\u044B \u0440\u0430\u0441\u0442\u0443\u0442, \u043D\u043E \u0431\u0435\u0437 \u0441\u0432\u0435\u0442\u0430 \u043C\u0435\u0434\u043B\u0435\u043D\u043D\u043E.",1500):a.inv.take("spore",1)?(c.set(e,n,i,A.bed,h&7|8),a.snd.at("place",f,1,"soft"),a.ui.bar()):a.say("\u041D\u0443\u0436\u043D\u044B \u0441\u043F\u043E\u0440\u044B. \u041E\u043D\u0438 \u0435\u0441\u0442\u044C \u0443 \u0434\u0438\u043A\u0438\u0445 \u0433\u0440\u0438\u0431\u043E\u0432 \u0438 \u0432 \u043A\u043E\u0440\u043E\u0431\u043A\u0430\u0445.",1900),!0}if(t==="cooler"){let p=this.tile(e,n,i,!0);return(p.n||0)>=3?(a.say("\u041A\u0443\u043B\u0435\u0440 \u043F\u0443\u0441\u0442\u043E\u0439.",1200),!0):(p.n=(p.n||0)+1,a.snd.play("bub"),a.give("water",1),!0)}if(t==="bag"){let p=this.tile(e,n,i);return p?.inv&&(p.inv=p.inv.filter(m=>{let y=a.inv.add(m.k,m.n);return m.n=y,y>0})),p?.inv?.length?a.say("\u041D\u0435 \u0432\u0441\u0451 \u0432\u043B\u0435\u0437\u043B\u043E.",1500):(this.kill(e,n,i),c.set(e,n,i,0),l.bag=null,a.say("\u0412\u0435\u0449\u0438 \u0441\u043D\u043E\u0432\u0430 \u043F\u0440\u0438 \u0442\u0435\u0431\u0435.",1500)),a.snd.play("pick"),a.ui.bar(),!0}return t==="vend"?(a.ui.open("vend"),!0):a.story.use(t,e,n,i,s,h)}};var mn=270,Zn=18,ya=95,sg=[6,8,10,12],pu=[60,75,80,90],Jn=[["\u041B\u0438\u0441\u0442 \u0438\u0437 \u0442\u0435\u0442\u0440\u0430\u0434\u0438","\u042F \u0441\u0447\u0438\u0442\u0430\u043B \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u044B: \u0432\u043E\u0441\u0435\u043C\u044C \u0440\u0430\u0437 \u043D\u0430\u043F\u0440\u0430\u0432\u043E, \u0438 \u0441\u043D\u043E\u0432\u0430 \u0442\u0430 \u0436\u0435 \u043A\u043E\u043C\u043D\u0430\u0442\u0430. \u041F\u043E\u0442\u043E\u043C \u043F\u0440\u043E\u0431\u0438\u043B \u0441\u0442\u0435\u043D\u0443, \u0438 \u043A\u043E\u043C\u043D\u0430\u0442\u0430 \u0441\u0442\u0430\u043B\u0430 \u0434\u0440\u0443\u0433\u043E\u0439. \u0421\u0442\u0435\u043D\u044B \u0442\u0443\u0442 \u043D\u0435 \u0433\u043B\u0430\u0432\u043D\u044B\u0435. \u0413\u043B\u0430\u0432\u043D\u044B\u0439 \u0442\u043E\u0442, \u0443 \u043A\u043E\u0433\u043E \u043B\u043E\u043C."],["\u041E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435","\u0423\u0432\u0430\u0436\u0430\u0435\u043C\u044B\u0435 \u0436\u0438\u043B\u044C\u0446\u044B! \u041D\u0430\u043F\u043E\u043C\u0438\u043D\u0430\u0435\u043C: \u043E\u0442\u0431\u043E\u0439 \u0432 23:00. \u041F\u043E\u0441\u043B\u0435 \u043E\u0442\u0431\u043E\u044F \u0441\u0432\u0435\u0442 \u043E\u0442\u043A\u043B\u044E\u0447\u0430\u0435\u0442\u0441\u044F \u043D\u0430 \u0432\u0441\u0451\u043C \u044D\u0442\u0430\u0436\u0435. \u041F\u0440\u043E\u0441\u044C\u0431\u0430 \u043D\u0435 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0442\u044C \u0442\u0435\u043C, \u043A\u0442\u043E \u0441\u0442\u0443\u0447\u0438\u0442. \u0423\u043F\u0440\u0430\u0432\u0434\u043E\u043C."],["\u0417\u0430\u043F\u0438\u0441\u043A\u0430 \u043D\u0430 \u043E\u0431\u043E\u044F\u0445","\u041E\u043D\u0438 \u0438\u0434\u0443\u0442 \u043D\u0430 \u0441\u0432\u0435\u0442 \u0438 \u043D\u0430 \u0448\u0443\u043C. \u0413\u0435\u043D\u0435\u0440\u0430\u0442\u043E\u0440 \u0441\u043B\u044B\u0448\u043D\u043E \u0437\u0430 \u0434\u0432\u0435 \u043A\u043E\u043C\u043D\u0430\u0442\u044B. \u041E\u0431\u043B\u043E\u0436\u0438 \u0435\u0433\u043E \u043A\u043E\u0432\u0440\u043E\u043B\u0438\u043D\u043E\u043C, \u0438 \u0441\u0442\u0430\u043D\u0435\u0442 \u0442\u0438\u0448\u0435."],["\u0421\u043C\u0435\u0442\u0430, \u043B\u0438\u0441\u0442 3","\u041A\u0430\u0431\u0435\u043B\u044C \u043C\u043E\u0436\u043D\u043E \u0431\u0440\u043E\u0441\u0438\u0442\u044C \u043E\u0442 \u0433\u0435\u043D\u0435\u0440\u0430\u0442\u043E\u0440\u0430 \u043A \u043B\u0438\u0444\u0442\u0443. \u0410 \u043C\u043E\u0436\u043D\u043E \u0432\u0440\u0435\u0437\u0430\u0442\u044C\u0441\u044F \u0432 \u043A\u0430\u0437\u0451\u043D\u043D\u0443\u044E \u043B\u0430\u043C\u043F\u0443 \u043D\u0430 \u043F\u043E\u0442\u043E\u043B\u043A\u0435: \u0434\u0432\u0435 \u0435\u0434\u0438\u043D\u0438\u0446\u044B \u0442\u043E\u043A\u0430 \u0441 \u043A\u0430\u0436\u0434\u043E\u0439, \u043F\u043E\u043A\u0430 \u043D\u0435 \u043E\u0442\u0431\u043E\u0439."],["\u0427\u044C\u044F-\u0442\u043E \u043E\u0442\u043A\u0440\u044B\u0442\u043A\u0430","\u0421\u0442\u0443\u043B\u044C\u044F. \u041F\u043E\u0447\u0435\u043C\u0443 \u0432 \u043F\u0443\u0441\u0442\u044B\u0445 \u043A\u043E\u043C\u043D\u0430\u0442\u0430\u0445 \u0441\u0442\u043E\u043B\u044C\u043A\u043E \u0441\u0442\u0443\u043B\u044C\u0435\u0432? \u041E\u0434\u0438\u043D \u044F \u0442\u043E\u0447\u043D\u043E \u043D\u0435 \u0441\u0442\u0430\u0432\u0438\u043B."],["\u041F\u0440\u043E\u0442\u043E\u043A\u043E\u043B \u0441\u043E\u0431\u0440\u0430\u043D\u0438\u044F","\u0421\u043B\u0443\u0448\u0430\u043B\u0438: \u043E \u043D\u0435\u0437\u0430\u043A\u043E\u043D\u043D\u043E\u0439 \u043F\u0435\u0440\u0435\u043F\u043B\u0430\u043D\u0438\u0440\u043E\u0432\u043A\u0435. \u041F\u043E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u043B\u0438: \u0441\u043D\u043E\u0441\u0438\u0442\u044C. \u041A\u0430\u0436\u0434\u044B\u0439 \u0442\u0440\u0435\u0442\u0438\u0439 \u043E\u0442\u0431\u043E\u0439 \u0423\u043F\u0440\u0430\u0432\u0434\u043E\u043C \u0434\u0435\u043B\u0430\u0435\u0442 \u043E\u0431\u0445\u043E\u0434 \u043B\u0438\u0447\u043D\u043E. \u0423\u0437\u043D\u0430\u0442\u044C \u0435\u0433\u043E \u043B\u0435\u0433\u043A\u043E, \u0432\u043C\u0435\u0441\u0442\u043E \u043B\u0438\u0446\u0430 \u0443 \u043D\u0435\u0433\u043E \u043B\u0430\u043C\u043F\u0430."],["\u0414\u0435\u0442\u0441\u043A\u0438\u0439 \u0440\u0438\u0441\u0443\u043D\u043E\u043A","\u041D\u0430\u0440\u0438\u0441\u043E\u0432\u0430\u043D \u0441\u0435\u0440\u044B\u0439 \u043F\u0443\u0448\u0438\u0441\u0442\u044B\u0439 \u043A\u043E\u043C\u043E\u043A \u0438 \u0433\u0440\u0438\u0431. \u041F\u043E\u0434\u043F\u0438\u0441\u0430\u043D\u043E: \xAB\u041E\u043D \u0445\u043E\u0434\u0438\u0442 \u0437\u0430 \u043C\u043D\u043E\u0439 \u0438 \u043D\u043E\u0441\u0438\u0442 \u043C\u043D\u0435 \u0433\u0432\u043E\u0437\u0434\u0438\xBB."],["\u0416\u0443\u0440\u043D\u0430\u043B \u0441\u0430\u043D\u0442\u0435\u0445\u043D\u0438\u043A\u0430","\u0421\u043B\u0443\u0445\u0430\u0447 \u0441\u043B\u0435\u043F\u043E\u0439. \u042F \u0441\u0442\u043E\u044F\u043B \u0432 \u043C\u0435\u0442\u0440\u0435 \u0438 \u043D\u0435 \u0434\u044B\u0448\u0430\u043B, \u043E\u043D \u043F\u0440\u043E\u0448\u0451\u043B \u043C\u0438\u043C\u043E. \u041F\u043E\u0442\u043E\u043C \u0443 \u043C\u0435\u043D\u044F \u0432 \u043A\u0430\u0440\u043C\u0430\u043D\u0435 \u0437\u0430\u0437\u0432\u0435\u043D\u0435\u043B\u0438 \u043A\u043B\u044E\u0447\u0438."],["\u041F\u0430\u043C\u044F\u0442\u043A\u0430 \u043F\u043B\u043E\u0432\u0446\u0430","\u0412 \u0431\u0430\u0441\u0441\u0435\u0439\u043D\u0430\u0445 \u0433\u043B\u0443\u0431\u043E\u043A\u043E. \u041E\u043D\u0430 \u0436\u0438\u0432\u0451\u0442 \u043D\u0430 \u0434\u043D\u0435 \u0438 \u043D\u0430 \u0431\u0435\u0440\u0435\u0433 \u043D\u0435 \u0432\u044B\u0445\u043E\u0434\u0438\u0442. \u041D\u043E \u0440\u0443\u043A\u0438 \u0443 \u043D\u0435\u0451 \u0434\u043B\u0438\u043D\u043D\u0435\u0435, \u0447\u0435\u043C \u043A\u0430\u0436\u0435\u0442\u0441\u044F."],["\u041E\u0431\u0440\u044B\u0432\u043E\u043A \u043F\u043B\u0430\u043D\u0430","\u041D\u0430\u0434 \u043F\u043E\u0442\u043E\u043B\u043E\u0447\u043D\u043E\u0439 \u043F\u043B\u0438\u0442\u043A\u043E\u0439 \u0435\u0441\u0442\u044C \u043C\u0435\u0441\u0442\u043E. \u0422\u0430\u043C \u043D\u0435 \u0431\u044B\u0432\u0430\u0435\u0442 \u0436\u0438\u043B\u044C\u0446\u043E\u0432, \u0437\u0430\u0442\u043E \u0431\u044B\u0432\u0430\u044E\u0442 \u043A\u043E\u0440\u043E\u0431\u043A\u0438. \u041D\u0443\u0436\u043D\u0430 \u043B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0438 \u043B\u043E\u043C."],["\u041F\u0438\u0441\u044C\u043C\u043E \u0431\u0435\u0437 \u0430\u0434\u0440\u0435\u0441\u0430","\u0414\u0432\u0435 \u043E\u0434\u0438\u043D\u0430\u043A\u043E\u0432\u044B\u0435 \u0434\u0432\u0435\u0440\u0438 \u0440\u0430\u0431\u043E\u0442\u0430\u044E\u0442 \u043A\u0430\u043A \u043E\u0434\u043D\u0430. \u042F \u043F\u043E\u0441\u0442\u0430\u0432\u0438\u043B \u043F\u0435\u0440\u0432\u0443\u044E \u0434\u043E\u043C\u0430, \u0432\u0442\u043E\u0440\u0443\u044E \u0443 \u043B\u0438\u0444\u0442\u0430. \u0422\u0435\u043F\u0435\u0440\u044C \u044F \u043D\u0438\u0433\u0434\u0435 \u043D\u0435 \u0431\u044B\u0432\u0430\u044E \u043F\u043E\u0434\u043E\u043B\u0433\u0443."],["\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u044F\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430","\u041D\u0430\u0432\u0435\u0440\u0445\u0443 \u0435\u0441\u0442\u044C \u043B\u044E\u043A. \u0428\u0430\u0445\u0442\u0430 \u043F\u0443\u0441\u0442\u0430\u044F, \u043B\u0435\u0441\u0442\u043D\u0438\u0446 \u043D\u0435\u0442. \u041D\u043E \u0443 \u043C\u0435\u043D\u044F \u043F\u043E\u043B\u043D\u044B\u0435 \u043A\u0430\u0440\u043C\u0430\u043D\u044B \u0441\u0442\u0435\u043D."]],xa=class{constructor(t){this.G=t,this.box=new Map}get s(){return this.G.s}enter(t){let e=this.s;this.lift=e.lift[t],this.pows={},this.spawnT=6,this.raidOn=!1,this.trial=null,this.ambT=4,this.G.raidGoal=null,this.G.decoy=null,this.G.gridTo=this.phase()==="night"?0:1,this.G.gl=this.G.gridTo,this.first=t===0&&!e.made.bench,this.goo&&(this.G.R.scene.remove(this.goo),this.goo=null),t===4&&this.shaft(),t===5&&(this.G.gridTo=this.G.gl=1,this.G.player.lamp=!1,["dark","low","hum"].forEach(n=>this.G.snd.set(n,0,1)),this.G.snd.set("air",.02,1),this.G.say("\u0423\u0442\u0440\u043E. \u041F\u0430\u0445\u043D\u0435\u0442 \u043A\u0440\u0430\u0441\u043A\u043E\u0439 \u0438 \u0447\u044C\u0438\u043C-\u0442\u043E \u0443\u0436\u0438\u043D\u043E\u043C.",4200))}revive(){let t=this.s;this.phase()!=="day"&&(t.t=20),this.raidOn=!1,this.lift?.called&&!this.lift.here&&(this.lift.called=0),t.floor===4&&(t.edits[4]={},t.tiles[4]={},this.gs=0,this.ate=4)}phase(t=this.s.t){return t<mn?"day":t<mn+Zn?"dusk":"night"}clock(){let t=this.s.t,n=(t<mn+Zn?7+t/(mn+Zn)*16:23+(t-mn-Zn)/ya*8)%24;return String(Math.floor(n)).padStart(2,"0")+":"+String(Math.floor(n%1*6)*10).padStart(2,"0")}isRaid(t=this.s.night){return t%(this.s.level?2:3)===0&&t>0}update(t){let e=this.G,n=this.s,i=e.player;if(n.floor===5)return;if(n.floor===4)return this.shaftStep(t);if(this.trial)return this.trialStep(t);let s=this.phase(),o=this.lift?.called&&!this.lift.here;(!o||s==="night")&&(n.t+=t*(i.sit&&!o?6:1)),e.creative&&(n.t=Math.min(n.t,mn-5));let a=this.phase();if(s==="day"&&a==="dusk"&&(e.snd.play("siren"),e.say(this.isRaid(n.night+1)?"\u0421\u043A\u043E\u0440\u043E \u043E\u0442\u0431\u043E\u0439, \u0438 \u0441\u0435\u0433\u043E\u0434\u043D\u044F \u043E\u0431\u0445\u043E\u0434. \u0423\u043F\u0440\u0430\u0432\u0434\u043E\u043C \u0438\u0434\u0451\u0442 \u043B\u0438\u0447\u043D\u043E.":"\u0421\u043A\u043E\u0440\u043E \u043E\u0442\u0431\u043E\u0439. \u0421\u0432\u0435\u0442 \u043F\u043E\u0433\u0430\u0441\u043D\u0435\u0442, \u0437\u0430\u043A\u0440\u044B\u0432\u0430\u0439\u0441\u044F.",5200),i.sit=null),a==="dusk"?e.flick=Math.random()<.12?.25:1:e.flick=this.flickT>0&&Math.random()<.3?.1:1,this.flickT=Math.max(0,(this.flickT||0)-t),s!=="night"&&a==="night"&&(n.night++,e.gridTo=0,e.snd.play("off"),this.spawnT=3,this.bossed=!1,i.sit=null,e.say(`\u041E\u0442\u0431\u043E\u0439 ${n.night}.`,2400)),n.t>=mn+Zn+ya&&(n.t=0,e.gridTo=1,e.snd.play("lamps"),e.snd.play("good"),n.lived=(n.lived||0)+1,e.say(`\u041F\u043E\u0434\u044A\u0451\u043C. \u041E\u0442\u0431\u043E\u0435\u0432 \u043F\u0435\u0440\u0435\u0436\u0438\u0442\u043E: ${n.lived}.`,3200),this.dawn=12,e.give("token",1+n.floor),e.save()),this.dawn>0){this.dawn-=t;for(let c of e.ents)c.kind!=="dust"&&(c.night||c.kind==="boss")&&(!e.inview(c.x,c.y+1,c.z,1)||!c.sees()||this.dawn<1)&&(e.puff(c.x,c.y+1,c.z,"#3a2f24",10,.4),c.die(!0))}this.populate(t,a),this.lifting(t),this.haunt(t),this.auto(t),this.ambient(t,a)}ambient(t,e){let n=this.G,i=n.snd,s=n.player,o=this.s.floor,a=Math.min(1,n.lum(s.x,s.y+2,s.z)*1.6);i.set("hum",n.grid>.4?.012+a*.03:0,.15),i.set("dark",n.grid>.4?.012:.055,1.2),i.set("low",[.02,.05,.03,.025][o]||.03,2),i.set("air",o===2?.05:o===1?.035:.012,2)}hostile(){return this.G.ents.filter(t=>t.kind!=="dust"&&!t.dead&&!t.ghost)}spawn(t,e,n,i={}){let s=this.G;if(t==="swimmer")return this.swimmer();let a=uu(s,e,n,t==="stool"||t==="dust"?1:2);if(!a)return null;let c=new sn(s,t,...a,i);return s.ents.push(c),c}swimmer(){let t=this.G,e=t.player,n=t.world;for(let i=0;i<60;i++){let s=Math.random()*6.3,o=9+Math.random()*18,a=Math.floor(e.x+Math.cos(s)*o),c=Math.floor(e.z+Math.sin(s)*o);if(n.get(a,3,c)===A.water&&n.get(a,2,c)===A.water){let l=new sn(t,"swimmer",a+.5,2.3,c+.5);return t.ents.push(l),l}}return null}kindFor(){let t=this.s.floor,e=Math.random(),n=this.s.night;return t===0?n<2?e<.6?"tenant":"stool":e<.45?"tenant":e<.8?"stool":"paper":t===1?e<.4?"listener":e<.7?"stool":"tenant":t===2?e<.5?"tenant":"stool":e<.4?"tenant":e<.75?"stool":"paper"}populate(t,e){let n=this.G,i=this.s;if(n.creative)return;this.spawnT-=t;let s=this.hostile(),o=i.night,a=i.floor;if(this.lift?.called&&!this.lift.here){if(this.spawnT<=0&&this.powered){this.spawnT=13-a;let l=1+(a>1?1:0)+(Math.random()<.5?1:0);for(let h=0;h<l&&s.length+h<9;h++){let u=this.spawn(this.kindFor(),15,25,{raid:!0,night:!0});u&&u.spot()}}return}if(e==="night"){let l=Math.min(3+o,10)+a+(i.level||0);if(this.isRaid()&&!this.bossed&&i.t>mn+Zn+12){let h=this.spawn("boss",18,26,{raid:!0,night:!0})||this.spawn("boss",12,27,{raid:!0,night:!0});h&&(this.bossed=!0,h.spot(),n.say("\u041E\u0431\u0445\u043E\u0434.",2400))}if(this.spawnT<=0&&(this.spawnT=Math.max(4.5,11-o*.8-a),s.length<l)){let h=this.spawn(this.kindFor(),14,25,{night:!0});h&&Math.random()<.55+o*.06&&(h.raid=!0)}}else if(this.spawnT<=0){this.spawnT=11;let l=(a===0?o?1+Math.min(2,o>>1):0:2)+(a===1?1:0);s.filter(h=>!h.K.water).length<l&&this.spawn(this.kindFor(),19,27),a===2&&s.filter(h=>h.K.water).length<3&&this.swimmer(),a!==2&&i.time>70&&n.ents.filter(h=>h.kind==="dust"&&!h.tame).length<1&&Math.random()<.5&&this.spawn("dust",9,20)}if(this.chairT=(this.chairT||0)-t,this.chairT<0&&(o>0||i.time>200||a>0)){this.chairT=.4;let l=n.player,h=n.world,u=Math.floor(l.x),f=Math.floor(l.z),p=Math.floor(l.y+.1);for(let m=f-3;m<=f+3;m++)for(let y=u-3;y<=u+3;y++)if(h.get(y,p,m)===A.chair&&vs(y,p,m,i.seed^8)<.34){let g=h.meta(y,p,m)&3;h.set(y,p,m,0);let d=new sn(n,"stool",y+.5,p,m+.5,{yaw:[Math.PI,-Math.PI/2,0,Math.PI/2][g]});n.ents.push(d),d.spot(),i.said.stool||(i.said.stool=1,n.say("\u042D\u0442\u043E \u043D\u0435 \u0441\u0442\u0443\u043B!",1800))}}}haunt(t){let e=this.G,n=this.s,i=e.player;if(!e.creative&&(!n.said.first&&n.floor===0&&n.time>58&&this.out()&&n.stat.built>1&&(n.said.first=1,this.flickT=2.2,e.snd.play("lamps"),setTimeout(()=>{let s=this.spawn("tenant",11,20,{hp:55})||this.spawn("tenant",7,26,{hp:55});s&&(s.spot(),this.firstE=s),e.say("\u041E\u043D \u0442\u0435\u0431\u044F \u0432\u0438\u0434\u0438\u0442. \u0417\u0430\u043B\u043E\u0436\u0438 \u043F\u0440\u043E\u0445\u043E\u0434 \u0431\u043B\u043E\u043A\u0430\u043C\u0438 \u0438\u043B\u0438 \u0431\u0435\u0439 \u043B\u043E\u043C\u043E\u043C.",5200)},1500)),this.madT=(this.madT??14)-t,n.mind<38&&this.madT<=0)){this.madT=7+Math.random()*12;let s=Math.random(),o=i.yaw+Math.PI+(Math.random()-.5),a={x:i.x-Math.sin(o)*3,y:i.y,z:i.z-Math.cos(o)*3};if(s<.25)e.snd.at("knock",a,1);else if(s<.5)e.snd.at("whisper",a,1.4);else if(s<.72)[0,450,900,1300].forEach((c,l)=>setTimeout(()=>e.snd.at("foot",{x:a.x*(1-l*.15)+i.x*l*.15,y:i.y,z:a.z*(1-l*.15)+i.z*l*.15},1,"tenant"),c));else{let c=e.look();for(let l=8;l>3;l-=.7){let h=i.x+c.x*l,u=i.z+c.z*l,f=e.world;if(!f.get(Math.floor(h),St+1,Math.floor(u))&&!f.get(Math.floor(h),St+2,Math.floor(u))&&f.see(i.x,i.y+1.5,i.z,h,St+2,u)){let p=new sn(e,"tenant",h,St+1,u,{ghost:!0,yaw:Math.atan2(-c.x,-c.z)});p.update=function(m){this.t+=m,this.d=this.far(),this.pose(m),(this.t>(this.t0||=this.t)+1.3||this.d<3)&&(e.snd.play("sting"),this.die(!0))},e.ents.push(p);break}}}}}out(){let t=this.G.player;return Math.max(Math.abs(t.x-8.5),Math.abs(t.z-8.5))>7}placed(t){t==="seat"&&this.s.seat==null&&this.G.say("\u041F\u0440\u0438\u0441\u044F\u0434\u044C \u0432 \u043A\u0440\u0435\u0441\u043B\u043E (E), \u0447\u0442\u043E\u0431\u044B \u043E\u043D\u043E \u0441\u0442\u0430\u043B\u043E \u0442\u0432\u043E\u0438\u043C \u043C\u0435\u0441\u0442\u043E\u043C.",2800)}made(t){this.s.made[t]=(this.s.made[t]||0)+1,t==="bench"&&(this.first=!1)}nest(){let t=this.G;t.snd.play("gong"),t.say("\u0413\u043D\u0435\u0437\u0434\u043E \u0440\u0430\u0437\u043E\u0440\u0435\u043D\u043E.",2200);for(let e=0;e<3;e++)this.spawn("stool",9,20)?.spot()}liftNeed(){return sg[this.s.floor]||99}power(t,e,n){(this.pows||={})[(n.x>>4)+","+(n.z>>4)]={sup:t,ok:e,t:this.G.time}}powAt(t,e){let n=this.pows?.[(Math.floor(t)>>4)+","+(Math.floor(e)>>4)];return n&&this.G.time-n.t<.8?n:null}get powered(){let t=this.lift?.at;return this.G.creative||!!(t&&this.powAt(t[0],t[1])?.ok)}liftPos(){let t=this.s;if(this.lift?.at)return this.lift.at;let e=Bi(t.floor,t.seed,"lift")[0];return e?[e[0]*at+8.5,e[1]*at+12.5]:null}lifting(t){let e=this.lift,n=this.G;!e?.called||e.here||(this.powered?(e.left-=t,this.ls=(this.ls||0)-t,this.ls<=0&&(this.ls=1.3,n.snd.at("lift",{x:e.at[0],y:St+3,z:e.at[1]-3},1.4)),e.left<=0&&this.arrive()):(this.ws=(this.ws||0)-t)<=0&&(this.ws=7,n.say("\u041B\u0438\u0444\u0442 \u0441\u0442\u043E\u0438\u0442: \u043D\u0435\u0442 \u0442\u043E\u043A\u0430.",2200)))}arrive(){let t=this.lift,e=this.G,n=e.world;t.here=1;let i=Math.floor(t.at[0]/at)*at,s=Math.floor(t.at[1]/at)*at;for(let o=St+1;o<St+4;o++)for(let a=7;a<=9;a++)n.set(i+a,o,s+10,0);n.set(i+10,St+2,s+10,A.liftbtn,4),e.raidGoal=null,e.snd.at("ding",{x:t.at[0],y:St+2,z:t.at[1]-2},2),e.say("\u041B\u0438\u0444\u0442 \u043F\u0440\u0438\u0435\u0445\u0430\u043B. \u0417\u0430\u0445\u043E\u0434\u0438.",4e3),this.hostile().forEach(o=>{o.raid=!1}),e.save()}inCab(){let t=this.G.player,e=this.s,n=(t.x%at+at)%at,i=(t.z%at+at)%at,s=$n(e.floor,e.seed,Math.floor(t.x/at),Math.floor(t.z/at)),o=n>7&&n<10&&i>7&&i<10&&t.y<St+3;return s==="lift"&&this.lift?.here&&o?"down":s==="start"&&e.floor>0&&e.floor<4&&o?"up":null}ride(t){let e=this.G;if(e.fade)return;e.fade=1,e.snd.play("door"),e.snd.play("lift",1.5),e.mode="ride";let n=this.s.floor;setTimeout(()=>{let i=this.s,s=t<n&&i.lift[t]?.at;e.player.lamp=!1,e.enter(t,s?{x:Math.floor(s[0]/at)*at+8.5,y:St+1,z:Math.floor(s[1]/at)*at+8.6,yaw:Math.PI}:null),e.fade=0,e.mode="play",e.snd.play("ding"),e.save(),e.ui.card(Be[t])},900)}use(t,e,n,i,s,o){let a=this.G,c=this.s,l=a.world;if(t==="lift"){let h=this.lift,u=c.floor;if($n(u,c.seed,e>>4,i>>4)==="start")return a.ui.open("lift"),!0;if(h.here)return a.say("\u041B\u0438\u0444\u0442 \u0443\u0436\u0435 \u0437\u0434\u0435\u0441\u044C. \u0417\u0430\u0445\u043E\u0434\u0438 \u0432\u043D\u0443\u0442\u0440\u044C.",1600),!0;if(h.called)return a.say(`\u041B\u0438\u0444\u0442 \u0435\u0434\u0435\u0442: ${Math.ceil(h.left)} \u0441.`,1400),!0;if(!a.creative){if(u===1&&Object.keys(c.valves).length<3)return a.snd.play("no"),a.say(`\u041D\u0435\u0442 \u0434\u0430\u0432\u043B\u0435\u043D\u0438\u044F. \u041E\u0442\u043A\u0440\u043E\u0439 \u0432\u0435\u043D\u0442\u0438\u043B\u0438 \u0432 \u043A\u043E\u0442\u0435\u043B\u044C\u043D\u044B\u0445: ${Object.keys(c.valves).length} \u0438\u0437 3.`,3e3),!0;if(u===2&&!a.inv.count("liftkey")&&!c.said.key)return a.snd.play("no"),a.say("\u0412 \u043F\u0430\u043D\u0435\u043B\u0438 \u0434\u044B\u0440\u0430 \u0432\u043C\u0435\u0441\u0442\u043E \u043A\u043D\u043E\u043F\u043A\u0438. \u041A\u043D\u043E\u043F\u043A\u0430 \u0443\u0442\u043E\u043D\u0443\u043B\u0430 \u0432 \u0433\u043B\u0443\u0431\u043E\u043A\u043E\u043C \u0431\u0430\u0441\u0441\u0435\u0439\u043D\u0435.",3400),!0;if(u===3&&Object.keys(c.stamps).length<3)return a.snd.play("no"),a.say(`\u041D\u0443\u0436\u043D\u044B \u0442\u0440\u0438 \u043F\u0435\u0447\u0430\u0442\u0438. \u0415\u0441\u0442\u044C ${Object.keys(c.stamps).length}.`,2600),!0;if(u===3){let g=a.inv.a.reduce((d,_)=>d+(_&&le[_.k].block!=null&&!Lt[le[_.k].block].model?_.n:0),0);if(g<70)return a.snd.play("no"),a.say(`\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0439 \u043B\u0438\u0444\u0442 \u0438\u0434\u0451\u0442 \u0432 \u0448\u0430\u0445\u0442\u0443 \u0431\u0435\u0437 \u043B\u0435\u0441\u0442\u043D\u0438\u0446. \u041D\u0443\u0436\u043D\u043E 70 \u0431\u043B\u043E\u043A\u043E\u0432 \u043F\u0440\u0438 \u0441\u0435\u0431\u0435, \u0435\u0441\u0442\u044C ${g}.`,4600),!0}}let p=this.powAt(e,i);if(!p?.ok&&!a.creative)return a.snd.play("empty"),a.say(`\u041B\u0438\u0444\u0442\u0443 \u043D\u0443\u0436\u043D\u043E ${this.liftNeed()} \u0435\u0434\u0438\u043D\u0438\u0446 \u0442\u043E\u043A\u0430, \u0441\u0435\u0439\u0447\u0430\u0441 ${p?p.sup:0}. \u041F\u043E\u0441\u0442\u0430\u0432\u044C \u0433\u0435\u043D\u0435\u0440\u0430\u0442\u043E\u0440 \u0432\u043F\u043B\u043E\u0442\u043D\u0443\u044E \u043A \u0448\u0430\u0445\u0442\u0435 \u0438\u043B\u0438 \u043F\u0440\u043E\u0442\u044F\u043D\u0438 \u043A\u0430\u0431\u0435\u043B\u044C.`,4600),!0;u===2&&a.inv.take("liftkey",1)&&(c.said.key=1,a.ui.bar()),Object.assign(h,{called:1,left:a.creative?3:pu[u],at:[(e>>4)*at+8.5,(i>>4)*at+12.5]});let m=a.nets.nets.find(g=>g.m.some(d=>d.x===e&&d.y===n&&d.z===i)),y=m?.m.find(g=>g.id===A.gen);return a.raidGoal=y?[y.x+.5,y.y,y.z+.5]:null,this.spawnT=5,a.snd.play("gong"),a.say(a.creative?"\u041B\u0438\u0444\u0442 \u0435\u0434\u0435\u0442.":`\u041B\u0438\u0444\u0442 \u0435\u0434\u0435\u0442 ${pu[u]} \u0441\u0435\u043A\u0443\u043D\u0434, \u0438 \u044D\u0442\u043E \u0441\u043B\u044B\u0448\u0438\u0442 \u0432\u0435\u0441\u044C \u044D\u0442\u0430\u0436. \u0414\u0435\u0440\u0436\u0438 \u0442\u043E\u043A.`,a.creative?1500:4800),!0}if(t==="note"){let h=Jn[c.notes.length%Jn.length],u=c.notes.length;return u<Jn.length&&c.notes.push(u),l.set(e,n,i,0),a.snd.play("page"),a.ui.open("note",{title:h[0],text:h[1]}),u<Jn.length&&a.give("token",1),!0}if(t==="valve"){let h=(e>>4)+","+(i>>4);if(c.valves[h])return a.say("\u042D\u0442\u043E\u0442 \u0432\u0435\u043D\u0442\u0438\u043B\u044C \u0443\u0436\u0435 \u043E\u0442\u043A\u0440\u044B\u0442.",1200),!0;c.valves[h]=1,l.set(e,n,i,A.valve,o|4),a.snd.play("gong"),a.noise(e,n,i,30);let u=Object.keys(c.valves).length;return a.say(u<3?`\u041F\u0430\u0440 \u043F\u043E\u0448\u0451\u043B. \u0412\u0435\u043D\u0442\u0438\u043B\u0438: ${u} \u0438\u0437 3.`:"\u0414\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0435\u0441\u0442\u044C. \u0422\u0435\u043F\u0435\u0440\u044C \u043B\u0438\u0444\u0442\u0443 \u043D\u0443\u0436\u0435\u043D \u0442\u043E\u043B\u044C\u043A\u043E \u0442\u043E\u043A.",3e3),this.spawn("listener",12,24)?.spot(),!0}return t==="home"?(this.win(),!0):t==="term"?this.term(e,n,i):!1}rich(t,e,n,i){let s=this.s,o=$n(s.floor,s.seed,t>>4,n>>4);if(s.floor===2&&o==="deep"&&i===A.locker&&!s.said.gotkey)return s.said.gotkey=1,{liftkey:1,token:3};if(o==="vault"&&i===A.locker){let a=fi(t,7,n,s.seed)%6;return[{battery:2,token:4},{stapler:1,staple:24},{scrap:8,wire:5},{turret:1,staple:30},{camera:1,battery:1},{reinf:12,token:3}][a]}return null}term(t,e,n){let i=this.G,s=this.s,o=$n(s.floor,s.seed,t>>4,n>>4);if(o==="hall")return i.ui.open("ask",{title:"\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u0436\u0438\u043B\u044C\u0446\u0430",text:s.stamps["hall"+s.floor]?"\u0422\u044B \u0443\u0436\u0435 \u043F\u0440\u043E\u0448\u0451\u043B \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0443 \u043D\u0430 \u044D\u0442\u043E\u043C \u044D\u0442\u0430\u0436\u0435. \u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C \u0440\u0430\u0434\u0438 \u0436\u0435\u0442\u043E\u043D\u043E\u0432?":"\u0421\u0435\u0439\u0447\u0430\u0441 \u0442\u044B \u043E\u043A\u0430\u0436\u0435\u0448\u044C\u0441\u044F \u0432 \u043A\u043E\u0440\u0438\u0434\u043E\u0440\u0435. \u0417\u0430\u043F\u043E\u043C\u043D\u0438 \u0435\u0433\u043E. \u0415\u0441\u043B\u0438 \u0432\u0441\u0451 \u043A\u0430\u043A \u0431\u044B\u043B\u043E, \u0438\u0434\u0438 \u0432\u043F\u0435\u0440\u0451\u0434. \u0415\u0441\u043B\u0438 \u0447\u0442\u043E-\u0442\u043E \u0438\u0437\u043C\u0435\u043D\u0438\u043B\u043E\u0441\u044C, \u043F\u043E\u0432\u043E\u0440\u0430\u0447\u0438\u0432\u0430\u0439 \u043D\u0430\u0437\u0430\u0434. \u041D\u0443\u0436\u043D\u043E \u043F\u044F\u0442\u044C \u0432\u0435\u0440\u043D\u044B\u0445 \u043E\u0442\u0432\u0435\u0442\u043E\u0432 \u043F\u043E\u0434\u0440\u044F\u0434.",yes:"\u041D\u0430\u0447\u0430\u0442\u044C",act:()=>this.startTrial()}),!0;let a=(c,l,h)=>{if(s.stamps[c])return i.ui.open("note",{title:"\u0422\u0435\u0440\u043C\u0438\u043D\u0430\u043B",text:"\u041F\u0435\u0447\u0430\u0442\u044C \u0443\u0436\u0435 \u0432\u044B\u0434\u0430\u043D\u0430. \u041E\u0447\u0435\u0440\u0435\u0434\u044C \u0438\u0434\u0451\u0442 \u0434\u0430\u043B\u044C\u0448\u0435."});if(!l)return i.ui.open("note",{title:"\u0422\u0435\u0440\u043C\u0438\u043D\u0430\u043B",text:h});s.stamps[c]=1,i.give("stamp",1),i.snd.play("gong"),i.ui.open("note",{title:"\u0422\u0435\u0440\u043C\u0438\u043D\u0430\u043B",text:"\u041F\u0440\u043E\u0432\u0435\u0440\u0435\u043D\u043E. \u041F\u0435\u0447\u0430\u0442\u044C \u0432\u044B\u0434\u0430\u043D\u0430. \u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439."}),i.save()};return o==="registry"?a("home",s.home3,"\u0420\u0435\u0435\u0441\u0442\u0440 \u0436\u0438\u043B\u044C\u044F. \u041F\u0435\u0447\u0430\u0442\u044C \u0432\u044B\u0434\u0430\u0451\u0442\u0441\u044F \u0442\u0435\u043C, \u0443 \u043A\u043E\u0433\u043E \u043D\u0430 \u044D\u0442\u043E\u043C \u044D\u0442\u0430\u0436\u0435 \u0435\u0441\u0442\u044C \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0430: \u043A\u0440\u0435\u0441\u043B\u043E, \u0434\u0432\u0435\u0440\u044C \u0438 \u0433\u043E\u0440\u044F\u0449\u0430\u044F \u043B\u0430\u043C\u043F\u0430 \u0440\u044F\u0434\u043E\u043C \u0441 \u043D\u0438\u043C. \u041E\u0431\u0443\u0441\u0442\u0440\u043E\u0439 \u0435\u0451, \u043F\u0440\u0438\u0441\u044F\u0434\u044C \u0432 \u043A\u0440\u0435\u0441\u043B\u043E \u0438 \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0439\u0441\u044F."):o==="office"&&a("photo",Object.keys(s.photos).length>=4,`\u041B\u0438\u0447\u043D\u044B\u0435 \u0434\u0435\u043B\u0430. \u0421\u0434\u0430\u0439 \u0441\u043D\u0438\u043C\u043A\u0438 \u0447\u0435\u0442\u044B\u0440\u0451\u0445 \u0440\u0430\u0437\u043D\u044B\u0445 \u0436\u0438\u043B\u044C\u0446\u043E\u0432. \u0421\u0435\u0439\u0447\u0430\u0441 \u0441\u0434\u0430\u043D\u043E: ${Object.keys(s.photos).length}. \u0424\u043E\u0442\u043E\u0430\u043F\u043F\u0430\u0440\u0430\u0442 \u0435\u0441\u0442\u044C \u0432 \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0435 \u0438 \u043D\u0430 \u0432\u0435\u0440\u0441\u0442\u0430\u043A\u0435.`),!0}auto(t){let e=this.G,n=this.s,i=e.player;if(this.au=(this.au||0)-t,!(this.au>0)){if(this.au=.5,i.sit&&n.floor===3){let s=e.nets.home(6);s.door&&(s.bulb&&e.lum(i.x,i.y+1,i.z)>.2||s.lantern)&&(n.home3||(n.home3=1,e.say("\u041A\u0432\u0430\u0440\u0442\u0438\u0440\u0430 \u0433\u043E\u0442\u043E\u0432\u0430. \u041F\u0435\u0447\u0430\u0442\u044C \u0436\u0434\u0451\u0442 \u0432 \u0440\u0435\u0435\u0441\u0442\u0440\u0435.",3e3)))}if(!n.plan[n.floor]){let s=e.aim;s&&s.id===A.wall&&e.world.meta(s.x,s.y,s.z)>100&&s.t<4&&(n.plan[n.floor]=1,e.snd.play("good"),e.say("\u041F\u043B\u0430\u043D \u044D\u0432\u0430\u043A\u0443\u0430\u0446\u0438\u0438 \u0443 \u0442\u0435\u0431\u044F. \u041B\u0438\u0444\u0442 \u043E\u0442\u043C\u0435\u0447\u0435\u043D \u043D\u0430 \u043A\u0430\u0440\u0442\u0435.",3600),e.save())}}}quest(){let t=this.G,e=this.s,n=e.floor,i=t.inv,s=this.lift;if(t.creative)return{t:"\u0421\u0442\u0440\u043E\u0439 \u0447\u0442\u043E \u0445\u043E\u0447\u0435\u0448\u044C. \u0416\u0438\u043B\u044C\u0446\u044B \u043D\u0435 \u0442\u0440\u043E\u0433\u0430\u044E\u0442."};if(this.trial)return{t:`\u041A\u043E\u0440\u0438\u0434\u043E\u0440: ${this.trial.ok} \u0438\u0437 5. \u0411\u0435\u0437 \u043F\u0435\u0440\u0435\u043C\u0435\u043D \u0438\u0434\u0438 \u0432\u043F\u0435\u0440\u0451\u0434, \u0441 \u043F\u0435\u0440\u0435\u043C\u0435\u043D\u043E\u0439 \u043D\u0430\u0437\u0430\u0434.`};if(n===5)return{t:"\u041A\u0432\u0430\u0440\u0442\u0438\u0440\u0430 37. \u0422\u044B \u0434\u043E\u043C\u0430."};if(n===4)return{t:`\u0421\u0442\u0440\u043E\u0439 \u0432\u0432\u0435\u0440\u0445, \u043A \u043B\u044E\u043A\u0443. \u041E\u0441\u0442\u0430\u043B\u043E\u0441\u044C ${Math.max(0,Math.round(72-t.player.y))} \u043C.`};if(this.inCab()==="down")return{t:"\u041D\u0430\u0436\u043C\u0438 E, \u0438 \u043B\u0438\u0444\u0442 \u043F\u043E\u0435\u0434\u0435\u0442."};if(s?.here)return{t:"\u0417\u0430\u0439\u0434\u0438 \u0432 \u043B\u0438\u0444\u0442.",go:this.liftPos()};if(s?.called)return{t:this.powered?`\u0414\u0435\u0440\u0436\u0438 \u0442\u043E\u043A \u0443 \u043B\u0438\u0444\u0442\u0430: ${Math.ceil(s.left)} \u0441.`:"\u0412\u0435\u0440\u043D\u0438 \u043B\u0438\u0444\u0442\u0443 \u0442\u043E\u043A.",go:this.liftPos()};if(n===0){if(!i.count("crowbar"))return{t:"\u041F\u043E\u0434\u043D\u0438\u043C\u0438 \u043B\u043E\u043C."};if(!e.stat.broken)return{t:t.touch?"\u0420\u0430\u0437\u0431\u0435\u0439 \u0441\u0442\u0435\u043D\u0443: \u0434\u0435\u0440\u0436\u0438 \xAB\u0411\u0438\u0442\u044C\xBB.":"\u0420\u0430\u0437\u0431\u0435\u0439 \u0441\u0442\u0435\u043D\u0443: \u0434\u0435\u0440\u0436\u0438 \u043B\u0435\u0432\u0443\u044E \u043A\u043D\u043E\u043F\u043A\u0443 \u043C\u044B\u0448\u0438."};if(!this.out()&&!e.made.bench){let o=i.held(),a=o&&le[o.k].block!=null;return{t:i.a.some(l=>l&&le[l.k].block!=null)?a?t.touch?"\u041F\u043E\u0441\u0442\u0440\u043E\u0439 \u043C\u043E\u0441\u0442 \u0447\u0435\u0440\u0435\u0437 \u044F\u043C\u0443: \u043F\u043E\u0434\u043E\u0439\u0434\u0438 \u043A \u043A\u0440\u0430\u044E, \xAB\u0421\u0442\u0430\u0432\u0438\u0442\u044C\xBB.":"\u041F\u043E\u0441\u0442\u0440\u043E\u0439 \u043C\u043E\u0441\u0442 \u0447\u0435\u0440\u0435\u0437 \u044F\u043C\u0443: \u043F\u043E\u0434\u043E\u0439\u0434\u0438 \u043A \u043A\u0440\u0430\u044E \u0438 \u0436\u043C\u0438 Q \u0438\u043B\u0438 \u043F\u0440\u0430\u0432\u0443\u044E \u043A\u043D\u043E\u043F\u043A\u0443.":t.touch?"\u0412\u043E\u0437\u044C\u043C\u0438 \u0431\u043B\u043E\u043A \u0432 \u0440\u0443\u043A\u0443: \u043D\u0430\u0436\u043C\u0438 \u043D\u0430 \u043D\u0435\u0433\u043E \u0432\u043D\u0438\u0437\u0443.":"\u0412\u043E\u0437\u044C\u043C\u0438 \u0431\u043B\u043E\u043A \u0432 \u0440\u0443\u043A\u0443: \u043A\u043E\u043B\u0435\u0441\u043E \u0438\u043B\u0438 \u0446\u0438\u0444\u0440\u0430 2.":"\u041D\u0430\u0431\u0435\u0440\u0438 \u0435\u0449\u0451 \u0431\u043B\u043E\u043A\u043E\u0432 \u043E\u0442 \u0441\u0442\u0435\u043D\u044B."}}return e.made.bench?e.lived?e.plan[0]?!e.made.gen&&!Object.values(this.pows).some(o=>o.sup)?{t:"\u0421\u043E\u0431\u0435\u0440\u0438 \u0433\u0435\u043D\u0435\u0440\u0430\u0442\u043E\u0440: 8 \u043C\u0435\u0442\u0430\u043B\u043B\u043E\u043B\u043E\u043C\u0430 \u0438 3 \u043F\u0440\u043E\u0432\u043E\u0434\u0430."}:{t:"\u0414\u0430\u0439 \u043B\u0438\u0444\u0442\u0443 6 \u0435\u0434\u0438\u043D\u0438\u0446 \u0442\u043E\u043A\u0430 \u0438 \u043D\u0430\u0436\u043C\u0438 \u043A\u043D\u043E\u043F\u043A\u0443.",go:this.liftPos()}:{t:"\u041D\u0430\u0439\u0434\u0438 \u043F\u043B\u0430\u043D \u044D\u0432\u0430\u043A\u0443\u0430\u0446\u0438\u0438.",go:this.at("plan")}:{t:this.phase()==="day"?"\u041F\u043E\u0441\u0442\u0440\u043E\u0439 \u0443\u043A\u0440\u044B\u0442\u0438\u0435 \u0434\u043E \u043E\u0442\u0431\u043E\u044F: \u0441\u0442\u0435\u043D\u044B, \u0434\u0432\u0435\u0440\u044C, \u0441\u0432\u0435\u0442.":"\u041F\u0435\u0440\u0435\u0436\u0438\u0432\u0438 \u043E\u0442\u0431\u043E\u0439."}:{t:`\u0421\u0434\u0435\u043B\u0430\u0439 \u0432\u0435\u0440\u0441\u0442\u0430\u043A: ${Math.min(6,i.count("board"))} \u0438\u0437 6 \u0434\u043E\u0441\u043E\u043A. \u0420\u0430\u0437\u0431\u0438\u0440\u0430\u0439 \u0441\u0442\u043E\u043B\u044B \u0438 \u0441\u0442\u0443\u043B\u044C\u044F, \u0441\u043C\u0435\u0442\u0430 \u043D\u0430 ${t.touch?"\u043A\u043D\u043E\u043F\u043A\u0435 \u0441 \u0441\u0443\u043C\u043A\u043E\u0439":"E"}.`}}if(!e.plan[n])return{t:"\u041D\u0430\u0439\u0434\u0438 \u043F\u043B\u0430\u043D \u044D\u0432\u0430\u043A\u0443\u0430\u0446\u0438\u0438.",go:this.at("plan")};if(n===1){let o=Object.keys(e.valves).length;return o<3?{t:`\u041E\u0442\u043A\u0440\u043E\u0439 \u0432\u0435\u043D\u0442\u0438\u043B\u0438 \u0432 \u043A\u043E\u0442\u0435\u043B\u044C\u043D\u044B\u0445: ${o} \u0438\u0437 3.`,go:this.near("boiler",a=>!e.valves[a])}:{t:"\u0414\u0430\u0439 \u043B\u0438\u0444\u0442\u0443 8 \u0435\u0434\u0438\u043D\u0438\u0446 \u0442\u043E\u043A\u0430 \u0438 \u043D\u0430\u0436\u043C\u0438 \u043A\u043D\u043E\u043F\u043A\u0443.",go:this.liftPos()}}return n===2?!e.said.key&&!i.count("liftkey")?{t:"\u0414\u043E\u0441\u0442\u0430\u043D\u044C \u043A\u043D\u043E\u043F\u043A\u0443 \u043B\u0438\u0444\u0442\u0430 \u0441\u043E \u0434\u043D\u0430 \u0433\u043B\u0443\u0431\u043E\u043A\u043E\u0433\u043E \u0431\u0430\u0441\u0441\u0435\u0439\u043D\u0430.",go:this.at("deep")}:{t:"\u0414\u0430\u0439 \u043B\u0438\u0444\u0442\u0443 10 \u0435\u0434\u0438\u043D\u0438\u0446 \u0442\u043E\u043A\u0430 \u0438 \u043D\u0430\u0436\u043C\u0438 \u043A\u043D\u043E\u043F\u043A\u0443.",go:this.liftPos()}:e.stamps.hall3?e.stamps.home?e.stamps.photo?{t:"\u0414\u0430\u0439 \u043B\u0438\u0444\u0442\u0443 12 \u0435\u0434\u0438\u043D\u0438\u0446 \u0442\u043E\u043A\u0430 \u0438 \u043D\u0430\u0436\u043C\u0438 \u043A\u043D\u043E\u043F\u043A\u0443.",go:this.liftPos()}:{t:`\u041F\u0435\u0447\u0430\u0442\u044C 3: \u0441\u043D\u0438\u043C\u043A\u0438 \u0436\u0438\u043B\u044C\u0446\u043E\u0432, ${Math.min(4,Object.keys(e.photos).length)} \u0438\u0437 4.`,go:Object.keys(e.photos).length>=4?this.at("office"):null}:{t:e.home3?"\u041F\u0435\u0447\u0430\u0442\u044C 2: \u0437\u0430\u0431\u0435\u0440\u0438 \u0435\u0451 \u0432 \u0440\u0435\u0435\u0441\u0442\u0440\u0435.":"\u041F\u0435\u0447\u0430\u0442\u044C 2: \u043E\u0431\u0443\u0441\u0442\u0440\u043E\u0439 \u0437\u0434\u0435\u0441\u044C \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0443. \u041A\u0440\u0435\u0441\u043B\u043E, \u0434\u0432\u0435\u0440\u044C, \u043B\u0430\u043C\u043F\u0430.",go:e.home3?this.at("registry"):null}:{t:"\u041F\u0435\u0447\u0430\u0442\u044C 1: \u043F\u0440\u043E\u0439\u0434\u0438 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0443 \u0432 \u043A\u043E\u0440\u0438\u0434\u043E\u0440\u0435.",go:this.at("hall")}}at(t){let e=Bi(this.s.floor,this.s.seed,t)[0];return e?[e[0]*at+8,e[1]*at+8]:null}near(t,e){let n=this.G.player,i=null,s=1e9;for(let[o,a]of Bi(this.s.floor,this.s.seed,t))if(e(o+","+a)){let c=Math.hypot(o*at+8-n.x,a*at+8-n.z);c<s&&(s=c,i=[o*at+8,a*at+8])}return i}startTrial(){let t=this.G,e=t.player;this.trial={ok:0,from:{x:e.x,y:e.y,z:e.z,yaw:e.yaw},v:0,used:[],n:0},t.ents.forEach(n=>{n.tame||n.die(!0)}),t.ents=t.ents.filter(n=>!n.dead),this.corridor(0),this.toStart(),t.warp=1,t.snd.play("portal"),t.say("\u0417\u0430\u043F\u043E\u043C\u0438\u043D\u0430\u0439. \u041F\u0435\u0440\u0432\u044B\u0439 \u0440\u0430\u0437 \u0432\u0441\u0451 \u043A\u0430\u043A \u043E\u0431\u044B\u0447\u043D\u043E.",3400)}toStart(){let t=this.G,e=t.player;Object.assign(e,{x:4096+3.5,y:St+1,z:8+((e.z%16+16)%16-8)*0+.5,vx:0,vz:0,vy:0}),e.yaw=-Math.PI/2;for(let n=0;n<8&&t.world.stream(e.x,e.z,200,1);n++);}corridor(t){let e=this.G.world,n=4096,i=6,s=10,o=34,a=Be[this.s.floor],c=A[a.wall],l=St+1,h={},u=(m,y,g,d,_=0)=>{h[m+","+y+","+g]=[d,_]};for(let m=0;m<=o;m++)for(let y=i-1;y<=s+1;y++)for(let g=St-1;g<=a.hy+1;g++){let d=y<=i||y>=s,_=m===0||m===o;u(m,g,y,g<St||g>a.hy||y<i||y>s||_?A.base:g===St?A[a.floor]:g===a.hy?A[a.ceil]:d?c:0)}for(let m=4;m<o;m+=5)u(m,a.hy,8,A.gridlamp);for(let m of[0,o])for(let y=7;y<10;y++)for(let g=l;g<l+3;g++)u(m,g,y,A.liftdoor);let f=A.wall;u(8,St+2,i,f,1),u(13,St+2,s,f,7),u(18,St+2,i,f,101),u(23,St+2,s,f,4),u(27,St+2,i,f,6),u(10,l,9,A.locker,0),u(10,l+1,9,A.part),u(15,l,7,A.chair,2),u(16,l,7,A.chair,2),u(20,l,9,A.cooler,0),u(20,l+1,9,A.part),u(25,l,7,A.table,2);let p={1:()=>u(15,l,7,0),2:()=>u(13,St+2,s,f,2),3:()=>u(14,a.hy,8,A.deadlamp),4:()=>{u(10,l,9,0),u(10,l+1,9,0),u(10,l,7,A.locker,2),u(10,l+1,7,A.part)},5:()=>{for(let m=l;m<a.hy;m++)for(let y=20;y<26;y++)h[y+","+m+","+i][1]===0&&u(y,m,i,A.wallr)},6:()=>{u(20,l,9,0),u(20,l+1,9,0)},7:()=>u(25,l+1,7,A.lantern),8:()=>{u(8,St+2,i,f,7),u(23,St+2,s,f,7),u(27,St+2,i,f,7)},9:()=>{u(17,l,7,A.chair,2),u(18,l,7,A.chair,2),u(19,l,7,A.chair,2)},10:()=>{this.watch=new sn(this.G,"tenant",n+31.5,l,8.5,{yaw:-Math.PI/2}),this.watch.update=function(m){this.t+=m,this.d=this.far(),this.pose(m)},this.G.ents.push(this.watch)},11:()=>u(12,l,7,A.shroom),12:()=>{for(let m=13;m<17;m++)u(m,St,8,A.soil)},13:()=>u(18,St+2,i,c,0)};this.watch&&(this.watch.die(!0),this.watch=null),t&&p[t]();for(let m in h){let[y,g,d]=m.split(",").map(Number);e.set(n+y,g,d,h[m][0],h[m][1],!1)}this.trial.v=t}trialStep(t){let e=this.G,n=e.player,i=this.trial,s=n.x-4096;e.flick=1,e.gridTo=1,this.ambient(t);let o=null;if(s>32.2?o="fwd":s<1.4&&(o="back"),!o)return;let a=(i.v?"back":"fwd")===o;if(i.n++,a?(i.ok++,e.snd.play("good")):(i.ok=0,e.snd.play("off")),i.ok>=5)return this.endTrial(!0);let c=Array.from({length:13},(h,u)=>u+1).filter(h=>!i.used.includes(h)),l=Math.random()<.58&&c.length?c[Math.floor(Math.random()*c.length)]:0;l&&i.used.push(l),i.used.length>11&&(i.used=[]),this.corridor(l),this.toStart(),e.fade=0,e.R.fx.uSleep.value=.9,e.say(a?`\u0412\u0435\u0440\u043D\u043E. ${i.ok} \u0438\u0437 5.`:"\u041E\u0448\u0438\u0431\u043A\u0430. \u0421\u0447\u0451\u0442 \u0441 \u043D\u0443\u043B\u044F.",1900)}endTrial(t){let e=this.G,n=this.trial,i=this.s,s="hall"+i.floor;this.watch&&(this.watch.die(!0),this.watch=null),this.trial=null,Object.assign(e.player,n.from,{vx:0,vz:0,vy:0});for(let o=0;o<8&&e.world.stream(e.player.x,e.player.z,200,1);o++);e.warp=1,e.snd.play("portal"),t&&(i.stamps[s]?(e.give("token",3),e.snd.play("good")):(i.stamps[s]=1,i.floor===3?e.give("stamp",1):e.give("gate",2),e.give("token",5),e.snd.play("win"),e.say(i.floor===3?"\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u043F\u0440\u043E\u0439\u0434\u0435\u043D\u0430. \u041F\u0435\u0447\u0430\u0442\u044C \u0442\u0432\u043E\u044F.":"\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u043F\u0440\u043E\u0439\u0434\u0435\u043D\u0430. \u0414\u0435\u0440\u0436\u0438 \u043F\u0430\u0440\u0443 \u0434\u0432\u0435\u0440\u0435\u0439-\u0431\u043B\u0438\u0437\u043D\u0435\u0446\u043E\u0432.",4200)),e.save())}catch(){let t=this.G,e=Math.random(),n=this.s;if(n.stat.fish++,t.snd.play("splash"),e<.52)t.give("fish",1);else if(e<.7)t.give("token",2+Math.floor(Math.random()*3));else if(e<.82)t.give("scrap",3);else if(e<.92)t.give("battery",1);else{t.say("\u041A\u043B\u044E\u043D\u0443\u043B\u043E \u0447\u0442\u043E-\u0442\u043E \u0431\u043E\u043B\u044C\u0448\u043E\u0435.",2200);let i=t.look(),s=t.player;this.swimmer()}n.stat.fish===1&&t.say("\u0415\u0441\u0442\u044C! \u0420\u044B\u0431\u0430 \u043B\u0435\u0447\u0438\u0442 \u043B\u0443\u0447\u0448\u0435 \u043A\u043E\u043D\u0441\u0435\u0440\u0432\u043E\u0432.",2400)}shaft(){let t=this.G;t.gridTo=0,t.gl=0,this.gs=0,this.ate=4,this.burn=0,t.s.pack=JSON.stringify(t.inv.a),t.player.lamp=t.s.bat>0,this.gy=1,this.gt=0;let e=t.R.objMat();this.goo=new Jt(Ze([{b:[-120,0,-120,136,16,136],tex:"goo",tint:"#ffffff",glow:0}]),e),this.goo.position.set(8,0,8),t.R.scene.add(this.goo),this.boss=new sn(t,"boss",8,0,8,{climb:!0});let n=this;this.boss.update=function(i){let s=t.player;this.t+=i,this.cool-=i,this.hurtT=Math.max(0,this.hurtT-i),this.swing=Math.max(0,this.swing-i*1.6);let o=s.x-this.x,a=s.z-this.z,c=Math.hypot(o,a);this.d=this.far(),this.turn(o,a,i,3),c>.6&&(this.x+=o/c*1.5*i,this.z+=a/c*1.5*i),this.y=n.gy-1.3+Math.sin(this.t)*.15,this.moved=0,this.cool<=0&&s.y-n.gy<1.7&&c<2.4&&(this.cool=1.8,this.swing=1,t.snd.at("bite",this,1.5,"boss"),t.hurt(22,this)),this.act="hunt",this.pose(i),this.p.head.rotation.x=-.9,this.p.armR.rotation.x=-2.6+Math.sin(this.t*1.7)*.2,this.p.armL.rotation.x=-2.6+Math.cos(this.t*1.5)*.2},this.boss.hurt=function(i){this.hurtT=.15,this.cool=Math.max(this.cool,.6),t.snd.at("hit",this,1)},t.ents.push(this.boss),t.say("\u0428\u0430\u0445\u0442\u0430. \u041B\u044E\u043A \u043D\u0430\u0432\u0435\u0440\u0445\u0443, \u043B\u0435\u0441\u0442\u043D\u0438\u0446 \u043D\u0435\u0442. \u0421\u0442\u0440\u043E\u0439 \u043F\u043E\u0434 \u0441\u043E\u0431\u043E\u0439: \u043F\u0440\u044B\u0436\u043E\u043A \u0438 \u0431\u043B\u043E\u043A \u043F\u043E\u0434 \u043D\u043E\u0433\u0438.",6500)}shaftStep(t){let e=this.G,n=e.player,i=e.world;if(this.gt+=t,e.snd.set("dark",.07,1),e.snd.set("hum",0),e.snd.set("low",.06,1),this.gt>14){let o=n.y-this.gy;this.gy+=t*(.26+Math.max(0,o-13)*.06)}this.gt>14&&!this.gs&&(this.gs=1,e.snd.play("spot",1,0,"boss"),e.say("\u0427\u0435\u0440\u043D\u043E\u0442\u0430 \u043F\u043E\u0434\u043D\u0438\u043C\u0430\u0435\u0442\u0441\u044F.",3e3),e.shake(.8)),this.goo.position.set(8,this.gy-.5+Math.sin(e.time*1.3)*.06,8),this.goo.material.uniforms.uL.value.set(.1,.08,.16,0),n.y<this.gy+.1&&(this.burn=(this.burn||0)+t,this.burn>.5&&(this.burn=0,e.hurt(17,null,"\u0427\u0435\u0440\u043D\u043E\u0442\u0430")),n.vy=Math.max(n.vy,.6));let s=Math.floor(this.gy)-1;if(s>(this.ate||4)){this.ate=s;for(let o=1;o<15;o++)for(let a=1;a<15;a++)i.get(a,s,o)&&i.get(a,s,o)!==A.base&&i.set(a,s,o,0,0,!1)}n.y>i.H-6&&!e.fade&&(e.fade=1,this.gt=-99,e.snd.play("win"),setTimeout(()=>{e.enter(5),e.fade=0,e.save()},1100))}win(){let t=this.G,e=this.s;t.mode="win",e.won=!0,t.snd.play("door"),["dark","hum","low","air"].forEach(n=>t.snd.set(n,0)),t.ui.win()}afterWin(){let t=this.s,e=this.G;t.edits[4]={},t.tiles[4]={},this.gs=0,this.ate=4;let n=t.seat;t.floor=n?n[0]:3,e.enter(t.floor,n?{x:n[1]+.5,y:n[2]+.6,z:n[3]+.5}:null),e.mode="play",e.save()}};var mu=(r,t,e)=>new z(r,t,e),Jl=[0,0,0,0],Gi=9,rr=36,Kl=class{constructor(t,e){this.G=t,this.a=e}held(){return this.a[this.G.s.hot]}count(t){let e=0;for(let n of this.a)n?.k===t&&(e+=n.n);return e}add(t,e=1){let n=le[t].stack;for(let i of this.a)if(i?.k===t&&i.n<n){let s=Math.min(e,n-i.n);if(i.n+=s,e-=s,!e)return 0}for(let i=0;i<rr&&e;i++)if(!this.a[i]){let s=Math.min(e,n);this.a[i]={k:t,n:s},e-=s}return e}take(t,e=1){if(this.count(t)<e)return!1;for(let n=this.a.length-1;n>=0&&e;n--){let i=this.a[n];if(i?.k!==t)continue;let s=Math.min(e,i.n);i.n-=s,e-=s,i.n||(this.a[n]=null)}return!0}use(t=1){let e=this.held();e&&(e.n-=t,e.n<=0&&(this.a[this.G.s.hot]=null),this.G.ui.bar())}},rg=()=>{let r=new URLSearchParams(location.search).get("mir");return r&&parseInt(r.replace(/\D/g,"").slice(0,7),10)||0},or=r=>({v:1,seed:rg()||Math.floor(Math.random()*1e6),floor:0,mode:r,hot:0,inv:Array(rr).fill(null),hp:100,mind:100,bat:80,edits:[{},{},{},{},{}],tiles:[{},{},{},{},{}],t:40,night:0,time:0,plan:{},photos:{},notes:[],seat:null,pos:null,pets:[],got:{},made:{},map:[{},{},{},{},{}],lift:[{},{},{},{},{}],valves:{},stamps:{},top:0,won:!1,deaths:0,said:{},stat:{kills:0,broken:0,built:0,walked:0,fish:0}}),va=class{constructor(t,e){this.R=t,this.snd=e,this.mode="off",this.keys={},this.time=0,this.grid=1,this.gridTo=1,this.ents=[],this.items=[],this.cracks=new Map,this.shk=0,this.nav=new pa(this),this.nets=new ga(this),this.story=new xa(this),this.geoCache={},this.setup()}get floor(){return this.s.floor}get stat(){return this.s.stat}get creative(){return this.s.mode==="build"}setup(){let{R:t}=this,e=new Gs(new Xs(new Vn(1,1,1)),new Ai({color:0,transparent:!0,opacity:.75}));e.visible=!1,e.layers.set(1),t.scene.add(e),this.sel=e,this.crackMat=new Ue({glslVersion:Tn,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{p:{value:0}},vertexShader:"out vec2 v; flat out float f; void main() { v = uv; f = normal.x * 3. + normal.y * 7. + normal.z * 11.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"precision highp float; in vec2 v; flat in float f; uniform float p; out vec4 o; float h(vec2 q) { return fract(sin(dot(q, vec2(12.7, 71.3)) + f) * 4351.7); } void main() { vec2 q = floor(v * 16.); float a = abs(fract(sin(q.x * .9 + f) * .5 + q.y * .13 + h(floor(q / 3.)) * .5) - .5) * 2.; float k = max(step(1. - p * .45, a), step(1. - p * .3, h(q))); if (k < .5) discard; o = vec4(0.01, 0.008, 0.004, .8); }"}),this.crack=new Jt(new Vn(1,1,1),this.crackMat),this.crack.visible=!1,this.crack.layers.set(1),t.scene.add(this.crack);let n=420;this.pN=n,this.pI=0,this.pd=Array.from({length:n},()=>({t:0,x:0,y:-50,z:0,vx:0,vy:0,vz:0,g:1}));let i=new Se;this.pp=new ee(new Float32Array(n*3).fill(-50),3),this.pc=new ee(new Float32Array(n*4),4),i.setAttribute("position",this.pp),i.setAttribute("col",this.pc);let s=new Hs(i,new Ue({glslVersion:Tn,transparent:!1,uniforms:{h:{value:300}},vertexShader:"in vec4 col; out vec3 c; uniform float h; void main() { c = col.rgb; vec4 q = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * q; gl_PointSize = clamp(h * col.a / -q.z, 1., h * .035); }",fragmentShader:"precision mediump float; in vec3 c; out vec4 o; void main() { o = vec4(c, 1.); }"}));s.frustumCulled=!1,s.layers.set(1),this.pts=s,t.scene.add(s),this.handMat=t.objMat({HAND:1}),this.arm=new Ge;let o=new Jt(Ze([{b:[5,-14,5,11,6,11],tex:"cloth",tint:"#c9a21e",glow:0},{b:[5.3,6,5.3,10.7,8,10.7],tex:"cast",tint:"#1a1a1c",glow:0},{b:[5,8,5,11,14,11],tex:"cloth",tint:"#26262a",glow:0}]),this.handMat);this.sleeve=o,this.arm.add(o),this.holdObj=new Ge,this.arm.add(this.holdObj),t.hand.add(this.arm),this.lineGeo=new Se,this.lineGeo.setAttribute("position",new ee(new Float32Array(6),3)),this.line=new cs(this.lineGeo,new Ai({color:13617840})),this.line.visible=!1,this.line.frustumCulled=!1,this.line.layers.set(1),t.scene.add(this.line)}itemGeo(t){return this.geoCache[t]||=(()=>{let e=le[t];if(e.model)return Ze(e.model);let n=Lt[e.block];return Ze(n.model?n.model(t==="bulb"||t==="gate"?4:t==="bed"?24:0,t==="cable"||t==="tube1"?3:0):ql(e.block),n.stretch)})()}start(t){this.s=t,this.inv=new Kl(this,t.inv),this.player={x:8.5,y:St+1,z:8.5,vx:0,vy:0,vz:0,yaw:0,pitch:0,eye:1.6,tall:1.75,crouch:!1,lamp:!1,stam:1,speed:0,wet:!1,air:1,bob:0,ground:!0},this.enter(t.floor,t.pos),this.mode="play"}enter(t,e,n){this.world?.dispose(),this.ents.forEach(c=>c.die(!0)),this.items.forEach(c=>this.R.scene.remove(c.mesh)),this.ents=[],this.items=[],this.cracks.clear(),this.nav.f={},this.nav.s=null,this.nav.st=-9,this.s.floor=t,this.s.edits[t]||={},this.s.tiles[t]||={},this.s.map[t]||={},this.s.top=Math.max(this.s.top,t);let i=Be[t],s=this.world=new Ms(t,this.s.seed,this.s.edits[t],this.R.mats,this.R.scene);this.nets.reset(),s.onset=(c,l,h,u,f)=>this.nets.change(c,l,h,u,f),s.onchunk=c=>this.nets.scan(c),s.offchunk=c=>this.nets.unscan(c);let o=this.player;Object.assign(o,{x:8.5,y:St+1,z:8.5,vx:0,vy:0,vz:0,yaw:0,pitch:0},e||(t===5?{x:8.5,z:11.6,yaw:0}:t===4?{x:4.5,z:4.5,yaw:3.9}:t?{x:8.5,y:St+1,z:8.6,yaw:Math.PI}:{}));let a=this.R.g;a.uGridC.value.set(...i.grid),a.uFogC.value.set(...i.fog),a.uFogF.value=i.view,a.uFogN.value=t===4?30:8;for(let c=0;c<40&&s.stream(o.x,o.z,400,2);c++);for(let c of s.drops)if(!this.s.got[t+"|"+c[5]]){let l=this.drop(c[0],c[1],c[2],c[3],c[4],!0);l.once=t+"|"+c[5]}if(s.drops=[],n!=="quiet")for(let c of this.s.pets)this.tameAt(c);this.story.enter(t),this.ui?.bar()}tameAt(t){let e=this.player,n=new sn(this,"dust",e.x+.6,e.y,e.z+.5,{tame:!0,name:t.name});return this.ents.push(n),n}save(){if(!this.s||this.mode==="off"||this.demo)return;let t=this.player;this.s.pos={x:+t.x.toFixed(2),y:+t.y.toFixed(2),z:+t.z.toFixed(2),yaw:+t.yaw.toFixed(2),pitch:0},this.s.inv=this.inv.a;try{return localStorage.setItem(this.creative?"pereplan-build":"pereplan-save",JSON.stringify(this.s)),!0}catch{return!1}}lum(t,e,n){let i=this.world.light(t,e,n,Jl);return Math.max(i[0],i[1],i[2],i[3]*this.grid)/255}inview(t,e,n,i){let s=this.player,o=t-s.x,a=e-s.y-s.eye,c=n-s.z,l=Math.hypot(o,a,c),h=Math.cos(s.pitch);return(o*-Math.sin(s.yaw)*h+a*Math.sin(s.pitch)+c*-Math.cos(s.yaw)*h)/l>Math.cos(i)}shake(t){if(this.shk=Math.min(1,Math.max(this.shk,t)),t>.2&&this.touch)try{navigator.vibrate?.(Math.round(20+t*60))}catch{}}say(t,e){this.ui.toast(t,e)}puff(t,e,n,i,s=8,o=.3,a=1){let c=this.lum(t,e,n)*1.1+.06+(this.player.lamp?.25:0),l=[1,3,5].map(h=>(parseInt(i.slice(h,h+2),16)/255)**2.2*Math.min(1.1,c));for(let h=0;h<s;h++){let u=this.pI=(this.pI+1)%this.pN,f=this.pd[u],p=.7+Math.random()*.5;Object.assign(f,{t:.5+Math.random()*.7,x:t+(Math.random()-.5)*o*2,y:e+(Math.random()-.5)*o*2,z:n+(Math.random()-.5)*o*2,vx:(Math.random()-.5)*3,vy:Math.random()*3*a,vz:(Math.random()-.5)*3,g:1}),this.pc.setXYZW(u,l[0]*p,l[1]*p,l[2]*p,.035+Math.random()*.05)}this.pc.needsUpdate=!0}spark(t,e,n,i,s=10){let o=[1,3,5].map(a=>parseInt(i.slice(a,a+2),16)/255*2.4);for(let a=0;a<s;a++){let c=this.pI=(this.pI+1)%this.pN;Object.assign(this.pd[c],{t:.2+Math.random()*.3,x:t,y:e,z:n,vx:(Math.random()-.5)*6,vy:Math.random()*4,vz:(Math.random()-.5)*6,g:1}),this.pc.setXYZW(c,...o,.03)}this.pc.needsUpdate=!0}drop(t,e,n,i,s,o){let a=le[t],c=this.R.objMat(),l=new Jt(this.itemGeo(t),c);l.scale.setScalar(a.model?.5:Lt[a.block].tall>1?.22:.3),this.R.scene.add(l);let h=Math.random()*6.3,u={k:t,n:e,x:n,y:i,z:s,vx:o?0:Math.sin(h)*1.4,vy:o?0:2.6,vz:o?0:Math.cos(h)*1.4,age:o?1:0,mesh:l,spin:h};return this.items.push(u),this.items.length>140&&this.lose(this.items[0]),u}lose(t){t.dead=!0,this.R.scene.remove(t.mesh),t.mesh.material.dispose(),this.items.splice(this.items.indexOf(t),1)}grab(t,e){let n=this.inv.add(t.k,t.n);return n===t.n?!1:(this.ui.got(t.k,t.n-n),t.once&&(this.s.got[t.once]=1),t.n=n,n||this.lose(t),e||this.snd.play("pick"),this.ui.bar(),!0)}give(t,e){let n=this.inv.add(t,e);this.ui.got(t,e),n&&this.drop(t,n,this.player.x,this.player.y+1,this.player.z),this.ui.bar()}hurt(t,e,n){let i=this.player;if(!(this.mode!=="play"||this.creative||this.safeT>0)){if(this.s.hp-=t,this.hitT=1,this.snd.play("hurt"),this.shake(.5+t/60),i.sit=null,e){let s=i.x-e.x,o=i.z-e.z,a=Math.hypot(s,o)||1;e.K.water||(i.vx+=s/a*5,i.vz+=o/a*5,i.vy=Math.max(i.vy,2.5)),this.lastHit=e.kind}this.s.hp<=0&&this.die(e,n)}}die(t,e){let n=this.player,i=this.s;if(this.mode="dead",i.deaths++,i.hp=0,this.deadT=0,this.killer=t,this.snd.play("scream"),this.floor!==4){let s=[],o=[];if(this.inv.a.forEach((a,c)=>{a&&(le[a.k].keep?s.push([c,a]):o.push(a))}),o.length){let a=Math.floor(n.x),c=Math.floor(n.y+.2),l=Math.floor(n.z);for(let h=0;h<6&&this.world.get(a,c,l);h++)c++;if(this.world.get(a,c,l)===0){this.world.set(a,c,l,A.bag),this.nets.tile(a,c,l,!0).inv=o,i.bag=[this.floor,a,c,l];for(let h=0;h<rr;h++)this.inv.a[h]=null;s.forEach(([h,u])=>{this.inv.a[h]=u})}}}this.ui.dead(t?di[t.kind].name:e||"\u0422\u0435\u043C\u043D\u043E\u0442\u0430")}revive(){let t=this.s;if(Object.assign(t,{hp:100,mind:Math.max(60,t.mind),bat:Math.max(40,t.bat)}),this.safeT=4,this.R.fx.uSleep.value=1,this.story.revive(),this.floor===4){t.pack&&(this.inv.a=t.inv=JSON.parse(t.pack));let n=t.lift[3].at;this.enter(3,n?{x:Math.floor(n[0]/at)*at+8.5,y:St+1,z:Math.floor(n[1]/at)*at+8.6,yaw:Math.PI}:null),this.mode="play",this.save();return}let e=t.seat;this.enter(e?e[0]:this.floor,e?{x:e[1]+.5,y:e[2]+.6,z:e[3]+.5,yaw:0}:null),this.mode="play",this.save()}bash(t,e,n,i,s){let o=this.world;[t,e,n]=o.base(t,e,n);let a=o.get(t,e,n),c=Lt[a];if(!a||c.tough===1/0)return;let l=t+","+e+","+n,h=this.cracks.get(l)||{x:t,y:e,z:n,n:0,id:a};h.id!==a&&(h.n=0,h.id=a),h.n+=i,h.t=this.time,this.cracks.set(l,h);let u={x:t+.5,y:e+.5,z:n+.5};this.snd.at("bash",u,.8),this.puff(u.x,u.y,u.z,"#8d7a4a",5,.4),Math.hypot(u.x-this.player.x,u.z-this.player.z)<8&&this.shake(.18),h.n>=c.tough&&(this.cracks.delete(l),this.smash(t,e,n,!1),s&&this.story.breach?.(s,u))}smash(t,e,n,i){let s=this.world;[t,e,n]=s.base(t,e,n);let o=s.get(t,e,n),a=Lt[o];if(!o)return;let c=this.nets.tile(t,e,n);if(a.use==="loot"&&!c?.open&&this.spill(t,e,n,la(this.floor,this.s.seed,t,e,n,o===A.locker)),c?.inv)for(let l of c.inv)l&&this.drop(l.k,l.n,t+.5,e+.5,n+.5);this.nets.kill(t,e,n),s.set(t,e,n,0),a.tall>1&&s.get(t,e+1,n)===A.part&&s.set(t,e+1,n,0),this.snd.at("crush",{x:t+.5,y:e+.5,z:n+.5},1,a.step),this.puff(t+.5,e+.5,n+.5,{soft:"#b89a3e",hard:"#8d8f8a",wood:"#a87a44",metal:"#8f9698"}[a.step],16,.45),(i||Math.random()<.5)&&this.spill(t,e,n,a.drop,i);for(let[l,h,u]of[[0,1,0]]){let f=s.get(t+l,e+h,n+u),p=Lt[f];f&&p.col==="none"&&!p.conducts&&f!==A.lantern&&f!==A.water&&f!==A.ladder&&f!==A.gate&&this.smash(t+l,e+h,n+u,i)}e===Be[this.floor].hy&&i&&(this.stat.ceil=(this.stat.ceil||0)+1),o===A.nest&&this.story.nest(t,e,n)}spill(t,e,n,i,s){for(let o in i)if(!this.creative)if(s){let a=this.inv.add(o,i[o]);a<i[o]&&(this.ui.got(o,i[o]-a),this.ui.bar()),a&&this.drop(o,a,t+.5,e+.5,n+.5)}else this.drop(o,i[o],t+.5,e+.5,n+.5)}noise(t,e,n,i,s){for(let o of this.ents)o.hear(t,e,n,this.muffle(t,e,n,i));s&&this.player&&(this.loud=Math.max(this.loud||0,i/22))}muffle(t,e,n,i){let s=0,o=this.world,a=Math.floor(t),c=Math.floor(e),l=Math.floor(n);for(let[h,u,f]of[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]])o.get(a+h,c+u,l+f)===A.carpet&&s++;return i*(1-s*.15)}look(){let t=this.player,e=Math.cos(t.pitch);return mu(-Math.sin(t.yaw)*e,Math.sin(t.pitch),-Math.cos(t.yaw)*e)}eye(){let t=this.player;return mu(t.x,t.y+t.eye,t.z)}hitEnt(t,e=this.eye(),n=this.look(),i=.18){let s=null,o=t;for(let a of this.ents){if(a.dead||a.kind==="dust"&&a.tame)continue;let c=a.K.r+i,l=a.K.tall,h=a.x-e.x,u=a.z-e.z,f=n.x*n.x+n.z*n.z;if(f<1e-6)continue;let p=(h*n.x+u*n.z)/f;if(p<0||p>o+c)continue;let m=e.x+n.x*p-a.x,y=e.z+n.z*p-a.z,g=e.y+n.y*p;m*m+y*y<c*c&&g>a.y-.15&&g<a.y+l+.15&&(s=a,o=p)}return s&&{e:s,t:o}}attack(){let t=this.inv.held(),e=t&&le[t.k],n=this.player;if(this.hitCool>0)return!0;if(e?.gun)return!this.inv.take("staple",1)&&!this.creative?(this.snd.play("empty"),this.hitCool=.3,this.say("\u041D\u0435\u0442 \u0441\u043A\u043E\u0431. \u0421\u0434\u0435\u043B\u0430\u0439 \u0438\u0437 \u043C\u0435\u0442\u0430\u043B\u043B\u043E\u043B\u043E\u043C\u0430 \u043D\u0430 \u0432\u0435\u0440\u0441\u0442\u0430\u043A\u0435.",1600),!0):(this.hitCool=.3,this.kick=1,this.shoot(this.eye(),this.look(),e.dmg,"me"),this.snd.play("staple"),this.noise(n.x,n.y,n.z,14,1),this.ui.bar(),!0);let i=this.hitEnt(2.8),s=this.aim;if(i&&(!s||i.t<s.t+.2)){this.hitCool=e?.slow?.85:.42,this.swing=1;let o=this.look(),a=e?.dmg||5;return i.e.hurt(n.stam<.1?a*.5:a,o.x*(e?.slow?2.4:1.2),o.z*(e?.slow?2.4:1.2),"me"),n.stam=Math.max(0,n.stam-(e?.slow?.22:.08)),this.shake(.12),!0}return!1}shoot(t,e,n,i){let s=this.world,o=s.ray(t,e,24),a=this.hitEnt(24,t,e,.1),c=a&&(!o||a.t<o.t)?a.t:o?o.t:24;this.lineT=.05;let l=this.lineGeo.attributes.position;return l.setXYZ(0,t.x+(i==="me"?.15*Math.cos(this.player.yaw):0),t.y-(i==="me"?.14:0),t.z-(i==="me"?.15*Math.sin(this.player.yaw):0)),l.setXYZ(1,t.x+e.x*c,t.y+e.y*c,t.z+e.z*c),l.needsUpdate=!0,this.line.visible=!0,this.flash={x:t.x+e.x*.4,y:t.y,z:t.z+e.z*.4,t:.07},a&&(!o||a.t<o.t)?(a.e.hurt(n,e.x*.3,e.z*.3,i),a.e):(o&&this.spark(t.x+e.x*(c-.05),t.y+e.y*(c-.05),t.z+e.z*(c-.05),"#ffc870",4),null)}dig(t){let e=this.aim,n=this.world;if(!e||this.story.trial){this.dp=null;return}let i=Lt[e.id],s=e.x+","+e.y+","+e.z;if(i.hard===1/0){(!this.dp||this.dp.k!==s)&&(this.dp={k:s,n:0,bad:1});return}(!this.dp||this.dp.k!==s)&&(this.dp={k:s,n:0,a:e,s:0});let o=le[this.inv.held()?.k],a=this.creative?9:o?.tool||.38;this.dp.n+=t*a/i.hard,this.dp.s-=t,this.swing=Math.max(this.swing||0,.001),this.dp.s<=0&&(this.dp.s=o?.loud?.1:.23,this.swing=1,this.snd.play(o?.loud?"drill":"dig",.8,0,i.step),this.puff(e.x+.5+e.n[0]*.5,Math.min(e.cy+.9,e.y+.5+e.n[1]*.5),e.z+.5+e.n[2]*.5,"#a8925a",2,.25,.5),this.noise(e.x,e.y,e.z,o?.loud?20:8,o?.loud)),this.dp.n>=1&&(this.smash(e.x,e.y,e.z,!0),this.stat.broken++,this.dp=null,this.creative&&(this.hitCool=.16))}bridge(t){let e=this.player,n=this.world;if(Lt[t.block].model||!e.ground||e.pitch>-.12)return null;let s=Math.floor(e.y+.1)-1,o=this.aim;if(o&&o.cy+o.n[1]>=s&&!(o.cy===s&&o.n[1]===0))return null;let a=this.look(),c=Math.hypot(a.x,a.z)||1,l=Math.abs(a.x)>Math.abs(a.z)?Math.sign(a.x):0,h=l?0:Math.sign(a.z),u=Math.floor(e.x),f=Math.floor(e.z);if(!n.get(u,s,f))return n.get(Math.floor(e.x-l*.4),s,Math.floor(e.z-h*.4))?{x:u,y:s,z:f,cx:u-l,cy:s,cz:f-h,n:[l,0,h],id:1,t:1}:null;for(let p=1;p<4;p++){let m=u+l,y=f+h,g=n.get(m,s,y);if(!g||g===A.water)return{x:m,y:s,z:y,cx:u,cy:s,cz:f,n:[l,0,h],id:1,t:1};if(Lt[n.get(m,s+1,y)].opaque)return null;u=m,f=y}return null}spot(){let t=this.inv.held(),e=t&&le[t.k],n=this.world,i=this.player;if(e?.block==null||this.story.trial)return null;let s=this.bridge(e)||this.aim;if(!s)return null;let o=Lt[e.block],a=s.cx,c=s.cy,l=s.cz,h=Lt[n.get(a,c,l)];h.col==="none"&&h.hard<.12||(a+=s.n[0],c+=s.n[1],l+=s.n[2]);let u=g=>{let d=n.get(a,g,l);return!d||d===A.water},f=this.look(),p=Math.abs(f.x)>Math.abs(f.z)?f.x>0?1:3:f.z>0?0:2;o.key==="ladder"?p=s.n[1]?(p+2)%4:s.n[2]>0?0:s.n[0]>0?1:s.n[2]<0?2:3:p=(p+(this.rot||0))%4;let m={x:a,y:c,z:l,d:o,dir:p,id:e.block,ok:!1};if(c<1||c>=n.H-1||!u(c)||o.tall>1&&!u(c+1))return m;if(o.col==="none"&&!["cable","lantern","bulb","ladder","gate","siren"].includes(o.key)&&!n.get(a,c-1,l))return m.why="\u042D\u0442\u043E \u0441\u0442\u0430\u0432\u044F\u0442 \u043D\u0430 \u043F\u043E\u043B.",m;if(o.col!=="none"){let g=i.x-.3,d=i.x+.3,_=i.z-.3,v=i.z+.3;if(a<d&&a+1>g&&l<v&&l+1>_&&c<i.y+i.tall&&c+(o.tall||1)>i.y+.01)return m.self=1,m;if(this.ents.some(x=>!x.dead&&Math.abs(x.x-a-.5)<.5+x.K.r&&Math.abs(x.z-l-.5)<.5+x.K.r&&c<x.y+x.K.tall&&c+1>x.y))return m}return m.ok=!0,m}place(){let t=this.spot(),e=this.world;if(!t)return!1;if(!t.ok)return t.self||(this.snd.play("no"),t.why&&this.say(t.why,1200)),!0;let{x:n,y:i,z:s,d:o}=t;return e.set(n,i,s,t.id,o.link||!o.model?0:t.dir),o.tall>1&&e.set(n,i+1,s,A.part),this.snd.play("place",.8,0,o.step),this.stat.built++,this.creative||this.inv.use(),this.placeT=.3,this.story.placed?.(o.key,n,i,s),!0}ghost(t){let e=this.gh,n=t?t.id+"|"+(t.d.link||!t.d.model?0:t.dir):"";if(!t){e&&(e.visible=!1);return}if(!e)return this.gh=new Jt(new Se,this.R.objMat({GHOST:1})),this.gh.layers.set(1),this.gh.frustumCulled=!1,this.R.scene.add(this.gh),this.ghost(t);if(e.k!==n){e.k=n;let o=t.d;e.geometry=(this.ghosts||={})[n]||=Ze(o.model?o.model(o.link?0:t.dir|(o.key==="bulb"||o.key==="gate"?4:0),o.key==="cable"||o.key==="tube"?3:0):ql(t.id),o.stretch,o.link||!o.model?0:t.dir)}e.visible=!0,e.position.set(t.x+.5,t.y+.5,t.z+.5);let i=e.material.uniforms,s=.5+Math.sin(this.time*5)*.1;i.uL.value.set(s,s,s*.9,0),i.uHurt.value=t.ok?0:1}use(){let t=this.aim,e=this.player,n=this.world;if(e.sit)return e.sit=null,!0;if(this.fish)return this.reel();let i=this.ents.find(o=>o.kind==="dust"&&o.far()<2.2&&this.inview(o.x,o.y+.2,o.z,.35));if(i)return i.tame?(i.sit=!i.sit,this.snd.at("squeak",i,1),this.say(i.sit?"\u041F\u044B\u043B\u044C\u043D\u0438\u043A \u043E\u0441\u0442\u0430\u043B\u0441\u044F \u0441\u0442\u043E\u0440\u043E\u0436\u0438\u0442\u044C.":"\u041F\u044B\u043B\u044C\u043D\u0438\u043A \u0438\u0434\u0451\u0442 \u0441 \u0442\u043E\u0431\u043E\u0439.",1500),!0):this.inv.held()?.k==="shroom"?(this.inv.use(),i.tame=!0,i.sit=!1,this.s.pets.push({name:"\u041F\u044B\u043B\u044C\u043D\u0438\u043A"}),this.snd.play("good"),this.puff(i.x,i.y+.4,i.z,"#5ad8c0",14,.3),this.say("\u041F\u044B\u043B\u044C\u043D\u0438\u043A \u0442\u0435\u043F\u0435\u0440\u044C \u0442\u0432\u043E\u0439. \u041E\u043D \u0442\u0430\u0441\u043A\u0430\u0435\u0442 \u0432\u0435\u0449\u0438 \u0438 \u043F\u0438\u0449\u0438\u0442, \u043A\u043E\u0433\u0434\u0430 \u0440\u044F\u0434\u043E\u043C \u0447\u0443\u0436\u0438\u0435.",4200),!0):(this.say("\u041E\u043D \u0431\u043E\u0438\u0442\u0441\u044F. \u041F\u0440\u043E\u0442\u044F\u043D\u0438 \u0435\u043C\u0443 \u0433\u0440\u0438\u0431.",1600),!0);if(!t||t.t>3.6)return!1;let s=Lt[t.id];return s.use?this.nets.use(s.use,t.x,t.y,t.z,t.id,s):!1}useItem(){let t=this.inv.held(),e=t&&le[t.k],n=this.s;return e?e.use==="eat"?n.hp>=100&&n.mind>=100?(this.say("\u0422\u044B \u0438 \u0442\u0430\u043A \u0432 \u043F\u043E\u0440\u044F\u0434\u043A\u0435.",1200),!0):(n.hp=Math.min(100,n.hp+e.hp),n.mind=Math.min(100,n.mind+e.mind),this.snd.play("eat"),this.inv.use(),!0):e.use==="battery"?n.bat>92?(this.say("\u0424\u043E\u043D\u0430\u0440\u0438\u043A \u043F\u043E\u0447\u0442\u0438 \u043F\u043E\u043B\u043D\u044B\u0439.",1200),!0):(n.bat=Math.min(100,n.bat+60),this.snd.play("click"),this.inv.use(),!0):e.use==="whistle"?(this.snd.play("alarm"),this.ents.forEach(i=>{i.tame&&(i.sit=!1,i.x=this.player.x,i.z=this.player.z,i.y=this.player.y+.2,i.next=null)}),!0):e.camera?(this.photo(),!0):e.rod?(this.cast(),!0):e.plant&&this.aim&&this.aim.id===A.bed?this.nets.use("bed",this.aim.x,this.aim.y,this.aim.z):!1:!1}photo(){if(this.hitCool>0)return;this.hitCool=.9,this.snd.play("photo"),this.noise(this.player.x,this.player.y,this.player.z,6);let t=this.ents.filter(s=>!s.dead&&s.far()<13&&this.inview(s.x,s.y+s.K.tall*.6,s.z,.42)&&s.sees()).sort((s,o)=>s.far()-o.far())[0];this.R.hand.visible=!1,this.sel.visible=!1,this.shot={t:.25},this.R.g.uPL.value[3].set(this.player.x,this.player.y+1.6,this.player.z,16),this.R.g.uPC.value[3].set(1.5,1.5,1.6);let e=this.R.snap(192,120);if(this.R.hand.visible=!0,this.ui.flash(),!t)return this.say("\u0412 \u043A\u0430\u0434\u0440\u0435 \u043D\u0438\u043A\u043E\u0433\u043E.",1400);let n=Math.round(100-Math.min(70,Math.abs(t.far()-4)*9)-(t.act==="hunt"?0:12)),i=this.s.photos[t.kind];if(!i)this.give("token",t.kind==="boss"?12:4),this.snd.play("token"),this.say(`\u041D\u043E\u0432\u044B\u0439 \u0441\u043D\u0438\u043C\u043E\u043A \u0432 \u043B\u0438\u0447\u043D\u043E\u043C \u0434\u0435\u043B\u0435: ${t.K.name}. \u041F\u043B\u044E\u0441 ${t.kind==="boss"?12:4} \u0436\u0435\u0442\u043E\u043D\u0430.`,3600);else if(n>i.q)this.give("token",1),this.say(`${t.K.name}: \u0441\u043D\u0438\u043C\u043E\u043A \u043B\u0443\u0447\u0448\u0435 \u043F\u0440\u0435\u0436\u043D\u0435\u0433\u043E, ${n} \u0438\u0437 100.`,2600);else{this.say(`${t.K.name}: \u043F\u0440\u043E\u0448\u043B\u044B\u0439 \u0441\u043D\u0438\u043C\u043E\u043A \u0431\u044B\u043B \u043B\u0443\u0447\u0448\u0435.`,1600);return}this.s.photos[t.kind]={url:e,q:n},t.kind!=="dust"&&t.kind!=="paper"&&t.act!=="hunt"&&t.spot()}cast(){if(this.fish)return this.reel();let t=this.world.ray(this.eye(),this.look(),9,!0);if(!t||this.world.get(t.cx,t.cy,t.cz)!==A.water){this.say("\u0417\u0430\u043A\u0438\u0434\u044B\u0432\u0430\u0439 \u0432 \u0432\u043E\u0434\u0443.",1300);return}let e=this.look(),n=this.eye();this.fish={x:n.x+e.x*t.t,z:n.z+e.z*t.t,y:t.cy+.8,t:0,bite:2.5+Math.random()*6,n:0},this.snd.play("cast"),this.snd.at("splash",this.fish,.5)}reel(){let t=this.fish;return this.fish=null,this.line.visible=!1,this.snd.play("cast"),t.on>0?this.story.catch(t):this.say(t.t<t.bite?"\u0420\u0430\u043D\u043E. \u0416\u0434\u0438, \u043F\u043E\u043A\u0430 \u043F\u043E\u043F\u043B\u0430\u0432\u043E\u043A \u0443\u0439\u0434\u0451\u0442 \u043F\u043E\u0434 \u0432\u043E\u0434\u0443.":"\u0421\u043E\u0440\u0432\u0430\u043B\u043E\u0441\u044C.",1600),!0}torch(){if(this.s.bat<=0&&!this.player.lamp){this.say("\u0424\u043E\u043D\u0430\u0440\u0438\u043A \u0441\u0435\u043B. \u041D\u0443\u0436\u043D\u0430 \u0431\u0430\u0442\u0430\u0440\u0435\u0439\u043A\u0430.",1600),this.snd.play("empty");return}this.player.lamp=!this.player.lamp,this.snd.play("click")}near(t,e,n,i,s,o){let a=[],c=this.world;for(let l=Math.floor(e)-1;l<=Math.floor(s);l++)for(let h=Math.floor(n);h<=Math.floor(o);h++)for(let u=Math.floor(t);u<=Math.floor(i);u++)c.boxes(u,l,h,a);return a}hits(t,e,n,i,s){for(let o of this.near(t-i,e,n-i,t+i,e+s,n+i))if(o[0]<t+i&&o[3]>t-i&&o[1]<e+s&&o[4]>e&&o[2]<n+i&&o[5]>n-i)return o;return null}move(t){let e=this.player,n=this.keys,i=this.world,s=Math.floor(e.x),o=Math.floor(e.z),a=Math.floor(e.y+.1),c=i.get(s,Math.floor(e.y+.7),o),l=i.get(s,a,o),h=c===A.water,u=i.get(s,Math.floor(e.y+e.eye-.05),o)===A.water&&(e.y+e.eye)%1<.86;h&&!e.wet&&e.vy<-3&&this.snd.play("splash"),e.wet=h,e.under=u;let f=Lt[l].climb||Lt[c].climb,p=(n.right?1:0)-(n.left?1:0)+(this.stick?.x||0),m=(n.fwd?1:0)-(n.back?1:0)-(this.stick?.y||0),y=Math.hypot(p,m);y>1&&(p/=y,m/=y),e.sit&&(y>.3||n.jump?e.sit=null:p=m=0);let g=!!n.crouch;g!==e.crouch&&(g?(e.crouch=!0,e.tall=.92):this.hits(e.x,e.y,e.z,.29,1.72)||(e.crouch=!1,e.tall=1.75));let d=(n.run||this.stick&&y>1.02)&&m>.1&&!e.crouch&&!e.tired&&!h;d&&y>.1?(e.stam-=t*.15,e.stam<=0&&(e.stam=0,e.tired=!0)):(e.stam=Math.min(1,e.stam+t*(y>.1?.1:.2)),e.stam>.3&&(e.tired=!1)),this.creative&&(e.stam=1);let _=e.crouch?1.7:h?2.7:d?5.4:3.5,v=Math.sin(e.yaw),x=Math.cos(e.yaw),R=(p*x-m*v)*_,S=(-p*v-m*x)*_,T=Math.min(1,t*(e.ground?12:h?4:3.4));if(e.fly){let V=n.run?12:7;e.vx+=(R/_*V-e.vx)*Math.min(1,t*8),e.vz+=(S/_*V-e.vz)*Math.min(1,t*8),e.vy+=(((n.jump?1:0)-(n.crouch?1:0))*6-e.vy)*Math.min(1,t*10)}else e.vx+=(R-e.vx)*T,e.vz+=(S-e.vz)*T,f?e.vy=m>.1||n.jump?2.8:n.crouch||m<-.1?-2.6:Math.max(-.4,e.vy-t*8)*.5:h?e.vy+=((n.jump?2.9:n.crouch?-2.6:u?.5:-.35)-e.vy)*Math.min(1,t*4):e.vy-=24*t,n.jump||(this.jumped=0),n.jump&&e.ground&&!h&&!f&&this.time-(this.jumped||-9)>.62&&(e.vy=8.1,e.ground=!1,this.jumped=this.time,e.jy=e.y),h&&n.jump&&!u&&this.hits(e.x+R/_*.45,e.y,e.z+S/_*.45,.29,.5)&&(e.vy=6.2);e.vy=Math.max(-26,e.vy);let P=.29,b={x:e.x,z:e.z},w=t,L=Math.max(1,Math.ceil(Math.max(Math.abs(e.vx),Math.abs(e.vy),Math.abs(e.vz))*t/.2));for(let V=0;V<L;V++){let $=w/L,J=e.y+e.vy*$,K=this.hits(e.x,J,e.z,P,e.tall);if(K){if(e.vy<=0){if(e.vy<-13&&!e.ground&&!this.creative){let nt=(-e.vy-13)*6;this.hurt(nt,null,"\u0412\u044B\u0441\u043E\u0442\u0430"),this.snd.play("thud")}else e.vy<-6&&!e.ground&&(this.snd.play("step",1.6,0,Lt[i.get(s,Math.floor(e.y-.1),o)].step),this.land=1);e.y=Math.max(K[4],e.y-.5),e.ground=!0}else e.y=Math.min(e.y,K[1]-e.tall-.001);e.vy=0}else Math.abs(e.vy*$)>5e-4&&(e.ground=!1),e.y=J;for(let nt of["x","z"]){let H=e["v"+nt]*$;if(!H)continue;let rt=nt==="x"?e.x+H:e.x,j=nt==="z"?e.z+H:e.z,ut=this.hits(rt,e.y,j,P,e.tall);if(ut){let wt=ut[4]-e.y;wt>0&&wt<=.6&&(e.ground||h)&&!this.hits(rt,ut[4]+.001,j,P,e.tall)?(e.x=rt,e.z=j,e.y=ut[4]+.001,e.ground=!0):e["v"+nt]=0}else{if(e.crouch&&e.ground&&!f&&!this.hits(rt,e.y-.3,j,P,.3)){e["v"+nt]=0;continue}e.x=rt,e.z=j}}}e.y<-5&&(e.y=St+2,e.vy=0);let D=Math.hypot(e.x-b.x,e.z-b.z);if(e.speed=D/Math.max(t,.001),this.stat.walked+=D,e.bob+=D*(e.ground?1:0),e.ground&&e.bob-(this.lastStep||0)>(d?2.1:1.6)){this.lastStep=e.bob;let V=Lt[i.get(s,Math.floor(e.y-.1),o)].step||"soft";this.snd.play("step",e.crouch?.3:d?1.4:.9,0,V),e.crouch||this.noise(e.x,e.y,e.z,(d?10:3.4)*(V==="soft"?.7:1.15))}e.run=d&&D>.001,u?(e.air-=t/16,e.air<=0&&(e.air=0,this.gasp=(this.gasp||0)-t,this.gasp<=0&&(this.gasp=1,this.hurt(12,null,"\u0412\u043E\u0434\u0430"))),Math.random()<t*1.5&&this.snd.play("bub")):e.air=Math.min(1,e.air+t*.6),this.gates(s,a,o)}gates(t,e,n){this.gateT=(this.gateT||0)-.016;let i=this.world.get(t,e,n);if(i!==A.gate){i!==A.gate&&this.gateT<0&&(this.gateFrom=null);return}if(this.gateFrom)return;let s=this.nets.twin(t,e,n);if(!s)return;let o=this.player,a=this.world.meta(...s)&3,c=[[0,-1],[-1,0],[0,1],[1,0]][a];o.x=s[0]+.5,o.y=s[1]+.02,o.z=s[2]+.5;let l=this.hits(o.x+c[0],o.y,o.z+c[1],.29,1.7)?-1:1;o.yaw=Math.atan2(-c[0]*l,-c[1]*l),o.vx=o.vz=0,this.gateFrom=1,this.gateT=.4,this.snd.play("portal"),this.warp=1,this.world.stream(o.x,o.z,60,1),this.ents.forEach(h=>{h.tame&&!h.sit&&(h.x=o.x,h.z=o.z,h.y=o.y,h.next=null)}),this.s.said.gate||(this.s.said.gate=1)}update(t){let e=this.player,n=this.s,i=this.world,s=this.R;this.time+=t,n.time+=t,this.safeT=Math.max(0,(this.safeT||0)-t),this.hitCool=Math.max(0,(this.hitCool||0)-t),this.useCool=Math.max(0,(this.useCool||0)-t);let o=this.tapA&&!this.btnA,a=this.tapB&&!this.btnB;if(this.tapA&&(this.btnA=!0),this.tapB&&(this.btnB=!0),this.tapA=this.tapB=!1,this.mode==="play"){this.move(t);let c=this.eye(),l=this.look();this.aim=i.ray(c,l,this.creative?7:4.6);let h=!this.touch&&le[this.inv.held()?.k]?.block!=null;if(this.btnA&&!this.wasA&&(this.pressT=this.time),!this.btnA&&this.wasA&&h&&!this.fought&&this.time-this.pressT<.24&&!e.sit&&this.place(),this.btnA||(this.fought=!1),this.btnA&&h&&!e.sit&&!this.fought&&this.time-this.pressT<.2&&!this.hitEnt(2.8))this.dp=null;else if(this.btnA&&!e.sit)if(this.attack())this.fought=!0;else{let u=le[this.inv.held()?.k];u?.camera?this.wasA||this.photo():u?.rod?this.wasA||this.cast():this.hitCool<=0&&(this.aim?this.dig(t):(this.dp=null,this.wasA||(this.swing=1,this.snd.play("swing"),this.hitCool=.3)))}else this.dp=null;if(this.wasA=this.btnA,this.btnB&&this.useCool<=0){this.useCool=.22;let u=!this.wasB;this.wasB=!0,u&&!e.crouch&&this.use()?this.wasB=2:this.wasB!==2&&(u&&this.useItem()?this.wasB=2:this.place())}this.btnB||(this.wasB=!1),this.vitals(t),this.story.update(t)}else this.mode==="dead"&&(this.deadT+=t);o&&(this.btnA=!1),a&&(this.btnB=!1),this.nets.update(t);for(let c of[...this.ents])c.update(t);this.ents=this.ents.filter(c=>!c.dead),this.things(t);for(let[c,l]of this.cracks)this.time-l.t>25&&this.cracks.delete(c);i.stream(e.x,e.z,this.touch?4:5,this.far||3),this.view(t)}vitals(t){let e=this.s,n=this.player;if(this.creative){e.hp=e.mind=e.bat=100;return}let i=gu(this.world,n),s=Math.max(i[0],i[1],i[2])/255,o=i[3]/255*this.grid;n.lumOwn=s;let a=s>.3?1.3:o>.25?.5:n.lamp?-.22:-1.05;for(let c of this.ents)c.kind!=="dust"&&c.act==="hunt"&&c.d<9&&(a-=.7);this.ents.some(c=>c.tame&&c.d<5)&&(a+=.5),n.sit&&(a+=2),e.mind=Math.max(0,Math.min(100,e.mind+a*t)),e.mind<=0?this.hurtSlow=(this.hurtSlow||0)+t*1.6:e.mind>45&&this.time-(this.lastHurt||-9)>8&&(e.hp=Math.min(100,e.hp+t*(n.sit?3:.45))),this.hitT===1&&(this.lastHurt=this.time),this.hurtSlow>5&&(this.hurtSlow=0,this.hurt(8,null,"\u0420\u0430\u0441\u0441\u0443\u0434\u043E\u043A")),n.lamp&&(e.bat-=t*.28,e.bat<=0&&(e.bat=0,n.lamp=!1,this.snd.play("off"),this.say("\u0424\u043E\u043D\u0430\u0440\u0438\u043A \u0441\u0435\u043B.",1800))),this.beat=(this.beat||0)-t,(e.hp<35||e.mind<25)&&this.beat<=0&&(this.beat=.95,this.snd.play("heart",e.hp<35?1:.6))}things(t){let e=this.player;for(let i of[...this.items]){i.age+=t,i.vy-=16*t;let s=Math.floor(i.x),o=Math.floor(i.z),a=i.x+i.vx*t,c=i.z+i.vz*t;this.hits(a,i.y,c,.1,.2)?i.vx=i.vz=0:(i.x=a,i.z=c);let l=this.hits(i.x,i.y+i.vy*t,i.z,.1,.2);l?(i.vy<0&&(i.y=Math.max(i.y-.4,l[4]+.001)),i.vy=0,i.vx*=.8,i.vz*=.8):i.y+=i.vy*t,this.world.get(s,Math.floor(i.y),o)===A.water&&(i.vy=Math.max(i.vy,.4));let h=Math.hypot(i.x-e.x,i.y-e.y-.5,i.z-e.z);this.mode==="play"&&i.age>.5&&h<1.7&&!i.full&&(h<.8?this.grab(i)||(i.full=1,this.say("\u041A\u0430\u0440\u043C\u0430\u043D\u044B \u043F\u043E\u043B\u043D\u044B\u0435.",1500)):(i.x+=(e.x-i.x)*t*7,i.y+=(e.y+.6-i.y)*t*7,i.z+=(e.z-i.z)*t*7,i.vy=0)),i.full&&h>3&&(i.full=0),i.mesh.position.set(i.x,i.y+.22+Math.sin(this.time*2.4+i.spin)*.05,i.z),i.mesh.rotation.y=i.spin+this.time*1.4;let u=this.world.light(i.x,i.y+.3,i.z,Jl);i.mesh.material.uniforms.uL.value.set(u[0]/255*.9+.12,u[1]/255*.9+.12,u[2]/255*.9+.1,u[3]/255)}let n=!1;for(let i=0;i<this.pN;i++){let s=this.pd[i];s.t<=0||(n=!0,s.t-=t,s.vy-=12*t*s.g,s.x+=s.vx*t,s.y+=s.vy*t,s.z+=s.vz*t,this.world.opaque(Math.floor(s.x),Math.floor(s.y),Math.floor(s.z))&&(s.x-=s.vx*t,s.y-=s.vy*t,s.z-=s.vz*t,s.vx*=.3,s.vz*=.3,s.vy=0,s.g=0),s.t<=0&&(s.y=-50),this.pp.setXYZ(i,s.x,s.y,s.z))}if(n&&(this.pp.needsUpdate=!0),this.fish){let i=this.fish;i.t+=t,i.t>i.bite&&!i.done&&(i.on=1.1,i.done=1,this.snd.at("splash",i,1.4),this.puff(i.x,i.y+.1,i.z,"#8fd0c4",14,.15,1.5)),i.on>0&&(i.on-=t);let s=this.lineGeo.attributes.position,o=this.look(),a=this.eye();s.setXYZ(0,a.x+o.x*.9+Math.cos(e.yaw)*.3,a.y+.25,a.z+o.z*.9-Math.sin(e.yaw)*.3),s.setXYZ(1,i.x,i.y+(i.on>0?-.3:Math.sin(this.time*3)*.03),i.z),s.needsUpdate=!0,this.line.visible=!0,(Math.hypot(i.x-e.x,i.z-e.z)>12||this.inv.held()?.k!=="rod")&&(this.fish=null,this.line.visible=!1)}else this.lineT>0&&(this.lineT-=t,this.lineT<=0&&(this.line.visible=!1))}view(t){let{R:e,player:n,world:i,s}=this,o=e.g,a=e.cam;o.uTime.value=this.time%1e3,this.shk=Math.max(0,this.shk-t*2.2),this.hitT=Math.max(0,(this.hitT||0)-t*1.7),this.kick=Math.max(0,(this.kick||0)-t*6),this.land=Math.max(0,(this.land||0)-t*4),this.warp=Math.max(0,(this.warp||0)-t*1.6);let c=n.sit?.95:n.crouch?.78:1.6;n.eye+=(c-n.eye)*Math.min(1,t*11);let l=Math.sin(n.bob*3.9)*.035*Math.min(1,n.speed/3),h=this.shk*this.shk*.05,u=n.y+n.eye+l-this.land*.1,f=Math.cos(n.bob*1.95)*.004*Math.min(1,n.speed/3);this.sy=this.sy==null||Math.abs(this.sy-u)>1.2?u:this.sy+(u-this.sy)*Math.min(1,t*18);let p=n.pitch;if(this.mode==="dead"){let S=Math.min(1,this.deadT*1.6);this.sy=n.y+n.eye*(1-S)+.25*S,f=S*1.1}a.position.set(n.x+(Math.random()-.5)*h,this.sy+(Math.random()-.5)*h,n.z+(Math.random()-.5)*h),a.rotation.set(p+this.kick*.02,n.yaw,f+(Math.random()-.5)*h);let m=e.baseFov+(n.run?5:0)+this.warp*40;Math.abs(a.fov-m)>.05&&(a.fov+=(m-a.fov)*Math.min(1,t*8),a.updateProjectionMatrix()),this.gl=(this.gl||1)+(this.gridTo-(this.gl||1))*Math.min(1,t*(this.gridTo<.5?9:3)),this.grid=this.gl*(this.flick||1),o.uGrid.value=this.grid;let y=this.look();this.lp=this.lp||y.clone(),this.lp.lerp(y,Math.min(1,t*14)).normalize(),o.uFD.value.copy(this.lp),o.uFP.value.set(n.x+Math.cos(n.yaw)*.24,this.sy-.22,n.z-Math.sin(n.yaw)*.24);let g=n.lamp&&!n.sit?(s.bat<12&&Math.sin(this.time*31)>.6?.3:1)*(.55+.45*Math.min(1,s.bat/30)):0;o.uFC.value.set(4.6*g,4.3*g,3.6*g),o.uUnder.value=n.under?1:0,this.snd.under(n.under);let d=[];for(let S of this.ents)S.kind==="boss"&&d.push([S.x+Math.sin(S.yaw)*.6,S.y+2.5,S.z+Math.cos(S.yaw)*.6,9,1.5,1.3,.9,S.d]);for(let S of this.ents)S.kind==="paper"&&S.woke&&d.push([S.x+Math.sin(S.yaw)*.4,S.y+1.5,S.z+Math.cos(S.yaw)*.4,2.2,.7,.5,.25,S.d]);this.flash?.t>0&&(this.flash.t-=t,d.unshift([this.flash.x,this.flash.y,this.flash.z,8,2.4,1.8,1,0])),s.mind<100&&!n.lamp&&this.lum(n.x,n.y+1,n.z)<.07&&d.push([n.x,n.y+1.4,n.z,3.4,.035,.04,.05,1]),d.sort((S,T)=>S[7]-T[7]);for(let S=0;S<4;S++){let T=d[S];T?(o.uPL.value[S].set(T[0],T[1],T[2],T[3]),o.uPC.value[S].set(T[4],T[5],T[6])):o.uPL.value[S].w=0}e.fx.uHit.value=this.hitT*this.hitT*.8+(this.mode==="dead"?.5:0);let _=Math.max(0,1-s.mind/42);e.fx.uMad.value+=((this.creative?0:_*.8)+this.warp-e.fx.uMad.value)*Math.min(1,t*3),e.fx.uNight.value=1-this.grid,e.fx.uSleep.value+=((this.mode==="dead"?Math.min(1,this.deadT*.55):this.fade||0)-e.fx.uSleep.value)*Math.min(1,t*5);let v=this.aim,x=null,R=this.mode==="play"&&!this.noHud&&!this.dp&&!n.sit?this.spot():null;if(this.ghost(R&&!R.self?R:null),this.sel.visible=(!!v||!!x)&&this.mode==="play"&&!this.noHud,this.sel.material.color.setHex(x?16773296:0),x)this.sel.position.set(x.x+.5,x.y+.5,x.z+.5),this.sel.scale.setScalar(1.004),this.crack.visible=!1;else if(v){let S=i.hull(v.x,v.y,v.z),T=.004;this.sel.position.set((S[0]+S[3])/2,(S[1]+S[4])/2,(S[2]+S[5])/2),this.sel.scale.set(S[3]-S[0]+T,S[4]-S[1]+T,S[5]-S[2]+T);let P=this.cracks.get(v.x+","+v.y+","+v.z),b=Math.max(this.dp&&!this.dp.bad?this.dp.n:0,P?P.n/Lt[v.id].tough:0);this.crack.visible=b>.02,this.crack.position.copy(this.sel.position),this.crack.scale.copy(this.sel.scale),this.crackMat.uniforms.p.value=b}else this.crack.visible=!1;this.pts.material.uniforms.h.value=e.h*1.1,this.hands(t),this.snd.ear={x:n.x,y:n.y+1.6,z:n.z,yaw:n.yaw+Math.PI}}hands(t){let e=this.inv.held(),n=e?.k||"",i=this.player;if(this.handK!==n&&(this.handK=n,this.holdObj.clear(),this.up=0,n)){let y=le[n],g=new Jt(this.itemGeo(n),this.handMat);if(y.model)g.scale.setScalar(.8),g.position.set(0,.82,0),(y.tool||y.rod)&&(g.position.set(0,.95,-.05),g.rotation.set(-.35,.5,.12),g.scale.setScalar(y.rod?1.4:1.05)),(y.gun||y.key==="perf")&&(g.rotation.set(.1,Math.PI/2+.15,0),g.position.set(0,.72,-.18),g.scale.setScalar(1)),y.camera&&(g.rotation.y=.1,g.position.set(-.1,.75,-.1),g.scale.setScalar(1));else{let d=Lt[y.block];g.scale.setScalar(d.tall>1?.42:.55),g.position.set(0,.82,-.05),g.rotation.y=.6}this.holdObj.add(g)}this.up=Math.min(1,(this.up||0)+t*5),this.swing=Math.max(0,(this.swing||0)-t*4.6),this.placeT=Math.max(0,(this.placeT||0)-t*2);let s=Math.sin(this.swing*Math.PI),o=Math.sin(this.placeT/.3*Math.PI),a=i.bob*3.9,c=Math.min(1,i.speed/3),l=this.arm,h=this.R.cam.aspect;l.position.set(Math.min(.42,.3*h)+Math.cos(a/2)*.012*c-s*.12,-.62-(1-this.up)*.4+Math.abs(Math.sin(a/2))*.014*c+s*.07-this.kick*.02,-.78-s*.16-o*.12+this.kick*.06),l.rotation.set(-.62-s*.75+this.kick*.12,.16+s*.35,.12),l.scale.setScalar(.5),l.visible=this.mode==="play"&&!i.sit,this.R.hand.visible=l.visible&&!this.noHud;let u=gu(this.world,i),f=this.R.g,p=f.uFC.value.x>0?.5:0;this.handMat.uniforms.uL.value.set(u[0]/255*.8+p,u[1]/255*.8+p,u[2]/255*.8+p*.9,u[3]/255)}},gu=(r,t)=>r.light(t.x,t.y+Math.min(1.2,t.eye),t.z,Jl);var oe=r=>document.getElementById(r),bt=(r,t,e)=>{let n=document.createElement(r);return t&&(n.className=t),e!=null&&(n.innerHTML=e),n},og=[["water",1,2],["can",1,3],["battery",1,2],["staple",20,2],["tube",2,2],["wire",4,3],["spore",2,2],["whistle",1,3],["rod",1,5],["stapler",1,7],["camera",1,8],["turret",1,12],["perf",1,16],["gate",2,18]],ag=[["all","\u0412\u0441\u0451"],["base","\u0421\u0442\u0440\u043E\u0439\u043A\u0430"],["def","\u0417\u0430\u0449\u0438\u0442\u0430"],["light","\u0421\u0432\u0435\u0442"],["tech","\u0422\u0435\u0445\u043D\u0438\u043A\u0430"],["mat","\u041C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B"]],_a=class{constructor(t){this.G=t,t.ui=this,this.icons={},this.filter="all",this.sel=null,this.zoom=7;let e=oe("hot");this.slots=Array.from({length:Gi},(n,i)=>{let s=bt("button","slot");return s.setAttribute("aria-label","\u0421\u043B\u043E\u0442 "+(i+1)),s.addEventListener("pointerdown",o=>{o.preventDefault(),this.pick(i)}),e.append(s),s});for(let n of["click","pointerdown"])oe("panel").addEventListener(n,i=>{performance.now()-(this.born||0)<380&&(i.stopPropagation(),i.preventDefault())},!0);oe("panel").addEventListener("pointerdown",n=>{n.target===oe("panel")&&!["dead","win"].includes(this.what)&&this.close()})}icon(t){if(this.icons[t])return this.icons[t];let{R:e}=this.G,n=88;this.is||(this.is=new Wn,this.ic=new hs(-1,1,1,-1,-5,10),this.ic.position.set(1.6,1.25,-2.1),this.ic.lookAt(0,0,0),this.im=e.objMat({HAND:1,ICON:1}),this.im.uniforms.uL.value.set(.93,.93,.9,0),this.it=new De(n,n));let i=this.G.itemGeo(t),s=new Jt(i,this.im);i.computeBoundingBox();let o=i.boundingBox,a=o.getCenter(new z),c=o.getSize(new z),l=Math.max(c.x*.8+c.z*.62,c.y+(c.x+c.z)*.3)*.56+.02;s.position.copy(a).multiplyScalar(-1),this.is.add(s),Object.assign(this.ic,{left:-l,right:l,top:l,bottom:-l}),this.ic.updateProjectionMatrix();let h=e.r,u=h.getRenderTarget();h.setRenderTarget(this.it),h.setClearColor(0,0),h.clear(),h.render(this.is,this.ic);let f=new Uint8Array(n*n*4);h.readRenderTargetPixels(this.it,0,0,n,n,f),h.setRenderTarget(u),this.is.remove(s);let p=document.createElement("canvas");p.width=p.height=n;let m=p.getContext("2d"),y=m.createImageData(n,n);for(let g=0;g<n;g++)for(let d=0;d<n;d++){let _=((n-1-g)*n+d)*4,v=(g*n+d)*4;for(let x=0;x<3;x++)y.data[v+x]=Math.min(255,Math.pow(f[_+x]/255,1/2.2)*262);y.data[v+3]=f[_+3]>90?255:0}return m.putImageData(y,0,0),this.icons[t]=p.toDataURL()}fill(t,e){let n=e?e.k+e.n:"";t.dataset.k!==n&&(t.dataset.k=n,t.innerHTML=e?`<img alt="" src="${this.icon(e.k)}">${e.n>1?`<b>${e.n}</b>`:""}`:"")}bar(){let{inv:t,s:e}=this.G;t&&this.slots.forEach((n,i)=>{this.fill(n,t.a[i]),n.classList.toggle("on",i===e.hot)})}pick(t){let{G:e}=this;e.s.hot=(t+Gi)%Gi,e.dp=null,this.bar();let n=e.inv.held(),i=oe("name");i.textContent=n?pn(n.k):"",i.classList.add("on"),clearTimeout(this.nt),this.nt=setTimeout(()=>i.classList.remove("on"),1400),e.snd.play("ui")}got(t,e){let n=oe("feed"),i=n.lastElementChild;if(i&&i.dataset.k===t&&performance.now()-i.t<1500){i.n+=e,i.innerHTML=`<em>+${i.n}</em> ${pn(t)}`;return}let s=bt("div","",`<em>+${e}</em> ${pn(t)}`);for(s.dataset.k=t,s.n=e,s.t=performance.now(),n.append(s);n.children.length>6;)n.firstElementChild.remove();setTimeout(()=>s.remove(),2600)}toast(t,e=2400){let n=oe("toast");n.textContent=t,n.classList.add("on"),clearTimeout(this.tt),this.tt=setTimeout(()=>n.classList.remove("on"),e)}card(t){let e=oe("card");e.innerHTML=`<b>${t.name}</b><span>${t.sub}</span>`,e.classList.add("on"),clearTimeout(this.ct),this.ct=setTimeout(()=>e.classList.remove("on"),2600)}flash(){let t=oe("flash");t.classList.remove("on"),t.offsetWidth,t.classList.add("on")}tick(t){let e=this.G,n=e.s,i=e.player;if(this.acc=(this.acc||0)+t,this.explore(t),this.acc<.1&&t)return;this.acc=0;let s=(_,v)=>{let x=oe("bars").querySelector(_);return x.style.setProperty("--v",v.toFixed(3)),x};s(".hp",n.hp/100).classList.toggle("low",n.hp<30),s(".mind",n.mind/100).classList.toggle("low",n.mind<30),s(".bat",n.bat/100).classList.toggle("low",n.bat<12&&i.lamp),s(".stam",i.under||i.air<1?i.air:i.stam);let o=e.story.quest(),a=oe("quest").firstElementChild,c=oe("quest").lastElementChild;if(a.textContent!==o.t&&(a.textContent=o.t),o.go&&(n.plan[n.floor]||o.go.hint||o.t.includes("\u043F\u043B\u0430\u043D"))){let _=o.go[0]-i.x,v=o.go[1]-i.z,x=Math.atan2(-_,-v)-i.yaw;c.hidden=!1,c.innerHTML=`<svg viewBox="0 0 20 20" style="transform:rotate(${(-x*180/Math.PI).toFixed(0)}deg)"><path d="M10 1l7 17-7-4-7 4z" fill="#7dffab"/></svg>${Math.round(Math.hypot(_,v))} \u043C`}else c.hidden=!0;let h=e.story.phase(),u=oe("clock");if(n.floor>3||e.story.trial)u.hidden=!0;else{u.hidden=!1,u.classList.toggle("night",h!=="day"),u.children[1].textContent=e.story.clock();let _=h==="night"?mn+Zn+ya-n.t:mn+Zn-n.t,v=Math.max(0,Math.ceil(_)),x=`${Math.floor(v/60)}:${String(v%60).padStart(2,"0")}`;u.children[2].textContent=e.creative?"\u0431\u0435\u0437 \u043E\u0442\u0431\u043E\u044F":h==="night"?`\u043F\u043E\u0434\u044A\u0451\u043C \u0447\u0435\u0440\u0435\u0437 ${x}`:`${e.story.isRaid(n.night+1)?"\u043E\u0431\u0445\u043E\u0434":"\u043E\u0442\u0431\u043E\u0439"} \u0447\u0435\u0440\u0435\u0437 ${x}`,this.mt=(this.mt||0)+1,this.mt%3===0&&this.drawMap(oe("mini"),i.x,i.z,3,!0)}let f=e.aim,p=f&&Lt[f.id],m="",y=e.ents.find(_=>_.kind==="dust"&&_.far()<2.2&&e.inview(_.x,_.y+.2,_.z,.35)),g=e.touch?"\xAB\u0421\u0442\u0430\u0432\u0438\u0442\u044C\xBB":"E";if(e.unheld?.())m="\u0429\u0451\u043B\u043A\u043D\u0438 \u043F\u043E \u044D\u043A\u0440\u0430\u043D\u0443, \u0447\u0442\u043E\u0431\u044B \u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043C\u044B\u0448\u044C\u044E";else if(i.sit)m="\u0421\u0438\u0434\u0438\u0448\u044C. \u0428\u0430\u0433, \u0447\u0442\u043E\u0431\u044B \u0432\u0441\u0442\u0430\u0442\u044C";else if(e.story.inCab()==="down")m=`${g}: \u0435\u0445\u0430\u0442\u044C \u0434\u0430\u043B\u044C\u0448\u0435`;else if(e.story.inCab()==="up")m=`${g}: \u043A\u043D\u043E\u043F\u043A\u0438 \u044D\u0442\u0430\u0436\u0435\u0439`;else if(e.fish)m=e.fish.on>0?"\u0422\u044F\u043D\u0438!":"\u0416\u0434\u0438 \u043F\u043E\u043F\u043B\u0430\u0432\u043E\u043A";else if(y)m=y.tame?`${g}: ${y.sit?"\u043F\u043E\u0437\u0432\u0430\u0442\u044C":"\u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u0441\u0442\u043E\u0440\u043E\u0436\u0438\u0442\u044C"}`:"\u041F\u044B\u043B\u044C\u043D\u0438\u043A. \u041B\u044E\u0431\u0438\u0442 \u0433\u0440\u0438\u0431\u044B";else if(f&&p.use&&f.t<3.6){if(m=`${g}: ${p.verb}`,p.use==="loot"&&e.nets.tile(f.x,f.y,f.z)?.open&&(m="\u041F\u0443\u0441\u0442\u043E"),p.use==="gen"){let _=e.nets.tile(f.x,f.y,f.z)?.fuel||0;m=`${g}: \u0437\u0430\u043F\u0440\u0430\u0432\u0438\u0442\u044C, \u0442\u043E\u043F\u043B\u0438\u0432\u0430 \u043D\u0430 ${Math.ceil(_)} \u0441`}p.use==="lift"&&(m=`${g}: \u0432\u044B\u0437\u0432\u0430\u0442\u044C \u043B\u0438\u0444\u0442`)}else f&&p.hard===1/0&&e.btnA&&(m="\u042D\u0442\u043E \u043D\u0435 \u0441\u043B\u043E\u043C\u0430\u0442\u044C");let d=oe("prompt");d.textContent!==m&&(d.textContent=m),oe("cross").classList.toggle("hot",!!e.hitEnt(2.8))}explore(t){let e=this.G,n=e.player,i=e.world;if(e.story.trial||e.floor>3||(this.et=(this.et||0)-t,this.et>0))return;this.et=.16;let s=e.s.map[e.floor];this.ea=((this.ea||0)+1)%4;for(let o=this.ea;o<72;o+=4){let a=o/72*6.283,c=Math.sin(a),l=Math.cos(a);for(let h=0;h<15;h+=.7){let u=Math.floor(n.x+c*h),f=Math.floor(n.z+l*h),p=Math.min(Be[e.floor].hy-1,Math.max(St+1,Math.floor(n.y+1.2))),m=(u>>4)+","+(f>>4),y=s[m];(!y||typeof y=="string")&&(y=s[m]=y?Uint8Array.from(atob(y),d=>d.charCodeAt(0)):new Uint8Array(32));let g=(f&15)*16+(u&15);if(y[g>>3]|=1<<(g&7),i.opaque(u,p,f))break}}}drawMap(t,e,n,i,s){let o=this.G,a=o.world,c=o.s,l=o.floor,h=t.getContext("2d"),u=t.width,f=t.height,p=c.map[l],m=Be[l];h.imageSmoothingEnabled=!1,h.fillStyle="#d8cca6",h.fillRect(0,0,u,f);let y=u/2,g=f/2,d=St+1,_=Math.floor(e-y/i)-1,v=Math.ceil(e+y/i)+1,x=Math.floor(n-g/i)-1,R=Math.ceil(n+g/i)+1;if(!s){h.strokeStyle="#b9ab80",h.lineWidth=1,h.beginPath();for(let D=Math.ceil(_/16)*16;D<=v;D+=16)h.moveTo((D-e)*i+y,0),h.lineTo((D-e)*i+y,f);for(let D=Math.ceil(x/16)*16;D<=R;D+=16)h.moveTo(0,(D-n)*i+g),h.lineTo(u,(D-n)*i+g);h.stroke()}this.mc||=new Map,this.mcf!==l&&(this.mc.clear(),this.mcf=l);for(let D=x>>4;D<=R>>4;D++)for(let V=_>>4;V<=v>>4;V++){let $=V+","+D,J=p[$];if(!J)continue;typeof J=="string"&&(J=p[$]=Uint8Array.from(atob(J),rt=>rt.charCodeAt(0)));let K=a.chunk(V,D,!1),nt=c.edits[l][$],H=this.mc.get($);if(K&&(!H||H.v!==a.vers||H.t<performance.now()-900)){let rt=H?.c||document.createElement("canvas");rt.width=rt.height=16;let j=rt.getContext("2d");for(let ut=0;ut<16;ut++)for(let wt=0;wt<16;wt++){let Kt=ut*16+wt;if(!(J[Kt>>3]&1<<(Kt&7)))continue;let O=ct=>(ct*16+ut)*16+wt,W=K.b[O(d)],U=K.b[O(d+1)],k=K.b[O(St)],Z=Lt[W].opaque&&W&&Lt[U].opaque&&U,Q=nt&&(nt[O(d)]||nt[O(d+1)]),X="#efe6c8";Z?X=Q?"#c0281c":"#3a2f1c":Q&&!W?X="#e8a08e":W&&W!==A.part?X=Q?"#d2604e":"#a8935c":k===A.water?X="#7fb3b8":k||(X="#8d7a4a"),j.fillStyle=X,j.fillRect(wt,ut,1,1)}H={c:rt,v:a.vers,t:performance.now()},this.mc.set($,H)}H&&h.drawImage(H.c,Math.round((V*16-e)*i+y),Math.round((D*16-n)*i+g),Math.ceil(16*i),Math.ceil(16*i))}let S=(D,V,$,J,K)=>{let nt=(D-e)*i+y,H=(V-n)*i+g,rt=nt<6||H<6||nt>u-6||H>f-6;if(s&&rt)nt=Math.max(6,Math.min(u-6,nt)),H=Math.max(6,Math.min(f-6,H));else if(rt)return;let j=s?4:K?9:7;h.fillStyle="#1d160b",h.fillRect(nt-j-1,H-j-1,j*2+2,j*2+2),h.fillStyle=$,h.fillRect(nt-j,H-j,j*2,j*2),!s&&J&&(h.font="800 19px XC, sans-serif",h.fillStyle="#1d160b",h.fillText(J,nt+j+5,H+6))},T=D=>p[D[0]+","+D[1]];if(c.plan[l]){let D=o.story.liftPos();D&&S(D[0],D[1],"#2f9a48","\u041B\u0438\u0444\u0442",1);for(let[V,$,J]of[["boiler","\u041A\u043E\u0442\u0435\u043B\u044C\u043D\u0430\u044F","#c0281c"],["deep","\u0413\u043B\u0443\u0431\u043E\u043A\u0438\u0439 \u0431\u0430\u0441\u0441\u0435\u0439\u043D","#2f6f92"],["registry","\u0420\u0435\u0435\u0441\u0442\u0440","#23407a"],["office","\u041B\u0438\u0447\u043D\u044B\u0435 \u0434\u0435\u043B\u0430","#23407a"]])for(let K of Bi(l,c.seed,V))S(K[0]*at+8,K[1]*at+8,J,$)}for(let[D,V,$]of[["plan","\u041F\u043B\u0430\u043D","#2f9a48"],["vend","\u0410\u0432\u0442\u043E\u043C\u0430\u0442","#c0281c"],["hall","\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430","#6a4ac0"],["cozy","\u0427\u044C\u044F-\u0442\u043E \u043A\u043E\u043C\u043D\u0430\u0442\u0430","#a8752a"],["nest","\u0413\u043D\u0435\u0437\u0434\u043E","#4a4038"]])if(!s||D!=="plan")for(let J of Bi(l,c.seed,D))(T(J)||D==="plan"&&!c.plan[l]&&!s&&c.lived||D==="hall"&&l===3&&c.plan[l])&&S(J[0]*at+8,J[1]*at+8,$,V);c.seat&&c.seat[0]===l&&S(c.seat[1]+.5,c.seat[3]+.5,"#d9a916","\u0422\u0432\u043E\u0451 \u043C\u0435\u0441\u0442\u043E",1),c.bag&&c.bag[0]===l&&S(c.bag[1]+.5,c.bag[3]+.5,"#ff5a40","\u0422\u0432\u043E\u0438 \u0432\u0435\u0449\u0438",1);for(let D of c.gates?.[l]||[])D&&S(D[0]+.5,D[2]+.5,"#8a5cff","\u0414\u0432\u0435\u0440\u044C-\u0431\u043B\u0438\u0437\u043D\u0435\u0446");let P=o.player,b=(P.x-e)*i+y,w=(P.z-n)*i+g,L=s?6:10;h.save(),h.translate(b,w),h.rotate(-P.yaw),h.fillStyle="#1d160b",h.beginPath(),h.moveTo(0,-L*1.3),h.lineTo(L*.85,L),h.lineTo(0,L*.5),h.lineTo(-L*.85,L),h.fill(),h.restore()}open(t,e={}){let n=this.G;n.mode!=="play"&&n.mode!=="panel"&&!["dead","win"].includes(t)||(this.what=t,this.born=performance.now(),this.arg=e,this.sel=null,["dead","win"].includes(t)||(n.mode="panel"),n.release?.(),oe("panel").hidden=!1,oe("hud").classList.toggle("dim",!0),this.render(),t!=="dead"&&n.snd.play("page"))}close(){let t=this.G;oe("panel").hidden||(oe("panel").hidden=!0,oe("panel").innerHTML="",this.what=null,t.mode==="panel"&&(t.mode="play"),this.bar(),t.capture?.())}sheet(t=""){let e=oe("panel");e.innerHTML="";let n=bt("div","sheet "+t);return e.append(n),n}tabs(t,e){let n=bt("div","tabs");for(let[i,s]of[["craft","\u0421\u043C\u0435\u0442\u0430"],["map","\u041F\u043B\u0430\u043D \u0411\u0422\u0418"],["file","\u041B\u0438\u0447\u043D\u043E\u0435 \u0434\u0435\u043B\u043E"],["menu","\u041F\u0430\u0443\u0437\u0430"]]){let o=bt("button",i===e?"on":"",s);o.onclick=()=>{this.what=i,this.arg={},this.sel=null,this.G.snd.play("ui"),this.render()},n.append(o)}t.append(n),this.x(t)}x(t){let e=bt("button","x","\u0417\u0430\u043A\u0440\u044B\u0442\u044C");e.onclick=()=>this.close(),t.append(e)}render(){this["p_"+this.what]?.()}bag(t,e){let n=this.G,i=n.inv.a,s=bt("div"),o=e?[["b",e],["a",i]]:[["a",i]],a=bt("div","info"),c=(h,u,f)=>{let p=h==="a"?i:e,m=p[u];if(f.shiftKey&&e&&m){let v=h==="a"?e:i;return m.n=n.nets.put(v,m.k,m.n),m.n||(p[u]=null),this.sel=null,n.snd.play("ui"),this.render()}if(!this.sel)return m&&(this.sel=[h,u],n.snd.play("ui")),this.render();let[y,g]=this.sel,d=y==="a"?i:e,_=d[g];if(y===h&&g===u){if(this.sel=null,e&&m){let v=h==="a"?e:i;m.n=n.nets.put(v,m.k,m.n),m.n||(p[u]=null)}return this.render()}if(m&&m.k===_.k&&le[_.k].stack>1){let v=Math.min(_.n,99-m.n);m.n+=v,_.n-=v,_.n||(d[g]=null)}else p[u]=_,d[g]=m||null;this.sel=null,n.snd.play("ui"),this.render()};for(let[h,u]of o){e&&s.append(bt("h3","",h==="b"?"":"\u0422\u0432\u043E\u0438 \u0432\u0435\u0449\u0438"));let f=(p,m,y)=>{let g=bt("div","grid");for(let d=p;d<m;d++){let _=bt("button","slot"+(y?" hotrow":"")+(this.sel&&this.sel[0]===h&&this.sel[1]===d?" sel":""));this.fill(_,u[d]),u[d]&&(_.title=pn(u[d].k)),_.onclick=v=>c(h,d,v),g.append(_)}s.append(g)};h==="a"?(f(Gi,rr),f(0,Gi,!0)):f(0,u.length)}let l=this.sel&&(this.sel[0]==="a"?i:e)[this.sel[1]];if(l){let h=le[l.k],u=h.note||h.block!=null&&Lt[h.block].note||"";a.innerHTML=`<b>${h.name}</b>${u}`;let f=bt("div","row");if(h.use==="eat"||h.use==="battery"){let p=bt("button","btn red",h.use==="eat"?"\u0421\u044A\u0435\u0441\u0442\u044C":"\u0412\u0441\u0442\u0430\u0432\u0438\u0442\u044C");p.onclick=()=>{let m=n.s.hot,y=i[m];n.s.hot=this.sel[1],this.sel[0]==="a"&&n.useItem(),n.s.hot=m,this.sel=null,this.render()},this.sel[0]==="a"&&f.append(p)}if(l.n>1){let p=bt("button","btn","\u041E\u0442\u0434\u0435\u043B\u0438\u0442\u044C \u043F\u043E\u043B\u043E\u0432\u0438\u043D\u0443");p.onclick=()=>{let m=this.sel[0]==="a"?i:e,y=m.findIndex((g,d)=>!g&&(this.sel[0]!=="a"||d>=Gi));if(y>=0){let g=l.n>>1;m[y]={k:l.k,n:g},l.n-=g}this.sel=null,this.render()},f.append(p)}if(!h.keep){let p=bt("button","btn","\u0412\u044B\u0431\u0440\u043E\u0441\u0438\u0442\u044C");p.onclick=()=>{let m=n.player,y=n.look(),g=n.drop(l.k,l.n,m.x+y.x,m.y+1.2,m.z+y.z);g.vx=y.x*3,g.vz=y.z*3,g.age=-1,(this.sel[0]==="a"?i:e)[this.sel[1]]=null,this.sel=null,this.render()},f.append(p)}a.append(f)}else a.innerHTML=e?"\u041D\u0430\u0436\u043C\u0438 \u043D\u0430 \u0432\u0435\u0449\u044C \u0434\u0432\u0430\u0436\u0434\u044B, \u0447\u0442\u043E\u0431\u044B \u043F\u0435\u0440\u0435\u043B\u043E\u0436\u0438\u0442\u044C \u0435\u0451. \u041E\u0434\u0438\u043D \u0440\u0430\u0437, \u0447\u0442\u043E\u0431\u044B \u0432\u044B\u0431\u0440\u0430\u0442\u044C \u043C\u0435\u0441\u0442\u043E.":"\u041D\u0430\u0436\u043C\u0438 \u043D\u0430 \u0432\u0435\u0449\u044C, \u043F\u043E\u0442\u043E\u043C \u043D\u0430 \u043C\u0435\u0441\u0442\u043E, \u043A\u0443\u0434\u0430 \u0435\u0451 \u043F\u043E\u043B\u043E\u0436\u0438\u0442\u044C. \u041D\u0438\u0436\u043D\u0438\u0439 \u0440\u044F\u0434 \u0443 \u0442\u0435\u0431\u044F \u043F\u043E\u0434 \u0440\u0443\u043A\u043E\u0439.";s.append(a),t.append(s)}p_craft(){let t=this.G,e=this.sheet(),n=t.nets.bench(),i=this.scroll||0;this.tabs(e,"craft");let s=bt("div","two");if(e.append(s),this.bag(s),t.creative){this.palette(s);return}let o=bt("div");o.style.cssText="min-height:0;display:flex;flex-direction:column";let a=bt("div","filt");ag.forEach(([h,u])=>{let f=bt("button",this.filter===h?"on":"",u);f.onclick=()=>{this.filter=h,this.scroll=0,this.render()},a.append(f)}),o.append(a);let c=bt("div","recs"),l=nr.filter(h=>this.filter==="all"||h.tab===this.filter).map(h=>({r:h,ok:Object.entries(h.need).every(([u,f])=>t.inv.count(u)>=f),b:!h.bench||n}));l.sort((h,u)=>(u.ok&&u.b)-(h.ok&&h.b)||u.b-h.b);for(let{r:h,ok:u,b:f}of l){let p=le[h.key],m=p.note||p.block!=null&&Lt[p.block].note||"",y=bt("button","rec"+(u&&f?"":" no")),g=Object.entries(h.need).map(([d,_])=>{let v=t.inv.count(d);return v>=_?`${pn(d)} ${_}`:`<s>${pn(d)} ${v}/${_}</s>`}).join(", ");y.innerHTML=`<img alt="" src="${this.icon(h.key)}"><span><b>${p.name}${h.n>1?" \xD7 "+h.n:""}</b><small class="need">${g}</small>${m?`<small>${m}</small>`:""}</span><span>${f?"":"<small>\u0443 \u0432\u0435\u0440\u0441\u0442\u0430\u043A\u0430</small>"}</span>`,y.disabled=!(u&&f),y.onclick=()=>{this.scroll=c.scrollTop,this.craft(h)},c.append(y)}o.append(c),s.append(o),c.scrollTop=i}craft(t){let e=this.G;if(Object.entries(t.need).every(([n,i])=>e.inv.count(n)>=i)){for(let n in t.need)e.inv.take(n,t.need[n]);e.give(t.key,t.n),e.story.made(t.key),e.snd.play("craft"),this.render()}}palette(t){let e=this.G,n=bt("div","recs"),i=bt("div","grid");for(let s in le){if(["valvekey","liftkey","stamp","part","token"].includes(s))continue;let o=bt("button","slot");this.fill(o,{k:s,n:1}),o.title=pn(s),o.onclick=()=>{let a=e.inv.a.findIndex(c=>!c);e.inv.count(s)===0&&e.inv.add(s,le[s].stack>1?99:1),e.snd.play("ui"),this.render()},i.append(o)}n.append(i),t.append(n)}p_chest(){let t=this.sheet("small");this.x(t),t.append(bt("h2","",this.arg.name)),this.bag(t,this.arg.inv)}p_vend(){let t=this.G,e=this.sheet("small"),n=t.inv.count("token");this.x(e),e.append(bt("h2","","\u0410\u0432\u0442\u043E\u043C\u0430\u0442"),bt("p","",`\u0416\u0435\u0442\u043E\u043D\u043E\u0432 \u0443 \u0442\u0435\u0431\u044F: ${n}. \u0418\u0445 \u0434\u0430\u044E\u0442 \u0437\u0430 \u043E\u0442\u0431\u043E\u0439, \u0441\u043D\u0438\u043C\u043A\u0438, \u0437\u0430\u043F\u0438\u0441\u043A\u0438 \u0438 \u0436\u0438\u043B\u044C\u0446\u043E\u0432.`));let i=bt("div","recs");for(let[s,o,a]of og){let c=bt("button","rec"+(n>=a?"":" no"),`<img alt="" src="${this.icon(s)}"><span><b>${pn(s)}${o>1?" \xD7 "+o:""}</b><small>${le[s].note||le[s].block!=null&&Lt[le[s].block].note||""}</small></span><b>${a}</b>`);c.disabled=n<a,c.onclick=()=>{t.inv.take("token",a)&&(t.give(s,o),t.snd.play("vend"),this.render())},i.append(c)}e.append(i)}p_press(){let t=this.G,e=this.sheet("small"),n=this.arg.t;this.x(e),e.append(bt("h2","","\u0421\u0442\u0430\u043D\u043E\u043A"),bt("p","","\u0412\u044B\u0431\u0435\u0440\u0438, \u0447\u0442\u043E \u0434\u0435\u043B\u0430\u0442\u044C. \u041C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B \u043E\u043D \u0431\u0435\u0440\u0451\u0442 \u0438\u0437 \u044F\u0449\u0438\u043A\u043E\u0432, \u0441\u043E\u0435\u0434\u0438\u043D\u0451\u043D\u043D\u044B\u0445 \u0442\u0440\u0443\u0431\u0430\u043C\u0438, \u0442\u0443\u0434\u0430 \u0436\u0435 \u043A\u043B\u0430\u0434\u0451\u0442 \u0433\u043E\u0442\u043E\u0432\u043E\u0435."));let i=bt("div","recs");for(let s of eu){let o=nr.find(c=>c.key===s),a=bt("button","rec",`<img alt="" src="${this.icon(s)}"><span><b>${pn(s)} \xD7 ${o.n}</b><small>${Object.entries(o.need).map(([c,l])=>pn(c)+" "+l).join(", ")}</small></span><span>${n.rec===s?"\u0432\u044B\u0431\u0440\u0430\u043D\u043E":""}</span>`);a.onclick=()=>{n.rec=s,n.busy=0,t.snd.play("click"),this.render()},i.append(a)}e.append(i)}p_note(){let t=this.sheet("small");this.x(t),t.append(bt("h2","",this.arg.title),bt("p","",this.arg.text)),t.children[2].style.cssText="font-size:22px;line-height:1.4;margin-top:14px"}p_ask(){let t=this.sheet("small");this.x(t),t.append(bt("h2","",this.arg.title),bt("p","",this.arg.text)),t.children[2].style.cssText="font-size:21px;line-height:1.4;margin-top:14px";let e=bt("div","stack"),n=bt("button","btn red",this.arg.yes);n.onclick=()=>{let i=this.arg.act;this.close(),i()},e.append(n),t.append(e)}p_lift(){let t=this.G,e=this.sheet("small");this.x(e),e.append(bt("h2","","\u041B\u0438\u0444\u0442"),bt("p","","\u0415\u0434\u0435\u0442 \u043D\u0430 \u043B\u044E\u0431\u043E\u0439 \u044D\u0442\u0430\u0436, \u0433\u0434\u0435 \u0442\u044B \u0443\u0436\u0435 \u0431\u044B\u043B. \u041F\u043E\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u043E\u0441\u0442\u0430\u044E\u0442\u0441\u044F \u043D\u0430 \u043C\u0435\u0441\u0442\u0430\u0445."));let n=bt("div","stack");for(let i=0;i<=Math.min(3,t.s.top);i++){let s=bt("button","btn"+(i===t.floor?"":" red"),`${i?"\u2212"+i:"0"}. ${Be[i].name}`);s.disabled=i===t.floor,s.onclick=()=>{this.close(),t.story.ride(i)},n.append(s)}e.append(n)}p_map(){let t=this.G,e=this.sheet();this.tabs(e,"map");let n=bt("canvas","bti");e.append(n,bt("div","legend",'<span><i style="background:#3a2f1c"></i>\u0441\u0442\u0435\u043D\u044B</span><span><i style="background:#c0281c"></i>\u043F\u043E\u0441\u0442\u0440\u043E\u0438\u043B \u0442\u044B</span><span><i style="background:#e8a08e"></i>\u0441\u043D\u0451\u0441 \u0442\u044B</span><span><i style="background:#8d7a4a"></i>\u044F\u043C\u0430</span>')),this.mx??=0,this.mz??=0,this.mx=t.player.x,this.mz=t.player.z;let i=()=>{let o=n.getBoundingClientRect();n.width=Math.max(50,o.width),n.height=Math.max(50,o.height),this.drawMap(n,this.mx,this.mz,this.zoom)};i();let s=null;n.onpointerdown=o=>{s=[o.clientX,o.clientY],n.setPointerCapture(o.pointerId)},n.onpointermove=o=>{s&&(this.mx-=(o.clientX-s[0])/this.zoom,this.mz-=(o.clientY-s[1])/this.zoom,s=[o.clientX,o.clientY],i())},n.onpointerup=()=>{s=null},n.onwheel=o=>{o.preventDefault(),this.zoom=Math.max(2,Math.min(16,this.zoom*(o.deltaY>0?.85:1.18))),i()}}p_file(){let t=this.G,e=this.sheet(),n=t.s.photos;this.tabs(e,"file");let i=bt("div");i.style.cssText="overflow:auto;min-height:0";let s=bt("div","photos");for(let c in di)s.append(bt("div","photo",`${n[c]?`<img alt="" src="${n[c].url}">`:'<div class="none">?</div>'}<b>${n[c]?di[c].name:"\u041D\u0435 \u0441\u043D\u044F\u0442"}</b>${n[c]?di[c].note:"\u0421\u0444\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u0440\u0443\u0439, \u0447\u0442\u043E\u0431\u044B \u0443\u0437\u043D\u0430\u0442\u044C."}`));i.append(s);let o=t.s.notes,a=bt("h3","",`\u0417\u0430\u043F\u0438\u0441\u043A\u0438: ${o.length} \u0438\u0437 ${Jn.length}`);a.style.margin="26px 0 12px",i.append(a,bt("div","lore",o.map(c=>`<div><h3>${Jn[c][0]}</h3>${Jn[c][1]}</div>`).join("")||"\u041F\u043E\u043A\u0430 \u043D\u0438 \u043E\u0434\u043D\u043E\u0439. \u041E\u043D\u0438 \u043B\u0435\u0436\u0430\u0442 \u0432 \u043A\u043E\u043C\u043D\u0430\u0442\u0430\u0445 \u0431\u0435\u0437 \u0434\u0432\u0435\u0440\u0435\u0439.")),e.append(i)}p_menu(){let t=this.G,e=this.sheet(),n=t.opts;this.tabs(e,"menu");let i=bt("div","two"),s=bt("div"),o=bt("div","set"),a=(y,g)=>o.append(bt("span","",y),g),c=(y,g,d)=>{let _=bt("input");return _.type="range",_.min=g,_.max=d,_.step=.05,_.value=n[y],_.oninput=()=>{n[y]=+_.value,t.apply()},_},l=(y,g)=>{let d=bt("div","opts");for(let[_,v]of g){let x=bt("button",n[y]===_?"on":"",v);x.onclick=()=>{n[y]=_,t.apply(),this.render()},d.append(x)}return d};a("\u041C\u044B\u0448\u044C \u0438 \u043F\u0430\u043B\u0435\u0446",c("sens",.3,2.5)),a("\u042F\u0440\u043A\u043E\u0441\u0442\u044C",c("gain",.7,1.8)),a("\u041A\u0430\u0440\u0442\u0438\u043D\u043A\u0430",l("lines",[[210,"\u043A\u0440\u0443\u043F\u043D\u044B\u0439 \u043F\u0438\u043A\u0441\u0435\u043B\u044C"],[300,"\u0441\u0440\u0435\u0434\u043D\u0438\u0439"],[480,"\u0447\u0451\u0442\u043A\u0438\u0439"]])),a("\u0414\u0430\u043B\u044C",l("far",[[2,"\u0431\u043B\u0438\u0436\u0435, \u0431\u044B\u0441\u0442\u0440\u0435\u0435"],[3,"\u0434\u0430\u043B\u044C\u0448\u0435"]]));let h=bt("div","opts"),u=bt("button","on",t.snd.on?"\u0432\u043A\u043B\u044E\u0447\u0451\u043D":"\u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D");u.onclick=()=>{t.snd.toggle(),this.render()},h.append(u),a("\u0417\u0432\u0443\u043A",h),s.append(o);let f=bt("div","stack"),p=bt("button","btn red","\u0418\u0433\u0440\u0430\u0442\u044C \u0434\u0430\u043B\u044C\u0448\u0435"),m=bt("button","btn","\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0438 \u0432\u044B\u0439\u0442\u0438");p.onclick=()=>this.close(),m.onclick=()=>{t.save(),location.hash="",location.reload()},f.append(p,m),s.append(f),i.append(s),i.append(bt("div","keys",t.touch?"<b>\u041B\u0435\u0432\u044B\u0439 \u043A\u0440\u0443\u0433</b><span>\u0438\u0434\u0442\u0438, \u0434\u043E \u043A\u0440\u0430\u044F: \u0431\u0435\u0436\u0430\u0442\u044C</span><b>\u041F\u0440\u0430\u0432\u0430\u044F \u0447\u0430\u0441\u0442\u044C</b><span>\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C</span><b>\u0411\u0438\u0442\u044C</b><span>\u0434\u0435\u0440\u0436\u0438: \u043B\u043E\u043C\u0430\u0442\u044C, \u0441\u0442\u0440\u0435\u043B\u044F\u0442\u044C</span><b>\u0421\u0442\u0430\u0432\u0438\u0442\u044C</b><span>\u0431\u043B\u043E\u043A, \u0434\u0432\u0435\u0440\u044C, \u0441\u044A\u0435\u0441\u0442\u044C, \u043D\u0430\u0436\u0430\u0442\u044C</span><b>\u0420\u044F\u0434 \u0432\u043D\u0438\u0437\u0443</b><span>\u0447\u0442\u043E \u0432 \u0440\u0443\u043A\u0435</span>":"<b>WASD</b><span>\u0438\u0434\u0442\u0438</span><b>\u041C\u044B\u0448\u044C</b><span>\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C</span><b>\u041B\u0435\u0432\u0430\u044F, \u0434\u0435\u0440\u0436\u0430\u0442\u044C</b><span>\u043B\u043E\u043C\u0430\u0442\u044C, \u0431\u0438\u0442\u044C, \u0441\u0442\u0440\u0435\u043B\u044F\u0442\u044C</span><b>Q \u0438\u043B\u0438 \u043F\u0440\u0430\u0432\u0430\u044F \u043A\u043D\u043E\u043F\u043A\u0430</b><span>\u0441\u0442\u0430\u0432\u0438\u0442\u044C, \u0435\u0441\u0442\u044C, \u0437\u0430\u043A\u0438\u0434\u044B\u0432\u0430\u0442\u044C</span><b>\u041A\u043E\u0440\u043E\u0442\u043A\u0438\u0439 \u043A\u043B\u0438\u043A</b><span>\u0442\u043E\u0436\u0435 \u0441\u0442\u0430\u0432\u0438\u0442, \u0435\u0441\u043B\u0438 \u0432 \u0440\u0443\u043A\u0435 \u0431\u043B\u043E\u043A</span><b>R</b><span>\u043F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u044C \u0431\u043B\u043E\u043A</span><b>E</b><span>\u043E\u0442\u043A\u0440\u044B\u0442\u044C, \u043D\u0430\u0436\u0430\u0442\u044C; \u0432 \u043F\u0443\u0441\u0442\u043E\u0442\u0443: \u0441\u043C\u0435\u0442\u0430</span><b>1\u20139, \u043A\u043E\u043B\u0435\u0441\u043E</b><span>\u0447\u0442\u043E \u0432 \u0440\u0443\u043A\u0435</span><b>F</b><span>\u0444\u043E\u043D\u0430\u0440\u0438\u043A</span><b>Shift</b><span>\u0431\u0435\u0436\u0430\u0442\u044C</span><b>C \u0438\u043B\u0438 Ctrl</b><span>\u043F\u0440\u0438\u0433\u043D\u0443\u0442\u044C\u0441\u044F, \u0442\u0438\u0445\u043E</span><b>\u041F\u0440\u043E\u0431\u0435\u043B</b><span>\u043F\u0440\u044B\u0436\u043E\u043A, \u0432\u0432\u0435\u0440\u0445</span><b>M</b><span>\u043F\u043B\u0430\u043D \u0411\u0422\u0418</span><b>J</b><span>\u043B\u0438\u0447\u043D\u043E\u0435 \u0434\u0435\u043B\u043E</span>"+(t.creative?"<b>\u041F\u0440\u043E\u0431\u0435\u043B \u0434\u0432\u0430\u0436\u0434\u044B</b><span>\u043B\u0435\u0442\u0435\u0442\u044C</span>":""))),e.append(i)}dead(t){setTimeout(()=>{this.what="dead",this.arg={who:t},this.G.release?.(),oe("panel").hidden=!1,this.render()},1700)}leave(){let t=oe("panel");t.hidden=!0,t.innerHTML="",this.what=null,oe("hud").hidden=!1,oe("toast").classList.remove("on")}p_dead(){oe("hud").hidden=!0;let t=this.G,e=oe("panel");e.innerHTML="";let n=bt("div","over",`<h2>${this.arg.who}</h2><p>${t.floor===4?"\u0427\u0435\u0440\u043D\u043E\u0442\u0430 \u0437\u0430\u0431\u0440\u0430\u043B\u0430 \u0448\u0430\u0445\u0442\u0443. \u041B\u0438\u0444\u0442 \u0432\u0435\u0440\u043D\u0443\u043B \u0442\u0435\u0431\u044F \u0432 \u043A\u043E\u043D\u0442\u043E\u0440\u0443 \u0441\u043E \u0432\u0441\u0435\u043C\u0438 \u0432\u0435\u0449\u0430\u043C\u0438, \u0447\u0442\u043E \u0431\u044B\u043B\u0438 \u0434\u043E \u043F\u043E\u0434\u044A\u0451\u043C\u0430.":t.s.seat?"\u041E\u0447\u043D\u0451\u0448\u044C\u0441\u044F \u0432 \u0441\u0432\u043E\u0451\u043C \u043A\u0440\u0435\u0441\u043B\u0435. \u041B\u043E\u043C \u043F\u0440\u0438 \u0442\u0435\u0431\u0435, \u043E\u0441\u0442\u0430\u043B\u044C\u043D\u043E\u0435 \u043B\u0435\u0436\u0438\u0442 \u0442\u0430\u043C, \u0433\u0434\u0435 \u0442\u044B \u0443\u043F\u0430\u043B, \u0438 \u043E\u0442\u043C\u0435\u0447\u0435\u043D\u043E \u043D\u0430 \u043F\u043B\u0430\u043D\u0435.":"\u041E\u0447\u043D\u0451\u0448\u044C\u0441\u044F \u0432 \u043D\u0430\u0447\u0430\u043B\u0435 \u044D\u0442\u0430\u0436\u0430. \u041B\u043E\u043C \u043F\u0440\u0438 \u0442\u0435\u0431\u0435, \u043E\u0441\u0442\u0430\u043B\u044C\u043D\u043E\u0435 \u043B\u0435\u0436\u0438\u0442 \u0442\u0430\u043C, \u0433\u0434\u0435 \u0442\u044B \u0443\u043F\u0430\u043B. \u041F\u043E\u0441\u0442\u0430\u0432\u044C \u043A\u0440\u0435\u0441\u043B\u043E, \u0438 \u043F\u0440\u043E\u0441\u044B\u043F\u0430\u0442\u044C\u0441\u044F \u0431\u0443\u0434\u0435\u0448\u044C \u0434\u043E\u043C\u0430."}</p>`),i=bt("button","big","\u041E\u0447\u043D\u0443\u0442\u044C\u0441\u044F");i.onclick=()=>{this.leave(),t.revive(),this.bar(),t.capture?.()},n.append(i),e.append(n),i.focus()}win(){this.what="win",this.G.release?.(),oe("panel").hidden=!1,this.render()}p_win(){oe("hud").hidden=!0;let t=this.G,e=t.s,n=oe("panel"),i=Math.round(e.time);n.innerHTML="";let s=bt("div","over win",`<h2>\u0412\u044B\u0448\u0435\u043B</h2><p>\u0414\u043E\u043C\u0430 \u0432\u0441\u0451 \u043D\u0430 \u0441\u0432\u043E\u0438\u0445 \u043C\u0435\u0441\u0442\u0430\u0445. \u041D\u0430 \u043A\u0443\u0445\u043E\u043D\u043D\u043E\u043C \u0441\u0442\u043E\u043B\u0435 \u0431\u0443\u043C\u0430\u0433\u0430 \u0441 \u043F\u0435\u0447\u0430\u0442\u044C\u044E: \xAB\u041F\u0435\u0440\u0435\u043F\u043B\u0430\u043D\u0438\u0440\u043E\u0432\u043A\u0430 \u0443\u0437\u0430\u043A\u043E\u043D\u0435\u043D\u0430\xBB.</p><p>\u0412\u0440\u0435\u043C\u044F ${Math.floor(i/60)} \u043C\u0438\u043D. \u041E\u0442\u0431\u043E\u0435\u0432 ${e.night}. \u0421\u043D\u0451\u0441 \u0431\u043B\u043E\u043A\u043E\u0432 ${e.stat.broken}, \u043F\u043E\u0441\u0442\u0440\u043E\u0438\u043B ${e.stat.built}. \u0421\u043D\u0438\u043C\u043A\u043E\u0432 ${Object.keys(e.photos).length} \u0438\u0437 ${Object.keys(di).length}, \u0437\u0430\u043F\u0438\u0441\u043E\u043A ${e.notes.length} \u0438\u0437 ${Jn.length}.</p>`),o=bt("button","big","\u0412\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u0434\u043E\u0441\u0442\u0440\u0430\u0438\u0432\u0430\u0442\u044C");o.onclick=()=>{this.leave(),t.story.afterWin(),this.bar(),t.capture?.()};let a=bt("button","mid","\u041D\u043E\u0432\u044B\u0439 \u0434\u043E\u043C, \u0441\u0442\u0440\u043E\u0436\u0435");a.onclick=()=>{this.leave(),t.again()},s.append(o,a,bt("small","","\u0412 \u043D\u043E\u0432\u043E\u043C \u0434\u043E\u043C\u0435 \u0434\u0440\u0443\u0433\u0430\u044F \u043F\u043B\u0430\u043D\u0438\u0440\u043E\u0432\u043A\u0430, \u043E\u0431\u0445\u043E\u0434 \u043A\u0430\u0436\u0434\u044B\u0439 \u0432\u0442\u043E\u0440\u043E\u0439 \u043E\u0442\u0431\u043E\u0439 \u0438 \u0431\u043E\u043B\u044C\u0448\u0435 \u0436\u0438\u043B\u044C\u0446\u043E\u0432. \u0421\u043D\u0438\u043C\u043A\u0438 \u0438 \u0437\u0430\u043F\u0438\u0441\u043A\u0438 \u043E\u0441\u0442\u0430\u043D\u0443\u0442\u0441\u044F \u0441 \u0442\u043E\u0431\u043E\u0439.")),n.append(s)}};var Kn=176,jn=176,Ma=class{constructor(t){this.G=t;let e=this.R=t.R,n=this.w=new Ms(0,404,{},e.mats,e.scene);this.paint();for(let a=0;a<30&&n.stream(Kn+10,jn+10,400,2);a++);let i=Be[0],s=e.g;s.uGridC.value.set(...i.grid),s.uFogC.value.set(...i.fog),s.uFogF.value=40,e.hand.visible=!1,this.fake={world:n,R:e,floor:0,grid:1,creative:!0,player:{x:Kn+10,y:St+1,z:jn+15,eye:1.5,crouch:!1,lamp:!0},ents:[],items:[],snd:{at(){},play(){}},time:0,say(){},shake(){},inview:()=>!0,inv:{held:()=>null}};let o=this.e=new sn(this.fake,"tenant",Kn+14.9,St+1,jn+10.1,{yaw:0});o.act="idle",this.title(),this.t=0,this.m={x:-.1,y:.08},this.a={x:-.5,y:.1},this.mv=a=>{this.m.x=(a.clientX/innerWidth-.5)*2,this.m.y=-(a.clientY/innerHeight-.5)*2,this.used=this.t},addEventListener("pointermove",this.mv),this.rs=()=>this.title(),addEventListener("resize",this.rs)}paint(){let t=this.w,e=(n,i,s,o,a=0)=>t.set(Kn+n,St+1+i,jn+s,o,a,!1);for(let n=2;n<20;n++)for(let i=-2;i<23;i++)for(let s=-1;s<4;s++){let o=n===2||i===-2||i===22;e(i,s,n,s===3?(i+40)%5===0&&n%4===2?(i*7+n)%3===0?A.gridlamp:A.deadlamp:A.ceil:s<0?A.carpet:o?A.wall:0)}for(let[n,i]of[[8,0],[9,0],[10,0],[11,0],[8,1],[9,1],[10,1],[9,2],[10,2],[11,1],[12,0]])for(let s=-3;s<=2;s++)e(n,i,s,0);for(let n=-3;n<2;n++)for(let i=4;i<16;i++)if(e(i,-1,n,A.carpet),e(i,3,n,i===9&&n===-1?A.gridlamp:A.ceil),n>-3)for(let s=0;s<3;s++)i>6&&i<14&&e(i,s,n,0);e(5,1,2,A.wall,1),e(16,1,2,A.wall,5);for(let[n,i]of[[3,7],[3,8],[17,5]])for(let s=0;s<3;s++)e(n,s,i,A.wall);e(1,0,10,A.plank),e(2,0,10,A.plank),e(1,1,10,A.plank),e(2,0,11,A.box,2),e(1,0,11,A.lantern),e(3,0,9,A.wall),e(17,0,11,A.chair,1),e(18,0,10,A.gen,2),e(17,0,10,A.cable),e(16,0,10,A.cable),e(12,0,4,A.wall),e(7,0,4,A.wallr),e(11,-1,3,0),e(10,-1,3,0),e(11,-1,4,0),t.stream}title(){let t=this.R,e=innerHeight>innerWidth*1.05,n=e?["\u041F\u0415\u0420\u0415\u041F\u041B\u0410","\u041D\u0418\u0420\u041E\u0412\u041A\u0410"]:["\u041F\u0415\u0420\u0415\u041F\u041B\u0410\u041D\u0418\u0420\u041E\u0412\u041A\u0410"];if(this.k===e)return;this.k=e,this.mesh&&(t.scene.remove(this.mesh),this.mesh.geometry.dispose());let i=document.createElement("canvas"),s=i.getContext("2d"),o=220;s.font=`900 ${o}px XC, "Arial Narrow", Arial, sans-serif`;let a=Math.max(...n.map(x=>s.measureText(x).width)),c=o*.74;i.width=Math.ceil(a+12),i.height=Math.ceil(c*n.length+6),s.font=`900 ${o}px XC, "Arial Narrow", Arial, sans-serif`,s.fillStyle="#fff",n.forEach((x,R)=>{let S=s.measureText(x).width;s.save(),s.translate(6,c*(R+1)-8),s.scale((i.width-12)/S,1),s.fillText(x,0,0),s.restore()});let l=new Vs(i);l.generateMipmaps=!0,l.minFilter=Mn;let h=t.objMat({TITLE:1});h.uniforms.tT={value:l},h.uniforms.uL.value.set(.5,.42,.3,.55),h.side=Ve;let u=e?4.5:14.4,f=u*i.height/i.width,p=9,m=[],y=[],g=[],d=[],_=[];for(let x=0;x<p;x++){let R=-x*.035,S=x===0?255:70-x*4;for(let[P,b]of[[0,0],[1,0],[1,1],[0,1]])m.push((P-.5)*u,b*f,R),y.push(P,b,0),g.push(4,255,0,0),d.push(S,S*.94,S*.8,255);let T=x*4;_.push(T,T+1,T+2,T,T+2,T+3)}let v=new Se;v.setAttribute("position",new Re(m,3)),v.setAttribute("uvl",new Re(y,3)),v.setAttribute("dat",new ee(new Uint8Array(g),4)),v.setAttribute("tin",new ee(new Uint8Array(d),4,!0)),v.setAttribute("lit",new ee(new Uint8Array(p*16),4,!0)),v.setIndex(_),this.mesh=new Jt(v,h),this.mesh.layers.set(1),this.mesh.position.set(Kn+10,St+1+(e?.55:.42),jn+9.2),t.scene.add(this.mesh)}update(t){if(scrollY>innerHeight||document.hidden)return;let{R:e,G:n,w:i,e:s}=this,o=e.g,a=this.t+=t;n.time=this.fake.time=a,o.uTime.value=a;let c=a-(this.used??-9)>3,l=c?Math.sin(a*.5)*.62:this.m.x,h=c?.12+Math.sin(a*.83)*.12:this.m.y;this.a.x+=(l-this.a.x)*Math.min(1,t*5),this.a.y+=(h-this.a.y)*Math.min(1,t*5);let u=e.cam,f=u.aspect;u.position.set(Kn+10+Math.sin(a*.21)*.12,St+2.62+Math.sin(a*.8)*.02,jn+(this.k?14.6:f>1.5?14.9:16.4)),u.rotation.set(-.015+this.a.y*.02,-this.a.x*.035,Math.sin(a*.5)*.003),u.fov!==e.baseFov&&(u.fov=e.baseFov,u.updateProjectionMatrix());let p=Math.tan(u.fov*Math.PI/360);o.uFP.value.set(u.position.x+.5,u.position.y-.5,u.position.z),o.uFD.value.set(this.a.x*p*f*.92,this.a.y*p,-1).normalize(),o.uFC.value.set(7,6.5,5.4);let m=Math.sin(a*1.7)>.985||a%11>10.6&&Math.sin(a*60)>0?.25:1;this.gr=(this.gr??1)+(m-(this.gr??1))*Math.min(1,t*20),o.uGrid.value=this.gr*.62;let y=this.mesh.material.uniforms.uL.value;y.w=.5*this.gr+.12;let g=(s.x-u.position.x)/(u.position.z-s.z)/(p*f),d=Math.abs(g-this.a.x)<.32;if(this.dk=d?0:(this.dk||0)+t,this.dk>2.6){this.dk=0,this.sp=((this.sp||0)+1)%3;let _=this.k?[[11.6,10.4],[8.4,10.6],[10.6,8]]:[[14.9,10.1],[5.6,10.4],[12.4,7.6]];[s.x,s.z]=[Kn+_[this.sp][0],jn+_[this.sp][1]]}this.k&&!this.k1&&(this.k1=1,s.x=Kn+11.6,s.z=jn+10.4),Object.assign(this.fake.player,{x:u.position.x,z:u.position.z}),s.t+=t,s.d=5,s.act=d?"hunt":"idle",s.moved=0,s.yaw=Math.atan2(u.position.x-s.x,u.position.z-s.z),s.pose(t);for(let _=0;_<4;_++)o.uPL.value[_].w=0;e.fx.uNight.value=.5,e.fx.uSleep.value=Math.max(0,1-a*.9),i.stream(Kn+10,jn+10,6,2),e.draw()}end(){removeEventListener("pointermove",this.mv),removeEventListener("resize",this.rs),this.R.scene.remove(this.mesh),this.e.die(!0),this.w.dispose()}};var rn=r=>document.getElementById(r),mi=rn("cv"),xu=r=>{let t=document.querySelector(".enter p");t.textContent=r,rn("play").textContent="\u041D\u0435 \u0437\u0430\u043F\u0443\u0441\u0442\u0438\u043B\u043E\u0441\u044C"},Cn;try{Cn=new ra(mi)}catch(r){throw xu("\u042D\u0442\u043E\u0442 \u0431\u0440\u0430\u0443\u0437\u0435\u0440 \u043D\u0435 \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442 3D-\u0433\u0440\u0430\u0444\u0438\u043A\u0443. \u041E\u0442\u043A\u0440\u043E\u0439 \u0438\u0433\u0440\u0443 \u0432 \u0441\u0432\u0435\u0436\u0435\u043C Chrome, Edge, Safari \u0438\u043B\u0438 Firefox \u0438 \u0432\u043A\u043B\u044E\u0447\u0438 \u0430\u043F\u043F\u0430\u0440\u0430\u0442\u043D\u043E\u0435 \u0443\u0441\u043A\u043E\u0440\u0435\u043D\u0438\u0435."),r}var ws=new oa,Y=new va(Cn,ws),Fe=new _a(Y);window.game=Y;Y.touch=matchMedia("(pointer: coarse)").matches&&!matchMedia("(any-pointer: fine)").matches;Y.opts={sens:1,gain:1.15,lines:Y.touch?260:300,far:Y.touch?2:3};try{Object.assign(Y.opts,JSON.parse(localStorage.getItem("pereplan-opts")||"{}"))}catch{}Y.apply=()=>{Cn.fx.uGain.value=Y.opts.gain,Cn.lines!==Y.opts.lines&&(Cn.lines=Y.opts.lines),Y.far=Y.opts.far,Cn.size();try{localStorage.setItem("pereplan-opts",JSON.stringify(Y.opts))}catch{}};Y.apply();addEventListener("resize",()=>Cn.size());var ar=null,tc=(r="pereplan-save")=>{try{let t=JSON.parse(localStorage.getItem(r));return t&&t.v===1?t:null}catch{return null}};Y.again=()=>{let r=Y.s,t=or("survive");Object.assign(t,{level:(r.level||0)+1,photos:r.photos,notes:r.notes}),Y.start(t),Fe.bar(),Y.capture(),Y.save()};Uint8Array.prototype.toJSON=function(){return btoa(String.fromCharCode(...this))};var lg=async()=>{await Promise.all([Cn.load("img/tiles.png"),hu("img/models.bin"),document.fonts.load("900 100px XC","\u041F\u0415\u0420\u0415").catch(()=>0)]),ar=new Ma(Y);let r=tc(),t=rn("play");t.disabled=rn("calm").disabled=!1,t.textContent=r?"\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C":"\u0418\u0433\u0440\u0430\u0442\u044C",rn("again").hidden=!r,window.booted=1},ba=r=>{if(ws.wake(),ar?.end(),ar=null,document.body.className="play"+(Y.touch?" touch":""),scrollTo(0,0),rn("hud").hidden=!1,rn("touch").hidden=!Y.touch,Cn.size(),Y.start(r),Fe.bar(),mi.focus({preventScroll:!0}),Y.capture(),Y.touch)try{document.documentElement.requestFullscreen?.({navigationUI:"hide"})?.catch(()=>{})}catch{}};rn("play").onclick=()=>ba(tc()||or("survive"));rn("again").onclick=r=>{let t=r.currentTarget;t.dataset.sure?ba(or("survive")):(t.dataset.sure=1,t.textContent="\u0422\u043E\u0447\u043D\u043E \u0441\u0442\u0435\u0440\u0435\u0442\u044C \u043F\u0440\u043E\u0433\u0440\u0435\u0441\u0441?",setTimeout(()=>{delete t.dataset.sure,t.textContent="\u041D\u0430\u0447\u0430\u0442\u044C \u0437\u0430\u043D\u043E\u0432\u043E"},3e3))};rn("calm").onclick=()=>{let r=tc("pereplan-build");if(r)return ba(r);let t=or("build");[["wall",99],["plank",99],["glass",99],["door",99],["lantern",99],["ladder",99],["carpet",99],["brickr",99]].forEach(([e,n],i)=>{t.inv[i+1]={k:e,n}}),t.plan={0:1,1:1,2:1,3:1},t.top=3,ba(t)};var Hi=()=>document.pointerLockElement===mi;Y.unheld=()=>!Y.touch&&!Y.free&&!Hi();Y.capture=()=>{if(!(Y.touch||Y.mode!=="play")){mi.focus({preventScroll:!0});try{mi.requestPointerLock()?.catch?.(()=>{})}catch{}}};Y.release=()=>{Y.keys={},Y.btnA=Y.btnB=Y.tapA=Y.tapB=!1,Hi()&&document.exitPointerLock()};var Ql=()=>!document.hidden&&document.hasFocus();document.addEventListener("pointerlockchange",()=>{if(Hi()){Y.away=!1;return}if(Y.keys={},Y.btnA=Y.btnB=!1,Y.mode!=="play"||Y.touch||Y.free||!document.body.classList.contains("play"))return;let r=performance.now()-(Y.altAt||-9999)<700;setTimeout(()=>{Hi()||Y.mode!=="play"||(Ql()&&!r?Fe.open("menu"):Y.away=!0)},90)});document.addEventListener("mousemove",r=>{!Hi()||Y.mode!=="play"||Math.abs(r.movementX)>500||Math.abs(r.movementY)>500||ec(r.movementX*.0022,r.movementY*.0022)});var ec=(r,t)=>{let e=Y.player;e.yaw-=r*Y.opts.sens,e.pitch=Math.max(-1.54,Math.min(1.54,e.pitch-t*Y.opts.sens))};Y.turn=ec;mi.addEventListener("mousedown",r=>{if(!(Y.touch||Y.mode!=="play")){if(!Hi()&&!Y.free){Y.away=!1,Y.capture();return}r.button===0&&(Y.btnA=Y.tapA=!0),r.button===2&&(Y.btnB=Y.tapB=!0),r.button===1&&r.preventDefault()}});addEventListener("mouseup",r=>{r.button===0&&(Y.btnA=!1),r.button===2&&(Y.btnB=!1)});mi.addEventListener("contextmenu",r=>r.preventDefault());addEventListener("wheel",r=>{if(Y.mode==="play"&&document.body.classList.contains("play")){let t=performance.now(),e=r.deltaMode?r.deltaY*40:r.deltaY;(t-(Y.wh||0)>220||e*(Y.wd||0)<0)&&(Y.wd=0),Y.wh=t;let n=Y.wd;Y.wd=(Y.wd||0)+e,(!n||Math.abs(Y.wd)>90)&&(Fe.pick(Y.s.hot+(e>0?1:-1)),Y.wd=Math.sign(e)*.01)}},{passive:!0});var vu={KeyW:"fwd",ArrowUp:"fwd",KeyS:"back",ArrowDown:"back",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",Space:"jump",ShiftLeft:"run",ShiftRight:"run",KeyC:"crouch",ControlLeft:"crouch"},nc=()=>{let r=Y.story.inCab();if(r==="down"){let t=Y.s.floor+1;return Y.story.ride(t)}if(r==="up")return Fe.open("lift");Y.use()||Fe.open("craft")};Y.act=nc;addEventListener("keydown",r=>{if(!document.body.classList.contains("play"))return;if(r.key==="Alt"||r.key==="Meta"){Y.altAt=performance.now(),r.preventDefault();return}if(r.altKey||r.metaKey){r.preventDefault();return}let t=vu[r.code];if(Y.mode==="play"){if(!Y.touch&&!Y.free&&!Hi()&&(Y.away=!1,Y.capture()),r.code==="KeyQ"){r.preventDefault(),r.repeat||(Y.btnB=Y.tapB=!0);return}if(t){if(t==="jump"&&Y.creative&&!r.repeat){let e=performance.now();e-(Y.sp||0)<280&&(Y.player.fly=!Y.player.fly),Y.sp=e}Y.keys[t]=!0,r.preventDefault();return}if(r.repeat)return;r.code==="KeyE"?(r.preventDefault(),nc()):r.code==="Tab"?(r.preventDefault(),Fe.open("craft")):r.code==="KeyF"?Y.torch():r.code==="KeyR"?(Y.rot=((Y.rot||0)+1)%4,ws.play("ui")):r.code==="KeyM"?Fe.open("map"):r.code==="KeyJ"?Fe.open("file"):r.code==="KeyP"||r.code==="Escape"?Fe.open("menu"):/^Digit[1-9]$/.test(r.code)?Fe.pick(+r.code[5]-1):r.code==="KeyH"&&(Y.noHud=!Y.noHud,rn("hud").style.opacity=Y.noHud?0:1)}else Y.mode==="panel"&&["KeyE","Tab","Escape","KeyM","KeyJ","KeyP"].includes(r.code)&&(r.preventDefault(),Fe.close())});addEventListener("keyup",r=>{if(r.key==="Alt"||r.key==="Meta"){Y.altAt=performance.now(),r.preventDefault();return}r.code==="KeyQ"&&(Y.btnB=!1);let t=vu[r.code];t&&(Y.keys[t]=!1)});addEventListener("blur",()=>{Y.keys={},Y.btnA=Y.btnB=!1,ws.hush(!0),Y.s&&Y.mode==="play"&&Y.save()});addEventListener("focus",()=>{ws.hush(!1),Y.away&&Y.capture()});document.addEventListener("visibilitychange",()=>{ws.hush(document.hidden),document.hidden&&Y.s&&Y.save()});addEventListener("pagehide",()=>Y.save());var Qn={},_u=rn("stick"),Mu=_u.firstElementChild,bu=(r,t)=>{let e=_u.getBoundingClientRect(),n=(r-e.left-e.width/2)/(e.width/2),i=(t-e.top-e.height/2)/(e.height/2),s=Math.hypot(n,i),o=s>1.35?1.35/s:1;Y.stick={x:n*o,y:i*o},Mu.style.transform=`translate(${n*o*46}px, ${i*o*46}px)`};mi.addEventListener("pointerdown",r=>{r.pointerType==="mouse"||Y.mode!=="play"||(r.preventDefault(),Y.touch||(Y.touch=!0,document.body.classList.add("touch"),rn("touch").hidden=!1),r.clientX<innerWidth*.42&&r.clientY>innerHeight*.34&&!Qn.stick?(Qn.stick=r.pointerId,bu(r.clientX,r.clientY)):Qn[r.pointerId]={x:r.clientX,y:r.clientY})});addEventListener("pointermove",r=>{if(Qn.stick===r.pointerId)return bu(r.clientX,r.clientY);let t=Qn[r.pointerId];!t||Y.mode!=="play"||(ec((r.clientX-t.x)*.0062,(r.clientY-t.y)*.0062),t.x=r.clientX,t.y=r.clientY)});var wu=r=>{Qn.stick===r.pointerId&&(Qn.stick=null,Y.stick=null,Mu.style.transform=""),delete Qn[r.pointerId]};addEventListener("pointerup",wu);addEventListener("pointercancel",wu);document.querySelectorAll("#touch .t").forEach(r=>{let t=r.dataset.t,e=i=>{if(i.preventDefault(),Y.mode==="play"){if(r.classList.add("on"),Qn[i.pointerId]={x:i.clientX,y:i.clientY},t==="hit"&&(Y.btnA=Y.tapA=!0),t==="put"){if(Y.story.inCab())return nc();Y.btnB=Y.tapB=!0}if(t==="jump"&&(Y.keys.jump=!0,Y.creative)){let s=performance.now();s-(Y.sp||0)<300&&(Y.player.fly=!Y.player.fly),Y.sp=s}t==="crouch"&&(Y.keys.crouch=!Y.keys.crouch,r.classList.toggle("held",Y.keys.crouch),r.textContent=Y.keys.crouch?"\u0412\u0441\u0442\u0430\u0442\u044C":"\u0421\u0435\u0441\u0442\u044C"),t==="lamp"&&Y.torch(),t==="bag"&&Fe.open("craft"),t==="map"&&Fe.open("map"),t==="menu"&&Fe.open("menu")}},n=i=>{r.classList.remove("on"),t==="hit"&&(Y.btnA=!1),t==="put"&&(Y.btnB=!1),t==="jump"&&(Y.keys.jump=!1)};r.addEventListener("pointerdown",e),r.addEventListener("pointerup",n),r.addEventListener("pointercancel",n),r.addEventListener("pointerleave",n),r.addEventListener("contextmenu",i=>i.preventDefault())});var yu=0,jl=0,Su=r=>{requestAnimationFrame(Su);let t=Math.min(.05,(r-yu)/1e3||0);if(yu=r,ar){ar.update(t);return}if(Y.world&&Y.mode!=="panel"){if(Y.mode==="play"&&!Y.free&&!Y.touch&&(Y.away||!Ql())){Ql()&&Fe.tick(0);return}Y.slow&&(t*=Y.slow),Y.update(t),Y.mode==="play"&&Fe.tick(t),Cn.draw(),jl+=t,jl>12&&Y.mode==="play"&&(jl=0,Y.save())}};requestAnimationFrame(Su);lg().catch(r=>{throw xu("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0438\u0433\u0440\u0443. \u041E\u0431\u043D\u043E\u0432\u0438 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443."),r});window.DEFB=r=>Y.world&&A[r];
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
