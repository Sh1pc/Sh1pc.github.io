var Kf=0,Yh=1,jf=2;var Zh=1,Qf=2,ln=3,Vi=0,je=1,Be=2,zn=0,Ls=1,No=2,$h=3,Jh=4,td=5,ns=100,ed=101,id=102,nd=103,sd=104,rd=200,od=201,ad=202,cd=203,Wa=204,qa=205,ld=206,hd=207,ud=208,fd=209,dd=210,pd=211,md=212,gd=213,xd=214,pc=0,mc=1,gc=2,Ds=3,xc=4,yc=5,vc=6,_c=7,Kh=0,yd=1,vd=2,Nn=0,_d=1,Md=2,bd=3,Sd=4,wd=5,Td=6,Ed=7;var jh=300,Bs=301,ks=302,Mc=303,bc=304,Uo=306,br=1e3,is=1001,Xa=1002,Je=1003,Ad=1004;var Fo=1005;var si=1006,Sc=1007;var hn=1008;var Hi=1009,Qh=1010,tu=1011,Cr=1012,wc=1013,un=1014,pi=1015,cs=1016,Tc=1017,Ec=1018,Pr=1020,eu=35902,iu=35899,nu=1021,su=1022,ai=1023,Sr=1026,Ir=1027,Ac=1028,Rc=1029,ru=1030,Cc=1031;var Pc=1033,Bo=33776,ko=33777,Oo=33778,Vo=33779,Ic=35840,Lc=35841,Dc=35842,zc=35843,Nc=36196,Uc=37492,Fc=37496,Bc=37808,kc=37809,Oc=37810,Vc=37811,Hc=37812,Gc=37813,Wc=37814,qc=37815,Xc=37816,Yc=37817,Zc=37818,$c=37819,Jc=37820,Kc=37821,jc=36492,Qc=36494,tl=36495,el=36283,il=36284,nl=36285,sl=36286;var vo=2300,Ya=2301,Ga=2302,Oh=2400,Vh=2401,Hh=2402;var Rd=3200,Cd=3201;var Pd=0,Id=1,Un="",Ci="srgb",In="srgb-linear",_o="linear",ce="srgb";var Ps=7680;var Gh=519,Ld=512,Dd=513,zd=514,ou=515,Nd=516,Ud=517,Fd=518,Bd=519,Wh=35044;var fn="300 es",ji=2e3,Mo=2001;var Ln=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let s=0,o=n.length;s<o;s++)n[s].call(this,t);t.target=null}}},ii=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var gh=Math.PI/180,Za=180/Math.PI;function Ho(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ii[r&255]+ii[r>>8&255]+ii[r>>16&255]+ii[r>>24&255]+"-"+ii[t&255]+ii[t>>8&255]+"-"+ii[t>>16&15|64]+ii[t>>24&255]+"-"+ii[e&63|128]+ii[e>>8&255]+"-"+ii[e>>16&255]+ii[e>>24&255]+ii[i&255]+ii[i>>8&255]+ii[i>>16&255]+ii[i>>24&255]).toLowerCase()}function Gt(r,t,e){return Math.max(t,Math.min(e,r))}function G0(r,t){return(r%t+t)%t}function xh(r,t,e){return(1-e)*r+e*t}function uo(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function yi(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var Rt=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Gt(this.x,t.x,e.x),this.y=Gt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Gt(this.x,t,e),this.y=Gt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Gt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Gt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*n+t.x,this.y=s*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Fe=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,o,a){let c=i[n+0],l=i[n+1],h=i[n+2],u=i[n+3],f=s[o+0],d=s[o+1],g=s[o+2],y=s[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=y;return}if(u!==y||c!==f||l!==d||h!==g){let m=1-a,p=c*f+l*d+h*g+u*y,v=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let M=Math.sqrt(_),S=Math.atan2(M,p*v);m=Math.sin(m*S)/M,a=Math.sin(a*S)/M}let x=a*v;if(c=c*m+f*x,l=l*m+d*x,h=h*m+g*x,u=u*m+y*x,m===1-a){let M=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=M,l*=M,h*=M,u*=M}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,s,o){let a=i[n],c=i[n+1],l=i[n+2],h=i[n+3],u=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return t[e]=a*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-a*d,t[e+2]=l*g+h*d+a*f-c*u,t[e+3]=h*g-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(n/2),u=a(s/2),f=c(i/2),d=c(n/2),g=c(s/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(s-l)*d,this._z=(o-n)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(n+o)/d,this._z=(s+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(s-l)/d,this._x=(n+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-n)/d,this._x=(s+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Gt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+n*l-s*c,this._y=n*h+o*c+s*a-i*l,this._z=s*h+o*l+i*c-n*a,this._w=o*h-i*a-n*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,n=this._y,s=this._z,o=this._w,a=o*t._w+i*t._x+n*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=n,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*n+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=n*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class r{constructor(t=0,e=0,i=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Cf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Cf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*n-a*i),h=2*(a*e-s*n),u=2*(s*i-o*e);return this.x=e+c*l+o*u-a*h,this.y=i+c*h+a*l-s*u,this.z=n+c*u+s*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Gt(this.x,t.x,e.x),this.y=Gt(this.y,t.y,e.y),this.z=Gt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Gt(this.x,t,e),this.y=Gt(this.y,t,e),this.z=Gt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Gt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=n*c-s*a,this.y=s*o-i*c,this.z=i*a-n*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return yh.copy(this).projectOnVector(t),this.sub(yh)}reflect(t){return this.sub(yh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Gt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yh=new D,Cf=new Fe,Ft=class r{constructor(t,e,i,n,s,o,a,c,l){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,o,a,c,l)}set(t,e,i,n,s,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=n,h[2]=a,h[3]=e,h[4]=s,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],y=n[0],m=n[3],p=n[6],v=n[1],_=n[4],x=n[7],M=n[2],S=n[5],T=n[8];return s[0]=o*y+a*v+c*M,s[3]=o*m+a*_+c*S,s[6]=o*p+a*x+c*T,s[1]=l*y+h*v+u*M,s[4]=l*m+h*_+u*S,s[7]=l*p+h*x+u*T,s[2]=f*y+d*v+g*M,s[5]=f*m+d*_+g*S,s[8]=f*p+d*x+g*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*s*h+i*a*c+n*s*l-n*o*c}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*s,d=l*s-o*c,g=e*u+i*f+n*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=u*y,t[1]=(n*l-h*i)*y,t[2]=(a*i-n*o)*y,t[3]=f*y,t[4]=(h*e-n*c)*y,t[5]=(n*s-a*e)*y,t[6]=d*y,t[7]=(i*c-l*e)*y,t[8]=(o*e-i*s)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-n*l,n*c,-n*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(vh.makeScale(t,e)),this}rotate(t){return this.premultiply(vh.makeRotation(-t)),this}translate(t,e){return this.premultiply(vh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},vh=new Ft;function au(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function bo(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function kd(){let r=bo("canvas");return r.style.display="block",r}var Pf={};function wr(r){r in Pf||(Pf[r]=!0,console.warn(r))}function Od(r,t,e){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var If=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lf=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function W0(){let r={enabled:!0,workingColorSpace:In,spaces:{},convert:function(n,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ce&&(n.r=Pn(n.r),n.g=Pn(n.g),n.b=Pn(n.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ce&&(n.r=Mr(n.r),n.g=Mr(n.g),n.b=Mr(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Un?_o:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,o){return n.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,s){return wr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(n,s)},toWorkingColorSpace:function(n,s){return wr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(n,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[In]:{primaries:t,whitePoint:i,transfer:_o,toXYZ:If,fromXYZ:Lf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ci},outputColorSpaceConfig:{drawingBufferColorSpace:Ci}},[Ci]:{primaries:t,whitePoint:i,transfer:ce,toXYZ:If,fromXYZ:Lf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ci}}}),r}var te=W0();function Pn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Mr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var or,$a=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{or===void 0&&(or=bo("canvas")),or.width=t.width,or.height=t.height;let n=or.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=or}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=bo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let o=0;o<s.length;o++)s[o]=Pn(s[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Pn(e[i]/255)*255):e[i]=Pn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},q0=0,Tr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=Ho(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?s.push(_h(n[o].image)):s.push(_h(n[o]))}else s=_h(n);i.url=s}return e||(t.images[this.uuid]=i),i}};function _h(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?$a.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var X0=0,Mh=new D,ri=class r extends Ln{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,i=is,n=is,s=si,o=hn,a=ai,c=Hi,l=r.DEFAULT_ANISOTROPY,h=Un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=Ho(),this.name="",this.source=new Tr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Mh).x}get height(){return this.source.getSize(Mh).y}get depth(){return this.source.getSize(Mh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==jh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case br:t.x=t.x-Math.floor(t.x);break;case is:t.x=t.x<0?0:1;break;case Xa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case br:t.y=t.y-Math.floor(t.y);break;case is:t.y=t.y<0?0:1;break;case Xa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ri.DEFAULT_IMAGE=null;ri.DEFAULT_MAPPING=jh;ri.DEFAULT_ANISOTROPY=1;var _e=class r{constructor(t=0,e=0,i=0,n=1){r.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],y=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,x=(d+1)/2,M=(p+1)/2,S=(h+f)/4,T=(u+y)/4,E=(g+m)/4;return _>x&&_>M?_<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(_),n=S/i,s=T/i):x>M?x<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(x),i=S/n,s=E/n):M<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(M),i=T/s,n=E/s),this.set(i,n,s,e),this}let v=Math.sqrt((m-g)*(m-g)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-y)/v,this.z=(f-h)/v,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Gt(this.x,t.x,e.x),this.y=Gt(this.y,t.y,e.y),this.z=Gt(this.z,t.z,e.z),this.w=Gt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Gt(this.x,t,e),this.y=Gt(this.y,t,e),this.z=Gt(this.z,t,e),this.w=Gt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Gt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ja=class extends Ln{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:si,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e);let n={width:t,height:e,depth:i.depth},s=new ri(n);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:si,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isArrayTexture=this.textures[n].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Tr(n)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ii=class extends Ja{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},zs=class extends ri{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Je,this.minFilter=Je,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ka=class extends ri{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Je,this.minFilter=Je,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var le=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint($i.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint($i.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=$i.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,$i):$i.fromBufferAttribute(s,o),$i.applyMatrix4(t.matrixWorld),this.expandByPoint($i);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ma.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ma.copy(i.boundingBox)),Ma.applyMatrix4(t.matrixWorld),this.union(Ma)}let n=t.children;for(let s=0,o=n.length;s<o;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,$i),$i.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(fo),ba.subVectors(this.max,fo),ar.subVectors(t.a,fo),cr.subVectors(t.b,fo),lr.subVectors(t.c,fo),Jn.subVectors(cr,ar),Kn.subVectors(lr,cr),Es.subVectors(ar,lr);let e=[0,-Jn.z,Jn.y,0,-Kn.z,Kn.y,0,-Es.z,Es.y,Jn.z,0,-Jn.x,Kn.z,0,-Kn.x,Es.z,0,-Es.x,-Jn.y,Jn.x,0,-Kn.y,Kn.x,0,-Es.y,Es.x,0];return!bh(e,ar,cr,lr,ba)||(e=[1,0,0,0,1,0,0,0,1],!bh(e,ar,cr,lr,ba))?!1:(Sa.crossVectors(Jn,Kn),e=[Sa.x,Sa.y,Sa.z],bh(e,ar,cr,lr,ba))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$i).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($i).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Tn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Tn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Tn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Tn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Tn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Tn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Tn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Tn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Tn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Tn=[new D,new D,new D,new D,new D,new D,new D,new D],$i=new D,Ma=new le,ar=new D,cr=new D,lr=new D,Jn=new D,Kn=new D,Es=new D,fo=new D,ba=new D,Sa=new D,As=new D;function bh(r,t,e,i,n){for(let s=0,o=r.length-3;s<=o;s+=3){As.fromArray(r,s);let a=n.x*Math.abs(As.x)+n.y*Math.abs(As.y)+n.z*Math.abs(As.z),c=t.dot(As),l=e.dot(As),h=i.dot(As);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Y0=new le,po=new D,Sh=new D,Qi=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Y0.setFromPoints(t).getCenter(i);let n=0;for(let s=0,o=t.length;s<o;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;po.subVectors(t,this.center);let e=po.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(po,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(po.copy(t.center).add(Sh)),this.expandByPoint(po.copy(t.center).sub(Sh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},En=new D,wh=new D,wa=new D,jn=new D,Th=new D,Ta=new D,Eh=new D,Dn=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,En)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=En.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(En.copy(this.origin).addScaledVector(this.direction,e),En.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){wh.copy(t).add(e).multiplyScalar(.5),wa.copy(e).sub(t).normalize(),jn.copy(this.origin).sub(wh);let s=t.distanceTo(e)*.5,o=-this.direction.dot(wa),a=jn.dot(this.direction),c=-jn.dot(wa),l=jn.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=s*h,u>=0)if(f>=-g)if(f<=g){let y=1/h;u*=y,f*=y,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-s,-c),s),d=f*(f+2*c)+l):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(wh).addScaledVector(wa,f),d}intersectSphere(t,e){En.subVectors(t.center,this.origin);let i=En.dot(this.direction),n=En.dot(En)-i*i,s=t.radius*t.radius;if(n>s)return null;let o=Math.sqrt(s-n),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,n=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,n=(t.min.x-f.x)*l),h>=0?(s=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||s>n||((s>i||isNaN(i))&&(i=s),(o<n||isNaN(n))&&(n=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),i>c||a>n)||((a>i||i!==i)&&(i=a),(c<n||n!==n)&&(n=c),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,En)!==null}intersectTriangle(t,e,i,n,s){Th.subVectors(e,t),Ta.subVectors(i,t),Eh.crossVectors(Th,Ta);let o=this.direction.dot(Eh),a;if(o>0){if(n)return null;a=1}else if(o<0)a=-1,o=-o;else return null;jn.subVectors(this.origin,t);let c=a*this.direction.dot(Ta.crossVectors(jn,Ta));if(c<0)return null;let l=a*this.direction.dot(Th.cross(jn));if(l<0||c+l>o)return null;let h=-a*jn.dot(Eh);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ut=class r{constructor(t,e,i,n,s,o,a,c,l,h,u,f,d,g,y,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,o,a,c,l,h,u,f,d,g,y,m)}set(t,e,i,n,s,o,a,c,l,h,u,f,d,g,y,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,n=1/hr.setFromMatrixColumn(t,0).length(),s=1/hr.setFromMatrixColumn(t,1).length(),o=1/hr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(n),l=Math.sin(n),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,y=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-y*l,e[9]=-a*c,e[2]=y-f*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,g=l*h,y=l*u;e[0]=f+y*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=y+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,g=l*h,y=l*u;e[0]=f-y*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=y-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,y=a*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+y,e[1]=c*u,e[5]=y*l+f,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,g=a*c,y=a*l;e[0]=c*h,e[4]=y-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-y*u}else if(t.order==="XZY"){let f=o*c,d=o*l,g=a*c,y=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+y,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=y*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Z0,t,$0)}lookAt(t,e,i){let n=this.elements;return Ai.subVectors(t,e),Ai.lengthSq()===0&&(Ai.z=1),Ai.normalize(),Qn.crossVectors(i,Ai),Qn.lengthSq()===0&&(Math.abs(i.z)===1?Ai.x+=1e-4:Ai.z+=1e-4,Ai.normalize(),Qn.crossVectors(i,Ai)),Qn.normalize(),Ea.crossVectors(Ai,Qn),n[0]=Qn.x,n[4]=Ea.x,n[8]=Ai.x,n[1]=Qn.y,n[5]=Ea.y,n[9]=Ai.y,n[2]=Qn.z,n[6]=Ea.z,n[10]=Ai.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],y=i[6],m=i[10],p=i[14],v=i[3],_=i[7],x=i[11],M=i[15],S=n[0],T=n[4],E=n[8],w=n[12],b=n[1],C=n[5],P=n[9],L=n[13],z=n[2],F=n[6],O=n[10],$=n[14],H=n[3],it=n[7],ht=n[11],dt=n[15];return s[0]=o*S+a*b+c*z+l*H,s[4]=o*T+a*C+c*F+l*it,s[8]=o*E+a*P+c*O+l*ht,s[12]=o*w+a*L+c*$+l*dt,s[1]=h*S+u*b+f*z+d*H,s[5]=h*T+u*C+f*F+d*it,s[9]=h*E+u*P+f*O+d*ht,s[13]=h*w+u*L+f*$+d*dt,s[2]=g*S+y*b+m*z+p*H,s[6]=g*T+y*C+m*F+p*it,s[10]=g*E+y*P+m*O+p*ht,s[14]=g*w+y*L+m*$+p*dt,s[3]=v*S+_*b+x*z+M*H,s[7]=v*T+_*C+x*F+M*it,s[11]=v*E+_*P+x*O+M*ht,s[15]=v*w+_*L+x*$+M*dt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],y=t[7],m=t[11],p=t[15];return g*(+s*c*u-n*l*u-s*a*f+i*l*f+n*a*d-i*c*d)+y*(+e*c*d-e*l*f+s*o*f-n*o*d+n*l*h-s*c*h)+m*(+e*l*u-e*a*d-s*o*u+i*o*d+s*a*h-i*l*h)+p*(-n*a*h-e*c*u+e*a*f+n*o*u-i*o*f+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],y=t[13],m=t[14],p=t[15],v=u*m*l-y*f*l+y*c*d-a*m*d-u*c*p+a*f*p,_=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,x=h*y*l-g*u*l+g*a*d-o*y*d-h*a*p+o*u*p,M=g*u*c-h*y*c-g*a*f+o*y*f+h*a*m-o*u*m,S=e*v+i*_+n*x+s*M;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/S;return t[0]=v*T,t[1]=(y*f*s-u*m*s-y*n*d+i*m*d+u*n*p-i*f*p)*T,t[2]=(a*m*s-y*c*s+y*n*l-i*m*l-a*n*p+i*c*p)*T,t[3]=(u*c*s-a*f*s-u*n*l+i*f*l+a*n*d-i*c*d)*T,t[4]=_*T,t[5]=(h*m*s-g*f*s+g*n*d-e*m*d-h*n*p+e*f*p)*T,t[6]=(g*c*s-o*m*s-g*n*l+e*m*l+o*n*p-e*c*p)*T,t[7]=(o*f*s-h*c*s+h*n*l-e*f*l-o*n*d+e*c*d)*T,t[8]=x*T,t[9]=(g*u*s-h*y*s-g*i*d+e*y*d+h*i*p-e*u*p)*T,t[10]=(o*y*s-g*a*s+g*i*l-e*y*l-o*i*p+e*a*p)*T,t[11]=(h*a*s-o*u*s-h*i*l+e*u*l+o*i*d-e*a*d)*T,t[12]=M*T,t[13]=(h*y*n-g*u*n+g*i*f-e*y*f-h*i*m+e*u*m)*T,t[14]=(g*a*n-o*y*n-g*i*c+e*y*c+o*i*m-e*a*m)*T,t[15]=(o*u*n-h*a*n+h*i*c-e*u*c-o*i*f+e*a*f)*T,this}scale(t){let e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),s=1-i,o=t.x,a=t.y,c=t.z,l=s*o,h=s*a;return this.set(l*o+i,l*a-n*c,l*c+n*a,0,l*a+n*c,h*a+i,h*c-n*o,0,l*c-n*a,h*c+n*o,s*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,o){return this.set(1,i,s,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,h=o+o,u=a+a,f=s*l,d=s*h,g=s*u,y=o*h,m=o*u,p=a*u,v=c*l,_=c*h,x=c*u,M=i.x,S=i.y,T=i.z;return n[0]=(1-(y+p))*M,n[1]=(d+x)*M,n[2]=(g-_)*M,n[3]=0,n[4]=(d-x)*S,n[5]=(1-(f+p))*S,n[6]=(m+v)*S,n[7]=0,n[8]=(g+_)*T,n[9]=(m-v)*T,n[10]=(1-(f+y))*T,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements,s=hr.set(n[0],n[1],n[2]).length(),o=hr.set(n[4],n[5],n[6]).length(),a=hr.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),t.x=n[12],t.y=n[13],t.z=n[14],Ji.copy(this);let l=1/s,h=1/o,u=1/a;return Ji.elements[0]*=l,Ji.elements[1]*=l,Ji.elements[2]*=l,Ji.elements[4]*=h,Ji.elements[5]*=h,Ji.elements[6]*=h,Ji.elements[8]*=u,Ji.elements[9]*=u,Ji.elements[10]*=u,e.setFromRotationMatrix(Ji),i.x=s,i.y=o,i.z=a,this}makePerspective(t,e,i,n,s,o,a=ji,c=!1){let l=this.elements,h=2*s/(e-t),u=2*s/(i-n),f=(e+t)/(e-t),d=(i+n)/(i-n),g,y;if(c)g=s/(o-s),y=o*s/(o-s);else if(a===ji)g=-(o+s)/(o-s),y=-2*o*s/(o-s);else if(a===Mo)g=-o/(o-s),y=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,s,o,a=ji,c=!1){let l=this.elements,h=2/(e-t),u=2/(i-n),f=-(e+t)/(e-t),d=-(i+n)/(i-n),g,y;if(c)g=1/(o-s),y=o/(o-s);else if(a===ji)g=-2/(o-s),y=-(o+s)/(o-s);else if(a===Mo)g=-1/(o-s),y=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},hr=new D,Ji=new Ut,Z0=new D(0,0,0),$0=new D(1,1,1),Qn=new D,Ea=new D,Ai=new D,Df=new Ut,zf=new Fe,oi=class r{constructor(t=0,e=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,s=n[0],o=n[4],a=n[8],c=n[1],l=n[5],h=n[9],u=n[2],f=n[6],d=n[10];switch(e){case"XYZ":this._y=Math.asin(Gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Gt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Gt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Gt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Gt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Df.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Df,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return zf.setFromEuler(this),this.setFromQuaternion(zf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};oi.DEFAULT_ORDER="XYZ";var So=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},J0=0,Nf=new D,ur=new Fe,An=new Ut,Aa=new D,mo=new D,K0=new D,j0=new Fe,Uf=new D(1,0,0),Ff=new D(0,1,0),Bf=new D(0,0,1),kf={type:"added"},Q0={type:"removed"},fr={type:"childadded",child:null},Ah={type:"childremoved",child:null},Li=class r extends Ln{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:J0++}),this.uuid=Ho(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new D,e=new oi,i=new Fe,n=new D(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Ut},normalMatrix:{value:new Ft}}),this.matrix=new Ut,this.matrixWorld=new Ut,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new So,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ur.setFromAxisAngle(t,e),this.quaternion.multiply(ur),this}rotateOnWorldAxis(t,e){return ur.setFromAxisAngle(t,e),this.quaternion.premultiply(ur),this}rotateX(t){return this.rotateOnAxis(Uf,t)}rotateY(t){return this.rotateOnAxis(Ff,t)}rotateZ(t){return this.rotateOnAxis(Bf,t)}translateOnAxis(t,e){return Nf.copy(t).applyQuaternion(this.quaternion),this.position.add(Nf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Uf,t)}translateY(t){return this.translateOnAxis(Ff,t)}translateZ(t){return this.translateOnAxis(Bf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(An.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Aa.copy(t):Aa.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),mo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?An.lookAt(mo,Aa,this.up):An.lookAt(Aa,mo,this.up),this.quaternion.setFromRotationMatrix(An),n&&(An.extractRotation(n.matrixWorld),ur.setFromRotationMatrix(An),this.quaternion.premultiply(ur.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(kf),fr.child=t,this.dispatchEvent(fr),fr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Q0),Ah.child=t,this.dispatchEvent(Ah),Ah.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),An.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),An.multiply(t.parent.matrixWorld)),t.applyMatrix4(An),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(kf),fr.child=t,this.dispatchEvent(fr),fr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mo,t,K0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mo,j0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(a=>({...a})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(t.shapes,u)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));n.material=a}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];n.animations.push(s(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=n,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}};Li.DEFAULT_UP=new D(0,1,0);Li.DEFAULT_MATRIX_AUTO_UPDATE=!0;Li.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ki=new D,Rn=new D,Rh=new D,Cn=new D,dr=new D,pr=new D,Of=new D,Ch=new D,Ph=new D,Ih=new D,Lh=new _e,Dh=new _e,zh=new _e,Ze=class r{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Ki.subVectors(t,e),n.cross(Ki);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){Ki.subVectors(n,e),Rn.subVectors(i,e),Rh.subVectors(t,e);let o=Ki.dot(Ki),a=Ki.dot(Rn),c=Ki.dot(Rh),l=Rn.dot(Rn),h=Rn.dot(Rh),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return s.set(1-d-g,g,d)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Cn)===null?!1:Cn.x>=0&&Cn.y>=0&&Cn.x+Cn.y<=1}static getInterpolation(t,e,i,n,s,o,a,c){return this.getBarycoord(t,e,i,n,Cn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Cn.x),c.addScaledVector(o,Cn.y),c.addScaledVector(a,Cn.z),c)}static getInterpolatedAttribute(t,e,i,n,s,o){return Lh.setScalar(0),Dh.setScalar(0),zh.setScalar(0),Lh.fromBufferAttribute(t,e),Dh.fromBufferAttribute(t,i),zh.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(Lh,s.x),o.addScaledVector(Dh,s.y),o.addScaledVector(zh,s.z),o}static isFrontFacing(t,e,i,n){return Ki.subVectors(i,e),Rn.subVectors(t,e),Ki.cross(Rn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ki.subVectors(this.c,this.b),Rn.subVectors(this.a,this.b),Ki.cross(Rn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return r.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,s=this.c,o,a;dr.subVectors(n,i),pr.subVectors(s,i),Ch.subVectors(t,i);let c=dr.dot(Ch),l=pr.dot(Ch);if(c<=0&&l<=0)return e.copy(i);Ph.subVectors(t,n);let h=dr.dot(Ph),u=pr.dot(Ph);if(h>=0&&u<=h)return e.copy(n);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(dr,o);Ih.subVectors(t,s);let d=dr.dot(Ih),g=pr.dot(Ih);if(g>=0&&d<=g)return e.copy(s);let y=d*l-c*g;if(y<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(pr,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Of.subVectors(s,n),a=(u-h)/(u-h+(d-g)),e.copy(n).addScaledVector(Of,a);let p=1/(m+y+f);return o=y*p,a=f*p,e.copy(i).addScaledVector(dr,o).addScaledVector(pr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Vd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ts={h:0,s:0,l:0},Ra={h:0,s:0,l:0};function Nh(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var jt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ci){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=te.workingColorSpace){return this.r=t,this.g=e,this.b=i,te.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=te.workingColorSpace){if(t=G0(t,1),e=Gt(e,0,1),i=Gt(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=Nh(o,s,t+1/3),this.g=Nh(o,s,t),this.b=Nh(o,s,t-1/3)}return te.colorSpaceToWorking(this,n),this}setStyle(t,e=Ci){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=n[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ci){let i=Vd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pn(t.r),this.g=Pn(t.g),this.b=Pn(t.b),this}copyLinearToSRGB(t){return this.r=Mr(t.r),this.g=Mr(t.g),this.b=Mr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ci){return te.workingToColorSpace(ni.copy(this),t),Math.round(Gt(ni.r*255,0,255))*65536+Math.round(Gt(ni.g*255,0,255))*256+Math.round(Gt(ni.b*255,0,255))}getHexString(t=Ci){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.workingToColorSpace(ni.copy(this),e);let i=ni.r,n=ni.g,s=ni.b,o=Math.max(i,n,s),a=Math.min(i,n,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(n-s)/u+(n<s?6:0);break;case n:c=(s-i)/u+2;break;case s:c=(i-n)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=te.workingColorSpace){return te.workingToColorSpace(ni.copy(this),e),t.r=ni.r,t.g=ni.g,t.b=ni.b,t}getStyle(t=Ci){te.workingToColorSpace(ni.copy(this),t);let e=ni.r,i=ni.g,n=ni.b;return t!==Ci?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(ts),this.setHSL(ts.h+t,ts.s+e,ts.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ts),t.getHSL(Ra);let i=xh(ts.h,Ra.h,e),n=xh(ts.s,Ra.s,e),s=xh(ts.l,Ra.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ni=new jt;jt.NAMES=Vd;var tm=0,ss=class extends Ln{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=Ho(),this.name="",this.type="Material",this.blending=Ls,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wa,this.blendDst=qa,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=Ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ps,this.stencilZFail=Ps,this.stencilZPass=Ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ls&&(i.blending=this.blending),this.side!==Vi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Wa&&(i.blendSrc=this.blendSrc),this.blendDst!==qa&&(i.blendDst=this.blendDst),this.blendEquation!==ns&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ds&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ps&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ps&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ps&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(e){let s=n(t.textures),o=n(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},wo=class extends ss{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=Kh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ve=new D,Ca=new Rt,em=0,Ct=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:em++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Wh,this.updateRanges=[],this.gpuType=pi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ca.fromBufferAttribute(this,e),Ca.applyMatrix3(t),this.setXY(e,Ca.x,Ca.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=uo(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=yi(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=uo(e,this.array)),e}setX(t,e){return this.normalized&&(e=yi(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=uo(e,this.array)),e}setY(t,e){return this.normalized&&(e=yi(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=uo(e,this.array)),e}setZ(t,e){return this.normalized&&(e=yi(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=uo(e,this.array)),e}setW(t,e){return this.normalized&&(e=yi(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=yi(e,this.array),i=yi(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=yi(e,this.array),i=yi(i,this.array),n=yi(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=yi(e,this.array),i=yi(i,this.array),n=yi(n,this.array),s=yi(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Wh&&(t.usage=this.usage),t}};var To=class extends Ct{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Eo=class extends Ct{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Pi=class extends Ct{constructor(t,e,i){super(new Float32Array(t),e,i)}},im=0,Oi=new Ut,Uh=new Li,mr=new D,Ri=new le,go=new le,Xe=new D,Ie=class r extends Ln{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=Ho(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(au(t)?Eo:To)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Ft().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Oi.makeRotationFromQuaternion(t),this.applyMatrix4(Oi),this}rotateX(t){return Oi.makeRotationX(t),this.applyMatrix4(Oi),this}rotateY(t){return Oi.makeRotationY(t),this.applyMatrix4(Oi),this}rotateZ(t){return Oi.makeRotationZ(t),this.applyMatrix4(Oi),this}translate(t,e,i){return Oi.makeTranslation(t,e,i),this.applyMatrix4(Oi),this}scale(t,e,i){return Oi.makeScale(t,e,i),this.applyMatrix4(Oi),this}lookAt(t){return Uh.lookAt(t),Uh.updateMatrix(),this.applyMatrix4(Uh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mr).negate(),this.translate(mr.x,mr.y,mr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,s=t.length;n<s;n++){let o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Pi(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new le);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let s=e[i];Ri.setFromBufferAttribute(s),this.morphTargetsRelative?(Xe.addVectors(this.boundingBox.min,Ri.min),this.boundingBox.expandByPoint(Xe),Xe.addVectors(this.boundingBox.max,Ri.max),this.boundingBox.expandByPoint(Xe)):(this.boundingBox.expandByPoint(Ri.min),this.boundingBox.expandByPoint(Ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let i=this.boundingSphere.center;if(Ri.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];go.setFromBufferAttribute(a),this.morphTargetsRelative?(Xe.addVectors(Ri.min,go.min),Ri.expandByPoint(Xe),Xe.addVectors(Ri.max,go.max),Ri.expandByPoint(Xe)):(Ri.expandByPoint(go.min),Ri.expandByPoint(go.max))}Ri.getCenter(i);let n=0;for(let s=0,o=t.count;s<o;s++)Xe.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(Xe));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Xe.fromBufferAttribute(a,l),c&&(mr.fromBufferAttribute(t,l),Xe.add(mr)),n=Math.max(n,i.distanceToSquared(Xe))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ct(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<i.count;E++)a[E]=new D,c[E]=new D;let l=new D,h=new D,u=new D,f=new Rt,d=new Rt,g=new Rt,y=new D,m=new D;function p(E,w,b){l.fromBufferAttribute(i,E),h.fromBufferAttribute(i,w),u.fromBufferAttribute(i,b),f.fromBufferAttribute(s,E),d.fromBufferAttribute(s,w),g.fromBufferAttribute(s,b),h.sub(l),u.sub(l),d.sub(f),g.sub(f);let C=1/(d.x*g.y-g.x*d.y);isFinite(C)&&(y.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(C),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(C),a[E].add(y),a[w].add(y),a[b].add(y),c[E].add(m),c[w].add(m),c[b].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let E=0,w=v.length;E<w;++E){let b=v[E],C=b.start,P=b.count;for(let L=C,z=C+P;L<z;L+=3)p(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let _=new D,x=new D,M=new D,S=new D;function T(E){M.fromBufferAttribute(n,E),S.copy(M);let w=a[E];_.copy(w),_.sub(M.multiplyScalar(M.dot(w))).normalize(),x.crossVectors(S,w);let C=x.dot(c[E])<0?-1:1;o.setXYZW(E,_.x,_.y,_.z,C)}for(let E=0,w=v.length;E<w;++E){let b=v[E],C=b.start,P=b.count;for(let L=C,z=C+P;L<z;L+=3)T(t.getX(L+0)),T(t.getX(L+1)),T(t.getX(L+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ct(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let n=new D,s=new D,o=new D,a=new D,c=new D,l=new D,h=new D,u=new D;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),y=t.getX(f+1),m=t.getX(f+2);n.fromBufferAttribute(e,g),s.fromBufferAttribute(e,y),o.fromBufferAttribute(e,m),h.subVectors(o,s),u.subVectors(n,s),h.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,y),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(y,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)n.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,s),u.subVectors(n,s),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Xe.fromBufferAttribute(t,e),Xe.normalize(),t.setXYZ(e,Xe.x,Xe.y,Xe.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let y=0,m=c.length;y<m;y++){a.isInterleavedBufferAttribute?d=c[y]*a.data.stride+a.offset:d=c[y]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new Ct(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,i=this.index.array,n=this.attributes;for(let a in n){let c=n[a],l=t(c,i);e.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let n={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(n[c]=h,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let l in n){let h=n[l];this.setAttribute(l,h.clone(e))}let s=t.morphAttributes;for(let l in s){let h=[],u=s[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vf=new Ut,Rs=new Dn,Pa=new Qi,Hf=new D,Ia=new D,La=new D,Da=new D,Fh=new D,za=new D,Gf=new D,Na=new D,ge=class extends Li{constructor(t=new Ie,e=new wo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){let a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let a=this.morphTargetInfluences;if(s&&a){za.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=a[c],u=s[c];h!==0&&(Fh.fromBufferAttribute(u,t),o?za.addScaledVector(Fh,h):za.addScaledVector(Fh.sub(e),h))}e.add(za)}return e}raycast(t,e){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Pa.copy(i.boundingSphere),Pa.applyMatrix4(s),Rs.copy(t.ray).recast(t.near),!(Pa.containsPoint(Rs.origin)===!1&&(Rs.intersectSphere(Pa,Hf)===null||Rs.origin.distanceToSquared(Hf)>(t.far-t.near)**2))&&(Vf.copy(s).invert(),Rs.copy(t.ray).applyMatrix4(Vf),!(i.boundingBox!==null&&Rs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Rs)))}_computeIntersections(t,e,i){let n,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),_=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let x=v,M=_;x<M;x+=3){let S=a.getX(x),T=a.getX(x+1),E=a.getX(x+2);n=Ua(this,p,t,i,l,h,u,S,T,E),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let g=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){let v=a.getX(m),_=a.getX(m+1),x=a.getX(m+2);n=Ua(this,o,t,i,l,h,u,v,_,x),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),_=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let x=v,M=_;x<M;x+=3){let S=x,T=x+1,E=x+2;n=Ua(this,p,t,i,l,h,u,S,T,E),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let g=Math.max(0,d.start),y=Math.min(c.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){let v=m,_=m+1,x=m+2;n=Ua(this,o,t,i,l,h,u,v,_,x),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function nm(r,t,e,i,n,s,o,a){let c;if(t.side===je?c=i.intersectTriangle(o,s,n,!0,a):c=i.intersectTriangle(n,s,o,t.side===Vi,a),c===null)return null;Na.copy(a),Na.applyMatrix4(r.matrixWorld);let l=e.ray.origin.distanceTo(Na);return l<e.near||l>e.far?null:{distance:l,point:Na.clone(),object:r}}function Ua(r,t,e,i,n,s,o,a,c,l){r.getVertexPosition(a,Ia),r.getVertexPosition(c,La),r.getVertexPosition(l,Da);let h=nm(r,t,e,i,Ia,La,Da,Gf);if(h){let u=new D;Ze.getBarycoord(Gf,Ia,La,Da,u),n&&(h.uv=Ze.getInterpolatedAttribute(n,a,c,l,u,new Rt)),s&&(h.uv1=Ze.getInterpolatedAttribute(s,a,c,l,u,new Rt)),o&&(h.normal=Ze.getInterpolatedAttribute(o,a,c,l,u,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new D,materialIndex:0};Ze.getNormal(Ia,La,Da,f.normal),h.face=f,h.barycoord=u}return h}var Er=class r extends Ie{constructor(t=1,e=1,i=1,n=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:o};let a=this;n=Math.floor(n),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,i,e,t,o,s,0),g("z","y","x",1,-1,i,e,-t,o,s,1),g("x","z","y",1,1,t,i,e,n,o,2),g("x","z","y",1,-1,t,i,-e,n,o,3),g("x","y","z",1,-1,t,e,i,n,s,4),g("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(c),this.setAttribute("position",new Pi(l,3)),this.setAttribute("normal",new Pi(h,3)),this.setAttribute("uv",new Pi(u,2));function g(y,m,p,v,_,x,M,S,T,E,w){let b=x/T,C=M/E,P=x/2,L=M/2,z=S/2,F=T+1,O=E+1,$=0,H=0,it=new D;for(let ht=0;ht<O;ht++){let dt=ht*C-L;for(let Ot=0;Ot<F;Ot++){let ee=Ot*b-P;it[y]=ee*v,it[m]=dt*_,it[p]=z,l.push(it.x,it.y,it.z),it[y]=0,it[m]=0,it[p]=S>0?1:-1,h.push(it.x,it.y,it.z),u.push(Ot/T),u.push(1-ht/E),$+=1}}for(let ht=0;ht<E;ht++)for(let dt=0;dt<T;dt++){let Ot=f+dt+F*ht,ee=f+dt+F*(ht+1),pe=f+(dt+1)+F*(ht+1),Zt=f+(dt+1)+F*ht;c.push(Ot,ee,Zt),c.push(ee,pe,Zt),H+=6}a.addGroup(d,H,w),d+=H,f+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Os(r){let t={};for(let e in r){t[e]={};for(let i in r[e]){let n=r[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function ci(r){let t={};for(let e=0;e<r.length;e++){let i=Os(r[e]);for(let n in i)t[n]=i[n]}return t}function sm(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function cu(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}var Hd={clone:Os,merge:ci},rm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,om=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$e=class extends ss{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rm,this.fragmentShader=om,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Os(t.uniforms),this.uniformsGroups=sm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Ns=class extends Li{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ut,this.projectionMatrix=new Ut,this.projectionMatrixInverse=new Ut,this.coordinateSystem=ji,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},es=new D,Wf=new Rt,qf=new Rt,Ye=class extends Ns{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Za*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(gh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Za*2*Math.atan(Math.tan(gh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(es.x,es.y).multiplyScalar(-t/es.z),es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(es.x,es.y).multiplyScalar(-t/es.z)}getViewSize(t,e){return this.getViewBounds(t,Wf,qf),e.subVectors(qf,Wf)}setViewOffset(t,e,i,n,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(gh*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*n/c,e-=o.offsetY*i/l,n*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},gr=-90,xr=1,ja=class extends Li{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Ye(gr,xr,t,e);n.layers=this.layers,this.add(n);let s=new Ye(gr,xr,t,e);s.layers=this.layers,this.add(s);let o=new Ye(gr,xr,t,e);o.layers=this.layers,this.add(o);let a=new Ye(gr,xr,t,e);a.layers=this.layers,this.add(a);let c=new Ye(gr,xr,t,e);c.layers=this.layers,this.add(c);let l=new Ye(gr,xr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,s,o,a,c]=e;for(let l of e)this.remove(l);if(t===ji)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Mo)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,s),t.setRenderTarget(i,1,n),t.render(e,o),t.setRenderTarget(i,2,n),t.render(e,a),t.setRenderTarget(i,3,n),t.render(e,c),t.setRenderTarget(i,4,n),t.render(e,l),i.texture.generateMipmaps=y,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Ao=class extends ri{constructor(t=[],e=Bs,i,n,s,o,a,c,l,h){super(t,e,i,n,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Qa=class extends Ii{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Ao(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Er(5,5,5),s=new $e({name:"CubemapFromEquirect",uniforms:Os(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:je,blending:zn});s.uniforms.tEquirect.value=e;let o=new ge(n,s),a=e.minFilter;return e.minFilter===hn&&(e.minFilter=si),new ja(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(s)}},Is=class extends Li{constructor(){super(),this.isGroup=!0,this.type="Group"}},am={type:"move"},Ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Is,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Is,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Is,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,i),p=this._getHandJoint(l,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(am)))}return a!==null&&(a.visible=n!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Is;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var Rr=class extends Li{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oi,this.environmentIntensity=1,this.environmentRotation=new oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var rs=class extends ri{constructor(t=null,e=1,i=1,n,s,o,a,c,l=Je,h=Je,u,f){super(null,o,a,c,l,h,n,s,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ro=class extends Ct{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},yr=new Ut,Xf=new Ut,Fa=[],Yf=new le,cm=new Ut,xo=new ge,yo=new Qi,Co=class extends ge{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ro(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,cm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new le),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,yr),Yf.copy(t.boundingBox).applyMatrix4(yr),this.boundingBox.union(Yf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,yr),yo.copy(t.boundingSphere).applyMatrix4(yr),this.boundingSphere.union(yo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let a=0;a<i.length;a++)i[a]=n[o+a]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(xo.geometry=this.geometry,xo.material=this.material,xo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yo.copy(this.boundingSphere),yo.applyMatrix4(i),t.ray.intersectsSphere(yo)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,yr),Xf.multiplyMatrices(i,yr),xo.matrixWorld=Xf,xo.raycast(t,Fa);for(let o=0,a=Fa.length;o<a;o++){let c=Fa[o];c.instanceId=s,c.object=this,e.push(c)}Fa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ro(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new rs(new Float32Array(n*this.count),n,this.count,Ac,pi));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=n*t;s[c]=a,s.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Bh=new D,lm=new D,hm=new Ft,vi=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Bh.subVectors(i,e).cross(lm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Bh),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||hm.getNormalMatrix(t),n=this.coplanarPoint(Bh).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Cs=new Qi,um=new Rt(.5,.5),Ba=new D,Po=class{constructor(t=new vi,e=new vi,i=new vi,n=new vi,s=new vi,o=new vi){this.planes=[t,e,i,n,s,o]}set(t,e,i,n,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ji,i=!1){let n=this.planes,s=t.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],u=s[5],f=s[6],d=s[7],g=s[8],y=s[9],m=s[10],p=s[11],v=s[12],_=s[13],x=s[14],M=s[15];if(n[0].setComponents(l-o,d-h,p-g,M-v).normalize(),n[1].setComponents(l+o,d+h,p+g,M+v).normalize(),n[2].setComponents(l+a,d+u,p+y,M+_).normalize(),n[3].setComponents(l-a,d-u,p-y,M-_).normalize(),i)n[4].setComponents(c,f,m,x).normalize(),n[5].setComponents(l-c,d-f,p-m,M-x).normalize();else if(n[4].setComponents(l-c,d-f,p-m,M-x).normalize(),e===ji)n[5].setComponents(l+c,d+f,p+m,M+x).normalize();else if(e===Mo)n[5].setComponents(c,f,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Cs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Cs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Cs)}intersectsSprite(t){Cs.center.set(0,0,0);let e=um.distanceTo(t.center);return Cs.radius=.7071067811865476+e,Cs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Cs)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Ba.x=n.normal.x>0?t.max.x:t.min.x,Ba.y=n.normal.y>0?t.max.y:t.min.y,Ba.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Ba)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var tc=class extends ss{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Zf=new Ut,qh=new Dn,ka=new Qi,Oa=new D,Io=class extends Li{constructor(t=new Ie,e=new tc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,n=this.matrixWorld,s=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ka.copy(i.boundingSphere),ka.applyMatrix4(n),ka.radius+=s,t.ray.intersectsSphere(ka)===!1)return;Zf.copy(n).invert(),qh.copy(t.ray).applyMatrix4(Zf);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,y=d;g<y;g++){let m=l.getX(g);Oa.fromBufferAttribute(u,m),$f(Oa,m,c,n,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,y=d;g<y;g++)Oa.fromBufferAttribute(u,g),$f(Oa,g,c,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){let a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function $f(r,t,e,i,n,s,o){let a=qh.distanceSqToPoint(r);if(a<e){let c=new D;qh.closestPointToPoint(r,c),c.applyMatrix4(i);let l=n.ray.origin.distanceTo(c);if(l<n.near||l>n.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Us=class extends ri{constructor(t,e,i=un,n,s,o,a=Je,c=Je,l,h=Sr,u=1){if(h!==Sr&&h!==Ir)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,n,s,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Tr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Lo=class extends ri{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Do=class r extends Ie{constructor(t=[new Rt(0,-.5),new Rt(.5,0),new Rt(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=Gt(n,0,Math.PI*2);let s=[],o=[],a=[],c=[],l=[],h=1/e,u=new D,f=new Rt,d=new D,g=new D,y=new D,m=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,d.x=p*1,d.y=-m,d.z=p*0,y.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(y.x,y.y,y.z);break;default:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),c.push(d.x,d.y,d.z),y.copy(g)}for(let v=0;v<=e;v++){let _=i+v*h*n,x=Math.sin(_),M=Math.cos(_);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*x,u.y=t[S].y,u.z=t[S].x*M,o.push(u.x,u.y,u.z),f.x=v/e,f.y=S/(t.length-1),a.push(f.x,f.y);let T=c[3*S+0]*x,E=c[3*S+1],w=c[3*S+0]*M;l.push(T,E,w)}}for(let v=0;v<e;v++)for(let _=0;_<t.length-1;_++){let x=_+v*t.length,M=x,S=x+t.length,T=x+t.length+1,E=x+1;s.push(M,S,E),s.push(T,E,S)}this.setIndex(s),this.setAttribute("position",new Pi(o,3)),this.setAttribute("uv",new Pi(a,2)),this.setAttribute("normal",new Pi(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.points,t.segments,t.phiStart,t.phiLength)}};var cn=class r extends Ie{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let s=t/2,o=e/2,a=Math.floor(i),c=Math.floor(n),l=a+1,h=c+1,u=t/a,f=e/c,d=[],g=[],y=[],m=[];for(let p=0;p<h;p++){let v=p*f-o;for(let _=0;_<l;_++){let x=_*u-s;g.push(x,-v,0),y.push(0,0,1),m.push(_/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){let _=v+l*p,x=v+l*(p+1),M=v+1+l*(p+1),S=v+1+l*p;d.push(_,x,S),d.push(x,M,S)}this.setIndex(d),this.setAttribute("position",new Pi(g,3)),this.setAttribute("normal",new Pi(y,3)),this.setAttribute("uv",new Pi(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}};var ec=class extends ss{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ic=class extends ss{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Va(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function fm(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var Fs=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],s=e[i-1];i:{t:{let o;e:{n:if(!(t<n)){for(let a=i+2;;){if(n===void 0){if(t<s)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=n,n=e[++i],t<n)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(n=s,s=e[--i-1],t>=s)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(n=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=t*n;for(let o=0;o!==n;++o)e[o]=i[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},nc=class extends Fs{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oh,endingEnd:Oh}}intervalChanged_(t,e,i){let n=this.parameterPositions,s=t-2,o=t+1,a=n[s],c=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case Vh:s=t,a=2*e-i;break;case Hh:s=n.length-2,a=e+n[s]-n[s+1];break;default:s=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Vh:o=t,c=2*i-e;break;case Hh:o=1,c=i+n[1]-n[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-e)/(n-e),y=g*g,m=y*g,p=-f*m+2*f*y-f*g,v=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*g+1,_=(-1-d)*m+(1.5+d)*y+.5*g,x=d*m-d*y;for(let M=0;M!==a;++M)s[M]=p*o[h+M]+v*o[l+M]+_*o[c+M]+x*o[u+M];return s}},sc=class extends Fs{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(n-e),u=1-h;for(let f=0;f!==a;++f)s[f]=o[l+f]*u+o[c+f]*h;return s}},rc=class extends Fs{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Di=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Va(e,this.TimeBufferType),this.values=Va(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Va(t.times,Array),values:Va(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new rc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new sc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new nc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case vo:e=this.InterpolantFactoryMethodDiscrete;break;case Ya:e=this.InterpolantFactoryMethodLinear;break;case Ga:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vo;case this.InterpolantFactoryMethodLinear:return Ya;case this.InterpolantFactoryMethodSmooth:return Ga}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){let i=this.times,n=i.length,s=0,o=n-1;for(;s!==n&&i[s]<t;)++s;for(;o!==-1&&i[o]>e;)--o;if(++o,s!==0||o!==n){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(n!==void 0&&fm(n))for(let a=0,c=n.length;a!==c;++a){let l=n[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Ga,s=t.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(n)c=!0;else{let u=a*i,f=u-i,d=u+i;for(let g=0;g!==i;++g){let y=e[u+g];if(y!==e[f+g]||y!==e[d+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(s>0){t[o]=t[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};Di.prototype.ValueTypeName="";Di.prototype.TimeBufferType=Float32Array;Di.prototype.ValueBufferType=Float32Array;Di.prototype.DefaultInterpolation=Ya;var os=class extends Di{constructor(t,e,i){super(t,e,i)}};os.prototype.ValueTypeName="bool";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=vo;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var oc=class extends Di{constructor(t,e,i,n){super(t,e,i,n)}};oc.prototype.ValueTypeName="color";var ac=class extends Di{constructor(t,e,i,n){super(t,e,i,n)}};ac.prototype.ValueTypeName="number";var cc=class extends Fs{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(n-e),l=t*a;for(let h=l+a;l!==h;l+=4)Fe.slerpFlat(s,0,o,l-a,o,l,c);return s}},zo=class extends Di{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new cc(this.times,this.values,this.getValueSize(),t)}};zo.prototype.ValueTypeName="quaternion";zo.prototype.InterpolantFactoryMethodSmooth=void 0;var as=class extends Di{constructor(t,e,i){super(t,e,i)}};as.prototype.ValueTypeName="string";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=vo;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var lc=class extends Di{constructor(t,e,i,n){super(t,e,i,n)}};lc.prototype.ValueTypeName="vector";var hc=class{constructor(t,e,i){let n=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&n.onStart!==void 0&&n.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,a),o===a&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Gd=new hc,uc=class{constructor(t){this.manager=t!==void 0?t:Gd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,s){i.load(t,n,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};uc.DEFAULT_MATERIAL_NAME="__DEFAULT";var fc=class extends Ns{constructor(t=-1,e=1,i=1,n=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-t,o=i+t,a=n+e,c=n-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var dc=class extends Ye{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var lu="\\[\\]\\.:\\/",dm=new RegExp("["+lu+"]","g"),hu="[^"+lu+"]",pm="[^"+lu.replace("\\.","")+"]",mm=/((?:WC+[\/:])*)/.source.replace("WC",hu),gm=/(WCOD+)?/.source.replace("WCOD",pm),xm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hu),ym=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hu),vm=new RegExp("^"+mm+gm+xm+ym+"$"),_m=["material","materials","bones","map"],Xh=class{constructor(t,e,i){let n=i||we.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},we=class r{constructor(t,e,i){this.path=e,this.parsedPath=i||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,i):new r(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(dm,"")}static parseTrackName(t){let e=vm.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);_m.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[n];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+n+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};we.Composite=Xh;we.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};we.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};we.prototype.GetterByBindingType=[we.prototype._getValue_direct,we.prototype._getValue_array,we.prototype._getValue_arrayElement,we.prototype._getValue_toArray];we.prototype.SetterByBindingTypeAndVersioning=[[we.prototype._setValue_direct,we.prototype._setValue_direct_setNeedsUpdate,we.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[we.prototype._setValue_array,we.prototype._setValue_array_setNeedsUpdate,we.prototype._setValue_array_setMatrixWorldNeedsUpdate],[we.prototype._setValue_arrayElement,we.prototype._setValue_arrayElement_setNeedsUpdate,we.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[we.prototype._setValue_fromArray,we.prototype._setValue_fromArray_setNeedsUpdate,we.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var L_=new Float32Array(1);var Jf=new D,Ha=new D,vr=new D,_r=new D,kh=new D,Mm=new D,bm=new D,Ke=class{constructor(t=new D,e=new D){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Jf.subVectors(t,this.start),Ha.subVectors(this.end,this.start);let i=Ha.dot(Ha),s=Ha.dot(Jf)/i;return e&&(s=Gt(s,0,1)),s}closestPointToPoint(t,e,i){let n=this.closestPointToPointParameter(t,e);return this.delta(i).multiplyScalar(n).add(this.start)}distanceSqToLine3(t,e=Mm,i=bm){let n=10000000000000001e-32,s,o,a=this.start,c=t.start,l=this.end,h=t.end;vr.subVectors(l,a),_r.subVectors(h,c),kh.subVectors(a,c);let u=vr.dot(vr),f=_r.dot(_r),d=_r.dot(kh);if(u<=n&&f<=n)return e.copy(a),i.copy(c),e.sub(i),e.dot(e);if(u<=n)s=0,o=d/f,o=Gt(o,0,1);else{let g=vr.dot(kh);if(f<=n)o=0,s=Gt(-g/u,0,1);else{let y=vr.dot(_r),m=u*f-y*y;m!==0?s=Gt((y*d-g*f)/m,0,1):s=0,o=(y*s+d)/f,o<0?(o=0,s=Gt(-g/u,0,1)):o>1&&(o=1,s=Gt((y-g)/u,0,1))}}return e.copy(a).add(vr.multiplyScalar(s)),i.copy(c).add(_r.multiplyScalar(o)),e.sub(i),e.dot(e)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function uu(r,t,e,i){let n=Sm(i);switch(e){case nu:return r*t;case Ac:return r*t/n.components*n.byteLength;case Rc:return r*t/n.components*n.byteLength;case ru:return r*t*2/n.components*n.byteLength;case Cc:return r*t*2/n.components*n.byteLength;case su:return r*t*3/n.components*n.byteLength;case ai:return r*t*4/n.components*n.byteLength;case Pc:return r*t*4/n.components*n.byteLength;case Bo:case ko:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Oo:case Vo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Lc:case zc:return Math.max(r,16)*Math.max(t,8)/4;case Ic:case Dc:return Math.max(r,8)*Math.max(t,8)/2;case Nc:case Uc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Fc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Bc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case kc:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Oc:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Vc:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Hc:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Gc:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Wc:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case qc:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Xc:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Yc:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Zc:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case $c:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Jc:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Kc:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case jc:case Qc:case tl:return Math.ceil(r/4)*Math.ceil(t/4)*16;case el:case il:return Math.ceil(r/4)*Math.ceil(t/4)*8;case nl:case sl:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Sm(r){switch(r){case Hi:case Qh:return{byteLength:1,components:1};case Cr:case tu:case cs:return{byteLength:2,components:1};case Tc:case Ec:return{byteLength:2,components:4};case un:case wc:case pi:return{byteLength:4,components:1};case eu:case iu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function dp(){let r=null,t=!1,e=null,i=null;function n(s,o){e(s,o),i=r.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=r.requestAnimationFrame(n),t=!0)},stop:function(){r.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function wm(r){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=r.createBuffer();r.bindBuffer(c,f),r.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=r.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=r.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=r.SHORT;else if(l instanceof Uint32Array)d=r.UNSIGNED_INT;else if(l instanceof Int32Array)d=r.INT;else if(l instanceof Int8Array)d=r.BYTE;else if(l instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(r.bindBuffer(l,a),u.length===0)r.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],y=u[d];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++f,u[f]=y)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let y=u[d];r.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(r.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:n,remove:s,update:o}}var Tm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Em=`#ifdef USE_ALPHAHASH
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
#endif`,Am=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Im=`#ifdef USE_AOMAP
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
#endif`,Lm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dm=`#ifdef USE_BATCHING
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
#endif`,zm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Um=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bm=`#ifdef USE_IRIDESCENCE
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
#endif`,km=`#ifdef USE_BUMPMAP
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
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,qm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ym=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Zm=`#define PI 3.141592653589793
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
} // validated`,$m=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Jm=`vec3 transformedNormal = objectNormal;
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
#endif`,Km=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,eg="gl_FragColor = linearToOutputTexel( gl_FragColor );",ig=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ng=`#ifdef USE_ENVMAP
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
#endif`,sg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,rg=`#ifdef USE_ENVMAP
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
#endif`,og=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ag=`#ifdef USE_ENVMAP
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
#endif`,cg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ug=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fg=`#ifdef USE_GRADIENTMAP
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
}`,dg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gg=`uniform bool receiveShadow;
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
#endif`,xg=`#ifdef USE_ENVMAP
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
#endif`,yg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_g=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bg=`PhysicalMaterial material;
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
#endif`,Sg=`struct PhysicalMaterial {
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
}`,wg=`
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
#endif`,Tg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Eg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ag=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ig=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zg=`#if defined( USE_POINTS_UV )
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
#endif`,Ng=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ug=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,kg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Og=`#ifdef USE_MORPHTARGETS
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
#endif`,Vg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Yg=`#ifdef USE_NORMALMAP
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
#endif`,Zg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$g=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,t1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,e1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,i1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,n1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,s1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,r1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,o1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,l1=`float getShadowMask() {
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
}`,h1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,u1=`#ifdef USE_SKINNING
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
#endif`,f1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,d1=`#ifdef USE_SKINNING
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
#endif`,p1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,m1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,g1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,x1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,y1=`#ifdef USE_TRANSMISSION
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
#endif`,v1=`#ifdef USE_TRANSMISSION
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
#endif`,_1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,w1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,T1=`uniform sampler2D t2D;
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
}`,E1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,R1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P1=`#include <common>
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
}`,I1=`#if DEPTH_PACKING == 3200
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
}`,L1=`#define DISTANCE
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
}`,D1=`#define DISTANCE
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
}`,z1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,N1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U1=`uniform float scale;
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
}`,F1=`uniform vec3 diffuse;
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
}`,B1=`#include <common>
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
}`,k1=`uniform vec3 diffuse;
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
}`,O1=`#define LAMBERT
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
}`,V1=`#define LAMBERT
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
}`,H1=`#define MATCAP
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
}`,G1=`#define MATCAP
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
}`,W1=`#define NORMAL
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
}`,q1=`#define NORMAL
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
}`,X1=`#define PHONG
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
}`,Y1=`#define PHONG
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
}`,Z1=`#define STANDARD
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
}`,$1=`#define STANDARD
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
}`,J1=`#define TOON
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
}`,K1=`#define TOON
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
}`,j1=`uniform float size;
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
}`,Q1=`uniform vec3 diffuse;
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
}`,tx=`#include <common>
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
}`,ex=`uniform vec3 color;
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
}`,ix=`uniform float rotation;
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
}`,nx=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:Tm,alphahash_pars_fragment:Em,alphamap_fragment:Am,alphamap_pars_fragment:Rm,alphatest_fragment:Cm,alphatest_pars_fragment:Pm,aomap_fragment:Im,aomap_pars_fragment:Lm,batching_pars_vertex:Dm,batching_vertex:zm,begin_vertex:Nm,beginnormal_vertex:Um,bsdfs:Fm,iridescence_fragment:Bm,bumpmap_pars_fragment:km,clipping_planes_fragment:Om,clipping_planes_pars_fragment:Vm,clipping_planes_pars_vertex:Hm,clipping_planes_vertex:Gm,color_fragment:Wm,color_pars_fragment:qm,color_pars_vertex:Xm,color_vertex:Ym,common:Zm,cube_uv_reflection_fragment:$m,defaultnormal_vertex:Jm,displacementmap_pars_vertex:Km,displacementmap_vertex:jm,emissivemap_fragment:Qm,emissivemap_pars_fragment:tg,colorspace_fragment:eg,colorspace_pars_fragment:ig,envmap_fragment:ng,envmap_common_pars_fragment:sg,envmap_pars_fragment:rg,envmap_pars_vertex:og,envmap_physical_pars_fragment:xg,envmap_vertex:ag,fog_vertex:cg,fog_pars_vertex:lg,fog_fragment:hg,fog_pars_fragment:ug,gradientmap_pars_fragment:fg,lightmap_pars_fragment:dg,lights_lambert_fragment:pg,lights_lambert_pars_fragment:mg,lights_pars_begin:gg,lights_toon_fragment:yg,lights_toon_pars_fragment:vg,lights_phong_fragment:_g,lights_phong_pars_fragment:Mg,lights_physical_fragment:bg,lights_physical_pars_fragment:Sg,lights_fragment_begin:wg,lights_fragment_maps:Tg,lights_fragment_end:Eg,logdepthbuf_fragment:Ag,logdepthbuf_pars_fragment:Rg,logdepthbuf_pars_vertex:Cg,logdepthbuf_vertex:Pg,map_fragment:Ig,map_pars_fragment:Lg,map_particle_fragment:Dg,map_particle_pars_fragment:zg,metalnessmap_fragment:Ng,metalnessmap_pars_fragment:Ug,morphinstance_vertex:Fg,morphcolor_vertex:Bg,morphnormal_vertex:kg,morphtarget_pars_vertex:Og,morphtarget_vertex:Vg,normal_fragment_begin:Hg,normal_fragment_maps:Gg,normal_pars_fragment:Wg,normal_pars_vertex:qg,normal_vertex:Xg,normalmap_pars_fragment:Yg,clearcoat_normal_fragment_begin:Zg,clearcoat_normal_fragment_maps:$g,clearcoat_pars_fragment:Jg,iridescence_pars_fragment:Kg,opaque_fragment:jg,packing:Qg,premultiplied_alpha_fragment:t1,project_vertex:e1,dithering_fragment:i1,dithering_pars_fragment:n1,roughnessmap_fragment:s1,roughnessmap_pars_fragment:r1,shadowmap_pars_fragment:o1,shadowmap_pars_vertex:a1,shadowmap_vertex:c1,shadowmask_pars_fragment:l1,skinbase_vertex:h1,skinning_pars_vertex:u1,skinning_vertex:f1,skinnormal_vertex:d1,specularmap_fragment:p1,specularmap_pars_fragment:m1,tonemapping_fragment:g1,tonemapping_pars_fragment:x1,transmission_fragment:y1,transmission_pars_fragment:v1,uv_pars_fragment:_1,uv_pars_vertex:M1,uv_vertex:b1,worldpos_vertex:S1,background_vert:w1,background_frag:T1,backgroundCube_vert:E1,backgroundCube_frag:A1,cube_vert:R1,cube_frag:C1,depth_vert:P1,depth_frag:I1,distanceRGBA_vert:L1,distanceRGBA_frag:D1,equirect_vert:z1,equirect_frag:N1,linedashed_vert:U1,linedashed_frag:F1,meshbasic_vert:B1,meshbasic_frag:k1,meshlambert_vert:O1,meshlambert_frag:V1,meshmatcap_vert:H1,meshmatcap_frag:G1,meshnormal_vert:W1,meshnormal_frag:q1,meshphong_vert:X1,meshphong_frag:Y1,meshphysical_vert:Z1,meshphysical_frag:$1,meshtoon_vert:J1,meshtoon_frag:K1,points_vert:j1,points_frag:Q1,shadow_vert:tx,shadow_frag:ex,sprite_vert:ix,sprite_frag:nx},ct={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},dn={basic:{uniforms:ci([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:ci([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new jt(0)}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:ci([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:ci([ct.common,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.roughnessmap,ct.metalnessmap,ct.fog,ct.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:ci([ct.common,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.gradientmap,ct.fog,ct.lights,{emissive:{value:new jt(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:ci([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:ci([ct.points,ct.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:ci([ct.common,ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:ci([ct.common,ct.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:ci([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:ci([ct.sprite,ct.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distanceRGBA:{uniforms:ci([ct.common,ct.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distanceRGBA_vert,fragmentShader:Xt.distanceRGBA_frag},shadow:{uniforms:ci([ct.lights,ct.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};dn.physical={uniforms:ci([dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};var rl={r:0,b:0,g:0},Vs=new oi,sx=new Ut;function rx(r,t,e,i,n,s,o){let a=new jt(0),c=s===!0?0:1,l,h,u=null,f=0,d=null;function g(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?e:t).get(x)),x}function y(_){let x=!1,M=g(_);M===null?p(a,c):M&&M.isColor&&(p(M,1),x=!0);let S=r.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(r.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(_,x){let M=g(x);M&&(M.isCubeTexture||M.mapping===Uo)?(h===void 0&&(h=new ge(new Er(1,1,1),new $e({name:"BackgroundCubeMaterial",uniforms:Os(dn.backgroundCube.uniforms),vertexShader:dn.backgroundCube.vertexShader,fragmentShader:dn.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),Vs.copy(x.backgroundRotation),Vs.x*=-1,Vs.y*=-1,Vs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Vs.y*=-1,Vs.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(sx.makeRotationFromEuler(Vs)),h.material.toneMapped=te.getTransfer(M.colorSpace)!==ce,(u!==M||f!==M.version||d!==r.toneMapping)&&(h.material.needsUpdate=!0,u=M,f=M.version,d=r.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new ge(new cn(2,2),new $e({name:"BackgroundMaterial",uniforms:Os(dn.background.uniforms),vertexShader:dn.background.vertexShader,fragmentShader:dn.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=te.getTransfer(M.colorSpace)!==ce,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||d!==r.toneMapping)&&(l.material.needsUpdate=!0,u=M,f=M.version,d=r.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,x){_.getRGB(rl,cu(r)),i.buffers.color.setClear(rl.r,rl.g,rl.b,x,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,x=1){a.set(_),c=x,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(a,c)},render:y,addToRenderList:m,dispose:v}}function ox(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=f(null),s=n,o=!1;function a(b,C,P,L,z){let F=!1,O=u(L,P,C);s!==O&&(s=O,l(s.object)),F=d(b,L,P,z),F&&g(b,L,P,z),z!==null&&t.update(z,r.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,x(b,C,P,L),z!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function c(){return r.createVertexArray()}function l(b){return r.bindVertexArray(b)}function h(b){return r.deleteVertexArray(b)}function u(b,C,P){let L=P.wireframe===!0,z=i[b.id];z===void 0&&(z={},i[b.id]=z);let F=z[C.id];F===void 0&&(F={},z[C.id]=F);let O=F[L];return O===void 0&&(O=f(c()),F[L]=O),O}function f(b){let C=[],P=[],L=[];for(let z=0;z<e;z++)C[z]=0,P[z]=0,L[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:P,attributeDivisors:L,object:b,attributes:{},index:null}}function d(b,C,P,L){let z=s.attributes,F=C.attributes,O=0,$=P.getAttributes();for(let H in $)if($[H].location>=0){let ht=z[H],dt=F[H];if(dt===void 0&&(H==="instanceMatrix"&&b.instanceMatrix&&(dt=b.instanceMatrix),H==="instanceColor"&&b.instanceColor&&(dt=b.instanceColor)),ht===void 0||ht.attribute!==dt||dt&&ht.data!==dt.data)return!0;O++}return s.attributesNum!==O||s.index!==L}function g(b,C,P,L){let z={},F=C.attributes,O=0,$=P.getAttributes();for(let H in $)if($[H].location>=0){let ht=F[H];ht===void 0&&(H==="instanceMatrix"&&b.instanceMatrix&&(ht=b.instanceMatrix),H==="instanceColor"&&b.instanceColor&&(ht=b.instanceColor));let dt={};dt.attribute=ht,ht&&ht.data&&(dt.data=ht.data),z[H]=dt,O++}s.attributes=z,s.attributesNum=O,s.index=L}function y(){let b=s.newAttributes;for(let C=0,P=b.length;C<P;C++)b[C]=0}function m(b){p(b,0)}function p(b,C){let P=s.newAttributes,L=s.enabledAttributes,z=s.attributeDivisors;P[b]=1,L[b]===0&&(r.enableVertexAttribArray(b),L[b]=1),z[b]!==C&&(r.vertexAttribDivisor(b,C),z[b]=C)}function v(){let b=s.newAttributes,C=s.enabledAttributes;for(let P=0,L=C.length;P<L;P++)C[P]!==b[P]&&(r.disableVertexAttribArray(P),C[P]=0)}function _(b,C,P,L,z,F,O){O===!0?r.vertexAttribIPointer(b,C,P,z,F):r.vertexAttribPointer(b,C,P,L,z,F)}function x(b,C,P,L){y();let z=L.attributes,F=P.getAttributes(),O=C.defaultAttributeValues;for(let $ in F){let H=F[$];if(H.location>=0){let it=z[$];if(it===void 0&&($==="instanceMatrix"&&b.instanceMatrix&&(it=b.instanceMatrix),$==="instanceColor"&&b.instanceColor&&(it=b.instanceColor)),it!==void 0){let ht=it.normalized,dt=it.itemSize,Ot=t.get(it);if(Ot===void 0)continue;let ee=Ot.buffer,pe=Ot.type,Zt=Ot.bytesPerElement,Z=pe===r.INT||pe===r.UNSIGNED_INT||it.gpuType===wc;if(it.isInterleavedBufferAttribute){let K=it.data,mt=K.stride,Lt=it.offset;if(K.isInstancedInterleavedBuffer){for(let bt=0;bt<H.locationSize;bt++)p(H.location+bt,K.meshPerAttribute);b.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let bt=0;bt<H.locationSize;bt++)m(H.location+bt);r.bindBuffer(r.ARRAY_BUFFER,ee);for(let bt=0;bt<H.locationSize;bt++)_(H.location+bt,dt/H.locationSize,pe,ht,mt*Zt,(Lt+dt/H.locationSize*bt)*Zt,Z)}else{if(it.isInstancedBufferAttribute){for(let K=0;K<H.locationSize;K++)p(H.location+K,it.meshPerAttribute);b.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let K=0;K<H.locationSize;K++)m(H.location+K);r.bindBuffer(r.ARRAY_BUFFER,ee);for(let K=0;K<H.locationSize;K++)_(H.location+K,dt/H.locationSize,pe,ht,dt*Zt,dt/H.locationSize*K*Zt,Z)}}else if(O!==void 0){let ht=O[$];if(ht!==void 0)switch(ht.length){case 2:r.vertexAttrib2fv(H.location,ht);break;case 3:r.vertexAttrib3fv(H.location,ht);break;case 4:r.vertexAttrib4fv(H.location,ht);break;default:r.vertexAttrib1fv(H.location,ht)}}}}v()}function M(){E();for(let b in i){let C=i[b];for(let P in C){let L=C[P];for(let z in L)h(L[z].object),delete L[z];delete C[P]}delete i[b]}}function S(b){if(i[b.id]===void 0)return;let C=i[b.id];for(let P in C){let L=C[P];for(let z in L)h(L[z].object),delete L[z];delete C[P]}delete i[b.id]}function T(b){for(let C in i){let P=i[C];if(P[b.id]===void 0)continue;let L=P[b.id];for(let z in L)h(L[z].object),delete L[z];delete P[b.id]}}function E(){w(),o=!0,s!==n&&(s=n,l(s.object))}function w(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:E,resetDefaultState:w,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfProgram:T,initAttributes:y,enableAttribute:m,disableUnusedAttributes:v}}function ax(r,t,e){let i;function n(l){i=l}function s(l,h){r.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,u){u!==0&&(r.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,i,1)}function c(l,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,h,0,f,0,u);let g=0;for(let y=0;y<u;y++)g+=h[y]*f[y];e.update(g,i,1)}}this.setMode=n,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function cx(r,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");n=r.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(T){return!(T!==ai&&i.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let E=T===cs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Hi&&i.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==pi&&!E)}function c(T){if(T==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),_=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,S=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:M,maxSamples:S}}function lx(r){let t=this,e=null,i=0,n=!1,s=!1,o=new vi,a=new Ft,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||n;return n=f,i=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,p=r.get(u);if(!n||g===null||g.length===0||s&&!m)s?h(null):l();else{let v=s?0:i,_=v*4,x=p.clippingState||null;c.value=x,x=h(g,f,_,d);for(let M=0;M!==_;++M)x[M]=e[M];p.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,g){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=c.value,g!==!0||m===null){let p=d+y*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,x=d;_!==y;++_,x+=4)o.copy(u[_]).applyMatrix4(v,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}function hx(r){let t=new WeakMap;function e(o,a){return a===Mc?o.mapping=Bs:a===bc&&(o.mapping=ks),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Mc||a===bc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Qa(c.height);return l.fromEquirectangularTexture(r,o),t.set(o,l),o.addEventListener("dispose",n),e(l.texture,o.mapping)}else return null}}return o}function n(o){let a=o.target;a.removeEventListener("dispose",n);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}var Dr=4,Wd=[.125,.215,.35,.446,.526,.582],Ws=20,fu=new fc,qd=new jt,du=null,pu=0,mu=0,gu=!1,Gs=(1+Math.sqrt(5))/2,Lr=1/Gs,Xd=[new D(-Gs,Lr,0),new D(Gs,Lr,0),new D(-Lr,0,Gs),new D(Lr,0,Gs),new D(0,Gs,-Lr),new D(0,Gs,Lr),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],ux=new D,cl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100,s={}){let{size:o=256,position:a=ux}=s;du=this._renderer.getRenderTarget(),pu=this._renderer.getActiveCubeFace(),mu=this._renderer.getActiveMipmapLevel(),gu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,n,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$d(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(du,pu,mu),this._renderer.xr.enabled=gu,t.scissorTest=!1,ol(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Bs||t.mapping===ks?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),du=this._renderer.getRenderTarget(),pu=this._renderer.getActiveCubeFace(),mu=this._renderer.getActiveMipmapLevel(),gu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:si,minFilter:si,generateMipmaps:!1,type:cs,format:ai,colorSpace:In,depthBuffer:!1},n=Yd(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yd(t,e,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=fx(s)),this._blurMaterial=dx(s,t,e)}return n}_compileMaterial(t){let e=new ge(this._lodPlanes[0],t);this._renderer.compile(e,fu)}_sceneToCubeUV(t,e,i,n,s){let c=new Ye(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(qd),u.toneMapping=Nn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(n),u.clearDepth(),u.setRenderTarget(null));let y=new wo({name:"PMREM.Background",side:je,depthWrite:!1,depthTest:!1}),m=new ge(new Er,y),p=!1,v=t.background;v?v.isColor&&(y.color.copy(v),t.background=null,p=!0):(y.color.copy(qd),p=!0);for(let _=0;_<6;_++){let x=_%3;x===0?(c.up.set(0,l[_],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[_],s.y,s.z)):x===1?(c.up.set(0,0,l[_]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[_],s.z)):(c.up.set(0,l[_],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[_]));let M=this._cubeSize;ol(n,x*M,_>2?M:0,M,M),u.setRenderTarget(n),p&&u.render(m,c),u.render(t,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=v}_textureToCubeUV(t,e){let i=this._renderer,n=t.mapping===Bs||t.mapping===ks;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=$d()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zd());let s=n?this._cubemapMaterial:this._equirectMaterial,o=new ge(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let c=this._cubeSize;ol(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,fu)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let n=this._lodPlanes.length;for(let s=1;s<n;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Xd[(n-s-1)%Xd.length];this._blur(t,s-1,s,o,a)}e.autoClear=i}_blur(t,e,i,n,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,n,"latitudinal",s),this._halfBlur(o,t,i,i,n,"longitudinal",s)}_halfBlur(t,e,i,n,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ge(this._lodPlanes[n],l),f=l.uniforms,d=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Ws-1),y=s/g,m=isFinite(s)?1+Math.floor(h*y):Ws;m>Ws&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ws}`);let p=[],v=0;for(let T=0;T<Ws;++T){let E=T/y,w=Math.exp(-E*E/2);p.push(w),T===0?v+=w:T<m&&(v+=2*w)}for(let T=0;T<p.length;T++)p[T]=p[T]/v;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-i;let x=this._sizeLods[n],M=3*x*(n>_-Dr?n-_+Dr:0),S=4*(this._cubeSize-x);ol(e,M,S,3*x,2*x),c.setRenderTarget(e),c.render(u,fu)}};function fx(r){let t=[],e=[],i=[],n=r,s=r-Dr+1+Wd.length;for(let o=0;o<s;o++){let a=Math.pow(2,n);e.push(a);let c=1/a;o>r-Dr?c=Wd[o-r+Dr-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,y=3,m=2,p=1,v=new Float32Array(y*g*d),_=new Float32Array(m*g*d),x=new Float32Array(p*g*d);for(let S=0;S<d;S++){let T=S%3*2/3-1,E=S>2?0:-1,w=[T,E,0,T+2/3,E,0,T+2/3,E+1,0,T,E,0,T+2/3,E+1,0,T,E+1,0];v.set(w,y*g*S),_.set(f,m*g*S);let b=[S,S,S,S,S,S];x.set(b,p*g*S)}let M=new Ie;M.setAttribute("position",new Ct(v,y)),M.setAttribute("uv",new Ct(_,m)),M.setAttribute("faceIndex",new Ct(x,p)),t.push(M),n>Dr&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Yd(r,t,e){let i=new Ii(r,t,e);return i.texture.mapping=Uo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ol(r,t,e,i,n){r.viewport.set(t,e,i,n),r.scissor.set(t,e,i,n)}function dx(r,t,e){let i=new Float32Array(Ws),n=new D(0,1,0);return new $e({name:"SphericalGaussianBlur",defines:{n:Ws,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Eu(),fragmentShader:`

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
		`,blending:zn,depthTest:!1,depthWrite:!1})}function Zd(){return new $e({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Eu(),fragmentShader:`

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
		`,blending:zn,depthTest:!1,depthWrite:!1})}function $d(){return new $e({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Eu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zn,depthTest:!1,depthWrite:!1})}function Eu(){return`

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
	`}function px(r){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Mc||c===bc,h=c===Bs||c===ks;if(l||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new cl(r)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&n(d)?(e===null&&(e=new cl(r)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function n(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function mx(r){let t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=r.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&wr("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function gx(r,t,e,i){let n={},s=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete n[f.id];let d=s.get(f);d&&(t.remove(d),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return n[f.id]===!0||(f.addEventListener("dispose",o),n[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)t.update(f[d],r.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,g=u.attributes.position,y=0;if(d!==null){let v=d.array;y=d.version;for(let _=0,x=v.length;_<x;_+=3){let M=v[_+0],S=v[_+1],T=v[_+2];f.push(M,S,S,T,T,M)}}else if(g!==void 0){let v=g.array;y=g.version;for(let _=0,x=v.length/3-1;_<x;_+=3){let M=_+0,S=_+1,T=_+2;f.push(M,S,S,T,T,M)}}else return;let m=new(au(f)?Eo:To)(f,1);m.version=y;let p=s.get(u);p&&t.remove(p),s.set(u,m)}function h(u){let f=s.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function xx(r,t,e){let i;function n(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function c(f,d){r.drawElements(i,d,s,f*o),e.update(d,i,1)}function l(f,d,g){g!==0&&(r.drawElementsInstanced(i,d,s,f*o,g),e.update(d,i,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,i,1)}function u(f,d,g,y){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],y[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,s,f,0,y,0,g);let p=0;for(let v=0;v<g;v++)p+=d[v]*y[v];e.update(p,i,1)}}this.setMode=n,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function yx(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function vx(r,t,e){let i=new WeakMap,n=new _e;function s(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let w=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],_=0;d===!0&&(_=1),g===!0&&(_=2),y===!0&&(_=3);let x=a.attributes.position.count*_,M=1;x>t.maxTextureSize&&(M=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let S=new Float32Array(x*M*4*u),T=new zs(S,x,M,u);T.type=pi,T.needsUpdate=!0;let E=_*4;for(let b=0;b<u;b++){let C=m[b],P=p[b],L=v[b],z=x*M*4*b;for(let F=0;F<C.count;F++){let O=F*E;d===!0&&(n.fromBufferAttribute(C,F),S[z+O+0]=n.x,S[z+O+1]=n.y,S[z+O+2]=n.z,S[z+O+3]=0),g===!0&&(n.fromBufferAttribute(P,F),S[z+O+4]=n.x,S[z+O+5]=n.y,S[z+O+6]=n.z,S[z+O+7]=0),y===!0&&(n.fromBufferAttribute(L,F),S[z+O+8]=n.x,S[z+O+9]=n.y,S[z+O+10]=n.z,S[z+O+11]=L.itemSize===4?n.w:1)}}f={count:u,texture:T,size:new Rt(x,M)},i.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let d=0;for(let y=0;y<l.length;y++)d+=l[y];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(r,"morphTargetBaseInfluence",g),c.getUniforms().setValue(r,"morphTargetInfluences",l)}c.getUniforms().setValue(r,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function _x(r,t,e,i){let n=new WeakMap;function s(c){let l=i.render.frame,h=c.geometry,u=t.get(c,h);if(n.get(u)!==l&&(t.update(u),n.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),n.get(c)!==l&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),n.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;n.get(f)!==l&&(f.update(),n.set(f,l))}return u}function o(){n=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:o}}var pp=new ri,Jd=new Us(1,1),mp=new zs,gp=new Ka,xp=new Ao,Kd=[],jd=[],Qd=new Float32Array(16),tp=new Float32Array(9),ep=new Float32Array(4);function Nr(r,t,e){let i=r[0];if(i<=0||i>0)return r;let n=t*e,s=Kd[n];if(s===void 0&&(s=new Float32Array(n),Kd[n]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function He(r,t){if(r.length!==t.length)return!1;for(let e=0,i=r.length;e<i;e++)if(r[e]!==t[e])return!1;return!0}function Ge(r,t){for(let e=0,i=t.length;e<i;e++)r[e]=t[e]}function ul(r,t){let e=jd[t];e===void 0&&(e=new Int32Array(t),jd[t]=e);for(let i=0;i!==t;++i)e[i]=r.allocateTextureUnit();return e}function Mx(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function bx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;r.uniform2fv(this.addr,t),Ge(e,t)}}function Sx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;r.uniform3fv(this.addr,t),Ge(e,t)}}function wx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;r.uniform4fv(this.addr,t),Ge(e,t)}}function Tx(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Ge(e,t)}else{if(He(e,i))return;ep.set(i),r.uniformMatrix2fv(this.addr,!1,ep),Ge(e,i)}}function Ex(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Ge(e,t)}else{if(He(e,i))return;tp.set(i),r.uniformMatrix3fv(this.addr,!1,tp),Ge(e,i)}}function Ax(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Ge(e,t)}else{if(He(e,i))return;Qd.set(i),r.uniformMatrix4fv(this.addr,!1,Qd),Ge(e,i)}}function Rx(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function Cx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;r.uniform2iv(this.addr,t),Ge(e,t)}}function Px(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;r.uniform3iv(this.addr,t),Ge(e,t)}}function Ix(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;r.uniform4iv(this.addr,t),Ge(e,t)}}function Lx(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function Dx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;r.uniform2uiv(this.addr,t),Ge(e,t)}}function zx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;r.uniform3uiv(this.addr,t),Ge(e,t)}}function Nx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;r.uniform4uiv(this.addr,t),Ge(e,t)}}function Ux(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?(Jd.compareFunction=ou,s=Jd):s=pp,e.setTexture2D(t||s,n)}function Fx(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||gp,n)}function Bx(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||xp,n)}function kx(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||mp,n)}function Ox(r){switch(r){case 5126:return Mx;case 35664:return bx;case 35665:return Sx;case 35666:return wx;case 35674:return Tx;case 35675:return Ex;case 35676:return Ax;case 5124:case 35670:return Rx;case 35667:case 35671:return Cx;case 35668:case 35672:return Px;case 35669:case 35673:return Ix;case 5125:return Lx;case 36294:return Dx;case 36295:return zx;case 36296:return Nx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ux;case 35679:case 36299:case 36307:return Fx;case 35680:case 36300:case 36308:case 36293:return Bx;case 36289:case 36303:case 36311:case 36292:return kx}}function Vx(r,t){r.uniform1fv(this.addr,t)}function Hx(r,t){let e=Nr(t,this.size,2);r.uniform2fv(this.addr,e)}function Gx(r,t){let e=Nr(t,this.size,3);r.uniform3fv(this.addr,e)}function Wx(r,t){let e=Nr(t,this.size,4);r.uniform4fv(this.addr,e)}function qx(r,t){let e=Nr(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Xx(r,t){let e=Nr(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function Yx(r,t){let e=Nr(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function Zx(r,t){r.uniform1iv(this.addr,t)}function $x(r,t){r.uniform2iv(this.addr,t)}function Jx(r,t){r.uniform3iv(this.addr,t)}function Kx(r,t){r.uniform4iv(this.addr,t)}function jx(r,t){r.uniform1uiv(this.addr,t)}function Qx(r,t){r.uniform2uiv(this.addr,t)}function ty(r,t){r.uniform3uiv(this.addr,t)}function ey(r,t){r.uniform4uiv(this.addr,t)}function iy(r,t,e){let i=this.cache,n=t.length,s=ul(e,n);He(i,s)||(r.uniform1iv(this.addr,s),Ge(i,s));for(let o=0;o!==n;++o)e.setTexture2D(t[o]||pp,s[o])}function ny(r,t,e){let i=this.cache,n=t.length,s=ul(e,n);He(i,s)||(r.uniform1iv(this.addr,s),Ge(i,s));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||gp,s[o])}function sy(r,t,e){let i=this.cache,n=t.length,s=ul(e,n);He(i,s)||(r.uniform1iv(this.addr,s),Ge(i,s));for(let o=0;o!==n;++o)e.setTextureCube(t[o]||xp,s[o])}function ry(r,t,e){let i=this.cache,n=t.length,s=ul(e,n);He(i,s)||(r.uniform1iv(this.addr,s),Ge(i,s));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||mp,s[o])}function oy(r){switch(r){case 5126:return Vx;case 35664:return Hx;case 35665:return Gx;case 35666:return Wx;case 35674:return qx;case 35675:return Xx;case 35676:return Yx;case 5124:case 35670:return Zx;case 35667:case 35671:return $x;case 35668:case 35672:return Jx;case 35669:case 35673:return Kx;case 5125:return jx;case 36294:return Qx;case 36295:return ty;case 36296:return ey;case 35678:case 36198:case 36298:case 36306:case 35682:return iy;case 35679:case 36299:case 36307:return ny;case 35680:case 36300:case 36308:case 36293:return sy;case 36289:case 36303:case 36311:case 36292:return ry}}var yu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Ox(e.type)}},vu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=oy(e.type)}},_u=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let s=0,o=n.length;s!==o;++s){let a=n[s];a.setValue(t,e[a.id],i)}}},xu=/(\w+)(\])?(\[|\.)?/g;function ip(r,t){r.seq.push(t),r.map[t.id]=t}function ay(r,t,e){let i=r.name,n=i.length;for(xu.lastIndex=0;;){let s=xu.exec(i),o=xu.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===n){ip(e,l===void 0?new yu(a,r,t):new vu(a,r,t));break}else{let u=e.map[a];u===void 0&&(u=new _u(a),ip(e,u)),e=u}}}var zr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=t.getActiveUniform(e,n),o=t.getUniformLocation(e,s.name);ay(s,o,this)}}setValue(t,e,i,n){let s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,o=e.length;s!==o;++s){let a=e[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,s=t.length;n!==s;++n){let o=t[n];o.id in e&&i.push(o)}return i}};function np(r,t,e){let i=r.createShader(t);return r.shaderSource(i,e),r.compileShader(i),i}var cy=37297,ly=0;function hy(r,t){let e=r.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=n;o<s;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var sp=new Ft;function uy(r){te._getMatrix(sp,te.workingColorSpace,r);let t=`mat3( ${sp.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(r)){case _o:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function rp(r,t,e){let i=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+hy(r.getShaderSource(t),a)}else return s}function fy(r,t){let e=uy(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function dy(r,t){let e;switch(t){case _d:e="Linear";break;case Md:e="Reinhard";break;case bd:e="Cineon";break;case Sd:e="ACESFilmic";break;case Td:e="AgX";break;case Ed:e="Neutral";break;case wd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var al=new D;function py(){te.getLuminanceCoefficients(al);let r=al.x.toFixed(4),t=al.y.toFixed(4),e=al.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function my(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Go).join(`
`)}function gy(r){let t=[];for(let e in r){let i=r[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function xy(r,t){let e={},i=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let s=r.getActiveAttrib(t,n),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function Go(r){return r!==""}function op(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ap(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var yy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mu(r){return r.replace(yy,_y)}var vy=new Map;function _y(r,t){let e=Xt[t];if(e===void 0){let i=vy.get(t);if(i!==void 0)e=Xt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Mu(e)}var My=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cp(r){return r.replace(My,by)}function by(r,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function lp(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}function Sy(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Zh?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===Qf?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===ln&&(t="SHADOWMAP_TYPE_VSM"),t}function wy(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Bs:case ks:t="ENVMAP_TYPE_CUBE";break;case Uo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ty(r){let t="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===ks&&(t="ENVMAP_MODE_REFRACTION"),t}function Ey(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Kh:t="ENVMAP_BLENDING_MULTIPLY";break;case yd:t="ENVMAP_BLENDING_MIX";break;case vd:t="ENVMAP_BLENDING_ADD";break}return t}function Ay(r){let t=r.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Ry(r,t,e,i){let n=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Sy(e),l=wy(e),h=Ty(e),u=Ey(e),f=Ay(e),d=my(e),g=gy(s),y=n.createProgram(),m,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Go).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Go).join(`
`),p.length>0&&(p+=`
`)):(m=[lp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Go).join(`
`),p=[lp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Nn?"#define TONE_MAPPING":"",e.toneMapping!==Nn?Xt.tonemapping_pars_fragment:"",e.toneMapping!==Nn?dy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,fy("linearToOutputTexel",e.outputColorSpace),py(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Go).join(`
`)),o=Mu(o),o=op(o,e),o=ap(o,e),a=Mu(a),a=op(a,e),a=ap(a,e),o=cp(o),a=cp(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===fn?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===fn?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=v+m+o,x=v+p+a,M=np(n,n.VERTEX_SHADER,_),S=np(n,n.FRAGMENT_SHADER,x);n.attachShader(y,M),n.attachShader(y,S),e.index0AttributeName!==void 0?n.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(y,0,"position"),n.linkProgram(y);function T(C){if(r.debug.checkShaderErrors){let P=n.getProgramInfoLog(y)||"",L=n.getShaderInfoLog(M)||"",z=n.getShaderInfoLog(S)||"",F=P.trim(),O=L.trim(),$=z.trim(),H=!0,it=!0;if(n.getProgramParameter(y,n.LINK_STATUS)===!1)if(H=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,y,M,S);else{let ht=rp(n,M,"vertex"),dt=rp(n,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(y,n.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+F+`
`+ht+`
`+dt)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(O===""||$==="")&&(it=!1);it&&(C.diagnostics={runnable:H,programLog:F,vertexShader:{log:O,prefix:m},fragmentShader:{log:$,prefix:p}})}n.deleteShader(M),n.deleteShader(S),E=new zr(n,y),w=xy(n,y)}let E;this.getUniforms=function(){return E===void 0&&T(this),E};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=n.getProgramParameter(y,cy)),b},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ly++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=M,this.fragmentShader=S,this}var Cy=0,bu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(n)===!1&&(o.add(n),n.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Su(t),e.set(t,i)),i}},Su=class{constructor(t){this.id=Cy++,this.code=t,this.usedTimes=0}};function Py(r,t,e,i,n,s,o){let a=new So,c=new bu,l=new Set,h=[],u=n.logarithmicDepthBuffer,f=n.vertexTextures,d=n.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,b,C,P,L){let z=P.fog,F=L.geometry,O=w.isMeshStandardMaterial?P.environment:null,$=(w.isMeshStandardMaterial?e:t).get(w.envMap||O),H=$&&$.mapping===Uo?$.image.height:null,it=g[w.type];w.precision!==null&&(d=n.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let ht=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,dt=ht!==void 0?ht.length:0,Ot=0;F.morphAttributes.position!==void 0&&(Ot=1),F.morphAttributes.normal!==void 0&&(Ot=2),F.morphAttributes.color!==void 0&&(Ot=3);let ee,pe,Zt,Z;if(it){let oe=dn[it];ee=oe.vertexShader,pe=oe.fragmentShader}else ee=w.vertexShader,pe=w.fragmentShader,c.update(w),Zt=c.getVertexShaderID(w),Z=c.getFragmentShaderID(w);let K=r.getRenderTarget(),mt=r.state.buffers.depth.getReversed(),Lt=L.isInstancedMesh===!0,bt=L.isBatchedMesh===!0,Jt=!!w.map,Oe=!!w.matcap,N=!!$,Ee=!!w.aoMap,Ht=!!w.lightMap,Dt=!!w.bumpMap,vt=!!w.normalMap,Ae=!!w.displacementMap,_t=!!w.emissiveMap,qt=!!w.metalnessMap,qe=!!w.roughnessMap,Ue=w.anisotropy>0,I=w.clearcoat>0,A=w.dispersion>0,V=w.iridescence>0,Y=w.sheen>0,j=w.transmission>0,q=Ue&&!!w.anisotropyMap,Tt=I&&!!w.clearcoatMap,rt=I&&!!w.clearcoatNormalMap,Mt=I&&!!w.clearcoatRoughnessMap,St=V&&!!w.iridescenceMap,nt=V&&!!w.iridescenceThicknessMap,ft=Y&&!!w.sheenColorMap,It=Y&&!!w.sheenRoughnessMap,wt=!!w.specularMap,lt=!!w.specularColorMap,Wt=!!w.specularIntensityMap,U=j&&!!w.transmissionMap,st=j&&!!w.thicknessMap,at=!!w.gradientMap,gt=!!w.alphaMap,tt=w.alphaTest>0,J=!!w.alphaHash,yt=!!w.extensions,Vt=Nn;w.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Vt=r.toneMapping);let ve={shaderID:it,shaderType:w.type,shaderName:w.name,vertexShader:ee,fragmentShader:pe,defines:w.defines,customVertexShaderID:Zt,customFragmentShaderID:Z,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:bt,batchingColor:bt&&L._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&L.instanceColor!==null,instancingMorph:Lt&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:K===null?r.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:In,alphaToCoverage:!!w.alphaToCoverage,map:Jt,matcap:Oe,envMap:N,envMapMode:N&&$.mapping,envMapCubeUVHeight:H,aoMap:Ee,lightMap:Ht,bumpMap:Dt,normalMap:vt,displacementMap:f&&Ae,emissiveMap:_t,normalMapObjectSpace:vt&&w.normalMapType===Id,normalMapTangentSpace:vt&&w.normalMapType===Pd,metalnessMap:qt,roughnessMap:qe,anisotropy:Ue,anisotropyMap:q,clearcoat:I,clearcoatMap:Tt,clearcoatNormalMap:rt,clearcoatRoughnessMap:Mt,dispersion:A,iridescence:V,iridescenceMap:St,iridescenceThicknessMap:nt,sheen:Y,sheenColorMap:ft,sheenRoughnessMap:It,specularMap:wt,specularColorMap:lt,specularIntensityMap:Wt,transmission:j,transmissionMap:U,thicknessMap:st,gradientMap:at,opaque:w.transparent===!1&&w.blending===Ls&&w.alphaToCoverage===!1,alphaMap:gt,alphaTest:tt,alphaHash:J,combine:w.combine,mapUv:Jt&&y(w.map.channel),aoMapUv:Ee&&y(w.aoMap.channel),lightMapUv:Ht&&y(w.lightMap.channel),bumpMapUv:Dt&&y(w.bumpMap.channel),normalMapUv:vt&&y(w.normalMap.channel),displacementMapUv:Ae&&y(w.displacementMap.channel),emissiveMapUv:_t&&y(w.emissiveMap.channel),metalnessMapUv:qt&&y(w.metalnessMap.channel),roughnessMapUv:qe&&y(w.roughnessMap.channel),anisotropyMapUv:q&&y(w.anisotropyMap.channel),clearcoatMapUv:Tt&&y(w.clearcoatMap.channel),clearcoatNormalMapUv:rt&&y(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&y(w.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&y(w.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&y(w.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&y(w.sheenColorMap.channel),sheenRoughnessMapUv:It&&y(w.sheenRoughnessMap.channel),specularMapUv:wt&&y(w.specularMap.channel),specularColorMapUv:lt&&y(w.specularColorMap.channel),specularIntensityMapUv:Wt&&y(w.specularIntensityMap.channel),transmissionMapUv:U&&y(w.transmissionMap.channel),thicknessMapUv:st&&y(w.thicknessMap.channel),alphaMapUv:gt&&y(w.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(vt||Ue),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!F.attributes.uv&&(Jt||gt),fog:!!z,useFog:w.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:mt,skinning:L.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:Ot,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:r.shadowMap.enabled&&C.length>0,shadowMapType:r.shadowMap.type,toneMapping:Vt,decodeVideoTexture:Jt&&w.map.isVideoTexture===!0&&te.getTransfer(w.map.colorSpace)===ce,decodeVideoTextureEmissive:_t&&w.emissiveMap.isVideoTexture===!0&&te.getTransfer(w.emissiveMap.colorSpace)===ce,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Be,flipSided:w.side===je,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:yt&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(yt&&w.extensions.multiDraw===!0||bt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return ve.vertexUv1s=l.has(1),ve.vertexUv2s=l.has(2),ve.vertexUv3s=l.has(3),l.clear(),ve}function p(w){let b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(let C in w.defines)b.push(C),b.push(w.defines[C]);return w.isRawShaderMaterial===!1&&(v(b,w),_(b,w),b.push(r.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function v(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function _(w,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),w.push(a.mask)}function x(w){let b=g[w.type],C;if(b){let P=dn[b];C=Hd.clone(P.uniforms)}else C=w.uniforms;return C}function M(w,b){let C;for(let P=0,L=h.length;P<L;P++){let z=h[P];if(z.cacheKey===b){C=z,++C.usedTimes;break}}return C===void 0&&(C=new Ry(r,b,w,s),h.push(C)),C}function S(w){if(--w.usedTimes===0){let b=h.indexOf(w);h[b]=h[h.length-1],h.pop(),w.destroy()}}function T(w){c.remove(w)}function E(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:M,releaseProgram:S,releaseShaderCache:T,programs:h,dispose:E}}function Iy(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function i(o){r.delete(o)}function n(o,a,c){r.get(o)[a]=c}function s(){r=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function Ly(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function hp(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function up(){let r=[],t=0,e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function o(u,f,d,g,y,m){let p=r[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:y,group:m},r[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=y,p.group=m),t++,p}function a(u,f,d,g,y,m){let p=o(u,f,d,g,y,m);d.transmission>0?i.push(p):d.transparent===!0?n.push(p):e.push(p)}function c(u,f,d,g,y,m){let p=o(u,f,d,g,y,m);d.transmission>0?i.unshift(p):d.transparent===!0?n.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||Ly),i.length>1&&i.sort(f||hp),n.length>1&&n.sort(f||hp)}function h(){for(let u=t,f=r.length;u<f;u++){let d=r[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:a,unshift:c,finish:h,sort:l}}function Dy(){let r=new WeakMap;function t(i,n){let s=r.get(i),o;return s===void 0?(o=new up,r.set(i,[o])):n>=s.length?(o=new up,s.push(o)):o=s[n],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function zy(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new jt};break;case"SpotLight":e={position:new D,direction:new D,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new D,halfWidth:new D,halfHeight:new D};break}return r[t.id]=e,e}}}function Ny(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var Uy=0;function Fy(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function By(r){let t=new zy,e=Ny(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new D);let n=new D,s=new Ut,o=new Ut;function a(l){let h=0,u=0,f=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let d=0,g=0,y=0,m=0,p=0,v=0,_=0,x=0,M=0,S=0,T=0;l.sort(Fy);for(let w=0,b=l.length;w<b;w++){let C=l[w],P=C.color,L=C.intensity,z=C.distance,F=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=P.r*L,u+=P.g*L,f+=P.b*L;else if(C.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(C.sh.coefficients[O],L);T++}else if(C.isDirectionalLight){let O=t.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let $=C.shadow,H=e.get(C);H.shadowIntensity=$.intensity,H.shadowBias=$.bias,H.shadowNormalBias=$.normalBias,H.shadowRadius=$.radius,H.shadowMapSize=$.mapSize,i.directionalShadow[d]=H,i.directionalShadowMap[d]=F,i.directionalShadowMatrix[d]=C.shadow.matrix,v++}i.directional[d]=O,d++}else if(C.isSpotLight){let O=t.get(C);O.position.setFromMatrixPosition(C.matrixWorld),O.color.copy(P).multiplyScalar(L),O.distance=z,O.coneCos=Math.cos(C.angle),O.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),O.decay=C.decay,i.spot[y]=O;let $=C.shadow;if(C.map&&(i.spotLightMap[M]=C.map,M++,$.updateMatrices(C),C.castShadow&&S++),i.spotLightMatrix[y]=$.matrix,C.castShadow){let H=e.get(C);H.shadowIntensity=$.intensity,H.shadowBias=$.bias,H.shadowNormalBias=$.normalBias,H.shadowRadius=$.radius,H.shadowMapSize=$.mapSize,i.spotShadow[y]=H,i.spotShadowMap[y]=F,x++}y++}else if(C.isRectAreaLight){let O=t.get(C);O.color.copy(P).multiplyScalar(L),O.halfWidth.set(C.width*.5,0,0),O.halfHeight.set(0,C.height*.5,0),i.rectArea[m]=O,m++}else if(C.isPointLight){let O=t.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),O.distance=C.distance,O.decay=C.decay,C.castShadow){let $=C.shadow,H=e.get(C);H.shadowIntensity=$.intensity,H.shadowBias=$.bias,H.shadowNormalBias=$.normalBias,H.shadowRadius=$.radius,H.shadowMapSize=$.mapSize,H.shadowCameraNear=$.camera.near,H.shadowCameraFar=$.camera.far,i.pointShadow[g]=H,i.pointShadowMap[g]=F,i.pointShadowMatrix[g]=C.shadow.matrix,_++}i.point[g]=O,g++}else if(C.isHemisphereLight){let O=t.get(C);O.skyColor.copy(C.color).multiplyScalar(L),O.groundColor.copy(C.groundColor).multiplyScalar(L),i.hemi[p]=O,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ct.LTC_FLOAT_1,i.rectAreaLTC2=ct.LTC_FLOAT_2):(i.rectAreaLTC1=ct.LTC_HALF_1,i.rectAreaLTC2=ct.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let E=i.hash;(E.directionalLength!==d||E.pointLength!==g||E.spotLength!==y||E.rectAreaLength!==m||E.hemiLength!==p||E.numDirectionalShadows!==v||E.numPointShadows!==_||E.numSpotShadows!==x||E.numSpotMaps!==M||E.numLightProbes!==T)&&(i.directional.length=d,i.spot.length=y,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=x+M-S,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=T,E.directionalLength=d,E.pointLength=g,E.spotLength=y,E.rectAreaLength=m,E.hemiLength=p,E.numDirectionalShadows=v,E.numPointShadows=_,E.numSpotShadows=x,E.numSpotMaps=M,E.numLightProbes=T,i.version=Uy++)}function c(l,h){let u=0,f=0,d=0,g=0,y=0,m=h.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){let _=l[p];if(_.isDirectionalLight){let x=i.directional[u];x.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(n),x.direction.transformDirection(m),u++}else if(_.isSpotLight){let x=i.spot[d];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(n),x.direction.transformDirection(m),d++}else if(_.isRectAreaLight){let x=i.rectArea[g];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),o.identity(),s.copy(_.matrixWorld),s.premultiply(m),o.extractRotation(s),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let x=i.point[f];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let x=i.hemi[y];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(m),y++}}}return{setup:a,setupView:c,state:i}}function fp(r){let t=new By(r),e=[],i=[];function n(h){l.camera=h,e.length=0,i.length=0}function s(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function ky(r){let t=new WeakMap;function e(n,s=0){let o=t.get(n),a;return o===void 0?(a=new fp(r),t.set(n,[a])):s>=o.length?(a=new fp(r),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Oy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vy=`uniform sampler2D shadow_pass;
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
}`;function Hy(r,t,e){let i=new Po,n=new Rt,s=new Rt,o=new _e,a=new ec({depthPacking:Cd}),c=new ic,l={},h=e.maxTextureSize,u={[Vi]:je,[je]:Vi,[Be]:Be},f=new $e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:Oy,fragmentShader:Vy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Ie;g.setAttribute("position",new Ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ge(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zh;let p=this.type;this.render=function(S,T,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let w=r.getRenderTarget(),b=r.getActiveCubeFace(),C=r.getActiveMipmapLevel(),P=r.state;P.setBlending(zn),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let L=p!==ln&&this.type===ln,z=p===ln&&this.type!==ln;for(let F=0,O=S.length;F<O;F++){let $=S[F],H=$.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;n.copy(H.mapSize);let it=H.getFrameExtents();if(n.multiply(it),s.copy(H.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/it.x),n.x=s.x*it.x,H.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/it.y),n.y=s.y*it.y,H.mapSize.y=s.y)),H.map===null||L===!0||z===!0){let dt=this.type!==ln?{minFilter:Je,magFilter:Je}:{};H.map!==null&&H.map.dispose(),H.map=new Ii(n.x,n.y,dt),H.map.texture.name=$.name+".shadowMap",H.camera.updateProjectionMatrix()}r.setRenderTarget(H.map),r.clear();let ht=H.getViewportCount();for(let dt=0;dt<ht;dt++){let Ot=H.getViewport(dt);o.set(s.x*Ot.x,s.y*Ot.y,s.x*Ot.z,s.y*Ot.w),P.viewport(o),H.updateMatrices($,dt),i=H.getFrustum(),x(T,E,H.camera,$,this.type)}H.isPointLightShadow!==!0&&this.type===ln&&v(H,E),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(w,b,C)};function v(S,T){let E=t.update(y);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Ii(n.x,n.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,r.setRenderTarget(S.mapPass),r.clear(),r.renderBufferDirect(T,null,E,f,y,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,r.setRenderTarget(S.map),r.clear(),r.renderBufferDirect(T,null,E,d,y,null)}function _(S,T,E,w){let b=null,C=E.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)b=C;else if(b=E.isPointLight===!0?c:a,r.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let P=b.uuid,L=T.uuid,z=l[P];z===void 0&&(z={},l[P]=z);let F=z[L];F===void 0&&(F=b.clone(),z[L]=F,T.addEventListener("dispose",M)),b=F}if(b.visible=T.visible,b.wireframe=T.wireframe,w===ln?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:u[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,E.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let P=r.properties.get(b);P.light=E}return b}function x(S,T,E,w,b){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&b===ln)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,S.matrixWorld);let L=t.update(S),z=S.material;if(Array.isArray(z)){let F=L.groups;for(let O=0,$=F.length;O<$;O++){let H=F[O],it=z[H.materialIndex];if(it&&it.visible){let ht=_(S,it,w,b);S.onBeforeShadow(r,S,T,E,L,ht,H),r.renderBufferDirect(E,null,L,ht,S,H),S.onAfterShadow(r,S,T,E,L,ht,H)}}}else if(z.visible){let F=_(S,z,w,b);S.onBeforeShadow(r,S,T,E,L,F,null),r.renderBufferDirect(E,null,L,F,S,null),S.onAfterShadow(r,S,T,E,L,F,null)}}let P=S.children;for(let L=0,z=P.length;L<z;L++)x(P[L],T,E,w,b)}function M(S){S.target.removeEventListener("dispose",M);for(let E in l){let w=l[E],b=S.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}var Gy={[pc]:mc,[gc]:vc,[xc]:_c,[Ds]:yc,[mc]:pc,[vc]:gc,[_c]:xc,[yc]:Ds};function Wy(r,t){function e(){let U=!1,st=new _e,at=null,gt=new _e(0,0,0,0);return{setMask:function(tt){at!==tt&&!U&&(r.colorMask(tt,tt,tt,tt),at=tt)},setLocked:function(tt){U=tt},setClear:function(tt,J,yt,Vt,ve){ve===!0&&(tt*=Vt,J*=Vt,yt*=Vt),st.set(tt,J,yt,Vt),gt.equals(st)===!1&&(r.clearColor(tt,J,yt,Vt),gt.copy(st))},reset:function(){U=!1,at=null,gt.set(-1,0,0,0)}}}function i(){let U=!1,st=!1,at=null,gt=null,tt=null;return{setReversed:function(J){if(st!==J){let yt=t.get("EXT_clip_control");J?yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.ZERO_TO_ONE_EXT):yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.NEGATIVE_ONE_TO_ONE_EXT),st=J;let Vt=tt;tt=null,this.setClear(Vt)}},getReversed:function(){return st},setTest:function(J){J?K(r.DEPTH_TEST):mt(r.DEPTH_TEST)},setMask:function(J){at!==J&&!U&&(r.depthMask(J),at=J)},setFunc:function(J){if(st&&(J=Gy[J]),gt!==J){switch(J){case pc:r.depthFunc(r.NEVER);break;case mc:r.depthFunc(r.ALWAYS);break;case gc:r.depthFunc(r.LESS);break;case Ds:r.depthFunc(r.LEQUAL);break;case xc:r.depthFunc(r.EQUAL);break;case yc:r.depthFunc(r.GEQUAL);break;case vc:r.depthFunc(r.GREATER);break;case _c:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}gt=J}},setLocked:function(J){U=J},setClear:function(J){tt!==J&&(st&&(J=1-J),r.clearDepth(J),tt=J)},reset:function(){U=!1,at=null,gt=null,tt=null,st=!1}}}function n(){let U=!1,st=null,at=null,gt=null,tt=null,J=null,yt=null,Vt=null,ve=null;return{setTest:function(oe){U||(oe?K(r.STENCIL_TEST):mt(r.STENCIL_TEST))},setMask:function(oe){st!==oe&&!U&&(r.stencilMask(oe),st=oe)},setFunc:function(oe,wn,an){(at!==oe||gt!==wn||tt!==an)&&(r.stencilFunc(oe,wn,an),at=oe,gt=wn,tt=an)},setOp:function(oe,wn,an){(J!==oe||yt!==wn||Vt!==an)&&(r.stencilOp(oe,wn,an),J=oe,yt=wn,Vt=an)},setLocked:function(oe){U=oe},setClear:function(oe){ve!==oe&&(r.clearStencil(oe),ve=oe)},reset:function(){U=!1,st=null,at=null,gt=null,tt=null,J=null,yt=null,Vt=null,ve=null}}}let s=new e,o=new i,a=new n,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,y=!1,m=null,p=null,v=null,_=null,x=null,M=null,S=null,T=new jt(0,0,0),E=0,w=!1,b=null,C=null,P=null,L=null,z=null,F=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,$=0,H=r.getParameter(r.VERSION);H.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(H)[1]),O=$>=1):H.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),O=$>=2);let it=null,ht={},dt=r.getParameter(r.SCISSOR_BOX),Ot=r.getParameter(r.VIEWPORT),ee=new _e().fromArray(dt),pe=new _e().fromArray(Ot);function Zt(U,st,at,gt){let tt=new Uint8Array(4),J=r.createTexture();r.bindTexture(U,J),r.texParameteri(U,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(U,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let yt=0;yt<at;yt++)U===r.TEXTURE_3D||U===r.TEXTURE_2D_ARRAY?r.texImage3D(st,0,r.RGBA,1,1,gt,0,r.RGBA,r.UNSIGNED_BYTE,tt):r.texImage2D(st+yt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,tt);return J}let Z={};Z[r.TEXTURE_2D]=Zt(r.TEXTURE_2D,r.TEXTURE_2D,1),Z[r.TEXTURE_CUBE_MAP]=Zt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[r.TEXTURE_2D_ARRAY]=Zt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Z[r.TEXTURE_3D]=Zt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(r.DEPTH_TEST),o.setFunc(Ds),Dt(!1),vt(Yh),K(r.CULL_FACE),Ee(zn);function K(U){h[U]!==!0&&(r.enable(U),h[U]=!0)}function mt(U){h[U]!==!1&&(r.disable(U),h[U]=!1)}function Lt(U,st){return u[U]!==st?(r.bindFramebuffer(U,st),u[U]=st,U===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=st),U===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=st),!0):!1}function bt(U,st){let at=d,gt=!1;if(U){at=f.get(st),at===void 0&&(at=[],f.set(st,at));let tt=U.textures;if(at.length!==tt.length||at[0]!==r.COLOR_ATTACHMENT0){for(let J=0,yt=tt.length;J<yt;J++)at[J]=r.COLOR_ATTACHMENT0+J;at.length=tt.length,gt=!0}}else at[0]!==r.BACK&&(at[0]=r.BACK,gt=!0);gt&&r.drawBuffers(at)}function Jt(U){return g!==U?(r.useProgram(U),g=U,!0):!1}let Oe={[ns]:r.FUNC_ADD,[ed]:r.FUNC_SUBTRACT,[id]:r.FUNC_REVERSE_SUBTRACT};Oe[nd]=r.MIN,Oe[sd]=r.MAX;let N={[rd]:r.ZERO,[od]:r.ONE,[ad]:r.SRC_COLOR,[Wa]:r.SRC_ALPHA,[dd]:r.SRC_ALPHA_SATURATE,[ud]:r.DST_COLOR,[ld]:r.DST_ALPHA,[cd]:r.ONE_MINUS_SRC_COLOR,[qa]:r.ONE_MINUS_SRC_ALPHA,[fd]:r.ONE_MINUS_DST_COLOR,[hd]:r.ONE_MINUS_DST_ALPHA,[pd]:r.CONSTANT_COLOR,[md]:r.ONE_MINUS_CONSTANT_COLOR,[gd]:r.CONSTANT_ALPHA,[xd]:r.ONE_MINUS_CONSTANT_ALPHA};function Ee(U,st,at,gt,tt,J,yt,Vt,ve,oe){if(U===zn){y===!0&&(mt(r.BLEND),y=!1);return}if(y===!1&&(K(r.BLEND),y=!0),U!==td){if(U!==m||oe!==w){if((p!==ns||x!==ns)&&(r.blendEquation(r.FUNC_ADD),p=ns,x=ns),oe)switch(U){case Ls:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case No:r.blendFunc(r.ONE,r.ONE);break;case $h:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Jh:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Ls:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case No:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case $h:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}v=null,_=null,M=null,S=null,T.set(0,0,0),E=0,m=U,w=oe}return}tt=tt||st,J=J||at,yt=yt||gt,(st!==p||tt!==x)&&(r.blendEquationSeparate(Oe[st],Oe[tt]),p=st,x=tt),(at!==v||gt!==_||J!==M||yt!==S)&&(r.blendFuncSeparate(N[at],N[gt],N[J],N[yt]),v=at,_=gt,M=J,S=yt),(Vt.equals(T)===!1||ve!==E)&&(r.blendColor(Vt.r,Vt.g,Vt.b,ve),T.copy(Vt),E=ve),m=U,w=!1}function Ht(U,st){U.side===Be?mt(r.CULL_FACE):K(r.CULL_FACE);let at=U.side===je;st&&(at=!at),Dt(at),U.blending===Ls&&U.transparent===!1?Ee(zn):Ee(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),s.setMask(U.colorWrite);let gt=U.stencilWrite;a.setTest(gt),gt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),_t(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?K(r.SAMPLE_ALPHA_TO_COVERAGE):mt(r.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(U){b!==U&&(U?r.frontFace(r.CW):r.frontFace(r.CCW),b=U)}function vt(U){U!==Kf?(K(r.CULL_FACE),U!==C&&(U===Yh?r.cullFace(r.BACK):U===jf?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):mt(r.CULL_FACE),C=U}function Ae(U){U!==P&&(O&&r.lineWidth(U),P=U)}function _t(U,st,at){U?(K(r.POLYGON_OFFSET_FILL),(L!==st||z!==at)&&(r.polygonOffset(st,at),L=st,z=at)):mt(r.POLYGON_OFFSET_FILL)}function qt(U){U?K(r.SCISSOR_TEST):mt(r.SCISSOR_TEST)}function qe(U){U===void 0&&(U=r.TEXTURE0+F-1),it!==U&&(r.activeTexture(U),it=U)}function Ue(U,st,at){at===void 0&&(it===null?at=r.TEXTURE0+F-1:at=it);let gt=ht[at];gt===void 0&&(gt={type:void 0,texture:void 0},ht[at]=gt),(gt.type!==U||gt.texture!==st)&&(it!==at&&(r.activeTexture(at),it=at),r.bindTexture(U,st||Z[U]),gt.type=U,gt.texture=st)}function I(){let U=ht[it];U!==void 0&&U.type!==void 0&&(r.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function A(){try{r.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function V(){try{r.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Y(){try{r.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function j(){try{r.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function q(){try{r.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Tt(){try{r.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function rt(){try{r.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Mt(){try{r.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function St(){try{r.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function nt(){try{r.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ft(U){ee.equals(U)===!1&&(r.scissor(U.x,U.y,U.z,U.w),ee.copy(U))}function It(U){pe.equals(U)===!1&&(r.viewport(U.x,U.y,U.z,U.w),pe.copy(U))}function wt(U,st){let at=l.get(st);at===void 0&&(at=new WeakMap,l.set(st,at));let gt=at.get(U);gt===void 0&&(gt=r.getUniformBlockIndex(st,U.name),at.set(U,gt))}function lt(U,st){let gt=l.get(st).get(U);c.get(st)!==gt&&(r.uniformBlockBinding(st,gt,U.__bindingPointIndex),c.set(st,gt))}function Wt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},it=null,ht={},u={},f=new WeakMap,d=[],g=null,y=!1,m=null,p=null,v=null,_=null,x=null,M=null,S=null,T=new jt(0,0,0),E=0,w=!1,b=null,C=null,P=null,L=null,z=null,ee.set(0,0,r.canvas.width,r.canvas.height),pe.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:K,disable:mt,bindFramebuffer:Lt,drawBuffers:bt,useProgram:Jt,setBlending:Ee,setMaterial:Ht,setFlipSided:Dt,setCullFace:vt,setLineWidth:Ae,setPolygonOffset:_t,setScissorTest:qt,activeTexture:qe,bindTexture:Ue,unbindTexture:I,compressedTexImage2D:A,compressedTexImage3D:V,texImage2D:St,texImage3D:nt,updateUBOMapping:wt,uniformBlockBinding:lt,texStorage2D:rt,texStorage3D:Mt,texSubImage2D:Y,texSubImage3D:j,compressedTexSubImage2D:q,compressedTexSubImage3D:Tt,scissor:ft,viewport:It,reset:Wt}}function qy(r,t,e,i,n,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Rt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,A){return d?new OffscreenCanvas(I,A):bo("canvas")}function y(I,A,V){let Y=1,j=Ue(I);if((j.width>V||j.height>V)&&(Y=V/Math.max(j.width,j.height)),Y<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let q=Math.floor(Y*j.width),Tt=Math.floor(Y*j.height);u===void 0&&(u=g(q,Tt));let rt=A?g(q,Tt):u;return rt.width=q,rt.height=Tt,rt.getContext("2d").drawImage(I,0,0,q,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+q+"x"+Tt+")."),rt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){r.generateMipmap(I)}function v(I){return I.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?r.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function _(I,A,V,Y,j=!1){if(I!==null){if(r[I]!==void 0)return r[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let q=A;if(A===r.RED&&(V===r.FLOAT&&(q=r.R32F),V===r.HALF_FLOAT&&(q=r.R16F),V===r.UNSIGNED_BYTE&&(q=r.R8)),A===r.RED_INTEGER&&(V===r.UNSIGNED_BYTE&&(q=r.R8UI),V===r.UNSIGNED_SHORT&&(q=r.R16UI),V===r.UNSIGNED_INT&&(q=r.R32UI),V===r.BYTE&&(q=r.R8I),V===r.SHORT&&(q=r.R16I),V===r.INT&&(q=r.R32I)),A===r.RG&&(V===r.FLOAT&&(q=r.RG32F),V===r.HALF_FLOAT&&(q=r.RG16F),V===r.UNSIGNED_BYTE&&(q=r.RG8)),A===r.RG_INTEGER&&(V===r.UNSIGNED_BYTE&&(q=r.RG8UI),V===r.UNSIGNED_SHORT&&(q=r.RG16UI),V===r.UNSIGNED_INT&&(q=r.RG32UI),V===r.BYTE&&(q=r.RG8I),V===r.SHORT&&(q=r.RG16I),V===r.INT&&(q=r.RG32I)),A===r.RGB_INTEGER&&(V===r.UNSIGNED_BYTE&&(q=r.RGB8UI),V===r.UNSIGNED_SHORT&&(q=r.RGB16UI),V===r.UNSIGNED_INT&&(q=r.RGB32UI),V===r.BYTE&&(q=r.RGB8I),V===r.SHORT&&(q=r.RGB16I),V===r.INT&&(q=r.RGB32I)),A===r.RGBA_INTEGER&&(V===r.UNSIGNED_BYTE&&(q=r.RGBA8UI),V===r.UNSIGNED_SHORT&&(q=r.RGBA16UI),V===r.UNSIGNED_INT&&(q=r.RGBA32UI),V===r.BYTE&&(q=r.RGBA8I),V===r.SHORT&&(q=r.RGBA16I),V===r.INT&&(q=r.RGBA32I)),A===r.RGB&&(V===r.UNSIGNED_INT_5_9_9_9_REV&&(q=r.RGB9_E5),V===r.UNSIGNED_INT_10F_11F_11F_REV&&(q=r.R11F_G11F_B10F)),A===r.RGBA){let Tt=j?_o:te.getTransfer(Y);V===r.FLOAT&&(q=r.RGBA32F),V===r.HALF_FLOAT&&(q=r.RGBA16F),V===r.UNSIGNED_BYTE&&(q=Tt===ce?r.SRGB8_ALPHA8:r.RGBA8),V===r.UNSIGNED_SHORT_4_4_4_4&&(q=r.RGBA4),V===r.UNSIGNED_SHORT_5_5_5_1&&(q=r.RGB5_A1)}return(q===r.R16F||q===r.R32F||q===r.RG16F||q===r.RG32F||q===r.RGBA16F||q===r.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function x(I,A){let V;return I?A===null||A===un||A===Pr?V=r.DEPTH24_STENCIL8:A===pi?V=r.DEPTH32F_STENCIL8:A===Cr&&(V=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===un||A===Pr?V=r.DEPTH_COMPONENT24:A===pi?V=r.DEPTH_COMPONENT32F:A===Cr&&(V=r.DEPTH_COMPONENT16),V}function M(I,A){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==Je&&I.minFilter!==si?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function S(I){let A=I.target;A.removeEventListener("dispose",S),E(A),A.isVideoTexture&&h.delete(A)}function T(I){let A=I.target;A.removeEventListener("dispose",T),b(A)}function E(I){let A=i.get(I);if(A.__webglInit===void 0)return;let V=I.source,Y=f.get(V);if(Y){let j=Y[A.__cacheKey];j.usedTimes--,j.usedTimes===0&&w(I),Object.keys(Y).length===0&&f.delete(V)}i.remove(I)}function w(I){let A=i.get(I);r.deleteTexture(A.__webglTexture);let V=I.source,Y=f.get(V);delete Y[A.__cacheKey],o.memory.textures--}function b(I){let A=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(A.__webglFramebuffer[Y]))for(let j=0;j<A.__webglFramebuffer[Y].length;j++)r.deleteFramebuffer(A.__webglFramebuffer[Y][j]);else r.deleteFramebuffer(A.__webglFramebuffer[Y]);A.__webglDepthbuffer&&r.deleteRenderbuffer(A.__webglDepthbuffer[Y])}else{if(Array.isArray(A.__webglFramebuffer))for(let Y=0;Y<A.__webglFramebuffer.length;Y++)r.deleteFramebuffer(A.__webglFramebuffer[Y]);else r.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&r.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&r.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let Y=0;Y<A.__webglColorRenderbuffer.length;Y++)A.__webglColorRenderbuffer[Y]&&r.deleteRenderbuffer(A.__webglColorRenderbuffer[Y]);A.__webglDepthRenderbuffer&&r.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let V=I.textures;for(let Y=0,j=V.length;Y<j;Y++){let q=i.get(V[Y]);q.__webglTexture&&(r.deleteTexture(q.__webglTexture),o.memory.textures--),i.remove(V[Y])}i.remove(I)}let C=0;function P(){C=0}function L(){let I=C;return I>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+n.maxTextures),C+=1,I}function z(I){let A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function F(I,A){let V=i.get(I);if(I.isVideoTexture&&qt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&V.__version!==I.version){let Y=I.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(V,I,A);return}}else I.isExternalTexture&&(V.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,V.__webglTexture,r.TEXTURE0+A)}function O(I,A){let V=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){Z(V,I,A);return}e.bindTexture(r.TEXTURE_2D_ARRAY,V.__webglTexture,r.TEXTURE0+A)}function $(I,A){let V=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){Z(V,I,A);return}e.bindTexture(r.TEXTURE_3D,V.__webglTexture,r.TEXTURE0+A)}function H(I,A){let V=i.get(I);if(I.version>0&&V.__version!==I.version){K(V,I,A);return}e.bindTexture(r.TEXTURE_CUBE_MAP,V.__webglTexture,r.TEXTURE0+A)}let it={[br]:r.REPEAT,[is]:r.CLAMP_TO_EDGE,[Xa]:r.MIRRORED_REPEAT},ht={[Je]:r.NEAREST,[Ad]:r.NEAREST_MIPMAP_NEAREST,[Fo]:r.NEAREST_MIPMAP_LINEAR,[si]:r.LINEAR,[Sc]:r.LINEAR_MIPMAP_NEAREST,[hn]:r.LINEAR_MIPMAP_LINEAR},dt={[Ld]:r.NEVER,[Bd]:r.ALWAYS,[Dd]:r.LESS,[ou]:r.LEQUAL,[zd]:r.EQUAL,[Fd]:r.GEQUAL,[Nd]:r.GREATER,[Ud]:r.NOTEQUAL};function Ot(I,A){if(A.type===pi&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===si||A.magFilter===Sc||A.magFilter===Fo||A.magFilter===hn||A.minFilter===si||A.minFilter===Sc||A.minFilter===Fo||A.minFilter===hn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(I,r.TEXTURE_WRAP_S,it[A.wrapS]),r.texParameteri(I,r.TEXTURE_WRAP_T,it[A.wrapT]),(I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY)&&r.texParameteri(I,r.TEXTURE_WRAP_R,it[A.wrapR]),r.texParameteri(I,r.TEXTURE_MAG_FILTER,ht[A.magFilter]),r.texParameteri(I,r.TEXTURE_MIN_FILTER,ht[A.minFilter]),A.compareFunction&&(r.texParameteri(I,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(I,r.TEXTURE_COMPARE_FUNC,dt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Je||A.minFilter!==Fo&&A.minFilter!==hn||A.type===pi&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");r.texParameterf(I,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,n.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function ee(I,A){let V=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",S));let Y=A.source,j=f.get(Y);j===void 0&&(j={},f.set(Y,j));let q=z(A);if(q!==I.__cacheKey){j[q]===void 0&&(j[q]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,V=!0),j[q].usedTimes++;let Tt=j[I.__cacheKey];Tt!==void 0&&(j[I.__cacheKey].usedTimes--,Tt.usedTimes===0&&w(A)),I.__cacheKey=q,I.__webglTexture=j[q].texture}return V}function pe(I,A,V){return Math.floor(Math.floor(I/V)/A)}function Zt(I,A,V,Y){let q=I.updateRanges;if(q.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,A.width,A.height,V,Y,A.data);else{q.sort((nt,ft)=>nt.start-ft.start);let Tt=0;for(let nt=1;nt<q.length;nt++){let ft=q[Tt],It=q[nt],wt=ft.start+ft.count,lt=pe(It.start,A.width,4),Wt=pe(ft.start,A.width,4);It.start<=wt+1&&lt===Wt&&pe(It.start+It.count-1,A.width,4)===lt?ft.count=Math.max(ft.count,It.start+It.count-ft.start):(++Tt,q[Tt]=It)}q.length=Tt+1;let rt=r.getParameter(r.UNPACK_ROW_LENGTH),Mt=r.getParameter(r.UNPACK_SKIP_PIXELS),St=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,A.width);for(let nt=0,ft=q.length;nt<ft;nt++){let It=q[nt],wt=Math.floor(It.start/4),lt=Math.ceil(It.count/4),Wt=wt%A.width,U=Math.floor(wt/A.width),st=lt,at=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,Wt),r.pixelStorei(r.UNPACK_SKIP_ROWS,U),e.texSubImage2D(r.TEXTURE_2D,0,Wt,U,st,at,V,Y,A.data)}I.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,rt),r.pixelStorei(r.UNPACK_SKIP_PIXELS,Mt),r.pixelStorei(r.UNPACK_SKIP_ROWS,St)}}function Z(I,A,V){let Y=r.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Y=r.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Y=r.TEXTURE_3D);let j=ee(I,A),q=A.source;e.bindTexture(Y,I.__webglTexture,r.TEXTURE0+V);let Tt=i.get(q);if(q.version!==Tt.__version||j===!0){e.activeTexture(r.TEXTURE0+V);let rt=te.getPrimaries(te.workingColorSpace),Mt=A.colorSpace===Un?null:te.getPrimaries(A.colorSpace),St=A.colorSpace===Un||rt===Mt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,A.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,A.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let nt=y(A.image,!1,n.maxTextureSize);nt=qe(A,nt);let ft=s.convert(A.format,A.colorSpace),It=s.convert(A.type),wt=_(A.internalFormat,ft,It,A.colorSpace,A.isVideoTexture);Ot(Y,A);let lt,Wt=A.mipmaps,U=A.isVideoTexture!==!0,st=Tt.__version===void 0||j===!0,at=q.dataReady,gt=M(A,nt);if(A.isDepthTexture)wt=x(A.format===Ir,A.type),st&&(U?e.texStorage2D(r.TEXTURE_2D,1,wt,nt.width,nt.height):e.texImage2D(r.TEXTURE_2D,0,wt,nt.width,nt.height,0,ft,It,null));else if(A.isDataTexture)if(Wt.length>0){U&&st&&e.texStorage2D(r.TEXTURE_2D,gt,wt,Wt[0].width,Wt[0].height);for(let tt=0,J=Wt.length;tt<J;tt++)lt=Wt[tt],U?at&&e.texSubImage2D(r.TEXTURE_2D,tt,0,0,lt.width,lt.height,ft,It,lt.data):e.texImage2D(r.TEXTURE_2D,tt,wt,lt.width,lt.height,0,ft,It,lt.data);A.generateMipmaps=!1}else U?(st&&e.texStorage2D(r.TEXTURE_2D,gt,wt,nt.width,nt.height),at&&Zt(A,nt,ft,It)):e.texImage2D(r.TEXTURE_2D,0,wt,nt.width,nt.height,0,ft,It,nt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){U&&st&&e.texStorage3D(r.TEXTURE_2D_ARRAY,gt,wt,Wt[0].width,Wt[0].height,nt.depth);for(let tt=0,J=Wt.length;tt<J;tt++)if(lt=Wt[tt],A.format!==ai)if(ft!==null)if(U){if(at)if(A.layerUpdates.size>0){let yt=uu(lt.width,lt.height,A.format,A.type);for(let Vt of A.layerUpdates){let ve=lt.data.subarray(Vt*yt/lt.data.BYTES_PER_ELEMENT,(Vt+1)*yt/lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,tt,0,0,Vt,lt.width,lt.height,1,ft,ve)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,tt,0,0,0,lt.width,lt.height,nt.depth,ft,lt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,tt,wt,lt.width,lt.height,nt.depth,0,lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?at&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,tt,0,0,0,lt.width,lt.height,nt.depth,ft,It,lt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,tt,wt,lt.width,lt.height,nt.depth,0,ft,It,lt.data)}else{U&&st&&e.texStorage2D(r.TEXTURE_2D,gt,wt,Wt[0].width,Wt[0].height);for(let tt=0,J=Wt.length;tt<J;tt++)lt=Wt[tt],A.format!==ai?ft!==null?U?at&&e.compressedTexSubImage2D(r.TEXTURE_2D,tt,0,0,lt.width,lt.height,ft,lt.data):e.compressedTexImage2D(r.TEXTURE_2D,tt,wt,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?at&&e.texSubImage2D(r.TEXTURE_2D,tt,0,0,lt.width,lt.height,ft,It,lt.data):e.texImage2D(r.TEXTURE_2D,tt,wt,lt.width,lt.height,0,ft,It,lt.data)}else if(A.isDataArrayTexture)if(U){if(st&&e.texStorage3D(r.TEXTURE_2D_ARRAY,gt,wt,nt.width,nt.height,nt.depth),at)if(A.layerUpdates.size>0){let tt=uu(nt.width,nt.height,A.format,A.type);for(let J of A.layerUpdates){let yt=nt.data.subarray(J*tt/nt.data.BYTES_PER_ELEMENT,(J+1)*tt/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,J,nt.width,nt.height,1,ft,It,yt)}A.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,ft,It,nt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,wt,nt.width,nt.height,nt.depth,0,ft,It,nt.data);else if(A.isData3DTexture)U?(st&&e.texStorage3D(r.TEXTURE_3D,gt,wt,nt.width,nt.height,nt.depth),at&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,ft,It,nt.data)):e.texImage3D(r.TEXTURE_3D,0,wt,nt.width,nt.height,nt.depth,0,ft,It,nt.data);else if(A.isFramebufferTexture){if(st)if(U)e.texStorage2D(r.TEXTURE_2D,gt,wt,nt.width,nt.height);else{let tt=nt.width,J=nt.height;for(let yt=0;yt<gt;yt++)e.texImage2D(r.TEXTURE_2D,yt,wt,tt,J,0,ft,It,null),tt>>=1,J>>=1}}else if(Wt.length>0){if(U&&st){let tt=Ue(Wt[0]);e.texStorage2D(r.TEXTURE_2D,gt,wt,tt.width,tt.height)}for(let tt=0,J=Wt.length;tt<J;tt++)lt=Wt[tt],U?at&&e.texSubImage2D(r.TEXTURE_2D,tt,0,0,ft,It,lt):e.texImage2D(r.TEXTURE_2D,tt,wt,ft,It,lt);A.generateMipmaps=!1}else if(U){if(st){let tt=Ue(nt);e.texStorage2D(r.TEXTURE_2D,gt,wt,tt.width,tt.height)}at&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,ft,It,nt)}else e.texImage2D(r.TEXTURE_2D,0,wt,ft,It,nt);m(A)&&p(Y),Tt.__version=q.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function K(I,A,V){if(A.image.length!==6)return;let Y=ee(I,A),j=A.source;e.bindTexture(r.TEXTURE_CUBE_MAP,I.__webglTexture,r.TEXTURE0+V);let q=i.get(j);if(j.version!==q.__version||Y===!0){e.activeTexture(r.TEXTURE0+V);let Tt=te.getPrimaries(te.workingColorSpace),rt=A.colorSpace===Un?null:te.getPrimaries(A.colorSpace),Mt=A.colorSpace===Un||Tt===rt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,A.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,A.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let St=A.isCompressedTexture||A.image[0].isCompressedTexture,nt=A.image[0]&&A.image[0].isDataTexture,ft=[];for(let J=0;J<6;J++)!St&&!nt?ft[J]=y(A.image[J],!0,n.maxCubemapSize):ft[J]=nt?A.image[J].image:A.image[J],ft[J]=qe(A,ft[J]);let It=ft[0],wt=s.convert(A.format,A.colorSpace),lt=s.convert(A.type),Wt=_(A.internalFormat,wt,lt,A.colorSpace),U=A.isVideoTexture!==!0,st=q.__version===void 0||Y===!0,at=j.dataReady,gt=M(A,It);Ot(r.TEXTURE_CUBE_MAP,A);let tt;if(St){U&&st&&e.texStorage2D(r.TEXTURE_CUBE_MAP,gt,Wt,It.width,It.height);for(let J=0;J<6;J++){tt=ft[J].mipmaps;for(let yt=0;yt<tt.length;yt++){let Vt=tt[yt];A.format!==ai?wt!==null?U?at&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt,0,0,Vt.width,Vt.height,wt,Vt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt,Wt,Vt.width,Vt.height,0,Vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt,0,0,Vt.width,Vt.height,wt,lt,Vt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt,Wt,Vt.width,Vt.height,0,wt,lt,Vt.data)}}}else{if(tt=A.mipmaps,U&&st){tt.length>0&&gt++;let J=Ue(ft[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,gt,Wt,J.width,J.height)}for(let J=0;J<6;J++)if(nt){U?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,ft[J].width,ft[J].height,wt,lt,ft[J].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Wt,ft[J].width,ft[J].height,0,wt,lt,ft[J].data);for(let yt=0;yt<tt.length;yt++){let ve=tt[yt].image[J].image;U?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt+1,0,0,ve.width,ve.height,wt,lt,ve.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt+1,Wt,ve.width,ve.height,0,wt,lt,ve.data)}}else{U?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,wt,lt,ft[J]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Wt,wt,lt,ft[J]);for(let yt=0;yt<tt.length;yt++){let Vt=tt[yt];U?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt+1,0,0,wt,lt,Vt.image[J]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt+1,Wt,wt,lt,Vt.image[J])}}}m(A)&&p(r.TEXTURE_CUBE_MAP),q.__version=j.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function mt(I,A,V,Y,j,q){let Tt=s.convert(V.format,V.colorSpace),rt=s.convert(V.type),Mt=_(V.internalFormat,Tt,rt,V.colorSpace),St=i.get(A),nt=i.get(V);if(nt.__renderTarget=A,!St.__hasExternalTextures){let ft=Math.max(1,A.width>>q),It=Math.max(1,A.height>>q);j===r.TEXTURE_3D||j===r.TEXTURE_2D_ARRAY?e.texImage3D(j,q,Mt,ft,It,A.depth,0,Tt,rt,null):e.texImage2D(j,q,Mt,ft,It,0,Tt,rt,null)}e.bindFramebuffer(r.FRAMEBUFFER,I),_t(A)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Y,j,nt.__webglTexture,0,Ae(A)):(j===r.TEXTURE_2D||j>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,Y,j,nt.__webglTexture,q),e.bindFramebuffer(r.FRAMEBUFFER,null)}function Lt(I,A,V){if(r.bindRenderbuffer(r.RENDERBUFFER,I),A.depthBuffer){let Y=A.depthTexture,j=Y&&Y.isDepthTexture?Y.type:null,q=x(A.stencilBuffer,j),Tt=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,rt=Ae(A);_t(A)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,rt,q,A.width,A.height):V?r.renderbufferStorageMultisample(r.RENDERBUFFER,rt,q,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,q,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Tt,r.RENDERBUFFER,I)}else{let Y=A.textures;for(let j=0;j<Y.length;j++){let q=Y[j],Tt=s.convert(q.format,q.colorSpace),rt=s.convert(q.type),Mt=_(q.internalFormat,Tt,rt,q.colorSpace),St=Ae(A);V&&_t(A)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,St,Mt,A.width,A.height):_t(A)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,St,Mt,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,Mt,A.width,A.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function bt(I,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=i.get(A.depthTexture);Y.__renderTarget=A,(!Y.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),F(A.depthTexture,0);let j=Y.__webglTexture,q=Ae(A);if(A.depthTexture.format===Sr)_t(A)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,j,0,q):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,j,0);else if(A.depthTexture.format===Ir)_t(A)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,j,0,q):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Jt(I){let A=i.get(I),V=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){let Y=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Y){let j=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Y.removeEventListener("dispose",j)};Y.addEventListener("dispose",j),A.__depthDisposeCallback=j}A.__boundDepthTexture=Y}if(I.depthTexture&&!A.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let Y=I.texture.mipmaps;Y&&Y.length>0?bt(A.__webglFramebuffer[0],I):bt(A.__webglFramebuffer,I)}else if(V){A.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer[Y]),A.__webglDepthbuffer[Y]===void 0)A.__webglDepthbuffer[Y]=r.createRenderbuffer(),Lt(A.__webglDepthbuffer[Y],I,!1);else{let j=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,q=A.__webglDepthbuffer[Y];r.bindRenderbuffer(r.RENDERBUFFER,q),r.framebufferRenderbuffer(r.FRAMEBUFFER,j,r.RENDERBUFFER,q)}}else{let Y=I.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=r.createRenderbuffer(),Lt(A.__webglDepthbuffer,I,!1);else{let j=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,q=A.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,q),r.framebufferRenderbuffer(r.FRAMEBUFFER,j,r.RENDERBUFFER,q)}}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Oe(I,A,V){let Y=i.get(I);A!==void 0&&mt(Y.__webglFramebuffer,I,I.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),V!==void 0&&Jt(I)}function N(I){let A=I.texture,V=i.get(I),Y=i.get(A);I.addEventListener("dispose",T);let j=I.textures,q=I.isWebGLCubeRenderTarget===!0,Tt=j.length>1;if(Tt||(Y.__webglTexture===void 0&&(Y.__webglTexture=r.createTexture()),Y.__version=A.version,o.memory.textures++),q){V.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(A.mipmaps&&A.mipmaps.length>0){V.__webglFramebuffer[rt]=[];for(let Mt=0;Mt<A.mipmaps.length;Mt++)V.__webglFramebuffer[rt][Mt]=r.createFramebuffer()}else V.__webglFramebuffer[rt]=r.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){V.__webglFramebuffer=[];for(let rt=0;rt<A.mipmaps.length;rt++)V.__webglFramebuffer[rt]=r.createFramebuffer()}else V.__webglFramebuffer=r.createFramebuffer();if(Tt)for(let rt=0,Mt=j.length;rt<Mt;rt++){let St=i.get(j[rt]);St.__webglTexture===void 0&&(St.__webglTexture=r.createTexture(),o.memory.textures++)}if(I.samples>0&&_t(I)===!1){V.__webglMultisampledFramebuffer=r.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let rt=0;rt<j.length;rt++){let Mt=j[rt];V.__webglColorRenderbuffer[rt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,V.__webglColorRenderbuffer[rt]);let St=s.convert(Mt.format,Mt.colorSpace),nt=s.convert(Mt.type),ft=_(Mt.internalFormat,St,nt,Mt.colorSpace,I.isXRRenderTarget===!0),It=Ae(I);r.renderbufferStorageMultisample(r.RENDERBUFFER,It,ft,I.width,I.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+rt,r.RENDERBUFFER,V.__webglColorRenderbuffer[rt])}r.bindRenderbuffer(r.RENDERBUFFER,null),I.depthBuffer&&(V.__webglDepthRenderbuffer=r.createRenderbuffer(),Lt(V.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(q){e.bindTexture(r.TEXTURE_CUBE_MAP,Y.__webglTexture),Ot(r.TEXTURE_CUBE_MAP,A);for(let rt=0;rt<6;rt++)if(A.mipmaps&&A.mipmaps.length>0)for(let Mt=0;Mt<A.mipmaps.length;Mt++)mt(V.__webglFramebuffer[rt][Mt],I,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Mt);else mt(V.__webglFramebuffer[rt],I,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);m(A)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let rt=0,Mt=j.length;rt<Mt;rt++){let St=j[rt],nt=i.get(St),ft=r.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ft=I.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(ft,nt.__webglTexture),Ot(ft,St),mt(V.__webglFramebuffer,I,St,r.COLOR_ATTACHMENT0+rt,ft,0),m(St)&&p(ft)}e.unbindTexture()}else{let rt=r.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(rt=I.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(rt,Y.__webglTexture),Ot(rt,A),A.mipmaps&&A.mipmaps.length>0)for(let Mt=0;Mt<A.mipmaps.length;Mt++)mt(V.__webglFramebuffer[Mt],I,A,r.COLOR_ATTACHMENT0,rt,Mt);else mt(V.__webglFramebuffer,I,A,r.COLOR_ATTACHMENT0,rt,0);m(A)&&p(rt),e.unbindTexture()}I.depthBuffer&&Jt(I)}function Ee(I){let A=I.textures;for(let V=0,Y=A.length;V<Y;V++){let j=A[V];if(m(j)){let q=v(I),Tt=i.get(j).__webglTexture;e.bindTexture(q,Tt),p(q),e.unbindTexture()}}}let Ht=[],Dt=[];function vt(I){if(I.samples>0){if(_t(I)===!1){let A=I.textures,V=I.width,Y=I.height,j=r.COLOR_BUFFER_BIT,q=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Tt=i.get(I),rt=A.length>1;if(rt)for(let St=0;St<A.length;St++)e.bindFramebuffer(r.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+St,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,Tt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+St,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer);let Mt=I.texture.mipmaps;Mt&&Mt.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let St=0;St<A.length;St++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(j|=r.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(j|=r.STENCIL_BUFFER_BIT)),rt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Tt.__webglColorRenderbuffer[St]);let nt=i.get(A[St]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,nt,0)}r.blitFramebuffer(0,0,V,Y,0,0,V,Y,j,r.NEAREST),c===!0&&(Ht.length=0,Dt.length=0,Ht.push(r.COLOR_ATTACHMENT0+St),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Ht.push(q),Dt.push(q),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,Dt)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Ht))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),rt)for(let St=0;St<A.length;St++){e.bindFramebuffer(r.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+St,r.RENDERBUFFER,Tt.__webglColorRenderbuffer[St]);let nt=i.get(A[St]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,Tt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+St,r.TEXTURE_2D,nt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let A=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[A])}}}function Ae(I){return Math.min(n.maxSamples,I.samples)}function _t(I){let A=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function qt(I){let A=o.render.frame;h.get(I)!==A&&(h.set(I,A),I.update())}function qe(I,A){let V=I.colorSpace,Y=I.format,j=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||V!==In&&V!==Un&&(te.getTransfer(V)===ce?(Y!==ai||j!==Hi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),A}function Ue(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=P,this.setTexture2D=F,this.setTexture2DArray=O,this.setTexture3D=$,this.setTextureCube=H,this.rebindTextures=Oe,this.setupRenderTarget=N,this.updateRenderTargetMipmap=Ee,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=Jt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=_t}function Xy(r,t){function e(i,n=Un){let s,o=te.getTransfer(n);if(i===Hi)return r.UNSIGNED_BYTE;if(i===Tc)return r.UNSIGNED_SHORT_4_4_4_4;if(i===Ec)return r.UNSIGNED_SHORT_5_5_5_1;if(i===eu)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===iu)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===Qh)return r.BYTE;if(i===tu)return r.SHORT;if(i===Cr)return r.UNSIGNED_SHORT;if(i===wc)return r.INT;if(i===un)return r.UNSIGNED_INT;if(i===pi)return r.FLOAT;if(i===cs)return r.HALF_FLOAT;if(i===nu)return r.ALPHA;if(i===su)return r.RGB;if(i===ai)return r.RGBA;if(i===Sr)return r.DEPTH_COMPONENT;if(i===Ir)return r.DEPTH_STENCIL;if(i===Ac)return r.RED;if(i===Rc)return r.RED_INTEGER;if(i===ru)return r.RG;if(i===Cc)return r.RG_INTEGER;if(i===Pc)return r.RGBA_INTEGER;if(i===Bo||i===ko||i===Oo||i===Vo)if(o===ce)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Bo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ko)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Oo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Vo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Bo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ko)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Oo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Vo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ic||i===Lc||i===Dc||i===zc)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ic)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Lc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Dc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===zc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Nc||i===Uc||i===Fc)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Nc||i===Uc)return o===ce?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Fc)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Bc||i===kc||i===Oc||i===Vc||i===Hc||i===Gc||i===Wc||i===qc||i===Xc||i===Yc||i===Zc||i===$c||i===Jc||i===Kc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Bc)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===kc)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Oc)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Vc)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Hc)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Gc)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Wc)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===qc)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Xc)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Yc)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Zc)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===$c)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Jc)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Kc)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===jc||i===Qc||i===tl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===jc)return o===ce?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Qc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===tl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===el||i===il||i===nl||i===sl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===el)return s.COMPRESSED_RED_RGTC1_EXT;if(i===il)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===nl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===sl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Pr?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:e}}var Yy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zy=`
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

}`,wu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Lo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new $e({vertexShader:Yy,fragmentShader:Zy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ge(new cn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Tu=class extends Ln{constructor(t,e){super();let i=this,n=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,y=typeof XRWebGLBinding<"u",m=new wu,p={},v=e.getContextAttributes(),_=null,x=null,M=[],S=[],T=new Rt,E=null,w=new Ye;w.viewport=new _e;let b=new Ye;b.viewport=new _e;let C=[w,b],P=new dc,L=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let K=M[Z];return K===void 0&&(K=new Ar,M[Z]=K),K.getTargetRaySpace()},this.getControllerGrip=function(Z){let K=M[Z];return K===void 0&&(K=new Ar,M[Z]=K),K.getGripSpace()},this.getHand=function(Z){let K=M[Z];return K===void 0&&(K=new Ar,M[Z]=K),K.getHandSpace()};function F(Z){let K=S.indexOf(Z.inputSource);if(K===-1)return;let mt=M[K];mt!==void 0&&(mt.update(Z.inputSource,Z.frame,l||o),mt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function O(){n.removeEventListener("select",F),n.removeEventListener("selectstart",F),n.removeEventListener("selectend",F),n.removeEventListener("squeeze",F),n.removeEventListener("squeezestart",F),n.removeEventListener("squeezeend",F),n.removeEventListener("end",O),n.removeEventListener("inputsourceschange",$);for(let Z=0;Z<M.length;Z++){let K=S[Z];K!==null&&(S[Z]=null,M[Z].disconnect(K))}L=null,z=null,m.reset();for(let Z in p)delete p[Z];t.setRenderTarget(_),d=null,f=null,u=null,n=null,x=null,Zt.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(Z){if(n=Z,n!==null){if(_=t.getRenderTarget(),n.addEventListener("select",F),n.addEventListener("selectstart",F),n.addEventListener("selectend",F),n.addEventListener("squeeze",F),n.addEventListener("squeezestart",F),n.addEventListener("squeezeend",F),n.addEventListener("end",O),n.addEventListener("inputsourceschange",$),v.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(T),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,Lt=null,bt=null;v.depth&&(bt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=v.stencil?Ir:Sr,Lt=v.stencil?Pr:un);let Jt={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(Jt),n.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new Ii(f.textureWidth,f.textureHeight,{format:ai,type:Hi,depthTexture:new Us(f.textureWidth,f.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let mt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(n,e,mt),n.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Ii(d.framebufferWidth,d.framebufferHeight,{format:ai,type:Hi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await n.requestReferenceSpace(a),Zt.setContext(n),Zt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function $(Z){for(let K=0;K<Z.removed.length;K++){let mt=Z.removed[K],Lt=S.indexOf(mt);Lt>=0&&(S[Lt]=null,M[Lt].disconnect(mt))}for(let K=0;K<Z.added.length;K++){let mt=Z.added[K],Lt=S.indexOf(mt);if(Lt===-1){for(let Jt=0;Jt<M.length;Jt++)if(Jt>=S.length){S.push(mt),Lt=Jt;break}else if(S[Jt]===null){S[Jt]=mt,Lt=Jt;break}if(Lt===-1)break}let bt=M[Lt];bt&&bt.connect(mt)}}let H=new D,it=new D;function ht(Z,K,mt){H.setFromMatrixPosition(K.matrixWorld),it.setFromMatrixPosition(mt.matrixWorld);let Lt=H.distanceTo(it),bt=K.projectionMatrix.elements,Jt=mt.projectionMatrix.elements,Oe=bt[14]/(bt[10]-1),N=bt[14]/(bt[10]+1),Ee=(bt[9]+1)/bt[5],Ht=(bt[9]-1)/bt[5],Dt=(bt[8]-1)/bt[0],vt=(Jt[8]+1)/Jt[0],Ae=Oe*Dt,_t=Oe*vt,qt=Lt/(-Dt+vt),qe=qt*-Dt;if(K.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(qe),Z.translateZ(qt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),bt[10]===-1)Z.projectionMatrix.copy(K.projectionMatrix),Z.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let Ue=Oe+qt,I=N+qt,A=Ae-qe,V=_t+(Lt-qe),Y=Ee*N/I*Ue,j=Ht*N/I*Ue;Z.projectionMatrix.makePerspective(A,V,Y,j,Ue,I),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function dt(Z,K){K===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(K.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(n===null)return;let K=Z.near,mt=Z.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(mt=m.depthFar)),P.near=b.near=w.near=K,P.far=b.far=w.far=mt,(L!==P.near||z!==P.far)&&(n.updateRenderState({depthNear:P.near,depthFar:P.far}),L=P.near,z=P.far),P.layers.mask=Z.layers.mask|6,w.layers.mask=P.layers.mask&3,b.layers.mask=P.layers.mask&5;let Lt=Z.parent,bt=P.cameras;dt(P,Lt);for(let Jt=0;Jt<bt.length;Jt++)dt(bt[Jt],Lt);bt.length===2?ht(P,w,b):P.projectionMatrix.copy(w.projectionMatrix),Ot(Z,P,Lt)};function Ot(Z,K,mt){mt===null?Z.matrix.copy(K.matrixWorld):(Z.matrix.copy(mt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(K.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(K.projectionMatrix),Z.projectionMatrixInverse.copy(K.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Za*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Z){c=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(Z){return p[Z]};let ee=null;function pe(Z,K){if(h=K.getViewerPose(l||o),g=K,h!==null){let mt=h.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let Lt=!1;mt.length!==P.cameras.length&&(P.cameras.length=0,Lt=!0);for(let N=0;N<mt.length;N++){let Ee=mt[N],Ht=null;if(d!==null)Ht=d.getViewport(Ee);else{let vt=u.getViewSubImage(f,Ee);Ht=vt.viewport,N===0&&(t.setRenderTargetTextures(x,vt.colorTexture,vt.depthStencilTexture),t.setRenderTarget(x))}let Dt=C[N];Dt===void 0&&(Dt=new Ye,Dt.layers.enable(N),Dt.viewport=new _e,C[N]=Dt),Dt.matrix.fromArray(Ee.transform.matrix),Dt.matrix.decompose(Dt.position,Dt.quaternion,Dt.scale),Dt.projectionMatrix.fromArray(Ee.projectionMatrix),Dt.projectionMatrixInverse.copy(Dt.projectionMatrix).invert(),Dt.viewport.set(Ht.x,Ht.y,Ht.width,Ht.height),N===0&&(P.matrix.copy(Dt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Lt===!0&&P.cameras.push(Dt)}let bt=n.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&y){u=i.getBinding();let N=u.getDepthInformation(mt[0]);N&&N.isValid&&N.texture&&m.init(N,n.renderState)}if(bt&&bt.includes("camera-access")&&y){t.state.unbindTexture(),u=i.getBinding();for(let N=0;N<mt.length;N++){let Ee=mt[N].camera;if(Ee){let Ht=p[Ee];Ht||(Ht=new Lo,p[Ee]=Ht);let Dt=u.getCameraImage(Ee);Ht.sourceTexture=Dt}}}}for(let mt=0;mt<M.length;mt++){let Lt=S[mt],bt=M[mt];Lt!==null&&bt!==void 0&&bt.update(Lt,K,l||o)}ee&&ee(Z,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),g=null}let Zt=new dp;Zt.setAnimationLoop(pe),this.setAnimationLoop=function(Z){ee=Z},this.dispose=function(){}}},Hs=new oi,$y=new Ut;function Jy(r,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,cu(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function n(m,p,v,_,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,x)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),y(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,v,_):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===je&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===je&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p),_=v.envMap,x=v.envMapRotation;_&&(m.envMap.value=_,Hs.copy(x),Hs.x*=-1,Hs.y*=-1,Hs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Hs.y*=-1,Hs.z*=-1),m.envMapRotation.value.setFromMatrix4($y.makeRotationFromEuler(Hs)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===je&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Ky(r,t,e,i){let n={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,_){let x=_.program;i.uniformBlockBinding(v,x)}function l(v,_){let x=n[v.id];x===void 0&&(g(v),x=h(v),n[v.id]=x,v.addEventListener("dispose",m));let M=_.program;i.updateUBOMapping(v,M);let S=t.render.frame;s[v.id]!==S&&(f(v),s[v.id]=S)}function h(v){let _=u();v.__bindingPointIndex=_;let x=r.createBuffer(),M=v.__size,S=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,x),r.bufferData(r.UNIFORM_BUFFER,M,S),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,_,x),x}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let _=n[v.id],x=v.uniforms,M=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,_);for(let S=0,T=x.length;S<T;S++){let E=Array.isArray(x[S])?x[S]:[x[S]];for(let w=0,b=E.length;w<b;w++){let C=E[w];if(d(C,S,w,M)===!0){let P=C.__offset,L=Array.isArray(C.value)?C.value:[C.value],z=0;for(let F=0;F<L.length;F++){let O=L[F],$=y(O);typeof O=="number"||typeof O=="boolean"?(C.__data[0]=O,r.bufferSubData(r.UNIFORM_BUFFER,P+z,C.__data)):O.isMatrix3?(C.__data[0]=O.elements[0],C.__data[1]=O.elements[1],C.__data[2]=O.elements[2],C.__data[3]=0,C.__data[4]=O.elements[3],C.__data[5]=O.elements[4],C.__data[6]=O.elements[5],C.__data[7]=0,C.__data[8]=O.elements[6],C.__data[9]=O.elements[7],C.__data[10]=O.elements[8],C.__data[11]=0):(O.toArray(C.__data,z),z+=$.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,P,C.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(v,_,x,M){let S=v.value,T=_+"_"+x;if(M[T]===void 0)return typeof S=="number"||typeof S=="boolean"?M[T]=S:M[T]=S.clone(),!0;{let E=M[T];if(typeof S=="number"||typeof S=="boolean"){if(E!==S)return M[T]=S,!0}else if(E.equals(S)===!1)return E.copy(S),!0}return!1}function g(v){let _=v.uniforms,x=0,M=16;for(let T=0,E=_.length;T<E;T++){let w=Array.isArray(_[T])?_[T]:[_[T]];for(let b=0,C=w.length;b<C;b++){let P=w[b],L=Array.isArray(P.value)?P.value:[P.value];for(let z=0,F=L.length;z<F;z++){let O=L[z],$=y(O),H=x%M,it=H%$.boundary,ht=H+it;x+=it,ht!==0&&M-ht<$.storage&&(x+=M-ht),P.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=x,x+=$.storage}}}let S=x%M;return S>0&&(x+=M-S),v.__size=x,v.__cache={},this}function y(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function m(v){let _=v.target;_.removeEventListener("dispose",m);let x=o.indexOf(_.__bindingPointIndex);o.splice(x,1),r.deleteBuffer(n[_.id]),delete n[_.id],delete s[_.id]}function p(){for(let v in n)r.deleteBuffer(n[v]);o=[],n={},s={}}return{bind:c,update:l,dispose:p}}var ll=class{constructor(t={}){let{canvas:e=kd(),context:i=null,depth:n=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),y=new Int32Array(4),m=null,p=null,v=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Nn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,M=!1;this._outputColorSpace=Ci;let S=0,T=0,E=null,w=-1,b=null,C=new _e,P=new _e,L=null,z=new jt(0),F=0,O=e.width,$=e.height,H=1,it=null,ht=null,dt=new _e(0,0,O,$),Ot=new _e(0,0,O,$),ee=!1,pe=new Po,Zt=!1,Z=!1,K=new Ut,mt=new D,Lt=new _e,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Jt=!1;function Oe(){return E===null?H:1}let N=i;function Ee(R,B){return e.getContext(R,B)}try{let R={alpha:!0,depth:n,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",gt,!1),e.addEventListener("webglcontextcreationerror",tt,!1),N===null){let B="webgl2";if(N=Ee(B,R),N===null)throw Ee(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Ht,Dt,vt,Ae,_t,qt,qe,Ue,I,A,V,Y,j,q,Tt,rt,Mt,St,nt,ft,It,wt,lt,Wt;function U(){Ht=new mx(N),Ht.init(),wt=new Xy(N,Ht),Dt=new cx(N,Ht,t,wt),vt=new Wy(N,Ht),Dt.reversedDepthBuffer&&f&&vt.buffers.depth.setReversed(!0),Ae=new yx(N),_t=new Iy,qt=new qy(N,Ht,vt,_t,Dt,wt,Ae),qe=new hx(x),Ue=new px(x),I=new wm(N),lt=new ox(N,I),A=new gx(N,I,Ae,lt),V=new _x(N,A,I,Ae),nt=new vx(N,Dt,qt),rt=new lx(_t),Y=new Py(x,qe,Ue,Ht,Dt,lt,rt),j=new Jy(x,_t),q=new Dy,Tt=new ky(Ht),St=new rx(x,qe,Ue,vt,V,d,c),Mt=new Hy(x,V,Dt),Wt=new Ky(N,Ae,Dt,vt),ft=new ax(N,Ht,Ae),It=new xx(N,Ht,Ae),Ae.programs=Y.programs,x.capabilities=Dt,x.extensions=Ht,x.properties=_t,x.renderLists=q,x.shadowMap=Mt,x.state=vt,x.info=Ae}U();let st=new Tu(x,N);this.xr=st,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let R=Ht.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Ht.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(R){R!==void 0&&(H=R,this.setSize(O,$,!1))},this.getSize=function(R){return R.set(O,$)},this.setSize=function(R,B,G=!0){if(st.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=R,$=B,e.width=Math.floor(R*H),e.height=Math.floor(B*H),G===!0&&(e.style.width=R+"px",e.style.height=B+"px"),this.setViewport(0,0,R,B)},this.getDrawingBufferSize=function(R){return R.set(O*H,$*H).floor()},this.setDrawingBufferSize=function(R,B,G){O=R,$=B,H=G,e.width=Math.floor(R*G),e.height=Math.floor(B*G),this.setViewport(0,0,R,B)},this.getCurrentViewport=function(R){return R.copy(C)},this.getViewport=function(R){return R.copy(dt)},this.setViewport=function(R,B,G,W){R.isVector4?dt.set(R.x,R.y,R.z,R.w):dt.set(R,B,G,W),vt.viewport(C.copy(dt).multiplyScalar(H).round())},this.getScissor=function(R){return R.copy(Ot)},this.setScissor=function(R,B,G,W){R.isVector4?Ot.set(R.x,R.y,R.z,R.w):Ot.set(R,B,G,W),vt.scissor(P.copy(Ot).multiplyScalar(H).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(R){vt.setScissorTest(ee=R)},this.setOpaqueSort=function(R){it=R},this.setTransparentSort=function(R){ht=R},this.getClearColor=function(R){return R.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(R=!0,B=!0,G=!0){let W=0;if(R){let k=!1;if(E!==null){let et=E.texture.format;k=et===Pc||et===Cc||et===Rc}if(k){let et=E.texture.type,ut=et===Hi||et===un||et===Cr||et===Pr||et===Tc||et===Ec,xt=St.getClearColor(),pt=St.getClearAlpha(),Pt=xt.r,zt=xt.g,Et=xt.b;ut?(g[0]=Pt,g[1]=zt,g[2]=Et,g[3]=pt,N.clearBufferuiv(N.COLOR,0,g)):(y[0]=Pt,y[1]=zt,y[2]=Et,y[3]=pt,N.clearBufferiv(N.COLOR,0,y))}else W|=N.COLOR_BUFFER_BIT}B&&(W|=N.DEPTH_BUFFER_BIT),G&&(W|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",gt,!1),e.removeEventListener("webglcontextcreationerror",tt,!1),St.dispose(),q.dispose(),Tt.dispose(),_t.dispose(),qe.dispose(),Ue.dispose(),V.dispose(),lt.dispose(),Wt.dispose(),Y.dispose(),st.dispose(),st.removeEventListener("sessionstart",an),st.removeEventListener("sessionend",Sf),ws.stop()};function at(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function gt(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let R=Ae.autoReset,B=Mt.enabled,G=Mt.autoUpdate,W=Mt.needsUpdate,k=Mt.type;U(),Ae.autoReset=R,Mt.enabled=B,Mt.autoUpdate=G,Mt.needsUpdate=W,Mt.type=k}function tt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function J(R){let B=R.target;B.removeEventListener("dispose",J),yt(B)}function yt(R){Vt(R),_t.remove(R)}function Vt(R){let B=_t.get(R).programs;B!==void 0&&(B.forEach(function(G){Y.releaseProgram(G)}),R.isShaderMaterial&&Y.releaseShaderCache(R))}this.renderBufferDirect=function(R,B,G,W,k,et){B===null&&(B=bt);let ut=k.isMesh&&k.matrixWorld.determinant()<0,xt=F0(R,B,G,W,k);vt.setMaterial(W,ut);let pt=G.index,Pt=1;if(W.wireframe===!0){if(pt=A.getWireframeAttribute(G),pt===void 0)return;Pt=2}let zt=G.drawRange,Et=G.attributes.position,Kt=zt.start*Pt,ue=(zt.start+zt.count)*Pt;et!==null&&(Kt=Math.max(Kt,et.start*Pt),ue=Math.min(ue,(et.start+et.count)*Pt)),pt!==null?(Kt=Math.max(Kt,0),ue=Math.min(ue,pt.count)):Et!=null&&(Kt=Math.max(Kt,0),ue=Math.min(ue,Et.count));let De=ue-Kt;if(De<0||De===1/0)return;lt.setup(k,W,xt,G,pt);let Se,me=ft;if(pt!==null&&(Se=I.get(pt),me=It,me.setIndex(Se)),k.isMesh)W.wireframe===!0?(vt.setLineWidth(W.wireframeLinewidth*Oe()),me.setMode(N.LINES)):me.setMode(N.TRIANGLES);else if(k.isLine){let At=W.linewidth;At===void 0&&(At=1),vt.setLineWidth(At*Oe()),k.isLineSegments?me.setMode(N.LINES):k.isLineLoop?me.setMode(N.LINE_LOOP):me.setMode(N.LINE_STRIP)}else k.isPoints?me.setMode(N.POINTS):k.isSprite&&me.setMode(N.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)wr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),me.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Ht.get("WEBGL_multi_draw"))me.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let At=k._multiDrawStarts,Ce=k._multiDrawCounts,ie=k._multiDrawCount,Ti=pt?I.get(pt).bytesPerElement:1,rr=_t.get(W).currentProgram.getUniforms();for(let Ei=0;Ei<ie;Ei++)rr.setValue(N,"_gl_DrawID",Ei),me.render(At[Ei]/Ti,Ce[Ei])}else if(k.isInstancedMesh)me.renderInstances(Kt,De,k.count);else if(G.isInstancedBufferGeometry){let At=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Ce=Math.min(G.instanceCount,At);me.renderInstances(Kt,De,Ce)}else me.render(Kt,De)};function ve(R,B,G){R.transparent===!0&&R.side===Be&&R.forceSinglePass===!1?(R.side=je,R.needsUpdate=!0,_a(R,B,G),R.side=Vi,R.needsUpdate=!0,_a(R,B,G),R.side=Be):_a(R,B,G)}this.compile=function(R,B,G=null){G===null&&(G=R),p=Tt.get(G),p.init(B),_.push(p),G.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),R!==G&&R.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();let W=new Set;return R.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let et=k.material;if(et)if(Array.isArray(et))for(let ut=0;ut<et.length;ut++){let xt=et[ut];ve(xt,G,k),W.add(xt)}else ve(et,G,k),W.add(et)}),p=_.pop(),W},this.compileAsync=function(R,B,G=null){let W=this.compile(R,B,G);return new Promise(k=>{function et(){if(W.forEach(function(ut){_t.get(ut).currentProgram.isReady()&&W.delete(ut)}),W.size===0){k(R);return}setTimeout(et,10)}Ht.get("KHR_parallel_shader_compile")!==null?et():setTimeout(et,10)})};let oe=null;function wn(R){oe&&oe(R)}function an(){ws.stop()}function Sf(){ws.start()}let ws=new dp;ws.setAnimationLoop(wn),typeof self<"u"&&ws.setContext(self),this.setAnimationLoop=function(R){oe=R,st.setAnimationLoop(R),R===null?ws.stop():ws.start()},st.addEventListener("sessionstart",an),st.addEventListener("sessionend",Sf),this.render=function(R,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(st.cameraAutoUpdate===!0&&st.updateCamera(B),B=st.getCamera()),R.isScene===!0&&R.onBeforeRender(x,R,B,E),p=Tt.get(R,_.length),p.init(B),_.push(p),K.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),pe.setFromProjectionMatrix(K,ji,B.reversedDepth),Z=this.localClippingEnabled,Zt=rt.init(this.clippingPlanes,Z),m=q.get(R,v.length),m.init(),v.push(m),st.enabled===!0&&st.isPresenting===!0){let et=x.xr.getDepthSensingMesh();et!==null&&ph(et,B,-1/0,x.sortObjects)}ph(R,B,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(it,ht),Jt=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,Jt&&St.addToRenderList(m,R),this.info.render.frame++,Zt===!0&&rt.beginShadows();let G=p.state.shadowsArray;Mt.render(G,R,B),Zt===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=m.opaque,k=m.transmissive;if(p.setupLights(),B.isArrayCamera){let et=B.cameras;if(k.length>0)for(let ut=0,xt=et.length;ut<xt;ut++){let pt=et[ut];Tf(W,k,R,pt)}Jt&&St.render(R);for(let ut=0,xt=et.length;ut<xt;ut++){let pt=et[ut];wf(m,R,pt,pt.viewport)}}else k.length>0&&Tf(W,k,R,B),Jt&&St.render(R),wf(m,R,B);E!==null&&T===0&&(qt.updateMultisampleRenderTarget(E),qt.updateRenderTargetMipmap(E)),R.isScene===!0&&R.onAfterRender(x,R,B),lt.resetDefaultState(),w=-1,b=null,_.pop(),_.length>0?(p=_[_.length-1],Zt===!0&&rt.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function ph(R,B,G,W){if(R.visible===!1)return;if(R.layers.test(B.layers)){if(R.isGroup)G=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(B);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||pe.intersectsSprite(R)){W&&Lt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(K);let ut=V.update(R),xt=R.material;xt.visible&&m.push(R,ut,xt,G,Lt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||pe.intersectsObject(R))){let ut=V.update(R),xt=R.material;if(W&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Lt.copy(R.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),Lt.copy(ut.boundingSphere.center)),Lt.applyMatrix4(R.matrixWorld).applyMatrix4(K)),Array.isArray(xt)){let pt=ut.groups;for(let Pt=0,zt=pt.length;Pt<zt;Pt++){let Et=pt[Pt],Kt=xt[Et.materialIndex];Kt&&Kt.visible&&m.push(R,ut,Kt,G,Lt.z,Et)}}else xt.visible&&m.push(R,ut,xt,G,Lt.z,null)}}let et=R.children;for(let ut=0,xt=et.length;ut<xt;ut++)ph(et[ut],B,G,W)}function wf(R,B,G,W){let k=R.opaque,et=R.transmissive,ut=R.transparent;p.setupLightsView(G),Zt===!0&&rt.setGlobalState(x.clippingPlanes,G),W&&vt.viewport(C.copy(W)),k.length>0&&va(k,B,G),et.length>0&&va(et,B,G),ut.length>0&&va(ut,B,G),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function Tf(R,B,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new Ii(1,1,{generateMipmaps:!0,type:Ht.has("EXT_color_buffer_half_float")||Ht.has("EXT_color_buffer_float")?cs:Hi,minFilter:hn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:te.workingColorSpace}));let et=p.state.transmissionRenderTarget[W.id],ut=W.viewport||C;et.setSize(ut.z*x.transmissionResolutionScale,ut.w*x.transmissionResolutionScale);let xt=x.getRenderTarget(),pt=x.getActiveCubeFace(),Pt=x.getActiveMipmapLevel();x.setRenderTarget(et),x.getClearColor(z),F=x.getClearAlpha(),F<1&&x.setClearColor(16777215,.5),x.clear(),Jt&&St.render(G);let zt=x.toneMapping;x.toneMapping=Nn;let Et=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),Zt===!0&&rt.setGlobalState(x.clippingPlanes,W),va(R,G,W),qt.updateMultisampleRenderTarget(et),qt.updateRenderTargetMipmap(et),Ht.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let ue=0,De=B.length;ue<De;ue++){let Se=B[ue],me=Se.object,At=Se.geometry,Ce=Se.material,ie=Se.group;if(Ce.side===Be&&me.layers.test(W.layers)){let Ti=Ce.side;Ce.side=je,Ce.needsUpdate=!0,Ef(me,G,W,At,Ce,ie),Ce.side=Ti,Ce.needsUpdate=!0,Kt=!0}}Kt===!0&&(qt.updateMultisampleRenderTarget(et),qt.updateRenderTargetMipmap(et))}x.setRenderTarget(xt,pt,Pt),x.setClearColor(z,F),Et!==void 0&&(W.viewport=Et),x.toneMapping=zt}function va(R,B,G){let W=B.isScene===!0?B.overrideMaterial:null;for(let k=0,et=R.length;k<et;k++){let ut=R[k],xt=ut.object,pt=ut.geometry,Pt=ut.group,zt=ut.material;zt.allowOverride===!0&&W!==null&&(zt=W),xt.layers.test(G.layers)&&Ef(xt,B,G,pt,zt,Pt)}}function Ef(R,B,G,W,k,et){R.onBeforeRender(x,B,G,W,k,et),R.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),k.onBeforeRender(x,B,G,W,R,et),k.transparent===!0&&k.side===Be&&k.forceSinglePass===!1?(k.side=je,k.needsUpdate=!0,x.renderBufferDirect(G,B,W,k,R,et),k.side=Vi,k.needsUpdate=!0,x.renderBufferDirect(G,B,W,k,R,et),k.side=Be):x.renderBufferDirect(G,B,W,k,R,et),R.onAfterRender(x,B,G,W,k,et)}function _a(R,B,G){B.isScene!==!0&&(B=bt);let W=_t.get(R),k=p.state.lights,et=p.state.shadowsArray,ut=k.state.version,xt=Y.getParameters(R,k.state,et,B,G),pt=Y.getProgramCacheKey(xt),Pt=W.programs;W.environment=R.isMeshStandardMaterial?B.environment:null,W.fog=B.fog,W.envMap=(R.isMeshStandardMaterial?Ue:qe).get(R.envMap||W.environment),W.envMapRotation=W.environment!==null&&R.envMap===null?B.environmentRotation:R.envMapRotation,Pt===void 0&&(R.addEventListener("dispose",J),Pt=new Map,W.programs=Pt);let zt=Pt.get(pt);if(zt!==void 0){if(W.currentProgram===zt&&W.lightsStateVersion===ut)return Rf(R,xt),zt}else xt.uniforms=Y.getUniforms(R),R.onBeforeCompile(xt,x),zt=Y.acquireProgram(xt,pt),Pt.set(pt,zt),W.uniforms=xt.uniforms;let Et=W.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Et.clippingPlanes=rt.uniform),Rf(R,xt),W.needsLights=k0(R),W.lightsStateVersion=ut,W.needsLights&&(Et.ambientLightColor.value=k.state.ambient,Et.lightProbe.value=k.state.probe,Et.directionalLights.value=k.state.directional,Et.directionalLightShadows.value=k.state.directionalShadow,Et.spotLights.value=k.state.spot,Et.spotLightShadows.value=k.state.spotShadow,Et.rectAreaLights.value=k.state.rectArea,Et.ltc_1.value=k.state.rectAreaLTC1,Et.ltc_2.value=k.state.rectAreaLTC2,Et.pointLights.value=k.state.point,Et.pointLightShadows.value=k.state.pointShadow,Et.hemisphereLights.value=k.state.hemi,Et.directionalShadowMap.value=k.state.directionalShadowMap,Et.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Et.spotShadowMap.value=k.state.spotShadowMap,Et.spotLightMatrix.value=k.state.spotLightMatrix,Et.spotLightMap.value=k.state.spotLightMap,Et.pointShadowMap.value=k.state.pointShadowMap,Et.pointShadowMatrix.value=k.state.pointShadowMatrix),W.currentProgram=zt,W.uniformsList=null,zt}function Af(R){if(R.uniformsList===null){let B=R.currentProgram.getUniforms();R.uniformsList=zr.seqWithValue(B.seq,R.uniforms)}return R.uniformsList}function Rf(R,B){let G=_t.get(R);G.outputColorSpace=B.outputColorSpace,G.batching=B.batching,G.batchingColor=B.batchingColor,G.instancing=B.instancing,G.instancingColor=B.instancingColor,G.instancingMorph=B.instancingMorph,G.skinning=B.skinning,G.morphTargets=B.morphTargets,G.morphNormals=B.morphNormals,G.morphColors=B.morphColors,G.morphTargetsCount=B.morphTargetsCount,G.numClippingPlanes=B.numClippingPlanes,G.numIntersection=B.numClipIntersection,G.vertexAlphas=B.vertexAlphas,G.vertexTangents=B.vertexTangents,G.toneMapping=B.toneMapping}function F0(R,B,G,W,k){B.isScene!==!0&&(B=bt),qt.resetTextureUnits();let et=B.fog,ut=W.isMeshStandardMaterial?B.environment:null,xt=E===null?x.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:In,pt=(W.isMeshStandardMaterial?Ue:qe).get(W.envMap||ut),Pt=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,zt=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Et=!!G.morphAttributes.position,Kt=!!G.morphAttributes.normal,ue=!!G.morphAttributes.color,De=Nn;W.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(De=x.toneMapping);let Se=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,me=Se!==void 0?Se.length:0,At=_t.get(W),Ce=p.state.lights;if(Zt===!0&&(Z===!0||R!==b)){let di=R===b&&W.id===w;rt.setState(W,R,di)}let ie=!1;W.version===At.__version?(At.needsLights&&At.lightsStateVersion!==Ce.state.version||At.outputColorSpace!==xt||k.isBatchedMesh&&At.batching===!1||!k.isBatchedMesh&&At.batching===!0||k.isBatchedMesh&&At.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&At.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&At.instancing===!1||!k.isInstancedMesh&&At.instancing===!0||k.isSkinnedMesh&&At.skinning===!1||!k.isSkinnedMesh&&At.skinning===!0||k.isInstancedMesh&&At.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&At.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&At.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&At.instancingMorph===!1&&k.morphTexture!==null||At.envMap!==pt||W.fog===!0&&At.fog!==et||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==rt.numPlanes||At.numIntersection!==rt.numIntersection)||At.vertexAlphas!==Pt||At.vertexTangents!==zt||At.morphTargets!==Et||At.morphNormals!==Kt||At.morphColors!==ue||At.toneMapping!==De||At.morphTargetsCount!==me)&&(ie=!0):(ie=!0,At.__version=W.version);let Ti=At.currentProgram;ie===!0&&(Ti=_a(W,B,k));let rr=!1,Ei=!1,ho=!1,Pe=Ti.getUniforms(),Bi=At.uniforms;if(vt.useProgram(Ti.program)&&(rr=!0,Ei=!0,ho=!0),W.id!==w&&(w=W.id,Ei=!0),rr||b!==R){vt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Pe.setValue(N,"projectionMatrix",R.projectionMatrix),Pe.setValue(N,"viewMatrix",R.matrixWorldInverse);let xi=Pe.map.cameraPosition;xi!==void 0&&xi.setValue(N,mt.setFromMatrixPosition(R.matrixWorld)),Dt.logarithmicDepthBuffer&&Pe.setValue(N,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Pe.setValue(N,"isOrthographic",R.isOrthographicCamera===!0),b!==R&&(b=R,Ei=!0,ho=!0)}if(k.isSkinnedMesh){Pe.setOptional(N,k,"bindMatrix"),Pe.setOptional(N,k,"bindMatrixInverse");let di=k.skeleton;di&&(di.boneTexture===null&&di.computeBoneTexture(),Pe.setValue(N,"boneTexture",di.boneTexture,qt))}k.isBatchedMesh&&(Pe.setOptional(N,k,"batchingTexture"),Pe.setValue(N,"batchingTexture",k._matricesTexture,qt),Pe.setOptional(N,k,"batchingIdTexture"),Pe.setValue(N,"batchingIdTexture",k._indirectTexture,qt),Pe.setOptional(N,k,"batchingColorTexture"),k._colorsTexture!==null&&Pe.setValue(N,"batchingColorTexture",k._colorsTexture,qt));let ki=G.morphAttributes;if((ki.position!==void 0||ki.normal!==void 0||ki.color!==void 0)&&nt.update(k,G,Ti),(Ei||At.receiveShadow!==k.receiveShadow)&&(At.receiveShadow=k.receiveShadow,Pe.setValue(N,"receiveShadow",k.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Bi.envMap.value=pt,Bi.flipEnvMap.value=pt.isCubeTexture&&pt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&B.environment!==null&&(Bi.envMapIntensity.value=B.environmentIntensity),Ei&&(Pe.setValue(N,"toneMappingExposure",x.toneMappingExposure),At.needsLights&&B0(Bi,ho),et&&W.fog===!0&&j.refreshFogUniforms(Bi,et),j.refreshMaterialUniforms(Bi,W,H,$,p.state.transmissionRenderTarget[R.id]),zr.upload(N,Af(At),Bi,qt)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(zr.upload(N,Af(At),Bi,qt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Pe.setValue(N,"center",k.center),Pe.setValue(N,"modelViewMatrix",k.modelViewMatrix),Pe.setValue(N,"normalMatrix",k.normalMatrix),Pe.setValue(N,"modelMatrix",k.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let di=W.uniformsGroups;for(let xi=0,mh=di.length;xi<mh;xi++){let Ts=di[xi];Wt.update(Ts,Ti),Wt.bind(Ts,Ti)}}return Ti}function B0(R,B){R.ambientLightColor.needsUpdate=B,R.lightProbe.needsUpdate=B,R.directionalLights.needsUpdate=B,R.directionalLightShadows.needsUpdate=B,R.pointLights.needsUpdate=B,R.pointLightShadows.needsUpdate=B,R.spotLights.needsUpdate=B,R.spotLightShadows.needsUpdate=B,R.rectAreaLights.needsUpdate=B,R.hemisphereLights.needsUpdate=B}function k0(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(R,B,G){let W=_t.get(R);W.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),_t.get(R.texture).__webglTexture=B,_t.get(R.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:G,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,B){let G=_t.get(R);G.__webglFramebuffer=B,G.__useDefaultFramebuffer=B===void 0};let O0=N.createFramebuffer();this.setRenderTarget=function(R,B=0,G=0){E=R,S=B,T=G;let W=!0,k=null,et=!1,ut=!1;if(R){let pt=_t.get(R);if(pt.__useDefaultFramebuffer!==void 0)vt.bindFramebuffer(N.FRAMEBUFFER,null),W=!1;else if(pt.__webglFramebuffer===void 0)qt.setupRenderTarget(R);else if(pt.__hasExternalTextures)qt.rebindTextures(R,_t.get(R.texture).__webglTexture,_t.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Et=R.depthTexture;if(pt.__boundDepthTexture!==Et){if(Et!==null&&_t.has(Et)&&(R.width!==Et.image.width||R.height!==Et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(R)}}let Pt=R.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(ut=!0);let zt=_t.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(zt[B])?k=zt[B][G]:k=zt[B],et=!0):R.samples>0&&qt.useMultisampledRTT(R)===!1?k=_t.get(R).__webglMultisampledFramebuffer:Array.isArray(zt)?k=zt[G]:k=zt,C.copy(R.viewport),P.copy(R.scissor),L=R.scissorTest}else C.copy(dt).multiplyScalar(H).floor(),P.copy(Ot).multiplyScalar(H).floor(),L=ee;if(G!==0&&(k=O0),vt.bindFramebuffer(N.FRAMEBUFFER,k)&&W&&vt.drawBuffers(R,k),vt.viewport(C),vt.scissor(P),vt.setScissorTest(L),et){let pt=_t.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+B,pt.__webglTexture,G)}else if(ut){let pt=B;for(let Pt=0;Pt<R.textures.length;Pt++){let zt=_t.get(R.textures[Pt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Pt,zt.__webglTexture,G,pt)}}else if(R!==null&&G!==0){let pt=_t.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,pt.__webglTexture,G)}w=-1},this.readRenderTargetPixels=function(R,B,G,W,k,et,ut,xt=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pt=_t.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ut!==void 0&&(pt=pt[ut]),pt){vt.bindFramebuffer(N.FRAMEBUFFER,pt);try{let Pt=R.textures[xt],zt=Pt.format,Et=Pt.type;if(!Dt.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Dt.textureTypeReadable(Et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=R.width-W&&G>=0&&G<=R.height-k&&(R.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+xt),N.readPixels(B,G,W,k,wt.convert(zt),wt.convert(Et),et))}finally{let Pt=E!==null?_t.get(E).__webglFramebuffer:null;vt.bindFramebuffer(N.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(R,B,G,W,k,et,ut,xt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pt=_t.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ut!==void 0&&(pt=pt[ut]),pt)if(B>=0&&B<=R.width-W&&G>=0&&G<=R.height-k){vt.bindFramebuffer(N.FRAMEBUFFER,pt);let Pt=R.textures[xt],zt=Pt.format,Et=Pt.type;if(!Dt.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Dt.textureTypeReadable(Et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Kt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Kt),N.bufferData(N.PIXEL_PACK_BUFFER,et.byteLength,N.STREAM_READ),R.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+xt),N.readPixels(B,G,W,k,wt.convert(zt),wt.convert(Et),0);let ue=E!==null?_t.get(E).__webglFramebuffer:null;vt.bindFramebuffer(N.FRAMEBUFFER,ue);let De=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Od(N,De,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Kt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,et),N.deleteBuffer(Kt),N.deleteSync(De),et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,B=null,G=0){let W=Math.pow(2,-G),k=Math.floor(R.image.width*W),et=Math.floor(R.image.height*W),ut=B!==null?B.x:0,xt=B!==null?B.y:0;qt.setTexture2D(R,0),N.copyTexSubImage2D(N.TEXTURE_2D,G,0,0,ut,xt,k,et),vt.unbindTexture()};let V0=N.createFramebuffer(),H0=N.createFramebuffer();this.copyTextureToTexture=function(R,B,G=null,W=null,k=0,et=null){et===null&&(k!==0?(wr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),et=k,k=0):et=0);let ut,xt,pt,Pt,zt,Et,Kt,ue,De,Se=R.isCompressedTexture?R.mipmaps[et]:R.image;if(G!==null)ut=G.max.x-G.min.x,xt=G.max.y-G.min.y,pt=G.isBox3?G.max.z-G.min.z:1,Pt=G.min.x,zt=G.min.y,Et=G.isBox3?G.min.z:0;else{let ki=Math.pow(2,-k);ut=Math.floor(Se.width*ki),xt=Math.floor(Se.height*ki),R.isDataArrayTexture?pt=Se.depth:R.isData3DTexture?pt=Math.floor(Se.depth*ki):pt=1,Pt=0,zt=0,Et=0}W!==null?(Kt=W.x,ue=W.y,De=W.z):(Kt=0,ue=0,De=0);let me=wt.convert(B.format),At=wt.convert(B.type),Ce;B.isData3DTexture?(qt.setTexture3D(B,0),Ce=N.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(qt.setTexture2DArray(B,0),Ce=N.TEXTURE_2D_ARRAY):(qt.setTexture2D(B,0),Ce=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,B.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,B.unpackAlignment);let ie=N.getParameter(N.UNPACK_ROW_LENGTH),Ti=N.getParameter(N.UNPACK_IMAGE_HEIGHT),rr=N.getParameter(N.UNPACK_SKIP_PIXELS),Ei=N.getParameter(N.UNPACK_SKIP_ROWS),ho=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Se.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Se.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Pt),N.pixelStorei(N.UNPACK_SKIP_ROWS,zt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Et);let Pe=R.isDataArrayTexture||R.isData3DTexture,Bi=B.isDataArrayTexture||B.isData3DTexture;if(R.isDepthTexture){let ki=_t.get(R),di=_t.get(B),xi=_t.get(ki.__renderTarget),mh=_t.get(di.__renderTarget);vt.bindFramebuffer(N.READ_FRAMEBUFFER,xi.__webglFramebuffer),vt.bindFramebuffer(N.DRAW_FRAMEBUFFER,mh.__webglFramebuffer);for(let Ts=0;Ts<pt;Ts++)Pe&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,_t.get(R).__webglTexture,k,Et+Ts),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,_t.get(B).__webglTexture,et,De+Ts)),N.blitFramebuffer(Pt,zt,ut,xt,Kt,ue,ut,xt,N.DEPTH_BUFFER_BIT,N.NEAREST);vt.bindFramebuffer(N.READ_FRAMEBUFFER,null),vt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(k!==0||R.isRenderTargetTexture||_t.has(R)){let ki=_t.get(R),di=_t.get(B);vt.bindFramebuffer(N.READ_FRAMEBUFFER,V0),vt.bindFramebuffer(N.DRAW_FRAMEBUFFER,H0);for(let xi=0;xi<pt;xi++)Pe?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ki.__webglTexture,k,Et+xi):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ki.__webglTexture,k),Bi?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,di.__webglTexture,et,De+xi):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,di.__webglTexture,et),k!==0?N.blitFramebuffer(Pt,zt,ut,xt,Kt,ue,ut,xt,N.COLOR_BUFFER_BIT,N.NEAREST):Bi?N.copyTexSubImage3D(Ce,et,Kt,ue,De+xi,Pt,zt,ut,xt):N.copyTexSubImage2D(Ce,et,Kt,ue,Pt,zt,ut,xt);vt.bindFramebuffer(N.READ_FRAMEBUFFER,null),vt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Bi?R.isDataTexture||R.isData3DTexture?N.texSubImage3D(Ce,et,Kt,ue,De,ut,xt,pt,me,At,Se.data):B.isCompressedArrayTexture?N.compressedTexSubImage3D(Ce,et,Kt,ue,De,ut,xt,pt,me,Se.data):N.texSubImage3D(Ce,et,Kt,ue,De,ut,xt,pt,me,At,Se):R.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,et,Kt,ue,ut,xt,me,At,Se.data):R.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,et,Kt,ue,Se.width,Se.height,me,Se.data):N.texSubImage2D(N.TEXTURE_2D,et,Kt,ue,ut,xt,me,At,Se);N.pixelStorei(N.UNPACK_ROW_LENGTH,ie),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ti),N.pixelStorei(N.UNPACK_SKIP_PIXELS,rr),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ei),N.pixelStorei(N.UNPACK_SKIP_IMAGES,ho),et===0&&B.generateMipmaps&&N.generateMipmap(Ce),vt.unbindTexture()},this.initRenderTarget=function(R){_t.get(R).__webglFramebuffer===void 0&&qt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?qt.setTextureCube(R,0):R.isData3DTexture?qt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?qt.setTexture2DArray(R,0):qt.setTexture2D(R,0),vt.unbindTexture()},this.resetState=function(){S=0,T=0,E=null,vt.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}};var Wo={on:1.5992077589035034,amb:.09694574773311615};var Ur=Math.pow(2,-24),qo=Symbol("SKIP_GENERATION"),fl={strategy:0,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[qo]:!1};function xe(r,t,e){return e.min.x=t[r],e.min.y=t[r+1],e.min.z=t[r+2],e.max.x=t[r+3],e.max.y=t[r+4],e.max.z=t[r+5],e}function Xo(r){let t=-1,e=-1/0;for(let i=0;i<3;i++){let n=r[i+3]-r[i];n>e&&(e=n,t=i)}return t}function Au(r,t,e){for(let i=0;i<3;i++){let n=t[r+2*i],s=t[r+2*i+1],o=n-s,a=n+s;o<e[i]&&(e[i]=o),a>e[i+3]&&(e[i+3]=a)}}function dl(r){let t=r[3]-r[0],e=r[4]-r[1],i=r[5]-r[2];return 2*(t*e+e*i+i*t)}function Qt(r,t){return t[r+15]===65535}function ae(r,t){return t[r+6]}function fe(r,t){return t[r+14]}function se(r){return r+8}function re(r,t){let e=t[r+6];return r+e*8}function Fr(r,t){return t[r+7]}function pl(r,t,e,i,n){let s=1/0,o=1/0,a=1/0,c=-1/0,l=-1/0,h=-1/0,u=1/0,f=1/0,d=1/0,g=-1/0,y=-1/0,m=-1/0,p=r.offset||0;for(let v=(t-p)*6,_=(t+e-p)*6;v<_;v+=6){let x=r[v+0],M=r[v+1],S=x-M,T=x+M;S<s&&(s=S),T>c&&(c=T),x<u&&(u=x),x>g&&(g=x);let E=r[v+2],w=r[v+3],b=E-w,C=E+w;b<o&&(o=b),C>l&&(l=C),E<f&&(f=E),E>y&&(y=E);let P=r[v+4],L=r[v+5],z=P-L,F=P+L;z<a&&(a=z),F>h&&(h=F),P<d&&(d=P),P>m&&(m=P)}i[0]=s,i[1]=o,i[2]=a,i[3]=c,i[4]=l,i[5]=h,n[0]=u,n[1]=f,n[2]=d,n[3]=g,n[4]=y,n[5]=m}var gn=8,Cu=8,Ru=new Int32Array(gn),mn=new Float32Array(gn*6),Br=new Float32Array(gn*6),tn=new Float32Array(6),ml=new Float32Array(6),ls=new Int32Array(Cu),vp=new Float32Array(Cu*6);function ev(r,t,e,i){for(let n=0;n<3;n++){let s=t[r+2*n],o=t[r+2*n+1],a=s-o,c=s+o;a<e[i+n]&&(e[i+n]=a),c>e[i+n+3]&&(e[i+n+3]=c)}}function _p(r,t){let e=r[t+3]-r[t],i=r[t+4]-r[t+1],n=r[t+5]-r[t+2];return 2*(e*i+i*n+n*e)}function Mp(r,t,e,i,n,s){let o=-1,a=0;if(s===0)o=Xo(t),o!==-1&&(a=(t[o]+t[o+3])/2);else if(s===1)o=Xo(r),o!==-1&&(a=iv(e,i,n,o));else if(s===2){let c=dl(r),l=1.25*n,h=e.offset||0,u=(i-h)*6,f=(i+n-h)*6;for(let d=0;d<3;d++){let g=t[d],p=(t[d+3]-g)/gn;if(n<Cu){for(let v=0;v<n;v++){let _=u+v*6,x=e[_+2*d],M=v;for(;M>0&&e[ls[M-1]+2*d]>x;)ls[M]=ls[M-1],M--;ls[M]=_}for(let v=0;v<3;v++)tn[v]=1/0,tn[v+3]=-1/0,ml[v]=1/0,ml[v+3]=-1/0;for(let v=n-1;v>=0;v--)Au(ls[v],e,ml),vp.set(ml,v*6);for(let v=0;v<n-1;v++){Au(ls[v],e,tn);let _=e[ls[v+1]+2*d];if(e[ls[v]+2*d]===_)continue;let x=v+1,M=n-x,S=dl(tn)/c,T=_p(vp,x*6)/c,E=1+1.25*(S*x+T*M);E<l&&(o=d,l=E,a=_)}}else{for(let x=0;x<gn;x++){Ru[x]=0;for(let M=0;M<3;M++)mn[x*6+M]=1/0,mn[x*6+M+3]=-1/0}for(let x=u;x<f;x+=6){let T=~~((e[x+2*d]-g)/p);T>=gn&&(T=gn-1),Ru[T]++,ev(x,e,mn,T*6)}let v=(gn-1)*6;for(let x=0;x<6;x++)Br[v+x]=mn[v+x];for(let x=gn-2;x>=0;x--){let M=x*6,S=M+6;for(let T=0;T<3;T++)Br[M+T]=Math.min(mn[M+T],Br[S+T]),Br[M+T+3]=Math.max(mn[M+T+3],Br[S+T+3])}let _=0;for(let x=0;x<gn-1;x++){let M=x*6,S=Ru[x];if(S!==0)for(let C=0;C<3;C++)_===0?(tn[C]=mn[M+C],tn[C+3]=mn[M+C+3]):(tn[C]=Math.min(tn[C],mn[M+C]),tn[C+3]=Math.max(tn[C+3],mn[M+C+3]));_+=S;let T=0,E=0;_!==0&&(T=dl(tn)/c);let w=n-_;w!==0&&(E=_p(Br,M+6)/c);let b=1+1.25*(T*_+E*w);b<l&&(o=d,l=b,a=g+p+x*p)}}}}else console.warn(`BVH: Invalid build strategy value ${s} used.`);return{axis:o,pos:a}}function iv(r,t,e,i){let n=0,s=r.offset;for(let o=t,a=t+e;o<a;o++)n+=r[(o-s)*6+i*2];return n/e}function bp(r,t,e,i,n,s){let o=i,a=i+n-1,c=s.pos,l=s.axis*2,h=e.offset||0;for(;;){for(;o<=a&&e[(o-h)*6+l]<c;)o++;for(;o<=a&&e[(a-h)*6+l]>=c;)a--;if(o<a){for(let u=0;u<t;u++){let f=r[o*t+u];r[o*t+u]=r[a*t+u],r[a*t+u]=f}for(let u=0;u<6;u++){let f=o-h,d=a-h,g=e[f*6+u];e[f*6+u]=e[d*6+u],e[d*6+u]=g}o++,a--}else return o}}var nv=Math.pow(2,32),kr=new Float32Array(6),gl=new Float32Array(6);function sv(r,t,e,i,n,s){let{maxDepth:o,verbose:a,targetLeafSize:c,_strictLeafSize:l=1/0,strategy:h,onProgress:u,useSharedArrayBuffer:f=!1}=n,d=r.primitiveBuffer,g=r.primitiveBufferStride,y=f?SharedArrayBuffer:ArrayBuffer,m=new y(32*Math.max(1,2*Math.ceil(i)-1)),p=new Float32Array(m),v=new Uint32Array(m),_=new Uint16Array(m),x=0,M=!1;return pl(t,e,i,kr,gl),E(e,i,0),m.slice(0,x*32);function S(w){u&&u((w-s.offset)/s.count)}function T(w,b,C){let P=w*2;v[w+6]=b,_[P+14]=C,_[P+15]=65535,S(b+C)}function E(w,b,C){let P=x++,L=P*8;p.set(kr,L),!M&&C>=o&&(M=!0,a&&console.warn(`BVH: Max depth of ${o} reached when generating BVH. Consider increasing maxDepth.`));let z=b>l;if(b<=c&&!z||C>=o){T(L,w,b);return}let F=Mp(kr,gl,t,w,b,h),O=F.axis===-1?-1:bp(d,g,t,w,b,F);if(F.axis===-1||O===w||O===w+b){if(!z){T(L,w,b);return}F.axis=Math.max(0,Xo(kr)),O=w+Math.max(1,Math.floor(b/2))}v[L+7]=F.axis;let $=O-w;pl(t,w,$,kr,gl),E(w,$,C+1);let H=x-P;if(H>nv)throw new Error("MeshBVH: Cannot store relative child node offset greater than 32 bits.");v[L+6]=H;let it=b-$;pl(t,O,it,kr,gl),E(O,it,C+1)}}function Sp(r,t){let e=r.getRootRanges(t.range),i=e[0],n=e[e.length-1],s={offset:i.offset,count:n.offset+n.count-i.offset},o=new Float32Array(6*s.count);o.offset=s.offset,r.computePrimitiveBounds(s.offset,s.count,o),r._roots=e.map(a=>sv(r,o,a.offset,a.count,t,s))}var hs=class{constructor(t){this._getNewPrimitive=t,this._primitives=[]}getPrimitive(){let t=this._primitives;return t.length===0?this._getNewPrimitive():t.pop()}releasePrimitive(t){this._primitives.push(t)}};var Pu=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let t=[],e=null;this.setBuffer=i=>{e&&t.push(e),e=i,this.float32Array=new Float32Array(i),this.uint16Array=new Uint16Array(i),this.uint32Array=new Uint32Array(i)},this.clearBuffer=()=>{e=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,t.length!==0&&this.setBuffer(t.pop())}}},$t=new Pu;var us,Vr,Or=[],xl=new hs(()=>new le);function wp(r,t,e,i,n,s){us=xl.getPrimitive(),Vr=xl.getPrimitive(),Or.push(us,Vr),$t.setBuffer(r._roots[t]);let o=Iu(0,r.geometry,e,i,n,s);$t.clearBuffer(),xl.releasePrimitive(us),xl.releasePrimitive(Vr),Or.pop(),Or.pop();let a=Or.length;return a>0&&(Vr=Or[a-1],us=Or[a-2]),o}function Iu(r,t,e,i,n=null,s=0,o=0){let{float32Array:a,uint16Array:c,uint32Array:l}=$t,h=r*2;if(Qt(h,c)){let f=ae(r,l),d=fe(h,c);return xe(r,a,us),i(f,d,!1,o,s+r/8,us)}else{let b=function(P){let{uint16Array:L,uint32Array:z}=$t,F=P*2;for(;!Qt(F,L);)P=se(P),F=P*2;return ae(P,z)},C=function(P){let{uint16Array:L,uint32Array:z}=$t,F=P*2;for(;!Qt(F,L);)P=re(P,z),F=P*2;return ae(P,z)+fe(F,L)},f=se(r),d=re(r,l),g=f,y=d,m,p,v,_;if(n&&(v=us,_=Vr,xe(g,a,v),xe(y,a,_),m=n(v),p=n(_),p<m)){g=d,y=f;let P=m;m=p,p=P,v=_}v||(v=us,xe(g,a,v));let x=Qt(g*2,c),M=e(v,x,m,o+1,s+g/8),S;if(M===2){let P=b(g),z=C(g)-P;S=i(P,z,!0,o+1,s+g/8,v)}else S=M&&Iu(g,t,e,i,n,s,o+1);if(S)return!0;_=Vr,xe(y,a,_);let T=Qt(y*2,c),E=e(_,T,p,o+1,s+y/8),w;if(E===2){let P=b(y),z=C(y)-P;w=i(P,z,!0,o+1,s+y/8,_)}else w=E&&Iu(y,t,e,i,n,s,o+1);return!!w}}var Yo=new $t.constructor,yl=new $t.constructor,fs=new hs(()=>new le),Hr=new le,Gr=new le,Du=new le,zu=new le,Nu=!1;function Tp(r,t,e,i){if(Nu)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");Nu=!0;let n=r._roots,s=t._roots,o,a=0,c=0,l=new Ut().copy(e).invert();for(let h=0,u=n.length;h<u;h++){Yo.setBuffer(n[h]),c=0;let f=fs.getPrimitive();xe(0,Yo.float32Array,f),f.applyMatrix4(l);for(let d=0,g=s.length;d<g&&(yl.setBuffer(s[d]),o=en(0,0,e,l,i,a,c,0,0,f),yl.clearBuffer(),c+=s[d].byteLength/32,!o);d++);if(fs.releasePrimitive(f),Yo.clearBuffer(),a+=n[h].byteLength/32,o)break}return Nu=!1,o}function en(r,t,e,i,n,s=0,o=0,a=0,c=0,l=null,h=!1){let u,f;h?(u=yl,f=Yo):(u=Yo,f=yl);let d=u.float32Array,g=u.uint32Array,y=u.uint16Array,m=f.float32Array,p=f.uint32Array,v=f.uint16Array,_=r*2,x=t*2,M=Qt(_,y),S=Qt(x,v),T=!1;if(S&&M)h?T=n(ae(t,p),fe(t*2,v),ae(r,g),fe(r*2,y),c,o+t/8,a,s+r/8):T=n(ae(r,g),fe(r*2,y),ae(t,p),fe(t*2,v),a,s+r/8,c,o+t/8);else if(S){let E=fs.getPrimitive();xe(t,m,E),E.applyMatrix4(e);let w=se(r),b=re(r,g);xe(w,d,Hr),xe(b,d,Gr);let C=E.intersectsBox(Hr),P=E.intersectsBox(Gr);T=C&&en(t,w,i,e,n,o,s,c,a+1,E,!h)||P&&en(t,b,i,e,n,o,s,c,a+1,E,!h),fs.releasePrimitive(E)}else{let E=se(t),w=re(t,p);xe(E,m,Du),xe(w,m,zu);let b=l.intersectsBox(Du),C=l.intersectsBox(zu);if(b&&C)T=en(r,E,e,i,n,s,o,a,c+1,l,h)||en(r,w,e,i,n,s,o,a,c+1,l,h);else if(b)if(M)T=en(r,E,e,i,n,s,o,a,c+1,l,h);else{let P=fs.getPrimitive();P.copy(Du).applyMatrix4(e);let L=se(r),z=re(r,g);xe(L,d,Hr),xe(z,d,Gr);let F=P.intersectsBox(Hr),O=P.intersectsBox(Gr);T=F&&en(E,L,i,e,n,o,s,c,a+1,P,!h)||O&&en(E,z,i,e,n,o,s,c,a+1,P,!h),fs.releasePrimitive(P)}else if(C)if(M)T=en(r,w,e,i,n,s,o,a,c+1,l,h);else{let P=fs.getPrimitive();P.copy(zu).applyMatrix4(e);let L=se(r),z=re(r,g);xe(L,d,Hr),xe(z,d,Gr);let F=P.intersectsBox(Hr),O=P.intersectsBox(Gr);T=F&&en(w,L,i,e,n,o,s,c,a+1,P,!h)||O&&en(w,z,i,e,n,o,s,c,a+1,P,!h),fs.releasePrimitive(P)}}return T}var vl=new class{constructor(){let r=null,t=null,e=null,i=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(s,o)=>{if(i)throw new Error("BVHTraversalHelper: cannot call setBVH during an active traversal.");this.root=o,this.buffer=r=s._roots[o],this.uint16Array=e=new Uint16Array(r),this.uint32Array=t=new Uint32Array(r)},this.reset=()=>{this.root=null,this.buffer=r=null,this.uint16Array=e=null,this.uint32Array=t=null},this.getRangeStart=s=>{let o=s*2;for(;!Qt(o,e);)s=se(s),o=s*2;return ae(s,t)},this.getRangeEnd=s=>{let o=s*2;for(;!Qt(o,e);)s=re(s,t),o=s*2;return ae(s,t)+fe(o,e)};let n=(s,o,a)=>{let c=o*2,l=Qt(c,e);if(!s(a,l,o)&&!l){let u=se(o),f=re(o,t);n(s,u,a+1),n(s,f,a+1)}};this.traverseBuffer=s=>{if(i)throw new Error("BVHTraversalHelper: cannot start a traversal during an active traversal.");i=!0;try{n(s,0,0)}finally{i=!1}},this.traverse=s=>{this.traverseBuffer((o,a,c)=>{if(a){let l=c*2,h=t[c+6],u=e[l+14];return s(o,a,new Float32Array(r,c*4,6),h,u)}else{let l=Fr(c,t);return s(o,a,new Float32Array(r,c*4,6),l)}})}}};var Ep=new le,Wr=new Float32Array(6),_l=class{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(t){t={...fl,...t},"maxLeafSize"in t&&(console.warn('BVH: "maxLeafSize" option has been deprecated. Use "targetLeafSize", instead.'),t={...t,targetLeafSize:t.maxLeafSize}),Sp(this,t)}getRootRanges(){throw new Error("BVH: getRootRanges() not implemented")}writePrimitiveBounds(){throw new Error("BVH: writePrimitiveBounds() not implemented")}writePrimitiveRangeBounds(t,e,i,n){let s=1/0,o=1/0,a=1/0,c=-1/0,l=-1/0,h=-1/0;for(let u=t,f=t+e;u<f;u++){this.writePrimitiveBounds(u,Wr,0);let[d,g,y,m,p,v]=Wr;d<s&&(s=d),m>c&&(c=m),g<o&&(o=g),p>l&&(l=p),y<a&&(a=y),v>h&&(h=v)}return i[n+0]=s,i[n+1]=o,i[n+2]=a,i[n+3]=c,i[n+4]=l,i[n+5]=h,i}computePrimitiveBounds(t,e,i){let n=i.offset||0;for(let s=t,o=t+e;s<o;s++){this.writePrimitiveBounds(s,Wr,0);let[a,c,l,h,u,f]=Wr,d=(a+h)/2,g=(c+u)/2,y=(l+f)/2,m=(h-a)/2,p=(u-c)/2,v=(f-l)/2,_=(s-n)*6;i[_+0]=d,i[_+1]=m+(Math.abs(d)+m)*Ur,i[_+2]=g,i[_+3]=p+(Math.abs(g)+p)*Ur,i[_+4]=y,i[_+5]=v+(Math.abs(y)+v)*Ur}return i}shiftPrimitiveOffsets(t){let e=this._indirectBuffer;if(e)for(let i=0,n=e.length;i<n;i++)e[i]+=t;else{let i=this._roots;for(let n=0;n<i.length;n++){let s=i[n],o=new Uint32Array(s),a=new Uint16Array(s),c=s.byteLength/32;for(let l=0;l<c;l++){let h=8*l,u=2*h;Qt(u,a)&&(o[h+6]+=t)}}}}traverse(t,e=0){vl.setBVH(this,e),vl.traverse(t),vl.reset()}refit(){let t=this._roots;for(let e=0,i=t.length;e<i;e++){let n=t[e],s=new Uint32Array(n),o=new Uint16Array(n),a=new Float32Array(n),c=n.byteLength/32;for(let l=c-1;l>=0;l--){let h=l*8,u=h*2;if(Qt(u,o)){let d=ae(h,s),g=fe(u,o);this.writePrimitiveRangeBounds(d,g,Wr,0),a.set(Wr,h)}else{let d=se(h),g=re(h,s);for(let y=0;y<3;y++){let m=a[d+y],p=a[d+y+3],v=a[g+y],_=a[g+y+3];a[h+y]=m<v?m:v,a[h+y+3]=p>_?p:_}}}}}getBoundingBox(t){return t.makeEmpty(),this._roots.forEach(i=>{xe(0,new Float32Array(i),Ep),t.union(Ep)}),t}shapecast(t){let{boundsTraverseOrder:e,intersectsBounds:i,intersectsRange:n,intersectsPrimitive:s,scratchPrimitive:o,iterate:a}=t;if(n&&s){let u=n;n=(f,d,g,y,m)=>u(f,d,g,y,m)?!0:a(f,d,this,s,g,y,o)}else n||(s?n=(u,f,d,g)=>a(u,f,this,s,d,g,o):n=(u,f,d)=>d);let c=!1,l=0,h=this._roots;for(let u=0,f=h.length;u<f;u++){let d=h[u];if(c=wp(this,u,i,n,e,l),c)break;l+=d.byteLength/32}return c}bvhcast(t,e,i){let{intersectsRanges:n}=i;return Tp(this,t,e,n)}};function Ap(){return typeof SharedArrayBuffer<"u"}function Uu(r){return r.index?r.index.count:r.attributes.position.count}function ds(r){return Uu(r)/3}function ov(r,t=ArrayBuffer){return r>65535?new Uint32Array(new t(4*r)):new Uint16Array(new t(2*r))}function Rp(r,t){if(!r.index){let e=r.attributes.position.count,i=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,n=ov(e,i);r.setIndex(new Ct(n,1));for(let s=0;s<e;s++)n[s]=s}}function av(r,t,e){let i=Uu(r)/e,n=t||r.drawRange,s=n.start/e,o=(n.start+n.count)/e,a=Math.max(0,s),c=Math.min(i,o)-a;return{offset:Math.floor(a),count:Math.floor(c)}}function cv(r,t){return r.groups.map(e=>({offset:e.start/t,count:e.count/t}))}function Fu(r,t,e){let i=av(r,t,e),n=cv(r,e);if(!n.length)return[i];let s=[],o=i.offset,a=i.offset+i.count,c=Uu(r)/e,l=[];for(let f of n){let{offset:d,count:g}=f,y=d,m=isFinite(g)?g:c-d,p=d+m;y<a&&p>o&&(l.push({pos:Math.max(o,y),isStart:!0}),l.push({pos:Math.min(a,p),isStart:!1}))}l.sort((f,d)=>f.pos!==d.pos?f.pos-d.pos:f.type==="end"?-1:1);let h=0,u=null;for(let f of l){let d=f.pos;h!==0&&d!==u&&s.push({offset:u,count:d-u}),h+=f.isStart?1:-1,u=d}return s}function lv(r,t){let e=r[r.length-1],i=e.offset+e.count>2**16,n=r.reduce((l,h)=>l+h.count,0),s=i?4:2,o=t?new SharedArrayBuffer(n*s):new ArrayBuffer(n*s),a=i?new Uint32Array(o):new Uint16Array(o),c=0;for(let l=0;l<r.length;l++){let{offset:h,count:u}=r[l];for(let f=0;f<u;f++)a[c+f]=h+f;c+=u}return a}var Ml=class extends _l{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(t){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(t){}constructor(t,e={}){if(t.isBufferGeometry){if(t.index&&t.index.isInterleavedBufferAttribute)throw new Error("BVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("BVH: Only BufferGeometries are supported.");if(e.useSharedArrayBuffer&&!Ap())throw new Error("BVH: SharedArrayBuffer is not available.");super(),this.geometry=t,this.resolvePrimitiveIndex=e.indirect?i=>this._indirectBuffer[i]:i=>i,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,e={...fl,...e},e[qo]||this.init(e)}init(t){let{geometry:e,primitiveStride:i}=this;if(t.indirect){let n=Fu(e,t.range,i),s=lv(n,t.useSharedArrayBuffer);this._indirectBuffer=s}else Rp(e,t);super.init(t),!e.boundingBox&&t.setBoundingBox&&(e.boundingBox=this.getBoundingBox(new le))}getRootRanges(t){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:Fu(this.geometry,t,this.primitiveStride)}raycastObject3D(){throw new Error("BVH: raycastObject3D() not implemented")}};var Ni=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(t,e){let i=1/0,n=-1/0;for(let s=0,o=t.length;s<o;s++){let c=t[s][e];i=c<i?c:i,n=c>n?c:n}this.min=i,this.max=n}setFromPoints(t,e){let i=1/0,n=-1/0;for(let s=0,o=e.length;s<o;s++){let a=e[s],c=t.dot(a);i=c<i?c:i,n=c>n?c:n}this.min=i,this.max=n}isSeparated(t){return this.min>t.max||t.min>this.max}};Ni.prototype.setFromBox=(function(){let r=new D;return function(e,i){let n=i.min,s=i.max,o=1/0,a=-1/0;for(let c=0;c<=1;c++)for(let l=0;l<=1;l++)for(let h=0;h<=1;h++){r.x=n.x*c+s.x*(1-c),r.y=n.y*l+s.y*(1-l),r.z=n.z*h+s.z*(1-h);let u=e.dot(r);o=Math.min(u,o),a=Math.max(u,a)}this.min=o,this.max=a}})();var hv=(function(){let r=new D,t=new D,e=new D;return function(n,s,o){let a=n.start,c=r,l=s.start,h=t;e.subVectors(a,l),r.subVectors(n.end,n.start),t.subVectors(s.end,s.start);let u=e.dot(h),f=h.dot(c),d=h.dot(h),g=e.dot(c),m=c.dot(c)*d-f*f,p,v;m!==0?p=(u*f-g*d)/m:p=0,v=(u+p*f)/d,o.x=p,o.y=v}})(),Zo=(function(){let r=new Rt,t=new D,e=new D;return function(n,s,o,a){hv(n,s,r);let c=r.x,l=r.y;if(c>=0&&c<=1&&l>=0&&l<=1){n.at(c,o),s.at(l,a);return}else if(c>=0&&c<=1){l<0?s.at(0,a):s.at(1,a),n.closestPointToPoint(a,!0,o);return}else if(l>=0&&l<=1){c<0?n.at(0,o):n.at(1,o),s.closestPointToPoint(o,!0,a);return}else{let h;c<0?h=n.start:h=n.end;let u;l<0?u=s.start:u=s.end;let f=t,d=e;if(n.closestPointToPoint(u,!0,t),s.closestPointToPoint(h,!0,e),f.distanceToSquared(u)<=d.distanceToSquared(h)){o.copy(f),a.copy(u);return}else{o.copy(h),a.copy(d);return}}}})(),Cp=(function(){let r=new D,t=new D,e=new vi,i=new Ke;return function(s,o){let{radius:a,center:c}=s,{a:l,b:h,c:u}=o;if(i.start=l,i.end=h,i.closestPointToPoint(c,!0,r).distanceTo(c)<=a||(i.start=l,i.end=u,i.closestPointToPoint(c,!0,r).distanceTo(c)<=a)||(i.start=h,i.end=u,i.closestPointToPoint(c,!0,r).distanceTo(c)<=a))return!0;let y=o.getPlane(e);if(Math.abs(y.distanceToPoint(c))<=a){let p=y.projectPoint(c,t);if(o.containsPoint(p))return!0}return!1}})();var uv=["x","y","z"],Fn=1e-15,Pp=Fn*Fn;function Gi(r){return Math.abs(r)<Fn}var Qe=class extends Ze{constructor(...t){super(...t),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new D),this.satBounds=new Array(4).fill().map(()=>new Ni),this.points=[this.a,this.b,this.c],this.plane=new vi,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new Ke,this.needsUpdate=!0}intersectsSphere(t){return Cp(t,this)}update(){let t=this.a,e=this.b,i=this.c,n=this.points,s=this.satAxes,o=this.satBounds,a=s[0],c=o[0];this.getNormal(a),c.setFromPoints(a,n);let l=s[1],h=o[1];l.subVectors(t,e),h.setFromPoints(l,n);let u=s[2],f=o[2];u.subVectors(e,i),f.setFromPoints(u,n);let d=s[3],g=o[3];d.subVectors(i,t),g.setFromPoints(d,n);let y=l.length(),m=u.length(),p=d.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,y<Fn?m<Fn||p<Fn?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(i)):m<Fn?p<Fn?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(t)):p<Fn&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(i),this.degenerateSegment.end.copy(e)),this.plane.setFromNormalAndCoplanarPoint(a,t),this.needsUpdate=!1}};Qe.prototype.closestPointToSegment=(function(){let r=new D,t=new D,e=new Ke;return function(n,s=null,o=null){this.needsUpdate&&this.update();let{start:a,end:c}=n,l=this.points,h,u=1/0,f=this.plane.distanceToPoint(a),d=this.plane.distanceToPoint(c);if(f*d<0&&this.plane.intersectLine(n,r)!==null&&this.containsPoint(r))return s&&s.copy(r),o&&o.copy(r),0;for(let g=0;g<3;g++){let y=(g+1)%3;e.start.copy(l[g]),e.end.copy(l[y]),Zo(e,n,r,t),h=r.distanceToSquared(t),h<u&&(u=h,s&&s.copy(r),o&&o.copy(t))}return this.closestPointToPoint(a,r),h=a.distanceToSquared(r),h<u&&(u=h,s&&s.copy(r),o&&o.copy(a)),this.closestPointToPoint(c,r),h=c.distanceToSquared(r),h<u&&(u=h,s&&s.copy(r),o&&o.copy(c)),Math.sqrt(u)}})();Qe.prototype.intersectsTriangle=(function(){let r=new Qe,t=new Ni,e=new Ni,i=new D,n=new D,s=new D,o=new D,a=new Ke,c=new Ke,l=new D,h=new Rt,u=new Rt;function f(_,x,M,S){let T=i;!_.isDegenerateIntoPoint&&!_.isDegenerateIntoSegment?T.copy(_.plane.normal):T.copy(x.plane.normal);let E=_.satBounds,w=_.satAxes;for(let P=1;P<4;P++){let L=E[P],z=w[P];if(t.setFromPoints(z,x.points),L.isSeparated(t)||(o.copy(T).cross(z),t.setFromPoints(o,_.points),e.setFromPoints(o,x.points),t.isSeparated(e)))return!1}let b=x.satBounds,C=x.satAxes;for(let P=1;P<4;P++){let L=b[P],z=C[P];if(t.setFromPoints(z,_.points),L.isSeparated(t)||(o.crossVectors(T,z),t.setFromPoints(o,_.points),e.setFromPoints(o,x.points),t.isSeparated(e)))return!1}return M&&(S||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),M.start.set(0,0,0),M.end.set(0,0,0)),!0}function d(_,x,M,S,T,E,w,b,C,P,L){let z=w/(w-b);P.x=S+(T-S)*z,L.start.subVectors(x,_).multiplyScalar(z).add(_),z=w/(w-C),P.y=S+(E-S)*z,L.end.subVectors(M,_).multiplyScalar(z).add(_)}function g(_,x,M,S,T,E,w,b,C,P,L){if(T>0)d(_.c,_.a,_.b,S,x,M,C,w,b,P,L);else if(E>0)d(_.b,_.a,_.c,M,x,S,b,w,C,P,L);else if(b*C>0||w!=0)d(_.a,_.b,_.c,x,M,S,w,b,C,P,L);else if(b!=0)d(_.b,_.a,_.c,M,x,S,b,w,C,P,L);else if(C!=0)d(_.c,_.a,_.b,S,x,M,C,w,b,P,L);else return!0;return!1}function y(_,x,M,S){let T=x.degenerateSegment,E=_.plane.distanceToPoint(T.start),w=_.plane.distanceToPoint(T.end);return Gi(E)?Gi(w)?f(_,x,M,S):(M&&(M.start.copy(T.start),M.end.copy(T.start)),_.containsPoint(T.start)):Gi(w)?(M&&(M.start.copy(T.end),M.end.copy(T.end)),_.containsPoint(T.end)):_.plane.intersectLine(T,i)!=null?(M&&(M.start.copy(i),M.end.copy(i)),_.containsPoint(i)):!1}function m(_,x,M){let S=x.a;return Gi(_.plane.distanceToPoint(S))&&_.containsPoint(S)?(M&&(M.start.copy(S),M.end.copy(S)),!0):!1}function p(_,x,M){let S=_.degenerateSegment,T=x.a;return S.closestPointToPoint(T,!0,i),T.distanceToSquared(i)<Pp?(M&&(M.start.copy(T),M.end.copy(T)),!0):!1}function v(_,x,M,S){if(_.isDegenerateIntoSegment)if(x.isDegenerateIntoSegment){let T=_.degenerateSegment,E=x.degenerateSegment,w=n,b=s;T.delta(w),E.delta(b);let C=i.subVectors(E.start,T.start),P=w.x*b.y-w.y*b.x;if(Gi(P))return!1;let L=(C.x*b.y-C.y*b.x)/P,z=-(w.x*C.y-w.y*C.x)/P;if(L<0||L>1||z<0||z>1)return!1;let F=T.start.z+w.z*L,O=E.start.z+b.z*z;return Gi(F-O)?(M&&(M.start.copy(T.start).addScaledVector(w,L),M.end.copy(T.start).addScaledVector(w,L)),!0):!1}else return x.isDegenerateIntoPoint?p(_,x,M):y(x,_,M,S);else{if(_.isDegenerateIntoPoint)return x.isDegenerateIntoPoint?x.a.distanceToSquared(_.a)<Pp?(M&&(M.start.copy(_.a),M.end.copy(_.a)),!0):!1:x.isDegenerateIntoSegment?p(x,_,M):m(x,_,M);if(x.isDegenerateIntoPoint)return m(_,x,M);if(x.isDegenerateIntoSegment)return y(_,x,M,S)}}return function(x,M=null,S=!1){this.needsUpdate&&this.update(),x.isExtendedTriangle?x.needsUpdate&&x.update():(r.copy(x),r.update(),x=r);let T=v(this,x,M,S);if(T!==void 0)return T;let E=this.plane,w=x.plane,b=w.distanceToPoint(this.a),C=w.distanceToPoint(this.b),P=w.distanceToPoint(this.c);Gi(b)&&(b=0),Gi(C)&&(C=0),Gi(P)&&(P=0);let L=b*C,z=b*P;if(L>0&&z>0)return!1;let F=E.distanceToPoint(x.a),O=E.distanceToPoint(x.b),$=E.distanceToPoint(x.c);Gi(F)&&(F=0),Gi(O)&&(O=0),Gi($)&&($=0);let H=F*O,it=F*$;if(H>0&&it>0)return!1;n.copy(E.normal),s.copy(w.normal);let ht=n.cross(s),dt=0,Ot=Math.abs(ht.x),ee=Math.abs(ht.y);ee>Ot&&(Ot=ee,dt=1),Math.abs(ht.z)>Ot&&(dt=2);let Zt=uv[dt],Z=this.a[Zt],K=this.b[Zt],mt=this.c[Zt],Lt=x.a[Zt],bt=x.b[Zt],Jt=x.c[Zt];if(g(this,Z,K,mt,L,z,b,C,P,h,a))return f(this,x,M,S);if(g(x,Lt,bt,Jt,H,it,F,O,$,u,c))return f(this,x,M,S);if(h.y<h.x){let Oe=h.y;h.y=h.x,h.x=Oe,l.copy(a.start),a.start.copy(a.end),a.end.copy(l)}if(u.y<u.x){let Oe=u.y;u.y=u.x,u.x=Oe,l.copy(c.start),c.start.copy(c.end),c.end.copy(l)}return h.y<u.x||u.y<h.x?!1:(M&&(u.x>h.x?M.start.copy(c.start):M.start.copy(a.start),u.y<h.y?M.end.copy(c.end):M.end.copy(a.end)),!0)}})();Qe.prototype.distanceToPoint=(function(){let r=new D;return function(e){return this.closestPointToPoint(e,r),e.distanceTo(r)}})();Qe.prototype.distanceToTriangle=(function(){let r=new D,t=new D,e=["a","b","c"],i=new Ke,n=new Ke;return function(o,a=null,c=null){let l=a||c?i:null;if(this.intersectsTriangle(o,l,!0))return(a||c)&&(a&&l.getCenter(a),c&&l.getCenter(c)),0;let h=1/0;for(let u=0;u<3;u++){let f,d=e[u],g=o[d];this.closestPointToPoint(g,r),f=g.distanceToSquared(r),f<h&&(h=f,a&&a.copy(r),c&&c.copy(g));let y=this[d];o.closestPointToPoint(y,r),f=y.distanceToSquared(r),f<h&&(h=f,a&&a.copy(y),c&&c.copy(r))}for(let u=0;u<3;u++){let f=e[u],d=e[(u+1)%3];i.set(this[f],this[d]);for(let g=0;g<3;g++){let y=e[g],m=e[(g+1)%3];n.set(o[y],o[m]),Zo(i,n,r,t);let p=r.distanceToSquared(t);p<h&&(h=p,a&&a.copy(r),c&&c.copy(t))}}return Math.sqrt(h)}})();var ze=class{constructor(t,e,i){this.isOrientedBox=!0,this.min=new D,this.max=new D,this.matrix=new Ut,this.invMatrix=new Ut,this.points=new Array(8).fill().map(()=>new D),this.satAxes=new Array(3).fill().map(()=>new D),this.satBounds=new Array(3).fill().map(()=>new Ni),this.alignedSatBounds=new Array(3).fill().map(()=>new Ni),this.needsUpdate=!1,t&&this.min.copy(t),e&&this.max.copy(e),i&&this.matrix.copy(i)}set(t,e,i){this.min.copy(t),this.max.copy(e),this.matrix.copy(i),this.needsUpdate=!0}copy(t){this.min.copy(t.min),this.max.copy(t.max),this.matrix.copy(t.matrix),this.needsUpdate=!0}};ze.prototype.update=(function(){return function(){let t=this.matrix,e=this.min,i=this.max,n=this.points;for(let l=0;l<=1;l++)for(let h=0;h<=1;h++)for(let u=0;u<=1;u++){let f=1*l|2*h|4*u,d=n[f];d.x=l?i.x:e.x,d.y=h?i.y:e.y,d.z=u?i.z:e.z,d.applyMatrix4(t)}let s=this.satBounds,o=this.satAxes,a=n[0];for(let l=0;l<3;l++){let h=o[l],u=s[l],f=1<<l,d=n[f];h.subVectors(a,d),u.setFromPoints(h,n)}let c=this.alignedSatBounds;c[0].setFromPointsField(n,"x"),c[1].setFromPointsField(n,"y"),c[2].setFromPointsField(n,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();ze.prototype.intersectsBox=(function(){let r=new Ni;return function(e){this.needsUpdate&&this.update();let i=e.min,n=e.max,s=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(r.min=i.x,r.max=n.x,a[0].isSeparated(r)||(r.min=i.y,r.max=n.y,a[1].isSeparated(r))||(r.min=i.z,r.max=n.z,a[2].isSeparated(r)))return!1;for(let c=0;c<3;c++){let l=o[c],h=s[c];if(r.setFromBox(l,e),h.isSeparated(r))return!1}return!0}})();ze.prototype.intersectsTriangle=(function(){let r=new Qe,t=new Array(3),e=new Ni,i=new Ni,n=new D;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(r.copy(o),r.update(),o=r);let a=this.satBounds,c=this.satAxes;t[0]=o.a,t[1]=o.b,t[2]=o.c;for(let f=0;f<3;f++){let d=a[f],g=c[f];if(e.setFromPoints(g,t),d.isSeparated(e))return!1}let l=o.satBounds,h=o.satAxes,u=this.points;for(let f=0;f<3;f++){let d=l[f],g=h[f];if(e.setFromPoints(g,u),d.isSeparated(e))return!1}for(let f=0;f<3;f++){let d=c[f];for(let g=0;g<4;g++){let y=h[g];if(n.crossVectors(d,y),e.setFromPoints(n,t),i.setFromPoints(n,u),e.isSeparated(i))return!1}}return!0}})();ze.prototype.closestPointToPoint=(function(){return function(t,e){return this.needsUpdate&&this.update(),e.copy(t).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),e}})();ze.prototype.distanceToPoint=(function(){let r=new D;return function(e){return this.closestPointToPoint(e,r),e.distanceTo(r)}})();ze.prototype.distanceToBox=(function(){let r=["x","y","z"],t=new Array(12).fill().map(()=>new Ke),e=new Array(12).fill().map(()=>new Ke),i=new D,n=new D;return function(o,a=0,c=null,l=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(c||l)&&(o.getCenter(n),this.closestPointToPoint(n,i),o.closestPointToPoint(i,n),c&&c.copy(i),l&&l.copy(n)),0;let h=a*a,u=o.min,f=o.max,d=this.points,g=1/0;for(let m=0;m<8;m++){let p=d[m];n.copy(p).clamp(u,f);let v=p.distanceToSquared(n);if(v<g&&(g=v,c&&c.copy(p),l&&l.copy(n),v<h))return Math.sqrt(v)}let y=0;for(let m=0;m<3;m++)for(let p=0;p<=1;p++)for(let v=0;v<=1;v++){let _=(m+1)%3,x=(m+2)%3,M=p<<_|v<<x,S=1<<m|p<<_|v<<x,T=d[M],E=d[S];t[y].set(T,E);let b=r[m],C=r[_],P=r[x],L=e[y],z=L.start,F=L.end;z[b]=u[b],z[C]=p?u[C]:f[C],z[P]=v?u[P]:f[P],F[b]=f[b],F[C]=p?u[C]:f[C],F[P]=v?u[P]:f[P],y++}for(let m=0;m<=1;m++)for(let p=0;p<=1;p++)for(let v=0;v<=1;v++){n.x=m?f.x:u.x,n.y=p?f.y:u.y,n.z=v?f.z:u.z,this.closestPointToPoint(n,i);let _=n.distanceToSquared(i);if(_<g&&(g=_,c&&c.copy(i),l&&l.copy(n),_<h))return Math.sqrt(_)}for(let m=0;m<12;m++){let p=t[m];for(let v=0;v<12;v++){let _=e[v];Zo(p,_,i,n);let x=i.distanceToSquared(n);if(x<g&&(g=x,c&&c.copy(i),l&&l.copy(n),x<h))return Math.sqrt(x)}}return Math.sqrt(g)}})();var Bu=class extends hs{constructor(){super(()=>new Qe)}},mi=new Bu;var $o=new D,ku=new D;function Ip(r,t,e={},i=0,n=1/0){let s=i*i,o=n*n,a=1/0,c=null;if(r.shapecast({boundsTraverseOrder:h=>($o.copy(t).clamp(h.min,h.max),$o.distanceToSquared(t)),intersectsBounds:(h,u,f)=>f<a&&f<o,intersectsTriangle:(h,u)=>{h.closestPointToPoint(t,$o);let f=t.distanceToSquared($o);return f<a&&(ku.copy($o),a=f,c=u),f<s}}),a===1/0)return null;let l=Math.sqrt(a);return e.point?e.point.copy(ku):e.point=ku.clone(),e.distance=l,e.faceIndex=c,e}var bl=parseInt("180")>=169,fv=parseInt("180")<=161,qs=new D,Xs=new D,Ys=new D,Sl=new Rt,wl=new Rt,Tl=new Rt,Lp=new D,Dp=new D,zp=new D,Jo=new D;function dv(r,t,e,i,n,s,o,a){let c;if(s===je?c=r.intersectTriangle(i,e,t,!0,n):c=r.intersectTriangle(t,e,i,s!==Be,n),c===null)return null;let l=r.origin.distanceTo(n);return l<o||l>a?null:{distance:l,point:n.clone()}}function Np(r,t,e,i,n,s,o,a,c,l,h){qs.fromBufferAttribute(t,s),Xs.fromBufferAttribute(t,o),Ys.fromBufferAttribute(t,a);let u=dv(r,qs,Xs,Ys,Jo,c,l,h);if(u){if(i){Sl.fromBufferAttribute(i,s),wl.fromBufferAttribute(i,o),Tl.fromBufferAttribute(i,a),u.uv=new Rt;let d=Ze.getInterpolation(Jo,qs,Xs,Ys,Sl,wl,Tl,u.uv);bl||(u.uv=d)}if(n){Sl.fromBufferAttribute(n,s),wl.fromBufferAttribute(n,o),Tl.fromBufferAttribute(n,a),u.uv1=new Rt;let d=Ze.getInterpolation(Jo,qs,Xs,Ys,Sl,wl,Tl,u.uv1);bl||(u.uv1=d),fv&&(u.uv2=u.uv1)}if(e){Lp.fromBufferAttribute(e,s),Dp.fromBufferAttribute(e,o),zp.fromBufferAttribute(e,a),u.normal=new D;let d=Ze.getInterpolation(Jo,qs,Xs,Ys,Lp,Dp,zp,u.normal);u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1),bl||(u.normal=d)}let f={a:s,b:o,c:a,normal:new D,materialIndex:0};if(Ze.getNormal(qs,Xs,Ys,f.normal),u.face=f,u.faceIndex=s,bl){let d=new D;Ze.getBarycoord(Jo,qs,Xs,Ys,d),u.barycoord=d}}return u}function Up(r){return r&&r.isMaterial?r.side:r}function qr(r,t,e,i,n,s,o){let a=i*3,c=a+0,l=a+1,h=a+2,{index:u,groups:f}=r;r.index&&(c=u.getX(c),l=u.getX(l),h=u.getX(h));let{position:d,normal:g,uv:y,uv1:m}=r.attributes;if(Array.isArray(t)){let p=i*3;for(let v=0,_=f.length;v<_;v++){let{start:x,count:M,materialIndex:S}=f[v];if(p>=x&&p<x+M){let T=Up(t[S]),E=Np(e,d,g,y,m,c,l,h,T,s,o);if(E)if(E.faceIndex=i,E.face.materialIndex=S,n)n.push(E);else return E}}}else{let p=Up(t),v=Np(e,d,g,y,m,c,l,h,p,s,o);if(v)if(v.faceIndex=i,v.face.materialIndex=0,n)n.push(v);else return v}return null}function ye(r,t,e,i){let n=r.a,s=r.b,o=r.c,a=t,c=t+1,l=t+2;e&&(a=e.getX(a),c=e.getX(c),l=e.getX(l)),n.x=i.getX(a),n.y=i.getY(a),n.z=i.getZ(a),s.x=i.getX(c),s.y=i.getY(c),s.z=i.getZ(c),o.x=i.getX(l),o.y=i.getY(l),o.z=i.getZ(l)}function Fp(r,t,e,i,n,s,o,a){let{geometry:c,_indirectBuffer:l}=r;for(let h=i,u=i+n;h<u;h++)qr(c,t,e,h,s,o,a)}function Bp(r,t,e,i,n,s,o){let{geometry:a,_indirectBuffer:c}=r,l=1/0,h=null;for(let u=i,f=i+n;u<f;u++){let d;d=qr(a,t,e,u,null,s,o),d&&d.distance<l&&(h=d,l=d.distance)}return h}function kp(r,t,e,i,n,s,o){let{geometry:a}=e,{index:c}=a,l=a.attributes.position;for(let h=r,u=t+r;h<u;h++){let f;if(f=h,ye(o,f*3,c,l),o.needsUpdate=!0,i(o,f,n,s))return!0}return!1}function Op(r,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=r.geometry,i=e.index?e.index.array:null,n=e.attributes.position,s,o,a,c,l=0,h=r._roots;for(let f=0,d=h.length;f<d;f++)s=h[f],o=new Uint32Array(s),a=new Uint16Array(s),c=new Float32Array(s),u(0,l),l+=s.byteLength;function u(f,d,g=!1){let y=f*2;if(Qt(y,a)){let m=ae(f,o),p=fe(y,a),v=1/0,_=1/0,x=1/0,M=-1/0,S=-1/0,T=-1/0;for(let E=3*m,w=3*(m+p);E<w;E++){let b=i[E],C=n.getX(b),P=n.getY(b),L=n.getZ(b);C<v&&(v=C),C>M&&(M=C),P<_&&(_=P),P>S&&(S=P),L<x&&(x=L),L>T&&(T=L)}return c[f+0]!==v||c[f+1]!==_||c[f+2]!==x||c[f+3]!==M||c[f+4]!==S||c[f+5]!==T?(c[f+0]=v,c[f+1]=_,c[f+2]=x,c[f+3]=M,c[f+4]=S,c[f+5]=T,!0):!1}else{let m=se(f),p=re(f,o),v=g,_=!1,x=!1;if(t){if(!v){let b=m/8+d/32,C=p/8+d/32;_=t.has(b),x=t.has(C),v=!_&&!x}}else _=!0,x=!0;let M=v||_,S=v||x,T=!1;M&&(T=u(m,d,v));let E=!1;S&&(E=u(p,d,v));let w=T||E;if(w)for(let b=0;b<3;b++){let C=m+b,P=p+b,L=c[C],z=c[C+3],F=c[P],O=c[P+3];c[f+b]=L<F?L:F,c[f+b+3]=z>O?z:O}return w}}}function li(r,t,e,i,n){let s,o,a,c,l,h,u=1/e.direction.x,f=1/e.direction.y,d=1/e.direction.z,g=e.origin.x,y=e.origin.y,m=e.origin.z,p=t[r],v=t[r+3],_=t[r+1],x=t[r+3+1],M=t[r+2],S=t[r+3+2];return u>=0?(s=(p-g)*u,o=(v-g)*u):(s=(v-g)*u,o=(p-g)*u),f>=0?(a=(_-y)*f,c=(x-y)*f):(a=(x-y)*f,c=(_-y)*f),s>c||a>o||((a>s||isNaN(s))&&(s=a),(c<o||isNaN(o))&&(o=c),d>=0?(l=(M-m)*d,h=(S-m)*d):(l=(S-m)*d,h=(M-m)*d),s>h||l>o)?!1:((l>s||s!==s)&&(s=l),(h<o||o!==o)&&(o=h),s<=n&&o>=i)}function Vp(r,t,e,i,n,s,o,a){let{geometry:c,_indirectBuffer:l}=r;for(let h=i,u=i+n;h<u;h++){let f=l?l[h]:h;qr(c,t,e,f,s,o,a)}}function Hp(r,t,e,i,n,s,o){let{geometry:a,_indirectBuffer:c}=r,l=1/0,h=null;for(let u=i,f=i+n;u<f;u++){let d;d=qr(a,t,e,c?c[u]:u,null,s,o),d&&d.distance<l&&(h=d,l=d.distance)}return h}function Gp(r,t,e,i,n,s,o){let{geometry:a}=e,{index:c}=a,l=a.attributes.position;for(let h=r,u=t+r;h<u;h++){let f;if(f=e.resolveTriangleIndex(h),ye(o,f*3,c,l),o.needsUpdate=!0,i(o,f,n,s))return!0}return!1}function Wp(r,t,e,i,n,s,o){$t.setBuffer(r._roots[t]),li(0,$t.float32Array,i,s,o)&&Ou(0,r,e,i,n,s,o),$t.clearBuffer()}function Ou(r,t,e,i,n,s,o){let{float32Array:a,uint16Array:c,uint32Array:l}=$t,h=r*2;if(Qt(h,c)){let f=ae(r,l),d=fe(h,c);Fp(t,e,i,f,d,n,s,o)}else{let f=se(r);li(f,a,i,s,o)&&Ou(f,t,e,i,n,s,o);let d=re(r,l);li(d,a,i,s,o)&&Ou(d,t,e,i,n,s,o)}}var pv=["x","y","z"];function qp(r,t,e,i,n,s){$t.setBuffer(r._roots[t]);let o=null;return li(0,$t.float32Array,i,n,s)&&(o=Vu(0,r,e,i,n,s)),$t.clearBuffer(),o}function Vu(r,t,e,i,n,s){let{float32Array:o,uint16Array:a,uint32Array:c}=$t,l=r*2;if(Qt(l,a)){let u=ae(r,c),f=fe(l,a);return Bp(t,e,i,u,f,n,s)}else{let u=Fr(r,c),f=pv[u],g=i.direction[f]>=0,y,m;g?(y=se(r),m=re(r,c)):(y=re(r,c),m=se(r));let v=li(y,o,i,n,s)?Vu(y,t,e,i,n,s):null;if(v){let M=v.point[f];if(g?M<=o[m+u]:M>=o[m+u+3])return v}let x=li(m,o,i,n,s)?Vu(m,t,e,i,n,s):null;return v&&x?v.distance<=x.distance?v:x:v||x||null}}var El=new le,Xr=new Qe,Yr=new Qe,Ko=new Ut,Xp=new ze,Al=new ze;function Yp(r,t,e,i){$t.setBuffer(r._roots[t]);let n=Hu(0,r,e,i);return $t.clearBuffer(),n}function Hu(r,t,e,i,n=null){let{float32Array:s,uint16Array:o,uint32Array:a}=$t,c=r*2;if(n===null&&(e.boundingBox||e.computeBoundingBox(),Xp.set(e.boundingBox.min,e.boundingBox.max,i),n=Xp),Qt(c,o)){let h=t.geometry,u=h.index,f=h.attributes.position,d=e.index,g=e.attributes.position,y=ae(r,a),m=fe(c,o);if(Ko.copy(i).invert(),e.boundsTree)return xe(r,s,Al),Al.matrix.copy(Ko),Al.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:v=>Al.intersectsBox(v),intersectsTriangle:v=>{v.a.applyMatrix4(i),v.b.applyMatrix4(i),v.c.applyMatrix4(i),v.needsUpdate=!0;for(let _=y*3,x=(m+y)*3;_<x;_+=3)if(ye(Yr,_,u,f),Yr.needsUpdate=!0,v.intersectsTriangle(Yr))return!0;return!1}});{let p=ds(e);for(let v=y*3,_=(m+y)*3;v<_;v+=3){ye(Xr,v,u,f),Xr.a.applyMatrix4(Ko),Xr.b.applyMatrix4(Ko),Xr.c.applyMatrix4(Ko),Xr.needsUpdate=!0;for(let x=0,M=p*3;x<M;x+=3)if(ye(Yr,x,d,g),Yr.needsUpdate=!0,Xr.intersectsTriangle(Yr))return!0}}}else{let h=se(r),u=re(r,a);return xe(h,s,El),!!(n.intersectsBox(El)&&Hu(h,t,e,i,n)||(xe(u,s,El),n.intersectsBox(El)&&Hu(u,t,e,i,n)))}}var Rl=new Ut,Gu=new ze,jo=new ze,mv=new D,gv=new D,xv=new D,yv=new D;function Zp(r,t,e,i={},n={},s=0,o=1/0){t.boundingBox||t.computeBoundingBox(),Gu.set(t.boundingBox.min,t.boundingBox.max,e),Gu.needsUpdate=!0;let a=r.geometry,c=a.attributes.position,l=a.index,h=t.attributes.position,u=t.index,f=mi.getPrimitive(),d=mi.getPrimitive(),g=mv,y=gv,m=null,p=null;n&&(m=xv,p=yv);let v=1/0,_=null,x=null;return Rl.copy(e).invert(),jo.matrix.copy(Rl),r.shapecast({boundsTraverseOrder:M=>Gu.distanceToBox(M),intersectsBounds:(M,S,T)=>T<v&&T<o?(S&&(jo.min.copy(M.min),jo.max.copy(M.max),jo.needsUpdate=!0),!0):!1,intersectsRange:(M,S)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:E=>jo.distanceToBox(E),intersectsBounds:(E,w,b)=>b<v&&b<o,intersectsRange:(E,w)=>{for(let b=E,C=E+w;b<C;b++){ye(d,3*b,u,h),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let P=M,L=M+S;P<L;P++){ye(f,3*P,l,c),f.needsUpdate=!0;let z=f.distanceToTriangle(d,g,m);if(z<v&&(y.copy(g),p&&p.copy(m),v=z,_=P,x=b),z<s)return!0}}}});{let T=ds(t);for(let E=0,w=T;E<w;E++){ye(d,3*E,u,h),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let b=M,C=M+S;b<C;b++){ye(f,3*b,l,c),f.needsUpdate=!0;let P=f.distanceToTriangle(d,g,m);if(P<v&&(y.copy(g),p&&p.copy(m),v=P,_=b,x=E),P<s)return!0}}}}}),mi.releasePrimitive(f),mi.releasePrimitive(d),v===1/0?null:(i.point?i.point.copy(y):i.point=y.clone(),i.distance=v,i.faceIndex=_,n&&(n.point?n.point.copy(p):n.point=p.clone(),n.point.applyMatrix4(Rl),y.applyMatrix4(Rl),n.distance=y.sub(n.point).length(),n.faceIndex=x),i)}function $p(r,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=r.geometry,i=e.index?e.index.array:null,n=e.attributes.position,s,o,a,c,l=0,h=r._roots;for(let f=0,d=h.length;f<d;f++)s=h[f],o=new Uint32Array(s),a=new Uint16Array(s),c=new Float32Array(s),u(0,l),l+=s.byteLength;function u(f,d,g=!1){let y=f*2;if(Qt(y,a)){let m=ae(f,o),p=fe(y,a),v=1/0,_=1/0,x=1/0,M=-1/0,S=-1/0,T=-1/0;for(let E=m,w=m+p;E<w;E++){let b=3*r.resolveTriangleIndex(E);for(let C=0;C<3;C++){let P=b+C;P=i?i[P]:P;let L=n.getX(P),z=n.getY(P),F=n.getZ(P);L<v&&(v=L),L>M&&(M=L),z<_&&(_=z),z>S&&(S=z),F<x&&(x=F),F>T&&(T=F)}}return c[f+0]!==v||c[f+1]!==_||c[f+2]!==x||c[f+3]!==M||c[f+4]!==S||c[f+5]!==T?(c[f+0]=v,c[f+1]=_,c[f+2]=x,c[f+3]=M,c[f+4]=S,c[f+5]=T,!0):!1}else{let m=se(f),p=re(f,o),v=g,_=!1,x=!1;if(t){if(!v){let b=m/8+d/32,C=p/8+d/32;_=t.has(b),x=t.has(C),v=!_&&!x}}else _=!0,x=!0;let M=v||_,S=v||x,T=!1;M&&(T=u(m,d,v));let E=!1;S&&(E=u(p,d,v));let w=T||E;if(w)for(let b=0;b<3;b++){let C=m+b,P=p+b,L=c[C],z=c[C+3],F=c[P],O=c[P+3];c[f+b]=L<F?L:F,c[f+b+3]=z>O?z:O}return w}}}function Jp(r,t,e,i,n,s,o){$t.setBuffer(r._roots[t]),li(0,$t.float32Array,i,s,o)&&Wu(0,r,e,i,n,s,o),$t.clearBuffer()}function Wu(r,t,e,i,n,s,o){let{float32Array:a,uint16Array:c,uint32Array:l}=$t,h=r*2;if(Qt(h,c)){let f=ae(r,l),d=fe(h,c);Vp(t,e,i,f,d,n,s,o)}else{let f=se(r);li(f,a,i,s,o)&&Wu(f,t,e,i,n,s,o);let d=re(r,l);li(d,a,i,s,o)&&Wu(d,t,e,i,n,s,o)}}var vv=["x","y","z"];function Kp(r,t,e,i,n,s){$t.setBuffer(r._roots[t]);let o=null;return li(0,$t.float32Array,i,n,s)&&(o=qu(0,r,e,i,n,s)),$t.clearBuffer(),o}function qu(r,t,e,i,n,s){let{float32Array:o,uint16Array:a,uint32Array:c}=$t,l=r*2;if(Qt(l,a)){let u=ae(r,c),f=fe(l,a);return Hp(t,e,i,u,f,n,s)}else{let u=Fr(r,c),f=vv[u],g=i.direction[f]>=0,y,m;g?(y=se(r),m=re(r,c)):(y=re(r,c),m=se(r));let v=li(y,o,i,n,s)?qu(y,t,e,i,n,s):null;if(v){let M=v.point[f];if(g?M<=o[m+u]:M>=o[m+u+3])return v}let x=li(m,o,i,n,s)?qu(m,t,e,i,n,s):null;return v&&x?v.distance<=x.distance?v:x:v||x||null}}var Cl=new le,Zr=new Qe,$r=new Qe,Qo=new Ut,jp=new ze,Pl=new ze;function Qp(r,t,e,i){$t.setBuffer(r._roots[t]);let n=Xu(0,r,e,i);return $t.clearBuffer(),n}function Xu(r,t,e,i,n=null){let{float32Array:s,uint16Array:o,uint32Array:a}=$t,c=r*2;if(n===null&&(e.boundingBox||e.computeBoundingBox(),jp.set(e.boundingBox.min,e.boundingBox.max,i),n=jp),Qt(c,o)){let h=t.geometry,u=h.index,f=h.attributes.position,d=e.index,g=e.attributes.position,y=ae(r,a),m=fe(c,o);if(Qo.copy(i).invert(),e.boundsTree)return xe(r,s,Pl),Pl.matrix.copy(Qo),Pl.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:v=>Pl.intersectsBox(v),intersectsTriangle:v=>{v.a.applyMatrix4(i),v.b.applyMatrix4(i),v.c.applyMatrix4(i),v.needsUpdate=!0;for(let _=y,x=m+y;_<x;_++)if(ye($r,3*t.resolveTriangleIndex(_),u,f),$r.needsUpdate=!0,v.intersectsTriangle($r))return!0;return!1}});{let p=ds(e);for(let v=y,_=m+y;v<_;v++){let x=t.resolveTriangleIndex(v);ye(Zr,3*x,u,f),Zr.a.applyMatrix4(Qo),Zr.b.applyMatrix4(Qo),Zr.c.applyMatrix4(Qo),Zr.needsUpdate=!0;for(let M=0,S=p*3;M<S;M+=3)if(ye($r,M,d,g),$r.needsUpdate=!0,Zr.intersectsTriangle($r))return!0}}}else{let h=se(r),u=re(r,a);return xe(h,s,Cl),!!(n.intersectsBox(Cl)&&Xu(h,t,e,i,n)||(xe(u,s,Cl),n.intersectsBox(Cl)&&Xu(u,t,e,i,n)))}}var Il=new Ut,Yu=new ze,ta=new ze,_v=new D,Mv=new D,bv=new D,Sv=new D;function t0(r,t,e,i={},n={},s=0,o=1/0){t.boundingBox||t.computeBoundingBox(),Yu.set(t.boundingBox.min,t.boundingBox.max,e),Yu.needsUpdate=!0;let a=r.geometry,c=a.attributes.position,l=a.index,h=t.attributes.position,u=t.index,f=mi.getPrimitive(),d=mi.getPrimitive(),g=_v,y=Mv,m=null,p=null;n&&(m=bv,p=Sv);let v=1/0,_=null,x=null;return Il.copy(e).invert(),ta.matrix.copy(Il),r.shapecast({boundsTraverseOrder:M=>Yu.distanceToBox(M),intersectsBounds:(M,S,T)=>T<v&&T<o?(S&&(ta.min.copy(M.min),ta.max.copy(M.max),ta.needsUpdate=!0),!0):!1,intersectsRange:(M,S)=>{if(t.boundsTree){let T=t.boundsTree;return T.shapecast({boundsTraverseOrder:E=>ta.distanceToBox(E),intersectsBounds:(E,w,b)=>b<v&&b<o,intersectsRange:(E,w)=>{for(let b=E,C=E+w;b<C;b++){let P=T.resolveTriangleIndex(b);ye(d,3*P,u,h),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let L=M,z=M+S;L<z;L++){let F=r.resolveTriangleIndex(L);ye(f,3*F,l,c),f.needsUpdate=!0;let O=f.distanceToTriangle(d,g,m);if(O<v&&(y.copy(g),p&&p.copy(m),v=O,_=L,x=b),O<s)return!0}}}})}else{let T=ds(t);for(let E=0,w=T;E<w;E++){ye(d,3*E,u,h),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let b=M,C=M+S;b<C;b++){let P=r.resolveTriangleIndex(b);ye(f,3*P,l,c),f.needsUpdate=!0;let L=f.distanceToTriangle(d,g,m);if(L<v&&(y.copy(g),p&&p.copy(m),v=L,_=b,x=E),L<s)return!0}}}}}),mi.releasePrimitive(f),mi.releasePrimitive(d),v===1/0?null:(i.point?i.point.copy(y):i.point=y.clone(),i.distance=v,i.faceIndex=_,n&&(n.point?n.point.copy(p):n.point=p.clone(),n.point.applyMatrix4(Il),y.applyMatrix4(Il),n.distance=y.sub(n.point).length(),n.faceIndex=x),i)}function Zu(r,t,e){return r===null?null:(r.point.applyMatrix4(t.matrixWorld),r.distance=r.point.distanceTo(e.ray.origin),r.object=t,r)}var Ll=new ze,Dl=new Dn,e0=new D,i0=new Ut,n0=new D,$u=["getX","getY","getZ"],zl=class r extends Ml{static serialize(t,e={}){e={cloneBuffers:!0,...e};let i=t.geometry,n=t._roots,s=t._indirectBuffer,o=i.getIndex(),a={version:1,roots:null,index:null,indirectBuffer:null};return e.cloneBuffers?(a.roots=n.map(c=>c.slice()),a.index=o?o.array.slice():null,a.indirectBuffer=s?s.slice():null):(a.roots=n,a.index=o?o.array:null,a.indirectBuffer=s),a}static deserialize(t,e,i={}){i={setIndex:!0,indirect:!!t.indirectBuffer,...i};let{index:n,roots:s,indirectBuffer:o}=t;t.version||(console.warn("MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data."),c(s));let a=new r(e,{...i,[qo]:!0});if(a._roots=s,a._indirectBuffer=o||null,i.setIndex){let l=e.getIndex();if(l===null){let h=new Ct(t.index,1,!1);e.setIndex(h)}else l.array!==n&&(l.array.set(n),l.needsUpdate=!0)}return a;function c(l){for(let h=0;h<l.length;h++){let u=l[h],f=new Uint32Array(u),d=new Uint16Array(u);for(let g=0,y=u.byteLength/32;g<y;g++){let m=8*g,p=2*m;Qt(p,d)||(f[m+6]=f[m+6]/8-g)}}}}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}constructor(t,e={}){e.maxLeafTris&&(console.warn('MeshBVH: "maxLeafTris" option has been deprecated. Use "targetLeafSize", instead.'),e={...e,targetLeafSize:e.maxLeafTris}),super(t,e)}shiftTriangleOffsets(t){return super.shiftPrimitiveOffsets(t)}writePrimitiveBounds(t,e,i){let n=this.geometry,s=this._indirectBuffer,o=n.attributes.position,a=n.index?n.index.array:null,l=(s?s[t]:t)*3,h=l+0,u=l+1,f=l+2;a&&(h=a[h],u=a[u],f=a[f]);for(let d=0;d<3;d++){let g=o[$u[d]](h),y=o[$u[d]](u),m=o[$u[d]](f),p=g;y<p&&(p=y),m<p&&(p=m);let v=g;y>v&&(v=y),m>v&&(v=m),e[i+d]=p,e[i+d+3]=v}return e}computePrimitiveBounds(t,e,i){let n=this.geometry,s=this._indirectBuffer,o=n.attributes.position,a=n.index?n.index.array:null,c=o.normalized;if(t<0||e+t-i.offset>i.length/6)throw new Error("MeshBVH: compute triangle bounds range is invalid.");let l=o.array,h=o.offset||0,u=3;o.isInterleavedBufferAttribute&&(u=o.data.stride);let f=["getX","getY","getZ"],d=i.offset;for(let g=t,y=t+e;g<y;g++){let p=(s?s[g]:g)*3,v=(g-d)*6,_=p+0,x=p+1,M=p+2;a&&(_=a[_],x=a[x],M=a[M]),c||(_=_*u+h,x=x*u+h,M=M*u+h);for(let S=0;S<3;S++){let T,E,w;c?(T=o[f[S]](_),E=o[f[S]](x),w=o[f[S]](M)):(T=l[_+S],E=l[x+S],w=l[M+S]);let b=T;E<b&&(b=E),w<b&&(b=w);let C=T;E>C&&(C=E),w>C&&(C=w);let P=(C-b)/2,L=S*2;i[v+L+0]=b+P,i[v+L+1]=P+(Math.abs(b)+P)*Ur}}return i}raycastObject3D(t,e,i=[]){let{material:n}=t;if(n===void 0)return;i0.copy(t.matrixWorld).invert(),Dl.copy(e.ray).applyMatrix4(i0),n0.setFromMatrixScale(t.matrixWorld),e0.copy(Dl.direction).multiply(n0);let s=e0.length(),o=e.near/s,a=e.far/s;if(e.firstHitOnly===!0){let c=this.raycastFirst(Dl,n,o,a);c=Zu(c,t,e),c&&i.push(c)}else{let c=this.raycast(Dl,n,o,a);for(let l=0,h=c.length;l<h;l++){let u=Zu(c[l],t,e);u&&i.push(u)}}return i}refit(t=null){return(this.indirect?$p:Op)(this,t)}raycast(t,e=Vi,i=0,n=1/0){let s=this._roots,o=[],a=this.indirect?Jp:Wp;for(let c=0,l=s.length;c<l;c++)a(this,c,e,t,o,i,n);return o}raycastFirst(t,e=Vi,i=0,n=1/0){let s=this._roots,o=null,a=this.indirect?Kp:qp;for(let c=0,l=s.length;c<l;c++){let h=a(this,c,e,t,i,n);h!=null&&(o==null||h.distance<o.distance)&&(o=h)}return o}intersectsGeometry(t,e){let i=!1,n=this._roots,s=this.indirect?Qp:Yp;for(let o=0,a=n.length;o<a&&(i=s(this,o,t,e),!i);o++);return i}shapecast(t){let e=mi.getPrimitive(),i=super.shapecast({...t,intersectsPrimitive:t.intersectsTriangle,scratchPrimitive:e,iterate:this.indirect?Gp:kp});return mi.releasePrimitive(e),i}bvhcast(t,e,i){let{intersectsRanges:n,intersectsTriangles:s}=i,o=mi.getPrimitive(),a=this.geometry.index,c=this.geometry.attributes.position,l=this.indirect?g=>{let y=this.resolveTriangleIndex(g);ye(o,y*3,a,c)}:g=>{ye(o,g*3,a,c)},h=mi.getPrimitive(),u=t.geometry.index,f=t.geometry.attributes.position,d=t.indirect?g=>{let y=t.resolveTriangleIndex(g);ye(h,y*3,u,f)}:g=>{ye(h,g*3,u,f)};if(s){if(!(t instanceof r))throw new Error('MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.');let g=(y,m,p,v,_,x,M,S)=>{for(let T=p,E=p+v;T<E;T++){d(T),h.a.applyMatrix4(e),h.b.applyMatrix4(e),h.c.applyMatrix4(e),h.needsUpdate=!0;for(let w=y,b=y+m;w<b;w++)if(l(w),o.needsUpdate=!0,s(o,h,w,T,_,x,M,S))return!0}return!1};if(n){let y=n;n=function(m,p,v,_,x,M,S,T){return y(m,p,v,_,x,M,S,T)?!0:g(m,p,v,_,x,M,S,T)}}else n=g}return super.bvhcast(t,e,{intersectsRanges:n})}intersectsBox(t,e){return Ll.set(t.min,t.max,e),Ll.needsUpdate=!0,this.shapecast({intersectsBounds:i=>Ll.intersectsBox(i),intersectsTriangle:i=>Ll.intersectsTriangle(i)})}intersectsSphere(t){return this.shapecast({intersectsBounds:e=>t.intersectsBox(e),intersectsTriangle:e=>e.intersectsSphere(t)})}closestPointToGeometry(t,e,i={},n={},s=0,o=1/0){return(this.indirect?t0:Zp)(this,t,e,i,n,s,o)}closestPointToPoint(t,e={},i=0,n=1/0){return Ip(this,t,e,i,n)}};var Zs={lamps:[{p:[0,-5,2.6500000000000004],s:[1.2,.6],zone:0,k:.8,c:[1,.84,.5]},{p:[0,2,2.3000000000000003],s:[.6,.6],zone:0,k:.35,c:[1,.84,.5]},{p:[-14.4,13,7.55],s:[2.6,.5],zone:1,k:2.6,c:[1,.84,.5]},{p:[-14.4,30,7.55],s:[2.6,.5],zone:1,k:2.6,c:[1,.84,.5]},{p:[-7.4,13,7.55],s:[2.6,.5],zone:1,k:2.6,c:[1,.84,.5]},{p:[-7.4,21,7.55],s:[2.6,.5],zone:1,k:2.6,c:[1,.84,.5]},{p:[-7.4,30,7.55],s:[2.6,.5],zone:1,k:0,c:[1,.84,.5]},{p:[-7.4,40.5,7.55],s:[2.6,.5],zone:1,k:2.6,c:[1,.84,.5]},{p:[0,13,7.55],s:[2.6,.5],zone:1,k:2.6,c:[1,.84,.5]},{p:[0,21,7.55],s:[2.6,.5],zone:1,k:2.6,c:[1,.84,.5]},{p:[0,30,7.55],s:[2.6,.5],zone:1,k:2.6,c:[1,.84,.5]},{p:[0,40.5,7.55],s:[2.6,.5],zone:1,k:0,c:[1,.84,.5]},{p:[7.4,13,7.55],s:[2.6,.5],zone:1,k:2.6,c:[1,.84,.5]},{p:[7.4,21,7.55],s:[2.6,.5],zone:1,k:2.6,c:[1,.84,.5]},{p:[7.4,40.5,7.55],s:[2.6,.5],zone:1,k:0,c:[1,.84,.5]},{p:[14.4,13,7.55],s:[2.6,.5],zone:1,k:2.6,c:[1,.84,.5]},{p:[14.4,21,7.55],s:[2.6,.5],zone:1,k:0,c:[1,.84,.5]},{p:[14.4,30,7.55],s:[2.6,.5],zone:1,k:0,c:[1,.84,.5]},{p:[14.4,40.5,7.55],s:[2.6,.5],zone:1,k:0,c:[1,.84,.5]},{p:[20.6,13,7.55],s:[2.6,.5],zone:1,k:0,c:[1,.84,.5]},{p:[20.6,21,7.55],s:[2.6,.5],zone:1,k:2.6,c:[1,.84,.5]},{p:[20.6,30,7.55],s:[2.6,.5],zone:1,k:2.6,c:[1,.84,.5]},{p:[20.6,40.5,7.55],s:[2.6,.5],zone:1,k:2.6,c:[1,.84,.5]},{p:[-10.8,41,4],s:[1.2,.6],zone:1,k:0,c:[1,.84,.5]},{p:[0,41,4],s:[1.2,.6],zone:1,k:0,c:[1,.84,.5]},{p:[10.8,41,4],s:[1.2,.6],zone:1,k:0,c:[1,.84,.5]},{p:[18,41,4],s:[1.2,.6],zone:1,k:.8,c:[1,.84,.5]},{p:[-16,43.3,8.35],s:[1.2,.3],zone:1,k:.8,c:[1,.84,.5]},{p:[-5,43.3,8.35],s:[1.2,.3],zone:1,k:0,c:[1,.84,.5]},{p:[5,43.3,8.35],s:[1.2,.3],zone:1,k:.8,c:[1,.84,.5]},{p:[16,43.3,8.35],s:[1.2,.3],zone:1,k:.8,c:[1,.84,.5]},{p:[0,45.6,2.85],s:[.9,.9],zone:2,k:1.1,c:[.8,1,.85]},{p:[29,30,5.15],s:[1.4,.45],zone:3,k:1.25,c:[1,.84,.5]},{p:[33,30,5.15],s:[1.4,.45],zone:3,k:1.25,c:[1,.84,.5]},{p:[37,30,5.15],s:[1.4,.45],zone:3,k:1.25,c:[1,.84,.5]},{p:[41,30,5.15],s:[1.4,.45],zone:3,k:1.25,c:[1,.84,.5]},{p:[49,6,5.15],s:[.45,1.4],zone:3,k:1.25,c:[1,.84,.5]},{p:[49,10,5.15],s:[.45,1.4],zone:3,k:0,c:[1,.84,.5]},{p:[49,18,5.15],s:[.45,1.4],zone:3,k:0,c:[1,.84,.5]},{p:[49,22,5.15],s:[.45,1.4],zone:3,k:1.25,c:[1,.84,.5]},{p:[49,26,5.15],s:[.45,1.4],zone:3,k:0,c:[1,.84,.5]},{p:[41,-20.1,2.24],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[38.9,-18,2.24],s:[.5,.14],zone:4,k:0,c:[1,.84,.5]},{p:[45,-20.1,2.24],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[38.9,-14,2.24],s:[.5,.14],zone:4,k:0,c:[1,.84,.5]},{p:[59.1,-14,2.24],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[53,.1,2.24],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[38.9,-6,2.24],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[38.9,-2,2.24],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[59.1,-18,7.84],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[59.1,-10,7.84],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[53,.1,7.84],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[53,-20.1,7.84],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[38.9,-6,7.84],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[45,.1,13.439999999999998],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[38.9,-14,13.439999999999998],s:[.5,.14],zone:4,k:0,c:[1,.84,.5]},{p:[49,-20.1,13.439999999999998],s:[.5,.14],zone:4,k:0,c:[1,.84,.5]},{p:[38.9,-10,13.439999999999998],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[53,.1,13.439999999999998],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[41,.1,19.04],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[59.1,-18,19.04],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[49,.1,19.04],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[38.9,-10,19.04],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[57,.1,19.04],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[45,-14,22.45],s:[1.8,.5],zone:4,k:7,c:[.86,1,.82]},{p:[45,-10,22.45],s:[1.8,.5],zone:4,k:7,c:[.86,1,.82]},{p:[45,-6,22.45],s:[1.8,.5],zone:4,k:7,c:[.86,1,.82]},{p:[49,-14,22.45],s:[1.8,.5],zone:4,k:7,c:[.86,1,.82]},{p:[49,-10,22.45],s:[1.8,.5],zone:4,k:7,c:[.86,1,.82]},{p:[49,-6,22.45],s:[1.8,.5],zone:4,k:7,c:[.86,1,.82]},{p:[53,-14,22.45],s:[1.8,.5],zone:4,k:7,c:[.86,1,.82]},{p:[53,-10,22.45],s:[1.8,.5],zone:4,k:7,c:[.86,1,.82]},{p:[53,-6,22.45],s:[1.8,.5],zone:4,k:7,c:[.86,1,.82]},{p:[41,-10,5.05],s:[1,.4],zone:4,k:.8,c:[.86,1,.82]},{p:[57,-10,5.05],s:[1,.4],zone:4,k:.8,c:[.86,1,.82]},{p:[49,-1.6,5.05],s:[1,.4],zone:4,k:.8,c:[.86,1,.82]},{p:[49,-18.4,5.05],s:[1,.4],zone:4,k:.8,c:[.86,1,.82]},{p:[45,-10,-3.25],s:[1.2,.4],zone:4,k:0,c:[1,.6,.35]},{p:[53,-10,-3.25],s:[1.2,.4],zone:4,k:0,c:[1,.6,.35]},{p:[61,-2.6,3.1500000000000004],s:[.6,.6],zone:4,k:.5,c:[1,.84,.5]},{p:[61,-17.2,-3.4499999999999997],s:[.6,.6],zone:4,k:.6,c:[1,.5,.3]},{p:[13,-19.5,6.05],s:[2.2,.6],zone:5,k:1.7,c:[.78,1,.94]},{p:[13,-12.5,6.05],s:[2.2,.6],zone:5,k:1.7,c:[.78,1,.94]},{p:[20,-19.5,6.05],s:[2.2,.6],zone:5,k:1.7,c:[.78,1,.94]},{p:[20,-12.5,6.05],s:[2.2,.6],zone:5,k:1.7,c:[.78,1,.94]},{p:[27,-19.5,6.05],s:[2.2,.6],zone:5,k:0,c:[.78,1,.94]},{p:[27,-12.5,6.05],s:[2.2,.6],zone:5,k:1.7,c:[.78,1,.94]},{p:[10,-7.2,5.55],s:[1,.3],zone:5,k:.4,c:[.78,1,.94]},{p:[10,-24.8,5.55],s:[1,.3],zone:5,k:.4,c:[.78,1,.94]},{p:[18,-7.2,5.55],s:[1,.3],zone:5,k:.4,c:[.78,1,.94]},{p:[18,-24.8,5.55],s:[1,.3],zone:5,k:.4,c:[.78,1,.94]},{p:[26,-7.2,5.55],s:[1,.3],zone:5,k:.4,c:[.78,1,.94]},{p:[26,-24.8,5.55],s:[1,.3],zone:5,k:0,c:[.78,1,.94]},{p:[22.5,-28,3.1500000000000004],s:[.5,.5],zone:5,k:.35,c:[1,.55,.3]},{p:[-9,-16.2,4.1000000000000005],s:[1.2,.4],zone:6,k:0,c:[1,.84,.5]},{p:[-3,-16.2,4.1000000000000005],s:[1.2,.4],zone:6,k:0,c:[1,.84,.5]},{p:[3,-16.2,4.1000000000000005],s:[1.2,.4],zone:6,k:0,c:[1,.84,.5]},{p:[-15,-15,4.65],s:[.6,1.2],zone:6,k:1.1,c:[1,.84,.5]},{p:[-15,-9,4.65],s:[.6,1.2],zone:6,k:1.1,c:[1,.84,.5]},{p:[-15,-3,4.65],s:[.6,1.2],zone:6,k:1.1,c:[1,.84,.5]},{p:[-15,3,4.65],s:[.6,1.2],zone:6,k:0,c:[1,.84,.5]},{p:[-15,8,4.65],s:[.6,1.2],zone:6,k:0,c:[1,.84,.5]},{p:[-21.175,-13.25,2.8000000000000003],s:[1.2,.6],zone:7,k:.75,c:[1,.84,.5]},{p:[-21.175,-5.25,2.8000000000000003],s:[1.2,.6],zone:7,k:.75,c:[1,.84,.5]},{p:[-21.175,2.75,2.8000000000000003],s:[1.2,.6],zone:7,k:.75,c:[1,.84,.5]},{p:[-9.325,-9.3,2.8000000000000003],s:[1.2,.6],zone:7,k:.75,c:[1,.84,.5]},{p:[-9.325,-.7,2.8000000000000003],s:[1.2,.6],zone:7,k:.75,c:[1,.84,.5]}],doors:[[-17.17,-13.2,0,1.04,2.15,1],[-17.17,-5.2,0,1.04,2.15,1],[-17.17,2.8,0,1.04,2.15,1],[-12.83,-9.2,0,1.04,2.15,-1],[-12.83,-.6,0,1.04,2.15,-1]],props:[["desk",-19.472081353177455,-15.25717054034684,0,1.2000099727696667],["chair",-18.772081353177455,-14.65717054034684,0,2.850238728646945],["desk",-20.028377264283424,-14.005783327089452,0,2.267894129579238],["chair",-19.328377264283425,-13.405783327089452,0,5.805264565542815],["cabinet",-24.55,-15.3,0,1.57],["locker",-24.6,-11,0,1.57],["desk",-18.61198764264049,-5.665414220952854,0,5.660998275773757],["chair",-17.91198764264049,-5.065414220952855,0,2.0805954873448895],["desk",-23.53252708469807,-5.129770955436339,0,4.163319663037828],["chair",-22.83252708469807,-4.529770955436339,0,5.625801054438379],["cabinet",-24.55,-7.3,0,1.57],["locker",-24.6,-3,0,1.57],["desk",-18.546859859368976,3.964697046010916,0,4.782324445222754],["chair",-17.846859859368976,4.564697046010916,0,4.4733089983329615],["desk",-20.036226495915248,3.9529912150300253,0,6.138401716979557],["chair",-19.33622649591525,4.552991215030025,0,2.3544014595946066],["cabinet",-24.55,.7,0,1.57],["locker",-24.6,5,0,1.57],["desk",-11.263796839871231,-10.497653977783765,0,1.3953413882708694],["chair",-10.563796839871232,-9.897653977783765,0,2.290678719865868],["desk",-7.882038820677565,-11.32355761861479,0,2.833384414748303],["chair",-7.1820388206775645,-10.723557618614791,0,5.122974323145073],["cabinet",-6.45,-11.4,0,-1.57],["locker",-6.4,-7,0,-1.57],["desk",-10.421291558385983,-2.7083554829225043,0,1.5252783352123898],["chair",-9.721291558385984,-2.108355482922504,0,.5359439090263582],["desk",-7.893834925634813,-2.2168496520648224,0,1.2306711410433637],["chair",-7.193834925634813,-1.6168496520648223,0,5.13224467281452],["cabinet",-6.45,-2.8,0,-1.57],["locker",-6.4,1.6,0,-1.57]],nv:185634,nt:146288,cells:[[0,3242],[3242,3188],[6430,2118],[8548,1693],[10241,150],[10391,9039],[19430,6936],[26366,3964],[30330,3331],[33661,1576],[35237,9066],[44303,6916],[51219,3051],[54270,2901],[57171,3322],[60493,4503],[64996,6414],[71410,1446],[72856,2526],[75382,3891],[79273,343],[79616,7344],[86960,3508],[90468,16150],[106618,7774],[114392,1870],[116262,3344],[119606,18247],[137853,8435]]};var Ju={desk:[0,3312,[-.75,0,-.38,.75,.8,.394]],chair:[59616,1704,[-.22,-.001,-.249,.22,.98,.22]],cabinet:[90288,3180,[-.49,0,-.26,.49,2.05,.294]],locker:[147528,4020,[-.42,0,-.33,.42,2.12,.357]],door:[219888,3444,[0,.01,-.082,1.03,2.13,.082]],panel:[281880,5916,[-.42,.199,-.14,.42,4.2,.075]],lever:[388368,396,[-.07,-.03,-.03,.07,.03,.272]],lift:[395496,1620,[0,0,-.03,1.12,2.62,.04]],man0:[424656,10080,[-.293,.003,-.11,.303,1.795,.2]],man1:[606096,10080,[-.313,.003,-.36,.313,1.739,.784]],man2:[787536,10080,[-.503,.003,-.56,.503,.885,.624]],man3:[968976,13488,[-.7,.003,-.217,.76,1.82,.21]],phone:[1211760,1584,[-.154,0,-.1,.154,.154,.1]],note:[1240272,36,[-.105,-.148,-.002,.105,.148,.002]],film:[1240920,456,[-.018,0,-.018,.045,.055,.018]],batt:[1249128,528,[-.025,-.024,-.066,.025,.024,.055]]};var ea=(r,t)=>Object.assign(new Error(`\u041D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0441\u044F ${r}.bin, \u043E\u0442\u0432\u0435\u0442 ${t.status}`),{code:"file"}),Ks=typeof document>"u"?"":new URL(document.querySelector('script[src*="game.js"]').src).search,Js=(r=0,t=0,e=0)=>new D(r,t,e),s0=-26,r0=-48,sn=.5,o0=180;var js=-.35,Ev=Js(),Wi=new Dn,nn=Js(),$s=Js(),a0=Js(),Jr=Js(),Nl=new Ze,Kr=new le,xn=new Ke,c0=new Ut,Ku=new le,oT=new Rt,Ne={x0:10.4,x1:29.6,z0:9,z1:23},jr=Zs.lamps.filter(r=>r.k>0).map(r=>({x:r.p[0],y:r.p[2],z:-r.p[1],k:r.k,zone:r.zone})),Av=["wood","soft","hard","hard","hard","hard","wood","metal","hard","hard","wood","metal","hard","soft","hard"],Rv={desk:[.76,.39,.78],chair:[.24,.24,.98],cabinet:[.47,.25,2.05],locker:[.42,.33,2.12]},Cv=[["desk",-12.5,13.6,0,.4],["chair",-11.4,13.2,0,2.2],["desk",-10.2,12.9,0,.1],["chair",-14.6,21.4,0,1.2],["chair",7.9,13.1,0,4],["desk",8.7,14.2,0,1.5],["cabinet",12.6,10.7,0,3.14],["cabinet",-7.4,10.7,0,3.14],["desk",14.2,28.4,0,2.6],["chair",13.3,27.5,0,5],["desk",15.6,29.6,0,2.2],["chair",-9.2,33.1,0,1],["cabinet",22.5,18,0,-1.57],["locker",22.5,14.2,0,-1.57],["locker",22.5,40.2,0,-1.57],["locker",-22.5,14,0,1.57],["locker",9.6,43.6,0,0],["cabinet",-10,43.6,0,0],["desk",8,41.8,4.5,1.6],["chair",9.2,41.2,4.5,4.9],["locker",20.6,43.6,4.5,0],["cabinet",17.2,43.6,4.5,0],["chair",-6,42,4.5,1],["locker",29,32.42,0,0],["locker",41,32.42,0,0],["chair",37,27.6,0,3.3],["locker",51.42,10,0,-1.57],["chair",46.6,18,0,1.3],["locker",51.42,18,0,-1.57],["desk",48,4.6,0,.3],["chair",49.9,6.1,0,2],["locker",39.5,-4,0,1.57],["desk",57.4,-12,0,1.4],["chair",41,-16,0,1],["locker",58.3,-7.4,-7,-1.57],["locker",39.7,-13,-7,1.57],["desk",47,-9.5,-7,.7],["chair",50,-12,-7,3.5],["cabinet",53,-19.5,-7,3.14],["chair",45.5,-14,-7,.4],["locker",7.5,-19.5,0,1.57],["locker",32.5,-15.5,0,-1.57],["chair",30.8,-8,0,4.1],["chair",9.2,-24.4,0,1.1],["locker",24.2,-29.5,0,3.14],["locker",-5.8,-17.55,0,3.14],["desk",1.6,-15.2,0,.2],["chair",.2,-15.4,0,1.9],["cabinet",-13.4,6.4,0,-1.57],["desk",1.6,-7.2,0,1.57],["chair",.7,-6.8,0,-1.2]],Fl=[[-3,-1,-9.8,3,3.5,9],[-23.6,-2,-27,0,10.6,-9.8],[0,-2,-27,23.2,10.6,-9.8],[-23.6,-2,-48,0,10.6,-27],[0,-2,-48,23.2,10.6,-27],[23.2,-1,-33,46.2,6.4,-27],[46.2,-1,-33,52.6,6.4,.2],[38.4,-.6,.2,63.4,25,21],[38.4,-8,-1,63.4,-.6,21],[6.4,-3,5.4,38.4,8,31],[-13,-1,13.8,6.4,6,18.6],[-25.6,-1,-9.8,-13,6,18.6]],ps=(r,t,e,i)=>{let n=0,s=0;for(let o=0;o<12;o++){let a=Fl[o],c=Math.min(t-a[0],a[3]-t,e-a[1],a[4]-e,i-a[2],a[5]-i),l=Math.max(0,Math.min(1,c/2.4+.5));n+=l*r[o],s+=l}return s>.01?n/s:1},Pv=[{x:13,y:4.5,z:-43.84,a:0,name:"\u043D\u0430 \u0431\u0430\u043B\u043A\u043E\u043D\u0435 \u0431\u043E\u043B\u044C\u0448\u043E\u0433\u043E \u0437\u0430\u043B\u0430"},{x:49,y:-7,z:19.8,a:Math.PI,name:"\u043D\u0430 \u0434\u043D\u0435 \u043A\u043E\u043B\u043E\u0434\u0446\u0430"},{x:24.84,y:0,z:28,a:-Math.PI/2,name:"\u0432 \u043D\u0430\u0441\u043E\u0441\u043D\u043E\u0439 \u0437\u0430 \u0431\u0430\u0441\u0441\u0435\u0439\u043D\u0430\u043C\u0438"}],Ul=class{async load(t){this.R=t;let[e,i,n]=await Promise.all(["level","props","nav"].map(m=>fetch(`img/${m}.bin${Ks}`).then(p=>{if(!p.ok)throw ea(m,p);return p.arrayBuffer()}))),s=Zs.nv,o=new Float32Array(e,0,s*3),a=new Int8Array(e,s*12,s*4),c=new Uint16Array(e,s*16,s*2),l=new Uint8Array(e,s*20,s),h=new Uint32Array(e,Math.ceil(s*21/4)*4,Zs.nt*3),u={position:new Ct(o,3),normal:new Ct(a,4,!0),luv:new Ct(c,2,!0),mat:new Ct(l,1)};for(let[m,p]of Zs.cells){let v=new Ie,_=h.slice(m*3,(m+p)*3);for(let M in u)v.setAttribute(M,u[M]);v.setIndex(new Ct(_,1)),Kr.makeEmpty();for(let M of _)Kr.expandByPoint(nn.fromArray(o,M*3));v.boundingBox=Kr.clone(),v.boundingSphere=Kr.getBoundingSphere(new Qi);let x=new ge(v,t.level);x.matrixAutoUpdate=!1,t.scene.add(x)}let f=new Ie;f.setAttribute("position",u.position),f.setIndex(new Ct(h.slice(),1)),this.geo=f,this.uv=c,this.mt=l,this.bvh=new zl(f);let d=new DataView(n),g=d.getUint32(0,!0),y=this.nav={n:g,x:new Float32Array(g),y:new Float32Array(g),z:new Float32Array(g),l:new Int32Array(g*4),w:new Uint8Array(g),c:new Float32Array(g),col:new Map};for(let m=0;m<g;m++){let p=4+m*14,v=d.getUint8(p),_=d.getUint8(p+1);y.x[m]=s0+(v+.5)*sn,y.z[m]=r0+(_+.5)*sn,y.y[m]=d.getInt16(p+2,!0)/100;for(let M=0;M<4;M++){let S=d.getUint16(p+4+M*2,!0);y.l[m*4+M]=S===65535?-1:S}y.c[m]=d.getUint8(p+12)/10,y.w[m]=d.getUint8(p+13);let x=_*o0+v;y.col.has(x)||y.col.set(x,[]),y.col.get(x).push(m)}this.wet=new Uint8Array(g);for(let m=0;m<g;m++)y.y[m]<-.4&&y.x[m]>Ne.x0-.2&&y.x[m]<Ne.x1+.2&&y.z[m]>Ne.z0-.2&&y.z[m]<Ne.z1+.2&&(this.wet[m]=1,y.w[m]=0);this.pg={};for(let m in Ju){let[p,v,_]=Ju[m],x=new Ie,M=new Float32Array(i,p,v*3),S=new Int8Array(i,p+v*12,v*4),T=new Uint8Array(i,p+v*16,v*2),E=new Uint8Array(v),w=new Uint8Array(v);for(let b=0;b<v;b++)E[b]=T[b*2],w[b]=T[b*2+1];x.setAttribute("position",new Ct(M,3)),x.setAttribute("normal",new Ct(S,4,!0)),x.setAttribute("mat",new Ct(E,1)),x.setAttribute("ao",new Ct(w,1,!0)),this.pg[m]=x}this.water=t.water(Ne.x0,Ne.z0,Ne.x1,Ne.z1,js),this.sampleAt(20,.3,8,this.water.material.uniforms.uOn.value,this.water.material.uniforms.uAmb.value),this.reset()}mesh(t,e,i,n,s){let o=new ge(this.pg[t],this.R.propMat());return o.position.set(e,i,n),o.rotation.y=s,this.R.scene.add(o),o.userData.t=0,o}reset(){for(let t of[...this.props||[],...this.doors||[],...this.pan||[],...this.leaf||[]])this.R.scene.remove(t.m),t.m.material.dispose(),t.lever&&(this.R.scene.remove(t.lever),t.lever.material.dispose()),t.sh&&this.R.scene.remove(t.sh);this.extra||(this.extra=[]),this.blob||(this.blob=new $e({glslVersion:fn,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:"out vec2 v; void main() { v = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"precision highp float; in vec2 v; out vec4 o; void main() { vec2 q = max(abs(v) - .45, 0.) / .55; o = vec4(0., 0., 0., .62 * pow(max(1. - length(q), 0.), 1.6)); }"})),this.blobG||(this.blobG=new cn(1,1).rotateX(-Math.PI/2)),this.props=[],this.doors=Zs.doors.map(([t,e,,,,i])=>({x:t,y:0,z:-(e-.52),s:i,a:Math.PI/2,t:0,open:0,hp:3,m:this.mesh("door",t,0,-(e-.52),Math.PI/2)})),this.props=[...Zs.props,...Cv].map(([t,e,i,n,s])=>{let[o,a,c]=Rv[t],l={kd:t,x:e,y:n,z:-i,a:s,w:o,d:a,h:c,vx:0,vz:0,va:0,fix:t==="locker",m:this.mesh(t,e,n,-i,s)},h=l.sh=new ge(this.blobG,this.blob);h.scale.set(o*2+.5,1,a*2+.5),h.layers.set(1),this.R.scene.add(h);let u=this.ground(l.x,l.y+1,l.z,2);return u&&(l.y=u.y),l});for(let t of this.props)if(!t.fix)for(let e=0;e<12&&(this.hits(t)||this.touch(t));e++)t.x+=Math.cos(e*2.4)*.16*(e+1)*.4,t.z+=Math.sin(e*2.4)*.16*(e+1)*.4;for(let t of this.props)this.sync(t);this.blk=new Uint8Array(this.nav.n);for(let t=0;t<this.nav.n;t++)for(let e of this.props)Math.abs(e.y-this.nav.y[t])<1.4&&Math.hypot(e.x-this.nav.x[t],e.z-this.nav.z[t])<e.w+.2&&(this.blk[t]=e.fix?2:1);this.pan=Pv.map(t=>{let e={...t,done:0,k:0,m:this.mesh("panel",t.x,t.y,t.z,t.a)};return e.lever=this.mesh("lever",t.x+Math.sin(t.a)*.1-Math.cos(t.a)*.16,t.y+1.31,t.z+Math.cos(t.a)*.1+Math.sin(t.a)*.16,t.a),e}),this.leaf=[-1,1].map(t=>{let e=this.mesh("lift",t<0?-1.12:0,0,-44.15,0);return{s:t,m:e,k:0}}),this.lift=0}sync(t){t.sh&&(t.m.position.set(t.x,t.y,t.z),t.m.rotation.y=t.a,t.sh.position.set(t.x,t.y+.012,t.z),t.sh.rotation.y=t.a)}first(t,e,i){return Wi.origin.copy(t),Wi.direction.copy(e),this.bvh.raycastFirst(Wi,Be,0,i)}ground(t,e,i,n=4){Wi.origin.set(t,e,i),Wi.direction.set(0,-1,0);let s=this.bvh.raycastFirst(Wi,Be,0,n);return s&&s.face.normal.y>.5?{y:e-s.distance,n:s.face.normal,m:Av[this.mt[s.face.a]]}:null}roof(t,e,i,n=6){Wi.origin.set(t,e,i),Wi.direction.set(0,1,0);let s=this.bvh.raycastFirst(Wi,Be,0,n);return s?s.distance:n}sampleAt(t,e,i,n,s){this.lmAt(nn.set(t,e+.6,i),Ev.set(0,-1,0),n,s,14)}lmAt(t,e,i,n,s=3){Wi.origin.copy(t),Wi.direction.copy(e);let o=this.bvh.raycastFirst(Wi,Be,0,s);if(!o)return i.set(.02,.02,.02),n.set(.004,.004,.004);let a=this.geo.attributes.position.array,{a:c,b:l,c:h}=o.face,u=this.uv;Nl.a.fromArray(a,c*3),Nl.b.fromArray(a,l*3),Nl.c.fromArray(a,h*3),Nl.getBarycoord(o.point,nn),this.R.sample((u[c*2]*nn.x+u[l*2]*nn.y+u[h*2]*nn.z)/65535,(u[c*2+1]*nn.x+u[l*2+1]*nn.y+u[h*2+1]*nn.z)/65535,i,n)}light(t,e,i,n,s,o){let a=t.material.uniforms,c=t.userData;if((c.t=(c.t||0)-e)<=0||i){c.t=.12+Math.random()*.08,c.on||(c.on=Js()),c.am||(c.am=Js()),c.on.set(0,0,0),c.am.set(0,0,0);let h=t.position;for(let u=0;u<3;u++)this.sampleAt((n??h.x)+Math.cos(u*2.1)*.5,s??h.y+.5,(o??h.z)+Math.sin(u*2.1)*.5,$s,a0),c.on.addScaledVector($s,1/3),c.am.addScaledVector(a0,1/3)}let l=i?1:Math.min(1,e*7);a.uOn.value.lerp(c.on,l),a.uAmb.value.lerp(c.am,l),a.uR&&a.uR.value.setFromMatrix4(t.matrixWorld),a.uZ&&(a.uZ.value=ps(this.R.g.uZP.value,n??t.position.x,(s??t.position.y)+.5,o??t.userData.z??t.position.z))}relight(t,e){this.tick=(this.tick||0)+1;let i=this.lights||(this.lights=[]);if(this.tick===1||this.dirty){this.dirty=0,i.length=0;for(let n of this.props)i.push(n.m);for(let n of this.doors)i.push(n.m);for(let n of this.pan)i.push(n.m,n.lever);for(let n of this.leaf)n.m.userData.z=-43,i.push(n.m);for(let n of this.extra)i.includes(n)||i.push(n);for(let n of i)n.updateMatrixWorld(),this.light(n,0,1,void 0,void 0,n.userData.z)}for(let n of this.props)n.hot>0&&(n.hot-=t,this.light(n.m,t));for(let n of this.doors)n.mv&&this.light(n.m,t);for(let n of i)n.visible=n.position.distanceToSquared(e)<2500,n.visible&&(n.material.uniforms.uZ.value=ps(this.R.g.uZP.value,n.position.x,n.position.y+.5,n.userData.z??n.position.z))}hits(t,e=t.x,i=t.z,n=t.a){return c0.makeRotationY(n).setPosition(e,t.y,i),Ku.min.set(-t.w+.02,.14,-t.d+.02),Ku.max.set(t.w-.02,t.h-.04,t.d-.02),this.bvh.intersectsBox(Ku,c0)}touch(t,e=t.x,i=t.z,n=t.a){for(let s of this.props)if(s!==t&&Math.abs(s.y-t.y)<1.5&&Math.hypot(s.x-e,s.z-i)<2&&Qu(e,i,n,t.w-.02,t.d-.02,s.x,s.z,s.a,s.w-.02,s.d-.02))return s;for(let s of this.doors)if(s.hp>0&&Math.abs(t.y)<1){let o=Bn(s);if(Math.hypot(o.x-e,o.z-i)<2&&Qu(e,i,n,t.w-.02,t.d-.02,o.x,o.z,o.a,o.w,o.d))return s}return null}shove(t,e,i,n,s=1){let o=0,a=(c,l,h)=>{if(this.hits(t,c,l,h))return 0;let u=this.touch(t,c,l,h);if(u)if(u.kd&&!u.fix&&s&&this.shove(u,e*.9,i*.9,0,s-1)){if(this.touch(t,c,l,h))return 0}else return 0;let f=this.ground(c,t.y+.5,l,1.2);return!f||Math.abs(f.y-t.y)>.3?0:(t.x=c,t.z=l,t.a=h,t.y=f.y,1)};return a(t.x+e,t.z+i,t.a+n)?o=1:(e&&a(t.x+e,t.z,t.a)&&(o=1),i&&a(t.x,t.z+i,t.a)&&(o=1),n&&a(t.x,t.z,t.a+n)&&(o=1)),o&&(t.hot=1,this.sync(t)),o}los(t,e,i=1){Jr.subVectors(e,t);let n=Jr.length();if(n<.01)return!0;if(Jr.divideScalar(n),this.first(t,Jr,n-.05))return!1;if(i){for(let s of this.doors)if(s.hp>0){let o=Bn(s);if(ju(t,Jr,n,o))return!1}for(let s of this.props)if(s.kd==="cabinet"&&ju(t,Jr,n,s))return!1}return!0}capsule(t,e,i,n){for(let s=0;s<3;s++){xn.start.set(t.x,t.y+i,t.z),xn.end.set(t.x,t.y+Math.max(n,i+.01),t.z),Kr.setFromPoints([xn.start,xn.end]).expandByScalar(e);let o=0;if(this.bvh.shapecast({intersectsBounds:a=>a.intersectsBox(Kr),intersectsTriangle:a=>{let c=a.closestPointToSegment(xn,nn,$s);if(c<e){let l=e-c;if($s.sub(nn).normalize(),$s.lengthSq()<.5)return!1;xn.start.addScaledVector($s,l),xn.end.addScaledVector($s,l),o=1}return!1}}),!o)break;t.x=xn.start.x,t.y=xn.start.y-i,t.z=xn.start.z}return t}solid(t,e,i,n){n.on=null;let s=(o,a)=>{if(t.y+i<o.y||Math.abs(o.x-t.x)>2||Math.abs(o.z-t.z)>2)return;let c=Math.sin(o.a),l=Math.cos(o.a),h=t.x-o.x,u=t.z-o.z,f=h*l-u*c,d=h*c+u*l,g=Math.max(-o.w,Math.min(o.w,f)),y=Math.max(-o.d,Math.min(o.d,d));if(t.y>o.y+o.h-.3){f===g&&d===y&&t.y<o.y+o.h+.5&&(n.on=o);return}let m=f-g,p=d-y,v=Math.hypot(m,p);if(v>=e)return;if(v<1e-4){let M=o.w-Math.abs(f),S=o.d-Math.abs(d);M<S?(m=Math.sign(f)*(M+e),p=0):(p=Math.sign(d)*(S+e),m=0)}else m*=(e-v)/v,p*=(e-v)/v;let _=m*l+p*c,x=-m*c+p*l;t.x+=_,t.z+=x,a&&n.push?.(o,-_,-x)};for(let o of this.props)s(o,!o.fix);for(let o of this.doors)o.hp>0&&s(Bn(o));this.lift<.8&&s(Iv)}pick(t,e,i){let n=this.first(t,e,i),s=null,o=n?n.distance+.12:i,a=(c,l,h)=>{let u=ju(t,e,o,l);u!==null&&u!==!1&&u<o&&(o=u,s={kind:h,q:c,d:u})};for(let c of this.props)Math.hypot(c.x-t.x,c.z-t.z)<i+1.5&&(c.deco||a(c,c,c.fix?"locker":"move"));for(let c of this.doors)c.hp>0&&a(c,Bn(c),"door");for(let c of this.pan)a(c,{x:c.x,y:c.y+.9,z:c.z,a:c.a,w:.5,d:.25,h:1.3},"panel");return s}node(t,e,i,n=0,s=6){let o=this.nav,a=Math.floor((t-s0)/sn),c=Math.floor((i-r0)/sn),l=-1,h=1e9;for(let u=0;u<=s;u++){for(let f=-u;f<=u;f++)for(let d=-u;d<=u;d+=Math.abs(f)===u?1:2*u||1)for(let g of o.col.get((c+f)*o0+a+d)||[]){if(n&&!o.w[g])continue;let y=Math.hypot(o.x[g]-t,o.z[g]-i)+Math.abs(o.y[g]-e)*1.6;y<h&&(h=y,l=g)}if(l>=0&&h<(u+1)*sn)break}return h<3.4?l:-1}path(t,e,i=1){let n=this.nav,s=n.n;if(this.gs||(this.gs=new Float32Array(s)),this.pv||(this.pv=new Int32Array(s)),this.st||(this.st=new Int32Array(s)),this.run=(this.run||0)+1,t<0||e<0)return null;let o=[],a=[],{gs:c,pv:l,st:h,run:u}=this,f=n.x[e],d=n.y[e],g=n.z[e],y=_=>Math.hypot(n.x[_]-f,n.z[_]-g)+Math.abs(n.y[_]-d),m=(_,x)=>{let M=o.length;for(o.push(_),a.push(x);M;){let S=M-1>>1;if(a[S]<=a[M])break;[o[S],o[M]]=[o[M],o[S]],[a[S],a[M]]=[a[M],a[S]],M=S}},p=()=>{let _=o[0],x=o.pop(),M=a.pop();if(o.length){o[0]=x,a[0]=M;let S=0;for(;;){let T=S,E=S*2+1;if(E<o.length&&a[E]<a[T]&&(T=E),E+1<o.length&&a[E+1]<a[T]&&(T=E+1),T===S)break;[o[T],o[S]]=[o[S],o[T]],[a[T],a[S]]=[a[S],a[T]],S=T}}return _};c[t]=0,l[t]=-1,h[t]=u,m(t,y(t));let v=0;for(;o.length&&v++<14e3;){let _=p();if(_===e){let x=[];for(let M=e;M>=0;M=l[M])x.push(M);return x.reverse()}for(let x=0;x<4;x++){let M=n.l[_*4+x];if(M<0||this.wet[M]&&!this.wet[t]||(i?!n.w[M]||this.blk[M]>1:this.blk[M]))continue;let S=i?Math.max(0,4-n.w[M])*.35:0,T=c[_]+sn*(1+S)+Math.abs(n.y[M]-n.y[_]);(h[M]!==u||T<c[M]-1e-4)&&(c[M]=T,l[M]=_,h[M]=u,m(M,T+y(M)))}}return null}update(t,e){for(let i of this.props){let n=Math.hypot(i.vx,i.vz);if(n>.05||Math.abs(i.va)>.05){!this.shove(i,i.vx*t,i.vz*t,i.va*t)&&n>1&&(e.snd.at("thud",i,Math.min(1,n*.2)),i.vx*=-.3,i.vz*=-.3);let s=Math.exp(-t*4);i.vx*=s,i.vz*=s,i.va*=s}}for(let i of this.doors){if(i.hp<=0)continue;let n=i.open?1:0;if(i.mv=Math.abs(i.t-n)>.004||i.jolt>0,i.mv){let s=i.t,o=i.a;i.t+=Math.sign(n-i.t)*Math.min(Math.abs(n-i.t),t*1.9),i.jolt=Math.max(0,(i.jolt||0)-t*3),i.a=Math.PI/2+i.s*(i.t*1.75+Math.sin(i.jolt*24)*i.jolt*.06);let a=Bn(i);for(let c of this.props)if(c.y<1&&Math.hypot(c.x-a.x,c.z-a.z)<1.8&&Qu(c.x,c.z,c.a,c.w-.03,c.d-.03,a.x,a.z,a.a,a.w-.05,a.d)){i.t=s,i.a=o,i.stuck=1,i.open&&s<.3?i.open=0:i.open=s>.5?1:0;break}i.m.rotation.y=i.a}}for(let i of this.pan){let n=i.done?1.1:-.5;i.k+=(n-i.k)*Math.min(1,t*8),i.lever.rotation.set(i.k,i.a,0,"YXZ"),i.m.material.uniforms.uGlow.value=0}for(let i of this.leaf){let n=(i.s<0?-1.12:0)+i.s*this.lift*1.1;i.m.position.x!==n&&(i.m.position.x=n)}}},Iv={x:0,y:0,z:-44.05,a:0,w:1.15,d:.08,h:2.6},Bn=r=>({x:r.x+Math.cos(r.a)*.52,y:r.y,z:r.z-Math.sin(r.a)*.52,a:r.a,w:.5,d:.04,h:2.13}),ju=(r,t,e,i)=>{let n=Math.sin(i.a),s=Math.cos(i.a),o=r.x-i.x,a=r.z-i.z,c=[o*s-a*n,r.y-i.y,o*n+a*s],l=[t.x*s-t.z*n,t.y,t.x*n+t.z*s],h=[-i.w,0,-i.d],u=[i.w,i.h,i.d],f=0,d=e;for(let g=0;g<3;g++){if(Math.abs(l[g])<1e-6){if(c[g]<h[g]||c[g]>u[g])return null;continue}let y=(h[g]-c[g])/l[g],m=(u[g]-c[g])/l[g];if(y>m&&([y,m]=[m,y]),f=Math.max(f,y),d=Math.min(d,m),f>d)return null}return f+1e-6},Qu=(r,t,e,i,n,s,o,a,c,l)=>{let h=[[Math.cos(e),-Math.sin(e)],[Math.sin(e),Math.cos(e)],[Math.cos(a),-Math.sin(a)],[Math.sin(a),Math.cos(a)]],u=s-r,f=o-t;for(let[d,g]of h){let y=Math.abs(u*d+f*g),m=i*Math.abs(h[0][0]*d+h[0][1]*g)+n*Math.abs(h[1][0]*d+h[1][1]*g),p=c*Math.abs(h[2][0]*d+h[2][1]*g)+l*Math.abs(h[3][0]*d+h[3][1]*g);if(y>m+p)return!1}return!0};var Qr=`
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
`,tf=`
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
`,Lv=`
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
`,h0="if (uTrip > .01) w.xyz += uTrip * .16 * vec3(sin(w.y * .9 + uTime * 1.1 + w.z * .3), sin(w.x * .5 + w.z * .6 + uTime * .8) * .6, cos(w.y * .8 - uTime * .9 + w.x * .4)) * smoothstep(.5, 3., length(w.xyz - uCam));",Dv=`
uniform float uZP[12];
const vec3 ZA[12] = vec3[12](${Fl.map(r=>`vec3(${r.slice(0,3).map(t=>t.toFixed(2)).join()})`).join()});
const vec3 ZB[12] = vec3[12](${Fl.map(r=>`vec3(${r.slice(3).map(t=>t.toFixed(2)).join()})`).join()});
float zone(vec3 p) { float s = 0., w = 0.; for (int i = 0; i < 12; i++) { vec3 a = min(p - ZA[i], ZB[i] - p); float k = clamp(min(a.x, min(a.y, a.z)) / 2.4 + .5, 0., 1.); s += k * uZP[i]; w += k; } return w > .01 ? s / w : 1.; }
`,zv=Dv+`
in vec2 luv; in float mat; out float vZ;
uniform float uTrip, uTime; uniform vec3 uCam;
out vec3 vP, vN; out vec2 vL; flat out float vM;
void main() { vec4 w = vec4(position, 1.); vP = w.xyz; vN = normal; vL = luv; vM = mat; vZ = zone(position + normal * .3); ${h0} gl_Position = projectionMatrix * viewMatrix * w; }`,Nv=Qr+tf+Lv+`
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
  vec3 base = (on * on * ${(Wo.on*.56).toFixed(4)} * uPow * vZ * mix(.0, 1., gm) + am * am * ${Wo.amb.toFixed(4)} * 1.6 * (.3 + .7 * gm)) * rel * key(vP, G);
  vec3 l = lit(vP, N, G, V, r, base, s);
  vec3 c = alb * l * 1.55 + s;
  if (em > .5) c = alb * (on.r > .2 || G.y < -.5 ? 1. : .3) * vec3(1., .88, .62) * (3.4 * uPow * gm * vZ + .02);
  c = watch(c, l, G, vP, V);
  o = vec4(haze(c, d), 1.);
}`,Uv=`
in float mat, ao;
uniform float uTrip, uTime; uniform vec3 uCam;
out vec3 vP, vN, vO, vG; out float vA; flat out float vM;
void main() { vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vO = position; vG = normal; vN = normalize(mat3(modelMatrix) * normal); vM = mat; vA = ao; gl_Position = projectionMatrix * viewMatrix * w; }`,Fv=Qr+tf+`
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
}`,u0=`
uniform highp sampler2D tBones;
mat4 bm(float i) { int k = int(i + .5) * 3; vec4 a = texelFetch(tBones, ivec2(k, 0), 0), b = texelFetch(tBones, ivec2(k + 1, 0), 0), c = texelFetch(tBones, ivec2(k + 2, 0), 0); return mat4(a.x, b.x, c.x, 0., a.y, b.y, c.y, 0., a.z, b.z, c.z, 0., a.w, b.w, c.w, 1.); }
mat4 sk(vec4 i, vec4 w) { mat4 m = bm(i.x) * w.x; if (w.y > 0.) m += bm(i.y) * w.y; if (w.z > 0.) m += bm(i.z) * w.z; if (w.w > 0.) m += bm(i.w) * w.w; return m; }
`,Bv=r=>`
in vec4 col, bi, bw;
`+u0+`
uniform float uTrip, uTime; uniform vec3 uCam;
out vec3 vP, vN, vO, vR; out vec4 vC;
void main() { mat4 m = sk(bi, bw); vec4 w = m * vec4(position, 1.); vP = w.xyz; vO = position; vR = normal; vC = col; vN = normalize(mat3(m) * normal + vec3(1e-5, 2e-5, 1e-5)); ${r===1?h0:""} gl_Position = projectionMatrix * viewMatrix * w; }`,kv=r=>Qr+(r?tf:"")+(r===1?"uniform vec3 uPO, uPOn[8], uPAm[8]; uniform mat3 uPR;":r===2?"uniform float uCM, uCK;":"")+`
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
}`,Ov=Qr+`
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
}`,Vv=`
in float rnd; uniform vec3 uCam; uniform float uTime, uH; out float vD; out vec3 vP;
void main() { vec3 p = position * 14. + vec3(sin(uTime * .13 + rnd * 40.), -uTime * .05 * (.3 + rnd) , cos(uTime * .11 + rnd * 70.)) ; p = mod(p - uCam + 7., 14.) - 7. + uCam; vP = p; vec4 q = viewMatrix * vec4(p, 1.); vD = -q.z; gl_Position = projectionMatrix * q; gl_PointSize = clamp(uH * .0045 * (.5 + rnd) / max(-q.z, .3), 1., 5.); }`,Hv=Qr+`
in float vD; in vec3 vP; out vec4 o;
void main() { vec3 L = vP - uFP; float d = length(L); float c = dot(L / d, uFD); float k = (smoothstep(.80, .95, c) * .3 + smoothstep(.94, .99, c)) / (1. + d * d * .16) * uFC.r * .05; if (k < .004) discard; o = vec4(uFC / max(uFC.r, .01) * k, 1.); }`,Gv="out vec2 v; void main() { v = uv; gl_Position = vec4(position.xy, 0., 1.); }",Wv="precision highp float; uniform sampler2D t; uniform vec2 px; uniform float cut; in vec2 v; out vec4 o; void main() { vec3 c = vec3(0.); float w = 0.; for (int i = -6; i <= 6; i++) { float k = exp(-float(i * i) * .07); vec3 q = texture(t, v + px * float(i) * 1.5).rgb; float l = max(q.r, max(q.g, q.b)); if (!(l < 1e3)) { q = vec3(0.); l = 0.; } c += q * (cut > 0. ? smoothstep(cut, cut * 2.4, l) : 1.) * k; w += k; } o = vec4(min(c / w, vec3(8.)), 1.); }",qv=`precision highp float;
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
}`,l0=()=>new Ut,Bl=class{constructor(t,e=0){let i=[{powerPreference:"high-performance"},{},{powerPreference:"low-power"}],n=null,s="",o=d=>{s=d.statusMessage||s};t.addEventListener("webglcontextcreationerror",o);for(let d of i)n||(n=t.getContext("webgl2",{alpha:!1,depth:!0,stencil:!1,antialias:!1,premultipliedAlpha:!0,preserveDrawingBuffer:!1,failIfMajorPerformanceCaveat:!1,...d}));if(t.removeEventListener("webglcontextcreationerror",o),!n){let d=null,g="";try{d=document.createElement("canvas").getContext("webgl");let m=d?.getExtension("WEBGL_debug_renderer_info");g=d?String(m&&d.getParameter(m.UNMASKED_RENDERER_WEBGL)||d.getParameter(d.RENDERER)):""}catch{}let y=new Error(`WebGL2 \u043D\u0435\u0442, WebGL1 ${d?"\u0435\u0441\u0442\u044C":"\u043D\u0435\u0442"}`);throw y.code="webgl2",y.one=d,y.why=s,y.gpu=g,y}let a=n.getExtension("WEBGL_debug_renderer_info");this.gpu=String(a&&n.getParameter(a.UNMASKED_RENDERER_WEBGL)||n.getParameter(n.RENDERER)),this.half=!!(n.getExtension("EXT_color_buffer_float")||n.getExtension("EXT_color_buffer_half_float")),this.lite=e||!this.half||/swiftshader|llvmpipe|software|basic render/i.test(this.gpu)?1:0;let c=this.r=new ll({canvas:t,context:n,antialias:!1});this.bad=null,c.debug.onShaderError=(d,g,y,m)=>{this.bad||(this.bad=(d.getShaderInfoLog(y)||d.getShaderInfoLog(m)||d.getProgramInfoLog(g)||"\u0448\u0435\u0439\u0434\u0435\u0440").trim().slice(0,220))},c.outputColorSpace=In,c.autoClear=!1,c.info.autoReset=!1,this.scene=new Rr,this.scene.matrixWorldAutoUpdate=!0,this.cam=new Ye(72,1,.06,160),this.cam.rotation.order="YXZ",this.cam.layers.enable(1),this.scene.add(this.cam),this.fcam=new Ye(74,1,.15,42),this.kcam=new Ye(104,1,.3,40),this.lines=620;let l=d=>{let g=new Ii(d,d,{minFilter:Je,magFilter:Je});return g.depthTexture=new Us(d,d,un),g};this.s1=l(this.lite?512:1024),this.s2=l(this.lite?256:512);let h=()=>new D;this.g={uCam:{value:h()},uFogC:{value:h()},uFP:{value:h()},uFD:{value:new D(0,0,-1)},uFC:{value:h()},uKP:{value:h()},uTime:{value:0},uTrip:{value:0},uUnder:{value:0},uPow:{value:1},uFM:{value:l0()},uKM:{value:l0()},uKW:{value:0},tShadow:{value:this.s1.depthTexture},tKey:{value:this.s2.depthTexture},uPL:{value:Array.from({length:4},()=>new _e)},uPC:{value:Array.from({length:4},h)},uDark:{value:Array.from({length:6},()=>new _e)},tA:{value:null},tB:{value:null},tOn:{value:null},tAmb:{value:null},uH:{value:600},uZP:{value:new Float32Array(12).fill(1)}},this.depth=new $e({glslVersion:fn,vertexShader:"void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"precision mediump float; out vec4 o; void main() { o = vec4(1.); }",side:Be}),this.level=this.mat(zv,Nv,{}),this.flat=new Ns;let u=(d={})=>new Ii(8,8,{type:this.half?cs:Hi,depthBuffer:!1,minFilter:si,magFilter:si,...d});this.main=u({depthBuffer:!0}),this.b=[u(),u(),u(),u()];let f=(d,g)=>{let y=new Rr,m=new $e({glslVersion:fn,vertexShader:Gv,fragmentShader:d,uniforms:g,depthTest:!1,depthWrite:!1}),p=new ge(new cn(2,2),m);return p.frustumCulled=!1,y.add(p),{s:y,u:g}};this.bl=f(Wv,{t:{value:null},px:{value:new Rt},cut:{value:0}}),this.fx={t:{value:this.main.texture},tG:{value:this.b[1].texture},tG2:{value:this.b[3].texture},res:{value:new Rt},uTime:this.g.uTime,uHit:{value:0},uTrip2:{value:0},uGain:{value:1.25},uFadeK:{value:0},uFear:{value:0},uVhs:{value:1},uTire:{value:0},uLens:{value:Array.from({length:5},()=>new _e)}},this.post=f(qv,this.fx),this.beasts=[],this.size()}mat(t,e,i,n={}){return new $e({glslVersion:fn,defines:this.lite?{LITE:1}:{},vertexShader:t,fragmentShader:e,uniforms:{...this.g,...i},...n})}propMat(){return this.mat(Uv,Fv,{uOn:{value:new D},uAmb:{value:new D},uR:{value:new Ft},uGlow:{value:0},uZ:{value:1}})}beastMat(t,e){return this.mat(Bv(e),kv(e),{...e===2?{uCM:{value:0},uCK:{value:1}}:e?{uPO:{value:new D},uPR:{value:new Ft},uPOn:{value:Array.from({length:8},()=>new D)},uPAm:{value:Array.from({length:8},()=>new D)}}:{},tBones:{value:t},uOn:{value:new D},uAmb:{value:new D},uZ:{value:1},uHurt:{value:0},uFade:{value:0},uWet:{value:.55}})}dropMat(t){return this.mat(t,Qr+"in vec3 vP, vN; out vec4 o; void main() { vec3 V = uCam - vP, s, N = normalize(vN); float d = length(V); V /= d; vec3 l = lit(vP, N, N, V, .06, vec3(.02), s); float f = pow(1. - abs(dot(N, V)), 2.); o = vec4(haze(vec3(.42, .40, .30) * l * (.35 + .5 * f) + min(s * 1.6, vec3(1.2)), d), .30 + .55 * f); }",{},{transparent:!0,depthWrite:!1})}beastDepth(t){return new $e({glslVersion:fn,uniforms:{tBones:{value:t}},vertexShader:"precision highp float; in vec4 bi, bw;"+u0+"void main() { gl_Position = projectionMatrix * viewMatrix * (sk(bi, bw) * vec4(position, 1.)); }",fragmentShader:"precision mediump float; out vec4 o; void main() { o = vec4(1.); }",side:Be})}water(t,e,i,n,s){let o=new cn(i-t,n-e);o.rotateX(-Math.PI/2),o.translate((t+i)/2,s,(e+n)/2);let a=new ge(o,this.mat("out vec3 vP; void main() { vP = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",Ov,{uOn:{value:new D},uAmb:{value:new D}},{transparent:!0,side:Be,depthWrite:!1}));return a.layers.set(1),this.scene.add(a),a}dust(){let e=new Float32Array(2700),i=new Float32Array(900);for(let o=0;o<900;o++)e[o*3]=Math.random(),e[o*3+1]=Math.random(),e[o*3+2]=Math.random(),i[o]=Math.random();let n=new Ie;n.setAttribute("position",new Ct(e,3)),n.setAttribute("rnd",new Ct(i,1));let s=new Io(n,this.mat(Vv,Hv,{},{blending:No,transparent:!0,depthWrite:!1}));s.frustumCulled=!1,s.layers.set(1),this.scene.add(s)}async tex(t){let e=new Image;return e.src=t,await e.decode(),e}async load(){let[t,e,i,n]=await Promise.all(["a","b","lm_on","lm_amb"].map(l=>this.tex(`img/${l}.webp${Ks}`))),s=t.width,o=t.height/s,a=document.createElement("canvas");a.width=s,a.height=s;let c=a.getContext("2d",{willReadFrequently:!0});for(let[l,h]of[["tA",t],["tB",e]]){let u=new Uint8Array(s*s*4*o);for(let d=0;d<o;d++)c.clearRect(0,0,s,s),c.drawImage(h,0,-d*s),u.set(c.getImageData(0,0,s,s).data,d*s*s*4);let f=new zs(u,s,s,o);f.wrapS=f.wrapT=br,f.magFilter=si,f.minFilter=hn,f.generateMipmaps=!0,f.anisotropy=Math.min(8,this.r.capabilities.getMaxAnisotropy()),f.needsUpdate=!0,this.g[l].value=f}this.lm={};for(let[l,h]of[["tOn",i],["tAmb",n]]){let u=new ri(h);u.flipY=!1,u.generateMipmaps=!1,u.minFilter=u.magFilter=si,u.needsUpdate=!0,this.g[l].value=u;let f=document.createElement("canvas");f.width=f.height=1024;let d=f.getContext("2d",{willReadFrequently:!0});d.drawImage(h,0,0,1024,1024),this.lm[l]=d.getImageData(0,0,1024,1024).data}}sample(t,e,i,n){let s=(Math.min(1023,Math.floor(e*1024))*1024+Math.min(1023,Math.floor(t*1024)))*4,o=(a,c)=>(a[s+c]/255)**2;i.set(o(this.lm.tOn,0),o(this.lm.tOn,1),o(this.lm.tOn,2)).multiplyScalar(Wo.on*.56),n.set(o(this.lm.tAmb,0),o(this.lm.tAmb,1),o(this.lm.tAmb,2)).multiplyScalar(Wo.amb)}size(t=innerWidth,e=innerHeight){let i=Math.round(Math.min(this.lite?Math.min(420,this.lines):this.lines,this.cap||9999,e*(devicePixelRatio||1))),n=Math.round(i*t/e);this.r.setSize(n,i,!1),this.main.setSize(n,i);let s=(o,a)=>o.setSize(Math.ceil(n/a),Math.ceil(i/a));s(this.b[0],3),s(this.b[1],3),s(this.b[2],12),s(this.b[3],12),this.fx.res.value.set(n,i),this.g.uH.value=i,this.cam.aspect=t/e,this.cam.updateProjectionMatrix(),this.w=n,this.h=i}shadow(t,e,i){let{r:n,scene:s}=this;t.updateMatrixWorld(),n.setRenderTarget(e),n.clear(),i?(s.overrideMaterial=this.depth,t.layers.set(0),n.render(s,t),s.overrideMaterial=null):(s.overrideMaterial=this.depth,t.layers.set(3),n.render(s,t),s.overrideMaterial=null),t.layers.set(2),n.render(s,t)}draw(){let{r:t,scene:e,cam:i,g:n,fcam:s,kcam:o}=this;t.info.reset(),i.updateMatrixWorld(),n.uCam.value.setFromMatrixPosition(i.matrixWorld),n.uFC.value.x>0&&(s.position.copy(n.uFP.value),s.lookAt(n.uFP.value.x+n.uFD.value.x,n.uFP.value.y+n.uFD.value.y,n.uFP.value.z+n.uFD.value.z),this.shadow(s,this.s1,!0),n.uFM.value.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse)),n.uKW.value>0&&(this.shadow(o,this.s2,!1),n.uKM.value.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),n.uKP.value.copy(o.position)),t.setClearColor(0,1),t.setRenderTarget(this.main),t.clear(),t.render(e,i);let a=(c,l,h,u,f)=>{this.bl.u.t.value=c.texture,this.bl.u.px.value.set(h/l.width,u/l.height),this.bl.u.cut.value=f,t.setRenderTarget(l),t.render(this.bl.s,this.flat)};a(this.main,this.b[0],1,0,.55),a(this.b[0],this.b[1],0,1,0),a(this.b[1],this.b[2],1,0,0),a(this.b[2],this.b[3],0,1,0),t.setRenderTarget(null),t.render(this.post.s,this.flat)}};var f0=7,ne=()=>(f0=f0*16807%2147483647)/2147483647,qi=r=>new Float32Array(Math.floor(r*22050)),Qs=(r,t,e,i,n)=>{let s=Math.floor(t*22050),o=Math.min(r.length-s,Math.floor(i*6*22050));for(let a=0;a<o;a++)r[s+a]+=n*Math.exp(-a/22050/i)*Math.sin(2*Math.PI*e*a/22050)},ms=(r,t,e,i,n)=>{let s=Math.floor(t*22050),o=Math.min(r.length-s,Math.floor(e*22050)),a=0;for(let c=0;c<o;c++)a+=(ne()*2-1-a)*n,r[s+c]+=a*i*(1-c/o)**2},ia=(r,t,e)=>{let i=0,n=0,s=0,o=0,a=new Float32Array(r.length);for(let c=0;c<r.length;c++){let l=2*Math.PI*(typeof t=="function"?t(c/22050):t)/22050,h=Math.sin(l)/(2*e),u=1+h,f=(h*r[c]-h*n+2*Math.cos(l)*s-(1-h)*o)/u;n=i,i=r[c],o=s,s=f,a[c]=f}return a},na=(r,t,e)=>{for(let i=0;i<r.length;i++)r[i]+=(t[i]||0)*e;return r},sa=(r,t,e)=>{let i=r.length;for(let n=0;n<i;n++)r[n]*=Math.min(1,n/22050/t)*Math.min(1,(i-n)/22050/e);return r},yn=(r,t)=>{let e=0;for(let i of r)e=Math.max(e,Math.abs(i));for(let i=0;i<r.length;i++)r[i]*=t/(e||1);return r},kl=(r,t)=>{for(let e=0;e<r.length;e++)r[e]=Math.tanh(r[e]*t);return r},ef=(r,t,e,i)=>{let n=qi(r),s=.01;for(;s<r-.08;){let o=s/r,a=t+(e-t)*Math.sin(o*Math.PI*.8)**2,c=.4+.6*Math.sin(o*Math.PI);for(let[l,h,u]of[[310,1,.012],[735,.8,.008],[1240,.55,.006],[2150,.3,.004]])Qs(n,s,l*i*(1+(ne()-.5)*.05+o*.12),u,h*c*(.6+ne()*.5));s+=1/a*(.75+ne()*.5)}return yn(sa(n,.02,.12),.9)},nf=r=>{let t=qi(.34);for(let e=0;e<r;e++){let i=.005+ne()*.2*(e/r+.2),n=.5+ne()*.5;ms(t,i,.006,n*1.6,.9),Qs(t,i,900+ne()*1500,.006,n),Qs(t,i,420+ne()*200,.012,n*.7)}return yn(t,.95)},sf=(r,t)=>{let e=qi(t),i=0;for(let n=0;n<e.length;n++){let s=n/22050;i+=r*(.42+.58*Math.exp(-s*9))/22050,e[n]=Math.sin(2*Math.PI*i)*Math.exp(-s*5.2)*1.2}ms(e,0,.06,1.1,.35),ms(e,.02,.3,.5,.08);for(let n=0;n<9;n++)ms(e,.08+ne()*.4,.02,.14*ne()+.04,.7);return yn(kl(e,1.5),.98)},d0=(r,t,e,i,n)=>{let s=qi(r),o=0;for(let c=0;c<s.length;c++){let l=c/22050,h=1+i*(ne()-.5)+.05*Math.sin(l*31);o+=t(l)*h/22050,s[c]=(o%1*2-1)*(o%2<1?1:.45)+(ne()*2-1)*n}let a=qi(r);for(let[c,l,h]of e)na(a,ia(s,c,l),h);return a},Xv=()=>{let r=d0(2,t=>46-t*6+Math.sin(t*5)*4,[[t=>260+120*Math.sin(t*2.4),4,1.4],[t=>760+260*Math.sin(t*1.7+1),6,.8],[2300,5,.25]],.5,.35);for(let t=0;t<r.length;t++)r[t]*=.6+.4*Math.sin(2*Math.PI*23*t/22050);return yn(kl(sa(r,.25,.6),3),.9)},Yv=()=>{let r=qi(1.5);for(let[e,i]of[[1,0],[1.063,.02],[1.51,.05],[.497,0]]){let n=0;for(let s=Math.floor(i*22050);s<r.length;s++){let o=s/22050,a=(420+900*Math.min(1,o*3.2)-380*Math.max(0,o-.5))*e*(1+.035*Math.sin(2*Math.PI*17*o)+.02*(ne()-.5));n+=a/22050,r[s]+=(n%1*2-1)*.3}}let t=qi(1.5);for(let e=0;e<t.length;e++)t[e]=ne()*2-1;na(r,ia(t,e=>1400+1800*Math.min(1,e*2),1.6),1.5);for(let e=0;e<r.length;e++)r[e]*=.72+.28*Math.sign(Math.sin(2*Math.PI*41*e/22050));return yn(sa(kl(ia(r,1500,.5),2.4),.012,.6),.95)},Zv=()=>{let r=qi(2.2),t=qi(2.2);for(let i=0;i<t.length;i++){let n=i/22050;t[i]=(ne()*2-1)*(n<1?Math.sin(n*Math.PI)**1.5:.8*Math.sin((n-1)/1.2*Math.PI)**1.3)}na(r,ia(t,i=>i<1?500+700*i:900-520*(i-1),3),1.6),na(r,ia(t,1700,9),.8);let e=1.05;for(;e<2;)Qs(r,e,140+ne()*60,.01,.16),e+=.02+ne()*.03;return yn(r,.8)},$v=()=>{let r=qi(1.6);for(let t=0;t<34;t++){let e=Math.floor(ne()*1.35*22050),i=90+ne()*260,n=Math.floor((.03+ne()*.08)*22050),s=0;for(let o=0;o<n&&e+o<r.length;o++)s+=i*(1+2.2*(o/n)**2)/22050,r[e+o]+=Math.sin(2*Math.PI*s)*Math.sin(o/n*Math.PI)*(.4+ne()*.1)}return yn(sa(r,.03,.3),.85)},Jv=()=>{let r=qi(3),t=[[720,1150],[420,1900],[310,2200],[500,900],[330,760]];for(let e=0;e<6;e++){let i=82+e*17,n=ne()*9,s=[];for(let c=0;c<26;c++)s.push(t[Math.floor(ne()*5)]);let o=c=>s[Math.floor(c*6.5+n)%26],a=d0(3,c=>i*(1+.08*Math.sin(c*2.6+n)),[[c=>o(c)[0],7,1],[c=>o(c)[1],9,.7]],.12,.5);for(let c=0;c<a.length;c++){let l=c/22050;a[c]*=Math.max(0,Math.sin(Math.PI*((l*6.5+n)%1)))**.6*(Math.sin(l*1.7+e)>-.5?1:.1)}na(r,a,1)}return yn(sa(r,.3,.5),.85)},Kv=()=>{let r=sf(80,1.3);ms(r,0,.35,1.6,.5);for(let t=0;t<26;t++){let e=.05+ne()**1.6*1;ms(r,e,.02+ne()*.03,.5*(1-e),.3+ne()*.5),ne()<.4&&Qs(r,e,300+ne()*900,.015,.25)}return yn(kl(r,1.6),.98)},jv=()=>{let r=qi(.8);ms(r,0,.03,1.6,.95),ms(r,.005,.1,.7,.7);for(let t=0;t<16;t++)Qs(r,.02+ne()**1.5*.55,2600+ne()*5200,.02+ne()*.03,.16*ne()+.05);return Qs(r,0,100,.06,.5),yn(r,.8)},rf={creak:()=>[ef(1.1,22,60,1),ef(.8,40,95,1.25),ef(1.5,14,38,.72)],crack:()=>[nf(3),nf(5),nf(7)],stomp:()=>[sf(74,.8),sf(62,.9)],growl:()=>[Xv()],shriek:()=>[Yv()],breath:()=>[Zv()],gurgle:()=>[$v()],mutter:()=>[Jv()],breach:()=>[Kv()],pop:()=>[jv()]},p0=22050;var Ol=class{constructor(){this.on=!0;try{this.on=localStorage.getItem("corner-mute")!=="1"}catch{}this.last={},this.ear={x:0,y:0,z:0,yaw:0},this.muf=1}wake(){if(this.ac){this.ac.resume?.();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ac=new t;this.master=e.createGain(),this.master.gain.value=this.on?.55:0;let i=e.createDynamicsCompressor();i.threshold.value=-10,i.ratio.value=9,i.attack.value=.002,this.master.connect(i).connect(e.destination),this.lp=e.createBiquadFilter(),this.lp.type="lowpass",this.lp.frequency.value=18e3,this.lp.connect(this.master),this.bus=e.createGain(),this.bus.connect(this.lp);let n=e.sampleRate*3.4,s=e.createBuffer(2,n,e.sampleRate);for(let l=0;l<2;l++){let h=s.getChannelData(l);for(let u=0;u<n;u++)h[u]=(Math.random()*2-1)*Math.pow(1-u/n,3.6)*Math.min(1,u/900)}this.rev=e.createConvolver(),this.rev.buffer=s,this.wet=e.createGain(),this.wet.gain.value=.5,this.bus.connect(this.rev).connect(this.wet).connect(this.lp),this.buf=e.createBuffer(1,e.sampleRate*2,e.sampleRate);let o=this.buf.getChannelData(0);for(let l=0;l<o.length;l++)o[l]=Math.random()*2-1;let a=(l,h,u,f,d)=>{let g=e.createGain(),y=e.createBiquadFilter();return g.gain.value=0,y.type=u,y.frequency.value=f,y.Q.value=d,h.forEach(m=>{let p=e.createOscillator();p.type=l,p.frequency.value=m,p.connect(y),p.start()}),y.connect(g).connect(this.lp),{g,k:y}};this.hum=a("sawtooth",[100,200.6],"bandpass",420,3),this.dark=a("sawtooth",[41,43.4,61.7],"lowpass",170,1),this.low=a("triangle",[55,82.4,110.3],"lowpass",260,1);let c=e.createBufferSource();c.buffer=this.buf,c.loop=!0,this.air={g:e.createGain(),k:e.createBiquadFilter()},this.air.k.type="bandpass",this.air.k.frequency.value=500,this.air.k.Q.value=.4,this.air.g.gain.value=0,this.clips={},Object.keys(rf).forEach((l,h)=>setTimeout(()=>{this.clips[l]=rf[l]().map(u=>{let f=e.createBuffer(1,u.length,p0);return f.getChannelData(0).set(u),f})},60+h*70)),c.connect(this.air.k).connect(this.air.g).connect(this.lp),c.start()}hush(t){this.ac&&(t?this.ac.suspend():this.ac.resume())?.catch?.(()=>{})}toggle(){this.on=!this.on;try{localStorage.setItem("corner-mute",this.on?"":"1")}catch{}return this.on&&this.wake(),this.master&&this.master.gain.setTargetAtTime(this.on?.55:0,this.ac.currentTime,.05),this.on}set(t,e,i=.4){let n=this[t];n&&Math.abs((this.last[t]??-1)-e)>.001&&(this.last[t]=e,n.g.gain.setTargetAtTime(e,this.ac.currentTime,i))}under(t){this.ac&&this.last.under!==t&&(this.last.under=t,this.lp.frequency.setTargetAtTime(t?480:18e3,this.ac.currentTime,.08))}out(t){if(!t||!this.ac.createStereoPanner)return this.bus;let e=this.ac.createStereoPanner();return e.pan.value=Math.max(-1,Math.min(1,t)),e.connect(this.bus),e}tone(t,e,i,n="square",s=.1,o=0,a=0){if(!this.ac||!this.on||s<.002)return;let c=this.ac,l=c.createOscillator(),h=c.createGain(),u=c.currentTime+e;l.type=n,l.frequency.setValueAtTime(t,u),a&&l.frequency.exponentialRampToValueAtTime(a,u+i),h.gain.setValueAtTime(s,u),h.gain.exponentialRampToValueAtTime(8e-4,u+i),l.connect(h).connect(this.out(o)),l.start(u),l.stop(u+i)}noise(t,e,i,n,s=n,o=0,a=.004,c=.9){if(!this.ac||!this.on||i<.002)return;let l=this.ac,h=l.createBufferSource(),u=l.createBiquadFilter(),f=l.createGain(),d=l.currentTime+t;h.buffer=this.buf,h.loop=!0,u.type="bandpass",u.Q.value=c,u.frequency.setValueAtTime(n,d),u.frequency.exponentialRampToValueAtTime(s,d+e),f.gain.setValueAtTime(1e-4,d),f.gain.exponentialRampToValueAtTime(i,d+a),f.gain.exponentialRampToValueAtTime(1e-4,d+e),h.connect(u).connect(f).connect(this.out(o)),h.start(d,Math.random()),h.stop(d+e)}at(t,e,i=1,n){let s=Math.hypot(e.x-this.ear.x,(e.y-this.ear.y)*1.5,e.z-this.ear.z);if(s>60)return;let o=Math.atan2(e.x-this.ear.x,e.z-this.ear.z)-this.ear.yaw,a=i/(1+s*.28+s*s*.012);this.play(t,a,-Math.sin(o)*Math.min(1,s/2)*.85,n)}clip(t,e,i=1,n=1){let s=this.clips?.[t];if(!s||!this.on)return;let o=e?Math.hypot(e.x-this.ear.x,(e.y-this.ear.y)*1.3,e.z-this.ear.z):0;if(o>60)return;let a=i/(1+o*.13+o*o*.006);if(this.live=this.live||0,a<.015||this.live>22)return;let c=this.ac,l=c.createBufferSource(),h=c.createGain(),u=e?Math.atan2(e.x-this.ear.x,e.z-this.ear.z)-this.ear.yaw:0;l.buffer=s[Math.floor(Math.random()*s.length)],l.playbackRate.value=n,h.gain.value=a;let f=h;if(o>7){let d=c.createBiquadFilter();d.type="lowpass",d.frequency.value=Math.max(500,9e3-o*240),h.connect(d),f=d}l.connect(h),f.connect(this.out(e?-Math.sin(u)*Math.min(1,o/2)*.85:0)),this.live++,l.onended=()=>{this.live--},l.start()}play(t,e=1,i=0,n){if(!this.ac||!this.on)return;let s=this.tone.bind(this),o=this.noise.bind(this),a=Math.random;({step:()=>{let l={soft:[420,200,.05],hard:[1500,700,.06],wood:[700,300,.08],metal:[2200,1200,.06]}[n]||[420,200,.05];s(66+a()*16,0,.08,"triangle",.13*e),o(0,.06,l[2]*e,l[0],l[1]),n==="metal"&&s(520+a()*90,0,.07,"triangle",.02*e)},foot:()=>{if(n==="stool")for(let l=0;l<2;l++)s(900+a()*500,l*.06,.03,"square",.09*e,i,300),o(l*.06,.03,.25*e,2400,1500,i);else if(n==="dust")s(700+a()*300,0,.03,"sine",.05*e,i,500);else{let l=n==="boss"?1.9:n==="listener"?1.3:1;s((62+a()*8)/Math.sqrt(l),0,.3,"sine",e*1.3*l,i,27),s(118,0,.07,"triangle",e*.6,i,45),o(.01,.16,e*.7,240,90,i),n==="boss"&&o(.02,.25,e*.25,5200,3600,i,.01,6)}},dig:()=>{let l={soft:[700,300],hard:[1900,800],wood:[900,350],metal:[2600,1500]}[n]||[800,300];s(130+a()*40,0,.07,"triangle",.22*e,i,60),o(0,.07,.32*e,l[0]*(.85+a()*.3),l[1],i),n==="metal"&&s(780+a()*200,0,.16,"triangle",.06*e,i)},crush:()=>{let l={soft:900,hard:1500,wood:1100,metal:2100}[n]||900;o(0,.22,.55*e,l,180,i),s(110,0,.2,"triangle",.35*e,i,38);for(let h=0;h<4;h++)o(.06+h*.05*a(),.04,.16*e,1800+a()*1800,900,i)},place:()=>{s(170,0,.08,"triangle",.3*e,i,80),o(0,.05,.22*e,n==="metal"?2400:1e3,400,i)},pick:()=>{s(520,0,.06,"triangle",.09*e),s(780,.05,.08,"triangle",.08*e)},craft:()=>{[392,523,659].forEach((l,h)=>s(l,h*.06,.14,"triangle",.12)),o(0,.1,.2,1500,500)},ui:()=>s(420,0,.04,"triangle",.09),no:()=>{s(170,0,.1,"square",.05),s(130,.09,.14,"square",.05)},click:()=>{o(0,.03,.3,3400,2e3),s(1400,0,.02,"square",.05)},swing:()=>o(0,.16,.16,500,1500,0,.05),hit:()=>{s(140,0,.16,"square",.3*e,i,50),o(0,.12,.6*e,900,200,i)},hurt:()=>{o(0,.12,.5,1300,300),s(190,0,.2,"sawtooth",.16,0,70)},bite:()=>{o(0,.22,.5*e,700,1900,i,.05),s(n==="boss"?60:160,.1,.3,"sawtooth",.22*e,i,50)},spot:()=>{if(n==="stool"){for(let l=0;l<5;l++)o(l*.045,.03,.5*e,2600,1300,i);s(300,0,.3,"sawtooth",.1*e,i,700)}else n==="boss"?([55,58,82].forEach(l=>s(l,0,2.2,"sawtooth",.28*e,i,l*.7)),o(0,1.6,.3*e,6e3,5e3,i,.3,5)):n==="swimmer"?([523,554,659].forEach((l,h)=>s(l,h*.11,.9,"sine",.12*e,i,l*.92)),o(0,.9,.2*e,900,2600,i,.3)):n==="listener"?([146,155,220].forEach(l=>s(l,0,1.3,"sawtooth",.16*e,i,l*1.4)),o(0,1,.2*e,500,1500,i,.3,3)):([98,104,147,155].forEach(l=>s(l,0,1.5,"sawtooth",.16*e,i,l*.7)),o(0,1.1,.3*e,300,2400,i,.7))},lose:()=>{for(let l=0;l<6;l++)o(l*.13+a()*.05,.11,.2*e,1800+a()*2600,1200+a()*1800,i,.03,4)},death:()=>{o(0,.7,.5*e,1700,160,i),s(n==="stool"?420:220,0,.8,"sawtooth",.18*e,i,45)},peel:()=>o(0,.3,.5*e,3200,1500,i,.08,2),zap:()=>{for(let l=0;l<4;l++)o(l*.05,.04,.5*e,4200,2400,i,.002,2),s(100,l*.05,.04,"square",.15*e,i)},squeak:()=>{s(1500,0,.09,"sine",.16*e,i,2300),s(2100,.1,.1,"sine",.14*e,i,1600)},alarm:()=>{for(let l=0;l<4;l++)s(2300,l*.11,.07,"sine",.22*e,i,2900)},staple:()=>{o(0,.05,.6*e,2600,900,i),s(420,0,.05,"square",.2*e,i,120)},empty:()=>s(900,0,.03,"square",.06),door:()=>{s(150,0,.5,"sawtooth",.05*e,i,230),o(.32,.08,.4*e,500,200,i)},bash:()=>{s(80,0,.3,"sine",.8*e,i,30),o(0,.16,.7*e,700,150,i),s(210,0,.08,"square",.16*e,i,80)},eat:()=>{for(let l=0;l<3;l++)o(l*.13,.07,.3,1400,600);s(330,.4,.2,"triangle",.08,0,440)},token:()=>{s(1320,0,.12,"triangle",.13),s(1760,.07,.3,"triangle",.12)},vend:()=>{s(100,0,.5,"sawtooth",.08,0,130),o(.45,.16,.6,500,160),s(90,.45,.2,"triangle",.4,0,45)},photo:()=>{o(0,.04,.5,4e3,2500),o(.09,.07,.4,2600,1200),s(1900,.2,.5,"sine",.03,0,3800)},splash:()=>{o(0,.5,.5*e,900,2600,i,.01),o(.1,.7,.25*e,2200,500,i,.05)},bub:()=>s(260+a()*200,0,.12,"sine",.1,0,640),siren:()=>{for(let l=0;l<3;l++)s(392,l*1.1,.55,"sawtooth",.07*e,0,523),s(523,l*1.1+.55,.5,"sawtooth",.07*e,0,392)},off:()=>{s(120,0,.5,"square",.12,0,32),o(0,.08,.5,1800),s(60,.1,2.2,"sine",.5,0,26)},lamps:()=>{for(let l=0;l<5;l++)o(l*.16+a()*.08,.03,.3,5e3,3e3),s(100,l*.16,.1,"square",.05)},gong:()=>[131,196,262,330].forEach((l,h)=>s(l,h*.05,1.8,"triangle",.16)),good:()=>[392,494,587,784].forEach((l,h)=>s(l,h*.1,.35,"triangle",.14)),sting:()=>{[880,932,1244].forEach(l=>s(l,0,.6,"sawtooth",.1,0,l*.9)),o(0,.4,.22,3200,900)},thud:()=>{s(70,0,.4,"sine",.7*e,i,28),o(0,.2,.5*e,500,120,i)},knock:()=>{for(let l=0;l<3;l++)s(140,l*.42,.16,"square",.3*e,i,50),o(l*.42,.12,.5*e,900,200,i)},whisper:()=>{for(let l=0;l<7;l++)o(l*.13+a()*.05,.11,.12*e,1800+a()*2600,1200+a()*1800,i,.03,4)},heart:()=>{s(52,0,.14,"sine",.5*e,0,36),s(47,.17,.16,"sine",.4*e,0,32)},motor:()=>{s(74+a()*6,0,.16,"sawtooth",.13*e,i,62),o(0,.1,.12*e,300,160,i)},drill:()=>{s(210,0,.12,"sawtooth",.12*e,i,190),o(0,.12,.2*e,2200,1800,i,.01,3)},radio:()=>{let l=[523,494,440,392,440,494,523,392,349,392,440,330],h=Math.floor(performance.now()/330)%l.length;s(l[h],0,.3,"triangle",.2*e,i),s(l[h]/2,0,.3,"square",.04*e,i),o(0,.3,.04*e,3e3,2600,i)},lift:()=>{s(48,0,1.4,"sawtooth",.16*e,i,66),o(0,1.3,.1*e,260,380,i,.3)},ding:()=>{s(1046,0,1.2,"sine",.2*e,i),s(784,.3,1.5,"sine",.2*e,i)},portal:()=>{s(300,0,.5,"sine",.2,0,1200),s(450,.05,.5,"sine",.12,0,1700),o(0,.5,.15,600,3800,0,.2)},win:()=>[523,659,784,1047,784,1047,1319].forEach((l,h)=>s(l,h*.16,.7,"triangle",.16)),beep:()=>s(1240,0,.08,"square",.06*e,i),scream:()=>{[610,653,927,1310].forEach((l,h)=>s(l,0,.9,"sawtooth",.13,h%2?.4:-.4,l*.55)),o(0,.9,.6,2600,900,0,.003,.5),s(82,0,1,"sawtooth",.3,0,36)},cast:()=>{o(0,.3,.15,1200,3e3,0,.05)},sub:()=>{s(44,0,3.2,"sine",.7*e,0,29),s(47.5,.1,3,"triangle",.22*e,0,31),o(0,2.6,.12*e,180,420,0,1.4,2)},bell:()=>{for(let l=0;l<16;l++)s(1180,(n||0)*1+l*.045,.06,"sine",.22*e,i),s(1475,(n||0)*1+l*.045+.02,.05,"sine",.16*e,i)},knock1:()=>{s(210+a()*60,0,.06,"triangle",.5*e,i,110),o(0,.05,.4*e,1500,700,i)},huff:()=>{let l=n||0;o(0,.3-l*.08,.1*e,1500,2600,0,.1,1.2),o(.34-l*.1,.36-l*.08,.15*e,1500,620,0,.05,1.1),s(150,.36-l*.1,.22,"sawtooth",.01*e,0,92)},gasp:()=>{o(0,.55,.22*e,900,3200,0,.32,1.6),o(.62,.6,.2*e,1700,480,0,.04,1.1)},hush1:()=>{let l=a()<.5?-.95:.95;for(let h=0;h<9;h++){let u=h*.105+a()*.05;o(u,.09,.1*e,2200+a()*2600,1500+a()*2200,l,.02,3.5),a()<.5&&o(u+.03,.05,.07*e,6200,5e3,l,.01,5)}},rumble:()=>{s(46,0,.55,"sine",.9*e,i,24),s(31,0,.7,"sine",.7*e,i,21),o(.01,.22,.35*e,150,60,i,.006,.8),o(.05,.5,.06*e,3200,2200,i,.08,2)},tap:()=>{o(0,.025,.5*e,2600+a()*1200,1500,i,.002,2),s(320+a()*160,0,.03,"triangle",.22*e,i,140)},rustle:()=>{for(let l=0;l<9;l++)o(l*.09+a()*.06,.16,.16*e,900+a()*2200,500+a()*900,i,.04,1.4);s(58,0,1,"sine",.3*e,i,40)},drip:()=>{s(900+a()*500,0,.05,"sine",.14*e,i,2100),o(0,.03,.08*e,2600,1800,i)},swim:()=>{o(0,.5,.12*e,500,1300,0,.2)},drag:()=>{o(0,.22,.34*e,300+a()*160,190,i,.05,2.5),s(92+a()*30,0,.2,"sawtooth",.05*e,i,70)},latch:()=>{o(0,.03,.5*e,2600,1400,i),s(240,0,.06,"square",.12*e,i,90),o(.07,.04,.35*e,1800,800,i)},page:()=>o(0,.16,.16,2600,4200,0,.04,1)})[t]?.()}};var Vl={nv:22183,nt:43782,bones:[["hips",-1,[0,1.88,-.78],[0,2.15,-.45]],["sp1",0,[0,2.15,-.45],[0,2.48,-.05]],["sp2",1,[0,2.48,-.05],[0,2.72,.38]],["chest",2,[0,2.72,.38],[0,2.8,.78]],["nk1",3,[0,2.8,.78],[0,2.78,1.1]],["nk2",4,[0,2.78,1.1],[0,2.66,1.4]],["nk3",5,[0,2.66,1.4],[0,2.5,1.66]],["head",6,[0,2.5,1.66],[0,2.46,1.9]],["jaw",7,[0,2.24,1.74],[0,1.72,1.98]],["a0L",3,[.46,2.78,.42],[.98,1.92,.12]],["a1L",9,[.98,1.92,.12],[1.16,1.08,.55]],["a2L",10,[1.16,1.08,.55],[1.1,.36,.86]],["a3L",11,[1.1,.36,.86],[1.1,.12,1.12]],["f00L",12,[.9943,.12,1.02],[.8576,.25,1.1177]],["f01L",13,[.8576,.25,1.1177],[.7502,.15,1.1945]],["f02L",14,[.7502,.15,1.1945],[.6591,.03,1.2597]],["f10L",12,[1.0591,.12,1.1],[.9772,.25,1.3472]],["f11L",16,[.9772,.25,1.3472],[.9128,.15,1.5414]],["f12L",17,[.9128,.15,1.5414],[.8582,.03,1.7062]],["f20L",12,[1.0896,.12,1.1],[1.0661,.25,1.3931]],["f21L",19,[1.0661,.25,1.3931],[1.0477,.15,1.6233]],["f22L",20,[1.0477,.15,1.6233],[1.032,.03,1.8187]],["f30L",12,[1.122,.12,1.1],[1.1689,.25,1.3732]],["f31L",22,[1.1689,.25,1.3732],[1.2057,.15,1.5879]],["f32L",23,[1.2057,.15,1.5879],[1.237,.03,1.77]],["f40L",12,[1.153,.12,1.1],[1.2455,.25,1.3071]],["f41L",25,[1.2455,.25,1.3071],[1.3182,.15,1.4698]],["f42L",26,[1.3182,.15,1.4698],[1.3798,.03,1.6079]],["l0L",0,[.3,1.8,-.82],[.52,1.1,-.3]],["l1L",28,[.52,1.1,-.3],[.5,.52,-.98]],["l2L",29,[.5,.52,-.98],[.5,.1,-.7]],["l3L",30,[.5,.1,-.7],[.5,.05,-.32]],["a0R",3,[-.46,2.78,.42],[-.98,1.92,.12]],["a1R",32,[-.98,1.92,.12],[-1.16,1.08,.55]],["a2R",33,[-1.16,1.08,.55],[-1.1,.36,.86]],["a3R",34,[-1.1,.36,.86],[-1.1,.12,1.12]],["f00R",35,[-.9943,.12,1.02],[-.8576,.25,1.1177]],["f01R",36,[-.8576,.25,1.1177],[-.7502,.15,1.1945]],["f02R",37,[-.7502,.15,1.1945],[-.6591,.03,1.2597]],["f10R",35,[-1.0591,.12,1.1],[-.9772,.25,1.3472]],["f11R",39,[-.9772,.25,1.3472],[-.9128,.15,1.5414]],["f12R",40,[-.9128,.15,1.5414],[-.8582,.03,1.7062]],["f20R",35,[-1.0896,.12,1.1],[-1.0661,.25,1.3931]],["f21R",42,[-1.0661,.25,1.3931],[-1.0477,.15,1.6233]],["f22R",43,[-1.0477,.15,1.6233],[-1.032,.03,1.8187]],["f30R",35,[-1.122,.12,1.1],[-1.1689,.25,1.3732]],["f31R",45,[-1.1689,.25,1.3732],[-1.2057,.15,1.5879]],["f32R",46,[-1.2057,.15,1.5879],[-1.237,.03,1.77]],["f40R",35,[-1.153,.12,1.1],[-1.2455,.25,1.3071]],["f41R",48,[-1.2455,.25,1.3071],[-1.3182,.15,1.4698]],["f42R",49,[-1.3182,.15,1.4698],[-1.3798,.03,1.6079]],["l0R",0,[-.3,1.8,-.82],[-.52,1.1,-.3]],["l1R",51,[-.52,1.1,-.3],[-.5,.52,-.98]],["l2R",52,[-.5,.52,-.98],[-.5,.1,-.7]],["l3R",53,[-.5,.1,-.7],[-.5,.05,-.32]],["t0",1,[.1,2.66,-.3],[.42,3.28,-.62]],["t1",55,[.42,3.28,-.62],[.62,3.66,.12]],["t2",56,[.62,3.66,.12],[.5,3.4,.92]],["t3",57,[.5,3.4,.92],[.46,3.24,1.16]],["f00T",58,[.3811,3.24,1.16],[.2726,3.2568,1.3043]],["f01T",59,[.2726,3.2568,1.3043],[.1874,3.1591,1.3345]],["f02T",60,[.1874,3.1591,1.3345],[.1151,3.021,1.3187]],["f10T",58,[.4275,3.24,1.16],[.353,3.1756,1.4126]],["f11T",62,[.353,3.1756,1.4126],[.2945,3.0141,1.5279]],["f12T",63,[.2945,3.0141,1.5279],[.2449,2.8218,1.5843]],["f20T",58,[.4545,3.24,1.16],[.4402,3.1489,1.4482]],["f21T",65,[.4402,3.1489,1.4482],[.429,2.9664,1.5915]],["f22T",66,[.429,2.9664,1.5915],[.4195,2.7563,1.6716]],["f30T",58,[.4819,3.24,1.16],[.5353,3.1619,1.4308]],["f31T",68,[.5353,3.1619,1.4308],[.5772,2.9897,1.5603]],["f32T",69,[.5772,2.9897,1.5603],[.6128,2.7884,1.6288]],["f40T",58,[.5078,3.24,1.16],[.6028,3.202,1.3773]],["f41T",71,[.6028,3.202,1.3773],[.6775,3.0613,1.4649]],["f42T",72,[.6775,3.0613,1.4649],[.7408,2.8866,1.4978]],["s0a",2,[.3,2.34,.42],[.4,1.98,.46]],["s0b",74,[.4,1.98,.46],[.41,1.64,.56]],["s1a",2,[-.34,2.3,.3],[-.46,1.94,.34]],["s1b",76,[-.46,1.94,.34],[-.472,1.6,.44]],["s2a",1,[.33,2.1,-.1],[.49,1.74,-.06]],["s2b",78,[.49,1.74,-.06],[.506,1.4,.04]],["s3a",1,[-.28,1.98,-.26],[-.38,1.62,-.22]],["s3b",80,[-.38,1.62,-.22],[-.39,1.28,-.12]],["s4a",2,[.02,2.1,.05],[.02,1.74,.09]],["s4b",82,[.02,1.74,.09],[.02,1.4,.19]],["s5a",0,[-.08,1.8,-.58],[-.03,1.44,-.54]],["s5b",84,[-.03,1.44,-.54],[-.025,1.1,-.44]]]};var ot=(r=0,t=0,e=0)=>new D(r,t,e),rn=()=>new Fe,ca=()=>new Ut,Hn=Vl.bones,of=Hn.length,Ui=Object.fromEntries(Hn.map((r,t)=>[r[0],t])),Xi=Hn.map(r=>ot(...r[2])),oa=Hn.map(r=>ot(...r[3])),Re=ot(),hi=ot(),kn=ot(),xT=ot(),xs=ot(),vn=ot(),aa=ot(),Bt=ot(),On=ot(),ra=ot(),af=ot(),_i=ot(),to=ot(),m0=ot(0,1,0),io=ca(),tr=ca(),g0=rn(),x0=rn(),t_=new oi,Hl=(r,t,e,i)=>(vn.copy(r).normalize(),xs.crossVectors(vn,t),xs.lengthSq()<1e-6&&xs.set(1,0,0).cross(vn),xs.normalize(),aa.crossVectors(xs,vn),i.makeBasis(xs,vn,aa).setPosition(e)),gs=(r,t,e)=>(vn.copy(t).normalize(),aa.copy(r).addScaledVector(vn,-r.dot(vn)).normalize(),xs.crossVectors(vn,aa),e.setFromRotationMatrix(io.makeBasis(xs,vn,aa))),Vn=(r,t,e)=>Math.max(t,Math.min(e,r)),cf=r=>(r=Vn(r,0,1),r*r*(3-2*r)),eo=r=>Math.atan2(Math.sin(r),Math.cos(r)),lf=[],la=(r,t,e,i,n,s,o,a,c)=>{let l=t.map(p=>Ui[p+i]),h=Xi[l[0]],u=oa[l[2]],f=Hl(Re.subVectors(u,h),n,h,ca()),d=f.clone().invert(),g=h.distanceTo(u),y=[Xi[l[1]],Xi[l[2]]].map(p=>p.clone().applyMatrix4(d)),m=l.map(p=>Xi[p].distanceTo(oa[p]));lf.push({name:r,s:l,end:Ui[e+i],up:Hn[l[0]][1],H0:h,wr:Xi[Ui[e+i]],pole:n,contact:s,q0:gs(o,a,rn()).invert(),J:y,D0:g,len:m,all:m.reduce((p,v)=>p+v),inv:l.map(p=>Hl(Re.subVectors(oa[p],Xi[p]),n,Xi[p],ca()).invert()),fg:c.arm?[0,1,2,3,4].map(p=>{let v=[0,1,2].map(x=>Ui[`f${p}${x}${i}`]),_=ot().subVectors(oa[v[2]],Xi[v[0]]);return{i:v,ax:ot().crossVectors(_,a.clone().normalize()).normalize()}}):null,...c})};la("aL",["a0","a1","a2"],"a3","L",ot(1,0,-.35).normalize(),ot(1.1,0,1.1),ot(0,0,1),ot(0,-1,0),{side:1,g:0,arm:1});la("aR",["a0","a1","a2"],"a3","R",ot(-1,0,-.35).normalize(),ot(-1.1,0,1.1),ot(0,0,1),ot(0,-1,0),{side:-1,g:1,arm:1});la("lL",["l0","l1","l2"],"l3","L",ot(0,0,1),ot(.5,0,-.5),ot(0,0,1),ot(0,-1,0),{side:1,g:1});la("lR",["l0","l1","l2"],"l3","R",ot(0,0,1),ot(-.5,0,-.5),ot(0,0,1),ot(0,-1,0),{side:-1,g:0});la("T",["t0","t1","t2"],"t3","",ot(.3,1,-.2).normalize(),ot(.46,3.12,1.12),ot(0,-.55,.83),ot(0,-.83,-.55),{side:1,g:2,top:1});var e_=[0,1,2,3,4].map(r=>[0,1,2].map(t=>Ui[`f${r}${t}T`]));lf[4].fg=e_.map(r=>({i:r,ax:ot().crossVectors(ot().subVectors(oa[r[2]],Xi[r[0]]),ot(0,-.83,-.55)).normalize()}));var i_=[0,1,2,3,4,5].map(r=>[Ui[`s${r}a`],Ui[`s${r}b`]]),y0=async()=>{let r=await fetch("img/beast.bin"+Ks);if(!r.ok)throw ea("beast",r);let t=await r.arrayBuffer(),e=Vl.nv,i=new Ie;return i.setAttribute("position",new Ct(new Float32Array(t,0,e*3),3)),i.setAttribute("normal",new Ct(new Int8Array(t,e*12,e*4),4,!0)),i.setAttribute("col",new Ct(new Uint8Array(t,e*16,e*4),4,!0)),i.setAttribute("bi",new Ct(new Uint8Array(t,e*20,e*4),4)),i.setAttribute("bw",new Ct(new Uint8Array(t,e*24,e*4),4,!0)),i.setIndex(new Ct(new Uint32Array(t,e*28,Vl.nt*3),1)),i},Gl=class{constructor(t,e){this.G=t,this.R=t.R,this.u=new Float32Array(of*12),this.tex=new rs(this.u,of*3,1,ai,pi),this.mat=t.R.beastMat(this.tex),this.mesh=new ge(e,this.mat),this.sh=new ge(e,t.R.beastDepth(this.tex));for(let[i,n]of[[this.mesh,1],[this.sh,2]])i.frustumCulled=!1,i.matrixAutoUpdate=!1,i.layers.set(n),t.R.scene.add(i);this.W=Hn.map(()=>ca()),this.L=lf.map(i=>({l:i,p:ot(),q:rn(),from:ot(),to:ot(),q0:rn(),qt:rn(),t:1,hold:0,n:ot(0,1,0),fresh:1,curl:[0,0,0,0,0],ct:[0,0,0,0,0],mode:"walk",tip:ot(),w:0,J:[ot(),ot(),ot(),ot()],pole:ot()})),this.x=0,this.y=0,this.z=0,this.yaw=0,this.t=0,this.act="away",this.cool=1e9,this.vx=this.vz=this.vy=0,this.px=this.pz=0,this.turn=0,this.low=0,this.jaw=0,this.tilt=0,this.lean=0,this.look=1,this.tw=0,this.met=0,this.head=ot(0,-50,0),this.hd=ot(0,0,1),this.dark=[],this.show(0)}show(t){this.on=t,this.mesh.visible=this.sh.visible=!!t,t||(this.R.g.uKW.value=this.kw=0)}put(t,e,i,n){Object.assign(this,{x:t,y:e,z:i,yaw:n,px:t,pz:i,vx:0,vz:0});for(let s of this.L)s.fresh=1,s.mode="walk",s.w=0,s.t=1,s.ct.fill(0),s.curl.fill(0);this.low=0,this.sw=null,this.show(1)}loc(t,e,i,n){let s=Math.sin(this.yaw),o=Math.cos(this.yaw);return n.set(this.x+t*o+i*s,this.y+e,this.z-t*s+i*o)}pose(t){let e=this.G,i=this.W,n=e.eye,s=this.t+=t,o=1/Math.max(t,.004),a=(this.x-this.px)*o,c=(this.z-this.pz)*o,l=Math.min(1,t*7);this.vx+=(a-this.vx)*l,this.vz+=(c-this.vz)*l,this.px=this.x,this.pz=this.z;let h=this.sp=Math.hypot(this.vx,this.vz),u=e.world,f=u.roof(this.x,this.y+1.3,this.z,3.2)+1.3,d=this.forceLow??Vn((3.75-f)/1.1,0,1.15);this.low+=(d-this.low)*Math.min(1,t*4),Math.random()<t*(this.act==="hunt"?.9:.35)&&(this.tw=.22,this.d<16&&Math.random()<.6&&e.snd.clip("crack",this.head,.5,.7+Math.random()*.3)),this.tw=Math.max(0,this.tw-t),this.gait(t,h);let g=0,y=0;for(let z of this.L)if(!z.l.top&&z.t<1&&z.mode==="walk"){let F=Math.sin(z.t*Math.PI);g+=F,y+=F*z.l.side}this.sag=(this.sag||0)+(g-(this.sag||0))*Math.min(1,t*9),this.roll=(this.roll||0)+(y-(this.roll||0))*Math.min(1,t*7);let m=this.hunt=(this.hunt||0)+((this.act==="hunt"||this.act==="grab"?1:0)-(this.hunt||0))*Math.min(1,t*3),p=Math.sin(s*(1.5+m*2.4)),v=this.tw>0?Math.sin(s*58)*this.tw*3:0,_=-this.low*.78-this.sag*.055+p*.02-m*.06,x=Vn(this.turn,-1.4,1.4),M=(z,F,O,$)=>{let H=Ui[z],it=Hn[H][1];g0.setFromEuler(t_.set(F,O,$,"YXZ")),io.makeRotationFromQuaternion(g0),Re.copy(Xi[H]),tr.makeTranslation(Re.x,Re.y,Re.z).multiply(io).multiply(io.makeTranslation(-Re.x,-Re.y,-Re.z)),it<0?i[H].makeRotationY(this.yaw).setPosition(this.x,this.y+_,this.z).multiply(tr):i[H].multiplyMatrices(i[it],tr)},S=this.lean;M("hips",this.low*.12,-x*.12,this.roll*.05),M("sp1",this.low*.1+p*.02,x*.1,-this.roll*.05+S*.12),M("sp2",this.low*.12,x*.14,-this.roll*.06+S*.16+v*.05),M("chest",-.05*m+p*.035,x*.12,-this.roll*.05+S*.18),Re.copy(Xi[Ui.head]).applyMatrix4(i[Ui.chest]),hi.subVectors(this.gaze||n,Re);let T=Vn(eo(Math.atan2(hi.x,hi.z)-this.yaw),-1.75,1.75),E=Vn(-Math.atan2(hi.y,Math.hypot(hi.x,hi.z)),-.7,1.1);this.ly=(this.ly||0)+(T*this.look-(this.ly||0))*Math.min(1,t*(this.tw>0?14:3.4)),this.lp=(this.lp||0)+(E*this.look-(this.lp||0))*Math.min(1,t*4);let w=Math.sin(s*.63)*.22*(1-m),b=this.tilt,C=this.nod||0,P=this.ext||0;M("nk1",-this.low*.18+this.lp*.2-P*.35,this.ly*.3,b*.22+S*.15),M("nk2",-this.low*.1+this.lp*.25+Math.sin(s*1.1)*.03+P*.2,this.ly*.3,b*.26+w*.3),M("nk3",this.lp*.25+C*.3,this.ly*.22,b*.26+w*.4),M("head",this.lp*.3+C*.4-.1,this.ly*.22,b*.5+w+v*.5),this.jaw+=((this.jawTo??0)+m*(.12+.1*Math.sin(s*13))-this.jaw)*Math.min(1,t*9),M("jaw",this.jaw-.34+p*.03,v*.2,0),i_.forEach(([z,F],O)=>{let $=1.3+O*.23,H=.1+Math.min(.5,h*.1)+m*.2,it=Math.sin(s*$*(1+m*2)+O*1.9);M(Hn[z][0],it*H-h*.07,Math.cos(s*$*.7+O)*.2,Math.sin(s*$*.8+O*2)*H*.8),M(Hn[F][0],-.2+Math.sin(s*$*1.7+O)*H*1.4,0,it*.2)}),this.head.copy(hi.set(0,2.46,1.86)).applyMatrix4(i[Ui.head]),this.hd.set(0,-.05,1).transformDirection(i[Ui.head]);for(let z of this.L)this.reach(z,t,m);let L=this.u;for(let z=0;z<of;z++){let F=i[z].elements,O=z*12;for(let $=0;$<3;$++)for(let H=0;H<4;H++)L[O+$*4+H]=F[H*4+$]}this.tex.needsUpdate=!0}plant(t,e,i,n,s){let o=this.G.world,a=this.y+1.05;Re.set(this.x,a,this.z),hi.set(e-this.x,0,i-this.z);let c=hi.length();hi.divideScalar(c||1);let l=o.first(Re,hi,c+.12);if(l&&t.l.arm){to.copy(l.face.normal),to.dot(hi)>0&&to.negate(),to.y=0,to.normalize(),s.copy(to);let g=1+Math.random()*1.1;kn.copy(l.point).addScaledVector(hi,-.3),kn.y=this.y+g;let y=o.first(kn,hi,.8);return y?(n.copy(y.point),n.addScaledVector(s,.02),1):(n.copy(l.point),1)}let h=l?Math.max(.2,l.distance-.22)/c:1,u=this.x+(e-this.x)*h,f=this.z+(i-this.z)*h,d=o.ground(u,this.y+1.5,f,3.6);return s.set(0,1,0),n.set(u,d&&Math.abs(d.y-this.y)<1.7?d.y:this.y,f),0}aim(t,e,i,n){return _i.set(Math.sin(this.yaw+t.l.side*(t.l.arm?.18:.1)),0,Math.cos(this.yaw+t.l.side*.15)),i&&(_i.multiplyScalar(.7),_i.y=.75),gs(_i,Re.copy(e).negate(),n).multiply(t.l.q0)}gait(t,e){let i={thr:.62+e*.13,dur:Vn(.42-e*.045,.2,.42),lift:.34+e*.05},n=[0,0,0];for(let s of this.L)s.t<1&&n[s.l.g]++;for(let s of this.L){let o=s.l;if(o.top||s.mode!=="walk")continue;let a=o.contact,c=Vn(e*.24,0,1);if(this.loc(a.x*(o.arm?1-this.low*.1:1),0,a.z+(o.arm?.1:-.05),Bt),e>.15&&(Bt.x+=this.vx/e*c,Bt.z+=this.vz/e*c),s.fresh){s.fresh=0;let f=this.plant(s,Bt.x,Bt.z,s.p,s.n);this.aim(s,s.n,f,s.q),s.t=1,s.hold=Math.random()*.2,s.to.copy(s.p);continue}if(s.t<1){s.t+=t/i.dur;let f=Math.min(1,s.t),d=cf(f);s.p.lerpVectors(s.from,s.to,d).addScaledVector(Re.copy(s.n).lerp(m0,.5),Math.sin(f*Math.PI)*i.lift*(o.arm?1.25:1)),s.q.slerpQuaternions(s.q0,s.qt,d),o.arm&&s.ct.fill(Math.sin(f*Math.PI)*.7),f>=1&&(s.p.copy(s.to),s.hold=.04,s.ct.fill(0),this.G.stomp(s.p,o.arm?1:.55,this));continue}s.hold-=t;let l=Math.hypot(s.p.x-Bt.x,s.p.z-Bt.z);if(!(l>i.thr*2||Math.abs(s.p.y-this.y)>2.6)&&(l<i.thr||s.hold>0||n[o.g^1]>0))continue;s.from.copy(s.p),s.q0.copy(s.q);let u=this.plant(s,Bt.x+(Math.random()-.5)*.16,Bt.z+(Math.random()-.5)*.16,s.to,s.n);this.aim(s,s.n,u,s.qt),s.t=0,n[o.g]++}}reach(t,e,i){let n=t.l,s=this.W;if(On.copy(n.H0).applyMatrix4(s[n.up]),t.mode==="walk"&&n.top){let f=this.t,d=.46+Math.sin(f*.8)*.12-i*.2,g=3.12-this.low*.55+Math.sin(f*1.3)*.08-i*.3,y=1.05+Math.sin(f*.6)*.16+i*(.55+.2*Math.sin(f*5));Bt.set(d,g,y).applyMatrix4(s[Ui.chest]),t.fresh&&(t.p.copy(Bt),t.fresh=0),t.p.lerp(Bt,Math.min(1,e*9)),_i.set(Math.sin(this.yaw+this.ly*.4),-.4-i*.2,Math.cos(this.yaw+this.ly*.4)),gs(_i,Re.set(-_i.x*.3,-1,-_i.z*.3),x0).multiply(n.q0),t.q.slerp(x0,Math.min(1,e*6));for(let m=0;m<5;m++)t.ct[m]=.25+.25*Math.sin(f*(2+i*5)+m*.9)}t.goal&&(t.p.lerp(t.goal,Math.min(1,e*(t.rate||6))),t.gq&&t.q.slerp(t.gq,Math.min(1,e*(t.rate||6)))),hi.subVectors(n.wr,n.contact).applyQuaternion(t.q),Bt.copy(t.p).add(hi),af.subVectors(Bt,On);let o=af.length(),a=n.all*.985;o>a&&(Bt.copy(On).addScaledVector(af,a/o),o=a),t.mode!=="walk"&&t.poleW?ra.copy(t.poleW):(ra.copy(n.pole).transformDirection(s[n.up]),n.arm&&(ra.y+=.15));let c=t.J,l=Hl(kn.subVectors(Bt,On),ra,On,tr),h=Math.min(3,Math.sqrt(Math.max(0,n.all*n.all-o*o)/Math.max(.05,n.all*n.all-n.D0*n.D0)));c[0].copy(On),c[3].copy(Bt);for(let f=0;f<2;f++)c[f+1].set(n.J[f].x*.6,n.J[f].y*o/n.D0,n.J[f].z*h).applyMatrix4(l);for(let f=0;f<7;f++){c[3].copy(Bt);for(let d=2;d>=0;d--)kn.subVectors(c[d],c[d+1]).normalize(),c[d].copy(c[d+1]).addScaledVector(kn,n.len[d]);c[0].copy(On);for(let d=1;d<=3;d++)kn.subVectors(c[d],c[d-1]).normalize(),c[d].copy(c[d-1]).addScaledVector(kn,n.len[d-1])}for(let f=0;f<3;f++)s[n.s[f]].multiplyMatrices(Hl(kn.subVectors(c[f+1],c[f]),ra,c[f],tr),n.inv[f]);let u=s[n.end];u.makeRotationFromQuaternion(t.q),Re.copy(n.wr).applyMatrix4(u),u.setPosition(c[3].x-Re.x,c[3].y-Re.y,c[3].z-Re.z),t.tip.copy(n.contact).applyMatrix4(u),n.fg&&n.fg.forEach((f,d)=>{t.curl[d]+=(t.ct[d]-t.curl[d])*Math.min(1,e*(t.crate||11));let g=t.curl[d],y=u;f.i.forEach((m,p)=>{let v=(p===0?.55:p===1?.95:.65)*g;io.makeRotationAxis(f.ax,v);let _=Xi[m];s[m].copy(y).multiply(tr.makeTranslation(_.x,_.y,_.z)).multiply(io).multiply(tr.makeTranslation(-_.x,-_.y,-_.z)),y=s[m]})})}corner(t,e,i=5,n=16){let s=this.G.world,o=s.nav,a=[],c=o.n,l=2,h=[],u=e.x,f=e.z,d=this.G.p.y;for(let y=0;y<c;y++){if(o.w[y]<3||o.y[y]-d>1.6||d-o.y[y]>1.6)continue;let m=o.x[y]-t.x,p=o.z[y]-t.z,v=Math.hypot(m,p);v<i||v>n||(m*u+p*f)/v<.7||h.push(y)}for(let y=0;y<44&&h.length;y++){let m=Math.floor(Math.random()*h.length);a.push(h[m]),h[m]=h[h.length-1],h.pop()}let g=null;for(let y of a){if(Bt.set(o.x[y],o.y[y]+l,o.z[y]),s.los(t,Bt,0))continue;let m=new Set([y]),p=[y],v=-1;for(let x=0;x<9&&v<0;x++){let M=[];for(let S of p)for(let T=0;T<4;T++){let E=o.l[S*4+T];E<0||m.has(E)||o.w[E]<2||(m.add(E),M.push(E),v<0&&s.los(t,On.set(o.x[E],o.y[E]+l,o.z[E]),0)&&(v=E))}p=M}if(v<0)continue;let _=this.edge(t,Bt.set(o.x[y],o.y[y]+l,o.z[y]).clone(),On.set(o.x[v],o.y[v]+l,o.z[v]).clone(),o.y[y]);_&&(!g||_.score>g.score)&&(g=_,g.vis=v)}return g}edge(t,e,i,n){let s=this.G.world,o=ot(t.x,n+2,t.z),a=ot(),c=0,l=1,h=0,u=C=>{a.lerpVectors(e,i,C).sub(o),a.y=0;let P=a.length();a.divideScalar(P);let L=s.first(o,a,P-.1);return L?L.distance:0};if(h=u(0),!h||u(1))return this.why=1,null;for(let C=0;C<9;C++){let P=(c+l)/2,L=u(P);L?(c=P,h=L):l=P}u(c);let f=a.clone(),d=o.clone().addScaledVector(a,h),g=ot(-f.z,0,f.x);g.dot(Bt.subVectors(i,e))<0&&g.negate();for(let C of[.7,1.5,2.3]){a.copy(d).addScaledVector(g,-C).addScaledVector(f,.1).sub(o);let P=a.length();if(a.divideScalar(P),!s.first(o,a,P+1.2))return this.why=2,null}let y=d.clone().addScaledVector(g,.45).addScaledVector(f,.9),m=s.first(y,a.copy(g).negate(),1.3),p=0;if(!m){if(p=1,y.copy(d).addScaledVector(g,.3).addScaledVector(f,1.1),s.first(y,a.copy(g).negate(),1.5))return this.why=3,null;if(y.addScaledVector(g,-1.5),m=s.first(y,a.copy(f).negate(),1.9),!m)return this.why=4,null}let v=m.face.normal.clone();if(v.y=0,v.dot(p?f:g)<0&&v.negate(),v.lengthSq()<.7)return this.why=5,null;v.normalize();let _=ot(-v.z,0,v.x);(p?_.dot(g)<0:_.dot(f)>0)&&_.negate();let x=m.point.clone().addScaledVector(v,.14),M=0;for(;M<1.9&&(Re.copy(x).addScaledVector(_,M),!!s.first(Re,a.copy(v).negate(),.42));M+=.05);if(M>=1.9)return this.why=6,null;let S=x.clone().addScaledVector(_,M-.02).addScaledVector(v,-.14),T=s.nav,E=ot(S.x,n+2.05,S.z),w=[v.clone(),v.clone().add(_).normalize(),v.clone().addScaledVector(_,-1).normalize(),_.clone(),_.clone().negate()],b=[[0,2.7,.4],[.3,2.4,1.95],[-.3,2.4,1.95],[0,1.9,-.8],[1.1,.9,1.1],[-1.1,.9,1.1],[.4,3.4,0],[.55,.1,-.7],[-.55,.1,-.7],[.5,.1,-.2],[-.5,.1,-.2]];for(let C of[-1.5,-1.9,-2.3])for(let P of[1.1,1.5,1.9]){let L=S.clone().addScaledVector(_,C).addScaledVector(v,P),z=s.node(L.x,n,L.z,1,3);if(z<0||Math.hypot(T.x[z]-L.x,T.z[z]-L.z)>.75||Math.abs(T.y[z]-n)>.3)continue;let F=ot(T.x[z],T.y[z],T.z[z]);for(let O of w){let $=(dt,Ot,ee,pe)=>pe.set(F.x+O.z*dt+O.x*ee,F.y+Ot,F.z-O.x*dt+O.z*ee),H=$(.46,2.78,.42,ot()).distanceTo(E),it=$(-.46,2.78,.42,ot()).distanceTo(E);if(Math.min(H,it)>2.45||b.some(dt=>s.los(t,$(dt[0],dt[1],dt[2],Bt),0)))continue;let ht=Math.hypot(S.x-t.x,S.z-t.z);return{ed:S,f:_,nA:v,stand:F,yaw:Math.atan2(O.x,O.z),side:H<it?0:1,y:n,open:g,view:f,turn:p,score:1-Math.abs(ht-7.5)*.1+s.roof(S.x+v.x,n+1,S.z+v.z)*.05+Math.random()*.3}}}return this.why=8,null}begin(t){this.co=t,this.put(t.stand.x,t.stand.y,t.stand.z,t.yaw),this.go("corner"),this.met++,this.look=0,this.jawTo=0,this.hA=this.L[t.side],this.hB=this.L[4];let e=Math.min(this.G.world.roof(t.ed.x+t.nA.x*.6,t.y+1,t.ed.z+t.nA.z*.6)+1,5);for(let[i,n,s]of[[this.hA,Math.min(2.05,e-1.2),0],[this.hB,Math.min(2.95,e-.45),.35]])i.mode="hold",_i.copy(t.f),_i.y=i.l.top?-.12:.16,i.gq=gs(_i,Re.copy(t.nA).negate(),rn()).multiply(i.l.q0),i.base=t.ed.clone().setY(t.y+n).addScaledVector(t.nA,.045),i.p.copy(i.base).addScaledVector(t.f,-1.1).addScaledVector(t.nA,.2),i.q.copy(i.gq),i.goal=i.p.clone(),i.rate=5,i.poleW=t.nA.clone().multiplyScalar(.8).addScaledVector(m0,i.l.top?.8:-.5),i.fold=0}cornerTick(t){let e=this.co,i=this.G,n=this.at,s=(p,v,_)=>{n>=v&&!(this.cue||(this.cue={}))[p]&&(this.cue[p]=1,_())},o=(p,v,_,x)=>{let M=cf((n-v)/_);p.goal.copy(p.base).addScaledVector(e.f,-1.1+M*(1.1+x)).addScaledVector(e.nA,(1-M)*.2)},a=(p,v)=>{for(let _=0;_<5;_++){let x=v+[0,.16,.34,.58,.86][_],M=[1,2,3,4,0][_];n>x?(p.fold&1<<_||(p.fold|=1<<_,i.snd.clip("crack",p.p,.8,.9+Math.random()*.5)),p.ct[M]=1.28):p.ct[M]=-.12}},c=this.hA,l=this.hB,h=this.met===1?.5:0;s("a",.05,()=>i.snd.clip("creak",e.ed,.9,.7)),o(c,.5,1.1,-.1),a(c,1.5),s("b",2.7,()=>{i.snd.clip("breath",e.ed,1.2,.62)});let u=2.9+h;if(o(l,u,.8,-.06),a(l,u+.7),n>u+1.8&&n<u+2.6)for(let p=1;p<5;p++){let v=Math.sin((n-u-1.8)*7.8-p*.8);c.ct[p]=v>.3?.9:1.28,v>.3&&!((this.tp||(this.tp=0))&1<<p)&&(this.tp|=1<<p,i.snd.clip("crack",c.p,.45,1.8))}let f=u+2.5,d=cf((n-f)/2.1);if(n>f){s("c",f,()=>{i.snd.clip("creak",e.ed,1.2,.5),i.snd.play("sub",.9)}),this.look=1,this.tilt=(e.f.x*Math.cos(this.yaw)-e.f.z*Math.sin(this.yaw)>=0,1*d*.5*c.l.side),Bt.copy(e.ed).addScaledVector(e.f,e.turn?-.85:-1.05).addScaledVector(e.nA,e.turn?1.4:1.1),this.x=e.stand.x+(Bt.x-e.stand.x)*d,this.z=e.stand.z+(Bt.z-e.stand.z)*d;let p=Math.atan2(e.f.x,e.f.z),v=eo(p+eo(Math.atan2(i.eye.x-Bt.x,i.eye.z-Bt.z)-p)*.22-e.yaw),_=e.yaw+v/2,x=Math.sin(_)*e.nA.x+Math.cos(_)*e.nA.z;this.yaw=e.yaw+(Math.abs(v)>1.7&&x<-.1?v-Math.sign(v)*Math.PI*2:v)*d,this.ext=d*.5}let g=f+2.4;s("d",g,()=>{this.jawTo=.3,this.tw=.4,i.snd.clip("mutter",this.head,1,.8)});let y=Math.hypot(i.eye.x-this.x,i.eye.z-this.z),m=y<3.4+(n>f?1:0)&&n>1.4;if(this.hidT=i.lookAt(e.ed)?0:(this.hidT||0)+t,i.mode==="cover"){n>g+3.4&&this.away(1e9);return}if(m||n>g+1.5){for(let p of[c,l])this.free(p);this.ext=0,this.tilt=0,m||this.met===1||i.p.hide||Math.random()<.55+this.met*.05?this.charge():(this.go("retreat"),this.jawTo=0)}}free(t){if(t.mode="walk",t.goal=null,t.gq=null,t.poleW=null,t.ct.fill(0),!t.l.top){t.from.copy(t.p),t.q0.copy(t.q),this.loc(t.l.contact.x,0,t.l.contact.z,Bt);let e=this.plant(t,Bt.x,Bt.z,t.to,t.n);this.aim(t,t.n,e,t.qt),t.t=0}}charge(){this.go("hunt"),this.jawTo=.35,this.know=0,this.last=ot(this.G.p.x,this.G.p.y,this.G.p.z),this.G.snd.clip("shriek",this.head,1.5,.55),this.G.snd.clip("growl",this.head,1.5,.6),this.G.seen(),this.wait=this.d<5?1.05:.5}go(t){this.act=t,this.at=0,this.cue=null,this.tp=0,this.pt=null,this.gaze=null,this.look=1,this.forceLow=void 0,this.nod=0}away(t){this.go("away"),this.show(0),this.cool=t,this.y=-90,this.head.set(0,-90,0)}watch(){let t=this.G.world,e=t.nav,i=this.G.p,n=this.G.eye,s=this.G.fwd;for(let o=0;o<160;o++){let a=Math.floor(Math.random()*e.n),c=e.x[a]-i.x,l=e.z[a]-i.z,h=Math.hypot(c,l);if(e.w[a]<3||h<15||h>32||Math.abs(e.y[a]-i.y)>6||(c*s.x+l*s.z)/h>.35||!t.los(n,Bt.set(e.x[a],e.y[a]+2.5,e.z[a]),0)||!t.los(n,Bt.set(e.x[a],e.y[a]+1.2,e.z[a]),0))continue;this.put(e.x[a],e.y[a],e.z[a],Math.atan2(-c,-l)),this.go("watch"),this.stare=0,this.tries=0;let u=null,f=9;for(let d of jr){let g=Math.hypot(d.x-this.x,d.z-this.z);g<f&&d.y>this.y+1&&(f=g,u=d)}return u&&this.dark.length<6&&!this.dark.some(d=>d.l===u)&&(this.dark.push({l:u,t:26,w:.1}),this.G.snd.clip("pop",u,1.2,.8)),1}return 0}hiddenNode(t,e){let i=this.G.world,n=i.nav,s=this.G.p,o=this.G.eye;for(let a=0;a<220;a++){let c=Math.floor(Math.random()*n.n);if(n.w[c]<3)continue;let l=Math.hypot(n.x[c]-s.x,n.z[c]-s.z)+Math.abs(n.y[c]-s.y)*2;if(!(l<t||l>e)&&!(i.los(o,Bt.set(n.x[c],n.y[c]+1.4,n.z[c]),0)||i.los(o,Bt.set(n.x[c],n.y[c]+2.8,n.z[c]),0)))return c}return-1}exit(t){let e=this.G.world.nav,i=[t],n=new Map([[t,-1]]);for(let s=0;s<i.length&&s<3e3;s++){let o=i[s];if(e.w[o]){let a=[];for(let c=o;c>=0;c=n.get(c))a.push(c);return a}for(let a=0;a<4;a++){let c=e.l[o*4+a];c>=0&&!n.has(c)&&(n.set(c,o),i.push(c))}}return null}walk(t,e,i,n,s){let o=this.G.world,a=o.nav;if(this.rp=(this.rp||0)-t,!this.pt||this.rp<=0||Math.hypot(e-this.gx,n-this.gz)>1.5){this.rp=.8,this.gx=e,this.gz=n;let M=o.node(this.x,this.y,this.z,1,8),S=o.node(e,i,n,1,8);this.pt=o.path(M,S,1),this.pi=0}if(!this.pt)return-1;let c=this.pt;for(;this.pi<c.length-1&&Math.hypot(a.x[c[this.pi]]-this.x,a.z[c[this.pi]]-this.z)<(this.tight>0?.3:1.1);)this.pi++;if(Math.hypot(this.x-(this.sx??1e9),this.z-(this.sz??1e9))>.35)this.sx=this.x,this.sz=this.z,this.sl=0;else if((this.sl=(this.sl||0)+t)>.7){this.tight=2.5,this.sl=0,this.pi=0;let M=1e9;for(let S=0;S<Math.min(c.length,12);S++){let T=Math.hypot(a.x[c[S]]-this.x,a.z[c[S]]-this.z);T<M&&(M=T,this.pi=S)}}this.tight=Math.max(0,(this.tight||0)-t);let l=c[c.length-1],h=Math.hypot(a.x[l]-this.x,a.z[l]-this.z);if(this.pi>=c.length-1&&h<.55)return 0;let u=this.tight>0,f=c[Math.min(c.length-1,this.pi+(u?0:1))],d=a.x[f]-this.x,g=a.z[f]-this.z,y=Math.hypot(d,g)||1,m=Math.atan2(d,g),p=eo(m-this.yaw),v=Vn(p*3.2,-2.4,2.4);this.turn+=(v-this.turn)*Math.min(1,t*6),this.yaw+=this.turn*t*(s>3?1.35:1);let _=s*Vn(1.15-Math.abs(p)*.75,.08,1)*Math.min(1,.55+.45*Math.sin(this.t*6.2)**2+(s>3?.25:0));if(u){let M=Math.min(y,s*.6*t);this.x+=d/y*M,this.z+=g/y*M}else this.x+=(d/y*.55+Math.sin(this.yaw)*.45)*_*t,this.z+=(g/y*.55+Math.cos(this.yaw)*.45)*_*t;let x=o.node(this.x,this.y,this.z,1,3);if(x>=0){let M=a.x[x]-this.x,S=a.z[x]-this.z,T=Math.hypot(M,S);T>.36&&!u&&(this.x+=M/T*(T-.36),this.z+=S/T*(T-.36)),this.y+=(a.y[x]-this.y)*Math.min(1,t*5)}return Math.max(h,(c.length-this.pi)*.5)}sees(){let t=this.G,e=t.p;if(e.hide||e.under)return 0;let i=this.head,n=i.distanceTo(t.eye);if(n>30||(Bt.subVectors(t.eye,i).normalize(),Bt.dot(this.hd)<(this.act==="hunt"?-.2:.25)&&n>3))return 0;let s=(t.lit*.8+(t.torch?.55:0)+(e.sp>3.4?.3:0)+.18)*(e.duck>.5?.55:1);return n>5+s*24?0:t.world.los(i,t.eye)||t.world.los(i,Bt.set(e.x,e.y+.5,e.z))?1:0}hear(t,e,i,n){if(this.act==="away"){this.cool-=n*.025;return}if(!["roam","search","retreat"].includes(this.act))return;Math.hypot(t-this.x,i-this.z)+Math.abs(e-this.y)*2<n&&(this.go("search"),this.last=ot(t,e,i),this.spots=2,Math.random()<.5&&this.G.snd.clip("growl",this.head,.8,.8))}think(t){let e=this.G,i=e.p,n=e.world,s=n.nav;this.at+=t,this.d=this.on?Math.hypot(this.x-i.x,this.z-i.z)+Math.abs(this.y-i.y)*1.5:99,this.act!=="corner"&&this.act!=="away"&&(this.turn*=Math.exp(-t*2));let o=1+e.done*.04;if(this.act==="away"){if(this.cool-=t,this.cool>0||i.hide||e.mode!=="play")return;if(this.cool=.45,this.tries=(this.tries||0)+1,this.met&&Math.random()<(this.tries>16?.5:.06)&&!i.hide){let l=this.hiddenNode(14,30);if(l>=0){this.put(s.x[l],s.y[l],s.z[l],Math.random()*6),this.go("roam"),this.spots=5,this.tries=0;return}}if(this.met&&Math.random()<.22&&this.watch()||!this.met&&Math.abs(i.x)<3&&i.z>-11.5&&i.z<9)return;let c=this.corner(e.eye,e.fwd,this.met?5:6,this.met?20:19);c&&(this.tries=0,this.begin(c));return}if(this.act==="corner")return this.cornerTick(t);if(this.act==="blind"){let c=this.head,l=Math.cos(this.yaw),h=-Math.sin(this.yaw);this.nod=.9,this.look=.2,this.tilt=Math.sin(this.at*9)*.5;for(let u of[this.L[0],this.L[1]])u.mode="hold",u.goal=ot(c.x+l*u.l.side*.2+Math.sin(this.yaw)*.1,c.y-.1,c.z+h*u.l.side*.2+Math.cos(this.yaw)*.1),u.rate=14,u.gq=gs(_i.set(-l*u.l.side*.2,1,-h*u.l.side*.2),Re.set(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),u.gq||rn()).multiply(u.l.q0),u.ct.fill(.8);this.at>this.bl&&(this.free(this.L[0]),this.free(this.L[1]),this.tilt=0,this.jawTo=0,this.kind0==="corner"||Math.random()<.6?this.go("retreat"):(this.go("hunt"),this.last=ot(i.x,i.y,i.z),this.know=0,this.wait=.2,this.jawTo=.35));return}if(this.act==="watch"){let c=e.lookAt(this.head)&&n.los(e.eye,this.head,0);this.gaze=e.eye,this.look=1,this.tilt+=(Math.sin(this.at*.7)*.8-this.tilt)*Math.min(1,t),this.stare=c?(this.stare||0)+t:Math.max(0,(this.stare||0)-t*.3),c&&this.stare>.35&&!(this.cue||(this.cue={})).s&&(this.cue.s=1,e.snd.clip("breath",this.head,1.6,.5),e.snd.play("sub",.7)),this.d<11||this.stare>2.6||i.sp>4.4&&this.stare>.8?(this.tilt=0,this.stare=0,this.d<11||Math.random()<.5?this.charge():(this.go("retreat"),e.snd.clip("creak",this.head,1.2,.5))):this.at>24&&(this.tilt=0,this.away(8));return}let a=this.sees();if(this.act==="hunt"){if(this.wait>0){this.wait-=t;return}a||i.hide&&this.know>0?(this.lost=0,this.last.set(i.x,i.y,i.z)):(this.lost=(this.lost||0)+t,this.lost<1.6&&!i.hide&&this.last.set(i.x,i.y,i.z)),this.know=a?1.6:Math.max(0,(this.know||0)-(i.hide?0:t)),i.hide&&this.lost>0&&this.know<=0&&(this.lost+=t);let c=n.node(i.x,i.y,i.z,0,4);if(c>=0&&!s.w[c]&&!i.hide&&this.lost<3){let u=this.exit(c);if(u){let f=u[0],d=this.walk(t,s.x[f],s.y[f],s.z[f],4.1*o);if(Math.hypot(s.x[f]-this.x,s.z[f]-this.z)<1.4&&Math.abs(s.y[f]-this.y)<1.5){this.go("reach"),this.ex=u;return}return this.catchable()?this.grab():void 0}}let h=this.walk(t,this.last.x,this.last.y,this.last.z,(this.met===1?3.7:4.25)*o);if(Math.random()<t*.22&&e.snd.clip(Math.random()<.5?"growl":"shriek",this.head,.9,.6),this.catchable())return this.grab();if(i.hide&&this.know>0&&this.d<2.6)return this.grab();(this.lost>4.5||h===-1||h===0&&!a)&&(this.go("search"),this.spots=3,this.jawTo=0),this.at>50&&!a&&this.go("retreat")}else if(this.act==="reach")this.arm(t,a);else if(this.act==="search"){if(a)return this.charge();let c=this.walk(t,this.last.x,this.last.y,this.last.z,2.6*o);if((c===0||c===-1||this.at>14)&&(this.idle=(this.idle||0)+t,this.gaze=this.gz1||(this.gz1=ot()),this.gz1.set(this.x+Math.sin(this.yaw+Math.sin(this.t*.9)*1.4)*5,this.y+1.2+Math.sin(this.t*.7),this.z+Math.cos(this.yaw+Math.sin(this.t*.9)*1.4)*5),i.hide&&this.d<3&&(this.gaze=e.eye,this.nod=.3,this.sn||(this.sn=1,e.snd.clip("breath",this.head,1.5,.7),e.snd.clip("gurgle",this.head,1,.7))),this.idle>(i.hide&&this.d<3?5:2.6))){if(this.idle=0,this.gaze=null,this.nod=0,this.at=0,this.sn=0,--this.spots<=0)return this.go("retreat");let l=i.hide&&Math.random()<.55&&this.d<16?n.node(i.x,i.y,i.z,1,6):-1;for(let h=0;h<60;h++){let u=l>=0?l:Math.floor(Math.random()*s.n);if(s.w[u]>1&&Math.hypot(s.x[u]-this.x,s.z[u]-this.z)<13&&Math.abs(s.y[u]-this.y)<2){this.last.set(s.x[u],s.y[u],s.z[u]);break}}}}else if(this.act==="roam"){if(a)return this.stare=(this.stare||0)+t,this.gaze=null,this.look=1,this.stare>.7?(this.stare=0,this.charge()):void 0;if(this.stare=0,!this.dest||this.leg<=0){if(this.leg=16,this.spots--,this.spots<0)return this.go("retreat");let l=-1;for(let h=0;h<300;h++){let u=Math.floor(Math.random()*s.n),f=Math.hypot(s.x[u]-i.x,s.z[u]-i.z)+Math.abs(s.y[u]-i.y)*2;if(s.w[u]>2&&f>3&&f<17){l=u;break}}if(l<0)return this.go("retreat");this.dest=ot(s.x[l],s.y[l],s.z[l])}this.leg-=t,this.gaze=this.gz1||(this.gz1=ot()),this.gz1.set(this.x+Math.sin(this.yaw+Math.sin(this.t*.5)*.9)*6,this.y+1.4,this.z+Math.cos(this.yaw+Math.sin(this.t*.5)*.9)*6);let c=this.walk(t,this.dest.x,this.dest.y,this.dest.z,1.9);c===-1?this.dest=null:c===0&&(this.leg=Math.min(this.leg,1.8)),Math.random()<t*.12&&e.snd.clip(["breath","mutter","gurgle","creak"][Math.floor(Math.random()*4)],this.head,.9,.75)}else if(this.act==="retreat"){if(a&&this.at>3&&this.d<7)return this.charge();if(!this.dest||this.at<.05){let h=this.hiddenNode(12,40);this.dest=h>=0?ot(s.x[h],s.y[h],s.z[h]):ot(this.x,this.y,this.z)}this.gaze=null,this.look=.4;let c=this.walk(t,this.dest.x,this.dest.y,this.dest.z,3);!(n.los(e.eye,Bt.set(this.x,this.y+1.5,this.z),0)||n.los(e.eye,Bt.set(this.x,this.y+2.9,this.z),0))&&this.at>1.5&&this.d>6||this.at>25?(this.dest=null,this.away(e.power?6:Math.max(9,30-e.done*6+Math.random()*14))):(c===0||c===-1)&&(this.dest=null)}else this.act==="grab"&&this.grabTick(t)}catchable(){let t=this.G,e=t.p;return!e.hide&&Math.abs(e.y-this.y)<2.3&&Math.hypot(this.x+Math.sin(this.yaw)*.7-e.x,this.z+Math.cos(this.yaw)*.7-e.z)<(e.under?1.1:1.75)&&t.world.los(Bt.set(this.x,this.y+1.6,this.z),t.eye)}arm(t,e){let i=this.G,n=i.p,s=i.world,o=s.nav,a=this.ex,c=this.at,l=(p,v)=>ot(o.x[a[Math.min(a.length-1,p)]],o.y[a[Math.min(a.length-1,p)]]+v,o.z[a[Math.min(a.length-1,p)]]);c<t*1.5&&(this.o0=ot(this.x,this.y,this.z),this.dir=l(3,0).sub(l(0,0)).setY(0).normalize(),this.goalY=Math.atan2(this.dir.x,this.dir.z),this.hits=0,this.swp=0,this.h1=this.L[Math.random()<.5?0:1],this.jawTo=.3);let h=l(0,0),u=s.doors.find(p=>p.hp>0&&p.t<.5&&Math.hypot(Bn(p).x-h.x,Bn(p).z-h.z)<2.6),f=u?1:.45,d=Math.min(1,t*3);this.x+=(h.x-this.dir.x*f-this.x)*d,this.z+=(h.z-this.dir.z*f-this.z)*d,this.yaw+=eo(this.goalY-this.yaw)*d,this.forceLow=u?.5:1.12;let g=this.h1;if(u){g.mode="hold";let p=c%1.5/1.5,v=Bn(u);if(g.goal=ot(v.x,1.45+Math.random()*.02,v.z).addScaledVector(this.dir,p<.55?-1.1:-.08),g.rate=p<.55?6:26,g.gq=gs(ot(0,1,.01),this.dir,rn()).multiply(g.l.q0),p>.62&&!this.bang){this.bang=1;let _=s.props.some(x=>!x.fix&&x.kd!=="chair"&&Math.hypot(x.x-v.x,x.z-v.z)<1.3);u.hp-=_?.34:1,u.jolt=1,i.snd.at("bash",v,1.6),i.shake(.5),u.hp<=0&&(u.m.visible=!1,i.snd.clip("breach",v,1.5),i.tip("\u0414\u0432\u0435\u0440\u044C \u0441\u043B\u043E\u043C\u0430\u043D\u0430"),i.shake(1))}p<.3&&(this.bang=0)}else{g.mode!=="hold"&&(g.mode="hold",g.fresh=0),this.swp+=t;let p=Math.min(1,this.swp/1.1);Bt.set(n.x,n.y+.8,n.z);let v=ot().copy(g.l.H0).applyMatrix4(this.W[g.l.up]),_=l(2,1.1),x=Bt.clone().sub(_),M=Math.min(x.length(),2.1+Math.sin(this.swp*1.9)*.5);x.normalize();let S=_.clone().addScaledVector(x,M*p);S.addScaledVector(ot(-this.dir.z,0,this.dir.x),Math.sin(this.swp*2.6)*.55).setY(S.y+Math.sin(this.swp*3.3)*.3),g.goal=S,g.rate=5,g.gq=gs(x,ot(0,-1,.01),rn()).multiply(g.l.q0);for(let T=0;T<5;T++)g.ct[T]=.45+.45*Math.sin(this.swp*6+T);if(Math.random()<t*1.6&&i.snd.clip("creak",g.tip,.9,.8+Math.random()*.4),!n.hide&&g.tip.distanceTo(Bt)<.85)return this.pull=g,this.grab(1)}let y=s.node(n.x,n.y,n.z,0,4),m=y>=0&&o.w[y];if(c>(u?14:9)||m||n.hide&&c>5){if(this.free(g),this.forceLow=void 0,this.jawTo=0,m&&e)return this.charge();this.last=ot(n.x,n.y,n.z),this.go(m?"search":"retreat"),this.spots=1}}blind(t){if(this.act!=="blind"){this.kind0=this.act;for(let e of this.L)e.mode==="hold"&&this.free(e);this.ext=0,this.lean=0,this.forceLow=void 0,this.go("blind"),this.bl=t?3.6:2.7,this.jawTo=.5,this.G.snd.clip("shriek",this.head,1.6,.8),this.G.snd.clip("growl",this.head,1.2,.9),this.G.shake(.5)}}grab(t){let e=this.G;this.go("grab"),this.pulled=t,e.mode="dying",e.p.hide=null,this.jawTo=.55,e.snd.clip("shriek",this.head,1.6,.7),e.snd.play("scream",1),e.shake(1.4)}grabTick(t){let e=this.G,i=e.p,n=this.at,s=e.eye;this.look=1,this.ext=Math.min(.8,n*2);let o=Math.atan2(i.x-this.x,i.z-this.z);this.yaw+=eo(o-this.yaw)*Math.min(1,t*8);let a=Math.hypot(i.x-this.x,i.z-this.z),c=2.25;a>c&&!this.pulled&&(this.x+=Math.sin(o)*Math.min(a-c,t*6),this.z+=Math.cos(o)*Math.min(a-c,t*6)),this.forceLow=.2;for(let l of[this.L[0],this.L[1]])l.mode="hold",l.goal=ot(s.x+Math.cos(o)*l.l.side*.38,s.y-.25+n*.1,s.z-Math.sin(o)*l.l.side*.38),l.rate=16,_i.set(Math.sin(o),.3,Math.cos(o)),l.gq=gs(_i,ot(-Math.cos(o)*l.l.side,0,Math.sin(o)*l.l.side),rn()).multiply(l.l.q0),l.ct.fill(n>.3?.9:.1);n>.8&&!(this.cue||(this.cue={})).c&&(this.cue.c=1,e.snd.clip("crack",s,1.5,.6),e.shake(1)),n>1.5&&e.dead()}lamp(t){return ps(this.G.zs,t.x,t.y-1,t.z)}lights(t){let e=this.R.g,i=this.dark,n=this.G;for(let s of i)s.t-=t,s.w=s.t>0?Math.min(1,s.w+t*14):s.w-t*1.5,s.t<0&&Math.random()<t*9&&(s.w*=.5);if(this.dark=i.filter(s=>s.w>0),this.on&&["hunt","roam","reach"].includes(this.act))for(let s of jr)Math.hypot(s.x-this.x,s.z-this.z)<4.6&&s.y-this.y>.5&&s.y-this.y<9&&!this.dark.some(o=>o.l===s)&&this.dark.length<6&&Math.random()<t*5&&this.lamp(s)>.4&&(this.dark.push({l:s,t:9+Math.random()*7,w:.1}),n.snd.clip("pop",s,.9,.8+Math.random()*.4));for(let s=0;s<6;s++){let o=this.dark[s];o?e.uDark.value[s].set(o.l.x,o.l.y-1.5,o.l.z,(o.l.zone===1||o.l.zone===4?13:8.5)*o.w):e.uDark.value[s].w=0}if(this.on){if(this.lt=(this.lt||0)-t,this.lt<=0){this.lt=.3;let s=null,o=13;for(let a of jr){if(this.dark.some(l=>l.l===a)||this.lamp(a)<.4)continue;let c=Math.hypot(a.x-this.x,a.z-this.z)+Math.abs(a.y-this.y-4)*.4;a.y>this.y+1.8&&a.y<this.y+11&&c<o&&Math.hypot(a.x-this.x,a.z-this.z)>.8&&(o=c,s=a)}this.want=s}if(this.kw=this.kw||0,this.want!==this.kl?(this.kw=Math.max(0,this.kw-t*4),this.kw===0&&(this.kl=this.want)):this.kw=Math.min(this.kl?.92:0,this.kw+t*4),e.uKW.value=this.kl?this.kw:0,this.kl){let s=this.R.kcam;s.position.set(this.kl.x,this.kl.y-.1,this.kl.z),s.lookAt(this.x+.01,this.y+1.5,this.z)}}}update(t){if(this.think(t),this.lights(t),!this.on)return;this.pose(t);let e=this.mesh;this.G.world.light(e,t,0,this.x,this.y+.5,this.z),e.matrix.identity(),e.matrixWorld.identity(),this.mat.uniforms.uWet.value=.55;let i=this.G.world;for(let n of i.props)if(!n.fix&&Math.abs(n.y-this.y)<1.5){let s=n.x-this.x,o=n.z-this.z,a=Math.hypot(s,o);if(a<1.35&&this.sp>.5){let c=(this.sp+1.5)/a;n.vx=s*c,n.vz=o*c,n.va=(Math.random()-.5)*5,(!n.kt||this.t-n.kt>1)&&(n.kt=this.t,this.G.snd.at("bash",n,.7))}}}};var Xl=(r=0,t=0,e=0)=>new D(r,t,e),Mi=Xl(),ys=Xl(),Wl=Xl(),ha=[["\u041D\u0430 \u0441\u0442\u0435\u043D\u0435 \u0443 \u0434\u0432\u0435\u0440\u0438","\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0442\u044B \u0443\u0432\u0438\u0434\u0438\u0448\u044C \u0440\u0443\u043A\u0443. \u0415\u0441\u043B\u0438 \u0443\u0432\u0438\u0434\u0435\u043B \u0440\u0443\u043A\u0443, \u0443 \u0442\u0435\u0431\u044F \u0435\u0449\u0451 \u0435\u0441\u0442\u044C \u0432\u0440\u0435\u043C\u044F. \u0415\u0441\u043B\u0438 \u0443\u0432\u0438\u0434\u0435\u043B \u043B\u0438\u0446\u043E, \u0431\u0435\u0433\u0438.",[1.72,1.5,2.06,0]],["\u041F\u043E\u0447\u0435\u0440\u043A \u044D\u043B\u0435\u043A\u0442\u0440\u0438\u043A\u0430","\u0412 \u0434\u0432\u0443\u0445 \u0449\u0438\u0442\u043A\u0430\u0445 \u043F\u0443\u0441\u0442\u043E. \u041F\u0440\u0435\u0434\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u0435\u043B\u0438 \u044F \u0441\u043F\u0440\u044F\u0442\u0430\u043B: \u043E\u0434\u0438\u043D \u043B\u0435\u0436\u0438\u0442 \u0432 \u0431\u043E\u043B\u044C\u0448\u043E\u043C \u0437\u0430\u043B\u0435, \u0432\u0442\u043E\u0440\u043E\u0439 \u0432 \u043A\u043E\u043C\u043D\u0430\u0442\u0430\u0445 \u0443 \u0448\u0430\u0445\u043C\u0430\u0442\u043D\u043E\u0433\u043E \u043A\u043E\u0440\u0438\u0434\u043E\u0440\u0430. \u0412 \u0441\u0442\u043E\u043B\u044B \u0438 \u0448\u043A\u0430\u0444\u044B \u043E\u043D\u043E \u043D\u0435 \u0437\u0430\u0433\u043B\u044F\u0434\u044B\u0432\u0430\u0435\u0442.",[2.6,1.5,-10.07,Math.PI]],["\u041B\u0438\u0441\u0442 \u043F\u043E\u0434 \u0442\u0440\u0443\u0431\u043E\u0439","\u0412\u0441\u043F\u044B\u0448\u043A\u0430 \u0435\u0433\u043E \u0441\u043B\u0435\u043F\u0438\u0442. \u041F\u043B\u0451\u043D\u043A\u0438 \u043C\u0430\u043B\u043E, \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u0441\u043D\u0438\u043C\u0430\u044E \u0442\u043E\u043B\u044C\u043A\u043E \u0442\u043E, \u0447\u0435\u0433\u043E \u0431\u044B\u0442\u044C \u043D\u0435 \u043C\u043E\u0436\u0435\u0442. \u0422\u0430\u043A\u0438\u0445 \u043C\u0435\u0441\u0442 \u043D\u0430 \u044D\u0442\u0430\u0436\u0435 \u0432\u043E\u0441\u0435\u043C\u044C, \u0438 \u0437\u0430 \u043A\u0430\u0436\u0434\u043E\u0435 \u043D\u0430\u0445\u043E\u0434\u0438\u0442\u0441\u044F \u0435\u0449\u0451 \u043A\u0430\u0434\u0440.",[50.92,1.55,-30,-Math.PI/2]],["\u041D\u0430\u043A\u043B\u0430\u0434\u043D\u0430\u044F","\u041C\u0430\u043D\u0435\u043A\u0435\u043D\u044B \u0443\u0447\u0435\u0431\u043D\u044B\u0435, \u043F\u0440\u0438\u043D\u044F\u0442\u043E \u0432\u043E\u0441\u0435\u043C\u043D\u0430\u0434\u0446\u0430\u0442\u044C. \u041D\u0430 \u043F\u043E\u043B\u0443 \u0438\u0445 \u0431\u043E\u043B\u044C\u0448\u0435. \u041B\u0438\u0448\u043D\u0438\u0435 \u0442\u043E\u0436\u0435 \u0441\u0442\u043E\u044F\u0442 \u0441\u043C\u0438\u0440\u043D\u043E, \u043F\u043E\u043A\u0430 \u043D\u0430 \u043D\u0438\u0445 \u0441\u043C\u043E\u0442\u0440\u0438\u0448\u044C. \u041A\u043B\u0430\u0434\u043E\u0432\u0449\u0438\u043A \u043C\u043E\u0440\u0433\u043D\u0443\u043B. \u0412\u0441\u043F\u044B\u0448\u043A\u0430 \u0432\u0430\u043B\u0438\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u043B\u0438\u0448\u043D\u0438\u0445.",[39.2,1.5,16,Math.PI/2]],["\u041F\u0430\u043C\u044F\u0442\u043A\u0430 \u043F\u043B\u043E\u0432\u0446\u0430","\u041F\u043E\u0434 \u0432\u043E\u0434\u0443 \u043E\u043D\u043E \u043D\u0435 \u0441\u043C\u043E\u0442\u0440\u0438\u0442. \u0412\u044B\u0434\u044B\u0445\u0430\u0439, \u043A\u043E\u0433\u0434\u0430 \u0442\u043E\u043F\u043E\u0442 \u0443\u0439\u0434\u0451\u0442 \u043A \u0430\u0440\u043A\u0430\u043C.",[7.08,1.5,12.2,Math.PI/2]],["\u0418\u0437 \u044F\u0449\u0438\u043A\u0430 \u0441\u0442\u043E\u043B\u0430","\u0414\u0432\u0435\u0440\u044C \u0432 \u043C\u0430\u043B\u0435\u043D\u044C\u043A\u0443\u044E \u043A\u043E\u043C\u043D\u0430\u0442\u0443 \u0434\u0435\u0440\u0436\u0438\u0442 \u0442\u0440\u0438 \u0443\u0434\u0430\u0440\u0430. \u0415\u0441\u043B\u0438 \u043F\u0440\u0438\u0434\u0432\u0438\u043D\u0443\u0442\u044C \u043A \u043D\u0435\u0439 \u0441\u0442\u043E\u043B, \u043E\u043D\u0430 \u0434\u0435\u0440\u0436\u0438\u0442 \u0434\u0435\u0432\u044F\u0442\u044C. \u042F \u0441\u0447\u0438\u0442\u0430\u043B \u0441 \u0442\u043E\u0439 \u0441\u0442\u043E\u0440\u043E\u043D\u044B."],["\u0421\u0430\u043B\u0444\u0435\u0442\u043A\u0430 \u0441 \u043D\u043E\u043C\u0435\u0440\u043E\u043C","\u0415\u0441\u043B\u0438 \u0442\u0435\u043B\u0435\u0444\u043E\u043D \u0437\u0432\u043E\u043D\u0438\u0442, \u0431\u0435\u0440\u0438 \u0442\u0440\u0443\u0431\u043A\u0443. \u041F\u043E\u043A\u0430 \u0442\u0430\u043C \u0433\u043E\u0432\u043E\u0440\u044F\u0442, \u043E\u043D\u043E \u0441\u0442\u043E\u0438\u0442 \u0438 \u0441\u043B\u0443\u0448\u0430\u0435\u0442."],["\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0439 \u043A\u0430\u0434\u0440","\u041A\u043E\u0433\u0434\u0430 \u043E\u043D\u043E \u0443\u0436\u0435 \u0434\u0435\u0440\u0436\u0438\u0442 \u0442\u0435\u0431\u044F, \u0432\u0441\u043F\u044B\u0448\u043A\u0430 \u0442\u043E\u0436\u0435 \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442. \u041F\u0440\u043E\u0432\u0435\u0440\u0435\u043D\u043E \u043E\u0434\u0438\u043D \u0440\u0430\u0437."],["\u041F\u0440\u043E \u043A\u043E\u043B\u043E\u043D\u043D\u044B","\u041A\u043E\u043B\u043E\u043D\u043D \u0432 \u0437\u0430\u043B\u0435 \u0431\u043E\u043B\u044C\u0448\u0435, \u0447\u0435\u043C \u043D\u0430 \u0447\u0435\u0440\u0442\u0435\u0436\u0435. \u041B\u0438\u0448\u043D\u044F\u044F \u0434\u044B\u0448\u0438\u0442. \u0415\u0441\u043B\u0438 \u0441\u0432\u0435\u0440\u0445\u0443 \u043A\u0430\u043F\u0430\u0435\u0442 \u0438 \u0442\u0440\u0435\u0449\u0430\u0442 \u043E\u0431\u043E\u0438, \u043E\u0442\u0445\u043E\u0434\u0438 \u0441\u0440\u0430\u0437\u0443: \u0448\u0435\u044F \u0443 \u043D\u0435\u0451 \u0434\u043B\u0438\u043D\u043D\u0430\u044F, \u043D\u043E \u0441\u0435\u043C\u0438 \u0448\u0430\u0433\u043E\u0432 \u0445\u0432\u0430\u0442\u0430\u0435\u0442.",[-2.6,1.5,-10.07,Math.PI]],["\u0412\u0435\u0440\u0451\u0432\u043A\u0430 \u0434\u043B\u044F \u0431\u0435\u043B\u044C\u044F","\u0422\u0430, \u0447\u0442\u043E \u0432\u0438\u0441\u0438\u0442 \u0432 \u043A\u043E\u043B\u043E\u0434\u0446\u0435, \u0441\u043B\u0435\u043F\u0430\u044F. \u041E\u043D\u0430 \u0441\u043B\u044B\u0448\u0438\u0442 \u0448\u0430\u0433\u0438 \u0438 \u0447\u0443\u0432\u0441\u0442\u0432\u0443\u0435\u0442 \u0442\u0451\u043F\u043B\u044B\u0439 \u043B\u0443\u0447. \u0421\u043F\u0443\u0441\u0442\u0438\u043B\u0430\u0441\u044C \u043A \u0442\u0435\u0431\u0435, \u0437\u043D\u0430\u0447\u0438\u0442, \u0441\u0442\u043E\u0439. \u041E\u043D\u0430 \u043F\u043E\u0434\u044B\u0448\u0438\u0442 \u0438 \u043F\u043E\u0434\u043D\u0438\u043C\u0435\u0442\u0441\u044F.",[46.2,1.5,.07,0]],["\u0420\u0435\u043C\u043E\u043D\u0442 \u043E\u0442\u043C\u0435\u043D\u0451\u043D","\u0428\u0442\u0443\u043A\u0430\u0442\u0443\u0440\u043A\u0430 \u0432 \u043A\u043E\u0440\u0438\u0434\u043E\u0440\u0435 \u0441\u043E \u0441\u0432\u043E\u0434\u0430\u043C\u0438 \u043F\u043E\u043B\u0437\u0451\u0442. \u041D\u0435 \u0442\u0440\u0435\u0449\u0438\u0442, \u0430 \u043F\u043E\u043B\u0437\u0451\u0442. \u041F\u043E\u0441\u0432\u0435\u0442\u0438 \u0438 \u043D\u0435 \u043E\u0442\u0432\u043E\u0434\u0438 \u043B\u0443\u0447, \u043F\u043E\u043A\u0430 \u043D\u0435 \u0443\u0439\u0434\u0451\u0442. \u0413\u0440\u0438\u0448\u0430 \u043E\u0442\u0432\u0451\u043B.",[46.93,1.5,-22,Math.PI/2]]],uf=[["\u0421\u0442\u0443\u043B\u044C\u044F \u043D\u0430 \u043F\u043E\u0442\u043E\u043B\u043A\u0435",0,9,-25.5],["\u0421\u0442\u043E\u043B\u044B \u0434\u0435\u0440\u0436\u0430\u0442 \u0431\u0430\u043B\u043A\u043E\u043D",16,2.4,-40.4],["\u0414\u0432\u0435\u0440\u044C \u0431\u0435\u0437 \u0441\u0442\u0435\u043D\u044B",49,-6,10],["\u0421\u043E\u0432\u0435\u0442 \u0441\u0442\u0443\u043B\u044C\u0435\u0432",-11,5,-40.6],["\u0428\u043A\u0430\u0444\u0447\u0438\u043A \u043D\u0430 \u0434\u043D\u0435",24,-2,16],["\u0428\u043A\u0430\u0444, \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u0432\u0438\u0441\u0438\u0442",49,6.4,10],["\u0422\u043E\u0442, \u043A\u0442\u043E \u0441\u0442\u043E\u0438\u0442 \u0432 \u0443\u0433\u043B\u0443",-6.7,1.1,3.2],["\u0420\u0443\u043A\u0430 \u0438\u0437-\u0437\u0430 \u0443\u0433\u043B\u0430",0,0,0]],n_=[["\u0410\u043B\u043B\u043E. \u041D\u0435 \u0432\u0435\u0448\u0430\u0439 \u0442\u0440\u0443\u0431\u043A\u0443.","\u041E\u043D\u043E \u0441\u0435\u0439\u0447\u0430\u0441 \u0441\u0442\u043E\u0438\u0442 \u0438 \u0441\u043B\u0443\u0448\u0430\u0435\u0442 \u043D\u0430\u0441 \u043E\u0431\u043E\u0438\u0445.","\u0423\u0445\u043E\u0434\u0438, \u043F\u043E\u043A\u0430 \u044F \u0433\u043E\u0432\u043E\u0440\u044E."],["\u0422\u044B \u0443\u0436\u0435 \u0431\u044B\u043B \u0437\u0434\u0435\u0441\u044C.","\u0422\u044B \u043A\u0430\u0436\u0434\u044B\u0439 \u0440\u0430\u0437 \u0431\u0435\u0440\u0451\u0448\u044C \u044D\u0442\u0443 \u0442\u0440\u0443\u0431\u043A\u0443.","\u0418\u0434\u0438 \u043A \u0449\u0438\u0442\u043A\u0443, \u044F \u043F\u043E\u0434\u0435\u0440\u0436\u0443 \u0435\u0433\u043E."],["\u042D\u0442\u043E \u0443\u043F\u0440\u0430\u0432\u0434\u043E\u043C. \u041A\u0442\u043E \u0440\u0430\u0437\u0440\u0435\u0448\u0438\u043B \u0441\u0432\u0435\u0442?","\u041D\u0435 \u043E\u0442\u0432\u0435\u0447\u0430\u0439. \u0414\u044B\u0448\u0438.","\u0423 \u0442\u0435\u0431\u044F \u043F\u043E\u043B\u043C\u0438\u043D\u0443\u0442\u044B."],["\u041C\u0430\u043C\u0430 \u043F\u0440\u043E\u0441\u0438\u043B\u0430 \u043F\u0435\u0440\u0435\u0434\u0430\u0442\u044C, \u0447\u0442\u043E \u0443\u0436\u0438\u043D \u043E\u0441\u0442\u044B\u043B.","\u041E\u043D\u0430 \u0433\u043E\u0432\u043E\u0440\u0438\u0442 \u044D\u0442\u043E \u0438\u0437 \u0441\u043E\u0441\u0435\u0434\u043D\u0435\u0439 \u043A\u043E\u043C\u043D\u0430\u0442\u044B.","\u041D\u0435 \u0445\u043E\u0434\u0438 \u0432 \u0441\u043E\u0441\u0435\u0434\u043D\u044E\u044E \u043A\u043E\u043C\u043D\u0430\u0442\u0443."]],s_=[[1.9,0,3.1],[-13.2,0,-21],[27.4,0,-28.7],[50.2,0,-14],[41.2,0,3],[45,-7,16.6],[31.6,0,21],[20.6,0,26.4],[-13.6,0,11],[-20,0,-11]],hf=[[-2.3,0,3],[-21.5,0,-3],[-23.5,0,4],[-20,0,10],[-22,0,15],[-9.5,0,-1],[-10.5,0,6.5],[-16,0,-6],[-14,0,9],[-6,0,15],[1,0,17.3],[8,0,20.5],[30.9,0,12.5],[14.5,0,24.4],[22,0,7.3],[20.3,0,27.5],[-15,0,-21.5],[6,0,-22],[-5,0,-12.5],[15,0,-13],[9.5,0,-30.5],[-14,0,-33],[4,0,-42],[3,4.5,-41],[-20,4.5,-35],[14,4.5,-42],[36,0,-31.4],[48,0,-16],[50.2,0,-6],[40.4,0,4],[57.5,0,3],[44,0,19.3],[44,-7,6],[54.5,-7,15.5]],ql=class{constructor(t){this.G=t,this.L=[],this.pl=Xl(),this.fl=0}add(t,e,i,n,s,o={}){let a=this.G.world,c=a.mesh(t,e,i,n,s);return o.rx&&c.rotation.set(o.rx,s,o.rz||0,"YXZ"),this.L.push(c),a.extra.push(c),o.box&&a.props.push({kd:t,x:e,y:i,z:n,a:s,w:o.box[0],d:o.box[1],h:o.box[2],vx:0,vz:0,va:0,fix:1,deco:1,m:c,sh:null}),c}reset(t){let e=this.G,i=e.world;for(let d of this.L)i.R.scene.remove(d),d.material.dispose();this.L=[],i.extra=[],this.film=t?.film??3,this.fuse=t?.fuse||0,this.notes=t?.notes||[],this.odd=t?.odd||{},this.seed=t?.seed??Math.floor(Math.random()*1e6),this.got=t?.got||[];let n=this.seed,s=()=>(n=(n*16807+11)%2147483647)/2147483647;s(),s();let o=i.props.filter(d=>d.kd==="desk"||d.kd==="cabinet");o.forEach((d,g)=>{d.id=g,d.loot=null,d.done=this.got.includes(g)?1:0});let a=d=>{let g=d.filter(y=>!y.loot);return g[Math.floor(s()*g.length)]},c=o.filter(d=>d.x>-19&&d.x<23&&d.z<-10&&d.y<1),l=o.filter(d=>d.x<-6&&d.z>-7&&d.z<17);a(c).loot="fuse",a(l).loot="fuse";for(let d of[5,6,7])a(o).loot="n"+d;for(let d=0;d<6;d++)a(o).loot="film";for(let d=0;d<9;d++)a(o).loot="batt";this.free=s_.map(([d,g,y],m)=>({i:m,x:d,y:g,z:y})).filter(d=>!(t?.free||[]).includes(d.i)),this.freeGot=t?.free||[],i.pan.forEach((d,g)=>{d.need=g>0,d.fused=g===0||d.done||(t?.fused||[])[g]?1:0}),this.paper=[],ha.forEach((d,g)=>{if(!d[2]||this.notes.includes(g))return;let[y,m,p,v]=d[2],_=this.add("note",y,m,p,v);_.material.uniforms.uGlow.value=.5,this.paper.push({i:g,x:y,y:m,z:p,a:v,m:_,w:.16,d:.1,h:.34})});for(let d of this.free)d.m=this.add("batt",d.x,d.y+.025,d.z,d.i*1.7,{rx:0,rz:0}),d.m.rotation.set(0,d.i*1.7,Math.PI/2,"YXZ"),d.m.material.uniforms.uGlow.value=3;for(let d=0;d<6;d++)this.add("chair",-2.5+d%3*2.3+d*.2,9.98,-24-Math.floor(d/3)*2.4,d*1.3,{rx:Math.PI});for(let d=0;d<5;d++)this.add("desk",16+Math.sin(d*2.3)*.06,d*.785,-40.4+Math.cos(d*1.7)*.05,.2+d*.11,{box:[.76,.39,.78]});this.add("door",48.5,-7,10,.3,{box:null}),i.props.push({kd:"door",x:48.99,y:-7,z:9.85,a:.3,w:.52,d:.05,h:2.1,vx:0,vz:0,va:0,fix:1,deco:1,m:this.L[this.L.length-1],sh:null});for(let d=0;d<7;d++){let g=d/7*6.283;this.add("chair",-11+Math.sin(g)*1.5,4.5,-40.6+Math.cos(g)*1.5,g,{box:[.24,.24,.98]})}this.add("locker",24,-2.1,16.8,.5,{rx:-Math.PI/2}),this.fly=this.add("cabinet",49,5.4,10,0),this.fly.rotation.z=.3,this.add("man3",-6.55,0,3.6,Math.PI*.28);let h=hf.map((d,g)=>[s(),g]).sort((d,g)=>d[0]-g[0]).map(d=>d[1]),u=h.filter(d=>[0,9,10,18].includes(d)).slice(0,2),f=new Set([...u,...h.filter(d=>!u.includes(d))].slice(0,hf.length-18));this.man=hf.map(([d,g,y],m)=>{let p=i.nav,v=-1,_=1e9;for(let w=0;w<p.n;w++){if(Math.abs(p.y[w]-g)>.6||i.wet[w]||i.blk[w])continue;let b=Math.hypot(p.x[w]-d,p.z[w]-y);b<_&&b<2.5&&(_=b,v=w)}let x=v<0?d:p.x[v],M=v<0?g:p.y[v],S=v<0?y:p.z[v],T=Math.floor(s()*3.35),E=s()*6.283;return{i:m,x,y:M,z:S,a:E,hx:x,hy:M,hz:S,ha:E,k:T,hk:T,live:f.has(m)?1:0,m:this.add("man"+T,x,M,S,E),t:0,down:0,st:0,go:s()*2,rest:0}}),this.ph=[["desk",8.7,-14.2],["desk",57.4,12]].map(([d,g,y])=>{let m=i.props.find(p=>p.kd===d&&!p.deco&&Math.hypot(p.x-g,p.z-y)<1.6);return m&&{q:m,m:this.add("phone",m.x,m.y+.8,m.z,m.a),ring:0}}).filter(Boolean),this.pt=70,this.call=null,this.calm=0,this.hug=null,this.fl=0,i.dirty=1}save(){return{film:this.film,fuse:this.fuse,notes:this.notes,odd:this.odd,seed:this.seed,got:this.got,free:this.freeGot,fused:this.G.world.pan.map(t=>t.fused)}}target(t,e,i){let n=null,s=i;for(let o of this.paper){Mi.set(o.x,o.y,o.z).sub(t);let a=Mi.length();a<s&&Mi.divideScalar(a).dot(e)>.96&&(s=a,n={kind:"note",q:o,d:a})}for(let o of this.free){Mi.set(o.x,o.y+.05,o.z).sub(t);let a=Mi.length();a<Math.min(s,2.5)&&Mi.divideScalar(a).dot(e)>.95&&(s=a,n={kind:"batt",q:o,d:a})}for(let o of this.ph)if(o.ring>0){Mi.set(o.m.position.x,o.m.position.y+.1,o.m.position.z).sub(t);let a=Mi.length();if(a<2.6&&Mi.divideScalar(a).dot(e)>.9)return{kind:"phone",q:o,d:a}}return n}read(t){this.notes.includes(t)||this.notes.push(t),this.G.snd.play("page"),this.G.save(),this.G.ui?.note(t)}take(t){let e=this.G;t.done=1,this.got.push(t.id);let i=t.loot;if(!i){e.snd.play("no",.5),e.tip(["\u041F\u0443\u0441\u0442\u043E","\u0422\u043E\u043B\u044C\u043A\u043E \u043F\u044B\u043B\u044C","\u0427\u0443\u0436\u0430\u044F \u0440\u0430\u0441\u0447\u0451\u0441\u043A\u0430. \u041F\u0443\u0441\u0442\u044C \u043B\u0435\u0436\u0438\u0442"][t.id%3]);return}i==="fuse"?(this.fuse++,e.snd.play("token"),e.tip("\u041F\u0440\u0435\u0434\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u0435\u043B\u044C")):i==="batt"?this.charge():i==="film"?(this.film++,e.snd.play("pick"),e.tip("\u041F\u043B\u0451\u043D\u043A\u0430: \u0435\u0449\u0451 \u043E\u0434\u0438\u043D \u043A\u0430\u0434\u0440")):this.read(+i[1]),e.save()}charge(){let t=this.G;t.spare=Math.min(5,(t.spare||0)+1),t.snd.play("pick"),t.tip("\u0411\u0430\u0442\u0430\u0440\u0435\u0439\u043A\u0430")}grabFree(t){this.G.R.scene.remove(t.m),this.free=this.free.filter(e=>e!==t),this.freeGot.push(t.i),this.charge(),this.G.save()}view(t,e,i,n,s=.75){let o=this.G;Mi.set(t,e,i).sub(o.eye);let a=Mi.length();return a<n&&Mi.divideScalar(a).dot(o.dir)>s&&o.world.los(o.eye,ys.set(t,e,i),0)}flash(){let t=this.G,e=t.g,i=t.p;if(this.cd>0||i.hide||t.fix||t.mode!=="play"&&t.mode!=="dying")return;if(this.film<=0){t.snd.play("empty"),t.tip("\u041F\u043B\u0451\u043D\u043A\u0430 \u043A\u043E\u043D\u0447\u0438\u043B\u0430\u0441\u044C"),this.cd=.5;return}let n=t.killer;if(t.mode==="dying"&&(n?n.at>1.15:e.act!=="grab"||e.at>.95))return;this.film--,this.cd=1.1,this.fl=1,this.pl.copy(t.eye),t.snd.play("photo"),t.noise(7);let s=t.mode==="dying",o=e.act==="corner"&&this.view(e.co.ed.x+e.co.f.x*.2,e.co.y+2.1,e.co.ed.z+e.co.f.z*.2,18,.7),a=0;uf.forEach((c,l)=>{this.odd[l]||(l===7?!(o&&e.at>1.4):!this.view(c[1],c[2],c[3],15,.88))||(this.odd[l]=1,a=1,this.film++,this.snap=l,t.tip(`\u0421\u043D\u044F\u0442\u043E ${Object.keys(this.odd).length} \u0438\u0437 8: ${c[0].toLowerCase()}`),setTimeout(()=>t.snd.play("good",.7),350))});for(let c of this.man)c.live&&!c.down&&this.view(c.x,c.y+1,c.z,9,.7)&&(c.down=45,c.st=0,t.snd.at("bash",c,1),t.snd.clip("crack",c,1,.7));for(let c of t.mon)(c===n||c.on&&this.view(c.head.x,c.head.y,c.head.z,14,.6))&&c.blind();s?(t.mode="play",t.black=0,t.killer=null,n||e.blind(1),t.tip("\u0412\u044B\u0440\u0432\u0430\u043B\u0441\u044F")):(o||e.on&&e.act!=="away"&&this.view(e.head.x,e.head.y,e.head.z,17,.72))&&e.blind(),a&&t.save()}answer(t){let e=this.G,i=e.g;t.ring=0,this.pt=110+Math.random()*60,this.call={l:n_[(this.cn=(this.cn??Math.floor(Math.random()*4))+1)%4],i:0,t:.4},e.snd.play("latch",.8),i.act==="away"?i.cool+=34:i.act!=="grab"&&i.act!=="corner"&&(i.go("retreat"),i.hush=1)}update(t){let e=this.G,i=e.world,n=e.p,s=this.G.R.g,o=e.mode==="play",a=e.t;this.cd=Math.max(0,(this.cd||0)-t),this.fl=Math.max(0,this.fl-t*3.2);let c=this.fl>.75?1:(this.fl/.75)**2;s.uPL.value[0].set(this.pl.x,this.pl.y+.1,this.pl.z,c>.002?24:0),s.uPC.value[0].set(7*c,7.4*c,8*c),this.fly&&(this.fly.position.y=5.4+Math.sin(a*.5)*.25,this.fly.rotation.set(Math.sin(a*.3)*.2,a*.13,.3,"YXZ"));for(let h of this.ph)h.m.position.set(h.q.x,h.q.y+.775,h.q.z),h.m.rotation.y=h.q.a+.2+(h.ring>0&&Math.sin(a*5)>0?Math.sin(a*90)*.03:0);if(!o)return;if(this.pt-=t,this.pt<=0&&this.ph.length&&e.g.met){let h=this.ph.slice().sort((u,f)=>Math.hypot(u.q.x-n.x,u.q.z-n.z)-Math.hypot(f.q.x-n.x,f.q.z-n.z))[0];Math.hypot(h.q.x-n.x,h.q.z-n.z)<34?(h.ring=16,this.pt=80+Math.random()*70):this.pt=8}for(let h of this.ph)h.ring>0&&(h.ring-=t,h.b=(h.b||0)-t,h.b<=0&&(h.b=3,e.snd.at("bell",h.m.position,1.8),e.snd.at("bell",h.m.position,1.8,.55)));if(this.call){let h=this.call;h.t-=t,h.t<=0&&(h.i>=h.l.length?(this.call=null,e.snd.play("latch",.6)):(e.tip(h.l[h.i++]),e.snd.clip("mutter",null,.5,1.25),h.t=3.6))}if(this.hug)return this.hold(t);if(n.hide||e.fix||e.demo||e.time<5)return;let l=this.man.filter(h=>h.live&&(h.down>0||Math.abs(h.y-n.y)<3&&Math.hypot(h.x-n.x,h.z-n.z)<20)).sort((h,u)=>Math.hypot(h.x-n.x,h.z-n.z)-Math.hypot(u.x-n.x,u.z-n.z));this.calm=Math.max(0,(this.calm||0)-t),l.forEach((h,u)=>{(u<5&&!this.calm||h.down>0)&&this.doll(h,t)})}doll(t,e){let i=this.G,n=i.world,s=i.p,o=n.nav;if(t.down>0){t.down-=e,t.fall=Math.min(1,(t.fall||0)+e*2.6),t.m.rotation.set(t.fall*t.fall*1.5,t.a,0,"YXZ"),t.down<=0&&(this.seen(t)?t.down=1:(t.fall=0,this.home(t)));return}let a=Math.hypot(t.x-s.x,t.z-s.z),c=Math.abs(t.y-s.y);if(a>19||c>3)return;if(this.seen(t)){t.still=.12;return}if((t.still=(t.still||0)-e)>0)return;if(t.rest>0){t.rest-=e;return}if((t.go-=e)<=0){t.go=.9+Math.random()*2.2,t.rest=.3+Math.random()*(a>5?1.2:2);return}if(t.rp=(t.rp||0)-e,(!t.path||t.rp<=0)&&(t.rp=.7,t.path=n.path(n.node(t.x,t.y,t.z,0,4),n.node(s.x,s.y,s.z,0,4),0),t.i=0,t.path&&t.path.length>60&&(t.path=null)),!t.path)return;let l=s.x,h=s.z;for(;t.i<t.path.length-1&&Math.hypot(o.x[t.path[t.i]]-t.x,o.z[t.path[t.i]]-t.z)<.45;)t.i++;a>1.6&&t.i<t.path.length&&(l=o.x[t.path[t.i]],h=o.z[t.path[t.i]]);let u=l-t.x,f=h-t.z,d=Math.hypot(u,f)||1,g=Math.min(d,(a>8?2.4:a>3?1.9:1.3)*e),y=t.x+u/d*(g+.34),m=t.z+f/d*(g+.34);if(t.y<1&&n.doors.some(v=>v.hp>0&&v.t<.5&&Math.hypot(v.x-y,v.z-.52-m)<.62)){t.rest=.4;return}if(this.man.some(v=>v!==t&&Math.abs(v.y-t.y)<1&&Math.hypot(v.x-y,v.z-m)<.42&&Math.hypot(v.x-t.x,v.z-t.z)>Math.hypot(v.x-y,v.z-m))){t.rest=.3;return}t.x+=u/d*g,t.z+=f/d*g;let p=n.ground(t.x,t.y+.8,t.z,1.8);if(p&&(t.y=p.y),t.a=Math.atan2(s.x-t.x,s.z-t.z),t.st+=g,t.st>.75&&(t.st=0,i.snd.at("knock1",t,.8),t.k=a<3.5?1:Math.floor(Math.random()*4),t.m.geometry=n.pg["man"+t.k]),t.m.position.set(t.x,t.y,t.z),t.m.rotation.set(0,t.a,0),t.m.userData.t=0,n.light(t.m,e),a<.95&&c<1){this.hug={m:t,t:0},t.k=1,t.m.geometry=n.pg.man1,i.snd.play("scream",.6),i.shake(.9),i.trip=Math.max(i.trip,.8),i.hold=null,i.noise(40);let v=i.g;v.act==="away"&&(v.cool=Math.min(v.cool,5))}}hold(t){let e=this.hug,i=this.G,n=i.p,s=e.m;e.t+=t,i.keys={};let o=Math.atan2(-(s.x-n.x),-(s.z-n.z)),a=Math.min(1,t*12);n.yaw+=Math.atan2(Math.sin(o-n.yaw),Math.cos(o-n.yaw))*a,n.pitch+=(0-n.pitch)*a,Math.hypot(s.x-n.x,s.z-n.z)>.62&&(s.x+=(n.x-s.x)*a*.3,s.z+=(n.z-s.z)*a*.3),s.m.position.set(s.x+Math.sin(e.t*60)*.012,s.y,s.z),s.m.rotation.set(0,Math.atan2(n.x-s.x,n.z-s.z),Math.sin(e.t*43)*.04),e.t>1.25&&(this.hug=null,i.torch=0,i.bat=Math.max(0,i.bat-.12),i.black=.8,i.snd.play("off",.5),this.home(s),this.calm=22,i.tip("\u0424\u043E\u043D\u0430\u0440\u0438\u043A \u043F\u043E\u0433\u0430\u0441. \u041E\u043D\u043E \u044D\u0442\u043E \u0441\u043B\u044B\u0448\u0430\u043B\u043E"))}home(t){let e=this.G.world;Object.assign(t,{x:t.hx,y:t.hy,z:t.hz,a:t.ha,k:t.hk,path:null,fall:0,down:0,rest:6}),t.m.geometry=e.pg["man"+t.k],t.m.position.set(t.x,t.y,t.z),t.m.rotation.set(0,t.a,0),e.light(t.m,0,1)}seen(t){let e=this.G,i=e.R.cam,n=0;for(let s of[.4,1.1,1.65])Wl.set(t.x,t.y+s,t.z).project(i),Math.abs(Wl.x)<1.12&&Math.abs(Wl.y)<1.15&&Wl.z<1&&e.world.los(e.eye,ys.set(t.x,t.y+s,t.z),0)&&n++;return n>0}block(t,e){for(let i of this.man)if(!i.down&&Math.abs(i.y-t.y)<1.5){let n=t.x-i.x,s=t.z-i.z,o=Math.hypot(n,s),a=e+.24;if(o<a&&o>.01){let c=a-o,l=-n/o,h=-s/o,u=0;for(let[f,d]of[[l,h],[l*.7-h*.7,h*.7+l*.7],[l*.7+h*.7,h*.7-l*.7]]){if(Mi.set(i.x,i.y+.8,i.z),ys.set(f,0,d).normalize(),this.G.world.first(Mi,ys,.36))continue;let g=this.G.world.ground(i.x+ys.x*.3,i.y+.8,i.z+ys.z*.3,1.4);if(!(!g||Math.abs(g.y-i.y)>.4)){i.x+=ys.x*c*.7,i.z+=ys.z*c*.7,i.y=g.y,i.m.position.set(i.x,i.y,i.z),this.G.world.dirty=1,u=.7;break}}t.x-=l*c*(1-u),t.z-=h*c*(1-u),u&&(i.kn=(i.kn||0)+c)>.35&&(i.kn=0,this.G.snd.at("drag",i,.5),this.G.noise(4))}}}};var ff={nv:34205,nt:64826,bones:[["root",-1,[0,4.2,-0],[0,8.8,-0]],["n0",0,[0,7.75,.55],[0,7.75,.97]],["n1",1,[0,7.75,.97],[0,7.75,1.39]],["n2",2,[0,7.75,1.39],[0,7.75,1.81]],["n3",3,[0,7.75,1.81],[0,7.75,2.23]],["n4",4,[0,7.75,2.23],[0,7.75,2.65]],["n5",5,[0,7.75,2.65],[0,7.75,3.07]],["n6",6,[0,7.75,3.07],[0,7.75,3.49]],["n7",7,[0,7.75,3.49],[0,7.75,3.91]],["n8",8,[0,7.75,3.91],[0,7.75,4.33]],["n9",9,[0,7.75,4.33],[0,7.75,4.75]],["n10",10,[0,7.75,4.75],[0,7.75,5.17]],["n11",11,[0,7.75,5.17],[0,7.75,5.59]],["n12",12,[0,7.75,5.59],[0,7.75,6.01]],["n13",13,[0,7.75,6.01],[0,7.75,6.43]],["n14",14,[0,7.75,6.43],[0,7.75,6.85]],["n15",15,[0,7.75,6.85],[0,7.75,7.27]],["head",16,[0,7.75,7.27],[0,7.8,7.89]],["jaw",17,[0,7.51,7.43],[0,7.23,7.87]],["g0",18,[0,7.41,7.49],[0,7.41,7.66]],["g1",19,[0,7.41,7.66],[0,7.41,7.83]],["g2",20,[0,7.41,7.83],[0,7.41,8]],["g3",21,[0,7.41,8],[0,7.41,8.17]],["g4",22,[0,7.41,8.17],[0,7.41,8.34]],["p0a0",0,[-.36,4.2,.835],[-.36,5.78,.835]],["p0a1",24,[-.36,5.78,.835],[-.36,7.36,.835]],["p0a2",25,[-.36,7.36,.835],[-.36,8.94,.835]],["p0b0",0,[.36,4.2,.835],[.36,5.78,.835]],["p0b1",27,[.36,5.78,.835],[.36,7.36,.835]],["p0b2",28,[.36,7.36,.835],[.36,8.94,.835]],["p1a0",0,[.835,4.2,.36],[.835,5.78,.36]],["p1a1",30,[.835,5.78,.36],[.835,7.36,.36]],["p1a2",31,[.835,7.36,.36],[.835,8.94,.36]],["p1b0",0,[.835,4.2,-.36],[.835,5.78,-.36]],["p1b1",33,[.835,5.78,-.36],[.835,7.36,-.36]],["p1b2",34,[.835,7.36,-.36],[.835,8.94,-.36]],["p2a0",0,[.36,4.2,-.835],[.36,5.78,-.835]],["p2a1",36,[.36,5.78,-.835],[.36,7.36,-.835]],["p2a2",37,[.36,7.36,-.835],[.36,8.94,-.835]],["p2b0",0,[-.36,4.2,-.835],[-.36,5.78,-.835]],["p2b1",39,[-.36,5.78,-.835],[-.36,7.36,-.835]],["p2b2",40,[-.36,7.36,-.835],[-.36,8.94,-.835]],["p3a0",0,[-.835,4.2,-.36],[-.835,5.78,-.36]],["p3a1",42,[-.835,5.78,-.36],[-.835,7.36,-.36]],["p3a2",43,[-.835,7.36,-.36],[-.835,8.94,-.36]],["p3b0",0,[-.835,4.2,.36],[-.835,5.78,.36]],["p3b1",45,[-.835,5.78,.36],[-.835,7.36,.36]],["p3b2",46,[-.835,7.36,.36],[-.835,8.94,.36]],["h00",17,[.4133,7.9589,7.6134],[.4133,7.4389,7.6134]],["h01",48,[.4133,7.4389,7.6134],[.4133,6.9189,7.6134]],["h02",49,[.4133,6.9189,7.6134],[.4133,6.3989,7.6134]],["h03",50,[.4133,6.3989,7.6134],[.4133,5.8789,7.6134]],["h04",51,[.4133,5.8789,7.6134],[.4133,5.3589,7.6134]],["h05",52,[.4133,5.3589,7.6134],[.4133,4.8389,7.6134]],["h10",17,[.4387,8.0092,7.4624],[.4387,7.4892,7.4624]],["h11",54,[.4387,7.4892,7.4624],[.4387,6.9692,7.4624]],["h12",55,[.4387,6.9692,7.4624],[.4387,6.4492,7.4624]],["h13",56,[.4387,6.4492,7.4624],[.4387,5.9292,7.4624]],["h14",57,[.4387,5.9292,7.4624],[.4387,5.4092,7.4624]],["h15",58,[.4387,5.4092,7.4624],[.4387,4.8892,7.4624]],["h20",17,[.3854,8.0579,7.3162],[.3854,7.5379,7.3162]],["h21",60,[.3854,7.5379,7.3162],[.3854,7.0179,7.3162]],["h22",61,[.3854,7.0179,7.3162],[.3854,6.4979,7.3162]],["h23",62,[.3854,6.4979,7.3162],[.3854,5.9779,7.3162]],["h24",63,[.3854,5.9779,7.3162],[.3854,5.4579,7.3162]],["h25",64,[.3854,5.4579,7.3162],[.3854,4.9379,7.3162]],["h30",17,[.2629,8.0962,7.2013],[.2629,7.5762,7.2013]],["h31",66,[.2629,7.5762,7.2013],[.2629,7.0562,7.2013]],["h32",67,[.2629,7.0562,7.2013],[.2629,6.5362,7.2013]],["h33",68,[.2629,6.5362,7.2013],[.2629,6.0162,7.2013]],["h34",69,[.2629,6.0162,7.2013],[.2629,5.4962,7.2013]],["h35",70,[.2629,5.4962,7.2013],[.2629,4.9762,7.2013]],["h40",17,[.0932,8.1173,7.1382],[.0932,7.5973,7.1382]],["h41",72,[.0932,7.5973,7.1382],[.0932,7.0773,7.1382]],["h42",73,[.0932,7.0773,7.1382],[.0932,6.5573,7.1382]],["h43",74,[.0932,6.5573,7.1382],[.0932,6.0373,7.1382]],["h44",75,[.0932,6.0373,7.1382],[.0932,5.5173,7.1382]],["h45",76,[.0932,5.5173,7.1382],[.0932,4.9973,7.1382]],["h50",17,[-.0932,8.1173,7.1382],[-.0932,7.5973,7.1382]],["h51",78,[-.0932,7.5973,7.1382],[-.0932,7.0773,7.1382]],["h52",79,[-.0932,7.0773,7.1382],[-.0932,6.5573,7.1382]],["h53",80,[-.0932,6.5573,7.1382],[-.0932,6.0373,7.1382]],["h54",81,[-.0932,6.0373,7.1382],[-.0932,5.5173,7.1382]],["h55",82,[-.0932,5.5173,7.1382],[-.0932,4.9973,7.1382]],["h60",17,[-.2629,8.0962,7.2013],[-.2629,7.5762,7.2013]],["h61",84,[-.2629,7.5762,7.2013],[-.2629,7.0562,7.2013]],["h62",85,[-.2629,7.0562,7.2013],[-.2629,6.5362,7.2013]],["h63",86,[-.2629,6.5362,7.2013],[-.2629,6.0162,7.2013]],["h64",87,[-.2629,6.0162,7.2013],[-.2629,5.4962,7.2013]],["h65",88,[-.2629,5.4962,7.2013],[-.2629,4.9762,7.2013]],["h70",17,[-.3854,8.0579,7.3162],[-.3854,7.5379,7.3162]],["h71",90,[-.3854,7.5379,7.3162],[-.3854,7.0179,7.3162]],["h72",91,[-.3854,7.0179,7.3162],[-.3854,6.4979,7.3162]],["h73",92,[-.3854,6.4979,7.3162],[-.3854,5.9779,7.3162]],["h74",93,[-.3854,5.9779,7.3162],[-.3854,5.4579,7.3162]],["h75",94,[-.3854,5.4579,7.3162],[-.3854,4.9379,7.3162]],["h80",17,[-.4387,8.0092,7.4624],[-.4387,7.4892,7.4624]],["h81",96,[-.4387,7.4892,7.4624],[-.4387,6.9692,7.4624]],["h82",97,[-.4387,6.9692,7.4624],[-.4387,6.4492,7.4624]],["h83",98,[-.4387,6.4492,7.4624],[-.4387,5.9292,7.4624]],["h84",99,[-.4387,5.9292,7.4624],[-.4387,5.4092,7.4624]],["h85",100,[-.4387,5.4092,7.4624],[-.4387,4.8892,7.4624]],["h90",17,[-.4133,7.9589,7.6134],[-.4133,7.4389,7.6134]],["h91",102,[-.4133,7.4389,7.6134],[-.4133,6.9189,7.6134]],["h92",103,[-.4133,6.9189,7.6134],[-.4133,6.3989,7.6134]],["h93",104,[-.4133,6.3989,7.6134],[-.4133,5.8789,7.6134]],["h94",105,[-.4133,5.8789,7.6134],[-.4133,5.3589,7.6134]],["h95",106,[-.4133,5.3589,7.6134],[-.4133,4.8389,7.6134]]]};var X=(r=0,t=0,e=0)=>new D(r,t,e),We=()=>new Ut,de=(r,t,e)=>Math.max(t,Math.min(e,r)),bi=r=>(r=de(r,0,1),r*r*(3-2*r)),df=r=>Math.atan2(Math.sin(r),Math.cos(r)),no=X(),v0=X(),Yl=X(),ti=X(),_0=X(),M0=X(),o_=new oi,Gn=We(),Zl=We(),a_=new Fe,Le=(r,t,e,i)=>(Yl.copy(r).normalize(),no.crossVectors(t,Yl),no.lengthSq()<1e-6&&no.set(1,0,0),no.normalize(),v0.crossVectors(Yl,no),i.makeBasis(no,v0,Yl).setPosition(e)),so=async(r,t)=>{let e=await fetch(`img/${r}.bin${Ks}`);if(!e.ok)throw ea(r,e);let i=await e.arrayBuffer(),n=t.nv,s=new Ie,o=(a,c,l,h,u)=>s.setAttribute(a,new Ct(new c(i,n*l,n*h),h,u));return s.setAttribute("position",new Ct(new Float32Array(i,0,n*3),3)),o("normal",Int8Array,12,4,!0),o("col",Uint8Array,16,4,!0),o("bi",Uint8Array,20,4,!1),o("bw",Uint8Array,24,4,!0),s.setIndex(new Ct(new Uint32Array(i,n*28,t.nt*3),1)),s},vs=class{constructor(t,e,i,n=0){let s=this.R=t.R,o=this.B=e.bones,a=this.n=o.length;this.G=t,this.ix=Object.fromEntries(o.map((c,l)=>[c[0],l])),this.A=o.map(c=>X(...c[2])),this.E=o.map(c=>X(...c[3])),this.W=o.map(()=>We()),this.u=new Float32Array(a*12),this.tex=new rs(this.u,a*3,1,ai,pi),this.mat=s.beastMat(this.tex,n),this.mesh=new ge(i,this.mat),this.sh=new ge(i.low||i,s.beastDepth(this.tex));for(let[c,l]of[[this.mesh,1],[this.sh,2]])c.frustumCulled=!1,c.matrixAutoUpdate=!1,c.layers.set(l),s.scene.add(c);this.head=X(0,-50,0),this.show(0)}show(t){this.on=t,this.mesh.visible=this.sh.visible=!!t}set(t,e,i,n){let s=this.B[t][1],o=this.A[t];Gn.makeRotationFromQuaternion(a_.setFromEuler(o_.set(e,i,n,"YXZ"))),Zl.makeTranslation(o.x,o.y,o.z).multiply(Gn).multiply(Gn.makeTranslation(-o.x,-o.y,-o.z)),this.W[t].multiplyMatrices(this.W[s],Zl)}axis(t,e,i){let n=this.B[t][1],s=this.A[t];Gn.makeRotationAxis(e,i),Zl.makeTranslation(s.x,s.y,s.z).multiply(Gn).multiply(Gn.makeTranslation(-s.x,-s.y,-s.z)),this.W[t].multiplyMatrices(this.W[n],Zl)}push(){let t=this.u;for(let i=0;i<this.n;i++){let n=this.W[i].elements,s=i*12;for(let o=0;o<3;o++)for(let a=0;a<4;a++)t[s+o*4+a]=n[a*4+o]}let e=0;for(let i=0;i<t.length;i++)e+=t[i];if(!Number.isFinite(e))throw new Error("pose "+this.act);this.tex.needsUpdate=!0}glow(t,e,i,n){let s=this.G.world,o=this.lt||(this.lt={t:0,on:X(),am:X()}),a=this.mat.uniforms;(o.t-=t)<=0&&(o.t=.15,s.sampleAt(e,i,n,o.on,o.am));let c=Math.min(1,t*5);a.uOn.value.lerp(o.on,c),a.uAmb.value.lerp(o.am,c),a.uZ.value=this.G.zoneOf(e,i,n)}},er=class{constructor(t,e,i,n={}){this.S=t,this.ids=e,this.par=i,this.g=n.g??9,this.drag=n.drag??.965,this.stiff=n.stiff??.1,this.rad=n.rad??.02,this.n=e.length+1,this.len=e.map(s=>t.A[s].distanceTo(t.E[s])),this.P=Array.from({length:this.n},()=>X()),this.Q=Array.from({length:this.n},()=>X()),this.inv=e.map(s=>Le(ti.subVectors(t.E[s],t.A[s]),Math.abs(ti.x)>.8*ti.length()?X(0,1,0):X(1,0,0),t.A[s],We()).invert()),this.ref=Math.abs(t.E[e[0]].x-t.A[e[0]].x)>.8*this.len[0]?X(0,1,0):X(1,0,0),this.fresh=1}step(t,e){let{S:i,ids:n,P:s,Q:o,n:a}=this,c=i.W[this.par];ti.copy(i.A[n[0]]).applyMatrix4(c);let l=s[0].distanceToSquared(ti)>4;if(s[0].copy(ti),this.fresh||l){this.fresh=0;for(let f=1;f<a;f++)s[f].copy(i.E[n[f-1]]).applyMatrix4(c),o[f].copy(s[f])}let h=Math.min(t,1/30),u=this.drag**(h*60);for(let f=1;f<a;f++)ti.subVectors(s[f],o[f]).multiplyScalar(u),o[f].copy(s[f]),s[f].add(ti),s[f].y-=this.g*h*h,_0.copy(i.E[n[f-1]]).applyMatrix4(c),s[f].lerp(_0,this.stiff/(1+f*f*1.4));for(let f=0;f<4;f++)for(let d=1;d<a;d++){ti.subVectors(s[d],s[d-1]);let g=ti.length()||1e-4,y=(g-this.len[d-1])/g;if(d===1?s[d].addScaledVector(ti,-y):(s[d].addScaledVector(ti,-y*.6),s[d-1].addScaledVector(ti,y*.4)),e)for(let m of e){ti.subVectors(s[d],m.p);let p=ti.length();p<m.r+this.rad&&s[d].addScaledVector(ti,(m.r+this.rad-p)/(p||1))}}M0.copy(this.ref).transformDirection(c);for(let f=0;f<n.length;f++)i.W[n[f]].multiplyMatrices(Le(ti.subVectors(s[f+1],s[f]),M0,s[f],Gn),this.inv[f])}},c_="out vec3 vP, vN; void main() { vec4 w = instanceMatrix * vec4(position, 1.); vP = w.xyz; mat3 m = mat3(instanceMatrix); vN = normalize(m * (normal / vec3(dot(m[0], m[0]), dot(m[1], m[1]), dot(m[2], m[2])))); gl_Position = projectionMatrix * viewMatrix * w; }",_s=class{constructor(t,e=28){this.G=t,this.n=e,this.l=[],this.t=0;let i=[];for(let n=0;n<=12;n++){let s=n/12;i.push(new Rt((.16+.84*bi((s-.72)/.2))*Math.sqrt(Math.max(0,1-Math.max(0,(s-.86)/.14)**2))+(n===0?.3:0),-s))}this.m=new Co(new Do(i.reverse(),7),t.R.dropMat(c_),e),this.m.frustumCulled=!1,this.m.layers.set(1),this.m.count=0,t.R.scene.add(this.m)}update(t,e,i){let n=this.G;if(this.t-=t*i,i>0&&this.t<=0&&this.l.length<this.n){this.t=.35+Math.random()*.8;let o=e[Math.floor(Math.random()*e.length)];this.l.push({s:o,o:X((Math.random()-.5)*.16,0,(Math.random()-.5)*.06),p:X().copy(o),h:.04,H:.25+Math.random()*.7,r:.008+Math.random()*.007,v:0,up:1})}let s=0;for(let o of this.l){if(o.up)o.p.copy(o.s).add(o.o),o.h+=t*(.12+o.h*1.1),(o.h>o.H||i<=0)&&(o.up=0);else{o.v+=t*9,o.p.y-=o.v*t,o.h+=(.07-o.h)*Math.min(1,t*5);let a=n.eye,c=o.p.x-a.x,l=o.p.z-a.z,h=o.p.y-o.h;c*c+l*l<.05&&h<a.y+.06&&h>a.y-.5?(o.dead=1,n.lens(),n.snd.play("drip",1.4)):h<n.p.y+.02&&(o.dead=1,n.world.ground(o.p.x,h+.6,o.p.z,.7)?n.snd.at("drip",o.p,.9):o.dead=h<n.p.y-8)}Gn.makeScale(o.r*2.3,o.h,o.r*2.3).setPosition(o.p),this.m.setMatrixAt(s++,Gn)}this.l=this.l.filter(o=>!o.dead),this.m.count=s,this.m.instanceMatrix.needsUpdate=!0}clear(){this.l.length=0,this.m.count=0}};var l_=[[-4,-16.5],[4,-16.5],[-10.8,-16.5],[10.8,-16.5],[-10.8,-25.5],[10.8,-25.5],[18,-16.5],[18,-25.5],[-18,-16.5]],ei=16,ro=.42,h_=ei*ro,$l=7.75,Nt=X(),on=X(),Jl=X(),pf=X(),Si=X(),Wn=X(0,1,0),qn=We(),b0=new Fe,ET=new Fe,S0=()=>so("mimic",ff),Kl=class extends vs{constructor(t,e){super(t,ff,e,1);let i=this.ix;this.nk=Array.from({length:ei},(n,s)=>i["n"+s]),this.inv=this.nk.map(n=>Le(Nt.subVectors(this.E[n],this.A[n]),Wn,this.A[n],We()).invert()),this.hinv=Le(X(0,0,1),Wn,this.A[i.head],We()).invert(),this.P=Array.from({length:ei+1},()=>X()),this.pet=[0,1,2,3].flatMap(n=>["a","b"].map((s,o)=>{let a=n*Math.PI/2,c=X(Math.sin(a),0,Math.cos(a));return{k:n,j:o,i:[0,1,2].map(l=>i[`p${n}${s}${l}`]),ax:X().crossVectors(Wn,c),a0:X().crossVectors(Wn,c).addScaledVector(c,(o?-1:1)*(n?.12:1.05)).normalize(),n:c,v:0,x:0,d:Math.random()*.3}})),this.hair=Array.from({length:10},(n,s)=>new er(this,[0,1,2,3,4,5].map(o=>i[`h${s}${o}`]),i.head,{stiff:.02,drag:.972})),this.tong=new er(this,[0,1,2,3,4].map(n=>i["g"+n]),i.jaw,{stiff:.06,g:6,drag:.95}),this.dr=new _s(t),this.src=[X(),X(),X()],this.ball=[{p:X(),r:.36},{p:X(),r:.2}],this.hp=X(),this.hv=X(),this.hq=new Fe,this.jaw=0,this.say=["\u041A\u043E\u043B\u043E\u043D\u043D\u0430 \u0442\u0435\u0431\u044F \u0441\u044A\u0435\u043B\u0430","\u041E\u0434\u043D\u0430 \u043A\u043E\u043B\u043E\u043D\u043D\u0430 \u0432 \u0437\u0430\u043B\u0435 \u0436\u0438\u0432\u0430\u044F. \u0415\u0441\u043B\u0438 \u0440\u044F\u0434\u043E\u043C \u043A\u0430\u043F\u0430\u0435\u0442 \u0438 \u0442\u0440\u0435\u0449\u0438\u0442, \u043E\u0442\u043E\u0439\u0434\u0438: \u0434\u0430\u043B\u044C\u0448\u0435 \u0441\u0435\u043C\u0438 \u0448\u0430\u0433\u043E\u0432 \u0448\u0435\u044F \u043D\u0435 \u0434\u043E\u0441\u0442\u0430\u0451\u0442, \u0430 \u0432\u0441\u043F\u044B\u0448\u043A\u0430 \u0437\u0430\u0433\u043E\u043D\u044F\u0435\u0442 \u0435\u0451 \u043E\u0431\u0440\u0430\u0442\u043D\u043E."],this.reset()}reset(){this.act="none",this.cool=9,this.at=0,this.out=0,this.op=0,this.menace=0,this.gaze=0,this.c=null,this.last=null,this.dr.clear(),this.show(0)}go(t){this.act=t,this.at=0,this.k=0}settle(t){this.c=t,this.x=t[0],this.z=t[1];let e=this.G;this.q=Math.round(Math.atan2(e.p.x-this.x,e.p.z-this.z)/(Math.PI/2)),this.yaw=this.q*Math.PI/2;let i=e.world,n=this.mat.uniforms;n.uPO.value.set(this.x,0,this.z),n.uPR.value.setFromMatrix4(qn.makeRotationY(this.yaw)),[[1,0],[-1,0],[0,1],[0,-1]].forEach(([s,o],a)=>[5,8.2].forEach((c,l)=>i.lmAt(Nt.set(this.x+s*1.4,c,this.z+o*1.4),on.set(-s,0,-o),n.uPOn.value[a*2+l],n.uPAm.value[a*2+l]))),this.out=0,this.op=0,this.jaw=0,this.pet.forEach(s=>{s.x=s.v=0});for(let s of[...this.hair,this.tong])s.fresh=1;this.bs=X(this.x+Math.sin(this.yaw)*.5,$l,this.z+Math.cos(this.yaw)*.5),this.F=X(Math.sin(this.yaw),0,Math.cos(this.yaw)),this.hp.copy(this.bs),this.hv.set(0,0,0),this.P.forEach((s,o)=>s.set(this.x,$l-(ei-o)*ro,this.z)),this.hq.setFromRotationMatrix(Le(this.F,Wn,Nt.set(0,0,0),qn)),this.dr.clear(),this.show(1),this.go("sleep")}dist(){let t=this.G.p;return Math.hypot(t.x-this.x,t.z-this.z)}blind(){if(!this.on||this.out<.15)return!1;let t=this.G;return t.snd.clip("shriek",this.head,1.5,.85),t.snd.clip("crack",this.head,1,.6),this.hv.addScaledVector(Nt.subVectors(this.hp,t.eye).normalize(),9),this.go("back"),this.hurt=1,this.cool=70,!0}update(t){let e=this.G,i=e.p,n=e.g,s=e.mode==="play",o=e.snd;this.at+=t,this.hurt=Math.max(0,(this.hurt||0)-t*.8),this.mat.uniforms.uHurt.value=this.hurt*.35;let a=i.x>-23.5&&i.x<23.2&&i.z>-36&&i.z<-9.8&&i.y<3.5,c=n.on&&["hunt","reach","grab","corner"].includes(n.act);if(this.act==="none"){if(this.menace=this.gaze=0,!s)return;if(this.cool-=t*(a?1:.4),this.cool<=0&&a&&!c){let y=l_.filter(m=>{let p=Math.hypot(m[0]-i.x,m[1]-i.z);return p<5.6||p>17||m===this.last?!1:!e.lookAt(Nt.set(m[0],4,m[1]))||p>11});y.length?this.settle(y[Math.floor(Math.random()*y.length)]):this.cool=1}return}let l=this.dist(),h=0,u=0,f=.06,d=0,g=3;if(this.act==="sleep"){if(this.menace=0,l<10&&s&&Math.random()<t*.35&&o.clip("creak",Nt.set(this.x,6,this.z),.5,.5+Math.random()*.2),l<11&&s&&Math.random()<t*.5&&o.at("drip",Nt.set(this.x,1.5,this.z),1.1),this.k=s&&l<4.7&&i.y<2.5&&!c&&!i.hide&&!e.killer?this.k+t:Math.max(0,this.k-t*.5),this.k>.9&&(this.go("wake"),this.last=this.c,o.clip("crack",Nt.set(this.x,6,this.z),1.3,.6),o.play("sub",.8),n.act==="away"&&(n.cool=Math.max(n.cool,22))),l>24&&this.at>6){this.show(0),this.cool=2,this.go("none");return}}else if(this.act==="wake")u=.12,this.menace=.4,Math.random()<t*5&&(o.clip("crack",Nt.set(this.x,5+Math.random()*3,this.z),.9,.6+Math.random()*.5),e.flick=Math.max(e.flick,.12)),this.at>1.3&&(this.go("grow"),o.at("peel",Nt.set(this.x,6,this.z),2.2),o.clip("creak",Nt.set(this.x,6,this.z),1.6,.55),o.clip("gurgle",Nt.set(this.x,7,this.z),1.4,.7),e.pulse("hit",.35));else if(this.act==="grow")u=1,h=this.at>.5?1:0,g=.42,d=this.out>.3?1:0,f=.25,this.menace=.5+this.out*.3,Math.random()<t*4&&o.clip("crack",this.head,.7,.7+Math.random()*.4),(this.out>.97||this.at>4)&&(this.go("watch"),o.clip("mutter",this.head,1.3,.7),o.clip("breath",this.head,1.3,.7),e.seen());else if(this.act==="watch"){u=1,h=1,d=2.4,f=.32+.14*Math.sin(this.at*3.1),this.menace=1;let y=Math.hypot(this.face.x-i.x,this.face.z-i.z)<1.9;this.k=de(this.k+t*(y?i.sp>3.6?1.5:.85:-.55),0,9),s&&(this.bt=(this.bt||0)-t)<=0&&(this.bt=1.9,o.clip(Math.random()<.5?"gurgle":"breath",this.head,1.2,.6+Math.random()*.25),Math.random()<.4&&o.play("hush1",1.1)),this.k>3.6&&y&&s&&(this.go("strike"),o.clip("growl",this.head,1.5,1.2)),(l>7.2||i.y>3.2||i.hide)&&this.at>.8&&(this.lo=(this.lo||0)+t)>1.4?(this.go("back"),this.cool=26+Math.random()*20,o.clip("mutter",this.head,.9,.8)):l<7&&(this.lo=0),this.at>22&&(this.go("back"),this.cool=30)}else this.act==="strike"?(u=1,h=1,f=this.at<.38?.5:1.15,d=3,this.menace=1,this.at>.38&&!this.k&&(this.k=1,o.clip("shriek",this.head,1.2,.8)),this.at>.42&&this.face.distanceTo(e.eye)<.75&&s&&(this.go("eat"),e.mode="dying",e.killer=this,i.hide=null,e.hold=null,o.play("scream",1),o.clip("crack",null,1,.8),e.pulse("scare",1.6),this.y0=i.y),this.at>1&&(this.go("watch"),this.k=1.6)):this.act==="eat"?(u=1,h=this.at>.5?.55:1,g=.5,f=.75+.4*Math.sin(this.at*21),d=3,this.menace=1,e.mode==="dying"?(i.y=Math.min(5.2,this.y0+Math.max(0,this.at-.35)**2*2.4),Math.random()<t*9&&(o.clip("crack",null,.9,.6+Math.random()*.4),e.pulse("hit",.8)),this.at>2.3&&e.dead()):this.at>3&&this.go("back")):this.act==="back"&&(h=0,g=.8,u=this.out>.1?1:0,this.menace=this.out*.5,this.at>2.2&&this.out<.01&&this.pet.every(y=>Math.abs(y.x)<.03)&&(this.lo=0,(l>9||!e.lookAt(Nt.set(this.x,5,this.z)))&&(this.show(0),this.go("none"))));if(this.gaze=this.on&&this.out>.5&&e.mode==="play"?1:0,this.out+=de(h-this.out,-t*g,t*g),this.jaw+=(f-this.jaw)*Math.min(1,t*(this.act==="strike"?16:6)),e.world.R.cam.position.distanceToSquared(Nt.set(this.x,5,this.z))>2500){this.mesh.visible=this.sh.visible=!1;return}this.mesh.visible=this.sh.visible=!0,this.pose(t,u),this.dr.update(t,this.src,d)}pose(t,e){let i=this.G,n=this.W,s=this.ix,o=i.t,a=this.bs,c=this.P,l=i.eye;n[0].makeRotationY(this.yaw).setPosition(this.x,0,this.z);for(let x of this.pet){let M=e*[2.5,1.75,.8,1.75][x.k],S=Math.max(0,this.at-x.d)>0||e<.5?1:0;x.v+=((M-x.x)*26-x.v*5.5)*t*S,x.x+=x.v*t,x.x<0&&(x.x=0,x.v*=-.2);let T=(1+Math.sin(o*1.9+x.k))*.0022,E=x.x+T,w=Math.sin(o*2.3+x.k*2+x.j)*.05*Math.min(1,x.x);this.axis(x.i[0],x.a0,E*(x.k?.3:.46)),this.axis(x.i[1],x.a0,E*.36+w),this.axis(x.i[2],x.ax,E*.34+w*1.8)}let h=this.out*(h_+1.25)-1.25;if(Si.copy(l),this.act==="strike"&&this.at>.38)Si.lerp(this.hp,0);else if(this.act==="eat")Si.copy(i.dir).multiplyScalar(.52).add(l),Si.y+=.02;else{Nt.set(this.x-l.x,0,this.z-l.z);let x=Nt.length()||1;Nt.divideScalar(x);let M=this.act==="strike"?1.5:.62;Si.addScaledVector(Nt,Math.min(M,x-1.2)),Si.y+=this.act==="strike"?1.7:1.02+Math.sin(o*.7)*.1,Si.x+=Math.sin(o*.9)*.16,Si.z+=Math.cos(o*.73)*.16}if(this.out<.97&&this.act!=="eat"){let x=bi((this.out-.35)/.6);Si.lerp(Nt.copy(a).addScaledVector(this.F,.9+this.out*1.6).setY($l-.1+this.out*.3),1-x)}Nt.set(Si.x-this.x,0,Si.z-this.z);let u=Nt.length(),f=4.75;u>f&&(Si.x=this.x+Nt.x/u*f,Si.z=this.z+Nt.z/u*f);let d=this.act==="strike"&&this.at>.38?160:this.act==="eat"?260:11,g=2*Math.sqrt(d)*.8,y=Math.min(t,.02);for(let x=t;x>1e-5;x-=y){let M=Math.min(x,y);this.hv.addScaledVector(Nt.subVectors(Si,this.hp),d*M).multiplyScalar(Math.exp(-g*M)),this.hp.addScaledVector(this.hv,M)}Nt.subVectors(l,this.hp),this.out<.5&&Nt.lerp(this.F,1-this.out*2);let m=Math.sin(o*.37)*.7+(this.act==="watch"?bi((this.at-1.2)/1.6)*1.5*Math.sin(this.at*.45):0);on.copy(this.F).multiplyScalar(.9).add(Wn).applyAxisAngle(Jl.copy(Nt).normalize(),m),Le(Nt,on,Jl.set(0,0,0),qn),b0.setFromRotationMatrix(qn),this.out<.17?this.hq.setFromRotationMatrix(Le(this.F,Wn,Jl.set(0,0,0),qn)):this.hq.slerp(b0,Math.min(1,t*(this.act==="watch"?4:7))),pf.set(0,0,1).applyQuaternion(this.hq);let p=0,v=[];for(let x=0;x<=ei;x++){let M=h-(ei-x)*ro;M<0&&(c[x].set(this.x,$l+M,this.z).addScaledVector(this.F,.5*Math.max(0,1+M/.5)),p=x+1),v[x]=M}if(p<=ei){let x=Jl.copy(this.hp).addScaledVector(pf,-.62);v[p]<.5&&c[p].copy(a).addScaledVector(this.F,v[p]);for(let M=p;M<ei;M++){let S=v[M];S<2.6&&(Nt.copy(a).addScaledVector(this.F,S*.8),Nt.y+=Math.min(1.35,S*.62),c[M].lerp(Nt,Math.min(1,t*5)*(1-S/2.6)));let T=M*.8+o*1.6;c[M].x+=Math.sin(T)*t*.22,c[M].z+=Math.cos(T*1.13)*t*.22,M>ei-4&&c[M].lerp(Nt.copy(x).addScaledVector(pf,-(ei-M)*ro*.7).addScaledVector(Wn,(ei-M)*.12),Math.min(1,t*9)*(.8-(ei-M)*.2))}for(let M=0;M<14;M++){c[ei].copy(x);for(let S=ei-1;S>=p;S--)Nt.subVectors(c[S],c[S+1]).setLength(ro),c[S].copy(c[S+1]).add(Nt);for(let S=p;S<=ei;S++){let T=S===p?v[p]:ro,E=S===p?a:c[S-1];Nt.subVectors(c[S],E),Nt.lengthSq()<1e-8&&Nt.copy(this.F),c[S].copy(E).addScaledVector(Nt.normalize(),T)}}}on.copy(Wn);for(let x=0;x<ei;x++)Nt.subVectors(c[x+1],c[x]),Nt.lengthSq()<1e-8&&Nt.copy(this.F),Nt.normalize(),on.addScaledVector(Nt,-on.dot(Nt)),on.lengthSq()<1e-4&&on.copy(this.F).negate().addScaledVector(Nt,this.F.dot(Nt)),on.normalize(),n[this.nk[x]].multiplyMatrices(Le(Nt,on,c[x],qn),this.inv[x]),on.set(qn.elements[4],qn.elements[5],qn.elements[6]);n[s.head].makeRotationFromQuaternion(this.hq).setPosition(c[ei]).multiply(this.hinv),this.set(s.jaw,this.jaw,Math.sin(o*5)*.05,Math.sin(o*3.3)*.06);let _=n[s.head];if(this.ball[0].p.set(0,7.98,7.62).applyMatrix4(_),this.ball[1].p.set(0,7.72,7.2).applyMatrix4(_),this.head.set(0,7.85,7.85).applyMatrix4(_),this.face=this.head,this.out>.05){for(let x of this.hair)x.step(t,this.ball);this.tong.step(t)}else for(let x of[...this.hair,this.tong])x.fresh=1,x.step(t);this.src[0].copy(this.tong.P[5]),this.src[1].set(.1,7.26,7.88).applyMatrix4(n[s.jaw]),this.src[2].set(-.1,7.26,7.88).applyMatrix4(n[s.jaw]),this.glow(t,this.head.x,Math.min(this.head.y,2),this.head.z),this.push()}};var mf={nv:40913,nt:79998,bones:[["n0",-1,[0,0,-0],[0,-1.2,-0]],["n1",0,[0,-1.2,-0],[0,-2.4,-0]],["n2",1,[0,-2.4,-0],[0,-3.6,-0]],["n3",2,[0,-3.6,-0],[0,-4.8,-0]],["n4",3,[0,-4.8,-0],[0,-6,-0]],["n5",4,[0,-6,-0],[0,-7.2,-0]],["n6",5,[0,-7.2,-0],[0,-8.4,-0]],["n7",6,[0,-8.4,-0],[0,-9.6,-0]],["n8",7,[0,-9.6,-0],[0,-10.8,-0]],["n9",8,[0,-10.8,-0],[0,-12,-0]],["n10",9,[0,-12,-0],[0,-13.2,-0]],["n11",10,[0,-13.2,-0],[0,-14.4,-0]],["n12",11,[0,-14.4,-0],[0,-15.6,-0]],["n13",12,[0,-15.6,-0],[0,-16.8,-0]],["n14",13,[0,-16.8,-0],[0,-18,-0]],["n15",14,[0,-18,-0],[0,-19.2,-0]],["n16",15,[0,-19.2,-0],[0,-20.4,-0]],["n17",16,[0,-20.4,-0],[0,-21.6,-0]],["n18",17,[0,-21.6,-0],[0,-22.8,-0]],["n19",18,[0,-22.8,-0],[0,-24,-0]],["head",19,[0,-24,-0],[0,-25.7,-0]],["jL",20,[-.22,-24.55,.05],[-.3,-25.75,.1]],["jR",20,[.22,-24.55,.05],[.3,-25.75,.1]],["a00",19,[.2102,-23.4,-.065],[1.0222,-23.4,-.3162]],["a01",23,[1.0222,-23.4,-.3162],[1.8342,-23.4,-.5674]],["a02",24,[1.8342,-23.4,-.5674],[2.6463,-23.4,-.8186]],["a03",25,[2.6463,-23.4,-.8186],[3.4583,-23.4,-1.0698]],["a04",26,[3.4583,-23.4,-1.0698],[4.2704,-23.4,-1.321]],["a05",27,[4.2704,-23.4,-1.321],[5.0824,-23.4,-1.5722]],["a06",28,[5.0824,-23.4,-1.5722],[5.8944,-23.4,-1.8234]],["a07",29,[5.8944,-23.4,-1.8234],[6.7065,-23.4,-2.0746]],["f000",30,[6.8578,-23.4,-2.0227],[7.3876,-23.4,-1.8412]],["f001",31,[7.3876,-23.4,-1.8412],[7.9836,-23.4,-1.6371]],["f010",30,[6.8658,-23.4,-2.0889],[7.4235,-23.4,-2.1393]],["f011",33,[7.4235,-23.4,-2.1393],[8.051,-23.4,-2.1959]],["f020",30,[6.8461,-23.4,-2.1527],[7.3348,-23.4,-2.426]],["f021",35,[7.3348,-23.4,-2.426],[7.8847,-23.4,-2.7336]],["f030",30,[6.8021,-23.4,-2.2028],[7.1369,-23.4,-2.6517]],["f031",37,[7.1369,-23.4,-2.6517],[7.5135,-23.4,-3.1567]],["a10",18,[-.1622,-22.2,-.1486],[-.789,-22.2,-.7227]],["a11",39,[-.789,-22.2,-.7227],[-1.4158,-22.2,-1.2969]],["a12",40,[-1.4158,-22.2,-1.2969],[-2.0426,-22.2,-1.871]],["a13",41,[-2.0426,-22.2,-1.871],[-2.6694,-22.2,-2.4452]],["a14",42,[-2.6694,-22.2,-2.4452],[-3.2961,-22.2,-3.0193]],["a15",43,[-3.2961,-22.2,-3.0193],[-3.9229,-22.2,-3.5935]],["a16",44,[-3.9229,-22.2,-3.5935],[-4.5497,-22.2,-4.1676]],["a17",45,[-4.5497,-22.2,-4.1676],[-5.1765,-22.2,-4.7418]],["f100",46,[-5.2082,-22.2,-4.8986],[-5.319,-22.2,-5.4475]],["f101",47,[-5.319,-22.2,-5.4475],[-5.4437,-22.2,-6.0651]],["f110",46,[-5.2694,-22.2,-4.872],[-5.5944,-22.2,-5.3281]],["f111",49,[-5.5944,-22.2,-5.3281],[-5.96,-22.2,-5.8411]],["f120",46,[-5.3144,-22.2,-4.8229],[-5.7971,-22.2,-5.1067]],["f121",51,[-5.7971,-22.2,-5.1067],[-6.3402,-22.2,-5.4261]],["f130",46,[-5.3355,-22.2,-4.7596],[-5.892,-22.2,-4.8219]],["f131",53,[-5.892,-22.2,-4.8219],[-6.5181,-22.2,-4.8921]],["a20",17,[-.0464,-21,.2151],[-.2256,-21,1.046]],["a21",55,[-.2256,-21,1.046],[-.4047,-21,1.8769]],["a22",56,[-.4047,-21,1.8769],[-.5839,-21,2.7078]],["a23",57,[-.5839,-21,2.7078],[-.7631,-21,3.5387]],["a24",58,[-.7631,-21,3.5387],[-.9423,-21,4.3696]],["a25",59,[-.9423,-21,4.3696],[-1.1214,-21,5.2005]],["a26",60,[-1.1214,-21,5.2005],[-1.3006,-21,6.0314]],["a27",61,[-1.3006,-21,6.0314],[-1.4798,-21,6.8623]],["f200",62,[-1.5992,-21,6.9688],[-2.0171,-21,7.3416]],["f201",63,[-2.0171,-21,7.3416],[-2.4872,-21,7.7609]],["f210",62,[-1.5454,-21,7.0082],[-1.7749,-21,7.519]],["f211",65,[-1.7749,-21,7.519],[-2.0332,-21,8.0936]],["f220",62,[-1.4802,-21,7.0223],[-1.4815,-21,7.5823]],["f221",67,[-1.4815,-21,7.5823],[-1.483,-21,8.2123]],["f230",62,[-1.4149,-21,7.0085],[-1.1878,-21,7.5204]],["f231",69,[-1.1878,-21,7.5204],[-.9323,-21,8.0962]],["a30",16,[.0482,-19.8,-.2147],[.2343,-19.8,-1.044]],["a31",71,[.2343,-19.8,-1.044],[.4205,-19.8,-1.8734]],["a32",72,[.4205,-19.8,-1.8734],[.6066,-19.8,-2.7028]],["a33",73,[.6066,-19.8,-2.7028],[.7928,-19.8,-3.5321]],["a34",74,[.7928,-19.8,-3.5321],[.979,-19.8,-4.3615]],["a35",75,[.979,-19.8,-4.3615],[1.1651,-19.8,-5.1908]],["a36",76,[1.1651,-19.8,-5.1908],[1.3513,-19.8,-6.0202]],["a37",77,[1.3513,-19.8,-6.0202],[1.5374,-19.8,-6.8496]],["f300",78,[1.6577,-19.8,-6.9551],[2.0787,-19.8,-7.3243]],["f301",79,[2.0787,-19.8,-7.3243],[2.5524,-19.8,-7.7397]],["f310",78,[1.6042,-19.8,-6.995],[1.8381,-19.8,-7.5038]],["f311",81,[1.8381,-19.8,-7.5038],[2.1012,-19.8,-8.0762]],["f320",78,[1.5392,-19.8,-7.0096],[1.5452,-19.8,-7.5695]],["f321",83,[1.5452,-19.8,-7.5695],[1.552,-19.8,-8.1995]],["f330",78,[1.4738,-19.8,-6.9964],[1.251,-19.8,-7.5101]],["f331",85,[1.251,-19.8,-7.5101],[1.0003,-19.8,-8.0881]],["a40",15,[-.2096,-18.6,.0668],[-1.0195,-18.6,.3248]],["a41",87,[-1.0195,-18.6,.3248],[-1.8294,-18.6,.5828]],["a42",88,[-1.8294,-18.6,.5828],[-2.6393,-18.6,.8408]],["a43",89,[-2.6393,-18.6,.8408],[-3.4492,-18.6,1.0988]],["a44",90,[-3.4492,-18.6,1.0988],[-4.2591,-18.6,1.3568]],["a45",91,[-4.2591,-18.6,1.3568],[-5.069,-18.6,1.6148]],["a46",92,[-5.069,-18.6,1.6148],[-5.8789,-18.6,1.8729]],["a47",93,[-5.8789,-18.6,1.8729],[-6.6888,-18.6,2.1309]],["f400",94,[-6.8406,-18.6,2.0803],[-7.3719,-18.6,1.9033]],["f401",95,[-7.3719,-18.6,1.9033],[-7.9696,-18.6,1.7042]],["f410",94,[-6.848,-18.6,2.1466],[-7.4053,-18.6,2.2016]],["f411",97,[-7.4053,-18.6,2.2016],[-8.0323,-18.6,2.2635]],["f420",94,[-6.8278,-18.6,2.2101],[-7.3142,-18.6,2.4876]],["f421",99,[-7.3142,-18.6,2.4876],[-7.8614,-18.6,2.7998]],["f430",94,[-6.7834,-18.6,2.2599],[-7.1144,-18.6,2.7116]],["f431",101,[-7.1144,-18.6,2.7116],[-7.4867,-18.6,3.2198]],["a50",13,[.1635,-16.2,.1472],[.7951,-16.2,.7161]],["a51",103,[.7951,-16.2,.7161],[1.4266,-16.2,1.2849]],["a52",104,[1.4266,-16.2,1.2849],[2.0582,-16.2,1.8538]],["a53",105,[2.0582,-16.2,1.8538],[2.6898,-16.2,2.4226]],["a54",106,[2.6898,-16.2,2.4226],[3.3214,-16.2,2.9915]],["a55",107,[3.3214,-16.2,2.9915],[3.953,-16.2,3.5604]],["a56",108,[3.953,-16.2,3.5604],[4.5846,-16.2,4.1292]],["a57",109,[4.5846,-16.2,4.1292],[5.2162,-16.2,4.6981]],["f500",110,[5.2492,-16.2,4.8546],[5.3646,-16.2,5.4026]],["f501",111,[5.3646,-16.2,5.4026],[5.4945,-16.2,6.0191]],["f510",110,[5.3101,-16.2,4.8276],[5.639,-16.2,5.2809]],["f511",113,[5.639,-16.2,5.2809],[6.0089,-16.2,5.7908]],["f520",110,[5.3548,-16.2,4.778],[5.8399,-16.2,5.0578]],["f521",115,[5.8399,-16.2,5.0578],[6.3856,-16.2,5.3726]],["f530",110,[5.3753,-16.2,4.7145],[5.9324,-16.2,4.7722]],["f531",117,[5.9324,-16.2,4.7722],[6.559,-16.2,4.8371]],["v00",19,[.2369,-23.16,-.2439],[.2369,-23.78,-.2439]],["v01",119,[.2369,-23.78,-.2439],[.2369,-24.4,-.2439]],["v02",120,[.2369,-24.4,-.2439],[.2369,-25.02,-.2439]],["v03",121,[.2369,-25.02,-.2439],[.2369,-25.64,-.2439]],["v04",122,[.2369,-25.64,-.2439],[.2369,-26.26,-.2439]],["v10",18,[-.3394,-21.96,.0198],[-.3394,-22.58,.0198]],["v11",124,[-.3394,-22.58,.0198],[-.3394,-23.2,.0198]],["v12",125,[-.3394,-23.2,.0198],[-.3394,-23.82,.0198]],["v13",126,[-.3394,-23.82,.0198],[-.3394,-24.44,.0198]],["v14",127,[-.3394,-24.44,.0198],[-.3394,-25.06,.0198]],["v20",17,[.2637,-20.76,.2146],[.2637,-21.38,.2146]],["v21",129,[.2637,-21.38,.2146],[.2637,-22,.2146]],["v22",130,[.2637,-22,.2146],[.2637,-22.62,.2146]],["v23",131,[.2637,-22.62,.2146],[.2637,-23.24,.2146]],["v24",132,[.2637,-23.24,.2146],[.2637,-23.86,.2146]],["v30",15,[-.0495,-18.36,-.3364],[-.0495,-18.98,-.3364]],["v31",134,[-.0495,-18.98,-.3364],[-.0495,-19.6,-.3364]],["v32",135,[-.0495,-19.6,-.3364],[-.0495,-20.22,-.3364]],["v33",136,[-.0495,-20.22,-.3364],[-.0495,-20.84,-.3364]],["v34",137,[-.0495,-20.84,-.3364],[-.0495,-21.46,-.3364]],["v40",13,[-.1907,-15.96,.2815],[-.1907,-16.58,.2815]],["v41",139,[-.1907,-16.58,.2815],[-.1907,-17.2,.2815]],["v42",140,[-.1907,-17.2,.2815],[-.1907,-17.82,.2815]],["v43",141,[-.1907,-17.82,.2815],[-.1907,-18.44,.2815]],["v44",142,[-.1907,-18.44,.2815],[-.1907,-19.06,.2815]],["v50",11,[.3308,-13.56,-.0787],[.3308,-14.18,-.0787]],["v51",144,[.3308,-14.18,-.0787],[.3308,-14.8,-.0787]],["v52",145,[.3308,-14.8,-.0787],[.3308,-15.42,-.0787]],["v53",146,[.3308,-15.42,-.0787],[.3308,-16.04,-.0787]],["v54",147,[.3308,-16.04,-.0787],[.3308,-16.66,-.0787]],["v60",9,[-.2971,-11.16,-.1654],[-.2971,-11.78,-.1654]],["v61",149,[-.2971,-11.78,-.1654],[-.2971,-12.4,-.1654]],["v62",150,[-.2971,-12.4,-.1654],[-.2971,-13.02,-.1654]],["v63",151,[-.2971,-13.02,-.1654],[-.2971,-13.64,-.1654]],["v64",152,[-.2971,-13.64,-.1654],[-.2971,-14.26,-.1654]],["v70",7,[.1074,-8.76,.3226],[.1074,-9.38,.3226]],["v71",154,[.1074,-9.38,.3226],[.1074,-10,.3226]],["v72",155,[.1074,-10,.3226],[.1074,-10.62,.3226]],["v73",156,[.1074,-10.62,.3226],[.1074,-11.24,.3226]],["v74",157,[.1074,-11.24,.3226],[.1074,-11.86,.3226]]]};var ui=49,fi=10,_n=20,th=1.2,f_=_n*th,ua=23.3,jl=.85,kt=X(),Yt=X(),wi=X(),gf=X(),Ms=X(),Ql=X(0,1,0),bs=X(0,-1,0),ir=We(),xf=new Fe,w0=()=>so("vine",mf),eh=class extends vs{constructor(t,e){super(t,mf,e,3);let i=this.ix;this.nk=Array.from({length:_n},(n,s)=>i["n"+s]),this.inv=this.nk.map(n=>Le(bs,X(0,0,1),this.A[n],We()).invert()),this.hinv=Le(bs,X(0,0,1),this.A[i.head],We()).invert(),this.P=Array.from({length:_n+1},()=>X()),this.arm=[0,1,2,3,4,5].map(n=>{let s=Array.from({length:8},(a,c)=>i[`a${n}${c}`]),o=X().subVectors(this.E[s[7]],this.A[s[0]]).normalize();return{k:n,i:s,dir:o,par:this.B[s[0]][1],inv:s.map(a=>Le(o,Ql,this.A[a],We()).invert()),P:Array.from({length:9},()=>X()),g:X(),from:X(),to:X(),n:X(0,1,0),t:1,hold:9,up:X(0,1,0),curl:.3,f:[0,1,2,3].map(a=>({i:[i[`f${n}${a}0`],i[`f${n}${a}1`]],ax:X().crossVectors(Ql,X().subVectors(this.E[i[`f${n}${a}0`]],this.A[i[`f${n}${a}0`]])).normalize()}))}}),this.vn=[0,1,2,3,4,5,6,7].map(n=>{let s=[0,1,2,3,4].map(o=>i[`v${n}${o}`]);return new er(this,s,this.B[s[0]][1],{stiff:.02,drag:.975})}),this.dr=new _s(t,10),this.src=[X(),X()],this.hp=X(),this.hv=X(),this.hq=new Fe,this.out=11,this.say=["\u041B\u043E\u0437\u0430 \u043F\u043E\u0434\u043D\u044F\u043B\u0430 \u0442\u0435\u0431\u044F \u043D\u0430\u0432\u0435\u0440\u0445","\u041E\u043D\u0430 \u0441\u043B\u0435\u043F\u0430\u044F \u0438 \u0447\u0443\u0432\u0441\u0442\u0432\u0443\u0435\u0442 \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0435. \u041A\u043E\u0433\u0434\u0430 \u0441\u043F\u0443\u0441\u043A\u0430\u0435\u0442\u0441\u044F, \u0437\u0430\u043C\u0440\u0438 \u0438 \u043D\u0435 \u0441\u0432\u0435\u0442\u0438 \u043D\u0430 \u043D\u0435\u0451. \u041D\u0430 \u0434\u043D\u0435 \u043A\u043E\u043B\u043E\u0434\u0446\u0430 \u043F\u043E\u0434 \u043A\u0430\u0440\u043D\u0438\u0437\u043E\u043C \u043D\u0435 \u0434\u043E\u0441\u0442\u0430\u0451\u0442. \u0412\u0441\u043F\u044B\u0448\u043A\u0430 \u0437\u0430\u0441\u0442\u0430\u0432\u043B\u044F\u0435\u0442 \u0435\u0451 \u0440\u0430\u0437\u0436\u0430\u0442\u044C \u0440\u0443\u043A\u0443."],this.reset()}reset(){this.act="high",this.at=0,this.al=0,this.mv=0,this.cool=6,this.menace=this.gaze=0,this.hp.set(ui,13,fi),this.hv.set(0,0,0),this.out=11,this.fresh=1,this.dr.clear(),this.show(0)}go(t){this.act=t,this.at=0}hear(t,e,i,n){this.on&&this.zone&&n>=9&&(this.al=Math.min(1.2,this.al+(n>=20?.4:n>=14?.1:.05)))}blind(){if(!this.on||this.hp.distanceTo(this.G.eye)>15)return!1;let t=this.G.snd;return t.clip("shriek",this.head,1.5,.55),t.clip("crack",this.head,1.2,.5),this.go("back"),this.al=0,this.cool=26,!0}update(t){let e=this.G,i=e.p,n=e.g,s=e.snd,o=e.mode==="play";if(this.at+=t,Math.hypot(i.x-ui,i.z-fi)>25||i.x<36){this.on&&this.reset();return}this.on||(this.show(1),this.fresh=1);let c=this.zone=i.x>38.9&&i.x<59.1&&i.z>-.2&&i.z<20.2&&i.y<5.2,l=i.y<-2,h=n.on&&["hunt","reach","grab"].includes(n.act);if(this.cool=Math.max(0,this.cool-t),o&&c&&!i.hide){let y=i.sp<.25?-.15:i.sp>3.6?.5:i.duck>.5?.045:.13;kt.subVectors(this.head,e.eye);let m=kt.length();e.torch&&m<24&&kt.divideScalar(m).dot(e.td)>.955&&(y+=.24),this.al=de(this.al+t*y,0,1.2)}else this.al=Math.max(0,this.al-t*.25);(this.cool>0||h)&&(this.al=Math.min(this.al,.3));let u=this.act,f=1.6,d=3.2;Ms.set(ui+Math.sin(e.t*.21)*1.2,13+Math.sin(e.t*.33)*.8,fi+Math.cos(e.t*.17)*1.2),kt.set(i.x-ui,0,i.z-fi);let g=kt.length()||1;if(kt.divideScalar(g),u==="high")this.menace=0,o&&c&&Math.random()<t*.16&&s.clip("creak",this.head,1.3,.36+Math.random()*.12),this.al>.36&&(this.go("look"),s.clip("creak",this.head,2,.4),s.at("rustle",this.head,2.4),n.act==="away"&&(n.cool=Math.max(n.cool,20)),this.told||(this.told=1,e.tip("\u0417\u0430\u043C\u0440\u0438. \u041E\u043D\u0430 \u0441\u043B\u0435\u043F\u0430\u044F \u0438 \u0447\u0443\u0432\u0441\u0442\u0432\u0443\u0435\u0442 \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0435")));else if(u==="look")this.menace=.35,f=3,Ms.set(ui+kt.x*Math.min(g,6)*.75,l?1.5:6.4,fi+kt.z*Math.min(g,6)*.75),Math.random()<t*.8&&s.at("rustle",this.head,1.4),this.al>.8&&this.at>1.2&&(this.go("near"),s.clip("growl",this.head,1.5,.6),e.seen(),this.mv=0),(this.al<.06&&this.at>5||!c)&&(this.go("back"),this.cool=5);else if(u==="near"||u==="lash"){f=6,d=5,this.menace=.9;let y=l?5.6:7.7,m=Math.max(0,g-2.3)/g;Ms.set(ui+de((i.x-ui)*m,-y,y),l?Math.max(-3.9,i.y+2.9):i.y+2.75+Math.sin(e.t*1.1)*.2,fi+de((i.z-fi)*m,-y,y)),Ms.x+=Math.sin(e.t*.8)*.3,Ms.z+=Math.cos(e.t*.67)*.3;let p=this.hp.distanceTo(Ms)<1.3;if(u==="near")p&&!this.got&&(this.got=1,this.at=0,this.mv=0,s.clip("breath",this.head,1.8,.55)),!p&&this.at<4&&(this.got=0),this.got&&o&&(this.mv=de(this.mv+t*(i.sp>3.4?2.4:i.sp>.3?i.duck>.5?.5:1.15:-.12),0,3),(this.bt=(this.bt||0)-t)<=0&&(this.bt=2.3,s.clip(Math.random()<.6?"breath":"gurgle",this.head,1.5,.5+Math.random()*.15)),this.mv>.95&&c&&this.at>.5?(this.go("lash"),s.clip("shriek",this.head,1.5,.6),s.play("cast",3)):this.at>6.5&&(this.go("back"),this.al=0,this.cool=22,s.clip("creak",this.head,1.5,.45))),!c&&this.at>1&&(this.go("back"),this.cool=9);else{let v=this.arm[0].P[8];this.at>.22&&v.distanceTo(Yt.set(i.x,e.eye.y-.35,i.z))<1.1&&o?(this.go("hoist"),e.mode="dying",e.killer=this,i.hide=null,e.hold=null,this.p0=X(i.x,i.y,i.z),s.play("scream",1),s.clip("crack",null,1.2,.6),e.pulse("scare",1.6)):this.at>1.1&&(this.go("near"),this.got=1,this.mv=.3)}}else if(u==="hoist"){this.menace=1,f=5,d=4;let y=bi((this.at-.25)/2.2);if(Ms.set(ui+(this.p0.x-ui)*.5,this.p0.y+3+y*6,fi+(this.p0.z-fi)*.5),e.mode==="dying"){kt.subVectors(this.p0,X(ui,this.p0.y,fi)).setY(0).normalize(),Yt.copy(this.head).addScaledVector(kt,1.35),Yt.y-=1.85;let m=Math.min(1,t*(1.4+this.at*2));this.at>.25&&(i.x+=(Yt.x-i.x)*m,i.y+=(Yt.y-i.y)*m,i.z+=(Yt.z-i.z)*m),Math.random()<t*5&&(s.clip("crack",null,.8,.5+Math.random()*.4),e.pulse("hit",.6)),this.at>2.7&&e.dead()}else this.at>4&&this.go("back")}else f=3.4,this.menace=Math.max(0,this.menace-t*.4),this.at>3.5&&this.go("high");this.gaze=(u==="near"||u==="lash")&&o&&this.hp.distanceTo(e.eye)<7?1:0,this.pose(t,Ms,f,d,l),this.dr.update(t,this.src,this.gaze?1.6:.15)}pose(t,e,i,n,s){let o=this.G,a=this.W,c=this.ix,l=o.t,h=this.P,u=o.eye,f=o.world,d=this.fresh,g=["near","lash","hoist"].includes(this.act),y=s&&g?ua-4:ua;this.oy=d?ua:(this.oy??ua)+de(y-(this.oy??ua),-t*1.8,t*1.8);let m=this.oy;kt.subVectors(e,this.hp);let p=kt.length(),v=i;Yt.copy(kt).multiplyScalar(Math.min(v,p*2.2)/(p||1)),this.hv.lerp(Yt,Math.min(1,t*n)),this.hp.addScaledVector(this.hv,t);let _=this.act==="near"||this.act==="lash"||this.act==="hoist"||this.act==="look",x=Math.min(f_,Math.hypot(this.hp.x-ui,this.hp.y-m,this.hp.z-fi)+1.1);this.out+=de(x-this.out,-t*5,t*9),d&&(this.out=x),kt.subVectors(u,this.hp);let M=wi.copy(kt).setY(0);if(M.lengthSq()<.05&&M.set(0,0,1),M.normalize(),_){M.copy(kt).normalize();let L=bs.dot(M);Yt.copy(bs).addScaledVector(M,-L),Yt.lengthSq()<.04&&Yt.set(ui-this.hp.x,.1,fi-this.hp.z),Yt.normalize().addScaledVector(M,this.act==="lash"||this.act==="hoist"?.42:.26).normalize()}else Yt.set(Math.sin(l*.4)*.3,-1,Math.cos(l*.31)*.3).normalize(),M.set(Math.sin(l*.15),0,Math.cos(l*.15));Le(Yt,M,gf.set(0,0,0),ir),xf.setFromRotationMatrix(ir).multiply(new Fe().setFromAxisAngle(gf.set(0,0,1),Math.sin(l*.53)*(_?.45:.2))),d?this.hq.copy(xf):this.hq.slerp(xf,Math.min(1,t*2.6));let S=gf.set(0,0,1).applyQuaternion(this.hq),T=this.hp.x-S.x*.9,E=this.hp.y-S.y*.9,w=this.hp.z-S.z*.9,b=0,C=[];for(let L=0;L<=_n;L++){let z=this.out-(_n-L)*th;if(C[L]=z,z<0){let F=3.3*bi(-z/5),O=z/3.1+l*.03;h[L].set(ui+Math.cos(O)*F,m+.1+Math.sin(z*1.3+l*.4)*.25,fi+Math.sin(O)*F),b=L+1}else{let F=z/this.out;kt.set(ui+(T-ui)*F,m+(E-m)*F,fi+(w-fi)*F);let O=Math.sin(F*Math.PI)*.62;kt.x+=Math.sin(F*7-l*.8)*O,kt.z+=Math.cos(F*6.1-l*.67)*O,d||C[L-1]<0?h[L].copy(kt):h[L].lerp(kt,Math.min(1,t*3))}}for(let L=0;L<8;L++){h[_n].set(T,E,w);for(let z=_n-1;z>=b;z--)kt.subVectors(h[z],h[z+1]).setLength(th),h[z].copy(h[z+1]).add(kt);for(let z=b;z<=_n;z++){let F=z===b?C[b]:th;z===b?wi.set(ui,m,fi):wi.copy(h[z-1]),kt.subVectors(h[z],wi),kt.lengthSq()<1e-8&&kt.copy(bs),h[z].copy(wi).addScaledVector(kt.normalize(),F)}}Yt.set(0,0,1);for(let L=0;L<_n;L++)kt.subVectors(h[L+1],h[L]).normalize(),Yt.addScaledVector(kt,-Yt.dot(kt)),Yt.lengthSq()<1e-4&&Yt.set(kt.y,-kt.x,.1),Yt.normalize(),a[this.nk[L]].multiplyMatrices(Le(kt,Yt,h[L],ir),this.inv[L]);a[c.head].makeRotationFromQuaternion(this.hq).setPosition(h[_n]).multiply(this.hinv);let P=this.act==="near"?.28+Math.sin(l*2.2)*.1:this.act==="lash"||this.act==="hoist"?.75+Math.sin(l*17)*.12:.05;this.jw=(this.jw||0)+(P-(this.jw||0))*Math.min(1,t*6),this.set(c.jL,0,0,-this.jw),this.set(c.jR,0,0,this.jw),this.head.set(0,-24.9,.25).applyMatrix4(a[c.head]),this.src[0].set(.12,-25.5,.1).applyMatrix4(a[c.head]),this.src[1].set(-.1,-25.4,.1).applyMatrix4(a[c.head]);for(let L of this.arm)this.limb(L,t,d);for(let L of this.vn)d&&(L.fresh=1),L.step(t);this.fresh=0,this.glow(t,this.hp.x,this.hp.y>6?-7:Math.max(-7,this.hp.y-2),this.hp.z),this.push()}limb(t,e,i){let n=this.G,s=this.W,o=n.world,a=n.t,c=t.k,l=t.P,h=this.act,u=n.eye,f=kt.copy(this.A[t.i[0]]).applyMatrix4(s[t.par]).clone(),d=0,g=X().subVectors(u,this.head).setY(0).normalize(),y=X(g.z,0,-g.x);if((h==="near"||h==="lash"||h==="hoist")&&c<2){d=1;let _=c?-1:1,x=Math.sin(a*23+c)*.02;Yt.copy(u).addScaledVector(y,_*(.62+Math.sin(a*1.3+c*2)*.16)).addScaledVector(g,-.25+Math.sin(a*.9+c)*.2),Yt.y+=-.15+Math.sin(a*1.1+c*1.7)*.28+x,h==="lash"&&c===0&&Yt.copy(u).addScaledVector(g,this.at<.16?-1.6:.05).setY(u.y-.35),h==="hoist"&&Yt.copy(u).addScaledVector(y,_*.34).setY(u.y-.5);let M=h==="near"?4.5:16;wi.subVectors(Yt,t.g);let S=wi.length();t.g.addScaledVector(wi,Math.min(1,e*M/Math.max(S,.25))),t.up.lerp(Ql,e*4),t.t=1,t.hold=0}else{t.hold-=e;let _=t.g.distanceTo(f);if(t.t>=1&&(t.hold<=0||_>6.7)&&!this.arm.some(x=>x!==t&&x.t<1&&Math.random()<.7)){let x=Math.atan2(t.dir.x,t.dir.z)+(Math.random()-.5)*.9;Yt.set(Math.sin(x),-.05-Math.random()*.75,Math.cos(x)).normalize();let M=o.first(f,Yt,6.5);t.from.copy(t.g),M?(t.to.copy(M.point),t.n.copy(M.face.normal),t.n.dot(Yt)>0&&t.n.negate(),t.to.addScaledVector(t.n,.06),t.fix=1):(t.to.copy(f).addScaledVector(Yt,5.2),t.n.set(0,1,0),t.fix=0),t.t=0,t.hold=4+Math.random()*6}if(t.t<1){t.t=Math.min(1,t.t+e*1.5);let x=bi(t.t);t.g.lerpVectors(t.from,t.to,x),t.g.y+=Math.sin(x*Math.PI)*.9,t.up.lerp(t.n,Math.min(1,e*8)),t.t>=1&&t.fix&&(n.snd.clip("creak",t.g,.7,.5+Math.random()*.3),n.snd.at("thud",t.g,.8))}else t.fix||t.g.lerp(wi.copy(f).addScaledVector(t.dir,3.4+Math.sin(a*.5+c)).addScaledVector(bs,3.6+Math.sin(a*.37+c*2)),Math.min(1,e*.9))}if(i){t.g.copy(f).addScaledVector(t.dir,4).addScaledVector(bs,3),t.hold=Math.random()*2,t.t=1,t.fix=0;for(let _=0;_<9;_++)l[_].copy(f).addScaledVector(t.dir,_*jl*.8).addScaledVector(bs,_*_*.06)}for(let _=1;_<8;_++){let x=_/8;l[_].addScaledVector(t.dir,e*1.6*(1-x)),l[_].y+=e*(d?1.1:x<.4?.8:-.9),l[_].x+=Math.sin(a*1.7+_+c)*e*.25,l[_].z+=Math.cos(a*1.5+_*1.2+c)*e*.25}wi.subVectors(t.g,f);let m=jl*8*.985;wi.length()>m&&wi.setLength(m),wi.add(f);for(let _=0;_<6;_++){l[8].copy(wi);for(let x=7;x>=0;x--)kt.subVectors(l[x],l[x+1]).setLength(jl),l[x].copy(l[x+1]).add(kt);l[0].copy(f);for(let x=1;x<9;x++)kt.subVectors(l[x],l[x-1]).setLength(jl),l[x].copy(l[x-1]).add(kt)}Yt.copy(Ql);for(let _=0;_<8;_++)kt.subVectors(l[_+1],l[_]).normalize(),_===7&&Yt.lerp(t.up,.8),Yt.addScaledVector(kt,-Yt.dot(kt)),Yt.lengthSq()<1e-4&&Yt.set(-kt.y,kt.x,.1),Yt.normalize(),s[t.i[_]].multiplyMatrices(Le(kt,Yt,l[_],ir),t.inv[_]),Yt.set(ir.elements[4],ir.elements[5],ir.elements[6]);let v=h==="hoist"&&c<2?1.05:d?.25+Math.sin(a*6+c)*.18:t.fix&&t.t>=1?.55:.35;t.curl+=(v-t.curl)*Math.min(1,e*9),t.f.forEach((_,x)=>{let M=t.curl+Math.sin(a*3.1+x*1.3+c)*.1;this.axis(_.i[0],_.ax,M*.8),this.axis(_.i[1],_.ax,M*1.15)})}};var Xn={nv:13187,nt:25174,bones:[["a_s",-1,[0,0,-.17],[0,0,.17]],["a_n",-1,[0,0,-.42],[0,0,-.4]],["a_l0",0,[-.19,.03,-0],[-.6,.44,-0]],["a_l1",2,[-.6,.44,-0],[-1.02,-.42,-0]],["a_l2",3,[-1.02,-.42,-0],[-1.36,-.47,-0]],["a_r0",0,[.19,.03,-0],[.6,.44,-0]],["a_r1",5,[.6,.44,-0],[1.02,-.42,-0]],["a_r2",6,[1.02,-.42,-0],[1.36,-.47,-0]],["b_s",-1,[6,0,-.17],[6,0,.17]],["b_n",-1,[6,0,-.42],[6,0,-.4]],["b_l0",8,[5.81,.03,-0],[5.4,.44,-0]],["b_l1",10,[5.4,.44,-0],[4.98,-.42,-0]],["b_l2",11,[4.98,-.42,-0],[4.64,-.47,-0]],["b_r0",8,[6.19,.03,-0],[6.6,.44,-0]],["b_r1",13,[6.6,.44,-0],[7.02,-.42,-0]],["b_r2",14,[7.02,-.42,-0],[7.36,-.47,-0]],["c_s",-1,[12,0,-.17],[12,0,.17]],["c_n",-1,[12,0,-.42],[12,0,-.4]],["c_l0",16,[11.81,.03,-0],[11.4,.44,-0]],["c_l1",18,[11.4,.44,-0],[10.98,-.42,-0]],["c_l2",19,[10.98,-.42,-0],[10.64,-.47,-0]],["c_r0",16,[12.19,.03,-0],[12.6,.44,-0]],["c_r1",21,[12.6,.44,-0],[13.02,-.42,-0]],["c_r2",22,[13.02,-.42,-0],[13.36,-.47,-0]],["d_s",-1,[18,0,-.17],[18,0,.17]],["d_n",-1,[18,0,-.42],[18,0,-.4]],["d_l0",24,[17.81,.03,-0],[17.4,.44,-0]],["d_l1",26,[17.4,.44,-0],[16.98,-.42,-0]],["d_l2",27,[16.98,-.42,-0],[16.64,-.47,-0]],["d_r0",24,[18.19,.03,-0],[18.6,.44,-0]],["d_r1",29,[18.6,.44,-0],[19.02,-.42,-0]],["d_r2",30,[19.02,-.42,-0],[19.36,-.47,-0]],["t_s",-1,[24,0,-.17],[24,0,.17]],["t_n",-1,[24,0,-.42],[24,0,-.4]],["h_h",-1,[30,0,-0],[30,.02,.62]],["h_n",-1,[30,0,-.3],[30,0,-.28]],["h_j",34,[30,-.13,.12],[30,-.24,.66]],["h_l0",34,[29.8,-.06,.06],[29.56,-.05,.44]],["h_l1",37,[29.56,-.05,.44],[29.93,-.08,.96]],["h_r0",34,[30.2,-.06,.06],[30.44,-.05,.44]],["h_r1",39,[30.44,-.05,.44],[30.07,-.08,.96]]],kit:{a:[0,1595,0,3080,2500],b:[1595,3446,3080,6608,5580],c:[3446,5569,6608,10584,9108],d:[5569,7420,10584,14112,13084],t:[7420,8224,14112,15630,15210],h:[8224,13187,15630,25174,23130]},org:{a:[0,0,0],b:[6,0,0],c:[12,0,0],d:[18,0,0],t:[24,0,0],h:[30,0,0]}};var oo=[[[24.6,-30],[49,-30],[49,-1.6]],[[-15,-9.2],[-15,16.2],[5.6,16.2]]].map(r=>{let t=[0];for(let e=1;e<r.length;e++)t.push(t[e-1]+Math.hypot(r[e][0]-r[e-1][0],r[e][1]-r[e-1][1]));return{p:r,l:t,L:t[t.length-1]}}),p_=1.9,ih=X(0,1,0),m_=X(0,0,1),nh=20,g_=6,x_=.42,yf=.47,T0=1.5,sh=.52,fa=.1,pa=8,y_=1.5,ma=5,v_=Array.from({length:ma*2+1},(r,t)=>Math.exp(-((t-ma)**2)/11)),__=Array.from({length:pa*2+1},(r,t)=>Math.exp(-((t-pa)**2)/26)),gi=X(),Yn=X(),be=X(),Me=X(),rh=X(),vf=X(),nr=X(),Yi=We(),M_=X(),b_=X(),S_=X(),w_=X(),T_=X(),Te={p:X(),n:X()},Mn={p:X(),n:X()},sr=(()=>{let r=[{k:"h",d:0,s:1.05}],t="acbadcabdc",e=.36;for(let i=0;i<nh+g_;i++){let n=i<nh,s=n?.84+.2*Math.sin(Math.min(1,(i+1)/7)*Math.PI/2)-.36*Math.max(0,(i-9)/(nh-9))**1.4:.66-(i-nh)*.085;i&&(e+=x_*(s+r[r.length-1].s)/2),r.push({k:n?t[i%10]:"t",d:e,s,leg:n?i:-1})}return r})(),oh=sr[sr.length-1].d+.3,E0=async()=>{let r=await so("wall",Xn),t={p:r.attributes.position.array,n:r.attributes.normal.array,c:r.attributes.col.array,i:r.attributes.bi.array,w:r.attributes.bw.array,f:r.index.array},e=[],i=[],n=Object.fromEntries(Xn.bones.map((p,v)=>[p[0],v])),s=0,o=0;sr.forEach((p,v)=>{let _=Xn.org[p.k],x={},M=T=>[(T[0]-_[0])*p.s,(T[1]-_[1])*p.s,(T[2]-_[2])*p.s-p.d];Xn.bones.forEach((T,E)=>{T[0].startsWith(p.k+"_")&&!T[0].endsWith("_n")&&(x[E]=e.length,e.push([v+T[0].slice(1),T[1]<0?-1:x[T[1]],M(T[2]),M(T[3])]))}),i.push(x);let S=Xn.kit[p.k];s+=S[1]-S[0],o+=S[3]-S[2]}),sr.forEach((p,v)=>{let _=i[v+1];i[v][n[p.k+"_n"]]=_?_[n[sr[v+1].k+"_s"]]:i[v][n[p.k+"_s"]]});let a=new Float32Array(s*3),c=new Int8Array(s*4),l=new Uint8Array(s*4),h=new Uint8Array(s*4),u=new Uint8Array(s*4),f=new Uint32Array(o*3),d=[],g=0,y=0;sr.forEach((p,v)=>{let[_,x,M,S]=Xn.kit[p.k],T=Xn.org[p.k];for(let E=_;E<x;E++){let w=g+E-_;for(let b=0;b<3;b++)a[w*3+b]=(t.p[E*3+b]-T[b])*p.s-(b===2?p.d:0);for(let b=0;b<4;b++)c[w*4+b]=t.n[E*4+b],l[w*4+b]=t.c[E*4+b],u[w*4+b]=t.w[E*4+b],h[w*4+b]=t.w[E*4+b]?i[v][t.i[E*4+b]]:0}for(let E=M*3;E<S*3;E++)f[y+E-M*3]=t.f[E]-_+g;for(let E=M*3;E<Xn.kit[p.k][4]*3;E++)d.push(t.f[E]-_+g);g+=x-_,y+=(S-M)*3});let m=new Ie;m.setAttribute("position",new Ct(a,3)),m.setAttribute("normal",new Ct(c,4,!0)),m.setAttribute("col",new Ct(l,4,!0)),m.setAttribute("bi",new Ct(h,4)),m.setAttribute("bw",new Ct(u,4,!0)),m.setIndex(new Ct(f,1)),m.low=new Ie;for(let p of["position","bi","bw"])m.low.setAttribute(p,m.attributes[p]);return m.low.setIndex(new Ct(new Uint32Array(d),1)),m.J={bones:e,nv:s,nt:o},m},_f=(r,t,e,i)=>{let n=(s,o)=>{s=de(s,0,r.L);let a=1;for(;a<r.p.length-1&&s>r.l[a];)a++;let c=(s-r.l[a-1])/(r.l[a]-r.l[a-1]),l=r.p[a-1],h=r.p[a];return o.set(l[0]+(h[0]-l[0])*c,p_,l[1]+(h[1]-l[1])*c)};n(t-2.4,Yn),n(t+2.4,be),i.subVectors(be,Yn).normalize(),n(t,e).lerp(be.add(Yn).multiplyScalar(.5),.5)},da=(r,t,e)=>{let i=1e9,n=0;for(let s=1;s<r.p.length;s++){let o=r.p[s-1],a=r.p[s],c=a[0]-o[0],l=a[1]-o[1],h=c*c+l*l,u=de(((t-o[0])*c+(e-o[1])*l)/h,0,1),f=Math.hypot(t-o[0]-c*u,e-o[1]-l*u);f<i&&(i=f,n=r.l[s-1]+Math.sqrt(h)*u)}return[i,n]},ah=class extends vs{constructor(t,e){super(t,e.J,e,2);let i=this.ix;this.seg=sr.map((n,s)=>({...n,i:i[s+(n.k==="h"?"_h":"_s")],p:X(),n:X(0,1,0),f:X(0,0,1),x:X(1,0,0),up:0})),this.lg=this.seg.filter(n=>n.leg>=0).flatMap(n=>["l","r"].map((s,o)=>{let a=[0,1,2].map(h=>i[`${n.leg+1}_${s}${h}`]),c=a.map(h=>this.A[h]),l=o?1:-1;return{s:n,sd:l,i:a,o:(n.leg*.137+o*.5+10)%1,hip:X(c[0].x,c[0].y,c[0].z+n.d),l0:c[0].distanceTo(c[1]),l1:c[1].distanceTo(c[2]),inv:[0,1].map(h=>Le(gi.subVectors(this.E[a[h]],c[h]),m_,c[h],We()).invert()),h:Le(X(l,0,0),ih,c[2],We()).invert(),q:X(0,-90,0),F:[{i:null,p:X(),n:X()},{i:null,p:X(),n:X()}]}})),this.dr=new _s(t,8),this.src=[X()],this.sw3=X(),this.raw=[],this.mid=[],this.sm=[],this.nrm=X(0,1,0),this.pos=X(),this.ln=X(),this.cp=[X(),X(),X(),X()],this.cu=X(0,1,0),this.lut=Array.from({length:17},()=>({p:X(),l:0})),this.say=["\u041A\u043E\u0441\u0442\u044F\u043D\u0430\u044F \u043C\u043D\u043E\u0433\u043E\u043D\u043E\u0436\u043A\u0430 \u0441\u043D\u044F\u043B\u0430 \u0442\u0435\u0431\u044F","\u041E\u043D\u0430 \u043F\u043E\u043B\u0437\u0430\u0435\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u043F\u043E \u0441\u0442\u0435\u043D\u0430\u043C \u0438 \u043F\u043E\u0442\u043E\u043B\u043A\u0443 \u0438 \u0431\u043E\u0438\u0442\u0441\u044F \u043B\u0443\u0447\u0430. \u0414\u0435\u0440\u0436\u0438 \u0435\u0451 \u0432 \u0441\u0432\u0435\u0442\u0435 \u0444\u043E\u043D\u0430\u0440\u0438\u043A\u0430 \u0441\u0435\u043A\u0443\u043D\u0434\u0443, \u0438 \u043E\u043D\u0430 \u0443\u0439\u0434\u0451\u0442. \u041F\u0435\u0440\u0432\u044B\u0439 \u0443\u0434\u0430\u0440 \u0440\u0430\u043D\u0438\u0442, \u0432\u0442\u043E\u0440\u043E\u0439 \u043F\u043E\u0434\u0440\u044F\u0434 \u0441\u043C\u0435\u0440\u0442\u0435\u043B\u0435\u043D."],this.rails=oo,this.reset()}reset(){this.act="none",this.at=0,this.cool=12,this.menace=this.gaze=0,this.heat=0,this.ck=1,this.in=0,this.hurt=0,this.dr.clear(),this.show(0)}go(t){this.act=t,this.at=0}cast(t,e,i){_f(this.r,t,rh,nr),vf.set(nr.z,0,-nr.x),gi.copy(vf).multiplyScalar(Math.sin(e)).addScaledVector(ih,Math.cos(e));let n=this.G.world.first(rh,gi,6);return n?(i.p.copy(n.point),i.n.copy(n.face.normal),i.n.dot(gi)>0&&i.n.negate(),this.hm=n.face.a,n.distance):0}grow(t){let e=this.gd;for(let i=0;i<t;i++){let n=e.goal-e.s,s=e.run;s||(e.s<1?e.dir=1:e.s>this.r.L-1?e.dir=-1:Math.abs(n)>.8&&(e.dir=Math.sign(n)));let o=Math.atan2(de((e.f1-e.f)*1.7,-1.6,1.6)+Math.sin(e.l*1.25)*.38,e.dir),a=df(o-e.h);Math.abs(a)>2.3&&(a=-(Math.sign(e.f)||1)*(Math.sign(Math.cos(e.h))||1)*2),e.h+=de(a,-fa*1.25,fa*1.25),e.l+=fa;let c=de(e.s+Math.cos(e.h)*fa,0,this.r.L),l=de(e.f+Math.sin(e.h)*fa/de(e.R,1,3),-1.75,1.75);if(s&&c===e.s){e.end=1;return}e.s=c,e.f=l;let h={p:X(),n:X(),s:e.s,f:e.f,h:e.h,l:e.l,R:e.R},u=this.cast(e.s,e.f,h);u&&(e.R=h.R=u,this.raw.push(h),this.soft())}}soft(){let t=this.mean(this.raw,pa,__),e=this.mid,i=e[e.length-1],n=e[e.length-2];if(!t)return;if(i){let a=t.p.distanceTo(i.p);if(a<.03)return;if(n&&this.skip<9&&gi.subVectors(t.p,i.p).dot(Yn.subVectors(i.p,n.p))<.3*a*Yn.length()){this.skip++;return}}this.skip=0,e.push(t);let s=this.mean(e,ma,v_),o=this.sm[this.sm.length-1];s&&(o&&(s.l=o.l+s.p.distanceTo(o.p)),this.sm.push(s))}mean(t,e,i){let n=t.length-1-e;if(n<e)return null;let s={p:X(),n:X(),l:0,i:t[n]},o=0;for(let a=-e;a<=e;a++)s.p.addScaledVector(t[n+a].p,i[a+e]),s.n.addScaledVector(t[n+a].n,i[a+e]),o+=i[a+e];return s.p.divideScalar(o),s.n.normalize(),s}top(){return this.sm.length?this.sm[this.sm.length-1].l:0}plan(){let{raw:t,mid:e,sm:i,gd:n}=this,s=Math.min(this.find(this.D)+2,i.length-1),o=Math.min(e.indexOf(i[s].i)+ma,e.length-1),a=Math.min(t.indexOf(e[o].i)+pa,t.length-1),c=t[a];i.length=s+1,e.length=o+1,t.length=a+1,this.skip=0,n.s=c.s,n.f=c.f,n.h=c.h,n.l=c.l,n.R=c.R,n.end=0}find(t){let e=this.sm,i=0,n=e.length-1;for(;n-i>1;){let s=i+n>>1;e[s].l<=t?i=s:n=s}return i}trail(t,e){let i=this.sm,n=this.find(t),s=i[n],o=i[Math.min(n+1,i.length-1)],a=i[Math.max(0,n-1)],c=i[Math.min(n+2,i.length-1)],l=de((t-s.l)/Math.max(1e-4,o.l-s.l),0,1),h=l*l,u=h*l;return e.p.copy(a.p).multiplyScalar(-.5*u+h-.5*l).addScaledVector(s.p,1.5*u-2.5*h+1).addScaledVector(o.p,-1.5*u+2*h+.5*l).addScaledVector(c.p,.5*u-.5*h),e.n.copy(s.n).lerp(o.n,l).normalize(),e}settle(t,e,i,n){this.r=t,this.raw.length=this.mid.length=this.sm.length=0,this.skip=0;let s=e-n*(oh+4),o=n;s<.6?(s=1.2-s,o=-1):s>t.L-.6&&(s=2*(t.L-.6)-s,o=1),s=de(s,.6,t.L-.6),this.gd={s,f:i*.4,h:o>0?0:Math.PI,dir:o,goal:o===n?e:o>0?t.L:0,f1:i,l:Math.random()*9,R:2,run:0};let a=this.gd,c=0;for(;c++<420&&!(a.dir===n&&(a.s-e)*n>-.3&&this.top()>oh+.5);)a.dir===n&&(a.goal=e+n*3),this.grow(1);a.goal=e+n*9,this.D=this.top(),this.fill();for(let l of this.lg)l.F[0].i=l.F[1].i=null;this.v=this.acc=0,this.hy=this.hx=0,this.m=2.7,this.wt=0,this.out=this.oa=0,this.jw=.1}fill(){let{raw:t,mid:e,sm:i}=this,n=0;for(;this.top()<this.D+y_&&n++<60&&!this.gd.end;)this.grow(1);for(n=0;i.length>4&&i[2].l<this.D-oh-2;)i.shift(),n=1;n&&(e.splice(0,Math.max(0,e.indexOf(i[0].i)-ma)),t.splice(0,Math.max(0,t.indexOf(e[0].i)-pa)))}spawn(t,e,i){let n=this.G,s=da(t,n.p.x,n.p.z)[1];this.settle(t,e,i,s>e?1:-1),this.heat=0,this.ck=.6,this.near=0,this.hold=0,this.beat=0,this.vt=0,this.told=0,this.sw=0,this.mat.uniforms.uCM.value=n.world.mt[this.hm],this.mat.uniforms.uFade.value=1,this.fin=1,this.form(0),this.show(1),this.go("lurk")}strike(){let t=this.G,[,e]=da(this.r||oo[0],t.p.x,t.p.z),i=oo.map(s=>da(s,t.p.x,t.p.z)),n=i[0][0]<i[1][0]?0:1;(!this.raw.length||this.head.distanceTo(t.eye)>4.5)&&(this.settle(oo[n],i[n][1]??e,.5,_f(oo[n],i[n][1],rh,nr)||nr.dot(t.fwd)>0?-1:1),this.out=.75),this.mat.uniforms.uFade.value=0,this.fin=0,this.ck=0,this.go("eat"),t.mode="dying",t.killer=this,t.p.hide=null,t.hold=null,t.snd.play("scream",1),t.pulse("scare",1.6)}lit(){let t=this.G;if(!t.torch||t.bat<=0||t.p.hide)return 0;for(let e of[this.head,this.seg[4].p,this.seg[8].p]){gi.subVectors(e,t.eye);let i=gi.length();if(i<14&&gi.divideScalar(i).dot(t.td)>.93&&t.world.los(t.eye,be.copy(e),0))return 1}return 0}blind(){return this.on?(this.flee(1),!0):!1}flee(t){this.G.snd.clip("shriek",this.head,1,1.5),this.go("flee"),this.cool=t?45:26+Math.random()*24;let e=this.gd,i=this.s>this.G.p0s?1:-1;this.plan(),e.run=1,e.dir=i,e.goal=i>0?1e3:-1e3,e.f1=0,this.fill()}update(t){let e=this.G,i=e.p,n=e.g,s=e.snd,o=e.mode==="play";this.at+=t,this.hurt=Math.max(0,this.hurt-t);let a=null,c=9,l=0;if(i.y>-1&&i.y<3)for(let S of oo){let[T,E]=da(S,i.x,i.z);T<c&&(c=T,a=S,l=E)}e.p0s=l;let h=c<2.6,u=n.on&&["hunt","reach","grab","corner"].includes(n.act);if(this.in=h?this.in+t:Math.max(0,this.in-t*2),this.act==="none"){if(this.menace=this.gaze=0,!o||i.hide)return;if(this.cool-=t*(h?1:.35),this.cool<=0&&h&&a&&this.in>3&&!u){let S=(_f(a,l,rh,nr),nr.dot(e.fwd)>0?-1:1),T=l+S*(8+Math.random()*4),E=T>0&&T<a.L?T:l-S*(13+Math.random()*3);E>0&&E<a.L?(this.spawn(a,E,(Math.random()-.5)*1.2),s.clip("creak",this.pos,.6,1.4)):this.cool=2}return}this.s=da(this.r,this.head.x,this.head.z)[1];let f=this.gd,d=this.act!=="eat"&&this.lit(),g=l-this.s,y=this.sd||(this.sd=Math.random()<.5?-1:1),m=Math.min(this.head.distanceTo(e.eye),this.pos.distanceTo(e.eye)),p=0,v=0,_=0,x=0,M=45;if(this.act==="lurk"){let S=m<16&&e.lookAt(this.head);if(d){if(this.heat+=this.hold?0:t,this.heat>.15&&!this.sw&&(this.sw=1,e.seen(),s.clip("growl",this.pos,1,1.6)),this.heat>1.15)return this.flee(),this.move(t,7.2,0,0,0,40,d)}else this.heat=Math.max(0,this.heat-t*.3),S||(this.sw=0);let T=this.at<7.5?3.4:.2,E=Math.abs(g),w=E-T,b=Math.abs(l-f.s)<4;if(f.goal=l,f.f1=b?y*1.3:y*(.35+.6*Math.sin(f.l*.33)),(this.beat-=t)<=0){let C=this.gait,P=Math.random();this.gait=C==="still"?P<.62?"dash":"creep":C==="creep"?P<.55?"dash":"still":P<.75?"still":"creep",this.beat=this.gait==="still"?.8+P*1.1:this.gait==="creep"?.9+P*1.3:.35+P*.45,this.gv=this.gait==="still"?0:this.gait==="creep"?.45+P*.4:3.4+P*2.6,this.gait==="dash"&&w>1&&(this.plan(),E<12&&s.clip("crack",this.pos,.5,1.2+P*.5))}if(p=Math.min(this.gv||0,Math.max(0,w)*2.4),E>11&&this.gait!=="still"&&(p=Math.max(p,2.6)),T>1&&w<1.5&&!this.told&&(this.told=1,e.tip("\u041F\u043E \u0441\u0442\u0435\u043D\u0435 \u0447\u0442\u043E-\u0442\u043E \u043F\u043E\u043B\u0437\u0451\u0442. \u0421\u0432\u0435\u0442\u0438 \u043D\u0430 \u043D\u0435\u0433\u043E")),v=d?0:S?.25:.45,x=de((6.5-E)/2,0,1),M=this.gait==="dash"?70:this.gait==="still"?60:30,o&&!d&&E<1.3&&h&&!i.hide?this.near+=t:this.near=Math.max(0,this.near-t),this.menace=de(1-m/9,0,.7),o&&Math.random()<t*.35&&m<10&&s.clip(Math.random()<.5?"breath":"mutter",this.pos,.8,1.2),this.near>1.1&&(this.go("pounce"),s.clip("shriek",this.pos,1.3,1.25)),!h&&this.in<=0&&this.at>5)return this.cool=14,this.flee(),this.cool=14,this.move(t,7.2,0,0,0,40,d)}else if(this.act==="pounce"){if(p=de((Math.abs(g)-.3)*5,0,4),x=1,_=bi((this.at-.22)/.2),this.menace=1,d&&(this.heat+=t*2),this.heat>1.15&&this.at<.3)return this.flee(),this.move(t,7.2,0,0,0,40,d);if(this.at>.4&&o){if(Math.hypot(this.head.x-i.x,this.head.z-i.z)<1.5)return this.hurt>0?this.strike():(this.hurt=45,e.wound(),this.flee(1),this.cool=13,this.move(t,7.2,0,0,0,40,d));this.at>.9&&(this.go("lurk"),this.near=0)}}else if(this.act==="eat")this.menace=1,_=1,Math.random()<t*8&&e.mode==="dying"&&(s.clip("crack",null,.9,.7+Math.random()*.5),e.pulse("hit",.8)),e.mode==="dying"?this.at>2&&e.dead():this.at>2.5&&this.flee(1);else if(this.act==="flee"){p=7.2,v=this.at>1.2?.8:0,this.menace=Math.max(0,this.menace-t),M=40;let S=this.mat.uniforms.uFade;if((f.end||this.at>2.8)&&(S.value=Math.min(1.1,S.value+t*1.1),S.value>=1.1||m>30))return S.value=0,this.show(0),this.sd=0,this.sw=0,this.go("none")}if(this.fin){let S=this.mat.uniforms.uFade;S.value=Math.max(0,S.value-t*1.6),S.value||(this.fin=0)}this.gaze=this.act==="eat"&&o?1:0,this.move(t,p,v,_,x,M,d)}move(t,e,i,n,s,o,a){let c=this.gd,l=Math.max(1,Math.ceil(t/.017)),h=t/l;for(let f=0;f<l;f++){this.acc+=(o*(e-this.v)-2*Math.sqrt(o)*this.acc)*h,this.v+=this.acc*h,this.v<0&&(this.v=this.acc=0);let d=n?260:26;this.oa+=(d*(n-this.out)-2*Math.sqrt(d)*this.oa)*h,this.out=de(this.out+this.oa*h,0,1)}this.fill();let u=this.top()-.4;this.D+this.v*t>u?(this.D=Math.max(this.D,Math.min(u,this.D+this.v*t)),c.end&&(this.v*=Math.exp(-t*6))):this.D+=this.v*t,this.wt+=(s-this.wt)*Math.min(1,t*1.8),this.ck+=(i-this.ck)*Math.min(1,t*(i<this.ck?5:1.5)),this.mat.uniforms.uCK.value=this.ck,this.form(t,a),this.dr.update(t,this.src,this.menace>.3&&this.act!=="flee"?.8:0)}curve(t){let e=this.G,i=this.act==="eat",n=this.cp,s=e.eye;i?(Me.copy(e.dir).negate(),be.copy(s).addScaledVector(e.dir,1.62+Math.sin(this.at*9)*.05-bi(this.at/.35)*.1).addScaledVector(ih,-.05)):(this.trail(this.D-2.2,Te),Me.subVectors(s,Te.p).normalize(),be.copy(s).addScaledVector(Me,-1.35));let o=2.2;for(;o<oh-1&&(this.trail(this.D-o,Te),!(Te.p.distanceTo(be)*1.18<o));)o+=.3;this.m+=(o-this.m)*(t&&this.out>.004?Math.min(1,t*6):1),this.trail(this.D-this.m,Te),this.trail(this.D-this.m+.2,Mn),n[0].copy(Te.p).addScaledVector(Te.n,yf),gi.subVectors(Mn.p,Te.p).normalize();let a=this.m*.33;n[1].copy(n[0]).addScaledVector(gi,a).addScaledVector(Te.n,a*.35),n[2].copy(be).addScaledVector(Me,-a),n[3].copy(be),i?this.cu.copy(ih).addScaledVector(Me,-Me.y).normalize():this.cu.copy(Te.n);let c=0;for(let l=0;l<=16;l++){let h=l/16,u=1-h,f=this.lut[l];f.p.copy(n[0]).multiplyScalar(u*u*u).addScaledVector(n[1],3*u*u*h).addScaledVector(n[2],3*u*h*h).addScaledVector(n[3],h*h*h),l&&(c+=f.p.distanceTo(this.lut[l-1].p)),f.l=c}this.cl=c}body(t,e){this.trail(this.D-t,e);let i=this.G.t,n=Math.max(0,1-t/1.9),s=n*n*this.wt*(1-this.out);if(e.p.addScaledVector(e.n,yf+Math.sin(i*1.5-t*2.1)*.022),s>.001&&e.p.addScaledVector(e.n,s*(.42+Math.sin(i*.83)*.1)).addScaledVector(this.sw3,s*Math.sin(i*.61)*.26),this.out>.002&&t<this.m){let o=this.cl*(1-Math.max(0,t)/this.m),a=1;for(;a<16&&this.lut[a].l<o;)a++;let c=this.lut[a-1],l=this.lut[a],h=(o-c.l)/Math.max(1e-4,l.l-c.l);gi.copy(c.p).lerp(l.p,h),e.p.lerp(gi,this.out),e.n.lerp(this.cu,this.out*(1-Math.max(0,t)/this.m)).normalize()}return e}form(t,e){let i=this.G,n=this.W,s=this.ix,o=i.t,a=i.eye,c=this.act==="eat";this.trail(this.D+.2,Mn),this.trail(this.D-.2,Te),this.sw3.subVectors(Mn.p,Te.p).normalize().cross(Te.n),(this.out>.002||c)&&this.curve(t);for(let v of this.seg)this.body(v.d-.16,Te),this.body(v.d+.16,Mn),v.f.subVectors(Te.p,Mn.p).normalize(),this.body(v.d,Te),v.p.copy(Te.p),v.n.copy(Te.n),Le(v.f,v.n,v.p,Yi),v.x.setFromMatrixColumn(Yi,0),v.n.setFromMatrixColumn(Yi,1),v.k!=="h"?n[v.i].copy(Yi).multiply(We().makeTranslation(0,0,v.d)):n[v.i].copy(Yi),this.trail(this.D-v.d,Te),v.up=bi((v.p.distanceTo(Te.p)-yf-.3)/.5);let l=this.seg[0],h=l.i;Me.subVectors(a,l.p).transformDirection(Yi.copy(n[h]).invert());let u=this.act==="flee"?0:1,f=de(Math.atan2(Me.x,Me.z),-.95,.95)*u,d=de(-Math.atan2(Me.y,Math.hypot(Me.x,Me.z)),-.8,.7)*u,g=t?Math.min(1,t*3.2):1;this.hy+=(f-this.hy)*g,this.hx+=(d-this.hx)*g;let y=c?Math.sin(o*5)*.16:Math.sin(o*.57)*.32*(.3+this.wt);Yi.makeRotationFromEuler(new oi(c?0:this.hx,c?0:this.hy,y,"YXZ")),n[h].multiply(Yi);let m=c?.55+Math.sin(o*13)*.28:this.act==="pounce"?.8:.1+.1*Math.sin(o*1.3)+this.wt*.16+(e?.3:0);this.jw+=(m-this.jw)*(t?Math.min(1,t*7):1),this.set(s["0_j"],this.jw,0,0);let p=.12+this.jw*.75+Math.sin(o*1.9)*.06;this.set(s["0_l0"],0,-p,0),this.set(s["0_r0"],0,p,0),this.set(s["0_l1"],0,-p*.4+.1,0),this.set(s["0_r1"],0,p*.4-.1,0),this.head.set(0,0,.38).applyMatrix4(n[h]),this.src[0].set(0,-.2,.6).applyMatrix4(n[s["0_j"]]),this.pos.copy(this.seg[4].p),this.nrm.copy(this.seg[4].n),this.tick=Math.max(0,(this.tick||0)-t);for(let v of this.lg)this.leg(v,t);this.glow(t,this.pos.x+this.nrm.x,1,this.pos.z+this.nrm.z),this.push()}foot(t,e,i){let n=this.G.world,s=t.s.s,o=(e+sh/2-t.o)*T0-t.s.d+.1;this.trail(o+.35,Mn),this.trail(o,Te),Yn.subVectors(Mn.p,Te.p).normalize(),this.trail(o-.35,Mn),be.subVectors(Te.p,Mn.p).normalize(),Me.subVectors(Yn,be).divideScalar(.35),gi.copy(Yn).add(be).normalize();let a=i.n.copy(Te.n),c=X().crossVectors(a,gi).normalize().multiplyScalar(t.sd),l=Math.sin(e*12.99+t.s.leg*7.3+t.sd)*.1,h=X().copy(Te.p).addScaledVector(a,.34),u=X().copy(c).addScaledVector(gi,l).normalize(),f=Math.min(1+l*.6,.55/Math.max(.4,Me.dot(c)))*s,d=n.first(h,u,f+.05);if(d&&d.distance<.62*s&&(d=n.first(X().copy(h).addScaledVector(a,.6*s),u,f+.4)||d),!d){let g=X().copy(h).addScaledVector(u,f),y=X().copy(a).negate();d=n.first(g,y,1.3),d||(d=n.first(g,y.addScaledVector(c,-.9).normalize(),2)),d?u.copy(y):i.p.copy(g).addScaledVector(a,-.34)}d&&(i.p.copy(d.point),i.n.copy(d.face.normal),i.n.dot(u)>0&&i.n.negate()),i.i=e}leg(t,e){let i=this.W,n=t.s,s=n.s,o=this.D/T0+t.o,a=Math.floor(o),c=o-a,l=t.F;l[0].i!==a&&(l[1].i===a?l.reverse():this.foot(t,a,l[0]),l[1].i=null,e&&n.leg%3===0&&!this.tick&&(this.tick=.05,this.G.snd.at("tap",l[0].p,.7)));let h=M_.copy(l[0].p),u=b_.copy(l[0].n),f=0;if(c>sh){l[1].i!==a+1&&this.foot(t,a+1,l[1]);let w=(c-sh)/(1-sh),b=bi(w);f=Math.sin(Math.PI*w)**2,h.lerp(l[1].p,b),u.lerp(l[1].n,b),u.lengthSq()<.05&&u.copy(n.n),u.normalize(),h.addScaledVector(n.n,f*.26*s)}h.addScaledVector(u,.05*s);let d=S_.copy(t.hip).applyMatrix4(Yi.copy(i[n.i]).multiply(We().makeTranslation(0,0,-n.d))),g=w_.copy(n.x).multiplyScalar(t.sd).addScaledVector(n.f,.28).addScaledVector(n.n,-f*.7);if(n.up>.001){let w=this.G.t,b=this.out*Math.sin(w*7+n.leg*1.3+t.sd)*.14;be.copy(n.p).addScaledVector(n.x,t.sd*(.72-.22*this.out)*s).addScaledVector(n.f,(.34+this.out*.4+b)*s).addScaledVector(n.n,(-.42+Math.sin(w*1.7+n.leg*.8+t.sd)*.08)*s),h.lerp(be,n.up),u.lerp(n.n,n.up).normalize(),g.addScaledVector(n.f,n.up*.5).addScaledVector(n.n,-n.up*.5)}e&&t.q.distanceToSquared(h)<9?h.copy(t.q.lerp(h,Math.min(1,e*34))):t.q.copy(h),Me.subVectors(h,d);let y=bi((.62*s-Me.length())/(.42*s));y>0&&(h.addScaledVector(n.x,t.sd*.6*s*y).addScaledVector(n.n,-.35*s*y),Me.subVectors(h,d));let m=(t.l0+t.l1)*.992,p=Math.abs(t.l1-t.l0)+.04,v=Me.length();v>m?(h.copy(d).addScaledVector(Me,m/v),v=m):v<p&&(v=p),Me.normalize();let _=de((t.l0*t.l0+v*v-t.l1*t.l1)/(2*v),-t.l0,t.l0),x=Math.sqrt(Math.max(0,t.l0*t.l0-_*_));be.copy(n.n).addScaledVector(n.x,t.sd*.22).addScaledVector(n.f,.1),be.addScaledVector(Me,-be.dot(Me));let M=vf.copy(n.f).addScaledVector(Me,-n.f.dot(Me)).normalize(),S=Yn.crossVectors(Me,M),T=Math.atan2(be.dot(S),be.dot(M));t.ph===void 0||!e?t.ph=T:t.ph+=df(T-t.ph)*Math.min(1,e*18*Math.min(1,be.length()*1.8)),be.copy(M).multiplyScalar(Math.cos(t.ph)).addScaledVector(S,Math.sin(t.ph));let E=T_.copy(d).addScaledVector(Me,_).addScaledVector(be,x);i[t.i[0]].multiplyMatrices(Le(be.subVectors(E,d),n.f,d,Yi),t.inv[0]),be.subVectors(h,E),i[t.i[1]].multiplyMatrices(Le(be,n.f,E,Yi),t.inv[1]),h.copy(E).addScaledVector(be.normalize(),t.l1),g.addScaledVector(u,-g.dot(u)-f*.45),g.lengthSq()<.01&&g.copy(n.x).multiplyScalar(t.sd),i[t.i[2]].multiplyMatrices(Le(g.normalize(),u,h,Yi),t.h)}};var Zn=(r=0,t=0,e=0)=>new D(r,t,e),Fi=(r,t,e)=>Math.max(t,Math.min(e,r)),Zi=Zn(),HT=Zn(),ch=Zn(),E_=Zn(),GT=new jt,Mf="corner-save",A_=[[1,0],[1,0],[2,0],[0,1],[0,1],[1,0],[0,2],[1,0],[0,2],[2,3],[0,3],[2,0]],lh=class{constructor(t,e){this.R=t,this.snd=e,this.world=new Ul,this.eye=Zn(),this.fwd=Zn(0,0,-1),this.dir=Zn(0,0,-1),this.td=Zn(0,0,-1),this.keys={},this.mode="cover",this.opts={sens:1,gain:1.25,lines:720},this.done=0,this.lit=0,this.time=0,this.sh=0,this.trip=0,this.fear=0,this.pow=1,this.flick=0,this.t=0,this.p=this.fresh(),this.zs=new Float32Array(12).fill(1),this.zt=Array.from({length:12},()=>({t:0,on:1})),this.bat=1,this.spare=0,this.box={on:null,push:(i,n,s)=>{this.hold!==i&&(i.vx+=Fi(n*9,-1,1),i.vz+=Fi(s*9,-1,1))}}}fresh(){return{x:0,y:0,z:6.4,vx:0,vz:0,vy:0,yaw:Math.PI*0,pitch:0,duck:0,stam:1,sp:0,hide:null,under:0,swim:0,step:0,land:0,gnd:1}}async load(t){let e=[S0(),w0(),E0()];await this.world.load(this.R),this.g=new Gl(this,await t),this.mon=[new Kl(this,await e[0]),new eh(this,await e[1]),new ah(this,await e[2])],this.x=new ql(this),this.x.reset(null),this.R.dust()}saved(){try{let t=JSON.parse(localStorage.getItem(Mf));return t&&t.v===2?t:null}catch{return null}}save(){if(!this.demo)try{localStorage.setItem(Mf,JSON.stringify({v:2,done:this.world.pan.map(t=>t.done),at:this.at,time:this.time,deaths:this.deaths,met:this.g.met,bat:this.bat,spare:this.spare,x:this.x.save()}))}catch{}}wipe(){if(!this.demo)try{localStorage.removeItem(Mf)}catch{}}start(t){let e=this.world;if(e.reset(),e.dirty=1,e.lights=[],this.p=this.fresh(),this.time=t?.time||0,this.deaths=t?.deaths||0,this.bat=Math.max(.35,t?.bat??1),this.spare=t?.spare||0,this.at=t?.at??-1,this.done=0,e.pan.forEach((i,n)=>{i.done=t?.done?.[n]||0,i.n=0,this.done+=i.done}),this.x.reset(t?.x),this.at>=0){let i=e.pan[this.at];Object.assign(this.p,{x:i.x+Math.sin(i.a)*1.3,y:i.y,z:i.z+Math.cos(i.a)*1.3,yaw:i.a+Math.PI})}this.power=0,this.pow=1,this.cut=0,this.leave=0,this.fix=null,this.rum=null,this.hold=null,this.torch=1,this.trip=0,this.fear=0,this.sh=0,this.black=1,this.g.met=t?.met||0,this.g.dark=[],this.g.away(this.at<0&&!this.g.met?14:18),this.killer=null;for(let i of this.mon)i.reset();this.R.fx.uLens.value.forEach(i=>i.set(0,0,0,0)),this.first=this.at<0&&!t,this.mode="play",this.done===3&&this.final(1),this.hint=this.first?0:9,this.ht=1.2}zoneOf(t,e,i){return ps(this.R.g.uZP.value,t,e+.5,i)}lens(){this.R.fx.uLens.value[this.li=((this.li||0)+1)%5].set(.2+Math.random()*.6,.55+Math.random()*.4,.035+Math.random()*.05,1)}tip(t){this.demo||this.ui?.tip(t)}seen(){this.trip=Math.max(this.trip,.75),this.fear=1,this.shake(.7),this.snd.play("sub",1)}pulse(t,e){let i={step:[.05,0],run:[.16,0],stomp:[1,1],hit:[.8,.6],scare:[.9,.4],pant:[.1,0]}[t]||[.4,0];i[0]*e>.015&&this.shake(Math.min(1.5,i[0]*e)),i[1]&&(this.kick=Math.min(1,(this.kick||0)+i[1]*e*.6)),this.demo||this.onpulse?.(t,e)}zones(t){let e=this.R.g.uZP.value;for(let i=0;i<12;i++){let[n,s]=A_[i],o=this.zt[i],a=s&&this.world.pan[s-1]?.done,c=1;n===0&&(c=a?1:0),n===2&&!a&&(o.t-=t,o.t<=0&&(o.on=o.on?0:1,o.t=o.on?Math.random()<.3?2+Math.random()*7:.05+Math.random()*.3:Math.random()<.25?.8+Math.random()*2.6:.04+Math.random()*.16),c=o.on?.85:.04),a&&o.k!==s&&(o.k=s,o.b=1.4),o.b>0&&(o.b-=t,c=Math.random()<.5?1:.1),this.zs[i]=c,e[i]+=(c-e[i])*Math.min(1,t*26)}}shake(t){this.sh=Math.min(1.6,Math.max(this.sh,t))}stomp(t,e,i){let n=Math.hypot(t.x-this.eye.x,t.y-this.eye.y,t.z-this.eye.z),s=e*(i.act==="hunt"?1.25:.8);this.snd.clip("stomp",t,1.25*s,.72+Math.random()*.12),Math.random()<.5&&this.snd.clip("creak",t,.32*s,.8+Math.random()*.5),this.snd.at("rumble",t,1.5*s),this.pulse("stomp",s*.72/(1+n*n*.014)),n<9&&(this.flick=Math.max(this.flick,.12*s))}lookAt(t){Zi.subVectors(t,this.eye);let e=Zi.length();return Zi.divideScalar(e).dot(this.dir)>.6}noise(t,e=this.p){this.g.hear(e.x,e.y,e.z,t);for(let i of this.mon)i.hear?.(e.x,e.y,e.z,t)}wound(){let t=this.p;this.hitT=1,t.stam=0,t.tired=1,this.bat=Math.max(.02,this.bat-.25),this.pulse("hit",2),this.snd.play("scream",.5),this.snd.play("hurt",1),this.trip=1,this.tip("\u0420\u0430\u043D\u0430. \u0412\u0442\u043E\u0440\u043E\u0439 \u0443\u0434\u0430\u0440 \u043F\u043E\u0434\u0440\u044F\u0434 \u0442\u044B \u043D\u0435 \u043F\u0435\u0440\u0435\u0436\u0438\u0432\u0451\u0448\u044C")}target(){if(this.p.hide||this.fix||this.hold||this.x.hug)return null;let t=this.x.target(this.eye,this.dir,2.5);if(t)return t;let e=this.world.pick(this.eye,this.dir,2.5);if(e&&e.kind==="move"&&e.q.loot!==void 0&&!e.q.done&&(e.kind="search"),!e||e.d>1.2)for(let i of this.world.doors){if(i.hp<=0||i.t<.5)continue;let n=i.x-this.p.x,s=i.z-.52-this.p.z,o=Math.hypot(n,s);if(this.p.y<1&&o<1.7&&o>.55&&(n*this.fwd.x+s*this.fwd.z)/o>.86)return{kind:"door",q:i,d:o}}return!e||e.kind==="panel"&&e.q.done?null:e}use(){let t=this.p,e=this.world,i=this.snd;if(this.fix)return this.hit();if(t.hide){let o=t.hide;t.hide=null,Object.assign(t,{x:o.x+Math.sin(o.a)*.85,z:o.z+Math.cos(o.a)*.85,y:o.y}),i.play("latch",.7),this.noise(4);return}if(this.hold){this.hold=null,i.play("thud",.3);return}let n=this.target();if(!n)return;let s=n.q;if(n.kind==="note"){let o=s.m;return this.R.scene.remove(o),this.x.paper=this.x.paper.filter(a=>a!==s),this.x.read(s.i)}if(n.kind==="batt")return this.x.grabFree(s);if(n.kind==="phone")return this.x.answer(s);if(n.kind==="search"){this.rum={q:s,t:0},t.vx=t.vz=0,i.play("drag",.5);return}if(n.kind==="panel"&&!s.fused)if(this.x.fuse>0)this.x.fuse--,s.fused=1,i.play("latch",1.2),this.save();else return i.play("no"),this.tip("\u0413\u043D\u0435\u0437\u0434\u043E \u043F\u0443\u0441\u0442\u043E\u0435. \u041F\u0440\u0435\u0434\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u0435\u043B\u0438 \u043B\u0435\u0436\u0430\u0442 \u0432 \u0441\u0442\u043E\u043B\u0430\u0445 \u0438 \u0448\u043A\u0430\u0444\u0430\u0445");n.kind==="door"?(s.stuck=0,s.open=s.t>.5?0:1,i.at("door",{x:s.x,y:1,z:s.z},1),s.open||setTimeout(()=>i.at("latch",{x:s.x,y:1,z:s.z},.8),480),this.noise(6),setTimeout(()=>{s.stuck&&this.mode==="play"&&this.tip("\u0414\u0432\u0435\u0440\u044C \u0443\u043F\u0438\u0440\u0430\u0435\u0442\u0441\u044F \u0432 \u043C\u0435\u0431\u0435\u043B\u044C")},700)):n.kind==="move"?(this.hold=s,this.hd=Fi(Math.hypot(s.x-t.x,s.z-t.z),.8,1.7),i.play("drag",.6)):n.kind==="locker"?(t.hide=s,t.yaw=s.a+Math.PI,t.pitch=0,t.vx=t.vz=0,this.torch0=this.torch,this.torch=0,i.play("latch",.8),this.noise(3)):n.kind==="panel"&&(this.fix={q:s,x:0,s:1,z:.3+Math.random()*.4,w:.17,n:s.n||0},t.vx=t.vz=0,i.play("click",.6))}hit(){let t=this.fix,e=t.q;if(Math.abs(t.x-t.z)<t.w/2+.012){if(t.n++,e.n=t.n,this.snd.play("latch",1),this.snd.play("beep",.8),this.flick=.25,t.n>=4){this.fix=null,e.done=1,this.done++,this.at=this.world.pan.indexOf(e),this.snd.play("lamps"),this.snd.play("gong",.6),setTimeout(()=>this.snd.play("lamps",.8),700),this.shake(.25),this.noise(16),this.save(),this.g.cool=Math.min(this.g.cool,13),this.done===3?this.final():this.tip(["\u0414\u0430\u043B\u044C\u043D\u044F\u044F \u043F\u043E\u043B\u043E\u0432\u0438\u043D\u0430 \u0437\u0430\u043B\u0430 \u0441\u043D\u043E\u0432\u0430 \u0441\u0432\u0435\u0442\u0438\u0442\u0441\u044F","\u0421\u0432\u0435\u0442 \u0432 \u0441\u0432\u043E\u0434\u0447\u0430\u0442\u043E\u043C \u043A\u043E\u0440\u0438\u0434\u043E\u0440\u0435 \u0438 \u043D\u0430 \u0434\u043D\u0435 \u043A\u043E\u043B\u043E\u0434\u0446\u0430","\u0421\u0432\u0435\u0442 \u0443 \u0431\u0430\u0441\u0441\u0435\u0439\u043D\u043E\u0432"][this.at]);return}t.z=.15+Math.random()*.7,t.w=[.17,.15,.13,.11][t.n]}else this.snd.play("zap",1),this.shake(.35),this.flick=.6,this.noise(24),t.n=Math.max(0,t.n-1),e.n=t.n,this.tip("\u0418\u0441\u043A\u0440\u0430. \u042D\u0442\u043E \u0431\u044B\u043B\u043E \u0441\u043B\u044B\u0448\u043D\u043E \u0434\u0430\u043B\u0435\u043A\u043E")}final(t){this.power=1,this.cut=.01,t||(this.snd.play("off",1.3),this.tip("\u041B\u0438\u0444\u0442 \u043F\u043E\u0434 \u0442\u043E\u043A\u043E\u043C. \u0411\u0435\u0433\u0438 \u043A \u043D\u0435\u043C\u0443")),this.g.cool=Math.min(this.g.cool,7)}dead(){if(this.mode==="dying"){if(this.mode="dead",this.demo){this.black=1;return}this.deaths++,this.save(),this.black=1,this.ui?.dead()}}move(t){let e=this.p,i=this.world,n=this.keys,s=this.snd,o=Math.sin(e.yaw),a=Math.cos(e.yaw),c=(n.fwd?1:0)-(n.back?1:0),l=(n.right?1:0)-(n.left?1:0);this.drive&&(c=this.drive.f,l=this.drive.r);let h=this.drive?1:Math.hypot(c,l)||1;c/=h,l/=h,this.fix&&((c||l)&&(this.fix=null),c=l=0),this.rum&&((c||l)&&(this.rum=null),c=l=0);let u=e.x>Ne.x0&&e.x<Ne.x1&&e.z>Ne.z0&&e.z<Ne.z1,f=u?js-e.y:0;e.swim=u&&f>1.15?1:0;let d=e.duck>.3?i.roof(e.x,e.y+.5,e.z,1.5)+.5:9,g=n.crouch&&!e.swim||d<1.72?1:0;e.duck+=(g-e.duck)*Math.min(1,t*9);let y=n.run&&c>0&&e.duck<.4&&e.stam>0&&!this.hold&&!e.tired;e.stam=Fi(e.stam+(y&&(c||l)?-t/7.5:t/(e.sp>.5?12:8)),0,1),e.stam<=0&&(e.tired||s.play("gasp",1.3),e.tired=1),e.stam>.35&&(e.tired=0),e.run=y&&(c||l)?1:0;let m=y?5:e.tired?2.2:2.85;m*=1-e.duck*.52,this.hold&&(m*=this.hold.kd==="cabinet"?.38:.62),e.swim?m=2.1:f>.3&&(m*=.65);let p=(-o*c+a*l)*m,v=(-a*c-o*l)*m,_=Math.min(1,t*(e.gnd?11:e.swim?4:2));if(e.vx+=(p-e.vx)*_,e.vz+=(v-e.vz)*_,e.x+=e.vx*t,e.z+=e.vz*t,e.swim){let T=(n.jump?1:0)-(n.crouch?1:0),E=T>0?1.7:T<0?-1.7:e.y+1.62<js-.25?.7:0;e.vy+=(E-e.vy)*Math.min(1,t*3),e.y+=e.vy*t;let w=js+.16-1.62;if(e.y>w&&(e.y=w,e.vy=Math.min(0,e.vy)),(c||l)&&Math.random()<t*1.6&&s.play("swim",1),c>0||n.jump){let b=i.ground(e.x-o*.62,1.2,e.z-a*.62,1.6);b&&Math.abs(b.y)<.15&&e.y>js-2.1&&(e.up={t:0,x0:e.x,y0:e.y,z0:e.z,x:e.x-o*.75,y:b.y,z:e.z-a*.75})}}if(e.up){let T=e.up;T.t+=t/.62;let E=Math.min(1,T.t);e.x=T.x0+(T.x-T.x0)*E*E,e.z=T.z0+(T.z-T.z0)*E*E,e.y=T.y0+(T.y-T.y0)*Math.min(1,E*1.5),e.vx=e.vz=e.vy=0,E>=1&&(e.up=null,s.play("splash",.4));return}let x=1.74-e.duck*.82,M=.27,S=e.duck>.5?.34:.42;if(e.swim||(n.jump&&e.gnd&&e.duck<.3&&!this.hold&&(e.vy=3.5,e.gnd=0,n.jump=!1,this.noise(4)),e.vy-=t*11.5,e.y+=e.vy*t),i.solid(e,M+.04,x,this.box),this.x.block(e,M),i.capsule(e,M,S+M,x-M),e.swim)e.wet||(s.play("splash",1.2),this.noise(12));else{let T=e.y,E=i.ground(e.x,e.y+Math.min(1,x*.7),e.z,3),w=E?E.y:-99,b=E?.m||"hard";this.box.on&&this.box.on.y+this.box.on.h>w&&e.y>this.box.on.y+this.box.on.h-.32&&(w=this.box.on.y+this.box.on.h,b="wood"),w>-90&&e.y<=w+(e.gnd&&e.vy<=0?.3:.001)?(!e.gnd&&e.vy<-4&&(s.play("step",1.6,0,b),e.land=Math.min(.3,-e.vy*.03),this.noise(9),e.vy<-10&&(this.sh=1)),e.y=w>T+.02?Math.min(w,T+t*5.5):w,e.vy=0,e.gnd=1):e.gnd=0,f>.1&&e.vy<-1&&!e.wet&&(s.play("splash",1),this.noise(10)),e.mat=b,e.y<-14&&Object.assign(e,{x:0,y:0,z:5})}if(e.wet=f>.1?1:0,e.sp=Math.hypot(e.vx,e.vz),e.gnd&&e.sp>.4){e.step+=e.sp*t;let T=y?1.3:e.duck>.5?.8:.82;e.L=T,e.step>T&&(e.step-=T,e.foot=-(e.foot||1),this.pulse(y?"run":"step",1),y&&s.play("rumble",.055),s.play("step",(y?2:e.duck>.5?.35:1)*1.1,e.foot*.12,f>.1?"hard":e.mat),f>.1&&s.play("swim",.8),this.noise(y?15:e.duck>.5?1.5:6))}if(this.hold){let T=this.hold,E=e.x-o*this.hd,w=e.z-a*this.hd,b=E-T.x,C=w-T.z,P=Math.hypot(b,C),L=Math.min(P,t*(T.kd==="cabinet"?1.5:2.6));P>.01&&i.shove(T,b/P*L,C/P*L,0)&&L>t*.3&&(this.dg=(this.dg||0)-t,this.dg<=0&&(this.dg=.16,s.at("drag",T,T.kd==="chair"?.5:1),this.noise(T.kd==="chair"?5:9))),(P>1.5||Math.abs(T.y-e.y)>.8)&&(this.hold=null)}}spin(t){let e=this.hold;e&&(this.world.shove(e,0,0,t),this.snd.play("drag",.5))}update(t){let e=this.p,i=this.world,n=this.R.g,s=this.R.fx,o=this.g,a=this.snd,c=this.mode==="play";if(this.t=(this.t||0)+t,n.uTime.value=this.t%1e3,c){if(this.time+=t,!e.hide)for(let _=t;_>0;_-=1/60)this.move(Math.min(_,1/60));if(this.fix){let _=this.fix,x=(.62+_.n*.13)*_.s;_.x+=x*t,_.x>1&&(_.x=2-_.x,_.s=-1),_.x<0&&(_.x=-_.x,_.s=1)}this.power&&i.lift<1&&!this.leave&&Math.hypot(e.x,e.z+44)<12&&e.y<1&&(i.lift||(a.at("ding",{x:0,y:1.5,z:-44},2.4),a.at("lift",{x:0,y:1.5,z:-44},2)),i.lift=Math.min(1,i.lift+t*.55)),this.power&&e.z<-44.55&&Math.abs(e.x)<1.7&&(this.leave+=t,this.leave>.5&&(i.lift=Math.max(.001,i.lift-t*.8)),this.leave>2.6&&(this.mode="won",this.wipe(),a.play("win",.8),this.ui?.won()))}if(c&&this.rum){let _=this.rum;_.t+=t,Math.random()<t*9&&a.play("drag",.35),_.t>.9&&(this.rum=null,this.noise(5),this.x.take(_.q))}this.zones(t),this.eyes(t),this.x.update(t),i.update(t,this),o.update(t);for(let _ of this.mon)try{_.update(t)}catch(x){console.error(x),_.reset(),this.killer===_&&(this.killer=null,this.mode==="dying"&&(this.mode="play"))}this.hitT=Math.max(0,(this.hitT||0)-t*.35),s.uHit.value=this.hitT*this.hitT;for(let _ of s.uLens.value)_.z>0&&(_.y-=t*(.03+_.z*.5),_.w-=t*.22,_.w<=0&&(_.z=0));if(this.mode==="dying"){let _=this.killer||o;Zi.subVectors(_.head,this.eye);let x=Math.atan2(-Zi.x,-Zi.z),M=Math.min(1,t*10);e.yaw+=Math.atan2(Math.sin(x-e.yaw),Math.cos(x-e.yaw))*M,e.pitch+=(Math.atan2(Zi.y,Math.hypot(Zi.x,Zi.z))-e.pitch)*M,_.at>(this.killer?1.3:.75)&&(this.black=Math.min(1,(this.black||0)+t*2.2))}i.relight(t,this.eye),i.sampleAt(e.x,e.y+.2,e.z,ch,E_);let l=ps(n.uZP.value,e.x,e.y+1,e.z);this.zone=l;for(let _ of n.uDark.value)_.w>.1&&(l*=Fi((Math.hypot(_.x-e.x,_.y-e.y-1,_.z-e.z)/_.w-.1)/.9,0,1));this.lit=Fi((ch.x+ch.y+ch.z)*l*this.pow*1.4,0,1);let h=o.on&&o.d<26&&this.lookAt(o.head)&&i.los(this.eye,o.head,0),u=this.mon.reduce((_,x)=>Math.max(_,x.menace),0),f=this.mon.reduce((_,x)=>Math.max(_,x.gaze),0),d=Math.max(u*.8,o.on?Fi(1-o.d/14,0,1):0);this.trip=Fi(this.trip+t*(f?.5:h?.16+d*.25:-.045),0,1);let g=o.on&&["hunt","reach"].includes(o.act)?.55+d*.45:u>.9?1:d*.5;this.fear+=(g-this.fear)*Math.min(1,t*2),this.hb=(this.hb||0)-t*(1+this.fear*1.4),this.fear>.15&&this.hb<=0&&c&&(this.hb=1.05,a.play("heart",this.fear*1.1),this.fear>.4&&this.onpulse?.("heart",this.fear)),this.flick=Math.max(0,this.flick-t),Math.random()<t*.05&&(this.flick=.1+Math.random()*.3),this.cut>0&&(this.cut+=t);let y=this.cut?this.cut<1.6?Math.random()<.3?.5:0:.2:1;this.pow+=(y*(this.flick>0?.45+Math.random()*.55:1)-this.pow)*Math.min(1,t*22),n.uPow.value=this.pow,n.uTrip.value=this.trip*this.trip,n.uUnder.value=this.eye.y<js-.02&&e.x>Ne.x0&&e.x<Ne.x1&&e.z>Ne.z0&&e.z<Ne.z1?1:0,e.under=n.uUnder.value,a.under(e.under);let m=this.lit*.1;n.uFogC.value.set(.016+m*.7,.0145+m*.6,.01+m*.34),s.uTrip2.value=this.trip**3*.55,s.uFear.value=this.fear*.8,this.black=this.mode==="play"?Math.max(0,this.black-t*.9):this.black,s.uFadeK.value=this.mode==="won"?Math.min(1,this.wf=(this.wf||0)+t*.5):this.mode==="cover"?0:Math.max(this.black||0,this.veil||0);let p=Math.hypot(this.eye.x,this.eye.z),v=99;for(let _ of jr){if(ps(this.zs,_.x,_.y-1,_.z)<.3)continue;let x=Math.hypot(_.x-this.eye.x,_.y-this.eye.y,_.z-this.eye.z);x<v&&(v=x)}if(a.set("hum",Fi(.05-v*.0045,.004,.05)*this.pow),a.set("dark",.03+this.fear*.12),a.set("low",.035+(1-this.lit)*.03),a.set("air",.03),c){this.torch&&!e.hide&&(this.bat=Math.max(0,this.bat-t/165),this.bat<=0&&(this.spare>0?(this.spare--,this.bat=1,this.dead2=.7,a.play("click"),this.tip("\u041F\u043E\u0441\u0442\u0430\u0432\u0438\u043B \u043D\u043E\u0432\u0443\u044E \u0431\u0430\u0442\u0430\u0440\u0435\u0439\u043A\u0443")):(this.torch=0,a.play("click"),this.tip("\u0411\u0430\u0442\u0430\u0440\u0435\u0439\u043A\u0430 \u0441\u0435\u043B\u0430. \u0418\u0449\u0438 \u043D\u043E\u0432\u0443\u044E \u0432 \u0441\u0442\u043E\u043B\u0430\u0445 \u0438 \u0448\u043A\u0430\u0444\u0430\u0445")))),this.dead2=Math.max(0,(this.dead2||0)-t);let x=1-e.stam,M=e.tired?1:Fi((x-.25)*1.35,0,1);this.tire=(this.tire||0)+(M-(this.tire||0))*Math.min(1,t*(M>(this.tire||0)?3:.55)),this.ht2=(this.ht2||0)-t,this.tire>.12&&this.ht2<=0&&!e.under&&(this.ht2=1.25-this.tire*.55,a.play("huff",.45+this.tire*1.25,0,this.tire),this.pulse("pant",this.tire*1.6),this.br=1),this.br=Math.max(0,(this.br||0)-t*1.5),this.wh=(this.wh??9)-t*(1+this.trip*2.5+(this.lit<.12?1.2:0)+d*2),this.wh<=0&&(this.wh=7+Math.random()*12,a.play("hush1",.55+this.trip*.8+d*.5))}else this.tire=(this.tire||0)*.98;if(s.uTire.value=(this.tire||0)*(.42+.3*Math.sin((this.br||0)*Math.PI)),c&&Math.random()<t*.045){let _=Math.random()*6.3,x=14+Math.random()*20;a.clip(["creak","stomp","creak","mutter","gurgle"][Math.floor(Math.random()*5)],{x:e.x+Math.cos(_)*x,y:e.y+3,z:e.z+Math.sin(_)*x},.7,.5+Math.random()*.3)}this.hint<5&&c&&(this.ht-=t,this.ht<=0&&(this.tip(["\u0412\u044B\u0431\u0435\u0440\u0438\u0441\u044C \u0438\u0437 \u043A\u043E\u043C\u043D\u0430\u0442\u044B: WASD, \u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C\u0441\u044F \u043C\u044B\u0448\u044C\u044E \u0438\u043B\u0438 \u0442\u0430\u0447\u043F\u0430\u0434\u043E\u043C","\u041D\u0443\u0436\u043D\u043E \u043E\u0436\u0438\u0432\u0438\u0442\u044C \u0442\u0440\u0438 \u0449\u0438\u0442\u043A\u0430. \u041F\u043B\u0430\u043D \u044D\u0442\u0430\u0436\u0430 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442 M","E \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442, \u043E\u0431\u044B\u0441\u043A\u0438\u0432\u0430\u0435\u0442 \u0438 \u0434\u0432\u0438\u0433\u0430\u0435\u0442. \u0412 \u0448\u043A\u0430\u0444\u0447\u0438\u043A \u043C\u043E\u0436\u043D\u043E \u0441\u043F\u0440\u044F\u0442\u0430\u0442\u044C\u0441\u044F","Q \u044D\u0442\u043E \u0432\u0441\u043F\u044B\u0448\u043A\u0430: \u043E\u043D\u0430 \u0441\u043B\u0435\u043F\u0438\u0442 \u0435\u0433\u043E, \u043D\u043E \u043F\u043B\u0451\u043D\u043A\u0438 \u043C\u0430\u043B\u043E","Shift \u0431\u0435\u0436\u0438\u0442, C \u043F\u0440\u0438\u0433\u0438\u0431\u0430\u0435\u0442\u0441\u044F, F \u0433\u0430\u0441\u0438\u0442 \u0444\u043E\u043D\u0430\u0440\u0438\u043A"][this.hint++]),this.ht=9))}eyes(t){let e=this.p,i=this.R,n=i.g,s=i.cam;e.land=Math.max(0,e.land-t*.9);let o=1.62-e.duck*.78,a=Math.min(1,e.sp/3),c=(e.foot>0?0:1)+e.step/(e.L||.82),l=e.gnd?Math.sin(e.step/(e.L||.82)*Math.PI)*a:0,h=e.gnd?Math.sin(c*Math.PI)*a:0;this.rk=(this.rk||0)+((e.run?1:0)-(this.rk||0))*Math.min(1,t*5),this.sy=(this.sy||0)+(h-(this.sy||0))*Math.min(1,t*12),this.kick=Math.max(0,(this.kick||0)-t*2.6);let u=this.rk,f=this.tire||0,d=this.sy;this.bb=(this.bb||0)+(l-(this.bb||0))*Math.min(1,t*14),this.sh=Math.max(0,this.sh-t*1.7*(.4+this.sh));let g=this.sh*this.sh,y=this.t*37,m=f*f*.01,p=Math.sin((this.br||0)*Math.PI)*f;if(e.hide){let E=e.hide,w=Math.atan2(Math.sin(e.yaw-E.a-Math.PI),Math.cos(e.yaw-E.a-Math.PI));e.yaw=E.a+Math.PI+Fi(w,-.62,.62),e.pitch=Fi(e.pitch,-.4,.35),this.eye.set(E.x+Math.sin(E.a)*.06,E.y+1.615+Math.sin(this.t*1.7)*.006,E.z+Math.cos(E.a)*.06),e.x=E.x,e.z=E.z,e.y=E.y}else this.mode!=="cover"&&this.eye.set(e.x,this.ey=e.y+o-Math.abs(this.bb)*(.032+u*.055)-(this.kick||0)*.05+p*.022-Math.sin(Math.min(1,e.land*4)*Math.PI)*.12,e.z);s.position.copy(this.eye),!e.hide&&this.mode!=="cover"&&(s.position.x+=Math.cos(e.yaw)*d*(.018+u*.05),s.position.z-=Math.sin(e.yaw)*d*(.018+u*.05)),s.position.x+=Math.sin(y*1.1)*g*.05,s.position.y+=Math.sin(y*1.7)*g*.07,s.position.z+=Math.cos(y*.9)*g*.05,s.rotation.set(e.pitch-Math.abs(this.bb)*u*.02+p*.016+Math.sin(y*.61)*m-(this.kick||0)*.018+Math.sin(y*1.3)*g*.035+this.trip**3*Math.sin(this.t*.8)*.03,e.yaw+d*u*.012+Math.cos(y*.47)*m+Math.sin(y)*g*.02,Math.sin(y*.8)*g*.04-d*(.004+u*.022)+Math.sin(this.t*1.9)*f*.016+this.trip**3*Math.sin(this.t*.6)*.09,"YXZ");let v=72+this.fear*5+(e.sp>3.6?4:0);Math.abs(s.fov-v)>.05&&this.mode!=="cover"&&(s.fov+=(v-s.fov)*Math.min(1,t*4),s.updateProjectionMatrix()),this.dir.set(0,0,-1).applyEuler(s.rotation),this.fwd.copy(this.dir).setY(0).normalize(),this.dir2=this.dir2||Zn(),this.dir2.copy(this.dir).addScaledVector(Zi.set(Math.cos(e.yaw),0,-Math.sin(e.yaw)),-d*u*.09).y-=Math.abs(this.bb)*u*.1,this.td.lerp(this.dir2,Math.min(1,t*13)).normalize(),Number.isFinite(this.td.x+this.td.y+this.td.z)||this.td.copy(this.dir),n.uFD.value.copy(this.td),n.uFD.value.y-=.02,Zi.set(Math.cos(e.yaw),0,-Math.sin(e.yaw)),n.uFP.value.copy(s.position).addScaledVector(Zi,.2).addScaledVector(this.td,.05),n.uFP.value.y-=.2;let _=this.g,x=_?.on&&_.d<9&&Math.random()<.1*(1-_.d/9)?.15:1;this.tl=(this.tl||0)+((this.torch&&!e.hide?1:0)-(this.tl||0))*Math.min(1,t*20);let M=this.bat<.22?Math.random()<.1+(.22-this.bat)*1.4?.12:.45+this.bat*2:1,S=this.mon?.reduce((E,w)=>w.on?Math.min(E,w.head.distanceTo(this.eye)):E,9)??9,T=this.tl*2.7*Fi(.14+S*.24,0,1)*x*M*(this.dead2>0?0:1);n.uFC.value.set(T,T*.92,T*.76),T<.02&&n.uFC.value.set(0,0,0),Object.assign(this.snd.ear,{x:this.eye.x,y:this.eye.y,z:this.eye.z,yaw:e.yaw+Math.PI})}};var bn=r=>document.getElementById(r),R_={move:{desk:"\u0432\u0437\u044F\u0442\u044C\u0441\u044F \u0437\u0430 \u0441\u0442\u043E\u043B",chair:"\u0432\u0437\u044F\u0442\u044C\u0441\u044F \u0437\u0430 \u0441\u0442\u0443\u043B",cabinet:"\u0432\u0437\u044F\u0442\u044C\u0441\u044F \u0437\u0430 \u0448\u043A\u0430\u0444"}},hh=class{constructor(t){this.G=t,t.ui=this,this.el={q:bn("quest"),p:bn("prompt"),c:bn("cross"),f:bn("fix"),t:bn("tip"),s:bn("stam"),b:bn("slats"),i:bn("items"),panel:bn("panel")}}tip(t){let e=this.el.t;e.textContent=t,e.classList.add("on"),clearTimeout(this.tt),this.tt=setTimeout(()=>e.classList.remove("on"),4600)}text(t,e){t.dataset.s!==e&&(t.dataset.s=e,t.innerHTML=e)}tick(){let t=this.G,e=this.el,i=t.p,n=t.target(),s=t.world,o="";i.hide?o="<b>E</b> \u0432\u044B\u043B\u0435\u0437\u0442\u0438":t.hold?o="<b>E</b> \u043E\u0442\u043F\u0443\u0441\u0442\u0438\u0442\u044C, <b>Q</b> \u0438 <b>R</b> \u043F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u044C":i.up?o="":n&&(o=`<b>E</b> ${n.kind==="door"?n.q.t>.5?"\u0437\u0430\u043A\u0440\u044B\u0442\u044C \u0434\u0432\u0435\u0440\u044C":"\u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0434\u0432\u0435\u0440\u044C":n.kind==="locker"?"\u0441\u043F\u0440\u044F\u0442\u0430\u0442\u044C\u0441\u044F":n.kind==="note"?"\u043F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u044C":n.kind==="batt"?"\u0432\u0437\u044F\u0442\u044C \u0431\u0430\u0442\u0430\u0440\u0435\u0439\u043A\u0443":n.kind==="phone"?"\u0432\u0437\u044F\u0442\u044C \u0442\u0440\u0443\u0431\u043A\u0443":n.kind==="search"?n.q.kd==="desk"?"\u043E\u0431\u044B\u0441\u043A\u0430\u0442\u044C \u0441\u0442\u043E\u043B":"\u043E\u0431\u044B\u0441\u043A\u0430\u0442\u044C \u0448\u043A\u0430\u0444":n.kind==="panel"?n.q.fused||t.x.fuse?"\u0447\u0438\u043D\u0438\u0442\u044C \u0449\u0438\u0442\u043E\u043A":"\u0449\u0438\u0442\u043E\u043A \u0431\u0435\u0437 \u043F\u0440\u0435\u0434\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u0435\u043B\u044F":R_.move[n.q.kd]}`),this.text(e.p,t.fix||t.x.hug?"":t.rum?"\u0420\u043E\u044E\u0441\u044C":o);let a=Math.ceil(t.bat*5);this.text(e.i,`<span class="bt${a<2?" low":""}">\u0444\u043E\u043D\u0430\u0440\u0438\u043A <em>${'<i class="f"></i>'.repeat(a)}${"<i></i>".repeat(5-a)}</em>${t.spare?`<b>+${t.spare}</b>`:""}</span><span>\u0432\u0441\u043F\u044B\u0448\u043A\u0430 <b>${t.x.film}</b></span>${t.x.fuse?`<span>\u043F\u0440\u0435\u0434\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u0435\u043B\u044C <b>${t.x.fuse}</b></span>`:""}`),e.c.classList.toggle("on",!!n),e.c.hidden=!!t.fix||!!i.hide;let c=s.pan.filter(h=>!h.done);this.text(e.q,t.power?"<b>\u041B\u0438\u0444\u0442 \u0432 \u0431\u043E\u043B\u044C\u0448\u043E\u043C \u0437\u0430\u043B\u0435</b><i>\u0434\u043E\u0431\u0435\u0433\u0438 \u0438 \u0441\u0442\u043E\u0439 \u0432 \u043A\u0430\u0431\u0438\u043D\u0435</i>":`<b>\u0429\u0438\u0442\u043A\u0438 ${t.done} \u0438\u0437 3</b><i>${c.map(h=>h.name).join("<br>")}</i>`),e.s.style.opacity=i.stam<.98?1:0,e.s.firstElementChild.style.transform=`scaleX(${i.stam.toFixed(3)})`,e.s.classList.toggle("low",!!i.tired),e.b.classList.toggle("on",!!i.hide);let l=t.fix;if(e.f.hidden=!l,l){let h=e.f.querySelector(".zone").style;h.left=(l.z-l.w/2)*100+"%",h.width=l.w*100+"%",e.f.querySelector(".pin").style.left=l.x*100+"%",[...e.f.querySelectorAll(".dots i")].forEach((u,f)=>u.classList.toggle("on",f<l.n))}}show(t,e=""){let i=this.el.panel;return i.className=e,i.innerHTML=`<div class="sheet">${t}</div>`,i.hidden=!1,i}close(){this.el.panel.hidden=!0,this.el.panel.innerHTML=""}resume(){this.close(),this.G.mode="play",this.G.capture()}pause(){let t=this.G,e=t.opts;if(t.mode!=="play")return;t.mode="panel",t.release();let i=this.show(`<h2>\u041F\u0430\u0443\u0437\u0430</h2><label>\u0427\u0443\u0432\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C<input type="range" data-k="sens" min=".3" max="3" step=".05" value="${e.sens}"></label><label>\u042F\u0440\u043A\u043E\u0441\u0442\u044C<input type="range" data-k="gain" min=".8" max="2.4" step=".05" value="${e.gain}"></label><label>\u0427\u0451\u0442\u043A\u043E\u0441\u0442\u044C<input type="range" data-k="lines" min="360" max="1080" step="60" value="${e.lines}"></label><div class="acts"><button class="big" data-a="go">\u0414\u0430\u043B\u044C\u0448\u0435</button><button class="mid" data-a="snd">${t.snd.on?"\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A":"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A"}</button><button class="mid" data-a="out">\u0412\u044B\u0439\u0442\u0438</button></div>`);i.oninput=n=>{let s=n.target.dataset.k;s&&(e[s]=+n.target.value,t.apply(),t.R.draw())},i.onclick=n=>{let s=n.target.dataset.a;s==="go"&&this.resume(),s==="snd"&&(n.target.textContent=t.snd.toggle()?"\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A":"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A"),s==="out"&&(t.save(),location.reload())}}map(){let t=this.G,e=t.world.nav,i=t.p;t.mode="panel",t.release();let n=this.show('<h2>\u041F\u043B\u0430\u043D \u044D\u0442\u0430\u0436\u0430</h2><canvas id="plan" width="1500" height="900"></canvas><div class="leg"><span><b>\u0436\u0451\u043B\u0442\u044B\u0439 \u0442\u0440\u0435\u0443\u0433\u043E\u043B\u044C\u043D\u0438\u043A</b> \u044D\u0442\u043E \u0442\u044B</span><span><b>\u043A\u0440\u0430\u0441\u043D\u044B\u0435 \u043A\u0432\u0430\u0434\u0440\u0430\u0442\u044B</b> \u0449\u0438\u0442\u043A\u0438 \u0431\u0435\u0437 \u0442\u043E\u043A\u0430</span><span><b>\u0433\u043E\u043B\u0443\u0431\u044B\u043C</b> \u0432\u043E\u0434\u0430</span><span><b>\u0442\u0435\u043C\u043D\u0435\u0435</b> \u043D\u0438\u0436\u043D\u0438\u0435 \u044D\u0442\u0430\u0436\u0438</span></div><div class="acts"><button class="big" data-a="go">\u0417\u0430\u043A\u0440\u044B\u0442\u044C</button></div>');n.onclick=u=>{u.target.dataset.a&&this.resume()};let s=bn("plan").getContext("2d"),o=1500/91,a=u=>(u+27)*o,c=u=>(u+48)*o*1;s.canvas.height=Math.round(80*o);let l=[...Array(e.n).keys()].sort((u,f)=>e.y[u]-e.y[f]);for(let u of l){let f=e.y[u],d=e.x[u]>Ne.x0&&e.x[u]<Ne.x1&&e.z[u]>Ne.z0&&e.z[u]<Ne.z1&&f<-.2;s.fillStyle=d?"#2f5d5a":f<-4?"#4a3a20":f<-.6?"#6d5a30":f>3?"#e2cf98":"#a08a4e",s.fillRect(a(e.x[u]-sn/2)-.5,c(e.z[u]-sn/2)-.5,sn*o+1,sn*o+1)}s.font="700 30px CO, sans-serif",s.textAlign="center";let h=(u,f,d,g="#1a1205")=>{s.fillStyle=g,s.fillText(u,a(f),c(d))};h("\u0411\u043E\u043B\u044C\u0448\u043E\u0439 \u0437\u0430\u043B",0,-14),h("\u0431\u0430\u043B\u043A\u043E\u043D",14,-39.4),h("\u043A\u043E\u043B\u043E\u0434\u0435\u0446",49,9),h("\u0431\u0430\u0441\u0441\u0435\u0439\u043D\u044B",20,16.6,"#d8ece4"),h("\u043D\u0430\u0441\u043E\u0441\u043D\u0430\u044F",32,29.4,"#e9dfc4"),h("\u043B\u0438\u0444\u0442",5.4,-45.2,"#e9dfc4");for(let u of t.world.pan)s.fillStyle=u.done?"#7fae5a":"#c8402a",s.fillRect(a(u.x)-13,c(u.z)-13,26,26),s.strokeStyle="#0b0906",s.lineWidth=4,s.strokeRect(a(u.x)-13,c(u.z)-13,26,26);s.save(),s.translate(a(i.x),c(i.z)),s.rotate(-i.yaw),s.fillStyle="#ffd84a",s.strokeStyle="#0b0906",s.lineWidth=5,s.beginPath(),s.moveTo(0,-24),s.lineTo(16,18),s.lineTo(0,9),s.lineTo(-16,18),s.closePath(),s.stroke(),s.fill(),s.restore()}note(t){let e=this.G;e.mode="panel",e.release();let i=ha[t],n=this.show(`<div class="sheetp"><h3>${i[0]}</h3><p>${i[1]}</p></div><div class="acts"><button class="big" data-a="go">\u0414\u0430\u043B\u044C\u0448\u0435</button></div>`,"read");n.onclick=s=>{s.target.dataset.a&&this.resume()}}album(){let t=this.G,e=t.x;t.mode="panel",t.release();let i=this.show(`<h2>\u0410\u043B\u044C\u0431\u043E\u043C</h2><div class="odd">${uf.map((n,s)=>`<figure>${e.odd[s]?`<img alt="" src="${e.odd[s].length>9?e.odd[s]:""}">`:"<div></div>"}<figcaption>${e.odd[s]?n[0]:"\u043D\u0435 \u0441\u043D\u044F\u0442\u043E"}</figcaption></figure>`).join("")}</div>${e.notes.map(n=>`<p class="nt"><b>${ha[n][0]}.</b> ${ha[n][1]}</p>`).join("")}<div class="acts"><button class="big" data-a="go">\u0417\u0430\u043A\u0440\u044B\u0442\u044C</button></div>`,"alb");i.onclick=n=>{n.target.dataset.a&&this.resume()}}clock(t){return`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,"0")}`}dead(){let t=this.G;t.release(),setTimeout(()=>{let e=this.show(`<h2>${t.killer?.say?.[0]||"\u041E\u043D\u043E \u0434\u043E\u0442\u044F\u043D\u0443\u043B\u043E\u0441\u044C"}</h2><p>${t.killer?.say?t.killer.say[1]:t.done?"\u041E\u0436\u0438\u0432\u043B\u0451\u043D\u043D\u044B\u0435 \u0449\u0438\u0442\u043A\u0438 \u043E\u0441\u0442\u0430\u043B\u0438\u0441\u044C \u043F\u043E\u0434 \u0442\u043E\u043A\u043E\u043C, \u0442\u044B \u043E\u0447\u043D\u0451\u0448\u044C\u0441\u044F \u0443 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0433\u043E.":"\u041F\u0440\u044F\u0447\u044C\u0441\u044F \u0432 \u0448\u043A\u0430\u0444\u0447\u0438\u043A\u0430\u0445, \u0432 \u043C\u0430\u043B\u0435\u043D\u044C\u043A\u0438\u0445 \u043A\u043E\u043C\u043D\u0430\u0442\u0430\u0445 \u0434\u0435\u0440\u0436\u0438\u0441\u044C \u043F\u043E\u0434\u0430\u043B\u044C\u0448\u0435 \u043E\u0442 \u0434\u0432\u0435\u0440\u0438, \u0430 \u0432 \u0431\u0430\u0441\u0441\u0435\u0439\u043D\u0435 \u043C\u043E\u0436\u043D\u043E \u043D\u044B\u0440\u043D\u0443\u0442\u044C."}</p><div class="acts"><button class="big" data-a="go">\u041E\u0447\u043D\u0443\u0442\u044C\u0441\u044F</button><button class="mid" data-a="out">\u0412\u044B\u0439\u0442\u0438</button></div>`,"dead");e.onclick=i=>{let n=i.target.dataset.a;n==="go"&&(this.close(),t.start(t.saved()),t.capture()),n==="out"&&location.reload()}},500)}won(){let t=this.G;t.release(),setTimeout(()=>{let e=this.show(`<h2>\u041B\u0438\u0444\u0442 \u043F\u043E\u0435\u0445\u0430\u043B</h2><p>\u0422\u044B \u0432\u044B\u0431\u0440\u0430\u043B\u0441\u044F \u0441 \u044D\u0442\u0430\u0436\u0430 \u0437\u0430 ${this.clock(t.time)}. \u041E\u043D\u043E \u0434\u043E\u0442\u044F\u043D\u0443\u043B\u043E\u0441\u044C \u0434\u043E \u0442\u0435\u0431\u044F \u0440\u0430\u0437: ${t.deaths}. \u0421\u0442\u0440\u0430\u043D\u043D\u043E\u0441\u0442\u0435\u0439 \u0441\u043D\u044F\u0442\u043E: ${Object.keys(t.x.odd).length} \u0438\u0437 8.</p><div class="acts"><button class="big" data-a="go">\u0415\u0449\u0451 \u0440\u0430\u0437</button><button class="mid" data-a="out">\u041D\u0430 \u043E\u0431\u043B\u043E\u0436\u043A\u0443</button></div>`,"won");e.onclick=i=>{let n=i.target.dataset.a;n==="go"&&(this.close(),t.wf=0,t.start(null),t.capture()),n==="out"&&location.reload()}},1800)}};var ga=(r=0,t=0,e=0)=>new D(r,t,e),A0=(r,t,e)=>Math.max(t,Math.min(e,r)),C_=r=>Math.atan2(Math.sin(r),Math.cos(r)),R0=r=>r[Math.floor(Math.random()*r.length)],ao=ga(),uh=class{constructor(t){this.G=t,this.last=null;try{this.last=localStorage.getItem("corner-scene")}catch{}}begin(){this.G.demo=this,this.next()}end(){let t=this.G;t.demo=null,t.drive=null,t.veil=0}next(t){let e=this.G,i=["giant","mimic","vine","wall"].filter(n=>n!==this.last);this.k=t||R0(i),this.last=this.k;try{localStorage.setItem("corner-scene",this.k)}catch{}e.start(null),e.hint=9,e.first=0,e.g.met=5,e.g.away(1e9),e.bat=1,e.spare=5,e.veil=1,e.black=0;for(let n of e.mon)n.cool=1e9;this.t=0,this.st=0,this.path=null,this.out=0,this.to=null,this.look=null,this.v=.62,this.hold=0,this.kill=Math.random()<.5,this[this.k+"0"](),e.eyes(.016),e.world.dirty=1}at(t,e,i,n){Object.assign(this.G.p,{x:t,y:e,z:i,yaw:n,pitch:-.03})}go(t,e,i){let n=this.G.world,s=this.G.p;this.path=n.path(n.node(s.x,s.y,s.z,0,6),n.node(t,e,i,0,6),0),this.i=0}walk(t){let e=this.G,i=e.p,n=e.world.nav,s=e.drive||(e.drive={f:0,r:0}),o=0,a=0;if(this.path&&this.i<this.path.length-1){for(;this.i<this.path.length-1&&Math.hypot(n.x[this.path[this.i]]-i.x,n.z[this.path[this.i]]-i.z)<1.1;)this.i++;let d=this.path[this.i],g=n.x[d]-i.x,y=n.z[d]-i.z,m=Math.hypot(g,y)||1,p=Math.sin(i.yaw),v=Math.cos(i.yaw);o=(-p*g-v*y)/m*this.v,a=(v*g-p*y)/m*this.v;let _=this.path[Math.min(this.path.length-1,this.i+5)];this.dir=Math.atan2(-(n.x[_]-i.x),-(n.z[_]-i.z))}else this.path=null;let c=Math.min(1,t*5);s.f+=(o-s.f)*c,s.r+=(a-s.r)*c;let l=this.dir??i.yaw,h=-.03;this.look?(ao.subVectors(this.look,e.eye),l=Math.atan2(-ao.x,-ao.z),h=Math.atan2(ao.y,Math.hypot(ao.x,ao.z))):(l+=Math.sin(this.t*.63)*.26+Math.sin(this.t*.29+1)*.14,h+=Math.sin(this.t*.47)*.07);let u=C_(l-i.yaw),f=this.look?2.6:1.7;this.wy=(this.wy||0)+(u*f-(this.wy||0))*Math.min(1,t*5),this.wp=(this.wp||0)+((h-i.pitch)*f-(this.wp||0))*Math.min(1,t*5),i.yaw+=this.wy*t,i.pitch=A0(i.pitch+this.wp*t,-1.2,1.25)}update(t){let e=this.G;this.t+=t,e.mode==="play"?(this.walk(t),this[this.k](t)):e.mode!=="dying"&&(this.out=1),this.t>34&&(this.out=1),e.veil=A0(e.veil+(this.out?t*1.5:-t*.8),0,1),this.out&&e.veil>=1&&this.next()}giant0(){this.at(27.4,0,-30,-Math.PI/2),this.dir=-Math.PI/2,this.go(43.6,0,-30.2),this.v=.72}giant(t){let e=this.G,i=e.g;if(this.st===0&&(e.p.x>42.6||!this.path)&&(this.path=null,this.st=1,this.look=ga(48.4,1.7,-27.6),this.hold=0),this.st===1&&(this.hold+=t)>.9){let n=i.edge(e.eye,ga(49.4,2,-24.6),ga(48.2,2,-29.8),0);this.st=2,n?i.begin({...n}):this.out=1,this.hold=0}this.st===2&&(this.hold+=t,this.hold>3&&(this.look=i.on?i.head:null),this.hold>7&&!this.path&&(this.go(33,0,-30),this.v=.5),this.hold>9.4&&(this.out=1))}mimic0(){let t=R0([[-4,-16.5],[4,-16.5],[-10.8,-16.5],[10.8,-16.5]]),e=t[0]<0?-1:1;this.at(e*-6+Math.random()*2,0,-21.5,e>0?-Math.PI/2:Math.PI/2),this.c=t,this.go(t[0]-e*1.6,0,t[1]+(Math.random()<.5?3:-3)),this.G.mon[0].settle(t)}mimic(t){let e=this.G,i=e.mon[0],n=Math.hypot(e.p.x-this.c[0],e.p.z-this.c[1]);this.st===0&&(n<3.7||!this.path)&&(this.st=1,this.path=null,this.look=ga(this.c[0],5.4,this.c[1]),i.k=1),i.act==="grow"&&i.out>.25&&(this.look=i.head),i.act==="watch"&&(this.look=i.head,!this.kill&&i.at>2.4&&this.st===1&&(this.st=2,this.v=.6,this.go(this.c[0]+(e.p.x-this.c[0])*3.6,0,this.c[1]+(e.p.z-this.c[1])*2.6),this.hold=0)),this.st===2&&(this.hold+=t)>3.6&&(this.out=1)}vine0(){this.at(49,0,-5.2,Math.PI),this.dir=Math.PI,this.go(48.4,0,1.7)}vine(t){let e=this.G,i=e.mon[1];this.st===0&&e.p.z>1&&(this.st=1,this.path=null,this.look=i.head,this.hold=0,i.cool=0),this.st===1&&(this.hold+=t,this.hold>1.8&&(i.al=Math.max(i.al,.5)),this.hold>4.6&&(i.al=1.1),i.act==="near"&&i.got&&(this.st=2,this.hold=0)),this.st===2&&(this.hold+=t,i.al=1,this.hold>3.2&&this.kill&&!this.path&&i.act==="near"&&(this.v=1,this.go(44,0,1.7)),this.hold>6.2&&e.mode==="play"&&i.act!=="lash"&&(this.out=1))}wall0(){let t=Math.random()<.5;this.west=t,t?(this.at(-15,0,-8,Math.PI),this.dir=Math.PI,this.go(-15,0,15)):(this.at(49,0,-27,Math.PI),this.dir=Math.PI,this.go(49,0,-3)),this.sg=Math.random()<.5?-1:1}wall(t){let e=this.G,i=e.mon[2];if(this.st===0&&this.t>2.6){this.st=1,i.sd=this.sg;let n=i.rails[this.west?1:0];i.spawn(n,n.L-(this.west?20.6-(e.p.z+9.2)+2:0)-(this.west?0:-1.6-e.p.z-7.5),this.sg*1.2),i.hold=3.2}this.st===1&&(i.pos.distanceTo(e.eye)<7.2&&(this.look=i.head,this.v=.12,(this.hold+=t)>1.5&&(i.hold=0)),(i.act==="flee"||this.hold>3.4)&&(this.st=2,this.hold=0,this.v=.55)),this.st===2&&(this.hold+=t,this.hold>.8&&(this.look=null),this.hold>1.6&&e.torch&&(e.torch=0),this.hold>3.4&&(this.st=3,this.hold=0,this.kill?(e.torch=1,i.show(1),i.on=1,i.hurt=9,i.strike()):this.out=1))}};var Sn=r=>document.getElementById(r),$n=Sn("cv"),bf=(r,t)=>{document.body.className="off",Sn("hud").hidden=!0,window.why?window.why.show(r,t):(Sn("play").textContent="\u041D\u0435 \u0437\u0430\u043F\u0443\u0441\u0442\u0438\u043B\u043E\u0441\u044C",Sn("warn").textContent=String(r?.message||r))},I0=/[?&]lite/.test(location.search);if(window.why?.phone)throw new Error("phone");var he;try{he=new Bl($n,I0),window.gpuName=he.gpu}catch(r){throw bf(r),r}var Ss=new Ol,Q=new lh(he,Ss),co=new hh(Q);window.game=Q;location.host==="127.0.0.1:48613"&&(Q.onpulse=(r,t)=>{fetch(`pulse?k=${r}&v=${t.toFixed(2)}`,{keepalive:!0}).catch(()=>{})},setInterval(()=>fetch("pulse/on").catch(()=>{}),2e4),fetch("pulse/on").then(r=>r.json()).then(r=>{Sn("warn").textContent=r.motor?"\u0422\u0430\u0447\u043F\u0430\u0434 \u043D\u0430 \u0441\u0432\u044F\u0437\u0438. \u0414\u0435\u0440\u0436\u0438 \u043D\u0430 \u043D\u0451\u043C \u043F\u0430\u043B\u0435\u0446, \u0448\u0430\u0433\u0438 \u0438 \u0442\u043E\u043F\u043E\u0442 \u0431\u0443\u0434\u0443\u0442 \u0442\u043E\u043B\u043A\u0430\u0442\u044C\u0441\u044F.":"\u041C\u043E\u0442\u043E\u0440 \u0442\u0430\u0447\u043F\u0430\u0434\u0430 \u043D\u0435 \u043E\u0442\u043E\u0437\u0432\u0430\u043B\u0441\u044F, \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u0442\u043E\u043B\u0447\u043A\u043E\u0432 \u043D\u0435 \u0431\u0443\u0434\u0435\u0442."}).catch(()=>{}));try{Object.assign(Q.opts,JSON.parse(localStorage.getItem("corner-opts")||"{}"))}catch{}Q.apply=()=>{he.fx.uGain.value=Q.opts.gain,he.lines=Q.opts.lines,he.size();try{localStorage.setItem("corner-opts",JSON.stringify(Q.opts))}catch{}};Q.apply();addEventListener("resize",()=>he.size());var ya=new uh(Q),P_=matchMedia("(prefers-reduced-motion: reduce)").matches,L0=1,I_=async()=>{let r=y0();await Promise.all([he.load().then(()=>Q.load(r)),document.fonts.load("900 100px XC","\u0418\u0417").catch(()=>0)]),he.cap=540,he.size(),ya.begin();let t=Q.saved(),e=Sn("play");if(e.disabled=!1,e.textContent=t?"\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C":"\u0418\u0433\u0440\u0430\u0442\u044C",Sn("again").hidden=!t,Q.update(1/60),he.draw(),he.bad)throw Object.assign(new Error(he.bad),{code:"shader"});window.booted=1,/swiftshader|llvmpipe|softpipe|software|basic render/i.test(he.gpu)&&window.why?.soft(he.gpu)},D0=r=>{Ss.wake(),L0=null,ya.end(),he.cap=0,document.body.className="play",scrollTo(0,0),Sn("hud").hidden=!1,he.size(),Q.start(r),$n.focus({preventScroll:!0}),Q.capture()};Sn("play").onclick=()=>D0(Q.saved());Sn("again").onclick=()=>{Q.wipe(),D0(null)};var lo=()=>document.pointerLockElement===$n,z0=()=>!document.hidden&&document.hasFocus();Q.capture=()=>{if(!(Q.mode!=="play"||Q.demo)){$n.focus({preventScroll:!0});try{$n.requestPointerLock()?.catch?.(()=>{})}catch{}}};Q.release=()=>{Q.keys={},lo()&&document.exitPointerLock()};document.addEventListener("pointerlockchange",()=>{if(lo()){Q.off=!1;return}if(Q.keys={},Q.mode!=="play"||Q.free||Q.demo)return;let r=performance.now()-(Q.altAt||-9999)<700;setTimeout(()=>{lo()||Q.mode!=="play"||(z0()&&!r?co.pause():Q.off=!0)},90)});document.addEventListener("mousemove",r=>{if(!lo()&&!Q.free||Q.mode!=="play"||Math.abs(r.movementX)>500||Math.abs(r.movementY)>500||Q.x.hug)return;let t=Q.p,e=.0021*Q.opts.sens*(Q.fix?.25:1);t.yaw-=r.movementX*e,t.pitch=Math.max(-1.5,Math.min(1.5,t.pitch-r.movementY*e))});$n.addEventListener("mousedown",r=>{if(!(Q.mode!=="play"||Q.demo)){if(!lo()&&!Q.free){Q.off=!1,Q.capture();return}r.button===0&&Q.use(),r.button===2&&Q.x.flash()}});$n.addEventListener("contextmenu",r=>r.preventDefault());addEventListener("wheel",r=>{Q.mode==="play"&&Q.hold&&Q.spin(Math.sign(r.deltaY)*.05)},{passive:!0});var N0={KeyW:"fwd",ArrowUp:"fwd",KeyS:"back",ArrowDown:"back",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",Space:"jump",ShiftLeft:"run",ShiftRight:"run",KeyC:"crouch",ControlLeft:"crouch"};addEventListener("keydown",r=>{if(document.body.classList.contains("play")){if(r.key==="Alt"||r.key==="Meta"){Q.altAt=performance.now(),r.preventDefault();return}if(!(r.altKey||r.metaKey)){if(Q.mode==="dying"){r.code==="KeyQ"&&!r.repeat&&Q.x.flash();return}if(Q.mode==="play"){if(!lo()&&!Q.free&&(Q.off=!1,Q.capture()),r.code==="Space"&&Q.fix){r.preventDefault(),r.repeat||Q.use();return}let t=N0[r.code];if(t){t==="jump"&&r.repeat||(Q.keys[t]=!0),r.preventDefault();return}if(r.code==="KeyQ"||r.code==="KeyR"){Q.hold?Q.spin(r.code==="KeyQ"?.13:-.13):r.code==="KeyQ"&&!r.repeat&&Q.x.flash();return}if(r.repeat)return;if(r.code==="KeyE")Q.use();else if(r.code==="KeyF"){if(!Q.p.hide){if(!Q.torch&&Q.bat<=0)if(Q.spare>0)Q.spare--,Q.bat=1;else{Ss.play("empty"),Q.tip("\u0411\u0430\u0442\u0430\u0440\u0435\u0439\u043A\u0430 \u0441\u0435\u043B\u0430. \u0418\u0449\u0438 \u043D\u043E\u0432\u0443\u044E \u0432 \u0441\u0442\u043E\u043B\u0430\u0445 \u0438 \u0448\u043A\u0430\u0444\u0430\u0445");return}Q.torch=Q.torch?0:1,Ss.play("click")}}else r.code==="KeyM"||r.code==="Tab"?(r.preventDefault(),co.map()):r.code==="KeyJ"?co.album():(r.code==="Escape"||r.code==="KeyP")&&co.pause()}else Q.mode==="panel"&&["KeyM","KeyJ","Tab","Escape","KeyP","KeyE"].includes(r.code)&&(r.preventDefault(),co.resume())}}});addEventListener("keyup",r=>{if(r.key==="Alt"||r.key==="Meta"){Q.altAt=performance.now(),r.preventDefault();return}let t=N0[r.code];t&&(Q.keys[t]=!1)});addEventListener("blur",()=>{Q.keys={},Ss.hush(!0)});addEventListener("focus",()=>{Ss.hush(!1),Q.off&&Q.capture()});document.addEventListener("visibilitychange",()=>Ss.hush(document.hidden));var C0=0,fh=0,xa=0,P0=0,dh=.033,U0=r=>{requestAnimationFrame(U0);let t=Math.min(.05,(r-C0)/1e3||0);if(C0=r,!(!window.booted||Q.hand)){if(L0){if(document.hidden||scrollY>innerHeight*.75||he.stop||(xa+=t,xa<1/31))return;let e=Math.min(.05,xa);dh=dh*.95+xa*.05,xa=0,ya.update(e),Q.update(e),he.draw(),P_&&ya.t>1&&(he.stop=1),(P0+=e)>3&&(P0=0,dh>.075&&(he.cap>300?(he.cap-=120,he.size()):dh>.16&&ya.t>2&&(he.stop=1)));return}if(Q.mode!=="panel"&&!(Q.mode==="play"&&!Q.free&&(Q.off||!z0()))){if(Q.update(t),Q.mode==="play"&&co.tick(),he.draw(),Q.x.snap!=null){let e=document.createElement("canvas");e.width=256,e.height=144,e.getContext("2d").drawImage($n,0,0,256,144),Q.x.odd[Q.x.snap]=e.toDataURL("image/jpeg",.72),Q.x.snap=null,Q.save()}!Q.auto&&Q.mode==="play"&&(fh=fh*.97+t*.03,fh>.034&&he.lines>(he.lite?240:420)&&Q.time>4&&(he.lines-=60,he.size(),fh=.016))}}};requestAnimationFrame(U0);$n.addEventListener("webglcontextlost",r=>{r.preventDefault(),Q.release(),Ss.hush(!0),window.booted=0,bf(Object.assign(new Error("webglcontextlost"),{code:"lost"}))});I_().catch(r=>{if(r.code==="shader"&&!I0){location.replace(location.pathname+"?lite");return}throw bf(r),r});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
