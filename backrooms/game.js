var md=0,lu=1,gd=2;var cu=1,xd=2,yn=3,Zi=0,ni=1,He=2,Wn=0,qs=1,Yo=2,hu=3,uu=4,yd=5,xs=100,vd=101,_d=102,Md=103,bd=104,wd=200,Sd=201,Td=202,Ed=203,il=204,nl=205,Ad=206,Rd=207,Cd=208,Pd=209,Id=210,Ld=211,Dd=212,zd=213,Nd=214,El=0,Al=1,Rl=2,Xs=3,Cl=4,Pl=5,Il=6,Ll=7,fu=0,Ud=1,Fd=2,qn=0,kd=1,Bd=2,Od=3,Vd=4,Hd=5,Gd=6,Wd=7;var du=300,Ks=301,js=302,Dl=303,zl=304,Zo=306,Dr=1e3,gs=1001,sl=1002,ei=1003,qd=1004;var $o=1005;var ci=1006,Nl=1007;var vn=1008;var $i=1009,pu=1010,mu=1011,Or=1012,Ul=1013,_n=1014,_i=1015,bs=1016,Fl=1017,kl=1018,Vr=1020,gu=35902,xu=35899,yu=1021,vu=1022,fi=1023,zr=1026,Hr=1027,Bl=1028,Ol=1029,_u=1030,Vl=1031;var Hl=1033,Jo=33776,Ko=33777,jo=33778,Qo=33779,Gl=35840,Wl=35841,ql=35842,Xl=35843,Yl=36196,Zl=37492,$l=37496,Jl=37808,Kl=37809,jl=37810,Ql=37811,tc=37812,ec=37813,ic=37814,nc=37815,sc=37816,rc=37817,oc=37818,ac=37819,lc=37820,cc=37821,hc=36492,uc=36494,fc=36495,dc=36283,pc=36284,mc=36285,gc=36286;var Io=2300,rl=2301,el=2302,eu=2400,iu=2401,nu=2402;var Xd=3200,Yd=3201;var Zd=0,$d=1,Xn="",Ui="srgb",Vn="srgb-linear",Lo="linear",fe="srgb";var Gs=7680;var su=519,Jd=512,Kd=513,jd=514,Mu=515,Qd=516,tp=517,ep=518,ip=519,ru=35044;var Mn="300 es",on=2e3,Do=2001;var Hn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let s=0,o=n.length;s<o;s++)n[s].call(this,t);t.target=null}}},ai=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ih=Math.PI/180,ol=180/Math.PI;function ta(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ai[r&255]+ai[r>>8&255]+ai[r>>16&255]+ai[r>>24&255]+"-"+ai[t&255]+ai[t>>8&255]+"-"+ai[t>>16&15|64]+ai[t>>24&255]+"-"+ai[e&63|128]+ai[e>>8&255]+"-"+ai[e>>16&255]+ai[e>>24&255]+ai[i&255]+ai[i>>8&255]+ai[i>>16&255]+ai[i>>24&255]).toLowerCase()}function Wt(r,t,e){return Math.max(t,Math.min(e,r))}function fm(r,t){return(r%t+t)%t}function Lh(r,t,e){return(1-e)*r+e*t}function So(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Si(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var Ct=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Wt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Wt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*n+t.x,this.y=s*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ve=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,o,a){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],f=s[o+0],d=s[o+1],g=s[o+2],v=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==f||c!==d||h!==g){let m=1-a,p=l*f+c*d+h*g+u*v,y=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let M=Math.sqrt(_),S=Math.atan2(M,p*y);m=Math.sin(m*S)/M,a=Math.sin(a*S)/M}let x=a*y;if(l=l*m+f*x,c=c*m+d*x,h=h*m+g*x,u=u*m+v*x,m===1-a){let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,s,o){let a=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return t[e]=a*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-a*d,t[e+2]=c*g+h*d+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(n/2),u=a(s/2),f=l(i/2),d=l(n/2),g=l(s/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(o-n)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(n+o)/d,this._z=(s+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(s-c)/d,this._x=(n+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-n)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Wt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+n*c-s*l,this._y=n*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-n*a,this._w=o*h-i*a-n*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,n=this._y,s=this._z,o=this._w,a=o*t._w+i*t._x+n*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=n,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*n+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=n*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class r{constructor(t=0,e=0,i=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*n-a*i),h=2*(a*e-s*n),u=2*(s*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-s*u,this.z=n+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this.z=Wt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this.z=Wt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Wt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=n*l-s*a,this.y=s*o-i*l,this.z=i*a-n*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Dh.copy(this).projectOnVector(t),this.sub(Dh)}reflect(t){return this.sub(Dh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Wt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Dh=new z,Yf=new Ve,kt=class r{constructor(t,e,i,n,s,o,a,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,o,a,l,c)}set(t,e,i,n,s,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],v=n[0],m=n[3],p=n[6],y=n[1],_=n[4],x=n[7],M=n[2],S=n[5],w=n[8];return s[0]=o*v+a*y+l*M,s[3]=o*m+a*_+l*S,s[6]=o*p+a*x+l*w,s[1]=c*v+h*y+u*M,s[4]=c*m+h*_+u*S,s[7]=c*p+h*x+u*w,s[2]=f*v+d*y+g*M,s[5]=f*m+d*_+g*S,s[8]=f*p+d*x+g*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*s*h+i*a*l+n*s*c-n*o*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*s,d=c*s-o*l,g=e*u+i*f+n*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(n*c-h*i)*v,t[2]=(a*i-n*o)*v,t[3]=f*v,t[4]=(h*e-n*l)*v,t[5]=(n*s-a*e)*v,t[6]=d*v,t[7]=(i*l-c*e)*v,t[8]=(o*e-i*s)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-n*c,n*l,-n*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(zh.makeScale(t,e)),this}rotate(t){return this.premultiply(zh.makeRotation(-t)),this}translate(t,e){return this.premultiply(zh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},zh=new kt;function bu(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function zo(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function np(){let r=zo("canvas");return r.style.display="block",r}var Zf={};function Nr(r){r in Zf||(Zf[r]=!0,console.warn(r))}function sp(r,t,e){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var $f=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jf=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function dm(){let r={enabled:!0,workingColorSpace:Vn,spaces:{},convert:function(n,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===fe&&(n.r=On(n.r),n.g=On(n.g),n.b=On(n.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===fe&&(n.r=Lr(n.r),n.g=Lr(n.g),n.b=Lr(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Xn?Lo:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,o){return n.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,s){return Nr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(n,s)},toWorkingColorSpace:function(n,s){return Nr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(n,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[Vn]:{primaries:t,whitePoint:i,transfer:Lo,toXYZ:$f,fromXYZ:Jf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ui},outputColorSpaceConfig:{drawingBufferColorSpace:Ui}},[Ui]:{primaries:t,whitePoint:i,transfer:fe,toXYZ:$f,fromXYZ:Jf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ui}}}),r}var se=dm();function On(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Lr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var xr,al=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{xr===void 0&&(xr=zo("canvas")),xr.width=t.width,xr.height=t.height;let n=xr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=xr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=zo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let o=0;o<s.length;o++)s[o]=On(s[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(On(e[i]/255)*255):e[i]=On(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},pm=0,Ur=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=ta(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?s.push(Nh(n[o].image)):s.push(Nh(n[o]))}else s=Nh(n);i.url=s}return e||(t.images[this.uuid]=i),i}};function Nh(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?al.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var mm=0,Uh=new z,hi=class r extends Hn{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,i=gs,n=gs,s=ci,o=vn,a=fi,l=$i,c=r.DEFAULT_ANISOTROPY,h=Xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=ta(),this.name="",this.source=new Ur(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Uh).x}get height(){return this.source.getSize(Uh).y}get depth(){return this.source.getSize(Uh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==du)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Dr:t.x=t.x-Math.floor(t.x);break;case gs:t.x=t.x<0?0:1;break;case sl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Dr:t.y=t.y-Math.floor(t.y);break;case gs:t.y=t.y<0?0:1;break;case sl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};hi.DEFAULT_IMAGE=null;hi.DEFAULT_MAPPING=du;hi.DEFAULT_ANISOTROPY=1;var Te=class r{constructor(t=0,e=0,i=0,n=1){r.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,x=(d+1)/2,M=(p+1)/2,S=(h+f)/4,w=(u+v)/4,E=(g+m)/4;return _>x&&_>M?_<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(_),n=S/i,s=w/i):x>M?x<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(x),i=S/n,s=E/n):M<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(M),i=w/s,n=E/s),this.set(i,n,s,e),this}let y=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-v)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this.z=Wt(this.z,t.z,e.z),this.w=Wt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this.z=Wt(this.z,t,e),this.w=Wt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Wt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ll=class extends Hn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ci,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e);let n={width:t,height:e,depth:i.depth},s=new hi(n);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:ci,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isArrayTexture=this.textures[n].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Ur(n)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ki=class extends ll{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ys=class extends hi{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ei,this.minFilter=ei,this.wrapR=gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var cl=class extends hi{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ei,this.minFilter=ei,this.wrapR=gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var de=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(nn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(nn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=nn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,nn):nn.fromBufferAttribute(s,o),nn.applyMatrix4(t.matrixWorld),this.expandByPoint(nn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Da.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Da.copy(i.boundingBox)),Da.applyMatrix4(t.matrixWorld),this.union(Da)}let n=t.children;for(let s=0,o=n.length;s<o;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,nn),nn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(To),za.subVectors(this.max,To),yr.subVectors(t.a,To),vr.subVectors(t.b,To),_r.subVectors(t.c,To),hs.subVectors(vr,yr),us.subVectors(_r,vr),Bs.subVectors(yr,_r);let e=[0,-hs.z,hs.y,0,-us.z,us.y,0,-Bs.z,Bs.y,hs.z,0,-hs.x,us.z,0,-us.x,Bs.z,0,-Bs.x,-hs.y,hs.x,0,-us.y,us.x,0,-Bs.y,Bs.x,0];return!Fh(e,yr,vr,_r,za)||(e=[1,0,0,0,1,0,0,0,1],!Fh(e,yr,vr,_r,za))?!1:(Na.crossVectors(hs,us),e=[Na.x,Na.y,Na.z],Fh(e,yr,vr,_r,za))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,nn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(nn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Nn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Nn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Nn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Nn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Nn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Nn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Nn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Nn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Nn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Nn=[new z,new z,new z,new z,new z,new z,new z,new z],nn=new z,Da=new de,yr=new z,vr=new z,_r=new z,hs=new z,us=new z,Bs=new z,To=new z,za=new z,Na=new z,Os=new z;function Fh(r,t,e,i,n){for(let s=0,o=r.length-3;s<=o;s+=3){Os.fromArray(r,s);let a=n.x*Math.abs(Os.x)+n.y*Math.abs(Os.y)+n.z*Math.abs(Os.z),l=t.dot(Os),c=e.dot(Os),h=i.dot(Os);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var gm=new de,Eo=new z,kh=new z,an=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):gm.setFromPoints(t).getCenter(i);let n=0;for(let s=0,o=t.length;s<o;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Eo.subVectors(t,this.center);let e=Eo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Eo,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(kh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Eo.copy(t.center).add(kh)),this.expandByPoint(Eo.copy(t.center).sub(kh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Un=new z,Bh=new z,Ua=new z,fs=new z,Oh=new z,Fa=new z,Vh=new z,Gn=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Un)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Un.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Un.copy(this.origin).addScaledVector(this.direction,e),Un.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Bh.copy(t).add(e).multiplyScalar(.5),Ua.copy(e).sub(t).normalize(),fs.copy(this.origin).sub(Bh);let s=t.distanceTo(e)*.5,o=-this.direction.dot(Ua),a=fs.dot(this.direction),l=-fs.dot(Ua),c=fs.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=s*h,u>=0)if(f>=-g)if(f<=g){let v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Bh).addScaledVector(Ua,f),d}intersectSphere(t,e){Un.subVectors(t.center,this.origin);let i=Un.dot(this.direction),n=Un.dot(Un)-i*i,s=t.radius*t.radius;if(n>s)return null;let o=Math.sqrt(s-n),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,n=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,n=(t.min.x-f.x)*c),h>=0?(s=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||s>n||((s>i||isNaN(i))&&(i=s),(o<n||isNaN(n))&&(n=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>n)||((a>i||i!==i)&&(i=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Un)!==null}intersectTriangle(t,e,i,n,s){Oh.subVectors(e,t),Fa.subVectors(i,t),Vh.crossVectors(Oh,Fa);let o=this.direction.dot(Vh),a;if(o>0){if(n)return null;a=1}else if(o<0)a=-1,o=-o;else return null;fs.subVectors(this.origin,t);let l=a*this.direction.dot(Fa.crossVectors(fs,Fa));if(l<0)return null;let c=a*this.direction.dot(Oh.cross(fs));if(c<0||l+c>o)return null;let h=-a*fs.dot(Vh);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ut=class r{constructor(t,e,i,n,s,o,a,l,c,h,u,f,d,g,v,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,o,a,l,c,h,u,f,d,g,v,m)}set(t,e,i,n,s,o,a,l,c,h,u,f,d,g,v,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,n=1/Mr.setFromMatrixColumn(t,0).length(),s=1/Mr.setFromMatrixColumn(t,1).length(),o=1/Mr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-v*c,e[9]=-a*l,e[2]=v-f*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f+v*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=v+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f-v*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=v-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=v-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-v*u}else if(t.order==="XZY"){let f=o*l,d=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(xm,t,ym)}lookAt(t,e,i){let n=this.elements;return zi.subVectors(t,e),zi.lengthSq()===0&&(zi.z=1),zi.normalize(),ds.crossVectors(i,zi),ds.lengthSq()===0&&(Math.abs(i.z)===1?zi.x+=1e-4:zi.z+=1e-4,zi.normalize(),ds.crossVectors(i,zi)),ds.normalize(),ka.crossVectors(zi,ds),n[0]=ds.x,n[4]=ka.x,n[8]=zi.x,n[1]=ds.y,n[5]=ka.y,n[9]=zi.y,n[2]=ds.z,n[6]=ka.z,n[10]=zi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],v=i[6],m=i[10],p=i[14],y=i[3],_=i[7],x=i[11],M=i[15],S=n[0],w=n[4],E=n[8],T=n[12],b=n[1],C=n[5],P=n[9],I=n[13],D=n[2],U=n[6],O=n[10],$=n[14],G=n[3],it=n[7],ht=n[11],dt=n[15];return s[0]=o*S+a*b+l*D+c*G,s[4]=o*w+a*C+l*U+c*it,s[8]=o*E+a*P+l*O+c*ht,s[12]=o*T+a*I+l*$+c*dt,s[1]=h*S+u*b+f*D+d*G,s[5]=h*w+u*C+f*U+d*it,s[9]=h*E+u*P+f*O+d*ht,s[13]=h*T+u*I+f*$+d*dt,s[2]=g*S+v*b+m*D+p*G,s[6]=g*w+v*C+m*U+p*it,s[10]=g*E+v*P+m*O+p*ht,s[14]=g*T+v*I+m*$+p*dt,s[3]=y*S+_*b+x*D+M*G,s[7]=y*w+_*C+x*U+M*it,s[11]=y*E+_*P+x*O+M*ht,s[15]=y*T+_*I+x*$+M*dt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+s*l*u-n*c*u-s*a*f+i*c*f+n*a*d-i*l*d)+v*(+e*l*d-e*c*f+s*o*f-n*o*d+n*c*h-s*l*h)+m*(+e*c*u-e*a*d-s*o*u+i*o*d+s*a*h-i*c*h)+p*(-n*a*h-e*l*u+e*a*f+n*o*u-i*o*f+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],v=t[13],m=t[14],p=t[15],y=u*m*c-v*f*c+v*l*d-a*m*d-u*l*p+a*f*p,_=g*f*c-h*m*c-g*l*d+o*m*d+h*l*p-o*f*p,x=h*v*c-g*u*c+g*a*d-o*v*d-h*a*p+o*u*p,M=g*u*l-h*v*l-g*a*f+o*v*f+h*a*m-o*u*m,S=e*y+i*_+n*x+s*M;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/S;return t[0]=y*w,t[1]=(v*f*s-u*m*s-v*n*d+i*m*d+u*n*p-i*f*p)*w,t[2]=(a*m*s-v*l*s+v*n*c-i*m*c-a*n*p+i*l*p)*w,t[3]=(u*l*s-a*f*s-u*n*c+i*f*c+a*n*d-i*l*d)*w,t[4]=_*w,t[5]=(h*m*s-g*f*s+g*n*d-e*m*d-h*n*p+e*f*p)*w,t[6]=(g*l*s-o*m*s-g*n*c+e*m*c+o*n*p-e*l*p)*w,t[7]=(o*f*s-h*l*s+h*n*c-e*f*c-o*n*d+e*l*d)*w,t[8]=x*w,t[9]=(g*u*s-h*v*s-g*i*d+e*v*d+h*i*p-e*u*p)*w,t[10]=(o*v*s-g*a*s+g*i*c-e*v*c-o*i*p+e*a*p)*w,t[11]=(h*a*s-o*u*s-h*i*c+e*u*c+o*i*d-e*a*d)*w,t[12]=M*w,t[13]=(h*v*n-g*u*n+g*i*f-e*v*f-h*i*m+e*u*m)*w,t[14]=(g*a*n-o*v*n-g*i*l+e*v*l+o*i*m-e*a*m)*w,t[15]=(o*u*n-h*a*n+h*i*l-e*u*l-o*i*f+e*a*f)*w,this}scale(t){let e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),s=1-i,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-n*l,c*l+n*a,0,c*a+n*l,h*a+i,h*l-n*o,0,c*l-n*a,h*l+n*o,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,o){return this.set(1,i,s,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,u=a+a,f=s*c,d=s*h,g=s*u,v=o*h,m=o*u,p=a*u,y=l*c,_=l*h,x=l*u,M=i.x,S=i.y,w=i.z;return n[0]=(1-(v+p))*M,n[1]=(d+x)*M,n[2]=(g-_)*M,n[3]=0,n[4]=(d-x)*S,n[5]=(1-(f+p))*S,n[6]=(m+y)*S,n[7]=0,n[8]=(g+_)*w,n[9]=(m-y)*w,n[10]=(1-(f+v))*w,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements,s=Mr.set(n[0],n[1],n[2]).length(),o=Mr.set(n[4],n[5],n[6]).length(),a=Mr.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),t.x=n[12],t.y=n[13],t.z=n[14],sn.copy(this);let c=1/s,h=1/o,u=1/a;return sn.elements[0]*=c,sn.elements[1]*=c,sn.elements[2]*=c,sn.elements[4]*=h,sn.elements[5]*=h,sn.elements[6]*=h,sn.elements[8]*=u,sn.elements[9]*=u,sn.elements[10]*=u,e.setFromRotationMatrix(sn),i.x=s,i.y=o,i.z=a,this}makePerspective(t,e,i,n,s,o,a=on,l=!1){let c=this.elements,h=2*s/(e-t),u=2*s/(i-n),f=(e+t)/(e-t),d=(i+n)/(i-n),g,v;if(l)g=s/(o-s),v=o*s/(o-s);else if(a===on)g=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===Do)g=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,s,o,a=on,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-n),f=-(e+t)/(e-t),d=-(i+n)/(i-n),g,v;if(l)g=1/(o-s),v=o/(o-s);else if(a===on)g=-2/(o-s),v=-(o+s)/(o-s);else if(a===Do)g=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Mr=new z,sn=new Ut,xm=new z(0,0,0),ym=new z(1,1,1),ds=new z,ka=new z,zi=new z,Kf=new Ut,jf=new Ve,ui=class r{constructor(t=0,e=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,s=n[0],o=n[4],a=n[8],l=n[1],c=n[5],h=n[9],u=n[2],f=n[6],d=n[10];switch(e){case"XYZ":this._y=Math.asin(Wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Wt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Wt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Wt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Wt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Kf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Kf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return jf.setFromEuler(this),this.setFromQuaternion(jf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ui.DEFAULT_ORDER="XYZ";var No=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},vm=0,Qf=new z,br=new Ve,Fn=new Ut,Ba=new z,Ao=new z,_m=new z,Mm=new Ve,td=new z(1,0,0),ed=new z(0,1,0),id=new z(0,0,1),nd={type:"added"},bm={type:"removed"},wr={type:"childadded",child:null},Hh={type:"childremoved",child:null},Bi=class r extends Hn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=ta(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new z,e=new ui,i=new Ve,n=new z(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Ut},normalMatrix:{value:new kt}}),this.matrix=new Ut,this.matrixWorld=new Ut,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new No,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return br.setFromAxisAngle(t,e),this.quaternion.multiply(br),this}rotateOnWorldAxis(t,e){return br.setFromAxisAngle(t,e),this.quaternion.premultiply(br),this}rotateX(t){return this.rotateOnAxis(td,t)}rotateY(t){return this.rotateOnAxis(ed,t)}rotateZ(t){return this.rotateOnAxis(id,t)}translateOnAxis(t,e){return Qf.copy(t).applyQuaternion(this.quaternion),this.position.add(Qf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(td,t)}translateY(t){return this.translateOnAxis(ed,t)}translateZ(t){return this.translateOnAxis(id,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ba.copy(t):Ba.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Ao.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fn.lookAt(Ao,Ba,this.up):Fn.lookAt(Ba,Ao,this.up),this.quaternion.setFromRotationMatrix(Fn),n&&(Fn.extractRotation(n.matrixWorld),br.setFromRotationMatrix(Fn),this.quaternion.premultiply(br.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(nd),wr.child=t,this.dispatchEvent(wr),wr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(bm),Hh.child=t,this.dispatchEvent(Hh),Hh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(nd),wr.child=t,this.dispatchEvent(wr),wr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ao,t,_m),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ao,Mm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(a=>({...a})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));n.material=a}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];n.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=n,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}};Bi.DEFAULT_UP=new z(0,1,0);Bi.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var rn=new z,kn=new z,Gh=new z,Bn=new z,Sr=new z,Tr=new z,sd=new z,Wh=new z,qh=new z,Xh=new z,Yh=new Te,Zh=new Te,$h=new Te,je=class r{constructor(t=new z,e=new z,i=new z){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),rn.subVectors(t,e),n.cross(rn);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){rn.subVectors(n,e),kn.subVectors(i,e),Gh.subVectors(t,e);let o=rn.dot(rn),a=rn.dot(kn),l=rn.dot(Gh),c=kn.dot(kn),h=kn.dot(Gh),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return s.set(1-d-g,g,d)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Bn)===null?!1:Bn.x>=0&&Bn.y>=0&&Bn.x+Bn.y<=1}static getInterpolation(t,e,i,n,s,o,a,l){return this.getBarycoord(t,e,i,n,Bn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Bn.x),l.addScaledVector(o,Bn.y),l.addScaledVector(a,Bn.z),l)}static getInterpolatedAttribute(t,e,i,n,s,o){return Yh.setScalar(0),Zh.setScalar(0),$h.setScalar(0),Yh.fromBufferAttribute(t,e),Zh.fromBufferAttribute(t,i),$h.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(Yh,s.x),o.addScaledVector(Zh,s.y),o.addScaledVector($h,s.z),o}static isFrontFacing(t,e,i,n){return rn.subVectors(i,e),kn.subVectors(t,e),rn.cross(kn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return rn.subVectors(this.c,this.b),kn.subVectors(this.a,this.b),rn.cross(kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return r.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,s=this.c,o,a;Sr.subVectors(n,i),Tr.subVectors(s,i),Wh.subVectors(t,i);let l=Sr.dot(Wh),c=Tr.dot(Wh);if(l<=0&&c<=0)return e.copy(i);qh.subVectors(t,n);let h=Sr.dot(qh),u=Tr.dot(qh);if(h>=0&&u<=h)return e.copy(n);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Sr,o);Xh.subVectors(t,s);let d=Sr.dot(Xh),g=Tr.dot(Xh);if(g>=0&&d<=g)return e.copy(s);let v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(Tr,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return sd.subVectors(s,n),a=(u-h)/(u-h+(d-g)),e.copy(n).addScaledVector(sd,a);let p=1/(m+v+f);return o=v*p,a=f*p,e.copy(i).addScaledVector(Sr,o).addScaledVector(Tr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},rp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ps={h:0,s:0,l:0},Oa={h:0,s:0,l:0};function Jh(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var ie=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ui){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=se.workingColorSpace){return this.r=t,this.g=e,this.b=i,se.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=se.workingColorSpace){if(t=fm(t,1),e=Wt(e,0,1),i=Wt(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=Jh(o,s,t+1/3),this.g=Jh(o,s,t),this.b=Jh(o,s,t-1/3)}return se.colorSpaceToWorking(this,n),this}setStyle(t,e=Ui){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=n[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ui){let i=rp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=On(t.r),this.g=On(t.g),this.b=On(t.b),this}copyLinearToSRGB(t){return this.r=Lr(t.r),this.g=Lr(t.g),this.b=Lr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ui){return se.workingToColorSpace(li.copy(this),t),Math.round(Wt(li.r*255,0,255))*65536+Math.round(Wt(li.g*255,0,255))*256+Math.round(Wt(li.b*255,0,255))}getHexString(t=Ui){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.workingToColorSpace(li.copy(this),e);let i=li.r,n=li.g,s=li.b,o=Math.max(i,n,s),a=Math.min(i,n,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(n-s)/u+(n<s?6:0);break;case n:l=(s-i)/u+2;break;case s:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.workingToColorSpace(li.copy(this),e),t.r=li.r,t.g=li.g,t.b=li.b,t}getStyle(t=Ui){se.workingToColorSpace(li.copy(this),t);let e=li.r,i=li.g,n=li.b;return t!==Ui?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(ps),this.setHSL(ps.h+t,ps.s+e,ps.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ps),t.getHSL(Oa);let i=Lh(ps.h,Oa.h,e),n=Lh(ps.s,Oa.s,e),s=Lh(ps.l,Oa.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},li=new ie;ie.NAMES=rp;var wm=0,ys=class extends Hn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=ta(),this.name="",this.type="Material",this.blending=qs,this.side=Zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=il,this.blendDst=nl,this.blendEquation=xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=Xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=su,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gs,this.stencilZFail=Gs,this.stencilZPass=Gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==qs&&(i.blending=this.blending),this.side!==Zi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==il&&(i.blendSrc=this.blendSrc),this.blendDst!==nl&&(i.blendDst=this.blendDst),this.blendEquation!==xs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Xs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==su&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Gs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Gs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=n(t.textures),o=n(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Uo=class extends ys{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=fu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var qe=new z,Va=new Ct,Sm=0,Et=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ru,this.updateRanges=[],this.gpuType=_i,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Va.fromBufferAttribute(this,e),Va.applyMatrix3(t),this.setXY(e,Va.x,Va.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=So(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Si(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=So(e,this.array)),e}setX(t,e){return this.normalized&&(e=Si(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=So(e,this.array)),e}setY(t,e){return this.normalized&&(e=Si(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=So(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Si(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=So(e,this.array)),e}setW(t,e){return this.normalized&&(e=Si(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Si(e,this.array),i=Si(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=Si(e,this.array),i=Si(i,this.array),n=Si(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=Si(e,this.array),i=Si(i,this.array),n=Si(n,this.array),s=Si(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ru&&(t.usage=this.usage),t}};var Fo=class extends Et{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ko=class extends Et{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Fi=class extends Et{constructor(t,e,i){super(new Float32Array(t),e,i)}},Tm=0,Yi=new Ut,Kh=new Bi,Er=new z,Ni=new de,Ro=new de,Je=new z,Ee=class r extends Hn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=ta(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bu(t)?ko:Fo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new kt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Yi.makeRotationFromQuaternion(t),this.applyMatrix4(Yi),this}rotateX(t){return Yi.makeRotationX(t),this.applyMatrix4(Yi),this}rotateY(t){return Yi.makeRotationY(t),this.applyMatrix4(Yi),this}rotateZ(t){return Yi.makeRotationZ(t),this.applyMatrix4(Yi),this}translate(t,e,i){return Yi.makeTranslation(t,e,i),this.applyMatrix4(Yi),this}scale(t,e,i){return Yi.makeScale(t,e,i),this.applyMatrix4(Yi),this}lookAt(t){return Kh.lookAt(t),Kh.updateMatrix(),this.applyMatrix4(Kh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Er).negate(),this.translate(Er.x,Er.y,Er.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,s=t.length;n<s;n++){let o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Fi(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new de);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let s=e[i];Ni.setFromBufferAttribute(s),this.morphTargetsRelative?(Je.addVectors(this.boundingBox.min,Ni.min),this.boundingBox.expandByPoint(Je),Je.addVectors(this.boundingBox.max,Ni.max),this.boundingBox.expandByPoint(Je)):(this.boundingBox.expandByPoint(Ni.min),this.boundingBox.expandByPoint(Ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new an);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let i=this.boundingSphere.center;if(Ni.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];Ro.setFromBufferAttribute(a),this.morphTargetsRelative?(Je.addVectors(Ni.min,Ro.min),Ni.expandByPoint(Je),Je.addVectors(Ni.max,Ro.max),Ni.expandByPoint(Je)):(Ni.expandByPoint(Ro.min),Ni.expandByPoint(Ro.max))}Ni.getCenter(i);let n=0;for(let s=0,o=t.count;s<o;s++)Je.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(Je));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Je.fromBufferAttribute(a,c),l&&(Er.fromBufferAttribute(t,c),Je.add(Er)),n=Math.max(n,i.distanceToSquared(Je))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Et(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let E=0;E<i.count;E++)a[E]=new z,l[E]=new z;let c=new z,h=new z,u=new z,f=new Ct,d=new Ct,g=new Ct,v=new z,m=new z;function p(E,T,b){c.fromBufferAttribute(i,E),h.fromBufferAttribute(i,T),u.fromBufferAttribute(i,b),f.fromBufferAttribute(s,E),d.fromBufferAttribute(s,T),g.fromBufferAttribute(s,b),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let C=1/(d.x*g.y-g.x*d.y);isFinite(C)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(C),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(C),a[E].add(v),a[T].add(v),a[b].add(v),l[E].add(m),l[T].add(m),l[b].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let E=0,T=y.length;E<T;++E){let b=y[E],C=b.start,P=b.count;for(let I=C,D=C+P;I<D;I+=3)p(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let _=new z,x=new z,M=new z,S=new z;function w(E){M.fromBufferAttribute(n,E),S.copy(M);let T=a[E];_.copy(T),_.sub(M.multiplyScalar(M.dot(T))).normalize(),x.crossVectors(S,T);let C=x.dot(l[E])<0?-1:1;o.setXYZW(E,_.x,_.y,_.z,C)}for(let E=0,T=y.length;E<T;++E){let b=y[E],C=b.start,P=b.count;for(let I=C,D=C+P;I<D;I+=3)w(t.getX(I+0)),w(t.getX(I+1)),w(t.getX(I+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Et(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let n=new z,s=new z,o=new z,a=new z,l=new z,c=new z,h=new z,u=new z;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);n.fromBufferAttribute(e,g),s.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,s),u.subVectors(n,s),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)n.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,s),u.subVectors(n,s),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Je.fromBufferAttribute(t,e),Je.normalize(),t.setXYZ(e,Je.x,Je.y,Je.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new Et(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,i=this.index.array,n=this.attributes;for(let a in n){let l=n[a],c=t(l,i);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(n[l]=h,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},rd=new Ut,Vs=new Gn,Ha=new an,od=new z,Ga=new z,Wa=new z,qa=new z,jh=new z,Xa=new z,ad=new z,Ya=new z,Me=class extends Bi{constructor(t=new Ee,e=new Uo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){let a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let a=this.morphTargetInfluences;if(s&&a){Xa.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(jh.fromBufferAttribute(u,t),o?Xa.addScaledVector(jh,h):Xa.addScaledVector(jh.sub(e),h))}e.add(Xa)}return e}raycast(t,e){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ha.copy(i.boundingSphere),Ha.applyMatrix4(s),Vs.copy(t.ray).recast(t.near),!(Ha.containsPoint(Vs.origin)===!1&&(Vs.intersectSphere(Ha,od)===null||Vs.origin.distanceToSquared(od)>(t.far-t.near)**2))&&(rd.copy(s).invert(),Vs.copy(t.ray).applyMatrix4(rd),!(i.boundingBox!==null&&Vs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Vs)))}_computeIntersections(t,e,i){let n,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),_=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let x=y,M=_;x<M;x+=3){let S=a.getX(x),w=a.getX(x+1),E=a.getX(x+2);n=Za(this,p,t,i,c,h,u,S,w,E),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let y=a.getX(m),_=a.getX(m+1),x=a.getX(m+2);n=Za(this,o,t,i,c,h,u,y,_,x),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),_=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let x=y,M=_;x<M;x+=3){let S=x,w=x+1,E=x+2;n=Za(this,p,t,i,c,h,u,S,w,E),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let y=m,_=m+1,x=m+2;n=Za(this,o,t,i,c,h,u,y,_,x),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function Em(r,t,e,i,n,s,o,a){let l;if(t.side===ni?l=i.intersectTriangle(o,s,n,!0,a):l=i.intersectTriangle(n,s,o,t.side===Zi,a),l===null)return null;Ya.copy(a),Ya.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(Ya);return c<e.near||c>e.far?null:{distance:c,point:Ya.clone(),object:r}}function Za(r,t,e,i,n,s,o,a,l,c){r.getVertexPosition(a,Ga),r.getVertexPosition(l,Wa),r.getVertexPosition(c,qa);let h=Em(r,t,e,i,Ga,Wa,qa,ad);if(h){let u=new z;je.getBarycoord(ad,Ga,Wa,qa,u),n&&(h.uv=je.getInterpolatedAttribute(n,a,l,c,u,new Ct)),s&&(h.uv1=je.getInterpolatedAttribute(s,a,l,c,u,new Ct)),o&&(h.normal=je.getInterpolatedAttribute(o,a,l,c,u,new z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new z,materialIndex:0};je.getNormal(Ga,Wa,qa,f.normal),h.face=f,h.barycoord=u}return h}var Fr=class r extends Ee{constructor(t=1,e=1,i=1,n=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:o};let a=this;n=Math.floor(n),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,i,e,t,o,s,0),g("z","y","x",1,-1,i,e,-t,o,s,1),g("x","z","y",1,1,t,i,e,n,o,2),g("x","z","y",1,-1,t,i,-e,n,o,3),g("x","y","z",1,-1,t,e,i,n,s,4),g("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new Fi(c,3)),this.setAttribute("normal",new Fi(h,3)),this.setAttribute("uv",new Fi(u,2));function g(v,m,p,y,_,x,M,S,w,E,T){let b=x/w,C=M/E,P=x/2,I=M/2,D=S/2,U=w+1,O=E+1,$=0,G=0,it=new z;for(let ht=0;ht<O;ht++){let dt=ht*C-I;for(let Vt=0;Vt<U;Vt++){let re=Vt*b-P;it[v]=re*y,it[m]=dt*_,it[p]=D,c.push(it.x,it.y,it.z),it[v]=0,it[m]=0,it[p]=S>0?1:-1,h.push(it.x,it.y,it.z),u.push(Vt/w),u.push(1-ht/E),$+=1}}for(let ht=0;ht<E;ht++)for(let dt=0;dt<w;dt++){let Vt=f+dt+U*ht,re=f+dt+U*(ht+1),ve=f+(dt+1)+U*(ht+1),Kt=f+(dt+1)+U*ht;l.push(Vt,re,Kt),l.push(re,ve,Kt),G+=6}a.addGroup(d,G,T),d+=G,f+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Qs(r){let t={};for(let e in r){t[e]={};for(let i in r[e]){let n=r[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function di(r){let t={};for(let e=0;e<r.length;e++){let i=Qs(r[e]);for(let n in i)t[n]=i[n]}return t}function Am(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function wu(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}var op={clone:Qs,merge:di},Rm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qe=class extends ys{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rm,this.fragmentShader=Cm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qs(t.uniforms),this.uniformsGroups=Am(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Zs=class extends Bi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ut,this.projectionMatrix=new Ut,this.projectionMatrixInverse=new Ut,this.coordinateSystem=on,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ms=new z,ld=new Ct,cd=new Ct,Ke=class extends Zs{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ol*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ih*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ol*2*Math.atan(Math.tan(Ih*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ms.x,ms.y).multiplyScalar(-t/ms.z),ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ms.x,ms.y).multiplyScalar(-t/ms.z)}getViewSize(t,e){return this.getViewBounds(t,ld,cd),e.subVectors(cd,ld)}setViewOffset(t,e,i,n,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ih*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*n/l,e-=o.offsetY*i/c,n*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ar=-90,Rr=1,hl=class extends Bi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Ke(Ar,Rr,t,e);n.layers=this.layers,this.add(n);let s=new Ke(Ar,Rr,t,e);s.layers=this.layers,this.add(s);let o=new Ke(Ar,Rr,t,e);o.layers=this.layers,this.add(o);let a=new Ke(Ar,Rr,t,e);a.layers=this.layers,this.add(a);let l=new Ke(Ar,Rr,t,e);l.layers=this.layers,this.add(l);let c=new Ke(Ar,Rr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===on)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Do)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,s),t.setRenderTarget(i,1,n),t.render(e,o),t.setRenderTarget(i,2,n),t.render(e,a),t.setRenderTarget(i,3,n),t.render(e,l),t.setRenderTarget(i,4,n),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Bo=class extends hi{constructor(t=[],e=Ks,i,n,s,o,a,l,c,h){super(t,e,i,n,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ul=class extends ki{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Bo(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Fr(5,5,5),s=new Qe({name:"CubemapFromEquirect",uniforms:Qs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ni,blending:Wn});s.uniforms.tEquirect.value=e;let o=new Me(n,s),a=e.minFilter;return e.minFilter===vn&&(e.minFilter=ci),new hl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(s)}},Ws=class extends Bi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Pm={type:"move"},kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ws,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ws,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ws,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,i),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Pm)))}return a!==null&&(a.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ws;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var Br=class extends Bi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ui,this.environmentIntensity=1,this.environmentRotation=new ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var vs=class extends hi{constructor(t=null,e=1,i=1,n,s,o,a,l,c=ei,h=ei,u,f){super(null,o,a,l,c,h,n,s,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Oo=class extends Et{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Cr=new Ut,hd=new Ut,$a=[],ud=new de,Im=new Ut,Co=new Me,Po=new an,Vo=class extends Me{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Oo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Im)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new de),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Cr),ud.copy(t.boundingBox).applyMatrix4(Cr),this.boundingBox.union(ud)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new an),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Cr),Po.copy(t.boundingSphere).applyMatrix4(Cr),this.boundingSphere.union(Po)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let a=0;a<i.length;a++)i[a]=n[o+a]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(Co.geometry=this.geometry,Co.material=this.material,Co.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Po.copy(this.boundingSphere),Po.applyMatrix4(i),t.ray.intersectsSphere(Po)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,Cr),hd.multiplyMatrices(i,Cr),Co.matrixWorld=hd,Co.raycast(t,$a);for(let o=0,a=$a.length;o<a;o++){let l=$a[o];l.instanceId=s,l.object=this,e.push(l)}$a.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Oo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new vs(new Float32Array(n*this.count),n,this.count,Bl,_i));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=n*t;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Qh=new z,Lm=new z,Dm=new kt,Ti=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Qh.subVectors(i,e).cross(Lm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Qh),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Dm.getNormalMatrix(t),n=this.coplanarPoint(Qh).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Hs=new an,zm=new Ct(.5,.5),Ja=new z,Ho=class{constructor(t=new Ti,e=new Ti,i=new Ti,n=new Ti,s=new Ti,o=new Ti){this.planes=[t,e,i,n,s,o]}set(t,e,i,n,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=on,i=!1){let n=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],u=s[5],f=s[6],d=s[7],g=s[8],v=s[9],m=s[10],p=s[11],y=s[12],_=s[13],x=s[14],M=s[15];if(n[0].setComponents(c-o,d-h,p-g,M-y).normalize(),n[1].setComponents(c+o,d+h,p+g,M+y).normalize(),n[2].setComponents(c+a,d+u,p+v,M+_).normalize(),n[3].setComponents(c-a,d-u,p-v,M-_).normalize(),i)n[4].setComponents(l,f,m,x).normalize(),n[5].setComponents(c-l,d-f,p-m,M-x).normalize();else if(n[4].setComponents(c-l,d-f,p-m,M-x).normalize(),e===on)n[5].setComponents(c+l,d+f,p+m,M+x).normalize();else if(e===Do)n[5].setComponents(l,f,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hs)}intersectsSprite(t){Hs.center.set(0,0,0);let e=zm.distanceTo(t.center);return Hs.radius=.7071067811865476+e,Hs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hs)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Ja.x=n.normal.x>0?t.max.x:t.min.x,Ja.y=n.normal.y>0?t.max.y:t.min.y,Ja.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Ja)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var fl=class extends ys{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},fd=new Ut,ou=new Gn,Ka=new an,ja=new z,Go=class extends Bi{constructor(t=new Ee,e=new fl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,n=this.matrixWorld,s=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ka.copy(i.boundingSphere),Ka.applyMatrix4(n),Ka.radius+=s,t.ray.intersectsSphere(Ka)===!1)return;fd.copy(n).invert(),ou.copy(t.ray).applyMatrix4(fd);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,v=d;g<v;g++){let m=c.getX(g);ja.fromBufferAttribute(u,m),dd(ja,m,l,n,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,v=d;g<v;g++)ja.fromBufferAttribute(u,g),dd(ja,g,l,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){let a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function dd(r,t,e,i,n,s,o){let a=ou.distanceSqToPoint(r);if(a<e){let l=new z;ou.closestPointToPoint(r,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var $s=class extends hi{constructor(t,e,i=_n,n,s,o,a=ei,l=ei,c,h=zr,u=1){if(h!==zr&&h!==Hr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,n,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ur(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Wo=class extends hi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var qo=class r extends Ee{constructor(t=[new Ct(0,-.5),new Ct(.5,0),new Ct(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=Wt(n,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],h=1/e,u=new z,f=new Ct,d=new z,g=new z,v=new z,m=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,d.x=p*1,d.y=-m,d.z=p*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(g)}for(let y=0;y<=e;y++){let _=i+y*h*n,x=Math.sin(_),M=Math.cos(_);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*x,u.y=t[S].y,u.z=t[S].x*M,o.push(u.x,u.y,u.z),f.x=y/e,f.y=S/(t.length-1),a.push(f.x,f.y);let w=l[3*S+0]*x,E=l[3*S+1],T=l[3*S+0]*M;c.push(w,E,T)}}for(let y=0;y<e;y++)for(let _=0;_<t.length-1;_++){let x=_+y*t.length,M=x,S=x+t.length,w=x+t.length+1,E=x+1;s.push(M,S,E),s.push(w,E,S)}this.setIndex(s),this.setAttribute("position",new Fi(o,3)),this.setAttribute("uv",new Fi(a,2)),this.setAttribute("normal",new Fi(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.points,t.segments,t.phiStart,t.phiLength)}};var xn=class r extends Ee{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let s=t/2,o=e/2,a=Math.floor(i),l=Math.floor(n),c=a+1,h=l+1,u=t/a,f=e/l,d=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let y=p*f-o;for(let _=0;_<c;_++){let x=_*u-s;g.push(x,-y,0),v.push(0,0,1),m.push(_/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let _=y+c*p,x=y+c*(p+1),M=y+1+c*(p+1),S=y+1+c*p;d.push(_,x,S),d.push(x,M,S)}this.setIndex(d),this.setAttribute("position",new Fi(g,3)),this.setAttribute("normal",new Fi(v,3)),this.setAttribute("uv",new Fi(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}};var dl=class extends ys{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},pl=class extends ys{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Qa(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function Nm(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var Js=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],s=e[i-1];i:{t:{let o;e:{n:if(!(t<n)){for(let a=i+2;;){if(n===void 0){if(t<s)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=n,n=e[++i],t<n)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=e[--i-1],t>=s)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(n=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=t*n;for(let o=0;o!==n;++o)e[o]=i[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ml=class extends Js{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:eu,endingEnd:eu}}intervalChanged_(t,e,i){let n=this.parameterPositions,s=t-2,o=t+1,a=n[s],l=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case iu:s=t,a=2*e-i;break;case nu:s=n.length-2,a=e+n[s]-n[s+1];break;default:s=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case iu:o=t,l=2*i-e;break;case nu:o=1,l=i+n[1]-n[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-e)/(n-e),v=g*g,m=v*g,p=-f*m+2*f*v-f*g,y=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,_=(-1-d)*m+(1.5+d)*v+.5*g,x=d*m-d*v;for(let M=0;M!==a;++M)s[M]=p*o[h+M]+y*o[c+M]+_*o[l+M]+x*o[u+M];return s}},gl=class extends Js{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(n-e),u=1-h;for(let f=0;f!==a;++f)s[f]=o[c+f]*u+o[l+f]*h;return s}},xl=class extends Js{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Oi=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Qa(e,this.TimeBufferType),this.values=Qa(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Qa(t.times,Array),values:Qa(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ml(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Io:e=this.InterpolantFactoryMethodDiscrete;break;case rl:e=this.InterpolantFactoryMethodLinear;break;case el:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Io;case this.InterpolantFactoryMethodLinear:return rl;case this.InterpolantFactoryMethodSmooth:return el}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){let i=this.times,n=i.length,s=0,o=n-1;for(;s!==n&&i[s]<t;)++s;for(;o!==-1&&i[o]>e;)--o;if(++o,s!==0||o!==n){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(n!==void 0&&Nm(n))for(let a=0,l=n.length;a!==l;++a){let c=n[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===el,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(n)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let g=0;g!==i;++g){let v=e[u+g];if(v!==e[f+g]||v!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(s>0){t[o]=t[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};Oi.prototype.ValueTypeName="";Oi.prototype.TimeBufferType=Float32Array;Oi.prototype.ValueBufferType=Float32Array;Oi.prototype.DefaultInterpolation=rl;var _s=class extends Oi{constructor(t,e,i){super(t,e,i)}};_s.prototype.ValueTypeName="bool";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=Io;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var yl=class extends Oi{constructor(t,e,i,n){super(t,e,i,n)}};yl.prototype.ValueTypeName="color";var vl=class extends Oi{constructor(t,e,i,n){super(t,e,i,n)}};vl.prototype.ValueTypeName="number";var _l=class extends Js{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(n-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ve.slerpFlat(s,0,o,c-a,o,c,l);return s}},Xo=class extends Oi{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new _l(this.times,this.values,this.getValueSize(),t)}};Xo.prototype.ValueTypeName="quaternion";Xo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ms=class extends Oi{constructor(t,e,i){super(t,e,i)}};Ms.prototype.ValueTypeName="string";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=Io;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Ml=class extends Oi{constructor(t,e,i,n){super(t,e,i,n)}};Ml.prototype.ValueTypeName="vector";var bl=class{constructor(t,e,i){let n=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&n.onStart!==void 0&&n.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,a),o===a&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},ap=new bl,wl=class{constructor(t){this.manager=t!==void 0?t:ap,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,s){i.load(t,n,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};wl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Sl=class extends Zs{constructor(t=-1,e=1,i=1,n=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-t,o=i+t,a=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Tl=class extends Ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Su="\\[\\]\\.:\\/",Um=new RegExp("["+Su+"]","g"),Tu="[^"+Su+"]",Fm="[^"+Su.replace("\\.","")+"]",km=/((?:WC+[\/:])*)/.source.replace("WC",Tu),Bm=/(WCOD+)?/.source.replace("WCOD",Fm),Om=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tu),Vm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tu),Hm=new RegExp("^"+km+Bm+Om+Vm+"$"),Gm=["material","materials","bones","map"],au=class{constructor(t,e,i){let n=i||Pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Pe=class r{constructor(t,e,i){this.path=e,this.parsedPath=i||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,i):new r(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Um,"")}static parseTrackName(t){let e=Hm.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);Gm.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[n];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=au;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var n2=new Float32Array(1);var pd=new z,tl=new z,Pr=new z,Ir=new z,tu=new z,Wm=new z,qm=new z,ii=class{constructor(t=new z,e=new z){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){pd.subVectors(t,this.start),tl.subVectors(this.end,this.start);let i=tl.dot(tl),s=tl.dot(pd)/i;return e&&(s=Wt(s,0,1)),s}closestPointToPoint(t,e,i){let n=this.closestPointToPointParameter(t,e);return this.delta(i).multiplyScalar(n).add(this.start)}distanceSqToLine3(t,e=Wm,i=qm){let n=10000000000000001e-32,s,o,a=this.start,l=t.start,c=this.end,h=t.end;Pr.subVectors(c,a),Ir.subVectors(h,l),tu.subVectors(a,l);let u=Pr.dot(Pr),f=Ir.dot(Ir),d=Ir.dot(tu);if(u<=n&&f<=n)return e.copy(a),i.copy(l),e.sub(i),e.dot(e);if(u<=n)s=0,o=d/f,o=Wt(o,0,1);else{let g=Pr.dot(tu);if(f<=n)o=0,s=Wt(-g/u,0,1);else{let v=Pr.dot(Ir),m=u*f-v*v;m!==0?s=Wt((v*d-g*f)/m,0,1):s=0,o=(v*s+d)/f,o<0?(o=0,s=Wt(-g/u,0,1)):o>1&&(o=1,s=Wt((v-g)/u,0,1))}}return e.copy(a).add(Pr.multiplyScalar(s)),i.copy(l).add(Ir.multiplyScalar(o)),e.sub(i),e.dot(e)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function Eu(r,t,e,i){let n=Xm(i);switch(e){case yu:return r*t;case Bl:return r*t/n.components*n.byteLength;case Ol:return r*t/n.components*n.byteLength;case _u:return r*t*2/n.components*n.byteLength;case Vl:return r*t*2/n.components*n.byteLength;case vu:return r*t*3/n.components*n.byteLength;case fi:return r*t*4/n.components*n.byteLength;case Hl:return r*t*4/n.components*n.byteLength;case Jo:case Ko:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case jo:case Qo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Wl:case Xl:return Math.max(r,16)*Math.max(t,8)/4;case Gl:case ql:return Math.max(r,8)*Math.max(t,8)/2;case Yl:case Zl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case $l:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Jl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Kl:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case jl:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Ql:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case tc:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case ec:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case ic:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case nc:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case sc:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case rc:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case oc:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case ac:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case lc:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case cc:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case hc:case uc:case fc:return Math.ceil(r/4)*Math.ceil(t/4)*16;case dc:case pc:return Math.ceil(r/4)*Math.ceil(t/4)*8;case mc:case gc:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Xm(r){switch(r){case $i:case pu:return{byteLength:1,components:1};case Or:case mu:case bs:return{byteLength:2,components:1};case Fl:case kl:return{byteLength:2,components:4};case _n:case Ul:case _i:return{byteLength:4,components:1};case gu:case xu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Ip(){let r=null,t=!1,e=null,i=null;function n(s,o){e(s,o),i=r.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=r.requestAnimationFrame(n),t=!0)},stop:function(){r.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Ym(r){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=r.createBuffer();r.bindBuffer(l,f),r.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=r.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=r.SHORT;else if(c instanceof Uint32Array)d=r.UNSIGNED_INT;else if(c instanceof Int32Array)d=r.INT;else if(c instanceof Int8Array)d=r.BYTE;else if(c instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(r.bindBuffer(c,a),u.length===0)r.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let v=u[d];r.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:n,remove:s,update:o}}var Zm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$m=`#ifdef USE_ALPHAHASH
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
#endif`,Jm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Km=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,t1=`#ifdef USE_AOMAP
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
#endif`,e1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,i1=`#ifdef USE_BATCHING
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
#endif`,n1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,s1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,r1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,o1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,a1=`#ifdef USE_IRIDESCENCE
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
#endif`,l1=`#ifdef USE_BUMPMAP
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
#endif`,c1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,h1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,u1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,f1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,d1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,p1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,m1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,g1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,x1=`#define PI 3.141592653589793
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
} // validated`,y1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,v1=`vec3 transformedNormal = objectNormal;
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
#endif`,_1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,M1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,b1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,w1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,S1="gl_FragColor = linearToOutputTexel( gl_FragColor );",T1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,E1=`#ifdef USE_ENVMAP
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
#endif`,A1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,R1=`#ifdef USE_ENVMAP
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
#endif`,C1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,P1=`#ifdef USE_ENVMAP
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
#endif`,I1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,L1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,D1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,z1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,N1=`#ifdef USE_GRADIENTMAP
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
}`,U1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,F1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,k1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,B1=`uniform bool receiveShadow;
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
#endif`,O1=`#ifdef USE_ENVMAP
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
#endif`,V1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,H1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,G1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,W1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,q1=`PhysicalMaterial material;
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
#endif`,X1=`struct PhysicalMaterial {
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
}`,Y1=`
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
#endif`,Z1=`#if defined( RE_IndirectDiffuse )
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
#endif`,$1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,J1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,K1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Q1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,eg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ig=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ng=`#if defined( USE_POINTS_UV )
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
#endif`,sg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,og=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ag=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,lg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cg=`#ifdef USE_MORPHTARGETS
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
#endif`,hg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ug=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,gg=`#ifdef USE_NORMALMAP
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
#endif`,yg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_g=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Eg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ag=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ig=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lg=`float getShadowMask() {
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
}`,Dg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zg=`#ifdef USE_SKINNING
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
#endif`,Ug=`#ifdef USE_SKINNING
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
#endif`,Fg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Og=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vg=`#ifdef USE_TRANSMISSION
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
#endif`,Hg=`#ifdef USE_TRANSMISSION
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
#endif`,Gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Yg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zg=`uniform sampler2D t2D;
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
}`,$g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qg=`#include <common>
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
}`,tx=`#if DEPTH_PACKING == 3200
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
}`,ex=`#define DISTANCE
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
}`,ix=`#define DISTANCE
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
}`,nx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rx=`uniform float scale;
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
}`,ox=`uniform vec3 diffuse;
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
}`,ax=`#include <common>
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
}`,lx=`uniform vec3 diffuse;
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
}`,cx=`#define LAMBERT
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
}`,hx=`#define LAMBERT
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
}`,ux=`#define MATCAP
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
}`,fx=`#define MATCAP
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
}`,dx=`#define NORMAL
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
}`,px=`#define NORMAL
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
}`,mx=`#define PHONG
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
}`,gx=`#define PHONG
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
}`,xx=`#define STANDARD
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
}`,yx=`#define STANDARD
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
}`,vx=`#define TOON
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
}`,_x=`#define TOON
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
}`,Mx=`uniform float size;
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
}`,bx=`uniform vec3 diffuse;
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
}`,wx=`#include <common>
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
}`,Sx=`uniform vec3 color;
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
}`,Tx=`uniform float rotation;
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
}`,Ex=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:Zm,alphahash_pars_fragment:$m,alphamap_fragment:Jm,alphamap_pars_fragment:Km,alphatest_fragment:jm,alphatest_pars_fragment:Qm,aomap_fragment:t1,aomap_pars_fragment:e1,batching_pars_vertex:i1,batching_vertex:n1,begin_vertex:s1,beginnormal_vertex:r1,bsdfs:o1,iridescence_fragment:a1,bumpmap_pars_fragment:l1,clipping_planes_fragment:c1,clipping_planes_pars_fragment:h1,clipping_planes_pars_vertex:u1,clipping_planes_vertex:f1,color_fragment:d1,color_pars_fragment:p1,color_pars_vertex:m1,color_vertex:g1,common:x1,cube_uv_reflection_fragment:y1,defaultnormal_vertex:v1,displacementmap_pars_vertex:_1,displacementmap_vertex:M1,emissivemap_fragment:b1,emissivemap_pars_fragment:w1,colorspace_fragment:S1,colorspace_pars_fragment:T1,envmap_fragment:E1,envmap_common_pars_fragment:A1,envmap_pars_fragment:R1,envmap_pars_vertex:C1,envmap_physical_pars_fragment:O1,envmap_vertex:P1,fog_vertex:I1,fog_pars_vertex:L1,fog_fragment:D1,fog_pars_fragment:z1,gradientmap_pars_fragment:N1,lightmap_pars_fragment:U1,lights_lambert_fragment:F1,lights_lambert_pars_fragment:k1,lights_pars_begin:B1,lights_toon_fragment:V1,lights_toon_pars_fragment:H1,lights_phong_fragment:G1,lights_phong_pars_fragment:W1,lights_physical_fragment:q1,lights_physical_pars_fragment:X1,lights_fragment_begin:Y1,lights_fragment_maps:Z1,lights_fragment_end:$1,logdepthbuf_fragment:J1,logdepthbuf_pars_fragment:K1,logdepthbuf_pars_vertex:j1,logdepthbuf_vertex:Q1,map_fragment:tg,map_pars_fragment:eg,map_particle_fragment:ig,map_particle_pars_fragment:ng,metalnessmap_fragment:sg,metalnessmap_pars_fragment:rg,morphinstance_vertex:og,morphcolor_vertex:ag,morphnormal_vertex:lg,morphtarget_pars_vertex:cg,morphtarget_vertex:hg,normal_fragment_begin:ug,normal_fragment_maps:fg,normal_pars_fragment:dg,normal_pars_vertex:pg,normal_vertex:mg,normalmap_pars_fragment:gg,clearcoat_normal_fragment_begin:xg,clearcoat_normal_fragment_maps:yg,clearcoat_pars_fragment:vg,iridescence_pars_fragment:_g,opaque_fragment:Mg,packing:bg,premultiplied_alpha_fragment:wg,project_vertex:Sg,dithering_fragment:Tg,dithering_pars_fragment:Eg,roughnessmap_fragment:Ag,roughnessmap_pars_fragment:Rg,shadowmap_pars_fragment:Cg,shadowmap_pars_vertex:Pg,shadowmap_vertex:Ig,shadowmask_pars_fragment:Lg,skinbase_vertex:Dg,skinning_pars_vertex:zg,skinning_vertex:Ng,skinnormal_vertex:Ug,specularmap_fragment:Fg,specularmap_pars_fragment:kg,tonemapping_fragment:Bg,tonemapping_pars_fragment:Og,transmission_fragment:Vg,transmission_pars_fragment:Hg,uv_pars_fragment:Gg,uv_pars_vertex:Wg,uv_vertex:qg,worldpos_vertex:Xg,background_vert:Yg,background_frag:Zg,backgroundCube_vert:$g,backgroundCube_frag:Jg,cube_vert:Kg,cube_frag:jg,depth_vert:Qg,depth_frag:tx,distanceRGBA_vert:ex,distanceRGBA_frag:ix,equirect_vert:nx,equirect_frag:sx,linedashed_vert:rx,linedashed_frag:ox,meshbasic_vert:ax,meshbasic_frag:lx,meshlambert_vert:cx,meshlambert_frag:hx,meshmatcap_vert:ux,meshmatcap_frag:fx,meshnormal_vert:dx,meshnormal_frag:px,meshphong_vert:mx,meshphong_frag:gx,meshphysical_vert:xx,meshphysical_frag:yx,meshtoon_vert:vx,meshtoon_frag:_x,points_vert:Mx,points_frag:bx,shadow_vert:wx,shadow_frag:Sx,sprite_vert:Tx,sprite_frag:Ex},lt={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},bn={basic:{uniforms:di([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:di([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new ie(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:di([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:di([lt.common,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.roughnessmap,lt.metalnessmap,lt.fog,lt.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:di([lt.common,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.gradientmap,lt.fog,lt.lights,{emissive:{value:new ie(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:di([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:di([lt.points,lt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:di([lt.common,lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:di([lt.common,lt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:di([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:di([lt.sprite,lt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:di([lt.common,lt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:di([lt.lights,lt.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};bn.physical={uniforms:di([bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var xc={r:0,b:0,g:0},tr=new ui,Ax=new Ut;function Rx(r,t,e,i,n,s,o){let a=new ie(0),l=s===!0?0:1,c,h,u=null,f=0,d=null;function g(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?e:t).get(x)),x}function v(_){let x=!1,M=g(_);M===null?p(a,l):M&&M.isColor&&(p(M,1),x=!0);let S=r.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(r.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(_,x){let M=g(x);M&&(M.isCubeTexture||M.mapping===Zo)?(h===void 0&&(h=new Me(new Fr(1,1,1),new Qe({name:"BackgroundCubeMaterial",uniforms:Qs(bn.backgroundCube.uniforms),vertexShader:bn.backgroundCube.vertexShader,fragmentShader:bn.backgroundCube.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,w,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),tr.copy(x.backgroundRotation),tr.x*=-1,tr.y*=-1,tr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(tr.y*=-1,tr.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ax.makeRotationFromEuler(tr)),h.material.toneMapped=se.getTransfer(M.colorSpace)!==fe,(u!==M||f!==M.version||d!==r.toneMapping)&&(h.material.needsUpdate=!0,u=M,f=M.version,d=r.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Me(new xn(2,2),new Qe({name:"BackgroundMaterial",uniforms:Qs(bn.background.uniforms),vertexShader:bn.background.vertexShader,fragmentShader:bn.background.fragmentShader,side:Zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=se.getTransfer(M.colorSpace)!==fe,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,u=M,f=M.version,d=r.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,x){_.getRGB(xc,wu(r)),i.buffers.color.setClear(xc.r,xc.g,xc.b,x,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,x=1){a.set(_),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(a,l)},render:v,addToRenderList:m,dispose:y}}function Cx(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=f(null),s=n,o=!1;function a(b,C,P,I,D){let U=!1,O=u(I,P,C);s!==O&&(s=O,c(s.object)),U=d(b,I,P,D),U&&g(b,I,P,D),D!==null&&t.update(D,r.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,x(b,C,P,I),D!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return r.createVertexArray()}function c(b){return r.bindVertexArray(b)}function h(b){return r.deleteVertexArray(b)}function u(b,C,P){let I=P.wireframe===!0,D=i[b.id];D===void 0&&(D={},i[b.id]=D);let U=D[C.id];U===void 0&&(U={},D[C.id]=U);let O=U[I];return O===void 0&&(O=f(l()),U[I]=O),O}function f(b){let C=[],P=[],I=[];for(let D=0;D<e;D++)C[D]=0,P[D]=0,I[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:P,attributeDivisors:I,object:b,attributes:{},index:null}}function d(b,C,P,I){let D=s.attributes,U=C.attributes,O=0,$=P.getAttributes();for(let G in $)if($[G].location>=0){let ht=D[G],dt=U[G];if(dt===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(dt=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(dt=b.instanceColor)),ht===void 0||ht.attribute!==dt||dt&&ht.data!==dt.data)return!0;O++}return s.attributesNum!==O||s.index!==I}function g(b,C,P,I){let D={},U=C.attributes,O=0,$=P.getAttributes();for(let G in $)if($[G].location>=0){let ht=U[G];ht===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(ht=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(ht=b.instanceColor));let dt={};dt.attribute=ht,ht&&ht.data&&(dt.data=ht.data),D[G]=dt,O++}s.attributes=D,s.attributesNum=O,s.index=I}function v(){let b=s.newAttributes;for(let C=0,P=b.length;C<P;C++)b[C]=0}function m(b){p(b,0)}function p(b,C){let P=s.newAttributes,I=s.enabledAttributes,D=s.attributeDivisors;P[b]=1,I[b]===0&&(r.enableVertexAttribArray(b),I[b]=1),D[b]!==C&&(r.vertexAttribDivisor(b,C),D[b]=C)}function y(){let b=s.newAttributes,C=s.enabledAttributes;for(let P=0,I=C.length;P<I;P++)C[P]!==b[P]&&(r.disableVertexAttribArray(P),C[P]=0)}function _(b,C,P,I,D,U,O){O===!0?r.vertexAttribIPointer(b,C,P,D,U):r.vertexAttribPointer(b,C,P,I,D,U)}function x(b,C,P,I){v();let D=I.attributes,U=P.getAttributes(),O=C.defaultAttributeValues;for(let $ in U){let G=U[$];if(G.location>=0){let it=D[$];if(it===void 0&&($==="instanceMatrix"&&b.instanceMatrix&&(it=b.instanceMatrix),$==="instanceColor"&&b.instanceColor&&(it=b.instanceColor)),it!==void 0){let ht=it.normalized,dt=it.itemSize,Vt=t.get(it);if(Vt===void 0)continue;let re=Vt.buffer,ve=Vt.type,Kt=Vt.bytesPerElement,Z=ve===r.INT||ve===r.UNSIGNED_INT||it.gpuType===Ul;if(it.isInterleavedBufferAttribute){let K=it.data,mt=K.stride,Lt=it.offset;if(K.isInstancedInterleavedBuffer){for(let bt=0;bt<G.locationSize;bt++)p(G.location+bt,K.meshPerAttribute);b.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let bt=0;bt<G.locationSize;bt++)m(G.location+bt);r.bindBuffer(r.ARRAY_BUFFER,re);for(let bt=0;bt<G.locationSize;bt++)_(G.location+bt,dt/G.locationSize,ve,ht,mt*Kt,(Lt+dt/G.locationSize*bt)*Kt,Z)}else{if(it.isInstancedBufferAttribute){for(let K=0;K<G.locationSize;K++)p(G.location+K,it.meshPerAttribute);b.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let K=0;K<G.locationSize;K++)m(G.location+K);r.bindBuffer(r.ARRAY_BUFFER,re);for(let K=0;K<G.locationSize;K++)_(G.location+K,dt/G.locationSize,ve,ht,dt*Kt,dt/G.locationSize*K*Kt,Z)}}else if(O!==void 0){let ht=O[$];if(ht!==void 0)switch(ht.length){case 2:r.vertexAttrib2fv(G.location,ht);break;case 3:r.vertexAttrib3fv(G.location,ht);break;case 4:r.vertexAttrib4fv(G.location,ht);break;default:r.vertexAttrib1fv(G.location,ht)}}}}y()}function M(){E();for(let b in i){let C=i[b];for(let P in C){let I=C[P];for(let D in I)h(I[D].object),delete I[D];delete C[P]}delete i[b]}}function S(b){if(i[b.id]===void 0)return;let C=i[b.id];for(let P in C){let I=C[P];for(let D in I)h(I[D].object),delete I[D];delete C[P]}delete i[b.id]}function w(b){for(let C in i){let P=i[C];if(P[b.id]===void 0)continue;let I=P[b.id];for(let D in I)h(I[D].object),delete I[D];delete P[b.id]}}function E(){T(),o=!0,s!==n&&(s=n,c(s.object))}function T(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:E,resetDefaultState:T,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfProgram:w,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function Px(r,t,e){let i;function n(c){i=c}function s(c,h){r.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(r.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,i,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];e.update(g,i,1)}}this.setMode=n,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Ix(r,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");n=r.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(w){return!(w!==fi&&i.convert(w)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let E=w===bs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==$i&&i.convert(w)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==_i&&!E)}function l(w){if(w==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),_=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,S=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:M,maxSamples:S}}function Lx(r){let t=this,e=null,i=0,n=!1,s=!1,o=new Ti,a=new kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||n;return n=f,i=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=r.get(u);if(!n||g===null||g.length===0||s&&!m)s?h(null):c();else{let y=s?0:i,_=y*4,x=p.clippingState||null;l.value=x,x=h(g,f,_,d);for(let M=0;M!==_;++M)x[M]=e[M];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let p=d+v*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,x=d;_!==v;++_,x+=4)o.copy(u[_]).applyMatrix4(y,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Dx(r){let t=new WeakMap;function e(o,a){return a===Dl?o.mapping=Ks:a===zl&&(o.mapping=js),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Dl||a===zl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new ul(l.height);return c.fromEquirectangularTexture(r,o),t.set(o,c),o.addEventListener("dispose",n),e(c.texture,o.mapping)}else return null}}return o}function n(o){let a=o.target;a.removeEventListener("dispose",n);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}var Wr=4,lp=[.125,.215,.35,.446,.526,.582],nr=20,Au=new Sl,cp=new ie,Ru=null,Cu=0,Pu=0,Iu=!1,ir=(1+Math.sqrt(5))/2,Gr=1/ir,hp=[new z(-ir,Gr,0),new z(ir,Gr,0),new z(-Gr,0,ir),new z(Gr,0,ir),new z(0,ir,-Gr),new z(0,ir,Gr),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],zx=new z,_c=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100,s={}){let{size:o=256,position:a=zx}=s;Ru=this._renderer.getRenderTarget(),Cu=this._renderer.getActiveCubeFace(),Pu=this._renderer.getActiveMipmapLevel(),Iu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,n,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ru,Cu,Pu),this._renderer.xr.enabled=Iu,t.scissorTest=!1,yc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ks||t.mapping===js?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ru=this._renderer.getRenderTarget(),Cu=this._renderer.getActiveCubeFace(),Pu=this._renderer.getActiveMipmapLevel(),Iu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ci,minFilter:ci,generateMipmaps:!1,type:bs,format:fi,colorSpace:Vn,depthBuffer:!1},n=up(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=up(t,e,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Nx(s)),this._blurMaterial=Ux(s,t,e)}return n}_compileMaterial(t){let e=new Me(this._lodPlanes[0],t);this._renderer.compile(e,Au)}_sceneToCubeUV(t,e,i,n,s){let l=new Ke(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(cp),u.toneMapping=qn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(n),u.clearDepth(),u.setRenderTarget(null));let v=new Uo({name:"PMREM.Background",side:ni,depthWrite:!1,depthTest:!1}),m=new Me(new Fr,v),p=!1,y=t.background;y?y.isColor&&(v.color.copy(y),t.background=null,p=!0):(v.color.copy(cp),p=!0);for(let _=0;_<6;_++){let x=_%3;x===0?(l.up.set(0,c[_],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[_],s.y,s.z)):x===1?(l.up.set(0,0,c[_]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[_],s.z)):(l.up.set(0,c[_],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[_]));let M=this._cubeSize;yc(n,x*M,_>2?M:0,M,M),u.setRenderTarget(n),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=y}_textureToCubeUV(t,e){let i=this._renderer,n=t.mapping===Ks||t.mapping===js;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=dp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fp());let s=n?this._cubemapMaterial:this._equirectMaterial,o=new Me(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;yc(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Au)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let n=this._lodPlanes.length;for(let s=1;s<n;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=hp[(n-s-1)%hp.length];this._blur(t,s-1,s,o,a)}e.autoClear=i}_blur(t,e,i,n,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,n,"latitudinal",s),this._halfBlur(o,t,i,i,n,"longitudinal",s)}_halfBlur(t,e,i,n,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Me(this._lodPlanes[n],c),f=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*nr-1),v=s/g,m=isFinite(s)?1+Math.floor(h*v):nr;m>nr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${nr}`);let p=[],y=0;for(let w=0;w<nr;++w){let E=w/v,T=Math.exp(-E*E/2);p.push(T),w===0?y+=T:w<m&&(y+=2*T)}for(let w=0;w<p.length;w++)p[w]=p[w]/y;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-i;let x=this._sizeLods[n],M=3*x*(n>_-Wr?n-_+Wr:0),S=4*(this._cubeSize-x);yc(e,M,S,3*x,2*x),l.setRenderTarget(e),l.render(u,Au)}};function Nx(r){let t=[],e=[],i=[],n=r,s=r-Wr+1+lp.length;for(let o=0;o<s;o++){let a=Math.pow(2,n);e.push(a);let l=1/a;o>r-Wr?l=lp[o-r+Wr-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,v=3,m=2,p=1,y=new Float32Array(v*g*d),_=new Float32Array(m*g*d),x=new Float32Array(p*g*d);for(let S=0;S<d;S++){let w=S%3*2/3-1,E=S>2?0:-1,T=[w,E,0,w+2/3,E,0,w+2/3,E+1,0,w,E,0,w+2/3,E+1,0,w,E+1,0];y.set(T,v*g*S),_.set(f,m*g*S);let b=[S,S,S,S,S,S];x.set(b,p*g*S)}let M=new Ee;M.setAttribute("position",new Et(y,v)),M.setAttribute("uv",new Et(_,m)),M.setAttribute("faceIndex",new Et(x,p)),t.push(M),n>Wr&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function up(r,t,e){let i=new ki(r,t,e);return i.texture.mapping=Zo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function yc(r,t,e,i,n){r.viewport.set(t,e,i,n),r.scissor.set(t,e,i,n)}function Ux(r,t,e){let i=new Float32Array(nr),n=new z(0,1,0);return new Qe({name:"SphericalGaussianBlur",defines:{n:nr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Vu(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function fp(){return new Qe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vu(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function dp(){return new Qe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Vu(){return`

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
	`}function Fx(r){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Dl||l===zl,h=l===Ks||l===js;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new _c(r)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&n(d)?(e===null&&(e=new _c(r)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function n(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function kx(r){let t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=r.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Nr("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Bx(r,t,e,i){let n={},s=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete n[f.id];let d=s.get(f);d&&(t.remove(d),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return n[f.id]===!0||(f.addEventListener("dispose",o),n[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)t.update(f[d],r.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,g=u.attributes.position,v=0;if(d!==null){let y=d.array;v=d.version;for(let _=0,x=y.length;_<x;_+=3){let M=y[_+0],S=y[_+1],w=y[_+2];f.push(M,S,S,w,w,M)}}else if(g!==void 0){let y=g.array;v=g.version;for(let _=0,x=y.length/3-1;_<x;_+=3){let M=_+0,S=_+1,w=_+2;f.push(M,S,S,w,w,M)}}else return;let m=new(bu(f)?ko:Fo)(f,1);m.version=v;let p=s.get(u);p&&t.remove(p),s.set(u,m)}function h(u){let f=s.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Ox(r,t,e){let i;function n(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,d){r.drawElements(i,d,s,f*o),e.update(d,i,1)}function c(f,d,g){g!==0&&(r.drawElementsInstanced(i,d,s,f*o,g),e.update(d,i,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,i,1)}function u(f,d,g,v){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,s,f,0,v,0,g);let p=0;for(let y=0;y<g;y++)p+=d[y]*v[y];e.update(p,i,1)}}this.setMode=n,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Vx(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Hx(r,t,e){let i=new WeakMap,n=new Te;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let T=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;d===!0&&(_=1),g===!0&&(_=2),v===!0&&(_=3);let x=a.attributes.position.count*_,M=1;x>t.maxTextureSize&&(M=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let S=new Float32Array(x*M*4*u),w=new Ys(S,x,M,u);w.type=_i,w.needsUpdate=!0;let E=_*4;for(let b=0;b<u;b++){let C=m[b],P=p[b],I=y[b],D=x*M*4*b;for(let U=0;U<C.count;U++){let O=U*E;d===!0&&(n.fromBufferAttribute(C,U),S[D+O+0]=n.x,S[D+O+1]=n.y,S[D+O+2]=n.z,S[D+O+3]=0),g===!0&&(n.fromBufferAttribute(P,U),S[D+O+4]=n.x,S[D+O+5]=n.y,S[D+O+6]=n.z,S[D+O+7]=0),v===!0&&(n.fromBufferAttribute(I,U),S[D+O+8]=n.x,S[D+O+9]=n.y,S[D+O+10]=n.z,S[D+O+11]=I.itemSize===4?n.w:1)}}f={count:u,texture:w,size:new Ct(x,M)},i.set(a,f),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function Gx(r,t,e,i){let n=new WeakMap;function s(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(n.get(u)!==c&&(t.update(u),n.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),n.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;n.get(f)!==c&&(f.update(),n.set(f,c))}return u}function o(){n=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}var Lp=new hi,pp=new $s(1,1),Dp=new Ys,zp=new cl,Np=new Bo,mp=[],gp=[],xp=new Float32Array(16),yp=new Float32Array(9),vp=new Float32Array(4);function Xr(r,t,e){let i=r[0];if(i<=0||i>0)return r;let n=t*e,s=mp[n];if(s===void 0&&(s=new Float32Array(n),mp[n]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function Xe(r,t){if(r.length!==t.length)return!1;for(let e=0,i=r.length;e<i;e++)if(r[e]!==t[e])return!1;return!0}function Ye(r,t){for(let e=0,i=t.length;e<i;e++)r[e]=t[e]}function wc(r,t){let e=gp[t];e===void 0&&(e=new Int32Array(t),gp[t]=e);for(let i=0;i!==t;++i)e[i]=r.allocateTextureUnit();return e}function Wx(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function qx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;r.uniform2fv(this.addr,t),Ye(e,t)}}function Xx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;r.uniform3fv(this.addr,t),Ye(e,t)}}function Yx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;r.uniform4fv(this.addr,t),Ye(e,t)}}function Zx(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(Xe(e,i))return;vp.set(i),r.uniformMatrix2fv(this.addr,!1,vp),Ye(e,i)}}function $x(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(Xe(e,i))return;yp.set(i),r.uniformMatrix3fv(this.addr,!1,yp),Ye(e,i)}}function Jx(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(Xe(e,i))return;xp.set(i),r.uniformMatrix4fv(this.addr,!1,xp),Ye(e,i)}}function Kx(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function jx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;r.uniform2iv(this.addr,t),Ye(e,t)}}function Qx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;r.uniform3iv(this.addr,t),Ye(e,t)}}function ty(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;r.uniform4iv(this.addr,t),Ye(e,t)}}function ey(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function iy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;r.uniform2uiv(this.addr,t),Ye(e,t)}}function ny(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;r.uniform3uiv(this.addr,t),Ye(e,t)}}function sy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;r.uniform4uiv(this.addr,t),Ye(e,t)}}function ry(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?(pp.compareFunction=Mu,s=pp):s=Lp,e.setTexture2D(t||s,n)}function oy(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||zp,n)}function ay(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||Np,n)}function ly(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Dp,n)}function cy(r){switch(r){case 5126:return Wx;case 35664:return qx;case 35665:return Xx;case 35666:return Yx;case 35674:return Zx;case 35675:return $x;case 35676:return Jx;case 5124:case 35670:return Kx;case 35667:case 35671:return jx;case 35668:case 35672:return Qx;case 35669:case 35673:return ty;case 5125:return ey;case 36294:return iy;case 36295:return ny;case 36296:return sy;case 35678:case 36198:case 36298:case 36306:case 35682:return ry;case 35679:case 36299:case 36307:return oy;case 35680:case 36300:case 36308:case 36293:return ay;case 36289:case 36303:case 36311:case 36292:return ly}}function hy(r,t){r.uniform1fv(this.addr,t)}function uy(r,t){let e=Xr(t,this.size,2);r.uniform2fv(this.addr,e)}function fy(r,t){let e=Xr(t,this.size,3);r.uniform3fv(this.addr,e)}function dy(r,t){let e=Xr(t,this.size,4);r.uniform4fv(this.addr,e)}function py(r,t){let e=Xr(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function my(r,t){let e=Xr(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function gy(r,t){let e=Xr(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function xy(r,t){r.uniform1iv(this.addr,t)}function yy(r,t){r.uniform2iv(this.addr,t)}function vy(r,t){r.uniform3iv(this.addr,t)}function _y(r,t){r.uniform4iv(this.addr,t)}function My(r,t){r.uniform1uiv(this.addr,t)}function by(r,t){r.uniform2uiv(this.addr,t)}function wy(r,t){r.uniform3uiv(this.addr,t)}function Sy(r,t){r.uniform4uiv(this.addr,t)}function Ty(r,t,e){let i=this.cache,n=t.length,s=wc(e,n);Xe(i,s)||(r.uniform1iv(this.addr,s),Ye(i,s));for(let o=0;o!==n;++o)e.setTexture2D(t[o]||Lp,s[o])}function Ey(r,t,e){let i=this.cache,n=t.length,s=wc(e,n);Xe(i,s)||(r.uniform1iv(this.addr,s),Ye(i,s));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||zp,s[o])}function Ay(r,t,e){let i=this.cache,n=t.length,s=wc(e,n);Xe(i,s)||(r.uniform1iv(this.addr,s),Ye(i,s));for(let o=0;o!==n;++o)e.setTextureCube(t[o]||Np,s[o])}function Ry(r,t,e){let i=this.cache,n=t.length,s=wc(e,n);Xe(i,s)||(r.uniform1iv(this.addr,s),Ye(i,s));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||Dp,s[o])}function Cy(r){switch(r){case 5126:return hy;case 35664:return uy;case 35665:return fy;case 35666:return dy;case 35674:return py;case 35675:return my;case 35676:return gy;case 5124:case 35670:return xy;case 35667:case 35671:return yy;case 35668:case 35672:return vy;case 35669:case 35673:return _y;case 5125:return My;case 36294:return by;case 36295:return wy;case 36296:return Sy;case 35678:case 36198:case 36298:case 36306:case 35682:return Ty;case 35679:case 36299:case 36307:return Ey;case 35680:case 36300:case 36308:case 36293:return Ay;case 36289:case 36303:case 36311:case 36292:return Ry}}var Du=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=cy(e.type)}},zu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Cy(e.type)}},Nu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let s=0,o=n.length;s!==o;++s){let a=n[s];a.setValue(t,e[a.id],i)}}},Lu=/(\w+)(\])?(\[|\.)?/g;function _p(r,t){r.seq.push(t),r.map[t.id]=t}function Py(r,t,e){let i=r.name,n=i.length;for(Lu.lastIndex=0;;){let s=Lu.exec(i),o=Lu.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===n){_p(e,c===void 0?new Du(a,r,t):new zu(a,r,t));break}else{let u=e.map[a];u===void 0&&(u=new Nu(a),_p(e,u)),e=u}}}var qr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=t.getActiveUniform(e,n),o=t.getUniformLocation(e,s.name);Py(s,o,this)}}setValue(t,e,i,n){let s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,s=t.length;n!==s;++n){let o=t[n];o.id in e&&i.push(o)}return i}};function Mp(r,t,e){let i=r.createShader(t);return r.shaderSource(i,e),r.compileShader(i),i}var Iy=37297,Ly=0;function Dy(r,t){let e=r.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=n;o<s;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var bp=new kt;function zy(r){se._getMatrix(bp,se.workingColorSpace,r);let t=`mat3( ${bp.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(r)){case Lo:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function wp(r,t,e){let i=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Dy(r.getShaderSource(t),a)}else return s}function Ny(r,t){let e=zy(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Uy(r,t){let e;switch(t){case kd:e="Linear";break;case Bd:e="Reinhard";break;case Od:e="Cineon";break;case Vd:e="ACESFilmic";break;case Gd:e="AgX";break;case Wd:e="Neutral";break;case Hd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var vc=new z;function Fy(){se.getLuminanceCoefficients(vc);let r=vc.x.toFixed(4),t=vc.y.toFixed(4),e=vc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ky(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ea).join(`
`)}function By(r){let t=[];for(let e in r){let i=r[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Oy(r,t){let e={},i=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let s=r.getActiveAttrib(t,n),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function ea(r){return r!==""}function Sp(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Tp(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Vy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uu(r){return r.replace(Vy,Gy)}var Hy=new Map;function Gy(r,t){let e=Yt[t];if(e===void 0){let i=Hy.get(t);if(i!==void 0)e=Yt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Uu(e)}var Wy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ep(r){return r.replace(Wy,qy)}function qy(r,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function Ap(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}function Xy(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===cu?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===xd?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===yn&&(t="SHADOWMAP_TYPE_VSM"),t}function Yy(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Ks:case js:t="ENVMAP_TYPE_CUBE";break;case Zo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Zy(r){let t="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===js&&(t="ENVMAP_MODE_REFRACTION"),t}function $y(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case fu:t="ENVMAP_BLENDING_MULTIPLY";break;case Ud:t="ENVMAP_BLENDING_MIX";break;case Fd:t="ENVMAP_BLENDING_ADD";break}return t}function Jy(r){let t=r.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Ky(r,t,e,i){let n=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Xy(e),c=Yy(e),h=Zy(e),u=$y(e),f=Jy(e),d=ky(e),g=By(s),v=n.createProgram(),m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ea).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ea).join(`
`),p.length>0&&(p+=`
`)):(m=[Ap(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ea).join(`
`),p=[Ap(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qn?"#define TONE_MAPPING":"",e.toneMapping!==qn?Yt.tonemapping_pars_fragment:"",e.toneMapping!==qn?Uy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,Ny("linearToOutputTexel",e.outputColorSpace),Fy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ea).join(`
`)),o=Uu(o),o=Sp(o,e),o=Tp(o,e),a=Uu(a),a=Sp(a,e),a=Tp(a,e),o=Ep(o),a=Ep(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Mn?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Mn?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=y+m+o,x=y+p+a,M=Mp(n,n.VERTEX_SHADER,_),S=Mp(n,n.FRAGMENT_SHADER,x);n.attachShader(v,M),n.attachShader(v,S),e.index0AttributeName!==void 0?n.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(v,0,"position"),n.linkProgram(v);function w(C){if(r.debug.checkShaderErrors){let P=n.getProgramInfoLog(v)||"",I=n.getShaderInfoLog(M)||"",D=n.getShaderInfoLog(S)||"",U=P.trim(),O=I.trim(),$=D.trim(),G=!0,it=!0;if(n.getProgramParameter(v,n.LINK_STATUS)===!1)if(G=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,v,M,S);else{let ht=wp(n,M,"vertex"),dt=wp(n,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(v,n.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+U+`
`+ht+`
`+dt)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(O===""||$==="")&&(it=!1);it&&(C.diagnostics={runnable:G,programLog:U,vertexShader:{log:O,prefix:m},fragmentShader:{log:$,prefix:p}})}n.deleteShader(M),n.deleteShader(S),E=new qr(n,v),T=Oy(n,v)}let E;this.getUniforms=function(){return E===void 0&&w(this),E};let T;this.getAttributes=function(){return T===void 0&&w(this),T};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=n.getProgramParameter(v,Iy)),b},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ly++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=M,this.fragmentShader=S,this}var jy=0,Fu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(n)===!1&&(o.add(n),n.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ku(t),e.set(t,i)),i}},ku=class{constructor(t){this.id=jy++,this.code=t,this.usedTimes=0}};function Qy(r,t,e,i,n,s,o){let a=new No,l=new Fu,c=new Set,h=[],u=n.logarithmicDepthBuffer,f=n.vertexTextures,d=n.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(T){return c.add(T),T===0?"uv":`uv${T}`}function m(T,b,C,P,I){let D=P.fog,U=I.geometry,O=T.isMeshStandardMaterial?P.environment:null,$=(T.isMeshStandardMaterial?e:t).get(T.envMap||O),G=$&&$.mapping===Zo?$.image.height:null,it=g[T.type];T.precision!==null&&(d=n.getMaxPrecision(T.precision),d!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",d,"instead."));let ht=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,dt=ht!==void 0?ht.length:0,Vt=0;U.morphAttributes.position!==void 0&&(Vt=1),U.morphAttributes.normal!==void 0&&(Vt=2),U.morphAttributes.color!==void 0&&(Vt=3);let re,ve,Kt,Z;if(it){let he=bn[it];re=he.vertexShader,ve=he.fragmentShader}else re=T.vertexShader,ve=T.fragmentShader,l.update(T),Kt=l.getVertexShaderID(T),Z=l.getFragmentShaderID(T);let K=r.getRenderTarget(),mt=r.state.buffers.depth.getReversed(),Lt=I.isInstancedMesh===!0,bt=I.isBatchedMesh===!0,te=!!T.map,We=!!T.matcap,N=!!$,Le=!!T.aoMap,Gt=!!T.lightMap,Dt=!!T.bumpMap,vt=!!T.normalMap,De=!!T.displacementMap,_t=!!T.emissiveMap,Xt=!!T.metalnessMap,$e=!!T.roughnessMap,Oe=T.anisotropy>0,L=T.clearcoat>0,A=T.dispersion>0,V=T.iridescence>0,Y=T.sheen>0,j=T.transmission>0,X=Oe&&!!T.anisotropyMap,Tt=L&&!!T.clearcoatMap,rt=L&&!!T.clearcoatNormalMap,Mt=L&&!!T.clearcoatRoughnessMap,wt=V&&!!T.iridescenceMap,nt=V&&!!T.iridescenceThicknessMap,ft=Y&&!!T.sheenColorMap,It=Y&&!!T.sheenRoughnessMap,St=!!T.specularMap,ct=!!T.specularColorMap,qt=!!T.specularIntensityMap,F=j&&!!T.transmissionMap,st=j&&!!T.thicknessMap,at=!!T.gradientMap,gt=!!T.alphaMap,tt=T.alphaTest>0,J=!!T.alphaHash,yt=!!T.extensions,Ht=qn;T.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Ht=r.toneMapping);let Se={shaderID:it,shaderType:T.type,shaderName:T.name,vertexShader:re,fragmentShader:ve,defines:T.defines,customVertexShaderID:Kt,customFragmentShaderID:Z,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:d,batching:bt,batchingColor:bt&&I._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&I.instanceColor!==null,instancingMorph:Lt&&I.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:K===null?r.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Vn,alphaToCoverage:!!T.alphaToCoverage,map:te,matcap:We,envMap:N,envMapMode:N&&$.mapping,envMapCubeUVHeight:G,aoMap:Le,lightMap:Gt,bumpMap:Dt,normalMap:vt,displacementMap:f&&De,emissiveMap:_t,normalMapObjectSpace:vt&&T.normalMapType===$d,normalMapTangentSpace:vt&&T.normalMapType===Zd,metalnessMap:Xt,roughnessMap:$e,anisotropy:Oe,anisotropyMap:X,clearcoat:L,clearcoatMap:Tt,clearcoatNormalMap:rt,clearcoatRoughnessMap:Mt,dispersion:A,iridescence:V,iridescenceMap:wt,iridescenceThicknessMap:nt,sheen:Y,sheenColorMap:ft,sheenRoughnessMap:It,specularMap:St,specularColorMap:ct,specularIntensityMap:qt,transmission:j,transmissionMap:F,thicknessMap:st,gradientMap:at,opaque:T.transparent===!1&&T.blending===qs&&T.alphaToCoverage===!1,alphaMap:gt,alphaTest:tt,alphaHash:J,combine:T.combine,mapUv:te&&v(T.map.channel),aoMapUv:Le&&v(T.aoMap.channel),lightMapUv:Gt&&v(T.lightMap.channel),bumpMapUv:Dt&&v(T.bumpMap.channel),normalMapUv:vt&&v(T.normalMap.channel),displacementMapUv:De&&v(T.displacementMap.channel),emissiveMapUv:_t&&v(T.emissiveMap.channel),metalnessMapUv:Xt&&v(T.metalnessMap.channel),roughnessMapUv:$e&&v(T.roughnessMap.channel),anisotropyMapUv:X&&v(T.anisotropyMap.channel),clearcoatMapUv:Tt&&v(T.clearcoatMap.channel),clearcoatNormalMapUv:rt&&v(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&v(T.clearcoatRoughnessMap.channel),iridescenceMapUv:wt&&v(T.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&v(T.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&v(T.sheenColorMap.channel),sheenRoughnessMapUv:It&&v(T.sheenRoughnessMap.channel),specularMapUv:St&&v(T.specularMap.channel),specularColorMapUv:ct&&v(T.specularColorMap.channel),specularIntensityMapUv:qt&&v(T.specularIntensityMap.channel),transmissionMapUv:F&&v(T.transmissionMap.channel),thicknessMapUv:st&&v(T.thicknessMap.channel),alphaMapUv:gt&&v(T.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(vt||Oe),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!U.attributes.uv&&(te||gt),fog:!!D,useFog:T.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:mt,skinning:I.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:Vt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:r.shadowMap.enabled&&C.length>0,shadowMapType:r.shadowMap.type,toneMapping:Ht,decodeVideoTexture:te&&T.map.isVideoTexture===!0&&se.getTransfer(T.map.colorSpace)===fe,decodeVideoTextureEmissive:_t&&T.emissiveMap.isVideoTexture===!0&&se.getTransfer(T.emissiveMap.colorSpace)===fe,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===He,flipSided:T.side===ni,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:yt&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(yt&&T.extensions.multiDraw===!0||bt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Se.vertexUv1s=c.has(1),Se.vertexUv2s=c.has(2),Se.vertexUv3s=c.has(3),c.clear(),Se}function p(T){let b=[];if(T.shaderID?b.push(T.shaderID):(b.push(T.customVertexShaderID),b.push(T.customFragmentShaderID)),T.defines!==void 0)for(let C in T.defines)b.push(C),b.push(T.defines[C]);return T.isRawShaderMaterial===!1&&(y(b,T),_(b,T),b.push(r.outputColorSpace)),b.push(T.customProgramCacheKey),b.join()}function y(T,b){T.push(b.precision),T.push(b.outputColorSpace),T.push(b.envMapMode),T.push(b.envMapCubeUVHeight),T.push(b.mapUv),T.push(b.alphaMapUv),T.push(b.lightMapUv),T.push(b.aoMapUv),T.push(b.bumpMapUv),T.push(b.normalMapUv),T.push(b.displacementMapUv),T.push(b.emissiveMapUv),T.push(b.metalnessMapUv),T.push(b.roughnessMapUv),T.push(b.anisotropyMapUv),T.push(b.clearcoatMapUv),T.push(b.clearcoatNormalMapUv),T.push(b.clearcoatRoughnessMapUv),T.push(b.iridescenceMapUv),T.push(b.iridescenceThicknessMapUv),T.push(b.sheenColorMapUv),T.push(b.sheenRoughnessMapUv),T.push(b.specularMapUv),T.push(b.specularColorMapUv),T.push(b.specularIntensityMapUv),T.push(b.transmissionMapUv),T.push(b.thicknessMapUv),T.push(b.combine),T.push(b.fogExp2),T.push(b.sizeAttenuation),T.push(b.morphTargetsCount),T.push(b.morphAttributeCount),T.push(b.numDirLights),T.push(b.numPointLights),T.push(b.numSpotLights),T.push(b.numSpotLightMaps),T.push(b.numHemiLights),T.push(b.numRectAreaLights),T.push(b.numDirLightShadows),T.push(b.numPointLightShadows),T.push(b.numSpotLightShadows),T.push(b.numSpotLightShadowsWithMaps),T.push(b.numLightProbes),T.push(b.shadowMapType),T.push(b.toneMapping),T.push(b.numClippingPlanes),T.push(b.numClipIntersection),T.push(b.depthPacking)}function _(T,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),T.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),T.push(a.mask)}function x(T){let b=g[T.type],C;if(b){let P=bn[b];C=op.clone(P.uniforms)}else C=T.uniforms;return C}function M(T,b){let C;for(let P=0,I=h.length;P<I;P++){let D=h[P];if(D.cacheKey===b){C=D,++C.usedTimes;break}}return C===void 0&&(C=new Ky(r,b,T,s),h.push(C)),C}function S(T){if(--T.usedTimes===0){let b=h.indexOf(T);h[b]=h[h.length-1],h.pop(),T.destroy()}}function w(T){l.remove(T)}function E(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:M,releaseProgram:S,releaseShaderCache:w,programs:h,dispose:E}}function tv(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function i(o){r.delete(o)}function n(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function ev(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function Rp(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Cp(){let r=[],t=0,e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function o(u,f,d,g,v,m){let p=r[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},r[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function a(u,f,d,g,v,m){let p=o(u,f,d,g,v,m);d.transmission>0?i.push(p):d.transparent===!0?n.push(p):e.push(p)}function l(u,f,d,g,v,m){let p=o(u,f,d,g,v,m);d.transmission>0?i.unshift(p):d.transparent===!0?n.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||ev),i.length>1&&i.sort(f||Rp),n.length>1&&n.sort(f||Rp)}function h(){for(let u=t,f=r.length;u<f;u++){let d=r[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:a,unshift:l,finish:h,sort:c}}function iv(){let r=new WeakMap;function t(i,n){let s=r.get(i),o;return s===void 0?(o=new Cp,r.set(i,[o])):n>=s.length?(o=new Cp,s.push(o)):o=s[n],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function nv(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new ie};break;case"SpotLight":e={position:new z,direction:new z,color:new ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new ie,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new ie,groundColor:new ie};break;case"RectAreaLight":e={color:new ie,position:new z,halfWidth:new z,halfHeight:new z};break}return r[t.id]=e,e}}}function sv(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var rv=0;function ov(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function av(r){let t=new nv,e=sv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new z);let n=new z,s=new Ut,o=new Ut;function a(c){let h=0,u=0,f=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,y=0,_=0,x=0,M=0,S=0,w=0;c.sort(ov);for(let T=0,b=c.length;T<b;T++){let C=c[T],P=C.color,I=C.intensity,D=C.distance,U=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=P.r*I,u+=P.g*I,f+=P.b*I;else if(C.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(C.sh.coefficients[O],I);w++}else if(C.isDirectionalLight){let O=t.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let $=C.shadow,G=e.get(C);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,i.directionalShadow[d]=G,i.directionalShadowMap[d]=U,i.directionalShadowMatrix[d]=C.shadow.matrix,y++}i.directional[d]=O,d++}else if(C.isSpotLight){let O=t.get(C);O.position.setFromMatrixPosition(C.matrixWorld),O.color.copy(P).multiplyScalar(I),O.distance=D,O.coneCos=Math.cos(C.angle),O.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),O.decay=C.decay,i.spot[v]=O;let $=C.shadow;if(C.map&&(i.spotLightMap[M]=C.map,M++,$.updateMatrices(C),C.castShadow&&S++),i.spotLightMatrix[v]=$.matrix,C.castShadow){let G=e.get(C);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,i.spotShadow[v]=G,i.spotShadowMap[v]=U,x++}v++}else if(C.isRectAreaLight){let O=t.get(C);O.color.copy(P).multiplyScalar(I),O.halfWidth.set(C.width*.5,0,0),O.halfHeight.set(0,C.height*.5,0),i.rectArea[m]=O,m++}else if(C.isPointLight){let O=t.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),O.distance=C.distance,O.decay=C.decay,C.castShadow){let $=C.shadow,G=e.get(C);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,G.shadowCameraNear=$.camera.near,G.shadowCameraFar=$.camera.far,i.pointShadow[g]=G,i.pointShadowMap[g]=U,i.pointShadowMatrix[g]=C.shadow.matrix,_++}i.point[g]=O,g++}else if(C.isHemisphereLight){let O=t.get(C);O.skyColor.copy(C.color).multiplyScalar(I),O.groundColor.copy(C.groundColor).multiplyScalar(I),i.hemi[p]=O,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=lt.LTC_FLOAT_1,i.rectAreaLTC2=lt.LTC_FLOAT_2):(i.rectAreaLTC1=lt.LTC_HALF_1,i.rectAreaLTC2=lt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let E=i.hash;(E.directionalLength!==d||E.pointLength!==g||E.spotLength!==v||E.rectAreaLength!==m||E.hemiLength!==p||E.numDirectionalShadows!==y||E.numPointShadows!==_||E.numSpotShadows!==x||E.numSpotMaps!==M||E.numLightProbes!==w)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=x+M-S,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=w,E.directionalLength=d,E.pointLength=g,E.spotLength=v,E.rectAreaLength=m,E.hemiLength=p,E.numDirectionalShadows=y,E.numPointShadows=_,E.numSpotShadows=x,E.numSpotMaps=M,E.numLightProbes=w,i.version=rv++)}function l(c,h){let u=0,f=0,d=0,g=0,v=0,m=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let _=c[p];if(_.isDirectionalLight){let x=i.directional[u];x.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(n),x.direction.transformDirection(m),u++}else if(_.isSpotLight){let x=i.spot[d];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(n),x.direction.transformDirection(m),d++}else if(_.isRectAreaLight){let x=i.rectArea[g];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),o.identity(),s.copy(_.matrixWorld),s.premultiply(m),o.extractRotation(s),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let x=i.point[f];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let x=i.hemi[v];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:i}}function Pp(r){let t=new av(r),e=[],i=[];function n(h){c.camera=h,e.length=0,i.length=0}function s(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function lv(r){let t=new WeakMap;function e(n,s=0){let o=t.get(n),a;return o===void 0?(a=new Pp(r),t.set(n,[a])):s>=o.length?(a=new Pp(r),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var cv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hv=`uniform sampler2D shadow_pass;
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
}`;function uv(r,t,e){let i=new Ho,n=new Ct,s=new Ct,o=new Te,a=new dl({depthPacking:Yd}),l=new pl,c={},h=e.maxTextureSize,u={[Zi]:ni,[ni]:Zi,[He]:He},f=new Qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:cv,fragmentShader:hv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Ee;g.setAttribute("position",new Et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Me(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cu;let p=this.type;this.render=function(S,w,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let T=r.getRenderTarget(),b=r.getActiveCubeFace(),C=r.getActiveMipmapLevel(),P=r.state;P.setBlending(Wn),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let I=p!==yn&&this.type===yn,D=p===yn&&this.type!==yn;for(let U=0,O=S.length;U<O;U++){let $=S[U],G=$.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;n.copy(G.mapSize);let it=G.getFrameExtents();if(n.multiply(it),s.copy(G.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/it.x),n.x=s.x*it.x,G.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/it.y),n.y=s.y*it.y,G.mapSize.y=s.y)),G.map===null||I===!0||D===!0){let dt=this.type!==yn?{minFilter:ei,magFilter:ei}:{};G.map!==null&&G.map.dispose(),G.map=new ki(n.x,n.y,dt),G.map.texture.name=$.name+".shadowMap",G.camera.updateProjectionMatrix()}r.setRenderTarget(G.map),r.clear();let ht=G.getViewportCount();for(let dt=0;dt<ht;dt++){let Vt=G.getViewport(dt);o.set(s.x*Vt.x,s.y*Vt.y,s.x*Vt.z,s.y*Vt.w),P.viewport(o),G.updateMatrices($,dt),i=G.getFrustum(),x(w,E,G.camera,$,this.type)}G.isPointLightShadow!==!0&&this.type===yn&&y(G,E),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(T,b,C)};function y(S,w){let E=t.update(v);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new ki(n.x,n.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,r.setRenderTarget(S.mapPass),r.clear(),r.renderBufferDirect(w,null,E,f,v,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,r.setRenderTarget(S.map),r.clear(),r.renderBufferDirect(w,null,E,d,v,null)}function _(S,w,E,T){let b=null,C=E.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)b=C;else if(b=E.isPointLight===!0?l:a,r.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let P=b.uuid,I=w.uuid,D=c[P];D===void 0&&(D={},c[P]=D);let U=D[I];U===void 0&&(U=b.clone(),D[I]=U,w.addEventListener("dispose",M)),b=U}if(b.visible=w.visible,b.wireframe=w.wireframe,T===yn?b.side=w.shadowSide!==null?w.shadowSide:w.side:b.side=w.shadowSide!==null?w.shadowSide:u[w.side],b.alphaMap=w.alphaMap,b.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,b.map=w.map,b.clipShadows=w.clipShadows,b.clippingPlanes=w.clippingPlanes,b.clipIntersection=w.clipIntersection,b.displacementMap=w.displacementMap,b.displacementScale=w.displacementScale,b.displacementBias=w.displacementBias,b.wireframeLinewidth=w.wireframeLinewidth,b.linewidth=w.linewidth,E.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let P=r.properties.get(b);P.light=E}return b}function x(S,w,E,T,b){if(S.visible===!1)return;if(S.layers.test(w.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&b===yn)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,S.matrixWorld);let I=t.update(S),D=S.material;if(Array.isArray(D)){let U=I.groups;for(let O=0,$=U.length;O<$;O++){let G=U[O],it=D[G.materialIndex];if(it&&it.visible){let ht=_(S,it,T,b);S.onBeforeShadow(r,S,w,E,I,ht,G),r.renderBufferDirect(E,null,I,ht,S,G),S.onAfterShadow(r,S,w,E,I,ht,G)}}}else if(D.visible){let U=_(S,D,T,b);S.onBeforeShadow(r,S,w,E,I,U,null),r.renderBufferDirect(E,null,I,U,S,null),S.onAfterShadow(r,S,w,E,I,U,null)}}let P=S.children;for(let I=0,D=P.length;I<D;I++)x(P[I],w,E,T,b)}function M(S){S.target.removeEventListener("dispose",M);for(let E in c){let T=c[E],b=S.target.uuid;b in T&&(T[b].dispose(),delete T[b])}}}var fv={[El]:Al,[Rl]:Il,[Cl]:Ll,[Xs]:Pl,[Al]:El,[Il]:Rl,[Ll]:Cl,[Pl]:Xs};function dv(r,t){function e(){let F=!1,st=new Te,at=null,gt=new Te(0,0,0,0);return{setMask:function(tt){at!==tt&&!F&&(r.colorMask(tt,tt,tt,tt),at=tt)},setLocked:function(tt){F=tt},setClear:function(tt,J,yt,Ht,Se){Se===!0&&(tt*=Ht,J*=Ht,yt*=Ht),st.set(tt,J,yt,Ht),gt.equals(st)===!1&&(r.clearColor(tt,J,yt,Ht),gt.copy(st))},reset:function(){F=!1,at=null,gt.set(-1,0,0,0)}}}function i(){let F=!1,st=!1,at=null,gt=null,tt=null;return{setReversed:function(J){if(st!==J){let yt=t.get("EXT_clip_control");J?yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.ZERO_TO_ONE_EXT):yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.NEGATIVE_ONE_TO_ONE_EXT),st=J;let Ht=tt;tt=null,this.setClear(Ht)}},getReversed:function(){return st},setTest:function(J){J?K(r.DEPTH_TEST):mt(r.DEPTH_TEST)},setMask:function(J){at!==J&&!F&&(r.depthMask(J),at=J)},setFunc:function(J){if(st&&(J=fv[J]),gt!==J){switch(J){case El:r.depthFunc(r.NEVER);break;case Al:r.depthFunc(r.ALWAYS);break;case Rl:r.depthFunc(r.LESS);break;case Xs:r.depthFunc(r.LEQUAL);break;case Cl:r.depthFunc(r.EQUAL);break;case Pl:r.depthFunc(r.GEQUAL);break;case Il:r.depthFunc(r.GREATER);break;case Ll:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}gt=J}},setLocked:function(J){F=J},setClear:function(J){tt!==J&&(st&&(J=1-J),r.clearDepth(J),tt=J)},reset:function(){F=!1,at=null,gt=null,tt=null,st=!1}}}function n(){let F=!1,st=null,at=null,gt=null,tt=null,J=null,yt=null,Ht=null,Se=null;return{setTest:function(he){F||(he?K(r.STENCIL_TEST):mt(r.STENCIL_TEST))},setMask:function(he){st!==he&&!F&&(r.stencilMask(he),st=he)},setFunc:function(he,zn,gn){(at!==he||gt!==zn||tt!==gn)&&(r.stencilFunc(he,zn,gn),at=he,gt=zn,tt=gn)},setOp:function(he,zn,gn){(J!==he||yt!==zn||Ht!==gn)&&(r.stencilOp(he,zn,gn),J=he,yt=zn,Ht=gn)},setLocked:function(he){F=he},setClear:function(he){Se!==he&&(r.clearStencil(he),Se=he)},reset:function(){F=!1,st=null,at=null,gt=null,tt=null,J=null,yt=null,Ht=null,Se=null}}}let s=new e,o=new i,a=new n,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,y=null,_=null,x=null,M=null,S=null,w=new ie(0,0,0),E=0,T=!1,b=null,C=null,P=null,I=null,D=null,U=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,$=0,G=r.getParameter(r.VERSION);G.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(G)[1]),O=$>=1):G.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),O=$>=2);let it=null,ht={},dt=r.getParameter(r.SCISSOR_BOX),Vt=r.getParameter(r.VIEWPORT),re=new Te().fromArray(dt),ve=new Te().fromArray(Vt);function Kt(F,st,at,gt){let tt=new Uint8Array(4),J=r.createTexture();r.bindTexture(F,J),r.texParameteri(F,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(F,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let yt=0;yt<at;yt++)F===r.TEXTURE_3D||F===r.TEXTURE_2D_ARRAY?r.texImage3D(st,0,r.RGBA,1,1,gt,0,r.RGBA,r.UNSIGNED_BYTE,tt):r.texImage2D(st+yt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,tt);return J}let Z={};Z[r.TEXTURE_2D]=Kt(r.TEXTURE_2D,r.TEXTURE_2D,1),Z[r.TEXTURE_CUBE_MAP]=Kt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[r.TEXTURE_2D_ARRAY]=Kt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Z[r.TEXTURE_3D]=Kt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(r.DEPTH_TEST),o.setFunc(Xs),Dt(!1),vt(lu),K(r.CULL_FACE),Le(Wn);function K(F){h[F]!==!0&&(r.enable(F),h[F]=!0)}function mt(F){h[F]!==!1&&(r.disable(F),h[F]=!1)}function Lt(F,st){return u[F]!==st?(r.bindFramebuffer(F,st),u[F]=st,F===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=st),F===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=st),!0):!1}function bt(F,st){let at=d,gt=!1;if(F){at=f.get(st),at===void 0&&(at=[],f.set(st,at));let tt=F.textures;if(at.length!==tt.length||at[0]!==r.COLOR_ATTACHMENT0){for(let J=0,yt=tt.length;J<yt;J++)at[J]=r.COLOR_ATTACHMENT0+J;at.length=tt.length,gt=!0}}else at[0]!==r.BACK&&(at[0]=r.BACK,gt=!0);gt&&r.drawBuffers(at)}function te(F){return g!==F?(r.useProgram(F),g=F,!0):!1}let We={[xs]:r.FUNC_ADD,[vd]:r.FUNC_SUBTRACT,[_d]:r.FUNC_REVERSE_SUBTRACT};We[Md]=r.MIN,We[bd]=r.MAX;let N={[wd]:r.ZERO,[Sd]:r.ONE,[Td]:r.SRC_COLOR,[il]:r.SRC_ALPHA,[Id]:r.SRC_ALPHA_SATURATE,[Cd]:r.DST_COLOR,[Ad]:r.DST_ALPHA,[Ed]:r.ONE_MINUS_SRC_COLOR,[nl]:r.ONE_MINUS_SRC_ALPHA,[Pd]:r.ONE_MINUS_DST_COLOR,[Rd]:r.ONE_MINUS_DST_ALPHA,[Ld]:r.CONSTANT_COLOR,[Dd]:r.ONE_MINUS_CONSTANT_COLOR,[zd]:r.CONSTANT_ALPHA,[Nd]:r.ONE_MINUS_CONSTANT_ALPHA};function Le(F,st,at,gt,tt,J,yt,Ht,Se,he){if(F===Wn){v===!0&&(mt(r.BLEND),v=!1);return}if(v===!1&&(K(r.BLEND),v=!0),F!==yd){if(F!==m||he!==T){if((p!==xs||x!==xs)&&(r.blendEquation(r.FUNC_ADD),p=xs,x=xs),he)switch(F){case qs:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Yo:r.blendFunc(r.ONE,r.ONE);break;case hu:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case uu:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case qs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Yo:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case hu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case uu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}y=null,_=null,M=null,S=null,w.set(0,0,0),E=0,m=F,T=he}return}tt=tt||st,J=J||at,yt=yt||gt,(st!==p||tt!==x)&&(r.blendEquationSeparate(We[st],We[tt]),p=st,x=tt),(at!==y||gt!==_||J!==M||yt!==S)&&(r.blendFuncSeparate(N[at],N[gt],N[J],N[yt]),y=at,_=gt,M=J,S=yt),(Ht.equals(w)===!1||Se!==E)&&(r.blendColor(Ht.r,Ht.g,Ht.b,Se),w.copy(Ht),E=Se),m=F,T=!1}function Gt(F,st){F.side===He?mt(r.CULL_FACE):K(r.CULL_FACE);let at=F.side===ni;st&&(at=!at),Dt(at),F.blending===qs&&F.transparent===!1?Le(Wn):Le(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);let gt=F.stencilWrite;a.setTest(gt),gt&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),_t(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?K(r.SAMPLE_ALPHA_TO_COVERAGE):mt(r.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(F){b!==F&&(F?r.frontFace(r.CW):r.frontFace(r.CCW),b=F)}function vt(F){F!==md?(K(r.CULL_FACE),F!==C&&(F===lu?r.cullFace(r.BACK):F===gd?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):mt(r.CULL_FACE),C=F}function De(F){F!==P&&(O&&r.lineWidth(F),P=F)}function _t(F,st,at){F?(K(r.POLYGON_OFFSET_FILL),(I!==st||D!==at)&&(r.polygonOffset(st,at),I=st,D=at)):mt(r.POLYGON_OFFSET_FILL)}function Xt(F){F?K(r.SCISSOR_TEST):mt(r.SCISSOR_TEST)}function $e(F){F===void 0&&(F=r.TEXTURE0+U-1),it!==F&&(r.activeTexture(F),it=F)}function Oe(F,st,at){at===void 0&&(it===null?at=r.TEXTURE0+U-1:at=it);let gt=ht[at];gt===void 0&&(gt={type:void 0,texture:void 0},ht[at]=gt),(gt.type!==F||gt.texture!==st)&&(it!==at&&(r.activeTexture(at),it=at),r.bindTexture(F,st||Z[F]),gt.type=F,gt.texture=st)}function L(){let F=ht[it];F!==void 0&&F.type!==void 0&&(r.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function A(){try{r.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function V(){try{r.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Y(){try{r.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function j(){try{r.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function X(){try{r.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Tt(){try{r.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function rt(){try{r.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Mt(){try{r.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function wt(){try{r.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function nt(){try{r.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ft(F){re.equals(F)===!1&&(r.scissor(F.x,F.y,F.z,F.w),re.copy(F))}function It(F){ve.equals(F)===!1&&(r.viewport(F.x,F.y,F.z,F.w),ve.copy(F))}function St(F,st){let at=c.get(st);at===void 0&&(at=new WeakMap,c.set(st,at));let gt=at.get(F);gt===void 0&&(gt=r.getUniformBlockIndex(st,F.name),at.set(F,gt))}function ct(F,st){let gt=c.get(st).get(F);l.get(st)!==gt&&(r.uniformBlockBinding(st,gt,F.__bindingPointIndex),l.set(st,gt))}function qt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},it=null,ht={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,y=null,_=null,x=null,M=null,S=null,w=new ie(0,0,0),E=0,T=!1,b=null,C=null,P=null,I=null,D=null,re.set(0,0,r.canvas.width,r.canvas.height),ve.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:K,disable:mt,bindFramebuffer:Lt,drawBuffers:bt,useProgram:te,setBlending:Le,setMaterial:Gt,setFlipSided:Dt,setCullFace:vt,setLineWidth:De,setPolygonOffset:_t,setScissorTest:Xt,activeTexture:$e,bindTexture:Oe,unbindTexture:L,compressedTexImage2D:A,compressedTexImage3D:V,texImage2D:wt,texImage3D:nt,updateUBOMapping:St,uniformBlockBinding:ct,texStorage2D:rt,texStorage3D:Mt,texSubImage2D:Y,texSubImage3D:j,compressedTexSubImage2D:X,compressedTexSubImage3D:Tt,scissor:ft,viewport:It,reset:qt}}function pv(r,t,e,i,n,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ct,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,A){return d?new OffscreenCanvas(L,A):zo("canvas")}function v(L,A,V){let Y=1,j=Oe(L);if((j.width>V||j.height>V)&&(Y=V/Math.max(j.width,j.height)),Y<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let X=Math.floor(Y*j.width),Tt=Math.floor(Y*j.height);u===void 0&&(u=g(X,Tt));let rt=A?g(X,Tt):u;return rt.width=X,rt.height=Tt,rt.getContext("2d").drawImage(L,0,0,X,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+X+"x"+Tt+")."),rt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){r.generateMipmap(L)}function y(L){return L.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?r.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function _(L,A,V,Y,j=!1){if(L!==null){if(r[L]!==void 0)return r[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let X=A;if(A===r.RED&&(V===r.FLOAT&&(X=r.R32F),V===r.HALF_FLOAT&&(X=r.R16F),V===r.UNSIGNED_BYTE&&(X=r.R8)),A===r.RED_INTEGER&&(V===r.UNSIGNED_BYTE&&(X=r.R8UI),V===r.UNSIGNED_SHORT&&(X=r.R16UI),V===r.UNSIGNED_INT&&(X=r.R32UI),V===r.BYTE&&(X=r.R8I),V===r.SHORT&&(X=r.R16I),V===r.INT&&(X=r.R32I)),A===r.RG&&(V===r.FLOAT&&(X=r.RG32F),V===r.HALF_FLOAT&&(X=r.RG16F),V===r.UNSIGNED_BYTE&&(X=r.RG8)),A===r.RG_INTEGER&&(V===r.UNSIGNED_BYTE&&(X=r.RG8UI),V===r.UNSIGNED_SHORT&&(X=r.RG16UI),V===r.UNSIGNED_INT&&(X=r.RG32UI),V===r.BYTE&&(X=r.RG8I),V===r.SHORT&&(X=r.RG16I),V===r.INT&&(X=r.RG32I)),A===r.RGB_INTEGER&&(V===r.UNSIGNED_BYTE&&(X=r.RGB8UI),V===r.UNSIGNED_SHORT&&(X=r.RGB16UI),V===r.UNSIGNED_INT&&(X=r.RGB32UI),V===r.BYTE&&(X=r.RGB8I),V===r.SHORT&&(X=r.RGB16I),V===r.INT&&(X=r.RGB32I)),A===r.RGBA_INTEGER&&(V===r.UNSIGNED_BYTE&&(X=r.RGBA8UI),V===r.UNSIGNED_SHORT&&(X=r.RGBA16UI),V===r.UNSIGNED_INT&&(X=r.RGBA32UI),V===r.BYTE&&(X=r.RGBA8I),V===r.SHORT&&(X=r.RGBA16I),V===r.INT&&(X=r.RGBA32I)),A===r.RGB&&(V===r.UNSIGNED_INT_5_9_9_9_REV&&(X=r.RGB9_E5),V===r.UNSIGNED_INT_10F_11F_11F_REV&&(X=r.R11F_G11F_B10F)),A===r.RGBA){let Tt=j?Lo:se.getTransfer(Y);V===r.FLOAT&&(X=r.RGBA32F),V===r.HALF_FLOAT&&(X=r.RGBA16F),V===r.UNSIGNED_BYTE&&(X=Tt===fe?r.SRGB8_ALPHA8:r.RGBA8),V===r.UNSIGNED_SHORT_4_4_4_4&&(X=r.RGBA4),V===r.UNSIGNED_SHORT_5_5_5_1&&(X=r.RGB5_A1)}return(X===r.R16F||X===r.R32F||X===r.RG16F||X===r.RG32F||X===r.RGBA16F||X===r.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function x(L,A){let V;return L?A===null||A===_n||A===Vr?V=r.DEPTH24_STENCIL8:A===_i?V=r.DEPTH32F_STENCIL8:A===Or&&(V=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===_n||A===Vr?V=r.DEPTH_COMPONENT24:A===_i?V=r.DEPTH_COMPONENT32F:A===Or&&(V=r.DEPTH_COMPONENT16),V}function M(L,A){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==ei&&L.minFilter!==ci?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function S(L){let A=L.target;A.removeEventListener("dispose",S),E(A),A.isVideoTexture&&h.delete(A)}function w(L){let A=L.target;A.removeEventListener("dispose",w),b(A)}function E(L){let A=i.get(L);if(A.__webglInit===void 0)return;let V=L.source,Y=f.get(V);if(Y){let j=Y[A.__cacheKey];j.usedTimes--,j.usedTimes===0&&T(L),Object.keys(Y).length===0&&f.delete(V)}i.remove(L)}function T(L){let A=i.get(L);r.deleteTexture(A.__webglTexture);let V=L.source,Y=f.get(V);delete Y[A.__cacheKey],o.memory.textures--}function b(L){let A=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(A.__webglFramebuffer[Y]))for(let j=0;j<A.__webglFramebuffer[Y].length;j++)r.deleteFramebuffer(A.__webglFramebuffer[Y][j]);else r.deleteFramebuffer(A.__webglFramebuffer[Y]);A.__webglDepthbuffer&&r.deleteRenderbuffer(A.__webglDepthbuffer[Y])}else{if(Array.isArray(A.__webglFramebuffer))for(let Y=0;Y<A.__webglFramebuffer.length;Y++)r.deleteFramebuffer(A.__webglFramebuffer[Y]);else r.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&r.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&r.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let Y=0;Y<A.__webglColorRenderbuffer.length;Y++)A.__webglColorRenderbuffer[Y]&&r.deleteRenderbuffer(A.__webglColorRenderbuffer[Y]);A.__webglDepthRenderbuffer&&r.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let V=L.textures;for(let Y=0,j=V.length;Y<j;Y++){let X=i.get(V[Y]);X.__webglTexture&&(r.deleteTexture(X.__webglTexture),o.memory.textures--),i.remove(V[Y])}i.remove(L)}let C=0;function P(){C=0}function I(){let L=C;return L>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+n.maxTextures),C+=1,L}function D(L){let A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function U(L,A){let V=i.get(L);if(L.isVideoTexture&&Xt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&V.__version!==L.version){let Y=L.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(V,L,A);return}}else L.isExternalTexture&&(V.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,V.__webglTexture,r.TEXTURE0+A)}function O(L,A){let V=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){Z(V,L,A);return}e.bindTexture(r.TEXTURE_2D_ARRAY,V.__webglTexture,r.TEXTURE0+A)}function $(L,A){let V=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){Z(V,L,A);return}e.bindTexture(r.TEXTURE_3D,V.__webglTexture,r.TEXTURE0+A)}function G(L,A){let V=i.get(L);if(L.version>0&&V.__version!==L.version){K(V,L,A);return}e.bindTexture(r.TEXTURE_CUBE_MAP,V.__webglTexture,r.TEXTURE0+A)}let it={[Dr]:r.REPEAT,[gs]:r.CLAMP_TO_EDGE,[sl]:r.MIRRORED_REPEAT},ht={[ei]:r.NEAREST,[qd]:r.NEAREST_MIPMAP_NEAREST,[$o]:r.NEAREST_MIPMAP_LINEAR,[ci]:r.LINEAR,[Nl]:r.LINEAR_MIPMAP_NEAREST,[vn]:r.LINEAR_MIPMAP_LINEAR},dt={[Jd]:r.NEVER,[ip]:r.ALWAYS,[Kd]:r.LESS,[Mu]:r.LEQUAL,[jd]:r.EQUAL,[ep]:r.GEQUAL,[Qd]:r.GREATER,[tp]:r.NOTEQUAL};function Vt(L,A){if(A.type===_i&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===ci||A.magFilter===Nl||A.magFilter===$o||A.magFilter===vn||A.minFilter===ci||A.minFilter===Nl||A.minFilter===$o||A.minFilter===vn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(L,r.TEXTURE_WRAP_S,it[A.wrapS]),r.texParameteri(L,r.TEXTURE_WRAP_T,it[A.wrapT]),(L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY)&&r.texParameteri(L,r.TEXTURE_WRAP_R,it[A.wrapR]),r.texParameteri(L,r.TEXTURE_MAG_FILTER,ht[A.magFilter]),r.texParameteri(L,r.TEXTURE_MIN_FILTER,ht[A.minFilter]),A.compareFunction&&(r.texParameteri(L,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(L,r.TEXTURE_COMPARE_FUNC,dt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===ei||A.minFilter!==$o&&A.minFilter!==vn||A.type===_i&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");r.texParameterf(L,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,n.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function re(L,A){let V=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",S));let Y=A.source,j=f.get(Y);j===void 0&&(j={},f.set(Y,j));let X=D(A);if(X!==L.__cacheKey){j[X]===void 0&&(j[X]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,V=!0),j[X].usedTimes++;let Tt=j[L.__cacheKey];Tt!==void 0&&(j[L.__cacheKey].usedTimes--,Tt.usedTimes===0&&T(A)),L.__cacheKey=X,L.__webglTexture=j[X].texture}return V}function ve(L,A,V){return Math.floor(Math.floor(L/V)/A)}function Kt(L,A,V,Y){let X=L.updateRanges;if(X.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,A.width,A.height,V,Y,A.data);else{X.sort((nt,ft)=>nt.start-ft.start);let Tt=0;for(let nt=1;nt<X.length;nt++){let ft=X[Tt],It=X[nt],St=ft.start+ft.count,ct=ve(It.start,A.width,4),qt=ve(ft.start,A.width,4);It.start<=St+1&&ct===qt&&ve(It.start+It.count-1,A.width,4)===ct?ft.count=Math.max(ft.count,It.start+It.count-ft.start):(++Tt,X[Tt]=It)}X.length=Tt+1;let rt=r.getParameter(r.UNPACK_ROW_LENGTH),Mt=r.getParameter(r.UNPACK_SKIP_PIXELS),wt=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,A.width);for(let nt=0,ft=X.length;nt<ft;nt++){let It=X[nt],St=Math.floor(It.start/4),ct=Math.ceil(It.count/4),qt=St%A.width,F=Math.floor(St/A.width),st=ct,at=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,qt),r.pixelStorei(r.UNPACK_SKIP_ROWS,F),e.texSubImage2D(r.TEXTURE_2D,0,qt,F,st,at,V,Y,A.data)}L.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,rt),r.pixelStorei(r.UNPACK_SKIP_PIXELS,Mt),r.pixelStorei(r.UNPACK_SKIP_ROWS,wt)}}function Z(L,A,V){let Y=r.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Y=r.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Y=r.TEXTURE_3D);let j=re(L,A),X=A.source;e.bindTexture(Y,L.__webglTexture,r.TEXTURE0+V);let Tt=i.get(X);if(X.version!==Tt.__version||j===!0){e.activeTexture(r.TEXTURE0+V);let rt=se.getPrimaries(se.workingColorSpace),Mt=A.colorSpace===Xn?null:se.getPrimaries(A.colorSpace),wt=A.colorSpace===Xn||rt===Mt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,A.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,A.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let nt=v(A.image,!1,n.maxTextureSize);nt=$e(A,nt);let ft=s.convert(A.format,A.colorSpace),It=s.convert(A.type),St=_(A.internalFormat,ft,It,A.colorSpace,A.isVideoTexture);Vt(Y,A);let ct,qt=A.mipmaps,F=A.isVideoTexture!==!0,st=Tt.__version===void 0||j===!0,at=X.dataReady,gt=M(A,nt);if(A.isDepthTexture)St=x(A.format===Hr,A.type),st&&(F?e.texStorage2D(r.TEXTURE_2D,1,St,nt.width,nt.height):e.texImage2D(r.TEXTURE_2D,0,St,nt.width,nt.height,0,ft,It,null));else if(A.isDataTexture)if(qt.length>0){F&&st&&e.texStorage2D(r.TEXTURE_2D,gt,St,qt[0].width,qt[0].height);for(let tt=0,J=qt.length;tt<J;tt++)ct=qt[tt],F?at&&e.texSubImage2D(r.TEXTURE_2D,tt,0,0,ct.width,ct.height,ft,It,ct.data):e.texImage2D(r.TEXTURE_2D,tt,St,ct.width,ct.height,0,ft,It,ct.data);A.generateMipmaps=!1}else F?(st&&e.texStorage2D(r.TEXTURE_2D,gt,St,nt.width,nt.height),at&&Kt(A,nt,ft,It)):e.texImage2D(r.TEXTURE_2D,0,St,nt.width,nt.height,0,ft,It,nt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){F&&st&&e.texStorage3D(r.TEXTURE_2D_ARRAY,gt,St,qt[0].width,qt[0].height,nt.depth);for(let tt=0,J=qt.length;tt<J;tt++)if(ct=qt[tt],A.format!==fi)if(ft!==null)if(F){if(at)if(A.layerUpdates.size>0){let yt=Eu(ct.width,ct.height,A.format,A.type);for(let Ht of A.layerUpdates){let Se=ct.data.subarray(Ht*yt/ct.data.BYTES_PER_ELEMENT,(Ht+1)*yt/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,tt,0,0,Ht,ct.width,ct.height,1,ft,Se)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,tt,0,0,0,ct.width,ct.height,nt.depth,ft,ct.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,tt,St,ct.width,ct.height,nt.depth,0,ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?at&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,tt,0,0,0,ct.width,ct.height,nt.depth,ft,It,ct.data):e.texImage3D(r.TEXTURE_2D_ARRAY,tt,St,ct.width,ct.height,nt.depth,0,ft,It,ct.data)}else{F&&st&&e.texStorage2D(r.TEXTURE_2D,gt,St,qt[0].width,qt[0].height);for(let tt=0,J=qt.length;tt<J;tt++)ct=qt[tt],A.format!==fi?ft!==null?F?at&&e.compressedTexSubImage2D(r.TEXTURE_2D,tt,0,0,ct.width,ct.height,ft,ct.data):e.compressedTexImage2D(r.TEXTURE_2D,tt,St,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?at&&e.texSubImage2D(r.TEXTURE_2D,tt,0,0,ct.width,ct.height,ft,It,ct.data):e.texImage2D(r.TEXTURE_2D,tt,St,ct.width,ct.height,0,ft,It,ct.data)}else if(A.isDataArrayTexture)if(F){if(st&&e.texStorage3D(r.TEXTURE_2D_ARRAY,gt,St,nt.width,nt.height,nt.depth),at)if(A.layerUpdates.size>0){let tt=Eu(nt.width,nt.height,A.format,A.type);for(let J of A.layerUpdates){let yt=nt.data.subarray(J*tt/nt.data.BYTES_PER_ELEMENT,(J+1)*tt/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,J,nt.width,nt.height,1,ft,It,yt)}A.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,ft,It,nt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,St,nt.width,nt.height,nt.depth,0,ft,It,nt.data);else if(A.isData3DTexture)F?(st&&e.texStorage3D(r.TEXTURE_3D,gt,St,nt.width,nt.height,nt.depth),at&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,ft,It,nt.data)):e.texImage3D(r.TEXTURE_3D,0,St,nt.width,nt.height,nt.depth,0,ft,It,nt.data);else if(A.isFramebufferTexture){if(st)if(F)e.texStorage2D(r.TEXTURE_2D,gt,St,nt.width,nt.height);else{let tt=nt.width,J=nt.height;for(let yt=0;yt<gt;yt++)e.texImage2D(r.TEXTURE_2D,yt,St,tt,J,0,ft,It,null),tt>>=1,J>>=1}}else if(qt.length>0){if(F&&st){let tt=Oe(qt[0]);e.texStorage2D(r.TEXTURE_2D,gt,St,tt.width,tt.height)}for(let tt=0,J=qt.length;tt<J;tt++)ct=qt[tt],F?at&&e.texSubImage2D(r.TEXTURE_2D,tt,0,0,ft,It,ct):e.texImage2D(r.TEXTURE_2D,tt,St,ft,It,ct);A.generateMipmaps=!1}else if(F){if(st){let tt=Oe(nt);e.texStorage2D(r.TEXTURE_2D,gt,St,tt.width,tt.height)}at&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,ft,It,nt)}else e.texImage2D(r.TEXTURE_2D,0,St,ft,It,nt);m(A)&&p(Y),Tt.__version=X.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function K(L,A,V){if(A.image.length!==6)return;let Y=re(L,A),j=A.source;e.bindTexture(r.TEXTURE_CUBE_MAP,L.__webglTexture,r.TEXTURE0+V);let X=i.get(j);if(j.version!==X.__version||Y===!0){e.activeTexture(r.TEXTURE0+V);let Tt=se.getPrimaries(se.workingColorSpace),rt=A.colorSpace===Xn?null:se.getPrimaries(A.colorSpace),Mt=A.colorSpace===Xn||Tt===rt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,A.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,A.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let wt=A.isCompressedTexture||A.image[0].isCompressedTexture,nt=A.image[0]&&A.image[0].isDataTexture,ft=[];for(let J=0;J<6;J++)!wt&&!nt?ft[J]=v(A.image[J],!0,n.maxCubemapSize):ft[J]=nt?A.image[J].image:A.image[J],ft[J]=$e(A,ft[J]);let It=ft[0],St=s.convert(A.format,A.colorSpace),ct=s.convert(A.type),qt=_(A.internalFormat,St,ct,A.colorSpace),F=A.isVideoTexture!==!0,st=X.__version===void 0||Y===!0,at=j.dataReady,gt=M(A,It);Vt(r.TEXTURE_CUBE_MAP,A);let tt;if(wt){F&&st&&e.texStorage2D(r.TEXTURE_CUBE_MAP,gt,qt,It.width,It.height);for(let J=0;J<6;J++){tt=ft[J].mipmaps;for(let yt=0;yt<tt.length;yt++){let Ht=tt[yt];A.format!==fi?St!==null?F?at&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt,0,0,Ht.width,Ht.height,St,Ht.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt,qt,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt,0,0,Ht.width,Ht.height,St,ct,Ht.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt,qt,Ht.width,Ht.height,0,St,ct,Ht.data)}}}else{if(tt=A.mipmaps,F&&st){tt.length>0&&gt++;let J=Oe(ft[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,gt,qt,J.width,J.height)}for(let J=0;J<6;J++)if(nt){F?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,ft[J].width,ft[J].height,St,ct,ft[J].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,qt,ft[J].width,ft[J].height,0,St,ct,ft[J].data);for(let yt=0;yt<tt.length;yt++){let Se=tt[yt].image[J].image;F?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt+1,0,0,Se.width,Se.height,St,ct,Se.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt+1,qt,Se.width,Se.height,0,St,ct,Se.data)}}else{F?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,St,ct,ft[J]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,qt,St,ct,ft[J]);for(let yt=0;yt<tt.length;yt++){let Ht=tt[yt];F?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt+1,0,0,St,ct,Ht.image[J]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt+1,qt,St,ct,Ht.image[J])}}}m(A)&&p(r.TEXTURE_CUBE_MAP),X.__version=j.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function mt(L,A,V,Y,j,X){let Tt=s.convert(V.format,V.colorSpace),rt=s.convert(V.type),Mt=_(V.internalFormat,Tt,rt,V.colorSpace),wt=i.get(A),nt=i.get(V);if(nt.__renderTarget=A,!wt.__hasExternalTextures){let ft=Math.max(1,A.width>>X),It=Math.max(1,A.height>>X);j===r.TEXTURE_3D||j===r.TEXTURE_2D_ARRAY?e.texImage3D(j,X,Mt,ft,It,A.depth,0,Tt,rt,null):e.texImage2D(j,X,Mt,ft,It,0,Tt,rt,null)}e.bindFramebuffer(r.FRAMEBUFFER,L),_t(A)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Y,j,nt.__webglTexture,0,De(A)):(j===r.TEXTURE_2D||j>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,Y,j,nt.__webglTexture,X),e.bindFramebuffer(r.FRAMEBUFFER,null)}function Lt(L,A,V){if(r.bindRenderbuffer(r.RENDERBUFFER,L),A.depthBuffer){let Y=A.depthTexture,j=Y&&Y.isDepthTexture?Y.type:null,X=x(A.stencilBuffer,j),Tt=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,rt=De(A);_t(A)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,rt,X,A.width,A.height):V?r.renderbufferStorageMultisample(r.RENDERBUFFER,rt,X,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,X,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Tt,r.RENDERBUFFER,L)}else{let Y=A.textures;for(let j=0;j<Y.length;j++){let X=Y[j],Tt=s.convert(X.format,X.colorSpace),rt=s.convert(X.type),Mt=_(X.internalFormat,Tt,rt,X.colorSpace),wt=De(A);V&&_t(A)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,wt,Mt,A.width,A.height):_t(A)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,wt,Mt,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,Mt,A.width,A.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function bt(L,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=i.get(A.depthTexture);Y.__renderTarget=A,(!Y.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),U(A.depthTexture,0);let j=Y.__webglTexture,X=De(A);if(A.depthTexture.format===zr)_t(A)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,j,0,X):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,j,0);else if(A.depthTexture.format===Hr)_t(A)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,j,0,X):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function te(L){let A=i.get(L),V=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){let Y=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Y){let j=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Y.removeEventListener("dispose",j)};Y.addEventListener("dispose",j),A.__depthDisposeCallback=j}A.__boundDepthTexture=Y}if(L.depthTexture&&!A.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let Y=L.texture.mipmaps;Y&&Y.length>0?bt(A.__webglFramebuffer[0],L):bt(A.__webglFramebuffer,L)}else if(V){A.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer[Y]),A.__webglDepthbuffer[Y]===void 0)A.__webglDepthbuffer[Y]=r.createRenderbuffer(),Lt(A.__webglDepthbuffer[Y],L,!1);else{let j=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,X=A.__webglDepthbuffer[Y];r.bindRenderbuffer(r.RENDERBUFFER,X),r.framebufferRenderbuffer(r.FRAMEBUFFER,j,r.RENDERBUFFER,X)}}else{let Y=L.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=r.createRenderbuffer(),Lt(A.__webglDepthbuffer,L,!1);else{let j=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,X=A.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,X),r.framebufferRenderbuffer(r.FRAMEBUFFER,j,r.RENDERBUFFER,X)}}e.bindFramebuffer(r.FRAMEBUFFER,null)}function We(L,A,V){let Y=i.get(L);A!==void 0&&mt(Y.__webglFramebuffer,L,L.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),V!==void 0&&te(L)}function N(L){let A=L.texture,V=i.get(L),Y=i.get(A);L.addEventListener("dispose",w);let j=L.textures,X=L.isWebGLCubeRenderTarget===!0,Tt=j.length>1;if(Tt||(Y.__webglTexture===void 0&&(Y.__webglTexture=r.createTexture()),Y.__version=A.version,o.memory.textures++),X){V.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(A.mipmaps&&A.mipmaps.length>0){V.__webglFramebuffer[rt]=[];for(let Mt=0;Mt<A.mipmaps.length;Mt++)V.__webglFramebuffer[rt][Mt]=r.createFramebuffer()}else V.__webglFramebuffer[rt]=r.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){V.__webglFramebuffer=[];for(let rt=0;rt<A.mipmaps.length;rt++)V.__webglFramebuffer[rt]=r.createFramebuffer()}else V.__webglFramebuffer=r.createFramebuffer();if(Tt)for(let rt=0,Mt=j.length;rt<Mt;rt++){let wt=i.get(j[rt]);wt.__webglTexture===void 0&&(wt.__webglTexture=r.createTexture(),o.memory.textures++)}if(L.samples>0&&_t(L)===!1){V.__webglMultisampledFramebuffer=r.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let rt=0;rt<j.length;rt++){let Mt=j[rt];V.__webglColorRenderbuffer[rt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,V.__webglColorRenderbuffer[rt]);let wt=s.convert(Mt.format,Mt.colorSpace),nt=s.convert(Mt.type),ft=_(Mt.internalFormat,wt,nt,Mt.colorSpace,L.isXRRenderTarget===!0),It=De(L);r.renderbufferStorageMultisample(r.RENDERBUFFER,It,ft,L.width,L.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+rt,r.RENDERBUFFER,V.__webglColorRenderbuffer[rt])}r.bindRenderbuffer(r.RENDERBUFFER,null),L.depthBuffer&&(V.__webglDepthRenderbuffer=r.createRenderbuffer(),Lt(V.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(X){e.bindTexture(r.TEXTURE_CUBE_MAP,Y.__webglTexture),Vt(r.TEXTURE_CUBE_MAP,A);for(let rt=0;rt<6;rt++)if(A.mipmaps&&A.mipmaps.length>0)for(let Mt=0;Mt<A.mipmaps.length;Mt++)mt(V.__webglFramebuffer[rt][Mt],L,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Mt);else mt(V.__webglFramebuffer[rt],L,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);m(A)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let rt=0,Mt=j.length;rt<Mt;rt++){let wt=j[rt],nt=i.get(wt),ft=r.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ft=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(ft,nt.__webglTexture),Vt(ft,wt),mt(V.__webglFramebuffer,L,wt,r.COLOR_ATTACHMENT0+rt,ft,0),m(wt)&&p(ft)}e.unbindTexture()}else{let rt=r.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(rt=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(rt,Y.__webglTexture),Vt(rt,A),A.mipmaps&&A.mipmaps.length>0)for(let Mt=0;Mt<A.mipmaps.length;Mt++)mt(V.__webglFramebuffer[Mt],L,A,r.COLOR_ATTACHMENT0,rt,Mt);else mt(V.__webglFramebuffer,L,A,r.COLOR_ATTACHMENT0,rt,0);m(A)&&p(rt),e.unbindTexture()}L.depthBuffer&&te(L)}function Le(L){let A=L.textures;for(let V=0,Y=A.length;V<Y;V++){let j=A[V];if(m(j)){let X=y(L),Tt=i.get(j).__webglTexture;e.bindTexture(X,Tt),p(X),e.unbindTexture()}}}let Gt=[],Dt=[];function vt(L){if(L.samples>0){if(_t(L)===!1){let A=L.textures,V=L.width,Y=L.height,j=r.COLOR_BUFFER_BIT,X=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Tt=i.get(L),rt=A.length>1;if(rt)for(let wt=0;wt<A.length;wt++)e.bindFramebuffer(r.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+wt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,Tt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+wt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer);let Mt=L.texture.mipmaps;Mt&&Mt.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let wt=0;wt<A.length;wt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(j|=r.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(j|=r.STENCIL_BUFFER_BIT)),rt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Tt.__webglColorRenderbuffer[wt]);let nt=i.get(A[wt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,nt,0)}r.blitFramebuffer(0,0,V,Y,0,0,V,Y,j,r.NEAREST),l===!0&&(Gt.length=0,Dt.length=0,Gt.push(r.COLOR_ATTACHMENT0+wt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Gt.push(X),Dt.push(X),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,Dt)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Gt))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),rt)for(let wt=0;wt<A.length;wt++){e.bindFramebuffer(r.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+wt,r.RENDERBUFFER,Tt.__webglColorRenderbuffer[wt]);let nt=i.get(A[wt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,Tt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+wt,r.TEXTURE_2D,nt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let A=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[A])}}}function De(L){return Math.min(n.maxSamples,L.samples)}function _t(L){let A=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Xt(L){let A=o.render.frame;h.get(L)!==A&&(h.set(L,A),L.update())}function $e(L,A){let V=L.colorSpace,Y=L.format,j=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||V!==Vn&&V!==Xn&&(se.getTransfer(V)===fe?(Y!==fi||j!==$i)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),A}function Oe(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=P,this.setTexture2D=U,this.setTexture2DArray=O,this.setTexture3D=$,this.setTextureCube=G,this.rebindTextures=We,this.setupRenderTarget=N,this.updateRenderTargetMipmap=Le,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=_t}function mv(r,t){function e(i,n=Xn){let s,o=se.getTransfer(n);if(i===$i)return r.UNSIGNED_BYTE;if(i===Fl)return r.UNSIGNED_SHORT_4_4_4_4;if(i===kl)return r.UNSIGNED_SHORT_5_5_5_1;if(i===gu)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===xu)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===pu)return r.BYTE;if(i===mu)return r.SHORT;if(i===Or)return r.UNSIGNED_SHORT;if(i===Ul)return r.INT;if(i===_n)return r.UNSIGNED_INT;if(i===_i)return r.FLOAT;if(i===bs)return r.HALF_FLOAT;if(i===yu)return r.ALPHA;if(i===vu)return r.RGB;if(i===fi)return r.RGBA;if(i===zr)return r.DEPTH_COMPONENT;if(i===Hr)return r.DEPTH_STENCIL;if(i===Bl)return r.RED;if(i===Ol)return r.RED_INTEGER;if(i===_u)return r.RG;if(i===Vl)return r.RG_INTEGER;if(i===Hl)return r.RGBA_INTEGER;if(i===Jo||i===Ko||i===jo||i===Qo)if(o===fe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Jo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ko)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===jo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Qo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Jo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ko)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===jo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Qo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Gl||i===Wl||i===ql||i===Xl)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Gl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Wl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ql)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Xl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Yl||i===Zl||i===$l)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Yl||i===Zl)return o===fe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===$l)return o===fe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Jl||i===Kl||i===jl||i===Ql||i===tc||i===ec||i===ic||i===nc||i===sc||i===rc||i===oc||i===ac||i===lc||i===cc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Jl)return o===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Kl)return o===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===jl)return o===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ql)return o===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===tc)return o===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ec)return o===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ic)return o===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===nc)return o===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===sc)return o===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===rc)return o===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===oc)return o===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ac)return o===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===lc)return o===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===cc)return o===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===hc||i===uc||i===fc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===hc)return o===fe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===uc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===fc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===dc||i===pc||i===mc||i===gc)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===dc)return s.COMPRESSED_RED_RGTC1_EXT;if(i===pc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===mc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===gc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Vr?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:e}}var gv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xv=`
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

}`,Bu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Wo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Qe({vertexShader:gv,fragmentShader:xv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Me(new xn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ou=class extends Hn{constructor(t,e){super();let i=this,n=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,v=typeof XRWebGLBinding<"u",m=new Bu,p={},y=e.getContextAttributes(),_=null,x=null,M=[],S=[],w=new Ct,E=null,T=new Ke;T.viewport=new Te;let b=new Ke;b.viewport=new Te;let C=[T,b],P=new Tl,I=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let K=M[Z];return K===void 0&&(K=new kr,M[Z]=K),K.getTargetRaySpace()},this.getControllerGrip=function(Z){let K=M[Z];return K===void 0&&(K=new kr,M[Z]=K),K.getGripSpace()},this.getHand=function(Z){let K=M[Z];return K===void 0&&(K=new kr,M[Z]=K),K.getHandSpace()};function U(Z){let K=S.indexOf(Z.inputSource);if(K===-1)return;let mt=M[K];mt!==void 0&&(mt.update(Z.inputSource,Z.frame,c||o),mt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function O(){n.removeEventListener("select",U),n.removeEventListener("selectstart",U),n.removeEventListener("selectend",U),n.removeEventListener("squeeze",U),n.removeEventListener("squeezestart",U),n.removeEventListener("squeezeend",U),n.removeEventListener("end",O),n.removeEventListener("inputsourceschange",$);for(let Z=0;Z<M.length;Z++){let K=S[Z];K!==null&&(S[Z]=null,M[Z].disconnect(K))}I=null,D=null,m.reset();for(let Z in p)delete p[Z];t.setRenderTarget(_),d=null,f=null,u=null,n=null,x=null,Kt.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(Z){if(n=Z,n!==null){if(_=t.getRenderTarget(),n.addEventListener("select",U),n.addEventListener("selectstart",U),n.addEventListener("selectend",U),n.addEventListener("squeeze",U),n.addEventListener("squeezestart",U),n.addEventListener("squeezeend",U),n.addEventListener("end",O),n.addEventListener("inputsourceschange",$),y.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(w),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,Lt=null,bt=null;y.depth&&(bt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=y.stencil?Hr:zr,Lt=y.stencil?Vr:_n);let te={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(te),n.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new ki(f.textureWidth,f.textureHeight,{format:fi,type:$i,depthTexture:new $s(f.textureWidth,f.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let mt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(n,e,mt),n.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new ki(d.framebufferWidth,d.framebufferHeight,{format:fi,type:$i,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await n.requestReferenceSpace(a),Kt.setContext(n),Kt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function $(Z){for(let K=0;K<Z.removed.length;K++){let mt=Z.removed[K],Lt=S.indexOf(mt);Lt>=0&&(S[Lt]=null,M[Lt].disconnect(mt))}for(let K=0;K<Z.added.length;K++){let mt=Z.added[K],Lt=S.indexOf(mt);if(Lt===-1){for(let te=0;te<M.length;te++)if(te>=S.length){S.push(mt),Lt=te;break}else if(S[te]===null){S[te]=mt,Lt=te;break}if(Lt===-1)break}let bt=M[Lt];bt&&bt.connect(mt)}}let G=new z,it=new z;function ht(Z,K,mt){G.setFromMatrixPosition(K.matrixWorld),it.setFromMatrixPosition(mt.matrixWorld);let Lt=G.distanceTo(it),bt=K.projectionMatrix.elements,te=mt.projectionMatrix.elements,We=bt[14]/(bt[10]-1),N=bt[14]/(bt[10]+1),Le=(bt[9]+1)/bt[5],Gt=(bt[9]-1)/bt[5],Dt=(bt[8]-1)/bt[0],vt=(te[8]+1)/te[0],De=We*Dt,_t=We*vt,Xt=Lt/(-Dt+vt),$e=Xt*-Dt;if(K.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX($e),Z.translateZ(Xt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),bt[10]===-1)Z.projectionMatrix.copy(K.projectionMatrix),Z.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let Oe=We+Xt,L=N+Xt,A=De-$e,V=_t+(Lt-$e),Y=Le*N/L*Oe,j=Gt*N/L*Oe;Z.projectionMatrix.makePerspective(A,V,Y,j,Oe,L),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function dt(Z,K){K===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(K.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(n===null)return;let K=Z.near,mt=Z.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(mt=m.depthFar)),P.near=b.near=T.near=K,P.far=b.far=T.far=mt,(I!==P.near||D!==P.far)&&(n.updateRenderState({depthNear:P.near,depthFar:P.far}),I=P.near,D=P.far),P.layers.mask=Z.layers.mask|6,T.layers.mask=P.layers.mask&3,b.layers.mask=P.layers.mask&5;let Lt=Z.parent,bt=P.cameras;dt(P,Lt);for(let te=0;te<bt.length;te++)dt(bt[te],Lt);bt.length===2?ht(P,T,b):P.projectionMatrix.copy(T.projectionMatrix),Vt(Z,P,Lt)};function Vt(Z,K,mt){mt===null?Z.matrix.copy(K.matrixWorld):(Z.matrix.copy(mt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(K.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(K.projectionMatrix),Z.projectionMatrixInverse.copy(K.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ol*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(Z){return p[Z]};let re=null;function ve(Z,K){if(h=K.getViewerPose(c||o),g=K,h!==null){let mt=h.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let Lt=!1;mt.length!==P.cameras.length&&(P.cameras.length=0,Lt=!0);for(let N=0;N<mt.length;N++){let Le=mt[N],Gt=null;if(d!==null)Gt=d.getViewport(Le);else{let vt=u.getViewSubImage(f,Le);Gt=vt.viewport,N===0&&(t.setRenderTargetTextures(x,vt.colorTexture,vt.depthStencilTexture),t.setRenderTarget(x))}let Dt=C[N];Dt===void 0&&(Dt=new Ke,Dt.layers.enable(N),Dt.viewport=new Te,C[N]=Dt),Dt.matrix.fromArray(Le.transform.matrix),Dt.matrix.decompose(Dt.position,Dt.quaternion,Dt.scale),Dt.projectionMatrix.fromArray(Le.projectionMatrix),Dt.projectionMatrixInverse.copy(Dt.projectionMatrix).invert(),Dt.viewport.set(Gt.x,Gt.y,Gt.width,Gt.height),N===0&&(P.matrix.copy(Dt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Lt===!0&&P.cameras.push(Dt)}let bt=n.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let N=u.getDepthInformation(mt[0]);N&&N.isValid&&N.texture&&m.init(N,n.renderState)}if(bt&&bt.includes("camera-access")&&v){t.state.unbindTexture(),u=i.getBinding();for(let N=0;N<mt.length;N++){let Le=mt[N].camera;if(Le){let Gt=p[Le];Gt||(Gt=new Wo,p[Le]=Gt);let Dt=u.getCameraImage(Le);Gt.sourceTexture=Dt}}}}for(let mt=0;mt<M.length;mt++){let Lt=S[mt],bt=M[mt];Lt!==null&&bt!==void 0&&bt.update(Lt,K,c||o)}re&&re(Z,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),g=null}let Kt=new Ip;Kt.setAnimationLoop(ve),this.setAnimationLoop=function(Z){re=Z},this.dispose=function(){}}},er=new ui,yv=new Ut;function vv(r,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,wu(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function n(m,p,y,_,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,x)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),v(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,y,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ni&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ni&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=t.get(p),_=y.envMap,x=y.envMapRotation;_&&(m.envMap.value=_,er.copy(x),er.x*=-1,er.y*=-1,er.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(er.y*=-1,er.z*=-1),m.envMapRotation.value.setFromMatrix4(yv.makeRotationFromEuler(er)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ni&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function _v(r,t,e,i){let n={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){let x=_.program;i.uniformBlockBinding(y,x)}function c(y,_){let x=n[y.id];x===void 0&&(g(y),x=h(y),n[y.id]=x,y.addEventListener("dispose",m));let M=_.program;i.updateUBOMapping(y,M);let S=t.render.frame;s[y.id]!==S&&(f(y),s[y.id]=S)}function h(y){let _=u();y.__bindingPointIndex=_;let x=r.createBuffer(),M=y.__size,S=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,x),r.bufferData(r.UNIFORM_BUFFER,M,S),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,_,x),x}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let _=n[y.id],x=y.uniforms,M=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,_);for(let S=0,w=x.length;S<w;S++){let E=Array.isArray(x[S])?x[S]:[x[S]];for(let T=0,b=E.length;T<b;T++){let C=E[T];if(d(C,S,T,M)===!0){let P=C.__offset,I=Array.isArray(C.value)?C.value:[C.value],D=0;for(let U=0;U<I.length;U++){let O=I[U],$=v(O);typeof O=="number"||typeof O=="boolean"?(C.__data[0]=O,r.bufferSubData(r.UNIFORM_BUFFER,P+D,C.__data)):O.isMatrix3?(C.__data[0]=O.elements[0],C.__data[1]=O.elements[1],C.__data[2]=O.elements[2],C.__data[3]=0,C.__data[4]=O.elements[3],C.__data[5]=O.elements[4],C.__data[6]=O.elements[5],C.__data[7]=0,C.__data[8]=O.elements[6],C.__data[9]=O.elements[7],C.__data[10]=O.elements[8],C.__data[11]=0):(O.toArray(C.__data,D),D+=$.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,P,C.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(y,_,x,M){let S=y.value,w=_+"_"+x;if(M[w]===void 0)return typeof S=="number"||typeof S=="boolean"?M[w]=S:M[w]=S.clone(),!0;{let E=M[w];if(typeof S=="number"||typeof S=="boolean"){if(E!==S)return M[w]=S,!0}else if(E.equals(S)===!1)return E.copy(S),!0}return!1}function g(y){let _=y.uniforms,x=0,M=16;for(let w=0,E=_.length;w<E;w++){let T=Array.isArray(_[w])?_[w]:[_[w]];for(let b=0,C=T.length;b<C;b++){let P=T[b],I=Array.isArray(P.value)?P.value:[P.value];for(let D=0,U=I.length;D<U;D++){let O=I[D],$=v(O),G=x%M,it=G%$.boundary,ht=G+it;x+=it,ht!==0&&M-ht<$.storage&&(x+=M-ht),P.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=x,x+=$.storage}}}let S=x%M;return S>0&&(x+=M-S),y.__size=x,y.__cache={},this}function v(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function m(y){let _=y.target;_.removeEventListener("dispose",m);let x=o.indexOf(_.__bindingPointIndex);o.splice(x,1),r.deleteBuffer(n[_.id]),delete n[_.id],delete s[_.id]}function p(){for(let y in n)r.deleteBuffer(n[y]);o=[],n={},s={}}return{bind:l,update:c,dispose:p}}var Mc=class{constructor(t={}){let{canvas:e=np(),context:i=null,depth:n=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,y=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,M=!1;this._outputColorSpace=Ui;let S=0,w=0,E=null,T=-1,b=null,C=new Te,P=new Te,I=null,D=new ie(0),U=0,O=e.width,$=e.height,G=1,it=null,ht=null,dt=new Te(0,0,O,$),Vt=new Te(0,0,O,$),re=!1,ve=new Ho,Kt=!1,Z=!1,K=new Ut,mt=new z,Lt=new Te,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},te=!1;function We(){return E===null?G:1}let N=i;function Le(R,k){return e.getContext(R,k)}try{let R={alpha:!0,depth:n,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",gt,!1),e.addEventListener("webglcontextcreationerror",tt,!1),N===null){let k="webgl2";if(N=Le(k,R),N===null)throw Le(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Gt,Dt,vt,De,_t,Xt,$e,Oe,L,A,V,Y,j,X,Tt,rt,Mt,wt,nt,ft,It,St,ct,qt;function F(){Gt=new kx(N),Gt.init(),St=new mv(N,Gt),Dt=new Ix(N,Gt,t,St),vt=new dv(N,Gt),Dt.reversedDepthBuffer&&f&&vt.buffers.depth.setReversed(!0),De=new Vx(N),_t=new tv,Xt=new pv(N,Gt,vt,_t,Dt,St,De),$e=new Dx(x),Oe=new Fx(x),L=new Ym(N),ct=new Cx(N,L),A=new Bx(N,L,De,ct),V=new Gx(N,A,L,De),nt=new Hx(N,Dt,Xt),rt=new Lx(_t),Y=new Qy(x,$e,Oe,Gt,Dt,ct,rt),j=new vv(x,_t),X=new iv,Tt=new lv(Gt),wt=new Rx(x,$e,Oe,vt,V,d,l),Mt=new uv(x,V,Dt),qt=new _v(N,De,Dt,vt),ft=new Px(N,Gt,De),It=new Ox(N,Gt,De),De.programs=Y.programs,x.capabilities=Dt,x.extensions=Gt,x.properties=_t,x.renderLists=X,x.shadowMap=Mt,x.state=vt,x.info=De}F();let st=new Ou(x,N);this.xr=st,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let R=Gt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Gt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(R){R!==void 0&&(G=R,this.setSize(O,$,!1))},this.getSize=function(R){return R.set(O,$)},this.setSize=function(R,k,W=!0){if(st.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=R,$=k,e.width=Math.floor(R*G),e.height=Math.floor(k*G),W===!0&&(e.style.width=R+"px",e.style.height=k+"px"),this.setViewport(0,0,R,k)},this.getDrawingBufferSize=function(R){return R.set(O*G,$*G).floor()},this.setDrawingBufferSize=function(R,k,W){O=R,$=k,G=W,e.width=Math.floor(R*W),e.height=Math.floor(k*W),this.setViewport(0,0,R,k)},this.getCurrentViewport=function(R){return R.copy(C)},this.getViewport=function(R){return R.copy(dt)},this.setViewport=function(R,k,W,q){R.isVector4?dt.set(R.x,R.y,R.z,R.w):dt.set(R,k,W,q),vt.viewport(C.copy(dt).multiplyScalar(G).round())},this.getScissor=function(R){return R.copy(Vt)},this.setScissor=function(R,k,W,q){R.isVector4?Vt.set(R.x,R.y,R.z,R.w):Vt.set(R,k,W,q),vt.scissor(P.copy(Vt).multiplyScalar(G).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(R){vt.setScissorTest(re=R)},this.setOpaqueSort=function(R){it=R},this.setTransparentSort=function(R){ht=R},this.getClearColor=function(R){return R.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(R=!0,k=!0,W=!0){let q=0;if(R){let B=!1;if(E!==null){let et=E.texture.format;B=et===Hl||et===Vl||et===Ol}if(B){let et=E.texture.type,ut=et===$i||et===_n||et===Or||et===Vr||et===Fl||et===kl,xt=wt.getClearColor(),pt=wt.getClearAlpha(),Pt=xt.r,zt=xt.g,At=xt.b;ut?(g[0]=Pt,g[1]=zt,g[2]=At,g[3]=pt,N.clearBufferuiv(N.COLOR,0,g)):(v[0]=Pt,v[1]=zt,v[2]=At,v[3]=pt,N.clearBufferiv(N.COLOR,0,v))}else q|=N.COLOR_BUFFER_BIT}k&&(q|=N.DEPTH_BUFFER_BIT),W&&(q|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",gt,!1),e.removeEventListener("webglcontextcreationerror",tt,!1),wt.dispose(),X.dispose(),Tt.dispose(),_t.dispose(),$e.dispose(),Oe.dispose(),V.dispose(),ct.dispose(),qt.dispose(),Y.dispose(),st.dispose(),st.removeEventListener("sessionstart",gn),st.removeEventListener("sessionend",Vf),Fs.stop()};function at(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function gt(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let R=De.autoReset,k=Mt.enabled,W=Mt.autoUpdate,q=Mt.needsUpdate,B=Mt.type;F(),De.autoReset=R,Mt.enabled=k,Mt.autoUpdate=W,Mt.needsUpdate=q,Mt.type=B}function tt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function J(R){let k=R.target;k.removeEventListener("dispose",J),yt(k)}function yt(R){Ht(R),_t.remove(R)}function Ht(R){let k=_t.get(R).programs;k!==void 0&&(k.forEach(function(W){Y.releaseProgram(W)}),R.isShaderMaterial&&Y.releaseShaderCache(R))}this.renderBufferDirect=function(R,k,W,q,B,et){k===null&&(k=bt);let ut=B.isMesh&&B.matrixWorld.determinant()<0,xt=om(R,k,W,q,B);vt.setMaterial(q,ut);let pt=W.index,Pt=1;if(q.wireframe===!0){if(pt=A.getWireframeAttribute(W),pt===void 0)return;Pt=2}let zt=W.drawRange,At=W.attributes.position,ee=zt.start*Pt,ge=(zt.start+zt.count)*Pt;et!==null&&(ee=Math.max(ee,et.start*Pt),ge=Math.min(ge,(et.start+et.count)*Pt)),pt!==null?(ee=Math.max(ee,0),ge=Math.min(ge,pt.count)):At!=null&&(ee=Math.max(ee,0),ge=Math.min(ge,At.count));let ke=ge-ee;if(ke<0||ke===1/0)return;ct.setup(B,q,xt,W,pt);let Ce,_e=ft;if(pt!==null&&(Ce=L.get(pt),_e=It,_e.setIndex(Ce)),B.isMesh)q.wireframe===!0?(vt.setLineWidth(q.wireframeLinewidth*We()),_e.setMode(N.LINES)):_e.setMode(N.TRIANGLES);else if(B.isLine){let Rt=q.linewidth;Rt===void 0&&(Rt=1),vt.setLineWidth(Rt*We()),B.isLineSegments?_e.setMode(N.LINES):B.isLineLoop?_e.setMode(N.LINE_LOOP):_e.setMode(N.LINE_STRIP)}else B.isPoints?_e.setMode(N.POINTS):B.isSprite&&_e.setMode(N.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Nr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_e.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Gt.get("WEBGL_multi_draw"))_e.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Rt=B._multiDrawStarts,Ne=B._multiDrawCounts,oe=B._multiDrawCount,Li=pt?L.get(pt).bytesPerElement:1,gr=_t.get(q).currentProgram.getUniforms();for(let Di=0;Di<oe;Di++)gr.setValue(N,"_gl_DrawID",Di),_e.render(Rt[Di]/Li,Ne[Di])}else if(B.isInstancedMesh)_e.renderInstances(ee,ke,B.count);else if(W.isInstancedBufferGeometry){let Rt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ne=Math.min(W.instanceCount,Rt);_e.renderInstances(ee,ke,Ne)}else _e.render(ee,ke)};function Se(R,k,W){R.transparent===!0&&R.side===He&&R.forceSinglePass===!1?(R.side=ni,R.needsUpdate=!0,La(R,k,W),R.side=Zi,R.needsUpdate=!0,La(R,k,W),R.side=He):La(R,k,W)}this.compile=function(R,k,W=null){W===null&&(W=R),p=Tt.get(W),p.init(k),_.push(p),W.traverseVisible(function(B){B.isLight&&B.layers.test(k.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),R!==W&&R.traverseVisible(function(B){B.isLight&&B.layers.test(k.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let q=new Set;return R.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let et=B.material;if(et)if(Array.isArray(et))for(let ut=0;ut<et.length;ut++){let xt=et[ut];Se(xt,W,B),q.add(xt)}else Se(et,W,B),q.add(et)}),p=_.pop(),q},this.compileAsync=function(R,k,W=null){let q=this.compile(R,k,W);return new Promise(B=>{function et(){if(q.forEach(function(ut){_t.get(ut).currentProgram.isReady()&&q.delete(ut)}),q.size===0){B(R);return}setTimeout(et,10)}Gt.get("KHR_parallel_shader_compile")!==null?et():setTimeout(et,10)})};let he=null;function zn(R){he&&he(R)}function gn(){Fs.stop()}function Vf(){Fs.start()}let Fs=new Ip;Fs.setAnimationLoop(zn),typeof self<"u"&&Fs.setContext(self),this.setAnimationLoop=function(R){he=R,st.setAnimationLoop(R),R===null?Fs.stop():Fs.start()},st.addEventListener("sessionstart",gn),st.addEventListener("sessionend",Vf),this.render=function(R,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(st.cameraAutoUpdate===!0&&st.updateCamera(k),k=st.getCamera()),R.isScene===!0&&R.onBeforeRender(x,R,k,E),p=Tt.get(R,_.length),p.init(k),_.push(p),K.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),ve.setFromProjectionMatrix(K,on,k.reversedDepth),Z=this.localClippingEnabled,Kt=rt.init(this.clippingPlanes,Z),m=X.get(R,y.length),m.init(),y.push(m),st.enabled===!0&&st.isPresenting===!0){let et=x.xr.getDepthSensingMesh();et!==null&&Ch(et,k,-1/0,x.sortObjects)}Ch(R,k,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(it,ht),te=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,te&&wt.addToRenderList(m,R),this.info.render.frame++,Kt===!0&&rt.beginShadows();let W=p.state.shadowsArray;Mt.render(W,R,k),Kt===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=m.opaque,B=m.transmissive;if(p.setupLights(),k.isArrayCamera){let et=k.cameras;if(B.length>0)for(let ut=0,xt=et.length;ut<xt;ut++){let pt=et[ut];Gf(q,B,R,pt)}te&&wt.render(R);for(let ut=0,xt=et.length;ut<xt;ut++){let pt=et[ut];Hf(m,R,pt,pt.viewport)}}else B.length>0&&Gf(q,B,R,k),te&&wt.render(R),Hf(m,R,k);E!==null&&w===0&&(Xt.updateMultisampleRenderTarget(E),Xt.updateRenderTargetMipmap(E)),R.isScene===!0&&R.onAfterRender(x,R,k),ct.resetDefaultState(),T=-1,b=null,_.pop(),_.length>0?(p=_[_.length-1],Kt===!0&&rt.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Ch(R,k,W,q){if(R.visible===!1)return;if(R.layers.test(k.layers)){if(R.isGroup)W=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(k);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||ve.intersectsSprite(R)){q&&Lt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(K);let ut=V.update(R),xt=R.material;xt.visible&&m.push(R,ut,xt,W,Lt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||ve.intersectsObject(R))){let ut=V.update(R),xt=R.material;if(q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Lt.copy(R.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),Lt.copy(ut.boundingSphere.center)),Lt.applyMatrix4(R.matrixWorld).applyMatrix4(K)),Array.isArray(xt)){let pt=ut.groups;for(let Pt=0,zt=pt.length;Pt<zt;Pt++){let At=pt[Pt],ee=xt[At.materialIndex];ee&&ee.visible&&m.push(R,ut,ee,W,Lt.z,At)}}else xt.visible&&m.push(R,ut,xt,W,Lt.z,null)}}let et=R.children;for(let ut=0,xt=et.length;ut<xt;ut++)Ch(et[ut],k,W,q)}function Hf(R,k,W,q){let B=R.opaque,et=R.transmissive,ut=R.transparent;p.setupLightsView(W),Kt===!0&&rt.setGlobalState(x.clippingPlanes,W),q&&vt.viewport(C.copy(q)),B.length>0&&Ia(B,k,W),et.length>0&&Ia(et,k,W),ut.length>0&&Ia(ut,k,W),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function Gf(R,k,W,q){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new ki(1,1,{generateMipmaps:!0,type:Gt.has("EXT_color_buffer_half_float")||Gt.has("EXT_color_buffer_float")?bs:$i,minFilter:vn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));let et=p.state.transmissionRenderTarget[q.id],ut=q.viewport||C;et.setSize(ut.z*x.transmissionResolutionScale,ut.w*x.transmissionResolutionScale);let xt=x.getRenderTarget(),pt=x.getActiveCubeFace(),Pt=x.getActiveMipmapLevel();x.setRenderTarget(et),x.getClearColor(D),U=x.getClearAlpha(),U<1&&x.setClearColor(16777215,.5),x.clear(),te&&wt.render(W);let zt=x.toneMapping;x.toneMapping=qn;let At=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),Kt===!0&&rt.setGlobalState(x.clippingPlanes,q),Ia(R,W,q),Xt.updateMultisampleRenderTarget(et),Xt.updateRenderTargetMipmap(et),Gt.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let ge=0,ke=k.length;ge<ke;ge++){let Ce=k[ge],_e=Ce.object,Rt=Ce.geometry,Ne=Ce.material,oe=Ce.group;if(Ne.side===He&&_e.layers.test(q.layers)){let Li=Ne.side;Ne.side=ni,Ne.needsUpdate=!0,Wf(_e,W,q,Rt,Ne,oe),Ne.side=Li,Ne.needsUpdate=!0,ee=!0}}ee===!0&&(Xt.updateMultisampleRenderTarget(et),Xt.updateRenderTargetMipmap(et))}x.setRenderTarget(xt,pt,Pt),x.setClearColor(D,U),At!==void 0&&(q.viewport=At),x.toneMapping=zt}function Ia(R,k,W){let q=k.isScene===!0?k.overrideMaterial:null;for(let B=0,et=R.length;B<et;B++){let ut=R[B],xt=ut.object,pt=ut.geometry,Pt=ut.group,zt=ut.material;zt.allowOverride===!0&&q!==null&&(zt=q),xt.layers.test(W.layers)&&Wf(xt,k,W,pt,zt,Pt)}}function Wf(R,k,W,q,B,et){R.onBeforeRender(x,k,W,q,B,et),R.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),B.onBeforeRender(x,k,W,q,R,et),B.transparent===!0&&B.side===He&&B.forceSinglePass===!1?(B.side=ni,B.needsUpdate=!0,x.renderBufferDirect(W,k,q,B,R,et),B.side=Zi,B.needsUpdate=!0,x.renderBufferDirect(W,k,q,B,R,et),B.side=He):x.renderBufferDirect(W,k,q,B,R,et),R.onAfterRender(x,k,W,q,B,et)}function La(R,k,W){k.isScene!==!0&&(k=bt);let q=_t.get(R),B=p.state.lights,et=p.state.shadowsArray,ut=B.state.version,xt=Y.getParameters(R,B.state,et,k,W),pt=Y.getProgramCacheKey(xt),Pt=q.programs;q.environment=R.isMeshStandardMaterial?k.environment:null,q.fog=k.fog,q.envMap=(R.isMeshStandardMaterial?Oe:$e).get(R.envMap||q.environment),q.envMapRotation=q.environment!==null&&R.envMap===null?k.environmentRotation:R.envMapRotation,Pt===void 0&&(R.addEventListener("dispose",J),Pt=new Map,q.programs=Pt);let zt=Pt.get(pt);if(zt!==void 0){if(q.currentProgram===zt&&q.lightsStateVersion===ut)return Xf(R,xt),zt}else xt.uniforms=Y.getUniforms(R),R.onBeforeCompile(xt,x),zt=Y.acquireProgram(xt,pt),Pt.set(pt,zt),q.uniforms=xt.uniforms;let At=q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(At.clippingPlanes=rt.uniform),Xf(R,xt),q.needsLights=lm(R),q.lightsStateVersion=ut,q.needsLights&&(At.ambientLightColor.value=B.state.ambient,At.lightProbe.value=B.state.probe,At.directionalLights.value=B.state.directional,At.directionalLightShadows.value=B.state.directionalShadow,At.spotLights.value=B.state.spot,At.spotLightShadows.value=B.state.spotShadow,At.rectAreaLights.value=B.state.rectArea,At.ltc_1.value=B.state.rectAreaLTC1,At.ltc_2.value=B.state.rectAreaLTC2,At.pointLights.value=B.state.point,At.pointLightShadows.value=B.state.pointShadow,At.hemisphereLights.value=B.state.hemi,At.directionalShadowMap.value=B.state.directionalShadowMap,At.directionalShadowMatrix.value=B.state.directionalShadowMatrix,At.spotShadowMap.value=B.state.spotShadowMap,At.spotLightMatrix.value=B.state.spotLightMatrix,At.spotLightMap.value=B.state.spotLightMap,At.pointShadowMap.value=B.state.pointShadowMap,At.pointShadowMatrix.value=B.state.pointShadowMatrix),q.currentProgram=zt,q.uniformsList=null,zt}function qf(R){if(R.uniformsList===null){let k=R.currentProgram.getUniforms();R.uniformsList=qr.seqWithValue(k.seq,R.uniforms)}return R.uniformsList}function Xf(R,k){let W=_t.get(R);W.outputColorSpace=k.outputColorSpace,W.batching=k.batching,W.batchingColor=k.batchingColor,W.instancing=k.instancing,W.instancingColor=k.instancingColor,W.instancingMorph=k.instancingMorph,W.skinning=k.skinning,W.morphTargets=k.morphTargets,W.morphNormals=k.morphNormals,W.morphColors=k.morphColors,W.morphTargetsCount=k.morphTargetsCount,W.numClippingPlanes=k.numClippingPlanes,W.numIntersection=k.numClipIntersection,W.vertexAlphas=k.vertexAlphas,W.vertexTangents=k.vertexTangents,W.toneMapping=k.toneMapping}function om(R,k,W,q,B){k.isScene!==!0&&(k=bt),Xt.resetTextureUnits();let et=k.fog,ut=q.isMeshStandardMaterial?k.environment:null,xt=E===null?x.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Vn,pt=(q.isMeshStandardMaterial?Oe:$e).get(q.envMap||ut),Pt=q.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,zt=!!W.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),At=!!W.morphAttributes.position,ee=!!W.morphAttributes.normal,ge=!!W.morphAttributes.color,ke=qn;q.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(ke=x.toneMapping);let Ce=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,_e=Ce!==void 0?Ce.length:0,Rt=_t.get(q),Ne=p.state.lights;if(Kt===!0&&(Z===!0||R!==b)){let vi=R===b&&q.id===T;rt.setState(q,R,vi)}let oe=!1;q.version===Rt.__version?(Rt.needsLights&&Rt.lightsStateVersion!==Ne.state.version||Rt.outputColorSpace!==xt||B.isBatchedMesh&&Rt.batching===!1||!B.isBatchedMesh&&Rt.batching===!0||B.isBatchedMesh&&Rt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Rt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Rt.instancing===!1||!B.isInstancedMesh&&Rt.instancing===!0||B.isSkinnedMesh&&Rt.skinning===!1||!B.isSkinnedMesh&&Rt.skinning===!0||B.isInstancedMesh&&Rt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Rt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Rt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Rt.instancingMorph===!1&&B.morphTexture!==null||Rt.envMap!==pt||q.fog===!0&&Rt.fog!==et||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==rt.numPlanes||Rt.numIntersection!==rt.numIntersection)||Rt.vertexAlphas!==Pt||Rt.vertexTangents!==zt||Rt.morphTargets!==At||Rt.morphNormals!==ee||Rt.morphColors!==ge||Rt.toneMapping!==ke||Rt.morphTargetsCount!==_e)&&(oe=!0):(oe=!0,Rt.__version=q.version);let Li=Rt.currentProgram;oe===!0&&(Li=La(q,k,B));let gr=!1,Di=!1,wo=!1,Ue=Li.getUniforms(),qi=Rt.uniforms;if(vt.useProgram(Li.program)&&(gr=!0,Di=!0,wo=!0),q.id!==T&&(T=q.id,Di=!0),gr||b!==R){vt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ue.setValue(N,"projectionMatrix",R.projectionMatrix),Ue.setValue(N,"viewMatrix",R.matrixWorldInverse);let wi=Ue.map.cameraPosition;wi!==void 0&&wi.setValue(N,mt.setFromMatrixPosition(R.matrixWorld)),Dt.logarithmicDepthBuffer&&Ue.setValue(N,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Ue.setValue(N,"isOrthographic",R.isOrthographicCamera===!0),b!==R&&(b=R,Di=!0,wo=!0)}if(B.isSkinnedMesh){Ue.setOptional(N,B,"bindMatrix"),Ue.setOptional(N,B,"bindMatrixInverse");let vi=B.skeleton;vi&&(vi.boneTexture===null&&vi.computeBoneTexture(),Ue.setValue(N,"boneTexture",vi.boneTexture,Xt))}B.isBatchedMesh&&(Ue.setOptional(N,B,"batchingTexture"),Ue.setValue(N,"batchingTexture",B._matricesTexture,Xt),Ue.setOptional(N,B,"batchingIdTexture"),Ue.setValue(N,"batchingIdTexture",B._indirectTexture,Xt),Ue.setOptional(N,B,"batchingColorTexture"),B._colorsTexture!==null&&Ue.setValue(N,"batchingColorTexture",B._colorsTexture,Xt));let Xi=W.morphAttributes;if((Xi.position!==void 0||Xi.normal!==void 0||Xi.color!==void 0)&&nt.update(B,W,Li),(Di||Rt.receiveShadow!==B.receiveShadow)&&(Rt.receiveShadow=B.receiveShadow,Ue.setValue(N,"receiveShadow",B.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(qi.envMap.value=pt,qi.flipEnvMap.value=pt.isCubeTexture&&pt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&k.environment!==null&&(qi.envMapIntensity.value=k.environmentIntensity),Di&&(Ue.setValue(N,"toneMappingExposure",x.toneMappingExposure),Rt.needsLights&&am(qi,wo),et&&q.fog===!0&&j.refreshFogUniforms(qi,et),j.refreshMaterialUniforms(qi,q,G,$,p.state.transmissionRenderTarget[R.id]),qr.upload(N,qf(Rt),qi,Xt)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(qr.upload(N,qf(Rt),qi,Xt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Ue.setValue(N,"center",B.center),Ue.setValue(N,"modelViewMatrix",B.modelViewMatrix),Ue.setValue(N,"normalMatrix",B.normalMatrix),Ue.setValue(N,"modelMatrix",B.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let vi=q.uniformsGroups;for(let wi=0,Ph=vi.length;wi<Ph;wi++){let ks=vi[wi];qt.update(ks,Li),qt.bind(ks,Li)}}return Li}function am(R,k){R.ambientLightColor.needsUpdate=k,R.lightProbe.needsUpdate=k,R.directionalLights.needsUpdate=k,R.directionalLightShadows.needsUpdate=k,R.pointLights.needsUpdate=k,R.pointLightShadows.needsUpdate=k,R.spotLights.needsUpdate=k,R.spotLightShadows.needsUpdate=k,R.rectAreaLights.needsUpdate=k,R.hemisphereLights.needsUpdate=k}function lm(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(R,k,W){let q=_t.get(R);q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),_t.get(R.texture).__webglTexture=k,_t.get(R.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:W,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,k){let W=_t.get(R);W.__webglFramebuffer=k,W.__useDefaultFramebuffer=k===void 0};let cm=N.createFramebuffer();this.setRenderTarget=function(R,k=0,W=0){E=R,S=k,w=W;let q=!0,B=null,et=!1,ut=!1;if(R){let pt=_t.get(R);if(pt.__useDefaultFramebuffer!==void 0)vt.bindFramebuffer(N.FRAMEBUFFER,null),q=!1;else if(pt.__webglFramebuffer===void 0)Xt.setupRenderTarget(R);else if(pt.__hasExternalTextures)Xt.rebindTextures(R,_t.get(R.texture).__webglTexture,_t.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let At=R.depthTexture;if(pt.__boundDepthTexture!==At){if(At!==null&&_t.has(At)&&(R.width!==At.image.width||R.height!==At.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(R)}}let Pt=R.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(ut=!0);let zt=_t.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(zt[k])?B=zt[k][W]:B=zt[k],et=!0):R.samples>0&&Xt.useMultisampledRTT(R)===!1?B=_t.get(R).__webglMultisampledFramebuffer:Array.isArray(zt)?B=zt[W]:B=zt,C.copy(R.viewport),P.copy(R.scissor),I=R.scissorTest}else C.copy(dt).multiplyScalar(G).floor(),P.copy(Vt).multiplyScalar(G).floor(),I=re;if(W!==0&&(B=cm),vt.bindFramebuffer(N.FRAMEBUFFER,B)&&q&&vt.drawBuffers(R,B),vt.viewport(C),vt.scissor(P),vt.setScissorTest(I),et){let pt=_t.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+k,pt.__webglTexture,W)}else if(ut){let pt=k;for(let Pt=0;Pt<R.textures.length;Pt++){let zt=_t.get(R.textures[Pt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Pt,zt.__webglTexture,W,pt)}}else if(R!==null&&W!==0){let pt=_t.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,pt.__webglTexture,W)}T=-1},this.readRenderTargetPixels=function(R,k,W,q,B,et,ut,xt=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pt=_t.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ut!==void 0&&(pt=pt[ut]),pt){vt.bindFramebuffer(N.FRAMEBUFFER,pt);try{let Pt=R.textures[xt],zt=Pt.format,At=Pt.type;if(!Dt.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Dt.textureTypeReadable(At)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=R.width-q&&W>=0&&W<=R.height-B&&(R.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+xt),N.readPixels(k,W,q,B,St.convert(zt),St.convert(At),et))}finally{let Pt=E!==null?_t.get(E).__webglFramebuffer:null;vt.bindFramebuffer(N.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(R,k,W,q,B,et,ut,xt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pt=_t.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ut!==void 0&&(pt=pt[ut]),pt)if(k>=0&&k<=R.width-q&&W>=0&&W<=R.height-B){vt.bindFramebuffer(N.FRAMEBUFFER,pt);let Pt=R.textures[xt],zt=Pt.format,At=Pt.type;if(!Dt.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Dt.textureTypeReadable(At))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ee=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,ee),N.bufferData(N.PIXEL_PACK_BUFFER,et.byteLength,N.STREAM_READ),R.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+xt),N.readPixels(k,W,q,B,St.convert(zt),St.convert(At),0);let ge=E!==null?_t.get(E).__webglFramebuffer:null;vt.bindFramebuffer(N.FRAMEBUFFER,ge);let ke=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await sp(N,ke,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,ee),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,et),N.deleteBuffer(ee),N.deleteSync(ke),et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,k=null,W=0){let q=Math.pow(2,-W),B=Math.floor(R.image.width*q),et=Math.floor(R.image.height*q),ut=k!==null?k.x:0,xt=k!==null?k.y:0;Xt.setTexture2D(R,0),N.copyTexSubImage2D(N.TEXTURE_2D,W,0,0,ut,xt,B,et),vt.unbindTexture()};let hm=N.createFramebuffer(),um=N.createFramebuffer();this.copyTextureToTexture=function(R,k,W=null,q=null,B=0,et=null){et===null&&(B!==0?(Nr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),et=B,B=0):et=0);let ut,xt,pt,Pt,zt,At,ee,ge,ke,Ce=R.isCompressedTexture?R.mipmaps[et]:R.image;if(W!==null)ut=W.max.x-W.min.x,xt=W.max.y-W.min.y,pt=W.isBox3?W.max.z-W.min.z:1,Pt=W.min.x,zt=W.min.y,At=W.isBox3?W.min.z:0;else{let Xi=Math.pow(2,-B);ut=Math.floor(Ce.width*Xi),xt=Math.floor(Ce.height*Xi),R.isDataArrayTexture?pt=Ce.depth:R.isData3DTexture?pt=Math.floor(Ce.depth*Xi):pt=1,Pt=0,zt=0,At=0}q!==null?(ee=q.x,ge=q.y,ke=q.z):(ee=0,ge=0,ke=0);let _e=St.convert(k.format),Rt=St.convert(k.type),Ne;k.isData3DTexture?(Xt.setTexture3D(k,0),Ne=N.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Xt.setTexture2DArray(k,0),Ne=N.TEXTURE_2D_ARRAY):(Xt.setTexture2D(k,0),Ne=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,k.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,k.unpackAlignment);let oe=N.getParameter(N.UNPACK_ROW_LENGTH),Li=N.getParameter(N.UNPACK_IMAGE_HEIGHT),gr=N.getParameter(N.UNPACK_SKIP_PIXELS),Di=N.getParameter(N.UNPACK_SKIP_ROWS),wo=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Ce.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ce.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Pt),N.pixelStorei(N.UNPACK_SKIP_ROWS,zt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,At);let Ue=R.isDataArrayTexture||R.isData3DTexture,qi=k.isDataArrayTexture||k.isData3DTexture;if(R.isDepthTexture){let Xi=_t.get(R),vi=_t.get(k),wi=_t.get(Xi.__renderTarget),Ph=_t.get(vi.__renderTarget);vt.bindFramebuffer(N.READ_FRAMEBUFFER,wi.__webglFramebuffer),vt.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ph.__webglFramebuffer);for(let ks=0;ks<pt;ks++)Ue&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,_t.get(R).__webglTexture,B,At+ks),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,_t.get(k).__webglTexture,et,ke+ks)),N.blitFramebuffer(Pt,zt,ut,xt,ee,ge,ut,xt,N.DEPTH_BUFFER_BIT,N.NEAREST);vt.bindFramebuffer(N.READ_FRAMEBUFFER,null),vt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(B!==0||R.isRenderTargetTexture||_t.has(R)){let Xi=_t.get(R),vi=_t.get(k);vt.bindFramebuffer(N.READ_FRAMEBUFFER,hm),vt.bindFramebuffer(N.DRAW_FRAMEBUFFER,um);for(let wi=0;wi<pt;wi++)Ue?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Xi.__webglTexture,B,At+wi):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Xi.__webglTexture,B),qi?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,vi.__webglTexture,et,ke+wi):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,vi.__webglTexture,et),B!==0?N.blitFramebuffer(Pt,zt,ut,xt,ee,ge,ut,xt,N.COLOR_BUFFER_BIT,N.NEAREST):qi?N.copyTexSubImage3D(Ne,et,ee,ge,ke+wi,Pt,zt,ut,xt):N.copyTexSubImage2D(Ne,et,ee,ge,Pt,zt,ut,xt);vt.bindFramebuffer(N.READ_FRAMEBUFFER,null),vt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else qi?R.isDataTexture||R.isData3DTexture?N.texSubImage3D(Ne,et,ee,ge,ke,ut,xt,pt,_e,Rt,Ce.data):k.isCompressedArrayTexture?N.compressedTexSubImage3D(Ne,et,ee,ge,ke,ut,xt,pt,_e,Ce.data):N.texSubImage3D(Ne,et,ee,ge,ke,ut,xt,pt,_e,Rt,Ce):R.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,et,ee,ge,ut,xt,_e,Rt,Ce.data):R.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,et,ee,ge,Ce.width,Ce.height,_e,Ce.data):N.texSubImage2D(N.TEXTURE_2D,et,ee,ge,ut,xt,_e,Rt,Ce);N.pixelStorei(N.UNPACK_ROW_LENGTH,oe),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Li),N.pixelStorei(N.UNPACK_SKIP_PIXELS,gr),N.pixelStorei(N.UNPACK_SKIP_ROWS,Di),N.pixelStorei(N.UNPACK_SKIP_IMAGES,wo),et===0&&k.generateMipmaps&&N.generateMipmap(Ne),vt.unbindTexture()},this.initRenderTarget=function(R){_t.get(R).__webglFramebuffer===void 0&&Xt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Xt.setTextureCube(R,0):R.isData3DTexture?Xt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Xt.setTexture2DArray(R,0):Xt.setTexture2D(R,0),vt.unbindTexture()},this.resetState=function(){S=0,w=0,E=null,vt.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return on}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}};var ia={on:1.5992077589035034,amb:.09694574773311615};var Yr=Math.pow(2,-24),na=Symbol("SKIP_GENERATION"),Sc={strategy:0,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[na]:!1};function be(r,t,e){return e.min.x=t[r],e.min.y=t[r+1],e.min.z=t[r+2],e.max.x=t[r+3],e.max.y=t[r+4],e.max.z=t[r+5],e}function sa(r){let t=-1,e=-1/0;for(let i=0;i<3;i++){let n=r[i+3]-r[i];n>e&&(e=n,t=i)}return t}function Hu(r,t,e){for(let i=0;i<3;i++){let n=t[r+2*i],s=t[r+2*i+1],o=n-s,a=n+s;o<e[i]&&(e[i]=o),a>e[i+3]&&(e[i+3]=a)}}function Tc(r){let t=r[3]-r[0],e=r[4]-r[1],i=r[5]-r[2];return 2*(t*e+e*i+i*t)}function ne(r,t){return t[r+15]===65535}function ue(r,t){return t[r+6]}function xe(r,t){return t[r+14]}function le(r){return r+8}function ce(r,t){let e=t[r+6];return r+e*8}function Zr(r,t){return t[r+7]}function Ec(r,t,e,i,n){let s=1/0,o=1/0,a=1/0,l=-1/0,c=-1/0,h=-1/0,u=1/0,f=1/0,d=1/0,g=-1/0,v=-1/0,m=-1/0,p=r.offset||0;for(let y=(t-p)*6,_=(t+e-p)*6;y<_;y+=6){let x=r[y+0],M=r[y+1],S=x-M,w=x+M;S<s&&(s=S),w>l&&(l=w),x<u&&(u=x),x>g&&(g=x);let E=r[y+2],T=r[y+3],b=E-T,C=E+T;b<o&&(o=b),C>c&&(c=C),E<f&&(f=E),E>v&&(v=E);let P=r[y+4],I=r[y+5],D=P-I,U=P+I;D<a&&(a=D),U>h&&(h=U),P<d&&(d=P),P>m&&(m=P)}i[0]=s,i[1]=o,i[2]=a,i[3]=l,i[4]=c,i[5]=h,n[0]=u,n[1]=f,n[2]=d,n[3]=g,n[4]=v,n[5]=m}var Sn=8,Wu=8,Gu=new Int32Array(Sn),wn=new Float32Array(Sn*6),$r=new Float32Array(Sn*6),cn=new Float32Array(6),Ac=new Float32Array(6),ws=new Int32Array(Wu),Fp=new Float32Array(Wu*6);function Sv(r,t,e,i){for(let n=0;n<3;n++){let s=t[r+2*n],o=t[r+2*n+1],a=s-o,l=s+o;a<e[i+n]&&(e[i+n]=a),l>e[i+n+3]&&(e[i+n+3]=l)}}function kp(r,t){let e=r[t+3]-r[t],i=r[t+4]-r[t+1],n=r[t+5]-r[t+2];return 2*(e*i+i*n+n*e)}function Bp(r,t,e,i,n,s){let o=-1,a=0;if(s===0)o=sa(t),o!==-1&&(a=(t[o]+t[o+3])/2);else if(s===1)o=sa(r),o!==-1&&(a=Tv(e,i,n,o));else if(s===2){let l=Tc(r),c=1.25*n,h=e.offset||0,u=(i-h)*6,f=(i+n-h)*6;for(let d=0;d<3;d++){let g=t[d],p=(t[d+3]-g)/Sn;if(n<Wu){for(let y=0;y<n;y++){let _=u+y*6,x=e[_+2*d],M=y;for(;M>0&&e[ws[M-1]+2*d]>x;)ws[M]=ws[M-1],M--;ws[M]=_}for(let y=0;y<3;y++)cn[y]=1/0,cn[y+3]=-1/0,Ac[y]=1/0,Ac[y+3]=-1/0;for(let y=n-1;y>=0;y--)Hu(ws[y],e,Ac),Fp.set(Ac,y*6);for(let y=0;y<n-1;y++){Hu(ws[y],e,cn);let _=e[ws[y+1]+2*d];if(e[ws[y]+2*d]===_)continue;let x=y+1,M=n-x,S=Tc(cn)/l,w=kp(Fp,x*6)/l,E=1+1.25*(S*x+w*M);E<c&&(o=d,c=E,a=_)}}else{for(let x=0;x<Sn;x++){Gu[x]=0;for(let M=0;M<3;M++)wn[x*6+M]=1/0,wn[x*6+M+3]=-1/0}for(let x=u;x<f;x+=6){let w=~~((e[x+2*d]-g)/p);w>=Sn&&(w=Sn-1),Gu[w]++,Sv(x,e,wn,w*6)}let y=(Sn-1)*6;for(let x=0;x<6;x++)$r[y+x]=wn[y+x];for(let x=Sn-2;x>=0;x--){let M=x*6,S=M+6;for(let w=0;w<3;w++)$r[M+w]=Math.min(wn[M+w],$r[S+w]),$r[M+w+3]=Math.max(wn[M+w+3],$r[S+w+3])}let _=0;for(let x=0;x<Sn-1;x++){let M=x*6,S=Gu[x];if(S!==0)for(let C=0;C<3;C++)_===0?(cn[C]=wn[M+C],cn[C+3]=wn[M+C+3]):(cn[C]=Math.min(cn[C],wn[M+C]),cn[C+3]=Math.max(cn[C+3],wn[M+C+3]));_+=S;let w=0,E=0;_!==0&&(w=Tc(cn)/l);let T=n-_;T!==0&&(E=kp($r,M+6)/l);let b=1+1.25*(w*_+E*T);b<c&&(o=d,c=b,a=g+p+x*p)}}}}else console.warn(`BVH: Invalid build strategy value ${s} used.`);return{axis:o,pos:a}}function Tv(r,t,e,i){let n=0,s=r.offset;for(let o=t,a=t+e;o<a;o++)n+=r[(o-s)*6+i*2];return n/e}function Op(r,t,e,i,n,s){let o=i,a=i+n-1,l=s.pos,c=s.axis*2,h=e.offset||0;for(;;){for(;o<=a&&e[(o-h)*6+c]<l;)o++;for(;o<=a&&e[(a-h)*6+c]>=l;)a--;if(o<a){for(let u=0;u<t;u++){let f=r[o*t+u];r[o*t+u]=r[a*t+u],r[a*t+u]=f}for(let u=0;u<6;u++){let f=o-h,d=a-h,g=e[f*6+u];e[f*6+u]=e[d*6+u],e[d*6+u]=g}o++,a--}else return o}}var Ev=Math.pow(2,32),Jr=new Float32Array(6),Rc=new Float32Array(6);function Av(r,t,e,i,n,s){let{maxDepth:o,verbose:a,targetLeafSize:l,_strictLeafSize:c=1/0,strategy:h,onProgress:u,useSharedArrayBuffer:f=!1}=n,d=r.primitiveBuffer,g=r.primitiveBufferStride,v=f?SharedArrayBuffer:ArrayBuffer,m=new v(32*Math.max(1,2*Math.ceil(i)-1)),p=new Float32Array(m),y=new Uint32Array(m),_=new Uint16Array(m),x=0,M=!1;return Ec(t,e,i,Jr,Rc),E(e,i,0),m.slice(0,x*32);function S(T){u&&u((T-s.offset)/s.count)}function w(T,b,C){let P=T*2;y[T+6]=b,_[P+14]=C,_[P+15]=65535,S(b+C)}function E(T,b,C){let P=x++,I=P*8;p.set(Jr,I),!M&&C>=o&&(M=!0,a&&console.warn(`BVH: Max depth of ${o} reached when generating BVH. Consider increasing maxDepth.`));let D=b>c;if(b<=l&&!D||C>=o){w(I,T,b);return}let U=Bp(Jr,Rc,t,T,b,h),O=U.axis===-1?-1:Op(d,g,t,T,b,U);if(U.axis===-1||O===T||O===T+b){if(!D){w(I,T,b);return}U.axis=Math.max(0,sa(Jr)),O=T+Math.max(1,Math.floor(b/2))}y[I+7]=U.axis;let $=O-T;Ec(t,T,$,Jr,Rc),E(T,$,C+1);let G=x-P;if(G>Ev)throw new Error("MeshBVH: Cannot store relative child node offset greater than 32 bits.");y[I+6]=G;let it=b-$;Ec(t,O,it,Jr,Rc),E(O,it,C+1)}}function Vp(r,t){let e=r.getRootRanges(t.range),i=e[0],n=e[e.length-1],s={offset:i.offset,count:n.offset+n.count-i.offset},o=new Float32Array(6*s.count);o.offset=s.offset,r.computePrimitiveBounds(s.offset,s.count,o),r._roots=e.map(a=>Av(r,o,a.offset,a.count,t,s))}var Ss=class{constructor(t){this._getNewPrimitive=t,this._primitives=[]}getPrimitive(){let t=this._primitives;return t.length===0?this._getNewPrimitive():t.pop()}releasePrimitive(t){this._primitives.push(t)}};var qu=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let t=[],e=null;this.setBuffer=i=>{e&&t.push(e),e=i,this.float32Array=new Float32Array(i),this.uint16Array=new Uint16Array(i),this.uint32Array=new Uint32Array(i)},this.clearBuffer=()=>{e=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,t.length!==0&&this.setBuffer(t.pop())}}},jt=new qu;var Ts,jr,Kr=[],Cc=new Ss(()=>new de);function Hp(r,t,e,i,n,s){Ts=Cc.getPrimitive(),jr=Cc.getPrimitive(),Kr.push(Ts,jr),jt.setBuffer(r._roots[t]);let o=Xu(0,r.geometry,e,i,n,s);jt.clearBuffer(),Cc.releasePrimitive(Ts),Cc.releasePrimitive(jr),Kr.pop(),Kr.pop();let a=Kr.length;return a>0&&(jr=Kr[a-1],Ts=Kr[a-2]),o}function Xu(r,t,e,i,n=null,s=0,o=0){let{float32Array:a,uint16Array:l,uint32Array:c}=jt,h=r*2;if(ne(h,l)){let f=ue(r,c),d=xe(h,l);return be(r,a,Ts),i(f,d,!1,o,s+r/8,Ts)}else{let b=function(P){let{uint16Array:I,uint32Array:D}=jt,U=P*2;for(;!ne(U,I);)P=le(P),U=P*2;return ue(P,D)},C=function(P){let{uint16Array:I,uint32Array:D}=jt,U=P*2;for(;!ne(U,I);)P=ce(P,D),U=P*2;return ue(P,D)+xe(U,I)},f=le(r),d=ce(r,c),g=f,v=d,m,p,y,_;if(n&&(y=Ts,_=jr,be(g,a,y),be(v,a,_),m=n(y),p=n(_),p<m)){g=d,v=f;let P=m;m=p,p=P,y=_}y||(y=Ts,be(g,a,y));let x=ne(g*2,l),M=e(y,x,m,o+1,s+g/8),S;if(M===2){let P=b(g),D=C(g)-P;S=i(P,D,!0,o+1,s+g/8,y)}else S=M&&Xu(g,t,e,i,n,s,o+1);if(S)return!0;_=jr,be(v,a,_);let w=ne(v*2,l),E=e(_,w,p,o+1,s+v/8),T;if(E===2){let P=b(v),D=C(v)-P;T=i(P,D,!0,o+1,s+v/8,_)}else T=E&&Xu(v,t,e,i,n,s,o+1);return!!T}}var ra=new jt.constructor,Pc=new jt.constructor,Es=new Ss(()=>new de),Qr=new de,to=new de,Zu=new de,$u=new de,Ju=!1;function Gp(r,t,e,i){if(Ju)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");Ju=!0;let n=r._roots,s=t._roots,o,a=0,l=0,c=new Ut().copy(e).invert();for(let h=0,u=n.length;h<u;h++){ra.setBuffer(n[h]),l=0;let f=Es.getPrimitive();be(0,ra.float32Array,f),f.applyMatrix4(c);for(let d=0,g=s.length;d<g&&(Pc.setBuffer(s[d]),o=hn(0,0,e,c,i,a,l,0,0,f),Pc.clearBuffer(),l+=s[d].byteLength/32,!o);d++);if(Es.releasePrimitive(f),ra.clearBuffer(),a+=n[h].byteLength/32,o)break}return Ju=!1,o}function hn(r,t,e,i,n,s=0,o=0,a=0,l=0,c=null,h=!1){let u,f;h?(u=Pc,f=ra):(u=ra,f=Pc);let d=u.float32Array,g=u.uint32Array,v=u.uint16Array,m=f.float32Array,p=f.uint32Array,y=f.uint16Array,_=r*2,x=t*2,M=ne(_,v),S=ne(x,y),w=!1;if(S&&M)h?w=n(ue(t,p),xe(t*2,y),ue(r,g),xe(r*2,v),l,o+t/8,a,s+r/8):w=n(ue(r,g),xe(r*2,v),ue(t,p),xe(t*2,y),a,s+r/8,l,o+t/8);else if(S){let E=Es.getPrimitive();be(t,m,E),E.applyMatrix4(e);let T=le(r),b=ce(r,g);be(T,d,Qr),be(b,d,to);let C=E.intersectsBox(Qr),P=E.intersectsBox(to);w=C&&hn(t,T,i,e,n,o,s,l,a+1,E,!h)||P&&hn(t,b,i,e,n,o,s,l,a+1,E,!h),Es.releasePrimitive(E)}else{let E=le(t),T=ce(t,p);be(E,m,Zu),be(T,m,$u);let b=c.intersectsBox(Zu),C=c.intersectsBox($u);if(b&&C)w=hn(r,E,e,i,n,s,o,a,l+1,c,h)||hn(r,T,e,i,n,s,o,a,l+1,c,h);else if(b)if(M)w=hn(r,E,e,i,n,s,o,a,l+1,c,h);else{let P=Es.getPrimitive();P.copy(Zu).applyMatrix4(e);let I=le(r),D=ce(r,g);be(I,d,Qr),be(D,d,to);let U=P.intersectsBox(Qr),O=P.intersectsBox(to);w=U&&hn(E,I,i,e,n,o,s,l,a+1,P,!h)||O&&hn(E,D,i,e,n,o,s,l,a+1,P,!h),Es.releasePrimitive(P)}else if(C)if(M)w=hn(r,T,e,i,n,s,o,a,l+1,c,h);else{let P=Es.getPrimitive();P.copy($u).applyMatrix4(e);let I=le(r),D=ce(r,g);be(I,d,Qr),be(D,d,to);let U=P.intersectsBox(Qr),O=P.intersectsBox(to);w=U&&hn(T,I,i,e,n,o,s,l,a+1,P,!h)||O&&hn(T,D,i,e,n,o,s,l,a+1,P,!h),Es.releasePrimitive(P)}}return w}var Ic=new class{constructor(){let r=null,t=null,e=null,i=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(s,o)=>{if(i)throw new Error("BVHTraversalHelper: cannot call setBVH during an active traversal.");this.root=o,this.buffer=r=s._roots[o],this.uint16Array=e=new Uint16Array(r),this.uint32Array=t=new Uint32Array(r)},this.reset=()=>{this.root=null,this.buffer=r=null,this.uint16Array=e=null,this.uint32Array=t=null},this.getRangeStart=s=>{let o=s*2;for(;!ne(o,e);)s=le(s),o=s*2;return ue(s,t)},this.getRangeEnd=s=>{let o=s*2;for(;!ne(o,e);)s=ce(s,t),o=s*2;return ue(s,t)+xe(o,e)};let n=(s,o,a)=>{let l=o*2,c=ne(l,e);if(!s(a,c,o)&&!c){let u=le(o),f=ce(o,t);n(s,u,a+1),n(s,f,a+1)}};this.traverseBuffer=s=>{if(i)throw new Error("BVHTraversalHelper: cannot start a traversal during an active traversal.");i=!0;try{n(s,0,0)}finally{i=!1}},this.traverse=s=>{this.traverseBuffer((o,a,l)=>{if(a){let c=l*2,h=t[l+6],u=e[c+14];return s(o,a,new Float32Array(r,l*4,6),h,u)}else{let c=Zr(l,t);return s(o,a,new Float32Array(r,l*4,6),c)}})}}};var Wp=new de,eo=new Float32Array(6),Lc=class{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(t){t={...Sc,...t},"maxLeafSize"in t&&(console.warn('BVH: "maxLeafSize" option has been deprecated. Use "targetLeafSize", instead.'),t={...t,targetLeafSize:t.maxLeafSize}),Vp(this,t)}getRootRanges(){throw new Error("BVH: getRootRanges() not implemented")}writePrimitiveBounds(){throw new Error("BVH: writePrimitiveBounds() not implemented")}writePrimitiveRangeBounds(t,e,i,n){let s=1/0,o=1/0,a=1/0,l=-1/0,c=-1/0,h=-1/0;for(let u=t,f=t+e;u<f;u++){this.writePrimitiveBounds(u,eo,0);let[d,g,v,m,p,y]=eo;d<s&&(s=d),m>l&&(l=m),g<o&&(o=g),p>c&&(c=p),v<a&&(a=v),y>h&&(h=y)}return i[n+0]=s,i[n+1]=o,i[n+2]=a,i[n+3]=l,i[n+4]=c,i[n+5]=h,i}computePrimitiveBounds(t,e,i){let n=i.offset||0;for(let s=t,o=t+e;s<o;s++){this.writePrimitiveBounds(s,eo,0);let[a,l,c,h,u,f]=eo,d=(a+h)/2,g=(l+u)/2,v=(c+f)/2,m=(h-a)/2,p=(u-l)/2,y=(f-c)/2,_=(s-n)*6;i[_+0]=d,i[_+1]=m+(Math.abs(d)+m)*Yr,i[_+2]=g,i[_+3]=p+(Math.abs(g)+p)*Yr,i[_+4]=v,i[_+5]=y+(Math.abs(v)+y)*Yr}return i}shiftPrimitiveOffsets(t){let e=this._indirectBuffer;if(e)for(let i=0,n=e.length;i<n;i++)e[i]+=t;else{let i=this._roots;for(let n=0;n<i.length;n++){let s=i[n],o=new Uint32Array(s),a=new Uint16Array(s),l=s.byteLength/32;for(let c=0;c<l;c++){let h=8*c,u=2*h;ne(u,a)&&(o[h+6]+=t)}}}}traverse(t,e=0){Ic.setBVH(this,e),Ic.traverse(t),Ic.reset()}refit(){let t=this._roots;for(let e=0,i=t.length;e<i;e++){let n=t[e],s=new Uint32Array(n),o=new Uint16Array(n),a=new Float32Array(n),l=n.byteLength/32;for(let c=l-1;c>=0;c--){let h=c*8,u=h*2;if(ne(u,o)){let d=ue(h,s),g=xe(u,o);this.writePrimitiveRangeBounds(d,g,eo,0),a.set(eo,h)}else{let d=le(h),g=ce(h,s);for(let v=0;v<3;v++){let m=a[d+v],p=a[d+v+3],y=a[g+v],_=a[g+v+3];a[h+v]=m<y?m:y,a[h+v+3]=p>_?p:_}}}}}getBoundingBox(t){return t.makeEmpty(),this._roots.forEach(i=>{be(0,new Float32Array(i),Wp),t.union(Wp)}),t}shapecast(t){let{boundsTraverseOrder:e,intersectsBounds:i,intersectsRange:n,intersectsPrimitive:s,scratchPrimitive:o,iterate:a}=t;if(n&&s){let u=n;n=(f,d,g,v,m)=>u(f,d,g,v,m)?!0:a(f,d,this,s,g,v,o)}else n||(s?n=(u,f,d,g)=>a(u,f,this,s,d,g,o):n=(u,f,d)=>d);let l=!1,c=0,h=this._roots;for(let u=0,f=h.length;u<f;u++){let d=h[u];if(l=Hp(this,u,i,n,e,c),l)break;c+=d.byteLength/32}return l}bvhcast(t,e,i){let{intersectsRanges:n}=i;return Gp(this,t,e,n)}};function qp(){return typeof SharedArrayBuffer<"u"}function Ku(r){return r.index?r.index.count:r.attributes.position.count}function As(r){return Ku(r)/3}function Cv(r,t=ArrayBuffer){return r>65535?new Uint32Array(new t(4*r)):new Uint16Array(new t(2*r))}function Xp(r,t){if(!r.index){let e=r.attributes.position.count,i=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,n=Cv(e,i);r.setIndex(new Et(n,1));for(let s=0;s<e;s++)n[s]=s}}function Pv(r,t,e){let i=Ku(r)/e,n=t||r.drawRange,s=n.start/e,o=(n.start+n.count)/e,a=Math.max(0,s),l=Math.min(i,o)-a;return{offset:Math.floor(a),count:Math.floor(l)}}function Iv(r,t){return r.groups.map(e=>({offset:e.start/t,count:e.count/t}))}function ju(r,t,e){let i=Pv(r,t,e),n=Iv(r,e);if(!n.length)return[i];let s=[],o=i.offset,a=i.offset+i.count,l=Ku(r)/e,c=[];for(let f of n){let{offset:d,count:g}=f,v=d,m=isFinite(g)?g:l-d,p=d+m;v<a&&p>o&&(c.push({pos:Math.max(o,v),isStart:!0}),c.push({pos:Math.min(a,p),isStart:!1}))}c.sort((f,d)=>f.pos!==d.pos?f.pos-d.pos:f.type==="end"?-1:1);let h=0,u=null;for(let f of c){let d=f.pos;h!==0&&d!==u&&s.push({offset:u,count:d-u}),h+=f.isStart?1:-1,u=d}return s}function Lv(r,t){let e=r[r.length-1],i=e.offset+e.count>2**16,n=r.reduce((c,h)=>c+h.count,0),s=i?4:2,o=t?new SharedArrayBuffer(n*s):new ArrayBuffer(n*s),a=i?new Uint32Array(o):new Uint16Array(o),l=0;for(let c=0;c<r.length;c++){let{offset:h,count:u}=r[c];for(let f=0;f<u;f++)a[l+f]=h+f;l+=u}return a}var Dc=class extends Lc{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(t){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(t){}constructor(t,e={}){if(t.isBufferGeometry){if(t.index&&t.index.isInterleavedBufferAttribute)throw new Error("BVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("BVH: Only BufferGeometries are supported.");if(e.useSharedArrayBuffer&&!qp())throw new Error("BVH: SharedArrayBuffer is not available.");super(),this.geometry=t,this.resolvePrimitiveIndex=e.indirect?i=>this._indirectBuffer[i]:i=>i,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,e={...Sc,...e},e[na]||this.init(e)}init(t){let{geometry:e,primitiveStride:i}=this;if(t.indirect){let n=ju(e,t.range,i),s=Lv(n,t.useSharedArrayBuffer);this._indirectBuffer=s}else Xp(e,t);super.init(t),!e.boundingBox&&t.setBoundingBox&&(e.boundingBox=this.getBoundingBox(new de))}getRootRanges(t){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:ju(this.geometry,t,this.primitiveStride)}raycastObject3D(){throw new Error("BVH: raycastObject3D() not implemented")}};var Hi=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(t,e){let i=1/0,n=-1/0;for(let s=0,o=t.length;s<o;s++){let l=t[s][e];i=l<i?l:i,n=l>n?l:n}this.min=i,this.max=n}setFromPoints(t,e){let i=1/0,n=-1/0;for(let s=0,o=e.length;s<o;s++){let a=e[s],l=t.dot(a);i=l<i?l:i,n=l>n?l:n}this.min=i,this.max=n}isSeparated(t){return this.min>t.max||t.min>this.max}};Hi.prototype.setFromBox=(function(){let r=new z;return function(e,i){let n=i.min,s=i.max,o=1/0,a=-1/0;for(let l=0;l<=1;l++)for(let c=0;c<=1;c++)for(let h=0;h<=1;h++){r.x=n.x*l+s.x*(1-l),r.y=n.y*c+s.y*(1-c),r.z=n.z*h+s.z*(1-h);let u=e.dot(r);o=Math.min(u,o),a=Math.max(u,a)}this.min=o,this.max=a}})();var Dv=(function(){let r=new z,t=new z,e=new z;return function(n,s,o){let a=n.start,l=r,c=s.start,h=t;e.subVectors(a,c),r.subVectors(n.end,n.start),t.subVectors(s.end,s.start);let u=e.dot(h),f=h.dot(l),d=h.dot(h),g=e.dot(l),m=l.dot(l)*d-f*f,p,y;m!==0?p=(u*f-g*d)/m:p=0,y=(u+p*f)/d,o.x=p,o.y=y}})(),oa=(function(){let r=new Ct,t=new z,e=new z;return function(n,s,o,a){Dv(n,s,r);let l=r.x,c=r.y;if(l>=0&&l<=1&&c>=0&&c<=1){n.at(l,o),s.at(c,a);return}else if(l>=0&&l<=1){c<0?s.at(0,a):s.at(1,a),n.closestPointToPoint(a,!0,o);return}else if(c>=0&&c<=1){l<0?n.at(0,o):n.at(1,o),s.closestPointToPoint(o,!0,a);return}else{let h;l<0?h=n.start:h=n.end;let u;c<0?u=s.start:u=s.end;let f=t,d=e;if(n.closestPointToPoint(u,!0,t),s.closestPointToPoint(h,!0,e),f.distanceToSquared(u)<=d.distanceToSquared(h)){o.copy(f),a.copy(u);return}else{o.copy(h),a.copy(d);return}}}})(),Yp=(function(){let r=new z,t=new z,e=new Ti,i=new ii;return function(s,o){let{radius:a,center:l}=s,{a:c,b:h,c:u}=o;if(i.start=c,i.end=h,i.closestPointToPoint(l,!0,r).distanceTo(l)<=a||(i.start=c,i.end=u,i.closestPointToPoint(l,!0,r).distanceTo(l)<=a)||(i.start=h,i.end=u,i.closestPointToPoint(l,!0,r).distanceTo(l)<=a))return!0;let v=o.getPlane(e);if(Math.abs(v.distanceToPoint(l))<=a){let p=v.projectPoint(l,t);if(o.containsPoint(p))return!0}return!1}})();var zv=["x","y","z"],Yn=1e-15,Zp=Yn*Yn;function Ji(r){return Math.abs(r)<Yn}var si=class extends je{constructor(...t){super(...t),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new z),this.satBounds=new Array(4).fill().map(()=>new Hi),this.points=[this.a,this.b,this.c],this.plane=new Ti,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new ii,this.needsUpdate=!0}intersectsSphere(t){return Yp(t,this)}update(){let t=this.a,e=this.b,i=this.c,n=this.points,s=this.satAxes,o=this.satBounds,a=s[0],l=o[0];this.getNormal(a),l.setFromPoints(a,n);let c=s[1],h=o[1];c.subVectors(t,e),h.setFromPoints(c,n);let u=s[2],f=o[2];u.subVectors(e,i),f.setFromPoints(u,n);let d=s[3],g=o[3];d.subVectors(i,t),g.setFromPoints(d,n);let v=c.length(),m=u.length(),p=d.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,v<Yn?m<Yn||p<Yn?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(i)):m<Yn?p<Yn?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(t)):p<Yn&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(i),this.degenerateSegment.end.copy(e)),this.plane.setFromNormalAndCoplanarPoint(a,t),this.needsUpdate=!1}};si.prototype.closestPointToSegment=(function(){let r=new z,t=new z,e=new ii;return function(n,s=null,o=null){this.needsUpdate&&this.update();let{start:a,end:l}=n,c=this.points,h,u=1/0,f=this.plane.distanceToPoint(a),d=this.plane.distanceToPoint(l);if(f*d<0&&this.plane.intersectLine(n,r)!==null&&this.containsPoint(r))return s&&s.copy(r),o&&o.copy(r),0;for(let g=0;g<3;g++){let v=(g+1)%3;e.start.copy(c[g]),e.end.copy(c[v]),oa(e,n,r,t),h=r.distanceToSquared(t),h<u&&(u=h,s&&s.copy(r),o&&o.copy(t))}return this.closestPointToPoint(a,r),h=a.distanceToSquared(r),h<u&&(u=h,s&&s.copy(r),o&&o.copy(a)),this.closestPointToPoint(l,r),h=l.distanceToSquared(r),h<u&&(u=h,s&&s.copy(r),o&&o.copy(l)),Math.sqrt(u)}})();si.prototype.intersectsTriangle=(function(){let r=new si,t=new Hi,e=new Hi,i=new z,n=new z,s=new z,o=new z,a=new ii,l=new ii,c=new z,h=new Ct,u=new Ct;function f(_,x,M,S){let w=i;!_.isDegenerateIntoPoint&&!_.isDegenerateIntoSegment?w.copy(_.plane.normal):w.copy(x.plane.normal);let E=_.satBounds,T=_.satAxes;for(let P=1;P<4;P++){let I=E[P],D=T[P];if(t.setFromPoints(D,x.points),I.isSeparated(t)||(o.copy(w).cross(D),t.setFromPoints(o,_.points),e.setFromPoints(o,x.points),t.isSeparated(e)))return!1}let b=x.satBounds,C=x.satAxes;for(let P=1;P<4;P++){let I=b[P],D=C[P];if(t.setFromPoints(D,_.points),I.isSeparated(t)||(o.crossVectors(w,D),t.setFromPoints(o,_.points),e.setFromPoints(o,x.points),t.isSeparated(e)))return!1}return M&&(S||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),M.start.set(0,0,0),M.end.set(0,0,0)),!0}function d(_,x,M,S,w,E,T,b,C,P,I){let D=T/(T-b);P.x=S+(w-S)*D,I.start.subVectors(x,_).multiplyScalar(D).add(_),D=T/(T-C),P.y=S+(E-S)*D,I.end.subVectors(M,_).multiplyScalar(D).add(_)}function g(_,x,M,S,w,E,T,b,C,P,I){if(w>0)d(_.c,_.a,_.b,S,x,M,C,T,b,P,I);else if(E>0)d(_.b,_.a,_.c,M,x,S,b,T,C,P,I);else if(b*C>0||T!=0)d(_.a,_.b,_.c,x,M,S,T,b,C,P,I);else if(b!=0)d(_.b,_.a,_.c,M,x,S,b,T,C,P,I);else if(C!=0)d(_.c,_.a,_.b,S,x,M,C,T,b,P,I);else return!0;return!1}function v(_,x,M,S){let w=x.degenerateSegment,E=_.plane.distanceToPoint(w.start),T=_.plane.distanceToPoint(w.end);return Ji(E)?Ji(T)?f(_,x,M,S):(M&&(M.start.copy(w.start),M.end.copy(w.start)),_.containsPoint(w.start)):Ji(T)?(M&&(M.start.copy(w.end),M.end.copy(w.end)),_.containsPoint(w.end)):_.plane.intersectLine(w,i)!=null?(M&&(M.start.copy(i),M.end.copy(i)),_.containsPoint(i)):!1}function m(_,x,M){let S=x.a;return Ji(_.plane.distanceToPoint(S))&&_.containsPoint(S)?(M&&(M.start.copy(S),M.end.copy(S)),!0):!1}function p(_,x,M){let S=_.degenerateSegment,w=x.a;return S.closestPointToPoint(w,!0,i),w.distanceToSquared(i)<Zp?(M&&(M.start.copy(w),M.end.copy(w)),!0):!1}function y(_,x,M,S){if(_.isDegenerateIntoSegment)if(x.isDegenerateIntoSegment){let w=_.degenerateSegment,E=x.degenerateSegment,T=n,b=s;w.delta(T),E.delta(b);let C=i.subVectors(E.start,w.start),P=T.x*b.y-T.y*b.x;if(Ji(P))return!1;let I=(C.x*b.y-C.y*b.x)/P,D=-(T.x*C.y-T.y*C.x)/P;if(I<0||I>1||D<0||D>1)return!1;let U=w.start.z+T.z*I,O=E.start.z+b.z*D;return Ji(U-O)?(M&&(M.start.copy(w.start).addScaledVector(T,I),M.end.copy(w.start).addScaledVector(T,I)),!0):!1}else return x.isDegenerateIntoPoint?p(_,x,M):v(x,_,M,S);else{if(_.isDegenerateIntoPoint)return x.isDegenerateIntoPoint?x.a.distanceToSquared(_.a)<Zp?(M&&(M.start.copy(_.a),M.end.copy(_.a)),!0):!1:x.isDegenerateIntoSegment?p(x,_,M):m(x,_,M);if(x.isDegenerateIntoPoint)return m(_,x,M);if(x.isDegenerateIntoSegment)return v(_,x,M,S)}}return function(x,M=null,S=!1){this.needsUpdate&&this.update(),x.isExtendedTriangle?x.needsUpdate&&x.update():(r.copy(x),r.update(),x=r);let w=y(this,x,M,S);if(w!==void 0)return w;let E=this.plane,T=x.plane,b=T.distanceToPoint(this.a),C=T.distanceToPoint(this.b),P=T.distanceToPoint(this.c);Ji(b)&&(b=0),Ji(C)&&(C=0),Ji(P)&&(P=0);let I=b*C,D=b*P;if(I>0&&D>0)return!1;let U=E.distanceToPoint(x.a),O=E.distanceToPoint(x.b),$=E.distanceToPoint(x.c);Ji(U)&&(U=0),Ji(O)&&(O=0),Ji($)&&($=0);let G=U*O,it=U*$;if(G>0&&it>0)return!1;n.copy(E.normal),s.copy(T.normal);let ht=n.cross(s),dt=0,Vt=Math.abs(ht.x),re=Math.abs(ht.y);re>Vt&&(Vt=re,dt=1),Math.abs(ht.z)>Vt&&(dt=2);let Kt=zv[dt],Z=this.a[Kt],K=this.b[Kt],mt=this.c[Kt],Lt=x.a[Kt],bt=x.b[Kt],te=x.c[Kt];if(g(this,Z,K,mt,I,D,b,C,P,h,a))return f(this,x,M,S);if(g(x,Lt,bt,te,G,it,U,O,$,u,l))return f(this,x,M,S);if(h.y<h.x){let We=h.y;h.y=h.x,h.x=We,c.copy(a.start),a.start.copy(a.end),a.end.copy(c)}if(u.y<u.x){let We=u.y;u.y=u.x,u.x=We,c.copy(l.start),l.start.copy(l.end),l.end.copy(c)}return h.y<u.x||u.y<h.x?!1:(M&&(u.x>h.x?M.start.copy(l.start):M.start.copy(a.start),u.y<h.y?M.end.copy(l.end):M.end.copy(a.end)),!0)}})();si.prototype.distanceToPoint=(function(){let r=new z;return function(e){return this.closestPointToPoint(e,r),e.distanceTo(r)}})();si.prototype.distanceToTriangle=(function(){let r=new z,t=new z,e=["a","b","c"],i=new ii,n=new ii;return function(o,a=null,l=null){let c=a||l?i:null;if(this.intersectsTriangle(o,c,!0))return(a||l)&&(a&&c.getCenter(a),l&&c.getCenter(l)),0;let h=1/0;for(let u=0;u<3;u++){let f,d=e[u],g=o[d];this.closestPointToPoint(g,r),f=g.distanceToSquared(r),f<h&&(h=f,a&&a.copy(r),l&&l.copy(g));let v=this[d];o.closestPointToPoint(v,r),f=v.distanceToSquared(r),f<h&&(h=f,a&&a.copy(v),l&&l.copy(r))}for(let u=0;u<3;u++){let f=e[u],d=e[(u+1)%3];i.set(this[f],this[d]);for(let g=0;g<3;g++){let v=e[g],m=e[(g+1)%3];n.set(o[v],o[m]),oa(i,n,r,t);let p=r.distanceToSquared(t);p<h&&(h=p,a&&a.copy(r),l&&l.copy(t))}}return Math.sqrt(h)}})();var Be=class{constructor(t,e,i){this.isOrientedBox=!0,this.min=new z,this.max=new z,this.matrix=new Ut,this.invMatrix=new Ut,this.points=new Array(8).fill().map(()=>new z),this.satAxes=new Array(3).fill().map(()=>new z),this.satBounds=new Array(3).fill().map(()=>new Hi),this.alignedSatBounds=new Array(3).fill().map(()=>new Hi),this.needsUpdate=!1,t&&this.min.copy(t),e&&this.max.copy(e),i&&this.matrix.copy(i)}set(t,e,i){this.min.copy(t),this.max.copy(e),this.matrix.copy(i),this.needsUpdate=!0}copy(t){this.min.copy(t.min),this.max.copy(t.max),this.matrix.copy(t.matrix),this.needsUpdate=!0}};Be.prototype.update=(function(){return function(){let t=this.matrix,e=this.min,i=this.max,n=this.points;for(let c=0;c<=1;c++)for(let h=0;h<=1;h++)for(let u=0;u<=1;u++){let f=1*c|2*h|4*u,d=n[f];d.x=c?i.x:e.x,d.y=h?i.y:e.y,d.z=u?i.z:e.z,d.applyMatrix4(t)}let s=this.satBounds,o=this.satAxes,a=n[0];for(let c=0;c<3;c++){let h=o[c],u=s[c],f=1<<c,d=n[f];h.subVectors(a,d),u.setFromPoints(h,n)}let l=this.alignedSatBounds;l[0].setFromPointsField(n,"x"),l[1].setFromPointsField(n,"y"),l[2].setFromPointsField(n,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();Be.prototype.intersectsBox=(function(){let r=new Hi;return function(e){this.needsUpdate&&this.update();let i=e.min,n=e.max,s=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(r.min=i.x,r.max=n.x,a[0].isSeparated(r)||(r.min=i.y,r.max=n.y,a[1].isSeparated(r))||(r.min=i.z,r.max=n.z,a[2].isSeparated(r)))return!1;for(let l=0;l<3;l++){let c=o[l],h=s[l];if(r.setFromBox(c,e),h.isSeparated(r))return!1}return!0}})();Be.prototype.intersectsTriangle=(function(){let r=new si,t=new Array(3),e=new Hi,i=new Hi,n=new z;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(r.copy(o),r.update(),o=r);let a=this.satBounds,l=this.satAxes;t[0]=o.a,t[1]=o.b,t[2]=o.c;for(let f=0;f<3;f++){let d=a[f],g=l[f];if(e.setFromPoints(g,t),d.isSeparated(e))return!1}let c=o.satBounds,h=o.satAxes,u=this.points;for(let f=0;f<3;f++){let d=c[f],g=h[f];if(e.setFromPoints(g,u),d.isSeparated(e))return!1}for(let f=0;f<3;f++){let d=l[f];for(let g=0;g<4;g++){let v=h[g];if(n.crossVectors(d,v),e.setFromPoints(n,t),i.setFromPoints(n,u),e.isSeparated(i))return!1}}return!0}})();Be.prototype.closestPointToPoint=(function(){return function(t,e){return this.needsUpdate&&this.update(),e.copy(t).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),e}})();Be.prototype.distanceToPoint=(function(){let r=new z;return function(e){return this.closestPointToPoint(e,r),e.distanceTo(r)}})();Be.prototype.distanceToBox=(function(){let r=["x","y","z"],t=new Array(12).fill().map(()=>new ii),e=new Array(12).fill().map(()=>new ii),i=new z,n=new z;return function(o,a=0,l=null,c=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(l||c)&&(o.getCenter(n),this.closestPointToPoint(n,i),o.closestPointToPoint(i,n),l&&l.copy(i),c&&c.copy(n)),0;let h=a*a,u=o.min,f=o.max,d=this.points,g=1/0;for(let m=0;m<8;m++){let p=d[m];n.copy(p).clamp(u,f);let y=p.distanceToSquared(n);if(y<g&&(g=y,l&&l.copy(p),c&&c.copy(n),y<h))return Math.sqrt(y)}let v=0;for(let m=0;m<3;m++)for(let p=0;p<=1;p++)for(let y=0;y<=1;y++){let _=(m+1)%3,x=(m+2)%3,M=p<<_|y<<x,S=1<<m|p<<_|y<<x,w=d[M],E=d[S];t[v].set(w,E);let b=r[m],C=r[_],P=r[x],I=e[v],D=I.start,U=I.end;D[b]=u[b],D[C]=p?u[C]:f[C],D[P]=y?u[P]:f[P],U[b]=f[b],U[C]=p?u[C]:f[C],U[P]=y?u[P]:f[P],v++}for(let m=0;m<=1;m++)for(let p=0;p<=1;p++)for(let y=0;y<=1;y++){n.x=m?f.x:u.x,n.y=p?f.y:u.y,n.z=y?f.z:u.z,this.closestPointToPoint(n,i);let _=n.distanceToSquared(i);if(_<g&&(g=_,l&&l.copy(i),c&&c.copy(n),_<h))return Math.sqrt(_)}for(let m=0;m<12;m++){let p=t[m];for(let y=0;y<12;y++){let _=e[y];oa(p,_,i,n);let x=i.distanceToSquared(n);if(x<g&&(g=x,l&&l.copy(i),c&&c.copy(n),x<h))return Math.sqrt(x)}}return Math.sqrt(g)}})();var Qu=class extends Ss{constructor(){super(()=>new si)}},Mi=new Qu;var aa=new z,tf=new z;function $p(r,t,e={},i=0,n=1/0){let s=i*i,o=n*n,a=1/0,l=null;if(r.shapecast({boundsTraverseOrder:h=>(aa.copy(t).clamp(h.min,h.max),aa.distanceToSquared(t)),intersectsBounds:(h,u,f)=>f<a&&f<o,intersectsTriangle:(h,u)=>{h.closestPointToPoint(t,aa);let f=t.distanceToSquared(aa);return f<a&&(tf.copy(aa),a=f,l=u),f<s}}),a===1/0)return null;let c=Math.sqrt(a);return e.point?e.point.copy(tf):e.point=tf.clone(),e.distance=c,e.faceIndex=l,e}var zc=parseInt("180")>=169,Nv=parseInt("180")<=161,sr=new z,rr=new z,or=new z,Nc=new Ct,Uc=new Ct,Fc=new Ct,Jp=new z,Kp=new z,jp=new z,la=new z;function Uv(r,t,e,i,n,s,o,a){let l;if(s===ni?l=r.intersectTriangle(i,e,t,!0,n):l=r.intersectTriangle(t,e,i,s!==He,n),l===null)return null;let c=r.origin.distanceTo(n);return c<o||c>a?null:{distance:c,point:n.clone()}}function Qp(r,t,e,i,n,s,o,a,l,c,h){sr.fromBufferAttribute(t,s),rr.fromBufferAttribute(t,o),or.fromBufferAttribute(t,a);let u=Uv(r,sr,rr,or,la,l,c,h);if(u){if(i){Nc.fromBufferAttribute(i,s),Uc.fromBufferAttribute(i,o),Fc.fromBufferAttribute(i,a),u.uv=new Ct;let d=je.getInterpolation(la,sr,rr,or,Nc,Uc,Fc,u.uv);zc||(u.uv=d)}if(n){Nc.fromBufferAttribute(n,s),Uc.fromBufferAttribute(n,o),Fc.fromBufferAttribute(n,a),u.uv1=new Ct;let d=je.getInterpolation(la,sr,rr,or,Nc,Uc,Fc,u.uv1);zc||(u.uv1=d),Nv&&(u.uv2=u.uv1)}if(e){Jp.fromBufferAttribute(e,s),Kp.fromBufferAttribute(e,o),jp.fromBufferAttribute(e,a),u.normal=new z;let d=je.getInterpolation(la,sr,rr,or,Jp,Kp,jp,u.normal);u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1),zc||(u.normal=d)}let f={a:s,b:o,c:a,normal:new z,materialIndex:0};if(je.getNormal(sr,rr,or,f.normal),u.face=f,u.faceIndex=s,zc){let d=new z;je.getBarycoord(la,sr,rr,or,d),u.barycoord=d}}return u}function t0(r){return r&&r.isMaterial?r.side:r}function io(r,t,e,i,n,s,o){let a=i*3,l=a+0,c=a+1,h=a+2,{index:u,groups:f}=r;r.index&&(l=u.getX(l),c=u.getX(c),h=u.getX(h));let{position:d,normal:g,uv:v,uv1:m}=r.attributes;if(Array.isArray(t)){let p=i*3;for(let y=0,_=f.length;y<_;y++){let{start:x,count:M,materialIndex:S}=f[y];if(p>=x&&p<x+M){let w=t0(t[S]),E=Qp(e,d,g,v,m,l,c,h,w,s,o);if(E)if(E.faceIndex=i,E.face.materialIndex=S,n)n.push(E);else return E}}}else{let p=t0(t),y=Qp(e,d,g,v,m,l,c,h,p,s,o);if(y)if(y.faceIndex=i,y.face.materialIndex=0,n)n.push(y);else return y}return null}function we(r,t,e,i){let n=r.a,s=r.b,o=r.c,a=t,l=t+1,c=t+2;e&&(a=e.getX(a),l=e.getX(l),c=e.getX(c)),n.x=i.getX(a),n.y=i.getY(a),n.z=i.getZ(a),s.x=i.getX(l),s.y=i.getY(l),s.z=i.getZ(l),o.x=i.getX(c),o.y=i.getY(c),o.z=i.getZ(c)}function e0(r,t,e,i,n,s,o,a){let{geometry:l,_indirectBuffer:c}=r;for(let h=i,u=i+n;h<u;h++)io(l,t,e,h,s,o,a)}function i0(r,t,e,i,n,s,o){let{geometry:a,_indirectBuffer:l}=r,c=1/0,h=null;for(let u=i,f=i+n;u<f;u++){let d;d=io(a,t,e,u,null,s,o),d&&d.distance<c&&(h=d,c=d.distance)}return h}function n0(r,t,e,i,n,s,o){let{geometry:a}=e,{index:l}=a,c=a.attributes.position;for(let h=r,u=t+r;h<u;h++){let f;if(f=h,we(o,f*3,l,c),o.needsUpdate=!0,i(o,f,n,s))return!0}return!1}function s0(r,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=r.geometry,i=e.index?e.index.array:null,n=e.attributes.position,s,o,a,l,c=0,h=r._roots;for(let f=0,d=h.length;f<d;f++)s=h[f],o=new Uint32Array(s),a=new Uint16Array(s),l=new Float32Array(s),u(0,c),c+=s.byteLength;function u(f,d,g=!1){let v=f*2;if(ne(v,a)){let m=ue(f,o),p=xe(v,a),y=1/0,_=1/0,x=1/0,M=-1/0,S=-1/0,w=-1/0;for(let E=3*m,T=3*(m+p);E<T;E++){let b=i[E],C=n.getX(b),P=n.getY(b),I=n.getZ(b);C<y&&(y=C),C>M&&(M=C),P<_&&(_=P),P>S&&(S=P),I<x&&(x=I),I>w&&(w=I)}return l[f+0]!==y||l[f+1]!==_||l[f+2]!==x||l[f+3]!==M||l[f+4]!==S||l[f+5]!==w?(l[f+0]=y,l[f+1]=_,l[f+2]=x,l[f+3]=M,l[f+4]=S,l[f+5]=w,!0):!1}else{let m=le(f),p=ce(f,o),y=g,_=!1,x=!1;if(t){if(!y){let b=m/8+d/32,C=p/8+d/32;_=t.has(b),x=t.has(C),y=!_&&!x}}else _=!0,x=!0;let M=y||_,S=y||x,w=!1;M&&(w=u(m,d,y));let E=!1;S&&(E=u(p,d,y));let T=w||E;if(T)for(let b=0;b<3;b++){let C=m+b,P=p+b,I=l[C],D=l[C+3],U=l[P],O=l[P+3];l[f+b]=I<U?I:U,l[f+b+3]=D>O?D:O}return T}}}function pi(r,t,e,i,n){let s,o,a,l,c,h,u=1/e.direction.x,f=1/e.direction.y,d=1/e.direction.z,g=e.origin.x,v=e.origin.y,m=e.origin.z,p=t[r],y=t[r+3],_=t[r+1],x=t[r+3+1],M=t[r+2],S=t[r+3+2];return u>=0?(s=(p-g)*u,o=(y-g)*u):(s=(y-g)*u,o=(p-g)*u),f>=0?(a=(_-v)*f,l=(x-v)*f):(a=(x-v)*f,l=(_-v)*f),s>l||a>o||((a>s||isNaN(s))&&(s=a),(l<o||isNaN(o))&&(o=l),d>=0?(c=(M-m)*d,h=(S-m)*d):(c=(S-m)*d,h=(M-m)*d),s>h||c>o)?!1:((c>s||s!==s)&&(s=c),(h<o||o!==o)&&(o=h),s<=n&&o>=i)}function r0(r,t,e,i,n,s,o,a){let{geometry:l,_indirectBuffer:c}=r;for(let h=i,u=i+n;h<u;h++){let f=c?c[h]:h;io(l,t,e,f,s,o,a)}}function o0(r,t,e,i,n,s,o){let{geometry:a,_indirectBuffer:l}=r,c=1/0,h=null;for(let u=i,f=i+n;u<f;u++){let d;d=io(a,t,e,l?l[u]:u,null,s,o),d&&d.distance<c&&(h=d,c=d.distance)}return h}function a0(r,t,e,i,n,s,o){let{geometry:a}=e,{index:l}=a,c=a.attributes.position;for(let h=r,u=t+r;h<u;h++){let f;if(f=e.resolveTriangleIndex(h),we(o,f*3,l,c),o.needsUpdate=!0,i(o,f,n,s))return!0}return!1}function l0(r,t,e,i,n,s,o){jt.setBuffer(r._roots[t]),pi(0,jt.float32Array,i,s,o)&&ef(0,r,e,i,n,s,o),jt.clearBuffer()}function ef(r,t,e,i,n,s,o){let{float32Array:a,uint16Array:l,uint32Array:c}=jt,h=r*2;if(ne(h,l)){let f=ue(r,c),d=xe(h,l);e0(t,e,i,f,d,n,s,o)}else{let f=le(r);pi(f,a,i,s,o)&&ef(f,t,e,i,n,s,o);let d=ce(r,c);pi(d,a,i,s,o)&&ef(d,t,e,i,n,s,o)}}var Fv=["x","y","z"];function c0(r,t,e,i,n,s){jt.setBuffer(r._roots[t]);let o=null;return pi(0,jt.float32Array,i,n,s)&&(o=nf(0,r,e,i,n,s)),jt.clearBuffer(),o}function nf(r,t,e,i,n,s){let{float32Array:o,uint16Array:a,uint32Array:l}=jt,c=r*2;if(ne(c,a)){let u=ue(r,l),f=xe(c,a);return i0(t,e,i,u,f,n,s)}else{let u=Zr(r,l),f=Fv[u],g=i.direction[f]>=0,v,m;g?(v=le(r),m=ce(r,l)):(v=ce(r,l),m=le(r));let y=pi(v,o,i,n,s)?nf(v,t,e,i,n,s):null;if(y){let M=y.point[f];if(g?M<=o[m+u]:M>=o[m+u+3])return y}let x=pi(m,o,i,n,s)?nf(m,t,e,i,n,s):null;return y&&x?y.distance<=x.distance?y:x:y||x||null}}var kc=new de,no=new si,so=new si,ca=new Ut,h0=new Be,Bc=new Be;function u0(r,t,e,i){jt.setBuffer(r._roots[t]);let n=sf(0,r,e,i);return jt.clearBuffer(),n}function sf(r,t,e,i,n=null){let{float32Array:s,uint16Array:o,uint32Array:a}=jt,l=r*2;if(n===null&&(e.boundingBox||e.computeBoundingBox(),h0.set(e.boundingBox.min,e.boundingBox.max,i),n=h0),ne(l,o)){let h=t.geometry,u=h.index,f=h.attributes.position,d=e.index,g=e.attributes.position,v=ue(r,a),m=xe(l,o);if(ca.copy(i).invert(),e.boundsTree)return be(r,s,Bc),Bc.matrix.copy(ca),Bc.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:y=>Bc.intersectsBox(y),intersectsTriangle:y=>{y.a.applyMatrix4(i),y.b.applyMatrix4(i),y.c.applyMatrix4(i),y.needsUpdate=!0;for(let _=v*3,x=(m+v)*3;_<x;_+=3)if(we(so,_,u,f),so.needsUpdate=!0,y.intersectsTriangle(so))return!0;return!1}});{let p=As(e);for(let y=v*3,_=(m+v)*3;y<_;y+=3){we(no,y,u,f),no.a.applyMatrix4(ca),no.b.applyMatrix4(ca),no.c.applyMatrix4(ca),no.needsUpdate=!0;for(let x=0,M=p*3;x<M;x+=3)if(we(so,x,d,g),so.needsUpdate=!0,no.intersectsTriangle(so))return!0}}}else{let h=le(r),u=ce(r,a);return be(h,s,kc),!!(n.intersectsBox(kc)&&sf(h,t,e,i,n)||(be(u,s,kc),n.intersectsBox(kc)&&sf(u,t,e,i,n)))}}var Oc=new Ut,rf=new Be,ha=new Be,kv=new z,Bv=new z,Ov=new z,Vv=new z;function f0(r,t,e,i={},n={},s=0,o=1/0){t.boundingBox||t.computeBoundingBox(),rf.set(t.boundingBox.min,t.boundingBox.max,e),rf.needsUpdate=!0;let a=r.geometry,l=a.attributes.position,c=a.index,h=t.attributes.position,u=t.index,f=Mi.getPrimitive(),d=Mi.getPrimitive(),g=kv,v=Bv,m=null,p=null;n&&(m=Ov,p=Vv);let y=1/0,_=null,x=null;return Oc.copy(e).invert(),ha.matrix.copy(Oc),r.shapecast({boundsTraverseOrder:M=>rf.distanceToBox(M),intersectsBounds:(M,S,w)=>w<y&&w<o?(S&&(ha.min.copy(M.min),ha.max.copy(M.max),ha.needsUpdate=!0),!0):!1,intersectsRange:(M,S)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:E=>ha.distanceToBox(E),intersectsBounds:(E,T,b)=>b<y&&b<o,intersectsRange:(E,T)=>{for(let b=E,C=E+T;b<C;b++){we(d,3*b,u,h),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let P=M,I=M+S;P<I;P++){we(f,3*P,c,l),f.needsUpdate=!0;let D=f.distanceToTriangle(d,g,m);if(D<y&&(v.copy(g),p&&p.copy(m),y=D,_=P,x=b),D<s)return!0}}}});{let w=As(t);for(let E=0,T=w;E<T;E++){we(d,3*E,u,h),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let b=M,C=M+S;b<C;b++){we(f,3*b,c,l),f.needsUpdate=!0;let P=f.distanceToTriangle(d,g,m);if(P<y&&(v.copy(g),p&&p.copy(m),y=P,_=b,x=E),P<s)return!0}}}}}),Mi.releasePrimitive(f),Mi.releasePrimitive(d),y===1/0?null:(i.point?i.point.copy(v):i.point=v.clone(),i.distance=y,i.faceIndex=_,n&&(n.point?n.point.copy(p):n.point=p.clone(),n.point.applyMatrix4(Oc),v.applyMatrix4(Oc),n.distance=v.sub(n.point).length(),n.faceIndex=x),i)}function d0(r,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=r.geometry,i=e.index?e.index.array:null,n=e.attributes.position,s,o,a,l,c=0,h=r._roots;for(let f=0,d=h.length;f<d;f++)s=h[f],o=new Uint32Array(s),a=new Uint16Array(s),l=new Float32Array(s),u(0,c),c+=s.byteLength;function u(f,d,g=!1){let v=f*2;if(ne(v,a)){let m=ue(f,o),p=xe(v,a),y=1/0,_=1/0,x=1/0,M=-1/0,S=-1/0,w=-1/0;for(let E=m,T=m+p;E<T;E++){let b=3*r.resolveTriangleIndex(E);for(let C=0;C<3;C++){let P=b+C;P=i?i[P]:P;let I=n.getX(P),D=n.getY(P),U=n.getZ(P);I<y&&(y=I),I>M&&(M=I),D<_&&(_=D),D>S&&(S=D),U<x&&(x=U),U>w&&(w=U)}}return l[f+0]!==y||l[f+1]!==_||l[f+2]!==x||l[f+3]!==M||l[f+4]!==S||l[f+5]!==w?(l[f+0]=y,l[f+1]=_,l[f+2]=x,l[f+3]=M,l[f+4]=S,l[f+5]=w,!0):!1}else{let m=le(f),p=ce(f,o),y=g,_=!1,x=!1;if(t){if(!y){let b=m/8+d/32,C=p/8+d/32;_=t.has(b),x=t.has(C),y=!_&&!x}}else _=!0,x=!0;let M=y||_,S=y||x,w=!1;M&&(w=u(m,d,y));let E=!1;S&&(E=u(p,d,y));let T=w||E;if(T)for(let b=0;b<3;b++){let C=m+b,P=p+b,I=l[C],D=l[C+3],U=l[P],O=l[P+3];l[f+b]=I<U?I:U,l[f+b+3]=D>O?D:O}return T}}}function p0(r,t,e,i,n,s,o){jt.setBuffer(r._roots[t]),pi(0,jt.float32Array,i,s,o)&&of(0,r,e,i,n,s,o),jt.clearBuffer()}function of(r,t,e,i,n,s,o){let{float32Array:a,uint16Array:l,uint32Array:c}=jt,h=r*2;if(ne(h,l)){let f=ue(r,c),d=xe(h,l);r0(t,e,i,f,d,n,s,o)}else{let f=le(r);pi(f,a,i,s,o)&&of(f,t,e,i,n,s,o);let d=ce(r,c);pi(d,a,i,s,o)&&of(d,t,e,i,n,s,o)}}var Hv=["x","y","z"];function m0(r,t,e,i,n,s){jt.setBuffer(r._roots[t]);let o=null;return pi(0,jt.float32Array,i,n,s)&&(o=af(0,r,e,i,n,s)),jt.clearBuffer(),o}function af(r,t,e,i,n,s){let{float32Array:o,uint16Array:a,uint32Array:l}=jt,c=r*2;if(ne(c,a)){let u=ue(r,l),f=xe(c,a);return o0(t,e,i,u,f,n,s)}else{let u=Zr(r,l),f=Hv[u],g=i.direction[f]>=0,v,m;g?(v=le(r),m=ce(r,l)):(v=ce(r,l),m=le(r));let y=pi(v,o,i,n,s)?af(v,t,e,i,n,s):null;if(y){let M=y.point[f];if(g?M<=o[m+u]:M>=o[m+u+3])return y}let x=pi(m,o,i,n,s)?af(m,t,e,i,n,s):null;return y&&x?y.distance<=x.distance?y:x:y||x||null}}var Vc=new de,ro=new si,oo=new si,ua=new Ut,g0=new Be,Hc=new Be;function x0(r,t,e,i){jt.setBuffer(r._roots[t]);let n=lf(0,r,e,i);return jt.clearBuffer(),n}function lf(r,t,e,i,n=null){let{float32Array:s,uint16Array:o,uint32Array:a}=jt,l=r*2;if(n===null&&(e.boundingBox||e.computeBoundingBox(),g0.set(e.boundingBox.min,e.boundingBox.max,i),n=g0),ne(l,o)){let h=t.geometry,u=h.index,f=h.attributes.position,d=e.index,g=e.attributes.position,v=ue(r,a),m=xe(l,o);if(ua.copy(i).invert(),e.boundsTree)return be(r,s,Hc),Hc.matrix.copy(ua),Hc.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:y=>Hc.intersectsBox(y),intersectsTriangle:y=>{y.a.applyMatrix4(i),y.b.applyMatrix4(i),y.c.applyMatrix4(i),y.needsUpdate=!0;for(let _=v,x=m+v;_<x;_++)if(we(oo,3*t.resolveTriangleIndex(_),u,f),oo.needsUpdate=!0,y.intersectsTriangle(oo))return!0;return!1}});{let p=As(e);for(let y=v,_=m+v;y<_;y++){let x=t.resolveTriangleIndex(y);we(ro,3*x,u,f),ro.a.applyMatrix4(ua),ro.b.applyMatrix4(ua),ro.c.applyMatrix4(ua),ro.needsUpdate=!0;for(let M=0,S=p*3;M<S;M+=3)if(we(oo,M,d,g),oo.needsUpdate=!0,ro.intersectsTriangle(oo))return!0}}}else{let h=le(r),u=ce(r,a);return be(h,s,Vc),!!(n.intersectsBox(Vc)&&lf(h,t,e,i,n)||(be(u,s,Vc),n.intersectsBox(Vc)&&lf(u,t,e,i,n)))}}var Gc=new Ut,cf=new Be,fa=new Be,Gv=new z,Wv=new z,qv=new z,Xv=new z;function y0(r,t,e,i={},n={},s=0,o=1/0){t.boundingBox||t.computeBoundingBox(),cf.set(t.boundingBox.min,t.boundingBox.max,e),cf.needsUpdate=!0;let a=r.geometry,l=a.attributes.position,c=a.index,h=t.attributes.position,u=t.index,f=Mi.getPrimitive(),d=Mi.getPrimitive(),g=Gv,v=Wv,m=null,p=null;n&&(m=qv,p=Xv);let y=1/0,_=null,x=null;return Gc.copy(e).invert(),fa.matrix.copy(Gc),r.shapecast({boundsTraverseOrder:M=>cf.distanceToBox(M),intersectsBounds:(M,S,w)=>w<y&&w<o?(S&&(fa.min.copy(M.min),fa.max.copy(M.max),fa.needsUpdate=!0),!0):!1,intersectsRange:(M,S)=>{if(t.boundsTree){let w=t.boundsTree;return w.shapecast({boundsTraverseOrder:E=>fa.distanceToBox(E),intersectsBounds:(E,T,b)=>b<y&&b<o,intersectsRange:(E,T)=>{for(let b=E,C=E+T;b<C;b++){let P=w.resolveTriangleIndex(b);we(d,3*P,u,h),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let I=M,D=M+S;I<D;I++){let U=r.resolveTriangleIndex(I);we(f,3*U,c,l),f.needsUpdate=!0;let O=f.distanceToTriangle(d,g,m);if(O<y&&(v.copy(g),p&&p.copy(m),y=O,_=I,x=b),O<s)return!0}}}})}else{let w=As(t);for(let E=0,T=w;E<T;E++){we(d,3*E,u,h),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let b=M,C=M+S;b<C;b++){let P=r.resolveTriangleIndex(b);we(f,3*P,c,l),f.needsUpdate=!0;let I=f.distanceToTriangle(d,g,m);if(I<y&&(v.copy(g),p&&p.copy(m),y=I,_=b,x=E),I<s)return!0}}}}}),Mi.releasePrimitive(f),Mi.releasePrimitive(d),y===1/0?null:(i.point?i.point.copy(v):i.point=v.clone(),i.distance=y,i.faceIndex=_,n&&(n.point?n.point.copy(p):n.point=p.clone(),n.point.applyMatrix4(Gc),v.applyMatrix4(Gc),n.distance=v.sub(n.point).length(),n.faceIndex=x),i)}function hf(r,t,e){return r===null?null:(r.point.applyMatrix4(t.matrixWorld),r.distance=r.point.distanceTo(e.ray.origin),r.object=t,r)}var Wc=new Be,qc=new Gn,v0=new z,_0=new Ut,M0=new z,uf=["getX","getY","getZ"],Xc=class r extends Dc{static serialize(t,e={}){e={cloneBuffers:!0,...e};let i=t.geometry,n=t._roots,s=t._indirectBuffer,o=i.getIndex(),a={version:1,roots:null,index:null,indirectBuffer:null};return e.cloneBuffers?(a.roots=n.map(l=>l.slice()),a.index=o?o.array.slice():null,a.indirectBuffer=s?s.slice():null):(a.roots=n,a.index=o?o.array:null,a.indirectBuffer=s),a}static deserialize(t,e,i={}){i={setIndex:!0,indirect:!!t.indirectBuffer,...i};let{index:n,roots:s,indirectBuffer:o}=t;t.version||(console.warn("MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data."),l(s));let a=new r(e,{...i,[na]:!0});if(a._roots=s,a._indirectBuffer=o||null,i.setIndex){let c=e.getIndex();if(c===null){let h=new Et(t.index,1,!1);e.setIndex(h)}else c.array!==n&&(c.array.set(n),c.needsUpdate=!0)}return a;function l(c){for(let h=0;h<c.length;h++){let u=c[h],f=new Uint32Array(u),d=new Uint16Array(u);for(let g=0,v=u.byteLength/32;g<v;g++){let m=8*g,p=2*m;ne(p,d)||(f[m+6]=f[m+6]/8-g)}}}}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}constructor(t,e={}){e.maxLeafTris&&(console.warn('MeshBVH: "maxLeafTris" option has been deprecated. Use "targetLeafSize", instead.'),e={...e,targetLeafSize:e.maxLeafTris}),super(t,e)}shiftTriangleOffsets(t){return super.shiftPrimitiveOffsets(t)}writePrimitiveBounds(t,e,i){let n=this.geometry,s=this._indirectBuffer,o=n.attributes.position,a=n.index?n.index.array:null,c=(s?s[t]:t)*3,h=c+0,u=c+1,f=c+2;a&&(h=a[h],u=a[u],f=a[f]);for(let d=0;d<3;d++){let g=o[uf[d]](h),v=o[uf[d]](u),m=o[uf[d]](f),p=g;v<p&&(p=v),m<p&&(p=m);let y=g;v>y&&(y=v),m>y&&(y=m),e[i+d]=p,e[i+d+3]=y}return e}computePrimitiveBounds(t,e,i){let n=this.geometry,s=this._indirectBuffer,o=n.attributes.position,a=n.index?n.index.array:null,l=o.normalized;if(t<0||e+t-i.offset>i.length/6)throw new Error("MeshBVH: compute triangle bounds range is invalid.");let c=o.array,h=o.offset||0,u=3;o.isInterleavedBufferAttribute&&(u=o.data.stride);let f=["getX","getY","getZ"],d=i.offset;for(let g=t,v=t+e;g<v;g++){let p=(s?s[g]:g)*3,y=(g-d)*6,_=p+0,x=p+1,M=p+2;a&&(_=a[_],x=a[x],M=a[M]),l||(_=_*u+h,x=x*u+h,M=M*u+h);for(let S=0;S<3;S++){let w,E,T;l?(w=o[f[S]](_),E=o[f[S]](x),T=o[f[S]](M)):(w=c[_+S],E=c[x+S],T=c[M+S]);let b=w;E<b&&(b=E),T<b&&(b=T);let C=w;E>C&&(C=E),T>C&&(C=T);let P=(C-b)/2,I=S*2;i[y+I+0]=b+P,i[y+I+1]=P+(Math.abs(b)+P)*Yr}}return i}raycastObject3D(t,e,i=[]){let{material:n}=t;if(n===void 0)return;_0.copy(t.matrixWorld).invert(),qc.copy(e.ray).applyMatrix4(_0),M0.setFromMatrixScale(t.matrixWorld),v0.copy(qc.direction).multiply(M0);let s=v0.length(),o=e.near/s,a=e.far/s;if(e.firstHitOnly===!0){let l=this.raycastFirst(qc,n,o,a);l=hf(l,t,e),l&&i.push(l)}else{let l=this.raycast(qc,n,o,a);for(let c=0,h=l.length;c<h;c++){let u=hf(l[c],t,e);u&&i.push(u)}}return i}refit(t=null){return(this.indirect?d0:s0)(this,t)}raycast(t,e=Zi,i=0,n=1/0){let s=this._roots,o=[],a=this.indirect?p0:l0;for(let l=0,c=s.length;l<c;l++)a(this,l,e,t,o,i,n);return o}raycastFirst(t,e=Zi,i=0,n=1/0){let s=this._roots,o=null,a=this.indirect?m0:c0;for(let l=0,c=s.length;l<c;l++){let h=a(this,l,e,t,i,n);h!=null&&(o==null||h.distance<o.distance)&&(o=h)}return o}intersectsGeometry(t,e){let i=!1,n=this._roots,s=this.indirect?x0:u0;for(let o=0,a=n.length;o<a&&(i=s(this,o,t,e),!i);o++);return i}shapecast(t){let e=Mi.getPrimitive(),i=super.shapecast({...t,intersectsPrimitive:t.intersectsTriangle,scratchPrimitive:e,iterate:this.indirect?a0:n0});return Mi.releasePrimitive(e),i}bvhcast(t,e,i){let{intersectsRanges:n,intersectsTriangles:s}=i,o=Mi.getPrimitive(),a=this.geometry.index,l=this.geometry.attributes.position,c=this.indirect?g=>{let v=this.resolveTriangleIndex(g);we(o,v*3,a,l)}:g=>{we(o,g*3,a,l)},h=Mi.getPrimitive(),u=t.geometry.index,f=t.geometry.attributes.position,d=t.indirect?g=>{let v=t.resolveTriangleIndex(g);we(h,v*3,u,f)}:g=>{we(h,g*3,u,f)};if(s){if(!(t instanceof r))throw new Error('MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.');let g=(v,m,p,y,_,x,M,S)=>{for(let w=p,E=p+y;w<E;w++){d(w),h.a.applyMatrix4(e),h.b.applyMatrix4(e),h.c.applyMatrix4(e),h.needsUpdate=!0;for(let T=v,b=v+m;T<b;T++)if(c(T),o.needsUpdate=!0,s(o,h,T,w,_,x,M,S))return!0}return!1};if(n){let v=n;n=function(m,p,y,_,x,M,S,w){return v(m,p,y,_,x,M,S,w)?!0:g(m,p,y,_,x,M,S,w)}}else n=g}return super.bvhcast(t,e,{intersectsRanges:n})}intersectsBox(t,e){return Wc.set(t.min,t.max,e),Wc.needsUpdate=!0,this.shapecast({intersectsBounds:i=>Wc.intersectsBox(i),intersectsTriangle:i=>Wc.intersectsTriangle(i)})}intersectsSphere(t){return this.shapecast({intersectsBounds:e=>t.intersectsBox(e),intersectsTriangle:e=>e.intersectsSphere(t)})}closestPointToGeometry(t,e,i={},n={},s=0,o=1/0){return(this.indirect?y0:f0)(this,t,e,i,n,s,o)}closestPointToPoint(t,e={},i=0,n=1/0){return $p(this,t,e,i,n)}};var ar={lamps:[{p:[0,-5,2.6500000000000004],s:[1.2,.6],zone:0,k:.8,c:[1,.84,.5]},{p:[0,2,2.3000000000000003],s:[.6,.6],zone:0,k:.35,c:[1,.84,.5]},{p:[-14.4,13,7.55],s:[2.6,.5],zone:1,k:2.6,c:[1,.84,.5]},{p:[-14.4,30,7.55],s:[2.6,.5],zone:1,k:2.6,c:[1,.84,.5]},{p:[-7.4,13,7.55],s:[2.6,.5],zone:1,k:2.6,c:[1,.84,.5]},{p:[-7.4,21,7.55],s:[2.6,.5],zone:1,k:2.6,c:[1,.84,.5]},{p:[-7.4,30,7.55],s:[2.6,.5],zone:1,k:0,c:[1,.84,.5]},{p:[-7.4,40.5,7.55],s:[2.6,.5],zone:1,k:2.6,c:[1,.84,.5]},{p:[0,13,7.55],s:[2.6,.5],zone:1,k:2.6,c:[1,.84,.5]},{p:[0,21,7.55],s:[2.6,.5],zone:1,k:2.6,c:[1,.84,.5]},{p:[0,30,7.55],s:[2.6,.5],zone:1,k:2.6,c:[1,.84,.5]},{p:[0,40.5,7.55],s:[2.6,.5],zone:1,k:0,c:[1,.84,.5]},{p:[7.4,13,7.55],s:[2.6,.5],zone:1,k:2.6,c:[1,.84,.5]},{p:[7.4,21,7.55],s:[2.6,.5],zone:1,k:2.6,c:[1,.84,.5]},{p:[7.4,40.5,7.55],s:[2.6,.5],zone:1,k:0,c:[1,.84,.5]},{p:[14.4,13,7.55],s:[2.6,.5],zone:1,k:2.6,c:[1,.84,.5]},{p:[14.4,21,7.55],s:[2.6,.5],zone:1,k:0,c:[1,.84,.5]},{p:[14.4,30,7.55],s:[2.6,.5],zone:1,k:0,c:[1,.84,.5]},{p:[14.4,40.5,7.55],s:[2.6,.5],zone:1,k:0,c:[1,.84,.5]},{p:[20.6,13,7.55],s:[2.6,.5],zone:1,k:0,c:[1,.84,.5]},{p:[20.6,21,7.55],s:[2.6,.5],zone:1,k:2.6,c:[1,.84,.5]},{p:[20.6,30,7.55],s:[2.6,.5],zone:1,k:2.6,c:[1,.84,.5]},{p:[20.6,40.5,7.55],s:[2.6,.5],zone:1,k:2.6,c:[1,.84,.5]},{p:[-10.8,41,4],s:[1.2,.6],zone:1,k:0,c:[1,.84,.5]},{p:[0,41,4],s:[1.2,.6],zone:1,k:0,c:[1,.84,.5]},{p:[10.8,41,4],s:[1.2,.6],zone:1,k:0,c:[1,.84,.5]},{p:[18,41,4],s:[1.2,.6],zone:1,k:.8,c:[1,.84,.5]},{p:[-16,43.3,8.35],s:[1.2,.3],zone:1,k:.8,c:[1,.84,.5]},{p:[-5,43.3,8.35],s:[1.2,.3],zone:1,k:0,c:[1,.84,.5]},{p:[5,43.3,8.35],s:[1.2,.3],zone:1,k:.8,c:[1,.84,.5]},{p:[16,43.3,8.35],s:[1.2,.3],zone:1,k:.8,c:[1,.84,.5]},{p:[0,45.6,2.85],s:[.9,.9],zone:2,k:1.1,c:[.8,1,.85]},{p:[29,30,5.15],s:[1.4,.45],zone:3,k:1.25,c:[1,.84,.5]},{p:[33,30,5.15],s:[1.4,.45],zone:3,k:1.25,c:[1,.84,.5]},{p:[37,30,5.15],s:[1.4,.45],zone:3,k:1.25,c:[1,.84,.5]},{p:[41,30,5.15],s:[1.4,.45],zone:3,k:1.25,c:[1,.84,.5]},{p:[49,6,5.15],s:[.45,1.4],zone:3,k:1.25,c:[1,.84,.5]},{p:[49,10,5.15],s:[.45,1.4],zone:3,k:0,c:[1,.84,.5]},{p:[49,18,5.15],s:[.45,1.4],zone:3,k:0,c:[1,.84,.5]},{p:[49,22,5.15],s:[.45,1.4],zone:3,k:1.25,c:[1,.84,.5]},{p:[49,26,5.15],s:[.45,1.4],zone:3,k:0,c:[1,.84,.5]},{p:[41,-20.1,2.24],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[38.9,-18,2.24],s:[.5,.14],zone:4,k:0,c:[1,.84,.5]},{p:[45,-20.1,2.24],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[38.9,-14,2.24],s:[.5,.14],zone:4,k:0,c:[1,.84,.5]},{p:[59.1,-14,2.24],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[53,.1,2.24],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[38.9,-6,2.24],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[38.9,-2,2.24],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[59.1,-18,7.84],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[59.1,-10,7.84],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[53,.1,7.84],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[53,-20.1,7.84],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[38.9,-6,7.84],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[45,.1,13.439999999999998],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[38.9,-14,13.439999999999998],s:[.5,.14],zone:4,k:0,c:[1,.84,.5]},{p:[49,-20.1,13.439999999999998],s:[.5,.14],zone:4,k:0,c:[1,.84,.5]},{p:[38.9,-10,13.439999999999998],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[53,.1,13.439999999999998],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[41,.1,19.04],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[59.1,-18,19.04],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[49,.1,19.04],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[38.9,-10,19.04],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[57,.1,19.04],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[45,-14,22.45],s:[1.8,.5],zone:4,k:7,c:[.86,1,.82]},{p:[45,-10,22.45],s:[1.8,.5],zone:4,k:7,c:[.86,1,.82]},{p:[45,-6,22.45],s:[1.8,.5],zone:4,k:7,c:[.86,1,.82]},{p:[49,-14,22.45],s:[1.8,.5],zone:4,k:7,c:[.86,1,.82]},{p:[49,-10,22.45],s:[1.8,.5],zone:4,k:7,c:[.86,1,.82]},{p:[49,-6,22.45],s:[1.8,.5],zone:4,k:7,c:[.86,1,.82]},{p:[53,-14,22.45],s:[1.8,.5],zone:4,k:7,c:[.86,1,.82]},{p:[53,-10,22.45],s:[1.8,.5],zone:4,k:7,c:[.86,1,.82]},{p:[53,-6,22.45],s:[1.8,.5],zone:4,k:7,c:[.86,1,.82]},{p:[41,-10,5.05],s:[1,.4],zone:4,k:.8,c:[.86,1,.82]},{p:[57,-10,5.05],s:[1,.4],zone:4,k:.8,c:[.86,1,.82]},{p:[49,-1.6,5.05],s:[1,.4],zone:4,k:.8,c:[.86,1,.82]},{p:[49,-18.4,5.05],s:[1,.4],zone:4,k:.8,c:[.86,1,.82]},{p:[45,-10,-3.25],s:[1.2,.4],zone:4,k:0,c:[1,.6,.35]},{p:[53,-10,-3.25],s:[1.2,.4],zone:4,k:0,c:[1,.6,.35]},{p:[61,-2.6,3.1500000000000004],s:[.6,.6],zone:4,k:.5,c:[1,.84,.5]},{p:[61,-17.2,-3.4499999999999997],s:[.6,.6],zone:4,k:.6,c:[1,.5,.3]},{p:[13,-19.5,6.05],s:[2.2,.6],zone:5,k:1.7,c:[.78,1,.94]},{p:[13,-12.5,6.05],s:[2.2,.6],zone:5,k:1.7,c:[.78,1,.94]},{p:[20,-19.5,6.05],s:[2.2,.6],zone:5,k:1.7,c:[.78,1,.94]},{p:[20,-12.5,6.05],s:[2.2,.6],zone:5,k:1.7,c:[.78,1,.94]},{p:[27,-19.5,6.05],s:[2.2,.6],zone:5,k:0,c:[.78,1,.94]},{p:[27,-12.5,6.05],s:[2.2,.6],zone:5,k:1.7,c:[.78,1,.94]},{p:[10,-7.2,5.55],s:[1,.3],zone:5,k:.4,c:[.78,1,.94]},{p:[10,-24.8,5.55],s:[1,.3],zone:5,k:.4,c:[.78,1,.94]},{p:[18,-7.2,5.55],s:[1,.3],zone:5,k:.4,c:[.78,1,.94]},{p:[18,-24.8,5.55],s:[1,.3],zone:5,k:.4,c:[.78,1,.94]},{p:[26,-7.2,5.55],s:[1,.3],zone:5,k:.4,c:[.78,1,.94]},{p:[26,-24.8,5.55],s:[1,.3],zone:5,k:0,c:[.78,1,.94]},{p:[22.5,-28,3.1500000000000004],s:[.5,.5],zone:5,k:.35,c:[1,.55,.3]},{p:[-9,-16.2,4.1000000000000005],s:[1.2,.4],zone:6,k:0,c:[1,.84,.5]},{p:[-3,-16.2,4.1000000000000005],s:[1.2,.4],zone:6,k:0,c:[1,.84,.5]},{p:[3,-16.2,4.1000000000000005],s:[1.2,.4],zone:6,k:0,c:[1,.84,.5]},{p:[-15,-15,4.65],s:[.6,1.2],zone:6,k:1.1,c:[1,.84,.5]},{p:[-15,-9,4.65],s:[.6,1.2],zone:6,k:1.1,c:[1,.84,.5]},{p:[-15,-3,4.65],s:[.6,1.2],zone:6,k:1.1,c:[1,.84,.5]},{p:[-15,3,4.65],s:[.6,1.2],zone:6,k:0,c:[1,.84,.5]},{p:[-15,8,4.65],s:[.6,1.2],zone:6,k:0,c:[1,.84,.5]},{p:[-21.175,-13.25,2.8000000000000003],s:[1.2,.6],zone:7,k:.75,c:[1,.84,.5]},{p:[-21.175,-5.25,2.8000000000000003],s:[1.2,.6],zone:7,k:.75,c:[1,.84,.5]},{p:[-21.175,2.75,2.8000000000000003],s:[1.2,.6],zone:7,k:.75,c:[1,.84,.5]},{p:[-9.325,-9.3,2.8000000000000003],s:[1.2,.6],zone:7,k:.75,c:[1,.84,.5]},{p:[-9.325,-.7,2.8000000000000003],s:[1.2,.6],zone:7,k:.75,c:[1,.84,.5]}],doors:[[-17.17,-13.2,0,1.04,2.15,1],[-17.17,-5.2,0,1.04,2.15,1],[-17.17,2.8,0,1.04,2.15,1],[-12.83,-9.2,0,1.04,2.15,-1],[-12.83,-.6,0,1.04,2.15,-1]],props:[["desk",-19.472081353177455,-15.25717054034684,0,1.2000099727696667],["chair",-18.772081353177455,-14.65717054034684,0,2.850238728646945],["desk",-20.028377264283424,-14.005783327089452,0,2.267894129579238],["chair",-19.328377264283425,-13.405783327089452,0,5.805264565542815],["cabinet",-24.55,-15.3,0,1.57],["locker",-24.6,-11,0,1.57],["desk",-18.61198764264049,-5.665414220952854,0,5.660998275773757],["chair",-17.91198764264049,-5.065414220952855,0,2.0805954873448895],["desk",-23.53252708469807,-5.129770955436339,0,4.163319663037828],["chair",-22.83252708469807,-4.529770955436339,0,5.625801054438379],["cabinet",-24.55,-7.3,0,1.57],["locker",-24.6,-3,0,1.57],["desk",-18.546859859368976,3.964697046010916,0,4.782324445222754],["chair",-17.846859859368976,4.564697046010916,0,4.4733089983329615],["desk",-20.036226495915248,3.9529912150300253,0,6.138401716979557],["chair",-19.33622649591525,4.552991215030025,0,2.3544014595946066],["cabinet",-24.55,.7,0,1.57],["locker",-24.6,5,0,1.57],["desk",-11.263796839871231,-10.497653977783765,0,1.3953413882708694],["chair",-10.563796839871232,-9.897653977783765,0,2.290678719865868],["desk",-7.882038820677565,-11.32355761861479,0,2.833384414748303],["chair",-7.1820388206775645,-10.723557618614791,0,5.122974323145073],["cabinet",-6.45,-11.4,0,-1.57],["locker",-6.4,-7,0,-1.57],["desk",-10.421291558385983,-2.7083554829225043,0,1.5252783352123898],["chair",-9.721291558385984,-2.108355482922504,0,.5359439090263582],["desk",-7.893834925634813,-2.2168496520648224,0,1.2306711410433637],["chair",-7.193834925634813,-1.6168496520648223,0,5.13224467281452],["cabinet",-6.45,-2.8,0,-1.57],["locker",-6.4,1.6,0,-1.57]],nv:185634,nt:146288,cells:[[0,3242],[3242,3188],[6430,2118],[8548,1693],[10241,150],[10391,9039],[19430,6936],[26366,3964],[30330,3331],[33661,1576],[35237,9066],[44303,6916],[51219,3051],[54270,2901],[57171,3322],[60493,4503],[64996,6414],[71410,1446],[72856,2526],[75382,3891],[79273,343],[79616,7344],[86960,3508],[90468,16150],[106618,7774],[114392,1870],[116262,3344],[119606,18247],[137853,8435]]};var ff={desk:[0,3312,[-.75,0,-.38,.75,.8,.394]],chair:[59616,1704,[-.22,-.001,-.249,.22,.98,.22]],cabinet:[90288,3180,[-.49,0,-.26,.49,2.05,.294]],locker:[147528,4020,[-.42,0,-.33,.42,2.12,.357]],door:[219888,3444,[0,.01,-.082,1.03,2.13,.082]],panel:[281880,5916,[-.42,.199,-.14,.42,4.2,.075]],lever:[388368,396,[-.07,-.03,-.03,.07,.03,.272]],lift:[395496,1620,[0,0,-.03,1.12,2.62,.04]],man0:[424656,10080,[-.293,.003,-.11,.303,1.795,.2]],man1:[606096,10080,[-.313,.003,-.36,.313,1.739,.784]],man2:[787536,10080,[-.503,.003,-.56,.503,.885,.624]],man3:[968976,13488,[-.7,.003,-.217,.76,1.82,.21]],phone:[1211760,1584,[-.154,0,-.1,.154,.154,.1]],note:[1240272,36,[-.105,-.148,-.002,.105,.148,.002]],film:[1240920,456,[-.018,0,-.018,.045,.055,.018]],batt:[1249128,528,[-.025,-.024,-.066,.025,.024,.055]]};var da=(r,t)=>Object.assign(new Error(`\u041D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0441\u044F ${r}.bin, \u043E\u0442\u0432\u0435\u0442 ${t.status}`),{code:"file"}),hr=typeof document>"u"?"":new URL(document.querySelector('script[src*="game.js"]').src).search,cr=(r=0,t=0,e=0)=>new z(r,t,e),b0=-26,w0=-48,fn=.5,S0=180;var dn=-.35,$v=cr(),Ki=new Gn,un=cr(),lr=cr(),T0=cr(),ao=cr(),Yc=new je,lo=new de,Tn=new ii,E0=new Ut,df=new de,IT=new Ct,Qt={x0:10.4,x1:29.6,z0:9,z1:23},co=ar.lamps.filter(r=>r.k>0).map(r=>({x:r.p[0],y:r.p[2],z:-r.p[1],k:r.k,zone:r.zone})),Jv=["wood","soft","hard","hard","hard","hard","wood","metal","hard","hard","wood","metal","hard","soft","hard"],Kv={desk:[.76,.39,.78],chair:[.24,.24,.98],cabinet:[.47,.25,2.05],locker:[.42,.33,2.12]},jv=[["desk",-12.5,13.6,0,.4],["chair",-11.4,13.2,0,2.2],["desk",-10.2,12.9,0,.1],["chair",-14.6,21.4,0,1.2],["chair",7.9,13.1,0,4],["desk",8.7,14.2,0,1.5],["cabinet",12.6,10.7,0,3.14],["cabinet",-7.4,10.7,0,3.14],["desk",14.2,28.4,0,2.6],["chair",13.3,27.5,0,5],["desk",15.6,29.6,0,2.2],["chair",-9.2,33.1,0,1],["cabinet",22.5,18,0,-1.57],["locker",22.5,14.2,0,-1.57],["locker",22.5,40.2,0,-1.57],["locker",-22.5,14,0,1.57],["locker",9.6,43.6,0,0],["cabinet",-10,43.6,0,0],["desk",8,41.8,4.5,1.6],["chair",9.2,41.2,4.5,4.9],["locker",20.6,43.6,4.5,0],["cabinet",17.2,43.6,4.5,0],["chair",-6,42,4.5,1],["locker",29,32.42,0,0],["locker",41,32.42,0,0],["chair",37,27.6,0,3.3],["locker",51.42,10,0,-1.57],["chair",46.6,18,0,1.3],["locker",51.42,18,0,-1.57],["desk",48,4.6,0,.3],["chair",49.9,6.1,0,2],["locker",39.5,-4,0,1.57],["desk",57.4,-12,0,1.4],["chair",41,-16,0,1],["locker",58.3,-7.4,-7,-1.57],["locker",39.7,-13,-7,1.57],["desk",47,-9.5,-7,.7],["chair",50,-12,-7,3.5],["cabinet",53,-19.5,-7,3.14],["chair",45.5,-14,-7,.4],["locker",7.5,-19.5,0,1.57],["locker",32.5,-15.5,0,-1.57],["chair",30.8,-8,0,4.1],["chair",9.2,-24.4,0,1.1],["locker",24.2,-29.5,0,3.14],["locker",-5.8,-17.55,0,3.14],["desk",1.6,-15.2,0,.2],["chair",.2,-15.4,0,1.9],["cabinet",-13.4,6.4,0,-1.57],["desk",1.6,-7.2,0,1.57],["chair",.7,-6.8,0,-1.2]],$c=[[-3,-1,-9.8,3,3.5,9],[-23.6,-2,-27,0,10.6,-9.8],[0,-2,-27,23.2,10.6,-9.8],[-23.6,-2,-48,0,10.6,-27],[0,-2,-48,23.2,10.6,-27],[23.2,-1,-33,46.2,6.4,-27],[46.2,-1,-33,52.6,6.4,.2],[38.4,-.6,.2,63.4,25,21],[38.4,-8,-1,63.4,-.6,21],[6.4,-3,5.4,38.4,8,31],[-13,-1,13.8,6.4,6,18.6],[-25.6,-1,-9.8,-13,6,18.6]],Rs=(r,t,e,i)=>{let n=0,s=0;for(let o=0;o<12;o++){let a=$c[o],l=Math.min(t-a[0],a[3]-t,e-a[1],a[4]-e,i-a[2],a[5]-i),c=Math.max(0,Math.min(1,l/2.4+.5));n+=c*r[o],s+=c}return s>.01?n/s:1},Qv=[{x:13,y:4.5,z:-43.84,a:0,name:"\u043D\u0430 \u0431\u0430\u043B\u043A\u043E\u043D\u0435 \u0431\u043E\u043B\u044C\u0448\u043E\u0433\u043E \u0437\u0430\u043B\u0430"},{x:49,y:-7,z:19.8,a:Math.PI,name:"\u043D\u0430 \u0434\u043D\u0435 \u043A\u043E\u043B\u043E\u0434\u0446\u0430"},{x:24.84,y:0,z:28,a:-Math.PI/2,name:"\u0432 \u043D\u0430\u0441\u043E\u0441\u043D\u043E\u0439 \u0437\u0430 \u0431\u0430\u0441\u0441\u0435\u0439\u043D\u0430\u043C\u0438"}],Zc=class{async load(t){this.R=t;let[e,i,n]=await Promise.all(["level","props","nav"].map(m=>fetch(`img/${m}.bin${hr}`).then(p=>{if(!p.ok)throw da(m,p);return p.arrayBuffer()}))),s=ar.nv,o=new Float32Array(e,0,s*3),a=new Int8Array(e,s*12,s*4),l=new Uint16Array(e,s*16,s*2),c=new Uint8Array(e,s*20,s),h=new Uint32Array(e,Math.ceil(s*21/4)*4,ar.nt*3),u={position:new Et(o,3),normal:new Et(a,4,!0),luv:new Et(l,2,!0),mat:new Et(c,1)};for(let[m,p]of ar.cells){let y=new Ee,_=h.slice(m*3,(m+p)*3);for(let M in u)y.setAttribute(M,u[M]);y.setIndex(new Et(_,1)),lo.makeEmpty();for(let M of _)lo.expandByPoint(un.fromArray(o,M*3));y.boundingBox=lo.clone(),y.boundingSphere=lo.getBoundingSphere(new an);let x=new Me(y,t.level);x.matrixAutoUpdate=!1,t.scene.add(x)}let f=new Ee;f.setAttribute("position",u.position),f.setIndex(new Et(h.slice(),1)),this.geo=f,this.uv=l,this.mt=c,this.bvh=new Xc(f);let d=new DataView(n),g=d.getUint32(0,!0),v=this.nav={n:g,x:new Float32Array(g),y:new Float32Array(g),z:new Float32Array(g),l:new Int32Array(g*4),w:new Uint8Array(g),c:new Float32Array(g),col:new Map};for(let m=0;m<g;m++){let p=4+m*14,y=d.getUint8(p),_=d.getUint8(p+1);v.x[m]=b0+(y+.5)*fn,v.z[m]=w0+(_+.5)*fn,v.y[m]=d.getInt16(p+2,!0)/100;for(let M=0;M<4;M++){let S=d.getUint16(p+4+M*2,!0);v.l[m*4+M]=S===65535?-1:S}v.c[m]=d.getUint8(p+12)/10,v.w[m]=d.getUint8(p+13);let x=_*S0+y;v.col.has(x)||v.col.set(x,[]),v.col.get(x).push(m)}this.wet=new Uint8Array(g);for(let m=0;m<g;m++)v.y[m]<-.4&&v.x[m]>Qt.x0-.2&&v.x[m]<Qt.x1+.2&&v.z[m]>Qt.z0-.2&&v.z[m]<Qt.z1+.2&&(this.wet[m]=1,v.w[m]=0);this.pg={};for(let m in ff){let[p,y,_]=ff[m],x=new Ee,M=new Float32Array(i,p,y*3),S=new Int8Array(i,p+y*12,y*4),w=new Uint8Array(i,p+y*16,y*2),E=new Uint8Array(y),T=new Uint8Array(y);for(let b=0;b<y;b++)E[b]=w[b*2],T[b]=w[b*2+1];x.setAttribute("position",new Et(M,3)),x.setAttribute("normal",new Et(S,4,!0)),x.setAttribute("mat",new Et(E,1)),x.setAttribute("ao",new Et(T,1,!0)),this.pg[m]=x}this.water=t.water(Qt.x0,Qt.z0,Qt.x1,Qt.z1,dn),this.sampleAt(20,.3,8,this.water.material.uniforms.uOn.value,this.water.material.uniforms.uAmb.value),this.reset()}mesh(t,e,i,n,s){let o=new Me(this.pg[t],this.R.propMat());return o.position.set(e,i,n),o.rotation.y=s,this.R.scene.add(o),o.userData.t=0,o}reset(){for(let t of[...this.props||[],...this.doors||[],...this.pan||[],...this.leaf||[]])this.R.scene.remove(t.m),t.m.material.dispose(),t.lever&&(this.R.scene.remove(t.lever),t.lever.material.dispose()),t.sh&&this.R.scene.remove(t.sh);this.extra||(this.extra=[]),this.blob||(this.blob=new Qe({glslVersion:Mn,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:"out vec2 v; void main() { v = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"precision highp float; in vec2 v; out vec4 o; void main() { vec2 q = max(abs(v) - .45, 0.) / .55; o = vec4(0., 0., 0., .62 * pow(max(1. - length(q), 0.), 1.6)); }"})),this.blobG||(this.blobG=new xn(1,1).rotateX(-Math.PI/2)),this.props=[],this.doors=ar.doors.map(([t,e,,,,i])=>({x:t,y:0,z:-(e-.52),s:i,a:Math.PI/2,t:0,open:0,hp:3,m:this.mesh("door",t,0,-(e-.52),Math.PI/2)})),this.props=[...ar.props,...jv].map(([t,e,i,n,s])=>{let[o,a,l]=Kv[t],c={kd:t,x:e,y:n,z:-i,a:s,w:o,d:a,h:l,vx:0,vz:0,va:0,fix:t==="locker",m:this.mesh(t,e,n,-i,s)},h=c.sh=new Me(this.blobG,this.blob);h.scale.set(o*2+.5,1,a*2+.5),h.layers.set(1),this.R.scene.add(h);let u=this.ground(c.x,c.y+1,c.z,2);return u&&(c.y=u.y),c});for(let t of this.props)if(!t.fix)for(let e=0;e<12&&(this.hits(t)||this.touch(t));e++)t.x+=Math.cos(e*2.4)*.16*(e+1)*.4,t.z+=Math.sin(e*2.4)*.16*(e+1)*.4;for(let t of this.props)this.sync(t);this.blk=new Uint8Array(this.nav.n);for(let t=0;t<this.nav.n;t++)for(let e of this.props)Math.abs(e.y-this.nav.y[t])<1.4&&Math.hypot(e.x-this.nav.x[t],e.z-this.nav.z[t])<e.w+.2&&(this.blk[t]=e.fix?2:1);this.pan=Qv.map(t=>{let e={...t,done:0,k:0,m:this.mesh("panel",t.x,t.y,t.z,t.a)};return e.lever=this.mesh("lever",t.x+Math.sin(t.a)*.1-Math.cos(t.a)*.16,t.y+1.31,t.z+Math.cos(t.a)*.1+Math.sin(t.a)*.16,t.a),e}),this.leaf=[-1,1].map(t=>{let e=this.mesh("lift",t<0?-1.12:0,0,-44.15,0);return{s:t,m:e,k:0}}),this.lift=0}sync(t){t.sh&&(t.m.position.set(t.x,t.y,t.z),t.m.rotation.y=t.a,t.sh.position.set(t.x,t.y+.012,t.z),t.sh.rotation.y=t.a)}first(t,e,i){return Ki.origin.copy(t),Ki.direction.copy(e),this.bvh.raycastFirst(Ki,He,0,i)}ground(t,e,i,n=4){Ki.origin.set(t,e,i),Ki.direction.set(0,-1,0);let s=this.bvh.raycastFirst(Ki,He,0,n);return s&&s.face.normal.y>.5?{y:e-s.distance,n:s.face.normal,m:Jv[this.mt[s.face.a]]}:null}roof(t,e,i,n=6){Ki.origin.set(t,e,i),Ki.direction.set(0,1,0);let s=this.bvh.raycastFirst(Ki,He,0,n);return s?s.distance:n}sampleAt(t,e,i,n,s){this.lmAt(un.set(t,e+.6,i),$v.set(0,-1,0),n,s,14)}lmAt(t,e,i,n,s=3){Ki.origin.copy(t),Ki.direction.copy(e);let o=this.bvh.raycastFirst(Ki,He,0,s);if(!o)return i.set(.02,.02,.02),n.set(.004,.004,.004);let a=this.geo.attributes.position.array,{a:l,b:c,c:h}=o.face,u=this.uv;Yc.a.fromArray(a,l*3),Yc.b.fromArray(a,c*3),Yc.c.fromArray(a,h*3),Yc.getBarycoord(o.point,un),this.R.sample((u[l*2]*un.x+u[c*2]*un.y+u[h*2]*un.z)/65535,(u[l*2+1]*un.x+u[c*2+1]*un.y+u[h*2+1]*un.z)/65535,i,n)}light(t,e,i,n,s,o){let a=t.material.uniforms,l=t.userData;if((l.t=(l.t||0)-e)<=0||i){l.t=.12+Math.random()*.08,l.on||(l.on=cr()),l.am||(l.am=cr()),l.on.set(0,0,0),l.am.set(0,0,0);let h=t.position;for(let u=0;u<3;u++)this.sampleAt((n??h.x)+Math.cos(u*2.1)*.5,s??h.y+.5,(o??h.z)+Math.sin(u*2.1)*.5,lr,T0),l.on.addScaledVector(lr,1/3),l.am.addScaledVector(T0,1/3)}let c=i?1:Math.min(1,e*7);a.uOn.value.lerp(l.on,c),a.uAmb.value.lerp(l.am,c),a.uR&&a.uR.value.setFromMatrix4(t.matrixWorld),a.uZ&&(a.uZ.value=Rs(this.R.g.uZP.value,n??t.position.x,(s??t.position.y)+.5,o??t.userData.z??t.position.z))}relight(t,e){this.tick=(this.tick||0)+1;let i=this.lights||(this.lights=[]);if(this.tick===1||this.dirty){this.dirty=0,i.length=0;for(let n of this.props)i.push(n.m);for(let n of this.doors)i.push(n.m);for(let n of this.pan)i.push(n.m,n.lever);for(let n of this.leaf)n.m.userData.z=-43,i.push(n.m);for(let n of this.extra)i.includes(n)||i.push(n);for(let n of i)n.updateMatrixWorld(),this.light(n,0,1,void 0,void 0,n.userData.z)}for(let n of this.props)n.hot>0&&(n.hot-=t,this.light(n.m,t));for(let n of this.doors)n.mv&&this.light(n.m,t);for(let n of i)n.visible=n.position.distanceToSquared(e)<2500,n.visible&&(n.material.uniforms.uZ.value=Rs(this.R.g.uZP.value,n.position.x,n.position.y+.5,n.userData.z??n.position.z))}hits(t,e=t.x,i=t.z,n=t.a){return E0.makeRotationY(n).setPosition(e,t.y,i),df.min.set(-t.w+.02,.14,-t.d+.02),df.max.set(t.w-.02,t.h-.04,t.d-.02),this.bvh.intersectsBox(df,E0)}touch(t,e=t.x,i=t.z,n=t.a){for(let s of this.props)if(s!==t&&Math.abs(s.y-t.y)<1.5&&Math.hypot(s.x-e,s.z-i)<2&&mf(e,i,n,t.w-.02,t.d-.02,s.x,s.z,s.a,s.w-.02,s.d-.02))return s;for(let s of this.doors)if(s.hp>0&&Math.abs(t.y)<1){let o=Zn(s);if(Math.hypot(o.x-e,o.z-i)<2&&mf(e,i,n,t.w-.02,t.d-.02,o.x,o.z,o.a,o.w,o.d))return s}return null}shove(t,e,i,n,s=1){let o=0,a=(l,c,h)=>{if(this.hits(t,l,c,h))return 0;let u=this.touch(t,l,c,h);if(u)if(u.kd&&!u.fix&&s&&this.shove(u,e*.9,i*.9,0,s-1)){if(this.touch(t,l,c,h))return 0}else return 0;let f=this.ground(l,t.y+.5,c,1.2);return!f||Math.abs(f.y-t.y)>.3?0:(t.x=l,t.z=c,t.a=h,t.y=f.y,1)};return a(t.x+e,t.z+i,t.a+n)?o=1:(e&&a(t.x+e,t.z,t.a)&&(o=1),i&&a(t.x,t.z+i,t.a)&&(o=1),n&&a(t.x,t.z,t.a+n)&&(o=1)),o&&(t.hot=1,this.sync(t)),o}los(t,e,i=1){ao.subVectors(e,t);let n=ao.length();if(n<.01)return!0;if(ao.divideScalar(n),this.first(t,ao,n-.05))return!1;if(i){for(let s of this.doors)if(s.hp>0){let o=Zn(s);if(pf(t,ao,n,o))return!1}for(let s of this.props)if(s.kd==="cabinet"&&pf(t,ao,n,s))return!1}return!0}capsule(t,e,i,n){for(let s=0;s<3;s++){Tn.start.set(t.x,t.y+i,t.z),Tn.end.set(t.x,t.y+Math.max(n,i+.01),t.z),lo.setFromPoints([Tn.start,Tn.end]).expandByScalar(e);let o=0;if(this.bvh.shapecast({intersectsBounds:a=>a.intersectsBox(lo),intersectsTriangle:a=>{let l=a.closestPointToSegment(Tn,un,lr);if(l<e){let c=e-l;if(lr.sub(un).normalize(),lr.lengthSq()<.5)return!1;Tn.start.addScaledVector(lr,c),Tn.end.addScaledVector(lr,c),o=1}return!1}}),!o)break;t.x=Tn.start.x,t.y=Tn.start.y-i,t.z=Tn.start.z}return t}solid(t,e,i,n){n.on=null;let s=(o,a)=>{if(t.y+i<o.y||Math.abs(o.x-t.x)>2||Math.abs(o.z-t.z)>2)return;let l=Math.sin(o.a),c=Math.cos(o.a),h=t.x-o.x,u=t.z-o.z,f=h*c-u*l,d=h*l+u*c,g=Math.max(-o.w,Math.min(o.w,f)),v=Math.max(-o.d,Math.min(o.d,d));if(t.y>o.y+o.h-.3){f===g&&d===v&&t.y<o.y+o.h+.5&&(n.on=o);return}let m=f-g,p=d-v,y=Math.hypot(m,p);if(y>=e)return;if(y<1e-4){let M=o.w-Math.abs(f),S=o.d-Math.abs(d);M<S?(m=Math.sign(f)*(M+e),p=0):(p=Math.sign(d)*(S+e),m=0)}else m*=(e-y)/y,p*=(e-y)/y;let _=m*c+p*l,x=-m*l+p*c;t.x+=_,t.z+=x,a&&n.push?.(o,-_,-x)};for(let o of this.props)s(o,!o.fix);for(let o of this.doors)o.hp>0&&s(Zn(o));this.lift<.8&&s(t_)}pick(t,e,i){let n=this.first(t,e,i),s=null,o=n?n.distance+.12:i,a=(l,c,h)=>{let u=pf(t,e,o,c);u!==null&&u!==!1&&u<o&&(o=u,s={kind:h,q:l,d:u})};for(let l of this.props)Math.hypot(l.x-t.x,l.z-t.z)<i+1.5&&(l.deco||a(l,l,l.fix?"locker":"move"));for(let l of this.doors)l.hp>0&&a(l,Zn(l),"door");for(let l of this.pan)a(l,{x:l.x,y:l.y+.9,z:l.z,a:l.a,w:.5,d:.25,h:1.3},"panel");return s}node(t,e,i,n=0,s=6){let o=this.nav,a=Math.floor((t-b0)/fn),l=Math.floor((i-w0)/fn),c=-1,h=1e9;for(let u=0;u<=s;u++){for(let f=-u;f<=u;f++)for(let d=-u;d<=u;d+=Math.abs(f)===u?1:2*u||1)for(let g of o.col.get((l+f)*S0+a+d)||[]){if(n&&!o.w[g])continue;let v=Math.hypot(o.x[g]-t,o.z[g]-i)+Math.abs(o.y[g]-e)*1.6;v<h&&(h=v,c=g)}if(c>=0&&h<(u+1)*fn)break}return h<3.4?c:-1}path(t,e,i=1){let n=this.nav,s=n.n;if(this.gs||(this.gs=new Float32Array(s)),this.pv||(this.pv=new Int32Array(s)),this.st||(this.st=new Int32Array(s)),this.run=(this.run||0)+1,t<0||e<0)return null;let o=[],a=[],{gs:l,pv:c,st:h,run:u}=this,f=n.x[e],d=n.y[e],g=n.z[e],v=_=>Math.hypot(n.x[_]-f,n.z[_]-g)+Math.abs(n.y[_]-d),m=(_,x)=>{let M=o.length;for(o.push(_),a.push(x);M;){let S=M-1>>1;if(a[S]<=a[M])break;[o[S],o[M]]=[o[M],o[S]],[a[S],a[M]]=[a[M],a[S]],M=S}},p=()=>{let _=o[0],x=o.pop(),M=a.pop();if(o.length){o[0]=x,a[0]=M;let S=0;for(;;){let w=S,E=S*2+1;if(E<o.length&&a[E]<a[w]&&(w=E),E+1<o.length&&a[E+1]<a[w]&&(w=E+1),w===S)break;[o[w],o[S]]=[o[S],o[w]],[a[w],a[S]]=[a[S],a[w]],S=w}}return _};l[t]=0,c[t]=-1,h[t]=u,m(t,v(t));let y=0;for(;o.length&&y++<14e3;){let _=p();if(_===e){let x=[];for(let M=e;M>=0;M=c[M])x.push(M);return x.reverse()}for(let x=0;x<4;x++){let M=n.l[_*4+x];if(M<0||this.wet[M]&&!this.wet[t]||(i?!n.w[M]||this.blk[M]>1:this.blk[M]))continue;let S=i?Math.max(0,4-n.w[M])*.35:0,w=l[_]+fn*(1+S)+Math.abs(n.y[M]-n.y[_]);(h[M]!==u||w<l[M]-1e-4)&&(l[M]=w,c[M]=_,h[M]=u,m(M,w+v(M)))}}return null}update(t,e){for(let i of this.props){let n=Math.hypot(i.vx,i.vz);if(n>.05||Math.abs(i.va)>.05){!this.shove(i,i.vx*t,i.vz*t,i.va*t)&&n>1&&(e.snd.at("thud",i,Math.min(1,n*.2)),i.vx*=-.3,i.vz*=-.3);let s=Math.exp(-t*4);i.vx*=s,i.vz*=s,i.va*=s}}for(let i of this.doors){if(i.hp<=0)continue;let n=i.open?1:0;if(i.mv=Math.abs(i.t-n)>.004||i.jolt>0,i.mv){let s=i.t,o=i.a;i.t+=Math.sign(n-i.t)*Math.min(Math.abs(n-i.t),t*1.9),i.jolt=Math.max(0,(i.jolt||0)-t*3),i.a=Math.PI/2+i.s*(i.t*1.75+Math.sin(i.jolt*24)*i.jolt*.06);let a=Zn(i);for(let l of this.props)if(l.y<1&&Math.hypot(l.x-a.x,l.z-a.z)<1.8&&mf(l.x,l.z,l.a,l.w-.03,l.d-.03,a.x,a.z,a.a,a.w-.05,a.d)){i.t=s,i.a=o,i.stuck=1,i.open&&s<.3?i.open=0:i.open=s>.5?1:0;break}i.m.rotation.y=i.a}}for(let i of this.pan){let n=i.done?1.1:-.5;i.k+=(n-i.k)*Math.min(1,t*8),i.lever.rotation.set(i.k,i.a,0,"YXZ"),i.m.material.uniforms.uGlow.value=0}for(let i of this.leaf){let n=(i.s<0?-1.12:0)+i.s*this.lift*1.1;i.m.position.x!==n&&(i.m.position.x=n)}}},t_={x:0,y:0,z:-44.05,a:0,w:1.15,d:.08,h:2.6},Zn=r=>({x:r.x+Math.cos(r.a)*.52,y:r.y,z:r.z-Math.sin(r.a)*.52,a:r.a,w:.5,d:.04,h:2.13}),pf=(r,t,e,i)=>{let n=Math.sin(i.a),s=Math.cos(i.a),o=r.x-i.x,a=r.z-i.z,l=[o*s-a*n,r.y-i.y,o*n+a*s],c=[t.x*s-t.z*n,t.y,t.x*n+t.z*s],h=[-i.w,0,-i.d],u=[i.w,i.h,i.d],f=0,d=e;for(let g=0;g<3;g++){if(Math.abs(c[g])<1e-6){if(l[g]<h[g]||l[g]>u[g])return null;continue}let v=(h[g]-l[g])/c[g],m=(u[g]-l[g])/c[g];if(v>m&&([v,m]=[m,v]),f=Math.max(f,v),d=Math.min(d,m),f>d)return null}return f+1e-6},mf=(r,t,e,i,n,s,o,a,l,c)=>{let h=[[Math.cos(e),-Math.sin(e)],[Math.sin(e),Math.cos(e)],[Math.cos(a),-Math.sin(a)],[Math.sin(a),Math.cos(a)]],u=s-r,f=o-t;for(let[d,g]of h){let v=Math.abs(u*d+f*g),m=i*Math.abs(h[0][0]*d+h[0][1]*g)+n*Math.abs(h[1][0]*d+h[1][1]*g),p=l*Math.abs(h[2][0]*d+h[2][1]*g)+c*Math.abs(h[3][0]*d+h[3][1]*g);if(v>m+p)return!1}return!0};var ho=`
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
float pcf(sampler2D t, vec3 c, float b, float px) {
#ifdef LITE
  return step(c.z - b * 1.6, texture(t, c.xy).r);
#endif
  float r = 0.; for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) r += step(c.z - b, texture(t, c.xy + vec2(x, y) * px).r); return r / 9.; }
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
`,gf=`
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
`,e_=`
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
`,R0="if (uTrip > .01) w.xyz += uTrip * .16 * vec3(sin(w.y * .9 + uTime * 1.1 + w.z * .3), sin(w.x * .5 + w.z * .6 + uTime * .8) * .6, cos(w.y * .8 - uTime * .9 + w.x * .4)) * smoothstep(.5, 3., length(w.xyz - uCam));",i_=`
uniform float uZP[12];
const vec3 ZA[12] = vec3[12](${$c.map(r=>`vec3(${r.slice(0,3).map(t=>t.toFixed(2)).join()})`).join()});
const vec3 ZB[12] = vec3[12](${$c.map(r=>`vec3(${r.slice(3).map(t=>t.toFixed(2)).join()})`).join()});
float zone(vec3 p) { float s = 0., w = 0.; for (int i = 0; i < 12; i++) { vec3 a = min(p - ZA[i], ZB[i] - p); float k = clamp(min(a.x, min(a.y, a.z)) / 2.4 + .5, 0., 1.); s += k * uZP[i]; w += k; } return w > .01 ? s / w : 1.; }
`,n_=i_+`
in vec2 luv; in float mat; out float vZ;
uniform float uTrip, uTime; uniform vec3 uCam;
out vec3 vP, vN; out vec2 vL; flat out float vM;
void main() { vec4 w = vec4(position, 1.); vP = w.xyz; vN = normal; vL = luv; vM = mat; vZ = zone(position + normal * .3); ${R0} gl_Position = projectionMatrix * viewMatrix * w; }`,s_=ho+gf+e_+`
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
  vec3 base = (on * on * ${(ia.on*.56).toFixed(4)} * uPow * vZ * mix(.0, 1., gm) + am * am * ${ia.amb.toFixed(4)} * 1.6 * (.3 + .7 * gm)) * rel * key(vP, G);
  vec3 l = lit(vP, N, G, V, r, base, s);
  vec3 c = alb * l * 1.55 + s;
  if (em > .5) c = alb * (on.r > .2 || G.y < -.5 ? 1. : .3) * vec3(1., .88, .62) * (3.4 * uPow * gm * vZ + .02);
  c = watch(c, l, G, vP, V);
  o = vec4(haze(c, d), 1.);
}`,r_=`
in float mat, ao;
uniform float uTrip, uTime; uniform vec3 uCam;
out vec3 vP, vN, vO, vG; out float vA; flat out float vM;
void main() { vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vO = position; vG = normal; vN = normalize(mat3(modelMatrix) * normal); vM = mat; vA = ao; gl_Position = projectionMatrix * viewMatrix * w; }`,o_=ho+gf+`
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
}`,C0=`
uniform highp sampler2D tBones;
mat4 bm(float i) { int k = int(i + .5) * 3; vec4 a = texelFetch(tBones, ivec2(k, 0), 0), b = texelFetch(tBones, ivec2(k + 1, 0), 0), c = texelFetch(tBones, ivec2(k + 2, 0), 0); return mat4(a.x, b.x, c.x, 0., a.y, b.y, c.y, 0., a.z, b.z, c.z, 0., a.w, b.w, c.w, 1.); }
mat4 sk(vec4 i, vec4 w) { mat4 m = bm(i.x) * w.x; if (w.y > 0.) m += bm(i.y) * w.y; if (w.z > 0.) m += bm(i.z) * w.z; if (w.w > 0.) m += bm(i.w) * w.w; return m; }
`,a_=r=>`
in vec4 col, bi, bw;
`+C0+`
uniform float uTrip, uTime; uniform vec3 uCam;
out vec3 vP, vN, vO, vR; out vec4 vC;
void main() { mat4 m = sk(bi, bw); vec4 w = m * vec4(position, 1.); vP = w.xyz; vO = position; vR = normal; vC = col; vN = normalize(mat3(m) * normal + vec3(1e-5, 2e-5, 1e-5)); ${r===1?R0:""} gl_Position = projectionMatrix * viewMatrix * w; }`,l_=r=>ho+(r?gf:"")+(r===1?"uniform vec3 uPO, uPOn[8], uPAm[8]; uniform mat3 uPR;":r===2?"uniform float uCM, uCK;":"")+`
uniform vec3 uOn, uAmb; uniform float uHurt, uFade, uWet, uZ;
in vec3 vP, vN, vO, vR; in vec4 vC;
out vec4 o;
void main() {
${r===1?`  if (vC.a > .4 && vC.a < .6) {
    vec3 G = normalize(vN), V = uCam - vP, s, al, n; float d = length(V), r, em; V /= d;
    vec3 g0 = uPR * normalize(vR), p0 = uPR * vO + uPO;
    material(0., g0, p0, 1., al, n, r, em);
    vec3 N = normalize(G + (n - g0) * .8);
    int k = abs(g0.x) > abs(g0.z) ? (g0.x > 0. ? 0 : 2) : (g0.z > 0. ? 4 : 6);
    float h = clamp((p0.y - 5.) / 3.2, 0., 1.);
    vec3 b = (mix(uPOn[k], uPOn[k + 1], h) * uPow * uZ * gloom(vP) + mix(uPAm[k], uPAm[k + 1], h) * 1.6) * key(vP, G);
    vec3 c = al * lit(vP, N, G, V, r, b, s) * 1.55 + s;
    o = vec4(haze(c, d), 1.);
    return;
  }`:""}
  if (uFade > 0. && vn(vO * 14.) < uFade) discard;
  vec3 V = uCam - vP;
  float d = length(V);
  V /= d;
  vec3 G = normalize(vN + vec3(1e-5, 2e-5, 1e-5));
  float e = .004;
  float n0 = vn(vO * 46.) + .6 * vn(vO * vec3(120., 60., 120.)) + .5 * vn(vO * 15.);
  vec3 g = vec3(vn(vO * 46. + vec3(.35, 0, 0)) + .6 * vn(vO * vec3(120., 60., 120.) + vec3(.4, 0, 0)), vn(vO * 46. + vec3(0, .35, 0)) + .6 * vn(vO * vec3(120., 60., 120.) + vec3(0, .4, 0)), vn(vO * 46. + vec3(0, 0, .35)) + .6 * vn(vO * vec3(120., 60., 120.) + vec3(0, 0, .4))) + .5 * vn(vO * 15.) - n0;
  vec3 N = normalize(G - (g - G * dot(g, G)) * ${r===3?"1.5":r?"1.15":".55"});
  vec3 alb = pow(vC.rgb, vec3(2.2)) * (.72 + .38 * n0);
  ${r===3?"float bl = vn(vO * 7.) * .55 + vn(vO * 23.) * .45, lum = dot(vC.rgb, vec3(.33)); vec3 cr = vO * vec3(9., 4., 9.) + .6 * vn(vO * 5.); float ck = smoothstep(.0, .035, abs(vn(cr) - .5)) * smoothstep(.0, .05, abs(vn(cr * 2.7 + 4.) - .5)); alb *= mix(vec3(.40, .33, .26), vec3(1.05), smoothstep(.2, .75, bl)); alb *= .35 + .65 * ck; alb = mix(alb, alb * vec3(.55, .7, .4), smoothstep(.55, .8, vn(vO * 2.3 + 9.)) * .8) * .72;":r?"float bl = vn(vO * 9.) * .6 + vn(vO * 27.) * .4; alb *= mix(vec3(.42, .36, .33), vec3(.95, .93, .86), smoothstep(.25, .75, bl)); alb *= .55 + .45 * smoothstep(.02, .22, abs(vn(vO * vec3(34., 70., 34.)) - .5));"+(r===2?"alb *= 1.7;":""):""}
  float vein = smoothstep(.06, .0, abs(vn(vO * 11.) - .5)) * smoothstep(.4, .7, vn(vO * 3.));
  alb = mix(alb, alb * vec3(.45, .32, .42), vein * .7);
  float eye = vC.a < .3 ? 1. : 0.;
  ${r===2?"if (uCK > .01 && eye < .5) { vec3 wa, wn; float wr, we; vec3 g0 = abs(G.y) > .72 ? vec3(0., sign(G.y), 0.) : abs(G.x) > abs(G.z) ? vec3(sign(G.x), 0., 0.) : vec3(0., 0., sign(G.z)); material(uCM, g0, vP, 1., wa, wn, wr, we); float k = uCK * (vC.a > .85 ? .4 : 1.) * smoothstep(-.12, .25, uCK * 1.3 - vn(vO * 7.) * .5); alb = mix(alb, wa * .62, k); N = normalize(mix(N, normalize(G + (wn - g0) * .7), k)); }":""}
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
}`,c_=ho+`
uniform sampler2D tOn, tAmb; uniform vec3 uOn, uAmb, uWk; uniform float uZP[12];
in vec3 vP;
out vec4 o;
void main() {
  vec3 V = uCam - vP;
  float d = length(V);
  V /= d;
  vec2 q = vP.xz;
  vec2 k = vec2(vn(vec3(q * 1.7, uTime * .5)) - .5, vn(vec3(q * 1.7 + 9., uTime * .5)) - .5) * .10 + vec2(vn(vec3(q * 6., uTime * 1.1)) - .5, vn(vec3(q * 6. + 5., uTime * 1.1)) - .5) * .06;
  { vec2 e = q - uWk.xy; float r = length(e) + .01; k += e / r * (sin(r * 5.5 - uTime * 6.) + .5 * sin(r * 11. - uTime * 9.)) * exp(-r * .42) * .13 * uWk.z; }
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
}`,h_=`
in float rnd; uniform vec3 uCam; uniform float uTime, uH; out float vD; out vec3 vP;
void main() { vec3 p = position * 14. + vec3(sin(uTime * .13 + rnd * 40.), -uTime * .05 * (.3 + rnd) , cos(uTime * .11 + rnd * 70.)) ; p = mod(p - uCam + 7., 14.) - 7. + uCam; vP = p; vec4 q = viewMatrix * vec4(p, 1.); vD = -q.z; gl_Position = projectionMatrix * q; gl_PointSize = clamp(uH * .0045 * (.5 + rnd) / max(-q.z, .3), 1., 5.); }`,u_=ho+`
in float vD; in vec3 vP; out vec4 o;
void main() { vec3 L = vP - uFP; float d = length(L); float c = dot(L / d, uFD); float k = (smoothstep(.80, .95, c) * .3 + smoothstep(.94, .99, c)) / (1. + d * d * .16) * uFC.r * .05; if (k < .004) discard; o = vec4(uFC / max(uFC.r, .01) * k, 1.); }`,f_="out vec2 v; void main() { v = uv; gl_Position = vec4(position.xy, 0., 1.); }",d_="precision highp float; uniform sampler2D t; uniform vec2 px; uniform float cut; in vec2 v; out vec4 o; void main() { vec3 c = vec3(0.); float w = 0.; for (int i = -6; i <= 6; i++) { float k = exp(-float(i * i) * .07); vec3 q = texture(t, v + px * float(i) * 1.5).rgb; float l = max(q.r, max(q.g, q.b)); if (!(l < 1e3)) { q = vec3(0.); l = 0.; } c += q * (cut > 0. ? smoothstep(cut, cut * 2.4, l) : 1.) * k; w += k; } o = vec4(min(c / w, vec3(8.)), 1.); }",p_=`precision highp float;
uniform sampler2D t, tG, tG2; uniform vec2 res; uniform float uTime, uHit, uTrip2, uGain, uFadeK, uFear, uVhs, uTire; uniform vec4 uLens[5];
in vec2 v; out vec4 o;
float r1(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
vec3 tone(vec3 x) { x = max(x, 0.); vec3 a = x * (x * 2.51 + .03), b = x * (x * 2.43 + .59) + .14; return clamp(a / b, 0., 1.); }
void main() {
  vec2 u = v, c = v - .5;
  u += c * dot(c, c) * .035;
  float m = uTrip2;
  for (int i = 0; i < 5; i++) if (uLens[i].z > 0.) { vec2 e = (v - uLens[i].xy) * vec2(res.x / res.y, 1.); e.y *= e.y > 0. ? .55 : 1.; float r = length(e) / uLens[i].z; if (r < 1.) u -= e * vec2(res.y / res.x, 1.) * (1.5 * sqrt(1. - r * r)) * uLens[i].w; else { float t = smoothstep(uLens[i].z * .6, 0., abs(e.x)) * step(0., e.y) * smoothstep(.5, 0., e.y); u.x -= e.x * t * .8 * uLens[i].w; } }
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
  if (!(q.r + q.g + q.b < 1e4)) q = vec3(0.);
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
}`,A0=()=>new Ut,Jc=class{constructor(t,e=0){let i=[{powerPreference:"high-performance"},{},{powerPreference:"low-power"}],n=null,s="",o=d=>{s=d.statusMessage||s};t.addEventListener("webglcontextcreationerror",o);for(let d of i)n||(n=t.getContext("webgl2",{alpha:!1,depth:!0,stencil:!1,antialias:!1,premultipliedAlpha:!0,preserveDrawingBuffer:!1,failIfMajorPerformanceCaveat:!1,...d}));if(t.removeEventListener("webglcontextcreationerror",o),!n){let d=null,g="";try{d=document.createElement("canvas").getContext("webgl");let m=d?.getExtension("WEBGL_debug_renderer_info");g=d?String(m&&d.getParameter(m.UNMASKED_RENDERER_WEBGL)||d.getParameter(d.RENDERER)):""}catch{}let v=new Error(`WebGL2 \u043D\u0435\u0442, WebGL1 ${d?"\u0435\u0441\u0442\u044C":"\u043D\u0435\u0442"}`);throw v.code="webgl2",v.one=d,v.why=s,v.gpu=g,v}let a=n.getExtension("WEBGL_debug_renderer_info");this.gpu=String(a&&n.getParameter(a.UNMASKED_RENDERER_WEBGL)||n.getParameter(n.RENDERER)),this.half=!!(n.getExtension("EXT_color_buffer_float")||n.getExtension("EXT_color_buffer_half_float")),this.lite=e||!this.half||/swiftshader|llvmpipe|software|basic render/i.test(this.gpu)?1:0;let l=this.r=new Mc({canvas:t,context:n,antialias:!1});this.bad=null,l.debug.onShaderError=(d,g,v,m)=>{this.bad||(this.bad=(d.getShaderInfoLog(v)||d.getShaderInfoLog(m)||d.getProgramInfoLog(g)||"\u0448\u0435\u0439\u0434\u0435\u0440").trim().slice(0,220))},l.outputColorSpace=Vn,l.autoClear=!1,l.info.autoReset=!1,this.scene=new Br,this.scene.matrixWorldAutoUpdate=!0,this.cam=new Ke(72,1,.06,160),this.cam.rotation.order="YXZ",this.cam.layers.enable(1),this.scene.add(this.cam),this.fcam=new Ke(74,1,.15,42),this.kcam=new Ke(104,1,.3,40),this.lines=620;let c=d=>{let g=new ki(d,d,{minFilter:ei,magFilter:ei});return g.depthTexture=new $s(d,d,_n),g};this.s1=c(this.lite?512:1024),this.s2=c(this.lite?256:512);let h=()=>new z;this.g={uCam:{value:h()},uFogC:{value:h()},uFP:{value:h()},uFD:{value:new z(0,0,-1)},uFC:{value:h()},uKP:{value:h()},uTime:{value:0},uTrip:{value:0},uUnder:{value:0},uPow:{value:1},uFM:{value:A0()},uKM:{value:A0()},uKW:{value:0},tShadow:{value:this.s1.depthTexture},tKey:{value:this.s2.depthTexture},uPL:{value:Array.from({length:4},()=>new Te)},uPC:{value:Array.from({length:4},h)},uDark:{value:Array.from({length:6},()=>new Te)},tA:{value:null},tB:{value:null},tOn:{value:null},tAmb:{value:null},uH:{value:600},uZP:{value:new Float32Array(12).fill(1)}},this.depth=new Qe({glslVersion:Mn,vertexShader:"void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"precision mediump float; out vec4 o; void main() { o = vec4(1.); }",side:He}),this.level=this.mat(n_,s_,{}),this.flat=new Zs;let u=(d={})=>new ki(8,8,{type:this.half?bs:$i,depthBuffer:!1,minFilter:ci,magFilter:ci,...d});this.main=u({depthBuffer:!0}),this.b=[u(),u(),u(),u()];let f=(d,g)=>{let v=new Br,m=new Qe({glslVersion:Mn,vertexShader:f_,fragmentShader:d,uniforms:g,depthTest:!1,depthWrite:!1}),p=new Me(new xn(2,2),m);return p.frustumCulled=!1,v.add(p),{s:v,u:g}};this.bl=f(d_,{t:{value:null},px:{value:new Ct},cut:{value:0}}),this.fx={t:{value:this.main.texture},tG:{value:this.b[1].texture},tG2:{value:this.b[3].texture},res:{value:new Ct},uTime:this.g.uTime,uHit:{value:0},uTrip2:{value:0},uGain:{value:1.25},uFadeK:{value:0},uFear:{value:0},uVhs:{value:1},uTire:{value:0},uLens:{value:Array.from({length:5},()=>new Te)}},this.post=f(p_,this.fx),this.beasts=[],this.size()}mat(t,e,i,n={}){return new Qe({glslVersion:Mn,defines:this.lite?{LITE:1}:{},vertexShader:t,fragmentShader:e,uniforms:{...this.g,...i},...n})}propMat(){return this.mat(r_,o_,{uOn:{value:new z},uAmb:{value:new z},uR:{value:new kt},uGlow:{value:0},uZ:{value:1}})}beastMat(t,e){return this.mat(a_(e),l_(e),{...e===2?{uCM:{value:0},uCK:{value:1}}:e?{uPO:{value:new z},uPR:{value:new kt},uPOn:{value:Array.from({length:8},()=>new z)},uPAm:{value:Array.from({length:8},()=>new z)}}:{},tBones:{value:t},uOn:{value:new z},uAmb:{value:new z},uZ:{value:1},uHurt:{value:0},uFade:{value:0},uWet:{value:.55}})}dropMat(t){return this.mat(t,ho+"in vec3 vP, vN; out vec4 o; void main() { vec3 V = uCam - vP, s, N = normalize(vN); float d = length(V); V /= d; vec3 l = lit(vP, N, N, V, .06, vec3(.02), s); float f = pow(1. - abs(dot(N, V)), 2.); o = vec4(haze(vec3(.42, .40, .30) * l * (.35 + .5 * f) + min(s * 1.6, vec3(1.2)), d), .30 + .55 * f); }",{},{transparent:!0,depthWrite:!1})}beastDepth(t){return new Qe({glslVersion:Mn,uniforms:{tBones:{value:t}},vertexShader:"precision highp float; in vec4 bi, bw;"+C0+"void main() { gl_Position = projectionMatrix * viewMatrix * (sk(bi, bw) * vec4(position, 1.)); }",fragmentShader:"precision mediump float; out vec4 o; void main() { o = vec4(1.); }",side:He})}water(t,e,i,n,s){let o=new xn(i-t,n-e);o.rotateX(-Math.PI/2),o.translate((t+i)/2,s,(e+n)/2);let a=new Me(o,this.mat("out vec3 vP; void main() { vP = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",c_,{uWk:{value:new z},uOn:{value:new z},uAmb:{value:new z}},{transparent:!0,side:He,depthWrite:!1}));return a.layers.set(1),this.scene.add(a),a}dust(){let e=new Float32Array(2700),i=new Float32Array(900);for(let o=0;o<900;o++)e[o*3]=Math.random(),e[o*3+1]=Math.random(),e[o*3+2]=Math.random(),i[o]=Math.random();let n=new Ee;n.setAttribute("position",new Et(e,3)),n.setAttribute("rnd",new Et(i,1));let s=new Go(n,this.mat(h_,u_,{},{blending:Yo,transparent:!0,depthWrite:!1}));s.frustumCulled=!1,s.layers.set(1),this.scene.add(s)}async tex(t){let e=new Image;return e.src=t,await e.decode(),e}async load(){let[t,e,i,n]=await Promise.all(["a","b","lm_on","lm_amb"].map(c=>this.tex(`img/${c}.webp${hr}`))),s=t.width,o=t.height/s,a=document.createElement("canvas");a.width=s,a.height=s;let l=a.getContext("2d",{willReadFrequently:!0});for(let[c,h]of[["tA",t],["tB",e]]){let u=new Uint8Array(s*s*4*o);for(let d=0;d<o;d++)l.clearRect(0,0,s,s),l.drawImage(h,0,-d*s),u.set(l.getImageData(0,0,s,s).data,d*s*s*4);let f=new Ys(u,s,s,o);f.wrapS=f.wrapT=Dr,f.magFilter=ci,f.minFilter=vn,f.generateMipmaps=!0,f.anisotropy=Math.min(8,this.r.capabilities.getMaxAnisotropy()),f.needsUpdate=!0,this.g[c].value=f}this.lm={};for(let[c,h]of[["tOn",i],["tAmb",n]]){let u=new hi(h);u.flipY=!1,u.generateMipmaps=!1,u.minFilter=u.magFilter=ci,u.needsUpdate=!0,this.g[c].value=u;let f=document.createElement("canvas");f.width=f.height=1024;let d=f.getContext("2d",{willReadFrequently:!0});d.drawImage(h,0,0,1024,1024),this.lm[c]=d.getImageData(0,0,1024,1024).data}}sample(t,e,i,n){let s=(Math.min(1023,Math.floor(e*1024))*1024+Math.min(1023,Math.floor(t*1024)))*4,o=(a,l)=>(a[s+l]/255)**2;i.set(o(this.lm.tOn,0),o(this.lm.tOn,1),o(this.lm.tOn,2)).multiplyScalar(ia.on*.56),n.set(o(this.lm.tAmb,0),o(this.lm.tAmb,1),o(this.lm.tAmb,2)).multiplyScalar(ia.amb)}size(t=innerWidth,e=innerHeight){let i=Math.round(Math.min(this.lite?Math.min(420,this.lines):this.lines,this.cap||9999,e*(devicePixelRatio||1))),n=Math.round(i*t/e);this.r.setSize(n,i,!1),this.main.setSize(n,i);let s=(o,a)=>o.setSize(Math.ceil(n/a),Math.ceil(i/a));s(this.b[0],3),s(this.b[1],3),s(this.b[2],12),s(this.b[3],12),this.fx.res.value.set(n,i),this.g.uH.value=i,this.cam.aspect=t/e,this.cam.updateProjectionMatrix(),this.w=n,this.h=i}shadow(t,e,i){let{r:n,scene:s}=this;t.updateMatrixWorld(),n.setRenderTarget(e),n.clear(),i?(s.overrideMaterial=this.depth,t.layers.set(0),n.render(s,t),s.overrideMaterial=null):(s.overrideMaterial=this.depth,t.layers.set(3),n.render(s,t),s.overrideMaterial=null),t.layers.set(2),n.render(s,t)}draw(){let{r:t,scene:e,cam:i,g:n,fcam:s,kcam:o}=this;t.info.reset(),i.updateMatrixWorld(),n.uCam.value.setFromMatrixPosition(i.matrixWorld),n.uFC.value.x>0&&(s.position.copy(n.uFP.value),s.lookAt(n.uFP.value.x+n.uFD.value.x,n.uFP.value.y+n.uFD.value.y,n.uFP.value.z+n.uFD.value.z),this.shadow(s,this.s1,!0),n.uFM.value.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse)),n.uKW.value>0&&(this.shadow(o,this.s2,!1),n.uKM.value.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),n.uKP.value.copy(o.position)),t.setClearColor(0,1),t.setRenderTarget(this.main),t.clear(),t.render(e,i);let a=(l,c,h,u,f)=>{this.bl.u.t.value=l.texture,this.bl.u.px.value.set(h/c.width,u/c.height),this.bl.u.cut.value=f,t.setRenderTarget(c),t.render(this.bl.s,this.flat)};a(this.main,this.b[0],1,0,.55),a(this.b[0],this.b[1],0,1,0),a(this.b[1],this.b[2],1,0,0),a(this.b[2],this.b[3],0,1,0),t.setRenderTarget(null),t.render(this.post.s,this.flat)}};var P0=7,ae=()=>(P0=P0*16807%2147483647)/2147483647,ji=r=>new Float32Array(Math.floor(r*22050)),ur=(r,t,e,i,n)=>{let s=Math.floor(t*22050),o=Math.min(r.length-s,Math.floor(i*6*22050));for(let a=0;a<o;a++)r[s+a]+=n*Math.exp(-a/22050/i)*Math.sin(2*Math.PI*e*a/22050)},Cs=(r,t,e,i,n)=>{let s=Math.floor(t*22050),o=Math.min(r.length-s,Math.floor(e*22050)),a=0;for(let l=0;l<o;l++)a+=(ae()*2-1-a)*n,r[s+l]+=a*i*(1-l/o)**2},pa=(r,t,e)=>{let i=0,n=0,s=0,o=0,a=new Float32Array(r.length);for(let l=0;l<r.length;l++){let c=2*Math.PI*(typeof t=="function"?t(l/22050):t)/22050,h=Math.sin(c)/(2*e),u=1+h,f=(h*r[l]-h*n+2*Math.cos(c)*s-(1-h)*o)/u;n=i,i=r[l],o=s,s=f,a[l]=f}return a},ma=(r,t,e)=>{for(let i=0;i<r.length;i++)r[i]+=(t[i]||0)*e;return r},ga=(r,t,e)=>{let i=r.length;for(let n=0;n<i;n++)r[n]*=Math.min(1,n/22050/t)*Math.min(1,(i-n)/22050/e);return r},En=(r,t)=>{let e=0;for(let i of r)e=Math.max(e,Math.abs(i));for(let i=0;i<r.length;i++)r[i]*=t/(e||1);return r},Kc=(r,t)=>{for(let e=0;e<r.length;e++)r[e]=Math.tanh(r[e]*t);return r},xf=(r,t,e,i)=>{let n=ji(r),s=.01;for(;s<r-.08;){let o=s/r,a=t+(e-t)*Math.sin(o*Math.PI*.8)**2,l=.4+.6*Math.sin(o*Math.PI);for(let[c,h,u]of[[310,1,.012],[735,.8,.008],[1240,.55,.006],[2150,.3,.004]])ur(n,s,c*i*(1+(ae()-.5)*.05+o*.12),u,h*l*(.6+ae()*.5));s+=1/a*(.75+ae()*.5)}return En(ga(n,.02,.12),.9)},yf=r=>{let t=ji(.34);for(let e=0;e<r;e++){let i=.005+ae()*.2*(e/r+.2),n=.5+ae()*.5;Cs(t,i,.006,n*1.6,.9),ur(t,i,900+ae()*1500,.006,n),ur(t,i,420+ae()*200,.012,n*.7)}return En(t,.95)},vf=(r,t)=>{let e=ji(t),i=0;for(let n=0;n<e.length;n++){let s=n/22050;i+=r*(.42+.58*Math.exp(-s*9))/22050,e[n]=Math.sin(2*Math.PI*i)*Math.exp(-s*5.2)*1.2}Cs(e,0,.06,1.1,.35),Cs(e,.02,.3,.5,.08);for(let n=0;n<9;n++)Cs(e,.08+ae()*.4,.02,.14*ae()+.04,.7);return En(Kc(e,1.5),.98)},I0=(r,t,e,i,n)=>{let s=ji(r),o=0;for(let l=0;l<s.length;l++){let c=l/22050,h=1+i*(ae()-.5)+.05*Math.sin(c*31);o+=t(c)*h/22050,s[l]=(o%1*2-1)*(o%2<1?1:.45)+(ae()*2-1)*n}let a=ji(r);for(let[l,c,h]of e)ma(a,pa(s,l,c),h);return a},m_=()=>{let r=I0(2,t=>46-t*6+Math.sin(t*5)*4,[[t=>260+120*Math.sin(t*2.4),4,1.4],[t=>760+260*Math.sin(t*1.7+1),6,.8],[2300,5,.25]],.5,.35);for(let t=0;t<r.length;t++)r[t]*=.6+.4*Math.sin(2*Math.PI*23*t/22050);return En(Kc(ga(r,.25,.6),3),.9)},g_=()=>{let r=ji(1.5);for(let[e,i]of[[1,0],[1.063,.02],[1.51,.05],[.497,0]]){let n=0;for(let s=Math.floor(i*22050);s<r.length;s++){let o=s/22050,a=(420+900*Math.min(1,o*3.2)-380*Math.max(0,o-.5))*e*(1+.035*Math.sin(2*Math.PI*17*o)+.02*(ae()-.5));n+=a/22050,r[s]+=(n%1*2-1)*.3}}let t=ji(1.5);for(let e=0;e<t.length;e++)t[e]=ae()*2-1;ma(r,pa(t,e=>1400+1800*Math.min(1,e*2),1.6),1.5);for(let e=0;e<r.length;e++)r[e]*=.72+.28*Math.sign(Math.sin(2*Math.PI*41*e/22050));return En(ga(Kc(pa(r,1500,.5),2.4),.012,.6),.95)},x_=()=>{let r=ji(2.2),t=ji(2.2);for(let i=0;i<t.length;i++){let n=i/22050;t[i]=(ae()*2-1)*(n<1?Math.sin(n*Math.PI)**1.5:.8*Math.sin((n-1)/1.2*Math.PI)**1.3)}ma(r,pa(t,i=>i<1?500+700*i:900-520*(i-1),3),1.6),ma(r,pa(t,1700,9),.8);let e=1.05;for(;e<2;)ur(r,e,140+ae()*60,.01,.16),e+=.02+ae()*.03;return En(r,.8)},y_=()=>{let r=ji(1.6);for(let t=0;t<34;t++){let e=Math.floor(ae()*1.35*22050),i=90+ae()*260,n=Math.floor((.03+ae()*.08)*22050),s=0;for(let o=0;o<n&&e+o<r.length;o++)s+=i*(1+2.2*(o/n)**2)/22050,r[e+o]+=Math.sin(2*Math.PI*s)*Math.sin(o/n*Math.PI)*(.4+ae()*.1)}return En(ga(r,.03,.3),.85)},v_=()=>{let r=ji(3),t=[[720,1150],[420,1900],[310,2200],[500,900],[330,760]];for(let e=0;e<6;e++){let i=82+e*17,n=ae()*9,s=[];for(let l=0;l<26;l++)s.push(t[Math.floor(ae()*5)]);let o=l=>s[Math.floor(l*6.5+n)%26],a=I0(3,l=>i*(1+.08*Math.sin(l*2.6+n)),[[l=>o(l)[0],7,1],[l=>o(l)[1],9,.7]],.12,.5);for(let l=0;l<a.length;l++){let c=l/22050;a[l]*=Math.max(0,Math.sin(Math.PI*((c*6.5+n)%1)))**.6*(Math.sin(c*1.7+e)>-.5?1:.1)}ma(r,a,1)}return En(ga(r,.3,.5),.85)},__=()=>{let r=vf(80,1.3);Cs(r,0,.35,1.6,.5);for(let t=0;t<26;t++){let e=.05+ae()**1.6*1;Cs(r,e,.02+ae()*.03,.5*(1-e),.3+ae()*.5),ae()<.4&&ur(r,e,300+ae()*900,.015,.25)}return En(Kc(r,1.6),.98)},M_=()=>{let r=ji(.8);Cs(r,0,.03,1.6,.95),Cs(r,.005,.1,.7,.7);for(let t=0;t<16;t++)ur(r,.02+ae()**1.5*.55,2600+ae()*5200,.02+ae()*.03,.16*ae()+.05);return ur(r,0,100,.06,.5),En(r,.8)},_f={creak:()=>[xf(1.1,22,60,1),xf(.8,40,95,1.25),xf(1.5,14,38,.72)],crack:()=>[yf(3),yf(5),yf(7)],stomp:()=>[vf(74,.8),vf(62,.9)],growl:()=>[m_()],shriek:()=>[g_()],breath:()=>[x_()],gurgle:()=>[y_()],mutter:()=>[v_()],breach:()=>[__()],pop:()=>[M_()]},L0=22050;var jc=class{constructor(){this.on=!0;try{this.on=localStorage.getItem("corner-mute")!=="1"}catch{}this.last={},this.ear={x:0,y:0,z:0,yaw:0},this.muf=1}wake(){if(this.ac){this.ac.resume?.();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ac=new t;this.master=e.createGain(),this.master.gain.value=this.on?.55:0;let i=e.createDynamicsCompressor();i.threshold.value=-10,i.ratio.value=9,i.attack.value=.002,this.master.connect(i).connect(e.destination),this.lp=e.createBiquadFilter(),this.lp.type="lowpass",this.lp.frequency.value=18e3,this.lp.connect(this.master),this.bus=e.createGain(),this.bus.connect(this.lp);let n=e.sampleRate*3.4,s=e.createBuffer(2,n,e.sampleRate);for(let c=0;c<2;c++){let h=s.getChannelData(c);for(let u=0;u<n;u++)h[u]=(Math.random()*2-1)*Math.pow(1-u/n,3.6)*Math.min(1,u/900)}this.rev=e.createConvolver(),this.rev.buffer=s,this.wet=e.createGain(),this.wet.gain.value=.5,this.bus.connect(this.rev).connect(this.wet).connect(this.lp),this.buf=e.createBuffer(1,e.sampleRate*2,e.sampleRate);let o=this.buf.getChannelData(0);for(let c=0;c<o.length;c++)o[c]=Math.random()*2-1;let a=(c,h,u,f,d)=>{let g=e.createGain(),v=e.createBiquadFilter();return g.gain.value=0,v.type=u,v.frequency.value=f,v.Q.value=d,h.forEach(m=>{let p=e.createOscillator();p.type=c,p.frequency.value=m,p.connect(v),p.start()}),v.connect(g).connect(this.lp),{g,k:v}};this.hum=a("sawtooth",[100,200.6],"bandpass",420,3),this.dark=a("sawtooth",[41,43.4,61.7],"lowpass",170,1),this.low=a("triangle",[55,82.4,110.3],"lowpass",260,1);let l=e.createBufferSource();l.buffer=this.buf,l.loop=!0,this.air={g:e.createGain(),k:e.createBiquadFilter()},this.air.k.type="bandpass",this.air.k.frequency.value=500,this.air.k.Q.value=.4,this.air.g.gain.value=0,this.clips={},Object.keys(_f).forEach((c,h)=>setTimeout(()=>{this.clips[c]=_f[c]().map(u=>{let f=e.createBuffer(1,u.length,L0);return f.getChannelData(0).set(u),f})},60+h*70)),l.connect(this.air.k).connect(this.air.g).connect(this.lp),l.start()}hush(t){this.ac&&(t?this.ac.suspend():this.ac.resume())?.catch?.(()=>{})}toggle(){this.on=!this.on;try{localStorage.setItem("corner-mute",this.on?"":"1")}catch{}return this.on&&this.wake(),this.master&&this.master.gain.setTargetAtTime(this.on?.55:0,this.ac.currentTime,.05),this.on}set(t,e,i=.4){let n=this[t];n&&Math.abs((this.last[t]??-1)-e)>.001&&(this.last[t]=e,n.g.gain.setTargetAtTime(e,this.ac.currentTime,i))}under(t){this.ac&&this.last.under!==t&&(this.last.under=t,this.lp.frequency.setTargetAtTime(t?480:18e3,this.ac.currentTime,.08))}out(t){if(!t||!this.ac.createStereoPanner)return this.bus;let e=this.ac.createStereoPanner();return e.pan.value=Math.max(-1,Math.min(1,t)),e.connect(this.bus),e}tone(t,e,i,n="square",s=.1,o=0,a=0){if(!this.ac||!this.on||s<.002)return;let l=this.ac,c=l.createOscillator(),h=l.createGain(),u=l.currentTime+e;c.type=n,c.frequency.setValueAtTime(t,u),a&&c.frequency.exponentialRampToValueAtTime(a,u+i),h.gain.setValueAtTime(s,u),h.gain.exponentialRampToValueAtTime(8e-4,u+i),c.connect(h).connect(this.out(o)),c.start(u),c.stop(u+i)}noise(t,e,i,n,s=n,o=0,a=.004,l=.9){if(!this.ac||!this.on||i<.002)return;let c=this.ac,h=c.createBufferSource(),u=c.createBiquadFilter(),f=c.createGain(),d=c.currentTime+t;h.buffer=this.buf,h.loop=!0,u.type="bandpass",u.Q.value=l,u.frequency.setValueAtTime(n,d),u.frequency.exponentialRampToValueAtTime(s,d+e),f.gain.setValueAtTime(1e-4,d),f.gain.exponentialRampToValueAtTime(i,d+a),f.gain.exponentialRampToValueAtTime(1e-4,d+e),h.connect(u).connect(f).connect(this.out(o)),h.start(d,Math.random()),h.stop(d+e)}at(t,e,i=1,n){let s=Math.hypot(e.x-this.ear.x,(e.y-this.ear.y)*1.5,e.z-this.ear.z);if(s>60)return;let o=Math.atan2(e.x-this.ear.x,e.z-this.ear.z)-this.ear.yaw,a=i/(1+s*.28+s*s*.012);this.play(t,a,-Math.sin(o)*Math.min(1,s/2)*.85,n)}clip(t,e,i=1,n=1){let s=this.clips?.[t];if(!s||!this.on)return;let o=e?Math.hypot(e.x-this.ear.x,(e.y-this.ear.y)*1.3,e.z-this.ear.z):0;if(o>60)return;let a=i/(1+o*.13+o*o*.006);if(this.live=this.live||0,a<.015||this.live>22)return;let l=this.ac,c=l.createBufferSource(),h=l.createGain(),u=e?Math.atan2(e.x-this.ear.x,e.z-this.ear.z)-this.ear.yaw:0;c.buffer=s[Math.floor(Math.random()*s.length)],c.playbackRate.value=n,h.gain.value=a;let f=h;if(o>7){let d=l.createBiquadFilter();d.type="lowpass",d.frequency.value=Math.max(500,9e3-o*240),h.connect(d),f=d}c.connect(h),f.connect(this.out(e?-Math.sin(u)*Math.min(1,o/2)*.85:0)),this.live++,c.onended=()=>{this.live--},c.start()}play(t,e=1,i=0,n){if(!this.ac||!this.on)return;let s=this.tone.bind(this),o=this.noise.bind(this),a=Math.random;({step:()=>{let c={soft:[420,200,.05],hard:[1500,700,.06],wood:[700,300,.08],metal:[2200,1200,.06]}[n]||[420,200,.05];s(66+a()*16,0,.08,"triangle",.13*e),o(0,.06,c[2]*e,c[0],c[1]),n==="metal"&&s(520+a()*90,0,.07,"triangle",.02*e)},foot:()=>{if(n==="stool")for(let c=0;c<2;c++)s(900+a()*500,c*.06,.03,"square",.09*e,i,300),o(c*.06,.03,.25*e,2400,1500,i);else if(n==="dust")s(700+a()*300,0,.03,"sine",.05*e,i,500);else{let c=n==="boss"?1.9:n==="listener"?1.3:1;s((62+a()*8)/Math.sqrt(c),0,.3,"sine",e*1.3*c,i,27),s(118,0,.07,"triangle",e*.6,i,45),o(.01,.16,e*.7,240,90,i),n==="boss"&&o(.02,.25,e*.25,5200,3600,i,.01,6)}},dig:()=>{let c={soft:[700,300],hard:[1900,800],wood:[900,350],metal:[2600,1500]}[n]||[800,300];s(130+a()*40,0,.07,"triangle",.22*e,i,60),o(0,.07,.32*e,c[0]*(.85+a()*.3),c[1],i),n==="metal"&&s(780+a()*200,0,.16,"triangle",.06*e,i)},crush:()=>{let c={soft:900,hard:1500,wood:1100,metal:2100}[n]||900;o(0,.22,.55*e,c,180,i),s(110,0,.2,"triangle",.35*e,i,38);for(let h=0;h<4;h++)o(.06+h*.05*a(),.04,.16*e,1800+a()*1800,900,i)},place:()=>{s(170,0,.08,"triangle",.3*e,i,80),o(0,.05,.22*e,n==="metal"?2400:1e3,400,i)},pick:()=>{s(520,0,.06,"triangle",.09*e),s(780,.05,.08,"triangle",.08*e)},craft:()=>{[392,523,659].forEach((c,h)=>s(c,h*.06,.14,"triangle",.12)),o(0,.1,.2,1500,500)},ui:()=>s(420,0,.04,"triangle",.09),no:()=>{s(170,0,.1,"square",.05),s(130,.09,.14,"square",.05)},click:()=>{o(0,.03,.3,3400,2e3),s(1400,0,.02,"square",.05)},swing:()=>o(0,.16,.16,500,1500,0,.05),hit:()=>{s(140,0,.16,"square",.3*e,i,50),o(0,.12,.6*e,900,200,i)},hurt:()=>{o(0,.12,.5,1300,300),s(190,0,.2,"sawtooth",.16,0,70)},bite:()=>{o(0,.22,.5*e,700,1900,i,.05),s(n==="boss"?60:160,.1,.3,"sawtooth",.22*e,i,50)},spot:()=>{if(n==="stool"){for(let c=0;c<5;c++)o(c*.045,.03,.5*e,2600,1300,i);s(300,0,.3,"sawtooth",.1*e,i,700)}else n==="boss"?([55,58,82].forEach(c=>s(c,0,2.2,"sawtooth",.28*e,i,c*.7)),o(0,1.6,.3*e,6e3,5e3,i,.3,5)):n==="swimmer"?([523,554,659].forEach((c,h)=>s(c,h*.11,.9,"sine",.12*e,i,c*.92)),o(0,.9,.2*e,900,2600,i,.3)):n==="listener"?([146,155,220].forEach(c=>s(c,0,1.3,"sawtooth",.16*e,i,c*1.4)),o(0,1,.2*e,500,1500,i,.3,3)):([98,104,147,155].forEach(c=>s(c,0,1.5,"sawtooth",.16*e,i,c*.7)),o(0,1.1,.3*e,300,2400,i,.7))},lose:()=>{for(let c=0;c<6;c++)o(c*.13+a()*.05,.11,.2*e,1800+a()*2600,1200+a()*1800,i,.03,4)},death:()=>{o(0,.7,.5*e,1700,160,i),s(n==="stool"?420:220,0,.8,"sawtooth",.18*e,i,45)},peel:()=>o(0,.3,.5*e,3200,1500,i,.08,2),zap:()=>{for(let c=0;c<4;c++)o(c*.05,.04,.5*e,4200,2400,i,.002,2),s(100,c*.05,.04,"square",.15*e,i)},squeak:()=>{s(1500,0,.09,"sine",.16*e,i,2300),s(2100,.1,.1,"sine",.14*e,i,1600)},alarm:()=>{for(let c=0;c<4;c++)s(2300,c*.11,.07,"sine",.22*e,i,2900)},staple:()=>{o(0,.05,.6*e,2600,900,i),s(420,0,.05,"square",.2*e,i,120)},empty:()=>s(900,0,.03,"square",.06),door:()=>{s(150,0,.5,"sawtooth",.05*e,i,230),o(.32,.08,.4*e,500,200,i)},bash:()=>{s(80,0,.3,"sine",.8*e,i,30),o(0,.16,.7*e,700,150,i),s(210,0,.08,"square",.16*e,i,80)},eat:()=>{for(let c=0;c<3;c++)o(c*.13,.07,.3,1400,600);s(330,.4,.2,"triangle",.08,0,440)},token:()=>{s(1320,0,.12,"triangle",.13),s(1760,.07,.3,"triangle",.12)},vend:()=>{s(100,0,.5,"sawtooth",.08,0,130),o(.45,.16,.6,500,160),s(90,.45,.2,"triangle",.4,0,45)},photo:()=>{o(0,.04,.5,4e3,2500),o(.09,.07,.4,2600,1200),s(1900,.2,.5,"sine",.03,0,3800)},splash:()=>{o(0,.5,.5*e,900,2600,i,.01),o(.1,.7,.25*e,2200,500,i,.05)},bub:()=>s(260+a()*200,0,.12,"sine",.1,0,640),siren:()=>{for(let c=0;c<3;c++)s(392,c*1.1,.55,"sawtooth",.07*e,0,523),s(523,c*1.1+.55,.5,"sawtooth",.07*e,0,392)},off:()=>{s(120,0,.5,"square",.12,0,32),o(0,.08,.5,1800),s(60,.1,2.2,"sine",.5,0,26)},lamps:()=>{for(let c=0;c<5;c++)o(c*.16+a()*.08,.03,.3,5e3,3e3),s(100,c*.16,.1,"square",.05)},gong:()=>[131,196,262,330].forEach((c,h)=>s(c,h*.05,1.8,"triangle",.16)),good:()=>[392,494,587,784].forEach((c,h)=>s(c,h*.1,.35,"triangle",.14)),sting:()=>{[880,932,1244].forEach(c=>s(c,0,.6,"sawtooth",.1,0,c*.9)),o(0,.4,.22,3200,900)},thud:()=>{s(70,0,.4,"sine",.7*e,i,28),o(0,.2,.5*e,500,120,i)},knock:()=>{for(let c=0;c<3;c++)s(140,c*.42,.16,"square",.3*e,i,50),o(c*.42,.12,.5*e,900,200,i)},whisper:()=>{for(let c=0;c<7;c++)o(c*.13+a()*.05,.11,.12*e,1800+a()*2600,1200+a()*1800,i,.03,4)},heart:()=>{s(52,0,.14,"sine",.5*e,0,36),s(47,.17,.16,"sine",.4*e,0,32)},motor:()=>{s(74+a()*6,0,.16,"sawtooth",.13*e,i,62),o(0,.1,.12*e,300,160,i)},drill:()=>{s(210,0,.12,"sawtooth",.12*e,i,190),o(0,.12,.2*e,2200,1800,i,.01,3)},radio:()=>{let c=[523,494,440,392,440,494,523,392,349,392,440,330],h=Math.floor(performance.now()/330)%c.length;s(c[h],0,.3,"triangle",.2*e,i),s(c[h]/2,0,.3,"square",.04*e,i),o(0,.3,.04*e,3e3,2600,i)},lift:()=>{s(48,0,1.4,"sawtooth",.16*e,i,66),o(0,1.3,.1*e,260,380,i,.3)},ding:()=>{s(1046,0,1.2,"sine",.2*e,i),s(784,.3,1.5,"sine",.2*e,i)},portal:()=>{s(300,0,.5,"sine",.2,0,1200),s(450,.05,.5,"sine",.12,0,1700),o(0,.5,.15,600,3800,0,.2)},win:()=>[523,659,784,1047,784,1047,1319].forEach((c,h)=>s(c,h*.16,.7,"triangle",.16)),beep:()=>s(1240,0,.08,"square",.06*e,i),scream:()=>{[610,653,927,1310].forEach((c,h)=>s(c,0,.9,"sawtooth",.13,h%2?.4:-.4,c*.55)),o(0,.9,.6,2600,900,0,.003,.5),s(82,0,1,"sawtooth",.3,0,36)},cast:()=>{o(0,.3,.15,1200,3e3,0,.05)},sub:()=>{s(44,0,3.2,"sine",.7*e,0,29),s(47.5,.1,3,"triangle",.22*e,0,31),o(0,2.6,.12*e,180,420,0,1.4,2)},bell:()=>{for(let c=0;c<16;c++)s(1180,(n||0)*1+c*.045,.06,"sine",.22*e,i),s(1475,(n||0)*1+c*.045+.02,.05,"sine",.16*e,i)},knock1:()=>{s(210+a()*60,0,.06,"triangle",.5*e,i,110),o(0,.05,.4*e,1500,700,i)},huff:()=>{let c=n||0;o(0,.3-c*.08,.1*e,1500,2600,0,.1,1.2),o(.34-c*.1,.36-c*.08,.15*e,1500,620,0,.05,1.1),s(150,.36-c*.1,.22,"sawtooth",.01*e,0,92)},gasp:()=>{o(0,.55,.22*e,900,3200,0,.32,1.6),o(.62,.6,.2*e,1700,480,0,.04,1.1)},hush1:()=>{let c=a()<.5?-.95:.95;for(let h=0;h<9;h++){let u=h*.105+a()*.05;o(u,.09,.1*e,2200+a()*2600,1500+a()*2200,c,.02,3.5),a()<.5&&o(u+.03,.05,.07*e,6200,5e3,c,.01,5)}},rumble:()=>{s(46,0,.55,"sine",.9*e,i,24),s(31,0,.7,"sine",.7*e,i,21),o(.01,.22,.35*e,150,60,i,.006,.8),o(.05,.5,.06*e,3200,2200,i,.08,2)},tap:()=>{o(0,.025,.5*e,2600+a()*1200,1500,i,.002,2),s(320+a()*160,0,.03,"triangle",.22*e,i,140)},rustle:()=>{for(let c=0;c<9;c++)o(c*.09+a()*.06,.16,.16*e,900+a()*2200,500+a()*900,i,.04,1.4);s(58,0,1,"sine",.3*e,i,40)},drip:()=>{s(900+a()*500,0,.05,"sine",.14*e,i,2100),o(0,.03,.08*e,2600,1800,i)},swim:()=>{o(0,.5,.12*e,500,1300,0,.2)},drag:()=>{o(0,.22,.34*e,300+a()*160,190,i,.05,2.5),s(92+a()*30,0,.2,"sawtooth",.05*e,i,70)},latch:()=>{o(0,.03,.5*e,2600,1400,i),s(240,0,.06,"square",.12*e,i,90),o(.07,.04,.35*e,1800,800,i)},page:()=>o(0,.16,.16,2600,4200,0,.04,1)})[t]?.()}};var Qc={nv:22183,nt:43782,bones:[["hips",-1,[0,1.88,-.78],[0,2.15,-.45]],["sp1",0,[0,2.15,-.45],[0,2.48,-.05]],["sp2",1,[0,2.48,-.05],[0,2.72,.38]],["chest",2,[0,2.72,.38],[0,2.8,.78]],["nk1",3,[0,2.8,.78],[0,2.78,1.1]],["nk2",4,[0,2.78,1.1],[0,2.66,1.4]],["nk3",5,[0,2.66,1.4],[0,2.5,1.66]],["head",6,[0,2.5,1.66],[0,2.46,1.9]],["jaw",7,[0,2.24,1.74],[0,1.72,1.98]],["a0L",3,[.46,2.78,.42],[.98,1.92,.12]],["a1L",9,[.98,1.92,.12],[1.16,1.08,.55]],["a2L",10,[1.16,1.08,.55],[1.1,.36,.86]],["a3L",11,[1.1,.36,.86],[1.1,.12,1.12]],["f00L",12,[.9943,.12,1.02],[.8576,.25,1.1177]],["f01L",13,[.8576,.25,1.1177],[.7502,.15,1.1945]],["f02L",14,[.7502,.15,1.1945],[.6591,.03,1.2597]],["f10L",12,[1.0591,.12,1.1],[.9772,.25,1.3472]],["f11L",16,[.9772,.25,1.3472],[.9128,.15,1.5414]],["f12L",17,[.9128,.15,1.5414],[.8582,.03,1.7062]],["f20L",12,[1.0896,.12,1.1],[1.0661,.25,1.3931]],["f21L",19,[1.0661,.25,1.3931],[1.0477,.15,1.6233]],["f22L",20,[1.0477,.15,1.6233],[1.032,.03,1.8187]],["f30L",12,[1.122,.12,1.1],[1.1689,.25,1.3732]],["f31L",22,[1.1689,.25,1.3732],[1.2057,.15,1.5879]],["f32L",23,[1.2057,.15,1.5879],[1.237,.03,1.77]],["f40L",12,[1.153,.12,1.1],[1.2455,.25,1.3071]],["f41L",25,[1.2455,.25,1.3071],[1.3182,.15,1.4698]],["f42L",26,[1.3182,.15,1.4698],[1.3798,.03,1.6079]],["l0L",0,[.3,1.8,-.82],[.52,1.1,-.3]],["l1L",28,[.52,1.1,-.3],[.5,.52,-.98]],["l2L",29,[.5,.52,-.98],[.5,.1,-.7]],["l3L",30,[.5,.1,-.7],[.5,.05,-.32]],["a0R",3,[-.46,2.78,.42],[-.98,1.92,.12]],["a1R",32,[-.98,1.92,.12],[-1.16,1.08,.55]],["a2R",33,[-1.16,1.08,.55],[-1.1,.36,.86]],["a3R",34,[-1.1,.36,.86],[-1.1,.12,1.12]],["f00R",35,[-.9943,.12,1.02],[-.8576,.25,1.1177]],["f01R",36,[-.8576,.25,1.1177],[-.7502,.15,1.1945]],["f02R",37,[-.7502,.15,1.1945],[-.6591,.03,1.2597]],["f10R",35,[-1.0591,.12,1.1],[-.9772,.25,1.3472]],["f11R",39,[-.9772,.25,1.3472],[-.9128,.15,1.5414]],["f12R",40,[-.9128,.15,1.5414],[-.8582,.03,1.7062]],["f20R",35,[-1.0896,.12,1.1],[-1.0661,.25,1.3931]],["f21R",42,[-1.0661,.25,1.3931],[-1.0477,.15,1.6233]],["f22R",43,[-1.0477,.15,1.6233],[-1.032,.03,1.8187]],["f30R",35,[-1.122,.12,1.1],[-1.1689,.25,1.3732]],["f31R",45,[-1.1689,.25,1.3732],[-1.2057,.15,1.5879]],["f32R",46,[-1.2057,.15,1.5879],[-1.237,.03,1.77]],["f40R",35,[-1.153,.12,1.1],[-1.2455,.25,1.3071]],["f41R",48,[-1.2455,.25,1.3071],[-1.3182,.15,1.4698]],["f42R",49,[-1.3182,.15,1.4698],[-1.3798,.03,1.6079]],["l0R",0,[-.3,1.8,-.82],[-.52,1.1,-.3]],["l1R",51,[-.52,1.1,-.3],[-.5,.52,-.98]],["l2R",52,[-.5,.52,-.98],[-.5,.1,-.7]],["l3R",53,[-.5,.1,-.7],[-.5,.05,-.32]],["t0",1,[.1,2.66,-.3],[.42,3.28,-.62]],["t1",55,[.42,3.28,-.62],[.62,3.66,.12]],["t2",56,[.62,3.66,.12],[.5,3.4,.92]],["t3",57,[.5,3.4,.92],[.46,3.24,1.16]],["f00T",58,[.3811,3.24,1.16],[.2726,3.2568,1.3043]],["f01T",59,[.2726,3.2568,1.3043],[.1874,3.1591,1.3345]],["f02T",60,[.1874,3.1591,1.3345],[.1151,3.021,1.3187]],["f10T",58,[.4275,3.24,1.16],[.353,3.1756,1.4126]],["f11T",62,[.353,3.1756,1.4126],[.2945,3.0141,1.5279]],["f12T",63,[.2945,3.0141,1.5279],[.2449,2.8218,1.5843]],["f20T",58,[.4545,3.24,1.16],[.4402,3.1489,1.4482]],["f21T",65,[.4402,3.1489,1.4482],[.429,2.9664,1.5915]],["f22T",66,[.429,2.9664,1.5915],[.4195,2.7563,1.6716]],["f30T",58,[.4819,3.24,1.16],[.5353,3.1619,1.4308]],["f31T",68,[.5353,3.1619,1.4308],[.5772,2.9897,1.5603]],["f32T",69,[.5772,2.9897,1.5603],[.6128,2.7884,1.6288]],["f40T",58,[.5078,3.24,1.16],[.6028,3.202,1.3773]],["f41T",71,[.6028,3.202,1.3773],[.6775,3.0613,1.4649]],["f42T",72,[.6775,3.0613,1.4649],[.7408,2.8866,1.4978]],["s0a",2,[.3,2.34,.42],[.4,1.98,.46]],["s0b",74,[.4,1.98,.46],[.41,1.64,.56]],["s1a",2,[-.34,2.3,.3],[-.46,1.94,.34]],["s1b",76,[-.46,1.94,.34],[-.472,1.6,.44]],["s2a",1,[.33,2.1,-.1],[.49,1.74,-.06]],["s2b",78,[.49,1.74,-.06],[.506,1.4,.04]],["s3a",1,[-.28,1.98,-.26],[-.38,1.62,-.22]],["s3b",80,[-.38,1.62,-.22],[-.39,1.28,-.12]],["s4a",2,[.02,2.1,.05],[.02,1.74,.09]],["s4b",82,[.02,1.74,.09],[.02,1.4,.19]],["s5a",0,[-.08,1.8,-.58],[-.03,1.44,-.54]],["s5b",84,[-.03,1.44,-.54],[-.025,1.1,-.44]]]};var ot=(r=0,t=0,e=0)=>new z(r,t,e),pn=()=>new Ve,_a=()=>new Ut,jn=Qc.bones,Mf=jn.length,Gi=Object.fromEntries(jn.map((r,t)=>[r[0],t])),Qi=jn.map(r=>ot(...r[2])),ya=jn.map(r=>ot(...r[3])),ze=ot(),mi=ot(),$n=ot(),HT=ot(),Is=ot(),An=ot(),va=ot(),Bt=ot(),Jn=ot(),xa=ot(),bf=ot(),Ei=ot(),uo=ot(),D0=ot(0,1,0),po=_a(),fr=_a(),z0=pn(),N0=pn(),w_=new ui,th=(r,t,e,i)=>(An.copy(r).normalize(),Is.crossVectors(An,t),Is.lengthSq()<1e-6&&Is.set(1,0,0).cross(An),Is.normalize(),va.crossVectors(Is,An),i.makeBasis(Is,An,va).setPosition(e)),Ps=(r,t,e)=>(An.copy(t).normalize(),va.copy(r).addScaledVector(An,-r.dot(An)).normalize(),Is.crossVectors(An,va),e.setFromRotationMatrix(po.makeBasis(Is,An,va))),Kn=(r,t,e)=>Math.max(t,Math.min(e,r)),wf=r=>(r=Kn(r,0,1),r*r*(3-2*r)),fo=r=>Math.atan2(Math.sin(r),Math.cos(r)),Sf=[],Ma=(r,t,e,i,n,s,o,a,l)=>{let c=t.map(p=>Gi[p+i]),h=Qi[c[0]],u=ya[c[2]],f=th(ze.subVectors(u,h),n,h,_a()),d=f.clone().invert(),g=h.distanceTo(u),v=[Qi[c[1]],Qi[c[2]]].map(p=>p.clone().applyMatrix4(d)),m=c.map(p=>Qi[p].distanceTo(ya[p]));Sf.push({name:r,s:c,end:Gi[e+i],up:jn[c[0]][1],H0:h,wr:Qi[Gi[e+i]],pole:n,contact:s,q0:Ps(o,a,pn()).invert(),J:v,D0:g,len:m,all:m.reduce((p,y)=>p+y),inv:c.map(p=>th(ze.subVectors(ya[p],Qi[p]),n,Qi[p],_a()).invert()),fg:l.arm?[0,1,2,3,4].map(p=>{let y=[0,1,2].map(x=>Gi[`f${p}${x}${i}`]),_=ot().subVectors(ya[y[2]],Qi[y[0]]);return{i:y,ax:ot().crossVectors(_,a.clone().normalize()).normalize()}}):null,...l})};Ma("aL",["a0","a1","a2"],"a3","L",ot(1,0,-.35).normalize(),ot(1.1,0,1.1),ot(0,0,1),ot(0,-1,0),{side:1,g:0,arm:1});Ma("aR",["a0","a1","a2"],"a3","R",ot(-1,0,-.35).normalize(),ot(-1.1,0,1.1),ot(0,0,1),ot(0,-1,0),{side:-1,g:1,arm:1});Ma("lL",["l0","l1","l2"],"l3","L",ot(0,0,1),ot(.5,0,-.5),ot(0,0,1),ot(0,-1,0),{side:1,g:1});Ma("lR",["l0","l1","l2"],"l3","R",ot(0,0,1),ot(-.5,0,-.5),ot(0,0,1),ot(0,-1,0),{side:-1,g:0});Ma("T",["t0","t1","t2"],"t3","",ot(.3,1,-.2).normalize(),ot(.46,3.12,1.12),ot(0,-.55,.83),ot(0,-.83,-.55),{side:1,g:2,top:1});var S_=[0,1,2,3,4].map(r=>[0,1,2].map(t=>Gi[`f${r}${t}T`]));Sf[4].fg=S_.map(r=>({i:r,ax:ot().crossVectors(ot().subVectors(ya[r[2]],Qi[r[0]]),ot(0,-.83,-.55)).normalize()}));var T_=[0,1,2,3,4,5].map(r=>[Gi[`s${r}a`],Gi[`s${r}b`]]),U0=async()=>{let r=await fetch("img/beast.bin"+hr);if(!r.ok)throw da("beast",r);let t=await r.arrayBuffer(),e=Qc.nv,i=new Ee;return i.setAttribute("position",new Et(new Float32Array(t,0,e*3),3)),i.setAttribute("normal",new Et(new Int8Array(t,e*12,e*4),4,!0)),i.setAttribute("col",new Et(new Uint8Array(t,e*16,e*4),4,!0)),i.setAttribute("bi",new Et(new Uint8Array(t,e*20,e*4),4)),i.setAttribute("bw",new Et(new Uint8Array(t,e*24,e*4),4,!0)),i.setIndex(new Et(new Uint32Array(t,e*28,Qc.nt*3),1)),i},eh=class{constructor(t,e){this.G=t,this.R=t.R,this.u=new Float32Array(Mf*12),this.tex=new vs(this.u,Mf*3,1,fi,_i),this.mat=t.R.beastMat(this.tex),this.mesh=new Me(e,this.mat),this.sh=new Me(e,t.R.beastDepth(this.tex));for(let[i,n]of[[this.mesh,1],[this.sh,2]])i.frustumCulled=!1,i.matrixAutoUpdate=!1,i.layers.set(n),t.R.scene.add(i);this.W=jn.map(()=>_a()),this.L=Sf.map(i=>({l:i,p:ot(),q:pn(),from:ot(),to:ot(),q0:pn(),qt:pn(),t:1,hold:0,n:ot(0,1,0),fresh:1,curl:[0,0,0,0,0],ct:[0,0,0,0,0],mode:"walk",tip:ot(),w:0,J:[ot(),ot(),ot(),ot()],pole:ot()})),this.x=0,this.y=0,this.z=0,this.yaw=0,this.t=0,this.act="away",this.cool=1e9,this.vx=this.vz=this.vy=0,this.px=this.pz=0,this.turn=0,this.low=0,this.jaw=0,this.tilt=0,this.lean=0,this.look=1,this.tw=0,this.met=0,this.head=ot(0,-50,0),this.hd=ot(0,0,1),this.dark=[],this.show(0)}show(t){this.on=t,this.mesh.visible=this.sh.visible=!!t,t||(this.R.g.uKW.value=this.kw=0)}put(t,e,i,n){Object.assign(this,{x:t,y:e,z:i,yaw:n,px:t,pz:i,vx:0,vz:0});for(let s of this.L)s.fresh=1,s.mode="walk",s.w=0,s.t=1,s.ct.fill(0),s.curl.fill(0);this.low=0,this.sw=null,this.show(1)}loc(t,e,i,n){let s=Math.sin(this.yaw),o=Math.cos(this.yaw);return n.set(this.x+t*o+i*s,this.y+e,this.z-t*s+i*o)}pose(t){let e=this.G,i=this.W,n=e.eye,s=this.t+=t,o=1/Math.max(t,.004),a=(this.x-this.px)*o,l=(this.z-this.pz)*o,c=Math.min(1,t*7);this.vx+=(a-this.vx)*c,this.vz+=(l-this.vz)*c,this.px=this.x,this.pz=this.z;let h=this.sp=Math.hypot(this.vx,this.vz),u=e.world,f=u.roof(this.x,this.y+1.3,this.z,3.2)+1.3,d=this.forceLow??Kn((3.75-f)/1.1,0,1.15);this.low+=(d-this.low)*Math.min(1,t*4),Math.random()<t*(this.act==="hunt"?.9:.35)&&(this.tw=.22,this.d<16&&Math.random()<.6&&e.snd.clip("crack",this.head,.5,.7+Math.random()*.3)),this.tw=Math.max(0,this.tw-t),this.gait(t,h);let g=0,v=0;for(let D of this.L)if(!D.l.top&&D.t<1&&D.mode==="walk"){let U=Math.sin(D.t*Math.PI);g+=U,v+=U*D.l.side}this.sag=(this.sag||0)+(g-(this.sag||0))*Math.min(1,t*9),this.roll=(this.roll||0)+(v-(this.roll||0))*Math.min(1,t*7);let m=this.hunt=(this.hunt||0)+((this.act==="hunt"||this.act==="grab"?1:0)-(this.hunt||0))*Math.min(1,t*3),p=Math.sin(s*(1.5+m*2.4)),y=this.tw>0?Math.sin(s*58)*this.tw*3:0,_=-this.low*.78-this.sag*.055+p*.02-m*.06,x=Kn(this.turn,-1.4,1.4),M=(D,U,O,$)=>{let G=Gi[D],it=jn[G][1];z0.setFromEuler(w_.set(U,O,$,"YXZ")),po.makeRotationFromQuaternion(z0),ze.copy(Qi[G]),fr.makeTranslation(ze.x,ze.y,ze.z).multiply(po).multiply(po.makeTranslation(-ze.x,-ze.y,-ze.z)),it<0?i[G].makeRotationY(this.yaw).setPosition(this.x,this.y+_,this.z).multiply(fr):i[G].multiplyMatrices(i[it],fr)},S=this.lean;M("hips",this.low*.12,-x*.12,this.roll*.05),M("sp1",this.low*.1+p*.02,x*.1,-this.roll*.05+S*.12),M("sp2",this.low*.12,x*.14,-this.roll*.06+S*.16+y*.05),M("chest",-.05*m+p*.035,x*.12,-this.roll*.05+S*.18),ze.copy(Qi[Gi.head]).applyMatrix4(i[Gi.chest]),mi.subVectors(this.gaze||n,ze);let w=Kn(fo(Math.atan2(mi.x,mi.z)-this.yaw),-1.75,1.75),E=Kn(-Math.atan2(mi.y,Math.hypot(mi.x,mi.z)),-.7,1.1);this.ly=(this.ly||0)+(w*this.look-(this.ly||0))*Math.min(1,t*(this.tw>0?14:3.4)),this.lp=(this.lp||0)+(E*this.look-(this.lp||0))*Math.min(1,t*4);let T=Math.sin(s*.63)*.22*(1-m),b=this.tilt,C=this.nod||0,P=this.ext||0;M("nk1",-this.low*.18+this.lp*.2-P*.35,this.ly*.3,b*.22+S*.15),M("nk2",-this.low*.1+this.lp*.25+Math.sin(s*1.1)*.03+P*.2,this.ly*.3,b*.26+T*.3),M("nk3",this.lp*.25+C*.3,this.ly*.22,b*.26+T*.4),M("head",this.lp*.3+C*.4-.1,this.ly*.22,b*.5+T+y*.5),this.jaw+=((this.jawTo??0)+m*(.12+.1*Math.sin(s*13))-this.jaw)*Math.min(1,t*9),M("jaw",this.jaw-.34+p*.03,y*.2,0),T_.forEach(([D,U],O)=>{let $=1.3+O*.23,G=.1+Math.min(.5,h*.1)+m*.2,it=Math.sin(s*$*(1+m*2)+O*1.9);M(jn[D][0],it*G-h*.07,Math.cos(s*$*.7+O)*.2,Math.sin(s*$*.8+O*2)*G*.8),M(jn[U][0],-.2+Math.sin(s*$*1.7+O)*G*1.4,0,it*.2)}),this.head.copy(mi.set(0,2.46,1.86)).applyMatrix4(i[Gi.head]),this.hd.set(0,-.05,1).transformDirection(i[Gi.head]);for(let D of this.L)this.reach(D,t,m);let I=this.u;for(let D=0;D<Mf;D++){let U=i[D].elements,O=D*12;for(let $=0;$<3;$++)for(let G=0;G<4;G++)I[O+$*4+G]=U[G*4+$]}this.tex.needsUpdate=!0}plant(t,e,i,n,s){let o=this.G.world,a=this.y+1.05;ze.set(this.x,a,this.z),mi.set(e-this.x,0,i-this.z);let l=mi.length();mi.divideScalar(l||1);let c=o.first(ze,mi,l+.12);if(c&&t.l.arm){uo.copy(c.face.normal),uo.dot(mi)>0&&uo.negate(),uo.y=0,uo.normalize(),s.copy(uo);let g=1+Math.random()*1.1;$n.copy(c.point).addScaledVector(mi,-.3),$n.y=this.y+g;let v=o.first($n,mi,.8);return v?(n.copy(v.point),n.addScaledVector(s,.02),1):(n.copy(c.point),1)}let h=c?Math.max(.2,c.distance-.22)/l:1,u=this.x+(e-this.x)*h,f=this.z+(i-this.z)*h,d=o.ground(u,this.y+1.5,f,3.6);return s.set(0,1,0),n.set(u,d&&Math.abs(d.y-this.y)<1.7?d.y:this.y,f),0}aim(t,e,i,n){return Ei.set(Math.sin(this.yaw+t.l.side*(t.l.arm?.18:.1)),0,Math.cos(this.yaw+t.l.side*.15)),i&&(Ei.multiplyScalar(.7),Ei.y=.75),Ps(Ei,ze.copy(e).negate(),n).multiply(t.l.q0)}gait(t,e){let i={thr:.62+e*.13,dur:Kn(.42-e*.045,.2,.42),lift:.34+e*.05},n=[0,0,0];for(let s of this.L)s.t<1&&n[s.l.g]++;for(let s of this.L){let o=s.l;if(o.top||s.mode!=="walk")continue;let a=o.contact,l=Kn(e*.24,0,1);if(this.loc(a.x*(o.arm?1-this.low*.1:1),0,a.z+(o.arm?.1:-.05),Bt),e>.15&&(Bt.x+=this.vx/e*l,Bt.z+=this.vz/e*l),s.fresh){s.fresh=0;let f=this.plant(s,Bt.x,Bt.z,s.p,s.n);this.aim(s,s.n,f,s.q),s.t=1,s.hold=Math.random()*.2,s.to.copy(s.p);continue}if(s.t<1){s.t+=t/i.dur;let f=Math.min(1,s.t),d=wf(f);s.p.lerpVectors(s.from,s.to,d).addScaledVector(ze.copy(s.n).lerp(D0,.5),Math.sin(f*Math.PI)*i.lift*(o.arm?1.25:1)),s.q.slerpQuaternions(s.q0,s.qt,d),o.arm&&s.ct.fill(Math.sin(f*Math.PI)*.7),f>=1&&(s.p.copy(s.to),s.hold=.04,s.ct.fill(0),this.G.stomp(s.p,o.arm?1:.55,this));continue}s.hold-=t;let c=Math.hypot(s.p.x-Bt.x,s.p.z-Bt.z);if(!(c>i.thr*2||Math.abs(s.p.y-this.y)>2.6)&&(c<i.thr||s.hold>0||n[o.g^1]>0))continue;s.from.copy(s.p),s.q0.copy(s.q);let u=this.plant(s,Bt.x+(Math.random()-.5)*.16,Bt.z+(Math.random()-.5)*.16,s.to,s.n);this.aim(s,s.n,u,s.qt),s.t=0,n[o.g]++}}reach(t,e,i){let n=t.l,s=this.W;if(Jn.copy(n.H0).applyMatrix4(s[n.up]),t.mode==="walk"&&n.top){let f=this.t,d=.46+Math.sin(f*.8)*.12-i*.2,g=3.12-this.low*.55+Math.sin(f*1.3)*.08-i*.3,v=1.05+Math.sin(f*.6)*.16+i*(.55+.2*Math.sin(f*5));Bt.set(d,g,v).applyMatrix4(s[Gi.chest]),t.fresh&&(t.p.copy(Bt),t.fresh=0),t.p.lerp(Bt,Math.min(1,e*9)),Ei.set(Math.sin(this.yaw+this.ly*.4),-.4-i*.2,Math.cos(this.yaw+this.ly*.4)),Ps(Ei,ze.set(-Ei.x*.3,-1,-Ei.z*.3),N0).multiply(n.q0),t.q.slerp(N0,Math.min(1,e*6));for(let m=0;m<5;m++)t.ct[m]=.25+.25*Math.sin(f*(2+i*5)+m*.9)}t.goal&&(t.p.lerp(t.goal,Math.min(1,e*(t.rate||6))),t.gq&&t.q.slerp(t.gq,Math.min(1,e*(t.rate||6)))),mi.subVectors(n.wr,n.contact).applyQuaternion(t.q),Bt.copy(t.p).add(mi),bf.subVectors(Bt,Jn);let o=bf.length(),a=n.all*.985;o>a&&(Bt.copy(Jn).addScaledVector(bf,a/o),o=a),t.mode!=="walk"&&t.poleW?xa.copy(t.poleW):(xa.copy(n.pole).transformDirection(s[n.up]),n.arm&&(xa.y+=.15));let l=t.J,c=th($n.subVectors(Bt,Jn),xa,Jn,fr),h=Math.min(3,Math.sqrt(Math.max(0,n.all*n.all-o*o)/Math.max(.05,n.all*n.all-n.D0*n.D0)));l[0].copy(Jn),l[3].copy(Bt);for(let f=0;f<2;f++)l[f+1].set(n.J[f].x*.6,n.J[f].y*o/n.D0,n.J[f].z*h).applyMatrix4(c);for(let f=0;f<7;f++){l[3].copy(Bt);for(let d=2;d>=0;d--)$n.subVectors(l[d],l[d+1]).normalize(),l[d].copy(l[d+1]).addScaledVector($n,n.len[d]);l[0].copy(Jn);for(let d=1;d<=3;d++)$n.subVectors(l[d],l[d-1]).normalize(),l[d].copy(l[d-1]).addScaledVector($n,n.len[d-1])}for(let f=0;f<3;f++)s[n.s[f]].multiplyMatrices(th($n.subVectors(l[f+1],l[f]),xa,l[f],fr),n.inv[f]);let u=s[n.end];u.makeRotationFromQuaternion(t.q),ze.copy(n.wr).applyMatrix4(u),u.setPosition(l[3].x-ze.x,l[3].y-ze.y,l[3].z-ze.z),t.tip.copy(n.contact).applyMatrix4(u),n.fg&&n.fg.forEach((f,d)=>{t.curl[d]+=(t.ct[d]-t.curl[d])*Math.min(1,e*(t.crate||11));let g=t.curl[d],v=u;f.i.forEach((m,p)=>{let y=(p===0?.55:p===1?.95:.65)*g;po.makeRotationAxis(f.ax,y);let _=Qi[m];s[m].copy(v).multiply(fr.makeTranslation(_.x,_.y,_.z)).multiply(po).multiply(fr.makeTranslation(-_.x,-_.y,-_.z)),v=s[m]})})}corner(t,e,i=5,n=16){let s=this.G.world,o=s.nav,a=[],l=o.n,c=2,h=[],u=e.x,f=e.z,d=this.G.p.y;for(let v=0;v<l;v++){if(o.w[v]<3||o.y[v]-d>1.6||d-o.y[v]>1.6)continue;let m=o.x[v]-t.x,p=o.z[v]-t.z,y=Math.hypot(m,p);y<i||y>n||(m*u+p*f)/y<.7||h.push(v)}for(let v=0;v<44&&h.length;v++){let m=Math.floor(Math.random()*h.length);a.push(h[m]),h[m]=h[h.length-1],h.pop()}let g=null;for(let v of a){if(Bt.set(o.x[v],o.y[v]+c,o.z[v]),s.los(t,Bt,0))continue;let m=new Set([v]),p=[v],y=-1;for(let x=0;x<9&&y<0;x++){let M=[];for(let S of p)for(let w=0;w<4;w++){let E=o.l[S*4+w];E<0||m.has(E)||o.w[E]<2||(m.add(E),M.push(E),y<0&&s.los(t,Jn.set(o.x[E],o.y[E]+c,o.z[E]),0)&&(y=E))}p=M}if(y<0)continue;let _=this.edge(t,Bt.set(o.x[v],o.y[v]+c,o.z[v]).clone(),Jn.set(o.x[y],o.y[y]+c,o.z[y]).clone(),o.y[v]);_&&(!g||_.score>g.score)&&(g=_,g.vis=y)}return g}edge(t,e,i,n){let s=this.G.world,o=ot(t.x,n+2,t.z),a=ot(),l=0,c=1,h=0,u=C=>{a.lerpVectors(e,i,C).sub(o),a.y=0;let P=a.length();a.divideScalar(P);let I=s.first(o,a,P-.1);return I?I.distance:0};if(h=u(0),!h||u(1))return this.why=1,null;for(let C=0;C<9;C++){let P=(l+c)/2,I=u(P);I?(l=P,h=I):c=P}u(l);let f=a.clone(),d=o.clone().addScaledVector(a,h),g=ot(-f.z,0,f.x);g.dot(Bt.subVectors(i,e))<0&&g.negate();for(let C of[.7,1.5,2.3]){a.copy(d).addScaledVector(g,-C).addScaledVector(f,.1).sub(o);let P=a.length();if(a.divideScalar(P),!s.first(o,a,P+1.2))return this.why=2,null}let v=d.clone().addScaledVector(g,.45).addScaledVector(f,.9),m=s.first(v,a.copy(g).negate(),1.3),p=0;if(!m){if(p=1,v.copy(d).addScaledVector(g,.3).addScaledVector(f,1.1),s.first(v,a.copy(g).negate(),1.5))return this.why=3,null;if(v.addScaledVector(g,-1.5),m=s.first(v,a.copy(f).negate(),1.9),!m)return this.why=4,null}let y=m.face.normal.clone();if(y.y=0,y.dot(p?f:g)<0&&y.negate(),y.lengthSq()<.7)return this.why=5,null;y.normalize();let _=ot(-y.z,0,y.x);(p?_.dot(g)<0:_.dot(f)>0)&&_.negate();let x=m.point.clone().addScaledVector(y,.14),M=0;for(;M<1.9&&(ze.copy(x).addScaledVector(_,M),!!s.first(ze,a.copy(y).negate(),.42));M+=.05);if(M>=1.9)return this.why=6,null;let S=x.clone().addScaledVector(_,M-.02).addScaledVector(y,-.14),w=s.nav,E=ot(S.x,n+2.05,S.z),T=[y.clone(),y.clone().add(_).normalize(),y.clone().addScaledVector(_,-1).normalize(),_.clone(),_.clone().negate()],b=[[0,2.7,.4],[.3,2.4,1.95],[-.3,2.4,1.95],[0,1.9,-.8],[1.1,.9,1.1],[-1.1,.9,1.1],[.4,3.4,0],[.55,.1,-.7],[-.55,.1,-.7],[.5,.1,-.2],[-.5,.1,-.2]];for(let C of[-1.5,-1.9,-2.3])for(let P of[1.1,1.5,1.9]){let I=S.clone().addScaledVector(_,C).addScaledVector(y,P),D=s.node(I.x,n,I.z,1,3);if(D<0||Math.hypot(w.x[D]-I.x,w.z[D]-I.z)>.75||Math.abs(w.y[D]-n)>.3)continue;let U=ot(w.x[D],w.y[D],w.z[D]);for(let O of T){let $=(dt,Vt,re,ve)=>ve.set(U.x+O.z*dt+O.x*re,U.y+Vt,U.z-O.x*dt+O.z*re),G=$(.46,2.78,.42,ot()).distanceTo(E),it=$(-.46,2.78,.42,ot()).distanceTo(E);if(Math.min(G,it)>2.45||b.some(dt=>s.los(t,$(dt[0],dt[1],dt[2],Bt),0)))continue;let ht=Math.hypot(S.x-t.x,S.z-t.z);return{ed:S,f:_,nA:y,stand:U,yaw:Math.atan2(O.x,O.z),side:G<it?0:1,y:n,open:g,view:f,turn:p,score:1-Math.abs(ht-7.5)*.1+s.roof(S.x+y.x,n+1,S.z+y.z)*.05+Math.random()*.3}}}return this.why=8,null}begin(t){this.co=t,this.put(t.stand.x,t.stand.y,t.stand.z,t.yaw),this.go("corner"),this.met++,this.look=0,this.jawTo=0,this.hA=this.L[t.side],this.hB=this.L[4];let e=Math.min(this.G.world.roof(t.ed.x+t.nA.x*.6,t.y+1,t.ed.z+t.nA.z*.6)+1,5);for(let[i,n,s]of[[this.hA,Math.min(2.05,e-1.2),0],[this.hB,Math.min(2.95,e-.45),.35]])i.mode="hold",Ei.copy(t.f),Ei.y=i.l.top?-.12:.16,i.gq=Ps(Ei,ze.copy(t.nA).negate(),pn()).multiply(i.l.q0),i.base=t.ed.clone().setY(t.y+n).addScaledVector(t.nA,.045),i.p.copy(i.base).addScaledVector(t.f,-1.1).addScaledVector(t.nA,.2),i.q.copy(i.gq),i.goal=i.p.clone(),i.rate=5,i.poleW=t.nA.clone().multiplyScalar(.8).addScaledVector(D0,i.l.top?.8:-.5),i.fold=0}cornerTick(t){let e=this.co,i=this.G,n=this.at,s=(p,y,_)=>{n>=y&&!(this.cue||(this.cue={}))[p]&&(this.cue[p]=1,_())},o=(p,y,_,x)=>{let M=wf((n-y)/_);p.goal.copy(p.base).addScaledVector(e.f,-1.1+M*(1.1+x)).addScaledVector(e.nA,(1-M)*.2)},a=(p,y)=>{for(let _=0;_<5;_++){let x=y+[0,.16,.34,.58,.86][_],M=[1,2,3,4,0][_];n>x?(p.fold&1<<_||(p.fold|=1<<_,i.snd.clip("crack",p.p,.8,.9+Math.random()*.5)),p.ct[M]=1.28):p.ct[M]=-.12}},l=this.hA,c=this.hB,h=this.met===1?.5:0;s("a",.05,()=>i.snd.clip("creak",e.ed,.9,.7)),o(l,.5,1.1,-.1),a(l,1.5),s("b",2.7,()=>{i.snd.clip("breath",e.ed,1.2,.62)});let u=2.9+h;if(o(c,u,.8,-.06),a(c,u+.7),n>u+1.8&&n<u+2.6)for(let p=1;p<5;p++){let y=Math.sin((n-u-1.8)*7.8-p*.8);l.ct[p]=y>.3?.9:1.28,y>.3&&!((this.tp||(this.tp=0))&1<<p)&&(this.tp|=1<<p,i.snd.clip("crack",l.p,.45,1.8))}let f=u+2.5,d=wf((n-f)/2.1);if(n>f){s("c",f,()=>{i.snd.clip("creak",e.ed,1.2,.5),i.snd.play("sub",.9)}),this.look=1,this.tilt=(e.f.x*Math.cos(this.yaw)-e.f.z*Math.sin(this.yaw)>=0,1*d*.5*l.l.side),Bt.copy(e.ed).addScaledVector(e.f,e.turn?-.85:-1.05).addScaledVector(e.nA,e.turn?1.4:1.1),this.x=e.stand.x+(Bt.x-e.stand.x)*d,this.z=e.stand.z+(Bt.z-e.stand.z)*d;let p=Math.atan2(e.f.x,e.f.z),y=fo(p+fo(Math.atan2(i.eye.x-Bt.x,i.eye.z-Bt.z)-p)*.22-e.yaw),_=e.yaw+y/2,x=Math.sin(_)*e.nA.x+Math.cos(_)*e.nA.z;this.yaw=e.yaw+(Math.abs(y)>1.7&&x<-.1?y-Math.sign(y)*Math.PI*2:y)*d,this.ext=d*.5}let g=f+2.4;s("d",g,()=>{this.jawTo=.3,this.tw=.4,i.snd.clip("mutter",this.head,1,.8)});let v=Math.hypot(i.eye.x-this.x,i.eye.z-this.z),m=v<3.4+(n>f?1:0)&&n>1.4;if(this.hidT=i.lookAt(e.ed)?0:(this.hidT||0)+t,i.mode==="cover"){n>g+3.4&&this.away(1e9);return}if(m||n>g+1.5){for(let p of[l,c])this.free(p);this.ext=0,this.tilt=0,m||this.met===1||i.p.hide||Math.random()<.55+this.met*.05?this.charge():(this.go("retreat"),this.jawTo=0)}}free(t){if(t.mode="walk",t.goal=null,t.gq=null,t.poleW=null,t.ct.fill(0),!t.l.top){t.from.copy(t.p),t.q0.copy(t.q),this.loc(t.l.contact.x,0,t.l.contact.z,Bt);let e=this.plant(t,Bt.x,Bt.z,t.to,t.n);this.aim(t,t.n,e,t.qt),t.t=0}}charge(){this.go("hunt"),this.jawTo=.35,this.know=0,this.last=ot(this.G.p.x,this.G.p.y,this.G.p.z),this.G.snd.clip("shriek",this.head,1.5,.55),this.G.snd.clip("growl",this.head,1.5,.6),this.G.seen(),this.wait=this.d<5?1.05:.5}go(t){this.act=t,this.at=0,this.cue=null,this.tp=0,this.pt=null,this.gaze=null,this.look=1,this.forceLow=void 0,this.nod=0}away(t){this.go("away"),this.show(0),this.cool=t,this.y=-90,this.head.set(0,-90,0)}watch(){let t=this.G.world,e=t.nav,i=this.G.p,n=this.G.eye,s=this.G.fwd;for(let o=0;o<160;o++){let a=Math.floor(Math.random()*e.n),l=e.x[a]-i.x,c=e.z[a]-i.z,h=Math.hypot(l,c);if(e.w[a]<3||h<15||h>32||Math.abs(e.y[a]-i.y)>6||(l*s.x+c*s.z)/h>.35||!t.los(n,Bt.set(e.x[a],e.y[a]+2.5,e.z[a]),0)||!t.los(n,Bt.set(e.x[a],e.y[a]+1.2,e.z[a]),0))continue;this.put(e.x[a],e.y[a],e.z[a],Math.atan2(-l,-c)),this.go("watch"),this.stare=0,this.tries=0;let u=null,f=9;for(let d of co){let g=Math.hypot(d.x-this.x,d.z-this.z);g<f&&d.y>this.y+1&&(f=g,u=d)}return u&&this.dark.length<6&&!this.dark.some(d=>d.l===u)&&(this.dark.push({l:u,t:26,w:.1}),this.G.snd.clip("pop",u,1.2,.8)),1}return 0}hiddenNode(t,e){let i=this.G.world,n=i.nav,s=this.G.p,o=this.G.eye;for(let a=0;a<220;a++){let l=Math.floor(Math.random()*n.n);if(n.w[l]<3)continue;let c=Math.hypot(n.x[l]-s.x,n.z[l]-s.z)+Math.abs(n.y[l]-s.y)*2;if(!(c<t||c>e)&&!(i.los(o,Bt.set(n.x[l],n.y[l]+1.4,n.z[l]),0)||i.los(o,Bt.set(n.x[l],n.y[l]+2.8,n.z[l]),0)))return l}return-1}exit(t){let e=this.G.world.nav,i=[t],n=new Map([[t,-1]]);for(let s=0;s<i.length&&s<3e3;s++){let o=i[s];if(e.w[o]){let a=[];for(let l=o;l>=0;l=n.get(l))a.push(l);return a}for(let a=0;a<4;a++){let l=e.l[o*4+a];l>=0&&!n.has(l)&&(n.set(l,o),i.push(l))}}return null}walk(t,e,i,n,s){let o=this.G.world,a=o.nav;if(this.rp=(this.rp||0)-t,!this.pt||this.rp<=0||Math.hypot(e-this.gx,n-this.gz)>1.5){this.rp=.8,this.gx=e,this.gz=n;let M=o.node(this.x,this.y,this.z,1,8),S=o.node(e,i,n,1,8);this.pt=o.path(M,S,1),this.pi=0}if(!this.pt)return-1;let l=this.pt;for(;this.pi<l.length-1&&Math.hypot(a.x[l[this.pi]]-this.x,a.z[l[this.pi]]-this.z)<(this.tight>0?.3:1.1);)this.pi++;if(Math.hypot(this.x-(this.sx??1e9),this.z-(this.sz??1e9))>.35)this.sx=this.x,this.sz=this.z,this.sl=0;else if((this.sl=(this.sl||0)+t)>.7){this.tight=2.5,this.sl=0,this.pi=0;let M=1e9;for(let S=0;S<Math.min(l.length,12);S++){let w=Math.hypot(a.x[l[S]]-this.x,a.z[l[S]]-this.z);w<M&&(M=w,this.pi=S)}}this.tight=Math.max(0,(this.tight||0)-t);let c=l[l.length-1],h=Math.hypot(a.x[c]-this.x,a.z[c]-this.z);if(this.pi>=l.length-1&&h<.55)return 0;let u=this.tight>0,f=l[Math.min(l.length-1,this.pi+(u?0:1))],d=a.x[f]-this.x,g=a.z[f]-this.z,v=Math.hypot(d,g)||1,m=Math.atan2(d,g),p=fo(m-this.yaw),y=Kn(p*3.2,-2.4,2.4);this.turn+=(y-this.turn)*Math.min(1,t*6),this.yaw+=this.turn*t*(s>3?1.35:1);let _=s*Kn(1.15-Math.abs(p)*.75,.08,1)*Math.min(1,.55+.45*Math.sin(this.t*6.2)**2+(s>3?.25:0));if(u){let M=Math.min(v,s*.6*t);this.x+=d/v*M,this.z+=g/v*M}else this.x+=(d/v*.55+Math.sin(this.yaw)*.45)*_*t,this.z+=(g/v*.55+Math.cos(this.yaw)*.45)*_*t;let x=o.node(this.x,this.y,this.z,1,3);if(x>=0){let M=a.x[x]-this.x,S=a.z[x]-this.z,w=Math.hypot(M,S);w>.36&&!u&&(this.x+=M/w*(w-.36),this.z+=S/w*(w-.36)),this.y+=(a.y[x]-this.y)*Math.min(1,t*5)}return Math.max(h,(l.length-this.pi)*.5)}sees(){let t=this.G,e=t.p;if(e.hide||e.under)return 0;let i=this.head,n=i.distanceTo(t.eye);if(n>30||(Bt.subVectors(t.eye,i).normalize(),Bt.dot(this.hd)<(this.act==="hunt"?-.2:.25)&&n>3))return 0;let s=(t.lit*.8+(t.torch?.55:0)+(e.sp>3.4?.3:0)+.18)*(e.duck>.5?.55:1);return n>5+s*24?0:t.world.los(i,t.eye)||t.world.los(i,Bt.set(e.x,e.y+.5,e.z))?1:0}hear(t,e,i,n){if(this.act==="away"){this.cool-=n*.025;return}if(!["roam","search","retreat"].includes(this.act))return;Math.hypot(t-this.x,i-this.z)+Math.abs(e-this.y)*2<n&&(this.go("search"),this.last=ot(t,e,i),this.spots=2,Math.random()<.5&&this.G.snd.clip("growl",this.head,.8,.8))}think(t){let e=this.G,i=e.p,n=e.world,s=n.nav;this.at+=t,this.d=this.on?Math.hypot(this.x-i.x,this.z-i.z)+Math.abs(this.y-i.y)*1.5:99,this.act!=="corner"&&this.act!=="away"&&(this.turn*=Math.exp(-t*2));let o=1+e.done*.04;if(this.act==="away"){if(this.cool-=t,this.cool>0||i.hide||e.mode!=="play")return;if(this.cool=.45,this.tries=(this.tries||0)+1,this.met&&Math.random()<(this.tries>16?.5:.06)&&!i.hide){let c=this.hiddenNode(14,30);if(c>=0){this.put(s.x[c],s.y[c],s.z[c],Math.random()*6),this.go("roam"),this.spots=5,this.tries=0;return}}if(this.met&&Math.random()<.22&&this.watch()||!this.met&&Math.abs(i.x)<3&&i.z>-11.5&&i.z<9)return;let l=this.corner(e.eye,e.fwd,this.met?5:6,this.met?20:19);l&&(this.tries=0,this.begin(l));return}if(this.act==="corner")return this.cornerTick(t);if(this.act==="blind"){let l=this.head,c=Math.cos(this.yaw),h=-Math.sin(this.yaw);this.nod=.9,this.look=.2,this.tilt=Math.sin(this.at*9)*.5;for(let u of[this.L[0],this.L[1]])u.mode="hold",u.goal=ot(l.x+c*u.l.side*.2+Math.sin(this.yaw)*.1,l.y-.1,l.z+h*u.l.side*.2+Math.cos(this.yaw)*.1),u.rate=14,u.gq=Ps(Ei.set(-c*u.l.side*.2,1,-h*u.l.side*.2),ze.set(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),u.gq||pn()).multiply(u.l.q0),u.ct.fill(.8);this.at>this.bl&&(this.free(this.L[0]),this.free(this.L[1]),this.tilt=0,this.jawTo=0,this.kind0==="corner"||Math.random()<.6?this.go("retreat"):(this.go("hunt"),this.last=ot(i.x,i.y,i.z),this.know=0,this.wait=.2,this.jawTo=.35));return}if(this.act==="watch"){let l=e.lookAt(this.head)&&n.los(e.eye,this.head,0);this.gaze=e.eye,this.look=1,this.tilt+=(Math.sin(this.at*.7)*.8-this.tilt)*Math.min(1,t),this.stare=l?(this.stare||0)+t:Math.max(0,(this.stare||0)-t*.3),l&&this.stare>.35&&!(this.cue||(this.cue={})).s&&(this.cue.s=1,e.snd.clip("breath",this.head,1.6,.5),e.snd.play("sub",.7)),this.d<11||this.stare>2.6||i.sp>4.4&&this.stare>.8?(this.tilt=0,this.stare=0,this.d<11||Math.random()<.5?this.charge():(this.go("retreat"),e.snd.clip("creak",this.head,1.2,.5))):this.at>24&&(this.tilt=0,this.away(8));return}let a=this.sees();if(this.act==="hunt"){if(this.wait>0){this.wait-=t;return}a||i.hide&&this.know>0?(this.lost=0,this.last.set(i.x,i.y,i.z)):(this.lost=(this.lost||0)+t,this.lost<1.6&&!i.hide&&this.last.set(i.x,i.y,i.z)),this.know=a?1.6:Math.max(0,(this.know||0)-(i.hide?0:t)),i.hide&&this.lost>0&&this.know<=0&&(this.lost+=t);let l=n.node(i.x,i.y,i.z,0,4);if(l>=0&&!s.w[l]&&!i.hide&&this.lost<3){let u=this.exit(l);if(u){let f=u[0],d=this.walk(t,s.x[f],s.y[f],s.z[f],4.1*o);if(Math.hypot(s.x[f]-this.x,s.z[f]-this.z)<1.4&&Math.abs(s.y[f]-this.y)<1.5){this.go("reach"),this.ex=u;return}return this.catchable()?this.grab():void 0}}let h=this.walk(t,this.last.x,this.last.y,this.last.z,(this.met===1?3.7:4.25)*o);if(Math.random()<t*.22&&e.snd.clip(Math.random()<.5?"growl":"shriek",this.head,.9,.6),this.catchable())return this.grab();if(i.hide&&this.know>0&&this.d<2.6)return this.grab();(this.lost>4.5||h===-1||h===0&&!a)&&(this.go("search"),this.spots=3,this.jawTo=0),this.at>50&&!a&&this.go("retreat")}else if(this.act==="reach")this.arm(t,a);else if(this.act==="search"){if(a)return this.charge();let l=this.walk(t,this.last.x,this.last.y,this.last.z,2.6*o);if((l===0||l===-1||this.at>14)&&(this.idle=(this.idle||0)+t,this.gaze=this.gz1||(this.gz1=ot()),this.gz1.set(this.x+Math.sin(this.yaw+Math.sin(this.t*.9)*1.4)*5,this.y+1.2+Math.sin(this.t*.7),this.z+Math.cos(this.yaw+Math.sin(this.t*.9)*1.4)*5),i.hide&&this.d<3&&(this.gaze=e.eye,this.nod=.3,this.sn||(this.sn=1,e.snd.clip("breath",this.head,1.5,.7),e.snd.clip("gurgle",this.head,1,.7))),this.idle>(i.hide&&this.d<3?5:2.6))){if(this.idle=0,this.gaze=null,this.nod=0,this.at=0,this.sn=0,--this.spots<=0)return this.go("retreat");let c=i.hide&&Math.random()<.55&&this.d<16?n.node(i.x,i.y,i.z,1,6):-1;for(let h=0;h<60;h++){let u=c>=0?c:Math.floor(Math.random()*s.n);if(s.w[u]>1&&Math.hypot(s.x[u]-this.x,s.z[u]-this.z)<13&&Math.abs(s.y[u]-this.y)<2){this.last.set(s.x[u],s.y[u],s.z[u]);break}}}}else if(this.act==="roam"){if(a)return this.stare=(this.stare||0)+t,this.gaze=null,this.look=1,this.stare>.7?(this.stare=0,this.charge()):void 0;if(this.stare=0,!this.dest||this.leg<=0){if(this.leg=16,this.spots--,this.spots<0)return this.go("retreat");let c=-1;for(let h=0;h<300;h++){let u=Math.floor(Math.random()*s.n),f=Math.hypot(s.x[u]-i.x,s.z[u]-i.z)+Math.abs(s.y[u]-i.y)*2;if(s.w[u]>2&&f>3&&f<17){c=u;break}}if(c<0)return this.go("retreat");this.dest=ot(s.x[c],s.y[c],s.z[c])}this.leg-=t,this.gaze=this.gz1||(this.gz1=ot()),this.gz1.set(this.x+Math.sin(this.yaw+Math.sin(this.t*.5)*.9)*6,this.y+1.4,this.z+Math.cos(this.yaw+Math.sin(this.t*.5)*.9)*6);let l=this.walk(t,this.dest.x,this.dest.y,this.dest.z,1.9);l===-1?this.dest=null:l===0&&(this.leg=Math.min(this.leg,1.8)),Math.random()<t*.12&&e.snd.clip(["breath","mutter","gurgle","creak"][Math.floor(Math.random()*4)],this.head,.9,.75)}else if(this.act==="retreat"){if(a&&this.at>3&&this.d<7)return this.charge();if(!this.dest||this.at<.05){let h=this.hiddenNode(12,40);this.dest=h>=0?ot(s.x[h],s.y[h],s.z[h]):ot(this.x,this.y,this.z)}this.gaze=null,this.look=.4;let l=this.walk(t,this.dest.x,this.dest.y,this.dest.z,3);!(n.los(e.eye,Bt.set(this.x,this.y+1.5,this.z),0)||n.los(e.eye,Bt.set(this.x,this.y+2.9,this.z),0))&&this.at>1.5&&this.d>6||this.at>25?(this.dest=null,this.away(e.power?6:Math.max(9,30-e.done*6+Math.random()*14))):(l===0||l===-1)&&(this.dest=null)}else this.act==="grab"&&this.grabTick(t)}catchable(){let t=this.G,e=t.p;return!e.hide&&Math.abs(e.y-this.y)<2.3&&Math.hypot(this.x+Math.sin(this.yaw)*.7-e.x,this.z+Math.cos(this.yaw)*.7-e.z)<(e.under?1.1:1.75)&&t.world.los(Bt.set(this.x,this.y+1.6,this.z),t.eye)}arm(t,e){let i=this.G,n=i.p,s=i.world,o=s.nav,a=this.ex,l=this.at,c=(p,y)=>ot(o.x[a[Math.min(a.length-1,p)]],o.y[a[Math.min(a.length-1,p)]]+y,o.z[a[Math.min(a.length-1,p)]]);l<t*1.5&&(this.o0=ot(this.x,this.y,this.z),this.dir=c(3,0).sub(c(0,0)).setY(0).normalize(),this.goalY=Math.atan2(this.dir.x,this.dir.z),this.hits=0,this.swp=0,this.h1=this.L[Math.random()<.5?0:1],this.jawTo=.3);let h=c(0,0),u=s.doors.find(p=>p.hp>0&&p.t<.5&&Math.hypot(Zn(p).x-h.x,Zn(p).z-h.z)<2.6),f=u?1:.45,d=Math.min(1,t*3);this.x+=(h.x-this.dir.x*f-this.x)*d,this.z+=(h.z-this.dir.z*f-this.z)*d,this.yaw+=fo(this.goalY-this.yaw)*d,this.forceLow=u?.5:1.12;let g=this.h1;if(u){g.mode="hold";let p=l%1.5/1.5,y=Zn(u);if(g.goal=ot(y.x,1.45+Math.random()*.02,y.z).addScaledVector(this.dir,p<.55?-1.1:-.08),g.rate=p<.55?6:26,g.gq=Ps(ot(0,1,.01),this.dir,pn()).multiply(g.l.q0),p>.62&&!this.bang){this.bang=1;let _=s.props.some(x=>!x.fix&&x.kd!=="chair"&&Math.hypot(x.x-y.x,x.z-y.z)<1.3);u.hp-=_?.34:1,u.jolt=1,i.snd.at("bash",y,1.6),i.shake(.5),u.hp<=0&&(u.m.visible=!1,i.snd.clip("breach",y,1.5),i.tip("\u0414\u0432\u0435\u0440\u044C \u0441\u043B\u043E\u043C\u0430\u043D\u0430"),i.shake(1))}p<.3&&(this.bang=0)}else{g.mode!=="hold"&&(g.mode="hold",g.fresh=0),this.swp+=t;let p=Math.min(1,this.swp/1.1);Bt.set(n.x,n.y+.8,n.z);let y=ot().copy(g.l.H0).applyMatrix4(this.W[g.l.up]),_=c(2,1.1),x=Bt.clone().sub(_),M=Math.min(x.length(),2.1+Math.sin(this.swp*1.9)*.5);x.normalize();let S=_.clone().addScaledVector(x,M*p);S.addScaledVector(ot(-this.dir.z,0,this.dir.x),Math.sin(this.swp*2.6)*.55).setY(S.y+Math.sin(this.swp*3.3)*.3),g.goal=S,g.rate=5,g.gq=Ps(x,ot(0,-1,.01),pn()).multiply(g.l.q0);for(let w=0;w<5;w++)g.ct[w]=.45+.45*Math.sin(this.swp*6+w);if(Math.random()<t*1.6&&i.snd.clip("creak",g.tip,.9,.8+Math.random()*.4),!n.hide&&g.tip.distanceTo(Bt)<.85)return this.pull=g,this.grab(1)}let v=s.node(n.x,n.y,n.z,0,4),m=v>=0&&o.w[v];if(l>(u?14:9)||m||n.hide&&l>5){if(this.free(g),this.forceLow=void 0,this.jawTo=0,m&&e)return this.charge();this.last=ot(n.x,n.y,n.z),this.go(m?"search":"retreat"),this.spots=1}}blind(t){if(this.act!=="blind"){this.kind0=this.act;for(let e of this.L)e.mode==="hold"&&this.free(e);this.ext=0,this.lean=0,this.forceLow=void 0,this.go("blind"),this.bl=t?3.6:2.7,this.jawTo=.5,this.G.snd.clip("shriek",this.head,1.6,.8),this.G.snd.clip("growl",this.head,1.2,.9),this.G.shake(.5)}}grab(t){let e=this.G;this.go("grab"),this.pulled=t,e.mode="dying",e.p.hide=null,this.jawTo=.55,e.snd.clip("shriek",this.head,1.6,.7),e.snd.play("scream",1),e.shake(1.4)}grabTick(t){let e=this.G,i=e.p,n=this.at,s=e.eye;this.look=1,this.ext=Math.min(.8,n*2);let o=Math.atan2(i.x-this.x,i.z-this.z);this.yaw+=fo(o-this.yaw)*Math.min(1,t*8);let a=Math.hypot(i.x-this.x,i.z-this.z),l=2.25;a>l&&!this.pulled&&(this.x+=Math.sin(o)*Math.min(a-l,t*6),this.z+=Math.cos(o)*Math.min(a-l,t*6)),this.forceLow=.2;for(let c of[this.L[0],this.L[1]])c.mode="hold",c.goal=ot(s.x+Math.cos(o)*c.l.side*.38,s.y-.25+n*.1,s.z-Math.sin(o)*c.l.side*.38),c.rate=16,Ei.set(Math.sin(o),.3,Math.cos(o)),c.gq=Ps(Ei,ot(-Math.cos(o)*c.l.side,0,Math.sin(o)*c.l.side),pn()).multiply(c.l.q0),c.ct.fill(n>.3?.9:.1);n>.8&&!(this.cue||(this.cue={})).c&&(this.cue.c=1,e.snd.clip("crack",s,1.5,.6),e.shake(1)),n>1.5&&e.dead()}lamp(t){return Rs(this.G.zs,t.x,t.y-1,t.z)}lights(t){let e=this.R.g,i=this.dark,n=this.G;for(let s of i)s.t-=t,s.w=s.t>0?Math.min(1,s.w+t*14):s.w-t*1.5,s.t<0&&Math.random()<t*9&&(s.w*=.5);if(this.dark=i.filter(s=>s.w>0),this.on&&["hunt","roam","reach"].includes(this.act))for(let s of co)Math.hypot(s.x-this.x,s.z-this.z)<4.6&&s.y-this.y>.5&&s.y-this.y<9&&!this.dark.some(o=>o.l===s)&&this.dark.length<6&&Math.random()<t*5&&this.lamp(s)>.4&&(this.dark.push({l:s,t:9+Math.random()*7,w:.1}),n.snd.clip("pop",s,.9,.8+Math.random()*.4));for(let s=0;s<6;s++){let o=this.dark[s];o?e.uDark.value[s].set(o.l.x,o.l.y-1.5,o.l.z,(o.l.zone===1||o.l.zone===4?13:8.5)*o.w):e.uDark.value[s].w=0}if(this.on){if(this.lt=(this.lt||0)-t,this.lt<=0){this.lt=.3;let s=null,o=13;for(let a of co){if(this.dark.some(c=>c.l===a)||this.lamp(a)<.4)continue;let l=Math.hypot(a.x-this.x,a.z-this.z)+Math.abs(a.y-this.y-4)*.4;a.y>this.y+1.8&&a.y<this.y+11&&l<o&&Math.hypot(a.x-this.x,a.z-this.z)>.8&&(o=l,s=a)}this.want=s}if(this.kw=this.kw||0,this.want!==this.kl?(this.kw=Math.max(0,this.kw-t*4),this.kw===0&&(this.kl=this.want)):this.kw=Math.min(this.kl?.92:0,this.kw+t*4),e.uKW.value=this.kl?this.kw:0,this.kl){let s=this.R.kcam;s.position.set(this.kl.x,this.kl.y-.1,this.kl.z),s.lookAt(this.x+.01,this.y+1.5,this.z)}}}update(t){if(this.think(t),this.lights(t),!this.on)return;this.pose(t);let e=this.mesh;this.G.world.light(e,t,0,this.x,this.y+.5,this.z),e.matrix.identity(),e.matrixWorld.identity(),this.mat.uniforms.uWet.value=.55;let i=this.G.world;for(let n of i.props)if(!n.fix&&Math.abs(n.y-this.y)<1.5){let s=n.x-this.x,o=n.z-this.z,a=Math.hypot(s,o);if(a<1.35&&this.sp>.5){let l=(this.sp+1.5)/a;n.vx=s*l,n.vz=o*l,n.va=(Math.random()-.5)*5,(!n.kt||this.t-n.kt>1)&&(n.kt=this.t,this.G.snd.at("bash",n,.7))}}}};var sh=(r=0,t=0,e=0)=>new z(r,t,e),Ai=sh(),Ls=sh(),ih=sh(),ba=[["\u041D\u0430 \u0441\u0442\u0435\u043D\u0435 \u0443 \u0434\u0432\u0435\u0440\u0438","\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0442\u044B \u0443\u0432\u0438\u0434\u0438\u0448\u044C \u0440\u0443\u043A\u0443. \u0415\u0441\u043B\u0438 \u0443\u0432\u0438\u0434\u0435\u043B \u0440\u0443\u043A\u0443, \u0443 \u0442\u0435\u0431\u044F \u0435\u0449\u0451 \u0435\u0441\u0442\u044C \u0432\u0440\u0435\u043C\u044F. \u0415\u0441\u043B\u0438 \u0443\u0432\u0438\u0434\u0435\u043B \u043B\u0438\u0446\u043E, \u0431\u0435\u0433\u0438.",[1.72,1.5,2.06,0]],["\u041F\u043E\u0447\u0435\u0440\u043A \u044D\u043B\u0435\u043A\u0442\u0440\u0438\u043A\u0430","\u0412 \u0434\u0432\u0443\u0445 \u0449\u0438\u0442\u043A\u0430\u0445 \u043F\u0443\u0441\u0442\u043E. \u041F\u0440\u0435\u0434\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u0435\u043B\u0438 \u044F \u0441\u043F\u0440\u044F\u0442\u0430\u043B: \u043E\u0434\u0438\u043D \u043B\u0435\u0436\u0438\u0442 \u0432 \u0431\u043E\u043B\u044C\u0448\u043E\u043C \u0437\u0430\u043B\u0435, \u0432\u0442\u043E\u0440\u043E\u0439 \u0432 \u043A\u043E\u043C\u043D\u0430\u0442\u0430\u0445 \u0443 \u0448\u0430\u0445\u043C\u0430\u0442\u043D\u043E\u0433\u043E \u043A\u043E\u0440\u0438\u0434\u043E\u0440\u0430. \u0412 \u0441\u0442\u043E\u043B\u044B \u0438 \u0448\u043A\u0430\u0444\u044B \u043E\u043D\u043E \u043D\u0435 \u0437\u0430\u0433\u043B\u044F\u0434\u044B\u0432\u0430\u0435\u0442.",[2.6,1.5,-10.07,Math.PI]],["\u041B\u0438\u0441\u0442 \u043F\u043E\u0434 \u0442\u0440\u0443\u0431\u043E\u0439","\u0412\u0441\u043F\u044B\u0448\u043A\u0430 \u0435\u0433\u043E \u0441\u043B\u0435\u043F\u0438\u0442. \u041F\u043B\u0451\u043D\u043A\u0438 \u043C\u0430\u043B\u043E, \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u0441\u043D\u0438\u043C\u0430\u044E \u0442\u043E\u043B\u044C\u043A\u043E \u0442\u043E, \u0447\u0435\u0433\u043E \u0431\u044B\u0442\u044C \u043D\u0435 \u043C\u043E\u0436\u0435\u0442. \u0422\u0430\u043A\u0438\u0445 \u043C\u0435\u0441\u0442 \u043D\u0430 \u044D\u0442\u0430\u0436\u0435 \u0432\u043E\u0441\u0435\u043C\u044C, \u0438 \u0437\u0430 \u043A\u0430\u0436\u0434\u043E\u0435 \u043D\u0430\u0445\u043E\u0434\u0438\u0442\u0441\u044F \u0435\u0449\u0451 \u043A\u0430\u0434\u0440.",[50.92,1.55,-30,-Math.PI/2]],["\u041D\u0430\u043A\u043B\u0430\u0434\u043D\u0430\u044F","\u041C\u0430\u043D\u0435\u043A\u0435\u043D\u044B \u0443\u0447\u0435\u0431\u043D\u044B\u0435, \u043F\u0440\u0438\u043D\u044F\u0442\u043E \u0432\u043E\u0441\u0435\u043C\u043D\u0430\u0434\u0446\u0430\u0442\u044C. \u041D\u0430 \u043F\u043E\u043B\u0443 \u0438\u0445 \u0431\u043E\u043B\u044C\u0448\u0435. \u041B\u0438\u0448\u043D\u0438\u0435 \u0442\u043E\u0436\u0435 \u0441\u0442\u043E\u044F\u0442 \u0441\u043C\u0438\u0440\u043D\u043E, \u043F\u043E\u043A\u0430 \u043D\u0430 \u043D\u0438\u0445 \u0441\u043C\u043E\u0442\u0440\u0438\u0448\u044C. \u041A\u043B\u0430\u0434\u043E\u0432\u0449\u0438\u043A \u043C\u043E\u0440\u0433\u043D\u0443\u043B. \u0412\u0441\u043F\u044B\u0448\u043A\u0430 \u0432\u0430\u043B\u0438\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u043B\u0438\u0448\u043D\u0438\u0445.",[39.2,1.5,16,Math.PI/2]],["\u041F\u0430\u043C\u044F\u0442\u043A\u0430 \u043F\u043B\u043E\u0432\u0446\u0430","\u041F\u043B\u0430\u0432\u0430\u0442\u044C \u0437\u0430\u043F\u0440\u0435\u0449\u0435\u043D\u043E. \u041E\u043D\u043E \u043D\u0435 \u0432\u044B\u0445\u043E\u0434\u0438\u0442 \u0438\u0437 \u0432\u043E\u0434\u044B, \u0432\u044B\u0445\u043E\u0434\u044F\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u0440\u0443\u043A\u0438, \u0438 \u0434\u043E\u0441\u0442\u0430\u044E\u0442 \u0434\u043E \u043B\u044E\u0431\u043E\u0439 \u0441\u0442\u0435\u043D\u044B. \u0421\u043B\u044B\u0448\u0438\u0442 \u0448\u0430\u0433\u0438. \u0429\u0443\u043F\u0430\u0435\u0442 \u043F\u043E\u043B: \u0437\u0430\u043C\u0440\u0438. \u0421\u0445\u0432\u0430\u0442\u0438\u043B\u043E \u0437\u0430 \u043D\u043E\u0433\u0443: \u0434\u0451\u0440\u0433\u0430\u0439, \u043F\u043E\u043A\u0430 \u043D\u0435 \u043E\u0442\u043F\u0443\u0441\u0442\u0438\u0442.",[7.08,1.5,12.2,Math.PI/2]],["\u0418\u0437 \u044F\u0449\u0438\u043A\u0430 \u0441\u0442\u043E\u043B\u0430","\u0414\u0432\u0435\u0440\u044C \u0432 \u043C\u0430\u043B\u0435\u043D\u044C\u043A\u0443\u044E \u043A\u043E\u043C\u043D\u0430\u0442\u0443 \u0434\u0435\u0440\u0436\u0438\u0442 \u0442\u0440\u0438 \u0443\u0434\u0430\u0440\u0430. \u0415\u0441\u043B\u0438 \u043F\u0440\u0438\u0434\u0432\u0438\u043D\u0443\u0442\u044C \u043A \u043D\u0435\u0439 \u0441\u0442\u043E\u043B, \u043E\u043D\u0430 \u0434\u0435\u0440\u0436\u0438\u0442 \u0434\u0435\u0432\u044F\u0442\u044C. \u042F \u0441\u0447\u0438\u0442\u0430\u043B \u0441 \u0442\u043E\u0439 \u0441\u0442\u043E\u0440\u043E\u043D\u044B."],["\u0421\u0430\u043B\u0444\u0435\u0442\u043A\u0430 \u0441 \u043D\u043E\u043C\u0435\u0440\u043E\u043C","\u0415\u0441\u043B\u0438 \u0442\u0435\u043B\u0435\u0444\u043E\u043D \u0437\u0432\u043E\u043D\u0438\u0442, \u0431\u0435\u0440\u0438 \u0442\u0440\u0443\u0431\u043A\u0443. \u041F\u043E\u043A\u0430 \u0442\u0430\u043C \u0433\u043E\u0432\u043E\u0440\u044F\u0442, \u043E\u043D\u043E \u0441\u0442\u043E\u0438\u0442 \u0438 \u0441\u043B\u0443\u0448\u0430\u0435\u0442."],["\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0439 \u043A\u0430\u0434\u0440","\u041A\u043E\u0433\u0434\u0430 \u043E\u043D\u043E \u0443\u0436\u0435 \u0434\u0435\u0440\u0436\u0438\u0442 \u0442\u0435\u0431\u044F, \u0432\u0441\u043F\u044B\u0448\u043A\u0430 \u0442\u043E\u0436\u0435 \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442. \u041F\u0440\u043E\u0432\u0435\u0440\u0435\u043D\u043E \u043E\u0434\u0438\u043D \u0440\u0430\u0437."],["\u041F\u0440\u043E \u043A\u043E\u043B\u043E\u043D\u043D\u044B","\u041A\u043E\u043B\u043E\u043D\u043D \u0432 \u0437\u0430\u043B\u0435 \u0431\u043E\u043B\u044C\u0448\u0435, \u0447\u0435\u043C \u043D\u0430 \u0447\u0435\u0440\u0442\u0435\u0436\u0435. \u041B\u0438\u0448\u043D\u044F\u044F \u0434\u044B\u0448\u0438\u0442. \u0415\u0441\u043B\u0438 \u0441\u0432\u0435\u0440\u0445\u0443 \u043A\u0430\u043F\u0430\u0435\u0442 \u0438 \u0442\u0440\u0435\u0449\u0430\u0442 \u043E\u0431\u043E\u0438, \u043E\u0442\u0445\u043E\u0434\u0438 \u0441\u0440\u0430\u0437\u0443: \u0448\u0435\u044F \u0443 \u043D\u0435\u0451 \u0434\u043B\u0438\u043D\u043D\u0430\u044F, \u043D\u043E \u0441\u0435\u043C\u0438 \u0448\u0430\u0433\u043E\u0432 \u0445\u0432\u0430\u0442\u0430\u0435\u0442.",[-2.6,1.5,-10.07,Math.PI]],["\u0412\u0435\u0440\u0451\u0432\u043A\u0430 \u0434\u043B\u044F \u0431\u0435\u043B\u044C\u044F","\u0422\u0430, \u0447\u0442\u043E \u0432\u0438\u0441\u0438\u0442 \u0432 \u043A\u043E\u043B\u043E\u0434\u0446\u0435, \u0441\u043B\u0435\u043F\u0430\u044F. \u041E\u043D\u0430 \u0441\u043B\u044B\u0448\u0438\u0442 \u0448\u0430\u0433\u0438 \u0438 \u0447\u0443\u0432\u0441\u0442\u0432\u0443\u0435\u0442 \u0442\u0451\u043F\u043B\u044B\u0439 \u043B\u0443\u0447. \u0421\u043F\u0443\u0441\u0442\u0438\u043B\u0430\u0441\u044C \u043A \u0442\u0435\u0431\u0435, \u0437\u043D\u0430\u0447\u0438\u0442, \u0441\u0442\u043E\u0439. \u041E\u043D\u0430 \u043F\u043E\u0434\u044B\u0448\u0438\u0442 \u0438 \u043F\u043E\u0434\u043D\u0438\u043C\u0435\u0442\u0441\u044F.",[46.2,1.5,.07,0]],["\u0420\u0435\u043C\u043E\u043D\u0442 \u043E\u0442\u043C\u0435\u043D\u0451\u043D","\u0428\u0442\u0443\u043A\u0430\u0442\u0443\u0440\u043A\u0430 \u0432 \u043A\u043E\u0440\u0438\u0434\u043E\u0440\u0435 \u0441\u043E \u0441\u0432\u043E\u0434\u0430\u043C\u0438 \u043F\u043E\u043B\u0437\u0451\u0442. \u041D\u0435 \u0442\u0440\u0435\u0449\u0438\u0442, \u0430 \u043F\u043E\u043B\u0437\u0451\u0442. \u041F\u043E\u0441\u0432\u0435\u0442\u0438 \u0438 \u043D\u0435 \u043E\u0442\u0432\u043E\u0434\u0438 \u043B\u0443\u0447, \u043F\u043E\u043A\u0430 \u043D\u0435 \u0443\u0439\u0434\u0451\u0442. \u0413\u0440\u0438\u0448\u0430 \u043E\u0442\u0432\u0451\u043B.",[46.93,1.5,-22,Math.PI/2]]],Ef=[["\u0421\u0442\u0443\u043B\u044C\u044F \u043D\u0430 \u043F\u043E\u0442\u043E\u043B\u043A\u0435",0,9,-25.5],["\u0421\u0442\u043E\u043B\u044B \u0434\u0435\u0440\u0436\u0430\u0442 \u0431\u0430\u043B\u043A\u043E\u043D",16,2.4,-40.4],["\u0414\u0432\u0435\u0440\u044C \u0431\u0435\u0437 \u0441\u0442\u0435\u043D\u044B",49,-6,10],["\u0421\u043E\u0432\u0435\u0442 \u0441\u0442\u0443\u043B\u044C\u0435\u0432",-11,5,-40.6],["\u0428\u043A\u0430\u0444\u0447\u0438\u043A \u043D\u0430 \u0434\u043D\u0435",24,-2,16],["\u0428\u043A\u0430\u0444, \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u0432\u0438\u0441\u0438\u0442",49,6.4,10],["\u0422\u043E\u0442, \u043A\u0442\u043E \u0441\u0442\u043E\u0438\u0442 \u0432 \u0443\u0433\u043B\u0443",-6.7,1.1,3.2],["\u0420\u0443\u043A\u0430 \u0438\u0437-\u0437\u0430 \u0443\u0433\u043B\u0430",0,0,0]],E_=[["\u0410\u043B\u043B\u043E. \u041D\u0435 \u0432\u0435\u0448\u0430\u0439 \u0442\u0440\u0443\u0431\u043A\u0443.","\u041E\u043D\u043E \u0441\u0435\u0439\u0447\u0430\u0441 \u0441\u0442\u043E\u0438\u0442 \u0438 \u0441\u043B\u0443\u0448\u0430\u0435\u0442 \u043D\u0430\u0441 \u043E\u0431\u043E\u0438\u0445.","\u0423\u0445\u043E\u0434\u0438, \u043F\u043E\u043A\u0430 \u044F \u0433\u043E\u0432\u043E\u0440\u044E."],["\u0422\u044B \u0443\u0436\u0435 \u0431\u044B\u043B \u0437\u0434\u0435\u0441\u044C.","\u0422\u044B \u043A\u0430\u0436\u0434\u044B\u0439 \u0440\u0430\u0437 \u0431\u0435\u0440\u0451\u0448\u044C \u044D\u0442\u0443 \u0442\u0440\u0443\u0431\u043A\u0443.","\u0418\u0434\u0438 \u043A \u0449\u0438\u0442\u043A\u0443, \u044F \u043F\u043E\u0434\u0435\u0440\u0436\u0443 \u0435\u0433\u043E."],["\u042D\u0442\u043E \u0443\u043F\u0440\u0430\u0432\u0434\u043E\u043C. \u041A\u0442\u043E \u0440\u0430\u0437\u0440\u0435\u0448\u0438\u043B \u0441\u0432\u0435\u0442?","\u041D\u0435 \u043E\u0442\u0432\u0435\u0447\u0430\u0439. \u0414\u044B\u0448\u0438.","\u0423 \u0442\u0435\u0431\u044F \u043F\u043E\u043B\u043C\u0438\u043D\u0443\u0442\u044B."],["\u041C\u0430\u043C\u0430 \u043F\u0440\u043E\u0441\u0438\u043B\u0430 \u043F\u0435\u0440\u0435\u0434\u0430\u0442\u044C, \u0447\u0442\u043E \u0443\u0436\u0438\u043D \u043E\u0441\u0442\u044B\u043B.","\u041E\u043D\u0430 \u0433\u043E\u0432\u043E\u0440\u0438\u0442 \u044D\u0442\u043E \u0438\u0437 \u0441\u043E\u0441\u0435\u0434\u043D\u0435\u0439 \u043A\u043E\u043C\u043D\u0430\u0442\u044B.","\u041D\u0435 \u0445\u043E\u0434\u0438 \u0432 \u0441\u043E\u0441\u0435\u0434\u043D\u044E\u044E \u043A\u043E\u043C\u043D\u0430\u0442\u0443."]],A_=[[1.9,0,3.1],[-13.2,0,-21],[27.4,0,-28.7],[50.2,0,-14],[41.2,0,3],[45,-7,16.6],[31.6,0,21],[20.6,0,26.4],[-13.6,0,11],[-20,0,-11]],Tf=[[-2.3,0,3],[-21.5,0,-3],[-23.5,0,4],[-20,0,10],[-22,0,15],[-9.5,0,-1],[-10.5,0,6.5],[-16,0,-6],[-14,0,9],[-6,0,15],[1,0,17.3],[8,0,20.5],[30.9,0,12.5],[14.5,0,24.4],[22,0,7.3],[20.3,0,27.5],[-15,0,-21.5],[6,0,-22],[-5,0,-12.5],[15,0,-13],[9.5,0,-30.5],[-14,0,-33],[4,0,-42],[3,4.5,-41],[-20,4.5,-35],[14,4.5,-42],[36,0,-31.4],[48,0,-16],[50.2,0,-6],[40.4,0,4],[57.5,0,3],[44,0,19.3],[44,-7,6],[54.5,-7,15.5]],nh=class{constructor(t){this.G=t,this.L=[],this.pl=sh(),this.fl=0}add(t,e,i,n,s,o={}){let a=this.G.world,l=a.mesh(t,e,i,n,s);return o.rx&&l.rotation.set(o.rx,s,o.rz||0,"YXZ"),this.L.push(l),a.extra.push(l),o.box&&a.props.push({kd:t,x:e,y:i,z:n,a:s,w:o.box[0],d:o.box[1],h:o.box[2],vx:0,vz:0,va:0,fix:1,deco:1,m:l,sh:null}),l}reset(t){let e=this.G,i=e.world;for(let d of this.L)i.R.scene.remove(d),d.material.dispose();this.L=[],i.extra=[],this.film=t?.film??3,this.fuse=t?.fuse||0,this.notes=t?.notes||[],this.odd=t?.odd||{},this.seed=t?.seed??Math.floor(Math.random()*1e6),this.got=t?.got||[];let n=this.seed,s=()=>(n=(n*16807+11)%2147483647)/2147483647;s(),s();let o=i.props.filter(d=>d.kd==="desk"||d.kd==="cabinet");o.forEach((d,g)=>{d.id=g,d.loot=null,d.done=this.got.includes(g)?1:0});let a=d=>{let g=d.filter(v=>!v.loot);return g[Math.floor(s()*g.length)]},l=o.filter(d=>d.x>-19&&d.x<23&&d.z<-10&&d.y<1),c=o.filter(d=>d.x<-6&&d.z>-7&&d.z<17);a(l).loot="fuse",a(c).loot="fuse";for(let d of[5,6,7])a(o).loot="n"+d;for(let d=0;d<6;d++)a(o).loot="film";for(let d=0;d<9;d++)a(o).loot="batt";this.free=A_.map(([d,g,v],m)=>({i:m,x:d,y:g,z:v})).filter(d=>!(t?.free||[]).includes(d.i)),this.freeGot=t?.free||[],i.pan.forEach((d,g)=>{d.need=g>0,d.fused=g===0||d.done||(t?.fused||[])[g]?1:0}),this.paper=[],ba.forEach((d,g)=>{if(!d[2]||this.notes.includes(g))return;let[v,m,p,y]=d[2],_=this.add("note",v,m,p,y);_.material.uniforms.uGlow.value=.5,this.paper.push({i:g,x:v,y:m,z:p,a:y,m:_,w:.16,d:.1,h:.34})});for(let d of this.free)d.m=this.add("batt",d.x,d.y+.025,d.z,d.i*1.7,{rx:0,rz:0}),d.m.rotation.set(0,d.i*1.7,Math.PI/2,"YXZ"),d.m.material.uniforms.uGlow.value=3;for(let d=0;d<6;d++)this.add("chair",-2.5+d%3*2.3+d*.2,9.98,-24-Math.floor(d/3)*2.4,d*1.3,{rx:Math.PI});for(let d=0;d<5;d++)this.add("desk",16+Math.sin(d*2.3)*.06,d*.785,-40.4+Math.cos(d*1.7)*.05,.2+d*.11,{box:[.76,.39,.78]});this.add("door",48.5,-7,10,.3,{box:null}),i.props.push({kd:"door",x:48.99,y:-7,z:9.85,a:.3,w:.52,d:.05,h:2.1,vx:0,vz:0,va:0,fix:1,deco:1,m:this.L[this.L.length-1],sh:null});for(let d=0;d<7;d++){let g=d/7*6.283;this.add("chair",-11+Math.sin(g)*1.5,4.5,-40.6+Math.cos(g)*1.5,g,{box:[.24,.24,.98]})}this.add("locker",24,-2.1,16.8,.5,{rx:-Math.PI/2}),this.fly=this.add("cabinet",49,5.4,10,0),this.fly.rotation.z=.3,this.add("man3",-6.55,0,3.6,Math.PI*.28);let h=Tf.map((d,g)=>[s(),g]).sort((d,g)=>d[0]-g[0]).map(d=>d[1]),u=h.filter(d=>[0,9,10,18].includes(d)).slice(0,2),f=new Set([...u,...h.filter(d=>!u.includes(d))].slice(0,Tf.length-18));this.man=Tf.map(([d,g,v],m)=>{let p=i.nav,y=-1,_=1e9;for(let T=0;T<p.n;T++){if(Math.abs(p.y[T]-g)>.6||i.wet[T]||i.blk[T])continue;let b=Math.hypot(p.x[T]-d,p.z[T]-v);b<_&&b<2.5&&(_=b,y=T)}let x=y<0?d:p.x[y],M=y<0?g:p.y[y],S=y<0?v:p.z[y],w=Math.floor(s()*3.35),E=s()*6.283;return{i:m,x,y:M,z:S,a:E,hx:x,hy:M,hz:S,ha:E,k:w,hk:w,live:f.has(m)?1:0,m:this.add("man"+w,x,M,S,E),t:0,down:0,st:0,go:s()*2,rest:0}}),this.ph=[["desk",8.7,-14.2],["desk",57.4,12]].map(([d,g,v])=>{let m=i.props.find(p=>p.kd===d&&!p.deco&&Math.hypot(p.x-g,p.z-v)<1.6);return m&&{q:m,m:this.add("phone",m.x,m.y+.8,m.z,m.a),ring:0}}).filter(Boolean),this.pt=70,this.call=null,this.calm=0,this.hug=null,this.fl=0,i.dirty=1}save(){return{film:this.film,fuse:this.fuse,notes:this.notes,odd:this.odd,seed:this.seed,got:this.got,free:this.freeGot,fused:this.G.world.pan.map(t=>t.fused)}}target(t,e,i){let n=null,s=i;for(let o of this.paper){Ai.set(o.x,o.y,o.z).sub(t);let a=Ai.length();a<s&&Ai.divideScalar(a).dot(e)>.96&&(s=a,n={kind:"note",q:o,d:a})}for(let o of this.free){Ai.set(o.x,o.y+.05,o.z).sub(t);let a=Ai.length();a<Math.min(s,2.5)&&Ai.divideScalar(a).dot(e)>.95&&(s=a,n={kind:"batt",q:o,d:a})}for(let o of this.ph)if(o.ring>0){Ai.set(o.m.position.x,o.m.position.y+.1,o.m.position.z).sub(t);let a=Ai.length();if(a<2.6&&Ai.divideScalar(a).dot(e)>.9)return{kind:"phone",q:o,d:a}}return n}read(t){this.notes.includes(t)||this.notes.push(t),this.G.snd.play("page"),this.G.save(),this.G.ui?.note(t)}take(t){let e=this.G;t.done=1,this.got.push(t.id);let i=t.loot;if(!i){e.snd.play("no",.5),e.tip(["\u041F\u0443\u0441\u0442\u043E","\u0422\u043E\u043B\u044C\u043A\u043E \u043F\u044B\u043B\u044C","\u0427\u0443\u0436\u0430\u044F \u0440\u0430\u0441\u0447\u0451\u0441\u043A\u0430. \u041F\u0443\u0441\u0442\u044C \u043B\u0435\u0436\u0438\u0442"][t.id%3]);return}i==="fuse"?(this.fuse++,e.snd.play("token"),e.tip("\u041F\u0440\u0435\u0434\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u0435\u043B\u044C")):i==="batt"?this.charge():i==="film"?(this.film++,e.snd.play("pick"),e.tip("\u041F\u043B\u0451\u043D\u043A\u0430: \u0435\u0449\u0451 \u043E\u0434\u0438\u043D \u043A\u0430\u0434\u0440")):this.read(+i[1]),e.save()}charge(){let t=this.G;t.spare=Math.min(5,(t.spare||0)+1),t.snd.play("pick"),t.tip("\u0411\u0430\u0442\u0430\u0440\u0435\u0439\u043A\u0430")}grabFree(t){this.G.R.scene.remove(t.m),this.free=this.free.filter(e=>e!==t),this.freeGot.push(t.i),this.charge(),this.G.save()}view(t,e,i,n,s=.75){let o=this.G;Ai.set(t,e,i).sub(o.eye);let a=Ai.length();return a<n&&Ai.divideScalar(a).dot(o.dir)>s&&o.world.los(o.eye,Ls.set(t,e,i),0)}flash(){let t=this.G,e=t.g,i=t.p;if(this.cd>0||i.hide||t.fix||t.mode!=="play"&&t.mode!=="dying")return;if(this.film<=0){t.snd.play("empty"),t.tip("\u041F\u043B\u0451\u043D\u043A\u0430 \u043A\u043E\u043D\u0447\u0438\u043B\u0430\u0441\u044C"),this.cd=.5;return}let n=t.killer;if(t.mode==="dying"&&(n?n.at>1.15:e.act!=="grab"||e.at>.95))return;this.film--,this.cd=1.1,this.fl=1,this.pl.copy(t.eye),t.snd.play("photo"),t.noise(7);let s=t.mode==="dying",o=e.act==="corner"&&this.view(e.co.ed.x+e.co.f.x*.2,e.co.y+2.1,e.co.ed.z+e.co.f.z*.2,18,.7),a=0;Ef.forEach((l,c)=>{this.odd[c]||(c===7?!(o&&e.at>1.4):!this.view(l[1],l[2],l[3],15,.88))||(this.odd[c]=1,a=1,this.film++,this.snap=c,t.tip(`\u0421\u043D\u044F\u0442\u043E ${Object.keys(this.odd).length} \u0438\u0437 8: ${l[0].toLowerCase()}`),setTimeout(()=>t.snd.play("good",.7),350))});for(let l of this.man)l.live&&!l.down&&this.view(l.x,l.y+1,l.z,9,.7)&&(l.down=45,l.st=0,t.snd.at("bash",l,1),t.snd.clip("crack",l,1,.7));for(let l of t.mon)(l===n||l===t.snag||l.on&&(l.pts||[l.head]).some(c=>this.view(c.x,c.y+(c===l.head?0:.15),c.z,14,.6)))&&l.blind();s?(t.mode="play",t.black=0,t.killer=null,n||e.blind(1),t.tip("\u0412\u044B\u0440\u0432\u0430\u043B\u0441\u044F")):(o||e.on&&e.act!=="away"&&this.view(e.head.x,e.head.y,e.head.z,17,.72))&&e.blind(),a&&t.save()}answer(t){let e=this.G,i=e.g;t.ring=0,this.pt=110+Math.random()*60,this.call={l:E_[(this.cn=(this.cn??Math.floor(Math.random()*4))+1)%4],i:0,t:.4},e.snd.play("latch",.8),i.act==="away"?i.cool+=34:i.act!=="grab"&&i.act!=="corner"&&(i.go("retreat"),i.hush=1)}update(t){let e=this.G,i=e.world,n=e.p,s=this.G.R.g,o=e.mode==="play",a=e.t;this.cd=Math.max(0,(this.cd||0)-t),this.fl=Math.max(0,this.fl-t*3.2);let l=this.fl>.75?1:(this.fl/.75)**2;s.uPL.value[0].set(this.pl.x,this.pl.y+.1,this.pl.z,l>.002?24:0),s.uPC.value[0].set(7*l,7.4*l,8*l),this.fly&&(this.fly.position.y=5.4+Math.sin(a*.5)*.25,this.fly.rotation.set(Math.sin(a*.3)*.2,a*.13,.3,"YXZ"));for(let h of this.ph)h.m.position.set(h.q.x,h.q.y+.775,h.q.z),h.m.rotation.y=h.q.a+.2+(h.ring>0&&Math.sin(a*5)>0?Math.sin(a*90)*.03:0);if(!o)return;if(this.pt-=t,this.pt<=0&&this.ph.length&&e.g.met){let h=this.ph.slice().sort((u,f)=>Math.hypot(u.q.x-n.x,u.q.z-n.z)-Math.hypot(f.q.x-n.x,f.q.z-n.z))[0];Math.hypot(h.q.x-n.x,h.q.z-n.z)<34?(h.ring=16,this.pt=80+Math.random()*70):this.pt=8}for(let h of this.ph)h.ring>0&&(h.ring-=t,h.b=(h.b||0)-t,h.b<=0&&(h.b=3,e.snd.at("bell",h.m.position,1.8),e.snd.at("bell",h.m.position,1.8,.55)));if(this.call){let h=this.call;h.t-=t,h.t<=0&&(h.i>=h.l.length?(this.call=null,e.snd.play("latch",.6)):(e.tip(h.l[h.i++]),e.snd.clip("mutter",null,.5,1.25),h.t=3.6))}if(this.hug)return this.hold(t);if(n.hide||e.fix||e.demo||e.time<5)return;let c=this.man.filter(h=>h.live&&(h.down>0||Math.abs(h.y-n.y)<3&&Math.hypot(h.x-n.x,h.z-n.z)<20)).sort((h,u)=>Math.hypot(h.x-n.x,h.z-n.z)-Math.hypot(u.x-n.x,u.z-n.z));this.calm=Math.max(0,(this.calm||0)-t),c.forEach((h,u)=>{(u<5&&!this.calm||h.down>0)&&this.doll(h,t)})}doll(t,e){let i=this.G,n=i.world,s=i.p,o=n.nav;if(t.down>0){t.down-=e,t.fall=Math.min(1,(t.fall||0)+e*2.6),t.m.rotation.set(t.fall*t.fall*1.5,t.a,0,"YXZ"),t.down<=0&&(this.seen(t)?t.down=1:(t.fall=0,this.home(t)));return}let a=Math.hypot(t.x-s.x,t.z-s.z),l=Math.abs(t.y-s.y);if(a>19||l>3)return;if(this.seen(t)){t.still=.12;return}if((t.still=(t.still||0)-e)>0)return;if(t.rest>0){t.rest-=e;return}if((t.go-=e)<=0){t.go=.9+Math.random()*2.2,t.rest=.3+Math.random()*(a>5?1.2:2);return}if(t.rp=(t.rp||0)-e,(!t.path||t.rp<=0)&&(t.rp=.7,t.path=n.path(n.node(t.x,t.y,t.z,0,4),n.node(s.x,s.y,s.z,0,4),0),t.i=0,t.path&&t.path.length>60&&(t.path=null)),!t.path)return;let c=s.x,h=s.z;for(;t.i<t.path.length-1&&Math.hypot(o.x[t.path[t.i]]-t.x,o.z[t.path[t.i]]-t.z)<.45;)t.i++;a>1.6&&t.i<t.path.length&&(c=o.x[t.path[t.i]],h=o.z[t.path[t.i]]);let u=c-t.x,f=h-t.z,d=Math.hypot(u,f)||1,g=Math.min(d,(a>8?2.4:a>3?1.9:1.3)*e),v=t.x+u/d*(g+.34),m=t.z+f/d*(g+.34);if(t.y<1&&n.doors.some(y=>y.hp>0&&y.t<.5&&Math.hypot(y.x-v,y.z-.52-m)<.62)){t.rest=.4;return}if(this.man.some(y=>y!==t&&Math.abs(y.y-t.y)<1&&Math.hypot(y.x-v,y.z-m)<.42&&Math.hypot(y.x-t.x,y.z-t.z)>Math.hypot(y.x-v,y.z-m))){t.rest=.3;return}t.x+=u/d*g,t.z+=f/d*g;let p=n.ground(t.x,t.y+.8,t.z,1.8);if(p&&(t.y=p.y),t.a=Math.atan2(s.x-t.x,s.z-t.z),t.st+=g,t.st>.75&&(t.st=0,i.snd.at("knock1",t,.8),t.k=a<3.5?1:Math.floor(Math.random()*4),t.m.geometry=n.pg["man"+t.k]),t.m.position.set(t.x,t.y,t.z),t.m.rotation.set(0,t.a,0),t.m.userData.t=0,n.light(t.m,e),a<.95&&l<1){this.hug={m:t,t:0},t.k=1,t.m.geometry=n.pg.man1,i.snd.play("scream",.6),i.shake(.9),i.trip=Math.max(i.trip,.8),i.hold=null,i.noise(40);let y=i.g;y.act==="away"&&(y.cool=Math.min(y.cool,5))}}hold(t){let e=this.hug,i=this.G,n=i.p,s=e.m;e.t+=t,i.keys={};let o=Math.atan2(-(s.x-n.x),-(s.z-n.z)),a=Math.min(1,t*12);n.yaw+=Math.atan2(Math.sin(o-n.yaw),Math.cos(o-n.yaw))*a,n.pitch+=(0-n.pitch)*a,Math.hypot(s.x-n.x,s.z-n.z)>.62&&(s.x+=(n.x-s.x)*a*.3,s.z+=(n.z-s.z)*a*.3),s.m.position.set(s.x+Math.sin(e.t*60)*.012,s.y,s.z),s.m.rotation.set(0,Math.atan2(n.x-s.x,n.z-s.z),Math.sin(e.t*43)*.04),e.t>1.25&&(this.hug=null,i.torch=0,i.bat=Math.max(0,i.bat-.12),i.black=.8,i.snd.play("off",.5),this.home(s),this.calm=22,i.tip("\u0424\u043E\u043D\u0430\u0440\u0438\u043A \u043F\u043E\u0433\u0430\u0441. \u041E\u043D\u043E \u044D\u0442\u043E \u0441\u043B\u044B\u0448\u0430\u043B\u043E"))}home(t){let e=this.G.world;Object.assign(t,{x:t.hx,y:t.hy,z:t.hz,a:t.ha,k:t.hk,path:null,fall:0,down:0,rest:6}),t.m.geometry=e.pg["man"+t.k],t.m.position.set(t.x,t.y,t.z),t.m.rotation.set(0,t.a,0),e.light(t.m,0,1)}seen(t){let e=this.G,i=e.R.cam,n=0;for(let s of[.4,1.1,1.65])ih.set(t.x,t.y+s,t.z).project(i),Math.abs(ih.x)<1.12&&Math.abs(ih.y)<1.15&&ih.z<1&&e.world.los(e.eye,Ls.set(t.x,t.y+s,t.z),0)&&n++;return n>0}block(t,e){for(let i of this.man)if(!i.down&&Math.abs(i.y-t.y)<1.5){let n=t.x-i.x,s=t.z-i.z,o=Math.hypot(n,s),a=e+.24;if(o<a&&o>.01){let l=a-o,c=-n/o,h=-s/o,u=0;for(let[f,d]of[[c,h],[c*.7-h*.7,h*.7+c*.7],[c*.7+h*.7,h*.7-c*.7]]){if(Ai.set(i.x,i.y+.8,i.z),Ls.set(f,0,d).normalize(),this.G.world.first(Ai,Ls,.36))continue;let g=this.G.world.ground(i.x+Ls.x*.3,i.y+.8,i.z+Ls.z*.3,1.4);if(!(!g||Math.abs(g.y-i.y)>.4)){i.x+=Ls.x*l*.7,i.z+=Ls.z*l*.7,i.y=g.y,i.m.position.set(i.x,i.y,i.z),this.G.world.dirty=1,u=.7;break}}t.x-=c*l*(1-u),t.z-=h*l*(1-u),u&&(i.kn=(i.kn||0)+l)>.35&&(i.kn=0,this.G.snd.at("drag",i,.5),this.G.noise(4))}}}};var Af={nv:34205,nt:64826,bones:[["root",-1,[0,4.2,-0],[0,8.8,-0]],["n0",0,[0,7.75,.55],[0,7.75,.97]],["n1",1,[0,7.75,.97],[0,7.75,1.39]],["n2",2,[0,7.75,1.39],[0,7.75,1.81]],["n3",3,[0,7.75,1.81],[0,7.75,2.23]],["n4",4,[0,7.75,2.23],[0,7.75,2.65]],["n5",5,[0,7.75,2.65],[0,7.75,3.07]],["n6",6,[0,7.75,3.07],[0,7.75,3.49]],["n7",7,[0,7.75,3.49],[0,7.75,3.91]],["n8",8,[0,7.75,3.91],[0,7.75,4.33]],["n9",9,[0,7.75,4.33],[0,7.75,4.75]],["n10",10,[0,7.75,4.75],[0,7.75,5.17]],["n11",11,[0,7.75,5.17],[0,7.75,5.59]],["n12",12,[0,7.75,5.59],[0,7.75,6.01]],["n13",13,[0,7.75,6.01],[0,7.75,6.43]],["n14",14,[0,7.75,6.43],[0,7.75,6.85]],["n15",15,[0,7.75,6.85],[0,7.75,7.27]],["head",16,[0,7.75,7.27],[0,7.8,7.89]],["jaw",17,[0,7.51,7.43],[0,7.23,7.87]],["g0",18,[0,7.41,7.49],[0,7.41,7.66]],["g1",19,[0,7.41,7.66],[0,7.41,7.83]],["g2",20,[0,7.41,7.83],[0,7.41,8]],["g3",21,[0,7.41,8],[0,7.41,8.17]],["g4",22,[0,7.41,8.17],[0,7.41,8.34]],["p0a0",0,[-.36,4.2,.835],[-.36,5.78,.835]],["p0a1",24,[-.36,5.78,.835],[-.36,7.36,.835]],["p0a2",25,[-.36,7.36,.835],[-.36,8.94,.835]],["p0b0",0,[.36,4.2,.835],[.36,5.78,.835]],["p0b1",27,[.36,5.78,.835],[.36,7.36,.835]],["p0b2",28,[.36,7.36,.835],[.36,8.94,.835]],["p1a0",0,[.835,4.2,.36],[.835,5.78,.36]],["p1a1",30,[.835,5.78,.36],[.835,7.36,.36]],["p1a2",31,[.835,7.36,.36],[.835,8.94,.36]],["p1b0",0,[.835,4.2,-.36],[.835,5.78,-.36]],["p1b1",33,[.835,5.78,-.36],[.835,7.36,-.36]],["p1b2",34,[.835,7.36,-.36],[.835,8.94,-.36]],["p2a0",0,[.36,4.2,-.835],[.36,5.78,-.835]],["p2a1",36,[.36,5.78,-.835],[.36,7.36,-.835]],["p2a2",37,[.36,7.36,-.835],[.36,8.94,-.835]],["p2b0",0,[-.36,4.2,-.835],[-.36,5.78,-.835]],["p2b1",39,[-.36,5.78,-.835],[-.36,7.36,-.835]],["p2b2",40,[-.36,7.36,-.835],[-.36,8.94,-.835]],["p3a0",0,[-.835,4.2,-.36],[-.835,5.78,-.36]],["p3a1",42,[-.835,5.78,-.36],[-.835,7.36,-.36]],["p3a2",43,[-.835,7.36,-.36],[-.835,8.94,-.36]],["p3b0",0,[-.835,4.2,.36],[-.835,5.78,.36]],["p3b1",45,[-.835,5.78,.36],[-.835,7.36,.36]],["p3b2",46,[-.835,7.36,.36],[-.835,8.94,.36]],["h00",17,[.4133,7.9589,7.6134],[.4133,7.4389,7.6134]],["h01",48,[.4133,7.4389,7.6134],[.4133,6.9189,7.6134]],["h02",49,[.4133,6.9189,7.6134],[.4133,6.3989,7.6134]],["h03",50,[.4133,6.3989,7.6134],[.4133,5.8789,7.6134]],["h04",51,[.4133,5.8789,7.6134],[.4133,5.3589,7.6134]],["h05",52,[.4133,5.3589,7.6134],[.4133,4.8389,7.6134]],["h10",17,[.4387,8.0092,7.4624],[.4387,7.4892,7.4624]],["h11",54,[.4387,7.4892,7.4624],[.4387,6.9692,7.4624]],["h12",55,[.4387,6.9692,7.4624],[.4387,6.4492,7.4624]],["h13",56,[.4387,6.4492,7.4624],[.4387,5.9292,7.4624]],["h14",57,[.4387,5.9292,7.4624],[.4387,5.4092,7.4624]],["h15",58,[.4387,5.4092,7.4624],[.4387,4.8892,7.4624]],["h20",17,[.3854,8.0579,7.3162],[.3854,7.5379,7.3162]],["h21",60,[.3854,7.5379,7.3162],[.3854,7.0179,7.3162]],["h22",61,[.3854,7.0179,7.3162],[.3854,6.4979,7.3162]],["h23",62,[.3854,6.4979,7.3162],[.3854,5.9779,7.3162]],["h24",63,[.3854,5.9779,7.3162],[.3854,5.4579,7.3162]],["h25",64,[.3854,5.4579,7.3162],[.3854,4.9379,7.3162]],["h30",17,[.2629,8.0962,7.2013],[.2629,7.5762,7.2013]],["h31",66,[.2629,7.5762,7.2013],[.2629,7.0562,7.2013]],["h32",67,[.2629,7.0562,7.2013],[.2629,6.5362,7.2013]],["h33",68,[.2629,6.5362,7.2013],[.2629,6.0162,7.2013]],["h34",69,[.2629,6.0162,7.2013],[.2629,5.4962,7.2013]],["h35",70,[.2629,5.4962,7.2013],[.2629,4.9762,7.2013]],["h40",17,[.0932,8.1173,7.1382],[.0932,7.5973,7.1382]],["h41",72,[.0932,7.5973,7.1382],[.0932,7.0773,7.1382]],["h42",73,[.0932,7.0773,7.1382],[.0932,6.5573,7.1382]],["h43",74,[.0932,6.5573,7.1382],[.0932,6.0373,7.1382]],["h44",75,[.0932,6.0373,7.1382],[.0932,5.5173,7.1382]],["h45",76,[.0932,5.5173,7.1382],[.0932,4.9973,7.1382]],["h50",17,[-.0932,8.1173,7.1382],[-.0932,7.5973,7.1382]],["h51",78,[-.0932,7.5973,7.1382],[-.0932,7.0773,7.1382]],["h52",79,[-.0932,7.0773,7.1382],[-.0932,6.5573,7.1382]],["h53",80,[-.0932,6.5573,7.1382],[-.0932,6.0373,7.1382]],["h54",81,[-.0932,6.0373,7.1382],[-.0932,5.5173,7.1382]],["h55",82,[-.0932,5.5173,7.1382],[-.0932,4.9973,7.1382]],["h60",17,[-.2629,8.0962,7.2013],[-.2629,7.5762,7.2013]],["h61",84,[-.2629,7.5762,7.2013],[-.2629,7.0562,7.2013]],["h62",85,[-.2629,7.0562,7.2013],[-.2629,6.5362,7.2013]],["h63",86,[-.2629,6.5362,7.2013],[-.2629,6.0162,7.2013]],["h64",87,[-.2629,6.0162,7.2013],[-.2629,5.4962,7.2013]],["h65",88,[-.2629,5.4962,7.2013],[-.2629,4.9762,7.2013]],["h70",17,[-.3854,8.0579,7.3162],[-.3854,7.5379,7.3162]],["h71",90,[-.3854,7.5379,7.3162],[-.3854,7.0179,7.3162]],["h72",91,[-.3854,7.0179,7.3162],[-.3854,6.4979,7.3162]],["h73",92,[-.3854,6.4979,7.3162],[-.3854,5.9779,7.3162]],["h74",93,[-.3854,5.9779,7.3162],[-.3854,5.4579,7.3162]],["h75",94,[-.3854,5.4579,7.3162],[-.3854,4.9379,7.3162]],["h80",17,[-.4387,8.0092,7.4624],[-.4387,7.4892,7.4624]],["h81",96,[-.4387,7.4892,7.4624],[-.4387,6.9692,7.4624]],["h82",97,[-.4387,6.9692,7.4624],[-.4387,6.4492,7.4624]],["h83",98,[-.4387,6.4492,7.4624],[-.4387,5.9292,7.4624]],["h84",99,[-.4387,5.9292,7.4624],[-.4387,5.4092,7.4624]],["h85",100,[-.4387,5.4092,7.4624],[-.4387,4.8892,7.4624]],["h90",17,[-.4133,7.9589,7.6134],[-.4133,7.4389,7.6134]],["h91",102,[-.4133,7.4389,7.6134],[-.4133,6.9189,7.6134]],["h92",103,[-.4133,6.9189,7.6134],[-.4133,6.3989,7.6134]],["h93",104,[-.4133,6.3989,7.6134],[-.4133,5.8789,7.6134]],["h94",105,[-.4133,5.8789,7.6134],[-.4133,5.3589,7.6134]],["h95",106,[-.4133,5.3589,7.6134],[-.4133,4.8389,7.6134]]]};var H=(r=0,t=0,e=0)=>new z(r,t,e),Fe=()=>new Ut,Jt=(r,t,e)=>Math.max(t,Math.min(e,r)),ti=r=>(r=Jt(r,0,1),r*r*(3-2*r)),Rf=r=>Math.atan2(Math.sin(r),Math.cos(r)),mo=H(),F0=H(),rh=H(),ri=H(),k0=H(),B0=H(),C_=new ui,Qn=Fe(),oh=Fe(),P_=new Ve,ye=(r,t,e,i)=>(rh.copy(r).normalize(),mo.crossVectors(t,rh),mo.lengthSq()<1e-6&&mo.set(1,0,0),mo.normalize(),F0.crossVectors(rh,mo),i.makeBasis(mo,F0,rh).setPosition(e)),Ds=async(r,t)=>{let e=await fetch(`img/${r}.bin${hr}`);if(!e.ok)throw da(r,e);let i=await e.arrayBuffer(),n=t.nv,s=new Ee,o=(a,l,c,h,u)=>s.setAttribute(a,new Et(new l(i,n*c,n*h),h,u));return s.setAttribute("position",new Et(new Float32Array(i,0,n*3),3)),o("normal",Int8Array,12,4,!0),o("col",Uint8Array,16,4,!0),o("bi",Uint8Array,20,4,!1),o("bw",Uint8Array,24,4,!0),s.setIndex(new Et(new Uint32Array(i,n*28,t.nt*3),1)),s},Rn=class{constructor(t,e,i,n=0){let s=this.R=t.R,o=this.B=e.bones,a=this.n=o.length;this.G=t,this.ix=Object.fromEntries(o.map((l,c)=>[l[0],c])),this.A=o.map(l=>H(...l[2])),this.E=o.map(l=>H(...l[3])),this.W=o.map(()=>Fe()),this.u=new Float32Array(a*12),this.tex=new vs(this.u,a*3,1,fi,_i),this.mat=s.beastMat(this.tex,n),this.mesh=new Me(i,this.mat),this.sh=new Me(i.low||i,s.beastDepth(this.tex));for(let[l,c]of[[this.mesh,1],[this.sh,2]])l.frustumCulled=!1,l.matrixAutoUpdate=!1,l.layers.set(c),s.scene.add(l);this.head=H(0,-50,0),this.show(0)}show(t){this.on=t,this.mesh.visible=this.sh.visible=!!t}set(t,e,i,n){let s=this.B[t][1],o=this.A[t];Qn.makeRotationFromQuaternion(P_.setFromEuler(C_.set(e,i,n,"YXZ"))),oh.makeTranslation(o.x,o.y,o.z).multiply(Qn).multiply(Qn.makeTranslation(-o.x,-o.y,-o.z)),this.W[t].multiplyMatrices(this.W[s],oh)}axis(t,e,i){let n=this.B[t][1],s=this.A[t];Qn.makeRotationAxis(e,i),oh.makeTranslation(s.x,s.y,s.z).multiply(Qn).multiply(Qn.makeTranslation(-s.x,-s.y,-s.z)),this.W[t].multiplyMatrices(this.W[n],oh)}push(){let t=this.u;for(let i=0;i<this.n;i++){let n=this.W[i].elements,s=i*12;for(let o=0;o<3;o++)for(let a=0;a<4;a++)t[s+o*4+a]=n[a*4+o]}let e=0;for(let i=0;i<t.length;i++)e+=t[i];if(!Number.isFinite(e))throw new Error("pose "+this.act);this.tex.needsUpdate=!0}glow(t,e,i,n){let s=this.G.world,o=this.lt||(this.lt={t:0,on:H(),am:H()}),a=this.mat.uniforms;(o.t-=t)<=0&&(o.t=.15,s.sampleAt(e,i,n,o.on,o.am));let l=Math.min(1,t*5);a.uOn.value.lerp(o.on,l),a.uAmb.value.lerp(o.am,l),a.uZ.value=this.G.zoneOf(e,i,n)}},ts=class{constructor(t,e,i,n={}){this.S=t,this.ids=e,this.par=i,this.g=n.g??9,this.drag=n.drag??.965,this.stiff=n.stiff??.1,this.rad=n.rad??.02,this.n=e.length+1,this.len=e.map(s=>t.A[s].distanceTo(t.E[s])),this.P=Array.from({length:this.n},()=>H()),this.Q=Array.from({length:this.n},()=>H()),this.inv=e.map(s=>ye(ri.subVectors(t.E[s],t.A[s]),Math.abs(ri.x)>.8*ri.length()?H(0,1,0):H(1,0,0),t.A[s],Fe()).invert()),this.ref=Math.abs(t.E[e[0]].x-t.A[e[0]].x)>.8*this.len[0]?H(0,1,0):H(1,0,0),this.fresh=1}step(t,e){let{S:i,ids:n,P:s,Q:o,n:a}=this,l=i.W[this.par];ri.copy(i.A[n[0]]).applyMatrix4(l);let c=s[0].distanceToSquared(ri)>4;if(s[0].copy(ri),this.fresh||c){this.fresh=0;for(let f=1;f<a;f++)s[f].copy(i.E[n[f-1]]).applyMatrix4(l),o[f].copy(s[f])}let h=Math.min(t,1/30),u=this.drag**(h*60);for(let f=1;f<a;f++)ri.subVectors(s[f],o[f]).multiplyScalar(u),o[f].copy(s[f]),s[f].add(ri),s[f].y-=this.g*h*h,k0.copy(i.E[n[f-1]]).applyMatrix4(l),s[f].lerp(k0,this.stiff/(1+f*f*1.4));for(let f=0;f<4;f++)for(let d=1;d<a;d++){ri.subVectors(s[d],s[d-1]);let g=ri.length()||1e-4,v=(g-this.len[d-1])/g;if(d===1?s[d].addScaledVector(ri,-v):(s[d].addScaledVector(ri,-v*.6),s[d-1].addScaledVector(ri,v*.4)),e)for(let m of e){ri.subVectors(s[d],m.p);let p=ri.length();p<m.r+this.rad&&s[d].addScaledVector(ri,(m.r+this.rad-p)/(p||1))}}B0.copy(this.ref).transformDirection(l);for(let f=0;f<n.length;f++)i.W[n[f]].multiplyMatrices(ye(ri.subVectors(s[f+1],s[f]),B0,s[f],Qn),this.inv[f])}},I_="out vec3 vP, vN; void main() { vec4 w = instanceMatrix * vec4(position, 1.); vP = w.xyz; mat3 m = mat3(instanceMatrix); vN = normalize(m * (normal / vec3(dot(m[0], m[0]), dot(m[1], m[1]), dot(m[2], m[2])))); gl_Position = projectionMatrix * viewMatrix * w; }",Cn=class{constructor(t,e=28){this.G=t,this.n=e,this.l=[],this.t=0;let i=[];for(let n=0;n<=12;n++){let s=n/12;i.push(new Ct((.16+.84*ti((s-.72)/.2))*Math.sqrt(Math.max(0,1-Math.max(0,(s-.86)/.14)**2))+(n===0?.3:0),-s))}this.m=new Vo(new qo(i.reverse(),7),t.R.dropMat(I_),e),this.m.frustumCulled=!1,this.m.layers.set(1),this.m.count=0,t.R.scene.add(this.m)}update(t,e,i){let n=this.G;if(this.t-=t*i,i>0&&this.t<=0&&this.l.length<this.n){this.t=.35+Math.random()*.8;let o=e[Math.floor(Math.random()*e.length)];this.l.push({s:o,o:H((Math.random()-.5)*.16,0,(Math.random()-.5)*.06),p:H().copy(o),h:.04,H:.25+Math.random()*.7,r:.008+Math.random()*.007,v:0,up:1})}let s=0;for(let o of this.l){if(o.up)o.p.copy(o.s).add(o.o),o.h+=t*(.12+o.h*1.1),(o.h>o.H||i<=0)&&(o.up=0);else{o.v+=t*9,o.p.y-=o.v*t,o.h+=(.07-o.h)*Math.min(1,t*5);let a=n.eye,l=o.p.x-a.x,c=o.p.z-a.z,h=o.p.y-o.h;l*l+c*c<.05&&h<a.y+.06&&h>a.y-.5?(o.dead=1,n.lens(),n.snd.play("drip",1.4)):h<n.p.y+.02&&(o.dead=1,n.world.ground(o.p.x,h+.6,o.p.z,.7)?n.snd.at("drip",o.p,.9):o.dead=h<n.p.y-8)}Qn.makeScale(o.r*2.3,o.h,o.r*2.3).setPosition(o.p),this.m.setMatrixAt(s++,Qn)}this.l=this.l.filter(o=>!o.dead),this.m.count=s,this.m.instanceMatrix.needsUpdate=!0}clear(){this.l.length=0,this.m.count=0}};var L_=[[-4,-16.5],[4,-16.5],[-10.8,-16.5],[10.8,-16.5],[-10.8,-25.5],[10.8,-25.5],[18,-16.5],[18,-25.5],[-18,-16.5]],oi=16,go=.42,D_=oi*go,ah=7.75,Nt=H(),mn=H(),lh=H(),Cf=H(),Ri=H(),es=H(0,1,0),is=Fe(),O0=new Ve,KT=new Ve,V0=()=>Ds("mimic",Af),ch=class extends Rn{constructor(t,e){super(t,Af,e,1);let i=this.ix;this.nk=Array.from({length:oi},(n,s)=>i["n"+s]),this.inv=this.nk.map(n=>ye(Nt.subVectors(this.E[n],this.A[n]),es,this.A[n],Fe()).invert()),this.hinv=ye(H(0,0,1),es,this.A[i.head],Fe()).invert(),this.P=Array.from({length:oi+1},()=>H()),this.pet=[0,1,2,3].flatMap(n=>["a","b"].map((s,o)=>{let a=n*Math.PI/2,l=H(Math.sin(a),0,Math.cos(a));return{k:n,j:o,i:[0,1,2].map(c=>i[`p${n}${s}${c}`]),ax:H().crossVectors(es,l),a0:H().crossVectors(es,l).addScaledVector(l,(o?-1:1)*(n?.12:1.05)).normalize(),n:l,v:0,x:0,d:Math.random()*.3}})),this.hair=Array.from({length:10},(n,s)=>new ts(this,[0,1,2,3,4,5].map(o=>i[`h${s}${o}`]),i.head,{stiff:.02,drag:.972})),this.tong=new ts(this,[0,1,2,3,4].map(n=>i["g"+n]),i.jaw,{stiff:.06,g:6,drag:.95}),this.dr=new Cn(t),this.src=[H(),H(),H()],this.ball=[{p:H(),r:.36},{p:H(),r:.2}],this.hp=H(),this.hv=H(),this.hq=new Ve,this.jaw=0,this.say=["\u041A\u043E\u043B\u043E\u043D\u043D\u0430 \u0442\u0435\u0431\u044F \u0441\u044A\u0435\u043B\u0430","\u041E\u0434\u043D\u0430 \u043A\u043E\u043B\u043E\u043D\u043D\u0430 \u0432 \u0437\u0430\u043B\u0435 \u0436\u0438\u0432\u0430\u044F. \u0415\u0441\u043B\u0438 \u0440\u044F\u0434\u043E\u043C \u043A\u0430\u043F\u0430\u0435\u0442 \u0438 \u0442\u0440\u0435\u0449\u0438\u0442, \u043E\u0442\u043E\u0439\u0434\u0438: \u0434\u0430\u043B\u044C\u0448\u0435 \u0441\u0435\u043C\u0438 \u0448\u0430\u0433\u043E\u0432 \u0448\u0435\u044F \u043D\u0435 \u0434\u043E\u0441\u0442\u0430\u0451\u0442, \u0430 \u0432\u0441\u043F\u044B\u0448\u043A\u0430 \u0437\u0430\u0433\u043E\u043D\u044F\u0435\u0442 \u0435\u0451 \u043E\u0431\u0440\u0430\u0442\u043D\u043E."],this.reset()}reset(){this.act="none",this.cool=9,this.at=0,this.out=0,this.op=0,this.menace=0,this.gaze=0,this.c=null,this.last=null,this.dr.clear(),this.show(0)}go(t){this.act=t,this.at=0,this.k=0}settle(t){this.c=t,this.x=t[0],this.z=t[1];let e=this.G;this.q=Math.round(Math.atan2(e.p.x-this.x,e.p.z-this.z)/(Math.PI/2)),this.yaw=this.q*Math.PI/2;let i=e.world,n=this.mat.uniforms;n.uPO.value.set(this.x,0,this.z),n.uPR.value.setFromMatrix4(is.makeRotationY(this.yaw)),[[1,0],[-1,0],[0,1],[0,-1]].forEach(([s,o],a)=>[5,8.2].forEach((l,c)=>i.lmAt(Nt.set(this.x+s*1.4,l,this.z+o*1.4),mn.set(-s,0,-o),n.uPOn.value[a*2+c],n.uPAm.value[a*2+c]))),this.out=0,this.op=0,this.jaw=0,this.pet.forEach(s=>{s.x=s.v=0});for(let s of[...this.hair,this.tong])s.fresh=1;this.bs=H(this.x+Math.sin(this.yaw)*.5,ah,this.z+Math.cos(this.yaw)*.5),this.F=H(Math.sin(this.yaw),0,Math.cos(this.yaw)),this.hp.copy(this.bs),this.hv.set(0,0,0),this.P.forEach((s,o)=>s.set(this.x,ah-(oi-o)*go,this.z)),this.hq.setFromRotationMatrix(ye(this.F,es,Nt.set(0,0,0),is)),this.dr.clear(),this.show(1),this.go("sleep")}dist(){let t=this.G.p;return Math.hypot(t.x-this.x,t.z-this.z)}blind(){if(!this.on||this.out<.15)return!1;let t=this.G;return t.snd.clip("shriek",this.head,1.5,.85),t.snd.clip("crack",this.head,1,.6),this.hv.addScaledVector(Nt.subVectors(this.hp,t.eye).normalize(),9),this.go("back"),this.hurt=1,this.cool=70,!0}update(t){let e=this.G,i=e.p,n=e.g,s=e.mode==="play",o=e.snd;this.at+=t,this.hurt=Math.max(0,(this.hurt||0)-t*.8),this.mat.uniforms.uHurt.value=this.hurt*.35;let a=i.x>-23.5&&i.x<23.2&&i.z>-36&&i.z<-9.8&&i.y<3.5,l=n.on&&["hunt","reach","grab","corner"].includes(n.act);if(this.act==="none"){if(this.menace=this.gaze=0,!s)return;if(this.cool-=t*(a?1:.4),this.cool<=0&&a&&!l){let v=L_.filter(m=>{let p=Math.hypot(m[0]-i.x,m[1]-i.z);return p<5.6||p>17||m===this.last?!1:!e.lookAt(Nt.set(m[0],4,m[1]))||p>11});v.length?this.settle(v[Math.floor(Math.random()*v.length)]):this.cool=1}return}let c=this.dist(),h=0,u=0,f=.06,d=0,g=3;if(this.act==="sleep"){if(this.menace=0,c<10&&s&&Math.random()<t*.35&&o.clip("creak",Nt.set(this.x,6,this.z),.5,.5+Math.random()*.2),c<11&&s&&Math.random()<t*.5&&o.at("drip",Nt.set(this.x,1.5,this.z),1.1),this.k=s&&c<4.7&&i.y<2.5&&!l&&!i.hide&&!e.killer?this.k+t:Math.max(0,this.k-t*.5),this.k>.9&&(this.go("wake"),this.last=this.c,o.clip("crack",Nt.set(this.x,6,this.z),1.3,.6),o.play("sub",.8),n.act==="away"&&(n.cool=Math.max(n.cool,22))),c>24&&this.at>6){this.show(0),this.cool=2,this.go("none");return}}else if(this.act==="wake")u=.12,this.menace=.4,Math.random()<t*5&&(o.clip("crack",Nt.set(this.x,5+Math.random()*3,this.z),.9,.6+Math.random()*.5),e.flick=Math.max(e.flick,.12)),this.at>1.3&&(this.go("grow"),o.at("peel",Nt.set(this.x,6,this.z),2.2),o.clip("creak",Nt.set(this.x,6,this.z),1.6,.55),o.clip("gurgle",Nt.set(this.x,7,this.z),1.4,.7),e.pulse("hit",.35));else if(this.act==="grow")u=1,h=this.at>.5?1:0,g=.42,d=this.out>.3?1:0,f=.25,this.menace=.5+this.out*.3,Math.random()<t*4&&o.clip("crack",this.head,.7,.7+Math.random()*.4),(this.out>.97||this.at>4)&&(this.go("watch"),o.clip("mutter",this.head,1.3,.7),o.clip("breath",this.head,1.3,.7),e.seen());else if(this.act==="watch"){u=1,h=1,d=2.4,f=.32+.14*Math.sin(this.at*3.1),this.menace=1;let v=Math.hypot(this.face.x-i.x,this.face.z-i.z)<1.9;this.k=Jt(this.k+t*(v?i.sp>3.6?1.5:.85:-.55),0,9),s&&(this.bt=(this.bt||0)-t)<=0&&(this.bt=1.9,o.clip(Math.random()<.5?"gurgle":"breath",this.head,1.2,.6+Math.random()*.25),Math.random()<.4&&o.play("hush1",1.1)),this.k>3.6&&v&&s&&(this.go("strike"),o.clip("growl",this.head,1.5,1.2)),(c>7.2||i.y>3.2||i.hide)&&this.at>.8&&(this.lo=(this.lo||0)+t)>1.4?(this.go("back"),this.cool=26+Math.random()*20,o.clip("mutter",this.head,.9,.8)):c<7&&(this.lo=0),this.at>22&&(this.go("back"),this.cool=30)}else this.act==="strike"?(u=1,h=1,f=this.at<.38?.5:1.15,d=3,this.menace=1,this.at>.38&&!this.k&&(this.k=1,o.clip("shriek",this.head,1.2,.8)),this.at>.42&&this.face.distanceTo(e.eye)<.75&&s&&(this.go("eat"),e.mode="dying",e.killer=this,i.hide=null,e.hold=null,o.play("scream",1),o.clip("crack",null,1,.8),e.pulse("scare",1.6),this.y0=i.y),this.at>1&&(this.go("watch"),this.k=1.6)):this.act==="eat"?(u=1,h=this.at>.5?.55:1,g=.5,f=.75+.4*Math.sin(this.at*21),d=3,this.menace=1,e.mode==="dying"?(i.y=Math.min(5.2,this.y0+Math.max(0,this.at-.35)**2*2.4),Math.random()<t*9&&(o.clip("crack",null,.9,.6+Math.random()*.4),e.pulse("hit",.8)),this.at>2.3&&e.dead()):this.at>3&&this.go("back")):this.act==="back"&&(h=0,g=.8,u=this.out>.1?1:0,this.menace=this.out*.5,this.at>2.2&&this.out<.01&&this.pet.every(v=>Math.abs(v.x)<.03)&&(this.lo=0,(c>9||!e.lookAt(Nt.set(this.x,5,this.z)))&&(this.show(0),this.go("none"))));if(this.gaze=this.on&&this.out>.5&&e.mode==="play"?1:0,this.out+=Jt(h-this.out,-t*g,t*g),this.jaw+=(f-this.jaw)*Math.min(1,t*(this.act==="strike"?16:6)),e.world.R.cam.position.distanceToSquared(Nt.set(this.x,5,this.z))>2500){this.mesh.visible=this.sh.visible=!1;return}this.mesh.visible=this.sh.visible=!0,this.pose(t,u),this.dr.update(t,this.src,d)}pose(t,e){let i=this.G,n=this.W,s=this.ix,o=i.t,a=this.bs,l=this.P,c=i.eye;n[0].makeRotationY(this.yaw).setPosition(this.x,0,this.z);for(let x of this.pet){let M=e*[2.5,1.75,.8,1.75][x.k],S=Math.max(0,this.at-x.d)>0||e<.5?1:0;x.v+=((M-x.x)*26-x.v*5.5)*t*S,x.x+=x.v*t,x.x<0&&(x.x=0,x.v*=-.2);let w=(1+Math.sin(o*1.9+x.k))*.0022,E=x.x+w,T=Math.sin(o*2.3+x.k*2+x.j)*.05*Math.min(1,x.x);this.axis(x.i[0],x.a0,E*(x.k?.3:.46)),this.axis(x.i[1],x.a0,E*.36+T),this.axis(x.i[2],x.ax,E*.34+T*1.8)}let h=this.out*(D_+1.25)-1.25;if(Ri.copy(c),this.act==="strike"&&this.at>.38)Ri.lerp(this.hp,0);else if(this.act==="eat")Ri.copy(i.dir).multiplyScalar(.52).add(c),Ri.y+=.02;else{Nt.set(this.x-c.x,0,this.z-c.z);let x=Nt.length()||1;Nt.divideScalar(x);let M=this.act==="strike"?1.5:.62;Ri.addScaledVector(Nt,Math.min(M,x-1.2)),Ri.y+=this.act==="strike"?1.7:1.02+Math.sin(o*.7)*.1,Ri.x+=Math.sin(o*.9)*.16,Ri.z+=Math.cos(o*.73)*.16}if(this.out<.97&&this.act!=="eat"){let x=ti((this.out-.35)/.6);Ri.lerp(Nt.copy(a).addScaledVector(this.F,.9+this.out*1.6).setY(ah-.1+this.out*.3),1-x)}Nt.set(Ri.x-this.x,0,Ri.z-this.z);let u=Nt.length(),f=4.75;u>f&&(Ri.x=this.x+Nt.x/u*f,Ri.z=this.z+Nt.z/u*f);let d=this.act==="strike"&&this.at>.38?160:this.act==="eat"?260:11,g=2*Math.sqrt(d)*.8,v=Math.min(t,.02);for(let x=t;x>1e-5;x-=v){let M=Math.min(x,v);this.hv.addScaledVector(Nt.subVectors(Ri,this.hp),d*M).multiplyScalar(Math.exp(-g*M)),this.hp.addScaledVector(this.hv,M)}Nt.subVectors(c,this.hp),this.out<.5&&Nt.lerp(this.F,1-this.out*2);let m=Math.sin(o*.37)*.7+(this.act==="watch"?ti((this.at-1.2)/1.6)*1.5*Math.sin(this.at*.45):0);mn.copy(this.F).multiplyScalar(.9).add(es).applyAxisAngle(lh.copy(Nt).normalize(),m),ye(Nt,mn,lh.set(0,0,0),is),O0.setFromRotationMatrix(is),this.out<.17?this.hq.setFromRotationMatrix(ye(this.F,es,lh.set(0,0,0),is)):this.hq.slerp(O0,Math.min(1,t*(this.act==="watch"?4:7))),Cf.set(0,0,1).applyQuaternion(this.hq);let p=0,y=[];for(let x=0;x<=oi;x++){let M=h-(oi-x)*go;M<0&&(l[x].set(this.x,ah+M,this.z).addScaledVector(this.F,.5*Math.max(0,1+M/.5)),p=x+1),y[x]=M}if(p<=oi){let x=lh.copy(this.hp).addScaledVector(Cf,-.62);y[p]<.5&&l[p].copy(a).addScaledVector(this.F,y[p]);for(let M=p;M<oi;M++){let S=y[M];S<2.6&&(Nt.copy(a).addScaledVector(this.F,S*.8),Nt.y+=Math.min(1.35,S*.62),l[M].lerp(Nt,Math.min(1,t*5)*(1-S/2.6)));let w=M*.8+o*1.6;l[M].x+=Math.sin(w)*t*.22,l[M].z+=Math.cos(w*1.13)*t*.22,M>oi-4&&l[M].lerp(Nt.copy(x).addScaledVector(Cf,-(oi-M)*go*.7).addScaledVector(es,(oi-M)*.12),Math.min(1,t*9)*(.8-(oi-M)*.2))}for(let M=0;M<14;M++){l[oi].copy(x);for(let S=oi-1;S>=p;S--)Nt.subVectors(l[S],l[S+1]).setLength(go),l[S].copy(l[S+1]).add(Nt);for(let S=p;S<=oi;S++){let w=S===p?y[p]:go,E=S===p?a:l[S-1];Nt.subVectors(l[S],E),Nt.lengthSq()<1e-8&&Nt.copy(this.F),l[S].copy(E).addScaledVector(Nt.normalize(),w)}}}mn.copy(es);for(let x=0;x<oi;x++)Nt.subVectors(l[x+1],l[x]),Nt.lengthSq()<1e-8&&Nt.copy(this.F),Nt.normalize(),mn.addScaledVector(Nt,-mn.dot(Nt)),mn.lengthSq()<1e-4&&mn.copy(this.F).negate().addScaledVector(Nt,this.F.dot(Nt)),mn.normalize(),n[this.nk[x]].multiplyMatrices(ye(Nt,mn,l[x],is),this.inv[x]),mn.set(is.elements[4],is.elements[5],is.elements[6]);n[s.head].makeRotationFromQuaternion(this.hq).setPosition(l[oi]).multiply(this.hinv),this.set(s.jaw,this.jaw,Math.sin(o*5)*.05,Math.sin(o*3.3)*.06);let _=n[s.head];if(this.ball[0].p.set(0,7.98,7.62).applyMatrix4(_),this.ball[1].p.set(0,7.72,7.2).applyMatrix4(_),this.head.set(0,7.85,7.85).applyMatrix4(_),this.face=this.head,this.out>.05){for(let x of this.hair)x.step(t,this.ball);this.tong.step(t)}else for(let x of[...this.hair,this.tong])x.fresh=1,x.step(t);this.src[0].copy(this.tong.P[5]),this.src[1].set(.1,7.26,7.88).applyMatrix4(n[s.jaw]),this.src[2].set(-.1,7.26,7.88).applyMatrix4(n[s.jaw]),this.glow(t,this.head.x,Math.min(this.head.y,2),this.head.z),this.push()}};var Pf={nv:40913,nt:79998,bones:[["n0",-1,[0,0,-0],[0,-1.2,-0]],["n1",0,[0,-1.2,-0],[0,-2.4,-0]],["n2",1,[0,-2.4,-0],[0,-3.6,-0]],["n3",2,[0,-3.6,-0],[0,-4.8,-0]],["n4",3,[0,-4.8,-0],[0,-6,-0]],["n5",4,[0,-6,-0],[0,-7.2,-0]],["n6",5,[0,-7.2,-0],[0,-8.4,-0]],["n7",6,[0,-8.4,-0],[0,-9.6,-0]],["n8",7,[0,-9.6,-0],[0,-10.8,-0]],["n9",8,[0,-10.8,-0],[0,-12,-0]],["n10",9,[0,-12,-0],[0,-13.2,-0]],["n11",10,[0,-13.2,-0],[0,-14.4,-0]],["n12",11,[0,-14.4,-0],[0,-15.6,-0]],["n13",12,[0,-15.6,-0],[0,-16.8,-0]],["n14",13,[0,-16.8,-0],[0,-18,-0]],["n15",14,[0,-18,-0],[0,-19.2,-0]],["n16",15,[0,-19.2,-0],[0,-20.4,-0]],["n17",16,[0,-20.4,-0],[0,-21.6,-0]],["n18",17,[0,-21.6,-0],[0,-22.8,-0]],["n19",18,[0,-22.8,-0],[0,-24,-0]],["head",19,[0,-24,-0],[0,-25.7,-0]],["jL",20,[-.22,-24.55,.05],[-.3,-25.75,.1]],["jR",20,[.22,-24.55,.05],[.3,-25.75,.1]],["a00",19,[.2102,-23.4,-.065],[1.0222,-23.4,-.3162]],["a01",23,[1.0222,-23.4,-.3162],[1.8342,-23.4,-.5674]],["a02",24,[1.8342,-23.4,-.5674],[2.6463,-23.4,-.8186]],["a03",25,[2.6463,-23.4,-.8186],[3.4583,-23.4,-1.0698]],["a04",26,[3.4583,-23.4,-1.0698],[4.2704,-23.4,-1.321]],["a05",27,[4.2704,-23.4,-1.321],[5.0824,-23.4,-1.5722]],["a06",28,[5.0824,-23.4,-1.5722],[5.8944,-23.4,-1.8234]],["a07",29,[5.8944,-23.4,-1.8234],[6.7065,-23.4,-2.0746]],["f000",30,[6.8578,-23.4,-2.0227],[7.3876,-23.4,-1.8412]],["f001",31,[7.3876,-23.4,-1.8412],[7.9836,-23.4,-1.6371]],["f010",30,[6.8658,-23.4,-2.0889],[7.4235,-23.4,-2.1393]],["f011",33,[7.4235,-23.4,-2.1393],[8.051,-23.4,-2.1959]],["f020",30,[6.8461,-23.4,-2.1527],[7.3348,-23.4,-2.426]],["f021",35,[7.3348,-23.4,-2.426],[7.8847,-23.4,-2.7336]],["f030",30,[6.8021,-23.4,-2.2028],[7.1369,-23.4,-2.6517]],["f031",37,[7.1369,-23.4,-2.6517],[7.5135,-23.4,-3.1567]],["a10",18,[-.1622,-22.2,-.1486],[-.789,-22.2,-.7227]],["a11",39,[-.789,-22.2,-.7227],[-1.4158,-22.2,-1.2969]],["a12",40,[-1.4158,-22.2,-1.2969],[-2.0426,-22.2,-1.871]],["a13",41,[-2.0426,-22.2,-1.871],[-2.6694,-22.2,-2.4452]],["a14",42,[-2.6694,-22.2,-2.4452],[-3.2961,-22.2,-3.0193]],["a15",43,[-3.2961,-22.2,-3.0193],[-3.9229,-22.2,-3.5935]],["a16",44,[-3.9229,-22.2,-3.5935],[-4.5497,-22.2,-4.1676]],["a17",45,[-4.5497,-22.2,-4.1676],[-5.1765,-22.2,-4.7418]],["f100",46,[-5.2082,-22.2,-4.8986],[-5.319,-22.2,-5.4475]],["f101",47,[-5.319,-22.2,-5.4475],[-5.4437,-22.2,-6.0651]],["f110",46,[-5.2694,-22.2,-4.872],[-5.5944,-22.2,-5.3281]],["f111",49,[-5.5944,-22.2,-5.3281],[-5.96,-22.2,-5.8411]],["f120",46,[-5.3144,-22.2,-4.8229],[-5.7971,-22.2,-5.1067]],["f121",51,[-5.7971,-22.2,-5.1067],[-6.3402,-22.2,-5.4261]],["f130",46,[-5.3355,-22.2,-4.7596],[-5.892,-22.2,-4.8219]],["f131",53,[-5.892,-22.2,-4.8219],[-6.5181,-22.2,-4.8921]],["a20",17,[-.0464,-21,.2151],[-.2256,-21,1.046]],["a21",55,[-.2256,-21,1.046],[-.4047,-21,1.8769]],["a22",56,[-.4047,-21,1.8769],[-.5839,-21,2.7078]],["a23",57,[-.5839,-21,2.7078],[-.7631,-21,3.5387]],["a24",58,[-.7631,-21,3.5387],[-.9423,-21,4.3696]],["a25",59,[-.9423,-21,4.3696],[-1.1214,-21,5.2005]],["a26",60,[-1.1214,-21,5.2005],[-1.3006,-21,6.0314]],["a27",61,[-1.3006,-21,6.0314],[-1.4798,-21,6.8623]],["f200",62,[-1.5992,-21,6.9688],[-2.0171,-21,7.3416]],["f201",63,[-2.0171,-21,7.3416],[-2.4872,-21,7.7609]],["f210",62,[-1.5454,-21,7.0082],[-1.7749,-21,7.519]],["f211",65,[-1.7749,-21,7.519],[-2.0332,-21,8.0936]],["f220",62,[-1.4802,-21,7.0223],[-1.4815,-21,7.5823]],["f221",67,[-1.4815,-21,7.5823],[-1.483,-21,8.2123]],["f230",62,[-1.4149,-21,7.0085],[-1.1878,-21,7.5204]],["f231",69,[-1.1878,-21,7.5204],[-.9323,-21,8.0962]],["a30",16,[.0482,-19.8,-.2147],[.2343,-19.8,-1.044]],["a31",71,[.2343,-19.8,-1.044],[.4205,-19.8,-1.8734]],["a32",72,[.4205,-19.8,-1.8734],[.6066,-19.8,-2.7028]],["a33",73,[.6066,-19.8,-2.7028],[.7928,-19.8,-3.5321]],["a34",74,[.7928,-19.8,-3.5321],[.979,-19.8,-4.3615]],["a35",75,[.979,-19.8,-4.3615],[1.1651,-19.8,-5.1908]],["a36",76,[1.1651,-19.8,-5.1908],[1.3513,-19.8,-6.0202]],["a37",77,[1.3513,-19.8,-6.0202],[1.5374,-19.8,-6.8496]],["f300",78,[1.6577,-19.8,-6.9551],[2.0787,-19.8,-7.3243]],["f301",79,[2.0787,-19.8,-7.3243],[2.5524,-19.8,-7.7397]],["f310",78,[1.6042,-19.8,-6.995],[1.8381,-19.8,-7.5038]],["f311",81,[1.8381,-19.8,-7.5038],[2.1012,-19.8,-8.0762]],["f320",78,[1.5392,-19.8,-7.0096],[1.5452,-19.8,-7.5695]],["f321",83,[1.5452,-19.8,-7.5695],[1.552,-19.8,-8.1995]],["f330",78,[1.4738,-19.8,-6.9964],[1.251,-19.8,-7.5101]],["f331",85,[1.251,-19.8,-7.5101],[1.0003,-19.8,-8.0881]],["a40",15,[-.2096,-18.6,.0668],[-1.0195,-18.6,.3248]],["a41",87,[-1.0195,-18.6,.3248],[-1.8294,-18.6,.5828]],["a42",88,[-1.8294,-18.6,.5828],[-2.6393,-18.6,.8408]],["a43",89,[-2.6393,-18.6,.8408],[-3.4492,-18.6,1.0988]],["a44",90,[-3.4492,-18.6,1.0988],[-4.2591,-18.6,1.3568]],["a45",91,[-4.2591,-18.6,1.3568],[-5.069,-18.6,1.6148]],["a46",92,[-5.069,-18.6,1.6148],[-5.8789,-18.6,1.8729]],["a47",93,[-5.8789,-18.6,1.8729],[-6.6888,-18.6,2.1309]],["f400",94,[-6.8406,-18.6,2.0803],[-7.3719,-18.6,1.9033]],["f401",95,[-7.3719,-18.6,1.9033],[-7.9696,-18.6,1.7042]],["f410",94,[-6.848,-18.6,2.1466],[-7.4053,-18.6,2.2016]],["f411",97,[-7.4053,-18.6,2.2016],[-8.0323,-18.6,2.2635]],["f420",94,[-6.8278,-18.6,2.2101],[-7.3142,-18.6,2.4876]],["f421",99,[-7.3142,-18.6,2.4876],[-7.8614,-18.6,2.7998]],["f430",94,[-6.7834,-18.6,2.2599],[-7.1144,-18.6,2.7116]],["f431",101,[-7.1144,-18.6,2.7116],[-7.4867,-18.6,3.2198]],["a50",13,[.1635,-16.2,.1472],[.7951,-16.2,.7161]],["a51",103,[.7951,-16.2,.7161],[1.4266,-16.2,1.2849]],["a52",104,[1.4266,-16.2,1.2849],[2.0582,-16.2,1.8538]],["a53",105,[2.0582,-16.2,1.8538],[2.6898,-16.2,2.4226]],["a54",106,[2.6898,-16.2,2.4226],[3.3214,-16.2,2.9915]],["a55",107,[3.3214,-16.2,2.9915],[3.953,-16.2,3.5604]],["a56",108,[3.953,-16.2,3.5604],[4.5846,-16.2,4.1292]],["a57",109,[4.5846,-16.2,4.1292],[5.2162,-16.2,4.6981]],["f500",110,[5.2492,-16.2,4.8546],[5.3646,-16.2,5.4026]],["f501",111,[5.3646,-16.2,5.4026],[5.4945,-16.2,6.0191]],["f510",110,[5.3101,-16.2,4.8276],[5.639,-16.2,5.2809]],["f511",113,[5.639,-16.2,5.2809],[6.0089,-16.2,5.7908]],["f520",110,[5.3548,-16.2,4.778],[5.8399,-16.2,5.0578]],["f521",115,[5.8399,-16.2,5.0578],[6.3856,-16.2,5.3726]],["f530",110,[5.3753,-16.2,4.7145],[5.9324,-16.2,4.7722]],["f531",117,[5.9324,-16.2,4.7722],[6.559,-16.2,4.8371]],["v00",19,[.2369,-23.16,-.2439],[.2369,-23.78,-.2439]],["v01",119,[.2369,-23.78,-.2439],[.2369,-24.4,-.2439]],["v02",120,[.2369,-24.4,-.2439],[.2369,-25.02,-.2439]],["v03",121,[.2369,-25.02,-.2439],[.2369,-25.64,-.2439]],["v04",122,[.2369,-25.64,-.2439],[.2369,-26.26,-.2439]],["v10",18,[-.3394,-21.96,.0198],[-.3394,-22.58,.0198]],["v11",124,[-.3394,-22.58,.0198],[-.3394,-23.2,.0198]],["v12",125,[-.3394,-23.2,.0198],[-.3394,-23.82,.0198]],["v13",126,[-.3394,-23.82,.0198],[-.3394,-24.44,.0198]],["v14",127,[-.3394,-24.44,.0198],[-.3394,-25.06,.0198]],["v20",17,[.2637,-20.76,.2146],[.2637,-21.38,.2146]],["v21",129,[.2637,-21.38,.2146],[.2637,-22,.2146]],["v22",130,[.2637,-22,.2146],[.2637,-22.62,.2146]],["v23",131,[.2637,-22.62,.2146],[.2637,-23.24,.2146]],["v24",132,[.2637,-23.24,.2146],[.2637,-23.86,.2146]],["v30",15,[-.0495,-18.36,-.3364],[-.0495,-18.98,-.3364]],["v31",134,[-.0495,-18.98,-.3364],[-.0495,-19.6,-.3364]],["v32",135,[-.0495,-19.6,-.3364],[-.0495,-20.22,-.3364]],["v33",136,[-.0495,-20.22,-.3364],[-.0495,-20.84,-.3364]],["v34",137,[-.0495,-20.84,-.3364],[-.0495,-21.46,-.3364]],["v40",13,[-.1907,-15.96,.2815],[-.1907,-16.58,.2815]],["v41",139,[-.1907,-16.58,.2815],[-.1907,-17.2,.2815]],["v42",140,[-.1907,-17.2,.2815],[-.1907,-17.82,.2815]],["v43",141,[-.1907,-17.82,.2815],[-.1907,-18.44,.2815]],["v44",142,[-.1907,-18.44,.2815],[-.1907,-19.06,.2815]],["v50",11,[.3308,-13.56,-.0787],[.3308,-14.18,-.0787]],["v51",144,[.3308,-14.18,-.0787],[.3308,-14.8,-.0787]],["v52",145,[.3308,-14.8,-.0787],[.3308,-15.42,-.0787]],["v53",146,[.3308,-15.42,-.0787],[.3308,-16.04,-.0787]],["v54",147,[.3308,-16.04,-.0787],[.3308,-16.66,-.0787]],["v60",9,[-.2971,-11.16,-.1654],[-.2971,-11.78,-.1654]],["v61",149,[-.2971,-11.78,-.1654],[-.2971,-12.4,-.1654]],["v62",150,[-.2971,-12.4,-.1654],[-.2971,-13.02,-.1654]],["v63",151,[-.2971,-13.02,-.1654],[-.2971,-13.64,-.1654]],["v64",152,[-.2971,-13.64,-.1654],[-.2971,-14.26,-.1654]],["v70",7,[.1074,-8.76,.3226],[.1074,-9.38,.3226]],["v71",154,[.1074,-9.38,.3226],[.1074,-10,.3226]],["v72",155,[.1074,-10,.3226],[.1074,-10.62,.3226]],["v73",156,[.1074,-10.62,.3226],[.1074,-11.24,.3226]],["v74",157,[.1074,-11.24,.3226],[.1074,-11.86,.3226]]]};var gi=49,xi=10,Pn=20,fh=1.2,N_=Pn*fh,wa=23.3,hh=.85,Ot=H(),Zt=H(),Ci=H(),If=H(),zs=H(),uh=H(0,1,0),Ns=H(0,-1,0),dr=Fe(),Lf=new Ve,H0=()=>Ds("vine",Pf),dh=class extends Rn{constructor(t,e){super(t,Pf,e,3);let i=this.ix;this.nk=Array.from({length:Pn},(n,s)=>i["n"+s]),this.inv=this.nk.map(n=>ye(Ns,H(0,0,1),this.A[n],Fe()).invert()),this.hinv=ye(Ns,H(0,0,1),this.A[i.head],Fe()).invert(),this.P=Array.from({length:Pn+1},()=>H()),this.arm=[0,1,2,3,4,5].map(n=>{let s=Array.from({length:8},(a,l)=>i[`a${n}${l}`]),o=H().subVectors(this.E[s[7]],this.A[s[0]]).normalize();return{k:n,i:s,dir:o,par:this.B[s[0]][1],inv:s.map(a=>ye(o,uh,this.A[a],Fe()).invert()),P:Array.from({length:9},()=>H()),g:H(),from:H(),to:H(),n:H(0,1,0),t:1,hold:9,up:H(0,1,0),curl:.3,f:[0,1,2,3].map(a=>({i:[i[`f${n}${a}0`],i[`f${n}${a}1`]],ax:H().crossVectors(uh,H().subVectors(this.E[i[`f${n}${a}0`]],this.A[i[`f${n}${a}0`]])).normalize()}))}}),this.vn=[0,1,2,3,4,5,6,7].map(n=>{let s=[0,1,2,3,4].map(o=>i[`v${n}${o}`]);return new ts(this,s,this.B[s[0]][1],{stiff:.02,drag:.975})}),this.dr=new Cn(t,10),this.src=[H(),H()],this.hp=H(),this.hv=H(),this.hq=new Ve,this.out=11,this.say=["\u041B\u043E\u0437\u0430 \u043F\u043E\u0434\u043D\u044F\u043B\u0430 \u0442\u0435\u0431\u044F \u043D\u0430\u0432\u0435\u0440\u0445","\u041E\u043D\u0430 \u0441\u043B\u0435\u043F\u0430\u044F \u0438 \u0447\u0443\u0432\u0441\u0442\u0432\u0443\u0435\u0442 \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0435. \u041A\u043E\u0433\u0434\u0430 \u0441\u043F\u0443\u0441\u043A\u0430\u0435\u0442\u0441\u044F, \u0437\u0430\u043C\u0440\u0438 \u0438 \u043D\u0435 \u0441\u0432\u0435\u0442\u0438 \u043D\u0430 \u043D\u0435\u0451. \u041D\u0430 \u0434\u043D\u0435 \u043A\u043E\u043B\u043E\u0434\u0446\u0430 \u043F\u043E\u0434 \u043A\u0430\u0440\u043D\u0438\u0437\u043E\u043C \u043D\u0435 \u0434\u043E\u0441\u0442\u0430\u0451\u0442. \u0412\u0441\u043F\u044B\u0448\u043A\u0430 \u0437\u0430\u0441\u0442\u0430\u0432\u043B\u044F\u0435\u0442 \u0435\u0451 \u0440\u0430\u0437\u0436\u0430\u0442\u044C \u0440\u0443\u043A\u0443."],this.reset()}reset(){this.act="high",this.at=0,this.al=0,this.mv=0,this.cool=6,this.menace=this.gaze=0,this.hp.set(gi,13,xi),this.hv.set(0,0,0),this.out=11,this.fresh=1,this.dr.clear(),this.show(0)}go(t){this.act=t,this.at=0}hear(t,e,i,n){this.on&&this.zone&&n>=9&&(this.al=Math.min(1.2,this.al+(n>=20?.4:n>=14?.1:.05)))}blind(){if(!this.on||this.hp.distanceTo(this.G.eye)>15)return!1;let t=this.G.snd;return t.clip("shriek",this.head,1.5,.55),t.clip("crack",this.head,1.2,.5),this.go("back"),this.al=0,this.cool=26,!0}update(t){let e=this.G,i=e.p,n=e.g,s=e.snd,o=e.mode==="play";if(this.at+=t,Math.hypot(i.x-gi,i.z-xi)>25||i.x<36){this.on&&this.reset();return}this.on||(this.show(1),this.fresh=1);let l=this.zone=i.x>38.9&&i.x<59.1&&i.z>-.2&&i.z<20.2&&i.y<5.2,c=i.y<-2,h=n.on&&["hunt","reach","grab"].includes(n.act);if(this.cool=Math.max(0,this.cool-t),o&&l&&!i.hide){let v=i.sp<.25?-.15:i.sp>3.6?.5:i.duck>.5?.045:.13;Ot.subVectors(this.head,e.eye);let m=Ot.length();e.torch&&m<24&&Ot.divideScalar(m).dot(e.td)>.955&&(v+=.24),this.al=Jt(this.al+t*v,0,1.2)}else this.al=Math.max(0,this.al-t*.25);(this.cool>0||h)&&(this.al=Math.min(this.al,.3));let u=this.act,f=1.6,d=3.2;zs.set(gi+Math.sin(e.t*.21)*1.2,13+Math.sin(e.t*.33)*.8,xi+Math.cos(e.t*.17)*1.2),Ot.set(i.x-gi,0,i.z-xi);let g=Ot.length()||1;if(Ot.divideScalar(g),u==="high")this.menace=0,o&&l&&Math.random()<t*.16&&s.clip("creak",this.head,1.3,.36+Math.random()*.12),this.al>.36&&(this.go("look"),s.clip("creak",this.head,2,.4),s.at("rustle",this.head,2.4),n.act==="away"&&(n.cool=Math.max(n.cool,20)),this.told||(this.told=1,e.tip("\u0417\u0430\u043C\u0440\u0438. \u041E\u043D\u0430 \u0441\u043B\u0435\u043F\u0430\u044F \u0438 \u0447\u0443\u0432\u0441\u0442\u0432\u0443\u0435\u0442 \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0435")));else if(u==="look")this.menace=.35,f=3,zs.set(gi+Ot.x*Math.min(g,6)*.75,c?1.5:6.4,xi+Ot.z*Math.min(g,6)*.75),Math.random()<t*.8&&s.at("rustle",this.head,1.4),this.al>.8&&this.at>1.2&&(this.go("near"),s.clip("growl",this.head,1.5,.6),e.seen(),this.mv=0),(this.al<.06&&this.at>5||!l)&&(this.go("back"),this.cool=5);else if(u==="near"||u==="lash"){f=6,d=5,this.menace=.9;let v=c?5.6:7.7,m=Math.max(0,g-2.3)/g;zs.set(gi+Jt((i.x-gi)*m,-v,v),c?Math.max(-3.9,i.y+2.9):i.y+2.75+Math.sin(e.t*1.1)*.2,xi+Jt((i.z-xi)*m,-v,v)),zs.x+=Math.sin(e.t*.8)*.3,zs.z+=Math.cos(e.t*.67)*.3;let p=this.hp.distanceTo(zs)<1.3;if(u==="near")p&&!this.got&&(this.got=1,this.at=0,this.mv=0,s.clip("breath",this.head,1.8,.55)),!p&&this.at<4&&(this.got=0),this.got&&o&&(this.mv=Jt(this.mv+t*(i.sp>3.4?2.4:i.sp>.3?i.duck>.5?.5:1.15:-.12),0,3),(this.bt=(this.bt||0)-t)<=0&&(this.bt=2.3,s.clip(Math.random()<.6?"breath":"gurgle",this.head,1.5,.5+Math.random()*.15)),this.mv>.95&&l&&this.at>.5?(this.go("lash"),s.clip("shriek",this.head,1.5,.6),s.play("cast",3)):this.at>6.5&&(this.go("back"),this.al=0,this.cool=22,s.clip("creak",this.head,1.5,.45))),!l&&this.at>1&&(this.go("back"),this.cool=9);else{let y=this.arm[0].P[8];this.at>.22&&y.distanceTo(Zt.set(i.x,e.eye.y-.35,i.z))<1.1&&o?(this.go("hoist"),e.mode="dying",e.killer=this,i.hide=null,e.hold=null,this.p0=H(i.x,i.y,i.z),s.play("scream",1),s.clip("crack",null,1.2,.6),e.pulse("scare",1.6)):this.at>1.1&&(this.go("near"),this.got=1,this.mv=.3)}}else if(u==="hoist"){this.menace=1,f=5,d=4;let v=ti((this.at-.25)/2.2);if(zs.set(gi+(this.p0.x-gi)*.5,this.p0.y+3+v*6,xi+(this.p0.z-xi)*.5),e.mode==="dying"){Ot.subVectors(this.p0,H(gi,this.p0.y,xi)).setY(0).normalize(),Zt.copy(this.head).addScaledVector(Ot,1.35),Zt.y-=1.85;let m=Math.min(1,t*(1.4+this.at*2));this.at>.25&&(i.x+=(Zt.x-i.x)*m,i.y+=(Zt.y-i.y)*m,i.z+=(Zt.z-i.z)*m),Math.random()<t*5&&(s.clip("crack",null,.8,.5+Math.random()*.4),e.pulse("hit",.6)),this.at>2.7&&e.dead()}else this.at>4&&this.go("back")}else f=3.4,this.menace=Math.max(0,this.menace-t*.4),this.at>3.5&&this.go("high");this.gaze=(u==="near"||u==="lash")&&o&&this.hp.distanceTo(e.eye)<7?1:0,this.pose(t,zs,f,d,c),this.dr.update(t,this.src,this.gaze?1.6:.15)}pose(t,e,i,n,s){let o=this.G,a=this.W,l=this.ix,c=o.t,h=this.P,u=o.eye,f=o.world,d=this.fresh,g=["near","lash","hoist"].includes(this.act),v=s&&g?wa-4:wa;this.oy=d?wa:(this.oy??wa)+Jt(v-(this.oy??wa),-t*1.8,t*1.8);let m=this.oy;Ot.subVectors(e,this.hp);let p=Ot.length(),y=i;Zt.copy(Ot).multiplyScalar(Math.min(y,p*2.2)/(p||1)),this.hv.lerp(Zt,Math.min(1,t*n)),this.hp.addScaledVector(this.hv,t);let _=this.act==="near"||this.act==="lash"||this.act==="hoist"||this.act==="look",x=Math.min(N_,Math.hypot(this.hp.x-gi,this.hp.y-m,this.hp.z-xi)+1.1);this.out+=Jt(x-this.out,-t*5,t*9),d&&(this.out=x),Ot.subVectors(u,this.hp);let M=Ci.copy(Ot).setY(0);if(M.lengthSq()<.05&&M.set(0,0,1),M.normalize(),_){M.copy(Ot).normalize();let I=Ns.dot(M);Zt.copy(Ns).addScaledVector(M,-I),Zt.lengthSq()<.04&&Zt.set(gi-this.hp.x,.1,xi-this.hp.z),Zt.normalize().addScaledVector(M,this.act==="lash"||this.act==="hoist"?.42:.26).normalize()}else Zt.set(Math.sin(c*.4)*.3,-1,Math.cos(c*.31)*.3).normalize(),M.set(Math.sin(c*.15),0,Math.cos(c*.15));ye(Zt,M,If.set(0,0,0),dr),Lf.setFromRotationMatrix(dr).multiply(new Ve().setFromAxisAngle(If.set(0,0,1),Math.sin(c*.53)*(_?.45:.2))),d?this.hq.copy(Lf):this.hq.slerp(Lf,Math.min(1,t*2.6));let S=If.set(0,0,1).applyQuaternion(this.hq),w=this.hp.x-S.x*.9,E=this.hp.y-S.y*.9,T=this.hp.z-S.z*.9,b=0,C=[];for(let I=0;I<=Pn;I++){let D=this.out-(Pn-I)*fh;if(C[I]=D,D<0){let U=3.3*ti(-D/5),O=D/3.1+c*.03;h[I].set(gi+Math.cos(O)*U,m+.1+Math.sin(D*1.3+c*.4)*.25,xi+Math.sin(O)*U),b=I+1}else{let U=D/this.out;Ot.set(gi+(w-gi)*U,m+(E-m)*U,xi+(T-xi)*U);let O=Math.sin(U*Math.PI)*.62;Ot.x+=Math.sin(U*7-c*.8)*O,Ot.z+=Math.cos(U*6.1-c*.67)*O,d||C[I-1]<0?h[I].copy(Ot):h[I].lerp(Ot,Math.min(1,t*3))}}for(let I=0;I<8;I++){h[Pn].set(w,E,T);for(let D=Pn-1;D>=b;D--)Ot.subVectors(h[D],h[D+1]).setLength(fh),h[D].copy(h[D+1]).add(Ot);for(let D=b;D<=Pn;D++){let U=D===b?C[b]:fh;D===b?Ci.set(gi,m,xi):Ci.copy(h[D-1]),Ot.subVectors(h[D],Ci),Ot.lengthSq()<1e-8&&Ot.copy(Ns),h[D].copy(Ci).addScaledVector(Ot.normalize(),U)}}Zt.set(0,0,1);for(let I=0;I<Pn;I++)Ot.subVectors(h[I+1],h[I]).normalize(),Zt.addScaledVector(Ot,-Zt.dot(Ot)),Zt.lengthSq()<1e-4&&Zt.set(Ot.y,-Ot.x,.1),Zt.normalize(),a[this.nk[I]].multiplyMatrices(ye(Ot,Zt,h[I],dr),this.inv[I]);a[l.head].makeRotationFromQuaternion(this.hq).setPosition(h[Pn]).multiply(this.hinv);let P=this.act==="near"?.28+Math.sin(c*2.2)*.1:this.act==="lash"||this.act==="hoist"?.75+Math.sin(c*17)*.12:.05;this.jw=(this.jw||0)+(P-(this.jw||0))*Math.min(1,t*6),this.set(l.jL,0,0,-this.jw),this.set(l.jR,0,0,this.jw),this.head.set(0,-24.9,.25).applyMatrix4(a[l.head]),this.src[0].set(.12,-25.5,.1).applyMatrix4(a[l.head]),this.src[1].set(-.1,-25.4,.1).applyMatrix4(a[l.head]);for(let I of this.arm)this.limb(I,t,d);for(let I of this.vn)d&&(I.fresh=1),I.step(t);this.fresh=0,this.glow(t,this.hp.x,this.hp.y>6?-7:Math.max(-7,this.hp.y-2),this.hp.z),this.push()}limb(t,e,i){let n=this.G,s=this.W,o=n.world,a=n.t,l=t.k,c=t.P,h=this.act,u=n.eye,f=Ot.copy(this.A[t.i[0]]).applyMatrix4(s[t.par]).clone(),d=0,g=H().subVectors(u,this.head).setY(0).normalize(),v=H(g.z,0,-g.x);if((h==="near"||h==="lash"||h==="hoist")&&l<2){d=1;let _=l?-1:1,x=Math.sin(a*23+l)*.02;Zt.copy(u).addScaledVector(v,_*(.62+Math.sin(a*1.3+l*2)*.16)).addScaledVector(g,-.25+Math.sin(a*.9+l)*.2),Zt.y+=-.15+Math.sin(a*1.1+l*1.7)*.28+x,h==="lash"&&l===0&&Zt.copy(u).addScaledVector(g,this.at<.16?-1.6:.05).setY(u.y-.35),h==="hoist"&&Zt.copy(u).addScaledVector(v,_*.34).setY(u.y-.5);let M=h==="near"?4.5:16;Ci.subVectors(Zt,t.g);let S=Ci.length();t.g.addScaledVector(Ci,Math.min(1,e*M/Math.max(S,.25))),t.up.lerp(uh,e*4),t.t=1,t.hold=0}else{t.hold-=e;let _=t.g.distanceTo(f);if(t.t>=1&&(t.hold<=0||_>6.7)&&!this.arm.some(x=>x!==t&&x.t<1&&Math.random()<.7)){let x=Math.atan2(t.dir.x,t.dir.z)+(Math.random()-.5)*.9;Zt.set(Math.sin(x),-.05-Math.random()*.75,Math.cos(x)).normalize();let M=o.first(f,Zt,6.5);t.from.copy(t.g),M?(t.to.copy(M.point),t.n.copy(M.face.normal),t.n.dot(Zt)>0&&t.n.negate(),t.to.addScaledVector(t.n,.06),t.fix=1):(t.to.copy(f).addScaledVector(Zt,5.2),t.n.set(0,1,0),t.fix=0),t.t=0,t.hold=4+Math.random()*6}if(t.t<1){t.t=Math.min(1,t.t+e*1.5);let x=ti(t.t);t.g.lerpVectors(t.from,t.to,x),t.g.y+=Math.sin(x*Math.PI)*.9,t.up.lerp(t.n,Math.min(1,e*8)),t.t>=1&&t.fix&&(n.snd.clip("creak",t.g,.7,.5+Math.random()*.3),n.snd.at("thud",t.g,.8))}else t.fix||t.g.lerp(Ci.copy(f).addScaledVector(t.dir,3.4+Math.sin(a*.5+l)).addScaledVector(Ns,3.6+Math.sin(a*.37+l*2)),Math.min(1,e*.9))}if(i){t.g.copy(f).addScaledVector(t.dir,4).addScaledVector(Ns,3),t.hold=Math.random()*2,t.t=1,t.fix=0;for(let _=0;_<9;_++)c[_].copy(f).addScaledVector(t.dir,_*hh*.8).addScaledVector(Ns,_*_*.06)}for(let _=1;_<8;_++){let x=_/8;c[_].addScaledVector(t.dir,e*1.6*(1-x)),c[_].y+=e*(d?1.1:x<.4?.8:-.9),c[_].x+=Math.sin(a*1.7+_+l)*e*.25,c[_].z+=Math.cos(a*1.5+_*1.2+l)*e*.25}Ci.subVectors(t.g,f);let m=hh*8*.985;Ci.length()>m&&Ci.setLength(m),Ci.add(f);for(let _=0;_<6;_++){c[8].copy(Ci);for(let x=7;x>=0;x--)Ot.subVectors(c[x],c[x+1]).setLength(hh),c[x].copy(c[x+1]).add(Ot);c[0].copy(f);for(let x=1;x<9;x++)Ot.subVectors(c[x],c[x-1]).setLength(hh),c[x].copy(c[x-1]).add(Ot)}Zt.copy(uh);for(let _=0;_<8;_++)Ot.subVectors(c[_+1],c[_]).normalize(),_===7&&Zt.lerp(t.up,.8),Zt.addScaledVector(Ot,-Zt.dot(Ot)),Zt.lengthSq()<1e-4&&Zt.set(-Ot.y,Ot.x,.1),Zt.normalize(),s[t.i[_]].multiplyMatrices(ye(Ot,Zt,c[_],dr),t.inv[_]),Zt.set(dr.elements[4],dr.elements[5],dr.elements[6]);let y=h==="hoist"&&l<2?1.05:d?.25+Math.sin(a*6+l)*.18:t.fix&&t.t>=1?.55:.35;t.curl+=(y-t.curl)*Math.min(1,e*9),t.f.forEach((_,x)=>{let M=t.curl+Math.sin(a*3.1+x*1.3+l)*.1;this.axis(_.i[0],_.ax,M*.8),this.axis(_.i[1],_.ax,M*1.15)})}};var ns={nv:13187,nt:25174,bones:[["a_s",-1,[0,0,-.17],[0,0,.17]],["a_n",-1,[0,0,-.42],[0,0,-.4]],["a_l0",0,[-.19,.03,-0],[-.6,.44,-0]],["a_l1",2,[-.6,.44,-0],[-1.02,-.42,-0]],["a_l2",3,[-1.02,-.42,-0],[-1.36,-.47,-0]],["a_r0",0,[.19,.03,-0],[.6,.44,-0]],["a_r1",5,[.6,.44,-0],[1.02,-.42,-0]],["a_r2",6,[1.02,-.42,-0],[1.36,-.47,-0]],["b_s",-1,[6,0,-.17],[6,0,.17]],["b_n",-1,[6,0,-.42],[6,0,-.4]],["b_l0",8,[5.81,.03,-0],[5.4,.44,-0]],["b_l1",10,[5.4,.44,-0],[4.98,-.42,-0]],["b_l2",11,[4.98,-.42,-0],[4.64,-.47,-0]],["b_r0",8,[6.19,.03,-0],[6.6,.44,-0]],["b_r1",13,[6.6,.44,-0],[7.02,-.42,-0]],["b_r2",14,[7.02,-.42,-0],[7.36,-.47,-0]],["c_s",-1,[12,0,-.17],[12,0,.17]],["c_n",-1,[12,0,-.42],[12,0,-.4]],["c_l0",16,[11.81,.03,-0],[11.4,.44,-0]],["c_l1",18,[11.4,.44,-0],[10.98,-.42,-0]],["c_l2",19,[10.98,-.42,-0],[10.64,-.47,-0]],["c_r0",16,[12.19,.03,-0],[12.6,.44,-0]],["c_r1",21,[12.6,.44,-0],[13.02,-.42,-0]],["c_r2",22,[13.02,-.42,-0],[13.36,-.47,-0]],["d_s",-1,[18,0,-.17],[18,0,.17]],["d_n",-1,[18,0,-.42],[18,0,-.4]],["d_l0",24,[17.81,.03,-0],[17.4,.44,-0]],["d_l1",26,[17.4,.44,-0],[16.98,-.42,-0]],["d_l2",27,[16.98,-.42,-0],[16.64,-.47,-0]],["d_r0",24,[18.19,.03,-0],[18.6,.44,-0]],["d_r1",29,[18.6,.44,-0],[19.02,-.42,-0]],["d_r2",30,[19.02,-.42,-0],[19.36,-.47,-0]],["t_s",-1,[24,0,-.17],[24,0,.17]],["t_n",-1,[24,0,-.42],[24,0,-.4]],["h_h",-1,[30,0,-0],[30,.02,.62]],["h_n",-1,[30,0,-.3],[30,0,-.28]],["h_j",34,[30,-.13,.12],[30,-.24,.66]],["h_l0",34,[29.8,-.06,.06],[29.56,-.05,.44]],["h_l1",37,[29.56,-.05,.44],[29.93,-.08,.96]],["h_r0",34,[30.2,-.06,.06],[30.44,-.05,.44]],["h_r1",39,[30.44,-.05,.44],[30.07,-.08,.96]]],kit:{a:[0,1595,0,3080,2500],b:[1595,3446,3080,6608,5580],c:[3446,5569,6608,10584,9108],d:[5569,7420,10584,14112,13084],t:[7420,8224,14112,15630,15210],h:[8224,13187,15630,25174,23130]},org:{a:[0,0,0],b:[6,0,0],c:[12,0,0],d:[18,0,0],t:[24,0,0],h:[30,0,0]}};var xo=[[[24.6,-30],[49,-30],[49,-1.6]],[[-15,-9.2],[-15,16.2],[5.6,16.2]]].map(r=>{let t=[0];for(let e=1;e<r.length;e++)t.push(t[e-1]+Math.hypot(r[e][0]-r[e-1][0],r[e][1]-r[e-1][1]));return{p:r,l:t,L:t[t.length-1]}}),F_=1.9,ph=H(0,1,0),k_=H(0,0,1),mh=20,B_=6,O_=.42,Df=.47,G0=1.5,gh=.52,Sa=.1,Ea=8,V_=1.5,Aa=5,H_=Array.from({length:Aa*2+1},(r,t)=>Math.exp(-((t-Aa)**2)/11)),G_=Array.from({length:Ea*2+1},(r,t)=>Math.exp(-((t-Ea)**2)/26)),bi=H(),ss=H(),Re=H(),Ae=H(),xh=H(),zf=H(),pr=H(),tn=Fe(),W_=H(),q_=H(),X_=H(),Y_=H(),Z_=H(),Ie={p:H(),n:H()},In={p:H(),n:H()},mr=(()=>{let r=[{k:"h",d:0,s:1.05}],t="acbadcabdc",e=.36;for(let i=0;i<mh+B_;i++){let n=i<mh,s=n?.84+.2*Math.sin(Math.min(1,(i+1)/7)*Math.PI/2)-.36*Math.max(0,(i-9)/(mh-9))**1.4:.66-(i-mh)*.085;i&&(e+=O_*(s+r[r.length-1].s)/2),r.push({k:n?t[i%10]:"t",d:e,s,leg:n?i:-1})}return r})(),yh=mr[mr.length-1].d+.3,W0=async()=>{let r=await Ds("wall",ns),t={p:r.attributes.position.array,n:r.attributes.normal.array,c:r.attributes.col.array,i:r.attributes.bi.array,w:r.attributes.bw.array,f:r.index.array},e=[],i=[],n=Object.fromEntries(ns.bones.map((p,y)=>[p[0],y])),s=0,o=0;mr.forEach((p,y)=>{let _=ns.org[p.k],x={},M=w=>[(w[0]-_[0])*p.s,(w[1]-_[1])*p.s,(w[2]-_[2])*p.s-p.d];ns.bones.forEach((w,E)=>{w[0].startsWith(p.k+"_")&&!w[0].endsWith("_n")&&(x[E]=e.length,e.push([y+w[0].slice(1),w[1]<0?-1:x[w[1]],M(w[2]),M(w[3])]))}),i.push(x);let S=ns.kit[p.k];s+=S[1]-S[0],o+=S[3]-S[2]}),mr.forEach((p,y)=>{let _=i[y+1];i[y][n[p.k+"_n"]]=_?_[n[mr[y+1].k+"_s"]]:i[y][n[p.k+"_s"]]});let a=new Float32Array(s*3),l=new Int8Array(s*4),c=new Uint8Array(s*4),h=new Uint8Array(s*4),u=new Uint8Array(s*4),f=new Uint32Array(o*3),d=[],g=0,v=0;mr.forEach((p,y)=>{let[_,x,M,S]=ns.kit[p.k],w=ns.org[p.k];for(let E=_;E<x;E++){let T=g+E-_;for(let b=0;b<3;b++)a[T*3+b]=(t.p[E*3+b]-w[b])*p.s-(b===2?p.d:0);for(let b=0;b<4;b++)l[T*4+b]=t.n[E*4+b],c[T*4+b]=t.c[E*4+b],u[T*4+b]=t.w[E*4+b],h[T*4+b]=t.w[E*4+b]?i[y][t.i[E*4+b]]:0}for(let E=M*3;E<S*3;E++)f[v+E-M*3]=t.f[E]-_+g;for(let E=M*3;E<ns.kit[p.k][4]*3;E++)d.push(t.f[E]-_+g);g+=x-_,v+=(S-M)*3});let m=new Ee;m.setAttribute("position",new Et(a,3)),m.setAttribute("normal",new Et(l,4,!0)),m.setAttribute("col",new Et(c,4,!0)),m.setAttribute("bi",new Et(h,4)),m.setAttribute("bw",new Et(u,4,!0)),m.setIndex(new Et(f,1)),m.low=new Ee;for(let p of["position","bi","bw"])m.low.setAttribute(p,m.attributes[p]);return m.low.setIndex(new Et(new Uint32Array(d),1)),m.J={bones:e,nv:s,nt:o},m},Nf=(r,t,e,i)=>{let n=(s,o)=>{s=Jt(s,0,r.L);let a=1;for(;a<r.p.length-1&&s>r.l[a];)a++;let l=(s-r.l[a-1])/(r.l[a]-r.l[a-1]),c=r.p[a-1],h=r.p[a];return o.set(c[0]+(h[0]-c[0])*l,F_,c[1]+(h[1]-c[1])*l)};n(t-2.4,ss),n(t+2.4,Re),i.subVectors(Re,ss).normalize(),n(t,e).lerp(Re.add(ss).multiplyScalar(.5),.5)},Ta=(r,t,e)=>{let i=1e9,n=0;for(let s=1;s<r.p.length;s++){let o=r.p[s-1],a=r.p[s],l=a[0]-o[0],c=a[1]-o[1],h=l*l+c*c,u=Jt(((t-o[0])*l+(e-o[1])*c)/h,0,1),f=Math.hypot(t-o[0]-l*u,e-o[1]-c*u);f<i&&(i=f,n=r.l[s-1]+Math.sqrt(h)*u)}return[i,n]},vh=class extends Rn{constructor(t,e){super(t,e.J,e,2);let i=this.ix;this.seg=mr.map((n,s)=>({...n,i:i[s+(n.k==="h"?"_h":"_s")],p:H(),n:H(0,1,0),f:H(0,0,1),x:H(1,0,0),up:0})),this.lg=this.seg.filter(n=>n.leg>=0).flatMap(n=>["l","r"].map((s,o)=>{let a=[0,1,2].map(h=>i[`${n.leg+1}_${s}${h}`]),l=a.map(h=>this.A[h]),c=o?1:-1;return{s:n,sd:c,i:a,o:(n.leg*.137+o*.5+10)%1,hip:H(l[0].x,l[0].y,l[0].z+n.d),l0:l[0].distanceTo(l[1]),l1:l[1].distanceTo(l[2]),inv:[0,1].map(h=>ye(bi.subVectors(this.E[a[h]],l[h]),k_,l[h],Fe()).invert()),h:ye(H(c,0,0),ph,l[2],Fe()).invert(),q:H(0,-90,0),F:[{i:null,p:H(),n:H()},{i:null,p:H(),n:H()}]}})),this.dr=new Cn(t,8),this.src=[H()],this.sw3=H(),this.raw=[],this.mid=[],this.sm=[],this.nrm=H(0,1,0),this.pos=H(),this.ln=H(),this.cp=[H(),H(),H(),H()],this.cu=H(0,1,0),this.lut=Array.from({length:17},()=>({p:H(),l:0})),this.say=["\u041A\u043E\u0441\u0442\u044F\u043D\u0430\u044F \u043C\u043D\u043E\u0433\u043E\u043D\u043E\u0436\u043A\u0430 \u0441\u043D\u044F\u043B\u0430 \u0442\u0435\u0431\u044F","\u041E\u043D\u0430 \u043F\u043E\u043B\u0437\u0430\u0435\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u043F\u043E \u0441\u0442\u0435\u043D\u0430\u043C \u0438 \u043F\u043E\u0442\u043E\u043B\u043A\u0443 \u0438 \u0431\u043E\u0438\u0442\u0441\u044F \u043B\u0443\u0447\u0430. \u0414\u0435\u0440\u0436\u0438 \u0435\u0451 \u0432 \u0441\u0432\u0435\u0442\u0435 \u0444\u043E\u043D\u0430\u0440\u0438\u043A\u0430 \u0441\u0435\u043A\u0443\u043D\u0434\u0443, \u0438 \u043E\u043D\u0430 \u0443\u0439\u0434\u0451\u0442. \u041F\u0435\u0440\u0432\u044B\u0439 \u0443\u0434\u0430\u0440 \u0440\u0430\u043D\u0438\u0442, \u0432\u0442\u043E\u0440\u043E\u0439 \u043F\u043E\u0434\u0440\u044F\u0434 \u0441\u043C\u0435\u0440\u0442\u0435\u043B\u0435\u043D."],this.rails=xo,this.reset()}reset(){this.act="none",this.at=0,this.cool=12,this.menace=this.gaze=0,this.heat=0,this.ck=1,this.in=0,this.hurt=0,this.dr.clear(),this.show(0)}go(t){this.act=t,this.at=0}cast(t,e,i){Nf(this.r,t,xh,pr),zf.set(pr.z,0,-pr.x),bi.copy(zf).multiplyScalar(Math.sin(e)).addScaledVector(ph,Math.cos(e));let n=this.G.world.first(xh,bi,6);return n?(i.p.copy(n.point),i.n.copy(n.face.normal),i.n.dot(bi)>0&&i.n.negate(),this.hm=n.face.a,n.distance):0}grow(t){let e=this.gd;for(let i=0;i<t;i++){let n=e.goal-e.s,s=e.run;s||(e.s<1?e.dir=1:e.s>this.r.L-1?e.dir=-1:Math.abs(n)>.8&&(e.dir=Math.sign(n)));let o=Math.atan2(Jt((e.f1-e.f)*1.7,-1.6,1.6)+Math.sin(e.l*1.25)*.38,e.dir),a=Rf(o-e.h);Math.abs(a)>2.3&&(a=-(Math.sign(e.f)||1)*(Math.sign(Math.cos(e.h))||1)*2),e.h+=Jt(a,-Sa*1.25,Sa*1.25),e.l+=Sa;let l=Jt(e.s+Math.cos(e.h)*Sa,0,this.r.L),c=Jt(e.f+Math.sin(e.h)*Sa/Jt(e.R,1,3),-1.75,1.75);if(s&&l===e.s){e.end=1;return}e.s=l,e.f=c;let h={p:H(),n:H(),s:e.s,f:e.f,h:e.h,l:e.l,R:e.R},u=this.cast(e.s,e.f,h);u&&(e.R=h.R=u,this.raw.push(h),this.soft())}}soft(){let t=this.mean(this.raw,Ea,G_),e=this.mid,i=e[e.length-1],n=e[e.length-2];if(!t)return;if(i){let a=t.p.distanceTo(i.p);if(a<.03)return;if(n&&this.skip<9&&bi.subVectors(t.p,i.p).dot(ss.subVectors(i.p,n.p))<.3*a*ss.length()){this.skip++;return}}this.skip=0,e.push(t);let s=this.mean(e,Aa,H_),o=this.sm[this.sm.length-1];s&&(o&&(s.l=o.l+s.p.distanceTo(o.p)),this.sm.push(s))}mean(t,e,i){let n=t.length-1-e;if(n<e)return null;let s={p:H(),n:H(),l:0,i:t[n]},o=0;for(let a=-e;a<=e;a++)s.p.addScaledVector(t[n+a].p,i[a+e]),s.n.addScaledVector(t[n+a].n,i[a+e]),o+=i[a+e];return s.p.divideScalar(o),s.n.normalize(),s}top(){return this.sm.length?this.sm[this.sm.length-1].l:0}plan(){let{raw:t,mid:e,sm:i,gd:n}=this,s=Math.min(this.find(this.D)+2,i.length-1),o=Math.min(e.indexOf(i[s].i)+Aa,e.length-1),a=Math.min(t.indexOf(e[o].i)+Ea,t.length-1),l=t[a];i.length=s+1,e.length=o+1,t.length=a+1,this.skip=0,n.s=l.s,n.f=l.f,n.h=l.h,n.l=l.l,n.R=l.R,n.end=0}find(t){let e=this.sm,i=0,n=e.length-1;for(;n-i>1;){let s=i+n>>1;e[s].l<=t?i=s:n=s}return i}trail(t,e){let i=this.sm,n=this.find(t),s=i[n],o=i[Math.min(n+1,i.length-1)],a=i[Math.max(0,n-1)],l=i[Math.min(n+2,i.length-1)],c=Jt((t-s.l)/Math.max(1e-4,o.l-s.l),0,1),h=c*c,u=h*c;return e.p.copy(a.p).multiplyScalar(-.5*u+h-.5*c).addScaledVector(s.p,1.5*u-2.5*h+1).addScaledVector(o.p,-1.5*u+2*h+.5*c).addScaledVector(l.p,.5*u-.5*h),e.n.copy(s.n).lerp(o.n,c).normalize(),e}settle(t,e,i,n){this.r=t,this.raw.length=this.mid.length=this.sm.length=0,this.skip=0;let s=e-n*(yh+4),o=n;s<.6?(s=1.2-s,o=-1):s>t.L-.6&&(s=2*(t.L-.6)-s,o=1),s=Jt(s,.6,t.L-.6),this.gd={s,f:i*.4,h:o>0?0:Math.PI,dir:o,goal:o===n?e:o>0?t.L:0,f1:i,l:Math.random()*9,R:2,run:0};let a=this.gd,l=0;for(;l++<420&&!(a.dir===n&&(a.s-e)*n>-.3&&this.top()>yh+.5);)a.dir===n&&(a.goal=e+n*3),this.grow(1);a.goal=e+n*9,this.D=this.top(),this.fill();for(let c of this.lg)c.F[0].i=c.F[1].i=null;this.v=this.acc=0,this.hy=this.hx=0,this.m=2.7,this.wt=0,this.out=this.oa=0,this.jw=.1}fill(){let{raw:t,mid:e,sm:i}=this,n=0;for(;this.top()<this.D+V_&&n++<60&&!this.gd.end;)this.grow(1);for(n=0;i.length>4&&i[2].l<this.D-yh-2;)i.shift(),n=1;n&&(e.splice(0,Math.max(0,e.indexOf(i[0].i)-Aa)),t.splice(0,Math.max(0,t.indexOf(e[0].i)-Ea)))}spawn(t,e,i){let n=this.G,s=Ta(t,n.p.x,n.p.z)[1];this.settle(t,e,i,s>e?1:-1),this.heat=0,this.ck=.6,this.near=0,this.hold=0,this.beat=0,this.vt=0,this.told=0,this.sw=0,this.mat.uniforms.uCM.value=n.world.mt[this.hm],this.mat.uniforms.uFade.value=1,this.fin=1,this.form(0),this.show(1),this.go("lurk")}strike(){let t=this.G,[,e]=Ta(this.r||xo[0],t.p.x,t.p.z),i=xo.map(s=>Ta(s,t.p.x,t.p.z)),n=i[0][0]<i[1][0]?0:1;(!this.raw.length||this.head.distanceTo(t.eye)>4.5)&&(this.settle(xo[n],i[n][1]??e,.5,Nf(xo[n],i[n][1],xh,pr)||pr.dot(t.fwd)>0?-1:1),this.out=.75),this.mat.uniforms.uFade.value=0,this.fin=0,this.ck=0,this.go("eat"),t.mode="dying",t.killer=this,t.p.hide=null,t.hold=null,t.snd.play("scream",1),t.pulse("scare",1.6)}lit(){let t=this.G;if(!t.torch||t.bat<=0||t.p.hide)return 0;for(let e of[this.head,this.seg[4].p,this.seg[8].p]){bi.subVectors(e,t.eye);let i=bi.length();if(i<14&&bi.divideScalar(i).dot(t.td)>.93&&t.world.los(t.eye,Re.copy(e),0))return 1}return 0}blind(){return this.on?(this.flee(1),!0):!1}flee(t){this.G.snd.clip("shriek",this.head,1,1.5),this.go("flee"),this.cool=t?45:26+Math.random()*24;let e=this.gd,i=this.s>this.G.p0s?1:-1;this.plan(),e.run=1,e.dir=i,e.goal=i>0?1e3:-1e3,e.f1=0,this.fill()}update(t){let e=this.G,i=e.p,n=e.g,s=e.snd,o=e.mode==="play";this.at+=t,this.hurt=Math.max(0,this.hurt-t);let a=null,l=9,c=0;if(i.y>-1&&i.y<3)for(let S of xo){let[w,E]=Ta(S,i.x,i.z);w<l&&(l=w,a=S,c=E)}e.p0s=c;let h=l<2.6,u=n.on&&["hunt","reach","grab","corner"].includes(n.act);if(this.in=h?this.in+t:Math.max(0,this.in-t*2),this.act==="none"){if(this.menace=this.gaze=0,!o||i.hide)return;if(this.cool-=t*(h?1:.35),this.cool<=0&&h&&a&&this.in>3&&!u){let S=(Nf(a,c,xh,pr),pr.dot(e.fwd)>0?-1:1),w=c+S*(8+Math.random()*4),E=w>0&&w<a.L?w:c-S*(13+Math.random()*3);E>0&&E<a.L?(this.spawn(a,E,(Math.random()-.5)*1.2),s.clip("creak",this.pos,.6,1.4)):this.cool=2}return}this.s=Ta(this.r,this.head.x,this.head.z)[1];let f=this.gd,d=this.act!=="eat"&&this.lit(),g=c-this.s,v=this.sd||(this.sd=Math.random()<.5?-1:1),m=Math.min(this.head.distanceTo(e.eye),this.pos.distanceTo(e.eye)),p=0,y=0,_=0,x=0,M=45;if(this.act==="lurk"){let S=m<16&&e.lookAt(this.head);if(d){if(this.heat+=this.hold?0:t,this.heat>.15&&!this.sw&&(this.sw=1,e.seen(),s.clip("growl",this.pos,1,1.6)),this.heat>1.15)return this.flee(),this.move(t,7.2,0,0,0,40,d)}else this.heat=Math.max(0,this.heat-t*.3),S||(this.sw=0);let w=this.at<7.5?3.4:.2,E=Math.abs(g),T=E-w,b=Math.abs(c-f.s)<4;if(f.goal=c,f.f1=b?v*1.3:v*(.35+.6*Math.sin(f.l*.33)),(this.beat-=t)<=0){let C=this.gait,P=Math.random();this.gait=C==="still"?P<.62?"dash":"creep":C==="creep"?P<.55?"dash":"still":P<.75?"still":"creep",this.beat=this.gait==="still"?.8+P*1.1:this.gait==="creep"?.9+P*1.3:.35+P*.45,this.gv=this.gait==="still"?0:this.gait==="creep"?.45+P*.4:3.4+P*2.6,this.gait==="dash"&&T>1&&(this.plan(),E<12&&s.clip("crack",this.pos,.5,1.2+P*.5))}if(p=Math.min(this.gv||0,Math.max(0,T)*2.4),E>11&&this.gait!=="still"&&(p=Math.max(p,2.6)),w>1&&T<1.5&&!this.told&&(this.told=1,e.tip("\u041F\u043E \u0441\u0442\u0435\u043D\u0435 \u0447\u0442\u043E-\u0442\u043E \u043F\u043E\u043B\u0437\u0451\u0442. \u0421\u0432\u0435\u0442\u0438 \u043D\u0430 \u043D\u0435\u0433\u043E")),y=d?0:S?.25:.45,x=Jt((6.5-E)/2,0,1),M=this.gait==="dash"?70:this.gait==="still"?60:30,o&&!d&&E<1.3&&h&&!i.hide?this.near+=t:this.near=Math.max(0,this.near-t),this.menace=Jt(1-m/9,0,.7),o&&Math.random()<t*.35&&m<10&&s.clip(Math.random()<.5?"breath":"mutter",this.pos,.8,1.2),this.near>1.1&&(this.go("pounce"),s.clip("shriek",this.pos,1.3,1.25)),!h&&this.in<=0&&this.at>5)return this.cool=14,this.flee(),this.cool=14,this.move(t,7.2,0,0,0,40,d)}else if(this.act==="pounce"){if(p=Jt((Math.abs(g)-.3)*5,0,4),x=1,_=ti((this.at-.22)/.2),this.menace=1,d&&(this.heat+=t*2),this.heat>1.15&&this.at<.3)return this.flee(),this.move(t,7.2,0,0,0,40,d);if(this.at>.4&&o){if(Math.hypot(this.head.x-i.x,this.head.z-i.z)<1.5)return this.hurt>0?this.strike():(this.hurt=45,e.wound(),this.flee(1),this.cool=13,this.move(t,7.2,0,0,0,40,d));this.at>.9&&(this.go("lurk"),this.near=0)}}else if(this.act==="eat")this.menace=1,_=1,Math.random()<t*8&&e.mode==="dying"&&(s.clip("crack",null,.9,.7+Math.random()*.5),e.pulse("hit",.8)),e.mode==="dying"?this.at>2&&e.dead():this.at>2.5&&this.flee(1);else if(this.act==="flee"){p=7.2,y=this.at>1.2?.8:0,this.menace=Math.max(0,this.menace-t),M=40;let S=this.mat.uniforms.uFade;if((f.end||this.at>2.8)&&(S.value=Math.min(1.1,S.value+t*1.1),S.value>=1.1||m>30))return S.value=0,this.show(0),this.sd=0,this.sw=0,this.go("none")}if(this.fin){let S=this.mat.uniforms.uFade;S.value=Math.max(0,S.value-t*1.6),S.value||(this.fin=0)}this.gaze=this.act==="eat"&&o?1:0,this.move(t,p,y,_,x,M,d)}move(t,e,i,n,s,o,a){let l=this.gd,c=Math.max(1,Math.ceil(t/.017)),h=t/c;for(let f=0;f<c;f++){this.acc+=(o*(e-this.v)-2*Math.sqrt(o)*this.acc)*h,this.v+=this.acc*h,this.v<0&&(this.v=this.acc=0);let d=n?260:26;this.oa+=(d*(n-this.out)-2*Math.sqrt(d)*this.oa)*h,this.out=Jt(this.out+this.oa*h,0,1)}this.fill();let u=this.top()-.4;this.D+this.v*t>u?(this.D=Math.max(this.D,Math.min(u,this.D+this.v*t)),l.end&&(this.v*=Math.exp(-t*6))):this.D+=this.v*t,this.wt+=(s-this.wt)*Math.min(1,t*1.8),this.ck+=(i-this.ck)*Math.min(1,t*(i<this.ck?5:1.5)),this.mat.uniforms.uCK.value=this.ck,this.form(t,a),this.dr.update(t,this.src,this.menace>.3&&this.act!=="flee"?.8:0)}curve(t){let e=this.G,i=this.act==="eat",n=this.cp,s=e.eye;i?(Ae.copy(e.dir).negate(),Re.copy(s).addScaledVector(e.dir,1.62+Math.sin(this.at*9)*.05-ti(this.at/.35)*.1).addScaledVector(ph,-.05)):(this.trail(this.D-2.2,Ie),Ae.subVectors(s,Ie.p).normalize(),Re.copy(s).addScaledVector(Ae,-1.35));let o=2.2;for(;o<yh-1&&(this.trail(this.D-o,Ie),!(Ie.p.distanceTo(Re)*1.18<o));)o+=.3;this.m+=(o-this.m)*(t&&this.out>.004?Math.min(1,t*6):1),this.trail(this.D-this.m,Ie),this.trail(this.D-this.m+.2,In),n[0].copy(Ie.p).addScaledVector(Ie.n,Df),bi.subVectors(In.p,Ie.p).normalize();let a=this.m*.33;n[1].copy(n[0]).addScaledVector(bi,a).addScaledVector(Ie.n,a*.35),n[2].copy(Re).addScaledVector(Ae,-a),n[3].copy(Re),i?this.cu.copy(ph).addScaledVector(Ae,-Ae.y).normalize():this.cu.copy(Ie.n);let l=0;for(let c=0;c<=16;c++){let h=c/16,u=1-h,f=this.lut[c];f.p.copy(n[0]).multiplyScalar(u*u*u).addScaledVector(n[1],3*u*u*h).addScaledVector(n[2],3*u*h*h).addScaledVector(n[3],h*h*h),c&&(l+=f.p.distanceTo(this.lut[c-1].p)),f.l=l}this.cl=l}body(t,e){this.trail(this.D-t,e);let i=this.G.t,n=Math.max(0,1-t/1.9),s=n*n*this.wt*(1-this.out);if(e.p.addScaledVector(e.n,Df+Math.sin(i*1.5-t*2.1)*.022),s>.001&&e.p.addScaledVector(e.n,s*(.42+Math.sin(i*.83)*.1)).addScaledVector(this.sw3,s*Math.sin(i*.61)*.26),this.out>.002&&t<this.m){let o=this.cl*(1-Math.max(0,t)/this.m),a=1;for(;a<16&&this.lut[a].l<o;)a++;let l=this.lut[a-1],c=this.lut[a],h=(o-l.l)/Math.max(1e-4,c.l-l.l);bi.copy(l.p).lerp(c.p,h),e.p.lerp(bi,this.out),e.n.lerp(this.cu,this.out*(1-Math.max(0,t)/this.m)).normalize()}return e}form(t,e){let i=this.G,n=this.W,s=this.ix,o=i.t,a=i.eye,l=this.act==="eat";this.trail(this.D+.2,In),this.trail(this.D-.2,Ie),this.sw3.subVectors(In.p,Ie.p).normalize().cross(Ie.n),(this.out>.002||l)&&this.curve(t);for(let y of this.seg)this.body(y.d-.16,Ie),this.body(y.d+.16,In),y.f.subVectors(Ie.p,In.p).normalize(),this.body(y.d,Ie),y.p.copy(Ie.p),y.n.copy(Ie.n),ye(y.f,y.n,y.p,tn),y.x.setFromMatrixColumn(tn,0),y.n.setFromMatrixColumn(tn,1),y.k!=="h"?n[y.i].copy(tn).multiply(Fe().makeTranslation(0,0,y.d)):n[y.i].copy(tn),this.trail(this.D-y.d,Ie),y.up=ti((y.p.distanceTo(Ie.p)-Df-.3)/.5);let c=this.seg[0],h=c.i;Ae.subVectors(a,c.p).transformDirection(tn.copy(n[h]).invert());let u=this.act==="flee"?0:1,f=Jt(Math.atan2(Ae.x,Ae.z),-.95,.95)*u,d=Jt(-Math.atan2(Ae.y,Math.hypot(Ae.x,Ae.z)),-.8,.7)*u,g=t?Math.min(1,t*3.2):1;this.hy+=(f-this.hy)*g,this.hx+=(d-this.hx)*g;let v=l?Math.sin(o*5)*.16:Math.sin(o*.57)*.32*(.3+this.wt);tn.makeRotationFromEuler(new ui(l?0:this.hx,l?0:this.hy,v,"YXZ")),n[h].multiply(tn);let m=l?.55+Math.sin(o*13)*.28:this.act==="pounce"?.8:.1+.1*Math.sin(o*1.3)+this.wt*.16+(e?.3:0);this.jw+=(m-this.jw)*(t?Math.min(1,t*7):1),this.set(s["0_j"],this.jw,0,0);let p=.12+this.jw*.75+Math.sin(o*1.9)*.06;this.set(s["0_l0"],0,-p,0),this.set(s["0_r0"],0,p,0),this.set(s["0_l1"],0,-p*.4+.1,0),this.set(s["0_r1"],0,p*.4-.1,0),this.head.set(0,0,.38).applyMatrix4(n[h]),this.src[0].set(0,-.2,.6).applyMatrix4(n[s["0_j"]]),this.pos.copy(this.seg[4].p),this.nrm.copy(this.seg[4].n),this.tick=Math.max(0,(this.tick||0)-t);for(let y of this.lg)this.leg(y,t);this.glow(t,this.pos.x+this.nrm.x,1,this.pos.z+this.nrm.z),this.push()}foot(t,e,i){let n=this.G.world,s=t.s.s,o=(e+gh/2-t.o)*G0-t.s.d+.1;this.trail(o+.35,In),this.trail(o,Ie),ss.subVectors(In.p,Ie.p).normalize(),this.trail(o-.35,In),Re.subVectors(Ie.p,In.p).normalize(),Ae.subVectors(ss,Re).divideScalar(.35),bi.copy(ss).add(Re).normalize();let a=i.n.copy(Ie.n),l=H().crossVectors(a,bi).normalize().multiplyScalar(t.sd),c=Math.sin(e*12.99+t.s.leg*7.3+t.sd)*.1,h=H().copy(Ie.p).addScaledVector(a,.34),u=H().copy(l).addScaledVector(bi,c).normalize(),f=Math.min(1+c*.6,.55/Math.max(.4,Ae.dot(l)))*s,d=n.first(h,u,f+.05);if(d&&d.distance<.62*s&&(d=n.first(H().copy(h).addScaledVector(a,.6*s),u,f+.4)||d),!d){let g=H().copy(h).addScaledVector(u,f),v=H().copy(a).negate();d=n.first(g,v,1.3),d||(d=n.first(g,v.addScaledVector(l,-.9).normalize(),2)),d?u.copy(v):i.p.copy(g).addScaledVector(a,-.34)}d&&(i.p.copy(d.point),i.n.copy(d.face.normal),i.n.dot(u)>0&&i.n.negate()),i.i=e}leg(t,e){let i=this.W,n=t.s,s=n.s,o=this.D/G0+t.o,a=Math.floor(o),l=o-a,c=t.F;c[0].i!==a&&(c[1].i===a?c.reverse():this.foot(t,a,c[0]),c[1].i=null,e&&n.leg%3===0&&!this.tick&&(this.tick=.05,this.G.snd.at("tap",c[0].p,.7)));let h=W_.copy(c[0].p),u=q_.copy(c[0].n),f=0;if(l>gh){c[1].i!==a+1&&this.foot(t,a+1,c[1]);let T=(l-gh)/(1-gh),b=ti(T);f=Math.sin(Math.PI*T)**2,h.lerp(c[1].p,b),u.lerp(c[1].n,b),u.lengthSq()<.05&&u.copy(n.n),u.normalize(),h.addScaledVector(n.n,f*.26*s)}h.addScaledVector(u,.05*s);let d=X_.copy(t.hip).applyMatrix4(tn.copy(i[n.i]).multiply(Fe().makeTranslation(0,0,-n.d))),g=Y_.copy(n.x).multiplyScalar(t.sd).addScaledVector(n.f,.28).addScaledVector(n.n,-f*.7);if(n.up>.001){let T=this.G.t,b=this.out*Math.sin(T*7+n.leg*1.3+t.sd)*.14;Re.copy(n.p).addScaledVector(n.x,t.sd*(.72-.22*this.out)*s).addScaledVector(n.f,(.34+this.out*.4+b)*s).addScaledVector(n.n,(-.42+Math.sin(T*1.7+n.leg*.8+t.sd)*.08)*s),h.lerp(Re,n.up),u.lerp(n.n,n.up).normalize(),g.addScaledVector(n.f,n.up*.5).addScaledVector(n.n,-n.up*.5)}e&&t.q.distanceToSquared(h)<9?h.copy(t.q.lerp(h,Math.min(1,e*34))):t.q.copy(h),Ae.subVectors(h,d);let v=ti((.62*s-Ae.length())/(.42*s));v>0&&(h.addScaledVector(n.x,t.sd*.6*s*v).addScaledVector(n.n,-.35*s*v),Ae.subVectors(h,d));let m=(t.l0+t.l1)*.992,p=Math.abs(t.l1-t.l0)+.04,y=Ae.length();y>m?(h.copy(d).addScaledVector(Ae,m/y),y=m):y<p&&(y=p),Ae.normalize();let _=Jt((t.l0*t.l0+y*y-t.l1*t.l1)/(2*y),-t.l0,t.l0),x=Math.sqrt(Math.max(0,t.l0*t.l0-_*_));Re.copy(n.n).addScaledVector(n.x,t.sd*.22).addScaledVector(n.f,.1),Re.addScaledVector(Ae,-Re.dot(Ae));let M=zf.copy(n.f).addScaledVector(Ae,-n.f.dot(Ae)).normalize(),S=ss.crossVectors(Ae,M),w=Math.atan2(Re.dot(S),Re.dot(M));t.ph===void 0||!e?t.ph=w:t.ph+=Rf(w-t.ph)*Math.min(1,e*18*Math.min(1,Re.length()*1.8)),Re.copy(M).multiplyScalar(Math.cos(t.ph)).addScaledVector(S,Math.sin(t.ph));let E=Z_.copy(d).addScaledVector(Ae,_).addScaledVector(Re,x);i[t.i[0]].multiplyMatrices(ye(Re.subVectors(E,d),n.f,d,tn),t.inv[0]),Re.subVectors(h,E),i[t.i[1]].multiplyMatrices(ye(Re,n.f,E,tn),t.inv[1]),h.copy(E).addScaledVector(Re.normalize(),t.l1),g.addScaledVector(u,-g.dot(u)-f*.45),g.lengthSq()<.01&&g.copy(n.x).multiplyScalar(t.sd),i[t.i[2]].multiplyMatrices(ye(g.normalize(),u,h,tn),t.h)}};var rs={nv:30842,nt:60356,bones:[["hd",-1,[0,0,-.1],[0,0,1]],["fL",0,[-.26,0,-.08],[-.3,0,.95]],["fR",0,[.26,0,-.08],[.3,0,.95]],["in",0,[0,0,-.15],[0,0,.5]],["n0",0,[0,0,-.1],[0,0,-.75]],["n1",4,[0,0,-.75],[0,0,-1.4]],["n2",5,[0,0,-1.4],[0,0,-2.05]],["n3",6,[0,0,-2.05],[0,0,-2.7]],["n4",7,[0,0,-2.7],[0,0,-3.35]],["n5",8,[0,0,-3.35],[0,0,-4]],["n6",9,[0,0,-4],[0,0,-4.65]],["n7",10,[0,0,-4.65],[0,0,-5.3]],["n8",11,[0,0,-5.3],[0,0,-5.95]],["n9",12,[0,0,-5.95],[0,0,-6.6]],["w0_0",0,[.0699,.5,.3477],[.1993,.5,.8307]],["w0_1",14,[.1993,.5,.8307],[.3287,.5,1.3137]],["w0_2",15,[.3287,.5,1.3137],[.4581,.5,1.7966]],["w0_3",16,[.4581,.5,1.7966],[.5875,.5,2.2796]],["w1_0",0,[.1909,.43,.2546],[.5445,.43,.6081]],["w1_1",18,[.5445,.43,.6081],[.898,.43,.9617]],["w1_2",19,[.898,.43,.9617],[1.2516,.43,1.3152]],["w1_3",20,[1.2516,.43,1.3152],[1.6051,.43,1.6688]],["w2_0",0,[.2608,.5,.0932],[.7438,.5,.2226]],["w2_1",22,[.7438,.5,.2226],[1.2267,.5,.352]],["w2_2",23,[1.2267,.5,.352],[1.7097,.5,.4815]],["w2_3",24,[1.7097,.5,.4815],[2.1926,.5,.6109]],["w3_0",0,[.2608,.43,-.0932],[.7438,.43,-.2225]],["w3_1",26,[.7438,.43,-.2225],[1.2267,.43,-.3519]],["w3_2",27,[1.2267,.43,-.3519],[1.7097,.43,-.4813]],["w3_3",28,[1.7097,.43,-.4813],[2.1927,.43,-.6107]],["w4_0",0,[.1909,.5,-.2545],[.5445,.5,-.6081]],["w4_1",30,[.5445,.5,-.6081],[.8981,.5,-.9616]],["w4_2",31,[.8981,.5,-.9616],[1.2517,.5,-1.3151]],["w4_3",32,[1.2517,.5,-1.3151],[1.6052,.5,-1.6687]],["w5_0",0,[.0699,.43,-.3477],[.1994,.43,-.8307]],["w5_1",34,[.1994,.43,-.8307],[.3288,.43,-1.3136]],["w5_2",35,[.3288,.43,-1.3136],[.4583,.43,-1.7966]],["w5_3",36,[.4583,.43,-1.7966],[.5877,.43,-2.2795]],["w6_0",0,[-.0699,.5,-.3477],[-.1992,.5,-.8307]],["w6_1",38,[-.1992,.5,-.8307],[-.3286,.5,-1.3137]],["w6_2",39,[-.3286,.5,-1.3137],[-.4579,.5,-1.7967]],["w6_3",40,[-.4579,.5,-1.7967],[-.5873,.5,-2.2796]],["w7_0",0,[-.1909,.43,-.2546],[-.5444,.43,-.6082]],["w7_1",42,[-.5444,.43,-.6082],[-.8979,.43,-.9618]],["w7_2",43,[-.8979,.43,-.9618],[-1.2514,.43,-1.3154]],["w7_3",44,[-1.2514,.43,-1.3154],[-1.6049,.43,-1.669]],["w8_0",0,[-.2608,.5,-.0932],[-.7437,.5,-.2227]],["w8_1",46,[-.7437,.5,-.2227],[-1.2267,.5,-.3522]],["w8_2",47,[-1.2267,.5,-.3522],[-1.7096,.5,-.4816]],["w8_3",48,[-1.7096,.5,-.4816],[-2.1926,.5,-.6111]],["w9_0",0,[-.2608,.43,.0931],[-.7438,.43,.2225]],["w9_1",50,[-.7438,.43,.2225],[-1.2268,.43,.3518]],["w9_2",51,[-1.2268,.43,.3518],[-1.7098,.43,.4811]],["w9_3",52,[-1.7098,.43,.4811],[-2.1927,.43,.6105]],["w10_0",0,[-.1909,.5,.2545],[-.5446,.5,.608]],["w10_1",54,[-.5446,.5,.608],[-.8982,.5,.9615]],["w10_2",55,[-.8982,.5,.9615],[-1.2518,.5,1.315]],["w10_3",56,[-1.2518,.5,1.315],[-1.6054,.5,1.6685]],["w11_0",0,[-.0699,.43,.3477],[-.1994,.43,.8307]],["w11_1",58,[-.1994,.43,.8307],[-.3289,.43,1.3136]],["w11_2",59,[-.3289,.43,1.3136],[-.4584,.43,1.7965]],["w11_3",60,[-.4584,.43,1.7965],[-.5879,.43,2.2795]],["la",-1,[10,0,-0],[10,0,.8]],["lb",-1,[12,0,-0],[12,0,.8]],["lc",-1,[14,0,-0],[14,0,.8]],["p",-1,[17,0,-0],[17,0,.3]],["f00",65,[16.93,-.02,.08],[16.8153,-.0384,.1749]],["f01",66,[16.8153,-.0384,.1749],[16.6929,-.0579,.276]],["f02",67,[16.6929,-.0579,.276],[16.5781,-.0763,.3709]],["f10",65,[16.913,0,.3],[16.886,0,.48]],["f11",69,[16.886,0,.48],[16.8578,0,.6679]],["f12",70,[16.8578,0,.6679],[16.8326,0,.836]],["f20",65,[16.971,0,.3],[16.9609,0,.5017]],["f21",72,[16.9609,0,.5017],[16.9514,0,.6915]],["f22",73,[16.9514,0,.6915],[16.9429,0,.8613]],["f30",65,[17.029,0,.3],[17.0389,0,.4978]],["f31",75,[17.0389,0,.4978],[17.0484,0,.6875]],["f32",76,[17.0484,0,.6875],[17.0569,0,.8573]],["f40",65,[17.087,0,.3],[17.1134,0,.476]],["f41",78,[17.1134,0,.476],[17.1416,0,.6639]],["f42",79,[17.1416,0,.6639],[17.1668,0,.832]]],kit:{b0:[0,25448,0,49556,36452],a:[25448,26394,49556,51456,51456],b:[26394,27338,51456,53356,53356],c:[27338,28284,53356,55256,55256],g:[28284,30842,55256,60356,60356]},org:{a:[10,0,0],b:[12,0,0],c:[14,0,0],g:[17,0,0]}};var $0=6,pe=16,as=.8,yo=10,_h=.65,Uf=7.7,J_=11.6,q0=.62,vo=1.3,Mh=H(0,1,0),yi=H(),$t=H(),os=H(),Ft=H(),Ze=H(),Ff=Fe(),uE=Fe(),Pi=(r,t)=>Jt(r,Qt.x0+t,Qt.x1-t),Ii=(r,t)=>Jt(r,Qt.z0+t,Qt.z1-t),X0=H(vo,vo,vo),Y0=r=>r==="p"||/^f\d/.test(r),J0=async()=>{let r=await Ds("pool",rs),t={p:r.attributes.position.array,n:r.attributes.normal.array,c:r.attributes.col.array,i:r.attributes.bi.array,w:r.attributes.bw.array,f:r.index.array},e=[],i={},n=[["b0",i,1]];rs.bones.forEach((x,M)=>{!Y0(x[0])&&!/^l[abc]$/.test(x[0])&&(i[M]=e.length,e.push([x[0],x[1]<0?-1:i[x[1]],x[2],x[3]]))});let s=Object.fromEntries(rs.bones.map((x,M)=>[x[0],M])),o="abcbacabbcacbabc";for(let x=0;x<$0;x++){for(let w=0;w<pe;w++){let E=o[(w+x*3)%16],T={[s["l"+E]]:e.length};e.push([`s${x}_${w}`,-1,[0,0,0],[0,0,as]]),n.push([E,T,1.12-.34*w/pe])}let M={},S=rs.org.g;rs.bones.forEach((w,E)=>{if(Y0(w[0])){M[E]=e.length;let T=b=>b.map((C,P)=>C-S[P]);e.push([`${w[0]}_${x}`,w[1]<0?-1:M[w[1]],T(w[2]),T(w[3])])}}),n.push(["g",M,1])}let a=0,l=0;for(let[x]of n){let M=rs.kit[x];a+=M[1]-M[0],l+=M[3]-M[2]}let c=new Float32Array(a*3),h=new Int8Array(a*4),u=new Uint8Array(a*4),f=new Uint8Array(a*4),d=new Uint8Array(a*4),g=new Uint32Array(l*3),v=[],m=0,p=0;for(let[x,M,S]of n){let[w,E,T,b,C]=rs.kit[x],P=rs.org[x==="b0"?"":x]||[0,0,0];for(let I=w;I<E;I++){let D=m+I-w;for(let U=0;U<3;U++)c[D*3+U]=(t.p[I*3+U]-P[U])*(U<2&&x!=="b0"&&x!=="g"?S:1);for(let U=0;U<4;U++)h[D*4+U]=t.n[I*4+U],u[D*4+U]=t.c[I*4+U],d[D*4+U]=t.w[I*4+U],f[D*4+U]=t.w[I*4+U]?M[t.i[I*4+U]]:0}for(let I=T*3;I<b*3;I++){let D=t.f[I]-w+m;g[p+I-T*3]=D,I<C*3&&v.push(D)}m+=E-w,p+=(b-T)*3}let y=new Ee,_=(x,M,S,w)=>y.setAttribute(x,new Et(M,S,w));_("position",c,3),_("normal",h,4,!0),_("col",u,4,!0),_("bi",f,4),_("bw",d,4,!0),y.setIndex(new Et(g,1)),y.low=new Ee;for(let x of["position","bi","bw"])y.low.setAttribute(x,y.attributes[x]);return y.low.setIndex(new Et(new Uint32Array(v),1)),y.J={bones:e,nv:a,nt:l},y},bh=class extends Rn{constructor(t,e){super(t,e.J,e,1);let i=this.ix,n=t.world,s=n.nav;this.nk=Array.from({length:yo},(l,c)=>i["n"+c]),this.ninv=this.nk.map(l=>Fe().makeTranslation(-this.A[l].x,-this.A[l].y,-this.A[l].z)),this.P=Array.from({length:yo+1},()=>H()),this.arm=Array.from({length:$0},(l,c)=>{let h=c>>1,u=c%2?-1:1,f=.44*(1-(h+.6)/yo)**.7+.05,d=.1+h*_h+.42;return{k:c,sd:u,nd:h,off:H(u*(f*.82+.22),-.05,-(d-.03)),i:Array.from({length:pe},(g,v)=>i[`s${c}_${v}`]),p:i["p_"+c],P:Array.from({length:pe+1},()=>H()),tr:[],len:0,mode:"swim",h:0,yaw:0,v:0,curl:.3,w:0,hq:H(0,0,1),hu:H(0,1,0),t:0,f:[0,1,2,3,4].map(g=>({i:[0,1,2].map(v=>i[`f${g}${v}_${c}`]),ax:H().crossVectors(Mh,H().subVectors(this.E[i[`f${g}0_${c}`]],this.A[i[`f${g}0_${c}`]]).normalize()).normalize()}))}}),this.hair=Array.from({length:12},(l,c)=>new ts(this,[0,1,2,3].map(h=>i[`w${c}_${h}`]),i.hd,{stiff:.035,drag:.95,g:7})),this.dr=new Cn(t,12),this.src=[H(),H(),H()],this.D=new Float32Array(s.n).fill(1e9),this.up=new Int32Array(s.n).fill(-1);let o=this.edge=[];for(let l=0;l<s.n;l++)!n.wet[l]&&s.w[l]&&Math.abs(s.y[l])<.4&&s.x[l]>Qt.x0-.8&&s.x[l]<Qt.x1+.8&&s.z[l]>Qt.z0-.8&&s.z[l]<Qt.z1+.8&&(this.D[l]=.3,o.push(l));let a=o.slice();for(let l=0;l<a.length;l++)for(let c=0;c<4;c++){let h=a[l],u=s.l[h*4+c];u>=0&&!n.wet[u]&&s.w[u]&&this.D[u]>this.D[h]+Z0&&(this.D[u]=this.D[h]+Z0,this.up[u]=h,a.push(u))}this.H=H(),this.hv=H(),this.fw=H(0,0,1),this.last=H(),this.pts=[this.head,...this.arm.map(()=>H(0,-50,0))],this.wk=t.world.water.material.uniforms.uWk.value,this.say=["\u0412\u043E\u0434\u0430 \u0437\u0430\u043A\u0440\u044B\u043B\u0430\u0441\u044C \u043D\u0430\u0434 \u0442\u043E\u0431\u043E\u0439","\u041E\u043D\u043E \u043D\u0435 \u0432\u044B\u0445\u043E\u0434\u0438\u0442 \u0438\u0437 \u0431\u0430\u0441\u0441\u0435\u0439\u043D\u0430, \u0432\u044B\u0445\u043E\u0434\u044F\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u0440\u0443\u043A\u0438. \u0421\u043B\u044B\u0448\u0438\u0442 \u0448\u0430\u0433\u0438 \u043F\u043E \u043F\u043B\u0438\u0442\u043A\u0435: \u0438\u0434\u0438 \u043F\u0440\u0438\u0433\u043D\u0443\u0432\u0448\u0438\u0441\u044C \u0438 \u0437\u0430\u043C\u0438\u0440\u0430\u0439, \u043A\u043E\u0433\u0434\u0430 \u0440\u0443\u043A\u0430 \u0449\u0443\u043F\u0430\u0435\u0442 \u043F\u043E\u043B \u0440\u044F\u0434\u043E\u043C. \u0421\u0445\u0432\u0430\u0442\u0438\u043B\u0430 \u0437\u0430 \u043D\u043E\u0433\u0443: \u0431\u044B\u0441\u0442\u0440\u043E \u0436\u043C\u0438 E \u0438\u043B\u0438 \u0441\u0432\u0435\u0442\u0438 \u0432\u0441\u043F\u044B\u0448\u043A\u043E\u0439. \u0412 \u0432\u043E\u0434\u0443 \u043D\u0435 \u0437\u0430\u0445\u043E\u0434\u0438 \u0441\u043E\u0432\u0441\u0435\u043C."],this.reset()}reset(){this.act="deep",this.at=0,this.al=0,this.cool=1.5,this.menace=this.gaze=0,this.open=0,this.rise=0,this.G.snag=null,this.told=this.told||0,this.H.set(20+(Math.random()-.5)*10,-1.6,16+(Math.random()-.5)*6),this.hv.set(0,0,0),this.way=null,this.fresh=1,this.still=0;for(let t of this.arm)t.mode="swim",t.tr=[],t.len=0;this.dr.clear(),this.show(0)}go(t){this.act=t,this.at=0}where(t,e,i){let n=this.G.world.node(t,e,i,0,4);return n<0?99:this.G.world.wet[n]?0:this.D[n]}hear(t,e,i,n){!this.on||Math.abs(e)>2.6||n<2||this.where(t,e,i)>Uf||(this.last.set(t,0,i),this.cool<=0&&(this.al=Math.min(1.2,this.al+(n>=20?.55:n>=14?.17:n>=9?.12:.075))))}blind(){if(!this.on)return!1;let t=this.G.snd;t.clip("shriek",this.head,1.5,.5),t.at("splash",this.H,2),this.drop(),this.al=0,this.cool=17,this.go("sink");for(let e of this.arm)e.mode!=="swim"&&(e.mode="in",e.v=7);return!0}drop(){let t=this.G;t.snag&&(t.snag=null,t.p.duck=.6);for(let e of this.arm)e.mode==="drag"&&(e.mode="in",e.rest=1.4)}tug(){let t=this.G,e=this.arm.find(i=>i.mode==="drag");e&&(this.tg++,this.jerk=.16,t.snd.play("drag",.7),t.shake(.35),t.pulse("step",2),this.tg>=9&&(t.snd.clip("crack",e.P[pe],1.2,.8),this.drop(),this.al=.5,this.cool=5,this.act==="hunt"&&this.go("sink"),t.p.stam=Math.max(t.p.stam,.5),t.p.tired=0,t.tip("\u0412\u044B\u0440\u0432\u0430\u043B\u0441\u044F. \u0423\u0445\u043E\u0434\u0438 \u043E\u0442 \u0432\u043E\u0434\u044B")))}spots(){return this.pts}update(t){let e=this.G,i=e.p,n=e.g,s=e.snd,o=e.mode==="play";if(this.at+=t,Math.hypot(i.x-Pi(i.x,0),i.z-Ii(i.z,0))>24||i.y<-3||i.y>4){this.on&&this.reset();return}this.on||(this.show(1),this.fresh=1);let l=this.dist=this.where(i.x,i.y,i.z),c=i.x>Qt.x0&&i.x<Qt.x1&&i.z>Qt.z0&&i.z<Qt.z1&&i.y<-.3,h=this.zone=Math.abs(i.y)<2.6&&(c||l<=Uf),u=n.on&&["hunt","reach","grab"].includes(n.act);this.cool=Math.max(0,this.cool-t),this.still=i.sp>.3||e.fix?0:this.still+t,o&&h&&c&&this.cool<=0?(this.al=Math.min(1.2,this.al+t*.55),this.last.set(i.x,0,i.z)):this.al=Math.max(0,this.al-t*(h?this.act==="hunt"?.055:.045:.16)),u&&(this.al=Math.min(this.al,.5)),this.cool>0&&(this.al=Math.min(this.al,.28));let f=this.act,d=(this.T||(this.T=H())).set(this.H.x,-1.55,this.H.z),g=1.3,v=0,m=null,p=this.lipOf(this.last);if(f==="deep")this.menace=Math.max(0,this.menace-t),(!this.way||Math.hypot(this.way.x-this.H.x,this.way.z-this.H.z)<1.4)&&(this.way=H(Pi(Qt.x0+Math.random()*20,1.6),0,Ii(Qt.z0+Math.random()*14,1.6))),d.x=this.way.x,d.z=this.way.z,h&&Math.random()<t*.1&&(s.at("swim",this.H,2.4),s.clip("gurgle",this.H,.7,.45)),this.al>.3&&h&&(this.go("rise"),s.clip("gurgle",this.H,1.6,.5),s.at("splash",this.H,.8),n.act==="away"&&(n.cool=Math.max(n.cool,22)),this.told||(this.told=1,e.tip("\u0412 \u0432\u043E\u0434\u0435 \u043A\u0442\u043E-\u0442\u043E \u0435\u0441\u0442\u044C. \u041E\u043D \u0441\u043B\u044B\u0448\u0438\u0442 \u0448\u0430\u0433\u0438")));else if(f==="rise"||f==="probe"||f==="hunt"){let _=f==="hunt";if(yi.set(p.x-Pi(p.x,1.9),0,p.z-Ii(p.z,1.9)),d.set(Pi(p.x,1.9),0,Ii(p.z,1.9)),v=1,g=_?3.4:2.1,m=_||h&&this.still<1?e.eye:null,this.menace=_?.95:f==="probe"?.6:.35,c&&this.al>.55&&(d.set(i.x,0,i.z),g=3.3,v=i.under?0:.8,d.y=i.under?i.y+1.2:0,this.menace=1,o&&this.H.distanceTo(Ft.set(i.x,e.eye.y,i.z))<1.75&&this.at>.4))return this.eat(t);f==="rise"&&this.at>1.4&&(this.go("probe"),this.send(2,1.8)),f==="probe"&&(this.al>.8?(this.go("hunt"),e.seen(),s.clip("shriek",this.head,1.4,.5),s.at("splash",this.H,2.2),this.send(4,3.9)):this.at>16||!h&&this.at>3?(this.go("sink"),this.cool=9):Math.random()<t*.35&&this.arm.filter(x=>x.mode!=="swim").length<2&&this.send(1,1.8)),_&&(Math.random()<t*1.2&&this.arm.filter(x=>x.mode!=="swim").length<4&&this.send(1,3.9),(this.at>15||!h&&this.at>2.5||this.al<.22)&&!e.snag&&(this.go("sink"),this.cool=13,this.al=0,s.clip("breath",this.head,1.6,.5)))}else if(f==="eat")this.eatTick(t),d.copy(this.eh),v=0,g=5,m=e.eye;else{this.menace=Math.max(0,this.menace-t*.5);for(let _ of this.arm)(_.mode==="out"||_.mode==="feel")&&(_.mode="in",_.v=3);this.at>4&&this.go("deep")}e.snag&&!o&&e.mode!=="dying"&&this.drop(),this.gaze=v>.5&&m&&o&&this.H.distanceTo(e.eye)<7?1:0;let y=f==="eat"?ti((this.at-.15)/.8):f==="hunt"?.16+.1*Math.sin(e.t*3.1):0;if(this.open+=(y-this.open)*Math.min(1,t*7),this.rise+=((f==="eat"?1:v)-this.rise)*Math.min(1,t*2.2),f!=="eat"&&!(c&&i.under&&this.al>.55)&&(d.y=-1.55+this.rise*(f==="hunt"?1.62:1.24)),f!=="eat"){for(let _ of this.arm)if(_.tr.length>3){let x=_.tr[0],M=d.x-x.x,S=d.z-x.z,w=Math.max(1.2,pe*as-.3-_.h),E=Math.hypot(M,S);E>w&&(d.x=x.x+M/E*w,d.z=x.z+S/E*w)}}this.swim(t,d,g,m);for(let _ of this.arm)this.limb(_,t);this.dr.update(t,this.src,f==="eat"?3:0),this.glow(t,Pi(i.x,.5),.4,Ii(i.z,.5)),this.wk.set(this.H.x,this.H.z,Jt((this.H.y+1.7)*1.1,0,1)*(.35+Math.min(1,this.hv.length()*.5))),this.push(),this.fresh=0}lipOf(t){let e=this.G.world.nav,i=this.G.world.node(t.x,0,t.z,1,5);if(i<0||this.D[i]>90)return{x:Pi(t.x,0),z:Ii(t.z,0),i:-1};for(;this.up[i]>=0;)i=this.up[i];return{x:e.x[i],z:e.z[i],i}}send(t,e){let i=this.G.world.nav,n=this.lipOf(this.last),s=this.G.world;if(n.i<0)return;let o=this.arm.filter(l=>l.mode==="swim"&&!(l.rest>0)),a=this.edge.filter(l=>Math.hypot(i.x[l]-n.x,i.z[l]-n.z)<4.2&&i.c[l]>.3);for(let l of this.arm)(l.mode==="out"||l.mode==="feel")&&(l.v=Math.max(l.v,e));for(let l=0;l<t&&o.length;l++){let c=o.splice(Math.floor(Math.random()*o.length),1)[0],h=-1,u=1e9;for(let y=0;y<14&&a.length;y++){let _=a[Math.floor(Math.random()*a.length)],x=Math.hypot(i.x[_]-this.last.x,i.z[_]-this.last.z)+Math.random()*1.5+(this.arm.some(M=>M.mode!=="swim"&&M.lx!==void 0&&Math.hypot(M.lx-i.x[_],M.lz-i.z[_])<.8)?6:0);x<u&&(u=x,h=_)}h<0&&(h=n.i);let f=i.x[h],d=i.z[h],g=Pi(f,0),v=Ii(d,0),m=Pi(f,1)-g,p=Ii(d,1)-v;c.lx=f,c.lz=d,c.tr=[H(g+m*.7,-1.1,v+p*.7),H(g+m*.3,-.35,v+p*.3),H(g+m*.08,.1,v+p*.08),H(g-m*.18,.09,v-p*.18)],c.sm=null,c.len=0,c.tr.forEach((y,_)=>{y.s=_?c.tr[_-1].s+y.distanceTo(c.tr[_-1]):0}),c.full=c.tr[3].s,c.h=.1,c.pre=1,c.mode="out",c.v=e,c.yaw=Math.atan2(-m,-p),c.t=0,c.path=null,c.goal=H(this.last.x,0,this.last.z),c.tap=0,c.n=0,c.wait=l*.5}}at2(t,e,i){let n=t.tr;if(e<=0)return i.copy(n[0]);let s=Math.min(n.length-1,t.seek||1);for(;s>1&&n[s-1].s>e;)s--;for(;s<n.length-1&&n[s].s<e;)s++;t.seek=s;let o=n[s-1],a=n[s];return i.copy(o).lerp(a,Jt((e-o.s)/(a.s-o.s||1),0,1))}limb(t,e){let i=this.G,n=i.p,s=i.world,o=s.nav,a=i.snd,l=t.P,c=this.W,h=i.t,u=yi.copy(t.off).applyMatrix4(c[this.nk[t.nd]]).clone();if(t.t+=e,t.rest=Math.max(0,(t.rest||0)-e),this.fresh){Ft.copy(this.fw).negate();for(let m=0;m<=pe;m++)l[m].copy(u).addScaledVector(Ft,m*as*.5).setY(-1.2-t.k%3*.3);for(let m=0;m<=pe;m++)l[m].x=Pi(l[m].x,.3),l[m].z=Ii(l[m].z,.3)}t.mode!=="swim"&&this.creep(t,e);let f=-1;if(t.mode!=="swim"){let m=t.mode==="drag"||t.v>3?1:.6,p=Jt(t.w,0,1);for(let y=pe;y>=0;y--){let _=t.h-(pe-y)*as*.97;if(_<0)break;if(this.at2(t,_,$t),_>1.3){let x=Math.min(1,(_-1.3)/1.2)*Math.min(1,(pe-y)*.7),M=_*2.1-h*(2.2+t.v);$t.y+=x*(.03+Math.max(0,Math.sin(M))*(.1+.16*p))*m;let S=t.dirs||(t.dirs=H());this.at2(t,_+.2,S).sub($t).setY(0).normalize(),$t.x+=S.z*Math.sin(M*.5+t.k)*.11*x,$t.z-=S.x*Math.sin(M*.5+t.k)*.11*x}t.pre&&y<pe?l[y].lerp($t,Math.min(1,e*9)):l[y].lerp($t,Math.min(1,e*16)),f=y}t.pre&&t.t>.7&&(t.pre=0)}l[0].copy(u);let d=f<0?pe:f-1;for(let m=1;m<=d;m++){let p=m/pe,y=f<0?-1.15-t.k%3*.28+Math.sin(h*.9+m*.7+t.k)*.22:-.9;l[m].x+=Math.sin(h*.8+m*.55+t.k*1.7)*e*.5*p,l[m].z+=Math.cos(h*.7+m*.6+t.k*2.1)*e*.5*p,l[m].y+=(y-l[m].y)*Math.min(1,e*1.2),l[m].x=Pi(l[m].x,.25),l[m].z=Ii(l[m].z,.25),l[m].y=Jt(l[m].y,-2.1,dn-.12)}if(f<0)for(let m=1;m<=pe;m++)Ft.subVectors(l[m],l[m-1]),Ft.lengthSq()<1e-6&&Ft.set(.1,0,.1),l[m].copy(l[m-1]).add(Ft.setLength(as));else{for(let m=0;m<5;m++){for(let p=f-1;p>0;p--)Ft.subVectors(l[p],l[p+1]),Ft.lengthSq()<1e-6&&Ft.set(.1,-.1,.1),l[p].copy(l[p+1]).add(Ft.setLength(as));for(let p=1;p<f;p++)Ft.subVectors(l[p],l[p-1]),Ft.lengthSq()<1e-6&&Ft.set(.1,-.1,.1),l[p].copy(l[p-1]).add(Ft.setLength(as))}for(let m=pe-1;m>=0;m--)Ft.subVectors(l[m],l[m+1]),Ft.lengthSq()<1e-6&&Ft.set(.1,-.1,.1),l[m].copy(l[m+1]).add(Ft.setLength(as))}$t.copy(Mh);for(let m=0;m<pe;m++)Ft.subVectors(l[m+1],l[m]).normalize(),os.copy(Mh).addScaledVector(Ft,-Ft.y),os.lengthSq()<.02&&os.copy($t),$t.lerp(os.normalize(),.5).addScaledVector(Ft,-$t.dot(Ft)),$t.lengthSq()<1e-4&&$t.set(-Ft.y,Ft.x,.1),$t.normalize(),ye(Ft,$t,l[m],c[t.i[m]]);if(t.mode==="swim")t.hq.lerp(Ft,Math.min(1,e*4)),t.hu.lerp($t,Math.min(1,e*4));else{let m=t.mode==="feel"?Math.max(0,Math.sin(t.t*5.2))*.5:t.v>3?.12:.16+.12*Math.sin(t.t*7);os.set(Math.sin(t.yaw),t.pre||t.h<1.2?-.1:m-.12,Math.cos(t.yaw)).normalize(),t.mode==="drag"&&os.set(n.x-l[pe].x,.14,n.z-l[pe].z).normalize(),t.hq.lerp(os,Math.min(1,e*11)),t.hu.lerp(os.set(0,1,0),Math.min(1,e*8))}ye(t.hq,t.hu,l[pe],c[t.p]);let g=t.mode==="drag"?1.05:t.mode==="feel"?.22+Math.sin(t.t*5.2)*.22:t.mode==="swim"?.45:.32;t.curl+=(g-t.curl)*Math.min(1,e*11);let v=t.mode==="out"||t.mode==="in"?1:0;t.f.forEach((m,p)=>{let y=Math.sin(t.h*9+p*1.9)*.34*v*(t.w>.1?1:.2),_=t.curl+y;this.axis(m.i[0],m.ax,_*.55-.28*v),this.axis(m.i[1],m.ax,_*1+.2*v),this.axis(m.i[2],m.ax,_*.9+.15*v)}),this.pts[t.k+1].copy(t.mode==="swim"?os.set(0,-50,0):l[pe])}creep(t,e){let i=this.G,n=i.p,s=i.world,o=s.nav,a=i.snd,l=i.mode==="play",c=t.tr;if((t.wait=(t.wait||0)-e)>0){t.w=0;return}if(t.mode==="drag")return this.haul(t,e);if(t.mode==="in"){if(t.rest>0){t.w=0;return}for(t.w=1,t.h-=e*t.v;c.length>4&&c[c.length-2].s>t.h;)c.pop();this.step(t,e);let D=c[c.length-1],U=c[c.length-2];t.yaw+=Math.atan2(Math.sin(Math.atan2(D.x-U.x,D.z-U.z)-t.yaw),Math.cos(Math.atan2(D.x-U.x,D.z-U.z)-t.yaw))*Math.min(1,e*6),t.h<=.2&&(t.mode="swim",t.tr=[],t.lx=void 0,t.rest=.8+Math.random()*1.5,a.at("splash",t.P[pe],.5));return}let h=c[c.length-1].s;if(t.h<h-.01&&c.length<=4){t.h=Math.min(h,t.h+e*Math.min(2.6,t.v+.4)),t.w=.6,!t.out&&t.h>.8&&(t.out=1,a.at("splash",t.P[pe],.7),a.at("thud",t.P[pe],.7));return}let u=c[c.length-1],f=this.act==="hunt",d=u.x+Math.sin(t.yaw)*q0,g=u.z+Math.cos(t.yaw)*q0,v=Math.min(Math.hypot(u.x-n.x,u.z-n.z),Math.hypot(d-n.x,g-n.z)),m=this.zone&&!n.hide&&l&&!i.demo?.safe;if(f&&m&&(this.still<1.6||v<2.2)?t.goal.set(n.x,0,n.z):t.mode==="out"&&!f&&this.still<.4&&this.zone&&Math.hypot(this.last.x-t.goal.x,this.last.z-t.goal.z)>1&&t.goal.copy(this.last),m&&!i.snag&&Math.abs(n.y-u.y)<1.2&&v<(f?.72:this.still<.5?.66:.36)&&n.gnd)return this.catch(t);if(t.mode==="feel"){if(t.w=0,(t.tap-=e)<=0&&(t.tap=1.2,a.at("tap",u,1.5),a.at("thud",u,.35)),t.t>1.6+t.k*.2){if(t.n++,t.n>4&&!f){t.mode="in",t.v=1.7;return}let D=.8+Math.random()*1.7,U=Math.random()*6.283;t.goal.set((f?n.x:this.last.x)+Math.sin(U)*D,0,(f?n.z:this.last.z)+Math.cos(U)*D),t.mode="out",t.path=null,t.t=0}return}if((t.rp=(t.rp||0)-e)<=0){t.rp=f?.22:.6;let D=s.node(u.x,0,u.z,1,4),U=s.node(t.goal.x,0,t.goal.z,1,4);if(t.path=D>=0&&U>=0&&this.D[U]<=Uf+.8?s.path(D,U,1):null,t.pi=0,!t.path){t.mode=f?"in":"feel",t.v=Math.max(1.5,t.v),t.t=0;return}}for(;t.path&&t.pi<t.path.length-1&&Math.hypot(o.x[t.path[t.pi]]-u.x,o.z[t.path[t.pi]]-u.z)<.62;)t.pi++;let p=t.goal.x,y=t.goal.z;if(t.path&&t.pi<t.path.length-1){let D=t.path[Math.min(t.path.length-1,t.pi)];p=o.x[D],y=o.z[D]}let _=Math.hypot(t.goal.x-u.x,t.goal.z-u.z);if(_<.55&&!(f&&m)){t.mode="feel",t.t=0;return}let x=Math.atan2(p-u.x,y-u.z),M=Math.atan2(Math.sin(x-t.yaw),Math.cos(x-t.yaw)),S=Math.sin(t.h*2.3+t.k)*.22*(_>1.5?1:0);t.yaw+=Jt(M+S,-1,1)*Math.min(1,e*(3+t.v*2.4));let w=f?1:.55+.75*Math.max(0,Math.sin(t.t*2.1+t.k)),E=t.v*w*(Math.abs(M)>1?.45:1),T=E*e;if($t.set(Math.sin(t.yaw),0,Math.cos(t.yaw)),Ft.set(u.x,.35,u.z),s.first(Ft,$t,.3+T)||s.doors.some(D=>D.hp>0&&D.t<.5&&Math.hypot(D.x-u.x-$t.x*.4,D.z-.52-u.z-$t.z*.4)<.55)){t.yaw+=Math.sign(M||1)*e*5,t.w=.3,t.jam=(t.jam||0)+e,t.jam>1.2&&(t.jam=0,t.mode="in",t.v=Math.max(2,t.v*.7));return}t.jam=0;let b=u.x+$t.x*T,C=u.z+$t.z*T,P=s.ground(b,.8,C,1.6),I=c[c.length-2];if(u.x=b,u.z=C,u.y+=((P?P.y:0)+.09-u.y)*Math.min(1,e*9),u.s=I.s+u.distanceTo(I),u.s-I.s>.22){let D=H().copy(u);D.s=u.s+1e-4,c.push(D)}t.h=c[c.length-1].s,t.w+=(1-t.w)*Math.min(1,e*5),this.step(t,e),(t.h>J_||t.h+Math.hypot(this.H.x-c[0].x,this.H.z-c[0].z)>pe*as+.9)&&(t.mode="in",t.v=3.4,a.clip("crack",t.P[pe],.8,.7))}step(t,e){(t.tap-=e*t.v)<=0&&(t.tap=.55+Math.random()*.3,this.G.snd.at("tap",t.P[pe],1.3),Math.random()<.3&&this.G.snd.at("drip",t.P[pe],1.2),Math.random()<.12&&this.G.snd.clip("creak",t.P[pe],.5,1+Math.random()*.4))}catch(t){let e=this.G,i=e.p;t.mode="drag",t.dt=0,this.tg=0,this.jerk=0,this.act!=="hunt"&&this.go("hunt"),this.al=1,e.snag=this,e.fix=null,e.hold=null,e.rum=null,i.up=null,i.vx=i.vz=0,e.snd.play("scream",.8),e.snd.clip("shriek",this.head,1.4,.55),e.shake(1.2),e.trip=Math.max(e.trip,.7),e.pulse("scare",1.4);for(let n of this.arm)n!==t&&(n.mode==="out"||n.mode==="feel")&&(n.v=Math.max(n.v,3));this.tl2||(this.tl2=1,e.tip("\u0411\u044B\u0441\u0442\u0440\u043E \u0436\u043C\u0438 E, \u0447\u0442\u043E\u0431\u044B \u0432\u044B\u0440\u0432\u0430\u0442\u044C\u0441\u044F"))}haul(t,e){let i=this.G,n=i.p,s=t.tr,o=i.world;if(i.mode!=="play"){t.w=0;return}t.dt+=e,t.w=1,this.jerk=Math.max(0,this.jerk-e);let a=s[3].s+.35,l=t.dt<.45?0:(1.15+Math.min(1.3,(t.dt-.45)*.7))*(this.jerk>0?-.55:1);for(t.h=Math.max(t.dt<2.3?a:.75,t.h-l*e),l<0&&(t.h=Math.min(t.h,s[s.length-1].s));s.length>4&&s[s.length-2].s>t.h+.3;)s.pop();this.at2(t,t.h,$t),this.at2(t,Math.min(s[s.length-1].s,t.h+.4),Ft),Ft.sub($t).setY(0),Ft.lengthSq()<.001?Ft.set(Math.sin(t.yaw),0,Math.cos(t.yaw)):Ft.normalize();let c=Math.min(1,e*9),h=$t.x+Ft.x*.5,u=$t.z+Ft.z*.5;n.x+=(h-n.x)*c,n.z+=(u-n.z)*c;let f=o.ground(n.x,.9,n.z,1.5);n.y+=((t.h<a-.1?-.7:f?f.y:0)-n.y)*Math.min(1,e*7),n.vy=0,n.gnd=1,n.sp=0,n.duck+=(1-n.duck)*Math.min(1,e*7),(t.tap-=e)<=0&&(t.tap=.3,i.snd.play("drag",.6),i.shake(.22)),t.h<=.8&&(i.snag=null,t.mode="in",t.v=4,this.eat(e))}eat(){let t=this.G,e=t.p;this.go("eat"),t.snag=null,t.mode="dying",t.killer=this,e.hide=null,t.hold=null,t.fix=null,this.p0=H(Pi(e.x,1.1),e.y,Ii(e.z,1.1)),yi.subVectors(this.H,this.p0).setY(0),yi.lengthSq()<.04&&yi.set(20-e.x,0,16-e.z),yi.normalize(),this.eh=H(Pi(this.p0.x+yi.x*2.1,.6),.05,Ii(this.p0.z+yi.z*2.1,.6)),t.snd.play("scream",1),t.snd.play("splash",1.6),t.snd.clip("shriek",this.head,1.6,.5),t.shake(1.3),t.pulse("scare",1.6)}eatTick(t){let e=this.G,i=e.p;if(e.mode!=="dying"){this.at>1.5&&this.go("sink");return}let n=Math.min(1,t*(2+this.at*2)),s=ti((this.at-.8)/1);this.eh.y=.05+ti(this.at/.8)*.38,$t.copy(this.p0).lerp(this.eh,s*.55),i.x+=($t.x-i.x)*n,i.z+=($t.z-i.z)*n,i.y+=(-.95-s*.25-i.y)*n,i.duck*=1-n,Math.random()<t*5&&(e.snd.play("swim",1.6),e.snd.clip("gurgle",null,.8,.6+Math.random()*.3),e.lens()),this.at>1.1&&!this.cr&&(this.cr=1,e.snd.clip("crack",null,1.3,.55),e.shake(1)),this.at>2.3&&(this.cr=0,e.dead())}swim(t,e,i,n){let s=this.G,o=this.W,a=this.ix,l=this.P,c=this.H,h=s.t;yi.subVectors(e,c);let u=yi.length(),f=yi.y;yi.setY(0);let d=yi.length();$t.copy(yi).multiplyScalar(Math.min(i,d*1.9)/(d||1)),$t.y=f*2.2,this.hv.lerp($t,Math.min(1,t*2.2)),c.addScaledVector(this.hv,t),c.x=Pi(c.x,.75),c.z=Ii(c.z,.75),c.y=Jt(c.y,-1.75,this.act==="eat"?.6:.1),Ze.set(this.hv.x,0,this.hv.z),n?(Ze.subVectors(n,c),Ze.y=Jt(Ze.y,-.8,.8)):Ze.lengthSq()<.05&&Ze.copy(this.fw).setY(0),Ze.normalize(),this.fresh?this.fw.copy(Ze):this.fw.lerp(Ze,Math.min(1,t*(n?3.4:1.6))).normalize(),Ze.copy(this.fw),Ze.lengthSq()<.5&&Ze.set(0,0,1),yi.set(Math.sin(h*.7)*.1+(this.act==="eat"?Math.sin(h*21)*.03:0),1,Math.cos(h*.53)*.08),ye(Ze,yi,c,o[a.hd]).scale(X0),l[0].set(0,0,-.1).applyMatrix4(o[a.hd]);for(let p=1;p<=yo;p++){this.fresh&&l[p].copy(l[0]).addScaledVector(Ze,-p*_h*vo);let y=-1.35-.25*Math.min(1,p/4);l[p].y+=(y-l[p].y)*Math.min(1,t*(c.y>-1?4:1.2));let _=Math.sin(h*(2.2+this.hv.length()*1.6)-p*.75)*t*(.5+this.hv.length()*.5)*(p/yo);l[p].x+=Ze.z*_,l[p].z-=Ze.x*_,l[p].x=Pi(l[p].x,.35),l[p].z=Ii(l[p].z,.35),Ft.subVectors(l[p],l[p-1]),p===1&&Ft.addScaledVector(Ze,-.55*_h*vo),Ft.lengthSq()<1e-6&&Ft.copy(Ze).negate(),l[p].copy(l[p-1]).add(Ft.setLength(_h*vo))}$t.copy(Mh);for(let p=0;p<yo;p++)Ft.subVectors(l[p],l[p+1]).normalize(),$t.addScaledVector(Ft,-$t.dot(Ft)),$t.lengthSq()<.001&&$t.copy(Ze),$t.normalize(),o[this.nk[p]].multiplyMatrices(ye(Ft,$t,l[p],Ff).scale(X0),this.ninv[p]);let g=this.open,v=this.act==="eat"?Math.sin(h*27)*.03:0;this.set(a.fL,0,-g*1.02+v,g*.16),this.set(a.fR,0,g*1.02+v,-g*.16),Ff.makeTranslation(0,Math.sin(h*2.1)*.01,g>.5?(g-.5)*.85:0),o[a.in].multiplyMatrices(o[a.hd],Ff),this.head.set(0,.1,.75).applyMatrix4(o[a.hd]),this.src[0].set(-.22,-.3,.85).applyMatrix4(o[a.fL]),this.src[1].set(.22,-.3,.85).applyMatrix4(o[a.fR]),this.src[2].set(0,-.2,.75).applyMatrix4(o[a.hd]);let m=c.y<-.95;for(let p of this.hair){this.fresh&&(p.fresh=1),p.g=m?-.4:7,p.stiff=m?.06:.02;for(let y=1;y<p.n;y++)p.P[y].y<dn+.03&&(p.P[y].y+=(Math.min(dn+.03,p.P[y].y+.3)-p.P[y].y)*Math.min(1,t*7),p.Q[y].lerp(p.P[y],Math.min(1,t*4)));p.step(t)}}},Z0=.5;var ls=(r=0,t=0,e=0)=>new z(r,t,e),Wi=(r,t,e)=>Math.max(t,Math.min(e,r)),en=ls(),_E=ls(),wh=ls(),K_=ls(),ME=new ie,kf="corner-save",j_=[[1,0],[1,0],[2,0],[0,1],[0,1],[1,0],[0,2],[1,0],[0,2],[2,3],[0,3],[2,0]],Sh=class{constructor(t,e){this.R=t,this.snd=e,this.world=new Zc,this.eye=ls(),this.fwd=ls(0,0,-1),this.dir=ls(0,0,-1),this.td=ls(0,0,-1),this.keys={},this.mode="cover",this.opts={sens:1,gain:1.25,lines:720},this.done=0,this.lit=0,this.time=0,this.sh=0,this.trip=0,this.fear=0,this.pow=1,this.flick=0,this.t=0,this.p=this.fresh(),this.zs=new Float32Array(12).fill(1),this.zt=Array.from({length:12},()=>({t:0,on:1})),this.bat=1,this.spare=0,this.box={on:null,push:(i,n,s)=>{this.hold!==i&&(i.vx+=Wi(n*9,-1,1),i.vz+=Wi(s*9,-1,1))}}}fresh(){return{x:0,y:0,z:6.4,vx:0,vz:0,vy:0,yaw:Math.PI*0,pitch:0,duck:0,stam:1,sp:0,hide:null,under:0,swim:0,step:0,land:0,gnd:1}}async load(t){let e=[V0(),H0(),W0(),J0()];await this.world.load(this.R),this.g=new eh(this,await t),this.mon=[new ch(this,await e[0]),new dh(this,await e[1]),new vh(this,await e[2]),new bh(this,await e[3])],this.x=new nh(this),this.x.reset(null),this.R.dust()}saved(){try{let t=JSON.parse(localStorage.getItem(kf));return t&&t.v===2?t:null}catch{return null}}save(){if(!this.demo)try{localStorage.setItem(kf,JSON.stringify({v:2,done:this.world.pan.map(t=>t.done),at:this.at,time:this.time,deaths:this.deaths,met:this.g.met,bat:this.bat,spare:this.spare,x:this.x.save()}))}catch{}}wipe(){if(!this.demo)try{localStorage.removeItem(kf)}catch{}}start(t){let e=this.world;if(e.reset(),e.dirty=1,e.lights=[],this.p=this.fresh(),this.time=t?.time||0,this.deaths=t?.deaths||0,this.bat=Math.max(.35,t?.bat??1),this.spare=t?.spare||0,this.at=t?.at??-1,this.done=0,e.pan.forEach((i,n)=>{i.done=t?.done?.[n]||0,i.n=0,this.done+=i.done}),this.x.reset(t?.x),this.at>=0){let i=e.pan[this.at];Object.assign(this.p,{x:i.x+Math.sin(i.a)*1.3,y:i.y,z:i.z+Math.cos(i.a)*1.3,yaw:i.a+Math.PI})}this.power=0,this.pow=1,this.cut=0,this.leave=0,this.fix=null,this.rum=null,this.hold=null,this.torch=1,this.trip=0,this.fear=0,this.sh=0,this.black=1,this.g.met=t?.met||0,this.g.dark=[],this.g.away(this.at<0&&!this.g.met?14:18),this.killer=null;for(let i of this.mon)i.reset();this.R.fx.uLens.value.forEach(i=>i.set(0,0,0,0)),this.first=this.at<0&&!t,this.mode="play",this.done===3&&this.final(1),this.hint=this.first?0:9,this.ht=1.2}zoneOf(t,e,i){return Rs(this.R.g.uZP.value,t,e+.5,i)}lens(){this.R.fx.uLens.value[this.li=((this.li||0)+1)%5].set(.2+Math.random()*.6,.55+Math.random()*.4,.035+Math.random()*.05,1)}tip(t){this.demo||this.ui?.tip(t)}seen(){this.trip=Math.max(this.trip,.75),this.fear=1,this.shake(.7),this.snd.play("sub",1)}pulse(t,e){let i={step:[.05,0],run:[.16,0],stomp:[1,1],hit:[.8,.6],scare:[.9,.4],pant:[.1,0]}[t]||[.4,0];i[0]*e>.015&&this.shake(Math.min(1.5,i[0]*e)),i[1]&&(this.kick=Math.min(1,(this.kick||0)+i[1]*e*.6)),this.demo||this.onpulse?.(t,e)}zones(t){let e=this.R.g.uZP.value;for(let i=0;i<12;i++){let[n,s]=j_[i],o=this.zt[i],a=s&&this.world.pan[s-1]?.done,l=1;n===0&&(l=a?1:0),n===2&&!a&&(o.t-=t,o.t<=0&&(o.on=o.on?0:1,o.t=o.on?Math.random()<.3?2+Math.random()*7:.05+Math.random()*.3:Math.random()<.25?.8+Math.random()*2.6:.04+Math.random()*.16),l=o.on?.85:.04),a&&o.k!==s&&(o.k=s,o.b=1.4),o.b>0&&(o.b-=t,l=Math.random()<.5?1:.1),this.zs[i]=l,e[i]+=(l-e[i])*Math.min(1,t*26)}}shake(t){this.sh=Math.min(1.6,Math.max(this.sh,t))}stomp(t,e,i){let n=Math.hypot(t.x-this.eye.x,t.y-this.eye.y,t.z-this.eye.z),s=e*(i.act==="hunt"?1.25:.8);this.snd.clip("stomp",t,1.25*s,.72+Math.random()*.12),Math.random()<.5&&this.snd.clip("creak",t,.32*s,.8+Math.random()*.5),this.snd.at("rumble",t,1.5*s),this.pulse("stomp",s*.72/(1+n*n*.014)),n<9&&(this.flick=Math.max(this.flick,.12*s))}lookAt(t){en.subVectors(t,this.eye);let e=en.length();return en.divideScalar(e).dot(this.dir)>.6}noise(t,e=this.p){this.g.hear(e.x,e.y,e.z,t);for(let i of this.mon)i.hear?.(e.x,e.y,e.z,t)}wound(){let t=this.p;this.hitT=1,t.stam=0,t.tired=1,this.bat=Math.max(.02,this.bat-.25),this.pulse("hit",2),this.snd.play("scream",.5),this.snd.play("hurt",1),this.trip=1,this.tip("\u0420\u0430\u043D\u0430. \u0412\u0442\u043E\u0440\u043E\u0439 \u0443\u0434\u0430\u0440 \u043F\u043E\u0434\u0440\u044F\u0434 \u0442\u044B \u043D\u0435 \u043F\u0435\u0440\u0435\u0436\u0438\u0432\u0451\u0448\u044C")}target(){if(this.p.hide||this.fix||this.hold||this.x.hug||this.snag)return null;let t=this.x.target(this.eye,this.dir,2.5);if(t)return t;let e=this.world.pick(this.eye,this.dir,2.5);if(e&&e.kind==="move"&&e.q.loot!==void 0&&!e.q.done&&(e.kind="search"),!e||e.d>1.2)for(let i of this.world.doors){if(i.hp<=0||i.t<.5)continue;let n=i.x-this.p.x,s=i.z-.52-this.p.z,o=Math.hypot(n,s);if(this.p.y<1&&o<1.7&&o>.55&&(n*this.fwd.x+s*this.fwd.z)/o>.86)return{kind:"door",q:i,d:o}}return!e||e.kind==="panel"&&e.q.done?null:e}use(){let t=this.p,e=this.world,i=this.snd;if(this.snag)return this.snag.tug();if(this.fix)return this.hit();if(t.hide){let o=t.hide;t.hide=null,Object.assign(t,{x:o.x+Math.sin(o.a)*.85,z:o.z+Math.cos(o.a)*.85,y:o.y}),i.play("latch",.7),this.noise(4);return}if(this.hold){this.hold=null,i.play("thud",.3);return}let n=this.target();if(!n)return;let s=n.q;if(n.kind==="note"){let o=s.m;return this.R.scene.remove(o),this.x.paper=this.x.paper.filter(a=>a!==s),this.x.read(s.i)}if(n.kind==="batt")return this.x.grabFree(s);if(n.kind==="phone")return this.x.answer(s);if(n.kind==="search"){this.rum={q:s,t:0},t.vx=t.vz=0,i.play("drag",.5);return}if(n.kind==="panel"&&!s.fused)if(this.x.fuse>0)this.x.fuse--,s.fused=1,i.play("latch",1.2),this.save();else return i.play("no"),this.tip("\u0413\u043D\u0435\u0437\u0434\u043E \u043F\u0443\u0441\u0442\u043E\u0435. \u041F\u0440\u0435\u0434\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u0435\u043B\u0438 \u043B\u0435\u0436\u0430\u0442 \u0432 \u0441\u0442\u043E\u043B\u0430\u0445 \u0438 \u0448\u043A\u0430\u0444\u0430\u0445");n.kind==="door"?(s.stuck=0,s.open=s.t>.5?0:1,i.at("door",{x:s.x,y:1,z:s.z},1),s.open||setTimeout(()=>i.at("latch",{x:s.x,y:1,z:s.z},.8),480),this.noise(6),setTimeout(()=>{s.stuck&&this.mode==="play"&&this.tip("\u0414\u0432\u0435\u0440\u044C \u0443\u043F\u0438\u0440\u0430\u0435\u0442\u0441\u044F \u0432 \u043C\u0435\u0431\u0435\u043B\u044C")},700)):n.kind==="move"?(this.hold=s,this.hd=Wi(Math.hypot(s.x-t.x,s.z-t.z),.8,1.7),i.play("drag",.6)):n.kind==="locker"?(t.hide=s,t.yaw=s.a+Math.PI,t.pitch=0,t.vx=t.vz=0,this.torch0=this.torch,this.torch=0,i.play("latch",.8),this.noise(3)):n.kind==="panel"&&(this.fix={q:s,x:0,s:1,z:.3+Math.random()*.4,w:.17,n:s.n||0},t.vx=t.vz=0,i.play("click",.6))}hit(){let t=this.fix,e=t.q;if(Math.abs(t.x-t.z)<t.w/2+.012){if(t.n++,e.n=t.n,this.snd.play("latch",1),this.snd.play("beep",.8),this.flick=.25,t.n>=4){this.fix=null,e.done=1,this.done++,this.at=this.world.pan.indexOf(e),this.snd.play("lamps"),this.snd.play("gong",.6),setTimeout(()=>this.snd.play("lamps",.8),700),this.shake(.25),this.noise(16),this.save(),this.g.cool=Math.min(this.g.cool,13),this.done===3?this.final():this.tip(["\u0414\u0430\u043B\u044C\u043D\u044F\u044F \u043F\u043E\u043B\u043E\u0432\u0438\u043D\u0430 \u0437\u0430\u043B\u0430 \u0441\u043D\u043E\u0432\u0430 \u0441\u0432\u0435\u0442\u0438\u0442\u0441\u044F","\u0421\u0432\u0435\u0442 \u0432 \u0441\u0432\u043E\u0434\u0447\u0430\u0442\u043E\u043C \u043A\u043E\u0440\u0438\u0434\u043E\u0440\u0435 \u0438 \u043D\u0430 \u0434\u043D\u0435 \u043A\u043E\u043B\u043E\u0434\u0446\u0430","\u0421\u0432\u0435\u0442 \u0443 \u0431\u0430\u0441\u0441\u0435\u0439\u043D\u043E\u0432"][this.at]);return}t.z=.15+Math.random()*.7,t.w=[.17,.15,.13,.11][t.n]}else this.snd.play("zap",1),this.shake(.35),this.flick=.6,this.noise(24),t.n=Math.max(0,t.n-1),e.n=t.n,this.tip("\u0418\u0441\u043A\u0440\u0430. \u042D\u0442\u043E \u0431\u044B\u043B\u043E \u0441\u043B\u044B\u0448\u043D\u043E \u0434\u0430\u043B\u0435\u043A\u043E")}final(t){this.power=1,this.cut=.01,t||(this.snd.play("off",1.3),this.tip("\u041B\u0438\u0444\u0442 \u043F\u043E\u0434 \u0442\u043E\u043A\u043E\u043C. \u0411\u0435\u0433\u0438 \u043A \u043D\u0435\u043C\u0443")),this.g.cool=Math.min(this.g.cool,7)}dead(){if(this.mode==="dying"){if(this.mode="dead",this.demo){this.black=1;return}this.deaths++,this.save(),this.black=1,this.ui?.dead()}}move(t){let e=this.p,i=this.world,n=this.keys,s=this.snd,o=Math.sin(e.yaw),a=Math.cos(e.yaw),l=(n.fwd?1:0)-(n.back?1:0),c=(n.right?1:0)-(n.left?1:0);this.drive&&(l=this.drive.f,c=this.drive.r);let h=this.drive?1:Math.hypot(l,c)||1;l/=h,c/=h,this.fix&&((l||c)&&(this.fix=null),l=c=0),this.rum&&((l||c)&&(this.rum=null),l=c=0);let u=e.x>Qt.x0&&e.x<Qt.x1&&e.z>Qt.z0&&e.z<Qt.z1,f=u?dn-e.y:0;e.swim=u&&f>1.15?1:0;let d=e.duck>.3?i.roof(e.x,e.y+.5,e.z,1.5)+.5:9,g=n.crouch&&!e.swim||d<1.72?1:0;e.duck+=(g-e.duck)*Math.min(1,t*9);let v=n.run&&l>0&&e.duck<.4&&e.stam>0&&!this.hold&&!e.tired;e.stam=Wi(e.stam+(v&&(l||c)?-t/7.5:t/(e.sp>.5?12:8)),0,1),e.stam<=0&&(e.tired||s.play("gasp",1.3),e.tired=1),e.stam>.35&&(e.tired=0),e.run=v&&(l||c)?1:0;let m=v?5:e.tired?2.2:2.85;m*=1-e.duck*.52,this.hold&&(m*=this.hold.kd==="cabinet"?.38:.62),e.swim?m=2.1:f>.3&&(m*=.65);let p=(-o*l+a*c)*m,y=(-a*l-o*c)*m,_=Math.min(1,t*(e.gnd?11:e.swim?4:2));if(e.vx+=(p-e.vx)*_,e.vz+=(y-e.vz)*_,e.x+=e.vx*t,e.z+=e.vz*t,e.swim){let w=(n.jump?1:0)-(n.crouch?1:0),E=w>0?1.7:w<0?-1.7:e.y+1.62<dn-.25?.7:0;e.vy+=(E-e.vy)*Math.min(1,t*3),e.y+=e.vy*t;let T=dn+.16-1.62;if(e.y>T&&(e.y=T,e.vy=Math.min(0,e.vy)),(l||c)&&Math.random()<t*1.6&&s.play("swim",1),l>0||n.jump){let b=i.ground(e.x-o*.62,1.2,e.z-a*.62,1.6);b&&Math.abs(b.y)<.15&&e.y>dn-2.1&&(e.up={t:0,x0:e.x,y0:e.y,z0:e.z,x:e.x-o*.75,y:b.y,z:e.z-a*.75})}}if(e.up){let w=e.up;w.t+=t/.62;let E=Math.min(1,w.t);e.x=w.x0+(w.x-w.x0)*E*E,e.z=w.z0+(w.z-w.z0)*E*E,e.y=w.y0+(w.y-w.y0)*Math.min(1,E*1.5),e.vx=e.vz=e.vy=0,E>=1&&(e.up=null,s.play("splash",.4));return}let x=1.74-e.duck*.82,M=.27,S=e.duck>.5?.34:.42;if(e.swim||(n.jump&&e.gnd&&e.duck<.3&&!this.hold&&(e.vy=3.5,e.gnd=0,n.jump=!1,this.noise(4)),e.vy-=t*11.5,e.y+=e.vy*t),i.solid(e,M+.04,x,this.box),this.x.block(e,M),i.capsule(e,M,S+M,x-M),e.swim)e.wet||(s.play("splash",1.2),this.noise(12));else{let w=e.y,E=i.ground(e.x,e.y+Math.min(1,x*.7),e.z,3),T=E?E.y:-99,b=E?.m||"hard";this.box.on&&this.box.on.y+this.box.on.h>T&&e.y>this.box.on.y+this.box.on.h-.32&&(T=this.box.on.y+this.box.on.h,b="wood"),T>-90&&e.y<=T+(e.gnd&&e.vy<=0?.3:.001)?(!e.gnd&&e.vy<-4&&(s.play("step",1.6,0,b),e.land=Math.min(.3,-e.vy*.03),this.noise(9),e.vy<-10&&(this.sh=1)),e.y=T>w+.02?Math.min(T,w+t*5.5):T,e.vy=0,e.gnd=1):e.gnd=0,f>.1&&e.vy<-1&&!e.wet&&(s.play("splash",1),this.noise(10)),e.mat=b,e.y<-14&&Object.assign(e,{x:0,y:0,z:5})}if(e.wet=f>.1?1:0,e.sp=Math.hypot(e.vx,e.vz),e.gnd&&e.sp>.4){e.step+=e.sp*t;let w=v?1.3:e.duck>.5?.8:.82;e.L=w,e.step>w&&(e.step-=w,e.foot=-(e.foot||1),this.pulse(v?"run":"step",1),v&&s.play("rumble",.055),s.play("step",(v?2:e.duck>.5?.35:1)*1.1,e.foot*.12,f>.1?"hard":e.mat),f>.1&&s.play("swim",.8),this.noise(v?15:e.duck>.5?1.5:6))}if(this.hold){let w=this.hold,E=e.x-o*this.hd,T=e.z-a*this.hd,b=E-w.x,C=T-w.z,P=Math.hypot(b,C),I=Math.min(P,t*(w.kd==="cabinet"?1.5:2.6));P>.01&&i.shove(w,b/P*I,C/P*I,0)&&I>t*.3&&(this.dg=(this.dg||0)-t,this.dg<=0&&(this.dg=.16,s.at("drag",w,w.kd==="chair"?.5:1),this.noise(w.kd==="chair"?5:9))),(P>1.5||Math.abs(w.y-e.y)>.8)&&(this.hold=null)}}spin(t){let e=this.hold;e&&(this.world.shove(e,0,0,t),this.snd.play("drag",.5))}update(t){let e=this.p,i=this.world,n=this.R.g,s=this.R.fx,o=this.g,a=this.snd,l=this.mode==="play";if(this.t=(this.t||0)+t,n.uTime.value=this.t%1e3,l){if(this.time+=t,!e.hide&&!this.snag)for(let _=t;_>0;_-=1/60)this.move(Math.min(_,1/60));if(this.fix){let _=this.fix,x=(.62+_.n*.13)*_.s;_.x+=x*t,_.x>1&&(_.x=2-_.x,_.s=-1),_.x<0&&(_.x=-_.x,_.s=1)}this.power&&i.lift<1&&!this.leave&&Math.hypot(e.x,e.z+44)<12&&e.y<1&&(i.lift||(a.at("ding",{x:0,y:1.5,z:-44},2.4),a.at("lift",{x:0,y:1.5,z:-44},2)),i.lift=Math.min(1,i.lift+t*.55)),this.power&&e.z<-44.55&&Math.abs(e.x)<1.7&&(this.leave+=t,this.leave>.5&&(i.lift=Math.max(.001,i.lift-t*.8)),this.leave>2.6&&(this.mode="won",this.wipe(),a.play("win",.8),this.ui?.won()))}if(l&&this.rum){let _=this.rum;_.t+=t,Math.random()<t*9&&a.play("drag",.35),_.t>.9&&(this.rum=null,this.noise(5),this.x.take(_.q))}this.zones(t),this.eyes(t),this.x.update(t),i.update(t,this),o.update(t);for(let _ of this.mon)try{_.update(t)}catch(x){console.error(x),_.reset(),this.killer===_&&(this.killer=null,this.mode==="dying"&&(this.mode="play"))}this.hitT=Math.max(0,(this.hitT||0)-t*.35),s.uHit.value=this.hitT*this.hitT;for(let _ of s.uLens.value)_.z>0&&(_.y-=t*(.03+_.z*.5),_.w-=t*.22,_.w<=0&&(_.z=0));if(this.mode==="dying"){let _=this.killer||o;en.subVectors(_.head,this.eye);let x=Math.atan2(-en.x,-en.z),M=Math.min(1,t*10);e.yaw+=Math.atan2(Math.sin(x-e.yaw),Math.cos(x-e.yaw))*M,e.pitch+=(Math.atan2(en.y,Math.hypot(en.x,en.z))-e.pitch)*M,_.at>(this.killer?1.3:.75)&&(this.black=Math.min(1,(this.black||0)+t*2.2))}i.relight(t,this.eye),i.sampleAt(e.x,e.y+.2,e.z,wh,K_);let c=Rs(n.uZP.value,e.x,e.y+1,e.z);this.zone=c;for(let _ of n.uDark.value)_.w>.1&&(c*=Wi((Math.hypot(_.x-e.x,_.y-e.y-1,_.z-e.z)/_.w-.1)/.9,0,1));this.lit=Wi((wh.x+wh.y+wh.z)*c*this.pow*1.4,0,1);let h=o.on&&o.d<26&&this.lookAt(o.head)&&i.los(this.eye,o.head,0),u=this.mon.reduce((_,x)=>Math.max(_,x.menace),0),f=this.mon.reduce((_,x)=>Math.max(_,x.gaze),0),d=Math.max(u*.8,o.on?Wi(1-o.d/14,0,1):0);this.trip=Wi(this.trip+t*(f?.5:h?.16+d*.25:-.045),0,1);let g=o.on&&["hunt","reach"].includes(o.act)?.55+d*.45:u>.9?1:d*.5;this.fear+=(g-this.fear)*Math.min(1,t*2),this.hb=(this.hb||0)-t*(1+this.fear*1.4),this.fear>.15&&this.hb<=0&&l&&(this.hb=1.05,a.play("heart",this.fear*1.1),this.fear>.4&&this.onpulse?.("heart",this.fear)),this.flick=Math.max(0,this.flick-t),Math.random()<t*.05&&(this.flick=.1+Math.random()*.3),this.cut>0&&(this.cut+=t);let v=this.cut?this.cut<1.6?Math.random()<.3?.5:0:.2:1;this.pow+=(v*(this.flick>0?.45+Math.random()*.55:1)-this.pow)*Math.min(1,t*22),n.uPow.value=this.pow,n.uTrip.value=this.trip*this.trip,n.uUnder.value=this.eye.y<dn-.02&&e.x>Qt.x0&&e.x<Qt.x1&&e.z>Qt.z0&&e.z<Qt.z1?1:0,e.under=n.uUnder.value,a.under(e.under);let m=this.lit*.1;n.uFogC.value.set(.016+m*.7,.0145+m*.6,.01+m*.34),s.uTrip2.value=this.trip**3*.55,s.uFear.value=this.fear*.8,this.black=this.mode==="play"?Math.max(0,this.black-t*.9):this.black,s.uFadeK.value=this.mode==="won"?Math.min(1,this.wf=(this.wf||0)+t*.5):this.mode==="cover"?0:Math.max(this.black||0,this.veil||0);let p=Math.hypot(this.eye.x,this.eye.z),y=99;for(let _ of co){if(Rs(this.zs,_.x,_.y-1,_.z)<.3)continue;let x=Math.hypot(_.x-this.eye.x,_.y-this.eye.y,_.z-this.eye.z);x<y&&(y=x)}if(a.set("hum",Wi(.05-y*.0045,.004,.05)*this.pow),a.set("dark",.03+this.fear*.12),a.set("low",.035+(1-this.lit)*.03),a.set("air",.03),l){this.torch&&!e.hide&&(this.bat=Math.max(0,this.bat-t/165),this.bat<=0&&(this.spare>0?(this.spare--,this.bat=1,this.dead2=.7,a.play("click"),this.tip("\u041F\u043E\u0441\u0442\u0430\u0432\u0438\u043B \u043D\u043E\u0432\u0443\u044E \u0431\u0430\u0442\u0430\u0440\u0435\u0439\u043A\u0443")):(this.torch=0,a.play("click"),this.tip("\u0411\u0430\u0442\u0430\u0440\u0435\u0439\u043A\u0430 \u0441\u0435\u043B\u0430. \u0418\u0449\u0438 \u043D\u043E\u0432\u0443\u044E \u0432 \u0441\u0442\u043E\u043B\u0430\u0445 \u0438 \u0448\u043A\u0430\u0444\u0430\u0445")))),this.dead2=Math.max(0,(this.dead2||0)-t);let x=1-e.stam,M=e.tired?1:Wi((x-.25)*1.35,0,1);this.tire=(this.tire||0)+(M-(this.tire||0))*Math.min(1,t*(M>(this.tire||0)?3:.55)),this.ht2=(this.ht2||0)-t,this.tire>.12&&this.ht2<=0&&!e.under&&(this.ht2=1.25-this.tire*.55,a.play("huff",.45+this.tire*1.25,0,this.tire),this.pulse("pant",this.tire*1.6),this.br=1),this.br=Math.max(0,(this.br||0)-t*1.5),this.wh=(this.wh??9)-t*(1+this.trip*2.5+(this.lit<.12?1.2:0)+d*2),this.wh<=0&&(this.wh=7+Math.random()*12,a.play("hush1",.55+this.trip*.8+d*.5))}else this.tire=(this.tire||0)*.98;if(s.uTire.value=(this.tire||0)*(.42+.3*Math.sin((this.br||0)*Math.PI)),l&&Math.random()<t*.045){let _=Math.random()*6.3,x=14+Math.random()*20;a.clip(["creak","stomp","creak","mutter","gurgle"][Math.floor(Math.random()*5)],{x:e.x+Math.cos(_)*x,y:e.y+3,z:e.z+Math.sin(_)*x},.7,.5+Math.random()*.3)}this.hint<5&&l&&(this.ht-=t,this.ht<=0&&(this.tip(["\u0412\u044B\u0431\u0435\u0440\u0438\u0441\u044C \u0438\u0437 \u043A\u043E\u043C\u043D\u0430\u0442\u044B: WASD, \u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C\u0441\u044F \u043C\u044B\u0448\u044C\u044E \u0438\u043B\u0438 \u0442\u0430\u0447\u043F\u0430\u0434\u043E\u043C","\u041D\u0443\u0436\u043D\u043E \u043E\u0436\u0438\u0432\u0438\u0442\u044C \u0442\u0440\u0438 \u0449\u0438\u0442\u043A\u0430. \u041F\u043B\u0430\u043D \u044D\u0442\u0430\u0436\u0430 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442 M","E \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442, \u043E\u0431\u044B\u0441\u043A\u0438\u0432\u0430\u0435\u0442 \u0438 \u0434\u0432\u0438\u0433\u0430\u0435\u0442. \u0412 \u0448\u043A\u0430\u0444\u0447\u0438\u043A \u043C\u043E\u0436\u043D\u043E \u0441\u043F\u0440\u044F\u0442\u0430\u0442\u044C\u0441\u044F","Q \u044D\u0442\u043E \u0432\u0441\u043F\u044B\u0448\u043A\u0430: \u043E\u043D\u0430 \u0441\u043B\u0435\u043F\u0438\u0442 \u0435\u0433\u043E, \u043D\u043E \u043F\u043B\u0451\u043D\u043A\u0438 \u043C\u0430\u043B\u043E","Shift \u0431\u0435\u0436\u0438\u0442, C \u043F\u0440\u0438\u0433\u0438\u0431\u0430\u0435\u0442\u0441\u044F, F \u0433\u0430\u0441\u0438\u0442 \u0444\u043E\u043D\u0430\u0440\u0438\u043A"][this.hint++]),this.ht=9))}eyes(t){let e=this.p,i=this.R,n=i.g,s=i.cam;e.land=Math.max(0,e.land-t*.9);let o=1.62-e.duck*.78,a=Math.min(1,e.sp/3),l=(e.foot>0?0:1)+e.step/(e.L||.82),c=e.gnd?Math.sin(e.step/(e.L||.82)*Math.PI)*a:0,h=e.gnd?Math.sin(l*Math.PI)*a:0;this.rk=(this.rk||0)+((e.run?1:0)-(this.rk||0))*Math.min(1,t*5),this.sy=(this.sy||0)+(h-(this.sy||0))*Math.min(1,t*12),this.kick=Math.max(0,(this.kick||0)-t*2.6);let u=this.rk,f=this.tire||0,d=this.sy;this.bb=(this.bb||0)+(c-(this.bb||0))*Math.min(1,t*14),this.sh=Math.max(0,this.sh-t*1.7*(.4+this.sh));let g=this.sh*this.sh,v=this.t*37,m=f*f*.01,p=Math.sin((this.br||0)*Math.PI)*f;if(e.hide){let E=e.hide,T=Math.atan2(Math.sin(e.yaw-E.a-Math.PI),Math.cos(e.yaw-E.a-Math.PI));e.yaw=E.a+Math.PI+Wi(T,-.62,.62),e.pitch=Wi(e.pitch,-.4,.35),this.eye.set(E.x+Math.sin(E.a)*.06,E.y+1.615+Math.sin(this.t*1.7)*.006,E.z+Math.cos(E.a)*.06),e.x=E.x,e.z=E.z,e.y=E.y}else this.mode!=="cover"&&this.eye.set(e.x,this.ey=e.y+o-Math.abs(this.bb)*(.032+u*.055)-(this.kick||0)*.05+p*.022-Math.sin(Math.min(1,e.land*4)*Math.PI)*.12,e.z);s.position.copy(this.eye),!e.hide&&this.mode!=="cover"&&(s.position.x+=Math.cos(e.yaw)*d*(.018+u*.05),s.position.z-=Math.sin(e.yaw)*d*(.018+u*.05)),s.position.x+=Math.sin(v*1.1)*g*.05,s.position.y+=Math.sin(v*1.7)*g*.07,s.position.z+=Math.cos(v*.9)*g*.05,s.rotation.set(e.pitch-Math.abs(this.bb)*u*.02+p*.016+Math.sin(v*.61)*m-(this.kick||0)*.018+Math.sin(v*1.3)*g*.035+this.trip**3*Math.sin(this.t*.8)*.03,e.yaw+d*u*.012+Math.cos(v*.47)*m+Math.sin(v)*g*.02,Math.sin(v*.8)*g*.04-d*(.004+u*.022)+Math.sin(this.t*1.9)*f*.016+this.trip**3*Math.sin(this.t*.6)*.09,"YXZ");let y=72+this.fear*5+(e.sp>3.6?4:0);Math.abs(s.fov-y)>.05&&this.mode!=="cover"&&(s.fov+=(y-s.fov)*Math.min(1,t*4),s.updateProjectionMatrix()),this.dir.set(0,0,-1).applyEuler(s.rotation),this.fwd.copy(this.dir).setY(0).normalize(),this.dir2=this.dir2||ls(),this.dir2.copy(this.dir).addScaledVector(en.set(Math.cos(e.yaw),0,-Math.sin(e.yaw)),-d*u*.09).y-=Math.abs(this.bb)*u*.1,this.td.lerp(this.dir2,Math.min(1,t*13)).normalize(),Number.isFinite(this.td.x+this.td.y+this.td.z)||this.td.copy(this.dir),n.uFD.value.copy(this.td),n.uFD.value.y-=.02,en.set(Math.cos(e.yaw),0,-Math.sin(e.yaw)),n.uFP.value.copy(s.position).addScaledVector(en,.2).addScaledVector(this.td,.05),n.uFP.value.y-=.2;let _=this.g,x=_?.on&&_.d<9&&Math.random()<.1*(1-_.d/9)?.15:1;this.tl=(this.tl||0)+((this.torch&&!e.hide?1:0)-(this.tl||0))*Math.min(1,t*20);let M=this.bat<.22?Math.random()<.1+(.22-this.bat)*1.4?.12:.45+this.bat*2:1,S=this.mon?.reduce((E,T)=>T.on?Math.min(E,T.head.distanceTo(this.eye)):E,9)??9,w=this.tl*2.7*Wi(.14+S*.24,0,1)*x*M*(this.dead2>0?0:1);n.uFC.value.set(w,w*.92,w*.76),w<.02&&n.uFC.value.set(0,0,0),Object.assign(this.snd.ear,{x:this.eye.x,y:this.eye.y,z:this.eye.z,yaw:e.yaw+Math.PI})}};var Ln=r=>document.getElementById(r),Q_={move:{desk:"\u0432\u0437\u044F\u0442\u044C\u0441\u044F \u0437\u0430 \u0441\u0442\u043E\u043B",chair:"\u0432\u0437\u044F\u0442\u044C\u0441\u044F \u0437\u0430 \u0441\u0442\u0443\u043B",cabinet:"\u0432\u0437\u044F\u0442\u044C\u0441\u044F \u0437\u0430 \u0448\u043A\u0430\u0444"}},Th=class{constructor(t){this.G=t,t.ui=this,this.el={q:Ln("quest"),p:Ln("prompt"),c:Ln("cross"),f:Ln("fix"),t:Ln("tip"),s:Ln("stam"),b:Ln("slats"),i:Ln("items"),panel:Ln("panel")}}tip(t){let e=this.el.t;e.textContent=t,e.classList.add("on"),clearTimeout(this.tt),this.tt=setTimeout(()=>e.classList.remove("on"),4600)}text(t,e){t.dataset.s!==e&&(t.dataset.s=e,t.innerHTML=e)}tick(){let t=this.G,e=this.el,i=t.p,n=t.target(),s=t.world,o="";t.snag?o="<b>E</b> \u0432\u044B\u0440\u044B\u0432\u0430\u0439\u0441\u044F, \u0436\u043C\u0438 \u0431\u044B\u0441\u0442\u0440\u0435\u0435":i.hide?o="<b>E</b> \u0432\u044B\u043B\u0435\u0437\u0442\u0438":t.hold?o="<b>E</b> \u043E\u0442\u043F\u0443\u0441\u0442\u0438\u0442\u044C, <b>Q</b> \u0438 <b>R</b> \u043F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u044C":i.up?o="":n&&(o=`<b>E</b> ${n.kind==="door"?n.q.t>.5?"\u0437\u0430\u043A\u0440\u044B\u0442\u044C \u0434\u0432\u0435\u0440\u044C":"\u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0434\u0432\u0435\u0440\u044C":n.kind==="locker"?"\u0441\u043F\u0440\u044F\u0442\u0430\u0442\u044C\u0441\u044F":n.kind==="note"?"\u043F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u044C":n.kind==="batt"?"\u0432\u0437\u044F\u0442\u044C \u0431\u0430\u0442\u0430\u0440\u0435\u0439\u043A\u0443":n.kind==="phone"?"\u0432\u0437\u044F\u0442\u044C \u0442\u0440\u0443\u0431\u043A\u0443":n.kind==="search"?n.q.kd==="desk"?"\u043E\u0431\u044B\u0441\u043A\u0430\u0442\u044C \u0441\u0442\u043E\u043B":"\u043E\u0431\u044B\u0441\u043A\u0430\u0442\u044C \u0448\u043A\u0430\u0444":n.kind==="panel"?n.q.fused||t.x.fuse?"\u0447\u0438\u043D\u0438\u0442\u044C \u0449\u0438\u0442\u043E\u043A":"\u0449\u0438\u0442\u043E\u043A \u0431\u0435\u0437 \u043F\u0440\u0435\u0434\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u0435\u043B\u044F":Q_.move[n.q.kd]}`),this.text(e.p,t.fix||t.x.hug?"":t.rum?"\u0420\u043E\u044E\u0441\u044C":o);let a=Math.ceil(t.bat*5);this.text(e.i,`<span class="bt${a<2?" low":""}">\u0444\u043E\u043D\u0430\u0440\u0438\u043A <em>${'<i class="f"></i>'.repeat(a)}${"<i></i>".repeat(5-a)}</em>${t.spare?`<b>+${t.spare}</b>`:""}</span><span>\u0432\u0441\u043F\u044B\u0448\u043A\u0430 <b>${t.x.film}</b></span>${t.x.fuse?`<span>\u043F\u0440\u0435\u0434\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u0435\u043B\u044C <b>${t.x.fuse}</b></span>`:""}`),e.c.classList.toggle("on",!!n),e.c.hidden=!!t.fix||!!i.hide;let l=s.pan.filter(h=>!h.done);this.text(e.q,t.power?"<b>\u041B\u0438\u0444\u0442 \u0432 \u0431\u043E\u043B\u044C\u0448\u043E\u043C \u0437\u0430\u043B\u0435</b><i>\u0434\u043E\u0431\u0435\u0433\u0438 \u0438 \u0441\u0442\u043E\u0439 \u0432 \u043A\u0430\u0431\u0438\u043D\u0435</i>":`<b>\u0429\u0438\u0442\u043A\u0438 ${t.done} \u0438\u0437 3</b><i>${l.map(h=>h.name).join("<br>")}</i>`),e.s.style.opacity=i.stam<.98?1:0,e.s.firstElementChild.style.transform=`scaleX(${i.stam.toFixed(3)})`,e.s.classList.toggle("low",!!i.tired),e.b.classList.toggle("on",!!i.hide);let c=t.fix;if(e.f.hidden=!c,c){let h=e.f.querySelector(".zone").style;h.left=(c.z-c.w/2)*100+"%",h.width=c.w*100+"%",e.f.querySelector(".pin").style.left=c.x*100+"%",[...e.f.querySelectorAll(".dots i")].forEach((u,f)=>u.classList.toggle("on",f<c.n))}}show(t,e=""){let i=this.el.panel;return i.className=e,i.innerHTML=`<div class="sheet">${t}</div>`,i.hidden=!1,i}close(){this.el.panel.hidden=!0,this.el.panel.innerHTML=""}resume(){this.close(),this.G.mode="play",this.G.capture()}pause(){let t=this.G,e=t.opts;if(t.mode!=="play")return;t.mode="panel",t.release();let i=this.show(`<h2>\u041F\u0430\u0443\u0437\u0430</h2><label>\u0427\u0443\u0432\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C<input type="range" data-k="sens" min=".3" max="3" step=".05" value="${e.sens}"></label><label>\u042F\u0440\u043A\u043E\u0441\u0442\u044C<input type="range" data-k="gain" min=".8" max="2.4" step=".05" value="${e.gain}"></label><label>\u0427\u0451\u0442\u043A\u043E\u0441\u0442\u044C<input type="range" data-k="lines" min="360" max="1080" step="60" value="${e.lines}"></label><div class="acts"><button class="big" data-a="go">\u0414\u0430\u043B\u044C\u0448\u0435</button><button class="mid" data-a="snd">${t.snd.on?"\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A":"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A"}</button><button class="mid" data-a="out">\u0412\u044B\u0439\u0442\u0438</button></div>`);i.oninput=n=>{let s=n.target.dataset.k;s&&(e[s]=+n.target.value,t.apply(),t.R.draw())},i.onclick=n=>{let s=n.target.dataset.a;s==="go"&&this.resume(),s==="snd"&&(n.target.textContent=t.snd.toggle()?"\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A":"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A"),s==="out"&&(t.save(),location.reload())}}map(){let t=this.G,e=t.world.nav,i=t.p;t.mode="panel",t.release();let n=this.show('<h2>\u041F\u043B\u0430\u043D \u044D\u0442\u0430\u0436\u0430</h2><canvas id="plan" width="1500" height="900"></canvas><div class="leg"><span><b>\u0436\u0451\u043B\u0442\u044B\u0439 \u0442\u0440\u0435\u0443\u0433\u043E\u043B\u044C\u043D\u0438\u043A</b> \u044D\u0442\u043E \u0442\u044B</span><span><b>\u043A\u0440\u0430\u0441\u043D\u044B\u0435 \u043A\u0432\u0430\u0434\u0440\u0430\u0442\u044B</b> \u0449\u0438\u0442\u043A\u0438 \u0431\u0435\u0437 \u0442\u043E\u043A\u0430</span><span><b>\u0433\u043E\u043B\u0443\u0431\u044B\u043C</b> \u0432\u043E\u0434\u0430</span><span><b>\u0442\u0435\u043C\u043D\u0435\u0435</b> \u043D\u0438\u0436\u043D\u0438\u0435 \u044D\u0442\u0430\u0436\u0438</span></div><div class="acts"><button class="big" data-a="go">\u0417\u0430\u043A\u0440\u044B\u0442\u044C</button></div>');n.onclick=u=>{u.target.dataset.a&&this.resume()};let s=Ln("plan").getContext("2d"),o=1500/91,a=u=>(u+27)*o,l=u=>(u+48)*o*1;s.canvas.height=Math.round(80*o);let c=[...Array(e.n).keys()].sort((u,f)=>e.y[u]-e.y[f]);for(let u of c){let f=e.y[u],d=e.x[u]>Qt.x0&&e.x[u]<Qt.x1&&e.z[u]>Qt.z0&&e.z[u]<Qt.z1&&f<-.2;s.fillStyle=d?"#2f5d5a":f<-4?"#4a3a20":f<-.6?"#6d5a30":f>3?"#e2cf98":"#a08a4e",s.fillRect(a(e.x[u]-fn/2)-.5,l(e.z[u]-fn/2)-.5,fn*o+1,fn*o+1)}s.font="700 30px CO, sans-serif",s.textAlign="center";let h=(u,f,d,g="#1a1205")=>{s.fillStyle=g,s.fillText(u,a(f),l(d))};h("\u0411\u043E\u043B\u044C\u0448\u043E\u0439 \u0437\u0430\u043B",0,-14),h("\u0431\u0430\u043B\u043A\u043E\u043D",14,-39.4),h("\u043A\u043E\u043B\u043E\u0434\u0435\u0446",49,9),h("\u0431\u0430\u0441\u0441\u0435\u0439\u043D\u044B",20,16.6,"#d8ece4"),h("\u043D\u0430\u0441\u043E\u0441\u043D\u0430\u044F",32,29.4,"#e9dfc4"),h("\u043B\u0438\u0444\u0442",5.4,-45.2,"#e9dfc4");for(let u of t.world.pan)s.fillStyle=u.done?"#7fae5a":"#c8402a",s.fillRect(a(u.x)-13,l(u.z)-13,26,26),s.strokeStyle="#0b0906",s.lineWidth=4,s.strokeRect(a(u.x)-13,l(u.z)-13,26,26);s.save(),s.translate(a(i.x),l(i.z)),s.rotate(-i.yaw),s.fillStyle="#ffd84a",s.strokeStyle="#0b0906",s.lineWidth=5,s.beginPath(),s.moveTo(0,-24),s.lineTo(16,18),s.lineTo(0,9),s.lineTo(-16,18),s.closePath(),s.stroke(),s.fill(),s.restore()}note(t){let e=this.G;e.mode="panel",e.release();let i=ba[t],n=this.show(`<div class="sheetp"><h3>${i[0]}</h3><p>${i[1]}</p></div><div class="acts"><button class="big" data-a="go">\u0414\u0430\u043B\u044C\u0448\u0435</button></div>`,"read");n.onclick=s=>{s.target.dataset.a&&this.resume()}}album(){let t=this.G,e=t.x;t.mode="panel",t.release();let i=this.show(`<h2>\u0410\u043B\u044C\u0431\u043E\u043C</h2><div class="odd">${Ef.map((n,s)=>`<figure>${e.odd[s]?`<img alt="" src="${e.odd[s].length>9?e.odd[s]:""}">`:"<div></div>"}<figcaption>${e.odd[s]?n[0]:"\u043D\u0435 \u0441\u043D\u044F\u0442\u043E"}</figcaption></figure>`).join("")}</div>${e.notes.map(n=>`<p class="nt"><b>${ba[n][0]}.</b> ${ba[n][1]}</p>`).join("")}<div class="acts"><button class="big" data-a="go">\u0417\u0430\u043A\u0440\u044B\u0442\u044C</button></div>`,"alb");i.onclick=n=>{n.target.dataset.a&&this.resume()}}clock(t){return`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,"0")}`}dead(){let t=this.G;t.release(),setTimeout(()=>{let e=this.show(`<h2>${t.killer?.say?.[0]||"\u041E\u043D\u043E \u0434\u043E\u0442\u044F\u043D\u0443\u043B\u043E\u0441\u044C"}</h2><p>${t.killer?.say?t.killer.say[1]:t.done?"\u041E\u0436\u0438\u0432\u043B\u0451\u043D\u043D\u044B\u0435 \u0449\u0438\u0442\u043A\u0438 \u043E\u0441\u0442\u0430\u043B\u0438\u0441\u044C \u043F\u043E\u0434 \u0442\u043E\u043A\u043E\u043C, \u0442\u044B \u043E\u0447\u043D\u0451\u0448\u044C\u0441\u044F \u0443 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0433\u043E.":"\u041F\u0440\u044F\u0447\u044C\u0441\u044F \u0432 \u0448\u043A\u0430\u0444\u0447\u0438\u043A\u0430\u0445, \u0432 \u043C\u0430\u043B\u0435\u043D\u044C\u043A\u0438\u0445 \u043A\u043E\u043C\u043D\u0430\u0442\u0430\u0445 \u0434\u0435\u0440\u0436\u0438\u0441\u044C \u043F\u043E\u0434\u0430\u043B\u044C\u0448\u0435 \u043E\u0442 \u0434\u0432\u0435\u0440\u0438, \u0430 \u0432 \u0431\u0430\u0441\u0441\u0435\u0439\u043D \u043D\u0435 \u0437\u0430\u0445\u043E\u0434\u0438 \u0441\u043E\u0432\u0441\u0435\u043C."}</p><div class="acts"><button class="big" data-a="go">\u041E\u0447\u043D\u0443\u0442\u044C\u0441\u044F</button><button class="mid" data-a="out">\u0412\u044B\u0439\u0442\u0438</button></div>`,"dead");e.onclick=i=>{let n=i.target.dataset.a;n==="go"&&(this.close(),t.start(t.saved()),t.capture()),n==="out"&&location.reload()}},500)}won(){let t=this.G;t.release(),setTimeout(()=>{let e=this.show(`<h2>\u041B\u0438\u0444\u0442 \u043F\u043E\u0435\u0445\u0430\u043B</h2><p>\u0422\u044B \u0432\u044B\u0431\u0440\u0430\u043B\u0441\u044F \u0441 \u044D\u0442\u0430\u0436\u0430 \u0437\u0430 ${this.clock(t.time)}. \u041E\u043D\u043E \u0434\u043E\u0442\u044F\u043D\u0443\u043B\u043E\u0441\u044C \u0434\u043E \u0442\u0435\u0431\u044F \u0440\u0430\u0437: ${t.deaths}. \u0421\u0442\u0440\u0430\u043D\u043D\u043E\u0441\u0442\u0435\u0439 \u0441\u043D\u044F\u0442\u043E: ${Object.keys(t.x.odd).length} \u0438\u0437 8.</p><div class="acts"><button class="big" data-a="go">\u0415\u0449\u0451 \u0440\u0430\u0437</button><button class="mid" data-a="out">\u041D\u0430 \u043E\u0431\u043B\u043E\u0436\u043A\u0443</button></div>`,"won");e.onclick=i=>{let n=i.target.dataset.a;n==="go"&&(this.close(),t.wf=0,t.start(null),t.capture()),n==="out"&&location.reload()}},1800)}};var Ra=(r=0,t=0,e=0)=>new z(r,t,e),Bf=(r,t,e)=>Math.max(t,Math.min(e,r)),t2=r=>Math.atan2(Math.sin(r),Math.cos(r)),K0=r=>r[Math.floor(Math.random()*r.length)],_o=Ra(),Eh=class{constructor(t){this.G=t,this.last=null;try{this.last=localStorage.getItem("corner-scene")}catch{}}begin(){this.G.demo=this,this.next()}end(){let t=this.G;t.demo=null,t.drive=null,t.veil=0}next(t){let e=this.G,i=["giant","mimic","vine","wall","pool"].filter(n=>n!==this.last);this.k=t||K0(i),this.last=this.k;try{localStorage.setItem("corner-scene",this.k)}catch{}e.start(null),e.hint=9,e.first=0,e.g.met=5,e.g.away(1e9),e.bat=1,e.spare=5,e.veil=1,e.black=0;for(let n of e.mon)n.cool=1e9;this.t=0,this.st=0,this.path=null,this.out=0,this.to=null,this.look=null,this.v=.62,this.hold=0,this.back=0,this.kill=Math.random()<.5,this[this.k+"0"](),e.eyes(.016),e.world.dirty=1}at(t,e,i,n){Object.assign(this.G.p,{x:t,y:e,z:i,yaw:n,pitch:-.03})}go(t,e,i){let n=this.G.world,s=this.G.p;this.path=n.path(n.node(s.x,s.y,s.z,0,6),n.node(t,e,i,0,6),0),this.i=0}walk(t){let e=this.G,i=e.p,n=e.world.nav,s=e.drive||(e.drive={f:0,r:0}),o=0,a=0;if(this.path&&this.i<this.path.length-1){for(;this.i<this.path.length-1&&Math.hypot(n.x[this.path[this.i]]-i.x,n.z[this.path[this.i]]-i.z)<1.1;)this.i++;let d=this.path[this.i],g=n.x[d]-i.x,v=n.z[d]-i.z,m=Math.hypot(g,v)||1,p=Math.sin(i.yaw),y=Math.cos(i.yaw);o=(-p*g-y*v)/m*this.v,a=(y*g-p*v)/m*this.v;let _=this.path[Math.min(this.path.length-1,this.i+5)];this.dir=Math.atan2(-(n.x[_]-i.x),-(n.z[_]-i.z))}else this.path=null;let l=Math.min(1,t*5);s.f+=(o-s.f)*l,s.r+=(a-s.r)*l;let c=this.dir??i.yaw,h=-.03;this.look?(_o.subVectors(this.look,e.eye),c=Math.atan2(-_o.x,-_o.z),h=Math.atan2(_o.y,Math.hypot(_o.x,_o.z))):(c+=Math.sin(this.t*.63)*.26+Math.sin(this.t*.29+1)*.14,h+=Math.sin(this.t*.47)*.07);let u=t2(c-i.yaw),f=this.look?2.6:1.7;this.wy=(this.wy||0)+(u*f-(this.wy||0))*Math.min(1,t*5),this.wp=(this.wp||0)+((h-i.pitch)*f-(this.wp||0))*Math.min(1,t*5),i.yaw+=this.wy*t,i.pitch=Bf(i.pitch+this.wp*t,-1.2,1.25)}update(t){let e=this.G;this.t+=t,e.mode==="play"?(this.walk(t),this[this.k](t)):e.mode!=="dying"&&(this.out=1),this.t>34&&(this.out=1),e.veil=Bf(e.veil+(this.out?t*1.5:-t*.8),0,1),this.out&&e.veil>=1&&this.next()}giant0(){this.at(27.4,0,-30,-Math.PI/2),this.dir=-Math.PI/2,this.go(43.6,0,-30.2),this.v=.72}giant(t){let e=this.G,i=e.g;if(this.st===0&&(e.p.x>42.6||!this.path)&&(this.path=null,this.st=1,this.look=Ra(48.4,1.7,-27.6),this.hold=0),this.st===1&&(this.hold+=t)>.9){let n=i.edge(e.eye,Ra(49.4,2,-24.6),Ra(48.2,2,-29.8),0);this.st=2,n?i.begin({...n}):this.out=1,this.hold=0}this.st===2&&(this.hold+=t,this.hold>3&&(this.look=i.on?i.head:null),this.hold>7&&!this.path&&(this.go(33,0,-30),this.v=.5),this.hold>9.4&&(this.out=1))}mimic0(){let t=K0([[-4,-16.5],[4,-16.5],[-10.8,-16.5],[10.8,-16.5]]),e=t[0]<0?-1:1;this.at(e*-6+Math.random()*2,0,-21.5,e>0?-Math.PI/2:Math.PI/2),this.c=t,this.go(t[0]-e*1.6,0,t[1]+(Math.random()<.5?3:-3)),this.G.mon[0].settle(t)}mimic(t){let e=this.G,i=e.mon[0],n=Math.hypot(e.p.x-this.c[0],e.p.z-this.c[1]);this.st===0&&(n<3.7||!this.path)&&(this.st=1,this.path=null,this.look=Ra(this.c[0],5.4,this.c[1]),i.k=1),i.act==="grow"&&i.out>.25&&(this.look=i.head),i.act==="watch"&&(this.look=i.head,!this.kill&&i.at>2.4&&this.st===1&&(this.st=2,this.v=.6,this.go(this.c[0]+(e.p.x-this.c[0])*3.6,0,this.c[1]+(e.p.z-this.c[1])*2.6),this.hold=0)),this.st===2&&(this.hold+=t)>3.6&&(this.out=1)}vine0(){this.at(49,0,-5.2,Math.PI),this.dir=Math.PI,this.go(48.4,0,1.7)}vine(t){let e=this.G,i=e.mon[1];this.st===0&&e.p.z>1&&(this.st=1,this.path=null,this.look=i.head,this.hold=0,i.cool=0),this.st===1&&(this.hold+=t,this.hold>1.8&&(i.al=Math.max(i.al,.5)),this.hold>4.6&&(i.al=1.1),i.act==="near"&&i.got&&(this.st=2,this.hold=0)),this.st===2&&(this.hold+=t,i.al=1,this.hold>3.2&&this.kill&&!this.path&&i.act==="near"&&(this.v=1,this.go(44,0,1.7)),this.hold>6.2&&e.mode==="play"&&i.act!=="lash"&&(this.out=1))}pool0(){this.at(8.5,0,6.8,Math.PI),this.dir=Math.PI,this.go(8.5,0,21),this.v=.5}pool(t){let e=this.G,i=e.mon[3],n=e.p;this.st===0&&this.t>1.6&&(this.st=1,i.told=1,i.tl2=1,i.cool=0,i.al=.6,i.last.set(8.5,0,n.z+3),i.H.set(17,-1.5,15)),this.st===1&&(i.act!=="deep"&&i.H.y>-.9&&(this.look=i.head),this.v=i.act==="probe"?.22:.5,i.al=Bf(i.al,0,.7),i.act==="probe"&&(i.al=Math.max(i.al,.5),(this.hold+=t)>4.4&&(this.st=2,this.hold=0))),this.st===2&&(this.hold+=t,this.kill?(this.path=null,i.al=Math.max(i.al,.95),i.last.set(n.x,0,n.z),i.still=0,e.snag&&(this.look=this.hold%3<1.2&&i.pts.find((s,o)=>o&&i.arm[o-1].mode==="drag")||i.head)):(i.al=Math.max(i.al,.5),this.look=this.hold>1.6?null:i.head,this.back||(this.back=1,this.go(3,0,16),this.v=1),this.hold>5&&(this.out=1)),this.hold>15&&e.mode==="play"&&(this.out=1))}wall0(){let t=Math.random()<.5;this.west=t,t?(this.at(-15,0,-8,Math.PI),this.dir=Math.PI,this.go(-15,0,15)):(this.at(49,0,-27,Math.PI),this.dir=Math.PI,this.go(49,0,-3)),this.sg=Math.random()<.5?-1:1}wall(t){let e=this.G,i=e.mon[2];if(this.st===0&&this.t>2.6){this.st=1,i.sd=this.sg;let n=i.rails[this.west?1:0];i.spawn(n,n.L-(this.west?20.6-(e.p.z+9.2)+2:0)-(this.west?0:-1.6-e.p.z-7.5),this.sg*1.2),i.hold=3.2}this.st===1&&(i.pos.distanceTo(e.eye)<7.2&&(this.look=i.head,this.v=.12,(this.hold+=t)>1.5&&(i.hold=0)),(i.act==="flee"||this.hold>3.4)&&(this.st=2,this.hold=0,this.v=.55)),this.st===2&&(this.hold+=t,this.hold>.8&&(this.look=null),this.hold>1.6&&e.torch&&(e.torch=0),this.hold>3.4&&(this.st=3,this.hold=0,this.kill?(e.torch=1,i.show(1),i.on=1,i.hurt=9,i.strike()):this.out=1))}};var Dn=r=>document.getElementById(r),cs=Dn("cv"),Of=(r,t)=>{document.body.className="off",Dn("hud").hidden=!0,window.why?window.why.show(r,t):(Dn("play").textContent="\u041D\u0435 \u0437\u0430\u043F\u0443\u0441\u0442\u0438\u043B\u043E\u0441\u044C",Dn("warn").textContent=String(r?.message||r))},tm=/[?&]lite/.test(location.search);if(window.why?.phone)throw new Error("phone");var me;try{me=new Jc(cs,tm),window.gpuName=me.gpu}catch(r){throw Of(r),r}var Us=new jc,Q=new Sh(me,Us),Mo=new Th(Q);window.game=Q;location.host==="127.0.0.1:48613"&&(Q.onpulse=(r,t)=>{fetch(`pulse?k=${r}&v=${t.toFixed(2)}`,{keepalive:!0}).catch(()=>{})},setInterval(()=>fetch("pulse/on").catch(()=>{}),2e4),fetch("pulse/on").then(r=>r.json()).then(r=>{Dn("warn").textContent=r.motor?"\u0422\u0430\u0447\u043F\u0430\u0434 \u043D\u0430 \u0441\u0432\u044F\u0437\u0438. \u0414\u0435\u0440\u0436\u0438 \u043D\u0430 \u043D\u0451\u043C \u043F\u0430\u043B\u0435\u0446, \u0448\u0430\u0433\u0438 \u0438 \u0442\u043E\u043F\u043E\u0442 \u0431\u0443\u0434\u0443\u0442 \u0442\u043E\u043B\u043A\u0430\u0442\u044C\u0441\u044F.":"\u041C\u043E\u0442\u043E\u0440 \u0442\u0430\u0447\u043F\u0430\u0434\u0430 \u043D\u0435 \u043E\u0442\u043E\u0437\u0432\u0430\u043B\u0441\u044F, \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u0442\u043E\u043B\u0447\u043A\u043E\u0432 \u043D\u0435 \u0431\u0443\u0434\u0435\u0442."}).catch(()=>{}));try{Object.assign(Q.opts,JSON.parse(localStorage.getItem("corner-opts")||"{}"))}catch{}Q.apply=()=>{me.fx.uGain.value=Q.opts.gain,me.lines=Q.opts.lines,me.size();try{localStorage.setItem("corner-opts",JSON.stringify(Q.opts))}catch{}};Q.apply();addEventListener("resize",()=>me.size());var Pa=new Eh(Q),e2=matchMedia("(prefers-reduced-motion: reduce)").matches,em=1,i2=async()=>{let r=U0();await Promise.all([me.load().then(()=>Q.load(r)),document.fonts.load("900 100px XC","\u0418\u0417").catch(()=>0)]),me.cap=540,me.size(),Pa.begin();let t=Q.saved(),e=Dn("play");if(e.disabled=!1,e.textContent=t?"\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C":"\u0418\u0433\u0440\u0430\u0442\u044C",Dn("again").hidden=!t,Q.update(1/60),me.draw(),me.bad)throw Object.assign(new Error(me.bad),{code:"shader"});window.booted=1,/swiftshader|llvmpipe|softpipe|software|basic render/i.test(me.gpu)&&window.why?.soft(me.gpu)},im=r=>{Us.wake(),em=null,Pa.end(),me.cap=0,document.body.className="play",scrollTo(0,0),Dn("hud").hidden=!1,me.size(),Q.start(r),cs.focus({preventScroll:!0}),Q.capture()};Dn("play").onclick=()=>im(Q.saved());Dn("again").onclick=()=>{Q.wipe(),im(null)};var bo=()=>document.pointerLockElement===cs,nm=()=>!document.hidden&&document.hasFocus();Q.capture=()=>{if(!(Q.mode!=="play"||Q.demo)){cs.focus({preventScroll:!0});try{cs.requestPointerLock()?.catch?.(()=>{})}catch{}}};Q.release=()=>{Q.keys={},bo()&&document.exitPointerLock()};document.addEventListener("pointerlockchange",()=>{if(bo()){Q.off=!1;return}if(Q.keys={},Q.mode!=="play"||Q.free||Q.demo)return;let r=performance.now()-(Q.altAt||-9999)<700;setTimeout(()=>{bo()||Q.mode!=="play"||(nm()&&!r?Mo.pause():Q.off=!0)},90)});document.addEventListener("mousemove",r=>{if(!bo()&&!Q.free||Q.mode!=="play"||Math.abs(r.movementX)>500||Math.abs(r.movementY)>500||Q.x.hug)return;let t=Q.p,e=.0021*Q.opts.sens*(Q.fix?.25:1);t.yaw-=r.movementX*e,t.pitch=Math.max(-1.5,Math.min(1.5,t.pitch-r.movementY*e))});cs.addEventListener("mousedown",r=>{if(!(Q.mode!=="play"||Q.demo)){if(!bo()&&!Q.free){Q.off=!1,Q.capture();return}r.button===0&&Q.use(),r.button===2&&Q.x.flash()}});cs.addEventListener("contextmenu",r=>r.preventDefault());addEventListener("wheel",r=>{Q.mode==="play"&&Q.hold&&Q.spin(Math.sign(r.deltaY)*.05)},{passive:!0});var sm={KeyW:"fwd",ArrowUp:"fwd",KeyS:"back",ArrowDown:"back",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",Space:"jump",ShiftLeft:"run",ShiftRight:"run",KeyC:"crouch",ControlLeft:"crouch"};addEventListener("keydown",r=>{if(document.body.classList.contains("play")){if(r.key==="Alt"||r.key==="Meta"){Q.altAt=performance.now(),r.preventDefault();return}if(!(r.altKey||r.metaKey)){if(Q.mode==="dying"){r.code==="KeyQ"&&!r.repeat&&Q.x.flash();return}if(Q.mode==="play"){if(!bo()&&!Q.free&&(Q.off=!1,Q.capture()),r.code==="Space"&&Q.fix){r.preventDefault(),r.repeat||Q.use();return}let t=sm[r.code];if(t){t==="jump"&&r.repeat||(Q.keys[t]=!0),r.preventDefault();return}if(r.code==="KeyQ"||r.code==="KeyR"){Q.hold?Q.spin(r.code==="KeyQ"?.13:-.13):r.code==="KeyQ"&&!r.repeat&&Q.x.flash();return}if(r.repeat)return;if(r.code==="KeyE")Q.use();else if(r.code==="KeyF"){if(!Q.p.hide){if(!Q.torch&&Q.bat<=0)if(Q.spare>0)Q.spare--,Q.bat=1;else{Us.play("empty"),Q.tip("\u0411\u0430\u0442\u0430\u0440\u0435\u0439\u043A\u0430 \u0441\u0435\u043B\u0430. \u0418\u0449\u0438 \u043D\u043E\u0432\u0443\u044E \u0432 \u0441\u0442\u043E\u043B\u0430\u0445 \u0438 \u0448\u043A\u0430\u0444\u0430\u0445");return}Q.torch=Q.torch?0:1,Us.play("click")}}else r.code==="KeyM"||r.code==="Tab"?(r.preventDefault(),Mo.map()):r.code==="KeyJ"?Mo.album():(r.code==="Escape"||r.code==="KeyP")&&Mo.pause()}else Q.mode==="panel"&&["KeyM","KeyJ","Tab","Escape","KeyP","KeyE"].includes(r.code)&&(r.preventDefault(),Mo.resume())}}});addEventListener("keyup",r=>{if(r.key==="Alt"||r.key==="Meta"){Q.altAt=performance.now(),r.preventDefault();return}let t=sm[r.code];t&&(Q.keys[t]=!1)});addEventListener("blur",()=>{Q.keys={},Us.hush(!0)});addEventListener("focus",()=>{Us.hush(!1),Q.off&&Q.capture()});document.addEventListener("visibilitychange",()=>Us.hush(document.hidden));var j0=0,Ah=0,Ca=0,Q0=0,Rh=.033,rm=r=>{requestAnimationFrame(rm);let t=Math.min(.05,(r-j0)/1e3||0);if(j0=r,!(!window.booted||Q.hand)){if(em){if(document.hidden||scrollY>innerHeight*.75||me.stop||(Ca+=t,Ca<1/31))return;let e=Math.min(.05,Ca);Rh=Rh*.95+Ca*.05,Ca=0,Pa.update(e),Q.update(e),me.draw(),e2&&Pa.t>1&&(me.stop=1),(Q0+=e)>3&&(Q0=0,Rh>.075&&(me.cap>300?(me.cap-=120,me.size()):Rh>.16&&Pa.t>2&&(me.stop=1)));return}if(Q.mode!=="panel"&&!(Q.mode==="play"&&!Q.free&&(Q.off||!nm()))){if(Q.update(t),Q.mode==="play"&&Mo.tick(),me.draw(),Q.x.snap!=null){let e=document.createElement("canvas");e.width=256,e.height=144,e.getContext("2d").drawImage(cs,0,0,256,144),Q.x.odd[Q.x.snap]=e.toDataURL("image/jpeg",.72),Q.x.snap=null,Q.save()}!Q.auto&&Q.mode==="play"&&(Ah=Ah*.97+t*.03,Ah>.034&&me.lines>(me.lite?240:420)&&Q.time>4&&(me.lines-=60,me.size(),Ah=.016))}}};requestAnimationFrame(rm);cs.addEventListener("webglcontextlost",r=>{r.preventDefault(),Q.release(),Us.hush(!0),window.booted=0,Of(Object.assign(new Error("webglcontextlost"),{code:"lost"}))});i2().catch(r=>{if(r.code==="shader"&&!tm){location.replace(location.pathname+"?lite");return}throw Of(r),r});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
