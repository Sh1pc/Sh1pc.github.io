var hh=0,Rl=1,uh=2;var Cl=1,fh=2,Pi=3,Ji=0,Ze=1,Xe=2,sn=0,Bn=1,Il=2,Pl=3,Ll=4,dh=5,wn=100,ph=101,mh=102,gh=103,yh=104,xh=200,vh=201,_h=202,Mh=203,so=204,ro=205,bh=206,wh=207,Sh=208,Eh=209,Th=210,Ah=211,Rh=212,Ch=213,Ih=214,Io=0,Po=1,Lo=2,Gn=3,Do=4,Uo=5,Fo=6,No=7,Dl=0,Ph=1,Lh=2,rn=0,Dh=1,Uh=2,Fh=3,Nh=4,kh=5,zh=6,Oh=7;var Ul=300,$n=301,Zn=302,ko=303,zo=304,fr=306,Ms=1e3,bn=1001,oo=1002,Re=1003,Bh=1004;var Kn=1005;var wi=1006,Oo=1007;var Li=1008;var Di=1009,Fl=1010,Nl=1011,Cs=1012,Bo=1013,Ui=1014,Fi=1015,Ni=1016,Go=1017,Ho=1018,Is=1020,kl=35902,zl=35899,Ol=1021,Bl=1022,ti=1023,bs=1026,Ps=1027,Gl=1028,Vo=1029,Hl=1030,Wo=1031;var Xo=1033,dr=33776,pr=33777,mr=33778,gr=33779,qo=35840,Yo=35841,$o=35842,Zo=35843,Ko=36196,Jo=37492,jo=37496,Qo=37808,ta=37809,ea=37810,ia=37811,na=37812,sa=37813,ra=37814,oa=37815,aa=37816,la=37817,ca=37818,ha=37819,ua=37820,fa=37821,da=36492,pa=36494,ma=36495,ga=36283,ya=36284,xa=36285,va=36286;var Ks=2300,ao=2301,io=2302,Ml=2400,bl=2401,wl=2402;var Gh=3200,Hh=3201;var Vh=0,Wh=1,on="",li="srgb",ji="srgb-linear",Js="linear",ue="srgb";var On=7680;var Sl=519,Xh=512,qh=513,Yh=514,Vl=515,$h=516,Zh=517,Kh=518,Jh=519,El=35044;var Ei="300 es",bi=2e3,js=2001;var Qi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let s=0,o=n.length;s<o;s++)n[s].call(this,t);t.target=null}}},Ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var no=Math.PI/180,lo=180/Math.PI;function yr(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ge[r&255]+Ge[r>>8&255]+Ge[r>>16&255]+Ge[r>>24&255]+"-"+Ge[t&255]+Ge[t>>8&255]+"-"+Ge[t>>16&15|64]+Ge[t>>24&255]+"-"+Ge[e&63|128]+Ge[e>>8&255]+"-"+Ge[e>>16&255]+Ge[e>>24&255]+Ge[i&255]+Ge[i>>8&255]+Ge[i>>16&255]+Ge[i>>24&255]).toLowerCase()}function te(r,t,e){return Math.max(t,Math.min(e,r))}function vf(r,t){return(r%t+t)%t}function Ja(r,t,e){return(1-e)*r+e*t}function Ws(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Je(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var ne=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*n+t.x,this.y=s*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Si=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,o,a){let c=i[n+0],l=i[n+1],h=i[n+2],u=i[n+3],f=s[o+0],d=s[o+1],m=s[o+2],y=s[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=y;return}if(u!==y||c!==f||l!==d||h!==m){let g=1-a,p=c*f+l*d+h*m+u*y,_=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let E=Math.sqrt(x),S=Math.atan2(E,p*_);g=Math.sin(g*S)/E,a=Math.sin(a*S)/E}let v=a*_;if(c=c*g+f*v,l=l*g+d*v,h=h*g+m*v,u=u*g+y*v,g===1-a){let E=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=E,l*=E,h*=E,u*=E}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,s,o){let a=i[n],c=i[n+1],l=i[n+2],h=i[n+3],u=s[o],f=s[o+1],d=s[o+2],m=s[o+3];return t[e]=a*m+h*u+c*d-l*f,t[e+1]=c*m+h*f+l*u-a*d,t[e+2]=l*m+h*d+a*f-c*u,t[e+3]=h*m-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(n/2),u=a(s/2),f=c(i/2),d=c(n/2),m=c(s/2);switch(o){case"XYZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"YZX":this._x=f*h*u+l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u-f*d*m;break;case"XZY":this._x=f*h*u-l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(s-l)*d,this._z=(o-n)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(n+o)/d,this._z=(s+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(s-l)/d,this._x=(n+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-n)/d,this._x=(s+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+n*l-s*c,this._y=n*h+o*c+s*a-i*l,this._z=s*h+o*l+i*c-n*a,this._w=o*h-i*a-n*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,n=this._y,s=this._z,o=this._w,a=o*t._w+i*t._x+n*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=n,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*n+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=n*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class r{constructor(t=0,e=0,i=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*n-a*i),h=2*(a*e-s*n),u=2*(s*i-o*e);return this.x=e+c*l+o*u-a*h,this.y=i+c*h+a*l-s*u,this.z=n+c*u+s*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=n*c-s*a,this.y=s*o-i*c,this.z=i*a-n*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ja.copy(this).projectOnVector(t),this.sub(ja)}reflect(t){return this.sub(ja.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ja=new B,Gc=new Si,Yt=class r{constructor(t,e,i,n,s,o,a,c,l){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,o,a,c,l)}set(t,e,i,n,s,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=n,h[2]=a,h[3]=e,h[4]=s,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],m=i[8],y=n[0],g=n[3],p=n[6],_=n[1],x=n[4],v=n[7],E=n[2],S=n[5],R=n[8];return s[0]=o*y+a*_+c*E,s[3]=o*g+a*x+c*S,s[6]=o*p+a*v+c*R,s[1]=l*y+h*_+u*E,s[4]=l*g+h*x+u*S,s[7]=l*p+h*v+u*R,s[2]=f*y+d*_+m*E,s[5]=f*g+d*x+m*S,s[8]=f*p+d*v+m*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*s*h+i*a*c+n*s*l-n*o*c}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*s,d=l*s-o*c,m=e*u+i*f+n*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return t[0]=u*y,t[1]=(n*l-h*i)*y,t[2]=(a*i-n*o)*y,t[3]=f*y,t[4]=(h*e-n*c)*y,t[5]=(n*s-a*e)*y,t[6]=d*y,t[7]=(i*c-l*e)*y,t[8]=(o*e-i*s)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-n*l,n*c,-n*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Qa.makeScale(t,e)),this}rotate(t){return this.premultiply(Qa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Qa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Qa=new Yt;function Wl(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Qs(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function jh(){let r=Qs("canvas");return r.style.display="block",r}var Hc={};function ws(r){r in Hc||(Hc[r]=!0,console.warn(r))}function Qh(r,t,e){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var Vc=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wc=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _f(){let r={enabled:!0,workingColorSpace:ji,spaces:{},convert:function(n,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ue&&(n.r=Ki(n.r),n.g=Ki(n.g),n.b=Ki(n.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ue&&(n.r=_s(n.r),n.g=_s(n.g),n.b=_s(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===on?Js:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,o){return n.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,s){return ws("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(n,s)},toWorkingColorSpace:function(n,s){return ws("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(n,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[ji]:{primaries:t,whitePoint:i,transfer:Js,toXYZ:Vc,fromXYZ:Wc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:li},outputColorSpaceConfig:{drawingBufferColorSpace:li}},[li]:{primaries:t,whitePoint:i,transfer:ue,toXYZ:Vc,fromXYZ:Wc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:li}}}),r}var ie=_f();function Ki(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function _s(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var ls,co=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ls===void 0&&(ls=Qs("canvas")),ls.width=t.width,ls.height=t.height;let n=ls.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=ls}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Qs("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let o=0;o<s.length;o++)s[o]=Ki(s[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ki(e[i]/255)*255):e[i]=Ki(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Mf=0,Ss=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Mf++}),this.uuid=yr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?s.push(tl(n[o].image)):s.push(tl(n[o]))}else s=tl(n);i.url=s}return e||(t.images[this.uuid]=i),i}};function tl(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?co.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var bf=0,el=new B,je=class r extends Qi{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,i=bn,n=bn,s=wi,o=Li,a=ti,c=Di,l=r.DEFAULT_ANISOTROPY,h=on){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=yr(),this.name="",this.source=new Ss(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(el).x}get height(){return this.source.getSize(el).y}get depth(){return this.source.getSize(el).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ul)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ms:t.x=t.x-Math.floor(t.x);break;case bn:t.x=t.x<0?0:1;break;case oo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ms:t.y=t.y-Math.floor(t.y);break;case bn:t.y=t.y<0?0:1;break;case oo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};je.DEFAULT_IMAGE=null;je.DEFAULT_MAPPING=Ul;je.DEFAULT_ANISOTROPY=1;var ae=class r{constructor(t=0,e=0,i=0,n=1){r.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],m=c[9],y=c[2],g=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(l+1)/2,v=(d+1)/2,E=(p+1)/2,S=(h+f)/4,R=(u+y)/4,A=(m+g)/4;return x>v&&x>E?x<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(x),n=S/i,s=R/i):v>E?v<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(v),i=S/n,s=A/n):E<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(E),i=R/s,n=A/s),this.set(i,n,s,e),this}let _=Math.sqrt((g-m)*(g-m)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(u-y)/_,this.z=(f-h)/_,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ho=class extends Qi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ae(0,0,t,e),this.scissorTest=!1,this.viewport=new ae(0,0,t,e);let n={width:t,height:e,depth:i.depth},s=new je(n);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:wi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isArrayTexture=this.textures[n].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Ss(n)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ke=class extends ho{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Hn=class extends je{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Re,this.minFilter=Re,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var uo=class extends je{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Re,this.minFilter=Re,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Sn=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(vi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(vi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=vi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,vi):vi.fromBufferAttribute(s,o),vi.applyMatrix4(t.matrixWorld),this.expandByPoint(vi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Pr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Pr.copy(i.boundingBox)),Pr.applyMatrix4(t.matrixWorld),this.union(Pr)}let n=t.children;for(let s=0,o=n.length;s<o;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,vi),vi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Xs),Lr.subVectors(this.max,Xs),cs.subVectors(t.a,Xs),hs.subVectors(t.b,Xs),us.subVectors(t.c,Xs),gn.subVectors(hs,cs),yn.subVectors(us,hs),Fn.subVectors(cs,us);let e=[0,-gn.z,gn.y,0,-yn.z,yn.y,0,-Fn.z,Fn.y,gn.z,0,-gn.x,yn.z,0,-yn.x,Fn.z,0,-Fn.x,-gn.y,gn.x,0,-yn.y,yn.x,0,-Fn.y,Fn.x,0];return!il(e,cs,hs,us,Lr)||(e=[1,0,0,0,1,0,0,0,1],!il(e,cs,hs,us,Lr))?!1:(Dr.crossVectors(gn,yn),e=[Dr.x,Dr.y,Dr.z],il(e,cs,hs,us,Lr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Wi=[new B,new B,new B,new B,new B,new B,new B,new B],vi=new B,Pr=new Sn,cs=new B,hs=new B,us=new B,gn=new B,yn=new B,Fn=new B,Xs=new B,Lr=new B,Dr=new B,Nn=new B;function il(r,t,e,i,n){for(let s=0,o=r.length-3;s<=o;s+=3){Nn.fromArray(r,s);let a=n.x*Math.abs(Nn.x)+n.y*Math.abs(Nn.y)+n.z*Math.abs(Nn.z),c=t.dot(Nn),l=e.dot(Nn),h=i.dot(Nn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var wf=new Sn,qs=new B,nl=new B,Ii=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):wf.setFromPoints(t).getCenter(i);let n=0;for(let s=0,o=t.length;s<o;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qs.subVectors(t,this.center);let e=qs.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(qs,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(nl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qs.copy(t.center).add(nl)),this.expandByPoint(qs.copy(t.center).sub(nl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Xi=new B,sl=new B,Ur=new B,xn=new B,rl=new B,Fr=new B,ol=new B,Es=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xi.copy(this.origin).addScaledVector(this.direction,e),Xi.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){sl.copy(t).add(e).multiplyScalar(.5),Ur.copy(e).sub(t).normalize(),xn.copy(this.origin).sub(sl);let s=t.distanceTo(e)*.5,o=-this.direction.dot(Ur),a=xn.dot(this.direction),c=-xn.dot(Ur),l=xn.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*c-a,f=o*a-c,m=s*h,u>=0)if(f>=-m)if(f<=m){let y=1/h;u*=y,f*=y,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-s,-c),s),d=f*(f+2*c)+l):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(sl).addScaledVector(Ur,f),d}intersectSphere(t,e){Xi.subVectors(t.center,this.origin);let i=Xi.dot(this.direction),n=Xi.dot(Xi)-i*i,s=t.radius*t.radius;if(n>s)return null;let o=Math.sqrt(s-n),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,n=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,n=(t.min.x-f.x)*l),h>=0?(s=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||s>n||((s>i||isNaN(i))&&(i=s),(o<n||isNaN(n))&&(n=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),i>c||a>n)||((a>i||i!==i)&&(i=a),(c<n||n!==n)&&(n=c),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Xi)!==null}intersectTriangle(t,e,i,n,s){rl.subVectors(e,t),Fr.subVectors(i,t),ol.crossVectors(rl,Fr);let o=this.direction.dot(ol),a;if(o>0){if(n)return null;a=1}else if(o<0)a=-1,o=-o;else return null;xn.subVectors(this.origin,t);let c=a*this.direction.dot(Fr.crossVectors(xn,Fr));if(c<0)return null;let l=a*this.direction.dot(rl.cross(xn));if(l<0||c+l>o)return null;let h=-a*xn.dot(ol);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},me=class r{constructor(t,e,i,n,s,o,a,c,l,h,u,f,d,m,y,g){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,o,a,c,l,h,u,f,d,m,y,g)}set(t,e,i,n,s,o,a,c,l,h,u,f,d,m,y,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=y,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,n=1/fs.setFromMatrixColumn(t,0).length(),s=1/fs.setFromMatrixColumn(t,1).length(),o=1/fs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(n),l=Math.sin(n),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let f=o*h,d=o*u,m=a*h,y=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+m*l,e[5]=f-y*l,e[9]=-a*c,e[2]=y-f*l,e[6]=m+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,m=l*h,y=l*u;e[0]=f+y*a,e[4]=m*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=y+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,m=l*h,y=l*u;e[0]=f-y*a,e[4]=-o*u,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=y-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,d=o*u,m=a*h,y=a*u;e[0]=c*h,e[4]=m*l-d,e[8]=f*l+y,e[1]=c*u,e[5]=y*l+f,e[9]=d*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,m=a*c,y=a*l;e[0]=c*h,e[4]=y-f*u,e[8]=m*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+m,e[10]=f-y*u}else if(t.order==="XZY"){let f=o*c,d=o*l,m=a*c,y=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+y,e[5]=o*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=a*h,e[10]=y*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Sf,t,Ef)}lookAt(t,e,i){let n=this.elements;return oi.subVectors(t,e),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),vn.crossVectors(i,oi),vn.lengthSq()===0&&(Math.abs(i.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),vn.crossVectors(i,oi)),vn.normalize(),Nr.crossVectors(oi,vn),n[0]=vn.x,n[4]=Nr.x,n[8]=oi.x,n[1]=vn.y,n[5]=Nr.y,n[9]=oi.y,n[2]=vn.z,n[6]=Nr.z,n[10]=oi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],m=i[2],y=i[6],g=i[10],p=i[14],_=i[3],x=i[7],v=i[11],E=i[15],S=n[0],R=n[4],A=n[8],M=n[12],b=n[1],L=n[5],D=n[9],V=n[13],$=n[2],K=n[6],J=n[10],it=n[14],H=n[3],rt=n[7],j=n[11],ut=n[15];return s[0]=o*S+a*b+c*$+l*H,s[4]=o*R+a*L+c*K+l*rt,s[8]=o*A+a*D+c*J+l*j,s[12]=o*M+a*V+c*it+l*ut,s[1]=h*S+u*b+f*$+d*H,s[5]=h*R+u*L+f*K+d*rt,s[9]=h*A+u*D+f*J+d*j,s[13]=h*M+u*V+f*it+d*ut,s[2]=m*S+y*b+g*$+p*H,s[6]=m*R+y*L+g*K+p*rt,s[10]=m*A+y*D+g*J+p*j,s[14]=m*M+y*V+g*it+p*ut,s[3]=_*S+x*b+v*$+E*H,s[7]=_*R+x*L+v*K+E*rt,s[11]=_*A+x*D+v*J+E*j,s[15]=_*M+x*V+v*it+E*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],y=t[7],g=t[11],p=t[15];return m*(+s*c*u-n*l*u-s*a*f+i*l*f+n*a*d-i*c*d)+y*(+e*c*d-e*l*f+s*o*f-n*o*d+n*l*h-s*c*h)+g*(+e*l*u-e*a*d-s*o*u+i*o*d+s*a*h-i*l*h)+p*(-n*a*h-e*c*u+e*a*f+n*o*u-i*o*f+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],y=t[13],g=t[14],p=t[15],_=u*g*l-y*f*l+y*c*d-a*g*d-u*c*p+a*f*p,x=m*f*l-h*g*l-m*c*d+o*g*d+h*c*p-o*f*p,v=h*y*l-m*u*l+m*a*d-o*y*d-h*a*p+o*u*p,E=m*u*c-h*y*c-m*a*f+o*y*f+h*a*g-o*u*g,S=e*_+i*x+n*v+s*E;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/S;return t[0]=_*R,t[1]=(y*f*s-u*g*s-y*n*d+i*g*d+u*n*p-i*f*p)*R,t[2]=(a*g*s-y*c*s+y*n*l-i*g*l-a*n*p+i*c*p)*R,t[3]=(u*c*s-a*f*s-u*n*l+i*f*l+a*n*d-i*c*d)*R,t[4]=x*R,t[5]=(h*g*s-m*f*s+m*n*d-e*g*d-h*n*p+e*f*p)*R,t[6]=(m*c*s-o*g*s-m*n*l+e*g*l+o*n*p-e*c*p)*R,t[7]=(o*f*s-h*c*s+h*n*l-e*f*l-o*n*d+e*c*d)*R,t[8]=v*R,t[9]=(m*u*s-h*y*s-m*i*d+e*y*d+h*i*p-e*u*p)*R,t[10]=(o*y*s-m*a*s+m*i*l-e*y*l-o*i*p+e*a*p)*R,t[11]=(h*a*s-o*u*s-h*i*l+e*u*l+o*i*d-e*a*d)*R,t[12]=E*R,t[13]=(h*y*n-m*u*n+m*i*f-e*y*f-h*i*g+e*u*g)*R,t[14]=(m*a*n-o*y*n-m*i*c+e*y*c+o*i*g-e*a*g)*R,t[15]=(o*u*n-h*a*n+h*i*c-e*u*c-o*i*f+e*a*f)*R,this}scale(t){let e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),s=1-i,o=t.x,a=t.y,c=t.z,l=s*o,h=s*a;return this.set(l*o+i,l*a-n*c,l*c+n*a,0,l*a+n*c,h*a+i,h*c-n*o,0,l*c-n*a,h*c+n*o,s*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,o){return this.set(1,i,s,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,h=o+o,u=a+a,f=s*l,d=s*h,m=s*u,y=o*h,g=o*u,p=a*u,_=c*l,x=c*h,v=c*u,E=i.x,S=i.y,R=i.z;return n[0]=(1-(y+p))*E,n[1]=(d+v)*E,n[2]=(m-x)*E,n[3]=0,n[4]=(d-v)*S,n[5]=(1-(f+p))*S,n[6]=(g+_)*S,n[7]=0,n[8]=(m+x)*R,n[9]=(g-_)*R,n[10]=(1-(f+y))*R,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements,s=fs.set(n[0],n[1],n[2]).length(),o=fs.set(n[4],n[5],n[6]).length(),a=fs.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),t.x=n[12],t.y=n[13],t.z=n[14],_i.copy(this);let l=1/s,h=1/o,u=1/a;return _i.elements[0]*=l,_i.elements[1]*=l,_i.elements[2]*=l,_i.elements[4]*=h,_i.elements[5]*=h,_i.elements[6]*=h,_i.elements[8]*=u,_i.elements[9]*=u,_i.elements[10]*=u,e.setFromRotationMatrix(_i),i.x=s,i.y=o,i.z=a,this}makePerspective(t,e,i,n,s,o,a=bi,c=!1){let l=this.elements,h=2*s/(e-t),u=2*s/(i-n),f=(e+t)/(e-t),d=(i+n)/(i-n),m,y;if(c)m=s/(o-s),y=o*s/(o-s);else if(a===bi)m=-(o+s)/(o-s),y=-2*o*s/(o-s);else if(a===js)m=-o/(o-s),y=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,s,o,a=bi,c=!1){let l=this.elements,h=2/(e-t),u=2/(i-n),f=-(e+t)/(e-t),d=-(i+n)/(i-n),m,y;if(c)m=1/(o-s),y=o/(o-s);else if(a===bi)m=-2/(o-s),y=-(o+s)/(o-s);else if(a===js)m=-1/(o-s),y=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},fs=new B,_i=new me,Sf=new B(0,0,0),Ef=new B(1,1,1),vn=new B,Nr=new B,oi=new B,Xc=new me,qc=new Si,gi=class r{constructor(t=0,e=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,s=n[0],o=n[4],a=n[8],c=n[1],l=n[5],h=n[9],u=n[2],f=n[6],d=n[10];switch(e){case"XYZ":this._y=Math.asin(te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(te(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-te(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(te(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Xc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return qc.setFromEuler(this),this.setFromQuaternion(qc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gi.DEFAULT_ORDER="XYZ";var tr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Tf=0,Yc=new B,ds=new Si,qi=new me,kr=new B,Ys=new B,Af=new B,Rf=new Si,$c=new B(1,0,0),Zc=new B(0,1,0),Kc=new B(0,0,1),Jc={type:"added"},Cf={type:"removed"},ps={type:"childadded",child:null},al={type:"childremoved",child:null},Qe=class r extends Qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tf++}),this.uuid=yr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new B,e=new gi,i=new Si,n=new B(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new me},normalMatrix:{value:new Yt}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.multiply(ds),this}rotateOnWorldAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.premultiply(ds),this}rotateX(t){return this.rotateOnAxis($c,t)}rotateY(t){return this.rotateOnAxis(Zc,t)}rotateZ(t){return this.rotateOnAxis(Kc,t)}translateOnAxis(t,e){return Yc.copy(t).applyQuaternion(this.quaternion),this.position.add(Yc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($c,t)}translateY(t){return this.translateOnAxis(Zc,t)}translateZ(t){return this.translateOnAxis(Kc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?kr.copy(t):kr.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(Ys,kr,this.up):qi.lookAt(kr,Ys,this.up),this.quaternion.setFromRotationMatrix(qi),n&&(qi.extractRotation(n.matrixWorld),ds.setFromRotationMatrix(qi),this.quaternion.premultiply(ds.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Jc),ps.child=t,this.dispatchEvent(ps),ps.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Cf),al.child=t,this.dispatchEvent(al),al.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qi.multiply(t.parent.matrixWorld)),t.applyMatrix4(qi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Jc),ps.child=t,this.dispatchEvent(ps),ps.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,t,Af),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,Rf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(a=>({...a})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(t.shapes,u)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));n.material=a}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];n.animations.push(s(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=n,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}};Qe.DEFAULT_UP=new B(0,1,0);Qe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Mi=new B,Yi=new B,ll=new B,$i=new B,ms=new B,gs=new B,jc=new B,cl=new B,hl=new B,ul=new B,fl=new ae,dl=new ae,pl=new ae,Zi=class r{constructor(t=new B,e=new B,i=new B){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Mi.subVectors(t,e),n.cross(Mi);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){Mi.subVectors(n,e),Yi.subVectors(i,e),ll.subVectors(t,e);let o=Mi.dot(Mi),a=Mi.dot(Yi),c=Mi.dot(ll),l=Yi.dot(Yi),h=Yi.dot(ll),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,m=(o*h-a*c)*f;return s.set(1-d-m,m,d)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,$i)===null?!1:$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(t,e,i,n,s,o,a,c){return this.getBarycoord(t,e,i,n,$i)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,$i.x),c.addScaledVector(o,$i.y),c.addScaledVector(a,$i.z),c)}static getInterpolatedAttribute(t,e,i,n,s,o){return fl.setScalar(0),dl.setScalar(0),pl.setScalar(0),fl.fromBufferAttribute(t,e),dl.fromBufferAttribute(t,i),pl.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(fl,s.x),o.addScaledVector(dl,s.y),o.addScaledVector(pl,s.z),o}static isFrontFacing(t,e,i,n){return Mi.subVectors(i,e),Yi.subVectors(t,e),Mi.cross(Yi).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mi.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),Mi.cross(Yi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return r.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,s=this.c,o,a;ms.subVectors(n,i),gs.subVectors(s,i),cl.subVectors(t,i);let c=ms.dot(cl),l=gs.dot(cl);if(c<=0&&l<=0)return e.copy(i);hl.subVectors(t,n);let h=ms.dot(hl),u=gs.dot(hl);if(h>=0&&u<=h)return e.copy(n);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(ms,o);ul.subVectors(t,s);let d=ms.dot(ul),m=gs.dot(ul);if(m>=0&&d<=m)return e.copy(s);let y=d*l-c*m;if(y<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(i).addScaledVector(gs,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return jc.subVectors(s,n),a=(u-h)/(u-h+(d-m)),e.copy(n).addScaledVector(jc,a);let p=1/(g+y+f);return o=y*p,a=f*p,e.copy(i).addScaledVector(ms,o).addScaledVector(gs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},tu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_n={h:0,s:0,l:0},zr={h:0,s:0,l:0};function ml(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var ee=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=li){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=ie.workingColorSpace){return this.r=t,this.g=e,this.b=i,ie.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=ie.workingColorSpace){if(t=vf(t,1),e=te(e,0,1),i=te(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=ml(o,s,t+1/3),this.g=ml(o,s,t),this.b=ml(o,s,t-1/3)}return ie.colorSpaceToWorking(this,n),this}setStyle(t,e=li){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=n[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=li){let i=tu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ki(t.r),this.g=Ki(t.g),this.b=Ki(t.b),this}copyLinearToSRGB(t){return this.r=_s(t.r),this.g=_s(t.g),this.b=_s(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=li){return ie.workingToColorSpace(He.copy(this),t),Math.round(te(He.r*255,0,255))*65536+Math.round(te(He.g*255,0,255))*256+Math.round(te(He.b*255,0,255))}getHexString(t=li){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.workingToColorSpace(He.copy(this),e);let i=He.r,n=He.g,s=He.b,o=Math.max(i,n,s),a=Math.min(i,n,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(n-s)/u+(n<s?6:0);break;case n:c=(s-i)/u+2;break;case s:c=(i-n)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.workingToColorSpace(He.copy(this),e),t.r=He.r,t.g=He.g,t.b=He.b,t}getStyle(t=li){ie.workingToColorSpace(He.copy(this),t);let e=He.r,i=He.g,n=He.b;return t!==li?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(_n),this.setHSL(_n.h+t,_n.s+e,_n.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(_n),t.getHSL(zr);let i=Ja(_n.h,zr.h,e),n=Ja(_n.s,zr.s,e),s=Ja(_n.l,zr.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},He=new ee;ee.NAMES=tu;var If=0,tn=class extends Qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=yr(),this.name="",this.type="Material",this.blending=Bn,this.side=Ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=so,this.blendDst=ro,this.blendEquation=wn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=Gn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=On,this.stencilZFail=On,this.stencilZPass=On,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Bn&&(i.blending=this.blending),this.side!==Ji&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==so&&(i.blendSrc=this.blendSrc),this.blendDst!==ro&&(i.blendDst=this.blendDst),this.blendEquation!==wn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Gn&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Sl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==On&&(i.stencilFail=this.stencilFail),this.stencilZFail!==On&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==On&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(e){let s=n(t.textures),o=n(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},er=class extends tn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=Dl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ae=new B,Or=new ne,Pf=0,Kt=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=El,this.updateRanges=[],this.gpuType=Fi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Or.fromBufferAttribute(this,e),Or.applyMatrix3(t),this.setXY(e,Or.x,Or.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ws(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Je(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ws(e,this.array)),e}setX(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ws(e,this.array)),e}setY(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ws(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ws(e,this.array)),e}setW(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),i=Je(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),i=Je(i,this.array),n=Je(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),i=Je(i,this.array),n=Je(n,this.array),s=Je(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==El&&(t.usage=this.usage),t}};var ir=class extends Kt{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var nr=class extends Kt{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var We=class extends Kt{constructor(t,e,i){super(new Float32Array(t),e,i)}},Lf=0,mi=new me,gl=new Qe,ys=new B,ai=new Sn,$s=new Sn,Fe=new B,Se=class r extends Qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=yr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wl(t)?nr:ir)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Yt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return mi.makeRotationFromQuaternion(t),this.applyMatrix4(mi),this}rotateX(t){return mi.makeRotationX(t),this.applyMatrix4(mi),this}rotateY(t){return mi.makeRotationY(t),this.applyMatrix4(mi),this}rotateZ(t){return mi.makeRotationZ(t),this.applyMatrix4(mi),this}translate(t,e,i){return mi.makeTranslation(t,e,i),this.applyMatrix4(mi),this}scale(t,e,i){return mi.makeScale(t,e,i),this.applyMatrix4(mi),this}lookAt(t){return gl.lookAt(t),gl.updateMatrix(),this.applyMatrix4(gl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ys).negate(),this.translate(ys.x,ys.y,ys.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,s=t.length;n<s;n++){let o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new We(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let s=e[i];ai.setFromBufferAttribute(s),this.morphTargetsRelative?(Fe.addVectors(this.boundingBox.min,ai.min),this.boundingBox.expandByPoint(Fe),Fe.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(Fe)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let i=this.boundingSphere.center;if(ai.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];$s.setFromBufferAttribute(a),this.morphTargetsRelative?(Fe.addVectors(ai.min,$s.min),ai.expandByPoint(Fe),Fe.addVectors(ai.max,$s.max),ai.expandByPoint(Fe)):(ai.expandByPoint($s.min),ai.expandByPoint($s.max))}ai.getCenter(i);let n=0;for(let s=0,o=t.count;s<o;s++)Fe.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(Fe));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Fe.fromBufferAttribute(a,l),c&&(ys.fromBufferAttribute(t,l),Fe.add(ys)),n=Math.max(n,i.distanceToSquared(Fe))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Kt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<i.count;A++)a[A]=new B,c[A]=new B;let l=new B,h=new B,u=new B,f=new ne,d=new ne,m=new ne,y=new B,g=new B;function p(A,M,b){l.fromBufferAttribute(i,A),h.fromBufferAttribute(i,M),u.fromBufferAttribute(i,b),f.fromBufferAttribute(s,A),d.fromBufferAttribute(s,M),m.fromBufferAttribute(s,b),h.sub(l),u.sub(l),d.sub(f),m.sub(f);let L=1/(d.x*m.y-m.x*d.y);isFinite(L)&&(y.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(L),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(L),a[A].add(y),a[M].add(y),a[b].add(y),c[A].add(g),c[M].add(g),c[b].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let A=0,M=_.length;A<M;++A){let b=_[A],L=b.start,D=b.count;for(let V=L,$=L+D;V<$;V+=3)p(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let x=new B,v=new B,E=new B,S=new B;function R(A){E.fromBufferAttribute(n,A),S.copy(E);let M=a[A];x.copy(M),x.sub(E.multiplyScalar(E.dot(M))).normalize(),v.crossVectors(S,M);let L=v.dot(c[A])<0?-1:1;o.setXYZW(A,x.x,x.y,x.z,L)}for(let A=0,M=_.length;A<M;++A){let b=_[A],L=b.start,D=b.count;for(let V=L,$=L+D;V<$;V+=3)R(t.getX(V+0)),R(t.getX(V+1)),R(t.getX(V+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Kt(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let n=new B,s=new B,o=new B,a=new B,c=new B,l=new B,h=new B,u=new B;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),y=t.getX(f+1),g=t.getX(f+2);n.fromBufferAttribute(e,m),s.fromBufferAttribute(e,y),o.fromBufferAttribute(e,g),h.subVectors(o,s),u.subVectors(n,s),h.cross(u),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,y),l.fromBufferAttribute(i,g),a.add(h),c.add(h),l.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(y,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)n.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,s),u.subVectors(n,s),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Fe.fromBufferAttribute(t,e),Fe.normalize(),t.setXYZ(e,Fe.x,Fe.y,Fe.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,m=0;for(let y=0,g=c.length;y<g;y++){a.isInterleavedBufferAttribute?d=c[y]*a.data.stride+a.offset:d=c[y]*h;for(let p=0;p<h;p++)f[m++]=l[d++]}return new Kt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,i=this.index.array,n=this.attributes;for(let a in n){let c=n[a],l=t(c,i);e.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let n={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(n[c]=h,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let l in n){let h=n[l];this.setAttribute(l,h.clone(e))}let s=t.morphAttributes;for(let l in s){let h=[],u=s[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qc=new me,kn=new Es,Br=new Ii,th=new B,Gr=new B,Hr=new B,Vr=new B,yl=new B,Wr=new B,eh=new B,Xr=new B,jt=class extends Qe{constructor(t=new Se,e=new er){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){let a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let a=this.morphTargetInfluences;if(s&&a){Wr.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=a[c],u=s[c];h!==0&&(yl.fromBufferAttribute(u,t),o?Wr.addScaledVector(yl,h):Wr.addScaledVector(yl.sub(e),h))}e.add(Wr)}return e}raycast(t,e){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Br.copy(i.boundingSphere),Br.applyMatrix4(s),kn.copy(t.ray).recast(t.near),!(Br.containsPoint(kn.origin)===!1&&(kn.intersectSphere(Br,th)===null||kn.origin.distanceToSquared(th)>(t.far-t.near)**2))&&(Qc.copy(s).invert(),kn.copy(t.ray).applyMatrix4(Qc),!(i.boundingBox!==null&&kn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,kn)))}_computeIntersections(t,e,i){let n,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=f.length;m<y;m++){let g=f[m],p=o[g.materialIndex],_=Math.max(g.start,d.start),x=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=_,E=x;v<E;v+=3){let S=a.getX(v),R=a.getX(v+1),A=a.getX(v+2);n=qr(this,p,t,i,l,h,u,S,R,A),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let m=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let g=m,p=y;g<p;g+=3){let _=a.getX(g),x=a.getX(g+1),v=a.getX(g+2);n=qr(this,o,t,i,l,h,u,_,x,v),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,y=f.length;m<y;m++){let g=f[m],p=o[g.materialIndex],_=Math.max(g.start,d.start),x=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let v=_,E=x;v<E;v+=3){let S=v,R=v+1,A=v+2;n=qr(this,p,t,i,l,h,u,S,R,A),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let m=Math.max(0,d.start),y=Math.min(c.count,d.start+d.count);for(let g=m,p=y;g<p;g+=3){let _=g,x=g+1,v=g+2;n=qr(this,o,t,i,l,h,u,_,x,v),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}};function Df(r,t,e,i,n,s,o,a){let c;if(t.side===Ze?c=i.intersectTriangle(o,s,n,!0,a):c=i.intersectTriangle(n,s,o,t.side===Ji,a),c===null)return null;Xr.copy(a),Xr.applyMatrix4(r.matrixWorld);let l=e.ray.origin.distanceTo(Xr);return l<e.near||l>e.far?null:{distance:l,point:Xr.clone(),object:r}}function qr(r,t,e,i,n,s,o,a,c,l){r.getVertexPosition(a,Gr),r.getVertexPosition(c,Hr),r.getVertexPosition(l,Vr);let h=Df(r,t,e,i,Gr,Hr,Vr,eh);if(h){let u=new B;Zi.getBarycoord(eh,Gr,Hr,Vr,u),n&&(h.uv=Zi.getInterpolatedAttribute(n,a,c,l,u,new ne)),s&&(h.uv1=Zi.getInterpolatedAttribute(s,a,c,l,u,new ne)),o&&(h.normal=Zi.getInterpolatedAttribute(o,a,c,l,u,new B),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new B,materialIndex:0};Zi.getNormal(Gr,Hr,Vr,f.normal),h.face=f,h.barycoord=u}return h}var en=class r extends Se{constructor(t=1,e=1,i=1,n=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:o};let a=this;n=Math.floor(n),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,i,e,t,o,s,0),m("z","y","x",1,-1,i,e,-t,o,s,1),m("x","z","y",1,1,t,i,e,n,o,2),m("x","z","y",1,-1,t,i,-e,n,o,3),m("x","y","z",1,-1,t,e,i,n,s,4),m("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(c),this.setAttribute("position",new We(l,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(u,2));function m(y,g,p,_,x,v,E,S,R,A,M){let b=v/R,L=E/A,D=v/2,V=E/2,$=S/2,K=R+1,J=A+1,it=0,H=0,rt=new B;for(let j=0;j<J;j++){let ut=j*L-V;for(let wt=0;wt<K;wt++){let Jt=wt*b-D;rt[y]=Jt*_,rt[g]=ut*x,rt[p]=$,l.push(rt.x,rt.y,rt.z),rt[y]=0,rt[g]=0,rt[p]=S>0?1:-1,h.push(rt.x,rt.y,rt.z),u.push(wt/R),u.push(1-j/A),it+=1}}for(let j=0;j<A;j++)for(let ut=0;ut<R;ut++){let wt=f+ut+K*j,Jt=f+ut+K*(j+1),z=f+(ut+1)+K*(j+1),W=f+(ut+1)+K*j;c.push(wt,Jt,W),c.push(Jt,z,W),H+=6}a.addGroup(d,H,M),d+=H,f+=it}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Jn(r){let t={};for(let e in r){t[e]={};for(let i in r[e]){let n=r[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function qe(r){let t={};for(let e=0;e<r.length;e++){let i=Jn(r[e]);for(let n in i)t[n]=i[n]}return t}function Uf(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Xl(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var eu={clone:Jn,merge:qe},Ff=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Le=class extends tn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ff,this.fragmentShader=Nf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Jn(t.uniforms),this.uniformsGroups=Uf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Vn=class extends Qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Mn=new B,ih=new ne,nh=new ne,Ne=class extends Vn{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=lo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(no*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return lo*2*Math.atan(Math.tan(no*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Mn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Mn.x,Mn.y).multiplyScalar(-t/Mn.z),Mn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Mn.x,Mn.y).multiplyScalar(-t/Mn.z)}getViewSize(t,e){return this.getViewBounds(t,ih,nh),e.subVectors(nh,ih)}setViewOffset(t,e,i,n,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(no*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*n/c,e-=o.offsetY*i/l,n*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},xs=-90,vs=1,fo=class extends Qe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Ne(xs,vs,t,e);n.layers=this.layers,this.add(n);let s=new Ne(xs,vs,t,e);s.layers=this.layers,this.add(s);let o=new Ne(xs,vs,t,e);o.layers=this.layers,this.add(o);let a=new Ne(xs,vs,t,e);a.layers=this.layers,this.add(a);let c=new Ne(xs,vs,t,e);c.layers=this.layers,this.add(c);let l=new Ne(xs,vs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,s,o,a,c]=e;for(let l of e)this.remove(l);if(t===bi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===js)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,s),t.setRenderTarget(i,1,n),t.render(e,o),t.setRenderTarget(i,2,n),t.render(e,a),t.setRenderTarget(i,3,n),t.render(e,c),t.setRenderTarget(i,4,n),t.render(e,l),i.texture.generateMipmaps=y,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},sr=class extends je{constructor(t=[],e=$n,i,n,s,o,a,c,l,h){super(t,e,i,n,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},po=class extends ke{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new sr(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new en(5,5,5),s=new Le({name:"CubemapFromEquirect",uniforms:Jn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ze,blending:sn});s.uniforms.tEquirect.value=e;let o=new jt(n,s),a=e.minFilter;return e.minFilter===Li&&(e.minFilter=wi),new fo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(s)}},Ve=class extends Qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},kf={type:"move"},Ts=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,i),p=this._getHandJoint(l,y);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(kf)))}return a!==null&&(a.visible=n!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ve;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var nn=class extends Qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gi,this.environmentIntensity=1,this.environmentRotation=new gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var xl=new B,zf=new B,Of=new Yt,Ci=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=xl.subVectors(i,e).cross(zf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(xl),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Of.getNormalMatrix(t),n=this.coplanarPoint(xl).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},zn=new Ii,Bf=new ne(.5,.5),Yr=new B,rr=class{constructor(t=new Ci,e=new Ci,i=new Ci,n=new Ci,s=new Ci,o=new Ci){this.planes=[t,e,i,n,s,o]}set(t,e,i,n,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=bi,i=!1){let n=this.planes,s=t.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],u=s[5],f=s[6],d=s[7],m=s[8],y=s[9],g=s[10],p=s[11],_=s[12],x=s[13],v=s[14],E=s[15];if(n[0].setComponents(l-o,d-h,p-m,E-_).normalize(),n[1].setComponents(l+o,d+h,p+m,E+_).normalize(),n[2].setComponents(l+a,d+u,p+y,E+x).normalize(),n[3].setComponents(l-a,d-u,p-y,E-x).normalize(),i)n[4].setComponents(c,f,g,v).normalize(),n[5].setComponents(l-c,d-f,p-g,E-v).normalize();else if(n[4].setComponents(l-c,d-f,p-g,E-v).normalize(),e===bi)n[5].setComponents(l+c,d+f,p+g,E+v).normalize();else if(e===js)n[5].setComponents(c,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),zn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zn)}intersectsSprite(t){zn.center.set(0,0,0);let e=Bf.distanceTo(t.center);return zn.radius=.7071067811865476+e,zn.applyMatrix4(t.matrixWorld),this.intersectsSphere(zn)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Yr.x=n.normal.x>0?t.max.x:t.min.x,Yr.y=n.normal.y>0?t.max.y:t.min.y,Yr.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Yr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Wn=class extends tn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},mo=new B,go=new B,sh=new me,Zs=new Es,$r=new Ii,vl=new B,rh=new B,As=class extends Qe{constructor(t=new Se,e=new Wn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let n=1,s=e.count;n<s;n++)mo.fromBufferAttribute(e,n-1),go.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=mo.distanceTo(go);t.setAttribute("lineDistance",new We(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,n=this.matrixWorld,s=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),$r.copy(i.boundingSphere),$r.applyMatrix4(n),$r.radius+=s,t.ray.intersectsSphere($r)===!1)return;sh.copy(n).invert(),Zs.copy(t.ray).applyMatrix4(sh);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let y=d,g=m-1;y<g;y+=l){let p=h.getX(y),_=h.getX(y+1),x=Zr(this,t,Zs,c,p,_,y);x&&e.push(x)}if(this.isLineLoop){let y=h.getX(m-1),g=h.getX(d),p=Zr(this,t,Zs,c,y,g,m-1);p&&e.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let y=d,g=m-1;y<g;y+=l){let p=Zr(this,t,Zs,c,y,y+1,y);p&&e.push(p)}if(this.isLineLoop){let y=Zr(this,t,Zs,c,m-1,d,m-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){let a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Zr(r,t,e,i,n,s,o){let a=r.geometry.attributes.position;if(mo.fromBufferAttribute(a,n),go.fromBufferAttribute(a,s),e.distanceSqToSegment(mo,go,vl,rh)>i)return;vl.applyMatrix4(r.matrixWorld);let l=t.ray.origin.distanceTo(vl);if(!(l<t.near||l>t.far))return{distance:l,point:rh.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}var oh=new B,ah=new B,or=class extends As{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let n=0,s=e.count;n<s;n+=2)oh.fromBufferAttribute(e,n),ah.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+oh.distanceTo(ah);t.setAttribute("lineDistance",new We(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var yo=class extends tn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},lh=new me,Tl=new Es,Kr=new Ii,Jr=new B,ar=class extends Qe{constructor(t=new Se,e=new yo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,n=this.matrixWorld,s=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Kr.copy(i.boundingSphere),Kr.applyMatrix4(n),Kr.radius+=s,t.ray.intersectsSphere(Kr)===!1)return;lh.copy(n).invert(),Tl.copy(t.ray).applyMatrix4(lh);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=f,y=d;m<y;m++){let g=l.getX(m);Jr.fromBufferAttribute(u,g),ch(Jr,g,c,n,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,y=d;m<y;m++)Jr.fromBufferAttribute(u,m),ch(Jr,m,c,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){let a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function ch(r,t,e,i,n,s,o){let a=Tl.distanceSqToPoint(r);if(a<e){let c=new B;Tl.closestPointToPoint(r,c),c.applyMatrix4(i);let l=n.ray.origin.distanceTo(c);if(l<n.near||l>n.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var lr=class extends je{constructor(t,e,i,n,s,o,a,c,l){super(t,e,i,n,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Xn=class extends je{constructor(t,e,i=Ui,n,s,o,a=Re,c=Re,l,h=bs,u=1){if(h!==bs&&h!==Ps)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,n,s,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ss(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},cr=class extends je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var jr=new B,Qr=new B,_l=new B,to=new Zi,hr=class extends Se{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let n=Math.pow(10,4),s=Math.cos(no*e),o=t.getIndex(),a=t.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),f={},d=[];for(let m=0;m<c;m+=3){o?(l[0]=o.getX(m),l[1]=o.getX(m+1),l[2]=o.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);let{a:y,b:g,c:p}=to;if(y.fromBufferAttribute(a,l[0]),g.fromBufferAttribute(a,l[1]),p.fromBufferAttribute(a,l[2]),to.getNormal(_l),u[0]=`${Math.round(y.x*n)},${Math.round(y.y*n)},${Math.round(y.z*n)}`,u[1]=`${Math.round(g.x*n)},${Math.round(g.y*n)},${Math.round(g.z*n)}`,u[2]=`${Math.round(p.x*n)},${Math.round(p.y*n)},${Math.round(p.z*n)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let _=0;_<3;_++){let x=(_+1)%3,v=u[_],E=u[x],S=to[h[_]],R=to[h[x]],A=`${v}_${E}`,M=`${E}_${v}`;M in f&&f[M]?(_l.dot(f[M].normal)<=s&&(d.push(S.x,S.y,S.z),d.push(R.x,R.y,R.z)),f[M]=null):A in f||(f[A]={index0:l[_],index1:l[x],normal:_l.clone()})}}for(let m in f)if(f[m]){let{index0:y,index1:g}=f[m];jr.fromBufferAttribute(a,y),Qr.fromBufferAttribute(a,g),d.push(jr.x,jr.y,jr.z),d.push(Qr.x,Qr.y,Qr.z)}this.setAttribute("position",new We(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};var qn=class r extends Se{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let s=t/2,o=e/2,a=Math.floor(i),c=Math.floor(n),l=a+1,h=c+1,u=t/a,f=e/c,d=[],m=[],y=[],g=[];for(let p=0;p<h;p++){let _=p*f-o;for(let x=0;x<l;x++){let v=x*u-s;m.push(v,-_,0),y.push(0,0,1),g.push(x/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<a;_++){let x=_+l*p,v=_+l*(p+1),E=_+1+l*(p+1),S=_+1+l*p;d.push(x,v,S),d.push(v,E,S)}this.setIndex(d),this.setAttribute("position",new We(m,3)),this.setAttribute("normal",new We(y,3)),this.setAttribute("uv",new We(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}};var xo=class extends tn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},vo=class extends tn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function eo(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function Gf(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var Yn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],s=e[i-1];i:{t:{let o;e:{n:if(!(t<n)){for(let a=i+2;;){if(n===void 0){if(t<s)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=n,n=e[++i],t<n)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(n=s,s=e[--i-1],t>=s)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(n=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=t*n;for(let o=0;o!==n;++o)e[o]=i[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},_o=class extends Yn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ml,endingEnd:Ml}}intervalChanged_(t,e,i){let n=this.parameterPositions,s=t-2,o=t+1,a=n[s],c=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case bl:s=t,a=2*e-i;break;case wl:s=n.length-2,a=e+n[s]-n[s+1];break;default:s=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case bl:o=t,c=2*i-e;break;case wl:o=1,c=i+n[1]-n[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(i-e)/(n-e),y=m*m,g=y*m,p=-f*g+2*f*y-f*m,_=(1+f)*g+(-1.5-2*f)*y+(-.5+f)*m+1,x=(-1-d)*g+(1.5+d)*y+.5*m,v=d*g-d*y;for(let E=0;E!==a;++E)s[E]=p*o[h+E]+_*o[l+E]+x*o[c+E]+v*o[u+E];return s}},Mo=class extends Yn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(n-e),u=1-h;for(let f=0;f!==a;++f)s[f]=o[l+f]*u+o[c+f]*h;return s}},bo=class extends Yn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},ci=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=eo(e,this.TimeBufferType),this.values=eo(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:eo(t.times,Array),values:eo(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new bo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Mo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new _o(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ks:e=this.InterpolantFactoryMethodDiscrete;break;case ao:e=this.InterpolantFactoryMethodLinear;break;case io:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ks;case this.InterpolantFactoryMethodLinear:return ao;case this.InterpolantFactoryMethodSmooth:return io}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){let i=this.times,n=i.length,s=0,o=n-1;for(;s!==n&&i[s]<t;)++s;for(;o!==-1&&i[o]>e;)--o;if(++o,s!==0||o!==n){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(n!==void 0&&Gf(n))for(let a=0,c=n.length;a!==c;++a){let l=n[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===io,s=t.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(n)c=!0;else{let u=a*i,f=u-i,d=u+i;for(let m=0;m!==i;++m){let y=e[u+m];if(y!==e[f+m]||y!==e[d+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(s>0){t[o]=t[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};ci.prototype.ValueTypeName="";ci.prototype.TimeBufferType=Float32Array;ci.prototype.ValueBufferType=Float32Array;ci.prototype.DefaultInterpolation=ao;var En=class extends ci{constructor(t,e,i){super(t,e,i)}};En.prototype.ValueTypeName="bool";En.prototype.ValueBufferType=Array;En.prototype.DefaultInterpolation=Ks;En.prototype.InterpolantFactoryMethodLinear=void 0;En.prototype.InterpolantFactoryMethodSmooth=void 0;var wo=class extends ci{constructor(t,e,i,n){super(t,e,i,n)}};wo.prototype.ValueTypeName="color";var So=class extends ci{constructor(t,e,i,n){super(t,e,i,n)}};So.prototype.ValueTypeName="number";var Eo=class extends Yn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(n-e),l=t*a;for(let h=l+a;l!==h;l+=4)Si.slerpFlat(s,0,o,l-a,o,l,c);return s}},ur=class extends ci{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Eo(this.times,this.values,this.getValueSize(),t)}};ur.prototype.ValueTypeName="quaternion";ur.prototype.InterpolantFactoryMethodSmooth=void 0;var Tn=class extends ci{constructor(t,e,i){super(t,e,i)}};Tn.prototype.ValueTypeName="string";Tn.prototype.ValueBufferType=Array;Tn.prototype.DefaultInterpolation=Ks;Tn.prototype.InterpolantFactoryMethodLinear=void 0;Tn.prototype.InterpolantFactoryMethodSmooth=void 0;var To=class extends ci{constructor(t,e,i,n){super(t,e,i,n)}};To.prototype.ValueTypeName="vector";var Ao=class{constructor(t,e,i){let n=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&n.onStart!==void 0&&n.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,a),o===a&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],m=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},iu=new Ao,Ro=class{constructor(t){this.manager=t!==void 0?t:iu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,s){i.load(t,n,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ro.DEFAULT_MATERIAL_NAME="__DEFAULT";var Rs=class extends Vn{constructor(t=-1,e=1,i=1,n=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-t,o=i+t,a=n+e,c=n-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Co=class extends Ne{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var ql="\\[\\]\\.:\\/",Hf=new RegExp("["+ql+"]","g"),Yl="[^"+ql+"]",Vf="[^"+ql.replace("\\.","")+"]",Wf=/((?:WC+[\/:])*)/.source.replace("WC",Yl),Xf=/(WCOD+)?/.source.replace("WCOD",Vf),qf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yl),Yf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yl),$f=new RegExp("^"+Wf+Xf+qf+Yf+"$"),Zf=["material","materials","bones","map"],Al=class{constructor(t,e,i){let n=i||_e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},_e=class r{constructor(t,e,i){this.path=e,this.parsedPath=i||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,i):new r(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Hf,"")}static parseTrackName(t){let e=$f.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);Zf.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[n];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+n+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_e.Composite=Al;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var s1=new Float32Array(1);function $l(r,t,e,i){let n=Kf(i);switch(e){case Ol:return r*t;case Gl:return r*t/n.components*n.byteLength;case Vo:return r*t/n.components*n.byteLength;case Hl:return r*t*2/n.components*n.byteLength;case Wo:return r*t*2/n.components*n.byteLength;case Bl:return r*t*3/n.components*n.byteLength;case ti:return r*t*4/n.components*n.byteLength;case Xo:return r*t*4/n.components*n.byteLength;case dr:case pr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case mr:case gr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Yo:case Zo:return Math.max(r,16)*Math.max(t,8)/4;case qo:case $o:return Math.max(r,8)*Math.max(t,8)/2;case Ko:case Jo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case jo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Qo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ta:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case ea:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case ia:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case na:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case sa:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case ra:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case oa:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case aa:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case la:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case ca:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case ha:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case ua:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case fa:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case da:case pa:case ma:return Math.ceil(r/4)*Math.ceil(t/4)*16;case ga:case ya:return Math.ceil(r/4)*Math.ceil(t/4)*8;case xa:case va:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Kf(r){switch(r){case Di:case Fl:return{byteLength:1,components:1};case Cs:case Nl:case Ni:return{byteLength:2,components:1};case Go:case Ho:return{byteLength:2,components:4};case Ui:case Bo:case Fi:return{byteLength:4,components:1};case kl:case zl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Tu(){let r=null,t=!1,e=null,i=null;function n(s,o){e(s,o),i=r.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=r.requestAnimationFrame(n),t=!0)},stop:function(){r.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function jf(r){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=r.createBuffer();r.bindBuffer(c,f),r.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=r.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=r.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=r.SHORT;else if(l instanceof Uint32Array)d=r.UNSIGNED_INT;else if(l instanceof Int32Array)d=r.INT;else if(l instanceof Int8Array)d=r.BYTE;else if(l instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(r.bindBuffer(l,a),u.length===0)r.bufferSubData(l,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],y=u[d];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++f,u[f]=y)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let y=u[d];r.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(r.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:n,remove:s,update:o}}var Qf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,td=`#ifdef USE_ALPHAHASH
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
#endif`,ed=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,id=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rd=`#ifdef USE_AOMAP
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
#endif`,od=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ad=`#ifdef USE_BATCHING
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
#endif`,ld=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ud=`float G_BlinnPhong_Implicit( ) {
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
#endif`,dd=`#ifdef USE_BUMPMAP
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
#endif`,pd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,md=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,vd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_d=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Md=`#if defined( USE_COLOR_ALPHA )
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
} // validated`,wd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Sd=`vec3 transformedNormal = objectNormal;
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
#endif`,Cd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Id=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pd=`#ifdef USE_ENVMAP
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
#endif`,Ld=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Dd=`#ifdef USE_ENVMAP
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
#endif`,Ud=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fd=`#ifdef USE_ENVMAP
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
#endif`,Nd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Od=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bd=`#ifdef USE_GRADIENTMAP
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
#endif`,Xd=`#ifdef USE_ENVMAP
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
material.specularStrength = specularStrength;`,Zd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kd=`PhysicalMaterial material;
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
#endif`,Jd=`struct PhysicalMaterial {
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
}`,jd=`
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
#endif`,Qd=`#if defined( RE_IndirectDiffuse )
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
#endif`,tp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ep=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ip=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,np=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,op=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ap=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lp=`#if defined( USE_POINTS_UV )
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
#endif`,cp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,up=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,dp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pp=`#ifdef USE_MORPHTARGETS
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
#endif`,mp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_p=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Mp=`#ifdef USE_NORMALMAP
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
#endif`,bp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ep=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ap=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ip=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Up=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Np=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,kp=`float getShadowMask() {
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
}`,zp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Op=`#ifdef USE_SKINNING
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
#endif`,Bp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gp=`#ifdef USE_SKINNING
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
#endif`,Hp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qp=`#ifdef USE_TRANSMISSION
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
#endif`,Yp=`#ifdef USE_TRANSMISSION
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
#endif`,$p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qp=`uniform sampler2D t2D;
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
}`,tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,em=`#ifdef ENVMAP_TYPE_CUBE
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
}`,im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sm=`#include <common>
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
}`,rm=`#if DEPTH_PACKING == 3200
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
}`,om=`#define DISTANCE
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
}`,am=`#define DISTANCE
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
}`,lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hm=`uniform float scale;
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
}`,um=`uniform vec3 diffuse;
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
}`,fm=`#include <common>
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
}`,dm=`uniform vec3 diffuse;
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
}`,pm=`#define LAMBERT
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
}`,mm=`#define LAMBERT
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
}`,gm=`#define MATCAP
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
}`,ym=`#define MATCAP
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
}`,xm=`#define NORMAL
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
}`,vm=`#define NORMAL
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
}`,_m=`#define PHONG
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
}`,Mm=`#define PHONG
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
}`,bm=`#define STANDARD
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
}`,Sm=`#define TOON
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
}`,Em=`#define TOON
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
}`,Tm=`uniform float size;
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
}`,Am=`uniform vec3 diffuse;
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
}`,Rm=`#include <common>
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
}`,Im=`uniform float rotation;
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
}`,Pm=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:Qf,alphahash_pars_fragment:td,alphamap_fragment:ed,alphamap_pars_fragment:id,alphatest_fragment:nd,alphatest_pars_fragment:sd,aomap_fragment:rd,aomap_pars_fragment:od,batching_pars_vertex:ad,batching_vertex:ld,begin_vertex:cd,beginnormal_vertex:hd,bsdfs:ud,iridescence_fragment:fd,bumpmap_pars_fragment:dd,clipping_planes_fragment:pd,clipping_planes_pars_fragment:md,clipping_planes_pars_vertex:gd,clipping_planes_vertex:yd,color_fragment:xd,color_pars_fragment:vd,color_pars_vertex:_d,color_vertex:Md,common:bd,cube_uv_reflection_fragment:wd,defaultnormal_vertex:Sd,displacementmap_pars_vertex:Ed,displacementmap_vertex:Td,emissivemap_fragment:Ad,emissivemap_pars_fragment:Rd,colorspace_fragment:Cd,colorspace_pars_fragment:Id,envmap_fragment:Pd,envmap_common_pars_fragment:Ld,envmap_pars_fragment:Dd,envmap_pars_vertex:Ud,envmap_physical_pars_fragment:Xd,envmap_vertex:Fd,fog_vertex:Nd,fog_pars_vertex:kd,fog_fragment:zd,fog_pars_fragment:Od,gradientmap_pars_fragment:Bd,lightmap_pars_fragment:Gd,lights_lambert_fragment:Hd,lights_lambert_pars_fragment:Vd,lights_pars_begin:Wd,lights_toon_fragment:qd,lights_toon_pars_fragment:Yd,lights_phong_fragment:$d,lights_phong_pars_fragment:Zd,lights_physical_fragment:Kd,lights_physical_pars_fragment:Jd,lights_fragment_begin:jd,lights_fragment_maps:Qd,lights_fragment_end:tp,logdepthbuf_fragment:ep,logdepthbuf_pars_fragment:ip,logdepthbuf_pars_vertex:np,logdepthbuf_vertex:sp,map_fragment:rp,map_pars_fragment:op,map_particle_fragment:ap,map_particle_pars_fragment:lp,metalnessmap_fragment:cp,metalnessmap_pars_fragment:hp,morphinstance_vertex:up,morphcolor_vertex:fp,morphnormal_vertex:dp,morphtarget_pars_vertex:pp,morphtarget_vertex:mp,normal_fragment_begin:gp,normal_fragment_maps:yp,normal_pars_fragment:xp,normal_pars_vertex:vp,normal_vertex:_p,normalmap_pars_fragment:Mp,clearcoat_normal_fragment_begin:bp,clearcoat_normal_fragment_maps:wp,clearcoat_pars_fragment:Sp,iridescence_pars_fragment:Ep,opaque_fragment:Tp,packing:Ap,premultiplied_alpha_fragment:Rp,project_vertex:Cp,dithering_fragment:Ip,dithering_pars_fragment:Pp,roughnessmap_fragment:Lp,roughnessmap_pars_fragment:Dp,shadowmap_pars_fragment:Up,shadowmap_pars_vertex:Fp,shadowmap_vertex:Np,shadowmask_pars_fragment:kp,skinbase_vertex:zp,skinning_pars_vertex:Op,skinning_vertex:Bp,skinnormal_vertex:Gp,specularmap_fragment:Hp,specularmap_pars_fragment:Vp,tonemapping_fragment:Wp,tonemapping_pars_fragment:Xp,transmission_fragment:qp,transmission_pars_fragment:Yp,uv_pars_fragment:$p,uv_pars_vertex:Zp,uv_vertex:Kp,worldpos_vertex:Jp,background_vert:jp,background_frag:Qp,backgroundCube_vert:tm,backgroundCube_frag:em,cube_vert:im,cube_frag:nm,depth_vert:sm,depth_frag:rm,distanceRGBA_vert:om,distanceRGBA_frag:am,equirect_vert:lm,equirect_frag:cm,linedashed_vert:hm,linedashed_frag:um,meshbasic_vert:fm,meshbasic_frag:dm,meshlambert_vert:pm,meshlambert_frag:mm,meshmatcap_vert:gm,meshmatcap_frag:ym,meshnormal_vert:xm,meshnormal_frag:vm,meshphong_vert:_m,meshphong_frag:Mm,meshphysical_vert:bm,meshphysical_frag:wm,meshtoon_vert:Sm,meshtoon_frag:Em,points_vert:Tm,points_frag:Am,shadow_vert:Rm,shadow_frag:Cm,sprite_vert:Im,sprite_frag:Pm},yt={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},ki={basic:{uniforms:qe([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:qe([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new ee(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:qe([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:qe([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:qe([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new ee(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:qe([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:qe([yt.points,yt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:qe([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:qe([yt.common,yt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:qe([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:qe([yt.sprite,yt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:qe([yt.common,yt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:qe([yt.lights,yt.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};ki.physical={uniforms:qe([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};var _a={r:0,b:0,g:0},jn=new gi,Lm=new me;function Dm(r,t,e,i,n,s,o){let a=new ee(0),c=s===!0?0:1,l,h,u=null,f=0,d=null;function m(x){let v=x.isScene===!0?x.background:null;return v&&v.isTexture&&(v=(x.backgroundBlurriness>0?e:t).get(v)),v}function y(x){let v=!1,E=m(x);E===null?p(a,c):E&&E.isColor&&(p(E,1),v=!0);let S=r.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(r.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function g(x,v){let E=m(v);E&&(E.isCubeTexture||E.mapping===fr)?(h===void 0&&(h=new jt(new en(1,1,1),new Le({name:"BackgroundCubeMaterial",uniforms:Jn(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),jn.copy(v.backgroundRotation),jn.x*=-1,jn.y*=-1,jn.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(jn.y*=-1,jn.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Lm.makeRotationFromEuler(jn)),h.material.toneMapped=ie.getTransfer(E.colorSpace)!==ue,(u!==E||f!==E.version||d!==r.toneMapping)&&(h.material.needsUpdate=!0,u=E,f=E.version,d=r.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new jt(new qn(2,2),new Le({name:"BackgroundMaterial",uniforms:Jn(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:Ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ie.getTransfer(E.colorSpace)!==ue,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||f!==E.version||d!==r.toneMapping)&&(l.material.needsUpdate=!0,u=E,f=E.version,d=r.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,v){x.getRGB(_a,Xl(r)),i.buffers.color.setClear(_a.r,_a.g,_a.b,v,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,v=1){a.set(x),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,p(a,c)},render:y,addToRenderList:g,dispose:_}}function Um(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=f(null),s=n,o=!1;function a(b,L,D,V,$){let K=!1,J=u(V,D,L);s!==J&&(s=J,l(s.object)),K=d(b,V,D,$),K&&m(b,V,D,$),$!==null&&t.update($,r.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,v(b,L,D,V),$!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get($).buffer))}function c(){return r.createVertexArray()}function l(b){return r.bindVertexArray(b)}function h(b){return r.deleteVertexArray(b)}function u(b,L,D){let V=D.wireframe===!0,$=i[b.id];$===void 0&&($={},i[b.id]=$);let K=$[L.id];K===void 0&&(K={},$[L.id]=K);let J=K[V];return J===void 0&&(J=f(c()),K[V]=J),J}function f(b){let L=[],D=[],V=[];for(let $=0;$<e;$++)L[$]=0,D[$]=0,V[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:D,attributeDivisors:V,object:b,attributes:{},index:null}}function d(b,L,D,V){let $=s.attributes,K=L.attributes,J=0,it=D.getAttributes();for(let H in it)if(it[H].location>=0){let j=$[H],ut=K[H];if(ut===void 0&&(H==="instanceMatrix"&&b.instanceMatrix&&(ut=b.instanceMatrix),H==="instanceColor"&&b.instanceColor&&(ut=b.instanceColor)),j===void 0||j.attribute!==ut||ut&&j.data!==ut.data)return!0;J++}return s.attributesNum!==J||s.index!==V}function m(b,L,D,V){let $={},K=L.attributes,J=0,it=D.getAttributes();for(let H in it)if(it[H].location>=0){let j=K[H];j===void 0&&(H==="instanceMatrix"&&b.instanceMatrix&&(j=b.instanceMatrix),H==="instanceColor"&&b.instanceColor&&(j=b.instanceColor));let ut={};ut.attribute=j,j&&j.data&&(ut.data=j.data),$[H]=ut,J++}s.attributes=$,s.attributesNum=J,s.index=V}function y(){let b=s.newAttributes;for(let L=0,D=b.length;L<D;L++)b[L]=0}function g(b){p(b,0)}function p(b,L){let D=s.newAttributes,V=s.enabledAttributes,$=s.attributeDivisors;D[b]=1,V[b]===0&&(r.enableVertexAttribArray(b),V[b]=1),$[b]!==L&&(r.vertexAttribDivisor(b,L),$[b]=L)}function _(){let b=s.newAttributes,L=s.enabledAttributes;for(let D=0,V=L.length;D<V;D++)L[D]!==b[D]&&(r.disableVertexAttribArray(D),L[D]=0)}function x(b,L,D,V,$,K,J){J===!0?r.vertexAttribIPointer(b,L,D,$,K):r.vertexAttribPointer(b,L,D,V,$,K)}function v(b,L,D,V){y();let $=V.attributes,K=D.getAttributes(),J=L.defaultAttributeValues;for(let it in K){let H=K[it];if(H.location>=0){let rt=$[it];if(rt===void 0&&(it==="instanceMatrix"&&b.instanceMatrix&&(rt=b.instanceMatrix),it==="instanceColor"&&b.instanceColor&&(rt=b.instanceColor)),rt!==void 0){let j=rt.normalized,ut=rt.itemSize,wt=t.get(rt);if(wt===void 0)continue;let Jt=wt.buffer,z=wt.type,W=wt.bytesPerElement,U=z===r.INT||z===r.UNSIGNED_INT||rt.gpuType===Bo;if(rt.isInterleavedBufferAttribute){let k=rt.data,Z=k.stride,Q=rt.offset;if(k.isInstancedInterleavedBuffer){for(let X=0;X<H.locationSize;X++)p(H.location+X,k.meshPerAttribute);b.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let X=0;X<H.locationSize;X++)g(H.location+X);r.bindBuffer(r.ARRAY_BUFFER,Jt);for(let X=0;X<H.locationSize;X++)x(H.location+X,ut/H.locationSize,z,j,Z*W,(Q+ut/H.locationSize*X)*W,U)}else{if(rt.isInstancedBufferAttribute){for(let k=0;k<H.locationSize;k++)p(H.location+k,rt.meshPerAttribute);b.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let k=0;k<H.locationSize;k++)g(H.location+k);r.bindBuffer(r.ARRAY_BUFFER,Jt);for(let k=0;k<H.locationSize;k++)x(H.location+k,ut/H.locationSize,z,j,ut*W,ut/H.locationSize*k*W,U)}}else if(J!==void 0){let j=J[it];if(j!==void 0)switch(j.length){case 2:r.vertexAttrib2fv(H.location,j);break;case 3:r.vertexAttrib3fv(H.location,j);break;case 4:r.vertexAttrib4fv(H.location,j);break;default:r.vertexAttrib1fv(H.location,j)}}}}_()}function E(){A();for(let b in i){let L=i[b];for(let D in L){let V=L[D];for(let $ in V)h(V[$].object),delete V[$];delete L[D]}delete i[b]}}function S(b){if(i[b.id]===void 0)return;let L=i[b.id];for(let D in L){let V=L[D];for(let $ in V)h(V[$].object),delete V[$];delete L[D]}delete i[b.id]}function R(b){for(let L in i){let D=i[L];if(D[b.id]===void 0)continue;let V=D[b.id];for(let $ in V)h(V[$].object),delete V[$];delete D[b.id]}}function A(){M(),o=!0,s!==n&&(s=n,l(s.object))}function M(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:A,resetDefaultState:M,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfProgram:R,initAttributes:y,enableAttribute:g,disableUnusedAttributes:_}}function Fm(r,t,e){let i;function n(l){i=l}function s(l,h){r.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,u){u!==0&&(r.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];e.update(d,i,1)}function c(l,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)o(l[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,h,0,f,0,u);let m=0;for(let y=0;y<u;y++)m+=h[y]*f[y];e.update(m,i,1)}}this.setMode=n,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Nm(r,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");n=r.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(R){return!(R!==ti&&i.convert(R)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let A=R===Ni&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Di&&i.convert(R)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Fi&&!A)}function c(R){if(R==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),_=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),x=r.getParameter(r.MAX_VARYING_VECTORS),v=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),E=m>0,S=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:E,maxSamples:S}}function km(r){let t=this,e=null,i=0,n=!1,s=!1,o=new Ci,a=new Yt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||n;return n=f,i=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,y=u.clipIntersection,g=u.clipShadows,p=r.get(u);if(!n||m===null||m.length===0||s&&!g)s?h(null):l();else{let _=s?0:i,x=_*4,v=p.clippingState||null;c.value=v,v=h(m,f,x,d);for(let E=0;E!==x;++E)v[E]=e[E];p.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,m){let y=u!==null?u.length:0,g=null;if(y!==0){if(g=c.value,m!==!0||g===null){let p=d+y*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let x=0,v=d;x!==y;++x,v+=4)o.copy(u[x]).applyMatrix4(_,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}function zm(r){let t=new WeakMap;function e(o,a){return a===ko?o.mapping=$n:a===zo&&(o.mapping=Zn),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===ko||a===zo)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new po(c.height);return l.fromEquirectangularTexture(r,o),t.set(o,l),o.addEventListener("dispose",n),e(l.texture,o.mapping)}else return null}}return o}function n(o){let a=o.target;a.removeEventListener("dispose",n);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}var Ds=4,nu=[.125,.215,.35,.446,.526,.582],es=20,Zl=new Rs,su=new ee,Kl=null,Jl=0,jl=0,Ql=!1,ts=(1+Math.sqrt(5))/2,Ls=1/ts,ru=[new B(-ts,Ls,0),new B(ts,Ls,0),new B(-Ls,0,ts),new B(Ls,0,ts),new B(0,ts,-Ls),new B(0,ts,Ls),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],Om=new B,wa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100,s={}){let{size:o=256,position:a=Om}=s;Kl=this._renderer.getRenderTarget(),Jl=this._renderer.getActiveCubeFace(),jl=this._renderer.getActiveMipmapLevel(),Ql=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,n,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=au(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Kl,Jl,jl),this._renderer.xr.enabled=Ql,t.scissorTest=!1,Ma(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===$n||t.mapping===Zn?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Kl=this._renderer.getRenderTarget(),Jl=this._renderer.getActiveCubeFace(),jl=this._renderer.getActiveMipmapLevel(),Ql=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:wi,minFilter:wi,generateMipmaps:!1,type:Ni,format:ti,colorSpace:ji,depthBuffer:!1},n=ou(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ou(t,e,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Bm(s)),this._blurMaterial=Gm(s,t,e)}return n}_compileMaterial(t){let e=new jt(this._lodPlanes[0],t);this._renderer.compile(e,Zl)}_sceneToCubeUV(t,e,i,n,s){let c=new Ne(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(su),u.toneMapping=rn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(n),u.clearDepth(),u.setRenderTarget(null));let y=new er({name:"PMREM.Background",side:Ze,depthWrite:!1,depthTest:!1}),g=new jt(new en,y),p=!1,_=t.background;_?_.isColor&&(y.color.copy(_),t.background=null,p=!0):(y.color.copy(su),p=!0);for(let x=0;x<6;x++){let v=x%3;v===0?(c.up.set(0,l[x],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[x],s.y,s.z)):v===1?(c.up.set(0,0,l[x]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[x],s.z)):(c.up.set(0,l[x],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[x]));let E=this._cubeSize;Ma(n,v*E,x>2?E:0,E,E),u.setRenderTarget(n),p&&u.render(g,c),u.render(t,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=_}_textureToCubeUV(t,e){let i=this._renderer,n=t.mapping===$n||t.mapping===Zn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=lu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=au());let s=n?this._cubemapMaterial:this._equirectMaterial,o=new jt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let c=this._cubeSize;Ma(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,Zl)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let n=this._lodPlanes.length;for(let s=1;s<n;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=ru[(n-s-1)%ru.length];this._blur(t,s-1,s,o,a)}e.autoClear=i}_blur(t,e,i,n,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,n,"latitudinal",s),this._halfBlur(o,t,i,i,n,"longitudinal",s)}_halfBlur(t,e,i,n,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new jt(this._lodPlanes[n],l),f=l.uniforms,d=this._sizeLods[i]-1,m=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*es-1),y=s/m,g=isFinite(s)?1+Math.floor(h*y):es;g>es&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${es}`);let p=[],_=0;for(let R=0;R<es;++R){let A=R/y,M=Math.exp(-A*A/2);p.push(M),R===0?_+=M:R<g&&(_+=2*M)}for(let R=0;R<p.length;R++)p[R]=p[R]/_;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:x}=this;f.dTheta.value=m,f.mipInt.value=x-i;let v=this._sizeLods[n],E=3*v*(n>x-Ds?n-x+Ds:0),S=4*(this._cubeSize-v);Ma(e,E,S,3*v,2*v),c.setRenderTarget(e),c.render(u,Zl)}};function Bm(r){let t=[],e=[],i=[],n=r,s=r-Ds+1+nu.length;for(let o=0;o<s;o++){let a=Math.pow(2,n);e.push(a);let c=1/a;o>r-Ds?c=nu[o-r+Ds-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,y=3,g=2,p=1,_=new Float32Array(y*m*d),x=new Float32Array(g*m*d),v=new Float32Array(p*m*d);for(let S=0;S<d;S++){let R=S%3*2/3-1,A=S>2?0:-1,M=[R,A,0,R+2/3,A,0,R+2/3,A+1,0,R,A,0,R+2/3,A+1,0,R,A+1,0];_.set(M,y*m*S),x.set(f,g*m*S);let b=[S,S,S,S,S,S];v.set(b,p*m*S)}let E=new Se;E.setAttribute("position",new Kt(_,y)),E.setAttribute("uv",new Kt(x,g)),E.setAttribute("faceIndex",new Kt(v,p)),t.push(E),n>Ds&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function ou(r,t,e){let i=new ke(r,t,e);return i.texture.mapping=fr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ma(r,t,e,i,n){r.viewport.set(t,e,i,n),r.scissor.set(t,e,i,n)}function Gm(r,t,e){let i=new Float32Array(es),n=new B(0,1,0);return new Le({name:"SphericalGaussianBlur",defines:{n:es,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:cc(),fragmentShader:`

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
		`,blending:sn,depthTest:!1,depthWrite:!1})}function au(){return new Le({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cc(),fragmentShader:`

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
		`,blending:sn,depthTest:!1,depthWrite:!1})}function lu(){return new Le({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:sn,depthTest:!1,depthWrite:!1})}function cc(){return`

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
	`}function Hm(r){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===ko||c===zo,h=c===$n||c===Zn;if(l||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new wa(r)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&n(d)?(e===null&&(e=new wa(r)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function n(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Vm(r){let t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=r.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&ws("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Wm(r,t,e,i){let n={},s=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete n[f.id];let d=s.get(f);d&&(t.remove(d),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return n[f.id]===!0||(f.addEventListener("dispose",o),n[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)t.update(f[d],r.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,m=u.attributes.position,y=0;if(d!==null){let _=d.array;y=d.version;for(let x=0,v=_.length;x<v;x+=3){let E=_[x+0],S=_[x+1],R=_[x+2];f.push(E,S,S,R,R,E)}}else if(m!==void 0){let _=m.array;y=m.version;for(let x=0,v=_.length/3-1;x<v;x+=3){let E=x+0,S=x+1,R=x+2;f.push(E,S,S,R,R,E)}}else return;let g=new(Wl(f)?nr:ir)(f,1);g.version=y;let p=s.get(u);p&&t.remove(p),s.set(u,g)}function h(u){let f=s.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Xm(r,t,e){let i;function n(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function c(f,d){r.drawElements(i,d,s,f*o),e.update(d,i,1)}function l(f,d,m){m!==0&&(r.drawElementsInstanced(i,d,s,f*o,m),e.update(d,i,m))}function h(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,i,1)}function u(f,d,m,y){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],y[p]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,s,f,0,y,0,m);let p=0;for(let _=0;_<m;_++)p+=d[_]*y[_];e.update(p,i,1)}}this.setMode=n,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function qm(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Ym(r,t,e){let i=new WeakMap,n=new ae;function s(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let M=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],x=0;d===!0&&(x=1),m===!0&&(x=2),y===!0&&(x=3);let v=a.attributes.position.count*x,E=1;v>t.maxTextureSize&&(E=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let S=new Float32Array(v*E*4*u),R=new Hn(S,v,E,u);R.type=Fi,R.needsUpdate=!0;let A=x*4;for(let b=0;b<u;b++){let L=g[b],D=p[b],V=_[b],$=v*E*4*b;for(let K=0;K<L.count;K++){let J=K*A;d===!0&&(n.fromBufferAttribute(L,K),S[$+J+0]=n.x,S[$+J+1]=n.y,S[$+J+2]=n.z,S[$+J+3]=0),m===!0&&(n.fromBufferAttribute(D,K),S[$+J+4]=n.x,S[$+J+5]=n.y,S[$+J+6]=n.z,S[$+J+7]=0),y===!0&&(n.fromBufferAttribute(V,K),S[$+J+8]=n.x,S[$+J+9]=n.y,S[$+J+10]=n.z,S[$+J+11]=V.itemSize===4?n.w:1)}}f={count:u,texture:R,size:new ne(v,E)},i.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let d=0;for(let y=0;y<l.length;y++)d+=l[y];let m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(r,"morphTargetBaseInfluence",m),c.getUniforms().setValue(r,"morphTargetInfluences",l)}c.getUniforms().setValue(r,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function $m(r,t,e,i){let n=new WeakMap;function s(c){let l=i.render.frame,h=c.geometry,u=t.get(c,h);if(n.get(u)!==l&&(t.update(u),n.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),n.get(c)!==l&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),n.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;n.get(f)!==l&&(f.update(),n.set(f,l))}return u}function o(){n=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:o}}var Au=new je,cu=new Xn(1,1),Ru=new Hn,Cu=new uo,Iu=new sr,hu=[],uu=[],fu=new Float32Array(16),du=new Float32Array(9),pu=new Float32Array(4);function Fs(r,t,e){let i=r[0];if(i<=0||i>0)return r;let n=t*e,s=hu[n];if(s===void 0&&(s=new Float32Array(n),hu[n]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function De(r,t){if(r.length!==t.length)return!1;for(let e=0,i=r.length;e<i;e++)if(r[e]!==t[e])return!1;return!0}function Ue(r,t){for(let e=0,i=t.length;e<i;e++)r[e]=t[e]}function Ea(r,t){let e=uu[t];e===void 0&&(e=new Int32Array(t),uu[t]=e);for(let i=0;i!==t;++i)e[i]=r.allocateTextureUnit();return e}function Zm(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Km(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;r.uniform2fv(this.addr,t),Ue(e,t)}}function Jm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;r.uniform3fv(this.addr,t),Ue(e,t)}}function jm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;r.uniform4fv(this.addr,t),Ue(e,t)}}function Qm(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(De(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,i))return;pu.set(i),r.uniformMatrix2fv(this.addr,!1,pu),Ue(e,i)}}function t0(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(De(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,i))return;du.set(i),r.uniformMatrix3fv(this.addr,!1,du),Ue(e,i)}}function e0(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(De(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,i))return;fu.set(i),r.uniformMatrix4fv(this.addr,!1,fu),Ue(e,i)}}function i0(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function n0(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;r.uniform2iv(this.addr,t),Ue(e,t)}}function s0(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;r.uniform3iv(this.addr,t),Ue(e,t)}}function r0(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;r.uniform4iv(this.addr,t),Ue(e,t)}}function o0(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function a0(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;r.uniform2uiv(this.addr,t),Ue(e,t)}}function l0(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;r.uniform3uiv(this.addr,t),Ue(e,t)}}function c0(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;r.uniform4uiv(this.addr,t),Ue(e,t)}}function h0(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?(cu.compareFunction=Vl,s=cu):s=Au,e.setTexture2D(t||s,n)}function u0(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Cu,n)}function f0(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||Iu,n)}function d0(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Ru,n)}function p0(r){switch(r){case 5126:return Zm;case 35664:return Km;case 35665:return Jm;case 35666:return jm;case 35674:return Qm;case 35675:return t0;case 35676:return e0;case 5124:case 35670:return i0;case 35667:case 35671:return n0;case 35668:case 35672:return s0;case 35669:case 35673:return r0;case 5125:return o0;case 36294:return a0;case 36295:return l0;case 36296:return c0;case 35678:case 36198:case 36298:case 36306:case 35682:return h0;case 35679:case 36299:case 36307:return u0;case 35680:case 36300:case 36308:case 36293:return f0;case 36289:case 36303:case 36311:case 36292:return d0}}function m0(r,t){r.uniform1fv(this.addr,t)}function g0(r,t){let e=Fs(t,this.size,2);r.uniform2fv(this.addr,e)}function y0(r,t){let e=Fs(t,this.size,3);r.uniform3fv(this.addr,e)}function x0(r,t){let e=Fs(t,this.size,4);r.uniform4fv(this.addr,e)}function v0(r,t){let e=Fs(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function _0(r,t){let e=Fs(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function M0(r,t){let e=Fs(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function b0(r,t){r.uniform1iv(this.addr,t)}function w0(r,t){r.uniform2iv(this.addr,t)}function S0(r,t){r.uniform3iv(this.addr,t)}function E0(r,t){r.uniform4iv(this.addr,t)}function T0(r,t){r.uniform1uiv(this.addr,t)}function A0(r,t){r.uniform2uiv(this.addr,t)}function R0(r,t){r.uniform3uiv(this.addr,t)}function C0(r,t){r.uniform4uiv(this.addr,t)}function I0(r,t,e){let i=this.cache,n=t.length,s=Ea(e,n);De(i,s)||(r.uniform1iv(this.addr,s),Ue(i,s));for(let o=0;o!==n;++o)e.setTexture2D(t[o]||Au,s[o])}function P0(r,t,e){let i=this.cache,n=t.length,s=Ea(e,n);De(i,s)||(r.uniform1iv(this.addr,s),Ue(i,s));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||Cu,s[o])}function L0(r,t,e){let i=this.cache,n=t.length,s=Ea(e,n);De(i,s)||(r.uniform1iv(this.addr,s),Ue(i,s));for(let o=0;o!==n;++o)e.setTextureCube(t[o]||Iu,s[o])}function D0(r,t,e){let i=this.cache,n=t.length,s=Ea(e,n);De(i,s)||(r.uniform1iv(this.addr,s),Ue(i,s));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||Ru,s[o])}function U0(r){switch(r){case 5126:return m0;case 35664:return g0;case 35665:return y0;case 35666:return x0;case 35674:return v0;case 35675:return _0;case 35676:return M0;case 5124:case 35670:return b0;case 35667:case 35671:return w0;case 35668:case 35672:return S0;case 35669:case 35673:return E0;case 5125:return T0;case 36294:return A0;case 36295:return R0;case 36296:return C0;case 35678:case 36198:case 36298:case 36306:case 35682:return I0;case 35679:case 36299:case 36307:return P0;case 35680:case 36300:case 36308:case 36293:return L0;case 36289:case 36303:case 36311:case 36292:return D0}}var ec=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=p0(e.type)}},ic=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=U0(e.type)}},nc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let s=0,o=n.length;s!==o;++s){let a=n[s];a.setValue(t,e[a.id],i)}}},tc=/(\w+)(\])?(\[|\.)?/g;function mu(r,t){r.seq.push(t),r.map[t.id]=t}function F0(r,t,e){let i=r.name,n=i.length;for(tc.lastIndex=0;;){let s=tc.exec(i),o=tc.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===n){mu(e,l===void 0?new ec(a,r,t):new ic(a,r,t));break}else{let u=e.map[a];u===void 0&&(u=new nc(a),mu(e,u)),e=u}}}var Us=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=t.getActiveUniform(e,n),o=t.getUniformLocation(e,s.name);F0(s,o,this)}}setValue(t,e,i,n){let s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,o=e.length;s!==o;++s){let a=e[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,s=t.length;n!==s;++n){let o=t[n];o.id in e&&i.push(o)}return i}};function gu(r,t,e){let i=r.createShader(t);return r.shaderSource(i,e),r.compileShader(i),i}var N0=37297,k0=0;function z0(r,t){let e=r.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=n;o<s;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var yu=new Yt;function O0(r){ie._getMatrix(yu,ie.workingColorSpace,r);let t=`mat3( ${yu.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(r)){case Js:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function xu(r,t,e){let i=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+z0(r.getShaderSource(t),a)}else return s}function B0(r,t){let e=O0(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function G0(r,t){let e;switch(t){case Dh:e="Linear";break;case Uh:e="Reinhard";break;case Fh:e="Cineon";break;case Nh:e="ACESFilmic";break;case zh:e="AgX";break;case Oh:e="Neutral";break;case kh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ba=new B;function H0(){ie.getLuminanceCoefficients(ba);let r=ba.x.toFixed(4),t=ba.y.toFixed(4),e=ba.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function V0(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xr).join(`
`)}function W0(r){let t=[];for(let e in r){let i=r[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function X0(r,t){let e={},i=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let s=r.getActiveAttrib(t,n),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function xr(r){return r!==""}function vu(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function _u(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var q0=/^[ \t]*#include +<([\w\d./]+)>/gm;function sc(r){return r.replace(q0,$0)}var Y0=new Map;function $0(r,t){let e=Zt[t];if(e===void 0){let i=Y0.get(t);if(i!==void 0)e=Zt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return sc(e)}var Z0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mu(r){return r.replace(Z0,K0)}function K0(r,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function bu(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}function J0(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Cl?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===fh?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Pi&&(t="SHADOWMAP_TYPE_VSM"),t}function j0(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case $n:case Zn:t="ENVMAP_TYPE_CUBE";break;case fr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Q0(r){let t="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===Zn&&(t="ENVMAP_MODE_REFRACTION"),t}function tg(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Dl:t="ENVMAP_BLENDING_MULTIPLY";break;case Ph:t="ENVMAP_BLENDING_MIX";break;case Lh:t="ENVMAP_BLENDING_ADD";break}return t}function eg(r){let t=r.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function ig(r,t,e,i){let n=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,c=J0(e),l=j0(e),h=Q0(e),u=tg(e),f=eg(e),d=V0(e),m=W0(s),y=n.createProgram(),g,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(xr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(xr).join(`
`),p.length>0&&(p+=`
`)):(g=[bu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xr).join(`
`),p=[bu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==rn?"#define TONE_MAPPING":"",e.toneMapping!==rn?Zt.tonemapping_pars_fragment:"",e.toneMapping!==rn?G0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,B0("linearToOutputTexel",e.outputColorSpace),H0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xr).join(`
`)),o=sc(o),o=vu(o,e),o=_u(o,e),a=sc(a),a=vu(a,e),a=_u(a,e),o=Mu(o),a=Mu(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Ei?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ei?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=_+g+o,v=_+p+a,E=gu(n,n.VERTEX_SHADER,x),S=gu(n,n.FRAGMENT_SHADER,v);n.attachShader(y,E),n.attachShader(y,S),e.index0AttributeName!==void 0?n.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(y,0,"position"),n.linkProgram(y);function R(L){if(r.debug.checkShaderErrors){let D=n.getProgramInfoLog(y)||"",V=n.getShaderInfoLog(E)||"",$=n.getShaderInfoLog(S)||"",K=D.trim(),J=V.trim(),it=$.trim(),H=!0,rt=!0;if(n.getProgramParameter(y,n.LINK_STATUS)===!1)if(H=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,y,E,S);else{let j=xu(n,E,"vertex"),ut=xu(n,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(y,n.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+K+`
`+j+`
`+ut)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(J===""||it==="")&&(rt=!1);rt&&(L.diagnostics={runnable:H,programLog:K,vertexShader:{log:J,prefix:g},fragmentShader:{log:it,prefix:p}})}n.deleteShader(E),n.deleteShader(S),A=new Us(n,y),M=X0(n,y)}let A;this.getUniforms=function(){return A===void 0&&R(this),A};let M;this.getAttributes=function(){return M===void 0&&R(this),M};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=n.getProgramParameter(y,N0)),b},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=k0++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=E,this.fragmentShader=S,this}var ng=0,rc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(n)===!1&&(o.add(n),n.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new oc(t),e.set(t,i)),i}},oc=class{constructor(t){this.id=ng++,this.code=t,this.usedTimes=0}};function sg(r,t,e,i,n,s,o){let a=new tr,c=new rc,l=new Set,h=[],u=n.logarithmicDepthBuffer,f=n.vertexTextures,d=n.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,b,L,D,V){let $=D.fog,K=V.geometry,J=M.isMeshStandardMaterial?D.environment:null,it=(M.isMeshStandardMaterial?e:t).get(M.envMap||J),H=it&&it.mapping===fr?it.image.height:null,rt=m[M.type];M.precision!==null&&(d=n.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let j=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ut=j!==void 0?j.length:0,wt=0;K.morphAttributes.position!==void 0&&(wt=1),K.morphAttributes.normal!==void 0&&(wt=2),K.morphAttributes.color!==void 0&&(wt=3);let Jt,z,W,U;if(rt){let ce=ki[rt];Jt=ce.vertexShader,z=ce.fragmentShader}else Jt=M.vertexShader,z=M.fragmentShader,c.update(M),W=c.getVertexShaderID(M),U=c.getFragmentShaderID(M);let k=r.getRenderTarget(),Z=r.state.buffers.depth.getReversed(),Q=V.isInstancedMesh===!0,X=V.isBatchedMesh===!0,ct=!!M.map,At=!!M.matcap,P=!!it,kt=!!M.aoMap,zt=!!M.lightMap,Bt=!!M.bumpMap,It=!!M.normalMap,ge=!!M.displacementMap,Et=!!M.emissiveMap,qt=!!M.metalnessMap,Me=!!M.roughnessMap,de=M.anisotropy>0,I=M.clearcoat>0,w=M.dispersion>0,q=M.iridescence>0,st=M.sheen>0,lt=M.transmission>0,nt=de&&!!M.anisotropyMap,Nt=I&&!!M.clearcoatMap,mt=I&&!!M.clearcoatNormalMap,Dt=I&&!!M.clearcoatRoughnessMap,Ut=q&&!!M.iridescenceMap,dt=q&&!!M.iridescenceThicknessMap,Mt=st&&!!M.sheenColorMap,Vt=st&&!!M.sheenRoughnessMap,Ft=!!M.specularMap,vt=!!M.specularColorMap,$t=!!M.specularIntensityMap,F=lt&&!!M.transmissionMap,pt=lt&&!!M.thicknessMap,gt=!!M.gradientMap,Rt=!!M.alphaMap,ht=M.alphaTest>0,ot=!!M.alphaHash,Lt=!!M.extensions,Xt=rn;M.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Xt=r.toneMapping);let ye={shaderID:rt,shaderType:M.type,shaderName:M.name,vertexShader:Jt,fragmentShader:z,defines:M.defines,customVertexShaderID:W,customFragmentShaderID:U,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:X,batchingColor:X&&V._colorsTexture!==null,instancing:Q,instancingColor:Q&&V.instanceColor!==null,instancingMorph:Q&&V.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:k===null?r.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:ji,alphaToCoverage:!!M.alphaToCoverage,map:ct,matcap:At,envMap:P,envMapMode:P&&it.mapping,envMapCubeUVHeight:H,aoMap:kt,lightMap:zt,bumpMap:Bt,normalMap:It,displacementMap:f&&ge,emissiveMap:Et,normalMapObjectSpace:It&&M.normalMapType===Wh,normalMapTangentSpace:It&&M.normalMapType===Vh,metalnessMap:qt,roughnessMap:Me,anisotropy:de,anisotropyMap:nt,clearcoat:I,clearcoatMap:Nt,clearcoatNormalMap:mt,clearcoatRoughnessMap:Dt,dispersion:w,iridescence:q,iridescenceMap:Ut,iridescenceThicknessMap:dt,sheen:st,sheenColorMap:Mt,sheenRoughnessMap:Vt,specularMap:Ft,specularColorMap:vt,specularIntensityMap:$t,transmission:lt,transmissionMap:F,thicknessMap:pt,gradientMap:gt,opaque:M.transparent===!1&&M.blending===Bn&&M.alphaToCoverage===!1,alphaMap:Rt,alphaTest:ht,alphaHash:ot,combine:M.combine,mapUv:ct&&y(M.map.channel),aoMapUv:kt&&y(M.aoMap.channel),lightMapUv:zt&&y(M.lightMap.channel),bumpMapUv:Bt&&y(M.bumpMap.channel),normalMapUv:It&&y(M.normalMap.channel),displacementMapUv:ge&&y(M.displacementMap.channel),emissiveMapUv:Et&&y(M.emissiveMap.channel),metalnessMapUv:qt&&y(M.metalnessMap.channel),roughnessMapUv:Me&&y(M.roughnessMap.channel),anisotropyMapUv:nt&&y(M.anisotropyMap.channel),clearcoatMapUv:Nt&&y(M.clearcoatMap.channel),clearcoatNormalMapUv:mt&&y(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Dt&&y(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ut&&y(M.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&y(M.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&y(M.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&y(M.sheenRoughnessMap.channel),specularMapUv:Ft&&y(M.specularMap.channel),specularColorMapUv:vt&&y(M.specularColorMap.channel),specularIntensityMapUv:$t&&y(M.specularIntensityMap.channel),transmissionMapUv:F&&y(M.transmissionMap.channel),thicknessMapUv:pt&&y(M.thicknessMap.channel),alphaMapUv:Rt&&y(M.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(It||de),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!K.attributes.uv&&(ct||Rt),fog:!!$,useFog:M.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Z,skinning:V.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:wt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:r.shadowMap.enabled&&L.length>0,shadowMapType:r.shadowMap.type,toneMapping:Xt,decodeVideoTexture:ct&&M.map.isVideoTexture===!0&&ie.getTransfer(M.map.colorSpace)===ue,decodeVideoTextureEmissive:Et&&M.emissiveMap.isVideoTexture===!0&&ie.getTransfer(M.emissiveMap.colorSpace)===ue,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Xe,flipSided:M.side===Ze,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Lt&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&M.extensions.multiDraw===!0||X)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ye.vertexUv1s=l.has(1),ye.vertexUv2s=l.has(2),ye.vertexUv3s=l.has(3),l.clear(),ye}function p(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let L in M.defines)b.push(L),b.push(M.defines[L]);return M.isRawShaderMaterial===!1&&(_(b,M),x(b,M),b.push(r.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function _(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function x(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){let b=m[M.type],L;if(b){let D=ki[b];L=eu.clone(D.uniforms)}else L=M.uniforms;return L}function E(M,b){let L;for(let D=0,V=h.length;D<V;D++){let $=h[D];if($.cacheKey===b){L=$,++L.usedTimes;break}}return L===void 0&&(L=new ig(r,b,M,s),h.push(L)),L}function S(M){if(--M.usedTimes===0){let b=h.indexOf(M);h[b]=h[h.length-1],h.pop(),M.destroy()}}function R(M){c.remove(M)}function A(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:E,releaseProgram:S,releaseShaderCache:R,programs:h,dispose:A}}function rg(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function i(o){r.delete(o)}function n(o,a,c){r.get(o)[a]=c}function s(){r=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function og(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function wu(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Su(){let r=[],t=0,e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function o(u,f,d,m,y,g){let p=r[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:y,group:g},r[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=y,p.group=g),t++,p}function a(u,f,d,m,y,g){let p=o(u,f,d,m,y,g);d.transmission>0?i.push(p):d.transparent===!0?n.push(p):e.push(p)}function c(u,f,d,m,y,g){let p=o(u,f,d,m,y,g);d.transmission>0?i.unshift(p):d.transparent===!0?n.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||og),i.length>1&&i.sort(f||wu),n.length>1&&n.sort(f||wu)}function h(){for(let u=t,f=r.length;u<f;u++){let d=r[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:a,unshift:c,finish:h,sort:l}}function ag(){let r=new WeakMap;function t(i,n){let s=r.get(i),o;return s===void 0?(o=new Su,r.set(i,[o])):n>=s.length?(o=new Su,s.push(o)):o=s[n],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function lg(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new ee};break;case"SpotLight":e={position:new B,direction:new B,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new B,halfWidth:new B,halfHeight:new B};break}return r[t.id]=e,e}}}function cg(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var hg=0;function ug(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function fg(r){let t=new lg,e=cg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new B);let n=new B,s=new me,o=new me;function a(l){let h=0,u=0,f=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let d=0,m=0,y=0,g=0,p=0,_=0,x=0,v=0,E=0,S=0,R=0;l.sort(ug);for(let M=0,b=l.length;M<b;M++){let L=l[M],D=L.color,V=L.intensity,$=L.distance,K=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=D.r*V,u+=D.g*V,f+=D.b*V;else if(L.isLightProbe){for(let J=0;J<9;J++)i.probe[J].addScaledVector(L.sh.coefficients[J],V);R++}else if(L.isDirectionalLight){let J=t.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let it=L.shadow,H=e.get(L);H.shadowIntensity=it.intensity,H.shadowBias=it.bias,H.shadowNormalBias=it.normalBias,H.shadowRadius=it.radius,H.shadowMapSize=it.mapSize,i.directionalShadow[d]=H,i.directionalShadowMap[d]=K,i.directionalShadowMatrix[d]=L.shadow.matrix,_++}i.directional[d]=J,d++}else if(L.isSpotLight){let J=t.get(L);J.position.setFromMatrixPosition(L.matrixWorld),J.color.copy(D).multiplyScalar(V),J.distance=$,J.coneCos=Math.cos(L.angle),J.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),J.decay=L.decay,i.spot[y]=J;let it=L.shadow;if(L.map&&(i.spotLightMap[E]=L.map,E++,it.updateMatrices(L),L.castShadow&&S++),i.spotLightMatrix[y]=it.matrix,L.castShadow){let H=e.get(L);H.shadowIntensity=it.intensity,H.shadowBias=it.bias,H.shadowNormalBias=it.normalBias,H.shadowRadius=it.radius,H.shadowMapSize=it.mapSize,i.spotShadow[y]=H,i.spotShadowMap[y]=K,v++}y++}else if(L.isRectAreaLight){let J=t.get(L);J.color.copy(D).multiplyScalar(V),J.halfWidth.set(L.width*.5,0,0),J.halfHeight.set(0,L.height*.5,0),i.rectArea[g]=J,g++}else if(L.isPointLight){let J=t.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),J.distance=L.distance,J.decay=L.decay,L.castShadow){let it=L.shadow,H=e.get(L);H.shadowIntensity=it.intensity,H.shadowBias=it.bias,H.shadowNormalBias=it.normalBias,H.shadowRadius=it.radius,H.shadowMapSize=it.mapSize,H.shadowCameraNear=it.camera.near,H.shadowCameraFar=it.camera.far,i.pointShadow[m]=H,i.pointShadowMap[m]=K,i.pointShadowMatrix[m]=L.shadow.matrix,x++}i.point[m]=J,m++}else if(L.isHemisphereLight){let J=t.get(L);J.skyColor.copy(L.color).multiplyScalar(V),J.groundColor.copy(L.groundColor).multiplyScalar(V),i.hemi[p]=J,p++}}g>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=yt.LTC_FLOAT_1,i.rectAreaLTC2=yt.LTC_FLOAT_2):(i.rectAreaLTC1=yt.LTC_HALF_1,i.rectAreaLTC2=yt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let A=i.hash;(A.directionalLength!==d||A.pointLength!==m||A.spotLength!==y||A.rectAreaLength!==g||A.hemiLength!==p||A.numDirectionalShadows!==_||A.numPointShadows!==x||A.numSpotShadows!==v||A.numSpotMaps!==E||A.numLightProbes!==R)&&(i.directional.length=d,i.spot.length=y,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=v+E-S,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=R,A.directionalLength=d,A.pointLength=m,A.spotLength=y,A.rectAreaLength=g,A.hemiLength=p,A.numDirectionalShadows=_,A.numPointShadows=x,A.numSpotShadows=v,A.numSpotMaps=E,A.numLightProbes=R,i.version=hg++)}function c(l,h){let u=0,f=0,d=0,m=0,y=0,g=h.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){let x=l[p];if(x.isDirectionalLight){let v=i.directional[u];v.direction.setFromMatrixPosition(x.matrixWorld),n.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(n),v.direction.transformDirection(g),u++}else if(x.isSpotLight){let v=i.spot[d];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(x.matrixWorld),n.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(n),v.direction.transformDirection(g),d++}else if(x.isRectAreaLight){let v=i.rectArea[m];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),o.identity(),s.copy(x.matrixWorld),s.premultiply(g),o.extractRotation(s),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(x.isPointLight){let v=i.point[f];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),f++}else if(x.isHemisphereLight){let v=i.hemi[y];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(g),y++}}}return{setup:a,setupView:c,state:i}}function Eu(r){let t=new fg(r),e=[],i=[];function n(h){l.camera=h,e.length=0,i.length=0}function s(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function dg(r){let t=new WeakMap;function e(n,s=0){let o=t.get(n),a;return o===void 0?(a=new Eu(r),t.set(n,[a])):s>=o.length?(a=new Eu(r),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var pg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mg=`uniform sampler2D shadow_pass;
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
}`;function gg(r,t,e){let i=new rr,n=new ne,s=new ne,o=new ae,a=new xo({depthPacking:Hh}),c=new vo,l={},h=e.maxTextureSize,u={[Ji]:Ze,[Ze]:Ji,[Xe]:Xe},f=new Le({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:pg,fragmentShader:mg}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Se;m.setAttribute("position",new Kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new jt(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cl;let p=this.type;this.render=function(S,R,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let M=r.getRenderTarget(),b=r.getActiveCubeFace(),L=r.getActiveMipmapLevel(),D=r.state;D.setBlending(sn),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let V=p!==Pi&&this.type===Pi,$=p===Pi&&this.type!==Pi;for(let K=0,J=S.length;K<J;K++){let it=S[K],H=it.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",it,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;n.copy(H.mapSize);let rt=H.getFrameExtents();if(n.multiply(rt),s.copy(H.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/rt.x),n.x=s.x*rt.x,H.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/rt.y),n.y=s.y*rt.y,H.mapSize.y=s.y)),H.map===null||V===!0||$===!0){let ut=this.type!==Pi?{minFilter:Re,magFilter:Re}:{};H.map!==null&&H.map.dispose(),H.map=new ke(n.x,n.y,ut),H.map.texture.name=it.name+".shadowMap",H.camera.updateProjectionMatrix()}r.setRenderTarget(H.map),r.clear();let j=H.getViewportCount();for(let ut=0;ut<j;ut++){let wt=H.getViewport(ut);o.set(s.x*wt.x,s.y*wt.y,s.x*wt.z,s.y*wt.w),D.viewport(o),H.updateMatrices(it,ut),i=H.getFrustum(),v(R,A,H.camera,it,this.type)}H.isPointLightShadow!==!0&&this.type===Pi&&_(H,A),H.needsUpdate=!1}p=this.type,g.needsUpdate=!1,r.setRenderTarget(M,b,L)};function _(S,R){let A=t.update(y);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new ke(n.x,n.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,r.setRenderTarget(S.mapPass),r.clear(),r.renderBufferDirect(R,null,A,f,y,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,r.setRenderTarget(S.map),r.clear(),r.renderBufferDirect(R,null,A,d,y,null)}function x(S,R,A,M){let b=null,L=A.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)b=L;else if(b=A.isPointLight===!0?c:a,r.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let D=b.uuid,V=R.uuid,$=l[D];$===void 0&&($={},l[D]=$);let K=$[V];K===void 0&&(K=b.clone(),$[V]=K,R.addEventListener("dispose",E)),b=K}if(b.visible=R.visible,b.wireframe=R.wireframe,M===Pi?b.side=R.shadowSide!==null?R.shadowSide:R.side:b.side=R.shadowSide!==null?R.shadowSide:u[R.side],b.alphaMap=R.alphaMap,b.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,b.map=R.map,b.clipShadows=R.clipShadows,b.clippingPlanes=R.clippingPlanes,b.clipIntersection=R.clipIntersection,b.displacementMap=R.displacementMap,b.displacementScale=R.displacementScale,b.displacementBias=R.displacementBias,b.wireframeLinewidth=R.wireframeLinewidth,b.linewidth=R.linewidth,A.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let D=r.properties.get(b);D.light=A}return b}function v(S,R,A,M,b){if(S.visible===!1)return;if(S.layers.test(R.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&b===Pi)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,S.matrixWorld);let V=t.update(S),$=S.material;if(Array.isArray($)){let K=V.groups;for(let J=0,it=K.length;J<it;J++){let H=K[J],rt=$[H.materialIndex];if(rt&&rt.visible){let j=x(S,rt,M,b);S.onBeforeShadow(r,S,R,A,V,j,H),r.renderBufferDirect(A,null,V,j,S,H),S.onAfterShadow(r,S,R,A,V,j,H)}}}else if($.visible){let K=x(S,$,M,b);S.onBeforeShadow(r,S,R,A,V,K,null),r.renderBufferDirect(A,null,V,K,S,null),S.onAfterShadow(r,S,R,A,V,K,null)}}let D=S.children;for(let V=0,$=D.length;V<$;V++)v(D[V],R,A,M,b)}function E(S){S.target.removeEventListener("dispose",E);for(let A in l){let M=l[A],b=S.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}var yg={[Io]:Po,[Lo]:Fo,[Do]:No,[Gn]:Uo,[Po]:Io,[Fo]:Lo,[No]:Do,[Uo]:Gn};function xg(r,t){function e(){let F=!1,pt=new ae,gt=null,Rt=new ae(0,0,0,0);return{setMask:function(ht){gt!==ht&&!F&&(r.colorMask(ht,ht,ht,ht),gt=ht)},setLocked:function(ht){F=ht},setClear:function(ht,ot,Lt,Xt,ye){ye===!0&&(ht*=Xt,ot*=Xt,Lt*=Xt),pt.set(ht,ot,Lt,Xt),Rt.equals(pt)===!1&&(r.clearColor(ht,ot,Lt,Xt),Rt.copy(pt))},reset:function(){F=!1,gt=null,Rt.set(-1,0,0,0)}}}function i(){let F=!1,pt=!1,gt=null,Rt=null,ht=null;return{setReversed:function(ot){if(pt!==ot){let Lt=t.get("EXT_clip_control");ot?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT),pt=ot;let Xt=ht;ht=null,this.setClear(Xt)}},getReversed:function(){return pt},setTest:function(ot){ot?k(r.DEPTH_TEST):Z(r.DEPTH_TEST)},setMask:function(ot){gt!==ot&&!F&&(r.depthMask(ot),gt=ot)},setFunc:function(ot){if(pt&&(ot=yg[ot]),Rt!==ot){switch(ot){case Io:r.depthFunc(r.NEVER);break;case Po:r.depthFunc(r.ALWAYS);break;case Lo:r.depthFunc(r.LESS);break;case Gn:r.depthFunc(r.LEQUAL);break;case Do:r.depthFunc(r.EQUAL);break;case Uo:r.depthFunc(r.GEQUAL);break;case Fo:r.depthFunc(r.GREATER);break;case No:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Rt=ot}},setLocked:function(ot){F=ot},setClear:function(ot){ht!==ot&&(pt&&(ot=1-ot),r.clearDepth(ot),ht=ot)},reset:function(){F=!1,gt=null,Rt=null,ht=null,pt=!1}}}function n(){let F=!1,pt=null,gt=null,Rt=null,ht=null,ot=null,Lt=null,Xt=null,ye=null;return{setTest:function(ce){F||(ce?k(r.STENCIL_TEST):Z(r.STENCIL_TEST))},setMask:function(ce){pt!==ce&&!F&&(r.stencilMask(ce),pt=ce)},setFunc:function(ce,Vi,Ri){(gt!==ce||Rt!==Vi||ht!==Ri)&&(r.stencilFunc(ce,Vi,Ri),gt=ce,Rt=Vi,ht=Ri)},setOp:function(ce,Vi,Ri){(ot!==ce||Lt!==Vi||Xt!==Ri)&&(r.stencilOp(ce,Vi,Ri),ot=ce,Lt=Vi,Xt=Ri)},setLocked:function(ce){F=ce},setClear:function(ce){ye!==ce&&(r.clearStencil(ce),ye=ce)},reset:function(){F=!1,pt=null,gt=null,Rt=null,ht=null,ot=null,Lt=null,Xt=null,ye=null}}}let s=new e,o=new i,a=new n,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,y=!1,g=null,p=null,_=null,x=null,v=null,E=null,S=null,R=new ee(0,0,0),A=0,M=!1,b=null,L=null,D=null,V=null,$=null,K=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,it=0,H=r.getParameter(r.VERSION);H.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(H)[1]),J=it>=1):H.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),J=it>=2);let rt=null,j={},ut=r.getParameter(r.SCISSOR_BOX),wt=r.getParameter(r.VIEWPORT),Jt=new ae().fromArray(ut),z=new ae().fromArray(wt);function W(F,pt,gt,Rt){let ht=new Uint8Array(4),ot=r.createTexture();r.bindTexture(F,ot),r.texParameteri(F,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(F,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Lt=0;Lt<gt;Lt++)F===r.TEXTURE_3D||F===r.TEXTURE_2D_ARRAY?r.texImage3D(pt,0,r.RGBA,1,1,Rt,0,r.RGBA,r.UNSIGNED_BYTE,ht):r.texImage2D(pt+Lt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ht);return ot}let U={};U[r.TEXTURE_2D]=W(r.TEXTURE_2D,r.TEXTURE_2D,1),U[r.TEXTURE_CUBE_MAP]=W(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),U[r.TEXTURE_2D_ARRAY]=W(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),U[r.TEXTURE_3D]=W(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),k(r.DEPTH_TEST),o.setFunc(Gn),Bt(!1),It(Rl),k(r.CULL_FACE),kt(sn);function k(F){h[F]!==!0&&(r.enable(F),h[F]=!0)}function Z(F){h[F]!==!1&&(r.disable(F),h[F]=!1)}function Q(F,pt){return u[F]!==pt?(r.bindFramebuffer(F,pt),u[F]=pt,F===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=pt),F===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=pt),!0):!1}function X(F,pt){let gt=d,Rt=!1;if(F){gt=f.get(pt),gt===void 0&&(gt=[],f.set(pt,gt));let ht=F.textures;if(gt.length!==ht.length||gt[0]!==r.COLOR_ATTACHMENT0){for(let ot=0,Lt=ht.length;ot<Lt;ot++)gt[ot]=r.COLOR_ATTACHMENT0+ot;gt.length=ht.length,Rt=!0}}else gt[0]!==r.BACK&&(gt[0]=r.BACK,Rt=!0);Rt&&r.drawBuffers(gt)}function ct(F){return m!==F?(r.useProgram(F),m=F,!0):!1}let At={[wn]:r.FUNC_ADD,[ph]:r.FUNC_SUBTRACT,[mh]:r.FUNC_REVERSE_SUBTRACT};At[gh]=r.MIN,At[yh]=r.MAX;let P={[xh]:r.ZERO,[vh]:r.ONE,[_h]:r.SRC_COLOR,[so]:r.SRC_ALPHA,[Th]:r.SRC_ALPHA_SATURATE,[Sh]:r.DST_COLOR,[bh]:r.DST_ALPHA,[Mh]:r.ONE_MINUS_SRC_COLOR,[ro]:r.ONE_MINUS_SRC_ALPHA,[Eh]:r.ONE_MINUS_DST_COLOR,[wh]:r.ONE_MINUS_DST_ALPHA,[Ah]:r.CONSTANT_COLOR,[Rh]:r.ONE_MINUS_CONSTANT_COLOR,[Ch]:r.CONSTANT_ALPHA,[Ih]:r.ONE_MINUS_CONSTANT_ALPHA};function kt(F,pt,gt,Rt,ht,ot,Lt,Xt,ye,ce){if(F===sn){y===!0&&(Z(r.BLEND),y=!1);return}if(y===!1&&(k(r.BLEND),y=!0),F!==dh){if(F!==g||ce!==M){if((p!==wn||v!==wn)&&(r.blendEquation(r.FUNC_ADD),p=wn,v=wn),ce)switch(F){case Bn:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Il:r.blendFunc(r.ONE,r.ONE);break;case Pl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Ll:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Bn:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Il:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Pl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ll:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}_=null,x=null,E=null,S=null,R.set(0,0,0),A=0,g=F,M=ce}return}ht=ht||pt,ot=ot||gt,Lt=Lt||Rt,(pt!==p||ht!==v)&&(r.blendEquationSeparate(At[pt],At[ht]),p=pt,v=ht),(gt!==_||Rt!==x||ot!==E||Lt!==S)&&(r.blendFuncSeparate(P[gt],P[Rt],P[ot],P[Lt]),_=gt,x=Rt,E=ot,S=Lt),(Xt.equals(R)===!1||ye!==A)&&(r.blendColor(Xt.r,Xt.g,Xt.b,ye),R.copy(Xt),A=ye),g=F,M=!1}function zt(F,pt){F.side===Xe?Z(r.CULL_FACE):k(r.CULL_FACE);let gt=F.side===Ze;pt&&(gt=!gt),Bt(gt),F.blending===Bn&&F.transparent===!1?kt(sn):kt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);let Rt=F.stencilWrite;a.setTest(Rt),Rt&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Et(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?k(r.SAMPLE_ALPHA_TO_COVERAGE):Z(r.SAMPLE_ALPHA_TO_COVERAGE)}function Bt(F){b!==F&&(F?r.frontFace(r.CW):r.frontFace(r.CCW),b=F)}function It(F){F!==hh?(k(r.CULL_FACE),F!==L&&(F===Rl?r.cullFace(r.BACK):F===uh?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Z(r.CULL_FACE),L=F}function ge(F){F!==D&&(J&&r.lineWidth(F),D=F)}function Et(F,pt,gt){F?(k(r.POLYGON_OFFSET_FILL),(V!==pt||$!==gt)&&(r.polygonOffset(pt,gt),V=pt,$=gt)):Z(r.POLYGON_OFFSET_FILL)}function qt(F){F?k(r.SCISSOR_TEST):Z(r.SCISSOR_TEST)}function Me(F){F===void 0&&(F=r.TEXTURE0+K-1),rt!==F&&(r.activeTexture(F),rt=F)}function de(F,pt,gt){gt===void 0&&(rt===null?gt=r.TEXTURE0+K-1:gt=rt);let Rt=j[gt];Rt===void 0&&(Rt={type:void 0,texture:void 0},j[gt]=Rt),(Rt.type!==F||Rt.texture!==pt)&&(rt!==gt&&(r.activeTexture(gt),rt=gt),r.bindTexture(F,pt||U[F]),Rt.type=F,Rt.texture=pt)}function I(){let F=j[rt];F!==void 0&&F.type!==void 0&&(r.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function w(){try{r.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function q(){try{r.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function st(){try{r.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function lt(){try{r.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function nt(){try{r.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Nt(){try{r.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function mt(){try{r.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Dt(){try{r.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ut(){try{r.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function dt(){try{r.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Mt(F){Jt.equals(F)===!1&&(r.scissor(F.x,F.y,F.z,F.w),Jt.copy(F))}function Vt(F){z.equals(F)===!1&&(r.viewport(F.x,F.y,F.z,F.w),z.copy(F))}function Ft(F,pt){let gt=l.get(pt);gt===void 0&&(gt=new WeakMap,l.set(pt,gt));let Rt=gt.get(F);Rt===void 0&&(Rt=r.getUniformBlockIndex(pt,F.name),gt.set(F,Rt))}function vt(F,pt){let Rt=l.get(pt).get(F);c.get(pt)!==Rt&&(r.uniformBlockBinding(pt,Rt,F.__bindingPointIndex),c.set(pt,Rt))}function $t(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},rt=null,j={},u={},f=new WeakMap,d=[],m=null,y=!1,g=null,p=null,_=null,x=null,v=null,E=null,S=null,R=new ee(0,0,0),A=0,M=!1,b=null,L=null,D=null,V=null,$=null,Jt.set(0,0,r.canvas.width,r.canvas.height),z.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:k,disable:Z,bindFramebuffer:Q,drawBuffers:X,useProgram:ct,setBlending:kt,setMaterial:zt,setFlipSided:Bt,setCullFace:It,setLineWidth:ge,setPolygonOffset:Et,setScissorTest:qt,activeTexture:Me,bindTexture:de,unbindTexture:I,compressedTexImage2D:w,compressedTexImage3D:q,texImage2D:Ut,texImage3D:dt,updateUBOMapping:Ft,uniformBlockBinding:vt,texStorage2D:mt,texStorage3D:Dt,texSubImage2D:st,texSubImage3D:lt,compressedTexSubImage2D:nt,compressedTexSubImage3D:Nt,scissor:Mt,viewport:Vt,reset:$t}}function vg(r,t,e,i,n,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ne,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,w){return d?new OffscreenCanvas(I,w):Qs("canvas")}function y(I,w,q){let st=1,lt=de(I);if((lt.width>q||lt.height>q)&&(st=q/Math.max(lt.width,lt.height)),st<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let nt=Math.floor(st*lt.width),Nt=Math.floor(st*lt.height);u===void 0&&(u=m(nt,Nt));let mt=w?m(nt,Nt):u;return mt.width=nt,mt.height=Nt,mt.getContext("2d").drawImage(I,0,0,nt,Nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+nt+"x"+Nt+")."),mt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),I;return I}function g(I){return I.generateMipmaps}function p(I){r.generateMipmap(I)}function _(I){return I.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?r.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function x(I,w,q,st,lt=!1){if(I!==null){if(r[I]!==void 0)return r[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let nt=w;if(w===r.RED&&(q===r.FLOAT&&(nt=r.R32F),q===r.HALF_FLOAT&&(nt=r.R16F),q===r.UNSIGNED_BYTE&&(nt=r.R8)),w===r.RED_INTEGER&&(q===r.UNSIGNED_BYTE&&(nt=r.R8UI),q===r.UNSIGNED_SHORT&&(nt=r.R16UI),q===r.UNSIGNED_INT&&(nt=r.R32UI),q===r.BYTE&&(nt=r.R8I),q===r.SHORT&&(nt=r.R16I),q===r.INT&&(nt=r.R32I)),w===r.RG&&(q===r.FLOAT&&(nt=r.RG32F),q===r.HALF_FLOAT&&(nt=r.RG16F),q===r.UNSIGNED_BYTE&&(nt=r.RG8)),w===r.RG_INTEGER&&(q===r.UNSIGNED_BYTE&&(nt=r.RG8UI),q===r.UNSIGNED_SHORT&&(nt=r.RG16UI),q===r.UNSIGNED_INT&&(nt=r.RG32UI),q===r.BYTE&&(nt=r.RG8I),q===r.SHORT&&(nt=r.RG16I),q===r.INT&&(nt=r.RG32I)),w===r.RGB_INTEGER&&(q===r.UNSIGNED_BYTE&&(nt=r.RGB8UI),q===r.UNSIGNED_SHORT&&(nt=r.RGB16UI),q===r.UNSIGNED_INT&&(nt=r.RGB32UI),q===r.BYTE&&(nt=r.RGB8I),q===r.SHORT&&(nt=r.RGB16I),q===r.INT&&(nt=r.RGB32I)),w===r.RGBA_INTEGER&&(q===r.UNSIGNED_BYTE&&(nt=r.RGBA8UI),q===r.UNSIGNED_SHORT&&(nt=r.RGBA16UI),q===r.UNSIGNED_INT&&(nt=r.RGBA32UI),q===r.BYTE&&(nt=r.RGBA8I),q===r.SHORT&&(nt=r.RGBA16I),q===r.INT&&(nt=r.RGBA32I)),w===r.RGB&&(q===r.UNSIGNED_INT_5_9_9_9_REV&&(nt=r.RGB9_E5),q===r.UNSIGNED_INT_10F_11F_11F_REV&&(nt=r.R11F_G11F_B10F)),w===r.RGBA){let Nt=lt?Js:ie.getTransfer(st);q===r.FLOAT&&(nt=r.RGBA32F),q===r.HALF_FLOAT&&(nt=r.RGBA16F),q===r.UNSIGNED_BYTE&&(nt=Nt===ue?r.SRGB8_ALPHA8:r.RGBA8),q===r.UNSIGNED_SHORT_4_4_4_4&&(nt=r.RGBA4),q===r.UNSIGNED_SHORT_5_5_5_1&&(nt=r.RGB5_A1)}return(nt===r.R16F||nt===r.R32F||nt===r.RG16F||nt===r.RG32F||nt===r.RGBA16F||nt===r.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function v(I,w){let q;return I?w===null||w===Ui||w===Is?q=r.DEPTH24_STENCIL8:w===Fi?q=r.DEPTH32F_STENCIL8:w===Cs&&(q=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ui||w===Is?q=r.DEPTH_COMPONENT24:w===Fi?q=r.DEPTH_COMPONENT32F:w===Cs&&(q=r.DEPTH_COMPONENT16),q}function E(I,w){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==Re&&I.minFilter!==wi?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function S(I){let w=I.target;w.removeEventListener("dispose",S),A(w),w.isVideoTexture&&h.delete(w)}function R(I){let w=I.target;w.removeEventListener("dispose",R),b(w)}function A(I){let w=i.get(I);if(w.__webglInit===void 0)return;let q=I.source,st=f.get(q);if(st){let lt=st[w.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&M(I),Object.keys(st).length===0&&f.delete(q)}i.remove(I)}function M(I){let w=i.get(I);r.deleteTexture(w.__webglTexture);let q=I.source,st=f.get(q);delete st[w.__cacheKey],o.memory.textures--}function b(I){let w=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(w.__webglFramebuffer[st]))for(let lt=0;lt<w.__webglFramebuffer[st].length;lt++)r.deleteFramebuffer(w.__webglFramebuffer[st][lt]);else r.deleteFramebuffer(w.__webglFramebuffer[st]);w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer[st])}else{if(Array.isArray(w.__webglFramebuffer))for(let st=0;st<w.__webglFramebuffer.length;st++)r.deleteFramebuffer(w.__webglFramebuffer[st]);else r.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&r.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let st=0;st<w.__webglColorRenderbuffer.length;st++)w.__webglColorRenderbuffer[st]&&r.deleteRenderbuffer(w.__webglColorRenderbuffer[st]);w.__webglDepthRenderbuffer&&r.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let q=I.textures;for(let st=0,lt=q.length;st<lt;st++){let nt=i.get(q[st]);nt.__webglTexture&&(r.deleteTexture(nt.__webglTexture),o.memory.textures--),i.remove(q[st])}i.remove(I)}let L=0;function D(){L=0}function V(){let I=L;return I>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+n.maxTextures),L+=1,I}function $(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function K(I,w){let q=i.get(I);if(I.isVideoTexture&&qt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&q.__version!==I.version){let st=I.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{U(q,I,w);return}}else I.isExternalTexture&&(q.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,q.__webglTexture,r.TEXTURE0+w)}function J(I,w){let q=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){U(q,I,w);return}e.bindTexture(r.TEXTURE_2D_ARRAY,q.__webglTexture,r.TEXTURE0+w)}function it(I,w){let q=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){U(q,I,w);return}e.bindTexture(r.TEXTURE_3D,q.__webglTexture,r.TEXTURE0+w)}function H(I,w){let q=i.get(I);if(I.version>0&&q.__version!==I.version){k(q,I,w);return}e.bindTexture(r.TEXTURE_CUBE_MAP,q.__webglTexture,r.TEXTURE0+w)}let rt={[Ms]:r.REPEAT,[bn]:r.CLAMP_TO_EDGE,[oo]:r.MIRRORED_REPEAT},j={[Re]:r.NEAREST,[Bh]:r.NEAREST_MIPMAP_NEAREST,[Kn]:r.NEAREST_MIPMAP_LINEAR,[wi]:r.LINEAR,[Oo]:r.LINEAR_MIPMAP_NEAREST,[Li]:r.LINEAR_MIPMAP_LINEAR},ut={[Xh]:r.NEVER,[Jh]:r.ALWAYS,[qh]:r.LESS,[Vl]:r.LEQUAL,[Yh]:r.EQUAL,[Kh]:r.GEQUAL,[$h]:r.GREATER,[Zh]:r.NOTEQUAL};function wt(I,w){if(w.type===Fi&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===wi||w.magFilter===Oo||w.magFilter===Kn||w.magFilter===Li||w.minFilter===wi||w.minFilter===Oo||w.minFilter===Kn||w.minFilter===Li)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(I,r.TEXTURE_WRAP_S,rt[w.wrapS]),r.texParameteri(I,r.TEXTURE_WRAP_T,rt[w.wrapT]),(I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY)&&r.texParameteri(I,r.TEXTURE_WRAP_R,rt[w.wrapR]),r.texParameteri(I,r.TEXTURE_MAG_FILTER,j[w.magFilter]),r.texParameteri(I,r.TEXTURE_MIN_FILTER,j[w.minFilter]),w.compareFunction&&(r.texParameteri(I,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(I,r.TEXTURE_COMPARE_FUNC,ut[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Re||w.minFilter!==Kn&&w.minFilter!==Li||w.type===Fi&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");r.texParameterf(I,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,n.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Jt(I,w){let q=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",S));let st=w.source,lt=f.get(st);lt===void 0&&(lt={},f.set(st,lt));let nt=$(w);if(nt!==I.__cacheKey){lt[nt]===void 0&&(lt[nt]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,q=!0),lt[nt].usedTimes++;let Nt=lt[I.__cacheKey];Nt!==void 0&&(lt[I.__cacheKey].usedTimes--,Nt.usedTimes===0&&M(w)),I.__cacheKey=nt,I.__webglTexture=lt[nt].texture}return q}function z(I,w,q){return Math.floor(Math.floor(I/q)/w)}function W(I,w,q,st){let nt=I.updateRanges;if(nt.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,w.width,w.height,q,st,w.data);else{nt.sort((dt,Mt)=>dt.start-Mt.start);let Nt=0;for(let dt=1;dt<nt.length;dt++){let Mt=nt[Nt],Vt=nt[dt],Ft=Mt.start+Mt.count,vt=z(Vt.start,w.width,4),$t=z(Mt.start,w.width,4);Vt.start<=Ft+1&&vt===$t&&z(Vt.start+Vt.count-1,w.width,4)===vt?Mt.count=Math.max(Mt.count,Vt.start+Vt.count-Mt.start):(++Nt,nt[Nt]=Vt)}nt.length=Nt+1;let mt=r.getParameter(r.UNPACK_ROW_LENGTH),Dt=r.getParameter(r.UNPACK_SKIP_PIXELS),Ut=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,w.width);for(let dt=0,Mt=nt.length;dt<Mt;dt++){let Vt=nt[dt],Ft=Math.floor(Vt.start/4),vt=Math.ceil(Vt.count/4),$t=Ft%w.width,F=Math.floor(Ft/w.width),pt=vt,gt=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,$t),r.pixelStorei(r.UNPACK_SKIP_ROWS,F),e.texSubImage2D(r.TEXTURE_2D,0,$t,F,pt,gt,q,st,w.data)}I.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,mt),r.pixelStorei(r.UNPACK_SKIP_PIXELS,Dt),r.pixelStorei(r.UNPACK_SKIP_ROWS,Ut)}}function U(I,w,q){let st=r.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(st=r.TEXTURE_2D_ARRAY),w.isData3DTexture&&(st=r.TEXTURE_3D);let lt=Jt(I,w),nt=w.source;e.bindTexture(st,I.__webglTexture,r.TEXTURE0+q);let Nt=i.get(nt);if(nt.version!==Nt.__version||lt===!0){e.activeTexture(r.TEXTURE0+q);let mt=ie.getPrimaries(ie.workingColorSpace),Dt=w.colorSpace===on?null:ie.getPrimaries(w.colorSpace),Ut=w.colorSpace===on||mt===Dt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);let dt=y(w.image,!1,n.maxTextureSize);dt=Me(w,dt);let Mt=s.convert(w.format,w.colorSpace),Vt=s.convert(w.type),Ft=x(w.internalFormat,Mt,Vt,w.colorSpace,w.isVideoTexture);wt(st,w);let vt,$t=w.mipmaps,F=w.isVideoTexture!==!0,pt=Nt.__version===void 0||lt===!0,gt=nt.dataReady,Rt=E(w,dt);if(w.isDepthTexture)Ft=v(w.format===Ps,w.type),pt&&(F?e.texStorage2D(r.TEXTURE_2D,1,Ft,dt.width,dt.height):e.texImage2D(r.TEXTURE_2D,0,Ft,dt.width,dt.height,0,Mt,Vt,null));else if(w.isDataTexture)if($t.length>0){F&&pt&&e.texStorage2D(r.TEXTURE_2D,Rt,Ft,$t[0].width,$t[0].height);for(let ht=0,ot=$t.length;ht<ot;ht++)vt=$t[ht],F?gt&&e.texSubImage2D(r.TEXTURE_2D,ht,0,0,vt.width,vt.height,Mt,Vt,vt.data):e.texImage2D(r.TEXTURE_2D,ht,Ft,vt.width,vt.height,0,Mt,Vt,vt.data);w.generateMipmaps=!1}else F?(pt&&e.texStorage2D(r.TEXTURE_2D,Rt,Ft,dt.width,dt.height),gt&&W(w,dt,Mt,Vt)):e.texImage2D(r.TEXTURE_2D,0,Ft,dt.width,dt.height,0,Mt,Vt,dt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){F&&pt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Rt,Ft,$t[0].width,$t[0].height,dt.depth);for(let ht=0,ot=$t.length;ht<ot;ht++)if(vt=$t[ht],w.format!==ti)if(Mt!==null)if(F){if(gt)if(w.layerUpdates.size>0){let Lt=$l(vt.width,vt.height,w.format,w.type);for(let Xt of w.layerUpdates){let ye=vt.data.subarray(Xt*Lt/vt.data.BYTES_PER_ELEMENT,(Xt+1)*Lt/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ht,0,0,Xt,vt.width,vt.height,1,Mt,ye)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ht,0,0,0,vt.width,vt.height,dt.depth,Mt,vt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ht,Ft,vt.width,vt.height,dt.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?gt&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,ht,0,0,0,vt.width,vt.height,dt.depth,Mt,Vt,vt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,ht,Ft,vt.width,vt.height,dt.depth,0,Mt,Vt,vt.data)}else{F&&pt&&e.texStorage2D(r.TEXTURE_2D,Rt,Ft,$t[0].width,$t[0].height);for(let ht=0,ot=$t.length;ht<ot;ht++)vt=$t[ht],w.format!==ti?Mt!==null?F?gt&&e.compressedTexSubImage2D(r.TEXTURE_2D,ht,0,0,vt.width,vt.height,Mt,vt.data):e.compressedTexImage2D(r.TEXTURE_2D,ht,Ft,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?gt&&e.texSubImage2D(r.TEXTURE_2D,ht,0,0,vt.width,vt.height,Mt,Vt,vt.data):e.texImage2D(r.TEXTURE_2D,ht,Ft,vt.width,vt.height,0,Mt,Vt,vt.data)}else if(w.isDataArrayTexture)if(F){if(pt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Rt,Ft,dt.width,dt.height,dt.depth),gt)if(w.layerUpdates.size>0){let ht=$l(dt.width,dt.height,w.format,w.type);for(let ot of w.layerUpdates){let Lt=dt.data.subarray(ot*ht/dt.data.BYTES_PER_ELEMENT,(ot+1)*ht/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ot,dt.width,dt.height,1,Mt,Vt,Lt)}w.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,Mt,Vt,dt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Ft,dt.width,dt.height,dt.depth,0,Mt,Vt,dt.data);else if(w.isData3DTexture)F?(pt&&e.texStorage3D(r.TEXTURE_3D,Rt,Ft,dt.width,dt.height,dt.depth),gt&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,Mt,Vt,dt.data)):e.texImage3D(r.TEXTURE_3D,0,Ft,dt.width,dt.height,dt.depth,0,Mt,Vt,dt.data);else if(w.isFramebufferTexture){if(pt)if(F)e.texStorage2D(r.TEXTURE_2D,Rt,Ft,dt.width,dt.height);else{let ht=dt.width,ot=dt.height;for(let Lt=0;Lt<Rt;Lt++)e.texImage2D(r.TEXTURE_2D,Lt,Ft,ht,ot,0,Mt,Vt,null),ht>>=1,ot>>=1}}else if($t.length>0){if(F&&pt){let ht=de($t[0]);e.texStorage2D(r.TEXTURE_2D,Rt,Ft,ht.width,ht.height)}for(let ht=0,ot=$t.length;ht<ot;ht++)vt=$t[ht],F?gt&&e.texSubImage2D(r.TEXTURE_2D,ht,0,0,Mt,Vt,vt):e.texImage2D(r.TEXTURE_2D,ht,Ft,Mt,Vt,vt);w.generateMipmaps=!1}else if(F){if(pt){let ht=de(dt);e.texStorage2D(r.TEXTURE_2D,Rt,Ft,ht.width,ht.height)}gt&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,Mt,Vt,dt)}else e.texImage2D(r.TEXTURE_2D,0,Ft,Mt,Vt,dt);g(w)&&p(st),Nt.__version=nt.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function k(I,w,q){if(w.image.length!==6)return;let st=Jt(I,w),lt=w.source;e.bindTexture(r.TEXTURE_CUBE_MAP,I.__webglTexture,r.TEXTURE0+q);let nt=i.get(lt);if(lt.version!==nt.__version||st===!0){e.activeTexture(r.TEXTURE0+q);let Nt=ie.getPrimaries(ie.workingColorSpace),mt=w.colorSpace===on?null:ie.getPrimaries(w.colorSpace),Dt=w.colorSpace===on||Nt===mt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let Ut=w.isCompressedTexture||w.image[0].isCompressedTexture,dt=w.image[0]&&w.image[0].isDataTexture,Mt=[];for(let ot=0;ot<6;ot++)!Ut&&!dt?Mt[ot]=y(w.image[ot],!0,n.maxCubemapSize):Mt[ot]=dt?w.image[ot].image:w.image[ot],Mt[ot]=Me(w,Mt[ot]);let Vt=Mt[0],Ft=s.convert(w.format,w.colorSpace),vt=s.convert(w.type),$t=x(w.internalFormat,Ft,vt,w.colorSpace),F=w.isVideoTexture!==!0,pt=nt.__version===void 0||st===!0,gt=lt.dataReady,Rt=E(w,Vt);wt(r.TEXTURE_CUBE_MAP,w);let ht;if(Ut){F&&pt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,Rt,$t,Vt.width,Vt.height);for(let ot=0;ot<6;ot++){ht=Mt[ot].mipmaps;for(let Lt=0;Lt<ht.length;Lt++){let Xt=ht[Lt];w.format!==ti?Ft!==null?F?gt&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Lt,0,0,Xt.width,Xt.height,Ft,Xt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Lt,$t,Xt.width,Xt.height,0,Xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?gt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Lt,0,0,Xt.width,Xt.height,Ft,vt,Xt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Lt,$t,Xt.width,Xt.height,0,Ft,vt,Xt.data)}}}else{if(ht=w.mipmaps,F&&pt){ht.length>0&&Rt++;let ot=de(Mt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,Rt,$t,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(dt){F?gt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Mt[ot].width,Mt[ot].height,Ft,vt,Mt[ot].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,$t,Mt[ot].width,Mt[ot].height,0,Ft,vt,Mt[ot].data);for(let Lt=0;Lt<ht.length;Lt++){let ye=ht[Lt].image[ot].image;F?gt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Lt+1,0,0,ye.width,ye.height,Ft,vt,ye.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Lt+1,$t,ye.width,ye.height,0,Ft,vt,ye.data)}}else{F?gt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Ft,vt,Mt[ot]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,$t,Ft,vt,Mt[ot]);for(let Lt=0;Lt<ht.length;Lt++){let Xt=ht[Lt];F?gt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Lt+1,0,0,Ft,vt,Xt.image[ot]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Lt+1,$t,Ft,vt,Xt.image[ot])}}}g(w)&&p(r.TEXTURE_CUBE_MAP),nt.__version=lt.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function Z(I,w,q,st,lt,nt){let Nt=s.convert(q.format,q.colorSpace),mt=s.convert(q.type),Dt=x(q.internalFormat,Nt,mt,q.colorSpace),Ut=i.get(w),dt=i.get(q);if(dt.__renderTarget=w,!Ut.__hasExternalTextures){let Mt=Math.max(1,w.width>>nt),Vt=Math.max(1,w.height>>nt);lt===r.TEXTURE_3D||lt===r.TEXTURE_2D_ARRAY?e.texImage3D(lt,nt,Dt,Mt,Vt,w.depth,0,Nt,mt,null):e.texImage2D(lt,nt,Dt,Mt,Vt,0,Nt,mt,null)}e.bindFramebuffer(r.FRAMEBUFFER,I),Et(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,st,lt,dt.__webglTexture,0,ge(w)):(lt===r.TEXTURE_2D||lt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,st,lt,dt.__webglTexture,nt),e.bindFramebuffer(r.FRAMEBUFFER,null)}function Q(I,w,q){if(r.bindRenderbuffer(r.RENDERBUFFER,I),w.depthBuffer){let st=w.depthTexture,lt=st&&st.isDepthTexture?st.type:null,nt=v(w.stencilBuffer,lt),Nt=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,mt=ge(w);Et(w)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,mt,nt,w.width,w.height):q?r.renderbufferStorageMultisample(r.RENDERBUFFER,mt,nt,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,nt,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Nt,r.RENDERBUFFER,I)}else{let st=w.textures;for(let lt=0;lt<st.length;lt++){let nt=st[lt],Nt=s.convert(nt.format,nt.colorSpace),mt=s.convert(nt.type),Dt=x(nt.internalFormat,Nt,mt,nt.colorSpace),Ut=ge(w);q&&Et(w)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ut,Dt,w.width,w.height):Et(w)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ut,Dt,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,Dt,w.width,w.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function X(I,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let st=i.get(w.depthTexture);st.__renderTarget=w,(!st.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),K(w.depthTexture,0);let lt=st.__webglTexture,nt=ge(w);if(w.depthTexture.format===bs)Et(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,lt,0,nt):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,lt,0);else if(w.depthTexture.format===Ps)Et(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,lt,0,nt):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function ct(I){let w=i.get(I),q=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let st=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),st){let lt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,st.removeEventListener("dispose",lt)};st.addEventListener("dispose",lt),w.__depthDisposeCallback=lt}w.__boundDepthTexture=st}if(I.depthTexture&&!w.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");let st=I.texture.mipmaps;st&&st.length>0?X(w.__webglFramebuffer[0],I):X(w.__webglFramebuffer,I)}else if(q){w.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[st]),w.__webglDepthbuffer[st]===void 0)w.__webglDepthbuffer[st]=r.createRenderbuffer(),Q(w.__webglDepthbuffer[st],I,!1);else{let lt=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,nt=w.__webglDepthbuffer[st];r.bindRenderbuffer(r.RENDERBUFFER,nt),r.framebufferRenderbuffer(r.FRAMEBUFFER,lt,r.RENDERBUFFER,nt)}}else{let st=I.texture.mipmaps;if(st&&st.length>0?e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=r.createRenderbuffer(),Q(w.__webglDepthbuffer,I,!1);else{let lt=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,nt=w.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,nt),r.framebufferRenderbuffer(r.FRAMEBUFFER,lt,r.RENDERBUFFER,nt)}}e.bindFramebuffer(r.FRAMEBUFFER,null)}function At(I,w,q){let st=i.get(I);w!==void 0&&Z(st.__webglFramebuffer,I,I.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),q!==void 0&&ct(I)}function P(I){let w=I.texture,q=i.get(I),st=i.get(w);I.addEventListener("dispose",R);let lt=I.textures,nt=I.isWebGLCubeRenderTarget===!0,Nt=lt.length>1;if(Nt||(st.__webglTexture===void 0&&(st.__webglTexture=r.createTexture()),st.__version=w.version,o.memory.textures++),nt){q.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(w.mipmaps&&w.mipmaps.length>0){q.__webglFramebuffer[mt]=[];for(let Dt=0;Dt<w.mipmaps.length;Dt++)q.__webglFramebuffer[mt][Dt]=r.createFramebuffer()}else q.__webglFramebuffer[mt]=r.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){q.__webglFramebuffer=[];for(let mt=0;mt<w.mipmaps.length;mt++)q.__webglFramebuffer[mt]=r.createFramebuffer()}else q.__webglFramebuffer=r.createFramebuffer();if(Nt)for(let mt=0,Dt=lt.length;mt<Dt;mt++){let Ut=i.get(lt[mt]);Ut.__webglTexture===void 0&&(Ut.__webglTexture=r.createTexture(),o.memory.textures++)}if(I.samples>0&&Et(I)===!1){q.__webglMultisampledFramebuffer=r.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let mt=0;mt<lt.length;mt++){let Dt=lt[mt];q.__webglColorRenderbuffer[mt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,q.__webglColorRenderbuffer[mt]);let Ut=s.convert(Dt.format,Dt.colorSpace),dt=s.convert(Dt.type),Mt=x(Dt.internalFormat,Ut,dt,Dt.colorSpace,I.isXRRenderTarget===!0),Vt=ge(I);r.renderbufferStorageMultisample(r.RENDERBUFFER,Vt,Mt,I.width,I.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+mt,r.RENDERBUFFER,q.__webglColorRenderbuffer[mt])}r.bindRenderbuffer(r.RENDERBUFFER,null),I.depthBuffer&&(q.__webglDepthRenderbuffer=r.createRenderbuffer(),Q(q.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(nt){e.bindTexture(r.TEXTURE_CUBE_MAP,st.__webglTexture),wt(r.TEXTURE_CUBE_MAP,w);for(let mt=0;mt<6;mt++)if(w.mipmaps&&w.mipmaps.length>0)for(let Dt=0;Dt<w.mipmaps.length;Dt++)Z(q.__webglFramebuffer[mt][Dt],I,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Dt);else Z(q.__webglFramebuffer[mt],I,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);g(w)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Nt){for(let mt=0,Dt=lt.length;mt<Dt;mt++){let Ut=lt[mt],dt=i.get(Ut),Mt=r.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Mt=I.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(Mt,dt.__webglTexture),wt(Mt,Ut),Z(q.__webglFramebuffer,I,Ut,r.COLOR_ATTACHMENT0+mt,Mt,0),g(Ut)&&p(Mt)}e.unbindTexture()}else{let mt=r.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(mt=I.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(mt,st.__webglTexture),wt(mt,w),w.mipmaps&&w.mipmaps.length>0)for(let Dt=0;Dt<w.mipmaps.length;Dt++)Z(q.__webglFramebuffer[Dt],I,w,r.COLOR_ATTACHMENT0,mt,Dt);else Z(q.__webglFramebuffer,I,w,r.COLOR_ATTACHMENT0,mt,0);g(w)&&p(mt),e.unbindTexture()}I.depthBuffer&&ct(I)}function kt(I){let w=I.textures;for(let q=0,st=w.length;q<st;q++){let lt=w[q];if(g(lt)){let nt=_(I),Nt=i.get(lt).__webglTexture;e.bindTexture(nt,Nt),p(nt),e.unbindTexture()}}}let zt=[],Bt=[];function It(I){if(I.samples>0){if(Et(I)===!1){let w=I.textures,q=I.width,st=I.height,lt=r.COLOR_BUFFER_BIT,nt=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Nt=i.get(I),mt=w.length>1;if(mt)for(let Ut=0;Ut<w.length;Ut++)e.bindFramebuffer(r.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ut,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,Nt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ut,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer);let Dt=I.texture.mipmaps;Dt&&Dt.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Ut=0;Ut<w.length;Ut++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(lt|=r.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(lt|=r.STENCIL_BUFFER_BIT)),mt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Nt.__webglColorRenderbuffer[Ut]);let dt=i.get(w[Ut]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,dt,0)}r.blitFramebuffer(0,0,q,st,0,0,q,st,lt,r.NEAREST),c===!0&&(zt.length=0,Bt.length=0,zt.push(r.COLOR_ATTACHMENT0+Ut),I.depthBuffer&&I.resolveDepthBuffer===!1&&(zt.push(nt),Bt.push(nt),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,Bt)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,zt))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),mt)for(let Ut=0;Ut<w.length;Ut++){e.bindFramebuffer(r.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ut,r.RENDERBUFFER,Nt.__webglColorRenderbuffer[Ut]);let dt=i.get(w[Ut]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,Nt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ut,r.TEXTURE_2D,dt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let w=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[w])}}}function ge(I){return Math.min(n.maxSamples,I.samples)}function Et(I){let w=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function qt(I){let w=o.render.frame;h.get(I)!==w&&(h.set(I,w),I.update())}function Me(I,w){let q=I.colorSpace,st=I.format,lt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||q!==ji&&q!==on&&(ie.getTransfer(q)===ue?(st!==ti||lt!==Di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),w}function de(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=V,this.resetTextureUnits=D,this.setTexture2D=K,this.setTexture2DArray=J,this.setTexture3D=it,this.setTextureCube=H,this.rebindTextures=At,this.setupRenderTarget=P,this.updateRenderTargetMipmap=kt,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=ct,this.setupFrameBufferTexture=Z,this.useMultisampledRTT=Et}function _g(r,t){function e(i,n=on){let s,o=ie.getTransfer(n);if(i===Di)return r.UNSIGNED_BYTE;if(i===Go)return r.UNSIGNED_SHORT_4_4_4_4;if(i===Ho)return r.UNSIGNED_SHORT_5_5_5_1;if(i===kl)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===zl)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===Fl)return r.BYTE;if(i===Nl)return r.SHORT;if(i===Cs)return r.UNSIGNED_SHORT;if(i===Bo)return r.INT;if(i===Ui)return r.UNSIGNED_INT;if(i===Fi)return r.FLOAT;if(i===Ni)return r.HALF_FLOAT;if(i===Ol)return r.ALPHA;if(i===Bl)return r.RGB;if(i===ti)return r.RGBA;if(i===bs)return r.DEPTH_COMPONENT;if(i===Ps)return r.DEPTH_STENCIL;if(i===Gl)return r.RED;if(i===Vo)return r.RED_INTEGER;if(i===Hl)return r.RG;if(i===Wo)return r.RG_INTEGER;if(i===Xo)return r.RGBA_INTEGER;if(i===dr||i===pr||i===mr||i===gr)if(o===ue)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===dr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===pr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===mr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===gr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===dr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===pr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===mr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===gr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===qo||i===Yo||i===$o||i===Zo)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===qo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Yo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===$o)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Zo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ko||i===Jo||i===jo)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ko||i===Jo)return o===ue?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===jo)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Qo||i===ta||i===ea||i===ia||i===na||i===sa||i===ra||i===oa||i===aa||i===la||i===ca||i===ha||i===ua||i===fa)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Qo)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ta)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ea)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ia)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===na)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===sa)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ra)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===oa)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===aa)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===la)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ca)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ha)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ua)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===fa)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===da||i===pa||i===ma)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===da)return o===ue?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===pa)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ma)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ga||i===ya||i===xa||i===va)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===ga)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ya)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===xa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===va)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Is?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:e}}var Mg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bg=`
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

}`,ac=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new cr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Le({vertexShader:Mg,fragmentShader:bg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new jt(new qn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lc=class extends Qi{constructor(t,e){super();let i=this,n=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,m=null,y=typeof XRWebGLBinding<"u",g=new ac,p={},_=e.getContextAttributes(),x=null,v=null,E=[],S=[],R=new ne,A=null,M=new Ne;M.viewport=new ae;let b=new Ne;b.viewport=new ae;let L=[M,b],D=new Co,V=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let k=E[U];return k===void 0&&(k=new Ts,E[U]=k),k.getTargetRaySpace()},this.getControllerGrip=function(U){let k=E[U];return k===void 0&&(k=new Ts,E[U]=k),k.getGripSpace()},this.getHand=function(U){let k=E[U];return k===void 0&&(k=new Ts,E[U]=k),k.getHandSpace()};function K(U){let k=S.indexOf(U.inputSource);if(k===-1)return;let Z=E[k];Z!==void 0&&(Z.update(U.inputSource,U.frame,l||o),Z.dispatchEvent({type:U.type,data:U.inputSource}))}function J(){n.removeEventListener("select",K),n.removeEventListener("selectstart",K),n.removeEventListener("selectend",K),n.removeEventListener("squeeze",K),n.removeEventListener("squeezestart",K),n.removeEventListener("squeezeend",K),n.removeEventListener("end",J),n.removeEventListener("inputsourceschange",it);for(let U=0;U<E.length;U++){let k=S[U];k!==null&&(S[U]=null,E[U].disconnect(k))}V=null,$=null,g.reset();for(let U in p)delete p[U];t.setRenderTarget(x),d=null,f=null,u=null,n=null,v=null,W.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){s=U,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){a=U,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(U){l=U},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(U){if(n=U,n!==null){if(x=t.getRenderTarget(),n.addEventListener("select",K),n.addEventListener("selectstart",K),n.addEventListener("selectend",K),n.addEventListener("squeeze",K),n.addEventListener("squeezestart",K),n.addEventListener("squeezeend",K),n.addEventListener("end",J),n.addEventListener("inputsourceschange",it),_.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(R),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Z=null,Q=null,X=null;_.depth&&(X=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Z=_.stencil?Ps:bs,Q=_.stencil?Is:Ui);let ct={colorFormat:e.RGBA8,depthFormat:X,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(ct),n.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new ke(f.textureWidth,f.textureHeight,{format:ti,type:Di,depthTexture:new Xn(f.textureWidth,f.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Z={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(n,e,Z),n.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new ke(d.framebufferWidth,d.framebufferHeight,{format:ti,type:Di,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await n.requestReferenceSpace(a),W.setContext(n),W.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function it(U){for(let k=0;k<U.removed.length;k++){let Z=U.removed[k],Q=S.indexOf(Z);Q>=0&&(S[Q]=null,E[Q].disconnect(Z))}for(let k=0;k<U.added.length;k++){let Z=U.added[k],Q=S.indexOf(Z);if(Q===-1){for(let ct=0;ct<E.length;ct++)if(ct>=S.length){S.push(Z),Q=ct;break}else if(S[ct]===null){S[ct]=Z,Q=ct;break}if(Q===-1)break}let X=E[Q];X&&X.connect(Z)}}let H=new B,rt=new B;function j(U,k,Z){H.setFromMatrixPosition(k.matrixWorld),rt.setFromMatrixPosition(Z.matrixWorld);let Q=H.distanceTo(rt),X=k.projectionMatrix.elements,ct=Z.projectionMatrix.elements,At=X[14]/(X[10]-1),P=X[14]/(X[10]+1),kt=(X[9]+1)/X[5],zt=(X[9]-1)/X[5],Bt=(X[8]-1)/X[0],It=(ct[8]+1)/ct[0],ge=At*Bt,Et=At*It,qt=Q/(-Bt+It),Me=qt*-Bt;if(k.matrixWorld.decompose(U.position,U.quaternion,U.scale),U.translateX(Me),U.translateZ(qt),U.matrixWorld.compose(U.position,U.quaternion,U.scale),U.matrixWorldInverse.copy(U.matrixWorld).invert(),X[10]===-1)U.projectionMatrix.copy(k.projectionMatrix),U.projectionMatrixInverse.copy(k.projectionMatrixInverse);else{let de=At+qt,I=P+qt,w=ge-Me,q=Et+(Q-Me),st=kt*P/I*de,lt=zt*P/I*de;U.projectionMatrix.makePerspective(w,q,st,lt,de,I),U.projectionMatrixInverse.copy(U.projectionMatrix).invert()}}function ut(U,k){k===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(k.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(n===null)return;let k=U.near,Z=U.far;g.texture!==null&&(g.depthNear>0&&(k=g.depthNear),g.depthFar>0&&(Z=g.depthFar)),D.near=b.near=M.near=k,D.far=b.far=M.far=Z,(V!==D.near||$!==D.far)&&(n.updateRenderState({depthNear:D.near,depthFar:D.far}),V=D.near,$=D.far),D.layers.mask=U.layers.mask|6,M.layers.mask=D.layers.mask&3,b.layers.mask=D.layers.mask&5;let Q=U.parent,X=D.cameras;ut(D,Q);for(let ct=0;ct<X.length;ct++)ut(X[ct],Q);X.length===2?j(D,M,b):D.projectionMatrix.copy(M.projectionMatrix),wt(U,D,Q)};function wt(U,k,Z){Z===null?U.matrix.copy(k.matrixWorld):(U.matrix.copy(Z.matrixWorld),U.matrix.invert(),U.matrix.multiply(k.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(k.projectionMatrix),U.projectionMatrixInverse.copy(k.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=lo*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(U){c=U,f!==null&&(f.fixedFoveation=U),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=U)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(U){return p[U]};let Jt=null;function z(U,k){if(h=k.getViewerPose(l||o),m=k,h!==null){let Z=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let Q=!1;Z.length!==D.cameras.length&&(D.cameras.length=0,Q=!0);for(let P=0;P<Z.length;P++){let kt=Z[P],zt=null;if(d!==null)zt=d.getViewport(kt);else{let It=u.getViewSubImage(f,kt);zt=It.viewport,P===0&&(t.setRenderTargetTextures(v,It.colorTexture,It.depthStencilTexture),t.setRenderTarget(v))}let Bt=L[P];Bt===void 0&&(Bt=new Ne,Bt.layers.enable(P),Bt.viewport=new ae,L[P]=Bt),Bt.matrix.fromArray(kt.transform.matrix),Bt.matrix.decompose(Bt.position,Bt.quaternion,Bt.scale),Bt.projectionMatrix.fromArray(kt.projectionMatrix),Bt.projectionMatrixInverse.copy(Bt.projectionMatrix).invert(),Bt.viewport.set(zt.x,zt.y,zt.width,zt.height),P===0&&(D.matrix.copy(Bt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Q===!0&&D.cameras.push(Bt)}let X=n.enabledFeatures;if(X&&X.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&y){u=i.getBinding();let P=u.getDepthInformation(Z[0]);P&&P.isValid&&P.texture&&g.init(P,n.renderState)}if(X&&X.includes("camera-access")&&y){t.state.unbindTexture(),u=i.getBinding();for(let P=0;P<Z.length;P++){let kt=Z[P].camera;if(kt){let zt=p[kt];zt||(zt=new cr,p[kt]=zt);let Bt=u.getCameraImage(kt);zt.sourceTexture=Bt}}}}for(let Z=0;Z<E.length;Z++){let Q=S[Z],X=E[Z];Q!==null&&X!==void 0&&X.update(Q,k,l||o)}Jt&&Jt(U,k),k.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:k}),m=null}let W=new Tu;W.setAnimationLoop(z),this.setAnimationLoop=function(U){Jt=U},this.dispose=function(){}}},Qn=new gi,wg=new me;function Sg(r,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Xl(r)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function n(g,p,_,x,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),u(g,p)):p.isMeshPhongMaterial?(s(g,p),h(g,p)):p.isMeshStandardMaterial?(s(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,v)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),y(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,_,x):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Ze&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Ze&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let _=t.get(p),x=_.envMap,v=_.envMapRotation;x&&(g.envMap.value=x,Qn.copy(v),Qn.x*=-1,Qn.y*=-1,Qn.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Qn.y*=-1,Qn.z*=-1),g.envMapRotation.value.setFromMatrix4(wg.makeRotationFromEuler(Qn)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,_,x){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=x*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,_){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ze&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function y(g,p){let _=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Eg(r,t,e,i){let n={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,x){let v=x.program;i.uniformBlockBinding(_,v)}function l(_,x){let v=n[_.id];v===void 0&&(m(_),v=h(_),n[_.id]=v,_.addEventListener("dispose",g));let E=x.program;i.updateUBOMapping(_,E);let S=t.render.frame;s[_.id]!==S&&(f(_),s[_.id]=S)}function h(_){let x=u();_.__bindingPointIndex=x;let v=r.createBuffer(),E=_.__size,S=_.usage;return r.bindBuffer(r.UNIFORM_BUFFER,v),r.bufferData(r.UNIFORM_BUFFER,E,S),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,x,v),v}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let x=n[_.id],v=_.uniforms,E=_.__cache;r.bindBuffer(r.UNIFORM_BUFFER,x);for(let S=0,R=v.length;S<R;S++){let A=Array.isArray(v[S])?v[S]:[v[S]];for(let M=0,b=A.length;M<b;M++){let L=A[M];if(d(L,S,M,E)===!0){let D=L.__offset,V=Array.isArray(L.value)?L.value:[L.value],$=0;for(let K=0;K<V.length;K++){let J=V[K],it=y(J);typeof J=="number"||typeof J=="boolean"?(L.__data[0]=J,r.bufferSubData(r.UNIFORM_BUFFER,D+$,L.__data)):J.isMatrix3?(L.__data[0]=J.elements[0],L.__data[1]=J.elements[1],L.__data[2]=J.elements[2],L.__data[3]=0,L.__data[4]=J.elements[3],L.__data[5]=J.elements[4],L.__data[6]=J.elements[5],L.__data[7]=0,L.__data[8]=J.elements[6],L.__data[9]=J.elements[7],L.__data[10]=J.elements[8],L.__data[11]=0):(J.toArray(L.__data,$),$+=it.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,D,L.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(_,x,v,E){let S=_.value,R=x+"_"+v;if(E[R]===void 0)return typeof S=="number"||typeof S=="boolean"?E[R]=S:E[R]=S.clone(),!0;{let A=E[R];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return E[R]=S,!0}else if(A.equals(S)===!1)return A.copy(S),!0}return!1}function m(_){let x=_.uniforms,v=0,E=16;for(let R=0,A=x.length;R<A;R++){let M=Array.isArray(x[R])?x[R]:[x[R]];for(let b=0,L=M.length;b<L;b++){let D=M[b],V=Array.isArray(D.value)?D.value:[D.value];for(let $=0,K=V.length;$<K;$++){let J=V[$],it=y(J),H=v%E,rt=H%it.boundary,j=H+rt;v+=rt,j!==0&&E-j<it.storage&&(v+=E-j),D.__data=new Float32Array(it.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=v,v+=it.storage}}}let S=v%E;return S>0&&(v+=E-S),_.__size=v,_.__cache={},this}function y(_){let x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=48,x.storage=48):_.isMatrix4?(x.boundary=64,x.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),x}function g(_){let x=_.target;x.removeEventListener("dispose",g);let v=o.indexOf(x.__bindingPointIndex);o.splice(v,1),r.deleteBuffer(n[x.id]),delete n[x.id],delete s[x.id]}function p(){for(let _ in n)r.deleteBuffer(n[_]);o=[],n={},s={}}return{bind:c,update:l,dispose:p}}var Sa=class{constructor(t={}){let{canvas:e=jh(),context:i=null,depth:n=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),y=new Int32Array(4),g=null,p=null,_=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=rn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,E=!1;this._outputColorSpace=li;let S=0,R=0,A=null,M=-1,b=null,L=new ae,D=new ae,V=null,$=new ee(0),K=0,J=e.width,it=e.height,H=1,rt=null,j=null,ut=new ae(0,0,J,it),wt=new ae(0,0,J,it),Jt=!1,z=new rr,W=!1,U=!1,k=new me,Z=new B,Q=new ae,X={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function At(){return A===null?H:1}let P=i;function kt(T,O){return e.getContext(T,O)}try{let T={alpha:!0,depth:n,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",gt,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",ht,!1),P===null){let O="webgl2";if(P=kt(O,T),P===null)throw kt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let zt,Bt,It,ge,Et,qt,Me,de,I,w,q,st,lt,nt,Nt,mt,Dt,Ut,dt,Mt,Vt,Ft,vt,$t;function F(){zt=new Vm(P),zt.init(),Ft=new _g(P,zt),Bt=new Nm(P,zt,t,Ft),It=new xg(P,zt),Bt.reversedDepthBuffer&&f&&It.buffers.depth.setReversed(!0),ge=new qm(P),Et=new rg,qt=new vg(P,zt,It,Et,Bt,Ft,ge),Me=new zm(v),de=new Hm(v),I=new jf(P),vt=new Um(P,I),w=new Wm(P,I,ge,vt),q=new $m(P,w,I,ge),dt=new Ym(P,Bt,qt),mt=new km(Et),st=new sg(v,Me,de,zt,Bt,vt,mt),lt=new Sg(v,Et),nt=new ag,Nt=new dg(zt),Ut=new Dm(v,Me,de,It,q,d,c),Dt=new gg(v,q,Bt),$t=new Eg(P,ge,Bt,It),Mt=new Fm(P,zt,ge),Vt=new Xm(P,zt,ge),ge.programs=st.programs,v.capabilities=Bt,v.extensions=zt,v.properties=Et,v.renderLists=nt,v.shadowMap=Dt,v.state=It,v.info=ge}F();let pt=new lc(v,P);this.xr=pt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let T=zt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=zt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(T){T!==void 0&&(H=T,this.setSize(J,it,!1))},this.getSize=function(T){return T.set(J,it)},this.setSize=function(T,O,tt=!0){if(pt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}J=T,it=O,e.width=Math.floor(T*H),e.height=Math.floor(O*H),tt===!0&&(e.style.width=T+"px",e.style.height=O+"px"),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(J*H,it*H).floor()},this.setDrawingBufferSize=function(T,O,tt){J=T,it=O,H=tt,e.width=Math.floor(T*tt),e.height=Math.floor(O*tt),this.setViewport(0,0,T,O)},this.getCurrentViewport=function(T){return T.copy(L)},this.getViewport=function(T){return T.copy(ut)},this.setViewport=function(T,O,tt,et){T.isVector4?ut.set(T.x,T.y,T.z,T.w):ut.set(T,O,tt,et),It.viewport(L.copy(ut).multiplyScalar(H).round())},this.getScissor=function(T){return T.copy(wt)},this.setScissor=function(T,O,tt,et){T.isVector4?wt.set(T.x,T.y,T.z,T.w):wt.set(T,O,tt,et),It.scissor(D.copy(wt).multiplyScalar(H).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(T){It.setScissorTest(Jt=T)},this.setOpaqueSort=function(T){rt=T},this.setTransparentSort=function(T){j=T},this.getClearColor=function(T){return T.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor(...arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,tt=!0){let et=0;if(T){let G=!1;if(A!==null){let ft=A.texture.format;G=ft===Xo||ft===Wo||ft===Vo}if(G){let ft=A.texture.type,_t=ft===Di||ft===Ui||ft===Cs||ft===Is||ft===Go||ft===Ho,Pt=Ut.getClearColor(),Tt=Ut.getClearAlpha(),Ht=Pt.r,Wt=Pt.g,Ot=Pt.b;_t?(m[0]=Ht,m[1]=Wt,m[2]=Ot,m[3]=Tt,P.clearBufferuiv(P.COLOR,0,m)):(y[0]=Ht,y[1]=Wt,y[2]=Ot,y[3]=Tt,P.clearBufferiv(P.COLOR,0,y))}else et|=P.COLOR_BUFFER_BIT}O&&(et|=P.DEPTH_BUFFER_BIT),tt&&(et|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),Ut.dispose(),nt.dispose(),Nt.dispose(),Et.dispose(),Me.dispose(),de.dispose(),q.dispose(),vt.dispose(),$t.dispose(),st.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",Ri),pt.removeEventListener("sessionend",Fc),Dn.stop()};function gt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Rt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let T=ge.autoReset,O=Dt.enabled,tt=Dt.autoUpdate,et=Dt.needsUpdate,G=Dt.type;F(),ge.autoReset=T,Dt.enabled=O,Dt.autoUpdate=tt,Dt.needsUpdate=et,Dt.type=G}function ht(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ot(T){let O=T.target;O.removeEventListener("dispose",ot),Lt(O)}function Lt(T){Xt(T),Et.remove(T)}function Xt(T){let O=Et.get(T).programs;O!==void 0&&(O.forEach(function(tt){st.releaseProgram(tt)}),T.isShaderMaterial&&st.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,tt,et,G,ft){O===null&&(O=X);let _t=G.isMesh&&G.matrixWorld.determinant()<0,Pt=df(T,O,tt,et,G);It.setMaterial(et,_t);let Tt=tt.index,Ht=1;if(et.wireframe===!0){if(Tt=w.getWireframeAttribute(tt),Tt===void 0)return;Ht=2}let Wt=tt.drawRange,Ot=tt.attributes.position,Qt=Wt.start*Ht,fe=(Wt.start+Wt.count)*Ht;ft!==null&&(Qt=Math.max(Qt,ft.start*Ht),fe=Math.min(fe,(ft.start+ft.count)*Ht)),Tt!==null?(Qt=Math.max(Qt,0),fe=Math.min(fe,Tt.count)):Ot!=null&&(Qt=Math.max(Qt,0),fe=Math.min(fe,Ot.count));let Ee=fe-Qt;if(Ee<0||Ee===1/0)return;vt.setup(G,et,Pt,tt,Tt);let ve,pe=Mt;if(Tt!==null&&(ve=I.get(Tt),pe=Vt,pe.setIndex(ve)),G.isMesh)et.wireframe===!0?(It.setLineWidth(et.wireframeLinewidth*At()),pe.setMode(P.LINES)):pe.setMode(P.TRIANGLES);else if(G.isLine){let Gt=et.linewidth;Gt===void 0&&(Gt=1),It.setLineWidth(Gt*At()),G.isLineSegments?pe.setMode(P.LINES):G.isLineLoop?pe.setMode(P.LINE_LOOP):pe.setMode(P.LINE_STRIP)}else G.isPoints?pe.setMode(P.POINTS):G.isSprite&&pe.setMode(P.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)ws("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),pe.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(zt.get("WEBGL_multi_draw"))pe.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Gt=G._multiDrawStarts,be=G._multiDrawCounts,se=G._multiDrawCount,si=Tt?I.get(Tt).bytesPerElement:1,as=Et.get(et).currentProgram.getUniforms();for(let ri=0;ri<se;ri++)as.setValue(P,"_gl_DrawID",ri),pe.render(Gt[ri]/si,be[ri])}else if(G.isInstancedMesh)pe.renderInstances(Qt,Ee,G.count);else if(tt.isInstancedBufferGeometry){let Gt=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,be=Math.min(tt.instanceCount,Gt);pe.renderInstances(Qt,Ee,be)}else pe.render(Qt,Ee)};function ye(T,O,tt){T.transparent===!0&&T.side===Xe&&T.forceSinglePass===!1?(T.side=Ze,T.needsUpdate=!0,Ir(T,O,tt),T.side=Ji,T.needsUpdate=!0,Ir(T,O,tt),T.side=Xe):Ir(T,O,tt)}this.compile=function(T,O,tt=null){tt===null&&(tt=T),p=Nt.get(tt),p.init(O),x.push(p),tt.traverseVisible(function(G){G.isLight&&G.layers.test(O.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),T!==tt&&T.traverseVisible(function(G){G.isLight&&G.layers.test(O.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights();let et=new Set;return T.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ft=G.material;if(ft)if(Array.isArray(ft))for(let _t=0;_t<ft.length;_t++){let Pt=ft[_t];ye(Pt,tt,G),et.add(Pt)}else ye(ft,tt,G),et.add(ft)}),p=x.pop(),et},this.compileAsync=function(T,O,tt=null){let et=this.compile(T,O,tt);return new Promise(G=>{function ft(){if(et.forEach(function(_t){Et.get(_t).currentProgram.isReady()&&et.delete(_t)}),et.size===0){G(T);return}setTimeout(ft,10)}zt.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let ce=null;function Vi(T){ce&&ce(T)}function Ri(){Dn.stop()}function Fc(){Dn.start()}let Dn=new Tu;Dn.setAnimationLoop(Vi),typeof self<"u"&&Dn.setContext(self),this.setAnimationLoop=function(T){ce=T,pt.setAnimationLoop(T),T===null?Dn.stop():Dn.start()},pt.addEventListener("sessionstart",Ri),pt.addEventListener("sessionend",Fc),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(O),O=pt.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,O,A),p=Nt.get(T,x.length),p.init(O),x.push(p),k.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),z.setFromProjectionMatrix(k,bi,O.reversedDepth),U=this.localClippingEnabled,W=mt.init(this.clippingPlanes,U),g=nt.get(T,_.length),g.init(),_.push(g),pt.enabled===!0&&pt.isPresenting===!0){let ft=v.xr.getDepthSensingMesh();ft!==null&&Za(ft,O,-1/0,v.sortObjects)}Za(T,O,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(rt,j),ct=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,ct&&Ut.addToRenderList(g,T),this.info.render.frame++,W===!0&&mt.beginShadows();let tt=p.state.shadowsArray;Dt.render(tt,T,O),W===!0&&mt.endShadows(),this.info.autoReset===!0&&this.info.reset();let et=g.opaque,G=g.transmissive;if(p.setupLights(),O.isArrayCamera){let ft=O.cameras;if(G.length>0)for(let _t=0,Pt=ft.length;_t<Pt;_t++){let Tt=ft[_t];kc(et,G,T,Tt)}ct&&Ut.render(T);for(let _t=0,Pt=ft.length;_t<Pt;_t++){let Tt=ft[_t];Nc(g,T,Tt,Tt.viewport)}}else G.length>0&&kc(et,G,T,O),ct&&Ut.render(T),Nc(g,T,O);A!==null&&R===0&&(qt.updateMultisampleRenderTarget(A),qt.updateRenderTargetMipmap(A)),T.isScene===!0&&T.onAfterRender(v,T,O),vt.resetDefaultState(),M=-1,b=null,x.pop(),x.length>0?(p=x[x.length-1],W===!0&&mt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function Za(T,O,tt,et){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)tt=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||z.intersectsSprite(T)){et&&Q.setFromMatrixPosition(T.matrixWorld).applyMatrix4(k);let _t=q.update(T),Pt=T.material;Pt.visible&&g.push(T,_t,Pt,tt,Q.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||z.intersectsObject(T))){let _t=q.update(T),Pt=T.material;if(et&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Q.copy(T.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Q.copy(_t.boundingSphere.center)),Q.applyMatrix4(T.matrixWorld).applyMatrix4(k)),Array.isArray(Pt)){let Tt=_t.groups;for(let Ht=0,Wt=Tt.length;Ht<Wt;Ht++){let Ot=Tt[Ht],Qt=Pt[Ot.materialIndex];Qt&&Qt.visible&&g.push(T,_t,Qt,tt,Q.z,Ot)}}else Pt.visible&&g.push(T,_t,Pt,tt,Q.z,null)}}let ft=T.children;for(let _t=0,Pt=ft.length;_t<Pt;_t++)Za(ft[_t],O,tt,et)}function Nc(T,O,tt,et){let G=T.opaque,ft=T.transmissive,_t=T.transparent;p.setupLightsView(tt),W===!0&&mt.setGlobalState(v.clippingPlanes,tt),et&&It.viewport(L.copy(et)),G.length>0&&Cr(G,O,tt),ft.length>0&&Cr(ft,O,tt),_t.length>0&&Cr(_t,O,tt),It.buffers.depth.setTest(!0),It.buffers.depth.setMask(!0),It.buffers.color.setMask(!0),It.setPolygonOffset(!1)}function kc(T,O,tt,et){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[et.id]===void 0&&(p.state.transmissionRenderTarget[et.id]=new ke(1,1,{generateMipmaps:!0,type:zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float")?Ni:Di,minFilter:Li,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));let ft=p.state.transmissionRenderTarget[et.id],_t=et.viewport||L;ft.setSize(_t.z*v.transmissionResolutionScale,_t.w*v.transmissionResolutionScale);let Pt=v.getRenderTarget(),Tt=v.getActiveCubeFace(),Ht=v.getActiveMipmapLevel();v.setRenderTarget(ft),v.getClearColor($),K=v.getClearAlpha(),K<1&&v.setClearColor(16777215,.5),v.clear(),ct&&Ut.render(tt);let Wt=v.toneMapping;v.toneMapping=rn;let Ot=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),p.setupLightsView(et),W===!0&&mt.setGlobalState(v.clippingPlanes,et),Cr(T,tt,et),qt.updateMultisampleRenderTarget(ft),qt.updateRenderTargetMipmap(ft),zt.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let fe=0,Ee=O.length;fe<Ee;fe++){let ve=O[fe],pe=ve.object,Gt=ve.geometry,be=ve.material,se=ve.group;if(be.side===Xe&&pe.layers.test(et.layers)){let si=be.side;be.side=Ze,be.needsUpdate=!0,zc(pe,tt,et,Gt,be,se),be.side=si,be.needsUpdate=!0,Qt=!0}}Qt===!0&&(qt.updateMultisampleRenderTarget(ft),qt.updateRenderTargetMipmap(ft))}v.setRenderTarget(Pt,Tt,Ht),v.setClearColor($,K),Ot!==void 0&&(et.viewport=Ot),v.toneMapping=Wt}function Cr(T,O,tt){let et=O.isScene===!0?O.overrideMaterial:null;for(let G=0,ft=T.length;G<ft;G++){let _t=T[G],Pt=_t.object,Tt=_t.geometry,Ht=_t.group,Wt=_t.material;Wt.allowOverride===!0&&et!==null&&(Wt=et),Pt.layers.test(tt.layers)&&zc(Pt,O,tt,Tt,Wt,Ht)}}function zc(T,O,tt,et,G,ft){T.onBeforeRender(v,O,tt,et,G,ft),T.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),G.onBeforeRender(v,O,tt,et,T,ft),G.transparent===!0&&G.side===Xe&&G.forceSinglePass===!1?(G.side=Ze,G.needsUpdate=!0,v.renderBufferDirect(tt,O,et,G,T,ft),G.side=Ji,G.needsUpdate=!0,v.renderBufferDirect(tt,O,et,G,T,ft),G.side=Xe):v.renderBufferDirect(tt,O,et,G,T,ft),T.onAfterRender(v,O,tt,et,G,ft)}function Ir(T,O,tt){O.isScene!==!0&&(O=X);let et=Et.get(T),G=p.state.lights,ft=p.state.shadowsArray,_t=G.state.version,Pt=st.getParameters(T,G.state,ft,O,tt),Tt=st.getProgramCacheKey(Pt),Ht=et.programs;et.environment=T.isMeshStandardMaterial?O.environment:null,et.fog=O.fog,et.envMap=(T.isMeshStandardMaterial?de:Me).get(T.envMap||et.environment),et.envMapRotation=et.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Ht===void 0&&(T.addEventListener("dispose",ot),Ht=new Map,et.programs=Ht);let Wt=Ht.get(Tt);if(Wt!==void 0){if(et.currentProgram===Wt&&et.lightsStateVersion===_t)return Bc(T,Pt),Wt}else Pt.uniforms=st.getUniforms(T),T.onBeforeCompile(Pt,v),Wt=st.acquireProgram(Pt,Tt),Ht.set(Tt,Wt),et.uniforms=Pt.uniforms;let Ot=et.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ot.clippingPlanes=mt.uniform),Bc(T,Pt),et.needsLights=mf(T),et.lightsStateVersion=_t,et.needsLights&&(Ot.ambientLightColor.value=G.state.ambient,Ot.lightProbe.value=G.state.probe,Ot.directionalLights.value=G.state.directional,Ot.directionalLightShadows.value=G.state.directionalShadow,Ot.spotLights.value=G.state.spot,Ot.spotLightShadows.value=G.state.spotShadow,Ot.rectAreaLights.value=G.state.rectArea,Ot.ltc_1.value=G.state.rectAreaLTC1,Ot.ltc_2.value=G.state.rectAreaLTC2,Ot.pointLights.value=G.state.point,Ot.pointLightShadows.value=G.state.pointShadow,Ot.hemisphereLights.value=G.state.hemi,Ot.directionalShadowMap.value=G.state.directionalShadowMap,Ot.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ot.spotShadowMap.value=G.state.spotShadowMap,Ot.spotLightMatrix.value=G.state.spotLightMatrix,Ot.spotLightMap.value=G.state.spotLightMap,Ot.pointShadowMap.value=G.state.pointShadowMap,Ot.pointShadowMatrix.value=G.state.pointShadowMatrix),et.currentProgram=Wt,et.uniformsList=null,Wt}function Oc(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=Us.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function Bc(T,O){let tt=Et.get(T);tt.outputColorSpace=O.outputColorSpace,tt.batching=O.batching,tt.batchingColor=O.batchingColor,tt.instancing=O.instancing,tt.instancingColor=O.instancingColor,tt.instancingMorph=O.instancingMorph,tt.skinning=O.skinning,tt.morphTargets=O.morphTargets,tt.morphNormals=O.morphNormals,tt.morphColors=O.morphColors,tt.morphTargetsCount=O.morphTargetsCount,tt.numClippingPlanes=O.numClippingPlanes,tt.numIntersection=O.numClipIntersection,tt.vertexAlphas=O.vertexAlphas,tt.vertexTangents=O.vertexTangents,tt.toneMapping=O.toneMapping}function df(T,O,tt,et,G){O.isScene!==!0&&(O=X),qt.resetTextureUnits();let ft=O.fog,_t=et.isMeshStandardMaterial?O.environment:null,Pt=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ji,Tt=(et.isMeshStandardMaterial?de:Me).get(et.envMap||_t),Ht=et.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,Wt=!!tt.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),Ot=!!tt.morphAttributes.position,Qt=!!tt.morphAttributes.normal,fe=!!tt.morphAttributes.color,Ee=rn;et.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ee=v.toneMapping);let ve=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,pe=ve!==void 0?ve.length:0,Gt=Et.get(et),be=p.state.lights;if(W===!0&&(U===!0||T!==b)){let $e=T===b&&et.id===M;mt.setState(et,T,$e)}let se=!1;et.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==be.state.version||Gt.outputColorSpace!==Pt||G.isBatchedMesh&&Gt.batching===!1||!G.isBatchedMesh&&Gt.batching===!0||G.isBatchedMesh&&Gt.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Gt.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Gt.instancing===!1||!G.isInstancedMesh&&Gt.instancing===!0||G.isSkinnedMesh&&Gt.skinning===!1||!G.isSkinnedMesh&&Gt.skinning===!0||G.isInstancedMesh&&Gt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Gt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Gt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Gt.instancingMorph===!1&&G.morphTexture!==null||Gt.envMap!==Tt||et.fog===!0&&Gt.fog!==ft||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==mt.numPlanes||Gt.numIntersection!==mt.numIntersection)||Gt.vertexAlphas!==Ht||Gt.vertexTangents!==Wt||Gt.morphTargets!==Ot||Gt.morphNormals!==Qt||Gt.morphColors!==fe||Gt.toneMapping!==Ee||Gt.morphTargetsCount!==pe)&&(se=!0):(se=!0,Gt.__version=et.version);let si=Gt.currentProgram;se===!0&&(si=Ir(et,O,G));let as=!1,ri=!1,Vs=!1,we=si.getUniforms(),di=Gt.uniforms;if(It.useProgram(si.program)&&(as=!0,ri=!0,Vs=!0),et.id!==M&&(M=et.id,ri=!0),as||b!==T){It.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),we.setValue(P,"projectionMatrix",T.projectionMatrix),we.setValue(P,"viewMatrix",T.matrixWorldInverse);let Ke=we.map.cameraPosition;Ke!==void 0&&Ke.setValue(P,Z.setFromMatrixPosition(T.matrixWorld)),Bt.logarithmicDepthBuffer&&we.setValue(P,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&we.setValue(P,"isOrthographic",T.isOrthographicCamera===!0),b!==T&&(b=T,ri=!0,Vs=!0)}if(G.isSkinnedMesh){we.setOptional(P,G,"bindMatrix"),we.setOptional(P,G,"bindMatrixInverse");let $e=G.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),we.setValue(P,"boneTexture",$e.boneTexture,qt))}G.isBatchedMesh&&(we.setOptional(P,G,"batchingTexture"),we.setValue(P,"batchingTexture",G._matricesTexture,qt),we.setOptional(P,G,"batchingIdTexture"),we.setValue(P,"batchingIdTexture",G._indirectTexture,qt),we.setOptional(P,G,"batchingColorTexture"),G._colorsTexture!==null&&we.setValue(P,"batchingColorTexture",G._colorsTexture,qt));let pi=tt.morphAttributes;if((pi.position!==void 0||pi.normal!==void 0||pi.color!==void 0)&&dt.update(G,tt,si),(ri||Gt.receiveShadow!==G.receiveShadow)&&(Gt.receiveShadow=G.receiveShadow,we.setValue(P,"receiveShadow",G.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(di.envMap.value=Tt,di.flipEnvMap.value=Tt.isCubeTexture&&Tt.isRenderTargetTexture===!1?-1:1),et.isMeshStandardMaterial&&et.envMap===null&&O.environment!==null&&(di.envMapIntensity.value=O.environmentIntensity),ri&&(we.setValue(P,"toneMappingExposure",v.toneMappingExposure),Gt.needsLights&&pf(di,Vs),ft&&et.fog===!0&&lt.refreshFogUniforms(di,ft),lt.refreshMaterialUniforms(di,et,H,it,p.state.transmissionRenderTarget[T.id]),Us.upload(P,Oc(Gt),di,qt)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(Us.upload(P,Oc(Gt),di,qt),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&we.setValue(P,"center",G.center),we.setValue(P,"modelViewMatrix",G.modelViewMatrix),we.setValue(P,"normalMatrix",G.normalMatrix),we.setValue(P,"modelMatrix",G.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){let $e=et.uniformsGroups;for(let Ke=0,Ka=$e.length;Ke<Ka;Ke++){let Un=$e[Ke];$t.update(Un,si),$t.bind(Un,si)}}return si}function pf(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function mf(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(T,O,tt){let et=Et.get(T);et.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),Et.get(T.texture).__webglTexture=O,Et.get(T.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:tt,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){let tt=Et.get(T);tt.__webglFramebuffer=O,tt.__useDefaultFramebuffer=O===void 0};let gf=P.createFramebuffer();this.setRenderTarget=function(T,O=0,tt=0){A=T,S=O,R=tt;let et=!0,G=null,ft=!1,_t=!1;if(T){let Tt=Et.get(T);if(Tt.__useDefaultFramebuffer!==void 0)It.bindFramebuffer(P.FRAMEBUFFER,null),et=!1;else if(Tt.__webglFramebuffer===void 0)qt.setupRenderTarget(T);else if(Tt.__hasExternalTextures)qt.rebindTextures(T,Et.get(T.texture).__webglTexture,Et.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ot=T.depthTexture;if(Tt.__boundDepthTexture!==Ot){if(Ot!==null&&Et.has(Ot)&&(T.width!==Ot.image.width||T.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(T)}}let Ht=T.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(_t=!0);let Wt=Et.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Wt[O])?G=Wt[O][tt]:G=Wt[O],ft=!0):T.samples>0&&qt.useMultisampledRTT(T)===!1?G=Et.get(T).__webglMultisampledFramebuffer:Array.isArray(Wt)?G=Wt[tt]:G=Wt,L.copy(T.viewport),D.copy(T.scissor),V=T.scissorTest}else L.copy(ut).multiplyScalar(H).floor(),D.copy(wt).multiplyScalar(H).floor(),V=Jt;if(tt!==0&&(G=gf),It.bindFramebuffer(P.FRAMEBUFFER,G)&&et&&It.drawBuffers(T,G),It.viewport(L),It.scissor(D),It.setScissorTest(V),ft){let Tt=Et.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+O,Tt.__webglTexture,tt)}else if(_t){let Tt=O;for(let Ht=0;Ht<T.textures.length;Ht++){let Wt=Et.get(T.textures[Ht]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Ht,Wt.__webglTexture,tt,Tt)}}else if(T!==null&&tt!==0){let Tt=Et.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Tt.__webglTexture,tt)}M=-1},this.readRenderTargetPixels=function(T,O,tt,et,G,ft,_t,Pt=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=Et.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&_t!==void 0&&(Tt=Tt[_t]),Tt){It.bindFramebuffer(P.FRAMEBUFFER,Tt);try{let Ht=T.textures[Pt],Wt=Ht.format,Ot=Ht.type;if(!Bt.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Bt.textureTypeReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-et&&tt>=0&&tt<=T.height-G&&(T.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Pt),P.readPixels(O,tt,et,G,Ft.convert(Wt),Ft.convert(Ot),ft))}finally{let Ht=A!==null?Et.get(A).__webglFramebuffer:null;It.bindFramebuffer(P.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(T,O,tt,et,G,ft,_t,Pt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=Et.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&_t!==void 0&&(Tt=Tt[_t]),Tt)if(O>=0&&O<=T.width-et&&tt>=0&&tt<=T.height-G){It.bindFramebuffer(P.FRAMEBUFFER,Tt);let Ht=T.textures[Pt],Wt=Ht.format,Ot=Ht.type;if(!Bt.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Bt.textureTypeReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Qt),P.bufferData(P.PIXEL_PACK_BUFFER,ft.byteLength,P.STREAM_READ),T.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Pt),P.readPixels(O,tt,et,G,Ft.convert(Wt),Ft.convert(Ot),0);let fe=A!==null?Et.get(A).__webglFramebuffer:null;It.bindFramebuffer(P.FRAMEBUFFER,fe);let Ee=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Qh(P,Ee,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Qt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ft),P.deleteBuffer(Qt),P.deleteSync(Ee),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,tt=0){let et=Math.pow(2,-tt),G=Math.floor(T.image.width*et),ft=Math.floor(T.image.height*et),_t=O!==null?O.x:0,Pt=O!==null?O.y:0;qt.setTexture2D(T,0),P.copyTexSubImage2D(P.TEXTURE_2D,tt,0,0,_t,Pt,G,ft),It.unbindTexture()};let yf=P.createFramebuffer(),xf=P.createFramebuffer();this.copyTextureToTexture=function(T,O,tt=null,et=null,G=0,ft=null){ft===null&&(G!==0?(ws("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ft=G,G=0):ft=0);let _t,Pt,Tt,Ht,Wt,Ot,Qt,fe,Ee,ve=T.isCompressedTexture?T.mipmaps[ft]:T.image;if(tt!==null)_t=tt.max.x-tt.min.x,Pt=tt.max.y-tt.min.y,Tt=tt.isBox3?tt.max.z-tt.min.z:1,Ht=tt.min.x,Wt=tt.min.y,Ot=tt.isBox3?tt.min.z:0;else{let pi=Math.pow(2,-G);_t=Math.floor(ve.width*pi),Pt=Math.floor(ve.height*pi),T.isDataArrayTexture?Tt=ve.depth:T.isData3DTexture?Tt=Math.floor(ve.depth*pi):Tt=1,Ht=0,Wt=0,Ot=0}et!==null?(Qt=et.x,fe=et.y,Ee=et.z):(Qt=0,fe=0,Ee=0);let pe=Ft.convert(O.format),Gt=Ft.convert(O.type),be;O.isData3DTexture?(qt.setTexture3D(O,0),be=P.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(qt.setTexture2DArray(O,0),be=P.TEXTURE_2D_ARRAY):(qt.setTexture2D(O,0),be=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,O.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,O.unpackAlignment);let se=P.getParameter(P.UNPACK_ROW_LENGTH),si=P.getParameter(P.UNPACK_IMAGE_HEIGHT),as=P.getParameter(P.UNPACK_SKIP_PIXELS),ri=P.getParameter(P.UNPACK_SKIP_ROWS),Vs=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,ve.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ve.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ht),P.pixelStorei(P.UNPACK_SKIP_ROWS,Wt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ot);let we=T.isDataArrayTexture||T.isData3DTexture,di=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){let pi=Et.get(T),$e=Et.get(O),Ke=Et.get(pi.__renderTarget),Ka=Et.get($e.__renderTarget);It.bindFramebuffer(P.READ_FRAMEBUFFER,Ke.__webglFramebuffer),It.bindFramebuffer(P.DRAW_FRAMEBUFFER,Ka.__webglFramebuffer);for(let Un=0;Un<Tt;Un++)we&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Et.get(T).__webglTexture,G,Ot+Un),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Et.get(O).__webglTexture,ft,Ee+Un)),P.blitFramebuffer(Ht,Wt,_t,Pt,Qt,fe,_t,Pt,P.DEPTH_BUFFER_BIT,P.NEAREST);It.bindFramebuffer(P.READ_FRAMEBUFFER,null),It.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(G!==0||T.isRenderTargetTexture||Et.has(T)){let pi=Et.get(T),$e=Et.get(O);It.bindFramebuffer(P.READ_FRAMEBUFFER,yf),It.bindFramebuffer(P.DRAW_FRAMEBUFFER,xf);for(let Ke=0;Ke<Tt;Ke++)we?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,pi.__webglTexture,G,Ot+Ke):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,pi.__webglTexture,G),di?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,$e.__webglTexture,ft,Ee+Ke):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,$e.__webglTexture,ft),G!==0?P.blitFramebuffer(Ht,Wt,_t,Pt,Qt,fe,_t,Pt,P.COLOR_BUFFER_BIT,P.NEAREST):di?P.copyTexSubImage3D(be,ft,Qt,fe,Ee+Ke,Ht,Wt,_t,Pt):P.copyTexSubImage2D(be,ft,Qt,fe,Ht,Wt,_t,Pt);It.bindFramebuffer(P.READ_FRAMEBUFFER,null),It.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else di?T.isDataTexture||T.isData3DTexture?P.texSubImage3D(be,ft,Qt,fe,Ee,_t,Pt,Tt,pe,Gt,ve.data):O.isCompressedArrayTexture?P.compressedTexSubImage3D(be,ft,Qt,fe,Ee,_t,Pt,Tt,pe,ve.data):P.texSubImage3D(be,ft,Qt,fe,Ee,_t,Pt,Tt,pe,Gt,ve):T.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,ft,Qt,fe,_t,Pt,pe,Gt,ve.data):T.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,ft,Qt,fe,ve.width,ve.height,pe,ve.data):P.texSubImage2D(P.TEXTURE_2D,ft,Qt,fe,_t,Pt,pe,Gt,ve);P.pixelStorei(P.UNPACK_ROW_LENGTH,se),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,si),P.pixelStorei(P.UNPACK_SKIP_PIXELS,as),P.pixelStorei(P.UNPACK_SKIP_ROWS,ri),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Vs),ft===0&&O.generateMipmaps&&P.generateMipmap(be),It.unbindTexture()},this.initRenderTarget=function(T){Et.get(T).__webglFramebuffer===void 0&&qt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?qt.setTextureCube(T,0):T.isData3DTexture?qt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?qt.setTexture2DArray(T,0):qt.setTexture2D(T,0),It.unbindTexture()},this.resetState=function(){S=0,R=0,A=null,It.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}};var hc=["wall","wallb","wallt","walld","wallx","wallr","wallrb","wallrt","carpet","carpetw","ceil","ceild","lamp","lampoff","conc","concx","concw","brick","brickr","cfloor","metal","plate","corr","cast","matte","glow","plank","desk","door","card","cardt","cards","locker","lockers","cloth","fur","gen","hazard","grate","vent","screen","screenoff","keys","glass","portal","reinf","tile","tileb","tiled","tilef","mosaic","white","green","greent","greenb","lino","files","paper","soil","coal","orecoal","oremetal","goo","brass","hatch","sign0","sign1","sign2","sign3","sign4","sign5","sign6","sign7","plan","liftd","liftb","liftbon","vend"];var uc=Object.fromEntries(hc.map((r,t)=>[r,t])),Pu=hc.length,C={},Ct=[],he={},vr="#ffffff",N=(r,t,e,i,n,s,o,a=vr,c=0)=>({b:[r,t,e,i,n,s],tex:o,tint:a,glow:c}),Ag=(r="#7a3a30")=>[N(3,7,3,13,9,13,"cloth",r),N(3,9,12,13,19,14,"cloth",r),N(3,0,3,4.5,7,4.5,"desk"),N(11.5,0,3,13,7,4.5,"desk"),N(3,0,11.5,4.5,12,13,"desk"),N(11.5,0,11.5,13,12,13,"desk")],xt=(r,t,e={})=>{let i=Ct.length;C[r]=i;let n={id:i,key:r,name:t,tex:r,hard:1,tough:6,solid:!0,opaque:!e.model&&!e.clear,drop:{[r]:1},light:null,glow:0,model:null,col:null,tall:1,conducts:!1,use:null,step:"soft",...e};return Ct.push(n),e.hidden||(he[r]={key:r,name:n.name,block:i,stack:99,note:e.note||""}),i},xe=(r,t,e,i={})=>{he[r]={key:r,name:t,model:e,stack:99,note:"",...i}},Lu=(r,t)=>{let e=0;for(let[i,n]of t)if(e+=n,r<e)return i;return t[0][0]};xt("air","\u041F\u0443\u0441\u0442\u043E",{solid:!1,opaque:!1,hidden:!0,drop:{}});xt("base","\u041E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u0435",{tex:"cfloor",hard:1/0,tough:1/0,hidden:!0});xt("part","\u0427\u0430\u0441\u0442\u044C",{hidden:!0,opaque:!1,model:()=>[],drop:{}});xt("wall","\u0421\u0442\u0435\u043D\u0430 \u0441 \u043E\u0431\u043E\u044F\u043C\u0438",{note:"\u0413\u043B\u0430\u0432\u043D\u044B\u0439 \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B. \u0416\u0438\u043B\u0435\u0446 \u043B\u043E\u043C\u0430\u0435\u0442 \u0435\u0451 \u0434\u043E\u043B\u0433\u043E.",tough:18,hard:.7,face:(r,t)=>r>1?"wallx":t.meta?t.meta>100?"plan":"sign"+(t.meta-1):t.low?"wallb":t.high?"wallt":Lu(t.h,[["wall",.84],["walld",.07],["wallx",.04]])});xt("wallr","\u041A\u0440\u0430\u0441\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",{tough:18,hard:.7,face:(r,t)=>r>1?"wallx":t.low?"wallrb":t.high?"wallrt":"wallr"});xt("carpet","\u041A\u043E\u0432\u0440\u043E\u043B\u0438\u043D",{note:"\u0413\u043B\u0443\u0448\u0438\u0442 \u0448\u0430\u0433\u0438 \u0438 \u0448\u0443\u043C.",tough:5,hard:.5,face:(r,t)=>t.h<.16?"carpetw":"carpet"});xt("ceil","\u041F\u043B\u0438\u0442\u0430 \u043F\u043E\u0442\u043E\u043B\u043A\u0430",{tough:4,hard:.4,face:(r,t)=>t.h<.1?"ceild":"ceil"});xt("gridlamp","\u041A\u0430\u0437\u0451\u043D\u043D\u0430\u044F \u043B\u0430\u043C\u043F\u0430",{tough:4,hard:.5,glow:1,grid:15,face:r=>r===3?"lamp":"ceil",drop:{tube:1,wire:1},hidden:!0,conducts:!0,step:"hard"});xt("deadlamp","\u0411\u0438\u0442\u0430\u044F \u043B\u0430\u043C\u043F\u0430",{tough:4,hard:.5,face:r=>r===3?"lampoff":"ceil",drop:{wire:1},hidden:!0,step:"hard"});xt("conc","\u0411\u0435\u0442\u043E\u043D",{tough:40,hard:2.2,step:"hard",face:(r,t)=>Lu(t.h,[["conc",.7],["concx",.14],["concw",.16]])});xt("brick","\u041A\u0438\u0440\u043F\u0438\u0447",{tough:34,hard:1.8,step:"hard"});xt("brickr","\u041A\u0440\u0430\u0441\u043D\u044B\u0439 \u043A\u0438\u0440\u043F\u0438\u0447",{tough:34,hard:1.8,step:"hard"});xt("cfloor","\u041F\u043B\u0438\u0442\u0430 \u043F\u043E\u043B\u0430",{tough:40,hard:2,step:"hard"});xt("metal","\u041B\u0438\u0441\u0442 \u043C\u0435\u0442\u0430\u043B\u043B\u0430",{tough:60,hard:2.4,step:"metal"});xt("plate","\u0420\u0438\u0444\u043B\u0451\u043D\u044B\u0439 \u043D\u0430\u0441\u0442\u0438\u043B",{tough:60,hard:2.4,step:"metal"});xt("corr","\u041F\u0440\u043E\u0444\u043D\u0430\u0441\u0442\u0438\u043B",{tough:44,hard:2,step:"metal"});xt("plank","\u0414\u043E\u0449\u0430\u0442\u044B\u0439 \u0431\u043B\u043E\u043A",{tough:12,hard:.6,step:"wood",note:"\u0414\u0451\u0448\u0435\u0432\u043E \u0438 \u0431\u044B\u0441\u0442\u0440\u043E. \u0414\u0435\u0440\u0436\u0438\u0442 \u043D\u0435\u0434\u043E\u043B\u0433\u043E."});xt("reinf","\u0423\u0441\u0438\u043B\u0435\u043D\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",{tough:95,hard:2.6,step:"metal",note:"\u0416\u0438\u043B\u0435\u0446 \u0437\u0430\u0441\u0442\u0440\u044F\u043D\u0435\u0442 \u043D\u0430\u0434\u043E\u043B\u0433\u043E."});xt("glass","\u0421\u0442\u0435\u043A\u043B\u043E",{tough:6,hard:.4,clear:!0,step:"hard",note:"\u0412\u0438\u0434\u043D\u043E, \u043A\u0442\u043E \u043F\u0440\u0438\u0448\u0451\u043B."});xt("tile","\u0411\u0435\u043B\u0430\u044F \u043F\u043B\u0438\u0442\u043A\u0430",{tough:26,hard:1.4,step:"hard",face:(r,t)=>t.h<.14?"tiled":"tile"});xt("tileb","\u0411\u0438\u0440\u044E\u0437\u043E\u0432\u0430\u044F \u043F\u043B\u0438\u0442\u043A\u0430",{tough:26,hard:1.4,step:"hard"});xt("tilef","\u041F\u043B\u0438\u0442\u043A\u0430 \u043F\u043E\u043B\u0430",{tough:26,hard:1.4,step:"hard"});xt("mosaic","\u041C\u043E\u0437\u0430\u0438\u043A\u0430",{tough:26,hard:1.4,step:"hard"});xt("white","\u041F\u043E\u0431\u0435\u043B\u043A\u0430",{tough:20,hard:1,step:"hard"});xt("green","\u041F\u043E\u0434\u044A\u0435\u0437\u0434\u043D\u0430\u044F \u043A\u0440\u0430\u0441\u043A\u0430",{tough:20,hard:1,step:"hard",face:(r,t)=>r>1?"white":t.low?"greenb":t.above===t.id?"green":"greent"});xt("lino","\u041B\u0438\u043D\u043E\u043B\u0435\u0443\u043C",{tough:8,hard:.6,step:"soft"});xt("files","\u0421\u0442\u0435\u043B\u043B\u0430\u0436 \u0441 \u0434\u0435\u043B\u0430\u043C\u0438",{tough:14,hard:.8,step:"wood",face:r=>r>1?"desk":"files",drop:{plank:1,paper:2}});xt("orecoal","\u0423\u0433\u043E\u043B\u044C \u0432 \u0441\u0442\u0435\u043D\u0435",{tough:20,hard:1.6,drop:{coal:3},step:"hard"});xt("oremetal","\u0410\u0440\u043C\u0430\u0442\u0443\u0440\u0430 \u0432 \u0441\u0442\u0435\u043D\u0435",{tough:20,hard:1.8,drop:{scrap:3},step:"hard"});xt("goo","\u0427\u0435\u0440\u043D\u043E\u0442\u0430",{tough:1/0,hard:1/0,hidden:!0,solid:!1});xt("hazard","\u041F\u043E\u043B\u043E\u0441\u0430\u0442\u044B\u0439 \u0431\u043B\u043E\u043A",{tough:24,hard:1,step:"metal"});xt("soil","\u0421\u044B\u0440\u043E\u0439 \u0432\u043E\u0440\u0441",{tough:5,hard:.5});var Te=r=>t=>r;xt("box","\u041A\u0430\u0440\u0442\u043E\u043D\u043D\u0430\u044F \u043A\u043E\u0440\u043E\u0431\u043A\u0430",{model:Te([N(1,0,1,15,13,15,{side:"cards",top:"cardt",bottom:"card"})]),col:[1,0,1,15,13,15],hard:.25,tough:2,use:"loot",drop:{card:1},hidden:!0,step:"wood",verb:"\u043E\u0442\u043A\u0440\u044B\u0442\u044C \u043A\u043E\u0440\u043E\u0431\u043A\u0443"});xt("locker","\u0428\u043A\u0430\u0444\u0447\u0438\u043A",{model:Te([N(1,0,3,15,32,15,{front:"locker",side:"lockers",top:"lockers",bottom:"lockers"},vr,0)]),stretch:2,tall:2,col:[1,0,3,15,32,15],hard:1.2,tough:14,use:"loot",drop:{scrap:3},hidden:!0,step:"metal",verb:"\u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0448\u043A\u0430\u0444\u0447\u0438\u043A"});xt("table","\u0421\u0442\u043E\u043B",{model:Te([N(0,11,1,16,13,15,"desk"),N(1,0,2,5,11,14,"desk"),N(12,0,2,14,11,14,"desk")]),col:[0,0,1,16,13,15],hard:.6,tough:5,use:"loot",drop:{board:3},hidden:!0,step:"wood",verb:"\u043F\u043E\u0440\u044B\u0442\u044C\u0441\u044F \u0432 \u0441\u0442\u043E\u043B\u0435"});xt("chair","\u0421\u0442\u0443\u043B",{model:Te(Ag()),col:[3,0,3,13,9,14],hard:.3,tough:2,drop:{board:2},hidden:!0,step:"wood"});xt("shelf","\u041F\u043E\u043B\u043A\u0430",{model:Te([N(0,0,4,1.5,32,14,"metal"),N(14.5,0,4,16,32,14,"metal"),...[1,11,21,30].map(r=>N(1.5,r,4,14.5,r+1,14,"metal")),N(3,12,5,8,17,12,"cards"),N(9,22,5,13,27,12,"card"),N(4,2,5,12,7,12,"cardt")]),tall:2,col:[0,0,4,16,32,14],hard:.9,tough:8,use:"loot",drop:{scrap:4},hidden:!0,step:"metal",verb:"\u043E\u0431\u044B\u0441\u043A\u0430\u0442\u044C \u043F\u043E\u043B\u043A\u0443"});xt("cooler","\u041A\u0443\u043B\u0435\u0440",{model:Te([N(4,0,4,12,14,12,"cast","#d8dcd2"),N(5,14,5,11,23,11,"cast","#5aa7c8"),N(6,8,3,7.5,10,4,"cast","#2a5fb0"),N(8.5,8,3,10,10,4,"cast","#b02a2a")]),col:[4,0,4,12,22,12],tall:2,hard:.7,tough:5,use:"cooler",drop:{scrap:1,glass:1},hidden:!0,step:"metal",verb:"\u043D\u0430\u043B\u0438\u0442\u044C \u0432\u043E\u0434\u044B"});xt("vend","\u0410\u0432\u0442\u043E\u043C\u0430\u0442",{model:Te([N(0,0,2,16,32,15,{front:"vend",side:"cast",top:"cast",bottom:"cast"},"#b8332a",2)]),stretch:2,tall:2,col:[0,0,2,16,32,15],hard:1/0,tough:1/0,use:"vend",light:[6,3,2],hidden:!0,step:"metal",verb:"\u043A\u0443\u043F\u0438\u0442\u044C \u0437\u0430 \u0436\u0435\u0442\u043E\u043D\u044B"});xt("term","\u0422\u0435\u0440\u043C\u0438\u043D\u0430\u043B",{model:Te([N(1,0,6,15,10,14,"matte","#3a4046"),N(2,10,7,14,20,13,{front:"screen",side:"matte",top:"matte",bottom:"matte"},vr,2),N(2,10,3,14,11,7,"keys")]),col:[1,0,3,15,18,14],tall:2,hard:1/0,tough:1/0,light:[1,5,2],use:"term",hidden:!0,step:"metal",verb:"\u0447\u0438\u0442\u0430\u0442\u044C \u044D\u043A\u0440\u0430\u043D"});xt("liftdoor","\u0414\u0432\u0435\u0440\u044C \u043B\u0438\u0444\u0442\u0430",{tex:"liftd",hard:1/0,tough:1/0,hidden:!0,step:"metal"});xt("liftbtn","\u041A\u043D\u043E\u043F\u043A\u0430 \u043B\u0438\u0444\u0442\u0430",{hard:1/0,tough:1/0,hidden:!0,conducts:!0,use:"lift",step:"metal",face:(r,t)=>t.meta&4?"liftbon":"liftb",glow:2,verb:"\u0432\u044B\u0437\u0432\u0430\u0442\u044C \u043B\u0438\u0444\u0442"});xt("liftframe","\u0428\u0430\u0445\u0442\u0430 \u043B\u0438\u0444\u0442\u0430",{tex:"plate",hard:1/0,tough:1/0,hidden:!0,step:"metal",conducts:!0});xt("door","\u0414\u0432\u0435\u0440\u044C",{tall:2,tough:12,hard:.5,step:"wood",use:"door",verb:"\u0434\u0432\u0435\u0440\u044C",note:"\u041E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043D\u0430 E. \u0416\u0438\u043B\u0435\u0446 \u0435\u0451 \u0432\u044B\u0431\u0438\u0432\u0430\u0435\u0442.",model:r=>{let t=r&4?[0,0,0,2.5,32,16]:[0,0,0,16,32,2.5],e=r&4?[2.5,14,12.5,4,16,14.5]:[12.5,14,2.5,14.5,16,4];return[N(...t,"door"),N(...e,"brass")]},colf:r=>r&4?null:[0,0,0,16,32,2.5],stretch:2});xt("ladder","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430",{model:Te([N(2,0,0,3.5,16,1.5,"plank"),N(12.5,0,0,14,16,1.5,"plank"),...[2,6,10,14].map(r=>N(3.5,r,.3,12.5,r+1.2,1.2,"plank"))]),col:"none",tough:4,hard:.3,climb:!0,step:"wood",note:"\u0421\u0442\u0430\u0432\u044C \u043D\u0430 \u0441\u0442\u0435\u043D\u0443 \u0438 \u043B\u0435\u0437\u044C \u0432\u0432\u0435\u0440\u0445, \u0434\u0435\u0440\u0436\u0430 W."});xt("bench","\u0412\u0435\u0440\u0441\u0442\u0430\u043A",{model:Te([N(0,10,0,16,13,16,"plank"),N(1,0,1,4,10,4,"desk"),N(12,0,1,15,10,4,"desk"),N(1,0,12,4,10,15,"desk"),N(12,0,12,15,10,15,"desk"),N(2,13,9,8,14,14,"metal"),N(10,13,4,12,15,12,"cast","#a5241c")]),col:[0,0,0,16,13,16],tough:8,use:"craft",step:"wood",verb:"\u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0441\u043C\u0435\u0442\u0443",note:"\u0420\u044F\u0434\u043E\u043C \u0441 \u043D\u0438\u043C \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u044E\u0442\u0441\u044F \u0441\u043B\u043E\u0436\u043D\u044B\u0435 \u0440\u0435\u0446\u0435\u043F\u0442\u044B."});xt("chest","\u042F\u0449\u0438\u043A",{model:Te([N(1,0,2,15,9,14,"plank"),N(1,9.4,2,15,12,14,"plank"),N(7,7,1.2,9,11,2,"brass")]),col:[1,0,2,15,12,14],tough:8,use:"chest",tube:!0,step:"wood",verb:"\u043E\u0442\u043A\u0440\u044B\u0442\u044C \u044F\u0449\u0438\u043A",note:"\u0425\u0440\u0430\u043D\u0438\u0442 \u0432\u0435\u0449\u0438. \u0422\u0440\u0443\u0431\u044B \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0430\u044E\u0442\u0441\u044F \u043A \u043D\u0435\u043C\u0443."});xt("seat","\u041A\u0440\u0435\u0441\u043B\u043E",{model:Te([N(1,2,2,15,7,15,"cloth","#3f7f6d"),N(1,7,12,15,18,15.5,"cloth","#3f7f6d"),N(0,2,2,3,11,15,"cloth","#326857"),N(13,2,2,16,11,15,"cloth","#326857"),N(1,0,3,3,2,5,"desk"),N(13,0,3,15,2,5,"desk"),N(1,0,12,3,2,14,"desk"),N(13,0,12,15,2,14,"desk")]),col:[0,0,2,16,9,15.5],tough:8,use:"seat",step:"wood",verb:"\u043F\u0440\u0438\u0441\u0435\u0441\u0442\u044C",note:"\u0417\u0434\u0435\u0441\u044C \u0442\u044B \u043E\u0447\u043D\u0451\u0448\u044C\u0441\u044F, \u0435\u0441\u043B\u0438 \u043F\u043E\u0433\u0438\u0431\u043D\u0435\u0448\u044C. \u0421\u0438\u0434\u044F, \u0431\u044B\u0441\u0442\u0440\u0435\u0435 \u043B\u0435\u0447\u0438\u0448\u044C\u0441\u044F."});xt("lantern","\u041A\u0435\u0440\u043E\u0441\u0438\u043D\u043A\u0430",{model:Te([N(5,0,5,11,2,11,"cast","#7a2018"),N(6,2,6,10,8,10,"glow","#ffbf60",2),N(5,8,5,11,9.5,11,"cast","#7a2018"),N(7,9.5,7,9,11,9,"cast","#7a2018")]),col:"none",light:[13,8,3],tough:2,hard:.15,step:"metal",note:"\u0421\u0432\u0435\u0442\u0438\u0442 \u0441\u0430\u043C\u0430, \u0431\u0435\u0437 \u043F\u0440\u043E\u0432\u043E\u0434\u043E\u0432. \u0420\u044F\u0434\u043E\u043C \u0441 \u043D\u0435\u0439 \u0440\u0430\u0441\u0441\u0443\u0434\u043E\u043A \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442\u0441\u044F."});xt("cable","\u041A\u0430\u0431\u0435\u043B\u044C",{model:(r,t=0)=>{let e="#2a2c30",i=[N(6.5,0,6.5,9.5,1.6,9.5,"matte","#c0281c")];return t&1&&i.push(N(9.5,0,7.2,16,1.2,8.8,"matte",e)),t&2&&i.push(N(0,0,7.2,6.5,1.2,8.8,"matte",e)),t&4&&i.push(N(7.2,0,9.5,8.8,1.2,16,"matte",e)),t&8&&i.push(N(7.2,0,0,8.8,1.2,6.5,"matte",e)),t&16&&i.push(N(7.2,1.2,7.2,8.8,16,8.8,"matte",e)),i},col:"none",conducts:!0,tough:2,hard:.1,link:"conducts",drop:{cable:1},step:"metal",note:"\u0422\u044F\u043D\u0438 \u043E\u0442 \u0433\u0435\u043D\u0435\u0440\u0430\u0442\u043E\u0440\u0430. \u041C\u043E\u0436\u0435\u0442 \u0438\u0434\u0442\u0438 \u0432\u0432\u0435\u0440\u0445."});xt("gen","\u0413\u0435\u043D\u0435\u0440\u0430\u0442\u043E\u0440",{model:Te([N(0,0,1,16,13,15,"gen"),N(3,13,4,13,15,12,"vent"),N(12,13,11,14.5,20,13.5,"cast","#5a5f62")]),col:[0,0,1,16,15,15],conducts:!0,tube:!0,tough:24,hard:1,use:"gen",step:"metal",verb:"\u0437\u0430\u043F\u0440\u0430\u0432\u0438\u0442\u044C",note:"\u0414\u0430\u0451\u0442 10 \u0435\u0434\u0438\u043D\u0438\u0446 \u0442\u043E\u043A\u0430. \u0415\u0441\u0442 \u0434\u043E\u0441\u043A\u0438, \u0443\u0433\u043E\u043B\u044C \u0438 \u0431\u0443\u043C\u0430\u0433\u0443. \u0428\u0443\u043C\u0438\u0442."});xt("bulb","\u041B\u0430\u043C\u043F\u0430",{model:r=>[N(3,14,3,13,16,13,"cast","#cfc9b2"),N(4,12,4,12,14,12,"glow",r&4?"#fff0c0":"#6a675a",r&4?2:0)],col:"none",lightf:r=>r&4?[14,12,9]:null,conducts:!0,need:1,tough:3,hard:.2,step:"metal",note:"\u041A\u0440\u0435\u043F\u0438\u0442\u0441\u044F \u043F\u043E\u0434 \u043F\u043E\u0442\u043E\u043B\u043E\u043A. \u0411\u0435\u0440\u0451\u0442 1 \u0442\u043E\u043A."});xt("turret","\u0421\u0442\u0435\u043F\u043B\u0435\u0440-\u0442\u0443\u0440\u0435\u043B\u044C",{model:Te([N(3,0,3,13,2,13,"plate"),N(6,2,6,10,9,10,"cast","#5a5f62")]),col:[3,0,3,13,16,13],conducts:!0,tube:!0,need:2,tough:14,hard:.8,use:"turret",step:"metal",verb:"\u0437\u0430\u0440\u044F\u0434\u0438\u0442\u044C \u0441\u043A\u043E\u0431\u0430\u043C\u0438",note:"\u0421\u0430\u043C\u0430 \u0441\u0442\u0440\u0435\u043B\u044F\u0435\u0442 \u0441\u043A\u043E\u0431\u0430\u043C\u0438. \u0411\u0435\u0440\u0451\u0442 2 \u0442\u043E\u043A\u0430."});xt("shock","\u042D\u043B\u0435\u043A\u0442\u0440\u043E\u043A\u043E\u0432\u0440\u0438\u043A",{model:r=>[N(0,0,0,16,1,16,"matte","#22262a"),...[2,6,10,14].map(t=>N(t-.7,1,1,t+.7,1.6,15,r&4?"glow":"metal",r&4?"#70d8ff":vr,r&4?2:0))],col:"none",lightf:r=>r&4?[1,3,5]:null,conducts:!0,need:1,tough:10,hard:.3,step:"metal",note:"\u0411\u044C\u0451\u0442 \u0442\u043E\u043A\u043E\u043C \u0432\u0441\u0435\u0445, \u043A\u0440\u043E\u043C\u0435 \u0442\u0435\u0431\u044F. \u0411\u0435\u0440\u0451\u0442 1 \u0442\u043E\u043A."});xt("spikes","\u0414\u043E\u0441\u043A\u0430 \u0441 \u0433\u0432\u043E\u0437\u0434\u044F\u043C\u0438",{model:Te([N(1,0,1,15,1.5,15,"plank"),...[4,8,12].flatMap(r=>[4,8,12].map(t=>N(r-.4,1.5,t-.4,r+.4,5,t+.4,"cast","#b9bfc2")))]),col:"none",tough:4,hard:.3,step:"wood",note:"\u0420\u0430\u043D\u0438\u0442 \u0438 \u0437\u0430\u043C\u0435\u0434\u043B\u044F\u0435\u0442. \u0421\u043E \u0432\u0440\u0435\u043C\u0435\u043D\u0435\u043C \u043B\u043E\u043C\u0430\u0435\u0442\u0441\u044F."});xt("radio","\u0420\u0430\u0434\u0438\u043E-\u043F\u0440\u0438\u043C\u0430\u043D\u043A\u0430",{model:r=>[N(2,0,5,14,9,11,"desk"),N(3,1.5,4.6,8,7.5,5,"vent"),N(9,5,4.6,13,7.5,5,"glow",r&4?"#ffb030":"#55402a",r&4?2:0),N(12,9,9,12.6,18,9.6,"cast","#b9bfc2")],col:[2,0,5,14,9,11],tough:6,hard:.3,use:"radio",step:"wood",verb:"\u0432\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0440\u0430\u0434\u0438\u043E",note:"\u0412\u043A\u043B\u044E\u0447\u0438 \u0438 \u0443\u0445\u043E\u0434\u0438: \u0432\u0441\u0435 \u043F\u043E\u0439\u0434\u0443\u0442 \u043D\u0430 \u0437\u0432\u0443\u043A."});xt("drill","\u0411\u0443\u0440",{model:Te([N(1,0,1,15,8,15,"hazard"),N(3,8,3,13,14,13,"cast","#5a5f62"),N(6.5,14,6.5,9.5,16,9.5,"metal")]),col:[1,0,1,15,14,15],conducts:!0,tube:!0,need:3,tough:14,hard:.8,use:"chest",step:"metal",verb:"\u0437\u0430\u0431\u0440\u0430\u0442\u044C \u0434\u043E\u0431\u044B\u0447\u0443",note:"\u0421\u0430\u043C \u0434\u043E\u0431\u044B\u0432\u0430\u0435\u0442 \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B \u044D\u0442\u043E\u0433\u043E \u044D\u0442\u0430\u0436\u0430. \u0411\u0435\u0440\u0451\u0442 3 \u0442\u043E\u043A\u0430. \u0428\u0443\u043C\u0438\u0442."});xt("press","\u0421\u0442\u0430\u043D\u043E\u043A",{model:r=>[N(1,0,1,15,6,15,"cast","#3f6d78"),N(2,6,10,14,15,15,"cast","#3f6d78"),N(4,6,3,12,7,9,"metal"),N(5,9,4,11,13,10,"hazard"),N(3,11,9.6,5,13,10,"glow",r&4?"#4aff8a":"#40201c",r&4?2:0)],col:[1,0,1,15,15,15],conducts:!0,tube:!0,need:3,tough:14,hard:.8,use:"press",step:"metal",verb:"\u043D\u0430\u0441\u0442\u0440\u043E\u0438\u0442\u044C \u0441\u0442\u0430\u043D\u043E\u043A",note:"\u0411\u0435\u0440\u0451\u0442 \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B \u043F\u043E \u0442\u0440\u0443\u0431\u0430\u043C \u0438 \u0441\u0430\u043C \u0434\u0435\u043B\u0430\u0435\u0442 \u0432\u0435\u0449\u0438. \u0411\u0435\u0440\u0451\u0442 3 \u0442\u043E\u043A\u0430."});xt("tube","\u041F\u043D\u0435\u0432\u043C\u043E\u0442\u0440\u0443\u0431\u0430",{model:(r,t=0)=>{let e="#9cc4c0",i=[N(5,5,5,11,11,11,"brass")];return t&1&&i.push(N(11,6,6,16,10,10,"cast",e)),t&2&&i.push(N(0,6,6,5,10,10,"cast",e)),t&4&&i.push(N(6,6,11,10,10,16,"cast",e)),t&8&&i.push(N(6,6,0,10,10,5,"cast",e)),t&16&&i.push(N(6,11,6,10,16,10,"cast",e)),t&32&&i.push(N(6,0,6,10,5,10,"cast",e)),i},col:[5,5,5,11,11,11],tube:!0,tough:6,hard:.2,link:"tube",drop:{tube1:1},hidden:!0,step:"metal"});he.tube1={key:"tube1",name:"\u041F\u043D\u0435\u0432\u043C\u043E\u0442\u0440\u0443\u0431\u0430",block:C.tube,stack:99,note:"\u0421\u043E\u0435\u0434\u0438\u043D\u044F\u0435\u0442 \u044F\u0449\u0438\u043A\u0438, \u0431\u0443\u0440\u044B, \u0441\u0442\u0430\u043D\u043A\u0438, \u0442\u0443\u0440\u0435\u043B\u0438 \u0438 \u0433\u0435\u043D\u0435\u0440\u0430\u0442\u043E\u0440\u044B \u0432 \u043E\u0434\u043D\u0443 \u0441\u0435\u0442\u044C."};xt("bed","\u0413\u0440\u044F\u0434\u043A\u0430",{model:r=>{let t=r>>3,e=[N(0,0,0,16,5,16,"plank"),N(1,5,1,15,6,15,"soil")];return[[4,4],[11,5],[6,11],[12,12]].forEach(([i,n],s)=>{let o=Math.min(6,t*1.8+s%2*.6);t>0&&(e.push(N(i-.6,6,n-.6,i+.6,6+o,n+.6,"matte","#e6dcc0")),e.push(N(i-1.8,6+o,n-1.8,i+1.8,7.4+o,n+1.8,"glow",t>=3?"#5ad8c0":"#5a7a70",t>=3?2:0)))}),e},lightf:r=>r>>3>=3?[1,5,4]:null,col:[0,0,0,16,6,16],tough:6,hard:.5,use:"bed",step:"soft",verb:"\u0433\u0440\u044F\u0434\u043A\u0430",drop:{bed:1},note:"\u041F\u043E\u0441\u0430\u0434\u0438 \u0441\u043F\u043E\u0440\u044B: \u0432\u044B\u0440\u0430\u0441\u0442\u0443\u0442 \u0441\u0432\u0435\u0442\u044F\u0449\u0438\u0435\u0441\u044F \u0433\u0440\u0438\u0431\u044B. \u041D\u0430 \u0441\u0432\u0435\u0442\u0443 \u0440\u0430\u0441\u0442\u0443\u0442 \u0431\u044B\u0441\u0442\u0440\u0435\u0435."});xt("gate","\u0414\u0432\u0435\u0440\u044C-\u0431\u043B\u0438\u0437\u043D\u0435\u0446",{model:r=>[N(0,0,6,2,32,10,"brass"),N(14,0,6,16,32,10,"brass"),N(2,30,6,14,32,10,"brass"),N(2,0,7.5,14,30,8.5,r&4?"portal":"matte",r&4?vr:"#1a1626",r&4?2:0)],stretch:2,tall:2,col:"none",lightf:r=>r&4?[5,3,9]:null,tough:12,hard:.6,step:"metal",note:"\u041F\u043E\u0441\u0442\u0430\u0432\u044C \u0434\u0432\u0435: \u0432\u043E\u0439\u0434\u0451\u0448\u044C \u0432 \u043E\u0434\u043D\u0443, \u0432\u044B\u0439\u0434\u0435\u0448\u044C \u0438\u0437 \u0434\u0440\u0443\u0433\u043E\u0439."});xt("siren","\u0414\u0430\u0442\u0447\u0438\u043A \u0448\u0430\u0433\u043E\u0432",{model:r=>[N(5,0,5,11,2,11,"plate"),N(6,2,6,10,7,10,"glow",r&4?"#ff3020":"#5a1a14",r&4?2:0),N(5,7,5,11,8,11,"plate")],lightf:r=>r&4?[12,1,1]:null,col:"none",tough:3,hard:.2,step:"metal",note:"\u041A\u0440\u0430\u0441\u043D\u0435\u0435\u0442 \u0438 \u043F\u0438\u0449\u0438\u0442, \u043A\u043E\u0433\u0434\u0430 \u0440\u044F\u0434\u043E\u043C \u0447\u0443\u0436\u0438\u0435."});xt("bag","\u0422\u0432\u043E\u0438 \u0432\u0435\u0449\u0438",{model:Te([N(3,0,4,13,8,12,"cloth","#8c1510"),N(5,8,7,11,11,9,"cloth","#5a1010")]),col:"none",light:[7,2,2],hidden:!0,hard:.1,tough:1/0,use:"bag",drop:{},verb:"\u0437\u0430\u0431\u0440\u0430\u0442\u044C \u0441\u0432\u043E\u0438 \u0432\u0435\u0449\u0438"});xt("water","\u0412\u043E\u0434\u0430",{solid:!1,opaque:!1,hidden:!0,liquid:!0,hard:1/0,tough:1/0,drop:{},model:()=>[]});xt("shroom","\u0414\u0438\u043A\u0438\u0435 \u0433\u0440\u0438\u0431\u044B",{model:Te([[5,5,5],[10,8,7],[6,11,4]].flatMap(([r,t,e])=>[N(r-.6,0,t-.6,r+.6,e,t+.6,"matte","#e6dcc0"),N(r-2,e,t-2,r+2,e+1.6,t+2,"glow","#5ad8c0",2)])),col:"none",light:[1,6,5],hidden:!0,hard:.1,tough:1,drop:{shroom:1,spore:1}});xt("nest","\u0413\u043D\u0435\u0437\u0434\u043E",{model:Te([N(2,0,2,14,7,14,"fur","#4a4038"),N(4,7,4,12,10,12,"fur","#3a322c"),N(6,3,1,10,7,2.2,"matte","#0a0808")]),col:[2,0,2,14,9,14],hard:1.6,tough:1/0,hidden:!0,drop:{token:3,cloth:2}});xt("note","\u0417\u0430\u043F\u0438\u0441\u043A\u0430",{model:Te([N(4,0,4,12,.4,13,"paper")]),col:"none",hidden:!0,hard:.1,tough:1,use:"note",drop:{},verb:"\u043F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u044C"});xt("valve","\u0412\u0435\u043D\u0442\u0438\u043B\u044C",{model:r=>[N(6,0,6,10,16,10,"cast","#6a4a34"),N(2,6,3,14,8,5,"cast",r&4?"#2f9a48":"#c02020"),N(7,2,3,9,12,5,"cast",r&4?"#2f9a48":"#c02020")],col:[3,0,3,13,16,11],hidden:!0,hard:1/0,tough:1/0,use:"valve",verb:"\u043A\u0440\u0443\u0442\u0438\u0442\u044C \u0432\u0435\u043D\u0442\u0438\u043B\u044C",step:"metal"});xt("pipe","\u0422\u0440\u0443\u0431\u0430",{model:r=>r&1?[N(0,5,5,16,11,11,"cast","#7a5a44"),N(0,4,4,2,12,12,"cast","#5a4030")]:[N(5,5,0,11,11,16,"cast","#7a5a44"),N(4,4,0,12,12,2,"cast","#5a4030")],col:[4,4,4,12,12,12],hidden:!0,hard:.8,tough:10,drop:{scrap:2},step:"metal"});xt("hatch","\u041B\u044E\u043A",{hidden:!0,hard:1/0,tough:1/0,glow:2,light:[15,15,14]});xt("exitlight","\u0421\u0432\u0435\u0442",{hidden:!0,tex:"glow",hard:1/0,tough:1/0,glow:2,light:[15,15,15]});xt("cage","\u0420\u0435\u0448\u0451\u0442\u043A\u0430",{tex:"grate",clear:!0,hard:2.4,tough:70,step:"metal",note:"\u041F\u0440\u043E\u0447\u043D\u0430\u044F \u0438 \u043F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u0430\u044F."});xe("board","\u0414\u043E\u0441\u043A\u0430",[N(1,7,4,15,9,12,"plank")],{fuel:14});xe("scrap","\u041C\u0435\u0442\u0430\u043B\u043B\u043E\u043B\u043E\u043C",[N(2,5,4,14,7,9,"metal"),N(4,7,6,9,10,13,"corr")]);xe("wire","\u041F\u0440\u043E\u0432\u043E\u0434",[N(3,5,3,13,7,5,"matte","#c0281c"),N(3,5,11,13,7,13,"matte","#c0281c"),N(3,5,5,5,7,11,"matte","#c0281c"),N(11,5,5,13,7,11,"matte","#c0281c"),N(6,5,7,10,9,9,"brass")]);xe("tube","\u041B\u0430\u043C\u043F\u0430-\u0442\u0440\u0443\u0431\u043A\u0430",[N(1,7,7,15,9,9,"glow","#fff0c8",2),N(0,6.6,6.6,1.5,9.4,9.4,"cast","#9aa0a2"),N(14.5,6.6,6.6,16,9.4,9.4,"cast","#9aa0a2")]);xe("cloth","\u0422\u043A\u0430\u043D\u044C",[N(3,5,3,13,7,13,"cloth","#b9a878"),N(4,7,4,13,9,12,"cloth","#a8935c")]);xe("paper","\u0411\u0443\u043C\u0430\u0433\u0430",[N(3,6,3,13,7.4,13,"paper")],{fuel:4});xe("card","\u041A\u0430\u0440\u0442\u043E\u043D",[N(2,6,3,14,7,13,"card")],{fuel:5});xe("coal","\u0423\u0433\u043E\u043B\u044C",[N(4,4,4,12,11,12,"coal")],{fuel:45});xe("battery","\u0411\u0430\u0442\u0430\u0440\u0435\u0439\u043A\u0430",[N(5.5,3,5.5,10.5,12,10.5,"cast","#1f3f6a"),N(5.5,9,5.5,10.5,12,10.5,"brass"),N(7,12,7,9,13,9,"cast","#b9bfc2")],{use:"battery",note:"\u0417\u0430\u0440\u044F\u0436\u0430\u0435\u0442 \u0444\u043E\u043D\u0430\u0440\u0438\u043A \u043D\u0430 60%."});xe("staple","\u0421\u043A\u043E\u0431\u044B",[N(3,6,6,13,9,10,"metal")],{note:"\u041F\u0430\u0442\u0440\u043E\u043D\u044B \u0434\u043B\u044F \u0441\u0442\u0435\u043F\u043B\u0435\u0440\u0430 \u0438 \u0442\u0443\u0440\u0435\u043B\u0438."});xe("token","\u0416\u0435\u0442\u043E\u043D",[N(4,6.8,4,12,8,12,"brass"),N(5,6.4,5,11,8.4,11,"brass")],{note:"\u0412\u0430\u043B\u044E\u0442\u0430 \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u043E\u0432."});xe("water","\u0411\u0443\u0442\u044B\u043B\u043A\u0430 \u0432\u043E\u0434\u044B",[N(5.5,2,5.5,10.5,11,10.5,"cast","#7fc0d8"),N(7,11,7,9,13,9,"cast","#23407a")],{use:"eat",hp:8,mind:18,note:"\u041E\u0441\u0432\u0435\u0436\u0430\u0435\u0442: \u0436\u0438\u0437\u043D\u044C +8, \u0440\u0430\u0441\u0441\u0443\u0434\u043E\u043A +18."});xe("can","\u041A\u043E\u043D\u0441\u0435\u0440\u0432\u044B",[N(4.5,3,4.5,11.5,12,11.5,"cast","#b9bfc2"),N(4.3,5,4.3,11.7,10,11.7,"matte","#a5241c")],{use:"eat",hp:35,mind:4,note:"\u0416\u0438\u0437\u043D\u044C +35."});xe("shroom","\u0413\u0440\u0438\u0431",[N(7,3,7,9,9,9,"matte","#e6dcc0"),N(4.5,9,4.5,11.5,12,11.5,"glow","#5ad8c0",2)],{use:"eat",hp:12,mind:8,note:"\u0416\u0438\u0437\u043D\u044C +12, \u0440\u0430\u0441\u0441\u0443\u0434\u043E\u043A +8. \u041F\u044B\u043B\u044C\u043D\u0438\u043A\u0438 \u0435\u0433\u043E \u043E\u0431\u043E\u0436\u0430\u044E\u0442."});xe("spore","\u0421\u043F\u043E\u0440\u044B",[N(5,5,5,11,9,11,"paper"),N(6,9,6,10,10,10,"glow","#5ad8c0",2)],{plant:!0,note:"\u041F\u043E\u0441\u0430\u0434\u0438 \u0432 \u0433\u0440\u044F\u0434\u043A\u0443."});xe("crowbar","\u041B\u043E\u043C",[N(7,0,7,9,14,9,"cast","#a5241c"),N(7,14,5,9,16,9,"cast","#a5241c"),N(7,13,3,9,15,5,"cast","#d0d6d8")],{stack:1,tool:1,dmg:12,keep:!0,note:"\u041B\u043E\u043C\u0430\u0435\u0442 \u0441\u0442\u0435\u043D\u044B \u0438 \u0432\u0441\u0451 \u043E\u0441\u0442\u0430\u043B\u044C\u043D\u043E\u0435."});xe("perf","\u041F\u0435\u0440\u0444\u043E\u0440\u0430\u0442\u043E\u0440",[N(5,6,6,11,11,10,"cast","#d9a916"),N(6,2,6.5,9,6,9.5,"matte","#1d1d1d"),N(0,7.5,7,5,9.5,9,"metal")],{stack:1,tool:3.2,dmg:18,keep:!0,loud:16,note:"\u041B\u043E\u043C\u0430\u0435\u0442 \u0432\u0442\u0440\u043E\u0435 \u0431\u044B\u0441\u0442\u0440\u0435\u0435. \u0421\u043B\u044B\u0448\u043D\u043E \u0437\u0430 \u0442\u0440\u0438 \u043A\u043E\u043C\u043D\u0430\u0442\u044B."});xe("stapler","\u0421\u0442\u0435\u043F\u043B\u0435\u0440",[N(2,6,6,14,8,10,"cast","#a5241c"),N(2,9,6,13,11.5,10,"cast","#a5241c"),N(12,7,6.5,14,10,9.5,"cast","#1d1d1d")],{stack:1,gun:!0,keep:!0,dmg:14,note:"\u0421\u0442\u0440\u0435\u043B\u044F\u0435\u0442 \u0441\u043A\u043E\u0431\u0430\u043C\u0438."});xe("hammer","\u041A\u0443\u0432\u0430\u043B\u0434\u0430",[N(7.2,0,7.2,8.8,13,8.8,"plank"),N(4,11,5.5,12,16,10.5,"metal")],{stack:1,tool:1.6,dmg:34,slow:!0,keep:!0,note:"\u0411\u044C\u0451\u0442 \u0442\u044F\u0436\u0435\u043B\u043E \u0438 \u043E\u0442\u0431\u0440\u0430\u0441\u044B\u0432\u0430\u0435\u0442."});xe("camera","\u0424\u043E\u0442\u043E\u0430\u043F\u043F\u0430\u0440\u0430\u0442",[N(3,5,5,13,12,10,"matte","#24201c"),N(6,6,3,10,10.5,5,"cast","#4a4e52"),N(10.5,12,6,12.5,13,8,"cast","#c02418"),N(4,10,4.7,6,11.5,5,"glow","#fff0c8",2)],{stack:1,keep:!0,camera:!0,note:"\u0421\u043D\u0438\u043C\u0430\u0439 \u0436\u0438\u043B\u044C\u0446\u043E\u0432 \u044D\u0442\u043E\u0433\u043E \u043C\u0435\u0441\u0442\u0430 \u0434\u043B\u044F \u043B\u0438\u0447\u043D\u043E\u0433\u043E \u0434\u0435\u043B\u0430. \u0417\u0430 \u043A\u0430\u0436\u0434\u044B\u0439 \u043D\u043E\u0432\u044B\u0439 \u0441\u043D\u0438\u043C\u043E\u043A \u0436\u0435\u0442\u043E\u043D\u044B."});xe("rod","\u0423\u0434\u043E\u0447\u043A\u0430",[N(7.5,0,7.5,8.5,16,8.5,"plank"),N(6.5,3,6,9.5,5.5,8,"cast","#23407a")],{stack:1,keep:!0,rod:!0,note:"\u0417\u0430\u043A\u0438\u043D\u044C \u0432 \u0432\u043E\u0434\u0443 \u0438 \u0436\u0434\u0438 \u043F\u043E\u043F\u043B\u0430\u0432\u043E\u043A."});xe("fish","\u0420\u044B\u0431\u0430 \u0431\u0435\u0437 \u0433\u043B\u0430\u0437",[N(2,6,6.5,12,10,9.5,"cast","#d8cfc8"),N(12,5,7.5,15,11,8.5,"cast","#c8a8a0")],{use:"eat",hp:45,mind:10,note:"\u0416\u0438\u0437\u043D\u044C +45, \u0440\u0430\u0441\u0441\u0443\u0434\u043E\u043A +10."});xe("valvekey","\u041C\u0430\u0445\u043E\u0432\u0438\u043A",[N(3,7,3,13,9,5,"cast","#c02020"),N(3,7,11,13,9,13,"cast","#c02020"),N(3,7,5,5,9,11,"cast","#c02020"),N(11,7,5,13,9,11,"cast","#c02020")],{keep:!0});xe("liftkey","\u041A\u043D\u043E\u043F\u043A\u0430 \u043B\u0438\u0444\u0442\u0430",[N(4,6,4,12,8,12,"cast","#b9bfc2"),N(5.5,8,5.5,10.5,9.5,10.5,"glow","#4aff8a",2)],{keep:!0,note:"\u0423\u0442\u043E\u043D\u0443\u0432\u0448\u0430\u044F \u043A\u043D\u043E\u043F\u043A\u0430 \u0441 \u044D\u0442\u0430\u0436\u0430 \u22122. \u0412\u0441\u0442\u0430\u0432\u044C \u0435\u0451 \u0432 \u043F\u0430\u043D\u0435\u043B\u044C \u043B\u0438\u0444\u0442\u0430."});xe("stamp","\u041F\u0435\u0447\u0430\u0442\u044C",[N(5,2,5,11,5,11,"cast","#1d1d1d"),N(7,5,7,9,10,9,"plank"),N(6,10,6,10,13,10,"plank")],{keep:!0,note:"\u0411\u0435\u0437 \u043D\u0435\u0451 \u043B\u0438\u0444\u0442 \u0432 \u043A\u043E\u043D\u0442\u043E\u0440\u0435 \u043D\u0435 \u043F\u043E\u0435\u0434\u0435\u0442."});xe("whistle","\u0421\u0432\u0438\u0441\u0442\u043E\u043A",[N(4,6,6,12,10,10,"brass"),N(2,7.5,7,4,9.5,9,"brass")],{stack:1,keep:!0,use:"whistle",note:"\u0417\u043E\u0432\u0451\u0442 \u043F\u0440\u0438\u0440\u0443\u0447\u0435\u043D\u043D\u043E\u0433\u043E \u043F\u044B\u043B\u044C\u043D\u0438\u043A\u0430."});xt("step","\u0421\u0442\u0443\u043F\u0435\u043D\u044C",{model:()=>[N(0,0,0,16,8,16,"plank")],col:[0,0,0,16,8,16],hard:.4,tough:6,step:"wood",note:"\u041F\u043E\u043B\u043E\u0432\u0438\u043D\u0430 \u0431\u043B\u043E\u043A\u0430. \u0417\u0430\u0445\u043E\u0434\u0438\u0448\u044C \u0431\u0435\u0437 \u043F\u0440\u044B\u0436\u043A\u0430."});xt("stair","\u0421\u0442\u0443\u043F\u0435\u043D\u044C",{hidden:!0,model:()=>[N(0,0,0,16,8,16,"conc"),N(0,7,14.5,16,8.2,16,"cast","#8a2a1c")],col:[0,0,0,16,8,16],hard:1/0,tough:1/0,step:"hard"});xt("home","\u041A\u0432\u0430\u0440\u0442\u0438\u0440\u0430 37",{hidden:!0,model:Te([N(0,0,0,16,31,4,"cloth","#6a2018"),N(1,1,4,15,15,4.8,"cloth","#7e2a1f"),N(1,16,4,15,30,4.8,"cloth","#7e2a1f"),N(12,13,4.8,14,17,6.4,"brass"),N(5.5,24,4.8,10.5,27.5,5.3,"brass")]),col:[0,0,0,16,31,5],tall:2,stretch:2,hard:1/0,tough:1/0,use:"home",verb:"\u0434\u043E\u043C\u043E\u0439",step:"wood"});var _r=[["board",4,{plank:1},0,"base"],["plank",1,{board:4},0,"base"],["door",1,{board:5},0,"base"],["bench",1,{board:6},0,"base"],["ladder",3,{board:2},0,"base"],["step",2,{board:2},0,"base"],["lantern",1,{tube:1,scrap:1},0,"light"],["spikes",1,{board:2,scrap:1},0,"def"],["chest",1,{board:6,scrap:1},0,"base"],["seat",1,{board:4,cloth:3},1,"base"],["cloth",2,{carpet:1},0,"mat"],["staple",12,{scrap:1},1,"mat"],["cable",6,{wire:1,scrap:1},1,"tech"],["gen",1,{scrap:8,wire:3},1,"tech"],["bulb",1,{tube:1,wire:1},1,"light"],["stapler",1,{scrap:5,board:1},1,"def"],["hammer",1,{scrap:6,board:3},1,"def"],["shock",1,{scrap:2,wire:2},1,"def"],["turret",1,{scrap:7,wire:3},1,"def"],["reinf",2,{wall:2,scrap:2},1,"def"],["siren",1,{wire:1,tube:1,scrap:1},1,"def"],["radio",1,{wire:2,board:2,battery:1},1,"def"],["bed",1,{board:4,carpet:2},0,"base"],["camera",1,{scrap:3,wire:2,tube:1},1,"tech"],["glass",2,{tube:1},1,"base"],["cage",2,{scrap:2},1,"def"],["tube1",6,{scrap:2},1,"tech"],["drill",1,{scrap:10,wire:4,battery:1},1,"tech"],["press",1,{scrap:10,wire:5,tube:1},1,"tech"],["perf",1,{scrap:10,wire:4,battery:2},1,"tech"],["gate",2,{scrap:6,wire:6,tube:4,token:4},1,"tech"],["rod",1,{board:2,wire:1,cloth:1},0,"tech"],["battery",1,{scrap:1,wire:1,coal:1},1,"mat"],["whistle",1,{scrap:2},1,"tech"]].map(([r,t,e,i,n])=>({key:r,n:t,need:e,bench:i,tab:n})),Du=["staple","board","cable","reinf","battery","cloth"],Ti=r=>he[r]?.name||r;var Nu=`
precision highp float;
precision highp sampler2DArray;
uniform vec3 uCam, uFogC, uGridC, uFP, uFD, uFC;
uniform float uGrid, uFogN, uFogF, uTime, uAmb, uUnder;
uniform mat4 uFM;
uniform sampler2D tShadow;
uniform vec4 uPL[4];
uniform vec3 uPC[4];
uniform vec4 uDark[2];
uniform float uTrip;
float gloom(vec3 p) { float k = 1.; for (int i = 0; i < 2; i++) if (uDark[i].w > .1) k *= smoothstep(.12, 1., length(uDark[i].xyz - p) / uDark[i].w); return k; }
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
  float gm = gloom(p);
  l *= gm;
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
`,fc=`
in vec3 uvl; in vec4 dat; in vec4 lit; in vec4 tin;
uniform vec4 uL; uniform float uTime, uTrip; uniform vec3 uCam;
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
#ifndef OBJ
  if (uTrip > .01) w.xyz += uTrip * .09 * vec3(sin(w.y * 1.9 + uTime * 1.6 + w.z * .7), sin(w.x * 1.3 + w.z * 1.1 + uTime) * .7, cos(w.y * 1.7 - uTime * 1.3 + w.x * .8));
#endif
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
}`,dc=Nu+`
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
  float e = M.b * (vG < .5 ? 0. : vG < 1.5 ? uGrid * gloom(vP) : 1.);
  c += alb * e * 2.4;
#if !defined(OBJ) && !defined(TITLE)
  if (uTrip > .02 && abs(vN.y) < .5 && vG < .5) {
    vec3 cl = floor(vP - vN * .3);
    float h = fract(sin(dot(cl, vec3(12.99, 78.23, 37.72))) * 43758.5);
    if (h < uTrip * .3) {
      float h2 = fract(h * 917.3);
      vec2 q = (floor(fract(vU.xy) * 32.) + .5) / 16. - 1.;
      q.y = -q.y;
      q = q * (1.15 + h2 * .8) + vec2(h2 - .5, .5 - fract(h2 * 7.)) * .5;
      float op = smoothstep(0., .3, uTrip * .3 - h) * step(.06, fract(uTime * (.13 + h2 * .16) + h2)) * (.75 + .25 * sin(uTime * 1.3 + h2 * 30.));
      float lid = (1. - q.x * q.x * 1.5) * .52 * op;
      if (abs(q.y) < lid) {
        vec2 g = vec2(dot(V, vA), dot(V, vE)) * .34;
        float r = length(q - g);
        vec3 k = r < .11 ? vec3(.004) : r < .27 ? vec3(.5, .05, .02) * (1.2 - r * 2.) : vec3(.62, .52, .38) * (1. - .7 * smoothstep(.2, .9, length(q)));
        c = k * (l + .05) + (r < .27 && r >= .11 ? vec3(.10, .008, .0) : vec3(0.)) + s * .4;
      } else if (abs(q.y) < lid + .10 * op) c *= .25;
    }
  }
#endif
  c = mix(c, vec3(1.4, .06, .03), uHurt * .6);
  c = haze(c, dist, 1.);
#ifdef GHOST
  if (mod(floor(gl_FragCoord.x) + floor(gl_FragCoord.y), 2.) > .5) discard;
  c = mix(c, vec3(.55, .5, .3), .25);
#endif
  o = vec4(c, A.a > .9 ? 1. : A.a);
}`,Rg=`
in vec4 color;
out vec3 vP; out vec3 vN; out vec4 vC; out vec3 vO;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.);
  vP = w.xyz; vO = position; vC = color;
  vN = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * w;
}`,Uu=Nu+`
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
}`,Cg=`
in vec4 color; in float bone;
uniform vec4 uB[BONES];
out vec3 vP; out vec3 vN; out vec4 vC; out vec3 vO;
void main() {
  int i = int(bone + .5) * 3;
  vec4 p = vec4(position, 1.);
  vec4 w = vec4(dot(uB[i], p), dot(uB[i + 1], p), dot(uB[i + 2], p), 1.);
  vP = w.xyz; vO = position + float(i) * .37; vC = color;
  vN = normalize(vec3(dot(uB[i].xyz, normal), dot(uB[i + 1].xyz, normal), dot(uB[i + 2].xyz, normal)));
  gl_Position = projectionMatrix * viewMatrix * w;
}`,Ig="out vec2 v; void main() { v = uv; gl_Position = vec4(position.xy, 0., 1.); }",Fu=`precision highp float; uniform sampler2D t; uniform vec2 px; in vec2 v; out vec4 o;
void main() { vec3 c = vec3(0.); float w = 0.; for (int i = -4; i <= 4; i++) { float k = exp(-float(i * i) * .12); vec3 q = texture(t, v + px * float(i)).rgb; c += max(q - vec3(FIRST > 0 ? .75 : 0.), vec3(0.)) * k; w += k; } o = vec4(min(c / w, vec3(6.)), 1.); }`,Pg=`precision highp float;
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
}`,Ta=class{constructor(t){this.r=new Sa({canvas:t,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1}),this.r.autoClear=!0,this.r.outputColorSpace=ji,this.r.info.autoReset=!1,this.scene=new nn,this.cam=new Ne(74,1,.05,120),this.cam.rotation.order="YXZ",this.cam.layers.enable(1),this.scene.add(this.cam),this.hand=new nn,this.handCam=new Ne(55,1,.01,10),this.fcam=new Ne(80,1,.12,34),this.lines=300,this.shadows=!0,this.g={uCam:{value:new B},uFogC:{value:new B},uGridC:{value:new B(1,.85,.5)},uFP:{value:new B},uFD:{value:new B(0,0,-1)},uFC:{value:new B},uGrid:{value:1},uFogN:{value:10},uFogF:{value:46},uTime:{value:0},uAmb:{value:.012},uUnder:{value:0},uFM:{value:new me},tShadow:{value:null},uPL:{value:Array.from({length:4},()=>new ae)},uPC:{value:Array.from({length:4},()=>new B)},tA:{value:null},tB:{value:null},uDark:{value:[new ae,new ae]},uTrip:{value:0}},this.beasts=0,this.shadow=new ke(640,640,{depthBuffer:!0,minFilter:Re,magFilter:Re}),this.shadow.depthTexture=new Xn(640,640,Ui),this.g.tShadow.value=this.shadow.depthTexture,this.depth=new Le({glslVersion:Ei,vertexShader:"void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"precision mediump float; out vec4 o; void main() { o = vec4(1.); }",side:Xe}),this.mats={solid:this.mat(fc,dc,{},{uHurt:{value:0},uFade:{value:0},uL:{value:new ae}}),clear:this.mat(fc,dc,{transparent:!0,depthWrite:!1,side:Xe},{uHurt:{value:0},uFade:{value:0},uL:{value:new ae}})};let e=(i,n,s)=>{let o=new nn,a=new Le({glslVersion:Ei,vertexShader:Ig,fragmentShader:i,uniforms:n,defines:s,depthTest:!1,depthWrite:!1}),c=new jt(new qn(2,2),a);return c.frustumCulled=!1,o.add(c),{s:o,m:a}};this.flat=new Vn,this.main=new ke(16,16,{type:Ni,minFilter:Re,magFilter:Re}),this.ga=new ke(16,16,{type:Ni,depthBuffer:!1}),this.gb=new ke(16,16,{type:Ni,depthBuffer:!1}),this.out=new ke(16,16,{minFilter:Re,magFilter:Re,depthBuffer:!1}),this.q1=e(Fu,{t:{value:null},px:{value:new ne}},{FIRST:1}),this.q2=e(Fu,{t:{value:null},px:{value:new ne}},{FIRST:0}),this.fx={uHit:{value:0},uMad:{value:0},uNight:{value:0},uVhs:{value:1},uGain:{value:1.15},uSleep:{value:0},uTime:this.g.uTime,res:{value:new ne},t:{value:this.main.texture},tG:{value:this.gb.texture}},this.q3=e(Pg,this.fx,{}),this.size()}mat(t,e,i,n,s={}){return new Le({glslVersion:Ei,vertexShader:t,fragmentShader:e,uniforms:{...this.g,...n},defines:s,...i})}objMat(t={}){return this.mat(fc,dc,{},{uL:{value:new ae},uHurt:{value:0},uFade:{value:0}},{OBJ:1,...t})}entMat(){return this.mat(Rg,Uu,{vertexColors:!1},{uL:{value:new ae},uHurt:{value:0},uFade:{value:0}})}beastMat(t,e){this.beasts++;let i=this.mat(Cg,Uu,{},{uL:{value:new ae},uHurt:{value:0},uFade:{value:0},uB:{value:e}},{BONES:t*3});return i.addEventListener("dispose",()=>{this.beasts--}),i}beastDepth(t,e){return new Le({glslVersion:Ei,defines:{BONES:t*3},uniforms:{uB:{value:e}},vertexShader:"in float bone; uniform vec4 uB[BONES]; void main() { int i = int(bone + .5) * 3; vec4 p = vec4(position, 1.); gl_Position = projectionMatrix * viewMatrix * vec4(dot(uB[i], p), dot(uB[i + 1], p), dot(uB[i + 2], p), 1.); }",fragmentShader:"precision mediump float; out vec4 o; void main() { o = vec4(1.); }",side:Xe})}async load(t){let e=new Image;e.src=t,await e.decode();let i=document.createElement("canvas"),n=64,s=Pu;i.width=n*3,i.height=n*s;let o=i.getContext("2d",{willReadFrequently:!0});o.drawImage(e,0,0);let a=o.getImageData(0,0,n*3,n*s).data,c=new Uint8Array(n*n*s*4),l=new Uint8Array(n*n*s*4);for(let h=0;h<n*s;h++)for(let u=0;u<n;u++){let f=(h*n+u)*4,d=(h*n*3+u)*4,m=d+n*4,y=d+n*8;c[f]=a[d],c[f+1]=a[d+1],c[f+2]=a[d+2],c[f+3]=a[y],l[f]=a[m],l[f+1]=a[m+1],l[f+2]=a[m+2],l[f+3]=a[y+1]}for(let[h,u]of[["tA",c],["tB",l]]){let f=new Hn(u,n,n,s);f.format=ti,f.wrapS=f.wrapT=Ms,f.magFilter=Re,f.minFilter=Kn,f.generateMipmaps=!0,f.anisotropy=4,f.needsUpdate=!0,this.g[h].value=f}}size(t=innerWidth,e=innerHeight){let i=Math.min(this.lines,e),n=Math.max(160,Math.round(i*t/e));this.r.setSize(n,i,!1),this.w=n,this.h=i,this.main.setSize(n,i);let s=Math.ceil(n/4),o=Math.ceil(i/4);this.ga.setSize(s,o),this.gb.setSize(s,o),this.q1.m.uniforms.px.value.set(1/s,0),this.q2.m.uniforms.px.value.set(0,1/o),this.cam.aspect=this.handCam.aspect=n/i,this.baseFov=n<i?88:74,this.cam.fov=this.baseFov,this.cam.updateProjectionMatrix(),this.handCam.updateProjectionMatrix()}draw(t=null){let{r:e,scene:i,cam:n,g:s,fcam:o}=this;e.info.reset(),n.updateMatrixWorld(),s.uCam.value.setFromMatrixPosition(n.matrixWorld),s.uFC.value.x>0&&(o.position.copy(s.uFP.value),o.up.set(0,1,0),o.lookAt(s.uFP.value.x+s.uFD.value.x,s.uFP.value.y+s.uFD.value.y,s.uFP.value.z+s.uFD.value.z),o.updateMatrixWorld(),s.uFM.value.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),(this.shadows||!this.once)&&(this.once=1,i.overrideMaterial=this.depth,e.setRenderTarget(this.shadow),e.clear(),e.render(i,o),i.overrideMaterial=null,this.beasts>0&&(e.autoClear=!1,o.layers.set(2),e.render(i,o),o.layers.set(0),e.autoClear=!0))),e.setClearColor(new ee(s.uFogC.value.x*s.uGrid.value,s.uFogC.value.y*s.uGrid.value,s.uFogC.value.z*s.uGrid.value),1),e.setRenderTarget(this.main),e.clear(),e.render(i,n),this.hand.visible&&(e.autoClear=!1,e.clearDepth(),e.render(this.hand,this.handCam),e.autoClear=!0),this.q1.m.uniforms.t.value=this.main.texture,e.setRenderTarget(this.ga),e.render(this.q1.s,this.flat),this.q2.m.uniforms.t.value=this.ga.texture,e.setRenderTarget(this.gb),e.render(this.q2.s,this.flat),e.setRenderTarget(t),e.render(this.q3.s,this.flat),e.setRenderTarget(null)}snap(t,e){this.draw();let i=document.createElement("canvas");i.width=t,i.height=e;let n=this.r.domElement,s=Math.max(t/n.width,e/n.height);return i.getContext("2d").drawImage(n,(t-n.width*s)/2,(e-n.height*s)/2,n.width*s,n.height*s),i.toDataURL("image/jpeg",.72)}};var ku=7,re=()=>(ku=ku*16807%2147483647)/2147483647,yi=r=>new Float32Array(Math.floor(r*22050)),is=(r,t,e,i,n)=>{let s=Math.floor(t*22050),o=Math.min(r.length-s,Math.floor(i*6*22050));for(let a=0;a<o;a++)r[s+a]+=n*Math.exp(-a/22050/i)*Math.sin(2*Math.PI*e*a/22050)},An=(r,t,e,i,n)=>{let s=Math.floor(t*22050),o=Math.min(r.length-s,Math.floor(e*22050)),a=0;for(let c=0;c<o;c++)a+=(re()*2-1-a)*n,r[s+c]+=a*i*(1-c/o)**2},Mr=(r,t,e)=>{let i=0,n=0,s=0,o=0,a=new Float32Array(r.length);for(let c=0;c<r.length;c++){let l=2*Math.PI*(typeof t=="function"?t(c/22050):t)/22050,h=Math.sin(l)/(2*e),u=1+h,f=(h*r[c]-h*n+2*Math.cos(l)*s-(1-h)*o)/u;n=i,i=r[c],o=s,s=f,a[c]=f}return a},br=(r,t,e)=>{for(let i=0;i<r.length;i++)r[i]+=(t[i]||0)*e;return r},wr=(r,t,e)=>{let i=r.length;for(let n=0;n<i;n++)r[n]*=Math.min(1,n/22050/t)*Math.min(1,(i-n)/22050/e);return r},zi=(r,t)=>{let e=0;for(let i of r)e=Math.max(e,Math.abs(i));for(let i=0;i<r.length;i++)r[i]*=t/(e||1);return r},Aa=(r,t)=>{for(let e=0;e<r.length;e++)r[e]=Math.tanh(r[e]*t);return r},pc=(r,t,e,i)=>{let n=yi(r),s=.01;for(;s<r-.08;){let o=s/r,a=t+(e-t)*Math.sin(o*Math.PI*.8)**2,c=.4+.6*Math.sin(o*Math.PI);for(let[l,h,u]of[[310,1,.012],[735,.8,.008],[1240,.55,.006],[2150,.3,.004]])is(n,s,l*i*(1+(re()-.5)*.05+o*.12),u,h*c*(.6+re()*.5));s+=1/a*(.75+re()*.5)}return zi(wr(n,.02,.12),.9)},mc=r=>{let t=yi(.34);for(let e=0;e<r;e++){let i=.005+re()*.2*(e/r+.2),n=.5+re()*.5;An(t,i,.006,n*1.6,.9),is(t,i,900+re()*1500,.006,n),is(t,i,420+re()*200,.012,n*.7)}return zi(t,.95)},gc=(r,t)=>{let e=yi(t),i=0;for(let n=0;n<e.length;n++){let s=n/22050;i+=r*(.42+.58*Math.exp(-s*9))/22050,e[n]=Math.sin(2*Math.PI*i)*Math.exp(-s*5.2)*1.2}An(e,0,.06,1.1,.35),An(e,.02,.3,.5,.08);for(let n=0;n<9;n++)An(e,.08+re()*.4,.02,.14*re()+.04,.7);return zi(Aa(e,1.5),.98)},zu=(r,t,e,i,n)=>{let s=yi(r),o=0;for(let c=0;c<s.length;c++){let l=c/22050,h=1+i*(re()-.5)+.05*Math.sin(l*31);o+=t(l)*h/22050,s[c]=(o%1*2-1)*(o%2<1?1:.45)+(re()*2-1)*n}let a=yi(r);for(let[c,l,h]of e)br(a,Mr(s,c,l),h);return a},Lg=()=>{let r=zu(2,t=>46-t*6+Math.sin(t*5)*4,[[t=>260+120*Math.sin(t*2.4),4,1.4],[t=>760+260*Math.sin(t*1.7+1),6,.8],[2300,5,.25]],.5,.35);for(let t=0;t<r.length;t++)r[t]*=.6+.4*Math.sin(2*Math.PI*23*t/22050);return zi(Aa(wr(r,.25,.6),3),.9)},Dg=()=>{let r=yi(1.5);for(let[e,i]of[[1,0],[1.063,.02],[1.51,.05],[.497,0]]){let n=0;for(let s=Math.floor(i*22050);s<r.length;s++){let o=s/22050,a=(420+900*Math.min(1,o*3.2)-380*Math.max(0,o-.5))*e*(1+.035*Math.sin(2*Math.PI*17*o)+.02*(re()-.5));n+=a/22050,r[s]+=(n%1*2-1)*.3}}let t=yi(1.5);for(let e=0;e<t.length;e++)t[e]=re()*2-1;br(r,Mr(t,e=>1400+1800*Math.min(1,e*2),1.6),1.5);for(let e=0;e<r.length;e++)r[e]*=.72+.28*Math.sign(Math.sin(2*Math.PI*41*e/22050));return zi(wr(Aa(Mr(r,1500,.5),2.4),.012,.6),.95)},Ug=()=>{let r=yi(2.2),t=yi(2.2);for(let i=0;i<t.length;i++){let n=i/22050;t[i]=(re()*2-1)*(n<1?Math.sin(n*Math.PI)**1.5:.8*Math.sin((n-1)/1.2*Math.PI)**1.3)}br(r,Mr(t,i=>i<1?500+700*i:900-520*(i-1),3),1.6),br(r,Mr(t,1700,9),.8);let e=1.05;for(;e<2;)is(r,e,140+re()*60,.01,.16),e+=.02+re()*.03;return zi(r,.8)},Fg=()=>{let r=yi(1.6);for(let t=0;t<34;t++){let e=Math.floor(re()*1.35*22050),i=90+re()*260,n=Math.floor((.03+re()*.08)*22050),s=0;for(let o=0;o<n&&e+o<r.length;o++)s+=i*(1+2.2*(o/n)**2)/22050,r[e+o]+=Math.sin(2*Math.PI*s)*Math.sin(o/n*Math.PI)*(.4+re()*.1)}return zi(wr(r,.03,.3),.85)},Ng=()=>{let r=yi(3),t=[[720,1150],[420,1900],[310,2200],[500,900],[330,760]];for(let e=0;e<6;e++){let i=82+e*17,n=re()*9,s=[];for(let c=0;c<26;c++)s.push(t[Math.floor(re()*5)]);let o=c=>s[Math.floor(c*6.5+n)%26],a=zu(3,c=>i*(1+.08*Math.sin(c*2.6+n)),[[c=>o(c)[0],7,1],[c=>o(c)[1],9,.7]],.12,.5);for(let c=0;c<a.length;c++){let l=c/22050;a[c]*=Math.max(0,Math.sin(Math.PI*((l*6.5+n)%1)))**.6*(Math.sin(l*1.7+e)>-.5?1:.1)}br(r,a,1)}return zi(wr(r,.3,.5),.85)},kg=()=>{let r=gc(80,1.3);An(r,0,.35,1.6,.5);for(let t=0;t<26;t++){let e=.05+re()**1.6*1;An(r,e,.02+re()*.03,.5*(1-e),.3+re()*.5),re()<.4&&is(r,e,300+re()*900,.015,.25)}return zi(Aa(r,1.6),.98)},zg=()=>{let r=yi(.8);An(r,0,.03,1.6,.95),An(r,.005,.1,.7,.7);for(let t=0;t<16;t++)is(r,.02+re()**1.5*.55,2600+re()*5200,.02+re()*.03,.16*re()+.05);return is(r,0,100,.06,.5),zi(r,.8)},yc={creak:()=>[pc(1.1,22,60,1),pc(.8,40,95,1.25),pc(1.5,14,38,.72)],crack:()=>[mc(3),mc(5),mc(7)],stomp:()=>[gc(74,.8),gc(62,.9)],growl:()=>[Lg()],shriek:()=>[Dg()],breath:()=>[Ug()],gurgle:()=>[Fg()],mutter:()=>[Ng()],breach:()=>[kg()],pop:()=>[zg()]},Ou=22050;var Ra=class{constructor(){this.on=!0;try{this.on=localStorage.getItem("pereplan-mute")!=="1"}catch{}this.last={},this.ear={x:0,y:0,z:0,yaw:0},this.muf=1}wake(){if(this.ac){this.ac.resume?.();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ac=new t;this.master=e.createGain(),this.master.gain.value=this.on?.55:0;let i=e.createDynamicsCompressor();i.threshold.value=-10,i.ratio.value=9,i.attack.value=.002,this.master.connect(i).connect(e.destination),this.lp=e.createBiquadFilter(),this.lp.type="lowpass",this.lp.frequency.value=18e3,this.lp.connect(this.master),this.bus=e.createGain(),this.bus.connect(this.lp);let n=e.sampleRate*1.6,s=e.createBuffer(2,n,e.sampleRate);for(let l=0;l<2;l++){let h=s.getChannelData(l);for(let u=0;u<n;u++)h[u]=(Math.random()*2-1)*Math.pow(1-u/n,3.2)}this.rev=e.createConvolver(),this.rev.buffer=s,this.wet=e.createGain(),this.wet.gain.value=.22,this.bus.connect(this.rev).connect(this.wet).connect(this.lp),this.buf=e.createBuffer(1,e.sampleRate*2,e.sampleRate);let o=this.buf.getChannelData(0);for(let l=0;l<o.length;l++)o[l]=Math.random()*2-1;let a=(l,h,u,f,d)=>{let m=e.createGain(),y=e.createBiquadFilter();return m.gain.value=0,y.type=u,y.frequency.value=f,y.Q.value=d,h.forEach(g=>{let p=e.createOscillator();p.type=l,p.frequency.value=g,p.connect(y),p.start()}),y.connect(m).connect(this.lp),{g:m,k:y}};this.hum=a("sawtooth",[100,200.6],"bandpass",420,3),this.dark=a("sawtooth",[41,43.4,61.7],"lowpass",170,1),this.low=a("triangle",[55,82.4,110.3],"lowpass",260,1);let c=e.createBufferSource();c.buffer=this.buf,c.loop=!0,this.air={g:e.createGain(),k:e.createBiquadFilter()},this.air.k.type="bandpass",this.air.k.frequency.value=500,this.air.k.Q.value=.4,this.air.g.gain.value=0,this.clips={},Object.keys(yc).forEach((l,h)=>setTimeout(()=>{this.clips[l]=yc[l]().map(u=>{let f=e.createBuffer(1,u.length,Ou);return f.getChannelData(0).set(u),f})},60+h*70)),c.connect(this.air.k).connect(this.air.g).connect(this.lp),c.start()}hush(t){this.ac&&(t?this.ac.suspend():this.ac.resume())?.catch?.(()=>{})}toggle(){this.on=!this.on;try{localStorage.setItem("pereplan-mute",this.on?"":"1")}catch{}return this.on&&this.wake(),this.master&&this.master.gain.setTargetAtTime(this.on?.55:0,this.ac.currentTime,.05),this.on}set(t,e,i=.4){let n=this[t];n&&Math.abs((this.last[t]??-1)-e)>.001&&(this.last[t]=e,n.g.gain.setTargetAtTime(e,this.ac.currentTime,i))}under(t){this.ac&&this.last.under!==t&&(this.last.under=t,this.lp.frequency.setTargetAtTime(t?480:18e3,this.ac.currentTime,.08))}out(t){if(!t||!this.ac.createStereoPanner)return this.bus;let e=this.ac.createStereoPanner();return e.pan.value=Math.max(-1,Math.min(1,t)),e.connect(this.bus),e}tone(t,e,i,n="square",s=.1,o=0,a=0){if(!this.ac||!this.on||s<.002)return;let c=this.ac,l=c.createOscillator(),h=c.createGain(),u=c.currentTime+e;l.type=n,l.frequency.setValueAtTime(t,u),a&&l.frequency.exponentialRampToValueAtTime(a,u+i),h.gain.setValueAtTime(s,u),h.gain.exponentialRampToValueAtTime(8e-4,u+i),l.connect(h).connect(this.out(o)),l.start(u),l.stop(u+i)}noise(t,e,i,n,s=n,o=0,a=.004,c=.9){if(!this.ac||!this.on||i<.002)return;let l=this.ac,h=l.createBufferSource(),u=l.createBiquadFilter(),f=l.createGain(),d=l.currentTime+t;h.buffer=this.buf,h.loop=!0,u.type="bandpass",u.Q.value=c,u.frequency.setValueAtTime(n,d),u.frequency.exponentialRampToValueAtTime(s,d+e),f.gain.setValueAtTime(1e-4,d),f.gain.exponentialRampToValueAtTime(i,d+a),f.gain.exponentialRampToValueAtTime(1e-4,d+e),h.connect(u).connect(f).connect(this.out(o)),h.start(d,Math.random()),h.stop(d+e)}at(t,e,i=1,n){if(t==="spot"&&n!=="dust"){let c={tenant:1,stool:1.8,listener:.62,boss:.42,swimmer:1.35,paper:1.2,queue:.8}[n]||1;this.clip("shriek",e,n==="stool"?.6:1.15,c*(.95+Math.random()*.1)),n==="queue"&&this.clip("mutter",e,1.2,1),(n==="boss"||n==="listener")&&this.clip("growl",e,1.4,.7)}t==="bite"&&this.clip("crack",e,.9,.8+Math.random()*.4),t==="death"&&n!=="dust"&&(this.clip("creak",e,1,.6),this.clip("shriek",e,.7,.5));let s=Math.hypot(e.x-this.ear.x,(e.y-this.ear.y)*1.5,e.z-this.ear.z);if(s>34)return;let o=Math.atan2(e.x-this.ear.x,e.z-this.ear.z)-this.ear.yaw,a=i/(1+s*.28+s*s*.012);this.play(t,a,-Math.sin(o)*Math.min(1,s/2)*.85,n)}clip(t,e,i=1,n=1){let s=this.clips?.[t];if(!s||!this.on)return;let o=e?Math.hypot(e.x-this.ear.x,(e.y-this.ear.y)*1.3,e.z-this.ear.z):0;if(o>38)return;let a=i/(1+o*.2+o*o*.012);if(this.live=this.live||0,a<.015||this.live>22)return;let c=this.ac,l=c.createBufferSource(),h=c.createGain(),u=e?Math.atan2(e.x-this.ear.x,e.z-this.ear.z)-this.ear.yaw:0;l.buffer=s[Math.floor(Math.random()*s.length)],l.playbackRate.value=n,h.gain.value=a;let f=h;if(o>7){let d=c.createBiquadFilter();d.type="lowpass",d.frequency.value=Math.max(500,9e3-o*300),h.connect(d),f=d}l.connect(h),f.connect(this.out(e?-Math.sin(u)*Math.min(1,o/2)*.85:0)),this.live++,l.onended=()=>{this.live--},l.start()}play(t,e=1,i=0,n){if(!this.ac||!this.on)return;let s=this.tone.bind(this),o=this.noise.bind(this),a=Math.random;({step:()=>{let l={soft:[420,200,.05],hard:[1500,700,.06],wood:[700,300,.08],metal:[2200,1200,.06]}[n]||[420,200,.05];s(66+a()*16,0,.08,"triangle",.13*e),o(0,.06,l[2]*e,l[0],l[1]),n==="metal"&&s(520+a()*90,0,.07,"triangle",.02*e)},foot:()=>{if(n==="stool")for(let l=0;l<2;l++)s(900+a()*500,l*.06,.03,"square",.09*e,i,300),o(l*.06,.03,.25*e,2400,1500,i);else if(n==="dust")s(700+a()*300,0,.03,"sine",.05*e,i,500);else{let l=n==="boss"?1.9:n==="listener"?1.3:1;s((62+a()*8)/Math.sqrt(l),0,.3,"sine",e*1.3*l,i,27),s(118,0,.07,"triangle",e*.6,i,45),o(.01,.16,e*.7,240,90,i),n==="boss"&&o(.02,.25,e*.25,5200,3600,i,.01,6)}},dig:()=>{let l={soft:[700,300],hard:[1900,800],wood:[900,350],metal:[2600,1500]}[n]||[800,300];s(130+a()*40,0,.07,"triangle",.22*e,i,60),o(0,.07,.32*e,l[0]*(.85+a()*.3),l[1],i),n==="metal"&&s(780+a()*200,0,.16,"triangle",.06*e,i)},crush:()=>{let l={soft:900,hard:1500,wood:1100,metal:2100}[n]||900;o(0,.22,.55*e,l,180,i),s(110,0,.2,"triangle",.35*e,i,38);for(let h=0;h<4;h++)o(.06+h*.05*a(),.04,.16*e,1800+a()*1800,900,i)},place:()=>{s(170,0,.08,"triangle",.3*e,i,80),o(0,.05,.22*e,n==="metal"?2400:1e3,400,i)},pick:()=>{s(520,0,.06,"triangle",.09*e),s(780,.05,.08,"triangle",.08*e)},craft:()=>{[392,523,659].forEach((l,h)=>s(l,h*.06,.14,"triangle",.12)),o(0,.1,.2,1500,500)},ui:()=>s(420,0,.04,"triangle",.09),no:()=>{s(170,0,.1,"square",.05),s(130,.09,.14,"square",.05)},click:()=>{o(0,.03,.3,3400,2e3),s(1400,0,.02,"square",.05)},swing:()=>o(0,.16,.16,500,1500,0,.05),hit:()=>{s(140,0,.16,"square",.3*e,i,50),o(0,.12,.6*e,900,200,i)},hurt:()=>{o(0,.12,.5,1300,300),s(190,0,.2,"sawtooth",.16,0,70)},bite:()=>{o(0,.22,.5*e,700,1900,i,.05),s(n==="boss"?60:160,.1,.3,"sawtooth",.22*e,i,50)},spot:()=>{if(n==="stool"){for(let l=0;l<5;l++)o(l*.045,.03,.5*e,2600,1300,i);s(300,0,.3,"sawtooth",.1*e,i,700)}else n==="boss"?([55,58,82].forEach(l=>s(l,0,2.2,"sawtooth",.28*e,i,l*.7)),o(0,1.6,.3*e,6e3,5e3,i,.3,5)):n==="swimmer"?([523,554,659].forEach((l,h)=>s(l,h*.11,.9,"sine",.12*e,i,l*.92)),o(0,.9,.2*e,900,2600,i,.3)):n==="listener"?([146,155,220].forEach(l=>s(l,0,1.3,"sawtooth",.16*e,i,l*1.4)),o(0,1,.2*e,500,1500,i,.3,3)):([98,104,147,155].forEach(l=>s(l,0,1.5,"sawtooth",.16*e,i,l*.7)),o(0,1.1,.3*e,300,2400,i,.7))},lose:()=>{for(let l=0;l<6;l++)o(l*.13+a()*.05,.11,.2*e,1800+a()*2600,1200+a()*1800,i,.03,4)},death:()=>{o(0,.7,.5*e,1700,160,i),s(n==="stool"?420:220,0,.8,"sawtooth",.18*e,i,45)},peel:()=>o(0,.3,.5*e,3200,1500,i,.08,2),zap:()=>{for(let l=0;l<4;l++)o(l*.05,.04,.5*e,4200,2400,i,.002,2),s(100,l*.05,.04,"square",.15*e,i)},squeak:()=>{s(1500,0,.09,"sine",.16*e,i,2300),s(2100,.1,.1,"sine",.14*e,i,1600)},alarm:()=>{for(let l=0;l<4;l++)s(2300,l*.11,.07,"sine",.22*e,i,2900)},staple:()=>{o(0,.05,.6*e,2600,900,i),s(420,0,.05,"square",.2*e,i,120)},empty:()=>s(900,0,.03,"square",.06),door:()=>{s(150,0,.5,"sawtooth",.05*e,i,230),o(.32,.08,.4*e,500,200,i)},bash:()=>{s(80,0,.3,"sine",.8*e,i,30),o(0,.16,.7*e,700,150,i),s(210,0,.08,"square",.16*e,i,80)},eat:()=>{for(let l=0;l<3;l++)o(l*.13,.07,.3,1400,600);s(330,.4,.2,"triangle",.08,0,440)},token:()=>{s(1320,0,.12,"triangle",.13),s(1760,.07,.3,"triangle",.12)},vend:()=>{s(100,0,.5,"sawtooth",.08,0,130),o(.45,.16,.6,500,160),s(90,.45,.2,"triangle",.4,0,45)},photo:()=>{o(0,.04,.5,4e3,2500),o(.09,.07,.4,2600,1200),s(1900,.2,.5,"sine",.03,0,3800)},splash:()=>{o(0,.5,.5*e,900,2600,i,.01),o(.1,.7,.25*e,2200,500,i,.05)},bub:()=>s(260+a()*200,0,.12,"sine",.1,0,640),siren:()=>{for(let l=0;l<3;l++)s(392,l*1.1,.55,"sawtooth",.07*e,0,523),s(523,l*1.1+.55,.5,"sawtooth",.07*e,0,392)},off:()=>{s(120,0,.5,"square",.12,0,32),o(0,.08,.5,1800),s(60,.1,2.2,"sine",.5,0,26)},lamps:()=>{for(let l=0;l<5;l++)o(l*.16+a()*.08,.03,.3,5e3,3e3),s(100,l*.16,.1,"square",.05)},gong:()=>[131,196,262,330].forEach((l,h)=>s(l,h*.05,1.8,"triangle",.16)),good:()=>[392,494,587,784].forEach((l,h)=>s(l,h*.1,.35,"triangle",.14)),sting:()=>{[880,932,1244].forEach(l=>s(l,0,.6,"sawtooth",.1,0,l*.9)),o(0,.4,.22,3200,900)},thud:()=>{s(70,0,.4,"sine",.7*e,i,28),o(0,.2,.5*e,500,120,i)},knock:()=>{for(let l=0;l<3;l++)s(140,l*.42,.16,"square",.3*e,i,50),o(l*.42,.12,.5*e,900,200,i)},whisper:()=>{for(let l=0;l<7;l++)o(l*.13+a()*.05,.11,.12*e,1800+a()*2600,1200+a()*1800,i,.03,4)},heart:()=>{s(52,0,.14,"sine",.5*e,0,36),s(47,.17,.16,"sine",.4*e,0,32)},motor:()=>{s(74+a()*6,0,.16,"sawtooth",.13*e,i,62),o(0,.1,.12*e,300,160,i)},drill:()=>{s(210,0,.12,"sawtooth",.12*e,i,190),o(0,.12,.2*e,2200,1800,i,.01,3)},radio:()=>{let l=[523,494,440,392,440,494,523,392,349,392,440,330],h=Math.floor(performance.now()/330)%l.length;s(l[h],0,.3,"triangle",.2*e,i),s(l[h]/2,0,.3,"square",.04*e,i),o(0,.3,.04*e,3e3,2600,i)},lift:()=>{s(48,0,1.4,"sawtooth",.16*e,i,66),o(0,1.3,.1*e,260,380,i,.3)},ding:()=>{s(1046,0,1.2,"sine",.2*e,i),s(784,.3,1.5,"sine",.2*e,i)},portal:()=>{s(300,0,.5,"sine",.2,0,1200),s(450,.05,.5,"sine",.12,0,1700),o(0,.5,.15,600,3800,0,.2)},win:()=>[523,659,784,1047,784,1047,1319].forEach((l,h)=>s(l,h*.16,.7,"triangle",.16)),beep:()=>s(1240,0,.08,"square",.06*e,i),scream:()=>{[610,653,927,1310].forEach((l,h)=>s(l,0,.9,"sawtooth",.13,h%2?.4:-.4,l*.55)),o(0,.9,.6,2600,900,0,.003,.5),s(82,0,1,"sawtooth",.3,0,36)},cast:()=>{o(0,.3,.15,1200,3e3,0,.05)},page:()=>o(0,.16,.16,2600,4200,0,.04,1)})[t]?.()}};var at=16,St=4,Rn=(r,t,e,i=0)=>{let n=Math.imul(r|0,374761393)^Math.imul(t|0,668265263)^Math.imul(e|0,2147483647)^Math.imul(i|0,1274126177)|0;return n=Math.imul(n^n>>>13,1274126177),n=Math.imul(n^n>>>16,2246822519),(n^n>>>15)>>>0},ks=(r,t,e,i)=>Rn(r,t,e,i)/4294967296,Ca=r=>()=>{r=r+1831565813|0;let t=Math.imul(r^r>>>15,1|r);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},ze=[{name:"\u041E\u0431\u043E\u0438",sub:"\u044D\u0442\u0430\u0436 0",H:12,hy:8,wall:"wall",floor:"carpet",ceil:"ceil",fill:"conc",grid:[1,.86,.5],fog:[.2,.16,.06],step:4,lit:.8,view:46},{name:"\u041A\u043E\u0442\u0435\u043B\u044C\u043D\u0430\u044F",sub:"\u044D\u0442\u0430\u0436 \u22121",H:12,hy:8,wall:"brick",floor:"cfloor",ceil:"conc",fill:"conc",grid:[1,.62,.32],fog:[.1,.07,.045],step:5,lit:.5,view:40},{name:"\u0411\u0430\u0441\u0441\u0435\u0439\u043D\u044B",sub:"\u044D\u0442\u0430\u0436 \u22122",H:14,hy:11,wall:"tile",floor:"tilef",ceil:"white",fill:"tileb",grid:[.8,1,.95],fog:[.26,.36,.34],step:5,lit:.92,view:50},{name:"\u041A\u043E\u043D\u0442\u043E\u0440\u0430",sub:"\u044D\u0442\u0430\u0436 \u22123",H:12,hy:8,wall:"green",floor:"lino",ceil:"white",fill:"brickr",grid:[.86,1,.78],fog:[.11,.14,.1],step:5,lit:.62,view:44},{name:"\u0428\u0430\u0445\u0442\u0430",sub:"\u0432\u044B\u0445\u043E\u0434",H:76,hy:74,wall:"conc",floor:"plate",ceil:"conc",fill:"conc",grid:[.8,.9,1],fog:[.02,.025,.035],step:4,lit:0,view:80},{name:"\u041F\u043E\u0434\u044A\u0435\u0437\u0434",sub:"\u0441\u043D\u0430\u0440\u0443\u0436\u0438",H:14,hy:11,wall:"green",floor:"cfloor",ceil:"white",fill:"conc",grid:[1,.9,.7],fog:[.5,.55,.6],step:4,lit:1,view:90}],Ns=6,Og=(r,t,e,i)=>{let n=Ca(Rn(e,r,i,t^77)),s=new Set(e===0&&i===0?["0,0","1,0","0,1","1,1"]:[]),o={},a=(c,l,h=()=>!0)=>{o[c]=[];for(let u=0,f=0;u<l&&f<400;f++){let d=Math.floor(n()*Ns),m=Math.floor(n()*Ns);s.has(d+","+m)||f<300&&!h(d,m)||(s.add(d+","+m),o[c].push([e*Ns+d,i*Ns+m]),u++)}};return a("lift",1,(c,l)=>e||i?!0:c+l>=4&&c+l<=5),a("plan",1,(c,l)=>e||i?!0:c+l>=2&&c+l<=3),a("vend",2),a("vault",3),a("nest",2,(c,l)=>e||i||c+l>3),a("cozy",1),r===1&&a("boiler",3),r===2&&a("deep",2),r===3&&(a("hall",1),a("office",1),a("registry",1)),r!==3&&a("hall",r===0?1:0),o},xc=new Map,Bu=(r,t,e,i)=>{let n=r+":"+t+":"+e+":"+i;return xc.has(n)||xc.set(n,Og(r,t,e,i)),xc.get(n)},ln=(r,t,e,i)=>{if(r===4)return null;let n=Bu(r,t,Math.floor(e/Ns),Math.floor(i/Ns));for(let s in n)if(n[s].some(([o,a])=>o===e&&a===i))return s;return e===0&&i===0?"start":null};var ns=(r,t,e)=>Bu(r,t,0,0)[e]||[],Gu=(r,t,e,i)=>{let n=ze[r],s=n.H,o=n.hy,a=St,c=new Uint8Array(at*at*s),l=new Uint8Array(at*at*s),h=[],u=(z,W,U)=>(W*at+U)*at+z,f=(z,W,U)=>c[u(z,W,U)],d=(z,W,U,k,Z=0)=>{if(z<0||U<0||z>=at||U>=at||W<0||W>=s)return;let Q=u(z,W,U);c[Q]=k,l[Q]=Z},m=Ca(Rn(e,r+11,i,t)),y=(z,W)=>z+Math.floor(m()*(W-z+1)),g=z=>z[Math.floor(m()*z.length)];if(r===4)return Gg(c,l,d,f,m,e,i,s,t);if(r===5)return Bg(c,l,d,e,i,s);let p=ln(r,t,e,i),_=Rn(Math.floor(e/2),r,Math.floor(i/2),t^5)%100,x=C[n.wall];r===0&&_<9&&!p&&(x=C.wallr),r===1&&_%3===0&&(x=C.conc),r===1&&_%7===3&&(x=C.brickr),r===2&&_%4===1&&(x=C.tileb);let v=C[n.floor],E=C[n.ceil],S=C[n.fill];for(let z=0;z<at;z++)for(let W=0;W<at;W++){d(W,0,z,C.base);for(let U=1;U<a;U++)d(W,U,z,S);d(W,a,z,v),d(W,o,z,E),d(W,s-1,z,C.base)}let R=(z,W,U=o-1)=>{for(let k=a+1;k<=U;k++)d(z,k,W,x)},A=(z,W,U=o-1)=>{for(let k=a+1;k<=U;k++)d(z,k,W,0)},M=r===2,b=(z,W,U)=>{let k=Ca(Rn(z,U,W,t^r*991+13)),Z=ln(r,t,z,W),Q=U?ln(r,t,z,W-1):ln(r,t,z-1,W),X=new Uint8Array(at).fill(1);if(Z==="start"||Q==="start"){for(let At=4;At<13;At++)X[At]=0;return X}if(k()<(M?.5:r===1?.16:.24)){for(let At=1;At<at;At++)X[At]=At%5===0&&k()<.4?1:0;return X}let ct=k()<.45?2:1;for(let At=0;At<ct;At++){let P=M?4+Math.floor(k()*4):2+Math.floor(k()*2),kt=1+Math.floor(k()*(at-1-P));for(let zt=kt;zt<kt+P;zt++)X[zt]=0}return X},L=b(e,i,0),D=b(e,i,1),V=M||r===1;for(let z=0;z<at;z++){if(L[z])R(0,z);else if(V)for(let W=a+4;W<o;W++)d(0,W,z,x);if(D[z])R(z,0);else if(V)for(let W=a+4;W<o;W++)d(z,W,0,x)}R(0,0);let $=[],K=(z,W,U,k,Z)=>{let Q=U-z+1,X=k-W+1;if(Z>3||Q<7&&X<7||Z>1&&m()<.22)return;let ct=Q>X?!0:Q<X?!1:m()<.5,At=ct?Q:X;if(At<7)return;let P=(ct?z:W)+y(3,At-4),kt=ct?W:z,zt=ct?k:U,Bt=m()<.3?1:2,It=y(kt,zt-Bt+1),ge=m()<.12;for(let Et=kt;Et<=zt;Et++){let qt=Et>=It&&Et<It+Bt,[Me,de]=ct?[P,Et]:[Et,P];if(!qt)R(Me,de,ge?a+2:o-1);else if($.push([Me,de]),Bt===1){for(let I=a+3;I<o;I++)d(Me,I,de,x);m()<(r===3?.8:.45)&&(d(Me,a+1,de,C.door,ct?1:0),d(Me,a+2,de,C.part,0))}}ct?(K(z,W,P-1,k,Z+1),K(P+1,W,U,k,Z+1)):(K(z,W,U,P-1,Z+1),K(z,P+1,U,k,Z+1))},J=()=>{let z=new Set(["0,0"]),W=[[0,0]],U=new Set;for(;W.length;){let[k,Z]=W[W.length-1],Q=[[1,0],[-1,0],[0,1],[0,-1]].filter(([At,P])=>k+At>=0&&Z+P>=0&&k+At<5&&Z+P<5&&!z.has(k+At+","+(Z+P)));if(!Q.length){W.pop();continue}let[X,ct]=g(Q);U.add([Math.min(k,k+X),Math.min(Z,Z+ct),X?0:1].join()),z.add(k+X+","+(Z+ct)),W.push([k+X,Z+ct])}for(let k=0;k<5;k++)for(let Z=0;Z<5;Z++){let Q=1+k*3,X=1+Z*3;if(k<4&&!U.has([k,Z,0].join())&&m()>.25)for(let ct=0;ct<3;ct++)R(Q+2,X+ct);if(Z<4&&!U.has([k,Z,1].join())&&m()>.25)for(let ct=0;ct<3;ct++)R(Q+ct,X+2)}},it=(z,W,U,k,Z=a-1,Q=0)=>{for(let X=W;X<=k;X++)for(let ct=z;ct<=U;ct++)if(!f(ct,a+1,X))for(let At=a;At>a-Z;At--)d(ct,At,X,Q&&At<a?C.water:Q?C.water:0)},H=(z,W,U,k,Z=x,Q=o-1)=>{for(let X=W;X<=k;X++)for(let ct=z;ct<=U;ct++)for(let At=a+1;At<=Q;At++)d(ct,At,X,ct===z||ct===U||X===W||X===k?Z:0)},rt={n:0,e:1,s:2,w:3},j=(z,W,U,k=0,Z=a+1)=>f(z,Z,W)||!f(z,Z-1,W)?!1:(d(z,Z,W,U,k),(U===C.locker||U===C.shelf||U===C.vend||U===C.cooler||U===C.term||U===C.door)&&d(z,Z+1,W,C.part,0),!0),ut=!0,wt=z=>{for(let W=a+1;W<o;W++)for(let U=6;U<=10;U++)for(let k=6;k<=10;k++)d(k,W,U,k===6||k===10||U===6||U===10?U===10&&k>6&&k<10&&W<a+4?z?0:C.liftdoor:C.liftframe:0);for(let W=6;W<=10;W++)for(let U=6;U<=10;U++)d(U,a,W,C.liftframe),d(U,o,W,U===8&&W===8?C.gridlamp:C.liftframe);d(10,a+2,10,C.liftbtn,z?4:0)};if(p==="start")ut=!1,r===0?(H(5,5,11,11),it(2,2,14,4),it(2,12,14,14),it(2,5,4,11),it(12,5,14,11),d(7,a+2,5,x,6),d(9,a+2,11,x,3),d(5,a+2,8,x,1),j(6,6,C.table,2),j(7,7,C.chair,0),h.push(["crowbar",1,8.5,a+1.3,8.5]),j(3,3,C.box,0,2),j(13,13,C.box,0,2)):(wt(!0),j(4,5,C.box,3),j(12,9,C.locker,1));else if(p==="lift"){ut=!1,wt(!1);for(let[z,W]of[[3,3],[12,3],[3,13],[12,13]])R(z,W);j(12,8,C.box,3),r<3&&d(3,a+2,13,x===C.wall?x:f(3,a+2,13),x===C.wall?8:0)}else if(p==="vault"){ut=!1;let z=y(3,5),W=y(3,5),U=z+y(5,7),k=W+y(5,7);H(z,W,U,k),j(z+1,W+1,C.locker,2),j(z+2,W+1,C.locker,2),j(U-1,W+1,C.shelf,2),j(U-1,k-1,C.box,0),j(z+1,k-1,C.table,0),j(z+2,k-2,C.note,0),m()<.5&&j(z+1,k-2,C.lantern,0)}else if(p==="vend"){ut=!1;for(let z=0;z<3;z++)R(6+z,6);j(7,7,C.vend,2),j(6,7,C.cooler,2),j(8,7,C.box,2),j(10,10,C.chair,0)}else if(p==="plan"){ut=!1,R(8,7),R(8,8),R(7,7),R(7,8);for(let[z,W]of[[8,7],[8,8],[7,7],[7,8]])d(z,a+2,W,x===C.wall?x:C.wall,101);j(5,12,C.box,0),j(12,4,C.table,0)}else if(p==="nest"){ut=!1,K(1,1,15,15,2),j(8,8,C.nest,0)||(A(8,8),j(8,8,C.nest,0));for(let z=0;z<26;z++){let W=y(3,13),U=y(3,13);f(W,a,U)===v&&Math.hypot(W-8,U-8)<5&&d(W,a,U,C.soil)}j(6,8,C.box,1),j(10,9,C.box,3)}else if(p==="cozy"){ut=!1,H(4,4,11,11),A(7,11);for(let z=a+3;z<o;z++)d(7,z,11,x);j(7,11,C.door,0),j(5,5,C.seat,2),j(6,5,C.table,2),j(10,5,C.shelf,2),j(10,10,C.bed,0),j(5,10,C.bench,0),j(6,10,C.note,0),d(6,a+2,5,C.lantern,0)}else if(p==="boiler"){ut=!1;for(let z=5;z<=10;z++)for(let W=5;W<=10;W++){let U=W===5||W===10||z===5||z===10;for(let k=a+1;k<o;k++)d(W,k,z,U?C.corr:C.orecoal)}j(8,11,C.valve,2),d(6,a+1,11,C.gen,2);for(let z=1;z<5;z++)d(z,a+3,7,C.pipe,1);for(let z=11;z<15;z++)d(z,a+3,8,C.pipe,1);j(12,12,C.box,0),j(3,12,C.locker,3)}else if(p==="deep"){ut=!1,it(2,2,13,13,a-1,1),j(1,8,C.box,1);for(let[z,W]of[[7,7],[8,8],[7,8],[8,7]])for(let U=1;U<=a;U++)d(z,U,W,0);for(let[z,W]of[[7,7],[8,8],[7,8],[8,7]])for(let U=1;U<=a;U++)d(z,U,W,C.water);d(7,1,7,C.locker,0),d(7,2,7,C.part,0)}else if(p==="hall")ut=!1,H(2,3,13,12),A(2,7),A(2,8),j(12,7,C.term,1),j(12,5,C.locker,1),j(12,10,C.shelf,1);else if(p==="office"||p==="registry"){ut=!1,H(3,3,12,12),A(8,12);for(let z=a+3;z<o;z++)d(8,z,12,x);j(8,12,C.door,0);for(let z=4;z<12;z+=2)for(let W=a+1;W<a+4;W++)d(z,W,6,C.files),p==="registry"&&d(z,W,9,C.files);j(7,4,C.term,2),j(10,4,C.table,2),j(4,4,C.locker,2)}if(ut){let z=m();if(r===0)if(z<.42)K(1,1,15,15,0);else if(z<.58)J();else if(z<.74)for(let Z=3;Z<15;Z+=5)for(let Q=3;Q<15;Q+=5)m()<.85&&(R(Q,Z),m()<.5&&(R(Q+1,Z),R(Q,Z+1),R(Q+1,Z+1)));else if(z<.83){let Z=y(3,5),Q=y(3,5);it(Z,Q,Z+y(3,6),Q+y(3,6)),m()<.6&&j(Z+1,Q+1,C.box,0,2)}else{let Z=y(2,4);for(let Q=0;Q<Z;Q++){let X=y(2,13),ct=y(2,13),At=y(3,7),P=m()<.5;for(let kt=0;kt<At;kt++)(P?ct+kt<15:X+kt<15)&&R(P?X:X+kt,P?ct+kt:ct)}}else if(r===1){if(z<.45)J();else if(z<.75)K(1,1,15,15,0);else if(z<.88){let Q=y(2,5),X=y(2,5);it(Q,X,Q+y(4,8),X+y(2,4))}else for(let Q=4;Q<15;Q+=4)for(let X=4;X<15;X+=4)R(X,Q);let Z=a+3;if(m()<.7){let Q=y(2,13);for(let X=0;X<at;X++)f(X,Z,Q)||d(X,Z,Q,C.pipe,1)}if(m()<.5){let Q=y(2,13);for(let X=0;X<at;X++)f(Q,Z,X)||d(Q,Z,X,C.pipe,0)}for(let Q=0;Q<at;Q++)for(let X=0;X<at;X++)for(let ct=a+1;ct<o;ct++)if(f(X,ct,Q)===x){let At=ks(e*5+(X>>1),ct>>1,i*5+(Q>>1),t^31^X+Q*7>>2);At<.07?d(X,ct,Q,C.orecoal):At<.125&&d(X,ct,Q,C.oremetal)}for(let Q=0;Q<3;Q++)m()<.4&&j(y(1,14),y(1,14),C.shroom)}else if(r===2)if(z<.55){let Z=y(2,4),Q=y(2,4),X=y(9,13),ct=y(9,13);if(it(Z,Q,X,ct,y(1,3),1),m()<.4){let At=Z+X>>1;for(let P=Q;P<=ct;P++)for(let kt=1;kt<=a;kt++)d(At,kt,P,C.mosaic)}}else if(z<.8)for(let Z=3;Z<15;Z+=5)for(let Q=3;Q<15;Q+=5)for(let X=a+1;X<o;X++)d(Q,X,Z,C.mosaic);else K(1,1,15,15,1),m()<.5&&it(6,6,9,9,1,1);else if(z<.7)K(1,1,15,15,0);else for(let Z=3;Z<14;Z+=3)for(let Q=2;Q<14;Q++)if(Q!==7&&Q!==8&&!f(Q,a+1,Z))for(let X=a+1;X<a+4;X++)d(Q,X,Z,C.files);let W=[[["table",3],["chair",4],["box",5],["locker",2],["shelf",2],["cooler",1]],[["box",4],["locker",4],["shelf",4]],[["box",2],["locker",3],["chair",2]],[["table",5],["chair",5],["box",3],["shelf",2],["locker",1],["cooler",1]]][r],U=W.reduce((Z,Q)=>Z+Q[1],0),k=y(2,r===2?3:6);for(let Z=0;Z<60&&k>0;Z++){let Q=y(1,14),X=y(1,14);if(f(Q,a+1,X)||!f(Q,a,X)||f(Q,a,X)===C.water)continue;let ct=[[0,-1,0],[-1,0,1],[0,1,2],[1,0,3]].filter(([kt,zt])=>f(Q+kt,a+2,X+zt)===x&&f(Q+kt,a+1,X+zt)===x);if(!ct.length||$.some(([kt,zt])=>Math.abs(kt-Q)+Math.abs(zt-X)<2))continue;let At=m()*U,P="box";for(let kt of W)if(At-=kt[1],At<=0){P=kt[0];break}j(Q,X,C[P],[2,3,0,1][ct[0][2]])&&k--}if(r===0){for(let Z=0;Z<2;Z++)if(m()<.35){let Q=y(1,14),X=y(1,14);f(Q,a+2,X)===x&&f(Q,a+1,X)===x&&d(Q,a+2,X,x,1+y(0,7))}}}let Jt=_>=88?.06:_>=70?.4:n.lit;for(let z=0;z<at;z++)for(let W=0;W<at;W++){let U=e*at+W,k=i*at+z,Z=n.step,Q=(U%Z+Z)%Z,X=(k%Z+Z)%Z;if(Q===2&&X===2&&f(W,o,z)===E&&!f(W,o-1,z)){let ct=p==="start"||p==="plan"||ks(U,1,k,t^3)<(p==="vault"?.2:Jt);if(d(W,o,z,ct?C.gridlamp:C.deadlamp),r===2&&ct)for(let[At,P]of[[1,0],[0,1],[1,1]])f(W+At,o,z+P)===E&&W+At<at&&z+P<at&&d(W+At,o,z+P,C.gridlamp)}}if(s-1-o>2){for(let z=y(0,3);z>0;z--){let W=y(1,14);for(let U=0;U<at;U++)m()<.92&&d(U,o+1,W,C.pipe,1)}m()<.16&&d(y(2,13),o+1,y(2,13),C.box,y(0,3)),m()<.08&&d(y(2,13),o+1,y(2,13),C.shroom,0)}return{b:c,m:l,drops:h}},Bg=(r,t,e,i,n,s)=>{let o=i===0&&n===0,a=St+1;for(let c=0;c<s;c++)for(let l=0;l<at;l++)for(let h=0;h<at;h++){let u=h<4||h>11||l<3||l>13;e(h,c,l,!o||c===0||c>11?C.base:u?c<St+1?C.conc:c<(l<8?St+5:St+3)?C.green:C.white:c<St?C.conc:c===St?C.cfloor:c===11?C.white:0)}if(!o)return{b:r,m:t,drops:[]};for(let c=4;c<12;c++){e(c,a,9,C.stair,2),e(c,a,8,C.conc),e(c,a,7,C.conc),e(c,a+1,7,C.stair,2);for(let l=3;l<7;l++)e(c,a,l,C.conc),e(c,a+1,l,C.cfloor)}for(let c=6;c<10;c++)for(let l=St+4;l<St+7;l++)e(c,l,2,c===7&&l!==St+5?C.glass:C.glass),e(c,l,1,C.exitlight);for(let c=6;c<10;c++)e(c,St+3,3,C.corr);return e(3,St+3,5,0),e(3,St+4,5,0),e(3,St+3,5,C.home,1),e(3,St+4,5,C.part),e(11,St+3,4,C.chair,3),e(11,a,12,C.box,3),e(4,a,12,C.shroom),e(8,11,11,C.gridlamp),e(8,St,12,C.hatch),e(5,St+2,5,C.carpet),{b:r,m:t,drops:[]}},Gg=(r,t,e,i,n,s,o,a,c)=>{let l=[],h=s===0&&o===0;for(let u=0;u<a;u++)for(let f=0;f<at;f++)for(let d=0;d<at;d++){let m=d<1||f<1||d>14||f>14;e(d,u,f,!h||u===0||m?C.base:u===St?C.plate:u<St?C.conc:u===a-1?C.base:0)}if(!h)return{b:r,m:t,drops:l};for(let u=St+4;u<a-6;u+=5){let f=Math.floor(u/5)%4,d=4+Math.floor(n()*4),m=1+Math.floor(n()*8),y=2;for(let _=m;_<m+d;_++)for(let x=0;x<y;x++){let[v,E]=[[_,1+x],[14-x,_],[_,14-x],[1+x,_]][f];e(v,u,E,C.plank)}let[g,p]=[[m+1,1],[14,m+1],[m+1,14],[1,m+1]][f];e(g,u+1,p,u%2?C.box:C.lantern,0)}for(let u=6;u<=9;u++)for(let f=6;f<=9;f++)e(f,a-2,u,C.exitlight);return{b:r,m:t,drops:l}},Hg=[[["board",3,1,4],["scrap",3,1,3],["wire",2,1,2],["cloth",1,1,3],["paper",1,1,3],["battery",2,1,1],["can",1.4,1,1],["water",1.8,1,1],["token",2,1,2],["staple",1,4,10],["tube",.8,1,2],["spore",.5,1,2]],[["coal",4,2,5],["scrap",4,2,5],["wire",2,1,3],["battery",2,1,2],["can",1.4,1,1],["water",1,1,1],["token",2,1,3],["staple",2,6,14],["spore",1,1,2]],[["tube",2,1,3],["scrap",2,1,4],["cloth",3,1,4],["battery",2,1,2],["can",1.5,1,1],["water",3,1,2],["token",2.5,1,3],["staple",2,6,14],["fish",.7,1,1]],[["paper",3,2,6],["wire",3,1,4],["scrap",2,2,4],["battery",2.5,1,2],["can",1.5,1,1],["water",1.5,1,1],["token",3,1,4],["staple",3,8,18],["board",2,2,5]],[["plank",6,6,12],["can",1,1,1],["water",1,1,1],["staple",1,6,12]]],Ia=(r,t,e,i,n,s)=>{let o=Ca(Rn(e,i,n,t^20907)),a=Hg[r],c=a.reduce((u,f)=>u+f[1],0),l={},h=(s?3:1)+Math.floor(o()*2.4);for(let u=0;u<h;u++){let f=o()*c;for(let[d,m,y,g]of a)if(f-=m,f<=0){l[d]=(l[d]||0)+y+Math.floor(o()*(g-y+1));break}}return l};var Vu=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],vc=[[0,0,-1],[0,0,1],[1,0,0],[1,0,0],[1,0,0],[-1,0,0]],_c=[[0,1,0],[0,1,0],[0,0,-1],[0,0,1],[0,1,0],[0,1,0]],Oi=new Uint8Array(256),Vg=new Uint8Array(256);Ct.forEach(r=>{Oi[r.id]=r.opaque&&r.id?1:0,Vg[r.id]=r.clear?1:0});var Sr=class{constructor(t){this.n=0,this.cap=t,this.pos=new Float32Array(t*12),this.uvl=new Float32Array(t*12),this.dat=new Uint8Array(t*16),this.lit=new Uint8Array(t*16),this.tin=new Uint8Array(t*16),this.flip=new Uint8Array(t)}grow(){for(let[t,e]of[["pos",12],["uvl",12],["dat",16],["lit",16],["tin",16],["flip",1]]){let i=this[t];this[t]=new i.constructor(this.cap*2*e),this[t].set(i)}this.cap*=2}geo(){let t=new Se,e=this.n*4;t.setAttribute("position",new Kt(this.pos.slice(0,e*3),3)),t.setAttribute("uvl",new Kt(this.uvl.slice(0,e*3),3)),t.setAttribute("dat",new Kt(this.dat.slice(0,e*4),4)),t.setAttribute("lit",new Kt(this.lit.slice(0,e*4),4,!0)),t.setAttribute("tin",new Kt(this.tin.slice(0,e*4),4,!0));let i=e>65535?new Uint32Array(this.n*6):new Uint16Array(this.n*6);for(let n=0;n<this.n;n++){let s=n*4,o=n*6;this.flip[n]?(i[o]=s+1,i[o+1]=s+2,i[o+2]=s+3,i[o+3]=s+1,i[o+4]=s+3,i[o+5]=s):(i[o]=s,i[o+1]=s+1,i[o+2]=s+2,i[o+3]=s,i[o+4]=s+2,i[o+5]=s+3)}return t.setIndex(new Kt(i,1)),t}},Pa=new Sr(6e3),La=new Sr(1e3),Wg={},Xg=r=>Wg[r]||=[1,3,5].map(t=>parseInt(r.slice(t,t+2),16)),Da=[0,1,1,0],Ua=[0,0,1,1],Hu=(r,t,e)=>r===0?[t,e]:r===1?[e,16-t]:r===2?[16-t,16-e]:[16-e,t],zs=(r,t)=>{let e=Hu(t,r[0],r[2]),i=Hu(t,r[3],r[5]);return[Math.min(e[0],i[0]),r[1],Math.min(e[1],i[1]),Math.max(e[0],i[0]),r[4],Math.max(e[1],i[1])]},qg=[5,1,4,0],Wu=(r,t,e,i,n,s,o,a,c=0)=>{for(let l of t){let[h,u,f,d,m,y]=zs(l.b,e),g=Xg(l.tint);for(let p=0;p<6;p++){r.n>=r.cap&&r.grow();let _=typeof l.tex=="string"?l.tex:p===2?l.tex.top:p===3?l.tex.bottom:p===qg[e]&&l.tex.front?l.tex.front:l.tex.side,x=uc[_],v=Vu[p],E=vc[p],S=_c[p],R=r.n*4;for(let A=0;A<4;A++){let M=Da[A],b=Ua[A],L=v[0]?v[0]>0?d:h:E[0]*(M*2-1)+S[0]*(b*2-1)>0?d:h,D=v[1]?v[1]>0?m:u:S[1]*(b*2-1)>0?m:u,V=v[2]?v[2]>0?y:f:E[2]*(M*2-1)+S[2]*(b*2-1)>0?y:f,$=R+A,K=i+L/16,J=n+D/16,it=s+V/16;r.pos[$*3]=K,r.pos[$*3+1]=J,r.pos[$*3+2]=it;let H,rt;o&&p!==2&&p!==3?(H=M,rt=1-b):(H=p===0?1-V/16:p===1?V/16:p===5?1-L/16:L/16,rt=p===2?V/16:p===3?1-V/16:1-D/16),r.uvl[$*3]=H,r.uvl[$*3+1]=rt,r.uvl[$*3+2]=x,r.dat[$*4]=p,r.dat[$*4+1]=255-(D<.5&&p!==2?50:0),r.dat[$*4+2]=l.glow||c,r.dat[$*4+3]=0,r.tin[$*4]=g[0],r.tin[$*4+1]=g[1],r.tin[$*4+2]=g[2],r.tin[$*4+3]=255,a&&a(K+v[0]*.06,J+v[1]*.06,it+v[2]*.06,r.lit,$*4)}r.flip[r.n++]=0}}},xi=(r,t=0,e=0)=>{let i=new Sr(r.length*6+6);return Wu(i,r,e,-.5,-.5,-.5,t,null),i.geo()},bc=r=>{let t=Ct[r],e={meta:0,h:.5,low:0,high:0,id:r},i=n=>t.face?t.face(n,e):t.tex;return[{b:[0,0,0,16,16,16],tex:{side:i(1),top:i(2),bottom:i(3)},tint:"#ffffff",glow:t.glow}]},Mc=Array.from({length:16},()=>({a:new Int32Array(4096),n:0})),ss=(r,t)=>{let e=Mc[r];if(e.n>=e.a.length){let i=new Int32Array(e.a.length*2);i.set(e.a),e.a=i}e.a[e.n++]=t},Os=class{constructor(t,e,i,n,s){Object.assign(this,{floor:t,seed:e,F:ze[t],H:ze[t].H,edits:i,mats:n,scene:s}),this.chunks=new Map,this.group=new Ve,s.add(this.group),this.drops=[],this.vers=0,this.gone=new Set}key(t,e){return(t+5e3)*1e4+e+5e3}chunk(t,e,i=!0){let n=this.key(t,e),s=this.chunks.get(n);if(!s&&i){let o=Gu(this.floor,this.seed,t,e);s={cx:t,cz:e,k:n,b:o.b,m:o.m,l:new Uint8Array(at*at*this.H*4),lit:!1,mesh:null,wet:null,dirty:!0};let a=this.edits[t+","+e];if(a)for(let c in a)s.b[c]=a[c][0],s.m[c]=a[c][1];if(this.chunks.set(n,s),o.drops.length)for(let c of o.drops)this.drops.push([c[0],c[1],c[2]+t*at,c[3],c[4]+e*at,t+","+e+":"+c[0]]);this.onchunk?.(s)}return s}get(t,e,i){return e<0||e>=this.H?C.base:this.chunk(t>>4,i>>4).b[(e*at+(i&15))*at+(t&15)]}meta(t,e,i){return e<0||e>=this.H?0:this.chunk(t>>4,i>>4).m[(e*at+(i&15))*at+(t&15)]}def(t,e,i){return Ct[this.get(t,e,i)]}opaque(t,e,i){return Oi[this.get(t,e,i)]===1}set(t,e,i,n,s=0,o=!0){if(e<0||e>=this.H)return;let a=this.chunk(t>>4,i>>4),c=(e*at+(i&15))*at+(t&15),l=a.b[c],h=a.m[c];if(l===n&&h===s)return;a.b[c]=n,a.m[c]=s,o&&((this.edits[a.cx+","+a.cz]||={})[c]=[n,s]),this.vers++;let u=Ct[l],f=Ct[n],d=u.lightf?u.lightf(h):u.light,m=f.lightf?f.lightf(s):f.light;if(Oi[l]!==Oi[n]||(d||m?JSON.stringify(d)!==JSON.stringify(m):!1)||u.grid!==f.grid){this.dirtyLight=this.dirtyLight||[1e9,1e9,-1e9,-1e9];let p=this.dirtyLight;p[0]=Math.min(p[0],t-14>>4),p[1]=Math.min(p[1],i-14>>4),p[2]=Math.max(p[2],t+14>>4),p[3]=Math.max(p[3],i+14>>4)}for(let g=-1;g<=1;g++)for(let p=-1;p<=1;p++){let _=this.chunk(t+g>>4,i+p>>4,!1);_&&(_.dirty=!0)}this.onset?.(t,e,i,l,n,h,s)}light(t,e,i,n){if(t=Math.floor(t),e=Math.floor(e),i=Math.floor(i),e<0||e>=this.H)return n[0]=n[1]=n[2]=n[3]=0,n;let s=this.chunk(t>>4,i>>4,!1);if(!s||!s.lit)return n[0]=n[1]=n[2]=n[3]=0,n;let o=((e*at+(i&15))*at+(t&15))*4;for(let a=0;a<4;a++)n[a]=s.l[o+a];return n}relight(t,e,i,n){let s=this.H,o=t-1,a=e-1,c=i-t+3,l=n-e+3,h=c*at,u=l*at,f=h*u*s;(!this.op||this.op.length<f)&&(this.op=new Uint8Array(f),this.lv=new Uint8Array(f));let d=this.op,m=this.lv,y=[[],[],[],[]];for(let p=0;p<l;p++)for(let _=0;_<c;_++){let x=this.chunk(o+_,a+p);for(let v=0;v<s;v++)for(let E=0;E<at;E++){let S=(v*at+E)*at,R=(v*u+p*at+E)*h+_*at;for(let A=0;A<at;A++,S++,R++){let M=x.b[S];if(d[R]=Oi[M],!M)continue;let b=Ct[M];b.grid&&y[3].push(R,b.grid);let L=b.lightf?b.lightf(x.m[S]):b.light;if(L)for(let D=0;D<3;D++)L[D]&&y[D].push(R,L[D])}}}let g=h*u;for(let p=0;p<4;p++){let _=y[p];if(_.length){m.fill(0,0,f);for(let x=0;x<_.length;x+=2)m[_[x]]<_[x+1]&&(m[_[x]]=_[x+1],ss(_[x+1],_[x]));for(let x=15;x>1;x--){let v=Mc[x];for(let E=0;E<v.n;E++){let S=v.a[E];if(m[S]!==x)continue;let R=S%h,A=S/g|0,M=S%g/h|0,b=x-1;R<h-1&&!d[S+1]&&m[S+1]<b&&(m[S+1]=b,ss(b,S+1)),R>0&&!d[S-1]&&m[S-1]<b&&(m[S-1]=b,ss(b,S-1)),M<u-1&&!d[S+h]&&m[S+h]<b&&(m[S+h]=b,ss(b,S+h)),M>0&&!d[S-h]&&m[S-h]<b&&(m[S-h]=b,ss(b,S-h)),A<s-1&&!d[S+g]&&m[S+g]<b&&(m[S+g]=b,ss(b,S+g)),A>0&&!d[S-g]&&m[S-g]<b&&(m[S-g]=b,ss(b,S-g))}v.n=0}Mc[1].n=0}for(let x=1;x<l-1;x++)for(let v=1;v<c-1;v++){let E=this.chunk(o+v,a+x);for(let S=0;S<s;S++)for(let R=0;R<at;R++){let A=(S*at+R)*at*4+p,M=(S*u+x*at+R)*h+v*at;for(let b=0;b<at;b++,A+=4,M++)E.l[A]=_.length?m[M]*17:0}E.lit=!0,E.dirty=!0}}}build(t){let e=this.H,i=18,n=this.pb||=new Uint8Array(i*i*80),s=this.pl||=new Uint8Array(i*i*80*4);for(let g=-1;g<=at;g++)for(let p=-1;p<=at;p++){let _=p<0||g<0||p>=at||g>=at?this.chunk(t.cx+(p>>4),t.cz+(g>>4)):t,x=p&15,v=g&15;for(let E=0;E<e;E++){let S=(E*at+v)*at+x,R=(E*i+g+1)*i+p+1;n[R]=_.b[S];let A=S*4,M=R*4;s[M]=_.l[A],s[M+1]=_.l[A+1],s[M+2]=_.l[A+2],s[M+3]=_.l[A+3]}}let o=[1,-1,i*i,-i*i,i,-i],a=vc.map(g=>g[0]+g[1]*i*i+g[2]*i),c=_c.map(g=>g[0]+g[1]*i*i+g[2]*i);Pa.n=0,La.n=0;let l=t.cx*at,h=t.cz*at,u=5,f=this.F.hy-1,d=(g,p,_,x,v)=>{let E=g-l+.5,S=p-.5,R=_-h+.5,A=Math.floor(E),M=Math.floor(S),b=Math.floor(R),L=0,D=0,V=0,$=0,K=0;for(let J=0;J<8;J++){let it=A+(J&1),H=M+(J>>1&1),rt=b+(J>>2);if(it<0||rt<0||it>=i||rt>=i||H<0||H>=e)continue;let j=(H*i+rt)*i+it;if(Oi[n[j]])continue;let ut=(J&1?E-A:1-E+A)*(J>>1&1?S-M:1-S+M)*(J>>2?R-b:1-R+b)+.001;L+=ut,D+=s[j*4]*ut,V+=s[j*4+1]*ut,$+=s[j*4+2]*ut,K+=s[j*4+3]*ut}L?(x[v]=D/L,x[v+1]=V/L,x[v+2]=$/L,x[v+3]=K/L):x[v]=x[v+1]=x[v+2]=x[v+3]=0},m={meta:0,h:0,low:!1,high:!1,above:0,id:0},y=null;for(let g=0;g<e;g++)for(let p=0;p<at;p++)for(let _=0;_<at;_++){let x=(g*i+p+1)*i+_+1,v=n[x];if(!v)continue;let E=Ct[v],S=t.m[(g*at+p)*at+_];if(v===C.water){if(n[x+o[2]]!==C.water){let A=La;A.n>=A.cap&&A.grow();for(let M=0;M<4;M++){let b=A.n*4+M,L=Da[M],D=1-Ua[M];A.pos.set([l+_+L,g+.82,h+p+D],b*3),A.uvl.set([L,D,0],b*3),A.dat.set([2,255,0,1],b*4),A.tin.set([255,255,255,255],b*4),d(l+_+L,g+1.1,h+p+D,A.lit,b*4)}A.flip[A.n++]=0}continue}if(E.model){let A=0;if(E.link)for(let M=0;M<6;M++){let b=Ct[n[x+o[M]]],L=b.id===C.part?n[x+o[M]-i*i]:b.id;Ct[L][E.link]&&(A|=1<<[0,1,4,5,2,3][M])}Wu(Pa,E.model(S,A),E.link?0:S&3,l+_,g,h+p,E.stretch,d);continue}m.meta=S,m.id=v,m.low=g===u,m.high=g===f,m.above=n[x+o[2]],m.h=ks(l+_,g,h+p,9);let R=E.clear&&v!==C.cage?La:Pa;for(let A=0;A<6;A++){let M=n[x+o[A]];if(Oi[M]||E.clear&&M===v||g===0&&A===3||g===e-1&&A===2)continue;R.n>=R.cap&&R.grow();let b=A===2?2:A===3?3:1,L=uc[E.face?E.face(b,m):E.tex],D=Vu[A],V=vc[A],$=_c[A],K=x+o[A],J=R.n*4,it=0,H=0;for(let rt=0;rt<4;rt++){let j=Da[rt]?1:-1,ut=Ua[rt]?1:-1,wt=J+rt;R.pos[wt*3]=l+_+.5+(D[0]+V[0]*j+$[0]*ut)*.5,R.pos[wt*3+1]=g+.5+(D[1]+V[1]*j+$[1]*ut)*.5,R.pos[wt*3+2]=h+p+.5+(D[2]+V[2]*j+$[2]*ut)*.5,R.uvl[wt*3]=Da[rt],R.uvl[wt*3+1]=1-Ua[rt],R.uvl[wt*3+2]=L;let Jt=K+a[A]*j,z=K+c[A]*ut,W=Jt+c[A]*ut,U=Oi[n[Jt]]||0,k=Oi[n[z]]||0,Z=Oi[n[W]]||0,Q=U&&k?0:3-U-k-Z,X=1,ct=s[K*4],At=s[K*4+1],P=s[K*4+2],kt=s[K*4+3];U||(X++,ct+=s[Jt*4],At+=s[Jt*4+1],P+=s[Jt*4+2],kt+=s[Jt*4+3]),k||(X++,ct+=s[z*4],At+=s[z*4+1],P+=s[z*4+2],kt+=s[z*4+3]),!Z&&!(U&&k)&&(X++,ct+=s[W*4],At+=s[W*4+1],P+=s[W*4+2],kt+=s[W*4+3]),R.lit[wt*4]=ct/X,R.lit[wt*4+1]=At/X,R.lit[wt*4+2]=P/X,R.lit[wt*4+3]=kt/X,R.dat[wt*4]=A,R.dat[wt*4+1]=[90,150,205,255][Q],R.dat[wt*4+2]=E.glow,R.dat[wt*4+3]=0,R.tin[wt*4]=R.tin[wt*4+1]=R.tin[wt*4+2]=R.tin[wt*4+3]=255,rt===0||rt===2?it+=Q:H+=Q}R.flip[R.n++]=H>it?1:0}}for(let[g,p,_]of[["mesh",Pa,this.mats.solid],["wet",La,this.mats.clear]]){if(t[g]&&(this.group.remove(t[g]),t[g].geometry.dispose(),t[g]=null),!p.n)continue;let x=p.geo();x.boundingSphere=new Ii(new B(l+8,e/2,h+8),Math.hypot(8,8,e/2));let v=new jt(x,_);v.matrixAutoUpdate=!1,g==="wet"&&(v.renderOrder=5,v.layers.set(1)),this.group.add(v),t[g]=v}t.dirty=!1}stream(t,e,i=5,n=3){let s=performance.now(),o=Math.floor(t/at),a=Math.floor(e/at);if(this.dirtyLight){let l=this.dirtyLight;this.dirtyLight=null;let h=Math.max(l[0],o-n),u=Math.max(l[1],a-n),f=Math.min(l[2],o+n),d=Math.min(l[3],a+n);h<=f&&u<=d&&this.relight(h,u,f,d);for(let m of this.chunks.values())m.cx>=l[0]&&m.cx<=l[2]&&m.cz>=l[1]&&m.cz<=l[3]&&(m.cx<h||m.cx>f||m.cz<u||m.cz>d)&&(m.lit=!1)}let c=0;if(!this.ring||this.ringR!==n){this.ringR=n,this.ring=[];for(let l=-n;l<=n;l++)for(let h=-n;h<=n;h++)this.ring.push([l,h,l*l+h*h]);this.ring.sort((l,h)=>l[2]-h[2])}for(let[l,h,u]of this.ring){let f=this.chunk(o+l,a+h);if(f.lit&&!f.dirty)continue;let d=performance.now()-s>i;if(d&&!(u<=1&&f.mesh)){c++;continue}d&&(c++,u>0)||(f.lit||this.relight(f.cx,f.cz,f.cx,f.cz),f.dirty&&this.build(f))}if(this.chunks.size>(2*n+7)**2){for(let[l,h]of this.chunks)if(Math.max(Math.abs(h.cx-o),Math.abs(h.cz-a))>n+2){for(let u of["mesh","wet"])h[u]&&(this.group.remove(h[u]),h[u].geometry.dispose());this.chunks.delete(l),this.offchunk?.(h)}}return c}dispose(){for(let t of this.chunks.values())for(let e of["mesh","wet"])t[e]&&t[e].geometry.dispose();this.scene.remove(this.group),this.chunks.clear()}boxes(t,e,i,n){let s=this.get(t,e,i);if(!s)return;let o=Ct[s];if(!o.solid||o.col==="none"||s===C.part)return;let a=this.meta(t,e,i);if(o.colf){let c=o.colf(a);c&&n.push(this.shift(zs(c,a&3),t,e,i));return}if(o.col){n.push(this.shift(o.link?o.col:zs(o.col,a&3),t,e,i));return}n.push([t,e,i,t+1,e+1,i+1])}shift(t,e,i,n){return[e+t[0]/16,i+t[1]/16,n+t[2]/16,e+t[3]/16,i+t[4]/16,n+t[5]/16]}hull(t,e,i){let n=this.get(t,e,i),s=Ct[n],o=this.meta(t,e,i);if(!s.model)return[t,e,i,t+1,e+1,i+1];if(s.colf){let l=s.colf(o)||[0,0,0,2.5,32,16];return this.shift(zs(l,o&3),t,e,i)}if(s.col&&s.col!=="none")return this.shift(s.link?s.col:zs(s.col,o&3),t,e,i);let a=s.model(o,0),c=[16,16,16,0,0,0];for(let{b:l}of a)for(let h=0;h<3;h++)c[h]=Math.min(c[h],l[h]),c[h+3]=Math.max(c[h+3],l[h+3]);if(!a.length)return[t,e,i,t+1,e+1,i+1];for(let l of[0,2])c[l+3]-c[l]<5&&(c[l]-=1.5,c[l+3]+=1.5);return c[4]-c[1]<3&&(c[4]+=2),this.shift(zs(c,o&3),t,e,i)}base(t,e,i){return this.get(t,e,i)===C.part?[t,e-1,i]:[t,e,i]}ray(t,e,i,n){let s=Math.floor(t.x),o=Math.floor(t.y),a=Math.floor(t.z),c=[Math.sign(e.x),Math.sign(e.y),Math.sign(e.z)],l=[Math.abs(1/e.x),Math.abs(1/e.y),Math.abs(1/e.z)],h=[(c[0]>0?s+1-t.x:t.x-s)*l[0],(c[1]>0?o+1-t.y:t.y-o)*l[1],(c[2]>0?a+1-t.z:t.z-a)*l[2]].map(f=>Number.isNaN(f)?1/0:f),u=0;for(;u<=i;){let f=this.get(s,o,a);if(f&&(f!==C.water||n)){let[m,y,g]=this.base(s,o,a),p=f===C.water?[s,o,a,s+1,o+.82,a+1]:this.hull(m,y,g),_=0,x=i,v=1,E=0,S=[t.x,t.y,t.z],R=[e.x,e.y,e.z],A=!0;for(let M=0;M<3;M++){let b=(p[M]-S[M])/R[M],L=(p[M+3]-S[M])/R[M];if(Math.abs(R[M])<1e-9){(S[M]<p[M]||S[M]>p[M+3])&&(A=!1);continue}let D=-1;b>L&&([b,L]=[L,b],D=1),b>_&&(_=b,v=M,E=D),x=Math.min(x,L)}if(A&&_<=x&&_<=i){let M=[0,0,0];return M[v]=E,{x:m,y,z:g,id:this.get(m,y,g),n:M,t:_,cx:s,cy:o,cz:a}}}let d=h[0]<h[1]?h[0]<h[2]?0:2:h[1]<h[2]?1:2;u=h[d],h[d]+=l[d],d===0?s+=c[0]:d===1?o+=c[1]:a+=c[2]}return null}see(t,e,i,n,s,o){let a=Math.hypot(n-t,s-e,o-i),c=Math.ceil(a*3);for(let l=1;l<c;l++)if(this.opaque(Math.floor(t+(n-t)*l/c),Math.floor(e+(s-e)*l/c),Math.floor(i+(o-i)*l/c)))return!1;return!0}};var Bi={tenant:[["body",null,[0,1.3,-0],0,3385,3238],["neck1","body",[0,1.36,.3],87128,132,260],["neck2","neck1",[0,1.68,.4],91328,132,260],["head","neck2",[0,1.92,.58],95528,6700,3924],["jawR","head",[-.06,1.86,.64],253072,420,356],["jawL","head",[.06,1.86,.64],263608,420,356],["a","*",[0,.74,0],274144,152,300],["b","*",[0,.78,0],278984,142,280],["c","*",[0,.74,0],283504,236,440]],dust:[["body",null,[0,.19,-0],290864,5502,4812],["legFR","body",[-.06,.1,.05],429776,82,160],["legBR","body",[-.06,.1,-.05],432376,82,160],["legFL","body",[.06,.1,.05],434976,82,160],["legBL","body",[.06,.1,-.05],437576,82,160]],listener:[["body",null,[0,1.3,-0],440176,2314,4588],["head","body",[0,1.72,-0],513984,2470,2332],["a","*",[0,.52,0],577376,152,300],["b","*",[0,.62,0],582216,152,300],["c","*",[0,.56,0],587056,232,460],["d","*",[0,.5,0],594456,102,200],["e","*",[0,.55,0],597696,102,200],["f","*",[0,.6,0],600936,152,200]],swimmer:[["body",null,[0,1.3,-0],605176,1472,1488],["head","body",[0,1.5,.01],643544,1807,1830],["jaw","head",[0,1.7,.03],690664,102,200],["t0","*",[0,.27,0],693904,119,230],["t1","*",[0,.27,0],697664,119,230],["t2","*",[0,.27,0],701424,119,230],["t3","*",[0,.27,0],705184,117,230],["t4","*",[0,.27,0],708904,119,230],["t5","*",[0,.27,0],712664,4583,1718],["a","*",[0,.46,0],814632,102,200],["b","*",[0,.5,0],817872,102,200],["c","*",[0,.44,0],821112,326,600]],boss:[["body",null,[0,1.8,-0],831232,5882,3492],["neck1","body",[0,2.24,-.02],969824,117,230],["neck2","neck1",[0,2.42,-.02],973544,117,230],["neck3","neck2",[0,2.6,-.02],977264,117,230],["head","neck3",[0,2.78,-.02],980984,4608,1536],["a","*",[0,1,0],1082360,142,280],["b","*",[0,1.12,0],1086880,142,280],["c","*",[0,1.05,0],1091400,234,460],["d","*",[0,.62,0],1098840,121,238],["e","*",[0,.62,0],1102688,122,240],["f","*",[0,.5,0],1106568,426,800]],stool:[["body",null,[0,.5,-0],1119888,5036,3004],["jaw","body",[0,.56,-.24],1238632,466,288],["a","*",[0,.3,0],1249680,258,452],["b","*",[0,.34,0],1257552,67,130],["c","*",[0,.32,0],1259672,142,260]],paper:[["a","*",[0,.5,0],1264072,92,180],["b","*",[0,.56,0],1266992,92,180],["c","*",[0,.5,0],1269912,308,560]],queue:[["s0","*",[0,.44,0],1279432,413,750],["s1","*",[0,.44,0],1292192,421,750],["s2","*",[0,.44,0],1305112,421,750],["s3","*",[0,.44,0],1318032,421,750],["s4","*",[0,.44,0],1330952,413,750],["s5","*",[0,.44,0],1343712,421,750],["head","*",[0,.1,0],1356632,5368,4852],["a","*",[0,.62,0],1493104,97,190],["b","*",[0,.68,0],1496184,265,478]]};var Pe=(r=0,t=0,e=0)=>new B(r,t,e),Oe=(r,t,e,i,n,s,o={})=>({seg:r,hip:[t,e,i],rest:[n,s],w:1,up:[0,1,0],out:.5,...o}),ei=r=>[r(-1),r(1)].flat(),Gs={tenant:{thr:.5,dur:.2,lift:.34,fps:15,weight:.5,drop:.62,limbs:[...ei(r=>Oe("abc",r*.2,1.38,.22,r*.66,.82,{g:r>0?0:1})),...ei(r=>Oe("abc",r*.15,1.06,-.32,r*.7,-.78,{g:r>0?1:0,out:.8})),Oe("abc",.03,1.45,.02,.5,-.15,{ceil:1,g:2,up:[0,.2,0],out:1.2}),...ei(r=>Oe("abc",r*.13,1.3,.3,r*.3,.7,{arm:1,k:.62,side:r,hang:[r*.24,.85,.62],up:[0,-.6,0],out:1}))]},listener:{thr:.55,dur:.34,lift:.42,fps:0,weight:1.15,drop:.5,limbs:[Oe("abc",0,1.02,.14,0,.72,{g:0}),...ei(r=>Oe("abc",r*.16,1.02,-.08,r*.66,-.42,{g:r>0?1:2})),...ei(r=>Oe("def",r*.27,1.5,.06,r*.62,1.25,{g:3+(r>0),w:.12,thr:.26,dur:.13,lift:.3,tap:1,out:1}))]},boss:{thr:.8,dur:.42,lift:.5,fps:0,weight:1.6,drop:.7,limbs:[...ei(r=>Oe("abc",r*.2,1.52,.1,r*1.05,.95,{g:r>0?0:1,out:.75})),...ei(r=>Oe("abc",r*.2,1.52,-.1,r*1.05,-.9,{g:r>0?1:0,out:.75})),...ei(r=>Oe("def",r*.42,2.12,.02,r*.4,1,{arm:1,side:r,hang:[r*.62,.8,.4],up:[0,-.5,-.6],out:.8}))]},swimmer:{thr:9,dur:.3,lift:.2,fps:0,weight:0,drop:0,tail:6,limbs:[...ei(r=>Oe("abc",r*.19,1.44,0,0,0,{arm:1,side:r,hang:[r*.7,1.2,.3],up:[0,-.3,-.5],out:1,sway:.22})),...ei(r=>Oe("abc",r*.15,1.14,0,0,0,{arm:1,side:r,k:.85,hang:[r*.75,.75,.1],up:[0,.5,-.5],out:1,sway:.3}))]},stool:{thr:.2,dur:.09,lift:.16,fps:18,weight:.1,drop:.12,rise:.14,limbs:[[-1,-1,0],[1,1,0],[-1,1,1],[1,-1,1]].map(([r,t,e])=>Oe("abc",r*.24,.4,t*.24,r*.46,t*.46,{g:e,out:1.1}))},paper:{thr:.4,dur:.12,lift:.24,fps:12,weight:.15,drop:0,limbs:[...ei(r=>Oe("abc",r*.46,.5,0,r*.82,.45,{g:r>0?0:1,out:1})),...ei(r=>Oe("abc",r*.46,.95,0,r*.95,-.5,{g:r>0?1:0,out:1})),...ei(r=>Oe("abc",r*.46,1.6,0,r*.5,.9,{arm:1,side:r,hang:[r*.75,1.5,.55],up:[0,.4,0],out:1}))]},queue:{thr:.42,dur:.13,lift:.22,fps:16,weight:.22,drop:.1,chain:6,limbs:Array.from({length:6},(r,t)=>ei(e=>Oe("ab",e*(.2-t*.012),0,0,e*(.58-t*.03),0,{on:t,g:(t+(e>0))%2,k:1-t*.05,out:1.2,...t===0?{arm:1,side:e,hang:[e*.4,.9,.75],up:[0,.6,0]}:{}}))).flat()}},$g=.43,Yu={},$u=r=>{for(let t in Gs){let e=[],i={},n={};Bi[t].forEach(([x,v,E],S)=>{(v==="*"?n:i)[x]={i:S,pos:E,up:v}});let s=[];for(let x in i)i[x].b=s.length,s.push(x),e.push([i[x].i,i[x].b,1]);let o=Object.keys(n).filter(x=>!/^[a-f]$/.test(x)),a={};for(let x of o)a[x]=s.length,s.push(x),e.push([n[x].i,a[x],1]);let c=Gs[t].limbs.map(x=>{let v=x.k||1,E={...x,len:[],b:[]};for(let S of x.seg)E.len.push(n[S].pos[1]*v),E.b.push(s.length),e.push([n[S].i,s.length,v]),s.push(S);return E.all=E.len.reduce((S,R)=>S+R,0),E}),l=0,h=0;for(let[x]of e)l+=Bi[t][x][4],h+=Bi[t][x][5];let u=new Float32Array(l*3),f=new Int8Array(l*4),d=new Uint8Array(l*4),m=new Uint8Array(l),y=new(l>65535?Uint32Array:Uint16Array)(h*3),g=0,p=0;for(let[x,v,E]of e){let S=r[t][Bi[t][x][0]],R=S.p.length/3;for(let A=0;A<S.p.length;A++)u[g*3+A]=S.p[A]*E;f.set(S.n,g*4),d.set(S.c,g*4),m.fill(v,g,g+R);for(let A=0;A<S.i.length;A++)y[p+A]=S.i[A]+g;g+=R,p+=S.i.length}let _=new Se;_.setAttribute("position",new Kt(u,3)),_.setAttribute("normal",new Kt(f,4,!0)),_.setAttribute("color",new Kt(d,4,!0)),_.setAttribute("bone",new Kt(m,1)),_.setIndex(new Kt(y,1)),Yu[t]={g:_,core:i,sb:a,limbs:c,n:s.length}}},Fa=new me,Bs=new me,Er=new Si,Na=new gi,Xu=Pe(1,1,1),Ce=Pe(),Gi=Pe(),ii=Pe(),wc=Pe(),Cn=Pe(),cn=Pe(),ka=Pe(),Ie=Pe(),hi=Pe(),ui=Pe(),Ye=[Pe(),Pe(),Pe(),Pe()],qu=(r,t,e)=>{let i=e.elements,n=t*12;r[n]=i[0],r[n+1]=i[4],r[n+2]=i[8],r[n+3]=i[12],r[n+4]=i[1],r[n+5]=i[5],r[n+6]=i[9],r[n+7]=i[13],r[n+8]=i[2],r[n+9]=i[6],r[n+10]=i[10],r[n+11]=i[14]},Sc=(r,t,e,i,n,s)=>{cn.subVectors(e,i);let o=cn.length()||1e-4;cn.divideScalar(o),Cn.crossVectors(cn,n),Cn.lengthSq()<1e-5&&Cn.set(1,0,0).cross(cn),Cn.normalize(),ka.crossVectors(Cn,cn);let a=o/s,c=t*12;r[c]=Cn.x,r[c+1]=cn.x*a,r[c+2]=ka.x,r[c+3]=e.x,r[c+4]=Cn.y,r[c+5]=cn.y*a,r[c+6]=ka.y,r[c+7]=e.y,r[c+8]=Cn.z,r[c+9]=cn.z*a,r[c+10]=ka.z,r[c+11]=e.z},za=class r{constructor(t,e){this.e=t,this.R=e;let i=this.K=Gs[t.kind],n=this.g=Yu[t.kind];this.u=new Float32Array(n.n*12),this.mat=e.beastMat(n.n,this.u),this.mesh=new jt(n.g,this.mat),this.mesh.frustumCulled=!1,this.mesh.layers.set(1),this.sh=new jt(n.g,e.beastDepth(n.n,this.u)),this.sh.frustumCulled=!1,this.sh.layers.set(2),this.root=new Ve,this.root.add(this.mesh,this.sh),this.root.matrixAutoUpdate=this.mesh.matrixAutoUpdate=this.sh.matrixAutoUpdate=!1,this.m={};for(let s in n.core)this.m[s]=new me;this.r={};for(let s in n.core)this.r[s]=[0,0,0];this.L=n.limbs.map(s=>({l:s,foot:Pe(),from:Pe(),to:Pe(),t:1,hold:Math.random()*.3,n:Pe(0,1,0),tip:Pe(),new:1})),this.trail=[],this.acc=Math.random(),this.low=0,this.tw=0,this.gap=0,this.vx=this.vz=0,this.px=t.x,this.pz=t.z}dispose(){this.sh.material.dispose()}solid(t,e,i){let n=this.e.G.world,s=n.get(Math.floor(t),Math.floor(e),Math.floor(i)),o=Ct[s];return s===C.part||o.solid&&o.col!=="none"}floor(t,e,i){let n=Math.floor(e+.9);for(let s=0;s<5;s++,n--)if(this.solid(t,n-1,i)&&!this.solid(t,n,i))return n;return e}plant(t,e,i,n,s){let o=this.e,a=t.l;if(o.base!=null)return s.set(e,o.base,n);if(a.ceil){for(let m=Math.floor(i+1.6);m<i+4.2;m++)if(this.solid(e,m,n))return t.n.set(0,-1,0),s.set(e,m,n);return s.set(e,i+2.4,n)}let c=o.x,l=o.z,h=i+.9,u=e-c,f=n-l,d=Math.hypot(u,f)||1;t.n.set(0,1,0);for(let m=.3;m<d;m+=.12){let y=c+u/d*m,g=l+f/d*m;if(this.solid(y,h,g)){let p=Math.max(.15,m-.12);return t.n.set(-u/d,0,-f/d),s.set(c+u/d*p,i+.35+Math.random()*1.1,l+f/d*p)}}return s.set(e,this.floor(e,i,n),n)}spin(t,e,i,n){let s=Math.sin(i),o=Math.cos(i);return n.x=t*o+e*s,n.z=-t*s+e*o,n}gait(t){let e=this.e,i=this.K,n=i.thr,s=Math.hypot(this.vx,this.vz),o=0,a=[0,0,0,0,0];for(let c of this.L)c.t<1&&(o++,a[c.l.g??0]++);for(let c of this.L){let l=c.l;if(l.arm)continue;let h=l.on!=null?this.seg[l.on]:null,u=h?h.x:e.x,f=h?h.z:e.z,d=h?h.f:e.y,m=h?h.yaw:e.yaw;this.spin(l.rest[0],l.rest[1],m,Ie);let y=Math.min(.55,s*.16),g=u+Ie.x+(s>.1?this.vx/s*y:0),p=f+Ie.z+(s>.1?this.vz/s*y:0);if(c.new){c.new=0,this.plant(c,g,d,p,c.foot),c.to.copy(c.foot),c.t=1;continue}if(c.t<1){c.t+=t/(l.dur||i.dur)*(s>3?1.35:1);let S=Math.min(1,c.t),R=S*S*(3-2*S);c.foot.lerpVectors(c.from,c.to,R),c.foot.addScaledVector(c.n,Math.sin(S*Math.PI)*(l.lift||i.lift)),S>=1&&(c.foot.copy(c.to),c.hold=.05,this.land(c));continue}c.hold-=t;let _=Math.hypot(c.foot.x-g,c.foot.z-p),x=l.g??0,v=l.thr||n;!(_>v*1.9||Math.abs(c.foot.y-d)>(l.ceil?4.5:1.9))&&(_<v||c.hold>0||x<3&&a[x^1]>0||l.on==null&&x<3&&o>this.L.length*.45)||(c.from.copy(c.foot),this.plant(c,g+(Math.random()-.5)*.14,d,p+(Math.random()-.5)*.14,c.to),c.t=0,a[x]++,o++)}}land(t){let e=this.e,i=e.G,n=this.K,s=n.weight*t.l.w;if(!(e.ghost||!i.stomp)){if(t.l.tap)return i.snd.clip("crack",t.foot,.28,1.5+Math.random()*.4);i.stomp(t.foot,s*(e.act==="hunt"?1:.6),e)}}chain(t){let e=this.e,i=this.K,n=this.trail,s=i.chain;if(!n.length){this.spin(0,-1,e.yaw,Ie);for(let m=0;m<40;m++)n.push([e.x+Ie.x*m*.1,e.y,e.z+Ie.z*m*.1]);for(let m of n)this.solid(m[0],m[1]+.5,m[2])&&(m[0]=e.x,m[2]=e.z)}let o=n[0];Math.hypot(e.x-o[0],e.z-o[2])>.1&&(n.unshift([e.x,e.y,e.z]),n.length>60&&n.pop()),this.seg||=Array.from({length:s},()=>({x:e.x,y:e.y,z:e.z,f:e.y,yaw:e.yaw}));let a=0,c=0,l=e.x,h=e.y,u=e.z,f=0;for(let m=0;m<s;m++){for(a=.12+m*$g;f<n.length;){let g=n[f],p=Math.hypot(g[0]-l,g[2]-u);if(c+p>=a){let _=(a-c)/(p||1);l+=(g[0]-l)*_,h+=(g[1]-h)*_,u+=(g[2]-u)*_,c=a;break}c+=p,l=g[0],h=g[1],u=g[2],f++}let y=this.seg[m];y.x=l,y.z=u,y.f+=(h-y.f)*Math.min(1,t*9)}let d=e.act==="hunt"?.62:.25;this.rear=(this.rear||0)+(d-(this.rear||0))*Math.min(1,t*3);for(let m=0;m<s;m++){let y=this.seg[m],g=m?this.seg[m-1]:{x:e.x+Math.sin(e.yaw)*.3,z:e.z+Math.cos(e.yaw)*.3};y.yaw=Math.atan2(g.x-y.x,g.z-y.z),y.y=y.f+(.78-m*.035)*(1-this.low*.35)+Math.sin(e.t*5-m*1.1)*.06+(m<2?this.rear*(1-m*.55):0)}}pose(t){let e=this.e,i=e.G,n=this.K,s=i.player;if(this.acc+=t,this.tw=Math.max(0,this.tw-t),n.fps&&this.first&&this.acc<1/n.fps)return;let o=Math.min(.12,this.first?this.acc:t);this.first=1,this.acc=0;let a=(e.x-this.px)/Math.max(o,.004),c=(e.z-this.pz)/Math.max(o,.004),l=Math.min(1,o*10);if(Math.hypot(e.x-this.px,e.z-this.pz)>3){for(let f of this.L)f.new=1;this.trail=[],this.vx=this.vz=0}else this.vx+=(a-this.vx)*l,this.vz+=(c-this.vz)*l;this.px=e.x,this.pz=e.z;let h=e.act==="hunt"?1:0;this.h=(this.h||0)+(h-(this.h||0))*Math.min(1,o*4);let u=!e.ghost&&e.base==null&&!n.tail&&this.solid(e.x,e.y+2.2,e.z)?1:0;this.low+=(u-this.low)*Math.min(1,o*7),Math.random()<o*(h?1.6:.5)&&(this.tw=.16),n.chain&&this.chain(o),this.gait(o),this.core(o),this.arms(o)}core(t){let e=this.e,i=this.K,n=this.g,s=e.t,o=this.h,a=this.r,c=e.G.player,l=Math.sin(e.swing*Math.PI),h=this.tw>0?1:0,u=Math.atan2(c.x-e.x,c.z-e.z)-e.yaw,f=Math.max(-1.5,Math.min(1.5,Math.atan2(Math.sin(u),Math.cos(u))))*(e.d<18?1:0),d=0,m=0,y=0,g=0;for(let E of this.L)!E.l.arm&&!E.l.ceil&&E.l.on==null&&!E.l.tap&&(d+=Math.min(1,E.foot.y-e.y),m++,y+=(E.foot.y-e.y)*Math.sign(E.l.hip[0]||1),E.t<1&&(g+=Math.sin(Math.min(1,E.t)*Math.PI)*(E.l.hip[0]>0?1:-1)));this.sag=(this.sag||0)+((m?g*.07:0)-(this.sag||0))*Math.min(1,t*12);let p=-this.low*i.drop+(i.rise||0)+Math.sin(s*1.9)*.02,_=0,x=a.body||[0,0,0];if(e.kind==="tenant"){p+=-.05*o+Math.abs(this.sag)*-.5+l*.1,x[0]=.12*o-l*.3+Math.sin(s*2.3)*.03,x[2]=this.sag*2.2+(h?.18*Math.sin(s*70):0),x[1]=Math.sin(s*1.3)*.12;let E=Math.sin(s*.7)*.5;a.neck1=[.15-o*.5+Math.sin(s*1.1)*.12,f*.3,E*.3],a.neck2=[.2-o*.25+l*.8,f*.35,E*.5],a.head=[.12+o*.45-l*.5,f*.4,E*(1-o)+(h?1.1:0)+o*Math.sin(s*.9)*.5];let S=.12+o*(.5+.22*Math.sin(s*21))+l*.7;a.jawR=[0,0,-S],a.jawL=[0,0,S]}else if(e.kind==="listener"){p+=-Math.abs(this.sag)*.9,x[2]=this.sag*3.2,x[0]=.1+o*.16,x[1]=Math.sin(s*.9)*.25*(1-o);let E=Math.sin(s*(1.6+o*3));p+=E*.03,a.head=[-.1+Math.sin(s*1.3)*.25*(1-o)-l*.4,Math.sin(s*1.7)*1.1*(1-o)+f*o*.7,Math.sin(s*.8)*.35+(h?.5:0)]}else if(e.kind==="boss"){p+=.25+Math.sin(s*.8)*.05-Math.abs(this.sag)*1.1,x[2]=this.sag*1.6,x[0]=.08+o*.1+l*.25,x[1]=Math.sin(s*.5)*.1;let E=Math.sin(s*.6),S=-(this.low*.5+.35);a.neck1=[S+E*.1,f*.25,E*.25],a.neck2=[.7+this.low*.5-o*.1,f*.3,-E*.35],a.neck3=[.35+o*.1+l*.5,f*.3,E*.2],a.head=[-.45,f*.2,Math.sin(s*1.1)*.2+(h?.45:0)]}else e.kind==="swimmer"?(p+=Math.sin(s*1.3)*.05,x[0]=.25+o*.55+Math.sin(s*1.3)*.1,x[1]=Math.sin(s*1.1)*.25,x[2]=Math.sin(s*.9)*.2,a.head=[-.3-o*.5,f*.6,Math.sin(s*1.4)*.4+(h?.7:0)],a.jaw=[.15+o*(.45+.2*Math.sin(s*9))+l*.5,0,0]):e.kind==="stool"&&(p+=Math.abs(Math.sin(e.gait*6))*.05+l*.35,x[0]=-o*.25+l*.9+Math.sin(s*3)*.05,x[2]=this.sag*3+(h?.3:0),x[1]=Math.sin(e.gait*5)*.18,a.jaw=[-(.04+o*.2*Math.abs(Math.sin(s*14))+l*.35),0,0]);a.body&&(a.body=x);let v=this.u;for(let E in n.core){let S=n.core[E],R=a[E]||[0,0,0],A=S.up&&n.core[S.up];Na.set(R[0],R[1],R[2],"YXZ"),Er.setFromEuler(Na),A?(Bs.compose(Ce.set(S.pos[0]-A.pos[0],S.pos[1]-A.pos[1],S.pos[2]-A.pos[2]),Er,Xu),this.m[E].multiplyMatrices(this.m[S.up],Bs)):(Fa.makeRotationY(e.yaw).setPosition(e.x,e.y,e.z),Bs.compose(Ce.set(S.pos[0],S.pos[1]+p,S.pos[2]+_),Er,Xu),this.m[E].multiplyMatrices(Fa,Bs)),qu(v,S.b,this.m[E])}if(i.tail){Ce.set(0,.84-n.core.body.pos[1],0).applyMatrix4(this.m.body),this.ta||=[];for(let E=0;E<i.tail;E++){let S=s*(3+o*4)-E*.85,R=.16+E*.05,A=this.spin(Math.sin(S)*R,-(.35+o*.55)*(E+1)*.32,e.yaw,Gi);Gi.y=-1+E*.16*(.5+o*.4),Gi.normalize(),ii.copy(Ce).addScaledVector(Gi,.27),Sc(v,n.sb["t"+E],Ce,ii,ui.set(Math.cos(e.yaw),0,-Math.sin(e.yaw)),.27),Ce.copy(ii)}}if(i.chain){let E=this.seg,S=ui.set(0,1,0),R=this.spin(0,.34,e.yaw,Ce);Ce.x+=E[0].x,Ce.z+=E[0].z,Ce.y=E[0].y+.1+l*.15,Na.set(-.1+l*.5+(h?.3:0),f*.8,Math.sin(s*1.3)*.5+(h?.8:0),"YXZ"),Er.setFromEuler(Na),Bs.makeRotationFromQuaternion(Er),Fa.makeRotationY(e.yaw).multiply(Bs).setPosition(Ce.x,Ce.y,Ce.z),qu(v,n.sb.head,Fa);for(let A=0;A<i.chain;A++){let M=E[A],b=E[A+1];Ce.set(M.x,M.y,M.z),b?Gi.set(b.x,b.y,b.z):(this.spin(0,-.44,M.yaw,Gi),Gi.set(M.x+Gi.x,M.y-.12,M.z+Gi.z)),S.set(Math.sin(M.yaw)+Math.sin(s*2-A)*.3*Math.cos(M.yaw),0,Math.cos(M.yaw)-Math.sin(s*2-A)*.3*Math.sin(M.yaw)),Sc(v,n.sb["s"+A],Ce,Gi,ui.set(0,1,0),.44)}}}arms(t){let e=this.e,i=this.g,n=e.G.player,s=e.t,o=this.h,a=Math.sin(e.swing*Math.PI),c=this.open??1,l=e.d<4.5&&!e.ghost?1:0;for(let h of this.L){let u=h.l;if(u.on!=null){let f=this.seg[u.on];this.spin(u.hip[0],0,f.yaw,hi),hi.set(f.x+hi.x,f.y-.05,f.z+hi.z)}else i.core.body?hi.set(u.hip[0],u.hip[1]-i.core.body.pos[1],u.hip[2]-i.core.body.pos[2]).applyMatrix4(this.m.body):(this.spin(u.hip[0],u.hip[2],e.yaw+(e.lean||0),hi),hi.set(e.x+hi.x,e.y+u.hip[1],e.z+hi.z));if(u.arm){let f=u.side,d=u.hang,m=u.sway||.1;if(this.spin(d[0]+Math.sin(s*1.7+f)*m,d[2]+Math.cos(s*1.3+f*2)*m,e.yaw,Ie),Ie.set(e.x+Ie.x,e.y+d[1]+Math.sin(s*2.1+f*1.5)*m-this.low*.3+(this.K.chain?this.rear*.8:0),e.z+Ie.z),o>.02){ii.set(n.x,n.y+(l?1.35:1.5),n.z).sub(hi);let y=ii.length()||1,g=Math.min(y*.92,u.all*(.55+.2*Math.sin(s*3+f*2)+a*.45));ii.multiplyScalar(g/y).add(hi),ii.y+=Math.sin(s*6.3+f)*.06-(1-a)*.1,ii.x+=Math.cos(e.yaw)*f*.22*(1-a),ii.z-=Math.sin(e.yaw)*f*.22*(1-a),Ie.lerp(ii,o)}h.new&&(h.foot.copy(Ie),h.new=0),h.foot.lerp(Ie,Math.min(1,t*(a>.1?22:7)))}Ie.copy(h.foot),c<1&&Ie.lerpVectors(hi,h.foot,Math.max(.05,c)),this.solve(h,hi,Ie,c)}}solve(t,e,i,n){let s=this.e,o=t.l,a=o.len.length,c=o.len,l=e.distanceTo(i),h=Math.max(0,o.all*n-l);ui.set(o.up[0],o.up[1],o.up[2]),Ce.set(i.x-s.x,0,i.z-s.z),o.on!=null&&Ce.set(e.x-this.seg[o.on].x,0,e.z-this.seg[o.on].z),Ce.lengthSq()>1e-4&&Ce.normalize(),ui.addScaledVector(Ce,o.out),t.n.y===0&&(ui.y+=.4),wc.subVectors(i,e).normalize(),ui.addScaledVector(wc,-ui.dot(wc)),ui.lengthSq()<1e-4&&ui.set(0,1,.01),ui.normalize();let u=Math.sqrt(h*(o.all*n+l))*(a===3?.46:.5);Ye[0].copy(e);for(let f=1;f<a;f++)Ye[f].lerpVectors(e,i,f/a).addScaledVector(ui,u*(a===3?f===1?1:.82:1));Ye[a].copy(i);for(let f=0;f<4;f++){Ye[a].copy(i);for(let d=a-1;d>=0;d--)ii.subVectors(Ye[d],Ye[d+1]).normalize(),Ye[d].copy(Ye[d+1]).addScaledVector(ii,c[d]*n);Ye[0].copy(e);for(let d=1;d<=a;d++)ii.subVectors(Ye[d],Ye[d-1]).normalize(),Ye[d].copy(Ye[d-1]).addScaledVector(ii,c[d-1]*n)}for(let f=0;f<a;f++)Sc(this.u,o.b[f],Ye[f],Ye[f+1],ui,c[f]);t.tip.copy(Ye[a])}curl(t){let e=this.e;this.low=Math.min(1,t*2);for(let n of this.L){this.spin(n.l.hip[0]*1.6+(n.l.side||0)*.1,n.l.hip[2]*.6,e.yaw,Ie);let s=(n.l.on!=null?this.seg[n.l.on].x:e.x)+Ie.x,o=(n.l.on!=null?this.seg[n.l.on].z:e.z)+Ie.z;n.foot.lerp(Ie.set(s,e.y+.5+Math.sin(e.t*30+n.l.hip[0]*9)*.05,o),Math.min(1,t*.3)),n.t=1}e.swing=0,this.core(.03),this.arms=r.prototype.arms;let i=this.h;this.h=0;for(let n of this.L)n.l.arm&&(n.l={...n.l,arm:0});this.arms(.03),this.h=i}};var Oa={},Ju=async r=>{let t=await(await fetch(r)).arrayBuffer(),e={};for(let i in Bi){if(Gs[i]){e[i]={};for(let[n,,,s,o,a]of Bi[i])e[i][n]={p:new Float32Array(t,s,o*3),n:new Int8Array(t,s+o*12,o*4),c:new Uint8Array(t,s+o*16,o*4),i:new Uint16Array(t.slice(s+o*20,s+o*20+a*6))};continue}Oa[i]={};for(let[n,,,s,o,a]of Bi[i]){let c=new Se;c.setAttribute("position",new Kt(new Float32Array(t,s,o*3),3)),c.setAttribute("normal",new Kt(new Int8Array(t,s+o*12,o*4),4,!0)),c.setAttribute("color",new Kt(new Uint8Array(t,s+o*16,o*4),4,!0)),c.setIndex(new Kt(new Uint16Array(t.slice(s+o*20,s+o*20+a*6)),1)),Oa[i][n]=c}}$u(e)},hn=(r,t,e,i,n,s,o,a="#ffffff",c=0)=>({b:[r,t,e,i,n,s],tex:o,tint:a,glow:c}),Zg={},Zu=(r,t)=>Zg[r]||=t(),Kg=(r,t)=>{let e=new Ve,i={},n=[];if(Oa[r]){let s=t.entMat();n.push(s);let o={};for(let[a,c,l]of Bi[r]){let h=new jt(Oa[r][a],s);o[a]=l;let u=c?o[c]:[0,0,0];h.position.set(l[0]-u[0],l[1]-u[1],l[2]-u[2]),h.userData.home=h.position.clone(),h.rotation.order="YXZ",i[a]=h,(c?i[c]:e).add(h)}}if(r==="paper"){let s=t.objMat();n.push(s);let o=new jt(Zu("paper",()=>xi([hn(0,0,5,16,16,11,{side:"wallb",top:"wallx",bottom:"wallx"}),hn(0,16,5,16,32,11,{side:"wall",top:"wallx",bottom:"wallx"})])),s);o.position.y=.5,i.body=o,e.add(o);let a=new jt(Zu("paperface",()=>xi([hn(4,22,10.6,7,26,11.3,"matte","#0a0605"),hn(9,22,10.6,12,26,11.3,"matte","#0a0605"),hn(5,23.4,11,6,24.6,11.5,"glow","#ffd9a0",2),hn(10,23.4,11,11,24.6,11.5,"glow","#ffd9a0",2),hn(5,12,10.6,11,19,11.3,"matte","#0a0605"),...[5,6.5,8,9.5].flatMap(c=>[hn(c,17,11,c+.9,19.4,11.6,"matte","#e6d8b0"),hn(c+.3,11.6,11,c+1.1,13.6,11.6,"matte","#e6d8b0")])])),s);a.position.y=0,o.add(a),i.face=a}return{root:e,p:i,mats:n}},In={tenant:{name:"\u0416\u0438\u043B\u0435\u0446",hp:80,h:2,r:.42,tall:2.1,roam:1.25,hunt:3.15,dmg:20,rate:1.1,bash:4,eye:1.8,note:"\u0420\u0451\u0431\u0440\u0430, \u043E\u0434\u0438\u043D \u0433\u043B\u0430\u0437 \u0438 \u0441\u0435\u043C\u044C \u0440\u0443\u043A \u0432\u043C\u0435\u0441\u0442\u043E \u043D\u043E\u0433. \u0413\u0430\u0441\u0438\u0442 \u043B\u0430\u043C\u043F\u044B. \u041D\u0435 \u0441\u043C\u043E\u0442\u0440\u0438 \u0435\u043C\u0443 \u0432 \u0433\u043B\u0430\u0437: \u043D\u0430\u0447\u043D\u0451\u0442 \u043C\u0435\u0440\u0435\u0449\u0438\u0442\u044C\u0441\u044F.",drop:{cloth:2,token:2}},stool:{name:"\u0428\u0430\u0440\u043A\u0443\u043D",hp:24,h:1,r:.28,tall:1.2,roam:1.1,hunt:3.9,dmg:8,rate:.8,bash:1.4,eye:.7,note:"\u0412\u044B\u0433\u043B\u044F\u0434\u0438\u0442 \u043A\u0430\u043A \u0441\u0442\u0443\u043B, \u043F\u043E\u043A\u0430 \u043D\u0435 \u043F\u043E\u0434\u043E\u0439\u0434\u0451\u0448\u044C. \u041F\u043E\u0442\u043E\u043C \u0443 \u043D\u0435\u0433\u043E \u0440\u0430\u0437\u0433\u0438\u0431\u0430\u044E\u0442\u0441\u044F \u043F\u0430\u043B\u044C\u0446\u044B. \u041F\u0440\u043E\u043B\u0435\u0437\u0430\u0435\u0442 \u0432 \u043B\u0430\u0437\u044B.",drop:{board:2}},paper:{name:"\u041E\u0431\u043E\u0439\u043D\u0438\u043A",hp:60,h:2,r:.35,tall:2,roam:0,hunt:5.2,dmg:26,rate:1.2,bash:2,eye:1.5,note:"\u041A\u0443\u0441\u043E\u043A \u0441\u0442\u0435\u043D\u044B \u043D\u0430 \u0448\u0435\u0441\u0442\u0438 \u0440\u0443\u043A\u0430\u0445. \u0417\u0430\u043C\u0438\u0440\u0430\u0435\u0442, \u043F\u043E\u043A\u0430 \u043D\u0430 \u043D\u0435\u0433\u043E \u0441\u043C\u043E\u0442\u0440\u0438\u0448\u044C.",drop:{wall:3,token:2}},listener:{name:"\u0421\u043B\u0443\u0445\u0430\u0447",hp:150,h:2,r:.4,tall:2,roam:1.1,hunt:3.9,dmg:28,rate:1.3,bash:9,eye:1.8,note:"\u0422\u0440\u0438 \u043D\u043E\u0433\u0438 \u0438 \u0442\u0440\u0443\u0431\u0430 \u0432\u043C\u0435\u0441\u0442\u043E \u043B\u0438\u0446\u0430. \u0421\u043B\u0435\u043F\u043E\u0439, \u0449\u0443\u043F\u0430\u0435\u0442 \u0434\u043E\u0440\u043E\u0433\u0443 \u0441\u043F\u0438\u0446\u0430\u043C\u0438. \u0418\u0434\u0451\u0442 \u043D\u0430 \u0431\u0435\u0433, \u043F\u0435\u0440\u0444\u043E\u0440\u0430\u0442\u043E\u0440, \u0433\u0435\u043D\u0435\u0440\u0430\u0442\u043E\u0440 \u0438 \u0432\u044B\u0441\u0442\u0440\u0435\u043B\u044B. \u0421\u0442\u043E\u0439 \u0442\u0438\u0445\u043E \u0438\u043B\u0438 \u0432\u043A\u043B\u044E\u0447\u0438 \u0440\u0430\u0434\u0438\u043E.",drop:{scrap:5,token:3}},swimmer:{name:"\u041F\u043B\u043E\u0432\u0447\u0438\u0445\u0430",hp:70,h:2,r:.3,tall:1.8,roam:1,hunt:3.6,dmg:16,rate:1,bash:0,eye:1.6,water:!0,note:"\u0427\u0435\u0442\u044B\u0440\u0435 \u0440\u0443\u043A\u0438, \u0430 \u043D\u0438\u0436\u0435 \u043F\u043E\u044F\u0441\u0430 \u0445\u0432\u043E\u0441\u0442 \u0438\u0437 \u043F\u043E\u0437\u0432\u043E\u043D\u043A\u043E\u0432. \u041D\u0430 \u0431\u0435\u0440\u0435\u0433 \u043D\u0435 \u0432\u044B\u0445\u043E\u0434\u0438\u0442, \u043D\u043E \u0440\u0443\u043A\u0438 \u0434\u043B\u0438\u043D\u043D\u044B\u0435.",drop:{fish:2,token:3}},dust:{name:"\u041F\u044B\u043B\u044C\u043D\u0438\u043A",hp:14,h:1,r:.18,tall:.4,roam:1.1,hunt:4.6,dmg:0,rate:1,bash:0,eye:.3,note:"\u0411\u0435\u0437\u043E\u0431\u0438\u0434\u043D\u044B\u0439. \u0417\u0430 \u0433\u0440\u0438\u0431 \u043F\u043E\u0439\u0434\u0451\u0442 \u0441\u043B\u0435\u0434\u043E\u043C, \u0431\u0443\u0434\u0435\u0442 \u0442\u0430\u0441\u043A\u0430\u0442\u044C \u0432\u0435\u0449\u0438 \u0438 \u043F\u0438\u0449\u0430\u0442\u044C, \u043A\u043E\u0433\u0434\u0430 \u0440\u044F\u0434\u043E\u043C \u0447\u0443\u0436\u0438\u0435.",drop:{cloth:1}},boss:{name:"\u0423\u043F\u0440\u0430\u0432\u0434\u043E\u043C",hp:700,h:3,r:.55,tall:2.8,roam:1.3,hunt:2.5,dmg:38,rate:1.6,bash:26,eye:2.6,note:"\u0412\u043C\u0435\u0441\u0442\u043E \u043B\u0438\u0446\u0430 \u043A\u0430\u0437\u0451\u043D\u043D\u0430\u044F \u043B\u0430\u043C\u043F\u0430, \u043F\u043E\u0434 \u043F\u0430\u043B\u044C\u0442\u043E \u0447\u0435\u0442\u044B\u0440\u0435 \u043D\u043E\u0433\u0438 \u0432 \u0431\u043E\u0442\u0438\u043D\u043A\u0430\u0445. \u041F\u0440\u0438\u0445\u043E\u0434\u0438\u0442 \u0441 \u043E\u0431\u0445\u043E\u0434\u043E\u043C, \u0431\u044C\u0451\u0442 \u043B\u0430\u043C\u043F\u044B \u0438 \u0441\u043D\u043E\u0441\u0438\u0442 \u043D\u0435\u0437\u0430\u043A\u043E\u043D\u043D\u044B\u0435 \u0441\u0442\u0435\u043D\u044B.",drop:{token:25,scrap:12,battery:4}},queue:{name:"\u041E\u0447\u0435\u0440\u0435\u0434\u044C",hp:190,h:2,r:.42,tall:1.5,roam:1.5,hunt:3.5,dmg:24,rate:1.1,bash:8,eye:1.4,note:"\u041A\u0442\u043E \u0441\u0442\u043E\u044F\u043B \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u043C, \u0442\u0435\u043F\u0435\u0440\u044C \u043F\u0435\u0440\u0432\u044B\u0439. \u0428\u0435\u0441\u0442\u044C \u043B\u0438\u0446, \u0434\u0432\u0435\u043D\u0430\u0434\u0446\u0430\u0442\u044C \u0440\u0443\u043A, \u043E\u0434\u043D\u0430 \u0441\u043F\u0438\u043D\u0430. \u0411\u043E\u0440\u043C\u043E\u0447\u0435\u0442, \u0433\u0430\u0441\u0438\u0442 \u0441\u0432\u0435\u0442 \u0438 \u043F\u0440\u043E\u043B\u0430\u043C\u044B\u0432\u0430\u0435\u0442 \u0441\u0442\u0435\u043D\u044B.",drop:{cloth:5,token:6}}},oe=60,Ku=30,Tc=class{constructor(t){this.H=t;let e=oe*oe*t;this.d=new Uint16Array(e),this.t=-9}},Ba=class{constructor(t){this.G=t,this.f={},this.Q=Array.from({length:128},()=>[]),this.st=-9}grid(){let{world:t,player:e,time:i}=this.G;if(i-this.st<.3)return;this.st=i;let n=this.H=t.H;(!this.s||this.s.length!==oe*oe*n)&&(this.s=new Uint8Array(oe*oe*n)),this.ox=Math.floor(e.x)-Ku,this.oz=Math.floor(e.z)-Ku;let s=this.s;for(let o=0;o<oe;o++)for(let a=0;a<oe;a++){let c=this.ox+a,l=this.oz+o,h=t.chunk(c>>4,l>>4),u=(l&15)*16+(c&15),f=o*oe+a;for(let d=0;d<n;d++,u+=256,f+=oe*oe){let m=h.b[u],y=h.m[u];m===C.part&&(m=h.b[u-256],y=h.m[u-256]);let g=Ct[m];s[f]=!g.solid||g.col==="none"||g.colf&&!g.colf(y)?m===C.water?255:0:g.tough===1/0?254:Math.min(250,g.tough)}}}field(t,e,i){let n=this.f[t]||=new Tc(this.G.world.H);if(this.G.time-n.t<.45)return n;n.t=this.G.time,this.grid();let{s,H:o,ox:a,oz:c,Q:l}=this;n.ox=a,n.oz=c;let h=n.d,u=oe*oe;h.fill(65535);let f=m=>{let y=0;for(let g=0;g<i;g++){let p=s[m+g*u];if(p===void 0||p===254)return-1;p!==255&&(y+=p)}return y};for(let[m,y,g]of e){let p=Math.floor(m)-a,_=Math.floor(g)-c;if(p<1||_<1||p>=oe-1||_>=oe-1)continue;let x=Math.floor(y+.1);for(;x>1&&!s[(x-1)*u+_*oe+p];)x--;let v=x*u+_*oe+p;h[v]=0,l[0].push(v)}let d=[1,-1,oe,-oe];for(let m=0,y=0;m<400&&y<128;m++){let g=l[m&127];y=g.length?0:y+1;for(let p=0;p<g.length;p++){let _=g[p];if(h[_]!==m)continue;let x=f(_);if(x<0)continue;let v=_%oe,E=(_/oe|0)%oe;if(!(v<1||E<1||v>oe-2||E>oe-2))for(let S=0;S<4;S++)for(let R=-1;R<=3;R++){if(R&&x)continue;let A=_+d[S]+R*u;if(A<u||A>=u*(o-1))continue;let M=s[A-u];if(!M||M===255)continue;if(R){if(f(A)||R<0&&s[A+i*u])continue;let L=0;for(let D=0;D<R;D++)s[_+(i+D)*u]&&(L=1);if(L)continue}let b=m+1+Math.min(110,x)+(R?1:0);b<h[A]&&(h[A]=b,l[b&127].push(A))}}g.length=0}for(let m of l)m.length=0;return n}at(t,e,i,n){let s=e-t.ox,o=n-t.oz;return s<0||o<0||s>=oe||o>=oe||i<0||i>=t.H?65535:t.d[(i*oe+o)*oe+s]}toll(t,e,i,n,s){let o=e-this.ox,a=n-this.oz;if(o<0||a<0||o>=oe||a>=oe)return 0;let c=0;for(let l=0;l<s;l++){let h=this.s[((i+l)*oe+a)*oe+o];if(h===254)return 9999;h&&h!==255&&(c+=h)}return Math.min(110,c)}},Ec=[[1,0],[-1,0],[0,1],[0,-1]],Jg=1,Ac=[0,0,0,0],ni=class{constructor(t,e,i,n,s,o={}){Object.assign(this,{G:t,kind:e,x:i,y:n,z:s,vy:0,yaw:Math.random()*6.3,id:Jg++,t:Math.random()*9,act:"roam",st:0,cool:0,hurtT:0,stun:0,step:0,slow:0,lost:0,seen:0,stuck:0,gait:0,swing:0,...o}),this.K=In[e],this.hp=o.hp??this.K.hp*(1+(e==="dust"?0:t.floor*.15));let a=Kg(e,t.R);this.root=a.root,this.p=a.p,this.mats=a.mats,this.pace=1,this.vt=1+Math.random()*4,this.pt=3+Math.random()*5,Gs[e]&&(this.beast=new za(this,t.R),this.mats.push(this.beast.mat),e==="paper"&&(this.beast.open=0),t.R.scene.add(this.beast.root)),t.R.scene.add(this.root),this.next=null}die(t){let e=this.G;if(this.dead=!0,this.beast&&!t&&e.dying?(this.dt=0,e.dying.push(this)):this.clear(),!t){e.puff(this.x,this.y+this.K.tall*.5,this.z,this.kind==="paper"?"#d9bd4a":this.kind==="stool"?"#7a4a2a":"#3a2f24",26,this.K.tall*.3);for(let i in this.K.drop)e.drop(i,this.K.drop[i],this.x,this.y+.6,this.z);e.snd.at("death",this,1,this.kind),e.stat.kills++,e.onkill?.(this)}}clear(){this.G.R.scene.remove(this.root),this.beast&&(this.G.R.scene.remove(this.beast.root),this.beast.dispose()),this.mats.forEach(t=>t.dispose())}rot(t){return this.dt+=t,this.t+=t,this.beast.curl(this.dt),this.beast.mat.uniforms.uFade.value=Math.max(0,(this.dt-.5)/1.1),this.dt>1.6?(this.clear(),!0):!1}hurt(t,e=0,i=0,n=""){let s=this.G;if(this.dead||this.kind==="dust"&&this.tame&&n!=="mob")return;this.hp-=t,this.hurtT=.18;let o=this.kind==="boss"?.1:this.kind==="stool"||this.kind==="dust"?1:.5;this.push(e*o,i*o),s.snd.at("hit",this,1),s.puff(this.x,this.y+this.K.tall*.6,this.z,"#4a1a12",6,.15),this.kind==="dust"?(this.act="flee",this.st=0):this.act!=="hunt"&&(this.act="hunt",this.st=0,this.lost=0),t>25&&(this.stun=Math.max(this.stun,.5)),this.hp<=0&&this.die()}push(t,e){for(let i=0;i<6;i++){let n=this.x+t/6,s=this.z+e/6;if(this.solid(n,this.y,s))break;this.x=n,this.z=s}this.next=null}solid(t,e,i){for(let n=0;n<this.K.h;n++)if(this.block(Math.floor(t),Math.floor(e+.05)+n,Math.floor(i)))return!0;return!1}block(t,e,i){let n=this.G.world,s=n.get(t,e,i),o=n.meta(t,e,i);s===C.part&&(s=n.get(t,e-1,i),o=n.meta(t,e-1,i));let a=Ct[s];return a.solid&&a.col!=="none"&&!(a.colf&&!a.colf(o))?a:null}far(t=this.G.player){return Math.hypot(t.x-this.x,(t.y-this.y)*.7,t.z-this.z)}sees(){let t=this.G.player;return this.G.world.see(this.x,this.y+this.K.eye,this.z,t.x,t.y+t.eye*.9,t.z)}turn(t,e,i,n=8){let o=Math.atan2(t,e)-this.yaw;return o=Math.atan2(Math.sin(o),Math.cos(o)),this.yaw+=o*Math.min(1,n*i),Math.abs(o)}ground(){let t=Math.floor(this.x),e=Math.floor(this.z),i=Math.floor(this.y+.3);for(;i>1&&!this.block(t,i-1,e);)i--;let n=this.G.world,s=n.get(t,i-1,e),o=Ct[s].col;return i-(o&&o!=="none"&&o[4]<16?1-o[4]/16:0)}fall(t){let e=this.ground();this.y>e+.02?(this.vy-=22*t,this.y=Math.max(e,this.y+this.vy*t)):(this.vy=0,this.y+=(e-this.y)*Math.min(1,t*12))}walk(t,e,i){let n=this.G,s=Math.floor(this.x),o=Math.floor(this.y+.3),a=Math.floor(this.z);if(!this.next){let p=null,_=t?n.nav.at(t,s,o,a):0;if(t){_===65535&&(_=65534);let x=1e9;for(let[v,E]of Ec)for(let S=1;S>=-3;S--){let R=n.nav.at(t,s+v,o+S,a+E);if(R>=_)continue;let A=R+n.nav.toll(t,s+v,o+S,a+E,this.K.h)+(S?1:0);A<x&&(x=A,p=[s+v,o+S,a+E])}p&&p[1]>o&&this.block(s,o+this.K.h,a)&&(p=null)}else{let x=Ec.filter(([E,S])=>this.open(s+E,o,a+S)&&!(this.from&&this.from[0]===s+E&&this.from[1]===a+S)),v=this.dir&&x.some(([E,S])=>E===this.dir[0]&&S===this.dir[1])&&Math.random()<.82?this.dir:x[Math.floor(Math.random()*x.length)]||Ec.find(([E,S])=>this.open(s+E,o,a+S));v&&(this.dir=v,p=[s+v[0],o,a+v[1]])}if(!p)return this.stuck+=i,!1;this.from=[s,a],this.next=p,this.nt=0}this.stuck=0;let[c,l,h]=this.next;for(let p=0;p<this.K.h;p++){let _=this.block(c,l+p,h);if(_&&(c!==s||h!==a)){if(!t||!this.K.bash||_.tough===1/0)return this.next=null,!1;this.turn(c+.5-this.x,h+.5-this.z,i);let x=s+.5+(c-s)*(.42-this.K.r*.5),v=a+.5+(h-a)*(.42-this.K.r*.5);return this.x+=(x-this.x)*Math.min(1,i*4),this.z+=(v-this.z)*Math.min(1,i*4),this.nt=0,this.cool<=0&&(this.cool=.75,this.swing=1,n.bash(c,l+p,h,this.K.bash*.75,this)),n.nav.f&&Math.random()<i*.7&&(this.next=null),!0}}let u=c+.5,f=h+.5,d=u-this.x,m=f-this.z,y=Math.hypot(d,m),g=e*this.pace*(this.slow>0?.4:1);if(this.turn(d,m,i)<1.4||y<.3){let p=Math.min(y,g*i);y>.001&&(this.x+=d/y*p,this.z+=m/y*p),this.gait+=p}return l>this.y+.2&&(this.y+=Math.min(l-this.y,i*5)),this.nt+=i,(y<.08||this.nt>2.5)&&(this.next=null),!0}open(t,e,i){for(let s=0;s<this.K.h;s++)if(this.block(t,e+s,i))return!1;let n=this.G.world;return n.get(t,e-1,i)===C.water||n.get(t,e,i)===C.water?!1:!!this.block(t,e-1,i)}rush(t,e){let i=this.G.player,n=i.x-this.x,s=i.z-this.z,o=Math.hypot(n,s);if(this.turn(n,s,e,12),o>.75){let a=t*this.pace*e,c=this.x+n/o*a,l=this.z+s/o*a;this.solid(c,this.y,l)||(this.x=c,this.z=l,this.gait+=a)}this.next=null}update(t){let e=this.G,i=e.player,n=this.K;this.t+=t,this.st+=t,this.cool-=t,this.hurtT=Math.max(0,this.hurtT-t),this.swing=Math.max(0,this.swing-t*2.4),this.slow=Math.max(0,this.slow-t);let s=this.far();if(this.d=s,s>62)return this.die(!0);let o=this.gait;if(this.stun>0?this.stun-=t:this.kind==="dust"?this.dust(t,s):n.water?this.swim(t,s):this.think(t,s),!this.dead){if(this.kind!=="dust"&&!n.water)for(let a of e.ents){if(a===this||a.dead||a.kind==="dust"||a.K.water)continue;let c=this.x-a.x,l=this.z-a.z,h=Math.hypot(c,l),u=(n.r+a.K.r)*1.25;if(h<u&&Math.abs(a.y-this.y)<1.5){let f=Math.min(.06,(u-h)*t*5)/(h||1),d=this.x+(c||.01)*f,m=this.z+(l||.01)*f;this.solid(d,this.y,m)||(this.x=d,this.z=m)}}n.water||this.fall(t),this.tiles(t),!this.dead&&(this.moved=this.gait-o,this.kind==="dust"?(this.step+=this.moved,this.step>.5&&(this.step=0,e.snd.at("foot",this,.6,"dust"))):this.horror(t,s),this.pose(t))}}horror(t,e){let i=this.G,n=this.kind,s=this.act==="hunt",o=(this.t*(n==="tenant"?1.15:n==="queue"?.8:1.6)+this.id*.37)%1;if(this.pace=n==="tenant"?s?o<.2?.08:o<.4?1.75:1.08:o<.35?0:1.5:n==="queue"?o<.12?.25:1.12:n==="listener"?.45+1.1*Math.abs(Math.sin(this.t*4.1)):n==="boss"?.55+.9*Math.max(0,Math.sin(this.t*2.6)):n==="stool"?o<.25?.1:1.3:1,e>34)return;if(this.vt-=t,this.vt<=0){this.vt=(s?1.5:4)+Math.random()*(s?2.2:6);let c=Math.random(),l=s?1:.65,h={tenant:1,listener:.72,boss:.6,queue:.9,stool:1.9,paper:1.2,swimmer:1}[n];if(n==="paper"&&!this.woke)return;n==="queue"?i.snd.clip(c<.65?"mutter":"creak",this,.95*l,.85+Math.random()*.25):n==="swimmer"?i.snd.clip("gurgle",this,.8*l,.7+Math.random()*.5):n==="stool"?i.snd.clip(c<.5?"creak":"crack",this,.5*l,h+Math.random()*.4):i.snd.clip(c<.4?"creak":c<.62?"crack":c<.84||!s?"breath":"growl",this,.85*l,h*(.9+Math.random()*.2))}let a=this.ghost?0:n==="boss"?9.5:n==="queue"?7:n==="tenant"&&s?6.5:n==="listener"&&s?4.5:0;this.gloom=(this.gloom||0)+(a-(this.gloom||0))*Math.min(1,t*1.3),!(!s||this.ghost||i.creative||!(n==="tenant"||n==="boss"||n==="queue"))&&(this.pt-=t,this.pt<0&&e<22&&(this.pt=(n==="boss"?4:8)+Math.random()*6,this.snuff()))}snuff(){let t=this.G,e=t.world,i=Math.floor(this.x),n=Math.floor(this.z),s=Math.floor(this.y),o=null,a=99;for(let d=s;d<s+5;d++)for(let m=n-3;m<=n+3;m++)for(let y=i-3;y<=i+3;y++){let g=e.get(y,d,m);if(g===C.gridlamp||this.kind==="boss"&&(g===C.lantern||g===C.bulb)){let p=Math.hypot(y+.5-this.x,m+.5-this.z);p<a&&(a=p,o=[y,d,m,g])}}if(!o)return;let[c,l,h,u]=o,f={x:c+.5,y:l+(u===C.gridlamp?-.1:.5),z:h+.5};this.swing=1,u===C.gridlamp?e.set(c,l,h,C.deadlamp):t.smash(c,l,h,!1),t.snd.clip("pop",f,1,.9+Math.random()*.3),t.spark(f.x,f.y,f.z,"#ffe0a0",22),t.story.flickT=Math.max(t.story.flickT||0,.5)}tiles(t){let e=this.G,i=e.world,n=Math.floor(this.x),s=Math.floor(this.y+.1),o=Math.floor(this.z);if(this.tt=(this.tt||0)-t,this.tt>0||this.kind==="dust")return;this.tt=.4;let a=i.get(n,s,o);if(a===C.shock&&i.meta(n,s,o)&4&&(this.hurt(9,0,0,"shock"),this.stun=.28,e.snd.at("zap",this,1),e.spark(this.x,this.y+.4,this.z,"#70d8ff")),a===C.spikes){this.hurt(6,0,0,"spikes"),this.slow=1.2;let c=i.meta(n,s,o);Math.random()<.16&&(i.set(n,s,o,0),e.puff(n+.5,s+.2,o+.5,"#b98a4c",8,.2))}}bite(t,e){let i=this.G,n=this.K,s=i.player;return e<n.r+1.15&&Math.abs(s.y-this.y)<1.9&&this.cool<=0&&(this.kind==="boss"||this.sees())?(this.cool=n.rate,this.swing=1,i.snd.at("bite",this,1,this.kind),setTimeout(()=>{!this.dead&&this.far()<n.r+1.7&&i.mode==="play"&&i.hurt(n.dmg*(1+i.floor*.1),this)},190),!0):e<n.r+.95}target(){let t=this.G,e=t.player;return t.decoy&&Math.hypot(t.decoy[0]-this.x,t.decoy[2]-this.z)<34&&this.kind!=="boss"?["d",[t.decoy]]:this.raid&&t.raidGoal?["r",[[e.x,e.y,e.z],t.raidGoal]]:["p",[[e.x,e.y,e.z]]]}think(t,e){let i=this.G,n=this.K,s=i.player;if(this.kind==="paper")return this.creep(t,e);let o=this.kind==="listener";if(i.creative)this.act==="hunt"&&(this.act="roam");else if(this.act!=="hunt"&&(this.seen-=t,this.seen<=0)){this.seen=.25;let a=0;if(!o){let c=i.world.light(s.x,s.y+1,s.z,Ac),l=Math.max(c[0],c[1],c[2],c[3]*i.grid)/255;a=s.lamp?17:s.crouch?3.2+l*4:5+l*8,Math.sin(this.yaw)*(s.x-this.x)+Math.cos(this.yaw)*(s.z-this.z)<0&&e>3&&(a*=.45)}(this.raid||e<a&&this.sees())&&this.spot()}if(this.act==="hunt"){let[a,c]=this.target(),l=i.nav.field(a+n.h,c,n.h),h=e<2.4&&Math.abs(s.y-this.y)<1.2&&a!=="d"&&this.sees();this.bite(t,e)?this.turn(s.x-this.x,s.z-this.z,t,10):h?this.rush(n.hunt,t):this.walk(l,n.hunt*(this.raid&&e>24?1.3:1),t),a==="r"&&this.gnaw(t),!this.raid&&!o&&(e<14&&this.sees()?this.lost=0:this.lost+=t,this.lost>9&&(this.act="roam",this.st=0,this.next=null,i.snd.at("lose",this,1))),o&&(this.lost+=t,this.lost>6&&(this.act="roam",this.st=0,this.next=null)),this.stuck>6&&(this.stuck=0,this.next=null,e>9&&this.die(!0))}else this.st>4+this.id%5&&this.act==="roam"?(this.act="idle",this.st=0):this.act==="idle"&&this.st>1.5&&(this.act="roam",this.st=0),this.act==="roam"&&this.walk(null,n.roam,t)}gnaw(){let t=this.G,e=t.raidGoal;this.cool>0||!e||Math.hypot(e[0]-this.x,e[2]-this.z)<1.7&&Math.abs(e[1]-this.y)<2.5&&(this.cool=.8,this.swing=1,t.bash(Math.floor(e[0]),Math.floor(e[1]),Math.floor(e[2]),Math.max(2,this.K.bash*.5),this))}spot(){this.act="hunt",this.st=0,this.lost=0,this.next=null,(!this.raid||Math.random()<.3)&&this.G.snd.at("spot",this,1,this.kind),this.G.onspot?.(this)}hear(t,e,i,n){if(this.kind==="dust"||this.kind==="paper"||this.K.water||this.G.creative)return;let s=this.kind==="listener"?1.8:1;Math.hypot(this.x-t,this.z-i)>n*s||(this.act!=="hunt"&&this.spot(),this.lost=0)}creep(t,e){let i=this.G,n=i.player,s=this.K,o=i.inview(this.x,this.y+1.2,this.z,.9)&&this.sees()&&(n.lamp||i.lum(this.x,this.y+1,this.z)>.06||e<3);if(this.still=o,!i.creative&&(e<13&&!this.woke&&(e<7||!o)&&(this.woke=!0),!(!this.woke||e>26))){if(o){this.froze=(this.froze||0)+t;return}if(!this.bite(t,e)){let a=i.nav.field("p2",[[n.x,n.y,n.z]],2);e<2.6&&this.sees()?this.rush(s.hunt,t):this.walk(a,s.hunt,t)}Math.random()<t*2&&i.snd.at("peel",this,.7)}}swim(t,e){let i=this.G,n=i.player,s=i.world,o=(h,u)=>s.get(Math.floor(h),3,Math.floor(u))===C.water||s.get(Math.floor(h),2,Math.floor(u))===C.water,a=e<11&&!i.creative&&(n.wet||e<6),c=(h,u)=>{let f=this.x+Math.sin(h)*(u*t+.3),d=this.z+Math.cos(h)*(u*t+.3);return o(f,d)?(this.x+=Math.sin(h)*u*t,this.z+=Math.cos(h)*u*t,this.gait+=u*t,!0):!1};if(a){this.act!=="hunt"&&(this.act="hunt",i.snd.at("spot",this,1,this.kind),i.onspot?.(this));let h=Math.atan2(n.x-this.x,n.z-this.z);if(this.turn(n.x-this.x,n.z-this.z,t),e>1&&(c(h,n.wet?3.3:2.2)||c(h+.8,2)||c(h-.8,2)),e<2.1&&this.cool<=0&&(this.cool=1.3,this.swing=1,i.snd.at("bite",this,1,this.kind),i.hurt(this.K.dmg,this),!n.wet)){let u=Math.max(.5,e);n.vx+=(this.x-n.x)/u*7,n.vz+=(this.z-n.z)/u*7,n.vy=3}}else this.act="roam",this.wa=this.wa??Math.random()*6,c(this.wa,.9)||(this.wa+=1.7),this.turn(Math.sin(this.wa),Math.cos(this.wa),t,3);let l=a&&e<4&&!n.wet?3.3:n.wet&&a?Math.max(1,Math.min(3.1,n.y-.3)):2.35+Math.sin(this.t)*.15;this.y+=(l-this.y)*t*2.5}dust(t,e){let i=this.G,n=i.player,s=i.inv.held()?.k==="shroom";if(!this.tame){if(this.act==="flee"){let o=Math.atan2(this.x-n.x,this.z-n.z);this.away(o,4.4,t),this.st>2.5&&(this.act="roam");return}if(e<7&&s){this.turn(n.x-this.x,n.z-this.z,t),e>1.3&&this.rush(2.2,t);return}if(e<4&&!n.crouch&&n.speed>2.4){this.act="flee",this.st=0,i.snd.at("squeak",this,1);return}this.st%6<3.4&&this.walk(null,1.1,t);return}if(this.sit){this.turn(n.x-this.x,n.z-this.z,t,2);return}if(e>26){this.x=n.x,this.z=n.z,this.y=n.y+.2,this.next=null;return}if(this.sniff=(this.sniff||0)-t,this.sniff<0&&(this.sniff=.8,i.ents.find(a=>a.kind!=="dust"&&!a.dead&&Math.hypot(a.x-n.x,a.z-n.z)<15&&(a.kind!=="paper"||a.woke))&&this.t-(this.barked||-9)>5&&(this.barked=this.t,i.snd.at("alarm",this,1),i.say("\u041F\u044B\u043B\u044C\u043D\u0438\u043A \u043F\u0438\u0449\u0438\u0442: \u0440\u044F\u0434\u043E\u043C \u0447\u0443\u0436\u043E\u0439.",1800)),this.want=i.items.find(a=>a.age>.8&&Math.hypot(a.x-this.x,a.z-this.z)<9&&Math.abs(a.y-this.y)<1.5)),this.want&&!this.want.dead){let o=this.want,a=Math.hypot(o.x-this.x,o.z-this.z);if(this.turn(o.x-this.x,o.z-this.z,t),a<.7)i.grab(o,!0),this.want=null,i.snd.at("squeak",this,1);else{let c=4.4*t,l=this.x+(o.x-this.x)/a*c,h=this.z+(o.z-this.z)/a*c;this.solid(l,this.y,h)?this.want=null:(this.x=l,this.z=h,this.gait+=c)}return}e>2.4?this.walk(i.nav.field("p1",[[n.x,n.y,n.z]],1),e>7?5:3.4,t):this.next=null}away(t,e,i){for(let n of[0,.7,-.7,1.5,-1.5]){let s=this.x+Math.sin(t+n)*e*i,o=this.z+Math.cos(t+n)*e*i;if(!this.solid(s+Math.sin(t+n)*.2,this.y,o+Math.cos(t+n)*.2)){this.x=s,this.z=o,this.gait+=e*i,this.turn(Math.sin(t+n),Math.cos(t+n),i);return}}}pose(t){let{p:e,root:i,t:n}=this,s=this.G,o=s.world.light(this.x,this.y+Math.min(1.2,this.K.tall*.6),this.z,Ac);for(let l of this.mats){let h=l.uniforms;h.uL.value.set(o[0]/255,o[1]/255,o[2]/255,o[3]/255),h.uHurt.value=this.hurtT>0?.8:0}if(this.beast){let l=!s.inview||this.d<5||s.inview(this.x,this.y+1,this.z,1.25);if(this.beast.mesh.visible=l,this.beast.sh.visible=this.d<15,this.kind==="paper"){let h=this.woke?1:0;(!this.still||!this.woke)&&(this.beast.open+=(h-this.beast.open)*Math.min(1,t*5)),this.beast.mesh.visible=l&&this.beast.open>.06,this.beast.sh.visible=this.beast.open>.06,(!this.still||!this.woke)&&this.beast.pose(t),i.position.set(this.x,this.y+this.beast.open*.16,this.z),i.rotation.set(0,this.yaw,0),e.face.visible=this.woke===!0,this.still||(e.body.rotation.z=Math.sin(this.gait*3.4)*.16*this.beast.open,e.body.rotation.x=Math.sin(this.gait*2.1)*.12*this.beast.open+Math.sin(this.swing*Math.PI)*.5);return}this.beast.pose(t);return}i.position.set(this.x,this.y,this.z),i.rotation.y=this.yaw;let a=Math.min(1,(this.moved||0)/Math.max(t,.001)/1.2);this.mv=(this.mv||0)+(a-(this.mv||0))*Math.min(1,t*9);let c=this.mv;if(this.kind==="dust"){let l=this.gait*11;e.body.position.y=e.body.userData.home.y+Math.abs(Math.sin(l))*.05*c+Math.sin(n*3)*.004,e.body.scale.setScalar(1+Math.sin(n*3)*.02),["legFR","legFL","legBR","legBL"].forEach((h,u)=>{e[h].rotation.x=Math.sin(l+(u%3?Math.PI:0))*.8*c})}}},ju=(r,t,e,i,n=40)=>{let s=r.player,o=r.world,a=r.nav.field("p"+i,[[s.x,s.y,s.z]],i);for(let c=0;c<n;c++){let l=Math.random()*6.283,h=t+Math.random()*(e-t),u=Math.floor(s.x+Math.cos(l)*h),f=Math.floor(s.z+Math.sin(l)*h),d=St+1;if(Math.max(Math.abs(u-s.x),Math.abs(f-s.z))>28)continue;let m=!!o.get(u,d-1,f)&&o.get(u,d-1,f)!==C.water;for(let g=0;g<i;g++)o.get(u,d+g,f)&&(m=!1);if(!m)continue;let y=o.light(u,d,f,Ac);if(!(Math.max(y[0],y[1],y[2])>60)&&!(r.nav.at(a,u,d,f)<t||r.nav.at(a,u,d,f)===65535)&&!(o.see(u+.5,d+1,f+.5,s.x,s.y+s.eye,s.z)&&r.inview(u+.5,d+1,f+.5,1.3)&&(s.lamp||r.grid>.3)))return[u+.5,d,f+.5]}return null};var Ga=new Set(Ct.filter(r=>r.conducts||r.tube||["radio","siren","bed","gate","bench","seat","bulb","lantern","door"].includes(r.key)).map(r=>r.id));Ga.delete(C.gridlamp);var Qu=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],Pn=(r,t,e)=>r+","+t+","+e,jg=[[["wall",3],["carpet",2],["scrap",2],["board",2],["wire",1]],[["coal",4],["scrap",4],["conc",2]],[["tile",3],["glass",2],["scrap",2],["water",1]],[["paper",3],["wire",3],["scrap",2],["board",2]],[["plank",1]]],tf={board:14,paper:4,card:5,coal:45,plank:55,cloth:6},Ha=class{constructor(t){this.G=t,this.list=new Map,this.heads=new Map,this.reset()}reset(){this.list.clear();for(let t of this.heads.values())this.G.R.scene.remove(t);this.heads.clear(),this.dirty=!0,this.on=new Set,this.nets=[],this.t=0}tiles(){return this.G.s.tiles[this.G.floor]}tile(t,e,i,n){let s=this.tiles(),o=Pn(t,e,i);return s[o]||(n?s[o]={}:null)}scan(t){for(let e=0;e<t.b.length;e++)if(Ga.has(t.b[e])){let i=t.cx*16+(e&15),n=t.cz*16+(e>>4&15),s=e>>8;this.list.set(Pn(i,s,n),{x:i,y:s,z:n,id:t.b[e],c:t.k}),this.dirty=!0}}unscan(t){for(let[e,i]of this.list)i.c===t.k&&(this.list.delete(e),this.unhead(e),this.dirty=!0)}change(t,e,i,n,s){let o=Pn(t,e,i);if(Ga.has(n)&&n!==s&&(this.list.delete(o),this.unhead(o),this.dirty=!0),Ga.has(s)&&n!==s&&(this.list.set(o,{x:t,y:e,z:i,id:s,c:this.G.world.key(t>>4,i>>4)}),this.dirty=!0,s===C.gate&&this.gateOn(t,e,i)),(n===C.gridlamp||s===C.gridlamp)&&(this.dirty=!0),Ct[n].link||Ct[s].link||Ct[n].conducts||Ct[s].conducts||Ct[n].tube||Ct[s].tube)for(let[a,c,l]of Qu){let h=this.G.world.chunk(t+a>>4,i+l>>4,!1);h&&(h.dirty=!0)}}kill(t,e,i){let n=this.G.world.get(t,e,i);n===C.gate&&this.gateOff(t,e,i),n===C.radio&&this.G.decoy&&this.G.decoy[3]===Pn(t,e,i)&&(this.G.decoy=null);let s=this.G.s;n===C.seat&&s.seat&&s.seat[0]===this.G.floor&&s.seat[1]===t&&s.seat[3]===i&&(s.seat=null,this.G.say("\u0422\u0432\u043E\u0451 \u043A\u0440\u0435\u0441\u043B\u043E \u0441\u043B\u043E\u043C\u0430\u043B\u0438. \u041F\u043E\u0433\u0438\u0431\u043D\u0435\u0448\u044C, \u043E\u0447\u043D\u0451\u0448\u044C\u0441\u044F \u0432 \u043D\u0430\u0447\u0430\u043B\u0435 \u044D\u0442\u0430\u0436\u0430.",3200)),delete this.tiles()[Pn(t,e,i)]}gates(){let t=this.G.s;return(t.gates||=[[],[],[],[],[]])[this.G.floor]}gateOn(t,e,i){let n=this.gates();if(n.some(o=>o&&o[0]===t&&o[1]===e&&o[2]===i))return;let s=n.findIndex((o,a)=>!o&&n[a^1]);if(s<0){for(s=0;n[s];)s++;n[s^1]===void 0&&s%2&&(s=s)}n[s]=[t,e,i],this.gateSync(s),this.G.say(n[s^1]?"\u0414\u0432\u0435\u0440\u0438 \u0441\u0432\u044F\u0437\u0430\u043D\u044B. \u0417\u0430\u0445\u043E\u0434\u0438.":"\u041E\u0434\u043D\u0430 \u0434\u0432\u0435\u0440\u044C \u0435\u0441\u0442\u044C. \u041F\u043E\u0441\u0442\u0430\u0432\u044C \u0432\u0442\u043E\u0440\u0443\u044E, \u0438 \u043E\u043D\u0438 \u0441\u0432\u044F\u0436\u0443\u0442\u0441\u044F.",2600)}gateOff(t,e,i){let n=this.gates(),s=n.findIndex(o=>o&&o[0]===t&&o[1]===e&&o[2]===i);s>=0&&(n[s]=null,this.gateSync(s))}gateSync(t){let e=this.gates(),i=this.G.world,n=e[t]&&e[t^1];setTimeout(()=>{for(let s of[e[t],e[t^1]])s&&i.get(...s)===C.gate&&i.set(s[0],s[1],s[2],C.gate,i.meta(...s)&3|(n?4:0))},0)}twin(t,e,i){let n=this.gates(),s=n.findIndex(o=>o&&o[0]===t&&o[1]===e&&o[2]===i);return s>=0?n[s^1]:null}flood(t){let e=new Set,i=[];for(let[n,s]of this.list){if(e.has(n)||!Ct[s.id][t])continue;let o=[],a=[s],c=0;for(e.add(n);a.length;){let l=a.shift();o.push(l);for(let[h,u,f]of Qu){let d=l.x+h,m=l.y+u,y=l.z+f,g=Pn(d,m,y);if(e.has(g))continue;let p=this.list.get(g);p&&Ct[p.id][t]?(e.add(g),a.push(p)):t==="conducts"&&l.id===C.cable&&this.G.world.get(d,m,y)===C.gridlamp&&(e.add(g),c++)}}i.push({m:o,lamps:c})}return i}rebuild(){this.dirty=!1,this.nets=this.flood("conducts"),this.pipes=this.flood("tube");for(let t of this.pipes)t.m=t.m.filter(e=>e.id!==C.tube)}bench(){let t=this.G.player;for(let e of this.list.values())if(e.id===C.bench&&Math.hypot(e.x+.5-t.x,e.y-t.y,e.z+.5-t.z)<4.6)return!0;return this.G.creative}home(t=7){let e=this.G.player,i={};for(let n of this.list.values())Math.hypot(n.x+.5-e.x,n.z+.5-e.z)<t&&(i[Ct[n.id].key]=1);return i}update(t){this.t+=t,this.dirty&&this.rebuild(),this.acc=(this.acc||0)+t;for(let[o,a]of this.list)a.id===C.turret&&this.turret(o,a,t);if(this.acc<.25)return;let e=this.acc,i=this.G,n=i.world;this.acc=0;let s=new Set;for(let o of this.nets){let a=o.lamps&&i.grid>.5?o.lamps*2:0,c=o.m.filter(m=>m.id===C.gen),l=o.m.filter(m=>Ct[m.id].need),h=o.m.find(m=>m.id===C.liftbtn),u=h?i.story.liftNeed():0,f=l.reduce((m,y)=>m+Ct[y.id].need,0)+(h&&i.story.lift?.called&&!i.story.lift.here?u:0);for(let m of c){let y=this.tile(m.x,m.y,m.z,!0);(y.fuel||0)<5&&this.refuel(m,y),y.fuel>0?(a+=10,f>0?(y.fuel=Math.max(0,y.fuel-e),m.run=1,m.s=(m.s||0)-e,m.s<=0&&(m.s=.3,i.snd.at("motor",{x:m.x,y:m.y,z:m.z},.8)),Math.random()<e*.6&&(i.noise(m.x+.5,m.y,m.z+.5,13),i.puff(m.x+.8,m.y+1.3,m.z+.8,"#5a5a58",2,.1,.7))):m.run=0):m.run=0}o.sup=a,o.need=f;let d=a;h&&(o.lift=a>=u,i.story.lift?.called&&!i.story.lift.here&&o.lift&&(d-=u));for(let m of l){let y=Ct[m.id].need;d>=y&&(d-=y,s.add(Pn(m.x,m.y,m.z)))}h&&i.story.power(a,a>=u,h)}this.on=s;for(let[o,a]of this.list){let c=Ct[a.id];if(a.id===C.bulb||a.id===C.shock||a.id===C.press){let l=n.meta(a.x,a.y,a.z),h=l&3|(s.has(o)?4:0);h!==l&&n.set(a.x,a.y,a.z,a.id,h,!1)}a.id===C.drill&&s.has(o)&&this.drill(a,e),a.id===C.press&&s.has(o)&&this.press(a,e),a.id===C.siren&&this.siren(a),a.id===C.radio&&this.radio(o,a,e),a.id===C.bed&&this.grow(a,e)}}pipe(t){return this.pipes.find(e=>e.m.some(i=>i.x===t.x&&i.y===t.y&&i.z===t.z))}pull(t,e,i){let n=this.pipe(t);if(!n)return 0;let s=0;for(let o of n.m){if(o.id!==C.chest&&o.id!==C.drill&&o.id!==C.press)continue;let a=this.tile(o.x,o.y,o.z)?.inv;if(a){for(let c=0;c<a.length&&s<i;c++)if(a[c]?.k===e){let l=Math.min(i-s,a[c].n);a[c].n-=l,s+=l,a[c].n||(a[c]=null)}}}return s}stock(t,e){let i=this.pipe(t),n=0;if(i){for(let s of i.m)if(s.id===C.chest||s.id===C.drill||s.id===C.press)for(let o of this.tile(s.x,s.y,s.z)?.inv||[])o?.k===e&&(n+=o.n)}return n}put(t,e,i){for(let n of t)if(n?.k===e&&n.n<99){let s=Math.min(i,99-n.n);if(n.n+=s,i-=s,!i)return 0}for(let n=0;n<t.length;n++)if(!t[n])return t[n]={k:e,n:i},0;return i}send(t,e,i){let n=this.pipe(t);if(n){for(let o of n.m)if(o.id===C.chest){let a=this.tile(o.x,o.y,o.z,!0);if(i=this.put(a.inv||=Array(24).fill(null),e,i),!i)return 0}}let s=this.tile(t.x,t.y,t.z,!0);return this.put(s.inv||=Array(6).fill(null),e,i)}refuel(t,e){for(let i of["coal","paper","card","board","plank"])if(this.pull(t,i,1)){e.fuel=(e.fuel||0)+tf[i];return}}drill(t,e){let i=this.G,n=this.tile(t.x,t.y,t.z,!0);if(n.p=(n.p||0)+e/6,t.s=(t.s||0)-e,t.s<=0&&(t.s=.5,i.snd.at("drill",{x:t.x,y:t.y,z:t.z},.5),Math.random()<.25&&i.noise(t.x+.5,t.y,t.z+.5,11)),Math.random()<.3&&i.puff(t.x+.5,t.y+.1,t.z+.5,"#8d7a4a",2,.4,.4),n.p>=1){n.p=0;let s=jg[i.floor],o=Math.random()*s.reduce((a,c)=>a+c[1],0);for(let[a,c]of s)if(o-=c,o<=0){this.send(t,a,1);break}}}press(t,e){let i=this.tile(t.x,t.y,t.z,!0),n=this.G;if(!i.rec)return;let s=_r.find(o=>o.key===i.rec);if(!i.busy){if(!Object.entries(s.need).every(([o,a])=>this.stock(t,o)>=a))return;for(let o in s.need)this.pull(t,o,s.need[o]);i.busy=1,i.p=0}i.p+=e/4,t.s=(t.s||0)-e,t.s<=0&&(t.s=1,n.snd.at("place",{x:t.x,y:t.y,z:t.z},.6,"metal")),i.p>=1&&(i.busy=0,this.send(t,s.key,s.n))}siren(t){let e=this.G,i=e.world,n=e.ents.some(o=>o.kind!=="dust"&&!o.dead&&Math.hypot(o.x-t.x-.5,o.z-t.z-.5)<10),s=i.meta(t.x,t.y,t.z)&3|(n?4:0);s!==i.meta(t.x,t.y,t.z)&&i.set(t.x,t.y,t.z,C.siren,s,!1),n&&(t.s=(t.s||0)+1,t.s%3===0&&e.snd.at("beep",{x:t.x,y:t.y,z:t.z},1))}radio(t,e,i){let n=this.G,s=n.world;if(!(s.meta(e.x,e.y,e.z)&4)){n.decoy?.[3]===t&&(n.decoy=null);return}let o=this.tile(e.x,e.y,e.z,!0);o.life=(o.life??70)-i,n.decoy=[e.x+.5,e.y,e.z+.5,t],e.s=(e.s||0)-i,e.s<=0&&(e.s=.33,n.snd.at("radio",{x:e.x,y:e.y,z:e.z},1)),Math.random()<i&&n.noise(e.x+.5,e.y,e.z+.5,24),o.life<=0&&(o.life=70,n.decoy=null,s.set(e.x,e.y,e.z,C.radio,s.meta(e.x,e.y,e.z)&3))}grow(t,e){let i=this.G,n=i.world,s=n.meta(t.x,t.y,t.z),o=s>>3;if(o<1||o>=3)return;let a=this.tile(t.x,t.y,t.z,!0);a.g=(a.g||0)+e*(i.lum(t.x,t.y+1,t.z)>.25?1:.4),a.g>42&&(a.g=0,n.set(t.x,t.y,t.z,C.bed,s&7|o+1<<3))}unhead(t){let e=this.heads.get(t);e&&(this.G.R.scene.remove(e),this.heads.delete(t))}turret(t,e,i){let n=this.G,s=this.heads.get(t);s||(s=new jt(this.hg||=xi([{b:[5,5,3,11,11,12],tex:"cast",tint:"#a5241c",glow:0},{b:[6.5,7,12,9.5,9.5,17],tex:"metal",tint:"#ffffff",glow:0},{b:[5.5,11,5,7,12.4,6.5],tex:"glow",tint:"#ff5030",glow:2}]),n.R.objMat()),s.position.set(e.x+.5,e.y+.72,e.z+.5),n.R.scene.add(s),this.heads.set(t,s),e.yaw=0,e.cool=0);let o=n.world.light(e.x+.5,e.y+1,e.z+.5,[0,0,0,0]);s.material.uniforms.uL.value.set(o[0]/255,o[1]/255,o[2]/255,o[3]/255);let a=this.on.has(t),c=this.tile(e.x,e.y,e.z,!0);e.cool-=i,(c.ammo||0)<12&&(e.look=(e.look||0)-i)<0&&(e.look=1,c.ammo=(c.ammo||0)+this.pull(e,"staple",24));let l=null,h=13;if(a&&c.ammo>0)for(let u of n.ents){if(u.kind==="dust"||u.dead||u.kind==="paper"&&!u.woke)continue;let f=Math.hypot(u.x-e.x-.5,u.z-e.z-.5);f<h&&n.world.see(e.x+.5,e.y+1,e.z+.5,u.x,u.y+u.K.tall*.6,u.z)&&(h=f,l=u)}if(l){let u=Math.atan2(l.x-e.x-.5,l.z-e.z-.5),f=u-e.yaw;if(f=Math.atan2(Math.sin(f),Math.cos(f)),e.yaw+=f*Math.min(1,i*9),s.rotation.y=e.yaw,Math.abs(f)<.2&&e.cool<=0){e.cool=.42,c.ammo--;let d=new B(e.x+.5+Math.sin(u)*.6,e.y+.75,e.z+.5+Math.cos(u)*.6),m=new B(l.x,l.y+l.K.tall*.55,l.z).sub(d).normalize();n.shoot(d,m,10,"turret"),n.snd.at("staple",d,1)}}else e.yaw+=a?Math.sin(this.t*.6+e.x)*i*.8:0,s.rotation.y=e.yaw;s.rotation.x=a?0:.35}use(t,e,i,n,s,o){let a=this.G,c=a.world,l=a.s,h=c.meta(e,i,n),u=a.inv.held(),f={x:e+.5,y:i+.5,z:n+.5};if(t==="loot"){let d=this.tile(e,i,n,!0);if(d.open)return a.say("\u041F\u0443\u0441\u0442\u043E.",900),!0;d.open=1,a.snd.at(s===C.locker||s===C.shelf?"door":"page",f,1);let y={...a.story.rich?.(e,i,n,s)||Ia(a.floor,l.seed,e,i,n,s===C.locker)};a.story.first&&(y.board=(y.board||0)+2);for(let g in y)a.give(g,y[g]);return a.stat.loot=(a.stat.loot||0)+1,!0}if(t==="door")return c.set(e,i,n,C.door,h^4),a.snd.at("door",f,1),a.noise(e,i,n,5),!0;if(t==="craft")return a.ui.open("craft"),!0;if(t==="chest"){let d=this.tile(e,i,n,!0);return d.inv||=Array(s===C.drill?6:24).fill(null),a.ui.open("chest",{inv:d.inv,name:o.name}),a.snd.at("door",f,.6),!0}if(t==="press")return a.ui.open("press",{t:this.tile(e,i,n,!0)}),!0;if(t==="seat"){l.seat=[a.floor,e,i,n];let d=a.player;return d.sit={x:e,y:i,z:n},d.x=e+.5,d.y=i+.57,d.z=n+.5,d.yaw=[0,1,2,3][h&3]*Math.PI/2,d.vx=d.vz=d.vy=0,a.say("\u0422\u0435\u043F\u0435\u0440\u044C \u044D\u0442\u043E \u0442\u0432\u043E\u0451 \u043C\u0435\u0441\u0442\u043E. \u0421\u0438\u0434\u044F, \u0442\u044B \u043B\u0435\u0447\u0438\u0448\u044C\u0441\u044F, \u0430 \u0432\u0440\u0435\u043C\u044F \u0438\u0434\u0451\u0442 \u0431\u044B\u0441\u0442\u0440\u0435\u0435.",3200),a.save(),!0}if(t==="gen"){let d=this.tile(e,i,n,!0),m=u&&tf[u.k];if(m){let g=Math.min(u.n,Math.max(1,Math.ceil((400-(d.fuel||0))/m)));if((d.fuel||0)>395)return a.say("\u0411\u0430\u043A \u043F\u043E\u043B\u043D\u044B\u0439.",1200),!0;d.fuel=(d.fuel||0)+m*g,a.inv.use(g),a.snd.at("place",f,1,"metal")}let y=this.nets.find(g=>g.m.some(p=>p.x===e&&p.y===i&&p.z===n));return a.say(d.fuel>0?`\u0422\u043E\u043F\u043B\u0438\u0432\u0430 \u043D\u0430 ${Math.ceil(d.fuel)} \u0441. \u0422\u043E\u043A: ${y?.need||0} \u0438\u0437 ${y?.sup||10}.`:"\u0411\u0430\u043A \u043F\u0443\u0441\u0442\u043E\u0439. \u0412\u043E\u0437\u044C\u043C\u0438 \u0432 \u0440\u0443\u043A\u0443 \u0434\u043E\u0441\u043A\u0438, \u0443\u0433\u043E\u043B\u044C \u0438\u043B\u0438 \u0431\u0443\u043C\u0430\u0433\u0443 \u0438 \u043D\u0430\u0436\u043C\u0438 \u0435\u0449\u0451 \u0440\u0430\u0437.",2600),!0}if(t==="turret"){let d=this.tile(e,i,n,!0),m=Math.min(60,a.inv.count("staple"));return m&&(a.inv.take("staple",m),d.ammo=(d.ammo||0)+m,a.snd.at("place",f,1,"metal"),a.ui.bar()),a.say(`\u0421\u043A\u043E\u0431 \u0432 \u0442\u0443\u0440\u0435\u043B\u0438: ${d.ammo||0}.${this.on.has(Pn(e,i,n))?"":" \u041D\u0435\u0442 \u0442\u043E\u043A\u0430."}`,2e3),!0}if(t==="radio")return c.set(e,i,n,C.radio,h^4),a.snd.at("click",f,1),!0;if(t==="bed"){let d=h>>3;return d>=3?(c.set(e,i,n,C.bed,h&7),a.give("shroom",2+Math.floor(Math.random()*2)),a.give("spore",1+Math.floor(Math.random()*2)),a.snd.play("pick")):d?a.say(a.lum(e,i+1,n)>.25?"\u0413\u0440\u0438\u0431\u044B \u0440\u0430\u0441\u0442\u0443\u0442.":"\u0413\u0440\u0438\u0431\u044B \u0440\u0430\u0441\u0442\u0443\u0442, \u043D\u043E \u0431\u0435\u0437 \u0441\u0432\u0435\u0442\u0430 \u043C\u0435\u0434\u043B\u0435\u043D\u043D\u043E.",1500):a.inv.take("spore",1)?(c.set(e,i,n,C.bed,h&7|8),a.snd.at("place",f,1,"soft"),a.ui.bar()):a.say("\u041D\u0443\u0436\u043D\u044B \u0441\u043F\u043E\u0440\u044B. \u041E\u043D\u0438 \u0435\u0441\u0442\u044C \u0443 \u0434\u0438\u043A\u0438\u0445 \u0433\u0440\u0438\u0431\u043E\u0432 \u0438 \u0432 \u043A\u043E\u0440\u043E\u0431\u043A\u0430\u0445.",1900),!0}if(t==="cooler"){let d=this.tile(e,i,n,!0);return(d.n||0)>=3?(a.say("\u041A\u0443\u043B\u0435\u0440 \u043F\u0443\u0441\u0442\u043E\u0439.",1200),!0):(d.n=(d.n||0)+1,a.snd.play("bub"),a.give("water",1),!0)}if(t==="bag"){let d=this.tile(e,i,n);return d?.inv&&(d.inv=d.inv.filter(m=>{let y=a.inv.add(m.k,m.n);return m.n=y,y>0})),d?.inv?.length?a.say("\u041D\u0435 \u0432\u0441\u0451 \u0432\u043B\u0435\u0437\u043B\u043E.",1500):(this.kill(e,i,n),c.set(e,i,n,0),l.bag=null,a.say("\u0412\u0435\u0449\u0438 \u0441\u043D\u043E\u0432\u0430 \u043F\u0440\u0438 \u0442\u0435\u0431\u0435.",1500)),a.snd.play("pick"),a.ui.bar(),!0}return t==="vend"?(a.ui.open("vend"),!0):a.story.use(t,e,i,n,s,h)}};var Ai=270,un=18,Va=95,Qg=[6,8,10,12],ef=[60,75,80,90],fn=[["\u041B\u0438\u0441\u0442 \u0438\u0437 \u0442\u0435\u0442\u0440\u0430\u0434\u0438","\u042F \u0441\u0447\u0438\u0442\u0430\u043B \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u044B: \u0432\u043E\u0441\u0435\u043C\u044C \u0440\u0430\u0437 \u043D\u0430\u043F\u0440\u0430\u0432\u043E, \u0438 \u0441\u043D\u043E\u0432\u0430 \u0442\u0430 \u0436\u0435 \u043A\u043E\u043C\u043D\u0430\u0442\u0430. \u041F\u043E\u0442\u043E\u043C \u043F\u0440\u043E\u0431\u0438\u043B \u0441\u0442\u0435\u043D\u0443, \u0438 \u043A\u043E\u043C\u043D\u0430\u0442\u0430 \u0441\u0442\u0430\u043B\u0430 \u0434\u0440\u0443\u0433\u043E\u0439. \u0421\u0442\u0435\u043D\u044B \u0442\u0443\u0442 \u043D\u0435 \u0433\u043B\u0430\u0432\u043D\u044B\u0435. \u0413\u043B\u0430\u0432\u043D\u044B\u0439 \u0442\u043E\u0442, \u0443 \u043A\u043E\u0433\u043E \u043B\u043E\u043C."],["\u041E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435","\u0423\u0432\u0430\u0436\u0430\u0435\u043C\u044B\u0435 \u0436\u0438\u043B\u044C\u0446\u044B! \u041D\u0430\u043F\u043E\u043C\u0438\u043D\u0430\u0435\u043C: \u043E\u0442\u0431\u043E\u0439 \u0432 23:00. \u041F\u043E\u0441\u043B\u0435 \u043E\u0442\u0431\u043E\u044F \u0441\u0432\u0435\u0442 \u043E\u0442\u043A\u043B\u044E\u0447\u0430\u0435\u0442\u0441\u044F \u043D\u0430 \u0432\u0441\u0451\u043C \u044D\u0442\u0430\u0436\u0435. \u041F\u0440\u043E\u0441\u044C\u0431\u0430 \u043D\u0435 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0442\u044C \u0442\u0435\u043C, \u043A\u0442\u043E \u0441\u0442\u0443\u0447\u0438\u0442. \u0423\u043F\u0440\u0430\u0432\u0434\u043E\u043C."],["\u0417\u0430\u043F\u0438\u0441\u043A\u0430 \u043D\u0430 \u043E\u0431\u043E\u044F\u0445","\u041E\u043D\u0438 \u0438\u0434\u0443\u0442 \u043D\u0430 \u0441\u0432\u0435\u0442 \u0438 \u043D\u0430 \u0448\u0443\u043C. \u0413\u0435\u043D\u0435\u0440\u0430\u0442\u043E\u0440 \u0441\u043B\u044B\u0448\u043D\u043E \u0437\u0430 \u0434\u0432\u0435 \u043A\u043E\u043C\u043D\u0430\u0442\u044B. \u041E\u0431\u043B\u043E\u0436\u0438 \u0435\u0433\u043E \u043A\u043E\u0432\u0440\u043E\u043B\u0438\u043D\u043E\u043C, \u0438 \u0441\u0442\u0430\u043D\u0435\u0442 \u0442\u0438\u0448\u0435."],["\u0421\u043C\u0435\u0442\u0430, \u043B\u0438\u0441\u0442 3","\u041A\u0430\u0431\u0435\u043B\u044C \u043C\u043E\u0436\u043D\u043E \u0431\u0440\u043E\u0441\u0438\u0442\u044C \u043E\u0442 \u0433\u0435\u043D\u0435\u0440\u0430\u0442\u043E\u0440\u0430 \u043A \u043B\u0438\u0444\u0442\u0443. \u0410 \u043C\u043E\u0436\u043D\u043E \u0432\u0440\u0435\u0437\u0430\u0442\u044C\u0441\u044F \u0432 \u043A\u0430\u0437\u0451\u043D\u043D\u0443\u044E \u043B\u0430\u043C\u043F\u0443 \u043D\u0430 \u043F\u043E\u0442\u043E\u043B\u043A\u0435: \u0434\u0432\u0435 \u0435\u0434\u0438\u043D\u0438\u0446\u044B \u0442\u043E\u043A\u0430 \u0441 \u043A\u0430\u0436\u0434\u043E\u0439, \u043F\u043E\u043A\u0430 \u043D\u0435 \u043E\u0442\u0431\u043E\u0439."],["\u0427\u044C\u044F-\u0442\u043E \u043E\u0442\u043A\u0440\u044B\u0442\u043A\u0430","\u0421\u0442\u0443\u043B\u044C\u044F. \u041F\u043E\u0447\u0435\u043C\u0443 \u0432 \u043F\u0443\u0441\u0442\u044B\u0445 \u043A\u043E\u043C\u043D\u0430\u0442\u0430\u0445 \u0441\u0442\u043E\u043B\u044C\u043A\u043E \u0441\u0442\u0443\u043B\u044C\u0435\u0432? \u041E\u0434\u0438\u043D \u044F \u0442\u043E\u0447\u043D\u043E \u043D\u0435 \u0441\u0442\u0430\u0432\u0438\u043B."],["\u041F\u0440\u043E\u0442\u043E\u043A\u043E\u043B \u0441\u043E\u0431\u0440\u0430\u043D\u0438\u044F","\u0421\u043B\u0443\u0448\u0430\u043B\u0438: \u043E \u043D\u0435\u0437\u0430\u043A\u043E\u043D\u043D\u043E\u0439 \u043F\u0435\u0440\u0435\u043F\u043B\u0430\u043D\u0438\u0440\u043E\u0432\u043A\u0435. \u041F\u043E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u043B\u0438: \u0441\u043D\u043E\u0441\u0438\u0442\u044C. \u041A\u0430\u0436\u0434\u044B\u0439 \u0442\u0440\u0435\u0442\u0438\u0439 \u043E\u0442\u0431\u043E\u0439 \u0423\u043F\u0440\u0430\u0432\u0434\u043E\u043C \u0434\u0435\u043B\u0430\u0435\u0442 \u043E\u0431\u0445\u043E\u0434 \u043B\u0438\u0447\u043D\u043E. \u0423\u0437\u043D\u0430\u0442\u044C \u0435\u0433\u043E \u043B\u0435\u0433\u043A\u043E, \u0432\u043C\u0435\u0441\u0442\u043E \u043B\u0438\u0446\u0430 \u0443 \u043D\u0435\u0433\u043E \u043B\u0430\u043C\u043F\u0430."],["\u0414\u0435\u0442\u0441\u043A\u0438\u0439 \u0440\u0438\u0441\u0443\u043D\u043E\u043A","\u041D\u0430\u0440\u0438\u0441\u043E\u0432\u0430\u043D \u0441\u0435\u0440\u044B\u0439 \u043F\u0443\u0448\u0438\u0441\u0442\u044B\u0439 \u043A\u043E\u043C\u043E\u043A \u0438 \u0433\u0440\u0438\u0431. \u041F\u043E\u0434\u043F\u0438\u0441\u0430\u043D\u043E: \xAB\u041E\u043D \u0445\u043E\u0434\u0438\u0442 \u0437\u0430 \u043C\u043D\u043E\u0439 \u0438 \u043D\u043E\u0441\u0438\u0442 \u043C\u043D\u0435 \u0433\u0432\u043E\u0437\u0434\u0438\xBB."],["\u0416\u0443\u0440\u043D\u0430\u043B \u0441\u0430\u043D\u0442\u0435\u0445\u043D\u0438\u043A\u0430","\u0421\u043B\u0443\u0445\u0430\u0447 \u0441\u043B\u0435\u043F\u043E\u0439. \u042F \u0441\u0442\u043E\u044F\u043B \u0432 \u043C\u0435\u0442\u0440\u0435 \u0438 \u043D\u0435 \u0434\u044B\u0448\u0430\u043B, \u043E\u043D \u043F\u0440\u043E\u0448\u0451\u043B \u043C\u0438\u043C\u043E. \u041F\u043E\u0442\u043E\u043C \u0443 \u043C\u0435\u043D\u044F \u0432 \u043A\u0430\u0440\u043C\u0430\u043D\u0435 \u0437\u0430\u0437\u0432\u0435\u043D\u0435\u043B\u0438 \u043A\u043B\u044E\u0447\u0438."],["\u041F\u0430\u043C\u044F\u0442\u043A\u0430 \u043F\u043B\u043E\u0432\u0446\u0430","\u0412 \u0431\u0430\u0441\u0441\u0435\u0439\u043D\u0430\u0445 \u0433\u043B\u0443\u0431\u043E\u043A\u043E. \u041E\u043D\u0430 \u0436\u0438\u0432\u0451\u0442 \u043D\u0430 \u0434\u043D\u0435 \u0438 \u043D\u0430 \u0431\u0435\u0440\u0435\u0433 \u043D\u0435 \u0432\u044B\u0445\u043E\u0434\u0438\u0442. \u041D\u043E \u0440\u0443\u043A\u0438 \u0443 \u043D\u0435\u0451 \u0434\u043B\u0438\u043D\u043D\u0435\u0435, \u0447\u0435\u043C \u043A\u0430\u0436\u0435\u0442\u0441\u044F."],["\u041E\u0431\u0440\u044B\u0432\u043E\u043A \u043F\u043B\u0430\u043D\u0430","\u041D\u0430\u0434 \u043F\u043E\u0442\u043E\u043B\u043E\u0447\u043D\u043E\u0439 \u043F\u043B\u0438\u0442\u043A\u043E\u0439 \u0435\u0441\u0442\u044C \u043C\u0435\u0441\u0442\u043E. \u0422\u0430\u043C \u043D\u0435 \u0431\u044B\u0432\u0430\u0435\u0442 \u0436\u0438\u043B\u044C\u0446\u043E\u0432, \u0437\u0430\u0442\u043E \u0431\u044B\u0432\u0430\u044E\u0442 \u043A\u043E\u0440\u043E\u0431\u043A\u0438. \u041D\u0443\u0436\u043D\u0430 \u043B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0438 \u043B\u043E\u043C."],["\u041F\u0438\u0441\u044C\u043C\u043E \u0431\u0435\u0437 \u0430\u0434\u0440\u0435\u0441\u0430","\u0414\u0432\u0435 \u043E\u0434\u0438\u043D\u0430\u043A\u043E\u0432\u044B\u0435 \u0434\u0432\u0435\u0440\u0438 \u0440\u0430\u0431\u043E\u0442\u0430\u044E\u0442 \u043A\u0430\u043A \u043E\u0434\u043D\u0430. \u042F \u043F\u043E\u0441\u0442\u0430\u0432\u0438\u043B \u043F\u0435\u0440\u0432\u0443\u044E \u0434\u043E\u043C\u0430, \u0432\u0442\u043E\u0440\u0443\u044E \u0443 \u043B\u0438\u0444\u0442\u0430. \u0422\u0435\u043F\u0435\u0440\u044C \u044F \u043D\u0438\u0433\u0434\u0435 \u043D\u0435 \u0431\u044B\u0432\u0430\u044E \u043F\u043E\u0434\u043E\u043B\u0433\u0443."],["\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u044F\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430","\u041D\u0430\u0432\u0435\u0440\u0445\u0443 \u0435\u0441\u0442\u044C \u043B\u044E\u043A. \u0428\u0430\u0445\u0442\u0430 \u043F\u0443\u0441\u0442\u0430\u044F, \u043B\u0435\u0441\u0442\u043D\u0438\u0446 \u043D\u0435\u0442. \u041D\u043E \u0443 \u043C\u0435\u043D\u044F \u043F\u043E\u043B\u043D\u044B\u0435 \u043A\u0430\u0440\u043C\u0430\u043D\u044B \u0441\u0442\u0435\u043D."]],Wa=class{constructor(t){this.G=t,this.box=new Map}get s(){return this.G.s}enter(t){let e=this.s;this.lift=e.lift[t],this.pows={},this.spawnT=6,this.raidOn=!1,this.trial=null,this.ambT=4,this.G.raidGoal=null,this.G.decoy=null,this.G.gridTo=this.phase()==="night"?0:1,this.G.gl=this.G.gridTo,this.first=t===0&&!e.made.bench,this.goo&&(this.G.R.scene.remove(this.goo),this.goo=null),t===4&&this.shaft(),t===5&&(this.G.gridTo=this.G.gl=1,this.G.player.lamp=!1,["dark","low","hum"].forEach(i=>this.G.snd.set(i,0,1)),this.G.snd.set("air",.02,1),this.G.say("\u0423\u0442\u0440\u043E. \u041F\u0430\u0445\u043D\u0435\u0442 \u043A\u0440\u0430\u0441\u043A\u043E\u0439 \u0438 \u0447\u044C\u0438\u043C-\u0442\u043E \u0443\u0436\u0438\u043D\u043E\u043C.",4200))}revive(){let t=this.s;this.phase()!=="day"&&(t.t=20),this.raidOn=!1,this.lift?.called&&!this.lift.here&&(this.lift.called=0),t.floor===4&&(t.edits[4]={},t.tiles[4]={},this.gs=0,this.ate=4)}phase(t=this.s.t){return t<Ai?"day":t<Ai+un?"dusk":"night"}clock(){let t=this.s.t,i=(t<Ai+un?7+t/(Ai+un)*16:23+(t-Ai-un)/Va*8)%24;return String(Math.floor(i)).padStart(2,"0")+":"+String(Math.floor(i%1*6)*10).padStart(2,"0")}isRaid(t=this.s.night){return t%(this.s.level?2:3)===0&&t>0}update(t){let e=this.G,i=this.s,n=e.player;if(i.floor===5)return;if(i.floor===4)return this.shaftStep(t);if(this.trial)return this.trialStep(t);let s=this.phase(),o=this.lift?.called&&!this.lift.here;(!o||s==="night")&&(i.t+=t*(n.sit&&!o?6:1)),e.creative&&(i.t=Math.min(i.t,Ai-5));let a=this.phase();if(s==="day"&&a==="dusk"&&(e.snd.play("siren"),e.say(this.isRaid(i.night+1)?"\u0421\u043A\u043E\u0440\u043E \u043E\u0442\u0431\u043E\u0439, \u0438 \u0441\u0435\u0433\u043E\u0434\u043D\u044F \u043E\u0431\u0445\u043E\u0434. \u0423\u043F\u0440\u0430\u0432\u0434\u043E\u043C \u0438\u0434\u0451\u0442 \u043B\u0438\u0447\u043D\u043E.":"\u0421\u043A\u043E\u0440\u043E \u043E\u0442\u0431\u043E\u0439. \u0421\u0432\u0435\u0442 \u043F\u043E\u0433\u0430\u0441\u043D\u0435\u0442, \u0437\u0430\u043A\u0440\u044B\u0432\u0430\u0439\u0441\u044F.",5200),n.sit=null),a==="dusk"?e.flick=Math.random()<.12?.25:1:e.flick=this.flickT>0&&Math.random()<.3?.1:1,this.flickT=Math.max(0,(this.flickT||0)-t),s!=="night"&&a==="night"&&(i.night++,e.gridTo=0,e.snd.play("off"),this.spawnT=3,this.bossed=!1,n.sit=null,e.say(`\u041E\u0442\u0431\u043E\u0439 ${i.night}.`,2400)),i.t>=Ai+un+Va&&(i.t=0,e.gridTo=1,e.snd.play("lamps"),e.snd.play("good"),i.lived=(i.lived||0)+1,e.say(`\u041F\u043E\u0434\u044A\u0451\u043C. \u041E\u0442\u0431\u043E\u0435\u0432 \u043F\u0435\u0440\u0435\u0436\u0438\u0442\u043E: ${i.lived}.`,3200),this.dawn=12,e.give("token",1+i.floor),e.save()),this.dawn>0){this.dawn-=t;for(let c of e.ents)c.kind!=="dust"&&(c.night||c.kind==="boss")&&(!e.inview(c.x,c.y+1,c.z,1)||!c.sees()||this.dawn<1)&&(e.puff(c.x,c.y+1,c.z,"#3a2f24",10,.4),c.die(!0))}this.populate(t,a),this.lifting(t),this.haunt(t),this.auto(t),this.ambient(t,a)}ambient(t,e){let i=this.G,n=i.snd,s=i.player,o=this.s.floor,a=Math.min(1,i.lum(s.x,s.y+2,s.z)*1.6);n.set("hum",i.grid>.4?.012+a*.03:0,.15),n.set("dark",i.grid>.4?.012:.055,1.2),n.set("low",[.02,.05,.03,.025][o]||.03,2),n.set("air",o===2?.05:o===1?.035:.012,2)}hostile(){return this.G.ents.filter(t=>t.kind!=="dust"&&!t.dead&&!t.ghost)}spawn(t,e,i,n={}){let s=this.G;if(t==="swimmer")return this.swimmer();let a=ju(s,e,i,t==="stool"||t==="dust"?1:2);if(!a)return null;let c=new ni(s,t,...a,n);return s.ents.push(c),c}make(t,e,i,n,s={}){let o=new ni(this.G,t,e,i,n,s);return this.G.ents.push(o),o}swimmer(){let t=this.G,e=t.player,i=t.world;for(let n=0;n<60;n++){let s=Math.random()*6.3,o=9+Math.random()*18,a=Math.floor(e.x+Math.cos(s)*o),c=Math.floor(e.z+Math.sin(s)*o);if(i.get(a,3,c)===C.water&&i.get(a,2,c)===C.water){let l=new ni(t,"swimmer",a+.5,2.3,c+.5);return t.ents.push(l),l}}return null}kindFor(){let t=this.s.floor,e=Math.random(),i=this.s.night;return(t>0||i>1)&&Math.random()<.1+t*.02&&!this.G.ents.some(n=>n.kind==="queue")?"queue":t===0?i<2?e<.6?"tenant":"stool":e<.45?"tenant":e<.8?"stool":"paper":t===1?e<.4?"listener":e<.7?"stool":"tenant":t===2?e<.5?"tenant":"stool":e<.4?"tenant":e<.75?"stool":"paper"}populate(t,e){let i=this.G,n=this.s;if(i.creative)return;this.spawnT-=t;let s=this.hostile(),o=n.night,a=n.floor;if(this.lift?.called&&!this.lift.here){if(this.spawnT<=0&&this.powered){this.spawnT=13-a;let l=1+(a>1?1:0)+(Math.random()<.5?1:0);for(let h=0;h<l&&s.length+h<9;h++){let u=this.spawn(this.kindFor(),15,25,{raid:!0,night:!0});u&&u.spot()}}return}if(e==="night"){let l=Math.min(3+o,10)+a+(n.level||0);if(this.isRaid()&&!this.bossed&&n.t>Ai+un+12){let h=this.spawn("boss",18,26,{raid:!0,night:!0})||this.spawn("boss",12,27,{raid:!0,night:!0});h&&(this.bossed=!0,h.spot(),i.say("\u041E\u0431\u0445\u043E\u0434.",2400))}if(this.spawnT<=0&&(this.spawnT=Math.max(4.5,11-o*.8-a),s.length<l)){let h=this.spawn(this.kindFor(),14,25,{night:!0});h&&Math.random()<.55+o*.06&&(h.raid=!0)}}else if(this.spawnT<=0){this.spawnT=11;let l=(a===0?o?1+Math.min(2,o>>1):0:2)+(a===1?1:0);s.filter(h=>!h.K.water).length<l&&this.spawn(this.kindFor(),19,27),a===2&&s.filter(h=>h.K.water).length<3&&this.swimmer(),a!==2&&n.time>70&&i.ents.filter(h=>h.kind==="dust"&&!h.tame).length<1&&Math.random()<.5&&this.spawn("dust",9,20)}if(this.chairT=(this.chairT||0)-t,this.chairT<0&&(o>0||n.time>200||a>0)){this.chairT=.4;let l=i.player,h=i.world,u=Math.floor(l.x),f=Math.floor(l.z),d=Math.floor(l.y+.1);for(let m=f-3;m<=f+3;m++)for(let y=u-3;y<=u+3;y++)if(h.get(y,d,m)===C.chair&&ks(y,d,m,n.seed^8)<.34){let g=h.meta(y,d,m)&3;h.set(y,d,m,0);let p=new ni(i,"stool",y+.5,d,m+.5,{yaw:[Math.PI,-Math.PI/2,0,Math.PI/2][g]});i.ents.push(p),p.spot(),n.said.stool||(n.said.stool=1,i.say("\u042D\u0442\u043E \u043D\u0435 \u0441\u0442\u0443\u043B!",1800))}}}haunt(t){let e=this.G,i=this.s,n=e.player;if(!e.creative&&(!i.said.first&&i.floor===0&&i.time>58&&this.out()&&i.stat.built>1&&(i.said.first=1,this.flickT=2.2,e.snd.play("lamps"),setTimeout(()=>{let s=this.spawn("tenant",11,20,{hp:55})||this.spawn("tenant",7,26,{hp:55});s&&(s.spot(),this.firstE=s),e.say("\u041E\u043D \u0442\u0435\u0431\u044F \u0432\u0438\u0434\u0438\u0442. \u0417\u0430\u043B\u043E\u0436\u0438 \u043F\u0440\u043E\u0445\u043E\u0434 \u0431\u043B\u043E\u043A\u0430\u043C\u0438 \u0438\u043B\u0438 \u0431\u0435\u0439 \u043B\u043E\u043C\u043E\u043C.",5200)},1500)),this.madT=(this.madT??14)-t,(i.mind<38||e.trip>.4)&&this.madT<=0)){this.madT=7+Math.random()*12;let s=Math.random(),o=n.yaw+Math.PI+(Math.random()-.5),a={x:n.x-Math.sin(o)*3,y:n.y,z:n.z-Math.cos(o)*3};if(s<.25)e.snd.at("knock",a,1);else if(s<.5)e.snd.at("whisper",a,1.4);else if(s<.72)[0,450,900,1300].forEach((c,l)=>setTimeout(()=>e.snd.at("foot",{x:a.x*(1-l*.15)+n.x*l*.15,y:n.y,z:a.z*(1-l*.15)+n.z*l*.15},1,"tenant"),c));else{let c=e.look();for(let l=8;l>3;l-=.7){let h=n.x+c.x*l,u=n.z+c.z*l,f=e.world;if(!f.get(Math.floor(h),St+1,Math.floor(u))&&!f.get(Math.floor(h),St+2,Math.floor(u))&&f.see(n.x,n.y+1.5,n.z,h,St+2,u)){let d=new ni(e,"tenant",h,St+1,u,{ghost:!0,yaw:Math.atan2(-c.x,-c.z)});d.update=function(m){this.t+=m,this.d=this.far(),this.pose(m),(this.t>(this.t0||=this.t)+1.3||this.d<3)&&(e.snd.play("sting"),this.die(!0))},e.ents.push(d);break}}}}}out(){let t=this.G.player;return Math.max(Math.abs(t.x-8.5),Math.abs(t.z-8.5))>7}placed(t){t==="seat"&&this.s.seat==null&&this.G.say("\u041F\u0440\u0438\u0441\u044F\u0434\u044C \u0432 \u043A\u0440\u0435\u0441\u043B\u043E (E), \u0447\u0442\u043E\u0431\u044B \u043E\u043D\u043E \u0441\u0442\u0430\u043B\u043E \u0442\u0432\u043E\u0438\u043C \u043C\u0435\u0441\u0442\u043E\u043C.",2800)}made(t){this.s.made[t]=(this.s.made[t]||0)+1,t==="bench"&&(this.first=!1)}nest(){let t=this.G;t.snd.play("gong"),t.say("\u0413\u043D\u0435\u0437\u0434\u043E \u0440\u0430\u0437\u043E\u0440\u0435\u043D\u043E.",2200);for(let e=0;e<3;e++)this.spawn("stool",9,20)?.spot()}liftNeed(){return Qg[this.s.floor]||99}power(t,e,i){(this.pows||={})[(i.x>>4)+","+(i.z>>4)]={sup:t,ok:e,t:this.G.time}}powAt(t,e){let i=this.pows?.[(Math.floor(t)>>4)+","+(Math.floor(e)>>4)];return i&&this.G.time-i.t<.8?i:null}get powered(){let t=this.lift?.at;return this.G.creative||!!(t&&this.powAt(t[0],t[1])?.ok)}liftPos(){let t=this.s;if(this.lift?.at)return this.lift.at;let e=ns(t.floor,t.seed,"lift")[0];return e?[e[0]*at+8.5,e[1]*at+12.5]:null}lifting(t){let e=this.lift,i=this.G;!e?.called||e.here||(this.powered?(e.left-=t,this.ls=(this.ls||0)-t,this.ls<=0&&(this.ls=1.3,i.snd.at("lift",{x:e.at[0],y:St+3,z:e.at[1]-3},1.4)),e.left<=0&&this.arrive()):(this.ws=(this.ws||0)-t)<=0&&(this.ws=7,i.say("\u041B\u0438\u0444\u0442 \u0441\u0442\u043E\u0438\u0442: \u043D\u0435\u0442 \u0442\u043E\u043A\u0430.",2200)))}arrive(){let t=this.lift,e=this.G,i=e.world;t.here=1;let n=Math.floor(t.at[0]/at)*at,s=Math.floor(t.at[1]/at)*at;for(let o=St+1;o<St+4;o++)for(let a=7;a<=9;a++)i.set(n+a,o,s+10,0);i.set(n+10,St+2,s+10,C.liftbtn,4),e.raidGoal=null,e.snd.at("ding",{x:t.at[0],y:St+2,z:t.at[1]-2},2),e.say("\u041B\u0438\u0444\u0442 \u043F\u0440\u0438\u0435\u0445\u0430\u043B. \u0417\u0430\u0445\u043E\u0434\u0438.",4e3),this.hostile().forEach(o=>{o.raid=!1}),e.save()}inCab(){let t=this.G.player,e=this.s,i=(t.x%at+at)%at,n=(t.z%at+at)%at,s=ln(e.floor,e.seed,Math.floor(t.x/at),Math.floor(t.z/at)),o=i>7&&i<10&&n>7&&n<10&&t.y<St+3;return s==="lift"&&this.lift?.here&&o?"down":s==="start"&&e.floor>0&&e.floor<4&&o?"up":null}ride(t){let e=this.G;if(e.fade)return;e.fade=1,e.snd.play("door"),e.snd.play("lift",1.5),e.mode="ride";let i=this.s.floor;setTimeout(()=>{let n=this.s,s=t<i&&n.lift[t]?.at;e.player.lamp=!1,e.enter(t,s?{x:Math.floor(s[0]/at)*at+8.5,y:St+1,z:Math.floor(s[1]/at)*at+8.6,yaw:Math.PI}:null),e.fade=0,e.mode="play",e.snd.play("ding"),e.save(),e.ui.card(ze[t])},900)}use(t,e,i,n,s,o){let a=this.G,c=this.s,l=a.world;if(t==="lift"){let h=this.lift,u=c.floor;if(ln(u,c.seed,e>>4,n>>4)==="start")return a.ui.open("lift"),!0;if(h.here)return a.say("\u041B\u0438\u0444\u0442 \u0443\u0436\u0435 \u0437\u0434\u0435\u0441\u044C. \u0417\u0430\u0445\u043E\u0434\u0438 \u0432\u043D\u0443\u0442\u0440\u044C.",1600),!0;if(h.called)return a.say(`\u041B\u0438\u0444\u0442 \u0435\u0434\u0435\u0442: ${Math.ceil(h.left)} \u0441.`,1400),!0;if(!a.creative){if(u===1&&Object.keys(c.valves).length<3)return a.snd.play("no"),a.say(`\u041D\u0435\u0442 \u0434\u0430\u0432\u043B\u0435\u043D\u0438\u044F. \u041E\u0442\u043A\u0440\u043E\u0439 \u0432\u0435\u043D\u0442\u0438\u043B\u0438 \u0432 \u043A\u043E\u0442\u0435\u043B\u044C\u043D\u044B\u0445: ${Object.keys(c.valves).length} \u0438\u0437 3.`,3e3),!0;if(u===2&&!a.inv.count("liftkey")&&!c.said.key)return a.snd.play("no"),a.say("\u0412 \u043F\u0430\u043D\u0435\u043B\u0438 \u0434\u044B\u0440\u0430 \u0432\u043C\u0435\u0441\u0442\u043E \u043A\u043D\u043E\u043F\u043A\u0438. \u041A\u043D\u043E\u043F\u043A\u0430 \u0443\u0442\u043E\u043D\u0443\u043B\u0430 \u0432 \u0433\u043B\u0443\u0431\u043E\u043A\u043E\u043C \u0431\u0430\u0441\u0441\u0435\u0439\u043D\u0435.",3400),!0;if(u===3&&Object.keys(c.stamps).length<3)return a.snd.play("no"),a.say(`\u041D\u0443\u0436\u043D\u044B \u0442\u0440\u0438 \u043F\u0435\u0447\u0430\u0442\u0438. \u0415\u0441\u0442\u044C ${Object.keys(c.stamps).length}.`,2600),!0;if(u===3){let g=a.inv.a.reduce((p,_)=>p+(_&&he[_.k].block!=null&&!Ct[he[_.k].block].model?_.n:0),0);if(g<70)return a.snd.play("no"),a.say(`\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0439 \u043B\u0438\u0444\u0442 \u0438\u0434\u0451\u0442 \u0432 \u0448\u0430\u0445\u0442\u0443 \u0431\u0435\u0437 \u043B\u0435\u0441\u0442\u043D\u0438\u0446. \u041D\u0443\u0436\u043D\u043E 70 \u0431\u043B\u043E\u043A\u043E\u0432 \u043F\u0440\u0438 \u0441\u0435\u0431\u0435, \u0435\u0441\u0442\u044C ${g}.`,4600),!0}}let d=this.powAt(e,n);if(!d?.ok&&!a.creative)return a.snd.play("empty"),a.say(`\u041B\u0438\u0444\u0442\u0443 \u043D\u0443\u0436\u043D\u043E ${this.liftNeed()} \u0435\u0434\u0438\u043D\u0438\u0446 \u0442\u043E\u043A\u0430, \u0441\u0435\u0439\u0447\u0430\u0441 ${d?d.sup:0}. \u041F\u043E\u0441\u0442\u0430\u0432\u044C \u0433\u0435\u043D\u0435\u0440\u0430\u0442\u043E\u0440 \u0432\u043F\u043B\u043E\u0442\u043D\u0443\u044E \u043A \u0448\u0430\u0445\u0442\u0435 \u0438\u043B\u0438 \u043F\u0440\u043E\u0442\u044F\u043D\u0438 \u043A\u0430\u0431\u0435\u043B\u044C.`,4600),!0;u===2&&a.inv.take("liftkey",1)&&(c.said.key=1,a.ui.bar()),Object.assign(h,{called:1,left:a.creative?3:ef[u],at:[(e>>4)*at+8.5,(n>>4)*at+12.5]});let m=a.nets.nets.find(g=>g.m.some(p=>p.x===e&&p.y===i&&p.z===n)),y=m?.m.find(g=>g.id===C.gen);return a.raidGoal=y?[y.x+.5,y.y,y.z+.5]:null,this.spawnT=5,a.snd.play("gong"),a.say(a.creative?"\u041B\u0438\u0444\u0442 \u0435\u0434\u0435\u0442.":`\u041B\u0438\u0444\u0442 \u0435\u0434\u0435\u0442 ${ef[u]} \u0441\u0435\u043A\u0443\u043D\u0434, \u0438 \u044D\u0442\u043E \u0441\u043B\u044B\u0448\u0438\u0442 \u0432\u0435\u0441\u044C \u044D\u0442\u0430\u0436. \u0414\u0435\u0440\u0436\u0438 \u0442\u043E\u043A.`,a.creative?1500:4800),!0}if(t==="note"){let h=fn[c.notes.length%fn.length],u=c.notes.length;return u<fn.length&&c.notes.push(u),l.set(e,i,n,0),a.snd.play("page"),a.ui.open("note",{title:h[0],text:h[1]}),u<fn.length&&a.give("token",1),!0}if(t==="valve"){let h=(e>>4)+","+(n>>4);if(c.valves[h])return a.say("\u042D\u0442\u043E\u0442 \u0432\u0435\u043D\u0442\u0438\u043B\u044C \u0443\u0436\u0435 \u043E\u0442\u043A\u0440\u044B\u0442.",1200),!0;c.valves[h]=1,l.set(e,i,n,C.valve,o|4),a.snd.play("gong"),a.noise(e,i,n,30);let u=Object.keys(c.valves).length;return a.say(u<3?`\u041F\u0430\u0440 \u043F\u043E\u0448\u0451\u043B. \u0412\u0435\u043D\u0442\u0438\u043B\u0438: ${u} \u0438\u0437 3.`:"\u0414\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0435\u0441\u0442\u044C. \u0422\u0435\u043F\u0435\u0440\u044C \u043B\u0438\u0444\u0442\u0443 \u043D\u0443\u0436\u0435\u043D \u0442\u043E\u043B\u044C\u043A\u043E \u0442\u043E\u043A.",3e3),this.spawn("listener",12,24)?.spot(),!0}return t==="home"?(this.win(),!0):t==="term"?this.term(e,i,n):!1}rich(t,e,i,n){let s=this.s,o=ln(s.floor,s.seed,t>>4,i>>4);if(s.floor===2&&o==="deep"&&n===C.locker&&!s.said.gotkey)return s.said.gotkey=1,{liftkey:1,token:3};if(o==="vault"&&n===C.locker){let a=Rn(t,7,i,s.seed)%6;return[{battery:2,token:4},{stapler:1,staple:24},{scrap:8,wire:5},{turret:1,staple:30},{camera:1,battery:1},{reinf:12,token:3}][a]}return null}term(t,e,i){let n=this.G,s=this.s,o=ln(s.floor,s.seed,t>>4,i>>4);if(o==="hall")return n.ui.open("ask",{title:"\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u0436\u0438\u043B\u044C\u0446\u0430",text:s.stamps["hall"+s.floor]?"\u0422\u044B \u0443\u0436\u0435 \u043F\u0440\u043E\u0448\u0451\u043B \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0443 \u043D\u0430 \u044D\u0442\u043E\u043C \u044D\u0442\u0430\u0436\u0435. \u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C \u0440\u0430\u0434\u0438 \u0436\u0435\u0442\u043E\u043D\u043E\u0432?":"\u0421\u0435\u0439\u0447\u0430\u0441 \u0442\u044B \u043E\u043A\u0430\u0436\u0435\u0448\u044C\u0441\u044F \u0432 \u043A\u043E\u0440\u0438\u0434\u043E\u0440\u0435. \u0417\u0430\u043F\u043E\u043C\u043D\u0438 \u0435\u0433\u043E. \u0415\u0441\u043B\u0438 \u0432\u0441\u0451 \u043A\u0430\u043A \u0431\u044B\u043B\u043E, \u0438\u0434\u0438 \u0432\u043F\u0435\u0440\u0451\u0434. \u0415\u0441\u043B\u0438 \u0447\u0442\u043E-\u0442\u043E \u0438\u0437\u043C\u0435\u043D\u0438\u043B\u043E\u0441\u044C, \u043F\u043E\u0432\u043E\u0440\u0430\u0447\u0438\u0432\u0430\u0439 \u043D\u0430\u0437\u0430\u0434. \u041D\u0443\u0436\u043D\u043E \u043F\u044F\u0442\u044C \u0432\u0435\u0440\u043D\u044B\u0445 \u043E\u0442\u0432\u0435\u0442\u043E\u0432 \u043F\u043E\u0434\u0440\u044F\u0434.",yes:"\u041D\u0430\u0447\u0430\u0442\u044C",act:()=>this.startTrial()}),!0;let a=(c,l,h)=>{if(s.stamps[c])return n.ui.open("note",{title:"\u0422\u0435\u0440\u043C\u0438\u043D\u0430\u043B",text:"\u041F\u0435\u0447\u0430\u0442\u044C \u0443\u0436\u0435 \u0432\u044B\u0434\u0430\u043D\u0430. \u041E\u0447\u0435\u0440\u0435\u0434\u044C \u0438\u0434\u0451\u0442 \u0434\u0430\u043B\u044C\u0448\u0435."});if(!l)return n.ui.open("note",{title:"\u0422\u0435\u0440\u043C\u0438\u043D\u0430\u043B",text:h});s.stamps[c]=1,n.give("stamp",1),n.snd.play("gong"),n.ui.open("note",{title:"\u0422\u0435\u0440\u043C\u0438\u043D\u0430\u043B",text:"\u041F\u0440\u043E\u0432\u0435\u0440\u0435\u043D\u043E. \u041F\u0435\u0447\u0430\u0442\u044C \u0432\u044B\u0434\u0430\u043D\u0430. \u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439."}),n.save()};return o==="registry"?a("home",s.home3,"\u0420\u0435\u0435\u0441\u0442\u0440 \u0436\u0438\u043B\u044C\u044F. \u041F\u0435\u0447\u0430\u0442\u044C \u0432\u044B\u0434\u0430\u0451\u0442\u0441\u044F \u0442\u0435\u043C, \u0443 \u043A\u043E\u0433\u043E \u043D\u0430 \u044D\u0442\u043E\u043C \u044D\u0442\u0430\u0436\u0435 \u0435\u0441\u0442\u044C \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0430: \u043A\u0440\u0435\u0441\u043B\u043E, \u0434\u0432\u0435\u0440\u044C \u0438 \u0433\u043E\u0440\u044F\u0449\u0430\u044F \u043B\u0430\u043C\u043F\u0430 \u0440\u044F\u0434\u043E\u043C \u0441 \u043D\u0438\u043C. \u041E\u0431\u0443\u0441\u0442\u0440\u043E\u0439 \u0435\u0451, \u043F\u0440\u0438\u0441\u044F\u0434\u044C \u0432 \u043A\u0440\u0435\u0441\u043B\u043E \u0438 \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0439\u0441\u044F."):o==="office"&&a("photo",Object.keys(s.photos).length>=4,`\u041B\u0438\u0447\u043D\u044B\u0435 \u0434\u0435\u043B\u0430. \u0421\u0434\u0430\u0439 \u0441\u043D\u0438\u043C\u043A\u0438 \u0447\u0435\u0442\u044B\u0440\u0451\u0445 \u0440\u0430\u0437\u043D\u044B\u0445 \u0436\u0438\u043B\u044C\u0446\u043E\u0432. \u0421\u0435\u0439\u0447\u0430\u0441 \u0441\u0434\u0430\u043D\u043E: ${Object.keys(s.photos).length}. \u0424\u043E\u0442\u043E\u0430\u043F\u043F\u0430\u0440\u0430\u0442 \u0435\u0441\u0442\u044C \u0432 \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0435 \u0438 \u043D\u0430 \u0432\u0435\u0440\u0441\u0442\u0430\u043A\u0435.`),!0}auto(t){let e=this.G,i=this.s,n=e.player;if(this.au=(this.au||0)-t,!(this.au>0)){if(this.au=.5,n.sit&&i.floor===3){let s=e.nets.home(6);s.door&&(s.bulb&&e.lum(n.x,n.y+1,n.z)>.2||s.lantern)&&(i.home3||(i.home3=1,e.say("\u041A\u0432\u0430\u0440\u0442\u0438\u0440\u0430 \u0433\u043E\u0442\u043E\u0432\u0430. \u041F\u0435\u0447\u0430\u0442\u044C \u0436\u0434\u0451\u0442 \u0432 \u0440\u0435\u0435\u0441\u0442\u0440\u0435.",3e3)))}if(!i.plan[i.floor]){let s=e.aim;s&&s.id===C.wall&&e.world.meta(s.x,s.y,s.z)>100&&s.t<4&&(i.plan[i.floor]=1,e.snd.play("good"),e.say("\u041F\u043B\u0430\u043D \u044D\u0432\u0430\u043A\u0443\u0430\u0446\u0438\u0438 \u0443 \u0442\u0435\u0431\u044F. \u041B\u0438\u0444\u0442 \u043E\u0442\u043C\u0435\u0447\u0435\u043D \u043D\u0430 \u043A\u0430\u0440\u0442\u0435.",3600),e.save())}}}quest(){let t=this.G,e=this.s,i=e.floor,n=t.inv,s=this.lift;if(t.creative)return{t:"\u0421\u0442\u0440\u043E\u0439 \u0447\u0442\u043E \u0445\u043E\u0447\u0435\u0448\u044C. \u0416\u0438\u043B\u044C\u0446\u044B \u043D\u0435 \u0442\u0440\u043E\u0433\u0430\u044E\u0442."};if(this.trial)return{t:`\u041A\u043E\u0440\u0438\u0434\u043E\u0440: ${this.trial.ok} \u0438\u0437 5. \u0411\u0435\u0437 \u043F\u0435\u0440\u0435\u043C\u0435\u043D \u0438\u0434\u0438 \u0432\u043F\u0435\u0440\u0451\u0434, \u0441 \u043F\u0435\u0440\u0435\u043C\u0435\u043D\u043E\u0439 \u043D\u0430\u0437\u0430\u0434.`};if(i===5)return{t:"\u041A\u0432\u0430\u0440\u0442\u0438\u0440\u0430 37. \u0422\u044B \u0434\u043E\u043C\u0430."};if(i===4)return{t:`\u0421\u0442\u0440\u043E\u0439 \u0432\u0432\u0435\u0440\u0445, \u043A \u043B\u044E\u043A\u0443. \u041E\u0441\u0442\u0430\u043B\u043E\u0441\u044C ${Math.max(0,Math.round(72-t.player.y))} \u043C.`};if(this.inCab()==="down")return{t:"\u041D\u0430\u0436\u043C\u0438 E, \u0438 \u043B\u0438\u0444\u0442 \u043F\u043E\u0435\u0434\u0435\u0442."};if(s?.here)return{t:"\u0417\u0430\u0439\u0434\u0438 \u0432 \u043B\u0438\u0444\u0442.",go:this.liftPos()};if(s?.called)return{t:this.powered?`\u0414\u0435\u0440\u0436\u0438 \u0442\u043E\u043A \u0443 \u043B\u0438\u0444\u0442\u0430: ${Math.ceil(s.left)} \u0441.`:"\u0412\u0435\u0440\u043D\u0438 \u043B\u0438\u0444\u0442\u0443 \u0442\u043E\u043A.",go:this.liftPos()};if(i===0){if(!n.count("crowbar"))return{t:"\u041F\u043E\u0434\u043D\u0438\u043C\u0438 \u043B\u043E\u043C."};if(!e.stat.broken)return{t:t.touch?"\u0420\u0430\u0437\u0431\u0435\u0439 \u0441\u0442\u0435\u043D\u0443: \u0434\u0435\u0440\u0436\u0438 \xAB\u0411\u0438\u0442\u044C\xBB.":"\u0420\u0430\u0437\u0431\u0435\u0439 \u0441\u0442\u0435\u043D\u0443: \u0434\u0435\u0440\u0436\u0438 \u043B\u0435\u0432\u0443\u044E \u043A\u043D\u043E\u043F\u043A\u0443 \u043C\u044B\u0448\u0438."};if(!this.out()&&!e.made.bench){let o=n.held(),a=o&&he[o.k].block!=null;return{t:n.a.some(l=>l&&he[l.k].block!=null)?a?t.touch?"\u041F\u043E\u0441\u0442\u0440\u043E\u0439 \u043C\u043E\u0441\u0442 \u0447\u0435\u0440\u0435\u0437 \u044F\u043C\u0443: \u043F\u043E\u0434\u043E\u0439\u0434\u0438 \u043A \u043A\u0440\u0430\u044E, \xAB\u0421\u0442\u0430\u0432\u0438\u0442\u044C\xBB.":"\u041F\u043E\u0441\u0442\u0440\u043E\u0439 \u043C\u043E\u0441\u0442 \u0447\u0435\u0440\u0435\u0437 \u044F\u043C\u0443: \u043F\u043E\u0434\u043E\u0439\u0434\u0438 \u043A \u043A\u0440\u0430\u044E \u0438 \u0436\u043C\u0438 Q \u0438\u043B\u0438 \u043F\u0440\u0430\u0432\u0443\u044E \u043A\u043D\u043E\u043F\u043A\u0443.":t.touch?"\u0412\u043E\u0437\u044C\u043C\u0438 \u0431\u043B\u043E\u043A \u0432 \u0440\u0443\u043A\u0443: \u043D\u0430\u0436\u043C\u0438 \u043D\u0430 \u043D\u0435\u0433\u043E \u0432\u043D\u0438\u0437\u0443.":"\u0412\u043E\u0437\u044C\u043C\u0438 \u0431\u043B\u043E\u043A \u0432 \u0440\u0443\u043A\u0443: \u043A\u043E\u043B\u0435\u0441\u043E \u0438\u043B\u0438 \u0446\u0438\u0444\u0440\u0430 2.":"\u041D\u0430\u0431\u0435\u0440\u0438 \u0435\u0449\u0451 \u0431\u043B\u043E\u043A\u043E\u0432 \u043E\u0442 \u0441\u0442\u0435\u043D\u044B."}}return e.made.bench?e.lived?e.plan[0]?!e.made.gen&&!Object.values(this.pows).some(o=>o.sup)?{t:"\u0421\u043E\u0431\u0435\u0440\u0438 \u0433\u0435\u043D\u0435\u0440\u0430\u0442\u043E\u0440: 8 \u043C\u0435\u0442\u0430\u043B\u043B\u043E\u043B\u043E\u043C\u0430 \u0438 3 \u043F\u0440\u043E\u0432\u043E\u0434\u0430."}:{t:"\u0414\u0430\u0439 \u043B\u0438\u0444\u0442\u0443 6 \u0435\u0434\u0438\u043D\u0438\u0446 \u0442\u043E\u043A\u0430 \u0438 \u043D\u0430\u0436\u043C\u0438 \u043A\u043D\u043E\u043F\u043A\u0443.",go:this.liftPos()}:{t:"\u041D\u0430\u0439\u0434\u0438 \u043F\u043B\u0430\u043D \u044D\u0432\u0430\u043A\u0443\u0430\u0446\u0438\u0438.",go:this.at("plan")}:{t:this.phase()==="day"?"\u041F\u043E\u0441\u0442\u0440\u043E\u0439 \u0443\u043A\u0440\u044B\u0442\u0438\u0435 \u0434\u043E \u043E\u0442\u0431\u043E\u044F: \u0441\u0442\u0435\u043D\u044B, \u0434\u0432\u0435\u0440\u044C, \u0441\u0432\u0435\u0442.":"\u041F\u0435\u0440\u0435\u0436\u0438\u0432\u0438 \u043E\u0442\u0431\u043E\u0439."}:{t:`\u0421\u0434\u0435\u043B\u0430\u0439 \u0432\u0435\u0440\u0441\u0442\u0430\u043A: ${Math.min(6,n.count("board"))} \u0438\u0437 6 \u0434\u043E\u0441\u043E\u043A. \u0420\u0430\u0437\u0431\u0438\u0440\u0430\u0439 \u0441\u0442\u043E\u043B\u044B \u0438 \u0441\u0442\u0443\u043B\u044C\u044F, \u0441\u043C\u0435\u0442\u0430 \u043D\u0430 ${t.touch?"\u043A\u043D\u043E\u043F\u043A\u0435 \u0441 \u0441\u0443\u043C\u043A\u043E\u0439":"E"}.`}}if(!e.plan[i])return{t:"\u041D\u0430\u0439\u0434\u0438 \u043F\u043B\u0430\u043D \u044D\u0432\u0430\u043A\u0443\u0430\u0446\u0438\u0438.",go:this.at("plan")};if(i===1){let o=Object.keys(e.valves).length;return o<3?{t:`\u041E\u0442\u043A\u0440\u043E\u0439 \u0432\u0435\u043D\u0442\u0438\u043B\u0438 \u0432 \u043A\u043E\u0442\u0435\u043B\u044C\u043D\u044B\u0445: ${o} \u0438\u0437 3.`,go:this.near("boiler",a=>!e.valves[a])}:{t:"\u0414\u0430\u0439 \u043B\u0438\u0444\u0442\u0443 8 \u0435\u0434\u0438\u043D\u0438\u0446 \u0442\u043E\u043A\u0430 \u0438 \u043D\u0430\u0436\u043C\u0438 \u043A\u043D\u043E\u043F\u043A\u0443.",go:this.liftPos()}}return i===2?!e.said.key&&!n.count("liftkey")?{t:"\u0414\u043E\u0441\u0442\u0430\u043D\u044C \u043A\u043D\u043E\u043F\u043A\u0443 \u043B\u0438\u0444\u0442\u0430 \u0441\u043E \u0434\u043D\u0430 \u0433\u043B\u0443\u0431\u043E\u043A\u043E\u0433\u043E \u0431\u0430\u0441\u0441\u0435\u0439\u043D\u0430.",go:this.at("deep")}:{t:"\u0414\u0430\u0439 \u043B\u0438\u0444\u0442\u0443 10 \u0435\u0434\u0438\u043D\u0438\u0446 \u0442\u043E\u043A\u0430 \u0438 \u043D\u0430\u0436\u043C\u0438 \u043A\u043D\u043E\u043F\u043A\u0443.",go:this.liftPos()}:e.stamps.hall3?e.stamps.home?e.stamps.photo?{t:"\u0414\u0430\u0439 \u043B\u0438\u0444\u0442\u0443 12 \u0435\u0434\u0438\u043D\u0438\u0446 \u0442\u043E\u043A\u0430 \u0438 \u043D\u0430\u0436\u043C\u0438 \u043A\u043D\u043E\u043F\u043A\u0443.",go:this.liftPos()}:{t:`\u041F\u0435\u0447\u0430\u0442\u044C 3: \u0441\u043D\u0438\u043C\u043A\u0438 \u0436\u0438\u043B\u044C\u0446\u043E\u0432, ${Math.min(4,Object.keys(e.photos).length)} \u0438\u0437 4.`,go:Object.keys(e.photos).length>=4?this.at("office"):null}:{t:e.home3?"\u041F\u0435\u0447\u0430\u0442\u044C 2: \u0437\u0430\u0431\u0435\u0440\u0438 \u0435\u0451 \u0432 \u0440\u0435\u0435\u0441\u0442\u0440\u0435.":"\u041F\u0435\u0447\u0430\u0442\u044C 2: \u043E\u0431\u0443\u0441\u0442\u0440\u043E\u0439 \u0437\u0434\u0435\u0441\u044C \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0443. \u041A\u0440\u0435\u0441\u043B\u043E, \u0434\u0432\u0435\u0440\u044C, \u043B\u0430\u043C\u043F\u0430.",go:e.home3?this.at("registry"):null}:{t:"\u041F\u0435\u0447\u0430\u0442\u044C 1: \u043F\u0440\u043E\u0439\u0434\u0438 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0443 \u0432 \u043A\u043E\u0440\u0438\u0434\u043E\u0440\u0435.",go:this.at("hall")}}at(t){let e=ns(this.s.floor,this.s.seed,t)[0];return e?[e[0]*at+8,e[1]*at+8]:null}near(t,e){let i=this.G.player,n=null,s=1e9;for(let[o,a]of ns(this.s.floor,this.s.seed,t))if(e(o+","+a)){let c=Math.hypot(o*at+8-i.x,a*at+8-i.z);c<s&&(s=c,n=[o*at+8,a*at+8])}return n}startTrial(){let t=this.G,e=t.player;this.trial={ok:0,from:{x:e.x,y:e.y,z:e.z,yaw:e.yaw},v:0,used:[],n:0},t.ents.forEach(i=>{i.tame||i.die(!0)}),t.ents=t.ents.filter(i=>!i.dead),this.corridor(0),this.toStart(),t.warp=1,t.snd.play("portal"),t.say("\u0417\u0430\u043F\u043E\u043C\u0438\u043D\u0430\u0439. \u041F\u0435\u0440\u0432\u044B\u0439 \u0440\u0430\u0437 \u0432\u0441\u0451 \u043A\u0430\u043A \u043E\u0431\u044B\u0447\u043D\u043E.",3400)}toStart(){let t=this.G,e=t.player;Object.assign(e,{x:4096+3.5,y:St+1,z:8+((e.z%16+16)%16-8)*0+.5,vx:0,vz:0,vy:0}),e.yaw=-Math.PI/2;for(let i=0;i<8&&t.world.stream(e.x,e.z,200,1);i++);}corridor(t){let e=this.G.world,i=4096,n=6,s=10,o=34,a=ze[this.s.floor],c=C[a.wall],l=St+1,h={},u=(m,y,g,p,_=0)=>{h[m+","+y+","+g]=[p,_]};for(let m=0;m<=o;m++)for(let y=n-1;y<=s+1;y++)for(let g=St-1;g<=a.hy+1;g++){let p=y<=n||y>=s,_=m===0||m===o;u(m,g,y,g<St||g>a.hy||y<n||y>s||_?C.base:g===St?C[a.floor]:g===a.hy?C[a.ceil]:p?c:0)}for(let m=4;m<o;m+=5)u(m,a.hy,8,C.gridlamp);for(let m of[0,o])for(let y=7;y<10;y++)for(let g=l;g<l+3;g++)u(m,g,y,C.liftdoor);let f=C.wall;u(8,St+2,n,f,1),u(13,St+2,s,f,7),u(18,St+2,n,f,101),u(23,St+2,s,f,4),u(27,St+2,n,f,6),u(10,l,9,C.locker,0),u(10,l+1,9,C.part),u(15,l,7,C.chair,2),u(16,l,7,C.chair,2),u(20,l,9,C.cooler,0),u(20,l+1,9,C.part),u(25,l,7,C.table,2);let d={1:()=>u(15,l,7,0),2:()=>u(13,St+2,s,f,2),3:()=>u(14,a.hy,8,C.deadlamp),4:()=>{u(10,l,9,0),u(10,l+1,9,0),u(10,l,7,C.locker,2),u(10,l+1,7,C.part)},5:()=>{for(let m=l;m<a.hy;m++)for(let y=20;y<26;y++)h[y+","+m+","+n][1]===0&&u(y,m,n,C.wallr)},6:()=>{u(20,l,9,0),u(20,l+1,9,0)},7:()=>u(25,l+1,7,C.lantern),8:()=>{u(8,St+2,n,f,7),u(23,St+2,s,f,7),u(27,St+2,n,f,7)},9:()=>{u(17,l,7,C.chair,2),u(18,l,7,C.chair,2),u(19,l,7,C.chair,2)},10:()=>{this.watch=new ni(this.G,"tenant",i+31.5,l,8.5,{yaw:-Math.PI/2}),this.watch.update=function(m){this.t+=m,this.d=this.far(),this.pose(m)},this.G.ents.push(this.watch)},11:()=>u(12,l,7,C.shroom),12:()=>{for(let m=13;m<17;m++)u(m,St,8,C.soil)},13:()=>u(18,St+2,n,c,0)};this.watch&&(this.watch.die(!0),this.watch=null),t&&d[t]();for(let m in h){let[y,g,p]=m.split(",").map(Number);e.set(i+y,g,p,h[m][0],h[m][1],!1)}this.trial.v=t}trialStep(t){let e=this.G,i=e.player,n=this.trial,s=i.x-4096;e.flick=1,e.gridTo=1,this.ambient(t);let o=null;if(s>32.2?o="fwd":s<1.4&&(o="back"),!o)return;let a=(n.v?"back":"fwd")===o;if(n.n++,a?(n.ok++,e.snd.play("good")):(n.ok=0,e.snd.play("off")),n.ok>=5)return this.endTrial(!0);let c=Array.from({length:13},(h,u)=>u+1).filter(h=>!n.used.includes(h)),l=Math.random()<.58&&c.length?c[Math.floor(Math.random()*c.length)]:0;l&&n.used.push(l),n.used.length>11&&(n.used=[]),this.corridor(l),this.toStart(),e.fade=0,e.R.fx.uSleep.value=.9,e.say(a?`\u0412\u0435\u0440\u043D\u043E. ${n.ok} \u0438\u0437 5.`:"\u041E\u0448\u0438\u0431\u043A\u0430. \u0421\u0447\u0451\u0442 \u0441 \u043D\u0443\u043B\u044F.",1900)}endTrial(t){let e=this.G,i=this.trial,n=this.s,s="hall"+n.floor;this.watch&&(this.watch.die(!0),this.watch=null),this.trial=null,Object.assign(e.player,i.from,{vx:0,vz:0,vy:0});for(let o=0;o<8&&e.world.stream(e.player.x,e.player.z,200,1);o++);e.warp=1,e.snd.play("portal"),t&&(n.stamps[s]?(e.give("token",3),e.snd.play("good")):(n.stamps[s]=1,n.floor===3?e.give("stamp",1):e.give("gate",2),e.give("token",5),e.snd.play("win"),e.say(n.floor===3?"\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u043F\u0440\u043E\u0439\u0434\u0435\u043D\u0430. \u041F\u0435\u0447\u0430\u0442\u044C \u0442\u0432\u043E\u044F.":"\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u043F\u0440\u043E\u0439\u0434\u0435\u043D\u0430. \u0414\u0435\u0440\u0436\u0438 \u043F\u0430\u0440\u0443 \u0434\u0432\u0435\u0440\u0435\u0439-\u0431\u043B\u0438\u0437\u043D\u0435\u0446\u043E\u0432.",4200)),e.save())}catch(){let t=this.G,e=Math.random(),i=this.s;if(i.stat.fish++,t.snd.play("splash"),e<.52)t.give("fish",1);else if(e<.7)t.give("token",2+Math.floor(Math.random()*3));else if(e<.82)t.give("scrap",3);else if(e<.92)t.give("battery",1);else{t.say("\u041A\u043B\u044E\u043D\u0443\u043B\u043E \u0447\u0442\u043E-\u0442\u043E \u0431\u043E\u043B\u044C\u0448\u043E\u0435.",2200);let n=t.look(),s=t.player;this.swimmer()}i.stat.fish===1&&t.say("\u0415\u0441\u0442\u044C! \u0420\u044B\u0431\u0430 \u043B\u0435\u0447\u0438\u0442 \u043B\u0443\u0447\u0448\u0435 \u043A\u043E\u043D\u0441\u0435\u0440\u0432\u043E\u0432.",2400)}shaft(){let t=this.G;t.gridTo=0,t.gl=0,this.gs=0,this.ate=4,this.burn=0,t.s.pack=JSON.stringify(t.inv.a),t.player.lamp=t.s.bat>0,this.gy=1,this.gt=0;let e=t.R.objMat();this.goo=new jt(xi([{b:[-120,0,-120,136,16,136],tex:"goo",tint:"#ffffff",glow:0}]),e),this.goo.position.set(8,0,8),t.R.scene.add(this.goo),this.boss=new ni(t,"boss",8,0,8,{climb:!0});let i=this;this.boss.update=function(n){let s=t.player;this.t+=n,this.cool-=n,this.hurtT=Math.max(0,this.hurtT-n),this.swing=Math.max(0,this.swing-n*1.6);let o=s.x-this.x,a=s.z-this.z,c=Math.hypot(o,a);this.d=this.far(),this.turn(o,a,n,3),c>.6&&(this.x+=o/c*1.5*n,this.z+=a/c*1.5*n),this.y=i.gy-1.3+Math.sin(this.t)*.15,this.moved=0,this.cool<=0&&s.y-i.gy<1.7&&c<2.4&&(this.cool=1.8,this.swing=1,t.snd.at("bite",this,1.5,"boss"),t.hurt(22,this)),this.act="hunt",this.base=i.gy,this.gloom=6,this.pose(n)},this.boss.hurt=function(n){this.hurtT=.15,this.cool=Math.max(this.cool,.6),t.snd.at("hit",this,1)},t.ents.push(this.boss),t.say("\u0428\u0430\u0445\u0442\u0430. \u041B\u044E\u043A \u043D\u0430\u0432\u0435\u0440\u0445\u0443, \u043B\u0435\u0441\u0442\u043D\u0438\u0446 \u043D\u0435\u0442. \u0421\u0442\u0440\u043E\u0439 \u043F\u043E\u0434 \u0441\u043E\u0431\u043E\u0439: \u043F\u0440\u044B\u0436\u043E\u043A \u0438 \u0431\u043B\u043E\u043A \u043F\u043E\u0434 \u043D\u043E\u0433\u0438.",6500)}shaftStep(t){let e=this.G,i=e.player,n=e.world;if(this.gt+=t,e.snd.set("dark",.07,1),e.snd.set("hum",0),e.snd.set("low",.06,1),this.gt>14){let o=i.y-this.gy;this.gy+=t*(.26+Math.max(0,o-13)*.06)}this.gt>14&&!this.gs&&(this.gs=1,e.snd.play("spot",1,0,"boss"),e.say("\u0427\u0435\u0440\u043D\u043E\u0442\u0430 \u043F\u043E\u0434\u043D\u0438\u043C\u0430\u0435\u0442\u0441\u044F.",3e3),e.shake(.8)),this.goo.position.set(8,this.gy-.5+Math.sin(e.time*1.3)*.06,8),this.goo.material.uniforms.uL.value.set(.1,.08,.16,0),i.y<this.gy+.1&&(this.burn=(this.burn||0)+t,this.burn>.5&&(this.burn=0,e.hurt(17,null,"\u0427\u0435\u0440\u043D\u043E\u0442\u0430")),i.vy=Math.max(i.vy,.6));let s=Math.floor(this.gy)-1;if(s>(this.ate||4)){this.ate=s;for(let o=1;o<15;o++)for(let a=1;a<15;a++)n.get(a,s,o)&&n.get(a,s,o)!==C.base&&n.set(a,s,o,0,0,!1)}i.y>n.H-6&&!e.fade&&(e.fade=1,this.gt=-99,e.snd.play("win"),setTimeout(()=>{e.enter(5),e.fade=0,e.save()},1100))}win(){let t=this.G,e=this.s;t.mode="win",e.won=!0,t.snd.play("door"),["dark","hum","low","air"].forEach(i=>t.snd.set(i,0)),t.ui.win()}afterWin(){let t=this.s,e=this.G;t.edits[4]={},t.tiles[4]={},this.gs=0,this.ate=4;let i=t.seat;t.floor=i?i[0]:3,e.enter(t.floor,i?{x:i[1]+.5,y:i[2]+.6,z:i[3]+.5}:null),e.mode="play",e.save()}};var nf=(r,t,e)=>new B(r,t,e),Rc=[0,0,0,0],rs=9,Tr=36,Cc=class{constructor(t,e){this.G=t,this.a=e}held(){return this.a[this.G.s.hot]}count(t){let e=0;for(let i of this.a)i?.k===t&&(e+=i.n);return e}add(t,e=1){let i=he[t].stack;for(let n of this.a)if(n?.k===t&&n.n<i){let s=Math.min(e,i-n.n);if(n.n+=s,e-=s,!e)return 0}for(let n=0;n<Tr&&e;n++)if(!this.a[n]){let s=Math.min(e,i);this.a[n]={k:t,n:s},e-=s}return e}take(t,e=1){if(this.count(t)<e)return!1;for(let i=this.a.length-1;i>=0&&e;i--){let n=this.a[i];if(n?.k!==t)continue;let s=Math.min(e,n.n);n.n-=s,e-=s,n.n||(this.a[i]=null)}return!0}use(t=1){let e=this.held();e&&(e.n-=t,e.n<=0&&(this.a[this.G.s.hot]=null),this.G.ui.bar())}},t1=()=>{let r=new URLSearchParams(location.search).get("mir");return r&&parseInt(r.replace(/\D/g,"").slice(0,7),10)||0},Ar=r=>({v:1,seed:t1()||Math.floor(Math.random()*1e6),floor:0,mode:r,hot:0,inv:Array(Tr).fill(null),hp:100,mind:100,bat:80,edits:[{},{},{},{},{}],tiles:[{},{},{},{},{}],t:40,night:0,time:0,plan:{},photos:{},notes:[],seat:null,pos:null,pets:[],got:{},made:{},map:[{},{},{},{},{}],lift:[{},{},{},{},{}],valves:{},stamps:{},top:0,won:!1,deaths:0,said:{},stat:{kills:0,broken:0,built:0,walked:0,fish:0}}),Xa=class{constructor(t,e){this.R=t,this.snd=e,this.mode="off",this.keys={},this.time=0,this.grid=1,this.gridTo=1,this.ents=[],this.items=[],this.dying=[],this.trip=0,this.cracks=new Map,this.shk=0,this.nav=new Ba(this),this.nets=new Ha(this),this.story=new Wa(this),this.geoCache={},this.setup()}get floor(){return this.s.floor}get stat(){return this.s.stat}get creative(){return this.s.mode==="build"}setup(){let{R:t}=this,e=new or(new hr(new en(1,1,1)),new Wn({color:0,transparent:!0,opacity:.75}));e.visible=!1,e.layers.set(1),t.scene.add(e),this.sel=e,this.crackMat=new Le({glslVersion:Ei,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{p:{value:0}},vertexShader:"out vec2 v; flat out float f; void main() { v = uv; f = normal.x * 3. + normal.y * 7. + normal.z * 11.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"precision highp float; in vec2 v; flat in float f; uniform float p; out vec4 o; float h(vec2 q) { return fract(sin(dot(q, vec2(12.7, 71.3)) + f) * 4351.7); } void main() { vec2 q = floor(v * 16.); float a = abs(fract(sin(q.x * .9 + f) * .5 + q.y * .13 + h(floor(q / 3.)) * .5) - .5) * 2.; float k = max(step(1. - p * .45, a), step(1. - p * .3, h(q))); if (k < .5) discard; o = vec4(0.01, 0.008, 0.004, .8); }"}),this.crack=new jt(new en(1,1,1),this.crackMat),this.crack.visible=!1,this.crack.layers.set(1),t.scene.add(this.crack);let i=420;this.pN=i,this.pI=0,this.pd=Array.from({length:i},()=>({t:0,x:0,y:-50,z:0,vx:0,vy:0,vz:0,g:1}));let n=new Se;this.pp=new Kt(new Float32Array(i*3).fill(-50),3),this.pc=new Kt(new Float32Array(i*4),4),n.setAttribute("position",this.pp),n.setAttribute("col",this.pc);let s=new ar(n,new Le({glslVersion:Ei,transparent:!1,uniforms:{h:{value:300}},vertexShader:"in vec4 col; out vec3 c; uniform float h; void main() { c = col.rgb; vec4 q = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * q; gl_PointSize = clamp(h * col.a / -q.z, 1., h * .035); }",fragmentShader:"precision mediump float; in vec3 c; out vec4 o; void main() { o = vec4(c, 1.); }"}));s.frustumCulled=!1,s.layers.set(1),this.pts=s,t.scene.add(s),this.handMat=t.objMat({HAND:1}),this.arm=new Ve;let o=new jt(xi([{b:[5,-14,5,11,6,11],tex:"cloth",tint:"#c9a21e",glow:0},{b:[5.3,6,5.3,10.7,8,10.7],tex:"cast",tint:"#1a1a1c",glow:0},{b:[5,8,5,11,14,11],tex:"cloth",tint:"#26262a",glow:0}]),this.handMat);this.sleeve=o,this.arm.add(o),this.holdObj=new Ve,this.arm.add(this.holdObj),t.hand.add(this.arm),this.lineGeo=new Se,this.lineGeo.setAttribute("position",new Kt(new Float32Array(6),3)),this.line=new As(this.lineGeo,new Wn({color:13617840})),this.line.visible=!1,this.line.frustumCulled=!1,this.line.layers.set(1),t.scene.add(this.line)}itemGeo(t){return this.geoCache[t]||=(()=>{let e=he[t];if(e.model)return xi(e.model);let i=Ct[e.block];return xi(i.model?i.model(t==="bulb"||t==="gate"?4:t==="bed"?24:0,t==="cable"||t==="tube1"?3:0):bc(e.block),i.stretch)})()}start(t){this.s=t,this.inv=new Cc(this,t.inv),this.player={x:8.5,y:St+1,z:8.5,vx:0,vy:0,vz:0,yaw:0,pitch:0,eye:1.6,tall:1.75,crouch:!1,lamp:!1,stam:1,speed:0,wet:!1,air:1,bob:0,ground:!0},this.enter(t.floor,t.pos),this.mode="play"}enter(t,e,i){this.world?.dispose(),this.ents.forEach(c=>c.die(!0)),this.items.forEach(c=>this.R.scene.remove(c.mesh)),this.dying.forEach(c=>c.clear()),this.dying=[],this.trip=0,this.ents=[],this.items=[],this.cracks.clear(),this.nav.f={},this.nav.s=null,this.nav.st=-9,this.s.floor=t,this.s.edits[t]||={},this.s.tiles[t]||={},this.s.map[t]||={},this.s.top=Math.max(this.s.top,t);let n=ze[t],s=this.world=new Os(t,this.s.seed,this.s.edits[t],this.R.mats,this.R.scene);this.nets.reset(),s.onset=(c,l,h,u,f)=>this.nets.change(c,l,h,u,f),s.onchunk=c=>this.nets.scan(c),s.offchunk=c=>this.nets.unscan(c);let o=this.player;Object.assign(o,{x:8.5,y:St+1,z:8.5,vx:0,vy:0,vz:0,yaw:0,pitch:0},e||(t===5?{x:8.5,z:11.6,yaw:0}:t===4?{x:4.5,z:4.5,yaw:3.9}:t?{x:8.5,y:St+1,z:8.6,yaw:Math.PI}:{}));let a=this.R.g;a.uGridC.value.set(...n.grid),a.uFogC.value.set(...n.fog),a.uFogF.value=n.view,a.uFogN.value=t===4?30:8;for(let c=0;c<40&&s.stream(o.x,o.z,400,2);c++);for(let c of s.drops)if(!this.s.got[t+"|"+c[5]]){let l=this.drop(c[0],c[1],c[2],c[3],c[4],!0);l.once=t+"|"+c[5]}if(s.drops=[],i!=="quiet")for(let c of this.s.pets)this.tameAt(c);this.story.enter(t),this.ui?.bar()}tameAt(t){let e=this.player,i=new ni(this,"dust",e.x+.6,e.y,e.z+.5,{tame:!0,name:t.name});return this.ents.push(i),i}save(){if(!this.s||this.mode==="off"||this.demo)return;let t=this.player;this.s.pos={x:+t.x.toFixed(2),y:+t.y.toFixed(2),z:+t.z.toFixed(2),yaw:+t.yaw.toFixed(2),pitch:0},this.s.inv=this.inv.a;try{return localStorage.setItem(this.creative?"pereplan-build":"pereplan-save",JSON.stringify(this.s)),!0}catch{return!1}}lum(t,e,i){let n=this.world.light(t,e,i,Rc);return Math.max(n[0],n[1],n[2],n[3]*this.grid)/255}inview(t,e,i,n){let s=this.player,o=t-s.x,a=e-s.y-s.eye,c=i-s.z,l=Math.hypot(o,a,c),h=Math.cos(s.pitch);return(o*-Math.sin(s.yaw)*h+a*Math.sin(s.pitch)+c*-Math.cos(s.yaw)*h)/l>Math.cos(n)}shake(t){this.shk=Math.min(1,Math.max(this.shk,t)),t>.2&&this.buzz(Math.round(20+t*60))}buzz(t){if(!this.touch||this.noBuzz)return;let e=performance.now();if(!(e-(this.bz||0)<80)){this.bz=e;try{navigator.vibrate?.(t)}catch{}}}stomp(t,e,i){let n=this.player,s=Math.hypot(t.x-n.x,t.y-n.y,t.z-n.z);if(s>32)return;let o=e>1?.1:e>.4?.16:.13,a=this.time-(i.sn||-9)>o;a&&(i.sn=this.time),a&&this.snd.clip("stomp",t,Math.min(1.7,.35+e*1.1),(e>1?.72:e>.4?1:1.35)*(.93+Math.random()*.14)),a&&Math.random()<.3&&e>.12&&this.snd.clip(Math.random()<.6?"crack":"creak",t,.5,(e>1?.7:1.1)*(.9+Math.random()*.25));let c=e*Math.max(0,1-s/(9+e*7));if(!(c<.03)&&(this.shk=Math.min(.95,Math.max(this.shk,c*.62)),this.jolt=Math.min(1,(this.jolt||0)+c*.8),this.buzz(Math.round(12+c*55)),e>.4&&s<13)){let l=ze[this.floor].hy-.05,h=e>1?9:4;this.floor<4&&this.puff(t.x+(Math.random()-.5)*2,l,t.z+(Math.random()-.5)*2,"#8a836c",h,.7,0,.5),this.puff(t.x,t.y+.08,t.z,"#5e5136",h,.3,.5,.55),e>1&&(this.story.flickT=Math.max(this.story.flickT||0,.14))}}say(t,e){this.ui.toast(t,e)}puff(t,e,i,n,s=8,o=.3,a=1,c=1){let l=this.lum(t,e,i)*1.1+.06+(this.player.lamp?.25:0),h=[1,3,5].map(u=>(parseInt(n.slice(u,u+2),16)/255)**2.2*Math.min(1.1,l));for(let u=0;u<s;u++){let f=this.pI=(this.pI+1)%this.pN,d=this.pd[f],m=.7+Math.random()*.5;Object.assign(d,{t:.5+Math.random()*.7,x:t+(Math.random()-.5)*o*2,y:e+(Math.random()-.5)*o*2,z:i+(Math.random()-.5)*o*2,vx:(Math.random()-.5)*3,vy:Math.random()*3*a,vz:(Math.random()-.5)*3,g:1}),this.pc.setXYZW(f,h[0]*m,h[1]*m,h[2]*m,(.035+Math.random()*.05)*c)}this.pc.needsUpdate=!0}spark(t,e,i,n,s=10){let o=[1,3,5].map(a=>parseInt(n.slice(a,a+2),16)/255*2.4);for(let a=0;a<s;a++){let c=this.pI=(this.pI+1)%this.pN;Object.assign(this.pd[c],{t:.2+Math.random()*.3,x:t,y:e,z:i,vx:(Math.random()-.5)*6,vy:Math.random()*4,vz:(Math.random()-.5)*6,g:1}),this.pc.setXYZW(c,...o,.03)}this.pc.needsUpdate=!0}drop(t,e,i,n,s,o){let a=he[t],c=this.R.objMat(),l=new jt(this.itemGeo(t),c);l.scale.setScalar(a.model?.5:Ct[a.block].tall>1?.22:.3),this.R.scene.add(l);let h=Math.random()*6.3,u={k:t,n:e,x:i,y:n,z:s,vx:o?0:Math.sin(h)*1.4,vy:o?0:2.6,vz:o?0:Math.cos(h)*1.4,age:o?1:0,mesh:l,spin:h};return this.items.push(u),this.items.length>140&&this.lose(this.items[0]),u}lose(t){t.dead=!0,this.R.scene.remove(t.mesh),t.mesh.material.dispose(),this.items.splice(this.items.indexOf(t),1)}grab(t,e){let i=this.inv.add(t.k,t.n);return i===t.n?!1:(this.ui.got(t.k,t.n-i),t.once&&(this.s.got[t.once]=1),t.n=i,i||this.lose(t),e||this.snd.play("pick"),this.ui.bar(),!0)}give(t,e){let i=this.inv.add(t,e);this.ui.got(t,e),i&&this.drop(t,i,this.player.x,this.player.y+1,this.player.z),this.ui.bar()}hurt(t,e,i){let n=this.player;if(!(this.mode!=="play"||this.creative||this.safeT>0)){if(this.s.hp-=t,this.hitT=1,this.snd.play("hurt"),this.shake(.5+t/60),n.sit=null,e){let s=n.x-e.x,o=n.z-e.z,a=Math.hypot(s,o)||1;e.K.water||(n.vx+=s/a*5,n.vz+=o/a*5,n.vy=Math.max(n.vy,2.5)),this.lastHit=e.kind}this.s.hp<=0&&this.die(e,i)}}die(t,e){let i=this.player,n=this.s;if(this.mode="dead",n.deaths++,n.hp=0,this.deadT=0,this.killer=t,this.snd.play("scream"),this.floor!==4){let s=[],o=[];if(this.inv.a.forEach((a,c)=>{a&&(he[a.k].keep?s.push([c,a]):o.push(a))}),o.length){let a=Math.floor(i.x),c=Math.floor(i.y+.2),l=Math.floor(i.z);for(let h=0;h<6&&this.world.get(a,c,l);h++)c++;if(this.world.get(a,c,l)===0){this.world.set(a,c,l,C.bag),this.nets.tile(a,c,l,!0).inv=o,n.bag=[this.floor,a,c,l];for(let h=0;h<Tr;h++)this.inv.a[h]=null;s.forEach(([h,u])=>{this.inv.a[h]=u})}}}this.ui.dead(t?In[t.kind].name:e||"\u0422\u0435\u043C\u043D\u043E\u0442\u0430")}revive(){let t=this.s;if(Object.assign(t,{hp:100,mind:Math.max(60,t.mind),bat:Math.max(40,t.bat)}),this.safeT=4,this.R.fx.uSleep.value=1,this.story.revive(),this.floor===4){t.pack&&(this.inv.a=t.inv=JSON.parse(t.pack));let i=t.lift[3].at;this.enter(3,i?{x:Math.floor(i[0]/at)*at+8.5,y:St+1,z:Math.floor(i[1]/at)*at+8.6,yaw:Math.PI}:null),this.mode="play",this.save();return}let e=t.seat;this.enter(e?e[0]:this.floor,e?{x:e[1]+.5,y:e[2]+.6,z:e[3]+.5,yaw:0}:null),this.mode="play",this.save()}bash(t,e,i,n,s){let o=this.world;[t,e,i]=o.base(t,e,i);let a=o.get(t,e,i),c=Ct[a];if(!a||c.tough===1/0)return;let l=t+","+e+","+i,h=this.cracks.get(l)||{x:t,y:e,z:i,n:0,id:a};h.id!==a&&(h.n=0,h.id=a),h.n+=n,h.t=this.time,this.cracks.set(l,h);let u={x:t+.5,y:e+.5,z:i+.5};if(this.snd.at("bash",u,.8),this.puff(u.x,u.y,u.z,"#8d7a4a",5,.4),Math.hypot(u.x-this.player.x,u.z-this.player.z)<8&&this.shake(.18),h.n>=c.tough&&(this.cracks.delete(l),this.smash(t,e,i,!1),s)){let f=Math.hypot(u.x-this.player.x,u.z-this.player.z),d=s.K.bash>=8;if(this.snd.clip("breach",u,d?1.5:1,d?.8:1.15),this.puff(u.x,u.y,u.z,"#a8987a",d?60:30,.7,1.4),f<16&&(this.shake((d?.9:.55)*(1-f/18)),this.jolt=1),d)for(let[m,y,g]of[[0,1,0],[1,0,0],[-1,0,0],[0,0,1],[0,0,-1],[0,2,0]]){let p=Ct[o.get(t+m,e+y,i+g)];p.solid&&p.opaque&&p.tough<30&&e+y<ze[this.floor].hy&&Math.random()<.5&&this.smash(t+m,e+y,i+g,!1)}}}smash(t,e,i,n){let s=this.world;[t,e,i]=s.base(t,e,i);let o=s.get(t,e,i),a=Ct[o];if(!o)return;let c=this.nets.tile(t,e,i);if(a.use==="loot"&&!c?.open&&this.spill(t,e,i,Ia(this.floor,this.s.seed,t,e,i,o===C.locker)),c?.inv)for(let l of c.inv)l&&this.drop(l.k,l.n,t+.5,e+.5,i+.5);this.nets.kill(t,e,i),s.set(t,e,i,0),a.tall>1&&s.get(t,e+1,i)===C.part&&s.set(t,e+1,i,0),this.snd.at("crush",{x:t+.5,y:e+.5,z:i+.5},1,a.step),this.puff(t+.5,e+.5,i+.5,{soft:"#b89a3e",hard:"#8d8f8a",wood:"#a87a44",metal:"#8f9698"}[a.step],16,.45),(n||Math.random()<.5)&&this.spill(t,e,i,a.drop,n);for(let[l,h,u]of[[0,1,0]]){let f=s.get(t+l,e+h,i+u),d=Ct[f];f&&d.col==="none"&&!d.conducts&&f!==C.lantern&&f!==C.water&&f!==C.ladder&&f!==C.gate&&this.smash(t+l,e+h,i+u,n)}e===ze[this.floor].hy&&n&&(this.stat.ceil=(this.stat.ceil||0)+1),o===C.nest&&this.story.nest(t,e,i)}spill(t,e,i,n,s){for(let o in n)if(!this.creative)if(s){let a=this.inv.add(o,n[o]);a<n[o]&&(this.ui.got(o,n[o]-a),this.ui.bar()),a&&this.drop(o,a,t+.5,e+.5,i+.5)}else this.drop(o,n[o],t+.5,e+.5,i+.5)}noise(t,e,i,n,s){for(let o of this.ents)o.hear(t,e,i,this.muffle(t,e,i,n));s&&this.player&&(this.loud=Math.max(this.loud||0,n/22))}muffle(t,e,i,n){let s=0,o=this.world,a=Math.floor(t),c=Math.floor(e),l=Math.floor(i);for(let[h,u,f]of[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]])o.get(a+h,c+u,l+f)===C.carpet&&s++;return n*(1-s*.15)}look(){let t=this.player,e=Math.cos(t.pitch);return nf(-Math.sin(t.yaw)*e,Math.sin(t.pitch),-Math.cos(t.yaw)*e)}eye(){let t=this.player;return nf(t.x,t.y+t.eye,t.z)}hitEnt(t,e=this.eye(),i=this.look(),n=.18){let s=null,o=t;for(let a of this.ents){if(a.dead||a.kind==="dust"&&a.tame)continue;let c=a.K.r+n,l=a.K.tall,h=a.x-e.x,u=a.z-e.z,f=i.x*i.x+i.z*i.z;if(f<1e-6)continue;let d=(h*i.x+u*i.z)/f;if(d<0||d>o+c)continue;let m=e.x+i.x*d-a.x,y=e.z+i.z*d-a.z,g=e.y+i.y*d;m*m+y*y<c*c&&g>a.y-.15&&g<a.y+l+.15&&(s=a,o=d)}return s&&{e:s,t:o}}attack(){let t=this.inv.held(),e=t&&he[t.k],i=this.player;if(this.hitCool>0)return!0;if(e?.gun)return!this.inv.take("staple",1)&&!this.creative?(this.snd.play("empty"),this.hitCool=.3,this.say("\u041D\u0435\u0442 \u0441\u043A\u043E\u0431. \u0421\u0434\u0435\u043B\u0430\u0439 \u0438\u0437 \u043C\u0435\u0442\u0430\u043B\u043B\u043E\u043B\u043E\u043C\u0430 \u043D\u0430 \u0432\u0435\u0440\u0441\u0442\u0430\u043A\u0435.",1600),!0):(this.hitCool=.3,this.kick=1,this.shoot(this.eye(),this.look(),e.dmg,"me"),this.snd.play("staple"),this.noise(i.x,i.y,i.z,14,1),this.ui.bar(),!0);let n=this.hitEnt(2.8),s=this.aim;if(n&&(!s||n.t<s.t+.2)){this.hitCool=e?.slow?.85:.42,this.swing=1;let o=this.look(),a=e?.dmg||5;return n.e.hurt(i.stam<.1?a*.5:a,o.x*(e?.slow?2.4:1.2),o.z*(e?.slow?2.4:1.2),"me"),i.stam=Math.max(0,i.stam-(e?.slow?.22:.08)),this.shake(.12),!0}return!1}shoot(t,e,i,n){let s=this.world,o=s.ray(t,e,24),a=this.hitEnt(24,t,e,.1),c=a&&(!o||a.t<o.t)?a.t:o?o.t:24;this.lineT=.05;let l=this.lineGeo.attributes.position;return l.setXYZ(0,t.x+(n==="me"?.15*Math.cos(this.player.yaw):0),t.y-(n==="me"?.14:0),t.z-(n==="me"?.15*Math.sin(this.player.yaw):0)),l.setXYZ(1,t.x+e.x*c,t.y+e.y*c,t.z+e.z*c),l.needsUpdate=!0,this.line.visible=!0,this.flash={x:t.x+e.x*.4,y:t.y,z:t.z+e.z*.4,t:.07},a&&(!o||a.t<o.t)?(a.e.hurt(i,e.x*.3,e.z*.3,n),a.e):(o&&this.spark(t.x+e.x*(c-.05),t.y+e.y*(c-.05),t.z+e.z*(c-.05),"#ffc870",4),null)}dig(t){let e=this.aim,i=this.world;if(!e||this.story.trial){this.dp=null;return}let n=Ct[e.id],s=e.x+","+e.y+","+e.z;if(n.hard===1/0){(!this.dp||this.dp.k!==s)&&(this.dp={k:s,n:0,bad:1});return}(!this.dp||this.dp.k!==s)&&(this.dp={k:s,n:0,a:e,s:0});let o=he[this.inv.held()?.k],a=this.creative?9:o?.tool||.38;this.dp.n+=t*a/n.hard,this.dp.s-=t,this.swing=Math.max(this.swing||0,.001),this.dp.s<=0&&(this.dp.s=o?.loud?.1:.23,this.swing=1,this.snd.play(o?.loud?"drill":"dig",.8,0,n.step),this.puff(e.x+.5+e.n[0]*.5,Math.min(e.cy+.9,e.y+.5+e.n[1]*.5),e.z+.5+e.n[2]*.5,"#a8925a",2,.25,.5),this.noise(e.x,e.y,e.z,o?.loud?20:8,o?.loud)),this.dp.n>=1&&(this.smash(e.x,e.y,e.z,!0),this.stat.broken++,this.dp=null,this.creative&&(this.hitCool=.16))}bridge(t){let e=this.player,i=this.world;if(Ct[t.block].model||!e.ground||e.pitch>-.12)return null;let s=Math.floor(e.y+.1)-1,o=this.aim;if(o&&o.cy+o.n[1]>=s&&!(o.cy===s&&o.n[1]===0))return null;let a=this.look(),c=Math.hypot(a.x,a.z)||1,l=Math.abs(a.x)>Math.abs(a.z)?Math.sign(a.x):0,h=l?0:Math.sign(a.z),u=Math.floor(e.x),f=Math.floor(e.z);if(!i.get(u,s,f))return i.get(Math.floor(e.x-l*.4),s,Math.floor(e.z-h*.4))?{x:u,y:s,z:f,cx:u-l,cy:s,cz:f-h,n:[l,0,h],id:1,t:1}:null;for(let d=1;d<4;d++){let m=u+l,y=f+h,g=i.get(m,s,y);if(!g||g===C.water)return{x:m,y:s,z:y,cx:u,cy:s,cz:f,n:[l,0,h],id:1,t:1};if(Ct[i.get(m,s+1,y)].opaque)return null;u=m,f=y}return null}spot(){let t=this.inv.held(),e=t&&he[t.k],i=this.world,n=this.player;if(e?.block==null||this.story.trial||this.floor===5)return null;let s=this.bridge(e)||this.aim;if(!s)return null;let o=Ct[e.block],a=s.cx,c=s.cy,l=s.cz,h=Ct[i.get(a,c,l)];h.col==="none"&&h.hard<.12||(a+=s.n[0],c+=s.n[1],l+=s.n[2]);let u=g=>{let p=i.get(a,g,l);return!p||p===C.water},f=this.look(),d=Math.abs(f.x)>Math.abs(f.z)?f.x>0?1:3:f.z>0?0:2;o.key==="ladder"?d=s.n[1]?(d+2)%4:s.n[2]>0?0:s.n[0]>0?1:s.n[2]<0?2:3:d=(d+(this.rot||0))%4;let m={x:a,y:c,z:l,d:o,dir:d,id:e.block,ok:!1};if(c<1||c>=i.H-1||!u(c)||o.tall>1&&!u(c+1))return m;if(o.col==="none"&&!["cable","lantern","bulb","ladder","gate","siren"].includes(o.key)&&!i.get(a,c-1,l))return m.why="\u042D\u0442\u043E \u0441\u0442\u0430\u0432\u044F\u0442 \u043D\u0430 \u043F\u043E\u043B.",m;if(o.col!=="none"){let g=n.x-.3,p=n.x+.3,_=n.z-.3,x=n.z+.3;if(a<p&&a+1>g&&l<x&&l+1>_&&c<n.y+n.tall&&c+(o.tall||1)>n.y+.01)return m.self=1,m;if(this.ents.some(v=>!v.dead&&Math.abs(v.x-a-.5)<.5+v.K.r&&Math.abs(v.z-l-.5)<.5+v.K.r&&c<v.y+v.K.tall&&c+1>v.y))return m}return m.ok=!0,m}place(){let t=this.spot(),e=this.world;if(!t)return!1;if(!t.ok)return t.self||(this.snd.play("no"),t.why&&this.say(t.why,1200)),!0;let{x:i,y:n,z:s,d:o}=t;return e.set(i,n,s,t.id,o.link||!o.model?0:t.dir),o.tall>1&&e.set(i,n+1,s,C.part),this.snd.play("place",.8,0,o.step),this.stat.built++,this.creative||this.inv.use(),this.placeT=.3,this.story.placed?.(o.key,i,n,s),!0}ghost(t){let e=this.gh,i=t?t.id+"|"+(t.d.link||!t.d.model?0:t.dir):"";if(!t){e&&(e.visible=!1);return}if(!e)return this.gh=new jt(new Se,this.R.objMat({GHOST:1})),this.gh.layers.set(1),this.gh.frustumCulled=!1,this.R.scene.add(this.gh),this.ghost(t);if(e.k!==i){e.k=i;let o=t.d;e.geometry=(this.ghosts||={})[i]||=xi(o.model?o.model(o.link?0:t.dir|(o.key==="bulb"||o.key==="gate"?4:0),o.key==="cable"||o.key==="tube"?3:0):bc(t.id),o.stretch,o.link||!o.model?0:t.dir)}e.visible=!0,e.position.set(t.x+.5,t.y+.5,t.z+.5);let n=e.material.uniforms,s=.5+Math.sin(this.time*5)*.1;n.uL.value.set(s,s,s*.9,0),n.uHurt.value=t.ok?0:1}use(){let t=this.aim,e=this.player,i=this.world;if(e.sit)return e.sit=null,!0;if(this.fish)return this.reel();let n=this.ents.find(o=>o.kind==="dust"&&o.far()<2.2&&this.inview(o.x,o.y+.2,o.z,.35));if(n)return n.tame?(n.sit=!n.sit,this.snd.at("squeak",n,1),this.say(n.sit?"\u041F\u044B\u043B\u044C\u043D\u0438\u043A \u043E\u0441\u0442\u0430\u043B\u0441\u044F \u0441\u0442\u043E\u0440\u043E\u0436\u0438\u0442\u044C.":"\u041F\u044B\u043B\u044C\u043D\u0438\u043A \u0438\u0434\u0451\u0442 \u0441 \u0442\u043E\u0431\u043E\u0439.",1500),!0):this.inv.held()?.k==="shroom"?(this.inv.use(),n.tame=!0,n.sit=!1,this.s.pets.push({name:"\u041F\u044B\u043B\u044C\u043D\u0438\u043A"}),this.snd.play("good"),this.puff(n.x,n.y+.4,n.z,"#5ad8c0",14,.3),this.say("\u041F\u044B\u043B\u044C\u043D\u0438\u043A \u0442\u0435\u043F\u0435\u0440\u044C \u0442\u0432\u043E\u0439. \u041E\u043D \u0442\u0430\u0441\u043A\u0430\u0435\u0442 \u0432\u0435\u0449\u0438 \u0438 \u043F\u0438\u0449\u0438\u0442, \u043A\u043E\u0433\u0434\u0430 \u0440\u044F\u0434\u043E\u043C \u0447\u0443\u0436\u0438\u0435.",4200),!0):(this.say("\u041E\u043D \u0431\u043E\u0438\u0442\u0441\u044F. \u041F\u0440\u043E\u0442\u044F\u043D\u0438 \u0435\u043C\u0443 \u0433\u0440\u0438\u0431.",1600),!0);if(!t||t.t>3.6)return!1;let s=Ct[t.id];return s.use?this.nets.use(s.use,t.x,t.y,t.z,t.id,s):!1}useItem(){let t=this.inv.held(),e=t&&he[t.k],i=this.s;return e?e.use==="eat"?i.hp>=100&&i.mind>=100?(this.say("\u0422\u044B \u0438 \u0442\u0430\u043A \u0432 \u043F\u043E\u0440\u044F\u0434\u043A\u0435.",1200),!0):(i.hp=Math.min(100,i.hp+e.hp),i.mind=Math.min(100,i.mind+e.mind),this.snd.play("eat"),this.inv.use(),!0):e.use==="battery"?i.bat>92?(this.say("\u0424\u043E\u043D\u0430\u0440\u0438\u043A \u043F\u043E\u0447\u0442\u0438 \u043F\u043E\u043B\u043D\u044B\u0439.",1200),!0):(i.bat=Math.min(100,i.bat+60),this.snd.play("click"),this.inv.use(),!0):e.use==="whistle"?(this.snd.play("alarm"),this.ents.forEach(n=>{n.tame&&(n.sit=!1,n.x=this.player.x,n.z=this.player.z,n.y=this.player.y+.2,n.next=null)}),!0):e.camera?(this.photo(),!0):e.rod?(this.cast(),!0):e.plant&&this.aim&&this.aim.id===C.bed?this.nets.use("bed",this.aim.x,this.aim.y,this.aim.z):!1:!1}photo(){if(this.hitCool>0)return;this.hitCool=.9,this.snd.play("photo"),this.noise(this.player.x,this.player.y,this.player.z,6);let t=this.ents.filter(s=>!s.dead&&s.far()<13&&this.inview(s.x,s.y+s.K.tall*.6,s.z,.42)&&s.sees()).sort((s,o)=>s.far()-o.far())[0];this.R.hand.visible=!1,this.sel.visible=!1,this.shot={t:.25},this.R.g.uPL.value[3].set(this.player.x,this.player.y+1.6,this.player.z,16),this.R.g.uPC.value[3].set(1.5,1.5,1.6);let e=this.R.snap(192,120);if(this.R.hand.visible=!0,this.ui.flash(),!t)return this.say("\u0412 \u043A\u0430\u0434\u0440\u0435 \u043D\u0438\u043A\u043E\u0433\u043E.",1400);let i=Math.round(100-Math.min(70,Math.abs(t.far()-4)*9)-(t.act==="hunt"?0:12)),n=this.s.photos[t.kind];if(!n)this.give("token",t.kind==="boss"?12:4),this.snd.play("token"),this.say(`\u041D\u043E\u0432\u044B\u0439 \u0441\u043D\u0438\u043C\u043E\u043A \u0432 \u043B\u0438\u0447\u043D\u043E\u043C \u0434\u0435\u043B\u0435: ${t.K.name}. \u041F\u043B\u044E\u0441 ${t.kind==="boss"?12:4} \u0436\u0435\u0442\u043E\u043D\u0430.`,3600);else if(i>n.q)this.give("token",1),this.say(`${t.K.name}: \u0441\u043D\u0438\u043C\u043E\u043A \u043B\u0443\u0447\u0448\u0435 \u043F\u0440\u0435\u0436\u043D\u0435\u0433\u043E, ${i} \u0438\u0437 100.`,2600);else{this.say(`${t.K.name}: \u043F\u0440\u043E\u0448\u043B\u044B\u0439 \u0441\u043D\u0438\u043C\u043E\u043A \u0431\u044B\u043B \u043B\u0443\u0447\u0448\u0435.`,1600);return}this.s.photos[t.kind]={url:e,q:i},t.kind!=="dust"&&t.kind!=="paper"&&t.act!=="hunt"&&t.spot()}cast(){if(this.fish)return this.reel();let t=this.world.ray(this.eye(),this.look(),9,!0);if(!t||this.world.get(t.cx,t.cy,t.cz)!==C.water){this.say("\u0417\u0430\u043A\u0438\u0434\u044B\u0432\u0430\u0439 \u0432 \u0432\u043E\u0434\u0443.",1300);return}let e=this.look(),i=this.eye();this.fish={x:i.x+e.x*t.t,z:i.z+e.z*t.t,y:t.cy+.8,t:0,bite:2.5+Math.random()*6,n:0},this.snd.play("cast"),this.snd.at("splash",this.fish,.5)}reel(){let t=this.fish;return this.fish=null,this.line.visible=!1,this.snd.play("cast"),t.on>0?this.story.catch(t):this.say(t.t<t.bite?"\u0420\u0430\u043D\u043E. \u0416\u0434\u0438, \u043F\u043E\u043A\u0430 \u043F\u043E\u043F\u043B\u0430\u0432\u043E\u043A \u0443\u0439\u0434\u0451\u0442 \u043F\u043E\u0434 \u0432\u043E\u0434\u0443.":"\u0421\u043E\u0440\u0432\u0430\u043B\u043E\u0441\u044C.",1600),!0}torch(){if(this.s.bat<=0&&!this.player.lamp){this.say("\u0424\u043E\u043D\u0430\u0440\u0438\u043A \u0441\u0435\u043B. \u041D\u0443\u0436\u043D\u0430 \u0431\u0430\u0442\u0430\u0440\u0435\u0439\u043A\u0430.",1600),this.snd.play("empty");return}this.player.lamp=!this.player.lamp,this.snd.play("click")}near(t,e,i,n,s,o){let a=[],c=this.world;for(let l=Math.floor(e)-1;l<=Math.floor(s);l++)for(let h=Math.floor(i);h<=Math.floor(o);h++)for(let u=Math.floor(t);u<=Math.floor(n);u++)c.boxes(u,l,h,a);return a}hits(t,e,i,n,s){for(let o of this.near(t-n,e,i-n,t+n,e+s,i+n))if(o[0]<t+n&&o[3]>t-n&&o[1]<e+s&&o[4]>e&&o[2]<i+n&&o[5]>i-n)return o;return null}move(t){let e=this.player,i=this.keys,n=this.world,s=Math.floor(e.x),o=Math.floor(e.z),a=Math.floor(e.y+.1),c=n.get(s,Math.floor(e.y+.7),o),l=n.get(s,a,o),h=c===C.water,u=n.get(s,Math.floor(e.y+e.eye-.05),o)===C.water&&(e.y+e.eye)%1<.86;h&&!e.wet&&e.vy<-3&&this.snd.play("splash"),e.wet=h,e.under=u;let f=Ct[l].climb||Ct[c].climb,d=(i.right?1:0)-(i.left?1:0)+(this.stick?.x||0),m=(i.fwd?1:0)-(i.back?1:0)-(this.stick?.y||0),y=Math.hypot(d,m);y>1&&(d/=y,m/=y),e.sit&&(y>.3||i.jump?e.sit=null:d=m=0);let g=!!i.crouch;g!==e.crouch&&(g?(e.crouch=!0,e.tall=.92):this.hits(e.x,e.y,e.z,.29,1.72)||(e.crouch=!1,e.tall=1.75));let p=(i.run||this.stick&&y>1.02)&&m>.1&&!e.crouch&&!e.tired&&!h;p&&y>.1?(e.stam-=t*.15,e.stam<=0&&(e.stam=0,e.tired=!0)):(e.stam=Math.min(1,e.stam+t*(y>.1?.1:.2)),e.stam>.3&&(e.tired=!1)),this.creative&&(e.stam=1);let _=e.crouch?1.7:h?2.7:p?5.4:3.5,x=Math.sin(e.yaw),v=Math.cos(e.yaw),E=(d*v-m*x)*_,S=(-d*x-m*v)*_,R=Math.min(1,t*(e.ground?12:h?4:3.4));if(e.fly){let V=i.run?12:7;e.vx+=(E/_*V-e.vx)*Math.min(1,t*8),e.vz+=(S/_*V-e.vz)*Math.min(1,t*8),e.vy+=(((i.jump?1:0)-(i.crouch?1:0))*6-e.vy)*Math.min(1,t*10)}else e.vx+=(E-e.vx)*R,e.vz+=(S-e.vz)*R,f?e.vy=m>.1||i.jump?2.8:i.crouch||m<-.1?-2.6:Math.max(-.4,e.vy-t*8)*.5:h?e.vy+=((i.jump?2.9:i.crouch?-2.6:u?.5:-.35)-e.vy)*Math.min(1,t*4):e.vy-=24*t,i.jump||(this.jumped=0),i.jump&&e.ground&&!h&&!f&&this.time-(this.jumped||-9)>.62&&(e.vy=8.1,e.ground=!1,this.jumped=this.time,e.jy=e.y),h&&i.jump&&!u&&this.hits(e.x+E/_*.45,e.y,e.z+S/_*.45,.29,.5)&&(e.vy=6.2);e.vy=Math.max(-26,e.vy);let A=.29,M={x:e.x,z:e.z},b=t,L=Math.max(1,Math.ceil(Math.max(Math.abs(e.vx),Math.abs(e.vy),Math.abs(e.vz))*t/.2));for(let V=0;V<L;V++){let $=b/L,K=e.y+e.vy*$,J=this.hits(e.x,K,e.z,A,e.tall);if(J){if(e.vy<=0){if(e.vy<-13&&!e.ground&&!this.creative){let it=(-e.vy-13)*6;this.hurt(it,null,"\u0412\u044B\u0441\u043E\u0442\u0430"),this.snd.play("thud")}else e.vy<-6&&!e.ground&&(this.snd.play("step",1.6,0,Ct[n.get(s,Math.floor(e.y-.1),o)].step),this.land=1);e.y=Math.max(J[4],e.y-.5),e.ground=!0}else e.y=Math.min(e.y,J[1]-e.tall-.001);e.vy=0}else Math.abs(e.vy*$)>5e-4&&(e.ground=!1),e.y=K;for(let it of["x","z"]){let H=e["v"+it]*$;if(!H)continue;let rt=it==="x"?e.x+H:e.x,j=it==="z"?e.z+H:e.z,ut=this.hits(rt,e.y,j,A,e.tall);if(ut){let wt=ut[4]-e.y;wt>0&&wt<=.6&&(e.ground||h)&&!this.hits(rt,ut[4]+.001,j,A,e.tall)?(e.x=rt,e.z=j,e.y=ut[4]+.001,e.ground=!0):e["v"+it]=0}else{if(e.crouch&&e.ground&&!f&&!this.hits(rt,e.y-.3,j,A,.3)){e["v"+it]=0;continue}e.x=rt,e.z=j}}}e.y<-5&&(e.y=St+2,e.vy=0);let D=Math.hypot(e.x-M.x,e.z-M.z);if(e.speed=D/Math.max(t,.001),this.stat.walked+=D,e.bob+=D*(e.ground?1:0),e.ground&&e.bob-(this.lastStep||0)>(p?2.1:1.6)){this.lastStep=e.bob;let V=Ct[n.get(s,Math.floor(e.y-.1),o)].step||"soft";this.snd.play("step",e.crouch?.3:p?1.4:.9,0,V),e.crouch||this.noise(e.x,e.y,e.z,(p?10:3.4)*(V==="soft"?.7:1.15))}e.run=p&&D>.001,u?(e.air-=t/16,e.air<=0&&(e.air=0,this.gasp=(this.gasp||0)-t,this.gasp<=0&&(this.gasp=1,this.hurt(12,null,"\u0412\u043E\u0434\u0430"))),Math.random()<t*1.5&&this.snd.play("bub")):e.air=Math.min(1,e.air+t*.6),this.gates(s,a,o)}gates(t,e,i){this.gateT=(this.gateT||0)-.016;let n=this.world.get(t,e,i);if(n!==C.gate){n!==C.gate&&this.gateT<0&&(this.gateFrom=null);return}if(this.gateFrom)return;let s=this.nets.twin(t,e,i);if(!s)return;let o=this.player,a=this.world.meta(...s)&3,c=[[0,-1],[-1,0],[0,1],[1,0]][a];o.x=s[0]+.5,o.y=s[1]+.02,o.z=s[2]+.5;let l=this.hits(o.x+c[0],o.y,o.z+c[1],.29,1.7)?-1:1;o.yaw=Math.atan2(-c[0]*l,-c[1]*l),o.vx=o.vz=0,this.gateFrom=1,this.gateT=.4,this.snd.play("portal"),this.warp=1,this.world.stream(o.x,o.z,60,1),this.ents.forEach(h=>{h.tame&&!h.sit&&(h.x=o.x,h.z=o.z,h.y=o.y,h.next=null)}),this.s.said.gate||(this.s.said.gate=1)}update(t){let e=this.player,i=this.s,n=this.world,s=this.R;this.time+=t,i.time+=t,this.safeT=Math.max(0,(this.safeT||0)-t),this.hitCool=Math.max(0,(this.hitCool||0)-t),this.useCool=Math.max(0,(this.useCool||0)-t);let o=this.tapA&&!this.btnA,a=this.tapB&&!this.btnB;if(this.tapA&&(this.btnA=!0),this.tapB&&(this.btnB=!0),this.tapA=this.tapB=!1,this.mode==="play"){this.move(t);let c=this.eye(),l=this.look();this.aim=n.ray(c,l,this.creative?7:4.6);let h=!this.touch&&he[this.inv.held()?.k]?.block!=null;if(this.btnA&&!this.wasA&&(this.pressT=this.time),!this.btnA&&this.wasA&&h&&!this.fought&&this.time-this.pressT<.24&&!e.sit&&this.place(),this.btnA||(this.fought=!1),this.btnA&&h&&!e.sit&&!this.fought&&this.time-this.pressT<.2&&!this.hitEnt(2.8))this.dp=null;else if(this.btnA&&!e.sit)if(this.attack())this.fought=!0;else{let u=he[this.inv.held()?.k];u?.camera?this.wasA||this.photo():u?.rod?this.wasA||this.cast():this.hitCool<=0&&(this.aim?this.dig(t):(this.dp=null,this.wasA||(this.swing=1,this.snd.play("swing"),this.hitCool=.3)))}else this.dp=null;if(this.wasA=this.btnA,this.btnB&&this.useCool<=0){this.useCool=.22;let u=!this.wasB;this.wasB=!0,u&&!e.crouch&&this.use()?this.wasB=2:this.wasB!==2&&(u&&this.useItem()?this.wasB=2:this.place())}this.btnB||(this.wasB=!1),this.vitals(t),this.story.update(t)}else this.mode==="dead"&&(this.deadT+=t);o&&(this.btnA=!1),a&&(this.btnB=!1),this.nets.update(t);for(let c of[...this.ents])c.update(t);this.ents=this.ents.filter(c=>!c.dead),this.dying=this.dying.filter(c=>!c.rot(t)),this.things(t);for(let[c,l]of this.cracks)this.time-l.t>25&&this.cracks.delete(c);n.stream(e.x,e.z,this.touch?4:5,this.far||3),this.view(t)}vitals(t){let e=this.s,i=this.player;if(this.creative){e.hp=e.mind=e.bat=100;return}let n=sf(this.world,i),s=Math.max(n[0],n[1],n[2])/255,o=n[3]/255*this.grid;i.lumOwn=s;let a=s>.3?1.3:o>.25?.5:i.lamp?-.22:-1.05;for(let h of this.ents)h.kind!=="dust"&&h.act==="hunt"&&h.d<9&&(a-=.7);this.ents.some(h=>h.tame&&h.d<5)&&(a+=.5),i.sit&&(a+=2);let c=0;for(let h of this.ents)h.ghost||(h.kind==="tenant"&&h.d<11&&this.inview(h.x,h.y+1.7,h.z,.34)&&h.sees()&&(c=Math.max(c,1-h.d/14)),(h.kind==="queue"||h.kind==="boss")&&h.d<9&&(c=Math.max(c,.7*(1-h.d/10))));this.gaze=c,c&&(a-=c*5);let l=Math.max(0,1-e.mind/40)*.8;this.trip+=((c>.1?1:l)-this.trip)*Math.min(1,t*(c>.1?.28+c*.3:this.trip>l?.14:.5)),e.mind=Math.max(0,Math.min(100,e.mind+a*t)),e.mind<=0?this.hurtSlow=(this.hurtSlow||0)+t*1.6:e.mind>45&&this.time-(this.lastHurt||-9)>8&&(e.hp=Math.min(100,e.hp+t*(i.sit?3:.45))),this.hitT===1&&(this.lastHurt=this.time),this.hurtSlow>5&&(this.hurtSlow=0,this.hurt(8,null,"\u0420\u0430\u0441\u0441\u0443\u0434\u043E\u043A")),i.lamp&&(e.bat-=t*.28,e.bat<=0&&(e.bat=0,i.lamp=!1,this.snd.play("off"),this.say("\u0424\u043E\u043D\u0430\u0440\u0438\u043A \u0441\u0435\u043B.",1800))),this.beat=(this.beat||0)-t,(e.hp<35||e.mind<25)&&this.beat<=0&&(this.beat=.95,this.snd.play("heart",e.hp<35?1:.6))}things(t){let e=this.player;for(let n of[...this.items]){n.age+=t,n.vy-=16*t;let s=Math.floor(n.x),o=Math.floor(n.z),a=n.x+n.vx*t,c=n.z+n.vz*t;this.hits(a,n.y,c,.1,.2)?n.vx=n.vz=0:(n.x=a,n.z=c);let l=this.hits(n.x,n.y+n.vy*t,n.z,.1,.2);l?(n.vy<0&&(n.y=Math.max(n.y-.4,l[4]+.001)),n.vy=0,n.vx*=.8,n.vz*=.8):n.y+=n.vy*t,this.world.get(s,Math.floor(n.y),o)===C.water&&(n.vy=Math.max(n.vy,.4));let h=Math.hypot(n.x-e.x,n.y-e.y-.5,n.z-e.z);this.mode==="play"&&n.age>.5&&h<1.7&&!n.full&&(h<.8?this.grab(n)||(n.full=1,this.say("\u041A\u0430\u0440\u043C\u0430\u043D\u044B \u043F\u043E\u043B\u043D\u044B\u0435.",1500)):(n.x+=(e.x-n.x)*t*7,n.y+=(e.y+.6-n.y)*t*7,n.z+=(e.z-n.z)*t*7,n.vy=0)),n.full&&h>3&&(n.full=0),n.mesh.position.set(n.x,n.y+.22+Math.sin(this.time*2.4+n.spin)*.05,n.z),n.mesh.rotation.y=n.spin+this.time*1.4;let u=this.world.light(n.x,n.y+.3,n.z,Rc);n.mesh.material.uniforms.uL.value.set(u[0]/255*.9+.12,u[1]/255*.9+.12,u[2]/255*.9+.1,u[3]/255)}let i=!1;for(let n=0;n<this.pN;n++){let s=this.pd[n];s.t<=0||(i=!0,s.t-=t,s.vy-=12*t*s.g,s.x+=s.vx*t,s.y+=s.vy*t,s.z+=s.vz*t,this.world.opaque(Math.floor(s.x),Math.floor(s.y),Math.floor(s.z))&&(s.x-=s.vx*t,s.y-=s.vy*t,s.z-=s.vz*t,s.vx*=.3,s.vz*=.3,s.vy=0,s.g=0),s.t<=0&&(s.y=-50),this.pp.setXYZ(n,s.x,s.y,s.z))}if(i&&(this.pp.needsUpdate=!0),this.fish){let n=this.fish;n.t+=t,n.t>n.bite&&!n.done&&(n.on=1.1,n.done=1,this.snd.at("splash",n,1.4),this.puff(n.x,n.y+.1,n.z,"#8fd0c4",14,.15,1.5)),n.on>0&&(n.on-=t);let s=this.lineGeo.attributes.position,o=this.look(),a=this.eye();s.setXYZ(0,a.x+o.x*.9+Math.cos(e.yaw)*.3,a.y+.25,a.z+o.z*.9-Math.sin(e.yaw)*.3),s.setXYZ(1,n.x,n.y+(n.on>0?-.3:Math.sin(this.time*3)*.03),n.z),s.needsUpdate=!0,this.line.visible=!0,(Math.hypot(n.x-e.x,n.z-e.z)>12||this.inv.held()?.k!=="rod")&&(this.fish=null,this.line.visible=!1)}else this.lineT>0&&(this.lineT-=t,this.lineT<=0&&(this.line.visible=!1))}view(t){let{R:e,player:i,world:n,s}=this,o=e.g,a=e.cam;o.uTime.value=this.time%1e3,this.shk=Math.max(0,this.shk-t*2.2),this.hitT=Math.max(0,(this.hitT||0)-t*1.7),this.kick=Math.max(0,(this.kick||0)-t*6),this.land=Math.max(0,(this.land||0)-t*4),this.jolt=Math.max(0,(this.jolt||0)-t*5),this.warp=Math.max(0,(this.warp||0)-t*1.6);let c=i.sit?.95:i.crouch?.78:1.6;i.eye+=(c-i.eye)*Math.min(1,t*11);let l=Math.sin(i.bob*3.9)*.035*Math.min(1,i.speed/3),h=this.shk*this.shk*.05,u=i.y+i.eye+l-this.land*.1-Math.sin(this.jolt*Math.PI)*.07,f=Math.cos(i.bob*1.95)*.004*Math.min(1,i.speed/3);this.sy=this.sy==null||Math.abs(this.sy-u)>1.2?u:this.sy+(u-this.sy)*Math.min(1,t*18);let d=i.pitch;if(this.mode==="dead"){let A=Math.min(1,this.deadT*1.6);this.sy=i.y+i.eye*(1-A)+.25*A,f=A*1.1}a.position.set(i.x+(Math.random()-.5)*h,this.sy+(Math.random()-.5)*h,i.z+(Math.random()-.5)*h),a.rotation.set(d+this.kick*.02,i.yaw,f+(Math.random()-.5)*h);let m=e.baseFov+(i.run?5:0)+this.warp*40;Math.abs(a.fov-m)>.05&&(a.fov+=(m-a.fov)*Math.min(1,t*8),a.updateProjectionMatrix()),this.gl=(this.gl||1)+(this.gridTo-(this.gl||1))*Math.min(1,t*(this.gridTo<.5?9:3)),this.grid=this.gl*(this.flick||1),o.uGrid.value=this.grid;let y=this.look();this.lp=this.lp||y.clone(),this.lp.lerp(y,Math.min(1,t*14)).normalize(),o.uFD.value.copy(this.lp),o.uFP.value.set(i.x+Math.cos(i.yaw)*.24,this.sy-.22,i.z-Math.sin(i.yaw)*.24);let g=this.ents.some(A=>A.gloom>3&&A.d<7)&&Math.sin(this.time*47)+Math.sin(this.time*13.7)>.9?.18:1,p=i.lamp&&!i.sit?g*(s.bat<12&&Math.sin(this.time*31)>.6?.3:1)*(.55+.45*Math.min(1,s.bat/30)):0;o.uFC.value.set(4.6*p,4.3*p,3.6*p),o.uUnder.value=i.under?1:0,this.snd.under(i.under);let _=[];for(let A of this.ents)A.kind==="boss"&&_.push([A.x+Math.sin(A.yaw)*.9,A.y+2.3,A.z+Math.cos(A.yaw)*.9,9,1.5,1.3,.9,A.d]);for(let A of this.ents)A.kind==="paper"&&A.woke&&_.push([A.x+Math.sin(A.yaw)*.4,A.y+1.5,A.z+Math.cos(A.yaw)*.4,2.2,.7,.5,.25,A.d]);this.flash?.t>0&&(this.flash.t-=t,_.unshift([this.flash.x,this.flash.y,this.flash.z,8,2.4,1.8,1,0])),s.mind<100&&!i.lamp&&this.lum(i.x,i.y+1,i.z)<.07&&_.push([i.x,i.y+1.4,i.z,3.4,.035,.04,.05,1]);let x=this.ents.filter(A=>A.gloom>.4).sort((A,M)=>A.d-M.d);for(let A=0;A<2;A++){let M=x[A];M?o.uDark.value[A].set(M.x,M.y+1.2,M.z,M.gloom*(.93+.07*Math.sin(this.time*9+A))):o.uDark.value[A].w=0}o.uTrip.value=this.creative?0:this.trip,_.sort((A,M)=>A[7]-M[7]);for(let A=0;A<4;A++){let M=_[A];M?(o.uPL.value[A].set(M[0],M[1],M[2],M[3]),o.uPC.value[A].set(M[4],M[5],M[6])):o.uPL.value[A].w=0}e.fx.uHit.value=this.hitT*this.hitT*.8+(this.mode==="dead"?.5:0);let v=Math.max(0,1-s.mind/42);e.fx.uMad.value+=((this.creative?0:Math.max(v*.8,this.trip*.75))+this.warp-e.fx.uMad.value)*Math.min(1,t*3),e.fx.uNight.value=1-this.grid,e.fx.uSleep.value+=((this.mode==="dead"?Math.min(1,this.deadT*.55):this.fade||0)-e.fx.uSleep.value)*Math.min(1,t*5);let E=this.aim,S=null,R=this.mode==="play"&&!this.noHud&&!this.dp&&!i.sit?this.spot():null;if(this.ghost(R&&!R.self?R:null),this.sel.visible=(!!E||!!S)&&this.mode==="play"&&!this.noHud,this.sel.material.color.setHex(S?16773296:0),S)this.sel.position.set(S.x+.5,S.y+.5,S.z+.5),this.sel.scale.setScalar(1.004),this.crack.visible=!1;else if(E){let A=n.hull(E.x,E.y,E.z),M=.004;this.sel.position.set((A[0]+A[3])/2,(A[1]+A[4])/2,(A[2]+A[5])/2),this.sel.scale.set(A[3]-A[0]+M,A[4]-A[1]+M,A[5]-A[2]+M);let b=this.cracks.get(E.x+","+E.y+","+E.z),L=Math.max(this.dp&&!this.dp.bad?this.dp.n:0,b?b.n/Ct[E.id].tough:0);this.crack.visible=L>.02,this.crack.position.copy(this.sel.position),this.crack.scale.copy(this.sel.scale),this.crackMat.uniforms.p.value=L}else this.crack.visible=!1;this.pts.material.uniforms.h.value=e.h*1.1,this.hands(t),this.snd.ear={x:i.x,y:i.y+1.6,z:i.z,yaw:i.yaw+Math.PI}}hands(t){let e=this.inv.held(),i=e?.k||"",n=this.player;if(this.handK!==i&&(this.handK=i,this.holdObj.clear(),this.up=0,i)){let y=he[i],g=new jt(this.itemGeo(i),this.handMat);if(y.model)g.scale.setScalar(.8),g.position.set(0,.82,0),(y.tool||y.rod)&&(g.position.set(0,.95,-.05),g.rotation.set(-.35,.5,.12),g.scale.setScalar(y.rod?1.4:1.05)),(y.gun||y.key==="perf")&&(g.rotation.set(.1,Math.PI/2+.15,0),g.position.set(0,.72,-.18),g.scale.setScalar(1)),y.camera&&(g.rotation.y=.1,g.position.set(-.1,.75,-.1),g.scale.setScalar(1));else{let p=Ct[y.block];g.scale.setScalar(p.tall>1?.42:.55),g.position.set(0,.82,-.05),g.rotation.y=.6}this.holdObj.add(g)}this.up=Math.min(1,(this.up||0)+t*5),this.swing=Math.max(0,(this.swing||0)-t*4.6),this.placeT=Math.max(0,(this.placeT||0)-t*2);let s=Math.sin(this.swing*Math.PI),o=Math.sin(this.placeT/.3*Math.PI),a=n.bob*3.9,c=Math.min(1,n.speed/3),l=this.arm,h=this.R.cam.aspect;l.position.set(Math.min(.42,.3*h)+Math.cos(a/2)*.012*c-s*.12,-.62-(1-this.up)*.4+Math.abs(Math.sin(a/2))*.014*c+s*.07-this.kick*.02,-.78-s*.16-o*.12+this.kick*.06),l.rotation.set(-.62-s*.75+this.kick*.12,.16+s*.35,.12),l.scale.setScalar(.5),l.visible=this.mode==="play"&&!n.sit,this.R.hand.visible=l.visible&&!this.noHud;let u=sf(this.world,n),f=this.R.g,d=f.uFC.value.x>0?.5:0;this.handMat.uniforms.uL.value.set(u[0]/255*.8+d,u[1]/255*.8+d,u[2]/255*.8+d*.9,u[3]/255)}},sf=(r,t)=>r.light(t.x,t.y+Math.min(1.2,t.eye),t.z,Rc);var le=r=>document.getElementById(r),bt=(r,t,e)=>{let i=document.createElement(r);return t&&(i.className=t),e!=null&&(i.innerHTML=e),i},e1=[["water",1,2],["can",1,3],["battery",1,2],["staple",20,2],["tube",2,2],["wire",4,3],["spore",2,2],["whistle",1,3],["rod",1,5],["stapler",1,7],["camera",1,8],["turret",1,12],["perf",1,16],["gate",2,18]],i1=[["all","\u0412\u0441\u0451"],["base","\u0421\u0442\u0440\u043E\u0439\u043A\u0430"],["def","\u0417\u0430\u0449\u0438\u0442\u0430"],["light","\u0421\u0432\u0435\u0442"],["tech","\u0422\u0435\u0445\u043D\u0438\u043A\u0430"],["mat","\u041C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B"]],qa=class{constructor(t){this.G=t,t.ui=this,this.icons={},this.filter="all",this.sel=null,this.zoom=7;let e=le("hot");this.slots=Array.from({length:rs},(i,n)=>{let s=bt("button","slot");return s.setAttribute("aria-label","\u0421\u043B\u043E\u0442 "+(n+1)),s.addEventListener("pointerdown",o=>{o.preventDefault(),this.pick(n)}),e.append(s),s});for(let i of["click","pointerdown"])le("panel").addEventListener(i,n=>{performance.now()-(this.born||0)<380&&(n.stopPropagation(),n.preventDefault())},!0);le("panel").addEventListener("pointerdown",i=>{i.target===le("panel")&&!["dead","win"].includes(this.what)&&this.close()})}icon(t){if(this.icons[t])return this.icons[t];let{R:e}=this.G,i=88;this.is||(this.is=new nn,this.ic=new Rs(-1,1,1,-1,-5,10),this.ic.position.set(1.6,1.25,-2.1),this.ic.lookAt(0,0,0),this.im=e.objMat({HAND:1,ICON:1}),this.im.uniforms.uL.value.set(.93,.93,.9,0),this.it=new ke(i,i));let n=this.G.itemGeo(t),s=new jt(n,this.im);n.computeBoundingBox();let o=n.boundingBox,a=o.getCenter(new B),c=o.getSize(new B),l=Math.max(c.x*.8+c.z*.62,c.y+(c.x+c.z)*.3)*.56+.02;s.position.copy(a).multiplyScalar(-1),this.is.add(s),Object.assign(this.ic,{left:-l,right:l,top:l,bottom:-l}),this.ic.updateProjectionMatrix();let h=e.r,u=h.getRenderTarget();h.setRenderTarget(this.it),h.setClearColor(0,0),h.clear(),h.render(this.is,this.ic);let f=new Uint8Array(i*i*4);h.readRenderTargetPixels(this.it,0,0,i,i,f),h.setRenderTarget(u),this.is.remove(s);let d=document.createElement("canvas");d.width=d.height=i;let m=d.getContext("2d"),y=m.createImageData(i,i);for(let g=0;g<i;g++)for(let p=0;p<i;p++){let _=((i-1-g)*i+p)*4,x=(g*i+p)*4;for(let v=0;v<3;v++)y.data[x+v]=Math.min(255,Math.pow(f[_+v]/255,1/2.2)*262);y.data[x+3]=f[_+3]>90?255:0}return m.putImageData(y,0,0),this.icons[t]=d.toDataURL()}fill(t,e){let i=e?e.k+e.n:"";t.dataset.k!==i&&(t.dataset.k=i,t.innerHTML=e?`<img alt="" src="${this.icon(e.k)}">${e.n>1?`<b>${e.n}</b>`:""}`:"")}bar(){let{inv:t,s:e}=this.G;t&&this.slots.forEach((i,n)=>{this.fill(i,t.a[n]),i.classList.toggle("on",n===e.hot)})}pick(t){let{G:e}=this;e.s.hot=(t+rs)%rs,e.dp=null,this.bar();let i=e.inv.held(),n=le("name");n.textContent=i?Ti(i.k):"",n.classList.add("on"),clearTimeout(this.nt),this.nt=setTimeout(()=>n.classList.remove("on"),1400),e.snd.play("ui")}got(t,e){let i=le("feed"),n=i.lastElementChild;if(n&&n.dataset.k===t&&performance.now()-n.t<1500){n.n+=e,n.innerHTML=`<em>+${n.n}</em> ${Ti(t)}`;return}let s=bt("div","",`<em>+${e}</em> ${Ti(t)}`);for(s.dataset.k=t,s.n=e,s.t=performance.now(),i.append(s);i.children.length>6;)i.firstElementChild.remove();setTimeout(()=>s.remove(),2600)}toast(t,e=2400){let i=le("toast");i.textContent=t,i.classList.add("on"),clearTimeout(this.tt),this.tt=setTimeout(()=>i.classList.remove("on"),e)}card(t){let e=le("card");e.innerHTML=`<b>${t.name}</b><span>${t.sub}</span>`,e.classList.add("on"),clearTimeout(this.ct),this.ct=setTimeout(()=>e.classList.remove("on"),2600)}flash(){let t=le("flash");t.classList.remove("on"),t.offsetWidth,t.classList.add("on")}tick(t){let e=this.G,i=e.s,n=e.player;if(this.acc=(this.acc||0)+t,this.explore(t),this.acc<.1&&t)return;this.acc=0;let s=(_,x)=>{let v=le("bars").querySelector(_);return v.style.setProperty("--v",x.toFixed(3)),v};s(".hp",i.hp/100).classList.toggle("low",i.hp<30),s(".mind",i.mind/100).classList.toggle("low",i.mind<30),s(".bat",i.bat/100).classList.toggle("low",i.bat<12&&n.lamp),s(".stam",n.under||n.air<1?n.air:n.stam);let o=e.story.quest(),a=le("quest").firstElementChild,c=le("quest").lastElementChild;if(a.textContent!==o.t&&(a.textContent=o.t),o.go&&(i.plan[i.floor]||o.go.hint||o.t.includes("\u043F\u043B\u0430\u043D"))){let _=o.go[0]-n.x,x=o.go[1]-n.z,v=Math.atan2(-_,-x)-n.yaw;c.hidden=!1,c.innerHTML=`<svg viewBox="0 0 20 20" style="transform:rotate(${(-v*180/Math.PI).toFixed(0)}deg)"><path d="M10 1l7 17-7-4-7 4z" fill="#7dffab"/></svg>${Math.round(Math.hypot(_,x))} \u043C`}else c.hidden=!0;let h=e.story.phase(),u=le("clock");if(i.floor>3||e.story.trial)u.hidden=!0;else{u.hidden=!1,u.classList.toggle("night",h!=="day"),u.children[1].textContent=e.story.clock();let _=h==="night"?Ai+un+Va-i.t:Ai+un-i.t,x=Math.max(0,Math.ceil(_)),v=`${Math.floor(x/60)}:${String(x%60).padStart(2,"0")}`;u.children[2].textContent=e.creative?"\u0431\u0435\u0437 \u043E\u0442\u0431\u043E\u044F":h==="night"?`\u043F\u043E\u0434\u044A\u0451\u043C \u0447\u0435\u0440\u0435\u0437 ${v}`:`${e.story.isRaid(i.night+1)?"\u043E\u0431\u0445\u043E\u0434":"\u043E\u0442\u0431\u043E\u0439"} \u0447\u0435\u0440\u0435\u0437 ${v}`,this.mt=(this.mt||0)+1,this.mt%3===0&&this.drawMap(le("mini"),n.x,n.z,3,!0)}let f=e.aim,d=f&&Ct[f.id],m="",y=e.ents.find(_=>_.kind==="dust"&&_.far()<2.2&&e.inview(_.x,_.y+.2,_.z,.35)),g=e.touch?"\xAB\u0421\u0442\u0430\u0432\u0438\u0442\u044C\xBB":"E";if(e.unheld?.())m="\u0429\u0451\u043B\u043A\u043D\u0438 \u043F\u043E \u044D\u043A\u0440\u0430\u043D\u0443, \u0447\u0442\u043E\u0431\u044B \u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043C\u044B\u0448\u044C\u044E";else if(n.sit)m="\u0421\u0438\u0434\u0438\u0448\u044C. \u0428\u0430\u0433, \u0447\u0442\u043E\u0431\u044B \u0432\u0441\u0442\u0430\u0442\u044C";else if(e.story.inCab()==="down")m=`${g}: \u0435\u0445\u0430\u0442\u044C \u0434\u0430\u043B\u044C\u0448\u0435`;else if(e.story.inCab()==="up")m=`${g}: \u043A\u043D\u043E\u043F\u043A\u0438 \u044D\u0442\u0430\u0436\u0435\u0439`;else if(e.fish)m=e.fish.on>0?"\u0422\u044F\u043D\u0438!":"\u0416\u0434\u0438 \u043F\u043E\u043F\u043B\u0430\u0432\u043E\u043A";else if(y)m=y.tame?`${g}: ${y.sit?"\u043F\u043E\u0437\u0432\u0430\u0442\u044C":"\u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u0441\u0442\u043E\u0440\u043E\u0436\u0438\u0442\u044C"}`:"\u041F\u044B\u043B\u044C\u043D\u0438\u043A. \u041B\u044E\u0431\u0438\u0442 \u0433\u0440\u0438\u0431\u044B";else if(f&&d.use&&f.t<3.6){if(m=`${g}: ${d.verb}`,d.use==="loot"&&e.nets.tile(f.x,f.y,f.z)?.open&&(m="\u041F\u0443\u0441\u0442\u043E"),d.use==="gen"){let _=e.nets.tile(f.x,f.y,f.z)?.fuel||0;m=`${g}: \u0437\u0430\u043F\u0440\u0430\u0432\u0438\u0442\u044C, \u0442\u043E\u043F\u043B\u0438\u0432\u0430 \u043D\u0430 ${Math.ceil(_)} \u0441`}d.use==="lift"&&(m=`${g}: \u0432\u044B\u0437\u0432\u0430\u0442\u044C \u043B\u0438\u0444\u0442`)}else f&&d.hard===1/0&&e.btnA&&(m="\u042D\u0442\u043E \u043D\u0435 \u0441\u043B\u043E\u043C\u0430\u0442\u044C");let p=le("prompt");p.textContent!==m&&(p.textContent=m),le("cross").classList.toggle("hot",!!e.hitEnt(2.8))}explore(t){let e=this.G,i=e.player,n=e.world;if(e.story.trial||e.floor>3||(this.et=(this.et||0)-t,this.et>0))return;this.et=.16;let s=e.s.map[e.floor];this.ea=((this.ea||0)+1)%4;for(let o=this.ea;o<72;o+=4){let a=o/72*6.283,c=Math.sin(a),l=Math.cos(a);for(let h=0;h<15;h+=.7){let u=Math.floor(i.x+c*h),f=Math.floor(i.z+l*h),d=Math.min(ze[e.floor].hy-1,Math.max(St+1,Math.floor(i.y+1.2))),m=(u>>4)+","+(f>>4),y=s[m];(!y||typeof y=="string")&&(y=s[m]=y?Uint8Array.from(atob(y),p=>p.charCodeAt(0)):new Uint8Array(32));let g=(f&15)*16+(u&15);if(y[g>>3]|=1<<(g&7),n.opaque(u,d,f))break}}}drawMap(t,e,i,n,s){let o=this.G,a=o.world,c=o.s,l=o.floor,h=t.getContext("2d"),u=t.width,f=t.height,d=c.map[l],m=ze[l];h.imageSmoothingEnabled=!1,h.fillStyle="#d8cca6",h.fillRect(0,0,u,f);let y=u/2,g=f/2,p=St+1,_=Math.floor(e-y/n)-1,x=Math.ceil(e+y/n)+1,v=Math.floor(i-g/n)-1,E=Math.ceil(i+g/n)+1;if(!s){h.strokeStyle="#b9ab80",h.lineWidth=1,h.beginPath();for(let D=Math.ceil(_/16)*16;D<=x;D+=16)h.moveTo((D-e)*n+y,0),h.lineTo((D-e)*n+y,f);for(let D=Math.ceil(v/16)*16;D<=E;D+=16)h.moveTo(0,(D-i)*n+g),h.lineTo(u,(D-i)*n+g);h.stroke()}this.mc||=new Map,this.mcf!==l&&(this.mc.clear(),this.mcf=l);for(let D=v>>4;D<=E>>4;D++)for(let V=_>>4;V<=x>>4;V++){let $=V+","+D,K=d[$];if(!K)continue;typeof K=="string"&&(K=d[$]=Uint8Array.from(atob(K),rt=>rt.charCodeAt(0)));let J=a.chunk(V,D,!1),it=c.edits[l][$],H=this.mc.get($);if(J&&(!H||H.v!==a.vers||H.t<performance.now()-900)){let rt=H?.c||document.createElement("canvas");rt.width=rt.height=16;let j=rt.getContext("2d");for(let ut=0;ut<16;ut++)for(let wt=0;wt<16;wt++){let Jt=ut*16+wt;if(!(K[Jt>>3]&1<<(Jt&7)))continue;let z=ct=>(ct*16+ut)*16+wt,W=J.b[z(p)],U=J.b[z(p+1)],k=J.b[z(St)],Z=Ct[W].opaque&&W&&Ct[U].opaque&&U,Q=it&&(it[z(p)]||it[z(p+1)]),X="#efe6c8";Z?X=Q?"#c0281c":"#3a2f1c":Q&&!W?X="#e8a08e":W&&W!==C.part?X=Q?"#d2604e":"#a8935c":k===C.water?X="#7fb3b8":k||(X="#8d7a4a"),j.fillStyle=X,j.fillRect(wt,ut,1,1)}H={c:rt,v:a.vers,t:performance.now()},this.mc.set($,H)}H&&h.drawImage(H.c,Math.round((V*16-e)*n+y),Math.round((D*16-i)*n+g),Math.ceil(16*n),Math.ceil(16*n))}let S=(D,V,$,K,J)=>{let it=(D-e)*n+y,H=(V-i)*n+g,rt=it<6||H<6||it>u-6||H>f-6;if(s&&rt)it=Math.max(6,Math.min(u-6,it)),H=Math.max(6,Math.min(f-6,H));else if(rt)return;let j=s?4:J?9:7;h.fillStyle="#1d160b",h.fillRect(it-j-1,H-j-1,j*2+2,j*2+2),h.fillStyle=$,h.fillRect(it-j,H-j,j*2,j*2),!s&&K&&(h.font="800 19px XC, sans-serif",h.fillStyle="#1d160b",h.fillText(K,it+j+5,H+6))},R=D=>d[D[0]+","+D[1]];if(c.plan[l]){let D=o.story.liftPos();D&&S(D[0],D[1],"#2f9a48","\u041B\u0438\u0444\u0442",1);for(let[V,$,K]of[["boiler","\u041A\u043E\u0442\u0435\u043B\u044C\u043D\u0430\u044F","#c0281c"],["deep","\u0413\u043B\u0443\u0431\u043E\u043A\u0438\u0439 \u0431\u0430\u0441\u0441\u0435\u0439\u043D","#2f6f92"],["registry","\u0420\u0435\u0435\u0441\u0442\u0440","#23407a"],["office","\u041B\u0438\u0447\u043D\u044B\u0435 \u0434\u0435\u043B\u0430","#23407a"]])for(let J of ns(l,c.seed,V))S(J[0]*at+8,J[1]*at+8,K,$)}for(let[D,V,$]of[["plan","\u041F\u043B\u0430\u043D","#2f9a48"],["vend","\u0410\u0432\u0442\u043E\u043C\u0430\u0442","#c0281c"],["hall","\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430","#6a4ac0"],["cozy","\u0427\u044C\u044F-\u0442\u043E \u043A\u043E\u043C\u043D\u0430\u0442\u0430","#a8752a"],["nest","\u0413\u043D\u0435\u0437\u0434\u043E","#4a4038"]])if(!s||D!=="plan")for(let K of ns(l,c.seed,D))(R(K)||D==="plan"&&!c.plan[l]&&!s&&c.lived||D==="hall"&&l===3&&c.plan[l])&&S(K[0]*at+8,K[1]*at+8,$,V);c.seat&&c.seat[0]===l&&S(c.seat[1]+.5,c.seat[3]+.5,"#d9a916","\u0422\u0432\u043E\u0451 \u043C\u0435\u0441\u0442\u043E",1),c.bag&&c.bag[0]===l&&S(c.bag[1]+.5,c.bag[3]+.5,"#ff5a40","\u0422\u0432\u043E\u0438 \u0432\u0435\u0449\u0438",1);for(let D of c.gates?.[l]||[])D&&S(D[0]+.5,D[2]+.5,"#8a5cff","\u0414\u0432\u0435\u0440\u044C-\u0431\u043B\u0438\u0437\u043D\u0435\u0446");let A=o.player,M=(A.x-e)*n+y,b=(A.z-i)*n+g,L=s?6:10;h.save(),h.translate(M,b),h.rotate(-A.yaw),h.fillStyle="#1d160b",h.beginPath(),h.moveTo(0,-L*1.3),h.lineTo(L*.85,L),h.lineTo(0,L*.5),h.lineTo(-L*.85,L),h.fill(),h.restore()}open(t,e={}){let i=this.G;i.mode!=="play"&&i.mode!=="panel"&&!["dead","win"].includes(t)||(this.what=t,this.born=performance.now(),this.arg=e,this.sel=null,["dead","win"].includes(t)||(i.mode="panel"),i.release?.(),le("panel").hidden=!1,le("hud").classList.toggle("dim",!0),this.render(),t!=="dead"&&i.snd.play("page"))}close(){let t=this.G;le("panel").hidden||(le("panel").hidden=!0,le("panel").innerHTML="",this.what=null,t.mode==="panel"&&(t.mode="play"),this.bar(),t.capture?.())}sheet(t=""){let e=le("panel");e.innerHTML="";let i=bt("div","sheet "+t);return e.append(i),i}tabs(t,e){let i=bt("div","tabs");for(let[n,s]of[["craft","\u0421\u043C\u0435\u0442\u0430"],["map","\u041F\u043B\u0430\u043D \u0411\u0422\u0418"],["file","\u041B\u0438\u0447\u043D\u043E\u0435 \u0434\u0435\u043B\u043E"],["menu","\u041F\u0430\u0443\u0437\u0430"]]){let o=bt("button",n===e?"on":"",s);o.onclick=()=>{this.what=n,this.arg={},this.sel=null,this.G.snd.play("ui"),this.render()},i.append(o)}t.append(i),this.x(t)}x(t){let e=bt("button","x","\u0417\u0430\u043A\u0440\u044B\u0442\u044C");e.onclick=()=>this.close(),t.append(e)}render(){this["p_"+this.what]?.()}bag(t,e){let i=this.G,n=i.inv.a,s=bt("div"),o=e?[["b",e],["a",n]]:[["a",n]],a=bt("div","info"),c=(h,u,f)=>{let d=h==="a"?n:e,m=d[u];if(f.shiftKey&&e&&m){let x=h==="a"?e:n;return m.n=i.nets.put(x,m.k,m.n),m.n||(d[u]=null),this.sel=null,i.snd.play("ui"),this.render()}if(!this.sel)return m&&(this.sel=[h,u],i.snd.play("ui")),this.render();let[y,g]=this.sel,p=y==="a"?n:e,_=p[g];if(y===h&&g===u){if(this.sel=null,e&&m){let x=h==="a"?e:n;m.n=i.nets.put(x,m.k,m.n),m.n||(d[u]=null)}return this.render()}if(m&&m.k===_.k&&he[_.k].stack>1){let x=Math.min(_.n,99-m.n);m.n+=x,_.n-=x,_.n||(p[g]=null)}else d[u]=_,p[g]=m||null;this.sel=null,i.snd.play("ui"),this.render()};for(let[h,u]of o){e&&s.append(bt("h3","",h==="b"?"":"\u0422\u0432\u043E\u0438 \u0432\u0435\u0449\u0438"));let f=(d,m,y)=>{let g=bt("div","grid");for(let p=d;p<m;p++){let _=bt("button","slot"+(y?" hotrow":"")+(this.sel&&this.sel[0]===h&&this.sel[1]===p?" sel":""));this.fill(_,u[p]),u[p]&&(_.title=Ti(u[p].k)),_.onclick=x=>c(h,p,x),g.append(_)}s.append(g)};h==="a"?(f(rs,Tr),f(0,rs,!0)):f(0,u.length)}let l=this.sel&&(this.sel[0]==="a"?n:e)[this.sel[1]];if(l){let h=he[l.k],u=h.note||h.block!=null&&Ct[h.block].note||"";a.innerHTML=`<b>${h.name}</b>${u}`;let f=bt("div","row");if(h.use==="eat"||h.use==="battery"){let d=bt("button","btn red",h.use==="eat"?"\u0421\u044A\u0435\u0441\u0442\u044C":"\u0412\u0441\u0442\u0430\u0432\u0438\u0442\u044C");d.onclick=()=>{let m=i.s.hot,y=n[m];i.s.hot=this.sel[1],this.sel[0]==="a"&&i.useItem(),i.s.hot=m,this.sel=null,this.render()},this.sel[0]==="a"&&f.append(d)}if(l.n>1){let d=bt("button","btn","\u041E\u0442\u0434\u0435\u043B\u0438\u0442\u044C \u043F\u043E\u043B\u043E\u0432\u0438\u043D\u0443");d.onclick=()=>{let m=this.sel[0]==="a"?n:e,y=m.findIndex((g,p)=>!g&&(this.sel[0]!=="a"||p>=rs));if(y>=0){let g=l.n>>1;m[y]={k:l.k,n:g},l.n-=g}this.sel=null,this.render()},f.append(d)}if(!h.keep){let d=bt("button","btn","\u0412\u044B\u0431\u0440\u043E\u0441\u0438\u0442\u044C");d.onclick=()=>{let m=i.player,y=i.look(),g=i.drop(l.k,l.n,m.x+y.x,m.y+1.2,m.z+y.z);g.vx=y.x*3,g.vz=y.z*3,g.age=-1,(this.sel[0]==="a"?n:e)[this.sel[1]]=null,this.sel=null,this.render()},f.append(d)}a.append(f)}else a.innerHTML=e?"\u041D\u0430\u0436\u043C\u0438 \u043D\u0430 \u0432\u0435\u0449\u044C \u0434\u0432\u0430\u0436\u0434\u044B, \u0447\u0442\u043E\u0431\u044B \u043F\u0435\u0440\u0435\u043B\u043E\u0436\u0438\u0442\u044C \u0435\u0451. \u041E\u0434\u0438\u043D \u0440\u0430\u0437, \u0447\u0442\u043E\u0431\u044B \u0432\u044B\u0431\u0440\u0430\u0442\u044C \u043C\u0435\u0441\u0442\u043E.":"\u041D\u0430\u0436\u043C\u0438 \u043D\u0430 \u0432\u0435\u0449\u044C, \u043F\u043E\u0442\u043E\u043C \u043D\u0430 \u043C\u0435\u0441\u0442\u043E, \u043A\u0443\u0434\u0430 \u0435\u0451 \u043F\u043E\u043B\u043E\u0436\u0438\u0442\u044C. \u041D\u0438\u0436\u043D\u0438\u0439 \u0440\u044F\u0434 \u0443 \u0442\u0435\u0431\u044F \u043F\u043E\u0434 \u0440\u0443\u043A\u043E\u0439.";s.append(a),t.append(s)}p_craft(){let t=this.G,e=this.sheet(),i=t.nets.bench(),n=this.scroll||0;this.tabs(e,"craft");let s=bt("div","two");if(e.append(s),this.bag(s),t.creative){this.palette(s);return}let o=bt("div");o.style.cssText="min-height:0;display:flex;flex-direction:column";let a=bt("div","filt");i1.forEach(([h,u])=>{let f=bt("button",this.filter===h?"on":"",u);f.onclick=()=>{this.filter=h,this.scroll=0,this.render()},a.append(f)}),o.append(a);let c=bt("div","recs"),l=_r.filter(h=>this.filter==="all"||h.tab===this.filter).map(h=>({r:h,ok:Object.entries(h.need).every(([u,f])=>t.inv.count(u)>=f),b:!h.bench||i}));l.sort((h,u)=>(u.ok&&u.b)-(h.ok&&h.b)||u.b-h.b);for(let{r:h,ok:u,b:f}of l){let d=he[h.key],m=d.note||d.block!=null&&Ct[d.block].note||"",y=bt("button","rec"+(u&&f?"":" no")),g=Object.entries(h.need).map(([p,_])=>{let x=t.inv.count(p);return x>=_?`${Ti(p)} ${_}`:`<s>${Ti(p)} ${x}/${_}</s>`}).join(", ");y.innerHTML=`<img alt="" src="${this.icon(h.key)}"><span><b>${d.name}${h.n>1?" \xD7 "+h.n:""}</b><small class="need">${g}</small>${m?`<small>${m}</small>`:""}</span><span>${f?"":"<small>\u0443 \u0432\u0435\u0440\u0441\u0442\u0430\u043A\u0430</small>"}</span>`,y.disabled=!(u&&f),y.onclick=()=>{this.scroll=c.scrollTop,this.craft(h)},c.append(y)}o.append(c),s.append(o),c.scrollTop=n}craft(t){let e=this.G;if(Object.entries(t.need).every(([i,n])=>e.inv.count(i)>=n)){for(let i in t.need)e.inv.take(i,t.need[i]);e.give(t.key,t.n),e.story.made(t.key),e.snd.play("craft"),this.render()}}palette(t){let e=this.G,i=bt("div","recs"),n=bt("div","grid");for(let s in he){if(["valvekey","liftkey","stamp","part","token"].includes(s))continue;let o=bt("button","slot");this.fill(o,{k:s,n:1}),o.title=Ti(s),o.onclick=()=>{let a=e.inv.a.findIndex(c=>!c);e.inv.count(s)===0&&e.inv.add(s,he[s].stack>1?99:1),e.snd.play("ui"),this.render()},n.append(o)}i.append(n),t.append(i)}p_chest(){let t=this.sheet("small");this.x(t),t.append(bt("h2","",this.arg.name)),this.bag(t,this.arg.inv)}p_vend(){let t=this.G,e=this.sheet("small"),i=t.inv.count("token");this.x(e),e.append(bt("h2","","\u0410\u0432\u0442\u043E\u043C\u0430\u0442"),bt("p","",`\u0416\u0435\u0442\u043E\u043D\u043E\u0432 \u0443 \u0442\u0435\u0431\u044F: ${i}. \u0418\u0445 \u0434\u0430\u044E\u0442 \u0437\u0430 \u043E\u0442\u0431\u043E\u0439, \u0441\u043D\u0438\u043C\u043A\u0438, \u0437\u0430\u043F\u0438\u0441\u043A\u0438 \u0438 \u0436\u0438\u043B\u044C\u0446\u043E\u0432.`));let n=bt("div","recs");for(let[s,o,a]of e1){let c=bt("button","rec"+(i>=a?"":" no"),`<img alt="" src="${this.icon(s)}"><span><b>${Ti(s)}${o>1?" \xD7 "+o:""}</b><small>${he[s].note||he[s].block!=null&&Ct[he[s].block].note||""}</small></span><b>${a}</b>`);c.disabled=i<a,c.onclick=()=>{t.inv.take("token",a)&&(t.give(s,o),t.snd.play("vend"),this.render())},n.append(c)}e.append(n)}p_press(){let t=this.G,e=this.sheet("small"),i=this.arg.t;this.x(e),e.append(bt("h2","","\u0421\u0442\u0430\u043D\u043E\u043A"),bt("p","","\u0412\u044B\u0431\u0435\u0440\u0438, \u0447\u0442\u043E \u0434\u0435\u043B\u0430\u0442\u044C. \u041C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B \u043E\u043D \u0431\u0435\u0440\u0451\u0442 \u0438\u0437 \u044F\u0449\u0438\u043A\u043E\u0432, \u0441\u043E\u0435\u0434\u0438\u043D\u0451\u043D\u043D\u044B\u0445 \u0442\u0440\u0443\u0431\u0430\u043C\u0438, \u0442\u0443\u0434\u0430 \u0436\u0435 \u043A\u043B\u0430\u0434\u0451\u0442 \u0433\u043E\u0442\u043E\u0432\u043E\u0435."));let n=bt("div","recs");for(let s of Du){let o=_r.find(c=>c.key===s),a=bt("button","rec",`<img alt="" src="${this.icon(s)}"><span><b>${Ti(s)} \xD7 ${o.n}</b><small>${Object.entries(o.need).map(([c,l])=>Ti(c)+" "+l).join(", ")}</small></span><span>${i.rec===s?"\u0432\u044B\u0431\u0440\u0430\u043D\u043E":""}</span>`);a.onclick=()=>{i.rec=s,i.busy=0,t.snd.play("click"),this.render()},n.append(a)}e.append(n)}p_note(){let t=this.sheet("small");this.x(t),t.append(bt("h2","",this.arg.title),bt("p","",this.arg.text)),t.children[2].style.cssText="font-size:22px;line-height:1.4;margin-top:14px"}p_ask(){let t=this.sheet("small");this.x(t),t.append(bt("h2","",this.arg.title),bt("p","",this.arg.text)),t.children[2].style.cssText="font-size:21px;line-height:1.4;margin-top:14px";let e=bt("div","stack"),i=bt("button","btn red",this.arg.yes);i.onclick=()=>{let n=this.arg.act;this.close(),n()},e.append(i),t.append(e)}p_lift(){let t=this.G,e=this.sheet("small");this.x(e),e.append(bt("h2","","\u041B\u0438\u0444\u0442"),bt("p","","\u0415\u0434\u0435\u0442 \u043D\u0430 \u043B\u044E\u0431\u043E\u0439 \u044D\u0442\u0430\u0436, \u0433\u0434\u0435 \u0442\u044B \u0443\u0436\u0435 \u0431\u044B\u043B. \u041F\u043E\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u043E\u0441\u0442\u0430\u044E\u0442\u0441\u044F \u043D\u0430 \u043C\u0435\u0441\u0442\u0430\u0445."));let i=bt("div","stack");for(let n=0;n<=Math.min(3,t.s.top);n++){let s=bt("button","btn"+(n===t.floor?"":" red"),`${n?"\u2212"+n:"0"}. ${ze[n].name}`);s.disabled=n===t.floor,s.onclick=()=>{this.close(),t.story.ride(n)},i.append(s)}e.append(i)}p_map(){let t=this.G,e=this.sheet();this.tabs(e,"map");let i=bt("canvas","bti");e.append(i,bt("div","legend",'<span><i style="background:#3a2f1c"></i>\u0441\u0442\u0435\u043D\u044B</span><span><i style="background:#c0281c"></i>\u043F\u043E\u0441\u0442\u0440\u043E\u0438\u043B \u0442\u044B</span><span><i style="background:#e8a08e"></i>\u0441\u043D\u0451\u0441 \u0442\u044B</span><span><i style="background:#8d7a4a"></i>\u044F\u043C\u0430</span>')),this.mx??=0,this.mz??=0,this.mx=t.player.x,this.mz=t.player.z;let n=()=>{let o=i.getBoundingClientRect();i.width=Math.max(50,o.width),i.height=Math.max(50,o.height),this.drawMap(i,this.mx,this.mz,this.zoom)};n();let s=null;i.onpointerdown=o=>{s=[o.clientX,o.clientY],i.setPointerCapture(o.pointerId)},i.onpointermove=o=>{s&&(this.mx-=(o.clientX-s[0])/this.zoom,this.mz-=(o.clientY-s[1])/this.zoom,s=[o.clientX,o.clientY],n())},i.onpointerup=()=>{s=null},i.onwheel=o=>{o.preventDefault(),this.zoom=Math.max(2,Math.min(16,this.zoom*(o.deltaY>0?.85:1.18))),n()}}p_file(){let t=this.G,e=this.sheet(),i=t.s.photos;this.tabs(e,"file");let n=bt("div");n.style.cssText="overflow:auto;min-height:0";let s=bt("div","photos");for(let c in In)s.append(bt("div","photo",`${i[c]?`<img alt="" src="${i[c].url}">`:'<div class="none">?</div>'}<b>${i[c]?In[c].name:"\u041D\u0435 \u0441\u043D\u044F\u0442"}</b>${i[c]?In[c].note:"\u0421\u0444\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u0440\u0443\u0439, \u0447\u0442\u043E\u0431\u044B \u0443\u0437\u043D\u0430\u0442\u044C."}`));n.append(s);let o=t.s.notes,a=bt("h3","",`\u0417\u0430\u043F\u0438\u0441\u043A\u0438: ${o.length} \u0438\u0437 ${fn.length}`);a.style.margin="26px 0 12px",n.append(a,bt("div","lore",o.map(c=>`<div><h3>${fn[c][0]}</h3>${fn[c][1]}</div>`).join("")||"\u041F\u043E\u043A\u0430 \u043D\u0438 \u043E\u0434\u043D\u043E\u0439. \u041E\u043D\u0438 \u043B\u0435\u0436\u0430\u0442 \u0432 \u043A\u043E\u043C\u043D\u0430\u0442\u0430\u0445 \u0431\u0435\u0437 \u0434\u0432\u0435\u0440\u0435\u0439.")),e.append(n)}p_menu(){let t=this.G,e=this.sheet(),i=t.opts;this.tabs(e,"menu");let n=bt("div","two"),s=bt("div"),o=bt("div","set"),a=(y,g)=>o.append(bt("span","",y),g),c=(y,g,p)=>{let _=bt("input");return _.type="range",_.min=g,_.max=p,_.step=.05,_.value=i[y],_.oninput=()=>{i[y]=+_.value,t.apply()},_},l=(y,g)=>{let p=bt("div","opts");for(let[_,x]of g){let v=bt("button",i[y]===_?"on":"",x);v.onclick=()=>{i[y]=_,t.apply(),this.render()},p.append(v)}return p};a("\u041C\u044B\u0448\u044C \u0438 \u043F\u0430\u043B\u0435\u0446",c("sens",.3,2.5)),a("\u042F\u0440\u043A\u043E\u0441\u0442\u044C",c("gain",.7,1.8)),a("\u041A\u0430\u0440\u0442\u0438\u043D\u043A\u0430",l("lines",[[210,"\u043A\u0440\u0443\u043F\u043D\u044B\u0439 \u043F\u0438\u043A\u0441\u0435\u043B\u044C"],[300,"\u0441\u0440\u0435\u0434\u043D\u0438\u0439"],[480,"\u0447\u0451\u0442\u043A\u0438\u0439"]])),a("\u0414\u0430\u043B\u044C",l("far",[[2,"\u0431\u043B\u0438\u0436\u0435, \u0431\u044B\u0441\u0442\u0440\u0435\u0435"],[3,"\u0434\u0430\u043B\u044C\u0448\u0435"]]));let h=bt("div","opts"),u=bt("button","on",t.snd.on?"\u0432\u043A\u043B\u044E\u0447\u0451\u043D":"\u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D");u.onclick=()=>{t.snd.toggle(),this.render()},h.append(u),a("\u0417\u0432\u0443\u043A",h),s.append(o);let f=bt("div","stack"),d=bt("button","btn red","\u0418\u0433\u0440\u0430\u0442\u044C \u0434\u0430\u043B\u044C\u0448\u0435"),m=bt("button","btn","\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0438 \u0432\u044B\u0439\u0442\u0438");d.onclick=()=>this.close(),m.onclick=()=>{t.save(),location.hash="",location.reload()},f.append(d,m),s.append(f),n.append(s),n.append(bt("div","keys",t.touch?"<b>\u041B\u0435\u0432\u044B\u0439 \u043A\u0440\u0443\u0433</b><span>\u0438\u0434\u0442\u0438, \u0434\u043E \u043A\u0440\u0430\u044F: \u0431\u0435\u0436\u0430\u0442\u044C</span><b>\u041F\u0440\u0430\u0432\u0430\u044F \u0447\u0430\u0441\u0442\u044C</b><span>\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C</span><b>\u0411\u0438\u0442\u044C</b><span>\u0434\u0435\u0440\u0436\u0438: \u043B\u043E\u043C\u0430\u0442\u044C, \u0441\u0442\u0440\u0435\u043B\u044F\u0442\u044C</span><b>\u0421\u0442\u0430\u0432\u0438\u0442\u044C</b><span>\u0431\u043B\u043E\u043A, \u0434\u0432\u0435\u0440\u044C, \u0441\u044A\u0435\u0441\u0442\u044C, \u043D\u0430\u0436\u0430\u0442\u044C</span><b>\u0420\u044F\u0434 \u0432\u043D\u0438\u0437\u0443</b><span>\u0447\u0442\u043E \u0432 \u0440\u0443\u043A\u0435</span>":"<b>WASD</b><span>\u0438\u0434\u0442\u0438</span><b>\u041C\u044B\u0448\u044C</b><span>\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C</span><b>\u041B\u0435\u0432\u0430\u044F, \u0434\u0435\u0440\u0436\u0430\u0442\u044C</b><span>\u043B\u043E\u043C\u0430\u0442\u044C, \u0431\u0438\u0442\u044C, \u0441\u0442\u0440\u0435\u043B\u044F\u0442\u044C</span><b>Q \u0438\u043B\u0438 \u043F\u0440\u0430\u0432\u0430\u044F \u043A\u043D\u043E\u043F\u043A\u0430</b><span>\u0441\u0442\u0430\u0432\u0438\u0442\u044C, \u0435\u0441\u0442\u044C, \u0437\u0430\u043A\u0438\u0434\u044B\u0432\u0430\u0442\u044C</span><b>\u041A\u043E\u0440\u043E\u0442\u043A\u0438\u0439 \u043A\u043B\u0438\u043A</b><span>\u0442\u043E\u0436\u0435 \u0441\u0442\u0430\u0432\u0438\u0442, \u0435\u0441\u043B\u0438 \u0432 \u0440\u0443\u043A\u0435 \u0431\u043B\u043E\u043A</span><b>R</b><span>\u043F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u044C \u0431\u043B\u043E\u043A</span><b>E</b><span>\u043E\u0442\u043A\u0440\u044B\u0442\u044C, \u043D\u0430\u0436\u0430\u0442\u044C; \u0432 \u043F\u0443\u0441\u0442\u043E\u0442\u0443: \u0441\u043C\u0435\u0442\u0430</span><b>1\u20139, \u043A\u043E\u043B\u0435\u0441\u043E</b><span>\u0447\u0442\u043E \u0432 \u0440\u0443\u043A\u0435</span><b>F</b><span>\u0444\u043E\u043D\u0430\u0440\u0438\u043A</span><b>Shift</b><span>\u0431\u0435\u0436\u0430\u0442\u044C</span><b>C \u0438\u043B\u0438 Ctrl</b><span>\u043F\u0440\u0438\u0433\u043D\u0443\u0442\u044C\u0441\u044F, \u0442\u0438\u0445\u043E</span><b>\u041F\u0440\u043E\u0431\u0435\u043B</b><span>\u043F\u0440\u044B\u0436\u043E\u043A, \u0432\u0432\u0435\u0440\u0445</span><b>M</b><span>\u043F\u043B\u0430\u043D \u0411\u0422\u0418</span><b>J</b><span>\u043B\u0438\u0447\u043D\u043E\u0435 \u0434\u0435\u043B\u043E</span>"+(t.creative?"<b>\u041F\u0440\u043E\u0431\u0435\u043B \u0434\u0432\u0430\u0436\u0434\u044B</b><span>\u043B\u0435\u0442\u0435\u0442\u044C</span>":""))),e.append(n)}dead(t){setTimeout(()=>{this.what="dead",this.arg={who:t},this.G.release?.(),le("panel").hidden=!1,this.render()},1700)}leave(){let t=le("panel");t.hidden=!0,t.innerHTML="",this.what=null,le("hud").hidden=!1,le("toast").classList.remove("on")}p_dead(){le("hud").hidden=!0;let t=this.G,e=le("panel");e.innerHTML="";let i=bt("div","over",`<h2>${this.arg.who}</h2><p>${t.floor===4?"\u0427\u0435\u0440\u043D\u043E\u0442\u0430 \u0437\u0430\u0431\u0440\u0430\u043B\u0430 \u0448\u0430\u0445\u0442\u0443. \u041B\u0438\u0444\u0442 \u0432\u0435\u0440\u043D\u0443\u043B \u0442\u0435\u0431\u044F \u0432 \u043A\u043E\u043D\u0442\u043E\u0440\u0443 \u0441\u043E \u0432\u0441\u0435\u043C\u0438 \u0432\u0435\u0449\u0430\u043C\u0438, \u0447\u0442\u043E \u0431\u044B\u043B\u0438 \u0434\u043E \u043F\u043E\u0434\u044A\u0451\u043C\u0430.":t.s.seat?"\u041E\u0447\u043D\u0451\u0448\u044C\u0441\u044F \u0432 \u0441\u0432\u043E\u0451\u043C \u043A\u0440\u0435\u0441\u043B\u0435. \u041B\u043E\u043C \u043F\u0440\u0438 \u0442\u0435\u0431\u0435, \u043E\u0441\u0442\u0430\u043B\u044C\u043D\u043E\u0435 \u043B\u0435\u0436\u0438\u0442 \u0442\u0430\u043C, \u0433\u0434\u0435 \u0442\u044B \u0443\u043F\u0430\u043B, \u0438 \u043E\u0442\u043C\u0435\u0447\u0435\u043D\u043E \u043D\u0430 \u043F\u043B\u0430\u043D\u0435.":"\u041E\u0447\u043D\u0451\u0448\u044C\u0441\u044F \u0432 \u043D\u0430\u0447\u0430\u043B\u0435 \u044D\u0442\u0430\u0436\u0430. \u041B\u043E\u043C \u043F\u0440\u0438 \u0442\u0435\u0431\u0435, \u043E\u0441\u0442\u0430\u043B\u044C\u043D\u043E\u0435 \u043B\u0435\u0436\u0438\u0442 \u0442\u0430\u043C, \u0433\u0434\u0435 \u0442\u044B \u0443\u043F\u0430\u043B. \u041F\u043E\u0441\u0442\u0430\u0432\u044C \u043A\u0440\u0435\u0441\u043B\u043E, \u0438 \u043F\u0440\u043E\u0441\u044B\u043F\u0430\u0442\u044C\u0441\u044F \u0431\u0443\u0434\u0435\u0448\u044C \u0434\u043E\u043C\u0430."}</p>`),n=bt("button","big","\u041E\u0447\u043D\u0443\u0442\u044C\u0441\u044F");n.onclick=()=>{this.leave(),t.revive(),this.bar(),t.capture?.()},i.append(n),e.append(i),n.focus()}win(){this.what="win",this.G.release?.(),le("panel").hidden=!1,this.render()}p_win(){le("hud").hidden=!0;let t=this.G,e=t.s,i=le("panel"),n=Math.round(e.time);i.innerHTML="";let s=bt("div","over win",`<h2>\u0412\u044B\u0448\u0435\u043B</h2><p>\u0414\u043E\u043C\u0430 \u0432\u0441\u0451 \u043D\u0430 \u0441\u0432\u043E\u0438\u0445 \u043C\u0435\u0441\u0442\u0430\u0445. \u041D\u0430 \u043A\u0443\u0445\u043E\u043D\u043D\u043E\u043C \u0441\u0442\u043E\u043B\u0435 \u0431\u0443\u043C\u0430\u0433\u0430 \u0441 \u043F\u0435\u0447\u0430\u0442\u044C\u044E: \xAB\u041F\u0435\u0440\u0435\u043F\u043B\u0430\u043D\u0438\u0440\u043E\u0432\u043A\u0430 \u0443\u0437\u0430\u043A\u043E\u043D\u0435\u043D\u0430\xBB.</p><p>\u0412\u0440\u0435\u043C\u044F ${Math.floor(n/60)} \u043C\u0438\u043D. \u041E\u0442\u0431\u043E\u0435\u0432 ${e.night}. \u0421\u043D\u0451\u0441 \u0431\u043B\u043E\u043A\u043E\u0432 ${e.stat.broken}, \u043F\u043E\u0441\u0442\u0440\u043E\u0438\u043B ${e.stat.built}. \u0421\u043D\u0438\u043C\u043A\u043E\u0432 ${Object.keys(e.photos).length} \u0438\u0437 ${Object.keys(In).length}, \u0437\u0430\u043F\u0438\u0441\u043E\u043A ${e.notes.length} \u0438\u0437 ${fn.length}.</p>`),o=bt("button","big","\u0412\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u0434\u043E\u0441\u0442\u0440\u0430\u0438\u0432\u0430\u0442\u044C");o.onclick=()=>{this.leave(),t.story.afterWin(),this.bar(),t.capture?.()};let a=bt("button","mid","\u041D\u043E\u0432\u044B\u0439 \u0434\u043E\u043C, \u0441\u0442\u0440\u043E\u0436\u0435");a.onclick=()=>{this.leave(),t.again()},s.append(o,a,bt("small","","\u0412 \u043D\u043E\u0432\u043E\u043C \u0434\u043E\u043C\u0435 \u0434\u0440\u0443\u0433\u0430\u044F \u043F\u043B\u0430\u043D\u0438\u0440\u043E\u0432\u043A\u0430, \u043E\u0431\u0445\u043E\u0434 \u043A\u0430\u0436\u0434\u044B\u0439 \u0432\u0442\u043E\u0440\u043E\u0439 \u043E\u0442\u0431\u043E\u0439 \u0438 \u0431\u043E\u043B\u044C\u0448\u0435 \u0436\u0438\u043B\u044C\u0446\u043E\u0432. \u0421\u043D\u0438\u043C\u043A\u0438 \u0438 \u0437\u0430\u043F\u0438\u0441\u043A\u0438 \u043E\u0441\u0442\u0430\u043D\u0443\u0442\u0441\u044F \u0441 \u0442\u043E\u0431\u043E\u0439.")),i.append(s)}};var dn=176,pn=176,Ya=class{constructor(t){this.G=t;let e=this.R=t.R,i=this.w=new Os(0,404,{},e.mats,e.scene);this.paint();for(let a=0;a<30&&i.stream(dn+10,pn+10,400,2);a++);let n=ze[0],s=e.g;s.uGridC.value.set(...n.grid),s.uFogC.value.set(...n.fog),s.uFogF.value=40,e.hand.visible=!1,this.fake={world:i,R:e,floor:0,grid:1,creative:!0,player:{x:dn+10,y:St+1,z:pn+15,eye:1.5,crouch:!1,lamp:!0},ents:[],items:[],snd:{at(){},play(){},clip(){}},time:0,say(){},shake(){},inview:()=>!0,inv:{held:()=>null}};let o=this.e=new ni(this.fake,"tenant",dn+15.9,St+1,pn+10.1,{yaw:0});o.act="idle",this.title(),this.t=0,this.m={x:-.1,y:.08},this.a={x:-.5,y:.1},this.mv=a=>{this.m.x=(a.clientX/innerWidth-.5)*2,this.m.y=-(a.clientY/innerHeight-.5)*2,this.used=this.t},addEventListener("pointermove",this.mv),this.rs=()=>this.title(),addEventListener("resize",this.rs)}paint(){let t=this.w,e=(i,n,s,o,a=0)=>t.set(dn+i,St+1+n,pn+s,o,a,!1);for(let i=2;i<20;i++)for(let n=-2;n<23;n++)for(let s=-1;s<4;s++){let o=i===2||n===-2||n===22;e(n,s,i,s===3?(n+40)%5===0&&i%4===2?(n*7+i)%3===0?C.gridlamp:C.deadlamp:C.ceil:s<0?C.carpet:o?C.wall:0)}for(let[i,n]of[[8,0],[9,0],[10,0],[11,0],[8,1],[9,1],[10,1],[9,2],[10,2],[11,1],[12,0]])for(let s=-3;s<=2;s++)e(i,n,s,0);for(let i=-3;i<2;i++)for(let n=4;n<16;n++)if(e(n,-1,i,C.carpet),e(n,3,i,n===9&&i===-1?C.gridlamp:C.ceil),i>-3)for(let s=0;s<3;s++)n>6&&n<14&&e(n,s,i,0);e(5,1,2,C.wall,1),e(16,1,2,C.wall,5);for(let[i,n]of[[3,7],[3,8],[17,5]])for(let s=0;s<3;s++)e(i,s,n,C.wall);e(1,0,10,C.plank),e(2,0,10,C.plank),e(1,1,10,C.plank),e(2,0,11,C.box,2),e(1,0,11,C.lantern),e(3,0,9,C.wall),e(17,0,11,C.chair,1),e(18,0,10,C.gen,2),e(17,0,10,C.cable),e(16,0,10,C.cable),e(12,0,4,C.wall),e(7,0,4,C.wallr),e(11,-1,3,0),e(10,-1,3,0),e(11,-1,4,0),t.stream}title(){let t=this.R,e=innerHeight>innerWidth*1.05,i=e?["\u041F\u0415\u0420\u0415\u041F\u041B\u0410","\u041D\u0418\u0420\u041E\u0412\u041A\u0410"]:["\u041F\u0415\u0420\u0415\u041F\u041B\u0410\u041D\u0418\u0420\u041E\u0412\u041A\u0410"];if(this.k===e)return;this.k=e,this.mesh&&(t.scene.remove(this.mesh),this.mesh.geometry.dispose());let n=document.createElement("canvas"),s=n.getContext("2d"),o=220;s.font=`900 ${o}px XC, "Arial Narrow", Arial, sans-serif`;let a=Math.max(...i.map(v=>s.measureText(v).width)),c=o*.74;n.width=Math.ceil(a+12),n.height=Math.ceil(c*i.length+6),s.font=`900 ${o}px XC, "Arial Narrow", Arial, sans-serif`,s.fillStyle="#fff",i.forEach((v,E)=>{let S=s.measureText(v).width;s.save(),s.translate(6,c*(E+1)-8),s.scale((n.width-12)/S,1),s.fillText(v,0,0),s.restore()});let l=new lr(n);l.generateMipmaps=!0,l.minFilter=Li;let h=t.objMat({TITLE:1});h.uniforms.tT={value:l},h.uniforms.uL.value.set(.5,.42,.3,.55),h.side=Xe;let u=e?4.5:14.4,f=u*n.height/n.width,d=9,m=[],y=[],g=[],p=[],_=[];for(let v=0;v<d;v++){let E=-v*.035,S=v===0?255:70-v*4;for(let[A,M]of[[0,0],[1,0],[1,1],[0,1]])m.push((A-.5)*u,M*f,E),y.push(A,M,0),g.push(4,255,0,0),p.push(S,S*.94,S*.8,255);let R=v*4;_.push(R,R+1,R+2,R,R+2,R+3)}let x=new Se;x.setAttribute("position",new We(m,3)),x.setAttribute("uvl",new We(y,3)),x.setAttribute("dat",new Kt(new Uint8Array(g),4)),x.setAttribute("tin",new Kt(new Uint8Array(p),4,!0)),x.setAttribute("lit",new Kt(new Uint8Array(d*16),4,!0)),x.setIndex(_),this.mesh=new jt(x,h),this.mesh.layers.set(1),this.mesh.position.set(dn+10,St+1+(e?.55:.42),pn+9.2),t.scene.add(this.mesh)}update(t){if(scrollY>innerHeight||document.hidden)return;let{R:e,G:i,w:n,e:s}=this,o=e.g,a=this.t+=t;i.time=this.fake.time=a,o.uTime.value=a;let c=a-(this.used??-9)>3,l=c?Math.sin(a*.5)*.62:this.m.x,h=c?.12+Math.sin(a*.83)*.12:this.m.y;this.a.x+=(l-this.a.x)*Math.min(1,t*5),this.a.y+=(h-this.a.y)*Math.min(1,t*5);let u=e.cam,f=u.aspect;u.position.set(dn+10+Math.sin(a*.21)*.12,St+2.62+Math.sin(a*.8)*.02,pn+(this.k?14.6:f>1.5?14.9:16.4)),u.rotation.set(-.015+this.a.y*.02,-this.a.x*.035,Math.sin(a*.5)*.003),u.fov!==e.baseFov&&(u.fov=e.baseFov,u.updateProjectionMatrix());let d=Math.tan(u.fov*Math.PI/360);o.uFP.value.set(u.position.x+.5,u.position.y-.5,u.position.z),o.uFD.value.set(this.a.x*d*f*.92,this.a.y*d,-1).normalize(),o.uFC.value.set(7,6.5,5.4);let m=Math.sin(a*1.7)>.985||a%11>10.6&&Math.sin(a*60)>0?.25:1;this.gr=(this.gr??1)+(m-(this.gr??1))*Math.min(1,t*20),o.uGrid.value=this.gr*.62;let y=this.mesh.material.uniforms.uL.value;y.w=.5*this.gr+.12;let g=(s.x-u.position.x)/(u.position.z-s.z)/(d*f),p=Math.abs(g-this.a.x)<.32;if(this.dk=p?0:(this.dk||0)+t,this.dk>2.6){this.dk=0,this.sp=((this.sp||0)+1)%3;let _=this.k?[[11.6,10.4],[8.4,10.6],[10.6,8]]:[[15.9,10.1],[4.9,10.4],[12.4,7.6]];[s.x,s.z]=[dn+_[this.sp][0],pn+_[this.sp][1]]}this.k&&!this.k1&&(this.k1=1,s.x=dn+11.6,s.z=pn+10.4),Object.assign(this.fake.player,{x:u.position.x,z:u.position.z}),s.t+=t,s.d=5,s.act=p?"hunt":"idle",s.moved=0,s.yaw=Math.atan2(u.position.x-s.x,u.position.z-s.z),s.pose(t);for(let _=0;_<4;_++)o.uPL.value[_].w=0;e.fx.uNight.value=.5,e.fx.uSleep.value=Math.max(0,1-a*.9),n.stream(dn+10,pn+10,6,2),e.draw()}end(){removeEventListener("pointermove",this.mv),removeEventListener("resize",this.rs),this.R.scene.remove(this.mesh),this.e.die(!0),this.w.dispose()}};var fi=r=>document.getElementById(r),Ln=fi("cv"),of=r=>{let t=document.querySelector(".enter p");t.textContent=r,fi("play").textContent="\u041D\u0435 \u0437\u0430\u043F\u0443\u0441\u0442\u0438\u043B\u043E\u0441\u044C"},Hi;try{Hi=new Ta(Ln)}catch(r){throw of("\u042D\u0442\u043E\u0442 \u0431\u0440\u0430\u0443\u0437\u0435\u0440 \u043D\u0435 \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442 3D-\u0433\u0440\u0430\u0444\u0438\u043A\u0443. \u041E\u0442\u043A\u0440\u043E\u0439 \u0438\u0433\u0440\u0443 \u0432 \u0441\u0432\u0435\u0436\u0435\u043C Chrome, Edge, Safari \u0438\u043B\u0438 Firefox \u0438 \u0432\u043A\u043B\u044E\u0447\u0438 \u0430\u043F\u043F\u0430\u0440\u0430\u0442\u043D\u043E\u0435 \u0443\u0441\u043A\u043E\u0440\u0435\u043D\u0438\u0435."),r}var Hs=new Ra,Y=new Xa(Hi,Hs),Be=new qa(Y);window.game=Y;Y.touch=matchMedia("(pointer: coarse)").matches&&!matchMedia("(any-pointer: fine)").matches;Y.opts={sens:1,gain:1.15,lines:Y.touch?260:300,far:Y.touch?2:3};try{Object.assign(Y.opts,JSON.parse(localStorage.getItem("pereplan-opts")||"{}"))}catch{}Y.apply=()=>{Hi.fx.uGain.value=Y.opts.gain,Hi.lines!==Y.opts.lines&&(Hi.lines=Y.opts.lines),Y.far=Y.opts.far,Hi.size();try{localStorage.setItem("pereplan-opts",JSON.stringify(Y.opts))}catch{}};Y.apply();addEventListener("resize",()=>Hi.size());var Rr=null,Lc=(r="pereplan-save")=>{try{let t=JSON.parse(localStorage.getItem(r));return t&&t.v===1?t:null}catch{return null}};Y.again=()=>{let r=Y.s,t=Ar("survive");Object.assign(t,{level:(r.level||0)+1,photos:r.photos,notes:r.notes}),Y.start(t),Be.bar(),Y.capture(),Y.save()};Uint8Array.prototype.toJSON=function(){return btoa(String.fromCharCode(...this))};var n1=async()=>{await Promise.all([Hi.load("img/tiles.png"),Ju("img/models.bin"),document.fonts.load("900 100px XC","\u041F\u0415\u0420\u0415").catch(()=>0)]),Rr=new Ya(Y);let r=Lc(),t=fi("play");t.disabled=fi("calm").disabled=!1,t.textContent=r?"\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C":"\u0418\u0433\u0440\u0430\u0442\u044C",fi("again").hidden=!r,window.booted=1},$a=r=>{if(Hs.wake(),Rr?.end(),Rr=null,document.body.className="play"+(Y.touch?" touch":""),scrollTo(0,0),fi("hud").hidden=!1,fi("touch").hidden=!Y.touch,Hi.size(),Y.start(r),Be.bar(),Ln.focus({preventScroll:!0}),Y.capture(),Y.touch)try{document.documentElement.requestFullscreen?.({navigationUI:"hide"})?.catch(()=>{})}catch{}};fi("play").onclick=()=>$a(Lc()||Ar("survive"));fi("again").onclick=r=>{let t=r.currentTarget;t.dataset.sure?$a(Ar("survive")):(t.dataset.sure=1,t.textContent="\u0422\u043E\u0447\u043D\u043E \u0441\u0442\u0435\u0440\u0435\u0442\u044C \u043F\u0440\u043E\u0433\u0440\u0435\u0441\u0441?",setTimeout(()=>{delete t.dataset.sure,t.textContent="\u041D\u0430\u0447\u0430\u0442\u044C \u0437\u0430\u043D\u043E\u0432\u043E"},3e3))};fi("calm").onclick=()=>{let r=Lc("pereplan-build");if(r)return $a(r);let t=Ar("build");[["wall",99],["plank",99],["glass",99],["door",99],["lantern",99],["ladder",99],["carpet",99],["brickr",99]].forEach(([e,i],n)=>{t.inv[n+1]={k:e,n:i}}),t.plan={0:1,1:1,2:1,3:1},t.top=3,$a(t)};var os=()=>document.pointerLockElement===Ln;Y.unheld=()=>!Y.touch&&!Y.free&&!os();Y.capture=()=>{if(!(Y.touch||Y.mode!=="play")){Ln.focus({preventScroll:!0});try{Ln.requestPointerLock()?.catch?.(()=>{})}catch{}}};Y.release=()=>{Y.keys={},Y.btnA=Y.btnB=Y.tapA=Y.tapB=!1,os()&&document.exitPointerLock()};var Pc=()=>!document.hidden&&document.hasFocus();document.addEventListener("pointerlockchange",()=>{if(os()){Y.away=!1;return}if(Y.keys={},Y.btnA=Y.btnB=!1,Y.mode!=="play"||Y.touch||Y.free||!document.body.classList.contains("play"))return;let r=performance.now()-(Y.altAt||-9999)<700;setTimeout(()=>{os()||Y.mode!=="play"||(Pc()&&!r?Be.open("menu"):Y.away=!0)},90)});document.addEventListener("mousemove",r=>{!os()||Y.mode!=="play"||Math.abs(r.movementX)>500||Math.abs(r.movementY)>500||Dc(r.movementX*.0022,r.movementY*.0022)});var Dc=(r,t)=>{let e=Y.player;e.yaw-=r*Y.opts.sens,e.pitch=Math.max(-1.54,Math.min(1.54,e.pitch-t*Y.opts.sens))};Y.turn=Dc;Ln.addEventListener("mousedown",r=>{if(!(Y.touch||Y.mode!=="play")){if(!os()&&!Y.free){Y.away=!1,Y.capture();return}r.button===0&&(Y.btnA=Y.tapA=!0),r.button===2&&(Y.btnB=Y.tapB=!0),r.button===1&&r.preventDefault()}});addEventListener("mouseup",r=>{r.button===0&&(Y.btnA=!1),r.button===2&&(Y.btnB=!1)});Ln.addEventListener("contextmenu",r=>r.preventDefault());addEventListener("wheel",r=>{if(Y.mode==="play"&&document.body.classList.contains("play")){let t=performance.now(),e=r.deltaMode?r.deltaY*40:r.deltaY;(t-(Y.wh||0)>220||e*(Y.wd||0)<0)&&(Y.wd=0),Y.wh=t;let i=Y.wd;Y.wd=(Y.wd||0)+e,(!i||Math.abs(Y.wd)>90)&&(Be.pick(Y.s.hot+(e>0?1:-1)),Y.wd=Math.sign(e)*.01)}},{passive:!0});var af={KeyW:"fwd",ArrowUp:"fwd",KeyS:"back",ArrowDown:"back",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",Space:"jump",ShiftLeft:"run",ShiftRight:"run",KeyC:"crouch",ControlLeft:"crouch"},Uc=()=>{let r=Y.story.inCab();if(r==="down"){let t=Y.s.floor+1;return Y.story.ride(t)}if(r==="up")return Be.open("lift");Y.use()||Be.open("craft")};Y.act=Uc;addEventListener("keydown",r=>{if(!document.body.classList.contains("play"))return;if(r.key==="Alt"||r.key==="Meta"){Y.altAt=performance.now(),r.preventDefault();return}if(r.altKey||r.metaKey){r.preventDefault();return}let t=af[r.code];if(Y.mode==="play"){if(!Y.touch&&!Y.free&&!os()&&(Y.away=!1,Y.capture()),r.code==="KeyQ"){r.preventDefault(),r.repeat||(Y.btnB=Y.tapB=!0);return}if(t){if(t==="jump"&&Y.creative&&!r.repeat){let e=performance.now();e-(Y.sp||0)<280&&(Y.player.fly=!Y.player.fly),Y.sp=e}Y.keys[t]=!0,r.preventDefault();return}if(r.repeat)return;r.code==="KeyE"?(r.preventDefault(),Uc()):r.code==="Tab"?(r.preventDefault(),Be.open("craft")):r.code==="KeyF"?Y.torch():r.code==="KeyR"?(Y.rot=((Y.rot||0)+1)%4,Hs.play("ui")):r.code==="KeyM"?Be.open("map"):r.code==="KeyJ"?Be.open("file"):r.code==="KeyP"||r.code==="Escape"?Be.open("menu"):/^Digit[1-9]$/.test(r.code)?Be.pick(+r.code[5]-1):r.code==="KeyH"&&(Y.noHud=!Y.noHud,fi("hud").style.opacity=Y.noHud?0:1)}else Y.mode==="panel"&&["KeyE","Tab","Escape","KeyM","KeyJ","KeyP"].includes(r.code)&&(r.preventDefault(),Be.close())});addEventListener("keyup",r=>{if(r.key==="Alt"||r.key==="Meta"){Y.altAt=performance.now(),r.preventDefault();return}r.code==="KeyQ"&&(Y.btnB=!1);let t=af[r.code];t&&(Y.keys[t]=!1)});addEventListener("blur",()=>{Y.keys={},Y.btnA=Y.btnB=!1,Hs.hush(!0),Y.s&&Y.mode==="play"&&Y.save()});addEventListener("focus",()=>{Hs.hush(!1),Y.away&&Y.capture()});document.addEventListener("visibilitychange",()=>{Hs.hush(document.hidden),document.hidden&&Y.s&&Y.save()});addEventListener("pagehide",()=>Y.save());var mn={},lf=fi("stick"),cf=lf.firstElementChild,hf=(r,t)=>{let e=lf.getBoundingClientRect(),i=(r-e.left-e.width/2)/(e.width/2),n=(t-e.top-e.height/2)/(e.height/2),s=Math.hypot(i,n),o=s>1.35?1.35/s:1;Y.stick={x:i*o,y:n*o},cf.style.transform=`translate(${i*o*46}px, ${n*o*46}px)`};Ln.addEventListener("pointerdown",r=>{r.pointerType==="mouse"||Y.mode!=="play"||(r.preventDefault(),Y.touch||(Y.touch=!0,document.body.classList.add("touch"),fi("touch").hidden=!1),r.clientX<innerWidth*.42&&r.clientY>innerHeight*.34&&!mn.stick?(mn.stick=r.pointerId,hf(r.clientX,r.clientY)):mn[r.pointerId]={x:r.clientX,y:r.clientY})});addEventListener("pointermove",r=>{if(mn.stick===r.pointerId)return hf(r.clientX,r.clientY);let t=mn[r.pointerId];!t||Y.mode!=="play"||(Dc((r.clientX-t.x)*.0062,(r.clientY-t.y)*.0062),t.x=r.clientX,t.y=r.clientY)});var uf=r=>{mn.stick===r.pointerId&&(mn.stick=null,Y.stick=null,cf.style.transform=""),delete mn[r.pointerId]};addEventListener("pointerup",uf);addEventListener("pointercancel",uf);document.querySelectorAll("#touch .t").forEach(r=>{let t=r.dataset.t,e=n=>{if(n.preventDefault(),Y.mode==="play"){if(r.classList.add("on"),mn[n.pointerId]={x:n.clientX,y:n.clientY},t==="hit"&&(Y.btnA=Y.tapA=!0),t==="put"){if(Y.story.inCab())return Uc();Y.btnB=Y.tapB=!0}if(t==="jump"&&(Y.keys.jump=!0,Y.creative)){let s=performance.now();s-(Y.sp||0)<300&&(Y.player.fly=!Y.player.fly),Y.sp=s}t==="crouch"&&(Y.keys.crouch=!Y.keys.crouch,r.classList.toggle("held",Y.keys.crouch),r.textContent=Y.keys.crouch?"\u0412\u0441\u0442\u0430\u0442\u044C":"\u0421\u0435\u0441\u0442\u044C"),t==="lamp"&&Y.torch(),t==="bag"&&Be.open("craft"),t==="map"&&Be.open("map"),t==="menu"&&Be.open("menu")}},i=n=>{r.classList.remove("on"),t==="hit"&&(Y.btnA=!1),t==="put"&&(Y.btnB=!1),t==="jump"&&(Y.keys.jump=!1)};r.addEventListener("pointerdown",e),r.addEventListener("pointerup",i),r.addEventListener("pointercancel",i),r.addEventListener("pointerleave",i),r.addEventListener("contextmenu",n=>n.preventDefault())});var rf=0,Ic=0,ff=r=>{requestAnimationFrame(ff);let t=Math.min(.05,(r-rf)/1e3||0);if(rf=r,Rr){Rr.update(t);return}if(Y.world&&Y.mode!=="panel"){if(Y.mode==="play"&&!Y.free&&!Y.touch&&(Y.away||!Pc())){Pc()&&Be.tick(0);return}Y.slow&&(t*=Y.slow),Y.update(t),Y.mode==="play"&&Be.tick(t),Hi.draw(),Ic+=t,Ic>12&&Y.mode==="play"&&(Ic=0,Y.save())}};requestAnimationFrame(ff);n1().catch(r=>{throw of("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0438\u0433\u0440\u0443. \u041E\u0431\u043D\u043E\u0432\u0438 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443."),r});window.DEFB=r=>Y.world&&C[r];
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
