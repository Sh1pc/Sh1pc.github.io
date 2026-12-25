var ju=0,sh=1,Qu=2;var rh=1,tf=2,Zn=3,Rn=0,Ge=1,Ae=2,gi=0,ls=1,oo=2,oh=3,ah=4,ef=5,zi=100,nf=101,sf=102,rf=103,of=104,af=200,cf=201,lf=202,hf=203,ca=204,la=205,uf=206,ff=207,df=208,pf=209,mf=210,gf=211,xf=212,yf=213,_f=214,La=0,Da=1,Na=2,hs=3,Ua=4,Fa=5,za=6,Ba=7,ch=0,vf=1,Mf=2,xi=0,bf=1,Sf=2,wf=3,Tf=4,Ef=5,Af=6,Rf=7;var lh=300,ms=301,gs=302,Oa=303,ka=304,ao=306,Ks=1e3,Fi=1001,ha=1002,ke=1003,Cf=1004;var co=1005;var $e=1006,Va=1007;var $n=1008;var Jn=1009,hh=1010,uh=1011,sr=1012,Ha=1013,Kn=1014,nn=1015,Hi=1016,Ga=1017,Wa=1018,rr=1020,fh=35902,dh=35899,ph=1021,mh=1022,Ke=1023,js=1026,or=1027,qa=1028,Xa=1029,gh=1030,Ya=1031;var Za=1033,lo=33776,ho=33777,uo=33778,fo=33779,$a=35840,Ja=35841,Ka=35842,ja=35843,Qa=36196,tc=37492,ec=37496,nc=37808,ic=37809,sc=37810,rc=37811,oc=37812,ac=37813,cc=37814,lc=37815,hc=37816,uc=37817,fc=37818,dc=37819,pc=37820,mc=37821,gc=36492,xc=36494,yc=36495,_c=36283,vc=36284,Mc=36285,bc=36286;var Wr=2300,ua=2301,aa=2302,Kl=2400,jl=2401,Ql=2402;var Pf=3200,If=3201;var Lf=0,Df=1,yi="",gn="srgb",di="srgb-linear",qr="linear",oe="srgb";var as=7680;var th=519,Nf=512,Uf=513,Ff=514,xh=515,zf=516,Bf=517,Of=518,kf=519,eh=35044;var jn="300 es",Bn=2e3,Xr=2001;var pi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}},Ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Al=Math.PI/180,fa=180/Math.PI;function po(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ye[r&255]+Ye[r>>8&255]+Ye[r>>16&255]+Ye[r>>24&255]+"-"+Ye[t&255]+Ye[t>>8&255]+"-"+Ye[t>>16&15|64]+Ye[t>>24&255]+"-"+Ye[e&63|128]+Ye[e>>8&255]+"-"+Ye[e>>16&255]+Ye[e>>24&255]+Ye[n&255]+Ye[n>>8&255]+Ye[n>>16&255]+Ye[n>>24&255]).toLowerCase()}function Vt(r,t,e){return Math.max(t,Math.min(e,r))}function Hp(r,t){return(r%t+t)%t}function Rl(r,t,e){return(1-e)*r+e*t}function zr(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function on(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var At=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Vt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ve=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],f=s[o+0],d=s[o+1],g=s[o+2],y=s[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=y;return}if(u!==y||c!==f||l!==d||h!==g){let m=1-a,p=c*f+l*d+h*g+u*y,_=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let M=Math.sqrt(v),w=Math.atan2(M,p*_);m=Math.sin(m*w)/M,a=Math.sin(a*w)/M}let x=a*_;if(c=c*m+f*x,l=l*m+d*x,h=h*m+g*x,u=u*m+y*x,m===1-a){let M=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=M,l*=M,h*=M,u*=M}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return t[e]=a*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-a*d,t[e+2]=l*g+h*d+a*f-c*u,t[e+3]=h*g-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(s/2),f=c(n/2),d=c(i/2),g=c(s/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(s-l)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(s+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(s-l)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(s+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Vt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-s*c,this._y=i*h+o*c+s*a-n*l,this._z=s*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class r{constructor(t=0,e=0,n=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Pu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Pu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-s*i),u=2*(s*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-s*u,this.z=i+c*u+s*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this.z=Vt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this.z=Vt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-s*a,this.y=s*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Cl.copy(this).projectOnVector(t),this.sub(Cl)}reflect(t){return this.sub(Cl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Vt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Cl=new L,Pu=new Ve,Ut=class r{constructor(t,e,n,i,s,o,a,c,l){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,c,l)}set(t,e,n,i,s,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],y=i[0],m=i[3],p=i[6],_=i[1],v=i[4],x=i[7],M=i[2],w=i[5],T=i[8];return s[0]=o*y+a*_+c*M,s[3]=o*m+a*v+c*w,s[6]=o*p+a*x+c*T,s[1]=l*y+h*_+u*M,s[4]=l*m+h*v+u*w,s[7]=l*p+h*x+u*T,s[2]=f*y+d*_+g*M,s[5]=f*m+d*v+g*w,s[8]=f*p+d*x+g*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*s*h+n*a*c+i*s*l-i*o*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*s,d=l*s-o*c,g=e*u+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=u*y,t[1]=(i*l-h*n)*y,t[2]=(a*n-i*o)*y,t[3]=f*y,t[4]=(h*e-i*c)*y,t[5]=(i*s-a*e)*y,t[6]=d*y,t[7]=(n*c-l*e)*y,t[8]=(o*e-n*s)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Pl.makeScale(t,e)),this}rotate(t){return this.premultiply(Pl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Pl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Pl=new Ut;function yh(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Yr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Vf(){let r=Yr("canvas");return r.style.display="block",r}var Iu={};function Qs(r){r in Iu||(Iu[r]=!0,console.warn(r))}function Hf(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var Lu=new Ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Du=new Ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gp(){let r={enabled:!0,workingColorSpace:di,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===oe&&(i.r=fi(i.r),i.g=fi(i.g),i.b=fi(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===oe&&(i.r=Js(i.r),i.g=Js(i.g),i.b=Js(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===yi?qr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return Qs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return Qs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[di]:{primaries:t,whitePoint:n,transfer:qr,toXYZ:Lu,fromXYZ:Du,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:gn},outputColorSpaceConfig:{drawingBufferColorSpace:gn}},[gn]:{primaries:t,whitePoint:n,transfer:oe,toXYZ:Lu,fromXYZ:Du,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:gn}}}),r}var jt=Gp();function fi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Js(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Us,da=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Us===void 0&&(Us=Yr("canvas")),Us.width=t.width,Us.height=t.height;let i=Us.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Us}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Yr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=fi(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(fi(e[n]/255)*255):e[n]=fi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Wp=0,tr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=po(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Il(i[o].image)):s.push(Il(i[o]))}else s=Il(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function Il(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?da.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var qp=0,Ll=new L,Je=class r extends pi{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=Fi,i=Fi,s=$e,o=$n,a=Ke,c=Jn,l=r.DEFAULT_ANISOTROPY,h=yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=po(),this.name="",this.source=new tr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ll).x}get height(){return this.source.getSize(Ll).y}get depth(){return this.source.getSize(Ll).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==lh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ks:t.x=t.x-Math.floor(t.x);break;case Fi:t.x=t.x<0?0:1;break;case ha:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ks:t.y=t.y-Math.floor(t.y);break;case Fi:t.y=t.y<0?0:1;break;case ha:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Je.DEFAULT_IMAGE=null;Je.DEFAULT_MAPPING=lh;Je.DEFAULT_ANISOTROPY=1;var ge=class r{constructor(t=0,e=0,n=0,i=1){r.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],y=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,x=(d+1)/2,M=(p+1)/2,w=(h+f)/4,T=(u+y)/4,R=(g+m)/4;return v>x&&v>M?v<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(v),i=w/n,s=T/n):x>M?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=w/i,s=R/i):M<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(M),n=T/s,i=R/s),this.set(n,i,s,e),this}let _=Math.sqrt((m-g)*(m-g)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-y)/_,this.z=(f-h)/_,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this.z=Vt(this.z,t.z,e.z),this.w=Vt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this.z=Vt(this.z,t,e),this.w=Vt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},pa=class extends pi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$e,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e);let i={width:t,height:e,depth:n.depth},s=new Je(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:$e,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new tr(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},yn=class extends pa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},us=class extends Je{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ke,this.minFilter=ke,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ma=class extends Je{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ke,this.minFilter=ke,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ae=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Un):Un.fromBufferAttribute(s,o),Un.applyMatrix4(t.matrixWorld),this.expandByPoint(Un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Oo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Oo.copy(n.boundingBox)),Oo.applyMatrix4(t.matrixWorld),this.union(Oo)}let i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Un),Un.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Br),ko.subVectors(this.max,Br),Fs.subVectors(t.a,Br),zs.subVectors(t.b,Br),Bs.subVectors(t.c,Br),Pi.subVectors(zs,Fs),Ii.subVectors(Bs,zs),is.subVectors(Fs,Bs);let e=[0,-Pi.z,Pi.y,0,-Ii.z,Ii.y,0,-is.z,is.y,Pi.z,0,-Pi.x,Ii.z,0,-Ii.x,is.z,0,-is.x,-Pi.y,Pi.x,0,-Ii.y,Ii.x,0,-is.y,is.x,0];return!Dl(e,Fs,zs,Bs,ko)||(e=[1,0,0,0,1,0,0,0,1],!Dl(e,Fs,zs,Bs,ko))?!1:(Vo.crossVectors(Pi,Ii),e=[Vo.x,Vo.y,Vo.z],Dl(e,Fs,zs,Bs,ko))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ai=[new L,new L,new L,new L,new L,new L,new L,new L],Un=new L,Oo=new ae,Fs=new L,zs=new L,Bs=new L,Pi=new L,Ii=new L,is=new L,Br=new L,ko=new L,Vo=new L,ss=new L;function Dl(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){ss.fromArray(r,s);let a=i.x*Math.abs(ss.x)+i.y*Math.abs(ss.y)+i.z*Math.abs(ss.z),c=t.dot(ss),l=e.dot(ss),h=n.dot(ss);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Xp=new ae,Or=new L,Nl=new L,On=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Xp.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Or.subVectors(t,this.center);let e=Or.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Or,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Nl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Or.copy(t.center).add(Nl)),this.expandByPoint(Or.copy(t.center).sub(Nl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ci=new L,Ul=new L,Ho=new L,Li=new L,Fl=new L,Go=new L,zl=new L,mi=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ci.copy(this.origin).addScaledVector(this.direction,e),ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ul.copy(t).add(e).multiplyScalar(.5),Ho.copy(e).sub(t).normalize(),Li.copy(this.origin).sub(Ul);let s=t.distanceTo(e)*.5,o=-this.direction.dot(Ho),a=Li.dot(this.direction),c=-Li.dot(Ho),l=Li.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=s*h,u>=0)if(f>=-g)if(f<=g){let y=1/h;u*=y,f*=y,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-s,-c),s),d=f*(f+2*c)+l):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Ul).addScaledVector(Ho,f),d}intersectSphere(t,e){ci.subVectors(t.center,this.origin);let n=ci.dot(this.direction),i=ci.dot(ci)-n*n,s=t.radius*t.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,i=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,i=(t.min.x-f.x)*l),h>=0?(s=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ci)!==null}intersectTriangle(t,e,n,i,s){Fl.subVectors(e,t),Go.subVectors(n,t),zl.crossVectors(Fl,Go);let o=this.direction.dot(zl),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Li.subVectors(this.origin,t);let c=a*this.direction.dot(Go.crossVectors(Li,Go));if(c<0)return null;let l=a*this.direction.dot(Fl.cross(Li));if(l<0||c+l>o)return null;let h=-a*Li.dot(zl);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Nt=class r{constructor(t,e,n,i,s,o,a,c,l,h,u,f,d,g,y,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,c,l,h,u,f,d,g,y,m)}set(t,e,n,i,s,o,a,c,l,h,u,f,d,g,y,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Os.setFromMatrixColumn(t,0).length(),s=1/Os.setFromMatrixColumn(t,1).length(),o=1/Os.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,y=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-y*l,e[9]=-a*c,e[2]=y-f*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,g=l*h,y=l*u;e[0]=f+y*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=y+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,g=l*h,y=l*u;e[0]=f-y*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=y-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,y=a*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+y,e[1]=c*u,e[5]=y*l+f,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,g=a*c,y=a*l;e[0]=c*h,e[4]=y-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-y*u}else if(t.order==="XZY"){let f=o*c,d=o*l,g=a*c,y=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+y,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=y*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Yp,t,Zp)}lookAt(t,e,n){let i=this.elements;return pn.subVectors(t,e),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),Di.crossVectors(n,pn),Di.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),Di.crossVectors(n,pn)),Di.normalize(),Wo.crossVectors(pn,Di),i[0]=Di.x,i[4]=Wo.x,i[8]=pn.x,i[1]=Di.y,i[5]=Wo.y,i[9]=pn.y,i[2]=Di.z,i[6]=Wo.z,i[10]=pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],y=n[6],m=n[10],p=n[14],_=n[3],v=n[7],x=n[11],M=n[15],w=i[0],T=i[4],R=i[8],S=i[12],b=i[1],C=i[5],P=i[9],N=i[13],U=i[2],O=i[6],k=i[10],Z=i[14],H=i[3],et=i[7],lt=i[11],ft=i[15];return s[0]=o*w+a*b+c*U+l*H,s[4]=o*T+a*C+c*O+l*et,s[8]=o*R+a*P+c*k+l*lt,s[12]=o*S+a*N+c*Z+l*ft,s[1]=h*w+u*b+f*U+d*H,s[5]=h*T+u*C+f*O+d*et,s[9]=h*R+u*P+f*k+d*lt,s[13]=h*S+u*N+f*Z+d*ft,s[2]=g*w+y*b+m*U+p*H,s[6]=g*T+y*C+m*O+p*et,s[10]=g*R+y*P+m*k+p*lt,s[14]=g*S+y*N+m*Z+p*ft,s[3]=_*w+v*b+x*U+M*H,s[7]=_*T+v*C+x*O+M*et,s[11]=_*R+v*P+x*k+M*lt,s[15]=_*S+v*N+x*Z+M*ft,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],y=t[7],m=t[11],p=t[15];return g*(+s*c*u-i*l*u-s*a*f+n*l*f+i*a*d-n*c*d)+y*(+e*c*d-e*l*f+s*o*f-i*o*d+i*l*h-s*c*h)+m*(+e*l*u-e*a*d-s*o*u+n*o*d+s*a*h-n*l*h)+p*(-i*a*h-e*c*u+e*a*f+i*o*u-n*o*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],y=t[13],m=t[14],p=t[15],_=u*m*l-y*f*l+y*c*d-a*m*d-u*c*p+a*f*p,v=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,x=h*y*l-g*u*l+g*a*d-o*y*d-h*a*p+o*u*p,M=g*u*c-h*y*c-g*a*f+o*y*f+h*a*m-o*u*m,w=e*_+n*v+i*x+s*M;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/w;return t[0]=_*T,t[1]=(y*f*s-u*m*s-y*i*d+n*m*d+u*i*p-n*f*p)*T,t[2]=(a*m*s-y*c*s+y*i*l-n*m*l-a*i*p+n*c*p)*T,t[3]=(u*c*s-a*f*s-u*i*l+n*f*l+a*i*d-n*c*d)*T,t[4]=v*T,t[5]=(h*m*s-g*f*s+g*i*d-e*m*d-h*i*p+e*f*p)*T,t[6]=(g*c*s-o*m*s-g*i*l+e*m*l+o*i*p-e*c*p)*T,t[7]=(o*f*s-h*c*s+h*i*l-e*f*l-o*i*d+e*c*d)*T,t[8]=x*T,t[9]=(g*u*s-h*y*s-g*n*d+e*y*d+h*n*p-e*u*p)*T,t[10]=(o*y*s-g*a*s+g*n*l-e*y*l-o*n*p+e*a*p)*T,t[11]=(h*a*s-o*u*s-h*n*l+e*u*l+o*n*d-e*a*d)*T,t[12]=M*T,t[13]=(h*y*i-g*u*i+g*n*f-e*y*f-h*n*m+e*u*m)*T,t[14]=(g*a*i-o*y*i-g*n*c+e*y*c+o*n*m-e*a*m)*T,t[15]=(o*u*i-h*a*i+h*n*c-e*u*c-o*n*f+e*a*f)*T,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,c=t.z,l=s*o,h=s*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,h=o+o,u=a+a,f=s*l,d=s*h,g=s*u,y=o*h,m=o*u,p=a*u,_=c*l,v=c*h,x=c*u,M=n.x,w=n.y,T=n.z;return i[0]=(1-(y+p))*M,i[1]=(d+x)*M,i[2]=(g-v)*M,i[3]=0,i[4]=(d-x)*w,i[5]=(1-(f+p))*w,i[6]=(m+_)*w,i[7]=0,i[8]=(g+v)*T,i[9]=(m-_)*T,i[10]=(1-(f+y))*T,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=Os.set(i[0],i[1],i[2]).length(),o=Os.set(i[4],i[5],i[6]).length(),a=Os.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],Fn.copy(this);let l=1/s,h=1/o,u=1/a;return Fn.elements[0]*=l,Fn.elements[1]*=l,Fn.elements[2]*=l,Fn.elements[4]*=h,Fn.elements[5]*=h,Fn.elements[6]*=h,Fn.elements[8]*=u,Fn.elements[9]*=u,Fn.elements[10]*=u,e.setFromRotationMatrix(Fn),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=Bn,c=!1){let l=this.elements,h=2*s/(e-t),u=2*s/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i),g,y;if(c)g=s/(o-s),y=o*s/(o-s);else if(a===Bn)g=-(o+s)/(o-s),y=-2*o*s/(o-s);else if(a===Xr)g=-o/(o-s),y=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=Bn,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-i),f=-(e+t)/(e-t),d=-(n+i)/(n-i),g,y;if(c)g=1/(o-s),y=o/(o-s);else if(a===Bn)g=-2/(o-s),y=-(o+s)/(o-s);else if(a===Xr)g=-1/(o-s),y=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Os=new L,Fn=new Nt,Yp=new L(0,0,0),Zp=new L(1,1,1),Di=new L,Wo=new L,pn=new L,Nu=new Nt,Uu=new Ve,cn=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Vt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Vt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Vt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Vt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Nu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Nu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Uu.setFromEuler(this),this.setFromQuaternion(Uu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cn.DEFAULT_ORDER="XYZ";var Zr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},$p=0,Fu=new L,ks=new Ve,li=new Nt,qo=new L,kr=new L,Jp=new L,Kp=new Ve,zu=new L(1,0,0),Bu=new L(0,1,0),Ou=new L(0,0,1),ku={type:"added"},jp={type:"removed"},Vs={type:"childadded",child:null},Bl={type:"childremoved",child:null},_n=class r extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=po(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new L,e=new cn,n=new Ve,i=new L(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Nt},normalMatrix:{value:new Ut}}),this.matrix=new Nt,this.matrixWorld=new Nt,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ks.setFromAxisAngle(t,e),this.quaternion.multiply(ks),this}rotateOnWorldAxis(t,e){return ks.setFromAxisAngle(t,e),this.quaternion.premultiply(ks),this}rotateX(t){return this.rotateOnAxis(zu,t)}rotateY(t){return this.rotateOnAxis(Bu,t)}rotateZ(t){return this.rotateOnAxis(Ou,t)}translateOnAxis(t,e){return Fu.copy(t).applyQuaternion(this.quaternion),this.position.add(Fu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(zu,t)}translateY(t){return this.translateOnAxis(Bu,t)}translateZ(t){return this.translateOnAxis(Ou,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?qo.copy(t):qo.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(kr,qo,this.up):li.lookAt(qo,kr,this.up),this.quaternion.setFromRotationMatrix(li),i&&(li.extractRotation(i.matrixWorld),ks.setFromRotationMatrix(li),this.quaternion.premultiply(ks.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ku),Vs.child=t,this.dispatchEvent(Vs),Vs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(jp),Bl.child=t,this.dispatchEvent(Bl),Bl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),li.multiply(t.parent.matrixWorld)),t.applyMatrix4(li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ku),Vs.child=t,this.dispatchEvent(Vs),Vs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,t,Jp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,Kp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(t.shapes,u)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(s(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};_n.DEFAULT_UP=new L(0,1,0);_n.DEFAULT_MATRIX_AUTO_UPDATE=!0;_n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zn=new L,hi=new L,Ol=new L,ui=new L,Hs=new L,Gs=new L,Vu=new L,kl=new L,Vl=new L,Hl=new L,Gl=new ge,Wl=new ge,ql=new ge,ze=class r{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),zn.subVectors(t,e),i.cross(zn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){zn.subVectors(i,e),hi.subVectors(n,e),Ol.subVectors(t,e);let o=zn.dot(zn),a=zn.dot(hi),c=zn.dot(Ol),l=hi.dot(hi),h=hi.dot(Ol),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return s.set(1-d-g,g,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(t,e,n,i,s,o,a,c){return this.getBarycoord(t,e,n,i,ui)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,ui.x),c.addScaledVector(o,ui.y),c.addScaledVector(a,ui.z),c)}static getInterpolatedAttribute(t,e,n,i,s,o){return Gl.setScalar(0),Wl.setScalar(0),ql.setScalar(0),Gl.fromBufferAttribute(t,e),Wl.fromBufferAttribute(t,n),ql.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Gl,s.x),o.addScaledVector(Wl,s.y),o.addScaledVector(ql,s.z),o}static isFrontFacing(t,e,n,i){return zn.subVectors(n,e),hi.subVectors(t,e),zn.cross(hi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return zn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),zn.cross(hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,o,a;Hs.subVectors(i,n),Gs.subVectors(s,n),kl.subVectors(t,n);let c=Hs.dot(kl),l=Gs.dot(kl);if(c<=0&&l<=0)return e.copy(n);Vl.subVectors(t,i);let h=Hs.dot(Vl),u=Gs.dot(Vl);if(h>=0&&u<=h)return e.copy(i);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Hs,o);Hl.subVectors(t,s);let d=Hs.dot(Hl),g=Gs.dot(Hl);if(g>=0&&d<=g)return e.copy(s);let y=d*l-c*g;if(y<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Gs,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Vu.subVectors(s,i),a=(u-h)/(u-h+(d-g)),e.copy(i).addScaledVector(Vu,a);let p=1/(m+y+f);return o=y*p,a=f*p,e.copy(n).addScaledVector(Hs,o).addScaledVector(Gs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Gf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},Xo={h:0,s:0,l:0};function Xl(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var Jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=gn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,jt.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=jt.workingColorSpace){if(t=Hp(t,1),e=Vt(e,0,1),n=Vt(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Xl(o,s,t+1/3),this.g=Xl(o,s,t),this.b=Xl(o,s,t-1/3)}return jt.colorSpaceToWorking(this,i),this}setStyle(t,e=gn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=gn){let n=Gf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fi(t.r),this.g=fi(t.g),this.b=fi(t.b),this}copyLinearToSRGB(t){return this.r=Js(t.r),this.g=Js(t.g),this.b=Js(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=gn){return jt.workingToColorSpace(Ze.copy(this),t),Math.round(Vt(Ze.r*255,0,255))*65536+Math.round(Vt(Ze.g*255,0,255))*256+Math.round(Vt(Ze.b*255,0,255))}getHexString(t=gn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.workingToColorSpace(Ze.copy(this),e);let n=Ze.r,i=Ze.g,s=Ze.b,o=Math.max(n,i,s),a=Math.min(n,i,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-s)/u+(i<s?6:0);break;case i:c=(s-n)/u+2;break;case s:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=jt.workingColorSpace){return jt.workingToColorSpace(Ze.copy(this),e),t.r=Ze.r,t.g=Ze.g,t.b=Ze.b,t}getStyle(t=gn){jt.workingToColorSpace(Ze.copy(this),t);let e=Ze.r,n=Ze.g,i=Ze.b;return t!==gn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ni),this.setHSL(Ni.h+t,Ni.s+e,Ni.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ni),t.getHSL(Xo);let n=Rl(Ni.h,Xo.h,e),i=Rl(Ni.s,Xo.s,e),s=Rl(Ni.l,Xo.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ze=new Jt;Jt.NAMES=Gf;var Qp=0,Bi=class extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=po(),this.name="",this.type="Material",this.blending=ls,this.side=Rn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ca,this.blendDst=la,this.blendEquation=zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=th,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=as,this.stencilZFail=as,this.stencilZPass=as,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ls&&(n.blending=this.blending),this.side!==Rn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ca&&(n.blendSrc=this.blendSrc),this.blendDst!==la&&(n.blendDst=this.blendDst),this.blendEquation!==zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==hs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==th&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==as&&(n.stencilFail=this.stencilFail),this.stencilZFail!==as&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==as&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(e){let s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},$r=class extends Bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=ch,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Pe=new L,Yo=new At,tm=0,Ot=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=eh,this.updateRanges=[],this.gpuType=nn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Yo.fromBufferAttribute(this,e),Yo.applyMatrix3(t),this.setXY(e,Yo.x,Yo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=zr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=on(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=zr(e,this.array)),e}setX(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=zr(e,this.array)),e}setY(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=zr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=zr(e,this.array)),e}setW(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=on(e,this.array),n=on(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=on(e,this.array),n=on(n,this.array),i=on(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=on(e,this.array),n=on(n,this.array),i=on(i,this.array),s=on(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==eh&&(t.usage=this.usage),t}};var Jr=class extends Ot{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Kr=class extends Ot{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var xn=class extends Ot{constructor(t,e,n){super(new Float32Array(t),e,n)}},em=0,An=new Nt,Yl=new _n,Ws=new L,mn=new ae,Vr=new ae,Ue=new L,Ie=class r extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=po(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(yh(t)?Kr:Jr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ut().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return An.makeRotationFromQuaternion(t),this.applyMatrix4(An),this}rotateX(t){return An.makeRotationX(t),this.applyMatrix4(An),this}rotateY(t){return An.makeRotationY(t),this.applyMatrix4(An),this}rotateZ(t){return An.makeRotationZ(t),this.applyMatrix4(An),this}translate(t,e,n){return An.makeTranslation(t,e,n),this.applyMatrix4(An),this}scale(t,e,n){return An.makeScale(t,e,n),this.applyMatrix4(An),this}lookAt(t){return Yl.lookAt(t),Yl.updateMatrix(),this.applyMatrix4(Yl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new xn(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ae);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];mn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ue.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(Ue),Ue.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Ue)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new On);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];Vr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ue.addVectors(mn.min,Vr.min),mn.expandByPoint(Ue),Ue.addVectors(mn.max,Vr.max),mn.expandByPoint(Ue)):(mn.expandByPoint(Vr.min),mn.expandByPoint(Vr.max))}mn.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)Ue.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Ue));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ue.fromBufferAttribute(a,l),c&&(Ws.fromBufferAttribute(t,l),Ue.add(Ws)),i=Math.max(i,n.distanceToSquared(Ue))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ot(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new L,c[R]=new L;let l=new L,h=new L,u=new L,f=new At,d=new At,g=new At,y=new L,m=new L;function p(R,S,b){l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,b),f.fromBufferAttribute(s,R),d.fromBufferAttribute(s,S),g.fromBufferAttribute(s,b),h.sub(l),u.sub(l),d.sub(f),g.sub(f);let C=1/(d.x*g.y-g.x*d.y);isFinite(C)&&(y.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(C),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(C),a[R].add(y),a[S].add(y),a[b].add(y),c[R].add(m),c[S].add(m),c[b].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let R=0,S=_.length;R<S;++R){let b=_[R],C=b.start,P=b.count;for(let N=C,U=C+P;N<U;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let v=new L,x=new L,M=new L,w=new L;function T(R){M.fromBufferAttribute(i,R),w.copy(M);let S=a[R];v.copy(S),v.sub(M.multiplyScalar(M.dot(S))).normalize(),x.crossVectors(w,S);let C=x.dot(c[R])<0?-1:1;o.setXYZW(R,v.x,v.y,v.z,C)}for(let R=0,S=_.length;R<S;++R){let b=_[R],C=b.start,P=b.count;for(let N=C,U=C+P;N<U;N+=3)T(t.getX(N+0)),T(t.getX(N+1)),T(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ot(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new L,s=new L,o=new L,a=new L,c=new L,l=new L,h=new L,u=new L;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),y=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,y),o.fromBufferAttribute(e,m),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ue.fromBufferAttribute(t,e),Ue.normalize(),t.setXYZ(e,Ue.x,Ue.y,Ue.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let y=0,m=c.length;y<m;y++){a.isInterleavedBufferAttribute?d=c[y]*a.data.stride+a.offset:d=c[y]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new Ot(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=t(c,n);e.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(i[c]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(e))}let s=t.morphAttributes;for(let l in s){let h=[],u=s[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hu=new Nt,rs=new mi,Zo=new On,Gu=new L,$o=new L,Jo=new L,Ko=new L,Zl=new L,jo=new L,Wu=new L,Qo=new L,fe=class extends _n{constructor(t=new Ie,e=new $r){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(s&&a){jo.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=a[c],u=s[c];h!==0&&(Zl.fromBufferAttribute(u,t),o?jo.addScaledVector(Zl,h):jo.addScaledVector(Zl.sub(e),h))}e.add(jo)}return e}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zo.copy(n.boundingSphere),Zo.applyMatrix4(s),rs.copy(t.ray).recast(t.near),!(Zo.containsPoint(rs.origin)===!1&&(rs.intersectSphere(Zo,Gu)===null||rs.origin.distanceToSquared(Gu)>(t.far-t.near)**2))&&(Hu.copy(s).invert(),rs.copy(t.ray).applyMatrix4(Hu),!(n.boundingBox!==null&&rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,rs)))}_computeIntersections(t,e,n){let i,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let m=f[g],p=o[m.materialIndex],_=Math.max(m.start,d.start),v=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let x=_,M=v;x<M;x+=3){let w=a.getX(x),T=a.getX(x+1),R=a.getX(x+2);i=ta(this,p,t,n,l,h,u,w,T,R),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){let _=a.getX(m),v=a.getX(m+1),x=a.getX(m+2);i=ta(this,o,t,n,l,h,u,_,v,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let m=f[g],p=o[m.materialIndex],_=Math.max(m.start,d.start),v=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let x=_,M=v;x<M;x+=3){let w=x,T=x+1,R=x+2;i=ta(this,p,t,n,l,h,u,w,T,R),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,d.start),y=Math.min(c.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){let _=m,v=m+1,x=m+2;i=ta(this,o,t,n,l,h,u,_,v,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function nm(r,t,e,n,i,s,o,a){let c;if(t.side===Ge?c=n.intersectTriangle(o,s,i,!0,a):c=n.intersectTriangle(i,s,o,t.side===Rn,a),c===null)return null;Qo.copy(a),Qo.applyMatrix4(r.matrixWorld);let l=e.ray.origin.distanceTo(Qo);return l<e.near||l>e.far?null:{distance:l,point:Qo.clone(),object:r}}function ta(r,t,e,n,i,s,o,a,c,l){r.getVertexPosition(a,$o),r.getVertexPosition(c,Jo),r.getVertexPosition(l,Ko);let h=nm(r,t,e,n,$o,Jo,Ko,Wu);if(h){let u=new L;ze.getBarycoord(Wu,$o,Jo,Ko,u),i&&(h.uv=ze.getInterpolatedAttribute(i,a,c,l,u,new At)),s&&(h.uv1=ze.getInterpolatedAttribute(s,a,c,l,u,new At)),o&&(h.normal=ze.getInterpolatedAttribute(o,a,c,l,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new L,materialIndex:0};ze.getNormal($o,Jo,Ko,f.normal),h.face=f,h.barycoord=u}return h}var er=class r extends Ie{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new xn(l,3)),this.setAttribute("normal",new xn(h,3)),this.setAttribute("uv",new xn(u,2));function g(y,m,p,_,v,x,M,w,T,R,S){let b=x/T,C=M/R,P=x/2,N=M/2,U=w/2,O=T+1,k=R+1,Z=0,H=0,et=new L;for(let lt=0;lt<k;lt++){let ft=lt*C-N;for(let zt=0;zt<O;zt++){let Qt=zt*b-P;et[y]=Qt*_,et[m]=ft*v,et[p]=U,l.push(et.x,et.y,et.z),et[y]=0,et[m]=0,et[p]=w>0?1:-1,h.push(et.x,et.y,et.z),u.push(zt/T),u.push(1-lt/R),Z+=1}}for(let lt=0;lt<R;lt++)for(let ft=0;ft<T;ft++){let zt=f+ft+O*lt,Qt=f+ft+O*(lt+1),he=f+(ft+1)+O*(lt+1),Xt=f+(ft+1)+O*lt;c.push(zt,Qt,Xt),c.push(Qt,he,Xt),H+=6}a.addGroup(d,H,S),d+=H,f+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function xs(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function je(r){let t={};for(let e=0;e<r.length;e++){let n=xs(r[e]);for(let i in n)t[i]=n[i]}return t}function im(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function _h(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}var Wf={clone:xs,merge:je},sm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Be=class extends Bi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sm,this.fragmentShader=rm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xs(t.uniforms),this.uniformsGroups=im(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},fs=class extends _n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Nt,this.projectionMatrix=new Nt,this.projectionMatrixInverse=new Nt,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ui=new L,qu=new At,Xu=new At,Fe=class extends fs{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=fa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Al*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fa*2*Math.atan(Math.tan(Al*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z)}getViewSize(t,e){return this.getViewBounds(t,qu,Xu),e.subVectors(Xu,qu)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Al*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},qs=-90,Xs=1,ga=class extends _n{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Fe(qs,Xs,t,e);i.layers=this.layers,this.add(i);let s=new Fe(qs,Xs,t,e);s.layers=this.layers,this.add(s);let o=new Fe(qs,Xs,t,e);o.layers=this.layers,this.add(o);let a=new Fe(qs,Xs,t,e);a.layers=this.layers,this.add(a);let c=new Fe(qs,Xs,t,e);c.layers=this.layers,this.add(c);let l=new Fe(qs,Xs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,c]=e;for(let l of e)this.remove(l);if(t===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Xr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},jr=class extends Je{constructor(t=[],e=ms,n,i,s,o,a,c,l,h){super(t,e,n,i,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},xa=class extends yn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new jr(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new er(5,5,5),s=new Be({name:"CubemapFromEquirect",uniforms:xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ge,blending:gi});s.uniforms.tEquirect.value=e;let o=new fe(i,s),a=e.minFilter;return e.minFilter===$n&&(e.minFilter=$e),new ga(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}},cs=class extends _n{constructor(){super(),this.isGroup=!0,this.type="Group"}},om={type:"move"},nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new cs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new cs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new cs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),p=this._getHandJoint(l,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(om)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new cs;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var ir=class extends _n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Oi=class extends Je{constructor(t=null,e=1,n=1,i,s,o,a,c,l=ke,h=ke,u,f){super(null,o,a,c,l,h,i,s,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qr=class extends Ot{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ys=new Nt,Yu=new Nt,ea=[],Zu=new ae,am=new Nt,Hr=new fe,Gr=new On,to=class extends fe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Qr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,am)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ae),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ys),Zu.copy(t.boundingBox).applyMatrix4(Ys),this.boundingBox.union(Zu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new On),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ys),Gr.copy(t.boundingSphere).applyMatrix4(Ys),this.boundingSphere.union(Gr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Hr.geometry=this.geometry,Hr.material=this.material,Hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gr.copy(this.boundingSphere),Gr.applyMatrix4(n),t.ray.intersectsSphere(Gr)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Ys),Yu.multiplyMatrices(n,Ys),Hr.matrixWorld=Yu,Hr.raycast(t,ea);for(let o=0,a=ea.length;o<a;o++){let c=ea[o];c.instanceId=s,c.object=this,e.push(c)}ea.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Qr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Oi(new Float32Array(i*this.count),i,this.count,qa,nn));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},$l=new L,cm=new L,lm=new Ut,an=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=$l.subVectors(n,e).cross(cm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta($l),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||lm.getNormalMatrix(t),i=this.coplanarPoint($l).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},os=new On,hm=new At(.5,.5),na=new L,eo=class{constructor(t=new an,e=new an,n=new an,i=new an,s=new an,o=new an){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Bn,n=!1){let i=this.planes,s=t.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],u=s[5],f=s[6],d=s[7],g=s[8],y=s[9],m=s[10],p=s[11],_=s[12],v=s[13],x=s[14],M=s[15];if(i[0].setComponents(l-o,d-h,p-g,M-_).normalize(),i[1].setComponents(l+o,d+h,p+g,M+_).normalize(),i[2].setComponents(l+a,d+u,p+y,M+v).normalize(),i[3].setComponents(l-a,d-u,p-y,M-v).normalize(),n)i[4].setComponents(c,f,m,x).normalize(),i[5].setComponents(l-c,d-f,p-m,M-x).normalize();else if(i[4].setComponents(l-c,d-f,p-m,M-x).normalize(),e===Bn)i[5].setComponents(l+c,d+f,p+m,M+x).normalize();else if(e===Xr)i[5].setComponents(c,f,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),os.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(t){os.center.set(0,0,0);let e=hm.distanceTo(t.center);return os.radius=.7071067811865476+e,os.applyMatrix4(t.matrixWorld),this.intersectsSphere(os)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(na.x=i.normal.x>0?t.max.x:t.min.x,na.y=i.normal.y>0?t.max.y:t.min.y,na.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(na)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ya=class extends Bi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},$u=new Nt,nh=new mi,ia=new On,sa=new L,no=class extends _n{constructor(t=new Ie,e=new ya){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ia.copy(n.boundingSphere),ia.applyMatrix4(i),ia.radius+=s,t.ray.intersectsSphere(ia)===!1)return;$u.copy(i).invert(),nh.copy(t.ray).applyMatrix4($u);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,y=d;g<y;g++){let m=l.getX(g);sa.fromBufferAttribute(u,m),Ju(sa,m,c,i,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,y=d;g<y;g++)sa.fromBufferAttribute(u,g),Ju(sa,g,c,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Ju(r,t,e,n,i,s,o){let a=nh.distanceSqToPoint(r);if(a<e){let c=new L;nh.closestPointToPoint(r,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ds=class extends Je{constructor(t,e,n=Kn,i,s,o,a=ke,c=ke,l,h=js,u=1){if(h!==js&&h!==or)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,i,s,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new tr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},io=class extends Je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var so=class r extends Ie{constructor(t=[new At(0,-.5),new At(.5,0),new At(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Vt(i,0,Math.PI*2);let s=[],o=[],a=[],c=[],l=[],h=1/e,u=new L,f=new At,d=new L,g=new L,y=new L,m=0,p=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,d.x=p*1,d.y=-m,d.z=p*0,y.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(y.x,y.y,y.z);break;default:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),c.push(d.x,d.y,d.z),y.copy(g)}for(let _=0;_<=e;_++){let v=n+_*h*i,x=Math.sin(v),M=Math.cos(v);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*x,u.y=t[w].y,u.z=t[w].x*M,o.push(u.x,u.y,u.z),f.x=_/e,f.y=w/(t.length-1),a.push(f.x,f.y);let T=c[3*w+0]*x,R=c[3*w+1],S=c[3*w+0]*M;l.push(T,R,S)}}for(let _=0;_<e;_++)for(let v=0;v<t.length-1;v++){let x=v+_*t.length,M=x,w=x+t.length,T=x+t.length+1,R=x+1;s.push(M,w,R),s.push(T,R,w)}this.setIndex(s),this.setAttribute("position",new xn(o,3)),this.setAttribute("uv",new xn(a,2)),this.setAttribute("normal",new xn(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.points,t.segments,t.phiStart,t.phiLength)}};var Yn=class r extends Ie{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=t/a,f=e/c,d=[],g=[],y=[],m=[];for(let p=0;p<h;p++){let _=p*f-o;for(let v=0;v<l;v++){let x=v*u-s;g.push(x,-_,0),y.push(0,0,1),m.push(v/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<a;_++){let v=_+l*p,x=_+l*(p+1),M=_+1+l*(p+1),w=_+1+l*p;d.push(v,x,w),d.push(x,M,w)}this.setIndex(d),this.setAttribute("position",new xn(g,3)),this.setAttribute("normal",new xn(y,3)),this.setAttribute("uv",new xn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}};var _a=class extends Bi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},va=class extends Bi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ra(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function um(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var ps=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ma=class extends ps{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kl,endingEnd:Kl}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,o=t+1,a=i[s],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case jl:s=t,a=2*e-n;break;case Ql:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case jl:o=t,c=2*n-e;break;case Ql:o=1,c=n+i[1]-i[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(i-e),y=g*g,m=y*g,p=-f*m+2*f*y-f*g,_=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*g+1,v=(-1-d)*m+(1.5+d)*y+.5*g,x=d*m-d*y;for(let M=0;M!==a;++M)s[M]=p*o[h+M]+_*o[l+M]+v*o[c+M]+x*o[u+M];return s}},ba=class extends ps{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==a;++f)s[f]=o[l+f]*u+o[c+f]*h;return s}},Sa=class extends ps{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},vn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ra(e,this.TimeBufferType),this.values=ra(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ra(t.times,Array),values:ra(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Sa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ba(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ma(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Wr:e=this.InterpolantFactoryMethodDiscrete;break;case ua:e=this.InterpolantFactoryMethodLinear;break;case aa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wr;case this.InterpolantFactoryMethodLinear:return ua;case this.InterpolantFactoryMethodSmooth:return aa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(i!==void 0&&um(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===aa,s=t.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(i)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let y=e[u+g];if(y!==e[f+g]||y!==e[d+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};vn.prototype.ValueTypeName="";vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=ua;var ki=class extends vn{constructor(t,e,n){super(t,e,n)}};ki.prototype.ValueTypeName="bool";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=Wr;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var wa=class extends vn{constructor(t,e,n,i){super(t,e,n,i)}};wa.prototype.ValueTypeName="color";var Ta=class extends vn{constructor(t,e,n,i){super(t,e,n,i)}};Ta.prototype.ValueTypeName="number";var Ea=class extends ps{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e),l=t*a;for(let h=l+a;l!==h;l+=4)Ve.slerpFlat(s,0,o,l-a,o,l,c);return s}},ro=class extends vn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Ea(this.times,this.values,this.getValueSize(),t)}};ro.prototype.ValueTypeName="quaternion";ro.prototype.InterpolantFactoryMethodSmooth=void 0;var Vi=class extends vn{constructor(t,e,n){super(t,e,n)}};Vi.prototype.ValueTypeName="string";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Wr;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Aa=class extends vn{constructor(t,e,n,i){super(t,e,n,i)}};Aa.prototype.ValueTypeName="vector";var Ra=class{constructor(t,e,n){let i=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},qf=new Ra,Ca=class{constructor(t){this.manager=t!==void 0?t:qf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ca.DEFAULT_MATERIAL_NAME="__DEFAULT";var Pa=class extends fs{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Ia=class extends Fe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var vh="\\[\\]\\.:\\/",fm=new RegExp("["+vh+"]","g"),Mh="[^"+vh+"]",dm="[^"+vh.replace("\\.","")+"]",pm=/((?:WC+[\/:])*)/.source.replace("WC",Mh),mm=/(WCOD+)?/.source.replace("WCOD",dm),gm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mh),xm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mh),ym=new RegExp("^"+pm+mm+gm+xm+"$"),_m=["material","materials","bones","map"],ih=class{constructor(t,e,n){let i=n||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ye=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(fm,"")}static parseTrackName(t){let e=ym.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);_m.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[i];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=ih;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var g_=new Float32Array(1);var Ku=new L,oa=new L,Zs=new L,$s=new L,Jl=new L,vm=new L,Mm=new L,He=class{constructor(t=new L,e=new L){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Ku.subVectors(t,this.start),oa.subVectors(this.end,this.start);let n=oa.dot(oa),s=oa.dot(Ku)/n;return e&&(s=Vt(s,0,1)),s}closestPointToPoint(t,e,n){let i=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(t,e=vm,n=Mm){let i=10000000000000001e-32,s,o,a=this.start,c=t.start,l=this.end,h=t.end;Zs.subVectors(l,a),$s.subVectors(h,c),Jl.subVectors(a,c);let u=Zs.dot(Zs),f=$s.dot($s),d=$s.dot(Jl);if(u<=i&&f<=i)return e.copy(a),n.copy(c),e.sub(n),e.dot(e);if(u<=i)s=0,o=d/f,o=Vt(o,0,1);else{let g=Zs.dot(Jl);if(f<=i)o=0,s=Vt(-g/u,0,1);else{let y=Zs.dot($s),m=u*f-y*y;m!==0?s=Vt((y*d-g*f)/m,0,1):s=0,o=(y*s+d)/f,o<0?(o=0,s=Vt(-g/u,0,1)):o>1&&(o=1,s=Vt((y-g)/u,0,1))}}return e.copy(a).add(Zs.multiplyScalar(s)),n.copy(c).add($s.multiplyScalar(o)),e.sub(n),e.dot(e)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function bh(r,t,e,n){let i=bm(n);switch(e){case ph:return r*t;case qa:return r*t/i.components*i.byteLength;case Xa:return r*t/i.components*i.byteLength;case gh:return r*t*2/i.components*i.byteLength;case Ya:return r*t*2/i.components*i.byteLength;case mh:return r*t*3/i.components*i.byteLength;case Ke:return r*t*4/i.components*i.byteLength;case Za:return r*t*4/i.components*i.byteLength;case lo:case ho:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case uo:case fo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Ja:case ja:return Math.max(r,16)*Math.max(t,8)/4;case $a:case Ka:return Math.max(r,8)*Math.max(t,8)/2;case Qa:case tc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case ec:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case nc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ic:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case sc:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case rc:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case oc:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case ac:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case cc:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case lc:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case hc:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case uc:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case fc:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case dc:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case pc:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case mc:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case gc:case xc:case yc:return Math.ceil(r/4)*Math.ceil(t/4)*16;case _c:case vc:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Mc:case bc:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bm(r){switch(r){case Jn:case hh:return{byteLength:1,components:1};case sr:case uh:case Hi:return{byteLength:2,components:1};case Ga:case Wa:return{byteLength:2,components:4};case Kn:case Ha:case nn:return{byteLength:4,components:1};case fh:case dh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function md(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Sm(r){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=r.createBuffer();r.bindBuffer(c,f),r.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=r.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=r.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=r.SHORT;else if(l instanceof Uint32Array)d=r.UNSIGNED_INT;else if(l instanceof Int32Array)d=r.INT;else if(l instanceof Int8Array)d=r.BYTE;else if(l instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(r.bindBuffer(l,a),u.length===0)r.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],y=u[d];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++f,u[f]=y)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let y=u[d];r.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(r.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:s,update:o}}var wm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tm=`#ifdef USE_ALPHAHASH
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
#endif`,Em=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Am=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pm=`#ifdef USE_AOMAP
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
#endif`,Im=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lm=`#ifdef USE_BATCHING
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
#endif`,Dm=`#ifdef USE_BATCHING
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
} // validated`,zm=`#ifdef USE_IRIDESCENCE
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
#endif`,Bm=`#ifdef USE_BUMPMAP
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
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Wm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,qm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Xm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ym=`#define PI 3.141592653589793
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
} // validated`,Zm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$m=`vec3 transformedNormal = objectNormal;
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
#endif`,Jm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Km=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,t0="gl_FragColor = linearToOutputTexel( gl_FragColor );",e0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,n0=`#ifdef USE_ENVMAP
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
#endif`,i0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,s0=`#ifdef USE_ENVMAP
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
#endif`,r0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,o0=`#ifdef USE_ENVMAP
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
#endif`,a0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,c0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,l0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,h0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,u0=`#ifdef USE_GRADIENTMAP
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
}`,f0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,d0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,p0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,m0=`uniform bool receiveShadow;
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
#endif`,g0=`#ifdef USE_ENVMAP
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
#endif`,x0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,v0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,M0=`PhysicalMaterial material;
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
#endif`,b0=`struct PhysicalMaterial {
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
}`,S0=`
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
#endif`,w0=`#if defined( RE_IndirectDiffuse )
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
#endif`,T0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,E0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,A0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,P0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,I0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,L0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,D0=`#if defined( USE_POINTS_UV )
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
#endif`,N0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,U0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,F0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,z0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,B0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O0=`#ifdef USE_MORPHTARGETS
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
#endif`,k0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,H0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,G0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,X0=`#ifdef USE_NORMALMAP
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
#endif`,Y0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Z0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,J0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,K0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,j0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Q0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,eg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ng=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ig=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,og=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ag=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cg=`float getShadowMask() {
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
}`,lg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hg=`#ifdef USE_SKINNING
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
#endif`,ug=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fg=`#ifdef USE_SKINNING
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
#endif`,dg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xg=`#ifdef USE_TRANSMISSION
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
#endif`,yg=`#ifdef USE_TRANSMISSION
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
#endif`,_g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wg=`uniform sampler2D t2D;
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
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Eg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cg=`#include <common>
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
}`,Pg=`#if DEPTH_PACKING == 3200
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
}`,Ig=`#define DISTANCE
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
}`,Lg=`#define DISTANCE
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
}`,Dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ng=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ug=`uniform float scale;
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
}`,Fg=`uniform vec3 diffuse;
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
}`,zg=`#include <common>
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
}`,Bg=`uniform vec3 diffuse;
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
}`,Og=`#define LAMBERT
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
}`,kg=`#define LAMBERT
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
}`,Vg=`#define MATCAP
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
}`,Hg=`#define MATCAP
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
}`,Gg=`#define NORMAL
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
}`,Wg=`#define NORMAL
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
}`,qg=`#define PHONG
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
}`,Xg=`#define PHONG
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
}`,Yg=`#define STANDARD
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
}`,Zg=`#define STANDARD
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
}`,$g=`#define TOON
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
}`,Jg=`#define TOON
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
}`,Kg=`uniform float size;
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
}`,jg=`uniform vec3 diffuse;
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
}`,Qg=`#include <common>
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
}`,tx=`uniform vec3 color;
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
}`,ex=`uniform float rotation;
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
}`,Wt={alphahash_fragment:wm,alphahash_pars_fragment:Tm,alphamap_fragment:Em,alphamap_pars_fragment:Am,alphatest_fragment:Rm,alphatest_pars_fragment:Cm,aomap_fragment:Pm,aomap_pars_fragment:Im,batching_pars_vertex:Lm,batching_vertex:Dm,begin_vertex:Nm,beginnormal_vertex:Um,bsdfs:Fm,iridescence_fragment:zm,bumpmap_pars_fragment:Bm,clipping_planes_fragment:Om,clipping_planes_pars_fragment:km,clipping_planes_pars_vertex:Vm,clipping_planes_vertex:Hm,color_fragment:Gm,color_pars_fragment:Wm,color_pars_vertex:qm,color_vertex:Xm,common:Ym,cube_uv_reflection_fragment:Zm,defaultnormal_vertex:$m,displacementmap_pars_vertex:Jm,displacementmap_vertex:Km,emissivemap_fragment:jm,emissivemap_pars_fragment:Qm,colorspace_fragment:t0,colorspace_pars_fragment:e0,envmap_fragment:n0,envmap_common_pars_fragment:i0,envmap_pars_fragment:s0,envmap_pars_vertex:r0,envmap_physical_pars_fragment:g0,envmap_vertex:o0,fog_vertex:a0,fog_pars_vertex:c0,fog_fragment:l0,fog_pars_fragment:h0,gradientmap_pars_fragment:u0,lightmap_pars_fragment:f0,lights_lambert_fragment:d0,lights_lambert_pars_fragment:p0,lights_pars_begin:m0,lights_toon_fragment:x0,lights_toon_pars_fragment:y0,lights_phong_fragment:_0,lights_phong_pars_fragment:v0,lights_physical_fragment:M0,lights_physical_pars_fragment:b0,lights_fragment_begin:S0,lights_fragment_maps:w0,lights_fragment_end:T0,logdepthbuf_fragment:E0,logdepthbuf_pars_fragment:A0,logdepthbuf_pars_vertex:R0,logdepthbuf_vertex:C0,map_fragment:P0,map_pars_fragment:I0,map_particle_fragment:L0,map_particle_pars_fragment:D0,metalnessmap_fragment:N0,metalnessmap_pars_fragment:U0,morphinstance_vertex:F0,morphcolor_vertex:z0,morphnormal_vertex:B0,morphtarget_pars_vertex:O0,morphtarget_vertex:k0,normal_fragment_begin:V0,normal_fragment_maps:H0,normal_pars_fragment:G0,normal_pars_vertex:W0,normal_vertex:q0,normalmap_pars_fragment:X0,clearcoat_normal_fragment_begin:Y0,clearcoat_normal_fragment_maps:Z0,clearcoat_pars_fragment:$0,iridescence_pars_fragment:J0,opaque_fragment:K0,packing:j0,premultiplied_alpha_fragment:Q0,project_vertex:tg,dithering_fragment:eg,dithering_pars_fragment:ng,roughnessmap_fragment:ig,roughnessmap_pars_fragment:sg,shadowmap_pars_fragment:rg,shadowmap_pars_vertex:og,shadowmap_vertex:ag,shadowmask_pars_fragment:cg,skinbase_vertex:lg,skinning_pars_vertex:hg,skinning_vertex:ug,skinnormal_vertex:fg,specularmap_fragment:dg,specularmap_pars_fragment:pg,tonemapping_fragment:mg,tonemapping_pars_fragment:gg,transmission_fragment:xg,transmission_pars_fragment:yg,uv_pars_fragment:_g,uv_pars_vertex:vg,uv_vertex:Mg,worldpos_vertex:bg,background_vert:Sg,background_frag:wg,backgroundCube_vert:Tg,backgroundCube_frag:Eg,cube_vert:Ag,cube_frag:Rg,depth_vert:Cg,depth_frag:Pg,distanceRGBA_vert:Ig,distanceRGBA_frag:Lg,equirect_vert:Dg,equirect_frag:Ng,linedashed_vert:Ug,linedashed_frag:Fg,meshbasic_vert:zg,meshbasic_frag:Bg,meshlambert_vert:Og,meshlambert_frag:kg,meshmatcap_vert:Vg,meshmatcap_frag:Hg,meshnormal_vert:Gg,meshnormal_frag:Wg,meshphong_vert:qg,meshphong_frag:Xg,meshphysical_vert:Yg,meshphysical_frag:Zg,meshtoon_vert:$g,meshtoon_frag:Jg,points_vert:Kg,points_frag:jg,shadow_vert:Qg,shadow_frag:tx,sprite_vert:ex,sprite_frag:nx},at={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ut}},envmap:{envMap:{value:null},envMapRotation:{value:new Ut},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ut},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0},uvTransform:{value:new Ut}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}}},Qn={basic:{uniforms:je([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:je([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Jt(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:je([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:je([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:je([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new Jt(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:je([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:je([at.points,at.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:je([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:je([at.common,at.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:je([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:je([at.sprite,at.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ut}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:je([at.common,at.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:je([at.lights,at.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};Qn.physical={uniforms:je([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ut},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ut},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ut},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ut},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ut},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ut},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ut}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};var Sc={r:0,b:0,g:0},ys=new cn,ix=new Nt;function sx(r,t,e,n,i,s,o){let a=new Jt(0),c=s===!0?0:1,l,h,u=null,f=0,d=null;function g(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?e:t).get(x)),x}function y(v){let x=!1,M=g(v);M===null?p(a,c):M&&M.isColor&&(p(M,1),x=!0);let w=r.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(v,x){let M=g(x);M&&(M.isCubeTexture||M.mapping===ao)?(h===void 0&&(h=new fe(new er(1,1,1),new Be({name:"BackgroundCubeMaterial",uniforms:xs(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:Ge,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ys.copy(x.backgroundRotation),ys.x*=-1,ys.y*=-1,ys.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ys.y*=-1,ys.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ix.makeRotationFromEuler(ys)),h.material.toneMapped=jt.getTransfer(M.colorSpace)!==oe,(u!==M||f!==M.version||d!==r.toneMapping)&&(h.material.needsUpdate=!0,u=M,f=M.version,d=r.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new fe(new Yn(2,2),new Be({name:"BackgroundMaterial",uniforms:xs(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=jt.getTransfer(M.colorSpace)!==oe,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||d!==r.toneMapping)&&(l.material.needsUpdate=!0,u=M,f=M.version,d=r.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,x){v.getRGB(Sc,_h(r)),n.buffers.color.setClear(Sc.r,Sc.g,Sc.b,x,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,x=1){a.set(v),c=x,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:y,addToRenderList:m,dispose:_}}function rx(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=f(null),s=i,o=!1;function a(b,C,P,N,U){let O=!1,k=u(N,P,C);s!==k&&(s=k,l(s.object)),O=d(b,N,P,U),O&&g(b,N,P,U),U!==null&&t.update(U,r.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,x(b,C,P,N),U!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function c(){return r.createVertexArray()}function l(b){return r.bindVertexArray(b)}function h(b){return r.deleteVertexArray(b)}function u(b,C,P){let N=P.wireframe===!0,U=n[b.id];U===void 0&&(U={},n[b.id]=U);let O=U[C.id];O===void 0&&(O={},U[C.id]=O);let k=O[N];return k===void 0&&(k=f(c()),O[N]=k),k}function f(b){let C=[],P=[],N=[];for(let U=0;U<e;U++)C[U]=0,P[U]=0,N[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:P,attributeDivisors:N,object:b,attributes:{},index:null}}function d(b,C,P,N){let U=s.attributes,O=C.attributes,k=0,Z=P.getAttributes();for(let H in Z)if(Z[H].location>=0){let lt=U[H],ft=O[H];if(ft===void 0&&(H==="instanceMatrix"&&b.instanceMatrix&&(ft=b.instanceMatrix),H==="instanceColor"&&b.instanceColor&&(ft=b.instanceColor)),lt===void 0||lt.attribute!==ft||ft&&lt.data!==ft.data)return!0;k++}return s.attributesNum!==k||s.index!==N}function g(b,C,P,N){let U={},O=C.attributes,k=0,Z=P.getAttributes();for(let H in Z)if(Z[H].location>=0){let lt=O[H];lt===void 0&&(H==="instanceMatrix"&&b.instanceMatrix&&(lt=b.instanceMatrix),H==="instanceColor"&&b.instanceColor&&(lt=b.instanceColor));let ft={};ft.attribute=lt,lt&&lt.data&&(ft.data=lt.data),U[H]=ft,k++}s.attributes=U,s.attributesNum=k,s.index=N}function y(){let b=s.newAttributes;for(let C=0,P=b.length;C<P;C++)b[C]=0}function m(b){p(b,0)}function p(b,C){let P=s.newAttributes,N=s.enabledAttributes,U=s.attributeDivisors;P[b]=1,N[b]===0&&(r.enableVertexAttribArray(b),N[b]=1),U[b]!==C&&(r.vertexAttribDivisor(b,C),U[b]=C)}function _(){let b=s.newAttributes,C=s.enabledAttributes;for(let P=0,N=C.length;P<N;P++)C[P]!==b[P]&&(r.disableVertexAttribArray(P),C[P]=0)}function v(b,C,P,N,U,O,k){k===!0?r.vertexAttribIPointer(b,C,P,U,O):r.vertexAttribPointer(b,C,P,N,U,O)}function x(b,C,P,N){y();let U=N.attributes,O=P.getAttributes(),k=C.defaultAttributeValues;for(let Z in O){let H=O[Z];if(H.location>=0){let et=U[Z];if(et===void 0&&(Z==="instanceMatrix"&&b.instanceMatrix&&(et=b.instanceMatrix),Z==="instanceColor"&&b.instanceColor&&(et=b.instanceColor)),et!==void 0){let lt=et.normalized,ft=et.itemSize,zt=t.get(et);if(zt===void 0)continue;let Qt=zt.buffer,he=zt.type,Xt=zt.bytesPerElement,Y=he===r.INT||he===r.UNSIGNED_INT||et.gpuType===Ha;if(et.isInterleavedBufferAttribute){let J=et.data,pt=J.stride,Pt=et.offset;if(J.isInstancedInterleavedBuffer){for(let Mt=0;Mt<H.locationSize;Mt++)p(H.location+Mt,J.meshPerAttribute);b.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Mt=0;Mt<H.locationSize;Mt++)m(H.location+Mt);r.bindBuffer(r.ARRAY_BUFFER,Qt);for(let Mt=0;Mt<H.locationSize;Mt++)v(H.location+Mt,ft/H.locationSize,he,lt,pt*Xt,(Pt+ft/H.locationSize*Mt)*Xt,Y)}else{if(et.isInstancedBufferAttribute){for(let J=0;J<H.locationSize;J++)p(H.location+J,et.meshPerAttribute);b.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let J=0;J<H.locationSize;J++)m(H.location+J);r.bindBuffer(r.ARRAY_BUFFER,Qt);for(let J=0;J<H.locationSize;J++)v(H.location+J,ft/H.locationSize,he,lt,ft*Xt,ft/H.locationSize*J*Xt,Y)}}else if(k!==void 0){let lt=k[Z];if(lt!==void 0)switch(lt.length){case 2:r.vertexAttrib2fv(H.location,lt);break;case 3:r.vertexAttrib3fv(H.location,lt);break;case 4:r.vertexAttrib4fv(H.location,lt);break;default:r.vertexAttrib1fv(H.location,lt)}}}}_()}function M(){R();for(let b in n){let C=n[b];for(let P in C){let N=C[P];for(let U in N)h(N[U].object),delete N[U];delete C[P]}delete n[b]}}function w(b){if(n[b.id]===void 0)return;let C=n[b.id];for(let P in C){let N=C[P];for(let U in N)h(N[U].object),delete N[U];delete C[P]}delete n[b.id]}function T(b){for(let C in n){let P=n[C];if(P[b.id]===void 0)continue;let N=P[b.id];for(let U in N)h(N[U].object),delete N[U];delete P[b.id]}}function R(){S(),o=!0,s!==i&&(s=i,l(s.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:R,resetDefaultState:S,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:y,enableAttribute:m,disableUnusedAttributes:_}}function ox(r,t,e){let n;function i(l){n=l}function s(l,h){r.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(r.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let y=0;y<u;y++)g+=h[y]*f[y];e.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function ax(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==Ke&&n.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let R=T===Hi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Jn&&n.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==nn&&!R)}function c(T){if(T==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),_=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),v=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,w=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:M,maxSamples:w}}function cx(r){let t=this,e=null,n=0,i=!1,s=!1,o=new an,a=new Ut,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,p=r.get(u);if(!i||g===null||g.length===0||s&&!m)s?h(null):l();else{let _=s?0:n,v=_*4,x=p.clippingState||null;c.value=x,x=h(g,f,v,d);for(let M=0;M!==v;++M)x[M]=e[M];p.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=c.value,g!==!0||m===null){let p=d+y*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,x=d;v!==y;++v,x+=4)o.copy(u[v]).applyMatrix4(_,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}function lx(r){let t=new WeakMap;function e(o,a){return a===Oa?o.mapping=ms:a===ka&&(o.mapping=gs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Oa||a===ka)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new xa(c.height);return l.fromEquirectangularTexture(r,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}var cr=4,Xf=[.125,.215,.35,.446,.526,.582],Ms=20,Sh=new Pa,Yf=new Jt,wh=null,Th=0,Eh=0,Ah=!1,vs=(1+Math.sqrt(5))/2,ar=1/vs,Zf=[new L(-vs,ar,0),new L(vs,ar,0),new L(-ar,0,vs),new L(ar,0,vs),new L(0,vs,-ar),new L(0,vs,ar),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],hx=new L,Ec=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,s={}){let{size:o=256,position:a=hx}=s;wh=this._renderer.getRenderTarget(),Th=this._renderer.getActiveCubeFace(),Eh=this._renderer.getActiveMipmapLevel(),Ah=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,i,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(wh,Th,Eh),this._renderer.xr.enabled=Ah,t.scissorTest=!1,wc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ms||t.mapping===gs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),wh=this._renderer.getRenderTarget(),Th=this._renderer.getActiveCubeFace(),Eh=this._renderer.getActiveMipmapLevel(),Ah=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:$e,minFilter:$e,generateMipmaps:!1,type:Hi,format:Ke,colorSpace:di,depthBuffer:!1},i=$f(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$f(t,e,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ux(s)),this._blurMaterial=fx(s,t,e)}return i}_compileMaterial(t){let e=new fe(this._lodPlanes[0],t);this._renderer.compile(e,Sh)}_sceneToCubeUV(t,e,n,i,s){let c=new Fe(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Yf),u.toneMapping=xi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let y=new $r({name:"PMREM.Background",side:Ge,depthWrite:!1,depthTest:!1}),m=new fe(new er,y),p=!1,_=t.background;_?_.isColor&&(y.color.copy(_),t.background=null,p=!0):(y.color.copy(Yf),p=!0);for(let v=0;v<6;v++){let x=v%3;x===0?(c.up.set(0,l[v],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[v],s.y,s.z)):x===1?(c.up.set(0,0,l[v]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[v],s.z)):(c.up.set(0,l[v],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[v]));let M=this._cubeSize;wc(i,x*M,v>2?M:0,M,M),u.setRenderTarget(i),p&&u.render(m,c),u.render(t,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=_}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===ms||t.mapping===gs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jf());let s=i?this._cubemapMaterial:this._equirectMaterial,o=new fe(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let c=this._cubeSize;wc(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Sh)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Zf[(i-s-1)%Zf.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new fe(this._lodPlanes[i],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Ms-1),y=s/g,m=isFinite(s)?1+Math.floor(h*y):Ms;m>Ms&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ms}`);let p=[],_=0;for(let T=0;T<Ms;++T){let R=T/y,S=Math.exp(-R*R/2);p.push(S),T===0?_+=S:T<m&&(_+=2*S)}for(let T=0;T<p.length;T++)p[T]=p[T]/_;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-n;let x=this._sizeLods[i],M=3*x*(i>v-cr?i-v+cr:0),w=4*(this._cubeSize-x);wc(e,M,w,3*x,2*x),c.setRenderTarget(e),c.render(u,Sh)}};function ux(r){let t=[],e=[],n=[],i=r,s=r-cr+1+Xf.length;for(let o=0;o<s;o++){let a=Math.pow(2,i);e.push(a);let c=1/a;o>r-cr?c=Xf[o-r+cr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,y=3,m=2,p=1,_=new Float32Array(y*g*d),v=new Float32Array(m*g*d),x=new Float32Array(p*g*d);for(let w=0;w<d;w++){let T=w%3*2/3-1,R=w>2?0:-1,S=[T,R,0,T+2/3,R,0,T+2/3,R+1,0,T,R,0,T+2/3,R+1,0,T,R+1,0];_.set(S,y*g*w),v.set(f,m*g*w);let b=[w,w,w,w,w,w];x.set(b,p*g*w)}let M=new Ie;M.setAttribute("position",new Ot(_,y)),M.setAttribute("uv",new Ot(v,m)),M.setAttribute("faceIndex",new Ot(x,p)),t.push(M),i>cr&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function $f(r,t,e){let n=new yn(r,t,e);return n.texture.mapping=ao,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function wc(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function fx(r,t,e){let n=new Float32Array(Ms),i=new L(0,1,0);return new Be({name:"SphericalGaussianBlur",defines:{n:Ms,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:zh(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Jf(){return new Be({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zh(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Kf(){return new Be({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function zh(){return`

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
	`}function dx(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Oa||c===ka,h=c===ms||c===gs;if(l||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Ec(r)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new Ec(r)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function px(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Qs("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function mx(r,t,e,n){let i={},s=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete i[f.id];let d=s.get(f);d&&(t.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)t.update(f[d],r.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,g=u.attributes.position,y=0;if(d!==null){let _=d.array;y=d.version;for(let v=0,x=_.length;v<x;v+=3){let M=_[v+0],w=_[v+1],T=_[v+2];f.push(M,w,w,T,T,M)}}else if(g!==void 0){let _=g.array;y=g.version;for(let v=0,x=_.length/3-1;v<x;v+=3){let M=v+0,w=v+1,T=v+2;f.push(M,w,w,T,T,M)}}else return;let m=new(yh(f)?Kr:Jr)(f,1);m.version=y;let p=s.get(u);p&&t.remove(p),s.set(u,m)}function h(u){let f=s.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function gx(r,t,e){let n;function i(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function c(f,d){r.drawElements(n,d,s,f*o),e.update(d,n,1)}function l(f,d,g){g!==0&&(r.drawElementsInstanced(n,d,s,f*o,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,y){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],y[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,y,0,g);let p=0;for(let _=0;_<g;_++)p+=d[_]*y[_];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function xx(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function yx(r,t,e){let n=new WeakMap,i=new ge;function s(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let S=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],v=0;d===!0&&(v=1),g===!0&&(v=2),y===!0&&(v=3);let x=a.attributes.position.count*v,M=1;x>t.maxTextureSize&&(M=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let w=new Float32Array(x*M*4*u),T=new us(w,x,M,u);T.type=nn,T.needsUpdate=!0;let R=v*4;for(let b=0;b<u;b++){let C=m[b],P=p[b],N=_[b],U=x*M*4*b;for(let O=0;O<C.count;O++){let k=O*R;d===!0&&(i.fromBufferAttribute(C,O),w[U+k+0]=i.x,w[U+k+1]=i.y,w[U+k+2]=i.z,w[U+k+3]=0),g===!0&&(i.fromBufferAttribute(P,O),w[U+k+4]=i.x,w[U+k+5]=i.y,w[U+k+6]=i.z,w[U+k+7]=0),y===!0&&(i.fromBufferAttribute(N,O),w[U+k+8]=i.x,w[U+k+9]=i.y,w[U+k+10]=i.z,w[U+k+11]=N.itemSize===4?i.w:1)}}f={count:u,texture:T,size:new At(x,M)},n.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let d=0;for(let y=0;y<l.length;y++)d+=l[y];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(r,"morphTargetBaseInfluence",g),c.getUniforms().setValue(r,"morphTargetInfluences",l)}c.getUniforms().setValue(r,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function _x(r,t,e,n){let i=new WeakMap;function s(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(i.get(u)!==l&&(t.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return u}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:o}}var gd=new Je,jf=new ds(1,1),xd=new us,yd=new ma,_d=new jr,Qf=[],td=[],ed=new Float32Array(16),nd=new Float32Array(9),id=new Float32Array(4);function hr(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=Qf[i];if(s===void 0&&(s=new Float32Array(i),Qf[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function Le(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function De(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Cc(r,t){let e=td[t];e===void 0&&(e=new Int32Array(t),td[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function vx(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Mx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;r.uniform2fv(this.addr,t),De(e,t)}}function bx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;r.uniform3fv(this.addr,t),De(e,t)}}function Sx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;r.uniform4fv(this.addr,t),De(e,t)}}function wx(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;id.set(n),r.uniformMatrix2fv(this.addr,!1,id),De(e,n)}}function Tx(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;nd.set(n),r.uniformMatrix3fv(this.addr,!1,nd),De(e,n)}}function Ex(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;ed.set(n),r.uniformMatrix4fv(this.addr,!1,ed),De(e,n)}}function Ax(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function Rx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;r.uniform2iv(this.addr,t),De(e,t)}}function Cx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;r.uniform3iv(this.addr,t),De(e,t)}}function Px(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;r.uniform4iv(this.addr,t),De(e,t)}}function Ix(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function Lx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;r.uniform2uiv(this.addr,t),De(e,t)}}function Dx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;r.uniform3uiv(this.addr,t),De(e,t)}}function Nx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;r.uniform4uiv(this.addr,t),De(e,t)}}function Ux(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(jf.compareFunction=xh,s=jf):s=gd,e.setTexture2D(t||s,i)}function Fx(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||yd,i)}function zx(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||_d,i)}function Bx(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||xd,i)}function Ox(r){switch(r){case 5126:return vx;case 35664:return Mx;case 35665:return bx;case 35666:return Sx;case 35674:return wx;case 35675:return Tx;case 35676:return Ex;case 5124:case 35670:return Ax;case 35667:case 35671:return Rx;case 35668:case 35672:return Cx;case 35669:case 35673:return Px;case 5125:return Ix;case 36294:return Lx;case 36295:return Dx;case 36296:return Nx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ux;case 35679:case 36299:case 36307:return Fx;case 35680:case 36300:case 36308:case 36293:return zx;case 36289:case 36303:case 36311:case 36292:return Bx}}function kx(r,t){r.uniform1fv(this.addr,t)}function Vx(r,t){let e=hr(t,this.size,2);r.uniform2fv(this.addr,e)}function Hx(r,t){let e=hr(t,this.size,3);r.uniform3fv(this.addr,e)}function Gx(r,t){let e=hr(t,this.size,4);r.uniform4fv(this.addr,e)}function Wx(r,t){let e=hr(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function qx(r,t){let e=hr(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function Xx(r,t){let e=hr(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function Yx(r,t){r.uniform1iv(this.addr,t)}function Zx(r,t){r.uniform2iv(this.addr,t)}function $x(r,t){r.uniform3iv(this.addr,t)}function Jx(r,t){r.uniform4iv(this.addr,t)}function Kx(r,t){r.uniform1uiv(this.addr,t)}function jx(r,t){r.uniform2uiv(this.addr,t)}function Qx(r,t){r.uniform3uiv(this.addr,t)}function t1(r,t){r.uniform4uiv(this.addr,t)}function e1(r,t,e){let n=this.cache,i=t.length,s=Cc(e,i);Le(n,s)||(r.uniform1iv(this.addr,s),De(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||gd,s[o])}function n1(r,t,e){let n=this.cache,i=t.length,s=Cc(e,i);Le(n,s)||(r.uniform1iv(this.addr,s),De(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||yd,s[o])}function i1(r,t,e){let n=this.cache,i=t.length,s=Cc(e,i);Le(n,s)||(r.uniform1iv(this.addr,s),De(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||_d,s[o])}function s1(r,t,e){let n=this.cache,i=t.length,s=Cc(e,i);Le(n,s)||(r.uniform1iv(this.addr,s),De(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||xd,s[o])}function r1(r){switch(r){case 5126:return kx;case 35664:return Vx;case 35665:return Hx;case 35666:return Gx;case 35674:return Wx;case 35675:return qx;case 35676:return Xx;case 5124:case 35670:return Yx;case 35667:case 35671:return Zx;case 35668:case 35672:return $x;case 35669:case 35673:return Jx;case 5125:return Kx;case 36294:return jx;case 36295:return Qx;case 36296:return t1;case 35678:case 36198:case 36298:case 36306:case 35682:return e1;case 35679:case 36299:case 36307:return n1;case 35680:case 36300:case 36308:case 36293:return i1;case 36289:case 36303:case 36311:case 36292:return s1}}var Ch=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ox(e.type)}},Ph=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=r1(e.type)}},Ih=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(t,e[a.id],n)}}},Rh=/(\w+)(\])?(\[|\.)?/g;function sd(r,t){r.seq.push(t),r.map[t.id]=t}function o1(r,t,e){let n=r.name,i=n.length;for(Rh.lastIndex=0;;){let s=Rh.exec(n),o=Rh.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){sd(e,l===void 0?new Ch(a,r,t):new Ph(a,r,t));break}else{let u=e.map[a];u===void 0&&(u=new Ih(a),sd(e,u)),e=u}}}var lr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);o1(s,o,this)}}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){let a=e[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function rd(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var a1=37297,c1=0;function l1(r,t){let e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var od=new Ut;function h1(r){jt._getMatrix(od,jt.workingColorSpace,r);let t=`mat3( ${od.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(r)){case qr:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function ad(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+l1(r.getShaderSource(t),a)}else return s}function u1(r,t){let e=h1(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function f1(r,t){let e;switch(t){case bf:e="Linear";break;case Sf:e="Reinhard";break;case wf:e="Cineon";break;case Tf:e="ACESFilmic";break;case Af:e="AgX";break;case Rf:e="Neutral";break;case Ef:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Tc=new L;function d1(){jt.getLuminanceCoefficients(Tc);let r=Tc.x.toFixed(4),t=Tc.y.toFixed(4),e=Tc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function p1(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mo).join(`
`)}function m1(r){let t=[];for(let e in r){let n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function g1(r,t){let e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(t,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function mo(r){return r!==""}function cd(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ld(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var x1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lh(r){return r.replace(x1,_1)}var y1=new Map;function _1(r,t){let e=Wt[t];if(e===void 0){let n=y1.get(t);if(n!==void 0)e=Wt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Lh(e)}var v1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hd(r){return r.replace(v1,M1)}function M1(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function ud(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}function b1(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===rh?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===tf?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Zn&&(t="SHADOWMAP_TYPE_VSM"),t}function S1(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case ms:case gs:t="ENVMAP_TYPE_CUBE";break;case ao:t="ENVMAP_TYPE_CUBE_UV";break}return t}function w1(r){let t="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===gs&&(t="ENVMAP_MODE_REFRACTION"),t}function T1(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case ch:t="ENVMAP_BLENDING_MULTIPLY";break;case vf:t="ENVMAP_BLENDING_MIX";break;case Mf:t="ENVMAP_BLENDING_ADD";break}return t}function E1(r){let t=r.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function A1(r,t,e,n){let i=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,c=b1(e),l=S1(e),h=w1(e),u=T1(e),f=E1(e),d=p1(e),g=m1(s),y=i.createProgram(),m,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(mo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(mo).join(`
`),p.length>0&&(p+=`
`)):(m=[ud(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mo).join(`
`),p=[ud(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xi?"#define TONE_MAPPING":"",e.toneMapping!==xi?Wt.tonemapping_pars_fragment:"",e.toneMapping!==xi?f1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,u1("linearToOutputTexel",e.outputColorSpace),d1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(mo).join(`
`)),o=Lh(o),o=cd(o,e),o=ld(o,e),a=Lh(a),a=cd(a,e),a=ld(a,e),o=hd(o),a=hd(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===jn?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===jn?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=_+m+o,x=_+p+a,M=rd(i,i.VERTEX_SHADER,v),w=rd(i,i.FRAGMENT_SHADER,x);i.attachShader(y,M),i.attachShader(y,w),e.index0AttributeName!==void 0?i.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(y,0,"position"),i.linkProgram(y);function T(C){if(r.debug.checkShaderErrors){let P=i.getProgramInfoLog(y)||"",N=i.getShaderInfoLog(M)||"",U=i.getShaderInfoLog(w)||"",O=P.trim(),k=N.trim(),Z=U.trim(),H=!0,et=!0;if(i.getProgramParameter(y,i.LINK_STATUS)===!1)if(H=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,y,M,w);else{let lt=ad(i,M,"vertex"),ft=ad(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(y,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+O+`
`+lt+`
`+ft)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(k===""||Z==="")&&(et=!1);et&&(C.diagnostics={runnable:H,programLog:O,vertexShader:{log:k,prefix:m},fragmentShader:{log:Z,prefix:p}})}i.deleteShader(M),i.deleteShader(w),R=new lr(i,y),S=g1(i,y)}let R;this.getUniforms=function(){return R===void 0&&T(this),R};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(y,a1)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=c1++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=M,this.fragmentShader=w,this}var R1=0,Dh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Nh(t),e.set(t,n)),n}},Nh=class{constructor(t){this.id=R1++,this.code=t,this.usedTimes=0}};function C1(r,t,e,n,i,s,o){let a=new Zr,c=new Dh,l=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,b,C,P,N){let U=P.fog,O=N.geometry,k=S.isMeshStandardMaterial?P.environment:null,Z=(S.isMeshStandardMaterial?e:t).get(S.envMap||k),H=Z&&Z.mapping===ao?Z.image.height:null,et=g[S.type];S.precision!==null&&(d=i.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let lt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ft=lt!==void 0?lt.length:0,zt=0;O.morphAttributes.position!==void 0&&(zt=1),O.morphAttributes.normal!==void 0&&(zt=2),O.morphAttributes.color!==void 0&&(zt=3);let Qt,he,Xt,Y;if(et){let se=Qn[et];Qt=se.vertexShader,he=se.fragmentShader}else Qt=S.vertexShader,he=S.fragmentShader,c.update(S),Xt=c.getVertexShaderID(S),Y=c.getFragmentShaderID(S);let J=r.getRenderTarget(),pt=r.state.buffers.depth.getReversed(),Pt=N.isInstancedMesh===!0,Mt=N.isBatchedMesh===!0,Zt=!!S.map,Ce=!!S.matcap,D=!!Z,_e=!!S.aoMap,kt=!!S.lightMap,It=!!S.bumpMap,yt=!!S.normalMap,ve=!!S.displacementMap,_t=!!S.emissiveMap,Gt=!!S.metalnessMap,Ne=!!S.roughnessMap,Ee=S.anisotropy>0,I=S.clearcoat>0,E=S.dispersion>0,V=S.iridescence>0,X=S.sheen>0,K=S.transmission>0,q=Ee&&!!S.anisotropyMap,wt=I&&!!S.clearcoatMap,st=I&&!!S.clearcoatNormalMap,vt=I&&!!S.clearcoatRoughnessMap,bt=V&&!!S.iridescenceMap,nt=V&&!!S.iridescenceThicknessMap,ut=X&&!!S.sheenColorMap,Ct=X&&!!S.sheenRoughnessMap,St=!!S.specularMap,ct=!!S.specularColorMap,Ht=!!S.specularIntensityMap,F=K&&!!S.transmissionMap,it=K&&!!S.thicknessMap,ot=!!S.gradientMap,mt=!!S.alphaMap,Q=S.alphaTest>0,$=!!S.alphaHash,xt=!!S.extensions,Bt=xi;S.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Bt=r.toneMapping);let me={shaderID:et,shaderType:S.type,shaderName:S.name,vertexShader:Qt,fragmentShader:he,defines:S.defines,customVertexShaderID:Xt,customFragmentShaderID:Y,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:Mt,batchingColor:Mt&&N._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&N.instanceColor!==null,instancingMorph:Pt&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:J===null?r.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:di,alphaToCoverage:!!S.alphaToCoverage,map:Zt,matcap:Ce,envMap:D,envMapMode:D&&Z.mapping,envMapCubeUVHeight:H,aoMap:_e,lightMap:kt,bumpMap:It,normalMap:yt,displacementMap:f&&ve,emissiveMap:_t,normalMapObjectSpace:yt&&S.normalMapType===Df,normalMapTangentSpace:yt&&S.normalMapType===Lf,metalnessMap:Gt,roughnessMap:Ne,anisotropy:Ee,anisotropyMap:q,clearcoat:I,clearcoatMap:wt,clearcoatNormalMap:st,clearcoatRoughnessMap:vt,dispersion:E,iridescence:V,iridescenceMap:bt,iridescenceThicknessMap:nt,sheen:X,sheenColorMap:ut,sheenRoughnessMap:Ct,specularMap:St,specularColorMap:ct,specularIntensityMap:Ht,transmission:K,transmissionMap:F,thicknessMap:it,gradientMap:ot,opaque:S.transparent===!1&&S.blending===ls&&S.alphaToCoverage===!1,alphaMap:mt,alphaTest:Q,alphaHash:$,combine:S.combine,mapUv:Zt&&y(S.map.channel),aoMapUv:_e&&y(S.aoMap.channel),lightMapUv:kt&&y(S.lightMap.channel),bumpMapUv:It&&y(S.bumpMap.channel),normalMapUv:yt&&y(S.normalMap.channel),displacementMapUv:ve&&y(S.displacementMap.channel),emissiveMapUv:_t&&y(S.emissiveMap.channel),metalnessMapUv:Gt&&y(S.metalnessMap.channel),roughnessMapUv:Ne&&y(S.roughnessMap.channel),anisotropyMapUv:q&&y(S.anisotropyMap.channel),clearcoatMapUv:wt&&y(S.clearcoatMap.channel),clearcoatNormalMapUv:st&&y(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:vt&&y(S.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&y(S.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&y(S.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&y(S.sheenColorMap.channel),sheenRoughnessMapUv:Ct&&y(S.sheenRoughnessMap.channel),specularMapUv:St&&y(S.specularMap.channel),specularColorMapUv:ct&&y(S.specularColorMap.channel),specularIntensityMapUv:Ht&&y(S.specularIntensityMap.channel),transmissionMapUv:F&&y(S.transmissionMap.channel),thicknessMapUv:it&&y(S.thicknessMap.channel),alphaMapUv:mt&&y(S.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(yt||Ee),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!O.attributes.uv&&(Zt||mt),fog:!!U,useFog:S.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:pt,skinning:N.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:zt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:r.shadowMap.enabled&&C.length>0,shadowMapType:r.shadowMap.type,toneMapping:Bt,decodeVideoTexture:Zt&&S.map.isVideoTexture===!0&&jt.getTransfer(S.map.colorSpace)===oe,decodeVideoTextureEmissive:_t&&S.emissiveMap.isVideoTexture===!0&&jt.getTransfer(S.emissiveMap.colorSpace)===oe,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ae,flipSided:S.side===Ge,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:xt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xt&&S.extensions.multiDraw===!0||Mt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return me.vertexUv1s=l.has(1),me.vertexUv2s=l.has(2),me.vertexUv3s=l.has(3),l.clear(),me}function p(S){let b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(let C in S.defines)b.push(C),b.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(_(b,S),v(b,S),b.push(r.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function _(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function v(S,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),S.push(a.mask)}function x(S){let b=g[S.type],C;if(b){let P=Qn[b];C=Wf.clone(P.uniforms)}else C=S.uniforms;return C}function M(S,b){let C;for(let P=0,N=h.length;P<N;P++){let U=h[P];if(U.cacheKey===b){C=U,++C.usedTimes;break}}return C===void 0&&(C=new A1(r,b,S,s),h.push(C)),C}function w(S){if(--S.usedTimes===0){let b=h.indexOf(S);h[b]=h[h.length-1],h.pop(),S.destroy()}}function T(S){c.remove(S)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:M,releaseProgram:w,releaseShaderCache:T,programs:h,dispose:R}}function P1(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,c){r.get(o)[a]=c}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function I1(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function fd(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function dd(){let r=[],t=0,e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(u,f,d,g,y,m){let p=r[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:y,group:m},r[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=y,p.group=m),t++,p}function a(u,f,d,g,y,m){let p=o(u,f,d,g,y,m);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):e.push(p)}function c(u,f,d,g,y,m){let p=o(u,f,d,g,y,m);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||I1),n.length>1&&n.sort(f||fd),i.length>1&&i.sort(f||fd)}function h(){for(let u=t,f=r.length;u<f;u++){let d=r[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:c,finish:h,sort:l}}function L1(){let r=new WeakMap;function t(n,i){let s=r.get(n),o;return s===void 0?(o=new dd,r.set(n,[o])):i>=s.length?(o=new dd,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function D1(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Jt};break;case"SpotLight":e={position:new L,direction:new L,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new L,halfWidth:new L,halfHeight:new L};break}return r[t.id]=e,e}}}function N1(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var U1=0;function F1(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function z1(r){let t=new D1,e=N1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);let i=new L,s=new Nt,o=new Nt;function a(l){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,g=0,y=0,m=0,p=0,_=0,v=0,x=0,M=0,w=0,T=0;l.sort(F1);for(let S=0,b=l.length;S<b;S++){let C=l[S],P=C.color,N=C.intensity,U=C.distance,O=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=P.r*N,u+=P.g*N,f+=P.b*N;else if(C.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(C.sh.coefficients[k],N);T++}else if(C.isDirectionalLight){let k=t.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Z=C.shadow,H=e.get(C);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,n.directionalShadow[d]=H,n.directionalShadowMap[d]=O,n.directionalShadowMatrix[d]=C.shadow.matrix,_++}n.directional[d]=k,d++}else if(C.isSpotLight){let k=t.get(C);k.position.setFromMatrixPosition(C.matrixWorld),k.color.copy(P).multiplyScalar(N),k.distance=U,k.coneCos=Math.cos(C.angle),k.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),k.decay=C.decay,n.spot[y]=k;let Z=C.shadow;if(C.map&&(n.spotLightMap[M]=C.map,M++,Z.updateMatrices(C),C.castShadow&&w++),n.spotLightMatrix[y]=Z.matrix,C.castShadow){let H=e.get(C);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,n.spotShadow[y]=H,n.spotShadowMap[y]=O,x++}y++}else if(C.isRectAreaLight){let k=t.get(C);k.color.copy(P).multiplyScalar(N),k.halfWidth.set(C.width*.5,0,0),k.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=k,m++}else if(C.isPointLight){let k=t.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),k.distance=C.distance,k.decay=C.decay,C.castShadow){let Z=C.shadow,H=e.get(C);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,H.shadowCameraNear=Z.camera.near,H.shadowCameraFar=Z.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=O,n.pointShadowMatrix[g]=C.shadow.matrix,v++}n.point[g]=k,g++}else if(C.isHemisphereLight){let k=t.get(C);k.skyColor.copy(C.color).multiplyScalar(N),k.groundColor.copy(C.groundColor).multiplyScalar(N),n.hemi[p]=k,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=at.LTC_FLOAT_1,n.rectAreaLTC2=at.LTC_FLOAT_2):(n.rectAreaLTC1=at.LTC_HALF_1,n.rectAreaLTC2=at.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let R=n.hash;(R.directionalLength!==d||R.pointLength!==g||R.spotLength!==y||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==_||R.numPointShadows!==v||R.numSpotShadows!==x||R.numSpotMaps!==M||R.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=y,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=x+M-w,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=T,R.directionalLength=d,R.pointLength=g,R.spotLength=y,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=_,R.numPointShadows=v,R.numSpotShadows=x,R.numSpotMaps=M,R.numLightProbes=T,n.version=U1++)}function c(l,h){let u=0,f=0,d=0,g=0,y=0,m=h.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){let v=l[p];if(v.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),u++}else if(v.isSpotLight){let x=n.spot[d];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),d++}else if(v.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),o.identity(),s.copy(v.matrixWorld),s.premultiply(m),o.extractRotation(s),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let x=n.hemi[y];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(m),y++}}}return{setup:a,setupView:c,state:n}}function pd(r){let t=new z1(r),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function B1(r){let t=new WeakMap;function e(i,s=0){let o=t.get(i),a;return o===void 0?(a=new pd(r),t.set(i,[a])):s>=o.length?(a=new pd(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var O1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,k1=`uniform sampler2D shadow_pass;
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
}`;function V1(r,t,e){let n=new eo,i=new At,s=new At,o=new ge,a=new _a({depthPacking:If}),c=new va,l={},h=e.maxTextureSize,u={[Rn]:Ge,[Ge]:Rn,[Ae]:Ae},f=new Be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:O1,fragmentShader:k1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Ie;g.setAttribute("position",new Ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new fe(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rh;let p=this.type;this.render=function(w,T,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let S=r.getRenderTarget(),b=r.getActiveCubeFace(),C=r.getActiveMipmapLevel(),P=r.state;P.setBlending(gi),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let N=p!==Zn&&this.type===Zn,U=p===Zn&&this.type!==Zn;for(let O=0,k=w.length;O<k;O++){let Z=w[O],H=Z.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);let et=H.getFrameExtents();if(i.multiply(et),s.copy(H.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/et.x),i.x=s.x*et.x,H.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/et.y),i.y=s.y*et.y,H.mapSize.y=s.y)),H.map===null||N===!0||U===!0){let ft=this.type!==Zn?{minFilter:ke,magFilter:ke}:{};H.map!==null&&H.map.dispose(),H.map=new yn(i.x,i.y,ft),H.map.texture.name=Z.name+".shadowMap",H.camera.updateProjectionMatrix()}r.setRenderTarget(H.map),r.clear();let lt=H.getViewportCount();for(let ft=0;ft<lt;ft++){let zt=H.getViewport(ft);o.set(s.x*zt.x,s.y*zt.y,s.x*zt.z,s.y*zt.w),P.viewport(o),H.updateMatrices(Z,ft),n=H.getFrustum(),x(T,R,H.camera,Z,this.type)}H.isPointLightShadow!==!0&&this.type===Zn&&_(H,R),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(S,b,C)};function _(w,T){let R=t.update(y);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new yn(i.x,i.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,r.setRenderTarget(w.mapPass),r.clear(),r.renderBufferDirect(T,null,R,f,y,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,r.setRenderTarget(w.map),r.clear(),r.renderBufferDirect(T,null,R,d,y,null)}function v(w,T,R,S){let b=null,C=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)b=C;else if(b=R.isPointLight===!0?c:a,r.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let P=b.uuid,N=T.uuid,U=l[P];U===void 0&&(U={},l[P]=U);let O=U[N];O===void 0&&(O=b.clone(),U[N]=O,T.addEventListener("dispose",M)),b=O}if(b.visible=T.visible,b.wireframe=T.wireframe,S===Zn?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:u[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,R.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let P=r.properties.get(b);P.light=R}return b}function x(w,T,R,S,b){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&b===Zn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);let N=t.update(w),U=w.material;if(Array.isArray(U)){let O=N.groups;for(let k=0,Z=O.length;k<Z;k++){let H=O[k],et=U[H.materialIndex];if(et&&et.visible){let lt=v(w,et,S,b);w.onBeforeShadow(r,w,T,R,N,lt,H),r.renderBufferDirect(R,null,N,lt,w,H),w.onAfterShadow(r,w,T,R,N,lt,H)}}}else if(U.visible){let O=v(w,U,S,b);w.onBeforeShadow(r,w,T,R,N,O,null),r.renderBufferDirect(R,null,N,O,w,null),w.onAfterShadow(r,w,T,R,N,O,null)}}let P=w.children;for(let N=0,U=P.length;N<U;N++)x(P[N],T,R,S,b)}function M(w){w.target.removeEventListener("dispose",M);for(let R in l){let S=l[R],b=w.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}var H1={[La]:Da,[Na]:za,[Ua]:Ba,[hs]:Fa,[Da]:La,[za]:Na,[Ba]:Ua,[Fa]:hs};function G1(r,t){function e(){let F=!1,it=new ge,ot=null,mt=new ge(0,0,0,0);return{setMask:function(Q){ot!==Q&&!F&&(r.colorMask(Q,Q,Q,Q),ot=Q)},setLocked:function(Q){F=Q},setClear:function(Q,$,xt,Bt,me){me===!0&&(Q*=Bt,$*=Bt,xt*=Bt),it.set(Q,$,xt,Bt),mt.equals(it)===!1&&(r.clearColor(Q,$,xt,Bt),mt.copy(it))},reset:function(){F=!1,ot=null,mt.set(-1,0,0,0)}}}function n(){let F=!1,it=!1,ot=null,mt=null,Q=null;return{setReversed:function($){if(it!==$){let xt=t.get("EXT_clip_control");$?xt.clipControlEXT(xt.LOWER_LEFT_EXT,xt.ZERO_TO_ONE_EXT):xt.clipControlEXT(xt.LOWER_LEFT_EXT,xt.NEGATIVE_ONE_TO_ONE_EXT),it=$;let Bt=Q;Q=null,this.setClear(Bt)}},getReversed:function(){return it},setTest:function($){$?J(r.DEPTH_TEST):pt(r.DEPTH_TEST)},setMask:function($){ot!==$&&!F&&(r.depthMask($),ot=$)},setFunc:function($){if(it&&($=H1[$]),mt!==$){switch($){case La:r.depthFunc(r.NEVER);break;case Da:r.depthFunc(r.ALWAYS);break;case Na:r.depthFunc(r.LESS);break;case hs:r.depthFunc(r.LEQUAL);break;case Ua:r.depthFunc(r.EQUAL);break;case Fa:r.depthFunc(r.GEQUAL);break;case za:r.depthFunc(r.GREATER);break;case Ba:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}mt=$}},setLocked:function($){F=$},setClear:function($){Q!==$&&(it&&($=1-$),r.clearDepth($),Q=$)},reset:function(){F=!1,ot=null,mt=null,Q=null,it=!1}}}function i(){let F=!1,it=null,ot=null,mt=null,Q=null,$=null,xt=null,Bt=null,me=null;return{setTest:function(se){F||(se?J(r.STENCIL_TEST):pt(r.STENCIL_TEST))},setMask:function(se){it!==se&&!F&&(r.stencilMask(se),it=se)},setFunc:function(se,oi,Xn){(ot!==se||mt!==oi||Q!==Xn)&&(r.stencilFunc(se,oi,Xn),ot=se,mt=oi,Q=Xn)},setOp:function(se,oi,Xn){($!==se||xt!==oi||Bt!==Xn)&&(r.stencilOp(se,oi,Xn),$=se,xt=oi,Bt=Xn)},setLocked:function(se){F=se},setClear:function(se){me!==se&&(r.clearStencil(se),me=se)},reset:function(){F=!1,it=null,ot=null,mt=null,Q=null,$=null,xt=null,Bt=null,me=null}}}let s=new e,o=new n,a=new i,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,y=!1,m=null,p=null,_=null,v=null,x=null,M=null,w=null,T=new Jt(0,0,0),R=0,S=!1,b=null,C=null,P=null,N=null,U=null,O=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,Z=0,H=r.getParameter(r.VERSION);H.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(H)[1]),k=Z>=1):H.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),k=Z>=2);let et=null,lt={},ft=r.getParameter(r.SCISSOR_BOX),zt=r.getParameter(r.VIEWPORT),Qt=new ge().fromArray(ft),he=new ge().fromArray(zt);function Xt(F,it,ot,mt){let Q=new Uint8Array(4),$=r.createTexture();r.bindTexture(F,$),r.texParameteri(F,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(F,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let xt=0;xt<ot;xt++)F===r.TEXTURE_3D||F===r.TEXTURE_2D_ARRAY?r.texImage3D(it,0,r.RGBA,1,1,mt,0,r.RGBA,r.UNSIGNED_BYTE,Q):r.texImage2D(it+xt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Q);return $}let Y={};Y[r.TEXTURE_2D]=Xt(r.TEXTURE_2D,r.TEXTURE_2D,1),Y[r.TEXTURE_CUBE_MAP]=Xt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[r.TEXTURE_2D_ARRAY]=Xt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Y[r.TEXTURE_3D]=Xt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(r.DEPTH_TEST),o.setFunc(hs),It(!1),yt(sh),J(r.CULL_FACE),_e(gi);function J(F){h[F]!==!0&&(r.enable(F),h[F]=!0)}function pt(F){h[F]!==!1&&(r.disable(F),h[F]=!1)}function Pt(F,it){return u[F]!==it?(r.bindFramebuffer(F,it),u[F]=it,F===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=it),F===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=it),!0):!1}function Mt(F,it){let ot=d,mt=!1;if(F){ot=f.get(it),ot===void 0&&(ot=[],f.set(it,ot));let Q=F.textures;if(ot.length!==Q.length||ot[0]!==r.COLOR_ATTACHMENT0){for(let $=0,xt=Q.length;$<xt;$++)ot[$]=r.COLOR_ATTACHMENT0+$;ot.length=Q.length,mt=!0}}else ot[0]!==r.BACK&&(ot[0]=r.BACK,mt=!0);mt&&r.drawBuffers(ot)}function Zt(F){return g!==F?(r.useProgram(F),g=F,!0):!1}let Ce={[zi]:r.FUNC_ADD,[nf]:r.FUNC_SUBTRACT,[sf]:r.FUNC_REVERSE_SUBTRACT};Ce[rf]=r.MIN,Ce[of]=r.MAX;let D={[af]:r.ZERO,[cf]:r.ONE,[lf]:r.SRC_COLOR,[ca]:r.SRC_ALPHA,[mf]:r.SRC_ALPHA_SATURATE,[df]:r.DST_COLOR,[uf]:r.DST_ALPHA,[hf]:r.ONE_MINUS_SRC_COLOR,[la]:r.ONE_MINUS_SRC_ALPHA,[pf]:r.ONE_MINUS_DST_COLOR,[ff]:r.ONE_MINUS_DST_ALPHA,[gf]:r.CONSTANT_COLOR,[xf]:r.ONE_MINUS_CONSTANT_COLOR,[yf]:r.CONSTANT_ALPHA,[_f]:r.ONE_MINUS_CONSTANT_ALPHA};function _e(F,it,ot,mt,Q,$,xt,Bt,me,se){if(F===gi){y===!0&&(pt(r.BLEND),y=!1);return}if(y===!1&&(J(r.BLEND),y=!0),F!==ef){if(F!==m||se!==S){if((p!==zi||x!==zi)&&(r.blendEquation(r.FUNC_ADD),p=zi,x=zi),se)switch(F){case ls:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case oo:r.blendFunc(r.ONE,r.ONE);break;case oh:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case ah:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case ls:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case oo:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case oh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ah:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}_=null,v=null,M=null,w=null,T.set(0,0,0),R=0,m=F,S=se}return}Q=Q||it,$=$||ot,xt=xt||mt,(it!==p||Q!==x)&&(r.blendEquationSeparate(Ce[it],Ce[Q]),p=it,x=Q),(ot!==_||mt!==v||$!==M||xt!==w)&&(r.blendFuncSeparate(D[ot],D[mt],D[$],D[xt]),_=ot,v=mt,M=$,w=xt),(Bt.equals(T)===!1||me!==R)&&(r.blendColor(Bt.r,Bt.g,Bt.b,me),T.copy(Bt),R=me),m=F,S=!1}function kt(F,it){F.side===Ae?pt(r.CULL_FACE):J(r.CULL_FACE);let ot=F.side===Ge;it&&(ot=!ot),It(ot),F.blending===ls&&F.transparent===!1?_e(gi):_e(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);let mt=F.stencilWrite;a.setTest(mt),mt&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),_t(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?J(r.SAMPLE_ALPHA_TO_COVERAGE):pt(r.SAMPLE_ALPHA_TO_COVERAGE)}function It(F){b!==F&&(F?r.frontFace(r.CW):r.frontFace(r.CCW),b=F)}function yt(F){F!==ju?(J(r.CULL_FACE),F!==C&&(F===sh?r.cullFace(r.BACK):F===Qu?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):pt(r.CULL_FACE),C=F}function ve(F){F!==P&&(k&&r.lineWidth(F),P=F)}function _t(F,it,ot){F?(J(r.POLYGON_OFFSET_FILL),(N!==it||U!==ot)&&(r.polygonOffset(it,ot),N=it,U=ot)):pt(r.POLYGON_OFFSET_FILL)}function Gt(F){F?J(r.SCISSOR_TEST):pt(r.SCISSOR_TEST)}function Ne(F){F===void 0&&(F=r.TEXTURE0+O-1),et!==F&&(r.activeTexture(F),et=F)}function Ee(F,it,ot){ot===void 0&&(et===null?ot=r.TEXTURE0+O-1:ot=et);let mt=lt[ot];mt===void 0&&(mt={type:void 0,texture:void 0},lt[ot]=mt),(mt.type!==F||mt.texture!==it)&&(et!==ot&&(r.activeTexture(ot),et=ot),r.bindTexture(F,it||Y[F]),mt.type=F,mt.texture=it)}function I(){let F=lt[et];F!==void 0&&F.type!==void 0&&(r.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function E(){try{r.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function V(){try{r.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function X(){try{r.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function K(){try{r.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function q(){try{r.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function wt(){try{r.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function st(){try{r.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function vt(){try{r.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function bt(){try{r.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function nt(){try{r.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ut(F){Qt.equals(F)===!1&&(r.scissor(F.x,F.y,F.z,F.w),Qt.copy(F))}function Ct(F){he.equals(F)===!1&&(r.viewport(F.x,F.y,F.z,F.w),he.copy(F))}function St(F,it){let ot=l.get(it);ot===void 0&&(ot=new WeakMap,l.set(it,ot));let mt=ot.get(F);mt===void 0&&(mt=r.getUniformBlockIndex(it,F.name),ot.set(F,mt))}function ct(F,it){let mt=l.get(it).get(F);c.get(it)!==mt&&(r.uniformBlockBinding(it,mt,F.__bindingPointIndex),c.set(it,mt))}function Ht(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},et=null,lt={},u={},f=new WeakMap,d=[],g=null,y=!1,m=null,p=null,_=null,v=null,x=null,M=null,w=null,T=new Jt(0,0,0),R=0,S=!1,b=null,C=null,P=null,N=null,U=null,Qt.set(0,0,r.canvas.width,r.canvas.height),he.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:J,disable:pt,bindFramebuffer:Pt,drawBuffers:Mt,useProgram:Zt,setBlending:_e,setMaterial:kt,setFlipSided:It,setCullFace:yt,setLineWidth:ve,setPolygonOffset:_t,setScissorTest:Gt,activeTexture:Ne,bindTexture:Ee,unbindTexture:I,compressedTexImage2D:E,compressedTexImage3D:V,texImage2D:bt,texImage3D:nt,updateUBOMapping:St,uniformBlockBinding:ct,texStorage2D:st,texStorage3D:vt,texSubImage2D:X,texSubImage3D:K,compressedTexSubImage2D:q,compressedTexSubImage3D:wt,scissor:ut,viewport:Ct,reset:Ht}}function W1(r,t,e,n,i,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new At,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,E){return d?new OffscreenCanvas(I,E):Yr("canvas")}function y(I,E,V){let X=1,K=Ee(I);if((K.width>V||K.height>V)&&(X=V/Math.max(K.width,K.height)),X<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let q=Math.floor(X*K.width),wt=Math.floor(X*K.height);u===void 0&&(u=g(q,wt));let st=E?g(q,wt):u;return st.width=q,st.height=wt,st.getContext("2d").drawImage(I,0,0,q,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+q+"x"+wt+")."),st}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){r.generateMipmap(I)}function _(I){return I.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?r.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function v(I,E,V,X,K=!1){if(I!==null){if(r[I]!==void 0)return r[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let q=E;if(E===r.RED&&(V===r.FLOAT&&(q=r.R32F),V===r.HALF_FLOAT&&(q=r.R16F),V===r.UNSIGNED_BYTE&&(q=r.R8)),E===r.RED_INTEGER&&(V===r.UNSIGNED_BYTE&&(q=r.R8UI),V===r.UNSIGNED_SHORT&&(q=r.R16UI),V===r.UNSIGNED_INT&&(q=r.R32UI),V===r.BYTE&&(q=r.R8I),V===r.SHORT&&(q=r.R16I),V===r.INT&&(q=r.R32I)),E===r.RG&&(V===r.FLOAT&&(q=r.RG32F),V===r.HALF_FLOAT&&(q=r.RG16F),V===r.UNSIGNED_BYTE&&(q=r.RG8)),E===r.RG_INTEGER&&(V===r.UNSIGNED_BYTE&&(q=r.RG8UI),V===r.UNSIGNED_SHORT&&(q=r.RG16UI),V===r.UNSIGNED_INT&&(q=r.RG32UI),V===r.BYTE&&(q=r.RG8I),V===r.SHORT&&(q=r.RG16I),V===r.INT&&(q=r.RG32I)),E===r.RGB_INTEGER&&(V===r.UNSIGNED_BYTE&&(q=r.RGB8UI),V===r.UNSIGNED_SHORT&&(q=r.RGB16UI),V===r.UNSIGNED_INT&&(q=r.RGB32UI),V===r.BYTE&&(q=r.RGB8I),V===r.SHORT&&(q=r.RGB16I),V===r.INT&&(q=r.RGB32I)),E===r.RGBA_INTEGER&&(V===r.UNSIGNED_BYTE&&(q=r.RGBA8UI),V===r.UNSIGNED_SHORT&&(q=r.RGBA16UI),V===r.UNSIGNED_INT&&(q=r.RGBA32UI),V===r.BYTE&&(q=r.RGBA8I),V===r.SHORT&&(q=r.RGBA16I),V===r.INT&&(q=r.RGBA32I)),E===r.RGB&&(V===r.UNSIGNED_INT_5_9_9_9_REV&&(q=r.RGB9_E5),V===r.UNSIGNED_INT_10F_11F_11F_REV&&(q=r.R11F_G11F_B10F)),E===r.RGBA){let wt=K?qr:jt.getTransfer(X);V===r.FLOAT&&(q=r.RGBA32F),V===r.HALF_FLOAT&&(q=r.RGBA16F),V===r.UNSIGNED_BYTE&&(q=wt===oe?r.SRGB8_ALPHA8:r.RGBA8),V===r.UNSIGNED_SHORT_4_4_4_4&&(q=r.RGBA4),V===r.UNSIGNED_SHORT_5_5_5_1&&(q=r.RGB5_A1)}return(q===r.R16F||q===r.R32F||q===r.RG16F||q===r.RG32F||q===r.RGBA16F||q===r.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function x(I,E){let V;return I?E===null||E===Kn||E===rr?V=r.DEPTH24_STENCIL8:E===nn?V=r.DEPTH32F_STENCIL8:E===sr&&(V=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Kn||E===rr?V=r.DEPTH_COMPONENT24:E===nn?V=r.DEPTH_COMPONENT32F:E===sr&&(V=r.DEPTH_COMPONENT16),V}function M(I,E){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==ke&&I.minFilter!==$e?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function w(I){let E=I.target;E.removeEventListener("dispose",w),R(E),E.isVideoTexture&&h.delete(E)}function T(I){let E=I.target;E.removeEventListener("dispose",T),b(E)}function R(I){let E=n.get(I);if(E.__webglInit===void 0)return;let V=I.source,X=f.get(V);if(X){let K=X[E.__cacheKey];K.usedTimes--,K.usedTimes===0&&S(I),Object.keys(X).length===0&&f.delete(V)}n.remove(I)}function S(I){let E=n.get(I);r.deleteTexture(E.__webglTexture);let V=I.source,X=f.get(V);delete X[E.__cacheKey],o.memory.textures--}function b(I){let E=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(E.__webglFramebuffer[X]))for(let K=0;K<E.__webglFramebuffer[X].length;K++)r.deleteFramebuffer(E.__webglFramebuffer[X][K]);else r.deleteFramebuffer(E.__webglFramebuffer[X]);E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer[X])}else{if(Array.isArray(E.__webglFramebuffer))for(let X=0;X<E.__webglFramebuffer.length;X++)r.deleteFramebuffer(E.__webglFramebuffer[X]);else r.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&r.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let X=0;X<E.__webglColorRenderbuffer.length;X++)E.__webglColorRenderbuffer[X]&&r.deleteRenderbuffer(E.__webglColorRenderbuffer[X]);E.__webglDepthRenderbuffer&&r.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let V=I.textures;for(let X=0,K=V.length;X<K;X++){let q=n.get(V[X]);q.__webglTexture&&(r.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(V[X])}n.remove(I)}let C=0;function P(){C=0}function N(){let I=C;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),C+=1,I}function U(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function O(I,E){let V=n.get(I);if(I.isVideoTexture&&Gt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&V.__version!==I.version){let X=I.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(V,I,E);return}}else I.isExternalTexture&&(V.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,V.__webglTexture,r.TEXTURE0+E)}function k(I,E){let V=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){Y(V,I,E);return}e.bindTexture(r.TEXTURE_2D_ARRAY,V.__webglTexture,r.TEXTURE0+E)}function Z(I,E){let V=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){Y(V,I,E);return}e.bindTexture(r.TEXTURE_3D,V.__webglTexture,r.TEXTURE0+E)}function H(I,E){let V=n.get(I);if(I.version>0&&V.__version!==I.version){J(V,I,E);return}e.bindTexture(r.TEXTURE_CUBE_MAP,V.__webglTexture,r.TEXTURE0+E)}let et={[Ks]:r.REPEAT,[Fi]:r.CLAMP_TO_EDGE,[ha]:r.MIRRORED_REPEAT},lt={[ke]:r.NEAREST,[Cf]:r.NEAREST_MIPMAP_NEAREST,[co]:r.NEAREST_MIPMAP_LINEAR,[$e]:r.LINEAR,[Va]:r.LINEAR_MIPMAP_NEAREST,[$n]:r.LINEAR_MIPMAP_LINEAR},ft={[Nf]:r.NEVER,[kf]:r.ALWAYS,[Uf]:r.LESS,[xh]:r.LEQUAL,[Ff]:r.EQUAL,[Of]:r.GEQUAL,[zf]:r.GREATER,[Bf]:r.NOTEQUAL};function zt(I,E){if(E.type===nn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===$e||E.magFilter===Va||E.magFilter===co||E.magFilter===$n||E.minFilter===$e||E.minFilter===Va||E.minFilter===co||E.minFilter===$n)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(I,r.TEXTURE_WRAP_S,et[E.wrapS]),r.texParameteri(I,r.TEXTURE_WRAP_T,et[E.wrapT]),(I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY)&&r.texParameteri(I,r.TEXTURE_WRAP_R,et[E.wrapR]),r.texParameteri(I,r.TEXTURE_MAG_FILTER,lt[E.magFilter]),r.texParameteri(I,r.TEXTURE_MIN_FILTER,lt[E.minFilter]),E.compareFunction&&(r.texParameteri(I,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(I,r.TEXTURE_COMPARE_FUNC,ft[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===ke||E.minFilter!==co&&E.minFilter!==$n||E.type===nn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");r.texParameterf(I,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Qt(I,E){let V=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",w));let X=E.source,K=f.get(X);K===void 0&&(K={},f.set(X,K));let q=U(E);if(q!==I.__cacheKey){K[q]===void 0&&(K[q]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,V=!0),K[q].usedTimes++;let wt=K[I.__cacheKey];wt!==void 0&&(K[I.__cacheKey].usedTimes--,wt.usedTimes===0&&S(E)),I.__cacheKey=q,I.__webglTexture=K[q].texture}return V}function he(I,E,V){return Math.floor(Math.floor(I/V)/E)}function Xt(I,E,V,X){let q=I.updateRanges;if(q.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,E.width,E.height,V,X,E.data);else{q.sort((nt,ut)=>nt.start-ut.start);let wt=0;for(let nt=1;nt<q.length;nt++){let ut=q[wt],Ct=q[nt],St=ut.start+ut.count,ct=he(Ct.start,E.width,4),Ht=he(ut.start,E.width,4);Ct.start<=St+1&&ct===Ht&&he(Ct.start+Ct.count-1,E.width,4)===ct?ut.count=Math.max(ut.count,Ct.start+Ct.count-ut.start):(++wt,q[wt]=Ct)}q.length=wt+1;let st=r.getParameter(r.UNPACK_ROW_LENGTH),vt=r.getParameter(r.UNPACK_SKIP_PIXELS),bt=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,E.width);for(let nt=0,ut=q.length;nt<ut;nt++){let Ct=q[nt],St=Math.floor(Ct.start/4),ct=Math.ceil(Ct.count/4),Ht=St%E.width,F=Math.floor(St/E.width),it=ct,ot=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,Ht),r.pixelStorei(r.UNPACK_SKIP_ROWS,F),e.texSubImage2D(r.TEXTURE_2D,0,Ht,F,it,ot,V,X,E.data)}I.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,st),r.pixelStorei(r.UNPACK_SKIP_PIXELS,vt),r.pixelStorei(r.UNPACK_SKIP_ROWS,bt)}}function Y(I,E,V){let X=r.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(X=r.TEXTURE_2D_ARRAY),E.isData3DTexture&&(X=r.TEXTURE_3D);let K=Qt(I,E),q=E.source;e.bindTexture(X,I.__webglTexture,r.TEXTURE0+V);let wt=n.get(q);if(q.version!==wt.__version||K===!0){e.activeTexture(r.TEXTURE0+V);let st=jt.getPrimaries(jt.workingColorSpace),vt=E.colorSpace===yi?null:jt.getPrimaries(E.colorSpace),bt=E.colorSpace===yi||st===vt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let nt=y(E.image,!1,i.maxTextureSize);nt=Ne(E,nt);let ut=s.convert(E.format,E.colorSpace),Ct=s.convert(E.type),St=v(E.internalFormat,ut,Ct,E.colorSpace,E.isVideoTexture);zt(X,E);let ct,Ht=E.mipmaps,F=E.isVideoTexture!==!0,it=wt.__version===void 0||K===!0,ot=q.dataReady,mt=M(E,nt);if(E.isDepthTexture)St=x(E.format===or,E.type),it&&(F?e.texStorage2D(r.TEXTURE_2D,1,St,nt.width,nt.height):e.texImage2D(r.TEXTURE_2D,0,St,nt.width,nt.height,0,ut,Ct,null));else if(E.isDataTexture)if(Ht.length>0){F&&it&&e.texStorage2D(r.TEXTURE_2D,mt,St,Ht[0].width,Ht[0].height);for(let Q=0,$=Ht.length;Q<$;Q++)ct=Ht[Q],F?ot&&e.texSubImage2D(r.TEXTURE_2D,Q,0,0,ct.width,ct.height,ut,Ct,ct.data):e.texImage2D(r.TEXTURE_2D,Q,St,ct.width,ct.height,0,ut,Ct,ct.data);E.generateMipmaps=!1}else F?(it&&e.texStorage2D(r.TEXTURE_2D,mt,St,nt.width,nt.height),ot&&Xt(E,nt,ut,Ct)):e.texImage2D(r.TEXTURE_2D,0,St,nt.width,nt.height,0,ut,Ct,nt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){F&&it&&e.texStorage3D(r.TEXTURE_2D_ARRAY,mt,St,Ht[0].width,Ht[0].height,nt.depth);for(let Q=0,$=Ht.length;Q<$;Q++)if(ct=Ht[Q],E.format!==Ke)if(ut!==null)if(F){if(ot)if(E.layerUpdates.size>0){let xt=bh(ct.width,ct.height,E.format,E.type);for(let Bt of E.layerUpdates){let me=ct.data.subarray(Bt*xt/ct.data.BYTES_PER_ELEMENT,(Bt+1)*xt/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Q,0,0,Bt,ct.width,ct.height,1,ut,me)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Q,0,0,0,ct.width,ct.height,nt.depth,ut,ct.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Q,St,ct.width,ct.height,nt.depth,0,ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?ot&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,Q,0,0,0,ct.width,ct.height,nt.depth,ut,Ct,ct.data):e.texImage3D(r.TEXTURE_2D_ARRAY,Q,St,ct.width,ct.height,nt.depth,0,ut,Ct,ct.data)}else{F&&it&&e.texStorage2D(r.TEXTURE_2D,mt,St,Ht[0].width,Ht[0].height);for(let Q=0,$=Ht.length;Q<$;Q++)ct=Ht[Q],E.format!==Ke?ut!==null?F?ot&&e.compressedTexSubImage2D(r.TEXTURE_2D,Q,0,0,ct.width,ct.height,ut,ct.data):e.compressedTexImage2D(r.TEXTURE_2D,Q,St,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?ot&&e.texSubImage2D(r.TEXTURE_2D,Q,0,0,ct.width,ct.height,ut,Ct,ct.data):e.texImage2D(r.TEXTURE_2D,Q,St,ct.width,ct.height,0,ut,Ct,ct.data)}else if(E.isDataArrayTexture)if(F){if(it&&e.texStorage3D(r.TEXTURE_2D_ARRAY,mt,St,nt.width,nt.height,nt.depth),ot)if(E.layerUpdates.size>0){let Q=bh(nt.width,nt.height,E.format,E.type);for(let $ of E.layerUpdates){let xt=nt.data.subarray($*Q/nt.data.BYTES_PER_ELEMENT,($+1)*Q/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,$,nt.width,nt.height,1,ut,Ct,xt)}E.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,ut,Ct,nt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,St,nt.width,nt.height,nt.depth,0,ut,Ct,nt.data);else if(E.isData3DTexture)F?(it&&e.texStorage3D(r.TEXTURE_3D,mt,St,nt.width,nt.height,nt.depth),ot&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,ut,Ct,nt.data)):e.texImage3D(r.TEXTURE_3D,0,St,nt.width,nt.height,nt.depth,0,ut,Ct,nt.data);else if(E.isFramebufferTexture){if(it)if(F)e.texStorage2D(r.TEXTURE_2D,mt,St,nt.width,nt.height);else{let Q=nt.width,$=nt.height;for(let xt=0;xt<mt;xt++)e.texImage2D(r.TEXTURE_2D,xt,St,Q,$,0,ut,Ct,null),Q>>=1,$>>=1}}else if(Ht.length>0){if(F&&it){let Q=Ee(Ht[0]);e.texStorage2D(r.TEXTURE_2D,mt,St,Q.width,Q.height)}for(let Q=0,$=Ht.length;Q<$;Q++)ct=Ht[Q],F?ot&&e.texSubImage2D(r.TEXTURE_2D,Q,0,0,ut,Ct,ct):e.texImage2D(r.TEXTURE_2D,Q,St,ut,Ct,ct);E.generateMipmaps=!1}else if(F){if(it){let Q=Ee(nt);e.texStorage2D(r.TEXTURE_2D,mt,St,Q.width,Q.height)}ot&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,ut,Ct,nt)}else e.texImage2D(r.TEXTURE_2D,0,St,ut,Ct,nt);m(E)&&p(X),wt.__version=q.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function J(I,E,V){if(E.image.length!==6)return;let X=Qt(I,E),K=E.source;e.bindTexture(r.TEXTURE_CUBE_MAP,I.__webglTexture,r.TEXTURE0+V);let q=n.get(K);if(K.version!==q.__version||X===!0){e.activeTexture(r.TEXTURE0+V);let wt=jt.getPrimaries(jt.workingColorSpace),st=E.colorSpace===yi?null:jt.getPrimaries(E.colorSpace),vt=E.colorSpace===yi||wt===st?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);let bt=E.isCompressedTexture||E.image[0].isCompressedTexture,nt=E.image[0]&&E.image[0].isDataTexture,ut=[];for(let $=0;$<6;$++)!bt&&!nt?ut[$]=y(E.image[$],!0,i.maxCubemapSize):ut[$]=nt?E.image[$].image:E.image[$],ut[$]=Ne(E,ut[$]);let Ct=ut[0],St=s.convert(E.format,E.colorSpace),ct=s.convert(E.type),Ht=v(E.internalFormat,St,ct,E.colorSpace),F=E.isVideoTexture!==!0,it=q.__version===void 0||X===!0,ot=K.dataReady,mt=M(E,Ct);zt(r.TEXTURE_CUBE_MAP,E);let Q;if(bt){F&&it&&e.texStorage2D(r.TEXTURE_CUBE_MAP,mt,Ht,Ct.width,Ct.height);for(let $=0;$<6;$++){Q=ut[$].mipmaps;for(let xt=0;xt<Q.length;xt++){let Bt=Q[xt];E.format!==Ke?St!==null?F?ot&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,xt,0,0,Bt.width,Bt.height,St,Bt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,xt,Ht,Bt.width,Bt.height,0,Bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?ot&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,xt,0,0,Bt.width,Bt.height,St,ct,Bt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,xt,Ht,Bt.width,Bt.height,0,St,ct,Bt.data)}}}else{if(Q=E.mipmaps,F&&it){Q.length>0&&mt++;let $=Ee(ut[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,mt,Ht,$.width,$.height)}for(let $=0;$<6;$++)if(nt){F?ot&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,ut[$].width,ut[$].height,St,ct,ut[$].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ht,ut[$].width,ut[$].height,0,St,ct,ut[$].data);for(let xt=0;xt<Q.length;xt++){let me=Q[xt].image[$].image;F?ot&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,xt+1,0,0,me.width,me.height,St,ct,me.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,xt+1,Ht,me.width,me.height,0,St,ct,me.data)}}else{F?ot&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,St,ct,ut[$]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ht,St,ct,ut[$]);for(let xt=0;xt<Q.length;xt++){let Bt=Q[xt];F?ot&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,xt+1,0,0,St,ct,Bt.image[$]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,xt+1,Ht,St,ct,Bt.image[$])}}}m(E)&&p(r.TEXTURE_CUBE_MAP),q.__version=K.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function pt(I,E,V,X,K,q){let wt=s.convert(V.format,V.colorSpace),st=s.convert(V.type),vt=v(V.internalFormat,wt,st,V.colorSpace),bt=n.get(E),nt=n.get(V);if(nt.__renderTarget=E,!bt.__hasExternalTextures){let ut=Math.max(1,E.width>>q),Ct=Math.max(1,E.height>>q);K===r.TEXTURE_3D||K===r.TEXTURE_2D_ARRAY?e.texImage3D(K,q,vt,ut,Ct,E.depth,0,wt,st,null):e.texImage2D(K,q,vt,ut,Ct,0,wt,st,null)}e.bindFramebuffer(r.FRAMEBUFFER,I),_t(E)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,X,K,nt.__webglTexture,0,ve(E)):(K===r.TEXTURE_2D||K>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,X,K,nt.__webglTexture,q),e.bindFramebuffer(r.FRAMEBUFFER,null)}function Pt(I,E,V){if(r.bindRenderbuffer(r.RENDERBUFFER,I),E.depthBuffer){let X=E.depthTexture,K=X&&X.isDepthTexture?X.type:null,q=x(E.stencilBuffer,K),wt=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,st=ve(E);_t(E)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,st,q,E.width,E.height):V?r.renderbufferStorageMultisample(r.RENDERBUFFER,st,q,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,q,E.width,E.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,wt,r.RENDERBUFFER,I)}else{let X=E.textures;for(let K=0;K<X.length;K++){let q=X[K],wt=s.convert(q.format,q.colorSpace),st=s.convert(q.type),vt=v(q.internalFormat,wt,st,q.colorSpace),bt=ve(E);V&&_t(E)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,bt,vt,E.width,E.height):_t(E)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,bt,vt,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,vt,E.width,E.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Mt(I,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let X=n.get(E.depthTexture);X.__renderTarget=E,(!X.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),O(E.depthTexture,0);let K=X.__webglTexture,q=ve(E);if(E.depthTexture.format===js)_t(E)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,K,0,q):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,K,0);else if(E.depthTexture.format===or)_t(E)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,K,0,q):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Zt(I){let E=n.get(I),V=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let X=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),X){let K=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,X.removeEventListener("dispose",K)};X.addEventListener("dispose",K),E.__depthDisposeCallback=K}E.__boundDepthTexture=X}if(I.depthTexture&&!E.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let X=I.texture.mipmaps;X&&X.length>0?Mt(E.__webglFramebuffer[0],I):Mt(E.__webglFramebuffer,I)}else if(V){E.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(e.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[X]),E.__webglDepthbuffer[X]===void 0)E.__webglDepthbuffer[X]=r.createRenderbuffer(),Pt(E.__webglDepthbuffer[X],I,!1);else{let K=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,q=E.__webglDepthbuffer[X];r.bindRenderbuffer(r.RENDERBUFFER,q),r.framebufferRenderbuffer(r.FRAMEBUFFER,K,r.RENDERBUFFER,q)}}else{let X=I.texture.mipmaps;if(X&&X.length>0?e.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=r.createRenderbuffer(),Pt(E.__webglDepthbuffer,I,!1);else{let K=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,q=E.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,q),r.framebufferRenderbuffer(r.FRAMEBUFFER,K,r.RENDERBUFFER,q)}}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Ce(I,E,V){let X=n.get(I);E!==void 0&&pt(X.__webglFramebuffer,I,I.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),V!==void 0&&Zt(I)}function D(I){let E=I.texture,V=n.get(I),X=n.get(E);I.addEventListener("dispose",T);let K=I.textures,q=I.isWebGLCubeRenderTarget===!0,wt=K.length>1;if(wt||(X.__webglTexture===void 0&&(X.__webglTexture=r.createTexture()),X.__version=E.version,o.memory.textures++),q){V.__webglFramebuffer=[];for(let st=0;st<6;st++)if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer[st]=[];for(let vt=0;vt<E.mipmaps.length;vt++)V.__webglFramebuffer[st][vt]=r.createFramebuffer()}else V.__webglFramebuffer[st]=r.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer=[];for(let st=0;st<E.mipmaps.length;st++)V.__webglFramebuffer[st]=r.createFramebuffer()}else V.__webglFramebuffer=r.createFramebuffer();if(wt)for(let st=0,vt=K.length;st<vt;st++){let bt=n.get(K[st]);bt.__webglTexture===void 0&&(bt.__webglTexture=r.createTexture(),o.memory.textures++)}if(I.samples>0&&_t(I)===!1){V.__webglMultisampledFramebuffer=r.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let st=0;st<K.length;st++){let vt=K[st];V.__webglColorRenderbuffer[st]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,V.__webglColorRenderbuffer[st]);let bt=s.convert(vt.format,vt.colorSpace),nt=s.convert(vt.type),ut=v(vt.internalFormat,bt,nt,vt.colorSpace,I.isXRRenderTarget===!0),Ct=ve(I);r.renderbufferStorageMultisample(r.RENDERBUFFER,Ct,ut,I.width,I.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+st,r.RENDERBUFFER,V.__webglColorRenderbuffer[st])}r.bindRenderbuffer(r.RENDERBUFFER,null),I.depthBuffer&&(V.__webglDepthRenderbuffer=r.createRenderbuffer(),Pt(V.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(q){e.bindTexture(r.TEXTURE_CUBE_MAP,X.__webglTexture),zt(r.TEXTURE_CUBE_MAP,E);for(let st=0;st<6;st++)if(E.mipmaps&&E.mipmaps.length>0)for(let vt=0;vt<E.mipmaps.length;vt++)pt(V.__webglFramebuffer[st][vt],I,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+st,vt);else pt(V.__webglFramebuffer[st],I,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);m(E)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let st=0,vt=K.length;st<vt;st++){let bt=K[st],nt=n.get(bt),ut=r.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ut=I.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(ut,nt.__webglTexture),zt(ut,bt),pt(V.__webglFramebuffer,I,bt,r.COLOR_ATTACHMENT0+st,ut,0),m(bt)&&p(ut)}e.unbindTexture()}else{let st=r.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(st=I.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(st,X.__webglTexture),zt(st,E),E.mipmaps&&E.mipmaps.length>0)for(let vt=0;vt<E.mipmaps.length;vt++)pt(V.__webglFramebuffer[vt],I,E,r.COLOR_ATTACHMENT0,st,vt);else pt(V.__webglFramebuffer,I,E,r.COLOR_ATTACHMENT0,st,0);m(E)&&p(st),e.unbindTexture()}I.depthBuffer&&Zt(I)}function _e(I){let E=I.textures;for(let V=0,X=E.length;V<X;V++){let K=E[V];if(m(K)){let q=_(I),wt=n.get(K).__webglTexture;e.bindTexture(q,wt),p(q),e.unbindTexture()}}}let kt=[],It=[];function yt(I){if(I.samples>0){if(_t(I)===!1){let E=I.textures,V=I.width,X=I.height,K=r.COLOR_BUFFER_BIT,q=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,wt=n.get(I),st=E.length>1;if(st)for(let bt=0;bt<E.length;bt++)e.bindFramebuffer(r.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+bt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,wt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+bt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer);let vt=I.texture.mipmaps;vt&&vt.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let bt=0;bt<E.length;bt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(K|=r.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(K|=r.STENCIL_BUFFER_BIT)),st){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,wt.__webglColorRenderbuffer[bt]);let nt=n.get(E[bt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,nt,0)}r.blitFramebuffer(0,0,V,X,0,0,V,X,K,r.NEAREST),c===!0&&(kt.length=0,It.length=0,kt.push(r.COLOR_ATTACHMENT0+bt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(kt.push(q),It.push(q),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,It)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,kt))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),st)for(let bt=0;bt<E.length;bt++){e.bindFramebuffer(r.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+bt,r.RENDERBUFFER,wt.__webglColorRenderbuffer[bt]);let nt=n.get(E[bt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,wt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+bt,r.TEXTURE_2D,nt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let E=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[E])}}}function ve(I){return Math.min(i.maxSamples,I.samples)}function _t(I){let E=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Gt(I){let E=o.render.frame;h.get(I)!==E&&(h.set(I,E),I.update())}function Ne(I,E){let V=I.colorSpace,X=I.format,K=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||V!==di&&V!==yi&&(jt.getTransfer(V)===oe?(X!==Ke||K!==Jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),E}function Ee(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=P,this.setTexture2D=O,this.setTexture2DArray=k,this.setTexture3D=Z,this.setTextureCube=H,this.rebindTextures=Ce,this.setupRenderTarget=D,this.updateRenderTargetMipmap=_e,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=_t}function q1(r,t){function e(n,i=yi){let s,o=jt.getTransfer(i);if(n===Jn)return r.UNSIGNED_BYTE;if(n===Ga)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Wa)return r.UNSIGNED_SHORT_5_5_5_1;if(n===fh)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===dh)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===hh)return r.BYTE;if(n===uh)return r.SHORT;if(n===sr)return r.UNSIGNED_SHORT;if(n===Ha)return r.INT;if(n===Kn)return r.UNSIGNED_INT;if(n===nn)return r.FLOAT;if(n===Hi)return r.HALF_FLOAT;if(n===ph)return r.ALPHA;if(n===mh)return r.RGB;if(n===Ke)return r.RGBA;if(n===js)return r.DEPTH_COMPONENT;if(n===or)return r.DEPTH_STENCIL;if(n===qa)return r.RED;if(n===Xa)return r.RED_INTEGER;if(n===gh)return r.RG;if(n===Ya)return r.RG_INTEGER;if(n===Za)return r.RGBA_INTEGER;if(n===lo||n===ho||n===uo||n===fo)if(o===oe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===lo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ho)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===uo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===lo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ho)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===uo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$a||n===Ja||n===Ka||n===ja)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===$a)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ja)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ka)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ja)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Qa||n===tc||n===ec)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Qa||n===tc)return o===oe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ec)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===cc||n===lc||n===hc||n===uc||n===fc||n===dc||n===pc||n===mc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===nc)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ic)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===sc)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===rc)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===oc)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ac)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===cc)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===lc)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===hc)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===uc)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fc)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===dc)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===pc)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===mc)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===gc||n===xc||n===yc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===gc)return o===oe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_c||n===vc||n===Mc||n===bc)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===_c)return s.COMPRESSED_RED_RGTC1_EXT;if(n===vc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Mc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===rr?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}var X1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Y1=`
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

}`,Uh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new io(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Be({vertexShader:X1,fragmentShader:Y1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new fe(new Yn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fh=class extends pi{constructor(t,e){super();let n=this,i=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,y=typeof XRWebGLBinding<"u",m=new Uh,p={},_=e.getContextAttributes(),v=null,x=null,M=[],w=[],T=new At,R=null,S=new Fe;S.viewport=new ge;let b=new Fe;b.viewport=new ge;let C=[S,b],P=new Ia,N=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let J=M[Y];return J===void 0&&(J=new nr,M[Y]=J),J.getTargetRaySpace()},this.getControllerGrip=function(Y){let J=M[Y];return J===void 0&&(J=new nr,M[Y]=J),J.getGripSpace()},this.getHand=function(Y){let J=M[Y];return J===void 0&&(J=new nr,M[Y]=J),J.getHandSpace()};function O(Y){let J=w.indexOf(Y.inputSource);if(J===-1)return;let pt=M[J];pt!==void 0&&(pt.update(Y.inputSource,Y.frame,l||o),pt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function k(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",Z);for(let Y=0;Y<M.length;Y++){let J=w[Y];J!==null&&(w[Y]=null,M[Y].disconnect(J))}N=null,U=null,m.reset();for(let Y in p)delete p[Y];t.setRenderTarget(v),d=null,f=null,u=null,i=null,x=null,Xt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(v=t.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",k),i.addEventListener("inputsourceschange",Z),_.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(T),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,Pt=null,Mt=null;_.depth&&(Mt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=_.stencil?or:js,Pt=_.stencil?rr:Kn);let Zt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(Zt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new yn(f.textureWidth,f.textureHeight,{format:Ke,type:Jn,depthTexture:new ds(f.textureWidth,f.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let pt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,e,pt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new yn(d.framebufferWidth,d.framebufferHeight,{format:Ke,type:Jn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),Xt.setContext(i),Xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(Y){for(let J=0;J<Y.removed.length;J++){let pt=Y.removed[J],Pt=w.indexOf(pt);Pt>=0&&(w[Pt]=null,M[Pt].disconnect(pt))}for(let J=0;J<Y.added.length;J++){let pt=Y.added[J],Pt=w.indexOf(pt);if(Pt===-1){for(let Zt=0;Zt<M.length;Zt++)if(Zt>=w.length){w.push(pt),Pt=Zt;break}else if(w[Zt]===null){w[Zt]=pt,Pt=Zt;break}if(Pt===-1)break}let Mt=M[Pt];Mt&&Mt.connect(pt)}}let H=new L,et=new L;function lt(Y,J,pt){H.setFromMatrixPosition(J.matrixWorld),et.setFromMatrixPosition(pt.matrixWorld);let Pt=H.distanceTo(et),Mt=J.projectionMatrix.elements,Zt=pt.projectionMatrix.elements,Ce=Mt[14]/(Mt[10]-1),D=Mt[14]/(Mt[10]+1),_e=(Mt[9]+1)/Mt[5],kt=(Mt[9]-1)/Mt[5],It=(Mt[8]-1)/Mt[0],yt=(Zt[8]+1)/Zt[0],ve=Ce*It,_t=Ce*yt,Gt=Pt/(-It+yt),Ne=Gt*-It;if(J.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Ne),Y.translateZ(Gt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Mt[10]===-1)Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let Ee=Ce+Gt,I=D+Gt,E=ve-Ne,V=_t+(Pt-Ne),X=_e*D/I*Ee,K=kt*D/I*Ee;Y.projectionMatrix.makePerspective(E,V,X,K,Ee,I),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ft(Y,J){J===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(J.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let J=Y.near,pt=Y.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(pt=m.depthFar)),P.near=b.near=S.near=J,P.far=b.far=S.far=pt,(N!==P.near||U!==P.far)&&(i.updateRenderState({depthNear:P.near,depthFar:P.far}),N=P.near,U=P.far),P.layers.mask=Y.layers.mask|6,S.layers.mask=P.layers.mask&3,b.layers.mask=P.layers.mask&5;let Pt=Y.parent,Mt=P.cameras;ft(P,Pt);for(let Zt=0;Zt<Mt.length;Zt++)ft(Mt[Zt],Pt);Mt.length===2?lt(P,S,b):P.projectionMatrix.copy(S.projectionMatrix),zt(Y,P,Pt)};function zt(Y,J,pt){pt===null?Y.matrix.copy(J.matrixWorld):(Y.matrix.copy(pt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(J.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=fa*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Y){c=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(Y){return p[Y]};let Qt=null;function he(Y,J){if(h=J.getViewerPose(l||o),g=J,h!==null){let pt=h.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let Pt=!1;pt.length!==P.cameras.length&&(P.cameras.length=0,Pt=!0);for(let D=0;D<pt.length;D++){let _e=pt[D],kt=null;if(d!==null)kt=d.getViewport(_e);else{let yt=u.getViewSubImage(f,_e);kt=yt.viewport,D===0&&(t.setRenderTargetTextures(x,yt.colorTexture,yt.depthStencilTexture),t.setRenderTarget(x))}let It=C[D];It===void 0&&(It=new Fe,It.layers.enable(D),It.viewport=new ge,C[D]=It),It.matrix.fromArray(_e.transform.matrix),It.matrix.decompose(It.position,It.quaternion,It.scale),It.projectionMatrix.fromArray(_e.projectionMatrix),It.projectionMatrixInverse.copy(It.projectionMatrix).invert(),It.viewport.set(kt.x,kt.y,kt.width,kt.height),D===0&&(P.matrix.copy(It.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Pt===!0&&P.cameras.push(It)}let Mt=i.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let D=u.getDepthInformation(pt[0]);D&&D.isValid&&D.texture&&m.init(D,i.renderState)}if(Mt&&Mt.includes("camera-access")&&y){t.state.unbindTexture(),u=n.getBinding();for(let D=0;D<pt.length;D++){let _e=pt[D].camera;if(_e){let kt=p[_e];kt||(kt=new io,p[_e]=kt);let It=u.getCameraImage(_e);kt.sourceTexture=It}}}}for(let pt=0;pt<M.length;pt++){let Pt=w[pt],Mt=M[pt];Pt!==null&&Mt!==void 0&&Mt.update(Pt,J,l||o)}Qt&&Qt(Y,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),g=null}let Xt=new md;Xt.setAnimationLoop(he),this.setAnimationLoop=function(Y){Qt=Y},this.dispose=function(){}}},_s=new cn,Z1=new Nt;function $1(r,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,_h(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,_,v,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,x)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),y(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,_,v):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ge&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ge&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=t.get(p),v=_.envMap,x=_.envMapRotation;v&&(m.envMap.value=v,_s.copy(x),_s.x*=-1,_s.y*=-1,_s.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(_s.y*=-1,_s.z*=-1),m.envMapRotation.value.setFromMatrix4(Z1.makeRotationFromEuler(_s)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,_,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ge&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let _=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function J1(r,t,e,n){let i={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,v){let x=v.program;n.uniformBlockBinding(_,x)}function l(_,v){let x=i[_.id];x===void 0&&(g(_),x=h(_),i[_.id]=x,_.addEventListener("dispose",m));let M=v.program;n.updateUBOMapping(_,M);let w=t.render.frame;s[_.id]!==w&&(f(_),s[_.id]=w)}function h(_){let v=u();_.__bindingPointIndex=v;let x=r.createBuffer(),M=_.__size,w=_.usage;return r.bindBuffer(r.UNIFORM_BUFFER,x),r.bufferData(r.UNIFORM_BUFFER,M,w),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,v,x),x}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let v=i[_.id],x=_.uniforms,M=_.__cache;r.bindBuffer(r.UNIFORM_BUFFER,v);for(let w=0,T=x.length;w<T;w++){let R=Array.isArray(x[w])?x[w]:[x[w]];for(let S=0,b=R.length;S<b;S++){let C=R[S];if(d(C,w,S,M)===!0){let P=C.__offset,N=Array.isArray(C.value)?C.value:[C.value],U=0;for(let O=0;O<N.length;O++){let k=N[O],Z=y(k);typeof k=="number"||typeof k=="boolean"?(C.__data[0]=k,r.bufferSubData(r.UNIFORM_BUFFER,P+U,C.__data)):k.isMatrix3?(C.__data[0]=k.elements[0],C.__data[1]=k.elements[1],C.__data[2]=k.elements[2],C.__data[3]=0,C.__data[4]=k.elements[3],C.__data[5]=k.elements[4],C.__data[6]=k.elements[5],C.__data[7]=0,C.__data[8]=k.elements[6],C.__data[9]=k.elements[7],C.__data[10]=k.elements[8],C.__data[11]=0):(k.toArray(C.__data,U),U+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,P,C.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(_,v,x,M){let w=_.value,T=v+"_"+x;if(M[T]===void 0)return typeof w=="number"||typeof w=="boolean"?M[T]=w:M[T]=w.clone(),!0;{let R=M[T];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return M[T]=w,!0}else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function g(_){let v=_.uniforms,x=0,M=16;for(let T=0,R=v.length;T<R;T++){let S=Array.isArray(v[T])?v[T]:[v[T]];for(let b=0,C=S.length;b<C;b++){let P=S[b],N=Array.isArray(P.value)?P.value:[P.value];for(let U=0,O=N.length;U<O;U++){let k=N[U],Z=y(k),H=x%M,et=H%Z.boundary,lt=H+et;x+=et,lt!==0&&M-lt<Z.storage&&(x+=M-lt),P.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=x,x+=Z.storage}}}let w=x%M;return w>0&&(x+=M-w),_.__size=x,_.__cache={},this}function y(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function m(_){let v=_.target;v.removeEventListener("dispose",m);let x=o.indexOf(v.__bindingPointIndex);o.splice(x,1),r.deleteBuffer(i[v.id]),delete i[v.id],delete s[v.id]}function p(){for(let _ in i)r.deleteBuffer(i[_]);o=[],i={},s={}}return{bind:c,update:l,dispose:p}}var Ac=class{constructor(t={}){let{canvas:e=Vf(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),y=new Int32Array(4),m=null,p=null,_=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,M=!1;this._outputColorSpace=gn;let w=0,T=0,R=null,S=-1,b=null,C=new ge,P=new ge,N=null,U=new Jt(0),O=0,k=e.width,Z=e.height,H=1,et=null,lt=null,ft=new ge(0,0,k,Z),zt=new ge(0,0,k,Z),Qt=!1,he=new eo,Xt=!1,Y=!1,J=new Nt,pt=new L,Pt=new ge,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Zt=!1;function Ce(){return R===null?H:1}let D=n;function _e(A,z){return e.getContext(A,z)}try{let A={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",Q,!1),D===null){let z="webgl2";if(D=_e(z,A),D===null)throw _e(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let kt,It,yt,ve,_t,Gt,Ne,Ee,I,E,V,X,K,q,wt,st,vt,bt,nt,ut,Ct,St,ct,Ht;function F(){kt=new px(D),kt.init(),St=new q1(D,kt),It=new ax(D,kt,t,St),yt=new G1(D,kt),It.reversedDepthBuffer&&f&&yt.buffers.depth.setReversed(!0),ve=new xx(D),_t=new P1,Gt=new W1(D,kt,yt,_t,It,St,ve),Ne=new lx(x),Ee=new dx(x),I=new Sm(D),ct=new rx(D,I),E=new mx(D,I,ve,ct),V=new _x(D,E,I,ve),nt=new yx(D,It,Gt),st=new cx(_t),X=new C1(x,Ne,Ee,kt,It,ct,st),K=new $1(x,_t),q=new L1,wt=new B1(kt),bt=new sx(x,Ne,Ee,yt,V,d,c),vt=new V1(x,V,It),Ht=new J1(D,ve,It,yt),ut=new ox(D,kt,ve),Ct=new gx(D,kt,ve),ve.programs=X.programs,x.capabilities=It,x.extensions=kt,x.properties=_t,x.renderLists=q,x.shadowMap=vt,x.state=yt,x.info=ve}F();let it=new Fh(x,D);this.xr=it,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let A=kt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=kt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(A){A!==void 0&&(H=A,this.setSize(k,Z,!1))},this.getSize=function(A){return A.set(k,Z)},this.setSize=function(A,z,G=!0){if(it.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=A,Z=z,e.width=Math.floor(A*H),e.height=Math.floor(z*H),G===!0&&(e.style.width=A+"px",e.style.height=z+"px"),this.setViewport(0,0,A,z)},this.getDrawingBufferSize=function(A){return A.set(k*H,Z*H).floor()},this.setDrawingBufferSize=function(A,z,G){k=A,Z=z,H=G,e.width=Math.floor(A*G),e.height=Math.floor(z*G),this.setViewport(0,0,A,z)},this.getCurrentViewport=function(A){return A.copy(C)},this.getViewport=function(A){return A.copy(ft)},this.setViewport=function(A,z,G,W){A.isVector4?ft.set(A.x,A.y,A.z,A.w):ft.set(A,z,G,W),yt.viewport(C.copy(ft).multiplyScalar(H).round())},this.getScissor=function(A){return A.copy(zt)},this.setScissor=function(A,z,G,W){A.isVector4?zt.set(A.x,A.y,A.z,A.w):zt.set(A,z,G,W),yt.scissor(P.copy(zt).multiplyScalar(H).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(A){yt.setScissorTest(Qt=A)},this.setOpaqueSort=function(A){et=A},this.setTransparentSort=function(A){lt=A},this.getClearColor=function(A){return A.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(A=!0,z=!0,G=!0){let W=0;if(A){let B=!1;if(R!==null){let tt=R.texture.format;B=tt===Za||tt===Ya||tt===Xa}if(B){let tt=R.texture.type,ht=tt===Jn||tt===Kn||tt===sr||tt===rr||tt===Ga||tt===Wa,gt=bt.getClearColor(),dt=bt.getClearAlpha(),Rt=gt.r,Lt=gt.g,Tt=gt.b;ht?(g[0]=Rt,g[1]=Lt,g[2]=Tt,g[3]=dt,D.clearBufferuiv(D.COLOR,0,g)):(y[0]=Rt,y[1]=Lt,y[2]=Tt,y[3]=dt,D.clearBufferiv(D.COLOR,0,y))}else W|=D.COLOR_BUFFER_BIT}z&&(W|=D.DEPTH_BUFFER_BIT),G&&(W|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",Q,!1),bt.dispose(),q.dispose(),wt.dispose(),_t.dispose(),Ne.dispose(),Ee.dispose(),V.dispose(),ct.dispose(),Ht.dispose(),X.dispose(),it.dispose(),it.removeEventListener("sessionstart",Xn),it.removeEventListener("sessionend",wu),es.stop()};function ot(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let A=ve.autoReset,z=vt.enabled,G=vt.autoUpdate,W=vt.needsUpdate,B=vt.type;F(),ve.autoReset=A,vt.enabled=z,vt.autoUpdate=G,vt.needsUpdate=W,vt.type=B}function Q(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function $(A){let z=A.target;z.removeEventListener("dispose",$),xt(z)}function xt(A){Bt(A),_t.remove(A)}function Bt(A){let z=_t.get(A).programs;z!==void 0&&(z.forEach(function(G){X.releaseProgram(G)}),A.isShaderMaterial&&X.releaseShaderCache(A))}this.renderBufferDirect=function(A,z,G,W,B,tt){z===null&&(z=Mt);let ht=B.isMesh&&B.matrixWorld.determinant()<0,gt=Fp(A,z,G,W,B);yt.setMaterial(W,ht);let dt=G.index,Rt=1;if(W.wireframe===!0){if(dt=E.getWireframeAttribute(G),dt===void 0)return;Rt=2}let Lt=G.drawRange,Tt=G.attributes.position,$t=Lt.start*Rt,ce=(Lt.start+Lt.count)*Rt;tt!==null&&($t=Math.max($t,tt.start*Rt),ce=Math.min(ce,(tt.start+tt.count)*Rt)),dt!==null?($t=Math.max($t,0),ce=Math.min(ce,dt.count)):Tt!=null&&($t=Math.max($t,0),ce=Math.min(ce,Tt.count));let we=ce-$t;if(we<0||we===1/0)return;ct.setup(B,W,gt,G,dt);let xe,ue=ut;if(dt!==null&&(xe=I.get(dt),ue=Ct,ue.setIndex(xe)),B.isMesh)W.wireframe===!0?(yt.setLineWidth(W.wireframeLinewidth*Ce()),ue.setMode(D.LINES)):ue.setMode(D.TRIANGLES);else if(B.isLine){let Et=W.linewidth;Et===void 0&&(Et=1),yt.setLineWidth(Et*Ce()),B.isLineSegments?ue.setMode(D.LINES):B.isLineLoop?ue.setMode(D.LINE_LOOP):ue.setMode(D.LINE_STRIP)}else B.isPoints?ue.setMode(D.POINTS):B.isSprite&&ue.setMode(D.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Qs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ue.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(kt.get("WEBGL_multi_draw"))ue.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Et=B._multiDrawStarts,be=B._multiDrawCounts,te=B._multiDrawCount,fn=dt?I.get(dt).bytesPerElement:1,Ns=_t.get(W).currentProgram.getUniforms();for(let dn=0;dn<te;dn++)Ns.setValue(D,"_gl_DrawID",dn),ue.render(Et[dn]/fn,be[dn])}else if(B.isInstancedMesh)ue.renderInstances($t,we,B.count);else if(G.isInstancedBufferGeometry){let Et=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,be=Math.min(G.instanceCount,Et);ue.renderInstances($t,we,be)}else ue.render($t,we)};function me(A,z,G){A.transparent===!0&&A.side===Ae&&A.forceSinglePass===!1?(A.side=Ge,A.needsUpdate=!0,Bo(A,z,G),A.side=Rn,A.needsUpdate=!0,Bo(A,z,G),A.side=Ae):Bo(A,z,G)}this.compile=function(A,z,G=null){G===null&&(G=A),p=wt.get(G),p.init(z),v.push(p),G.traverseVisible(function(B){B.isLight&&B.layers.test(z.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),A!==G&&A.traverseVisible(function(B){B.isLight&&B.layers.test(z.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let W=new Set;return A.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let tt=B.material;if(tt)if(Array.isArray(tt))for(let ht=0;ht<tt.length;ht++){let gt=tt[ht];me(gt,G,B),W.add(gt)}else me(tt,G,B),W.add(tt)}),p=v.pop(),W},this.compileAsync=function(A,z,G=null){let W=this.compile(A,z,G);return new Promise(B=>{function tt(){if(W.forEach(function(ht){_t.get(ht).currentProgram.isReady()&&W.delete(ht)}),W.size===0){B(A);return}setTimeout(tt,10)}kt.get("KHR_parallel_shader_compile")!==null?tt():setTimeout(tt,10)})};let se=null;function oi(A){se&&se(A)}function Xn(){es.stop()}function wu(){es.start()}let es=new md;es.setAnimationLoop(oi),typeof self<"u"&&es.setContext(self),this.setAnimationLoop=function(A){se=A,it.setAnimationLoop(A),A===null?es.stop():es.start()},it.addEventListener("sessionstart",Xn),it.addEventListener("sessionend",wu),this.render=function(A,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(z),z=it.getCamera()),A.isScene===!0&&A.onBeforeRender(x,A,z,R),p=wt.get(A,v.length),p.init(z),v.push(p),J.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),he.setFromProjectionMatrix(J,Bn,z.reversedDepth),Y=this.localClippingEnabled,Xt=st.init(this.clippingPlanes,Y),m=q.get(A,_.length),m.init(),_.push(m),it.enabled===!0&&it.isPresenting===!0){let tt=x.xr.getDepthSensingMesh();tt!==null&&Tl(tt,z,-1/0,x.sortObjects)}Tl(A,z,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(et,lt),Zt=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Zt&&bt.addToRenderList(m,A),this.info.render.frame++,Xt===!0&&st.beginShadows();let G=p.state.shadowsArray;vt.render(G,A,z),Xt===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=m.opaque,B=m.transmissive;if(p.setupLights(),z.isArrayCamera){let tt=z.cameras;if(B.length>0)for(let ht=0,gt=tt.length;ht<gt;ht++){let dt=tt[ht];Eu(W,B,A,dt)}Zt&&bt.render(A);for(let ht=0,gt=tt.length;ht<gt;ht++){let dt=tt[ht];Tu(m,A,dt,dt.viewport)}}else B.length>0&&Eu(W,B,A,z),Zt&&bt.render(A),Tu(m,A,z);R!==null&&T===0&&(Gt.updateMultisampleRenderTarget(R),Gt.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(x,A,z),ct.resetDefaultState(),S=-1,b=null,v.pop(),v.length>0?(p=v[v.length-1],Xt===!0&&st.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Tl(A,z,G,W){if(A.visible===!1)return;if(A.layers.test(z.layers)){if(A.isGroup)G=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(z);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||he.intersectsSprite(A)){W&&Pt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(J);let ht=V.update(A),gt=A.material;gt.visible&&m.push(A,ht,gt,G,Pt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||he.intersectsObject(A))){let ht=V.update(A),gt=A.material;if(W&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Pt.copy(A.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),Pt.copy(ht.boundingSphere.center)),Pt.applyMatrix4(A.matrixWorld).applyMatrix4(J)),Array.isArray(gt)){let dt=ht.groups;for(let Rt=0,Lt=dt.length;Rt<Lt;Rt++){let Tt=dt[Rt],$t=gt[Tt.materialIndex];$t&&$t.visible&&m.push(A,ht,$t,G,Pt.z,Tt)}}else gt.visible&&m.push(A,ht,gt,G,Pt.z,null)}}let tt=A.children;for(let ht=0,gt=tt.length;ht<gt;ht++)Tl(tt[ht],z,G,W)}function Tu(A,z,G,W){let B=A.opaque,tt=A.transmissive,ht=A.transparent;p.setupLightsView(G),Xt===!0&&st.setGlobalState(x.clippingPlanes,G),W&&yt.viewport(C.copy(W)),B.length>0&&zo(B,z,G),tt.length>0&&zo(tt,z,G),ht.length>0&&zo(ht,z,G),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function Eu(A,z,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new yn(1,1,{generateMipmaps:!0,type:kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float")?Hi:Jn,minFilter:$n,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:jt.workingColorSpace}));let tt=p.state.transmissionRenderTarget[W.id],ht=W.viewport||C;tt.setSize(ht.z*x.transmissionResolutionScale,ht.w*x.transmissionResolutionScale);let gt=x.getRenderTarget(),dt=x.getActiveCubeFace(),Rt=x.getActiveMipmapLevel();x.setRenderTarget(tt),x.getClearColor(U),O=x.getClearAlpha(),O<1&&x.setClearColor(16777215,.5),x.clear(),Zt&&bt.render(G);let Lt=x.toneMapping;x.toneMapping=xi;let Tt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),Xt===!0&&st.setGlobalState(x.clippingPlanes,W),zo(A,G,W),Gt.updateMultisampleRenderTarget(tt),Gt.updateRenderTargetMipmap(tt),kt.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let ce=0,we=z.length;ce<we;ce++){let xe=z[ce],ue=xe.object,Et=xe.geometry,be=xe.material,te=xe.group;if(be.side===Ae&&ue.layers.test(W.layers)){let fn=be.side;be.side=Ge,be.needsUpdate=!0,Au(ue,G,W,Et,be,te),be.side=fn,be.needsUpdate=!0,$t=!0}}$t===!0&&(Gt.updateMultisampleRenderTarget(tt),Gt.updateRenderTargetMipmap(tt))}x.setRenderTarget(gt,dt,Rt),x.setClearColor(U,O),Tt!==void 0&&(W.viewport=Tt),x.toneMapping=Lt}function zo(A,z,G){let W=z.isScene===!0?z.overrideMaterial:null;for(let B=0,tt=A.length;B<tt;B++){let ht=A[B],gt=ht.object,dt=ht.geometry,Rt=ht.group,Lt=ht.material;Lt.allowOverride===!0&&W!==null&&(Lt=W),gt.layers.test(G.layers)&&Au(gt,z,G,dt,Lt,Rt)}}function Au(A,z,G,W,B,tt){A.onBeforeRender(x,z,G,W,B,tt),A.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),B.onBeforeRender(x,z,G,W,A,tt),B.transparent===!0&&B.side===Ae&&B.forceSinglePass===!1?(B.side=Ge,B.needsUpdate=!0,x.renderBufferDirect(G,z,W,B,A,tt),B.side=Rn,B.needsUpdate=!0,x.renderBufferDirect(G,z,W,B,A,tt),B.side=Ae):x.renderBufferDirect(G,z,W,B,A,tt),A.onAfterRender(x,z,G,W,B,tt)}function Bo(A,z,G){z.isScene!==!0&&(z=Mt);let W=_t.get(A),B=p.state.lights,tt=p.state.shadowsArray,ht=B.state.version,gt=X.getParameters(A,B.state,tt,z,G),dt=X.getProgramCacheKey(gt),Rt=W.programs;W.environment=A.isMeshStandardMaterial?z.environment:null,W.fog=z.fog,W.envMap=(A.isMeshStandardMaterial?Ee:Ne).get(A.envMap||W.environment),W.envMapRotation=W.environment!==null&&A.envMap===null?z.environmentRotation:A.envMapRotation,Rt===void 0&&(A.addEventListener("dispose",$),Rt=new Map,W.programs=Rt);let Lt=Rt.get(dt);if(Lt!==void 0){if(W.currentProgram===Lt&&W.lightsStateVersion===ht)return Cu(A,gt),Lt}else gt.uniforms=X.getUniforms(A),A.onBeforeCompile(gt,x),Lt=X.acquireProgram(gt,dt),Rt.set(dt,Lt),W.uniforms=gt.uniforms;let Tt=W.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Tt.clippingPlanes=st.uniform),Cu(A,gt),W.needsLights=Bp(A),W.lightsStateVersion=ht,W.needsLights&&(Tt.ambientLightColor.value=B.state.ambient,Tt.lightProbe.value=B.state.probe,Tt.directionalLights.value=B.state.directional,Tt.directionalLightShadows.value=B.state.directionalShadow,Tt.spotLights.value=B.state.spot,Tt.spotLightShadows.value=B.state.spotShadow,Tt.rectAreaLights.value=B.state.rectArea,Tt.ltc_1.value=B.state.rectAreaLTC1,Tt.ltc_2.value=B.state.rectAreaLTC2,Tt.pointLights.value=B.state.point,Tt.pointLightShadows.value=B.state.pointShadow,Tt.hemisphereLights.value=B.state.hemi,Tt.directionalShadowMap.value=B.state.directionalShadowMap,Tt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Tt.spotShadowMap.value=B.state.spotShadowMap,Tt.spotLightMatrix.value=B.state.spotLightMatrix,Tt.spotLightMap.value=B.state.spotLightMap,Tt.pointShadowMap.value=B.state.pointShadowMap,Tt.pointShadowMatrix.value=B.state.pointShadowMatrix),W.currentProgram=Lt,W.uniformsList=null,Lt}function Ru(A){if(A.uniformsList===null){let z=A.currentProgram.getUniforms();A.uniformsList=lr.seqWithValue(z.seq,A.uniforms)}return A.uniformsList}function Cu(A,z){let G=_t.get(A);G.outputColorSpace=z.outputColorSpace,G.batching=z.batching,G.batchingColor=z.batchingColor,G.instancing=z.instancing,G.instancingColor=z.instancingColor,G.instancingMorph=z.instancingMorph,G.skinning=z.skinning,G.morphTargets=z.morphTargets,G.morphNormals=z.morphNormals,G.morphColors=z.morphColors,G.morphTargetsCount=z.morphTargetsCount,G.numClippingPlanes=z.numClippingPlanes,G.numIntersection=z.numClipIntersection,G.vertexAlphas=z.vertexAlphas,G.vertexTangents=z.vertexTangents,G.toneMapping=z.toneMapping}function Fp(A,z,G,W,B){z.isScene!==!0&&(z=Mt),Gt.resetTextureUnits();let tt=z.fog,ht=W.isMeshStandardMaterial?z.environment:null,gt=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:di,dt=(W.isMeshStandardMaterial?Ee:Ne).get(W.envMap||ht),Rt=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Lt=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Tt=!!G.morphAttributes.position,$t=!!G.morphAttributes.normal,ce=!!G.morphAttributes.color,we=xi;W.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(we=x.toneMapping);let xe=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ue=xe!==void 0?xe.length:0,Et=_t.get(W),be=p.state.lights;if(Xt===!0&&(Y===!0||A!==b)){let en=A===b&&W.id===S;st.setState(W,A,en)}let te=!1;W.version===Et.__version?(Et.needsLights&&Et.lightsStateVersion!==be.state.version||Et.outputColorSpace!==gt||B.isBatchedMesh&&Et.batching===!1||!B.isBatchedMesh&&Et.batching===!0||B.isBatchedMesh&&Et.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Et.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Et.instancing===!1||!B.isInstancedMesh&&Et.instancing===!0||B.isSkinnedMesh&&Et.skinning===!1||!B.isSkinnedMesh&&Et.skinning===!0||B.isInstancedMesh&&Et.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Et.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Et.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Et.instancingMorph===!1&&B.morphTexture!==null||Et.envMap!==dt||W.fog===!0&&Et.fog!==tt||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==st.numPlanes||Et.numIntersection!==st.numIntersection)||Et.vertexAlphas!==Rt||Et.vertexTangents!==Lt||Et.morphTargets!==Tt||Et.morphNormals!==$t||Et.morphColors!==ce||Et.toneMapping!==we||Et.morphTargetsCount!==ue)&&(te=!0):(te=!0,Et.__version=W.version);let fn=Et.currentProgram;te===!0&&(fn=Bo(W,z,B));let Ns=!1,dn=!1,Fr=!1,Se=fn.getUniforms(),Tn=Et.uniforms;if(yt.useProgram(fn.program)&&(Ns=!0,dn=!0,Fr=!0),W.id!==S&&(S=W.id,dn=!0),Ns||b!==A){yt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Se.setValue(D,"projectionMatrix",A.projectionMatrix),Se.setValue(D,"viewMatrix",A.matrixWorldInverse);let rn=Se.map.cameraPosition;rn!==void 0&&rn.setValue(D,pt.setFromMatrixPosition(A.matrixWorld)),It.logarithmicDepthBuffer&&Se.setValue(D,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Se.setValue(D,"isOrthographic",A.isOrthographicCamera===!0),b!==A&&(b=A,dn=!0,Fr=!0)}if(B.isSkinnedMesh){Se.setOptional(D,B,"bindMatrix"),Se.setOptional(D,B,"bindMatrixInverse");let en=B.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),Se.setValue(D,"boneTexture",en.boneTexture,Gt))}B.isBatchedMesh&&(Se.setOptional(D,B,"batchingTexture"),Se.setValue(D,"batchingTexture",B._matricesTexture,Gt),Se.setOptional(D,B,"batchingIdTexture"),Se.setValue(D,"batchingIdTexture",B._indirectTexture,Gt),Se.setOptional(D,B,"batchingColorTexture"),B._colorsTexture!==null&&Se.setValue(D,"batchingColorTexture",B._colorsTexture,Gt));let En=G.morphAttributes;if((En.position!==void 0||En.normal!==void 0||En.color!==void 0)&&nt.update(B,G,fn),(dn||Et.receiveShadow!==B.receiveShadow)&&(Et.receiveShadow=B.receiveShadow,Se.setValue(D,"receiveShadow",B.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Tn.envMap.value=dt,Tn.flipEnvMap.value=dt.isCubeTexture&&dt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&z.environment!==null&&(Tn.envMapIntensity.value=z.environmentIntensity),dn&&(Se.setValue(D,"toneMappingExposure",x.toneMappingExposure),Et.needsLights&&zp(Tn,Fr),tt&&W.fog===!0&&K.refreshFogUniforms(Tn,tt),K.refreshMaterialUniforms(Tn,W,H,Z,p.state.transmissionRenderTarget[A.id]),lr.upload(D,Ru(Et),Tn,Gt)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(lr.upload(D,Ru(Et),Tn,Gt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Se.setValue(D,"center",B.center),Se.setValue(D,"modelViewMatrix",B.modelViewMatrix),Se.setValue(D,"normalMatrix",B.normalMatrix),Se.setValue(D,"modelMatrix",B.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let en=W.uniformsGroups;for(let rn=0,El=en.length;rn<El;rn++){let ns=en[rn];Ht.update(ns,fn),Ht.bind(ns,fn)}}return fn}function zp(A,z){A.ambientLightColor.needsUpdate=z,A.lightProbe.needsUpdate=z,A.directionalLights.needsUpdate=z,A.directionalLightShadows.needsUpdate=z,A.pointLights.needsUpdate=z,A.pointLightShadows.needsUpdate=z,A.spotLights.needsUpdate=z,A.spotLightShadows.needsUpdate=z,A.rectAreaLights.needsUpdate=z,A.hemisphereLights.needsUpdate=z}function Bp(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,z,G){let W=_t.get(A);W.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),_t.get(A.texture).__webglTexture=z,_t.get(A.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:G,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,z){let G=_t.get(A);G.__webglFramebuffer=z,G.__useDefaultFramebuffer=z===void 0};let Op=D.createFramebuffer();this.setRenderTarget=function(A,z=0,G=0){R=A,w=z,T=G;let W=!0,B=null,tt=!1,ht=!1;if(A){let dt=_t.get(A);if(dt.__useDefaultFramebuffer!==void 0)yt.bindFramebuffer(D.FRAMEBUFFER,null),W=!1;else if(dt.__webglFramebuffer===void 0)Gt.setupRenderTarget(A);else if(dt.__hasExternalTextures)Gt.rebindTextures(A,_t.get(A.texture).__webglTexture,_t.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Tt=A.depthTexture;if(dt.__boundDepthTexture!==Tt){if(Tt!==null&&_t.has(Tt)&&(A.width!==Tt.image.width||A.height!==Tt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(A)}}let Rt=A.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(ht=!0);let Lt=_t.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Lt[z])?B=Lt[z][G]:B=Lt[z],tt=!0):A.samples>0&&Gt.useMultisampledRTT(A)===!1?B=_t.get(A).__webglMultisampledFramebuffer:Array.isArray(Lt)?B=Lt[G]:B=Lt,C.copy(A.viewport),P.copy(A.scissor),N=A.scissorTest}else C.copy(ft).multiplyScalar(H).floor(),P.copy(zt).multiplyScalar(H).floor(),N=Qt;if(G!==0&&(B=Op),yt.bindFramebuffer(D.FRAMEBUFFER,B)&&W&&yt.drawBuffers(A,B),yt.viewport(C),yt.scissor(P),yt.setScissorTest(N),tt){let dt=_t.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+z,dt.__webglTexture,G)}else if(ht){let dt=z;for(let Rt=0;Rt<A.textures.length;Rt++){let Lt=_t.get(A.textures[Rt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Rt,Lt.__webglTexture,G,dt)}}else if(A!==null&&G!==0){let dt=_t.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,dt.__webglTexture,G)}S=-1},this.readRenderTargetPixels=function(A,z,G,W,B,tt,ht,gt=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let dt=_t.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ht!==void 0&&(dt=dt[ht]),dt){yt.bindFramebuffer(D.FRAMEBUFFER,dt);try{let Rt=A.textures[gt],Lt=Rt.format,Tt=Rt.type;if(!It.textureFormatReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!It.textureTypeReadable(Tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=A.width-W&&G>=0&&G<=A.height-B&&(A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+gt),D.readPixels(z,G,W,B,St.convert(Lt),St.convert(Tt),tt))}finally{let Rt=R!==null?_t.get(R).__webglFramebuffer:null;yt.bindFramebuffer(D.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(A,z,G,W,B,tt,ht,gt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let dt=_t.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ht!==void 0&&(dt=dt[ht]),dt)if(z>=0&&z<=A.width-W&&G>=0&&G<=A.height-B){yt.bindFramebuffer(D.FRAMEBUFFER,dt);let Rt=A.textures[gt],Lt=Rt.format,Tt=Rt.type;if(!It.textureFormatReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!It.textureTypeReadable(Tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $t=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,$t),D.bufferData(D.PIXEL_PACK_BUFFER,tt.byteLength,D.STREAM_READ),A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+gt),D.readPixels(z,G,W,B,St.convert(Lt),St.convert(Tt),0);let ce=R!==null?_t.get(R).__webglFramebuffer:null;yt.bindFramebuffer(D.FRAMEBUFFER,ce);let we=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Hf(D,we,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,$t),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,tt),D.deleteBuffer($t),D.deleteSync(we),tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,z=null,G=0){let W=Math.pow(2,-G),B=Math.floor(A.image.width*W),tt=Math.floor(A.image.height*W),ht=z!==null?z.x:0,gt=z!==null?z.y:0;Gt.setTexture2D(A,0),D.copyTexSubImage2D(D.TEXTURE_2D,G,0,0,ht,gt,B,tt),yt.unbindTexture()};let kp=D.createFramebuffer(),Vp=D.createFramebuffer();this.copyTextureToTexture=function(A,z,G=null,W=null,B=0,tt=null){tt===null&&(B!==0?(Qs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),tt=B,B=0):tt=0);let ht,gt,dt,Rt,Lt,Tt,$t,ce,we,xe=A.isCompressedTexture?A.mipmaps[tt]:A.image;if(G!==null)ht=G.max.x-G.min.x,gt=G.max.y-G.min.y,dt=G.isBox3?G.max.z-G.min.z:1,Rt=G.min.x,Lt=G.min.y,Tt=G.isBox3?G.min.z:0;else{let En=Math.pow(2,-B);ht=Math.floor(xe.width*En),gt=Math.floor(xe.height*En),A.isDataArrayTexture?dt=xe.depth:A.isData3DTexture?dt=Math.floor(xe.depth*En):dt=1,Rt=0,Lt=0,Tt=0}W!==null?($t=W.x,ce=W.y,we=W.z):($t=0,ce=0,we=0);let ue=St.convert(z.format),Et=St.convert(z.type),be;z.isData3DTexture?(Gt.setTexture3D(z,0),be=D.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Gt.setTexture2DArray(z,0),be=D.TEXTURE_2D_ARRAY):(Gt.setTexture2D(z,0),be=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,z.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,z.unpackAlignment);let te=D.getParameter(D.UNPACK_ROW_LENGTH),fn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Ns=D.getParameter(D.UNPACK_SKIP_PIXELS),dn=D.getParameter(D.UNPACK_SKIP_ROWS),Fr=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,xe.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,xe.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Rt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Lt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Tt);let Se=A.isDataArrayTexture||A.isData3DTexture,Tn=z.isDataArrayTexture||z.isData3DTexture;if(A.isDepthTexture){let En=_t.get(A),en=_t.get(z),rn=_t.get(En.__renderTarget),El=_t.get(en.__renderTarget);yt.bindFramebuffer(D.READ_FRAMEBUFFER,rn.__webglFramebuffer),yt.bindFramebuffer(D.DRAW_FRAMEBUFFER,El.__webglFramebuffer);for(let ns=0;ns<dt;ns++)Se&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,_t.get(A).__webglTexture,B,Tt+ns),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,_t.get(z).__webglTexture,tt,we+ns)),D.blitFramebuffer(Rt,Lt,ht,gt,$t,ce,ht,gt,D.DEPTH_BUFFER_BIT,D.NEAREST);yt.bindFramebuffer(D.READ_FRAMEBUFFER,null),yt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(B!==0||A.isRenderTargetTexture||_t.has(A)){let En=_t.get(A),en=_t.get(z);yt.bindFramebuffer(D.READ_FRAMEBUFFER,kp),yt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Vp);for(let rn=0;rn<dt;rn++)Se?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,En.__webglTexture,B,Tt+rn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,En.__webglTexture,B),Tn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,en.__webglTexture,tt,we+rn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,en.__webglTexture,tt),B!==0?D.blitFramebuffer(Rt,Lt,ht,gt,$t,ce,ht,gt,D.COLOR_BUFFER_BIT,D.NEAREST):Tn?D.copyTexSubImage3D(be,tt,$t,ce,we+rn,Rt,Lt,ht,gt):D.copyTexSubImage2D(be,tt,$t,ce,Rt,Lt,ht,gt);yt.bindFramebuffer(D.READ_FRAMEBUFFER,null),yt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Tn?A.isDataTexture||A.isData3DTexture?D.texSubImage3D(be,tt,$t,ce,we,ht,gt,dt,ue,Et,xe.data):z.isCompressedArrayTexture?D.compressedTexSubImage3D(be,tt,$t,ce,we,ht,gt,dt,ue,xe.data):D.texSubImage3D(be,tt,$t,ce,we,ht,gt,dt,ue,Et,xe):A.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,tt,$t,ce,ht,gt,ue,Et,xe.data):A.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,tt,$t,ce,xe.width,xe.height,ue,xe.data):D.texSubImage2D(D.TEXTURE_2D,tt,$t,ce,ht,gt,ue,Et,xe);D.pixelStorei(D.UNPACK_ROW_LENGTH,te),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,fn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ns),D.pixelStorei(D.UNPACK_SKIP_ROWS,dn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Fr),tt===0&&z.generateMipmaps&&D.generateMipmap(be),yt.unbindTexture()},this.initRenderTarget=function(A){_t.get(A).__webglFramebuffer===void 0&&Gt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Gt.setTextureCube(A,0):A.isData3DTexture?Gt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Gt.setTexture2DArray(A,0):Gt.setTexture2D(A,0),yt.unbindTexture()},this.resetState=function(){w=0,T=0,R=null,yt.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}};var go={on:1.5992077589035034,amb:.09694574773311615};var ur=Math.pow(2,-24),xo=Symbol("SKIP_GENERATION"),Pc={strategy:0,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[xo]:!1};function de(r,t,e){return e.min.x=t[r],e.min.y=t[r+1],e.min.z=t[r+2],e.max.x=t[r+3],e.max.y=t[r+4],e.max.z=t[r+5],e}function yo(r){let t=-1,e=-1/0;for(let n=0;n<3;n++){let i=r[n+3]-r[n];i>e&&(e=i,t=n)}return t}function Bh(r,t,e){for(let n=0;n<3;n++){let i=t[r+2*n],s=t[r+2*n+1],o=i-s,a=i+s;o<e[n]&&(e[n]=o),a>e[n+3]&&(e[n+3]=a)}}function Ic(r){let t=r[3]-r[0],e=r[4]-r[1],n=r[5]-r[2];return 2*(t*e+e*n+n*t)}function Kt(r,t){return t[r+15]===65535}function re(r,t){return t[r+6]}function le(r,t){return t[r+14]}function ne(r){return r+8}function ie(r,t){let e=t[r+6];return r+e*8}function fr(r,t){return t[r+7]}function Lc(r,t,e,n,i){let s=1/0,o=1/0,a=1/0,c=-1/0,l=-1/0,h=-1/0,u=1/0,f=1/0,d=1/0,g=-1/0,y=-1/0,m=-1/0,p=r.offset||0;for(let _=(t-p)*6,v=(t+e-p)*6;_<v;_+=6){let x=r[_+0],M=r[_+1],w=x-M,T=x+M;w<s&&(s=w),T>c&&(c=T),x<u&&(u=x),x>g&&(g=x);let R=r[_+2],S=r[_+3],b=R-S,C=R+S;b<o&&(o=b),C>l&&(l=C),R<f&&(f=R),R>y&&(y=R);let P=r[_+4],N=r[_+5],U=P-N,O=P+N;U<a&&(a=U),O>h&&(h=O),P<d&&(d=P),P>m&&(m=P)}n[0]=s,n[1]=o,n[2]=a,n[3]=c,n[4]=l,n[5]=h,i[0]=u,i[1]=f,i[2]=d,i[3]=g,i[4]=y,i[5]=m}var ei=8,kh=8,Oh=new Int32Array(ei),ti=new Float32Array(ei*6),dr=new Float32Array(ei*6),kn=new Float32Array(6),Dc=new Float32Array(6),Wi=new Int32Array(kh),Md=new Float32Array(kh*6);function ty(r,t,e,n){for(let i=0;i<3;i++){let s=t[r+2*i],o=t[r+2*i+1],a=s-o,c=s+o;a<e[n+i]&&(e[n+i]=a),c>e[n+i+3]&&(e[n+i+3]=c)}}function bd(r,t){let e=r[t+3]-r[t],n=r[t+4]-r[t+1],i=r[t+5]-r[t+2];return 2*(e*n+n*i+i*e)}function Sd(r,t,e,n,i,s){let o=-1,a=0;if(s===0)o=yo(t),o!==-1&&(a=(t[o]+t[o+3])/2);else if(s===1)o=yo(r),o!==-1&&(a=ey(e,n,i,o));else if(s===2){let c=Ic(r),l=1.25*i,h=e.offset||0,u=(n-h)*6,f=(n+i-h)*6;for(let d=0;d<3;d++){let g=t[d],p=(t[d+3]-g)/ei;if(i<kh){for(let _=0;_<i;_++){let v=u+_*6,x=e[v+2*d],M=_;for(;M>0&&e[Wi[M-1]+2*d]>x;)Wi[M]=Wi[M-1],M--;Wi[M]=v}for(let _=0;_<3;_++)kn[_]=1/0,kn[_+3]=-1/0,Dc[_]=1/0,Dc[_+3]=-1/0;for(let _=i-1;_>=0;_--)Bh(Wi[_],e,Dc),Md.set(Dc,_*6);for(let _=0;_<i-1;_++){Bh(Wi[_],e,kn);let v=e[Wi[_+1]+2*d];if(e[Wi[_]+2*d]===v)continue;let x=_+1,M=i-x,w=Ic(kn)/c,T=bd(Md,x*6)/c,R=1+1.25*(w*x+T*M);R<l&&(o=d,l=R,a=v)}}else{for(let x=0;x<ei;x++){Oh[x]=0;for(let M=0;M<3;M++)ti[x*6+M]=1/0,ti[x*6+M+3]=-1/0}for(let x=u;x<f;x+=6){let T=~~((e[x+2*d]-g)/p);T>=ei&&(T=ei-1),Oh[T]++,ty(x,e,ti,T*6)}let _=(ei-1)*6;for(let x=0;x<6;x++)dr[_+x]=ti[_+x];for(let x=ei-2;x>=0;x--){let M=x*6,w=M+6;for(let T=0;T<3;T++)dr[M+T]=Math.min(ti[M+T],dr[w+T]),dr[M+T+3]=Math.max(ti[M+T+3],dr[w+T+3])}let v=0;for(let x=0;x<ei-1;x++){let M=x*6,w=Oh[x];if(w!==0)for(let C=0;C<3;C++)v===0?(kn[C]=ti[M+C],kn[C+3]=ti[M+C+3]):(kn[C]=Math.min(kn[C],ti[M+C]),kn[C+3]=Math.max(kn[C+3],ti[M+C+3]));v+=w;let T=0,R=0;v!==0&&(T=Ic(kn)/c);let S=i-v;S!==0&&(R=bd(dr,M+6)/c);let b=1+1.25*(T*v+R*S);b<l&&(o=d,l=b,a=g+p+x*p)}}}}else console.warn(`BVH: Invalid build strategy value ${s} used.`);return{axis:o,pos:a}}function ey(r,t,e,n){let i=0,s=r.offset;for(let o=t,a=t+e;o<a;o++)i+=r[(o-s)*6+n*2];return i/e}function wd(r,t,e,n,i,s){let o=n,a=n+i-1,c=s.pos,l=s.axis*2,h=e.offset||0;for(;;){for(;o<=a&&e[(o-h)*6+l]<c;)o++;for(;o<=a&&e[(a-h)*6+l]>=c;)a--;if(o<a){for(let u=0;u<t;u++){let f=r[o*t+u];r[o*t+u]=r[a*t+u],r[a*t+u]=f}for(let u=0;u<6;u++){let f=o-h,d=a-h,g=e[f*6+u];e[f*6+u]=e[d*6+u],e[d*6+u]=g}o++,a--}else return o}}var ny=Math.pow(2,32),pr=new Float32Array(6),Nc=new Float32Array(6);function iy(r,t,e,n,i,s){let{maxDepth:o,verbose:a,targetLeafSize:c,_strictLeafSize:l=1/0,strategy:h,onProgress:u,useSharedArrayBuffer:f=!1}=i,d=r.primitiveBuffer,g=r.primitiveBufferStride,y=f?SharedArrayBuffer:ArrayBuffer,m=new y(32*Math.max(1,2*Math.ceil(n)-1)),p=new Float32Array(m),_=new Uint32Array(m),v=new Uint16Array(m),x=0,M=!1;return Lc(t,e,n,pr,Nc),R(e,n,0),m.slice(0,x*32);function w(S){u&&u((S-s.offset)/s.count)}function T(S,b,C){let P=S*2;_[S+6]=b,v[P+14]=C,v[P+15]=65535,w(b+C)}function R(S,b,C){let P=x++,N=P*8;p.set(pr,N),!M&&C>=o&&(M=!0,a&&console.warn(`BVH: Max depth of ${o} reached when generating BVH. Consider increasing maxDepth.`));let U=b>l;if(b<=c&&!U||C>=o){T(N,S,b);return}let O=Sd(pr,Nc,t,S,b,h),k=O.axis===-1?-1:wd(d,g,t,S,b,O);if(O.axis===-1||k===S||k===S+b){if(!U){T(N,S,b);return}O.axis=Math.max(0,yo(pr)),k=S+Math.max(1,Math.floor(b/2))}_[N+7]=O.axis;let Z=k-S;Lc(t,S,Z,pr,Nc),R(S,Z,C+1);let H=x-P;if(H>ny)throw new Error("MeshBVH: Cannot store relative child node offset greater than 32 bits.");_[N+6]=H;let et=b-Z;Lc(t,k,et,pr,Nc),R(k,et,C+1)}}function Td(r,t){let e=r.getRootRanges(t.range),n=e[0],i=e[e.length-1],s={offset:n.offset,count:i.offset+i.count-n.offset},o=new Float32Array(6*s.count);o.offset=s.offset,r.computePrimitiveBounds(s.offset,s.count,o),r._roots=e.map(a=>iy(r,o,a.offset,a.count,t,s))}var qi=class{constructor(t){this._getNewPrimitive=t,this._primitives=[]}getPrimitive(){let t=this._primitives;return t.length===0?this._getNewPrimitive():t.pop()}releasePrimitive(t){this._primitives.push(t)}};var Vh=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let t=[],e=null;this.setBuffer=n=>{e&&t.push(e),e=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{e=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,t.length!==0&&this.setBuffer(t.pop())}}},Yt=new Vh;var Xi,gr,mr=[],Uc=new qi(()=>new ae);function Ed(r,t,e,n,i,s){Xi=Uc.getPrimitive(),gr=Uc.getPrimitive(),mr.push(Xi,gr),Yt.setBuffer(r._roots[t]);let o=Hh(0,r.geometry,e,n,i,s);Yt.clearBuffer(),Uc.releasePrimitive(Xi),Uc.releasePrimitive(gr),mr.pop(),mr.pop();let a=mr.length;return a>0&&(gr=mr[a-1],Xi=mr[a-2]),o}function Hh(r,t,e,n,i=null,s=0,o=0){let{float32Array:a,uint16Array:c,uint32Array:l}=Yt,h=r*2;if(Kt(h,c)){let f=re(r,l),d=le(h,c);return de(r,a,Xi),n(f,d,!1,o,s+r/8,Xi)}else{let b=function(P){let{uint16Array:N,uint32Array:U}=Yt,O=P*2;for(;!Kt(O,N);)P=ne(P),O=P*2;return re(P,U)},C=function(P){let{uint16Array:N,uint32Array:U}=Yt,O=P*2;for(;!Kt(O,N);)P=ie(P,U),O=P*2;return re(P,U)+le(O,N)},f=ne(r),d=ie(r,l),g=f,y=d,m,p,_,v;if(i&&(_=Xi,v=gr,de(g,a,_),de(y,a,v),m=i(_),p=i(v),p<m)){g=d,y=f;let P=m;m=p,p=P,_=v}_||(_=Xi,de(g,a,_));let x=Kt(g*2,c),M=e(_,x,m,o+1,s+g/8),w;if(M===2){let P=b(g),U=C(g)-P;w=n(P,U,!0,o+1,s+g/8,_)}else w=M&&Hh(g,t,e,n,i,s,o+1);if(w)return!0;v=gr,de(y,a,v);let T=Kt(y*2,c),R=e(v,T,p,o+1,s+y/8),S;if(R===2){let P=b(y),U=C(y)-P;S=n(P,U,!0,o+1,s+y/8,v)}else S=R&&Hh(y,t,e,n,i,s,o+1);return!!S}}var _o=new Yt.constructor,Fc=new Yt.constructor,Yi=new qi(()=>new ae),xr=new ae,yr=new ae,Wh=new ae,qh=new ae,Xh=!1;function Ad(r,t,e,n){if(Xh)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");Xh=!0;let i=r._roots,s=t._roots,o,a=0,c=0,l=new Nt().copy(e).invert();for(let h=0,u=i.length;h<u;h++){_o.setBuffer(i[h]),c=0;let f=Yi.getPrimitive();de(0,_o.float32Array,f),f.applyMatrix4(l);for(let d=0,g=s.length;d<g&&(Fc.setBuffer(s[d]),o=Vn(0,0,e,l,n,a,c,0,0,f),Fc.clearBuffer(),c+=s[d].byteLength/32,!o);d++);if(Yi.releasePrimitive(f),_o.clearBuffer(),a+=i[h].byteLength/32,o)break}return Xh=!1,o}function Vn(r,t,e,n,i,s=0,o=0,a=0,c=0,l=null,h=!1){let u,f;h?(u=Fc,f=_o):(u=_o,f=Fc);let d=u.float32Array,g=u.uint32Array,y=u.uint16Array,m=f.float32Array,p=f.uint32Array,_=f.uint16Array,v=r*2,x=t*2,M=Kt(v,y),w=Kt(x,_),T=!1;if(w&&M)h?T=i(re(t,p),le(t*2,_),re(r,g),le(r*2,y),c,o+t/8,a,s+r/8):T=i(re(r,g),le(r*2,y),re(t,p),le(t*2,_),a,s+r/8,c,o+t/8);else if(w){let R=Yi.getPrimitive();de(t,m,R),R.applyMatrix4(e);let S=ne(r),b=ie(r,g);de(S,d,xr),de(b,d,yr);let C=R.intersectsBox(xr),P=R.intersectsBox(yr);T=C&&Vn(t,S,n,e,i,o,s,c,a+1,R,!h)||P&&Vn(t,b,n,e,i,o,s,c,a+1,R,!h),Yi.releasePrimitive(R)}else{let R=ne(t),S=ie(t,p);de(R,m,Wh),de(S,m,qh);let b=l.intersectsBox(Wh),C=l.intersectsBox(qh);if(b&&C)T=Vn(r,R,e,n,i,s,o,a,c+1,l,h)||Vn(r,S,e,n,i,s,o,a,c+1,l,h);else if(b)if(M)T=Vn(r,R,e,n,i,s,o,a,c+1,l,h);else{let P=Yi.getPrimitive();P.copy(Wh).applyMatrix4(e);let N=ne(r),U=ie(r,g);de(N,d,xr),de(U,d,yr);let O=P.intersectsBox(xr),k=P.intersectsBox(yr);T=O&&Vn(R,N,n,e,i,o,s,c,a+1,P,!h)||k&&Vn(R,U,n,e,i,o,s,c,a+1,P,!h),Yi.releasePrimitive(P)}else if(C)if(M)T=Vn(r,S,e,n,i,s,o,a,c+1,l,h);else{let P=Yi.getPrimitive();P.copy(qh).applyMatrix4(e);let N=ne(r),U=ie(r,g);de(N,d,xr),de(U,d,yr);let O=P.intersectsBox(xr),k=P.intersectsBox(yr);T=O&&Vn(S,N,n,e,i,o,s,c,a+1,P,!h)||k&&Vn(S,U,n,e,i,o,s,c,a+1,P,!h),Yi.releasePrimitive(P)}}return T}var zc=new class{constructor(){let r=null,t=null,e=null,n=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(s,o)=>{if(n)throw new Error("BVHTraversalHelper: cannot call setBVH during an active traversal.");this.root=o,this.buffer=r=s._roots[o],this.uint16Array=e=new Uint16Array(r),this.uint32Array=t=new Uint32Array(r)},this.reset=()=>{this.root=null,this.buffer=r=null,this.uint16Array=e=null,this.uint32Array=t=null},this.getRangeStart=s=>{let o=s*2;for(;!Kt(o,e);)s=ne(s),o=s*2;return re(s,t)},this.getRangeEnd=s=>{let o=s*2;for(;!Kt(o,e);)s=ie(s,t),o=s*2;return re(s,t)+le(o,e)};let i=(s,o,a)=>{let c=o*2,l=Kt(c,e);if(!s(a,l,o)&&!l){let u=ne(o),f=ie(o,t);i(s,u,a+1),i(s,f,a+1)}};this.traverseBuffer=s=>{if(n)throw new Error("BVHTraversalHelper: cannot start a traversal during an active traversal.");n=!0;try{i(s,0,0)}finally{n=!1}},this.traverse=s=>{this.traverseBuffer((o,a,c)=>{if(a){let l=c*2,h=t[c+6],u=e[l+14];return s(o,a,new Float32Array(r,c*4,6),h,u)}else{let l=fr(c,t);return s(o,a,new Float32Array(r,c*4,6),l)}})}}};var Rd=new ae,_r=new Float32Array(6),Bc=class{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(t){t={...Pc,...t},"maxLeafSize"in t&&(console.warn('BVH: "maxLeafSize" option has been deprecated. Use "targetLeafSize", instead.'),t={...t,targetLeafSize:t.maxLeafSize}),Td(this,t)}getRootRanges(){throw new Error("BVH: getRootRanges() not implemented")}writePrimitiveBounds(){throw new Error("BVH: writePrimitiveBounds() not implemented")}writePrimitiveRangeBounds(t,e,n,i){let s=1/0,o=1/0,a=1/0,c=-1/0,l=-1/0,h=-1/0;for(let u=t,f=t+e;u<f;u++){this.writePrimitiveBounds(u,_r,0);let[d,g,y,m,p,_]=_r;d<s&&(s=d),m>c&&(c=m),g<o&&(o=g),p>l&&(l=p),y<a&&(a=y),_>h&&(h=_)}return n[i+0]=s,n[i+1]=o,n[i+2]=a,n[i+3]=c,n[i+4]=l,n[i+5]=h,n}computePrimitiveBounds(t,e,n){let i=n.offset||0;for(let s=t,o=t+e;s<o;s++){this.writePrimitiveBounds(s,_r,0);let[a,c,l,h,u,f]=_r,d=(a+h)/2,g=(c+u)/2,y=(l+f)/2,m=(h-a)/2,p=(u-c)/2,_=(f-l)/2,v=(s-i)*6;n[v+0]=d,n[v+1]=m+(Math.abs(d)+m)*ur,n[v+2]=g,n[v+3]=p+(Math.abs(g)+p)*ur,n[v+4]=y,n[v+5]=_+(Math.abs(y)+_)*ur}return n}shiftPrimitiveOffsets(t){let e=this._indirectBuffer;if(e)for(let n=0,i=e.length;n<i;n++)e[n]+=t;else{let n=this._roots;for(let i=0;i<n.length;i++){let s=n[i],o=new Uint32Array(s),a=new Uint16Array(s),c=s.byteLength/32;for(let l=0;l<c;l++){let h=8*l,u=2*h;Kt(u,a)&&(o[h+6]+=t)}}}}traverse(t,e=0){zc.setBVH(this,e),zc.traverse(t),zc.reset()}refit(){let t=this._roots;for(let e=0,n=t.length;e<n;e++){let i=t[e],s=new Uint32Array(i),o=new Uint16Array(i),a=new Float32Array(i),c=i.byteLength/32;for(let l=c-1;l>=0;l--){let h=l*8,u=h*2;if(Kt(u,o)){let d=re(h,s),g=le(u,o);this.writePrimitiveRangeBounds(d,g,_r,0),a.set(_r,h)}else{let d=ne(h),g=ie(h,s);for(let y=0;y<3;y++){let m=a[d+y],p=a[d+y+3],_=a[g+y],v=a[g+y+3];a[h+y]=m<_?m:_,a[h+y+3]=p>v?p:v}}}}}getBoundingBox(t){return t.makeEmpty(),this._roots.forEach(n=>{de(0,new Float32Array(n),Rd),t.union(Rd)}),t}shapecast(t){let{boundsTraverseOrder:e,intersectsBounds:n,intersectsRange:i,intersectsPrimitive:s,scratchPrimitive:o,iterate:a}=t;if(i&&s){let u=i;i=(f,d,g,y,m)=>u(f,d,g,y,m)?!0:a(f,d,this,s,g,y,o)}else i||(s?i=(u,f,d,g)=>a(u,f,this,s,d,g,o):i=(u,f,d)=>d);let c=!1,l=0,h=this._roots;for(let u=0,f=h.length;u<f;u++){let d=h[u];if(c=Ed(this,u,n,i,e,l),c)break;l+=d.byteLength/32}return c}bvhcast(t,e,n){let{intersectsRanges:i}=n;return Ad(this,t,e,i)}};function Cd(){return typeof SharedArrayBuffer<"u"}function Yh(r){return r.index?r.index.count:r.attributes.position.count}function Zi(r){return Yh(r)/3}function ry(r,t=ArrayBuffer){return r>65535?new Uint32Array(new t(4*r)):new Uint16Array(new t(2*r))}function Pd(r,t){if(!r.index){let e=r.attributes.position.count,n=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,i=ry(e,n);r.setIndex(new Ot(i,1));for(let s=0;s<e;s++)i[s]=s}}function oy(r,t,e){let n=Yh(r)/e,i=t||r.drawRange,s=i.start/e,o=(i.start+i.count)/e,a=Math.max(0,s),c=Math.min(n,o)-a;return{offset:Math.floor(a),count:Math.floor(c)}}function ay(r,t){return r.groups.map(e=>({offset:e.start/t,count:e.count/t}))}function Zh(r,t,e){let n=oy(r,t,e),i=ay(r,e);if(!i.length)return[n];let s=[],o=n.offset,a=n.offset+n.count,c=Yh(r)/e,l=[];for(let f of i){let{offset:d,count:g}=f,y=d,m=isFinite(g)?g:c-d,p=d+m;y<a&&p>o&&(l.push({pos:Math.max(o,y),isStart:!0}),l.push({pos:Math.min(a,p),isStart:!1}))}l.sort((f,d)=>f.pos!==d.pos?f.pos-d.pos:f.type==="end"?-1:1);let h=0,u=null;for(let f of l){let d=f.pos;h!==0&&d!==u&&s.push({offset:u,count:d-u}),h+=f.isStart?1:-1,u=d}return s}function cy(r,t){let e=r[r.length-1],n=e.offset+e.count>2**16,i=r.reduce((l,h)=>l+h.count,0),s=n?4:2,o=t?new SharedArrayBuffer(i*s):new ArrayBuffer(i*s),a=n?new Uint32Array(o):new Uint16Array(o),c=0;for(let l=0;l<r.length;l++){let{offset:h,count:u}=r[l];for(let f=0;f<u;f++)a[c+f]=h+f;c+=u}return a}var Oc=class extends Bc{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(t){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(t){}constructor(t,e={}){if(t.isBufferGeometry){if(t.index&&t.index.isInterleavedBufferAttribute)throw new Error("BVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("BVH: Only BufferGeometries are supported.");if(e.useSharedArrayBuffer&&!Cd())throw new Error("BVH: SharedArrayBuffer is not available.");super(),this.geometry=t,this.resolvePrimitiveIndex=e.indirect?n=>this._indirectBuffer[n]:n=>n,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,e={...Pc,...e},e[xo]||this.init(e)}init(t){let{geometry:e,primitiveStride:n}=this;if(t.indirect){let i=Zh(e,t.range,n),s=cy(i,t.useSharedArrayBuffer);this._indirectBuffer=s}else Pd(e,t);super.init(t),!e.boundingBox&&t.setBoundingBox&&(e.boundingBox=this.getBoundingBox(new ae))}getRootRanges(t){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:Zh(this.geometry,t,this.primitiveStride)}raycastObject3D(){throw new Error("BVH: raycastObject3D() not implemented")}};var bn=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(t,e){let n=1/0,i=-1/0;for(let s=0,o=t.length;s<o;s++){let c=t[s][e];n=c<n?c:n,i=c>i?c:i}this.min=n,this.max=i}setFromPoints(t,e){let n=1/0,i=-1/0;for(let s=0,o=e.length;s<o;s++){let a=e[s],c=t.dot(a);n=c<n?c:n,i=c>i?c:i}this.min=n,this.max=i}isSeparated(t){return this.min>t.max||t.min>this.max}};bn.prototype.setFromBox=(function(){let r=new L;return function(e,n){let i=n.min,s=n.max,o=1/0,a=-1/0;for(let c=0;c<=1;c++)for(let l=0;l<=1;l++)for(let h=0;h<=1;h++){r.x=i.x*c+s.x*(1-c),r.y=i.y*l+s.y*(1-l),r.z=i.z*h+s.z*(1-h);let u=e.dot(r);o=Math.min(u,o),a=Math.max(u,a)}this.min=o,this.max=a}})();var ly=(function(){let r=new L,t=new L,e=new L;return function(i,s,o){let a=i.start,c=r,l=s.start,h=t;e.subVectors(a,l),r.subVectors(i.end,i.start),t.subVectors(s.end,s.start);let u=e.dot(h),f=h.dot(c),d=h.dot(h),g=e.dot(c),m=c.dot(c)*d-f*f,p,_;m!==0?p=(u*f-g*d)/m:p=0,_=(u+p*f)/d,o.x=p,o.y=_}})(),vo=(function(){let r=new At,t=new L,e=new L;return function(i,s,o,a){ly(i,s,r);let c=r.x,l=r.y;if(c>=0&&c<=1&&l>=0&&l<=1){i.at(c,o),s.at(l,a);return}else if(c>=0&&c<=1){l<0?s.at(0,a):s.at(1,a),i.closestPointToPoint(a,!0,o);return}else if(l>=0&&l<=1){c<0?i.at(0,o):i.at(1,o),s.closestPointToPoint(o,!0,a);return}else{let h;c<0?h=i.start:h=i.end;let u;l<0?u=s.start:u=s.end;let f=t,d=e;if(i.closestPointToPoint(u,!0,t),s.closestPointToPoint(h,!0,e),f.distanceToSquared(u)<=d.distanceToSquared(h)){o.copy(f),a.copy(u);return}else{o.copy(h),a.copy(d);return}}}})(),Id=(function(){let r=new L,t=new L,e=new an,n=new He;return function(s,o){let{radius:a,center:c}=s,{a:l,b:h,c:u}=o;if(n.start=l,n.end=h,n.closestPointToPoint(c,!0,r).distanceTo(c)<=a||(n.start=l,n.end=u,n.closestPointToPoint(c,!0,r).distanceTo(c)<=a)||(n.start=h,n.end=u,n.closestPointToPoint(c,!0,r).distanceTo(c)<=a))return!0;let y=o.getPlane(e);if(Math.abs(y.distanceToPoint(c))<=a){let p=y.projectPoint(c,t);if(o.containsPoint(p))return!0}return!1}})();var hy=["x","y","z"],_i=1e-15,Ld=_i*_i;function Cn(r){return Math.abs(r)<_i}var We=class extends ze{constructor(...t){super(...t),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new L),this.satBounds=new Array(4).fill().map(()=>new bn),this.points=[this.a,this.b,this.c],this.plane=new an,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new He,this.needsUpdate=!0}intersectsSphere(t){return Id(t,this)}update(){let t=this.a,e=this.b,n=this.c,i=this.points,s=this.satAxes,o=this.satBounds,a=s[0],c=o[0];this.getNormal(a),c.setFromPoints(a,i);let l=s[1],h=o[1];l.subVectors(t,e),h.setFromPoints(l,i);let u=s[2],f=o[2];u.subVectors(e,n),f.setFromPoints(u,i);let d=s[3],g=o[3];d.subVectors(n,t),g.setFromPoints(d,i);let y=l.length(),m=u.length(),p=d.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,y<_i?m<_i||p<_i?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(n)):m<_i?p<_i?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(t)):p<_i&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(e)),this.plane.setFromNormalAndCoplanarPoint(a,t),this.needsUpdate=!1}};We.prototype.closestPointToSegment=(function(){let r=new L,t=new L,e=new He;return function(i,s=null,o=null){this.needsUpdate&&this.update();let{start:a,end:c}=i,l=this.points,h,u=1/0,f=this.plane.distanceToPoint(a),d=this.plane.distanceToPoint(c);if(f*d<0&&this.plane.intersectLine(i,r)!==null&&this.containsPoint(r))return s&&s.copy(r),o&&o.copy(r),0;for(let g=0;g<3;g++){let y=(g+1)%3;e.start.copy(l[g]),e.end.copy(l[y]),vo(e,i,r,t),h=r.distanceToSquared(t),h<u&&(u=h,s&&s.copy(r),o&&o.copy(t))}return this.closestPointToPoint(a,r),h=a.distanceToSquared(r),h<u&&(u=h,s&&s.copy(r),o&&o.copy(a)),this.closestPointToPoint(c,r),h=c.distanceToSquared(r),h<u&&(u=h,s&&s.copy(r),o&&o.copy(c)),Math.sqrt(u)}})();We.prototype.intersectsTriangle=(function(){let r=new We,t=new bn,e=new bn,n=new L,i=new L,s=new L,o=new L,a=new He,c=new He,l=new L,h=new At,u=new At;function f(v,x,M,w){let T=n;!v.isDegenerateIntoPoint&&!v.isDegenerateIntoSegment?T.copy(v.plane.normal):T.copy(x.plane.normal);let R=v.satBounds,S=v.satAxes;for(let P=1;P<4;P++){let N=R[P],U=S[P];if(t.setFromPoints(U,x.points),N.isSeparated(t)||(o.copy(T).cross(U),t.setFromPoints(o,v.points),e.setFromPoints(o,x.points),t.isSeparated(e)))return!1}let b=x.satBounds,C=x.satAxes;for(let P=1;P<4;P++){let N=b[P],U=C[P];if(t.setFromPoints(U,v.points),N.isSeparated(t)||(o.crossVectors(T,U),t.setFromPoints(o,v.points),e.setFromPoints(o,x.points),t.isSeparated(e)))return!1}return M&&(w||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),M.start.set(0,0,0),M.end.set(0,0,0)),!0}function d(v,x,M,w,T,R,S,b,C,P,N){let U=S/(S-b);P.x=w+(T-w)*U,N.start.subVectors(x,v).multiplyScalar(U).add(v),U=S/(S-C),P.y=w+(R-w)*U,N.end.subVectors(M,v).multiplyScalar(U).add(v)}function g(v,x,M,w,T,R,S,b,C,P,N){if(T>0)d(v.c,v.a,v.b,w,x,M,C,S,b,P,N);else if(R>0)d(v.b,v.a,v.c,M,x,w,b,S,C,P,N);else if(b*C>0||S!=0)d(v.a,v.b,v.c,x,M,w,S,b,C,P,N);else if(b!=0)d(v.b,v.a,v.c,M,x,w,b,S,C,P,N);else if(C!=0)d(v.c,v.a,v.b,w,x,M,C,S,b,P,N);else return!0;return!1}function y(v,x,M,w){let T=x.degenerateSegment,R=v.plane.distanceToPoint(T.start),S=v.plane.distanceToPoint(T.end);return Cn(R)?Cn(S)?f(v,x,M,w):(M&&(M.start.copy(T.start),M.end.copy(T.start)),v.containsPoint(T.start)):Cn(S)?(M&&(M.start.copy(T.end),M.end.copy(T.end)),v.containsPoint(T.end)):v.plane.intersectLine(T,n)!=null?(M&&(M.start.copy(n),M.end.copy(n)),v.containsPoint(n)):!1}function m(v,x,M){let w=x.a;return Cn(v.plane.distanceToPoint(w))&&v.containsPoint(w)?(M&&(M.start.copy(w),M.end.copy(w)),!0):!1}function p(v,x,M){let w=v.degenerateSegment,T=x.a;return w.closestPointToPoint(T,!0,n),T.distanceToSquared(n)<Ld?(M&&(M.start.copy(T),M.end.copy(T)),!0):!1}function _(v,x,M,w){if(v.isDegenerateIntoSegment)if(x.isDegenerateIntoSegment){let T=v.degenerateSegment,R=x.degenerateSegment,S=i,b=s;T.delta(S),R.delta(b);let C=n.subVectors(R.start,T.start),P=S.x*b.y-S.y*b.x;if(Cn(P))return!1;let N=(C.x*b.y-C.y*b.x)/P,U=-(S.x*C.y-S.y*C.x)/P;if(N<0||N>1||U<0||U>1)return!1;let O=T.start.z+S.z*N,k=R.start.z+b.z*U;return Cn(O-k)?(M&&(M.start.copy(T.start).addScaledVector(S,N),M.end.copy(T.start).addScaledVector(S,N)),!0):!1}else return x.isDegenerateIntoPoint?p(v,x,M):y(x,v,M,w);else{if(v.isDegenerateIntoPoint)return x.isDegenerateIntoPoint?x.a.distanceToSquared(v.a)<Ld?(M&&(M.start.copy(v.a),M.end.copy(v.a)),!0):!1:x.isDegenerateIntoSegment?p(x,v,M):m(x,v,M);if(x.isDegenerateIntoPoint)return m(v,x,M);if(x.isDegenerateIntoSegment)return y(v,x,M,w)}}return function(x,M=null,w=!1){this.needsUpdate&&this.update(),x.isExtendedTriangle?x.needsUpdate&&x.update():(r.copy(x),r.update(),x=r);let T=_(this,x,M,w);if(T!==void 0)return T;let R=this.plane,S=x.plane,b=S.distanceToPoint(this.a),C=S.distanceToPoint(this.b),P=S.distanceToPoint(this.c);Cn(b)&&(b=0),Cn(C)&&(C=0),Cn(P)&&(P=0);let N=b*C,U=b*P;if(N>0&&U>0)return!1;let O=R.distanceToPoint(x.a),k=R.distanceToPoint(x.b),Z=R.distanceToPoint(x.c);Cn(O)&&(O=0),Cn(k)&&(k=0),Cn(Z)&&(Z=0);let H=O*k,et=O*Z;if(H>0&&et>0)return!1;i.copy(R.normal),s.copy(S.normal);let lt=i.cross(s),ft=0,zt=Math.abs(lt.x),Qt=Math.abs(lt.y);Qt>zt&&(zt=Qt,ft=1),Math.abs(lt.z)>zt&&(ft=2);let Xt=hy[ft],Y=this.a[Xt],J=this.b[Xt],pt=this.c[Xt],Pt=x.a[Xt],Mt=x.b[Xt],Zt=x.c[Xt];if(g(this,Y,J,pt,N,U,b,C,P,h,a))return f(this,x,M,w);if(g(x,Pt,Mt,Zt,H,et,O,k,Z,u,c))return f(this,x,M,w);if(h.y<h.x){let Ce=h.y;h.y=h.x,h.x=Ce,l.copy(a.start),a.start.copy(a.end),a.end.copy(l)}if(u.y<u.x){let Ce=u.y;u.y=u.x,u.x=Ce,l.copy(c.start),c.start.copy(c.end),c.end.copy(l)}return h.y<u.x||u.y<h.x?!1:(M&&(u.x>h.x?M.start.copy(c.start):M.start.copy(a.start),u.y<h.y?M.end.copy(c.end):M.end.copy(a.end)),!0)}})();We.prototype.distanceToPoint=(function(){let r=new L;return function(e){return this.closestPointToPoint(e,r),e.distanceTo(r)}})();We.prototype.distanceToTriangle=(function(){let r=new L,t=new L,e=["a","b","c"],n=new He,i=new He;return function(o,a=null,c=null){let l=a||c?n:null;if(this.intersectsTriangle(o,l,!0))return(a||c)&&(a&&l.getCenter(a),c&&l.getCenter(c)),0;let h=1/0;for(let u=0;u<3;u++){let f,d=e[u],g=o[d];this.closestPointToPoint(g,r),f=g.distanceToSquared(r),f<h&&(h=f,a&&a.copy(r),c&&c.copy(g));let y=this[d];o.closestPointToPoint(y,r),f=y.distanceToSquared(r),f<h&&(h=f,a&&a.copy(y),c&&c.copy(r))}for(let u=0;u<3;u++){let f=e[u],d=e[(u+1)%3];n.set(this[f],this[d]);for(let g=0;g<3;g++){let y=e[g],m=e[(g+1)%3];i.set(o[y],o[m]),vo(n,i,r,t);let p=r.distanceToSquared(t);p<h&&(h=p,a&&a.copy(r),c&&c.copy(t))}}return Math.sqrt(h)}})();var Te=class{constructor(t,e,n){this.isOrientedBox=!0,this.min=new L,this.max=new L,this.matrix=new Nt,this.invMatrix=new Nt,this.points=new Array(8).fill().map(()=>new L),this.satAxes=new Array(3).fill().map(()=>new L),this.satBounds=new Array(3).fill().map(()=>new bn),this.alignedSatBounds=new Array(3).fill().map(()=>new bn),this.needsUpdate=!1,t&&this.min.copy(t),e&&this.max.copy(e),n&&this.matrix.copy(n)}set(t,e,n){this.min.copy(t),this.max.copy(e),this.matrix.copy(n),this.needsUpdate=!0}copy(t){this.min.copy(t.min),this.max.copy(t.max),this.matrix.copy(t.matrix),this.needsUpdate=!0}};Te.prototype.update=(function(){return function(){let t=this.matrix,e=this.min,n=this.max,i=this.points;for(let l=0;l<=1;l++)for(let h=0;h<=1;h++)for(let u=0;u<=1;u++){let f=1*l|2*h|4*u,d=i[f];d.x=l?n.x:e.x,d.y=h?n.y:e.y,d.z=u?n.z:e.z,d.applyMatrix4(t)}let s=this.satBounds,o=this.satAxes,a=i[0];for(let l=0;l<3;l++){let h=o[l],u=s[l],f=1<<l,d=i[f];h.subVectors(a,d),u.setFromPoints(h,i)}let c=this.alignedSatBounds;c[0].setFromPointsField(i,"x"),c[1].setFromPointsField(i,"y"),c[2].setFromPointsField(i,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();Te.prototype.intersectsBox=(function(){let r=new bn;return function(e){this.needsUpdate&&this.update();let n=e.min,i=e.max,s=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(r.min=n.x,r.max=i.x,a[0].isSeparated(r)||(r.min=n.y,r.max=i.y,a[1].isSeparated(r))||(r.min=n.z,r.max=i.z,a[2].isSeparated(r)))return!1;for(let c=0;c<3;c++){let l=o[c],h=s[c];if(r.setFromBox(l,e),h.isSeparated(r))return!1}return!0}})();Te.prototype.intersectsTriangle=(function(){let r=new We,t=new Array(3),e=new bn,n=new bn,i=new L;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(r.copy(o),r.update(),o=r);let a=this.satBounds,c=this.satAxes;t[0]=o.a,t[1]=o.b,t[2]=o.c;for(let f=0;f<3;f++){let d=a[f],g=c[f];if(e.setFromPoints(g,t),d.isSeparated(e))return!1}let l=o.satBounds,h=o.satAxes,u=this.points;for(let f=0;f<3;f++){let d=l[f],g=h[f];if(e.setFromPoints(g,u),d.isSeparated(e))return!1}for(let f=0;f<3;f++){let d=c[f];for(let g=0;g<4;g++){let y=h[g];if(i.crossVectors(d,y),e.setFromPoints(i,t),n.setFromPoints(i,u),e.isSeparated(n))return!1}}return!0}})();Te.prototype.closestPointToPoint=(function(){return function(t,e){return this.needsUpdate&&this.update(),e.copy(t).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),e}})();Te.prototype.distanceToPoint=(function(){let r=new L;return function(e){return this.closestPointToPoint(e,r),e.distanceTo(r)}})();Te.prototype.distanceToBox=(function(){let r=["x","y","z"],t=new Array(12).fill().map(()=>new He),e=new Array(12).fill().map(()=>new He),n=new L,i=new L;return function(o,a=0,c=null,l=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(c||l)&&(o.getCenter(i),this.closestPointToPoint(i,n),o.closestPointToPoint(n,i),c&&c.copy(n),l&&l.copy(i)),0;let h=a*a,u=o.min,f=o.max,d=this.points,g=1/0;for(let m=0;m<8;m++){let p=d[m];i.copy(p).clamp(u,f);let _=p.distanceToSquared(i);if(_<g&&(g=_,c&&c.copy(p),l&&l.copy(i),_<h))return Math.sqrt(_)}let y=0;for(let m=0;m<3;m++)for(let p=0;p<=1;p++)for(let _=0;_<=1;_++){let v=(m+1)%3,x=(m+2)%3,M=p<<v|_<<x,w=1<<m|p<<v|_<<x,T=d[M],R=d[w];t[y].set(T,R);let b=r[m],C=r[v],P=r[x],N=e[y],U=N.start,O=N.end;U[b]=u[b],U[C]=p?u[C]:f[C],U[P]=_?u[P]:f[P],O[b]=f[b],O[C]=p?u[C]:f[C],O[P]=_?u[P]:f[P],y++}for(let m=0;m<=1;m++)for(let p=0;p<=1;p++)for(let _=0;_<=1;_++){i.x=m?f.x:u.x,i.y=p?f.y:u.y,i.z=_?f.z:u.z,this.closestPointToPoint(i,n);let v=i.distanceToSquared(n);if(v<g&&(g=v,c&&c.copy(n),l&&l.copy(i),v<h))return Math.sqrt(v)}for(let m=0;m<12;m++){let p=t[m];for(let _=0;_<12;_++){let v=e[_];vo(p,v,n,i);let x=n.distanceToSquared(i);if(x<g&&(g=x,c&&c.copy(n),l&&l.copy(i),x<h))return Math.sqrt(x)}}return Math.sqrt(g)}})();var $h=class extends qi{constructor(){super(()=>new We)}},sn=new $h;var Mo=new L,Jh=new L;function Dd(r,t,e={},n=0,i=1/0){let s=n*n,o=i*i,a=1/0,c=null;if(r.shapecast({boundsTraverseOrder:h=>(Mo.copy(t).clamp(h.min,h.max),Mo.distanceToSquared(t)),intersectsBounds:(h,u,f)=>f<a&&f<o,intersectsTriangle:(h,u)=>{h.closestPointToPoint(t,Mo);let f=t.distanceToSquared(Mo);return f<a&&(Jh.copy(Mo),a=f,c=u),f<s}}),a===1/0)return null;let l=Math.sqrt(a);return e.point?e.point.copy(Jh):e.point=Jh.clone(),e.distance=l,e.faceIndex=c,e}var kc=parseInt("180")>=169,uy=parseInt("180")<=161,bs=new L,Ss=new L,ws=new L,Vc=new At,Hc=new At,Gc=new At,Nd=new L,Ud=new L,Fd=new L,bo=new L;function fy(r,t,e,n,i,s,o,a){let c;if(s===Ge?c=r.intersectTriangle(n,e,t,!0,i):c=r.intersectTriangle(t,e,n,s!==Ae,i),c===null)return null;let l=r.origin.distanceTo(i);return l<o||l>a?null:{distance:l,point:i.clone()}}function zd(r,t,e,n,i,s,o,a,c,l,h){bs.fromBufferAttribute(t,s),Ss.fromBufferAttribute(t,o),ws.fromBufferAttribute(t,a);let u=fy(r,bs,Ss,ws,bo,c,l,h);if(u){if(n){Vc.fromBufferAttribute(n,s),Hc.fromBufferAttribute(n,o),Gc.fromBufferAttribute(n,a),u.uv=new At;let d=ze.getInterpolation(bo,bs,Ss,ws,Vc,Hc,Gc,u.uv);kc||(u.uv=d)}if(i){Vc.fromBufferAttribute(i,s),Hc.fromBufferAttribute(i,o),Gc.fromBufferAttribute(i,a),u.uv1=new At;let d=ze.getInterpolation(bo,bs,Ss,ws,Vc,Hc,Gc,u.uv1);kc||(u.uv1=d),uy&&(u.uv2=u.uv1)}if(e){Nd.fromBufferAttribute(e,s),Ud.fromBufferAttribute(e,o),Fd.fromBufferAttribute(e,a),u.normal=new L;let d=ze.getInterpolation(bo,bs,Ss,ws,Nd,Ud,Fd,u.normal);u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1),kc||(u.normal=d)}let f={a:s,b:o,c:a,normal:new L,materialIndex:0};if(ze.getNormal(bs,Ss,ws,f.normal),u.face=f,u.faceIndex=s,kc){let d=new L;ze.getBarycoord(bo,bs,Ss,ws,d),u.barycoord=d}}return u}function Bd(r){return r&&r.isMaterial?r.side:r}function vr(r,t,e,n,i,s,o){let a=n*3,c=a+0,l=a+1,h=a+2,{index:u,groups:f}=r;r.index&&(c=u.getX(c),l=u.getX(l),h=u.getX(h));let{position:d,normal:g,uv:y,uv1:m}=r.attributes;if(Array.isArray(t)){let p=n*3;for(let _=0,v=f.length;_<v;_++){let{start:x,count:M,materialIndex:w}=f[_];if(p>=x&&p<x+M){let T=Bd(t[w]),R=zd(e,d,g,y,m,c,l,h,T,s,o);if(R)if(R.faceIndex=n,R.face.materialIndex=w,i)i.push(R);else return R}}}else{let p=Bd(t),_=zd(e,d,g,y,m,c,l,h,p,s,o);if(_)if(_.faceIndex=n,_.face.materialIndex=0,i)i.push(_);else return _}return null}function pe(r,t,e,n){let i=r.a,s=r.b,o=r.c,a=t,c=t+1,l=t+2;e&&(a=e.getX(a),c=e.getX(c),l=e.getX(l)),i.x=n.getX(a),i.y=n.getY(a),i.z=n.getZ(a),s.x=n.getX(c),s.y=n.getY(c),s.z=n.getZ(c),o.x=n.getX(l),o.y=n.getY(l),o.z=n.getZ(l)}function Od(r,t,e,n,i,s,o,a){let{geometry:c,_indirectBuffer:l}=r;for(let h=n,u=n+i;h<u;h++)vr(c,t,e,h,s,o,a)}function kd(r,t,e,n,i,s,o){let{geometry:a,_indirectBuffer:c}=r,l=1/0,h=null;for(let u=n,f=n+i;u<f;u++){let d;d=vr(a,t,e,u,null,s,o),d&&d.distance<l&&(h=d,l=d.distance)}return h}function Vd(r,t,e,n,i,s,o){let{geometry:a}=e,{index:c}=a,l=a.attributes.position;for(let h=r,u=t+r;h<u;h++){let f;if(f=h,pe(o,f*3,c,l),o.needsUpdate=!0,n(o,f,i,s))return!0}return!1}function Hd(r,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=r.geometry,n=e.index?e.index.array:null,i=e.attributes.position,s,o,a,c,l=0,h=r._roots;for(let f=0,d=h.length;f<d;f++)s=h[f],o=new Uint32Array(s),a=new Uint16Array(s),c=new Float32Array(s),u(0,l),l+=s.byteLength;function u(f,d,g=!1){let y=f*2;if(Kt(y,a)){let m=re(f,o),p=le(y,a),_=1/0,v=1/0,x=1/0,M=-1/0,w=-1/0,T=-1/0;for(let R=3*m,S=3*(m+p);R<S;R++){let b=n[R],C=i.getX(b),P=i.getY(b),N=i.getZ(b);C<_&&(_=C),C>M&&(M=C),P<v&&(v=P),P>w&&(w=P),N<x&&(x=N),N>T&&(T=N)}return c[f+0]!==_||c[f+1]!==v||c[f+2]!==x||c[f+3]!==M||c[f+4]!==w||c[f+5]!==T?(c[f+0]=_,c[f+1]=v,c[f+2]=x,c[f+3]=M,c[f+4]=w,c[f+5]=T,!0):!1}else{let m=ne(f),p=ie(f,o),_=g,v=!1,x=!1;if(t){if(!_){let b=m/8+d/32,C=p/8+d/32;v=t.has(b),x=t.has(C),_=!v&&!x}}else v=!0,x=!0;let M=_||v,w=_||x,T=!1;M&&(T=u(m,d,_));let R=!1;w&&(R=u(p,d,_));let S=T||R;if(S)for(let b=0;b<3;b++){let C=m+b,P=p+b,N=c[C],U=c[C+3],O=c[P],k=c[P+3];c[f+b]=N<O?N:O,c[f+b+3]=U>k?U:k}return S}}}function Qe(r,t,e,n,i){let s,o,a,c,l,h,u=1/e.direction.x,f=1/e.direction.y,d=1/e.direction.z,g=e.origin.x,y=e.origin.y,m=e.origin.z,p=t[r],_=t[r+3],v=t[r+1],x=t[r+3+1],M=t[r+2],w=t[r+3+2];return u>=0?(s=(p-g)*u,o=(_-g)*u):(s=(_-g)*u,o=(p-g)*u),f>=0?(a=(v-y)*f,c=(x-y)*f):(a=(x-y)*f,c=(v-y)*f),s>c||a>o||((a>s||isNaN(s))&&(s=a),(c<o||isNaN(o))&&(o=c),d>=0?(l=(M-m)*d,h=(w-m)*d):(l=(w-m)*d,h=(M-m)*d),s>h||l>o)?!1:((l>s||s!==s)&&(s=l),(h<o||o!==o)&&(o=h),s<=i&&o>=n)}function Gd(r,t,e,n,i,s,o,a){let{geometry:c,_indirectBuffer:l}=r;for(let h=n,u=n+i;h<u;h++){let f=l?l[h]:h;vr(c,t,e,f,s,o,a)}}function Wd(r,t,e,n,i,s,o){let{geometry:a,_indirectBuffer:c}=r,l=1/0,h=null;for(let u=n,f=n+i;u<f;u++){let d;d=vr(a,t,e,c?c[u]:u,null,s,o),d&&d.distance<l&&(h=d,l=d.distance)}return h}function qd(r,t,e,n,i,s,o){let{geometry:a}=e,{index:c}=a,l=a.attributes.position;for(let h=r,u=t+r;h<u;h++){let f;if(f=e.resolveTriangleIndex(h),pe(o,f*3,c,l),o.needsUpdate=!0,n(o,f,i,s))return!0}return!1}function Xd(r,t,e,n,i,s,o){Yt.setBuffer(r._roots[t]),Qe(0,Yt.float32Array,n,s,o)&&Kh(0,r,e,n,i,s,o),Yt.clearBuffer()}function Kh(r,t,e,n,i,s,o){let{float32Array:a,uint16Array:c,uint32Array:l}=Yt,h=r*2;if(Kt(h,c)){let f=re(r,l),d=le(h,c);Od(t,e,n,f,d,i,s,o)}else{let f=ne(r);Qe(f,a,n,s,o)&&Kh(f,t,e,n,i,s,o);let d=ie(r,l);Qe(d,a,n,s,o)&&Kh(d,t,e,n,i,s,o)}}var dy=["x","y","z"];function Yd(r,t,e,n,i,s){Yt.setBuffer(r._roots[t]);let o=null;return Qe(0,Yt.float32Array,n,i,s)&&(o=jh(0,r,e,n,i,s)),Yt.clearBuffer(),o}function jh(r,t,e,n,i,s){let{float32Array:o,uint16Array:a,uint32Array:c}=Yt,l=r*2;if(Kt(l,a)){let u=re(r,c),f=le(l,a);return kd(t,e,n,u,f,i,s)}else{let u=fr(r,c),f=dy[u],g=n.direction[f]>=0,y,m;g?(y=ne(r),m=ie(r,c)):(y=ie(r,c),m=ne(r));let _=Qe(y,o,n,i,s)?jh(y,t,e,n,i,s):null;if(_){let M=_.point[f];if(g?M<=o[m+u]:M>=o[m+u+3])return _}let x=Qe(m,o,n,i,s)?jh(m,t,e,n,i,s):null;return _&&x?_.distance<=x.distance?_:x:_||x||null}}var Wc=new ae,Mr=new We,br=new We,So=new Nt,Zd=new Te,qc=new Te;function $d(r,t,e,n){Yt.setBuffer(r._roots[t]);let i=Qh(0,r,e,n);return Yt.clearBuffer(),i}function Qh(r,t,e,n,i=null){let{float32Array:s,uint16Array:o,uint32Array:a}=Yt,c=r*2;if(i===null&&(e.boundingBox||e.computeBoundingBox(),Zd.set(e.boundingBox.min,e.boundingBox.max,n),i=Zd),Kt(c,o)){let h=t.geometry,u=h.index,f=h.attributes.position,d=e.index,g=e.attributes.position,y=re(r,a),m=le(c,o);if(So.copy(n).invert(),e.boundsTree)return de(r,s,qc),qc.matrix.copy(So),qc.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:_=>qc.intersectsBox(_),intersectsTriangle:_=>{_.a.applyMatrix4(n),_.b.applyMatrix4(n),_.c.applyMatrix4(n),_.needsUpdate=!0;for(let v=y*3,x=(m+y)*3;v<x;v+=3)if(pe(br,v,u,f),br.needsUpdate=!0,_.intersectsTriangle(br))return!0;return!1}});{let p=Zi(e);for(let _=y*3,v=(m+y)*3;_<v;_+=3){pe(Mr,_,u,f),Mr.a.applyMatrix4(So),Mr.b.applyMatrix4(So),Mr.c.applyMatrix4(So),Mr.needsUpdate=!0;for(let x=0,M=p*3;x<M;x+=3)if(pe(br,x,d,g),br.needsUpdate=!0,Mr.intersectsTriangle(br))return!0}}}else{let h=ne(r),u=ie(r,a);return de(h,s,Wc),!!(i.intersectsBox(Wc)&&Qh(h,t,e,n,i)||(de(u,s,Wc),i.intersectsBox(Wc)&&Qh(u,t,e,n,i)))}}var Xc=new Nt,tu=new Te,wo=new Te,py=new L,my=new L,gy=new L,xy=new L;function Jd(r,t,e,n={},i={},s=0,o=1/0){t.boundingBox||t.computeBoundingBox(),tu.set(t.boundingBox.min,t.boundingBox.max,e),tu.needsUpdate=!0;let a=r.geometry,c=a.attributes.position,l=a.index,h=t.attributes.position,u=t.index,f=sn.getPrimitive(),d=sn.getPrimitive(),g=py,y=my,m=null,p=null;i&&(m=gy,p=xy);let _=1/0,v=null,x=null;return Xc.copy(e).invert(),wo.matrix.copy(Xc),r.shapecast({boundsTraverseOrder:M=>tu.distanceToBox(M),intersectsBounds:(M,w,T)=>T<_&&T<o?(w&&(wo.min.copy(M.min),wo.max.copy(M.max),wo.needsUpdate=!0),!0):!1,intersectsRange:(M,w)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:R=>wo.distanceToBox(R),intersectsBounds:(R,S,b)=>b<_&&b<o,intersectsRange:(R,S)=>{for(let b=R,C=R+S;b<C;b++){pe(d,3*b,u,h),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let P=M,N=M+w;P<N;P++){pe(f,3*P,l,c),f.needsUpdate=!0;let U=f.distanceToTriangle(d,g,m);if(U<_&&(y.copy(g),p&&p.copy(m),_=U,v=P,x=b),U<s)return!0}}}});{let T=Zi(t);for(let R=0,S=T;R<S;R++){pe(d,3*R,u,h),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let b=M,C=M+w;b<C;b++){pe(f,3*b,l,c),f.needsUpdate=!0;let P=f.distanceToTriangle(d,g,m);if(P<_&&(y.copy(g),p&&p.copy(m),_=P,v=b,x=R),P<s)return!0}}}}}),sn.releasePrimitive(f),sn.releasePrimitive(d),_===1/0?null:(n.point?n.point.copy(y):n.point=y.clone(),n.distance=_,n.faceIndex=v,i&&(i.point?i.point.copy(p):i.point=p.clone(),i.point.applyMatrix4(Xc),y.applyMatrix4(Xc),i.distance=y.sub(i.point).length(),i.faceIndex=x),n)}function Kd(r,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=r.geometry,n=e.index?e.index.array:null,i=e.attributes.position,s,o,a,c,l=0,h=r._roots;for(let f=0,d=h.length;f<d;f++)s=h[f],o=new Uint32Array(s),a=new Uint16Array(s),c=new Float32Array(s),u(0,l),l+=s.byteLength;function u(f,d,g=!1){let y=f*2;if(Kt(y,a)){let m=re(f,o),p=le(y,a),_=1/0,v=1/0,x=1/0,M=-1/0,w=-1/0,T=-1/0;for(let R=m,S=m+p;R<S;R++){let b=3*r.resolveTriangleIndex(R);for(let C=0;C<3;C++){let P=b+C;P=n?n[P]:P;let N=i.getX(P),U=i.getY(P),O=i.getZ(P);N<_&&(_=N),N>M&&(M=N),U<v&&(v=U),U>w&&(w=U),O<x&&(x=O),O>T&&(T=O)}}return c[f+0]!==_||c[f+1]!==v||c[f+2]!==x||c[f+3]!==M||c[f+4]!==w||c[f+5]!==T?(c[f+0]=_,c[f+1]=v,c[f+2]=x,c[f+3]=M,c[f+4]=w,c[f+5]=T,!0):!1}else{let m=ne(f),p=ie(f,o),_=g,v=!1,x=!1;if(t){if(!_){let b=m/8+d/32,C=p/8+d/32;v=t.has(b),x=t.has(C),_=!v&&!x}}else v=!0,x=!0;let M=_||v,w=_||x,T=!1;M&&(T=u(m,d,_));let R=!1;w&&(R=u(p,d,_));let S=T||R;if(S)for(let b=0;b<3;b++){let C=m+b,P=p+b,N=c[C],U=c[C+3],O=c[P],k=c[P+3];c[f+b]=N<O?N:O,c[f+b+3]=U>k?U:k}return S}}}function jd(r,t,e,n,i,s,o){Yt.setBuffer(r._roots[t]),Qe(0,Yt.float32Array,n,s,o)&&eu(0,r,e,n,i,s,o),Yt.clearBuffer()}function eu(r,t,e,n,i,s,o){let{float32Array:a,uint16Array:c,uint32Array:l}=Yt,h=r*2;if(Kt(h,c)){let f=re(r,l),d=le(h,c);Gd(t,e,n,f,d,i,s,o)}else{let f=ne(r);Qe(f,a,n,s,o)&&eu(f,t,e,n,i,s,o);let d=ie(r,l);Qe(d,a,n,s,o)&&eu(d,t,e,n,i,s,o)}}var yy=["x","y","z"];function Qd(r,t,e,n,i,s){Yt.setBuffer(r._roots[t]);let o=null;return Qe(0,Yt.float32Array,n,i,s)&&(o=nu(0,r,e,n,i,s)),Yt.clearBuffer(),o}function nu(r,t,e,n,i,s){let{float32Array:o,uint16Array:a,uint32Array:c}=Yt,l=r*2;if(Kt(l,a)){let u=re(r,c),f=le(l,a);return Wd(t,e,n,u,f,i,s)}else{let u=fr(r,c),f=yy[u],g=n.direction[f]>=0,y,m;g?(y=ne(r),m=ie(r,c)):(y=ie(r,c),m=ne(r));let _=Qe(y,o,n,i,s)?nu(y,t,e,n,i,s):null;if(_){let M=_.point[f];if(g?M<=o[m+u]:M>=o[m+u+3])return _}let x=Qe(m,o,n,i,s)?nu(m,t,e,n,i,s):null;return _&&x?_.distance<=x.distance?_:x:_||x||null}}var Yc=new ae,Sr=new We,wr=new We,To=new Nt,tp=new Te,Zc=new Te;function ep(r,t,e,n){Yt.setBuffer(r._roots[t]);let i=iu(0,r,e,n);return Yt.clearBuffer(),i}function iu(r,t,e,n,i=null){let{float32Array:s,uint16Array:o,uint32Array:a}=Yt,c=r*2;if(i===null&&(e.boundingBox||e.computeBoundingBox(),tp.set(e.boundingBox.min,e.boundingBox.max,n),i=tp),Kt(c,o)){let h=t.geometry,u=h.index,f=h.attributes.position,d=e.index,g=e.attributes.position,y=re(r,a),m=le(c,o);if(To.copy(n).invert(),e.boundsTree)return de(r,s,Zc),Zc.matrix.copy(To),Zc.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:_=>Zc.intersectsBox(_),intersectsTriangle:_=>{_.a.applyMatrix4(n),_.b.applyMatrix4(n),_.c.applyMatrix4(n),_.needsUpdate=!0;for(let v=y,x=m+y;v<x;v++)if(pe(wr,3*t.resolveTriangleIndex(v),u,f),wr.needsUpdate=!0,_.intersectsTriangle(wr))return!0;return!1}});{let p=Zi(e);for(let _=y,v=m+y;_<v;_++){let x=t.resolveTriangleIndex(_);pe(Sr,3*x,u,f),Sr.a.applyMatrix4(To),Sr.b.applyMatrix4(To),Sr.c.applyMatrix4(To),Sr.needsUpdate=!0;for(let M=0,w=p*3;M<w;M+=3)if(pe(wr,M,d,g),wr.needsUpdate=!0,Sr.intersectsTriangle(wr))return!0}}}else{let h=ne(r),u=ie(r,a);return de(h,s,Yc),!!(i.intersectsBox(Yc)&&iu(h,t,e,n,i)||(de(u,s,Yc),i.intersectsBox(Yc)&&iu(u,t,e,n,i)))}}var $c=new Nt,su=new Te,Eo=new Te,_y=new L,vy=new L,My=new L,by=new L;function np(r,t,e,n={},i={},s=0,o=1/0){t.boundingBox||t.computeBoundingBox(),su.set(t.boundingBox.min,t.boundingBox.max,e),su.needsUpdate=!0;let a=r.geometry,c=a.attributes.position,l=a.index,h=t.attributes.position,u=t.index,f=sn.getPrimitive(),d=sn.getPrimitive(),g=_y,y=vy,m=null,p=null;i&&(m=My,p=by);let _=1/0,v=null,x=null;return $c.copy(e).invert(),Eo.matrix.copy($c),r.shapecast({boundsTraverseOrder:M=>su.distanceToBox(M),intersectsBounds:(M,w,T)=>T<_&&T<o?(w&&(Eo.min.copy(M.min),Eo.max.copy(M.max),Eo.needsUpdate=!0),!0):!1,intersectsRange:(M,w)=>{if(t.boundsTree){let T=t.boundsTree;return T.shapecast({boundsTraverseOrder:R=>Eo.distanceToBox(R),intersectsBounds:(R,S,b)=>b<_&&b<o,intersectsRange:(R,S)=>{for(let b=R,C=R+S;b<C;b++){let P=T.resolveTriangleIndex(b);pe(d,3*P,u,h),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let N=M,U=M+w;N<U;N++){let O=r.resolveTriangleIndex(N);pe(f,3*O,l,c),f.needsUpdate=!0;let k=f.distanceToTriangle(d,g,m);if(k<_&&(y.copy(g),p&&p.copy(m),_=k,v=N,x=b),k<s)return!0}}}})}else{let T=Zi(t);for(let R=0,S=T;R<S;R++){pe(d,3*R,u,h),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let b=M,C=M+w;b<C;b++){let P=r.resolveTriangleIndex(b);pe(f,3*P,l,c),f.needsUpdate=!0;let N=f.distanceToTriangle(d,g,m);if(N<_&&(y.copy(g),p&&p.copy(m),_=N,v=b,x=R),N<s)return!0}}}}}),sn.releasePrimitive(f),sn.releasePrimitive(d),_===1/0?null:(n.point?n.point.copy(y):n.point=y.clone(),n.distance=_,n.faceIndex=v,i&&(i.point?i.point.copy(p):i.point=p.clone(),i.point.applyMatrix4($c),y.applyMatrix4($c),i.distance=y.sub(i.point).length(),i.faceIndex=x),n)}function ru(r,t,e){return r===null?null:(r.point.applyMatrix4(t.matrixWorld),r.distance=r.point.distanceTo(e.ray.origin),r.object=t,r)}var Jc=new Te,Kc=new mi,ip=new L,sp=new Nt,rp=new L,ou=["getX","getY","getZ"],jc=class r extends Oc{static serialize(t,e={}){e={cloneBuffers:!0,...e};let n=t.geometry,i=t._roots,s=t._indirectBuffer,o=n.getIndex(),a={version:1,roots:null,index:null,indirectBuffer:null};return e.cloneBuffers?(a.roots=i.map(c=>c.slice()),a.index=o?o.array.slice():null,a.indirectBuffer=s?s.slice():null):(a.roots=i,a.index=o?o.array:null,a.indirectBuffer=s),a}static deserialize(t,e,n={}){n={setIndex:!0,indirect:!!t.indirectBuffer,...n};let{index:i,roots:s,indirectBuffer:o}=t;t.version||(console.warn("MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data."),c(s));let a=new r(e,{...n,[xo]:!0});if(a._roots=s,a._indirectBuffer=o||null,n.setIndex){let l=e.getIndex();if(l===null){let h=new Ot(t.index,1,!1);e.setIndex(h)}else l.array!==i&&(l.array.set(i),l.needsUpdate=!0)}return a;function c(l){for(let h=0;h<l.length;h++){let u=l[h],f=new Uint32Array(u),d=new Uint16Array(u);for(let g=0,y=u.byteLength/32;g<y;g++){let m=8*g,p=2*m;Kt(p,d)||(f[m+6]=f[m+6]/8-g)}}}}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}constructor(t,e={}){e.maxLeafTris&&(console.warn('MeshBVH: "maxLeafTris" option has been deprecated. Use "targetLeafSize", instead.'),e={...e,targetLeafSize:e.maxLeafTris}),super(t,e)}shiftTriangleOffsets(t){return super.shiftPrimitiveOffsets(t)}writePrimitiveBounds(t,e,n){let i=this.geometry,s=this._indirectBuffer,o=i.attributes.position,a=i.index?i.index.array:null,l=(s?s[t]:t)*3,h=l+0,u=l+1,f=l+2;a&&(h=a[h],u=a[u],f=a[f]);for(let d=0;d<3;d++){let g=o[ou[d]](h),y=o[ou[d]](u),m=o[ou[d]](f),p=g;y<p&&(p=y),m<p&&(p=m);let _=g;y>_&&(_=y),m>_&&(_=m),e[n+d]=p,e[n+d+3]=_}return e}computePrimitiveBounds(t,e,n){let i=this.geometry,s=this._indirectBuffer,o=i.attributes.position,a=i.index?i.index.array:null,c=o.normalized;if(t<0||e+t-n.offset>n.length/6)throw new Error("MeshBVH: compute triangle bounds range is invalid.");let l=o.array,h=o.offset||0,u=3;o.isInterleavedBufferAttribute&&(u=o.data.stride);let f=["getX","getY","getZ"],d=n.offset;for(let g=t,y=t+e;g<y;g++){let p=(s?s[g]:g)*3,_=(g-d)*6,v=p+0,x=p+1,M=p+2;a&&(v=a[v],x=a[x],M=a[M]),c||(v=v*u+h,x=x*u+h,M=M*u+h);for(let w=0;w<3;w++){let T,R,S;c?(T=o[f[w]](v),R=o[f[w]](x),S=o[f[w]](M)):(T=l[v+w],R=l[x+w],S=l[M+w]);let b=T;R<b&&(b=R),S<b&&(b=S);let C=T;R>C&&(C=R),S>C&&(C=S);let P=(C-b)/2,N=w*2;n[_+N+0]=b+P,n[_+N+1]=P+(Math.abs(b)+P)*ur}}return n}raycastObject3D(t,e,n=[]){let{material:i}=t;if(i===void 0)return;sp.copy(t.matrixWorld).invert(),Kc.copy(e.ray).applyMatrix4(sp),rp.setFromMatrixScale(t.matrixWorld),ip.copy(Kc.direction).multiply(rp);let s=ip.length(),o=e.near/s,a=e.far/s;if(e.firstHitOnly===!0){let c=this.raycastFirst(Kc,i,o,a);c=ru(c,t,e),c&&n.push(c)}else{let c=this.raycast(Kc,i,o,a);for(let l=0,h=c.length;l<h;l++){let u=ru(c[l],t,e);u&&n.push(u)}}return n}refit(t=null){return(this.indirect?Kd:Hd)(this,t)}raycast(t,e=Rn,n=0,i=1/0){let s=this._roots,o=[],a=this.indirect?jd:Xd;for(let c=0,l=s.length;c<l;c++)a(this,c,e,t,o,n,i);return o}raycastFirst(t,e=Rn,n=0,i=1/0){let s=this._roots,o=null,a=this.indirect?Qd:Yd;for(let c=0,l=s.length;c<l;c++){let h=a(this,c,e,t,n,i);h!=null&&(o==null||h.distance<o.distance)&&(o=h)}return o}intersectsGeometry(t,e){let n=!1,i=this._roots,s=this.indirect?ep:$d;for(let o=0,a=i.length;o<a&&(n=s(this,o,t,e),!n);o++);return n}shapecast(t){let e=sn.getPrimitive(),n=super.shapecast({...t,intersectsPrimitive:t.intersectsTriangle,scratchPrimitive:e,iterate:this.indirect?qd:Vd});return sn.releasePrimitive(e),n}bvhcast(t,e,n){let{intersectsRanges:i,intersectsTriangles:s}=n,o=sn.getPrimitive(),a=this.geometry.index,c=this.geometry.attributes.position,l=this.indirect?g=>{let y=this.resolveTriangleIndex(g);pe(o,y*3,a,c)}:g=>{pe(o,g*3,a,c)},h=sn.getPrimitive(),u=t.geometry.index,f=t.geometry.attributes.position,d=t.indirect?g=>{let y=t.resolveTriangleIndex(g);pe(h,y*3,u,f)}:g=>{pe(h,g*3,u,f)};if(s){if(!(t instanceof r))throw new Error('MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.');let g=(y,m,p,_,v,x,M,w)=>{for(let T=p,R=p+_;T<R;T++){d(T),h.a.applyMatrix4(e),h.b.applyMatrix4(e),h.c.applyMatrix4(e),h.needsUpdate=!0;for(let S=y,b=y+m;S<b;S++)if(l(S),o.needsUpdate=!0,s(o,h,S,T,v,x,M,w))return!0}return!1};if(i){let y=i;i=function(m,p,_,v,x,M,w,T){return y(m,p,_,v,x,M,w,T)?!0:g(m,p,_,v,x,M,w,T)}}else i=g}return super.bvhcast(t,e,{intersectsRanges:i})}intersectsBox(t,e){return Jc.set(t.min,t.max,e),Jc.needsUpdate=!0,this.shapecast({intersectsBounds:n=>Jc.intersectsBox(n),intersectsTriangle:n=>Jc.intersectsTriangle(n)})}intersectsSphere(t){return this.shapecast({intersectsBounds:e=>t.intersectsBox(e),intersectsTriangle:e=>e.intersectsSphere(t)})}closestPointToGeometry(t,e,n={},i={},s=0,o=1/0){return(this.indirect?np:Jd)(this,t,e,n,i,s,o)}closestPointToPoint(t,e={},n=0,i=1/0){return Dd(this,t,e,n,i)}};var Ts={lamps:[{p:[0,-5,2.6500000000000004],s:[1.2,.6],zone:0,k:.8,c:[1,.84,.5]},{p:[0,2,2.3000000000000003],s:[.6,.6],zone:0,k:.35,c:[1,.84,.5]},{p:[-14.4,13,7.55],s:[2.6,.5],zone:1,k:2.6,c:[1,.84,.5]},{p:[-14.4,30,7.55],s:[2.6,.5],zone:1,k:2.6,c:[1,.84,.5]},{p:[-7.4,13,7.55],s:[2.6,.5],zone:1,k:2.6,c:[1,.84,.5]},{p:[-7.4,21,7.55],s:[2.6,.5],zone:1,k:2.6,c:[1,.84,.5]},{p:[-7.4,30,7.55],s:[2.6,.5],zone:1,k:0,c:[1,.84,.5]},{p:[-7.4,40.5,7.55],s:[2.6,.5],zone:1,k:2.6,c:[1,.84,.5]},{p:[0,13,7.55],s:[2.6,.5],zone:1,k:2.6,c:[1,.84,.5]},{p:[0,21,7.55],s:[2.6,.5],zone:1,k:2.6,c:[1,.84,.5]},{p:[0,30,7.55],s:[2.6,.5],zone:1,k:2.6,c:[1,.84,.5]},{p:[0,40.5,7.55],s:[2.6,.5],zone:1,k:0,c:[1,.84,.5]},{p:[7.4,13,7.55],s:[2.6,.5],zone:1,k:2.6,c:[1,.84,.5]},{p:[7.4,21,7.55],s:[2.6,.5],zone:1,k:2.6,c:[1,.84,.5]},{p:[7.4,40.5,7.55],s:[2.6,.5],zone:1,k:0,c:[1,.84,.5]},{p:[14.4,13,7.55],s:[2.6,.5],zone:1,k:2.6,c:[1,.84,.5]},{p:[14.4,21,7.55],s:[2.6,.5],zone:1,k:0,c:[1,.84,.5]},{p:[14.4,30,7.55],s:[2.6,.5],zone:1,k:0,c:[1,.84,.5]},{p:[14.4,40.5,7.55],s:[2.6,.5],zone:1,k:0,c:[1,.84,.5]},{p:[20.6,13,7.55],s:[2.6,.5],zone:1,k:0,c:[1,.84,.5]},{p:[20.6,21,7.55],s:[2.6,.5],zone:1,k:2.6,c:[1,.84,.5]},{p:[20.6,30,7.55],s:[2.6,.5],zone:1,k:2.6,c:[1,.84,.5]},{p:[20.6,40.5,7.55],s:[2.6,.5],zone:1,k:2.6,c:[1,.84,.5]},{p:[-10.8,41,4],s:[1.2,.6],zone:1,k:0,c:[1,.84,.5]},{p:[0,41,4],s:[1.2,.6],zone:1,k:0,c:[1,.84,.5]},{p:[10.8,41,4],s:[1.2,.6],zone:1,k:0,c:[1,.84,.5]},{p:[18,41,4],s:[1.2,.6],zone:1,k:.8,c:[1,.84,.5]},{p:[-16,43.3,8.35],s:[1.2,.3],zone:1,k:.8,c:[1,.84,.5]},{p:[-5,43.3,8.35],s:[1.2,.3],zone:1,k:0,c:[1,.84,.5]},{p:[5,43.3,8.35],s:[1.2,.3],zone:1,k:.8,c:[1,.84,.5]},{p:[16,43.3,8.35],s:[1.2,.3],zone:1,k:.8,c:[1,.84,.5]},{p:[0,45.6,2.85],s:[.9,.9],zone:2,k:1.1,c:[.8,1,.85]},{p:[29,30,5.15],s:[1.4,.45],zone:3,k:1.25,c:[1,.84,.5]},{p:[33,30,5.15],s:[1.4,.45],zone:3,k:1.25,c:[1,.84,.5]},{p:[37,30,5.15],s:[1.4,.45],zone:3,k:1.25,c:[1,.84,.5]},{p:[41,30,5.15],s:[1.4,.45],zone:3,k:1.25,c:[1,.84,.5]},{p:[49,6,5.15],s:[.45,1.4],zone:3,k:1.25,c:[1,.84,.5]},{p:[49,10,5.15],s:[.45,1.4],zone:3,k:0,c:[1,.84,.5]},{p:[49,18,5.15],s:[.45,1.4],zone:3,k:0,c:[1,.84,.5]},{p:[49,22,5.15],s:[.45,1.4],zone:3,k:1.25,c:[1,.84,.5]},{p:[49,26,5.15],s:[.45,1.4],zone:3,k:0,c:[1,.84,.5]},{p:[41,-20.1,2.24],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[38.9,-18,2.24],s:[.5,.14],zone:4,k:0,c:[1,.84,.5]},{p:[45,-20.1,2.24],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[38.9,-14,2.24],s:[.5,.14],zone:4,k:0,c:[1,.84,.5]},{p:[59.1,-14,2.24],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[53,.1,2.24],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[38.9,-6,2.24],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[38.9,-2,2.24],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[59.1,-18,7.84],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[59.1,-10,7.84],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[53,.1,7.84],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[53,-20.1,7.84],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[38.9,-6,7.84],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[45,.1,13.439999999999998],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[38.9,-14,13.439999999999998],s:[.5,.14],zone:4,k:0,c:[1,.84,.5]},{p:[49,-20.1,13.439999999999998],s:[.5,.14],zone:4,k:0,c:[1,.84,.5]},{p:[38.9,-10,13.439999999999998],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[53,.1,13.439999999999998],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[41,.1,19.04],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[59.1,-18,19.04],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[49,.1,19.04],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[38.9,-10,19.04],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[57,.1,19.04],s:[.5,.14],zone:4,k:.35,c:[1,.84,.5]},{p:[45,-14,22.45],s:[1.8,.5],zone:4,k:7,c:[.86,1,.82]},{p:[45,-10,22.45],s:[1.8,.5],zone:4,k:7,c:[.86,1,.82]},{p:[45,-6,22.45],s:[1.8,.5],zone:4,k:7,c:[.86,1,.82]},{p:[49,-14,22.45],s:[1.8,.5],zone:4,k:7,c:[.86,1,.82]},{p:[49,-10,22.45],s:[1.8,.5],zone:4,k:7,c:[.86,1,.82]},{p:[49,-6,22.45],s:[1.8,.5],zone:4,k:7,c:[.86,1,.82]},{p:[53,-14,22.45],s:[1.8,.5],zone:4,k:7,c:[.86,1,.82]},{p:[53,-10,22.45],s:[1.8,.5],zone:4,k:7,c:[.86,1,.82]},{p:[53,-6,22.45],s:[1.8,.5],zone:4,k:7,c:[.86,1,.82]},{p:[41,-10,5.05],s:[1,.4],zone:4,k:.8,c:[.86,1,.82]},{p:[57,-10,5.05],s:[1,.4],zone:4,k:.8,c:[.86,1,.82]},{p:[49,-1.6,5.05],s:[1,.4],zone:4,k:.8,c:[.86,1,.82]},{p:[49,-18.4,5.05],s:[1,.4],zone:4,k:.8,c:[.86,1,.82]},{p:[45,-10,-3.25],s:[1.2,.4],zone:4,k:0,c:[1,.6,.35]},{p:[53,-10,-3.25],s:[1.2,.4],zone:4,k:0,c:[1,.6,.35]},{p:[61,-2.6,3.1500000000000004],s:[.6,.6],zone:4,k:.5,c:[1,.84,.5]},{p:[61,-17.2,-3.4499999999999997],s:[.6,.6],zone:4,k:.6,c:[1,.5,.3]},{p:[13,-19.5,6.05],s:[2.2,.6],zone:5,k:1.7,c:[.78,1,.94]},{p:[13,-12.5,6.05],s:[2.2,.6],zone:5,k:1.7,c:[.78,1,.94]},{p:[20,-19.5,6.05],s:[2.2,.6],zone:5,k:1.7,c:[.78,1,.94]},{p:[20,-12.5,6.05],s:[2.2,.6],zone:5,k:1.7,c:[.78,1,.94]},{p:[27,-19.5,6.05],s:[2.2,.6],zone:5,k:0,c:[.78,1,.94]},{p:[27,-12.5,6.05],s:[2.2,.6],zone:5,k:1.7,c:[.78,1,.94]},{p:[10,-7.2,5.55],s:[1,.3],zone:5,k:.4,c:[.78,1,.94]},{p:[10,-24.8,5.55],s:[1,.3],zone:5,k:.4,c:[.78,1,.94]},{p:[18,-7.2,5.55],s:[1,.3],zone:5,k:.4,c:[.78,1,.94]},{p:[18,-24.8,5.55],s:[1,.3],zone:5,k:.4,c:[.78,1,.94]},{p:[26,-7.2,5.55],s:[1,.3],zone:5,k:.4,c:[.78,1,.94]},{p:[26,-24.8,5.55],s:[1,.3],zone:5,k:0,c:[.78,1,.94]},{p:[22.5,-28,3.1500000000000004],s:[.5,.5],zone:5,k:.35,c:[1,.55,.3]},{p:[-9,-16.2,4.1000000000000005],s:[1.2,.4],zone:6,k:0,c:[1,.84,.5]},{p:[-3,-16.2,4.1000000000000005],s:[1.2,.4],zone:6,k:0,c:[1,.84,.5]},{p:[3,-16.2,4.1000000000000005],s:[1.2,.4],zone:6,k:0,c:[1,.84,.5]},{p:[-15,-15,4.65],s:[.6,1.2],zone:6,k:1.1,c:[1,.84,.5]},{p:[-15,-9,4.65],s:[.6,1.2],zone:6,k:1.1,c:[1,.84,.5]},{p:[-15,-3,4.65],s:[.6,1.2],zone:6,k:1.1,c:[1,.84,.5]},{p:[-15,3,4.65],s:[.6,1.2],zone:6,k:0,c:[1,.84,.5]},{p:[-15,8,4.65],s:[.6,1.2],zone:6,k:0,c:[1,.84,.5]},{p:[-21.175,-13.25,2.8000000000000003],s:[1.2,.6],zone:7,k:.75,c:[1,.84,.5]},{p:[-21.175,-5.25,2.8000000000000003],s:[1.2,.6],zone:7,k:.75,c:[1,.84,.5]},{p:[-21.175,2.75,2.8000000000000003],s:[1.2,.6],zone:7,k:.75,c:[1,.84,.5]},{p:[-9.325,-9.3,2.8000000000000003],s:[1.2,.6],zone:7,k:.75,c:[1,.84,.5]},{p:[-9.325,-.7,2.8000000000000003],s:[1.2,.6],zone:7,k:.75,c:[1,.84,.5]}],doors:[[-17.17,-13.2,0,1.04,2.15,1],[-17.17,-5.2,0,1.04,2.15,1],[-17.17,2.8,0,1.04,2.15,1],[-12.83,-9.2,0,1.04,2.15,-1],[-12.83,-.6,0,1.04,2.15,-1]],props:[["desk",-19.472081353177455,-15.25717054034684,0,1.2000099727696667],["chair",-18.772081353177455,-14.65717054034684,0,2.850238728646945],["desk",-20.028377264283424,-14.005783327089452,0,2.267894129579238],["chair",-19.328377264283425,-13.405783327089452,0,5.805264565542815],["cabinet",-24.55,-15.3,0,1.57],["locker",-24.6,-11,0,1.57],["desk",-18.61198764264049,-5.665414220952854,0,5.660998275773757],["chair",-17.91198764264049,-5.065414220952855,0,2.0805954873448895],["desk",-23.53252708469807,-5.129770955436339,0,4.163319663037828],["chair",-22.83252708469807,-4.529770955436339,0,5.625801054438379],["cabinet",-24.55,-7.3,0,1.57],["locker",-24.6,-3,0,1.57],["desk",-18.546859859368976,3.964697046010916,0,4.782324445222754],["chair",-17.846859859368976,4.564697046010916,0,4.4733089983329615],["desk",-20.036226495915248,3.9529912150300253,0,6.138401716979557],["chair",-19.33622649591525,4.552991215030025,0,2.3544014595946066],["cabinet",-24.55,.7,0,1.57],["locker",-24.6,5,0,1.57],["desk",-11.263796839871231,-10.497653977783765,0,1.3953413882708694],["chair",-10.563796839871232,-9.897653977783765,0,2.290678719865868],["desk",-7.882038820677565,-11.32355761861479,0,2.833384414748303],["chair",-7.1820388206775645,-10.723557618614791,0,5.122974323145073],["cabinet",-6.45,-11.4,0,-1.57],["locker",-6.4,-7,0,-1.57],["desk",-10.421291558385983,-2.7083554829225043,0,1.5252783352123898],["chair",-9.721291558385984,-2.108355482922504,0,.5359439090263582],["desk",-7.893834925634813,-2.2168496520648224,0,1.2306711410433637],["chair",-7.193834925634813,-1.6168496520648223,0,5.13224467281452],["cabinet",-6.45,-2.8,0,-1.57],["locker",-6.4,1.6,0,-1.57]],nv:185634,nt:146288,cells:[[0,3242],[3242,3188],[6430,2118],[8548,1693],[10241,150],[10391,9039],[19430,6936],[26366,3964],[30330,3331],[33661,1576],[35237,9066],[44303,6916],[51219,3051],[54270,2901],[57171,3322],[60493,4503],[64996,6414],[71410,1446],[72856,2526],[75382,3891],[79273,343],[79616,7344],[86960,3508],[90468,16150],[106618,7774],[114392,1870],[116262,3344],[119606,18247],[137853,8435]]};var au={desk:[0,3312,[-.75,0,-.38,.75,.8,.394]],chair:[59616,1704,[-.22,-.001,-.249,.22,.98,.22]],cabinet:[90288,3180,[-.49,0,-.26,.49,2.05,.294]],locker:[147528,4020,[-.42,0,-.33,.42,2.12,.357]],door:[219888,3444,[0,.01,-.082,1.03,2.13,.082]],panel:[281880,5916,[-.42,.199,-.14,.42,4.2,.075]],lever:[388368,396,[-.07,-.03,-.03,.07,.03,.272]],lift:[395496,1620,[0,0,-.03,1.12,2.62,.04]],man0:[424656,10080,[-.293,.003,-.11,.303,1.795,.2]],man1:[606096,10080,[-.313,.003,-.36,.313,1.739,.784]],man2:[787536,10080,[-.503,.003,-.56,.503,.885,.624]],man3:[968976,13488,[-.7,.003,-.217,.76,1.82,.21]],phone:[1211760,1584,[-.154,0,-.1,.154,.154,.1]],note:[1240272,36,[-.105,-.148,-.002,.105,.148,.002]],film:[1240920,456,[-.018,0,-.018,.045,.055,.018]],batt:[1249128,528,[-.025,-.024,-.066,.025,.024,.055]]};var Rs=typeof document>"u"?"":new URL(document.querySelector('script[src*="game.js"]').src).search,As=(r=0,t=0,e=0)=>new L(r,t,e),op=-26,ap=-48,Gn=.5,cp=180;var Cs=-.35,Ty=As(),Pn=new mi,Hn=As(),Es=As(),lp=As(),Tr=As(),Qc=new ze,Er=new ae,ni=new He,hp=new Nt,cu=new ae,Ww=new At,Oe={x0:10.4,x1:29.6,z0:9,z1:23},Ar=Ts.lamps.filter(r=>r.k>0).map(r=>({x:r.p[0],y:r.p[2],z:-r.p[1],k:r.k,zone:r.zone})),Ey=["wood","soft","hard","hard","hard","hard","wood","metal","hard","hard","wood","metal","hard","soft","hard"],Ay={desk:[.76,.39,.78],chair:[.24,.24,.98],cabinet:[.47,.25,2.05],locker:[.42,.33,2.12]},Ry=[["desk",-12.5,13.6,0,.4],["chair",-11.4,13.2,0,2.2],["desk",-10.2,12.9,0,.1],["chair",-14.6,21.4,0,1.2],["chair",7.9,13.1,0,4],["desk",8.7,14.2,0,1.5],["cabinet",12.6,10.7,0,3.14],["cabinet",-7.4,10.7,0,3.14],["desk",14.2,28.4,0,2.6],["chair",13.3,27.5,0,5],["desk",15.6,29.6,0,2.2],["chair",-9.2,33.1,0,1],["cabinet",22.5,18,0,-1.57],["locker",22.5,14.2,0,-1.57],["locker",22.5,40.2,0,-1.57],["locker",-22.5,14,0,1.57],["locker",9.6,43.6,0,0],["cabinet",-10,43.6,0,0],["desk",8,41.8,4.5,1.6],["chair",9.2,41.2,4.5,4.9],["locker",20.6,43.6,4.5,0],["cabinet",17.2,43.6,4.5,0],["chair",-6,42,4.5,1],["locker",29,32.42,0,0],["locker",41,32.42,0,0],["chair",37,27.6,0,3.3],["locker",51.42,10,0,-1.57],["chair",46.6,18,0,1.3],["locker",51.42,18,0,-1.57],["desk",48,4.6,0,.3],["chair",49.9,6.1,0,2],["locker",39.5,-4,0,1.57],["desk",57.4,-12,0,1.4],["chair",41,-16,0,1],["locker",58.3,-7.4,-7,-1.57],["locker",39.7,-13,-7,1.57],["desk",47,-9.5,-7,.7],["chair",50,-12,-7,3.5],["cabinet",53,-19.5,-7,3.14],["chair",45.5,-14,-7,.4],["locker",7.5,-19.5,0,1.57],["locker",32.5,-15.5,0,-1.57],["chair",30.8,-8,0,4.1],["chair",9.2,-24.4,0,1.1],["locker",24.2,-29.5,0,3.14],["locker",-5.8,-17.55,0,3.14],["desk",1.6,-15.2,0,.2],["chair",.2,-15.4,0,1.9],["cabinet",-13.4,6.4,0,-1.57],["desk",1.6,-7.2,0,1.57],["chair",.7,-6.8,0,-1.2]],el=[[-3,-1,-9.8,3,3.5,9],[-23.6,-2,-27,0,10.6,-9.8],[0,-2,-27,23.2,10.6,-9.8],[-23.6,-2,-48,0,10.6,-27],[0,-2,-48,23.2,10.6,-27],[23.2,-1,-33,46.2,6.4,-27],[46.2,-1,-33,52.6,6.4,.2],[38.4,-.6,.2,63.4,25,21],[38.4,-8,-1,63.4,-.6,21],[6.4,-3,5.4,38.4,8,31],[-13,-1,13.8,6.4,6,18.6],[-25.6,-1,-9.8,-13,6,18.6]],$i=(r,t,e,n)=>{let i=0,s=0;for(let o=0;o<12;o++){let a=el[o],c=Math.min(t-a[0],a[3]-t,e-a[1],a[4]-e,n-a[2],a[5]-n),l=Math.max(0,Math.min(1,c/2.4+.5));i+=l*r[o],s+=l}return s>.01?i/s:1},Cy=[{x:13,y:4.5,z:-43.84,a:0,name:"\u043D\u0430 \u0431\u0430\u043B\u043A\u043E\u043D\u0435 \u0431\u043E\u043B\u044C\u0448\u043E\u0433\u043E \u0437\u0430\u043B\u0430"},{x:49,y:-7,z:19.8,a:Math.PI,name:"\u043D\u0430 \u0434\u043D\u0435 \u043A\u043E\u043B\u043E\u0434\u0446\u0430"},{x:24.84,y:0,z:28,a:-Math.PI/2,name:"\u0432 \u043D\u0430\u0441\u043E\u0441\u043D\u043E\u0439 \u0437\u0430 \u0431\u0430\u0441\u0441\u0435\u0439\u043D\u0430\u043C\u0438"}],tl=class{async load(t){this.R=t;let[e,n,i]=await Promise.all(["level","props","nav"].map(m=>fetch(`img/${m}.bin${Rs}`).then(p=>{if(!p.ok)throw new Error(m);return p.arrayBuffer()}))),s=Ts.nv,o=new Float32Array(e,0,s*3),a=new Int8Array(e,s*12,s*4),c=new Uint16Array(e,s*16,s*2),l=new Uint8Array(e,s*20,s),h=new Uint32Array(e,Math.ceil(s*21/4)*4,Ts.nt*3),u={position:new Ot(o,3),normal:new Ot(a,4,!0),luv:new Ot(c,2,!0),mat:new Ot(l,1)};for(let[m,p]of Ts.cells){let _=new Ie,v=h.slice(m*3,(m+p)*3);for(let M in u)_.setAttribute(M,u[M]);_.setIndex(new Ot(v,1)),Er.makeEmpty();for(let M of v)Er.expandByPoint(Hn.fromArray(o,M*3));_.boundingBox=Er.clone(),_.boundingSphere=Er.getBoundingSphere(new On);let x=new fe(_,t.level);x.matrixAutoUpdate=!1,t.scene.add(x)}let f=new Ie;f.setAttribute("position",u.position),f.setIndex(new Ot(h.slice(),1)),this.geo=f,this.uv=c,this.mt=l,this.bvh=new jc(f);let d=new DataView(i),g=d.getUint32(0,!0),y=this.nav={n:g,x:new Float32Array(g),y:new Float32Array(g),z:new Float32Array(g),l:new Int32Array(g*4),w:new Uint8Array(g),c:new Float32Array(g),col:new Map};for(let m=0;m<g;m++){let p=4+m*14,_=d.getUint8(p),v=d.getUint8(p+1);y.x[m]=op+(_+.5)*Gn,y.z[m]=ap+(v+.5)*Gn,y.y[m]=d.getInt16(p+2,!0)/100;for(let M=0;M<4;M++){let w=d.getUint16(p+4+M*2,!0);y.l[m*4+M]=w===65535?-1:w}y.c[m]=d.getUint8(p+12)/10,y.w[m]=d.getUint8(p+13);let x=v*cp+_;y.col.has(x)||y.col.set(x,[]),y.col.get(x).push(m)}this.pg={};for(let m in au){let[p,_,v]=au[m],x=new Ie,M=new Float32Array(n,p,_*3),w=new Int8Array(n,p+_*12,_*4),T=new Uint8Array(n,p+_*16,_*2),R=new Uint8Array(_),S=new Uint8Array(_);for(let b=0;b<_;b++)R[b]=T[b*2],S[b]=T[b*2+1];x.setAttribute("position",new Ot(M,3)),x.setAttribute("normal",new Ot(w,4,!0)),x.setAttribute("mat",new Ot(R,1)),x.setAttribute("ao",new Ot(S,1,!0)),this.pg[m]=x}this.water=t.water(Oe.x0,Oe.z0,Oe.x1,Oe.z1,Cs),this.sampleAt(20,.3,8,this.water.material.uniforms.uOn.value,this.water.material.uniforms.uAmb.value),this.reset()}mesh(t,e,n,i,s){let o=new fe(this.pg[t],this.R.propMat());return o.position.set(e,n,i),o.rotation.y=s,this.R.scene.add(o),o.userData.t=0,o}reset(){for(let t of[...this.props||[],...this.doors||[],...this.pan||[],...this.leaf||[]])this.R.scene.remove(t.m),t.m.material.dispose(),t.lever&&(this.R.scene.remove(t.lever),t.lever.material.dispose()),t.sh&&this.R.scene.remove(t.sh);this.extra||=[],this.blob||=new Be({glslVersion:jn,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:"out vec2 v; void main() { v = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"precision highp float; in vec2 v; out vec4 o; void main() { vec2 q = max(abs(v) - .45, 0.) / .55; o = vec4(0., 0., 0., .62 * pow(max(1. - length(q), 0.), 1.6)); }"}),this.blobG||=new Yn(1,1).rotateX(-Math.PI/2),this.props=[],this.doors=Ts.doors.map(([t,e,,,,n])=>({x:t,y:0,z:-(e-.52),s:n,a:Math.PI/2,t:0,open:0,hp:3,m:this.mesh("door",t,0,-(e-.52),Math.PI/2)})),this.props=[...Ts.props,...Ry].map(([t,e,n,i,s])=>{let[o,a,c]=Ay[t],l={kd:t,x:e,y:i,z:-n,a:s,w:o,d:a,h:c,vx:0,vz:0,va:0,fix:t==="locker",m:this.mesh(t,e,i,-n,s)},h=l.sh=new fe(this.blobG,this.blob);h.scale.set(o*2+.5,1,a*2+.5),h.layers.set(1),this.R.scene.add(h);let u=this.ground(l.x,l.y+1,l.z,2);return u&&(l.y=u.y),l});for(let t of this.props)if(!t.fix)for(let e=0;e<12&&(this.hits(t)||this.touch(t));e++)t.x+=Math.cos(e*2.4)*.16*(e+1)*.4,t.z+=Math.sin(e*2.4)*.16*(e+1)*.4;for(let t of this.props)this.sync(t);this.blk=new Uint8Array(this.nav.n);for(let t=0;t<this.nav.n;t++)for(let e of this.props)Math.abs(e.y-this.nav.y[t])<1.4&&Math.hypot(e.x-this.nav.x[t],e.z-this.nav.z[t])<e.w+.2&&(this.blk[t]=e.fix?2:1);this.pan=Cy.map(t=>{let e={...t,done:0,k:0,m:this.mesh("panel",t.x,t.y,t.z,t.a)};return e.lever=this.mesh("lever",t.x+Math.sin(t.a)*.1-Math.cos(t.a)*.16,t.y+1.31,t.z+Math.cos(t.a)*.1+Math.sin(t.a)*.16,t.a),e}),this.leaf=[-1,1].map(t=>{let e=this.mesh("lift",t<0?-1.12:0,0,-44.15,0);return{s:t,m:e,k:0}}),this.lift=0}sync(t){t.sh&&(t.m.position.set(t.x,t.y,t.z),t.m.rotation.y=t.a,t.sh.position.set(t.x,t.y+.012,t.z),t.sh.rotation.y=t.a)}first(t,e,n){return Pn.origin.copy(t),Pn.direction.copy(e),this.bvh.raycastFirst(Pn,Ae,0,n)}ground(t,e,n,i=4){Pn.origin.set(t,e,n),Pn.direction.set(0,-1,0);let s=this.bvh.raycastFirst(Pn,Ae,0,i);return s&&s.face.normal.y>.5?{y:e-s.distance,n:s.face.normal,m:Ey[this.mt[s.face.a]]}:null}roof(t,e,n,i=6){Pn.origin.set(t,e,n),Pn.direction.set(0,1,0);let s=this.bvh.raycastFirst(Pn,Ae,0,i);return s?s.distance:i}sampleAt(t,e,n,i,s){this.lmAt(Hn.set(t,e+.6,n),Ty.set(0,-1,0),i,s,14)}lmAt(t,e,n,i,s=3){Pn.origin.copy(t),Pn.direction.copy(e);let o=this.bvh.raycastFirst(Pn,Ae,0,s);if(!o)return n.set(.02,.02,.02),i.set(.004,.004,.004);let a=this.geo.attributes.position.array,{a:c,b:l,c:h}=o.face,u=this.uv;Qc.a.fromArray(a,c*3),Qc.b.fromArray(a,l*3),Qc.c.fromArray(a,h*3),Qc.getBarycoord(o.point,Hn),this.R.sample((u[c*2]*Hn.x+u[l*2]*Hn.y+u[h*2]*Hn.z)/65535,(u[c*2+1]*Hn.x+u[l*2+1]*Hn.y+u[h*2+1]*Hn.z)/65535,n,i)}light(t,e,n,i,s,o){let a=t.material.uniforms,c=t.userData;if((c.t=(c.t||0)-e)<=0||n){c.t=.12+Math.random()*.08,c.on||=As(),c.am||=As(),c.on.set(0,0,0),c.am.set(0,0,0);let h=t.position;for(let u=0;u<3;u++)this.sampleAt((i??h.x)+Math.cos(u*2.1)*.5,s??h.y+.5,(o??h.z)+Math.sin(u*2.1)*.5,Es,lp),c.on.addScaledVector(Es,1/3),c.am.addScaledVector(lp,1/3)}let l=n?1:Math.min(1,e*7);a.uOn.value.lerp(c.on,l),a.uAmb.value.lerp(c.am,l),a.uR&&a.uR.value.setFromMatrix4(t.matrixWorld),a.uZ&&(a.uZ.value=$i(this.R.g.uZP.value,i??t.position.x,(s??t.position.y)+.5,o??t.userData.z??t.position.z))}relight(t,e){this.tick=(this.tick||0)+1;let n=this.lights||=[];if(this.tick===1||this.dirty){this.dirty=0,n.length=0;for(let i of this.props)n.push(i.m);for(let i of this.doors)n.push(i.m);for(let i of this.pan)n.push(i.m,i.lever);for(let i of this.leaf)i.m.userData.z=-43,n.push(i.m);for(let i of this.extra)n.includes(i)||n.push(i);for(let i of n)i.updateMatrixWorld(),this.light(i,0,1,void 0,void 0,i.userData.z)}for(let i of this.props)i.hot>0&&(i.hot-=t,this.light(i.m,t));for(let i of this.doors)i.mv&&this.light(i.m,t);for(let i of n)i.visible=i.position.distanceToSquared(e)<2500,i.visible&&(i.material.uniforms.uZ.value=$i(this.R.g.uZP.value,i.position.x,i.position.y+.5,i.userData.z??i.position.z))}hits(t,e=t.x,n=t.z,i=t.a){return hp.makeRotationY(i).setPosition(e,t.y,n),cu.min.set(-t.w+.02,.14,-t.d+.02),cu.max.set(t.w-.02,t.h-.04,t.d-.02),this.bvh.intersectsBox(cu,hp)}touch(t,e=t.x,n=t.z,i=t.a){for(let s of this.props)if(s!==t&&Math.abs(s.y-t.y)<1.5&&Math.hypot(s.x-e,s.z-n)<2&&hu(e,n,i,t.w-.02,t.d-.02,s.x,s.z,s.a,s.w-.02,s.d-.02))return s;for(let s of this.doors)if(s.hp>0&&Math.abs(t.y)<1){let o=vi(s);if(Math.hypot(o.x-e,o.z-n)<2&&hu(e,n,i,t.w-.02,t.d-.02,o.x,o.z,o.a,o.w,o.d))return s}return null}shove(t,e,n,i,s=1){let o=0,a=(c,l,h)=>{if(this.hits(t,c,l,h))return 0;let u=this.touch(t,c,l,h);if(u)if(u.kd&&!u.fix&&s&&this.shove(u,e*.9,n*.9,0,s-1)){if(this.touch(t,c,l,h))return 0}else return 0;let f=this.ground(c,t.y+.5,l,1.2);return!f||Math.abs(f.y-t.y)>.3?0:(t.x=c,t.z=l,t.a=h,t.y=f.y,1)};return a(t.x+e,t.z+n,t.a+i)?o=1:(e&&a(t.x+e,t.z,t.a)&&(o=1),n&&a(t.x,t.z+n,t.a)&&(o=1),i&&a(t.x,t.z,t.a+i)&&(o=1)),o&&(t.hot=1,this.sync(t)),o}los(t,e,n=1){Tr.subVectors(e,t);let i=Tr.length();if(i<.01)return!0;if(Tr.divideScalar(i),this.first(t,Tr,i-.05))return!1;if(n){for(let s of this.doors)if(s.hp>0){let o=vi(s);if(lu(t,Tr,i,o))return!1}for(let s of this.props)if(s.kd==="cabinet"&&lu(t,Tr,i,s))return!1}return!0}capsule(t,e,n,i){for(let s=0;s<3;s++){ni.start.set(t.x,t.y+n,t.z),ni.end.set(t.x,t.y+Math.max(i,n+.01),t.z),Er.setFromPoints([ni.start,ni.end]).expandByScalar(e);let o=0;if(this.bvh.shapecast({intersectsBounds:a=>a.intersectsBox(Er),intersectsTriangle:a=>{let c=a.closestPointToSegment(ni,Hn,Es);if(c<e){let l=e-c;if(Es.sub(Hn).normalize(),Es.lengthSq()<.5)return!1;ni.start.addScaledVector(Es,l),ni.end.addScaledVector(Es,l),o=1}return!1}}),!o)break;t.x=ni.start.x,t.y=ni.start.y-n,t.z=ni.start.z}return t}solid(t,e,n,i){i.on=null;let s=(o,a)=>{if(t.y+n<o.y||Math.abs(o.x-t.x)>2||Math.abs(o.z-t.z)>2)return;let c=Math.sin(o.a),l=Math.cos(o.a),h=t.x-o.x,u=t.z-o.z,f=h*l-u*c,d=h*c+u*l,g=Math.max(-o.w,Math.min(o.w,f)),y=Math.max(-o.d,Math.min(o.d,d));if(t.y>o.y+o.h-.3){f===g&&d===y&&t.y<o.y+o.h+.5&&(i.on=o);return}let m=f-g,p=d-y,_=Math.hypot(m,p);if(_>=e)return;if(_<1e-4){let M=o.w-Math.abs(f),w=o.d-Math.abs(d);M<w?(m=Math.sign(f)*(M+e),p=0):(p=Math.sign(d)*(w+e),m=0)}else m*=(e-_)/_,p*=(e-_)/_;let v=m*l+p*c,x=-m*c+p*l;t.x+=v,t.z+=x,a&&i.push?.(o,-v,-x)};for(let o of this.props)s(o,!o.fix);for(let o of this.doors)o.hp>0&&s(vi(o));this.lift<.8&&s(Py)}pick(t,e,n){let i=this.first(t,e,n),s=null,o=i?i.distance+.12:n,a=(c,l,h)=>{let u=lu(t,e,o,l);u!==null&&u!==!1&&u<o&&(o=u,s={kind:h,q:c,d:u})};for(let c of this.props)Math.hypot(c.x-t.x,c.z-t.z)<n+1.5&&(c.deco||a(c,c,c.fix?"locker":"move"));for(let c of this.doors)c.hp>0&&a(c,vi(c),"door");for(let c of this.pan)a(c,{x:c.x,y:c.y+.9,z:c.z,a:c.a,w:.5,d:.25,h:1.3},"panel");return s}node(t,e,n,i=0,s=6){let o=this.nav,a=Math.floor((t-op)/Gn),c=Math.floor((n-ap)/Gn),l=-1,h=1e9;for(let u=0;u<=s;u++){for(let f=-u;f<=u;f++)for(let d=-u;d<=u;d+=Math.abs(f)===u?1:2*u||1)for(let g of o.col.get((c+f)*cp+a+d)||[]){if(i&&!o.w[g])continue;let y=Math.hypot(o.x[g]-t,o.z[g]-n)+Math.abs(o.y[g]-e)*1.6;y<h&&(h=y,l=g)}if(l>=0&&h<(u+1)*Gn)break}return h<3.4?l:-1}path(t,e,n=1){let i=this.nav,s=i.n;if(this.gs||=new Float32Array(s),this.pv||=new Int32Array(s),this.st||=new Int32Array(s),this.run=(this.run||0)+1,t<0||e<0)return null;let o=[],a=[],{gs:c,pv:l,st:h,run:u}=this,f=i.x[e],d=i.y[e],g=i.z[e],y=v=>Math.hypot(i.x[v]-f,i.z[v]-g)+Math.abs(i.y[v]-d),m=(v,x)=>{let M=o.length;for(o.push(v),a.push(x);M;){let w=M-1>>1;if(a[w]<=a[M])break;[o[w],o[M]]=[o[M],o[w]],[a[w],a[M]]=[a[M],a[w]],M=w}},p=()=>{let v=o[0],x=o.pop(),M=a.pop();if(o.length){o[0]=x,a[0]=M;let w=0;for(;;){let T=w,R=w*2+1;if(R<o.length&&a[R]<a[T]&&(T=R),R+1<o.length&&a[R+1]<a[T]&&(T=R+1),T===w)break;[o[T],o[w]]=[o[w],o[T]],[a[T],a[w]]=[a[w],a[T]],w=T}}return v};c[t]=0,l[t]=-1,h[t]=u,m(t,y(t));let _=0;for(;o.length&&_++<14e3;){let v=p();if(v===e){let x=[];for(let M=e;M>=0;M=l[M])x.push(M);return x.reverse()}for(let x=0;x<4;x++){let M=i.l[v*4+x];if(M<0||(n?!i.w[M]||this.blk[M]>1:this.blk[M]))continue;let w=n?Math.max(0,4-i.w[M])*.35:0,T=c[v]+Gn*(1+w)+Math.abs(i.y[M]-i.y[v]);(h[M]!==u||T<c[M]-1e-4)&&(c[M]=T,l[M]=v,h[M]=u,m(M,T+y(M)))}}return null}update(t,e){for(let n of this.props){let i=Math.hypot(n.vx,n.vz);if(i>.05||Math.abs(n.va)>.05){!this.shove(n,n.vx*t,n.vz*t,n.va*t)&&i>1&&(e.snd.at("thud",n,Math.min(1,i*.2)),n.vx*=-.3,n.vz*=-.3);let s=Math.exp(-t*4);n.vx*=s,n.vz*=s,n.va*=s}}for(let n of this.doors){if(n.hp<=0)continue;let i=n.open?1:0;if(n.mv=Math.abs(n.t-i)>.004||n.jolt>0,n.mv){let s=n.t,o=n.a;n.t+=Math.sign(i-n.t)*Math.min(Math.abs(i-n.t),t*1.9),n.jolt=Math.max(0,(n.jolt||0)-t*3),n.a=Math.PI/2+n.s*(n.t*1.75+Math.sin(n.jolt*24)*n.jolt*.06);let a=vi(n);for(let c of this.props)if(c.y<1&&Math.hypot(c.x-a.x,c.z-a.z)<1.8&&hu(c.x,c.z,c.a,c.w-.03,c.d-.03,a.x,a.z,a.a,a.w-.05,a.d)){n.t=s,n.a=o,n.stuck=1,n.open&&s<.3?n.open=0:n.open=s>.5?1:0;break}n.m.rotation.y=n.a}}for(let n of this.pan){let i=n.done?1.1:-.5;n.k+=(i-n.k)*Math.min(1,t*8),n.lever.rotation.set(n.k,n.a,0,"YXZ"),n.m.material.uniforms.uGlow.value=0}for(let n of this.leaf){let i=(n.s<0?-1.12:0)+n.s*this.lift*1.1;n.m.position.x!==i&&(n.m.position.x=i)}}},Py={x:0,y:0,z:-44.05,a:0,w:1.15,d:.08,h:2.6},vi=r=>({x:r.x+Math.cos(r.a)*.52,y:r.y,z:r.z-Math.sin(r.a)*.52,a:r.a,w:.5,d:.04,h:2.13}),lu=(r,t,e,n)=>{let i=Math.sin(n.a),s=Math.cos(n.a),o=r.x-n.x,a=r.z-n.z,c=[o*s-a*i,r.y-n.y,o*i+a*s],l=[t.x*s-t.z*i,t.y,t.x*i+t.z*s],h=[-n.w,0,-n.d],u=[n.w,n.h,n.d],f=0,d=e;for(let g=0;g<3;g++){if(Math.abs(l[g])<1e-6){if(c[g]<h[g]||c[g]>u[g])return null;continue}let y=(h[g]-c[g])/l[g],m=(u[g]-c[g])/l[g];if(y>m&&([y,m]=[m,y]),f=Math.max(f,y),d=Math.min(d,m),f>d)return null}return f+1e-6},hu=(r,t,e,n,i,s,o,a,c,l)=>{let h=[[Math.cos(e),-Math.sin(e)],[Math.sin(e),Math.cos(e)],[Math.cos(a),-Math.sin(a)],[Math.sin(a),Math.cos(a)]],u=s-r,f=o-t;for(let[d,g]of h){let y=Math.abs(u*d+f*g),m=n*Math.abs(h[0][0]*d+h[0][1]*g)+i*Math.abs(h[1][0]*d+h[1][1]*g),p=c*Math.abs(h[2][0]*d+h[2][1]*g)+l*Math.abs(h[3][0]*d+h[3][1]*g);if(y>m+p)return!1}return!0};var Rr=`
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
`,uu=`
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
`,Iy=`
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
`,fp="if (uTrip > .01) w.xyz += uTrip * .16 * vec3(sin(w.y * .9 + uTime * 1.1 + w.z * .3), sin(w.x * .5 + w.z * .6 + uTime * .8) * .6, cos(w.y * .8 - uTime * .9 + w.x * .4)) * smoothstep(.5, 3., length(w.xyz - uCam));",Ly=`
uniform float uZP[12];
const vec3 ZA[12] = vec3[12](${el.map(r=>`vec3(${r.slice(0,3).map(t=>t.toFixed(2)).join()})`).join()});
const vec3 ZB[12] = vec3[12](${el.map(r=>`vec3(${r.slice(3).map(t=>t.toFixed(2)).join()})`).join()});
float zone(vec3 p) { float s = 0., w = 0.; for (int i = 0; i < 12; i++) { vec3 a = min(p - ZA[i], ZB[i] - p); float k = clamp(min(a.x, min(a.y, a.z)) / 2.4 + .5, 0., 1.); s += k * uZP[i]; w += k; } return w > .01 ? s / w : 1.; }
`,Dy=Ly+`
in vec2 luv; in float mat; out float vZ;
uniform float uTrip, uTime; uniform vec3 uCam;
out vec3 vP, vN; out vec2 vL; flat out float vM;
void main() { vec4 w = vec4(position, 1.); vP = w.xyz; vN = normal; vL = luv; vM = mat; vZ = zone(position + normal * .3); ${fp} gl_Position = projectionMatrix * viewMatrix * w; }`,Ny=Rr+uu+Iy+`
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
  vec3 base = (on * on * ${(go.on*.56).toFixed(4)} * uPow * vZ * mix(.0, 1., gm) + am * am * ${go.amb.toFixed(4)} * 1.6 * (.3 + .7 * gm)) * rel * key(vP, G);
  vec3 l = lit(vP, N, G, V, r, base, s);
  vec3 c = alb * l * 1.55 + s;
  if (em > .5) c = alb * (on.r > .2 || G.y < -.5 ? 1. : .3) * vec3(1., .88, .62) * (3.4 * uPow * gm * vZ + .02);
  c = watch(c, l, G, vP, V);
  o = vec4(haze(c, d), 1.);
}`,Uy=`
in float mat, ao;
uniform float uTrip, uTime; uniform vec3 uCam;
out vec3 vP, vN, vO, vG; out float vA; flat out float vM;
void main() { vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vO = position; vG = normal; vN = normalize(mat3(modelMatrix) * normal); vM = mat; vA = ao; gl_Position = projectionMatrix * viewMatrix * w; }`,Fy=Rr+uu+`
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
}`,dp=`
uniform highp sampler2D tBones;
mat4 bm(float i) { int k = int(i + .5) * 3; vec4 a = texelFetch(tBones, ivec2(k, 0), 0), b = texelFetch(tBones, ivec2(k + 1, 0), 0), c = texelFetch(tBones, ivec2(k + 2, 0), 0); return mat4(a.x, b.x, c.x, 0., a.y, b.y, c.y, 0., a.z, b.z, c.z, 0., a.w, b.w, c.w, 1.); }
mat4 sk(vec4 i, vec4 w) { mat4 m = bm(i.x) * w.x; if (w.y > 0.) m += bm(i.y) * w.y; if (w.z > 0.) m += bm(i.z) * w.z; if (w.w > 0.) m += bm(i.w) * w.w; return m; }
`,zy=r=>`
in vec4 col, bi, bw;
`+dp+`
uniform float uTrip, uTime; uniform vec3 uCam;
out vec3 vP, vN, vO, vR; out vec4 vC;
void main() { mat4 m = sk(bi, bw); vec4 w = m * vec4(position, 1.); vP = w.xyz; vO = position; vR = normal; vC = col; vN = normalize(mat3(m) * normal); ${r?fp:""} gl_Position = projectionMatrix * viewMatrix * w; }`,By=r=>Rr+(r?uu+"uniform vec3 uPO, uPOn[8], uPAm[8]; uniform mat3 uPR;":"")+`
uniform vec3 uOn, uAmb; uniform float uHurt, uFade, uWet, uZ;
in vec3 vP, vN, vO, vR; in vec4 vC;
out vec4 o;
void main() {
${r?`  if (vC.a > .4 && vC.a < .6) {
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
  vec3 G = normalize(vN);
  float e = .004;
  float n0 = vn(vO * 46.) + .6 * vn(vO * vec3(120., 60., 120.)) + .5 * vn(vO * 15.);
  vec3 g = vec3(vn(vO * 46. + vec3(.35, 0, 0)) + .6 * vn(vO * vec3(120., 60., 120.) + vec3(.4, 0, 0)), vn(vO * 46. + vec3(0, .35, 0)) + .6 * vn(vO * vec3(120., 60., 120.) + vec3(0, .4, 0)), vn(vO * 46. + vec3(0, 0, .35)) + .6 * vn(vO * vec3(120., 60., 120.) + vec3(0, 0, .4))) + .5 * vn(vO * 15.) - n0;
  vec3 N = normalize(G - (g - G * dot(g, G)) * ${r?"1.15":".55"});
  vec3 alb = pow(vC.rgb, vec3(2.2)) * (.72 + .38 * n0);
  ${r?"float bl = vn(vO * 9.) * .6 + vn(vO * 27.) * .4; alb *= mix(vec3(.42, .36, .33), vec3(.95, .93, .86), smoothstep(.25, .75, bl)); alb *= .55 + .45 * smoothstep(.02, .22, abs(vn(vO * vec3(34., 70., 34.)) - .5));":""}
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
}`,Oy=Rr+`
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
}`,ky=`
in float rnd; uniform vec3 uCam; uniform float uTime, uH; out float vD; out vec3 vP;
void main() { vec3 p = position * 14. + vec3(sin(uTime * .13 + rnd * 40.), -uTime * .05 * (.3 + rnd) , cos(uTime * .11 + rnd * 70.)) ; p = mod(p - uCam + 7., 14.) - 7. + uCam; vP = p; vec4 q = viewMatrix * vec4(p, 1.); vD = -q.z; gl_Position = projectionMatrix * q; gl_PointSize = clamp(uH * .0045 * (.5 + rnd) / max(-q.z, .3), 1., 5.); }`,Vy=Rr+`
in float vD; in vec3 vP; out vec4 o;
void main() { vec3 L = vP - uFP; float d = length(L); float c = dot(L / d, uFD); float k = (smoothstep(.80, .95, c) * .3 + smoothstep(.94, .99, c)) / (1. + d * d * .16) * uFC.r * .05; if (k < .004) discard; o = vec4(uFC / max(uFC.r, .01) * k, 1.); }`,Hy="out vec2 v; void main() { v = uv; gl_Position = vec4(position.xy, 0., 1.); }",Gy="precision highp float; uniform sampler2D t; uniform vec2 px; uniform float cut; in vec2 v; out vec4 o; void main() { vec3 c = vec3(0.); float w = 0.; for (int i = -6; i <= 6; i++) { float k = exp(-float(i * i) * .07); vec3 q = texture(t, v + px * float(i) * 1.5).rgb; float l = max(q.r, max(q.g, q.b)); c += q * (cut > 0. ? smoothstep(cut, cut * 2.4, l) : 1.) * k; w += k; } o = vec4(min(c / w, vec3(8.)), 1.); }",Wy=`precision highp float;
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
}`,up=()=>new Nt,nl=class{constructor(t){let e=this.r=new Ac({canvas:t,antialias:!1,powerPreference:"high-performance"});e.outputColorSpace=di,e.autoClear=!1,e.info.autoReset=!1,this.scene=new ir,this.scene.matrixWorldAutoUpdate=!0,this.cam=new Fe(72,1,.06,160),this.cam.rotation.order="YXZ",this.cam.layers.enable(1),this.scene.add(this.cam),this.fcam=new Fe(74,1,.15,42),this.kcam=new Fe(104,1,.3,40),this.lines=620;let n=a=>{let c=new yn(a,a,{minFilter:ke,magFilter:ke});return c.depthTexture=new ds(a,a,Kn),c};this.s1=n(1024),this.s2=n(512);let i=()=>new L;this.g={uCam:{value:i()},uFogC:{value:i()},uFP:{value:i()},uFD:{value:new L(0,0,-1)},uFC:{value:i()},uKP:{value:i()},uTime:{value:0},uTrip:{value:0},uUnder:{value:0},uPow:{value:1},uFM:{value:up()},uKM:{value:up()},uKW:{value:0},tShadow:{value:this.s1.depthTexture},tKey:{value:this.s2.depthTexture},uPL:{value:Array.from({length:4},()=>new ge)},uPC:{value:Array.from({length:4},i)},uDark:{value:Array.from({length:6},()=>new ge)},tA:{value:null},tB:{value:null},tOn:{value:null},tAmb:{value:null},uH:{value:600},uZP:{value:new Float32Array(12).fill(1)}},this.depth=new Be({glslVersion:jn,vertexShader:"void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"precision mediump float; out vec4 o; void main() { o = vec4(1.); }",side:Ae}),this.level=this.mat(Dy,Ny,{}),this.flat=new fs;let s=(a={})=>new yn(8,8,{type:Hi,depthBuffer:!1,minFilter:$e,magFilter:$e,...a});this.main=s({depthBuffer:!0}),this.b=[s(),s(),s(),s()];let o=(a,c)=>{let l=new ir,h=new Be({glslVersion:jn,vertexShader:Hy,fragmentShader:a,uniforms:c,depthTest:!1,depthWrite:!1}),u=new fe(new Yn(2,2),h);return u.frustumCulled=!1,l.add(u),{s:l,u:c}};this.bl=o(Gy,{t:{value:null},px:{value:new At},cut:{value:0}}),this.fx={t:{value:this.main.texture},tG:{value:this.b[1].texture},tG2:{value:this.b[3].texture},res:{value:new At},uTime:this.g.uTime,uHit:{value:0},uTrip2:{value:0},uGain:{value:1.25},uFadeK:{value:0},uFear:{value:0},uVhs:{value:1},uTire:{value:0},uLens:{value:Array.from({length:5},()=>new ge)}},this.post=o(Wy,this.fx),this.beasts=[],this.size()}mat(t,e,n,i={}){return new Be({glslVersion:jn,vertexShader:t,fragmentShader:e,uniforms:{...this.g,...n},...i})}propMat(){return this.mat(Uy,Fy,{uOn:{value:new L},uAmb:{value:new L},uR:{value:new Ut},uGlow:{value:0},uZ:{value:1}})}beastMat(t,e){return this.mat(zy(e),By(e),{...e?{uPO:{value:new L},uPR:{value:new Ut},uPOn:{value:Array.from({length:8},()=>new L)},uPAm:{value:Array.from({length:8},()=>new L)}}:{},tBones:{value:t},uOn:{value:new L},uAmb:{value:new L},uZ:{value:1},uHurt:{value:0},uFade:{value:0},uWet:{value:.55}})}dropMat(t){return this.mat(t,Rr+"in vec3 vP, vN; out vec4 o; void main() { vec3 V = uCam - vP, s, N = normalize(vN); float d = length(V); V /= d; vec3 l = lit(vP, N, N, V, .06, vec3(.02), s); float f = pow(1. - abs(dot(N, V)), 2.); o = vec4(haze(vec3(.42, .40, .30) * l * (.35 + .5 * f) + s * 1.6, d), .30 + .55 * f); }",{},{transparent:!0,depthWrite:!1})}beastDepth(t){return new Be({glslVersion:jn,uniforms:{tBones:{value:t}},vertexShader:"precision highp float; in vec4 bi, bw;"+dp+"void main() { gl_Position = projectionMatrix * viewMatrix * (sk(bi, bw) * vec4(position, 1.)); }",fragmentShader:"precision mediump float; out vec4 o; void main() { o = vec4(1.); }",side:Ae})}water(t,e,n,i,s){let o=new Yn(n-t,i-e);o.rotateX(-Math.PI/2),o.translate((t+n)/2,s,(e+i)/2);let a=new fe(o,this.mat("out vec3 vP; void main() { vP = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",Oy,{uOn:{value:new L},uAmb:{value:new L}},{transparent:!0,side:Ae,depthWrite:!1}));return a.layers.set(1),this.scene.add(a),a}dust(){let e=new Float32Array(2700),n=new Float32Array(900);for(let o=0;o<900;o++)e[o*3]=Math.random(),e[o*3+1]=Math.random(),e[o*3+2]=Math.random(),n[o]=Math.random();let i=new Ie;i.setAttribute("position",new Ot(e,3)),i.setAttribute("rnd",new Ot(n,1));let s=new no(i,this.mat(ky,Vy,{},{blending:oo,transparent:!0,depthWrite:!1}));s.frustumCulled=!1,s.layers.set(1),this.scene.add(s)}async tex(t){let e=new Image;return e.src=t,await e.decode(),e}async load(){let[t,e,n,i]=await Promise.all(["a","b","lm_on","lm_amb"].map(l=>this.tex(`img/${l}.webp${Rs}`))),s=t.width,o=t.height/s,a=document.createElement("canvas");a.width=s,a.height=s;let c=a.getContext("2d",{willReadFrequently:!0});for(let[l,h]of[["tA",t],["tB",e]]){let u=new Uint8Array(s*s*4*o);for(let d=0;d<o;d++)c.clearRect(0,0,s,s),c.drawImage(h,0,-d*s),u.set(c.getImageData(0,0,s,s).data,d*s*s*4);let f=new us(u,s,s,o);f.wrapS=f.wrapT=Ks,f.magFilter=$e,f.minFilter=$n,f.generateMipmaps=!0,f.anisotropy=Math.min(8,this.r.capabilities.getMaxAnisotropy()),f.needsUpdate=!0,this.g[l].value=f}this.lm={};for(let[l,h]of[["tOn",n],["tAmb",i]]){let u=new Je(h);u.flipY=!1,u.generateMipmaps=!1,u.minFilter=u.magFilter=$e,u.needsUpdate=!0,this.g[l].value=u;let f=document.createElement("canvas");f.width=f.height=1024;let d=f.getContext("2d",{willReadFrequently:!0});d.drawImage(h,0,0,1024,1024),this.lm[l]=d.getImageData(0,0,1024,1024).data}}sample(t,e,n,i){let s=(Math.min(1023,Math.floor(e*1024))*1024+Math.min(1023,Math.floor(t*1024)))*4,o=(a,c)=>(a[s+c]/255)**2;n.set(o(this.lm.tOn,0),o(this.lm.tOn,1),o(this.lm.tOn,2)).multiplyScalar(go.on*.56),i.set(o(this.lm.tAmb,0),o(this.lm.tAmb,1),o(this.lm.tAmb,2)).multiplyScalar(go.amb)}size(t=innerWidth,e=innerHeight){let n=Math.round(Math.min(this.lines,e*(devicePixelRatio||1))),i=Math.round(n*t/e);this.r.setSize(i,n,!1),this.main.setSize(i,n);let s=(o,a)=>o.setSize(Math.ceil(i/a),Math.ceil(n/a));s(this.b[0],3),s(this.b[1],3),s(this.b[2],12),s(this.b[3],12),this.fx.res.value.set(i,n),this.g.uH.value=n,this.cam.aspect=t/e,this.cam.updateProjectionMatrix(),this.w=i,this.h=n}shadow(t,e,n){let{r:i,scene:s}=this;t.updateMatrixWorld(),i.setRenderTarget(e),i.clear(),n?(s.overrideMaterial=this.depth,t.layers.set(0),i.render(s,t),s.overrideMaterial=null):(s.overrideMaterial=this.depth,t.layers.set(3),i.render(s,t),s.overrideMaterial=null),t.layers.set(2),i.render(s,t)}draw(){let{r:t,scene:e,cam:n,g:i,fcam:s,kcam:o}=this;t.info.reset(),n.updateMatrixWorld(),i.uCam.value.setFromMatrixPosition(n.matrixWorld),i.uFC.value.x>0&&(s.position.copy(i.uFP.value),s.lookAt(i.uFP.value.x+i.uFD.value.x,i.uFP.value.y+i.uFD.value.y,i.uFP.value.z+i.uFD.value.z),this.shadow(s,this.s1,!0),i.uFM.value.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse)),i.uKW.value>0&&(this.shadow(o,this.s2,!1),i.uKM.value.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),i.uKP.value.copy(o.position)),t.setClearColor(0,1),t.setRenderTarget(this.main),t.clear(),t.render(e,n);let a=(c,l,h,u,f)=>{this.bl.u.t.value=c.texture,this.bl.u.px.value.set(h/l.width,u/l.height),this.bl.u.cut.value=f,t.setRenderTarget(l),t.render(this.bl.s,this.flat)};a(this.main,this.b[0],1,0,.55),a(this.b[0],this.b[1],0,1,0),a(this.b[1],this.b[2],1,0,0),a(this.b[2],this.b[3],0,1,0),t.setRenderTarget(null),t.render(this.post.s,this.flat)}};var pp=7,ee=()=>(pp=pp*16807%2147483647)/2147483647,In=r=>new Float32Array(Math.floor(r*22050)),Ps=(r,t,e,n,i)=>{let s=Math.floor(t*22050),o=Math.min(r.length-s,Math.floor(n*6*22050));for(let a=0;a<o;a++)r[s+a]+=i*Math.exp(-a/22050/n)*Math.sin(2*Math.PI*e*a/22050)},Ji=(r,t,e,n,i)=>{let s=Math.floor(t*22050),o=Math.min(r.length-s,Math.floor(e*22050)),a=0;for(let c=0;c<o;c++)a+=(ee()*2-1-a)*i,r[s+c]+=a*n*(1-c/o)**2},Ao=(r,t,e)=>{let n=0,i=0,s=0,o=0,a=new Float32Array(r.length);for(let c=0;c<r.length;c++){let l=2*Math.PI*(typeof t=="function"?t(c/22050):t)/22050,h=Math.sin(l)/(2*e),u=1+h,f=(h*r[c]-h*i+2*Math.cos(l)*s-(1-h)*o)/u;i=n,n=r[c],o=s,s=f,a[c]=f}return a},Ro=(r,t,e)=>{for(let n=0;n<r.length;n++)r[n]+=(t[n]||0)*e;return r},Co=(r,t,e)=>{let n=r.length;for(let i=0;i<n;i++)r[i]*=Math.min(1,i/22050/t)*Math.min(1,(n-i)/22050/e);return r},ii=(r,t)=>{let e=0;for(let n of r)e=Math.max(e,Math.abs(n));for(let n=0;n<r.length;n++)r[n]*=t/(e||1);return r},il=(r,t)=>{for(let e=0;e<r.length;e++)r[e]=Math.tanh(r[e]*t);return r},fu=(r,t,e,n)=>{let i=In(r),s=.01;for(;s<r-.08;){let o=s/r,a=t+(e-t)*Math.sin(o*Math.PI*.8)**2,c=.4+.6*Math.sin(o*Math.PI);for(let[l,h,u]of[[310,1,.012],[735,.8,.008],[1240,.55,.006],[2150,.3,.004]])Ps(i,s,l*n*(1+(ee()-.5)*.05+o*.12),u,h*c*(.6+ee()*.5));s+=1/a*(.75+ee()*.5)}return ii(Co(i,.02,.12),.9)},du=r=>{let t=In(.34);for(let e=0;e<r;e++){let n=.005+ee()*.2*(e/r+.2),i=.5+ee()*.5;Ji(t,n,.006,i*1.6,.9),Ps(t,n,900+ee()*1500,.006,i),Ps(t,n,420+ee()*200,.012,i*.7)}return ii(t,.95)},pu=(r,t)=>{let e=In(t),n=0;for(let i=0;i<e.length;i++){let s=i/22050;n+=r*(.42+.58*Math.exp(-s*9))/22050,e[i]=Math.sin(2*Math.PI*n)*Math.exp(-s*5.2)*1.2}Ji(e,0,.06,1.1,.35),Ji(e,.02,.3,.5,.08);for(let i=0;i<9;i++)Ji(e,.08+ee()*.4,.02,.14*ee()+.04,.7);return ii(il(e,1.5),.98)},mp=(r,t,e,n,i)=>{let s=In(r),o=0;for(let c=0;c<s.length;c++){let l=c/22050,h=1+n*(ee()-.5)+.05*Math.sin(l*31);o+=t(l)*h/22050,s[c]=(o%1*2-1)*(o%2<1?1:.45)+(ee()*2-1)*i}let a=In(r);for(let[c,l,h]of e)Ro(a,Ao(s,c,l),h);return a},qy=()=>{let r=mp(2,t=>46-t*6+Math.sin(t*5)*4,[[t=>260+120*Math.sin(t*2.4),4,1.4],[t=>760+260*Math.sin(t*1.7+1),6,.8],[2300,5,.25]],.5,.35);for(let t=0;t<r.length;t++)r[t]*=.6+.4*Math.sin(2*Math.PI*23*t/22050);return ii(il(Co(r,.25,.6),3),.9)},Xy=()=>{let r=In(1.5);for(let[e,n]of[[1,0],[1.063,.02],[1.51,.05],[.497,0]]){let i=0;for(let s=Math.floor(n*22050);s<r.length;s++){let o=s/22050,a=(420+900*Math.min(1,o*3.2)-380*Math.max(0,o-.5))*e*(1+.035*Math.sin(2*Math.PI*17*o)+.02*(ee()-.5));i+=a/22050,r[s]+=(i%1*2-1)*.3}}let t=In(1.5);for(let e=0;e<t.length;e++)t[e]=ee()*2-1;Ro(r,Ao(t,e=>1400+1800*Math.min(1,e*2),1.6),1.5);for(let e=0;e<r.length;e++)r[e]*=.72+.28*Math.sign(Math.sin(2*Math.PI*41*e/22050));return ii(Co(il(Ao(r,1500,.5),2.4),.012,.6),.95)},Yy=()=>{let r=In(2.2),t=In(2.2);for(let n=0;n<t.length;n++){let i=n/22050;t[n]=(ee()*2-1)*(i<1?Math.sin(i*Math.PI)**1.5:.8*Math.sin((i-1)/1.2*Math.PI)**1.3)}Ro(r,Ao(t,n=>n<1?500+700*n:900-520*(n-1),3),1.6),Ro(r,Ao(t,1700,9),.8);let e=1.05;for(;e<2;)Ps(r,e,140+ee()*60,.01,.16),e+=.02+ee()*.03;return ii(r,.8)},Zy=()=>{let r=In(1.6);for(let t=0;t<34;t++){let e=Math.floor(ee()*1.35*22050),n=90+ee()*260,i=Math.floor((.03+ee()*.08)*22050),s=0;for(let o=0;o<i&&e+o<r.length;o++)s+=n*(1+2.2*(o/i)**2)/22050,r[e+o]+=Math.sin(2*Math.PI*s)*Math.sin(o/i*Math.PI)*(.4+ee()*.1)}return ii(Co(r,.03,.3),.85)},$y=()=>{let r=In(3),t=[[720,1150],[420,1900],[310,2200],[500,900],[330,760]];for(let e=0;e<6;e++){let n=82+e*17,i=ee()*9,s=[];for(let c=0;c<26;c++)s.push(t[Math.floor(ee()*5)]);let o=c=>s[Math.floor(c*6.5+i)%26],a=mp(3,c=>n*(1+.08*Math.sin(c*2.6+i)),[[c=>o(c)[0],7,1],[c=>o(c)[1],9,.7]],.12,.5);for(let c=0;c<a.length;c++){let l=c/22050;a[c]*=Math.max(0,Math.sin(Math.PI*((l*6.5+i)%1)))**.6*(Math.sin(l*1.7+e)>-.5?1:.1)}Ro(r,a,1)}return ii(Co(r,.3,.5),.85)},Jy=()=>{let r=pu(80,1.3);Ji(r,0,.35,1.6,.5);for(let t=0;t<26;t++){let e=.05+ee()**1.6*1;Ji(r,e,.02+ee()*.03,.5*(1-e),.3+ee()*.5),ee()<.4&&Ps(r,e,300+ee()*900,.015,.25)}return ii(il(r,1.6),.98)},Ky=()=>{let r=In(.8);Ji(r,0,.03,1.6,.95),Ji(r,.005,.1,.7,.7);for(let t=0;t<16;t++)Ps(r,.02+ee()**1.5*.55,2600+ee()*5200,.02+ee()*.03,.16*ee()+.05);return Ps(r,0,100,.06,.5),ii(r,.8)},mu={creak:()=>[fu(1.1,22,60,1),fu(.8,40,95,1.25),fu(1.5,14,38,.72)],crack:()=>[du(3),du(5),du(7)],stomp:()=>[pu(74,.8),pu(62,.9)],growl:()=>[qy()],shriek:()=>[Xy()],breath:()=>[Yy()],gurgle:()=>[Zy()],mutter:()=>[$y()],breach:()=>[Jy()],pop:()=>[Ky()]},gp=22050;var sl=class{constructor(){this.on=!0;try{this.on=localStorage.getItem("corner-mute")!=="1"}catch{}this.last={},this.ear={x:0,y:0,z:0,yaw:0},this.muf=1}wake(){if(this.ac){this.ac.resume?.();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ac=new t;this.master=e.createGain(),this.master.gain.value=this.on?.55:0;let n=e.createDynamicsCompressor();n.threshold.value=-10,n.ratio.value=9,n.attack.value=.002,this.master.connect(n).connect(e.destination),this.lp=e.createBiquadFilter(),this.lp.type="lowpass",this.lp.frequency.value=18e3,this.lp.connect(this.master),this.bus=e.createGain(),this.bus.connect(this.lp);let i=e.sampleRate*3.4,s=e.createBuffer(2,i,e.sampleRate);for(let l=0;l<2;l++){let h=s.getChannelData(l);for(let u=0;u<i;u++)h[u]=(Math.random()*2-1)*Math.pow(1-u/i,3.6)*Math.min(1,u/900)}this.rev=e.createConvolver(),this.rev.buffer=s,this.wet=e.createGain(),this.wet.gain.value=.5,this.bus.connect(this.rev).connect(this.wet).connect(this.lp),this.buf=e.createBuffer(1,e.sampleRate*2,e.sampleRate);let o=this.buf.getChannelData(0);for(let l=0;l<o.length;l++)o[l]=Math.random()*2-1;let a=(l,h,u,f,d)=>{let g=e.createGain(),y=e.createBiquadFilter();return g.gain.value=0,y.type=u,y.frequency.value=f,y.Q.value=d,h.forEach(m=>{let p=e.createOscillator();p.type=l,p.frequency.value=m,p.connect(y),p.start()}),y.connect(g).connect(this.lp),{g,k:y}};this.hum=a("sawtooth",[100,200.6],"bandpass",420,3),this.dark=a("sawtooth",[41,43.4,61.7],"lowpass",170,1),this.low=a("triangle",[55,82.4,110.3],"lowpass",260,1);let c=e.createBufferSource();c.buffer=this.buf,c.loop=!0,this.air={g:e.createGain(),k:e.createBiquadFilter()},this.air.k.type="bandpass",this.air.k.frequency.value=500,this.air.k.Q.value=.4,this.air.g.gain.value=0,this.clips={},Object.keys(mu).forEach((l,h)=>setTimeout(()=>{this.clips[l]=mu[l]().map(u=>{let f=e.createBuffer(1,u.length,gp);return f.getChannelData(0).set(u),f})},60+h*70)),c.connect(this.air.k).connect(this.air.g).connect(this.lp),c.start()}hush(t){this.ac&&(t?this.ac.suspend():this.ac.resume())?.catch?.(()=>{})}toggle(){this.on=!this.on;try{localStorage.setItem("corner-mute",this.on?"":"1")}catch{}return this.on&&this.wake(),this.master&&this.master.gain.setTargetAtTime(this.on?.55:0,this.ac.currentTime,.05),this.on}set(t,e,n=.4){let i=this[t];i&&Math.abs((this.last[t]??-1)-e)>.001&&(this.last[t]=e,i.g.gain.setTargetAtTime(e,this.ac.currentTime,n))}under(t){this.ac&&this.last.under!==t&&(this.last.under=t,this.lp.frequency.setTargetAtTime(t?480:18e3,this.ac.currentTime,.08))}out(t){if(!t||!this.ac.createStereoPanner)return this.bus;let e=this.ac.createStereoPanner();return e.pan.value=Math.max(-1,Math.min(1,t)),e.connect(this.bus),e}tone(t,e,n,i="square",s=.1,o=0,a=0){if(!this.ac||!this.on||s<.002)return;let c=this.ac,l=c.createOscillator(),h=c.createGain(),u=c.currentTime+e;l.type=i,l.frequency.setValueAtTime(t,u),a&&l.frequency.exponentialRampToValueAtTime(a,u+n),h.gain.setValueAtTime(s,u),h.gain.exponentialRampToValueAtTime(8e-4,u+n),l.connect(h).connect(this.out(o)),l.start(u),l.stop(u+n)}noise(t,e,n,i,s=i,o=0,a=.004,c=.9){if(!this.ac||!this.on||n<.002)return;let l=this.ac,h=l.createBufferSource(),u=l.createBiquadFilter(),f=l.createGain(),d=l.currentTime+t;h.buffer=this.buf,h.loop=!0,u.type="bandpass",u.Q.value=c,u.frequency.setValueAtTime(i,d),u.frequency.exponentialRampToValueAtTime(s,d+e),f.gain.setValueAtTime(1e-4,d),f.gain.exponentialRampToValueAtTime(n,d+a),f.gain.exponentialRampToValueAtTime(1e-4,d+e),h.connect(u).connect(f).connect(this.out(o)),h.start(d,Math.random()),h.stop(d+e)}at(t,e,n=1,i){let s=Math.hypot(e.x-this.ear.x,(e.y-this.ear.y)*1.5,e.z-this.ear.z);if(s>60)return;let o=Math.atan2(e.x-this.ear.x,e.z-this.ear.z)-this.ear.yaw,a=n/(1+s*.28+s*s*.012);this.play(t,a,-Math.sin(o)*Math.min(1,s/2)*.85,i)}clip(t,e,n=1,i=1){let s=this.clips?.[t];if(!s||!this.on)return;let o=e?Math.hypot(e.x-this.ear.x,(e.y-this.ear.y)*1.3,e.z-this.ear.z):0;if(o>60)return;let a=n/(1+o*.13+o*o*.006);if(this.live=this.live||0,a<.015||this.live>22)return;let c=this.ac,l=c.createBufferSource(),h=c.createGain(),u=e?Math.atan2(e.x-this.ear.x,e.z-this.ear.z)-this.ear.yaw:0;l.buffer=s[Math.floor(Math.random()*s.length)],l.playbackRate.value=i,h.gain.value=a;let f=h;if(o>7){let d=c.createBiquadFilter();d.type="lowpass",d.frequency.value=Math.max(500,9e3-o*240),h.connect(d),f=d}l.connect(h),f.connect(this.out(e?-Math.sin(u)*Math.min(1,o/2)*.85:0)),this.live++,l.onended=()=>{this.live--},l.start()}play(t,e=1,n=0,i){if(!this.ac||!this.on)return;let s=this.tone.bind(this),o=this.noise.bind(this),a=Math.random;({step:()=>{let l={soft:[420,200,.05],hard:[1500,700,.06],wood:[700,300,.08],metal:[2200,1200,.06]}[i]||[420,200,.05];s(66+a()*16,0,.08,"triangle",.13*e),o(0,.06,l[2]*e,l[0],l[1]),i==="metal"&&s(520+a()*90,0,.07,"triangle",.02*e)},foot:()=>{if(i==="stool")for(let l=0;l<2;l++)s(900+a()*500,l*.06,.03,"square",.09*e,n,300),o(l*.06,.03,.25*e,2400,1500,n);else if(i==="dust")s(700+a()*300,0,.03,"sine",.05*e,n,500);else{let l=i==="boss"?1.9:i==="listener"?1.3:1;s((62+a()*8)/Math.sqrt(l),0,.3,"sine",e*1.3*l,n,27),s(118,0,.07,"triangle",e*.6,n,45),o(.01,.16,e*.7,240,90,n),i==="boss"&&o(.02,.25,e*.25,5200,3600,n,.01,6)}},dig:()=>{let l={soft:[700,300],hard:[1900,800],wood:[900,350],metal:[2600,1500]}[i]||[800,300];s(130+a()*40,0,.07,"triangle",.22*e,n,60),o(0,.07,.32*e,l[0]*(.85+a()*.3),l[1],n),i==="metal"&&s(780+a()*200,0,.16,"triangle",.06*e,n)},crush:()=>{let l={soft:900,hard:1500,wood:1100,metal:2100}[i]||900;o(0,.22,.55*e,l,180,n),s(110,0,.2,"triangle",.35*e,n,38);for(let h=0;h<4;h++)o(.06+h*.05*a(),.04,.16*e,1800+a()*1800,900,n)},place:()=>{s(170,0,.08,"triangle",.3*e,n,80),o(0,.05,.22*e,i==="metal"?2400:1e3,400,n)},pick:()=>{s(520,0,.06,"triangle",.09*e),s(780,.05,.08,"triangle",.08*e)},craft:()=>{[392,523,659].forEach((l,h)=>s(l,h*.06,.14,"triangle",.12)),o(0,.1,.2,1500,500)},ui:()=>s(420,0,.04,"triangle",.09),no:()=>{s(170,0,.1,"square",.05),s(130,.09,.14,"square",.05)},click:()=>{o(0,.03,.3,3400,2e3),s(1400,0,.02,"square",.05)},swing:()=>o(0,.16,.16,500,1500,0,.05),hit:()=>{s(140,0,.16,"square",.3*e,n,50),o(0,.12,.6*e,900,200,n)},hurt:()=>{o(0,.12,.5,1300,300),s(190,0,.2,"sawtooth",.16,0,70)},bite:()=>{o(0,.22,.5*e,700,1900,n,.05),s(i==="boss"?60:160,.1,.3,"sawtooth",.22*e,n,50)},spot:()=>{if(i==="stool"){for(let l=0;l<5;l++)o(l*.045,.03,.5*e,2600,1300,n);s(300,0,.3,"sawtooth",.1*e,n,700)}else i==="boss"?([55,58,82].forEach(l=>s(l,0,2.2,"sawtooth",.28*e,n,l*.7)),o(0,1.6,.3*e,6e3,5e3,n,.3,5)):i==="swimmer"?([523,554,659].forEach((l,h)=>s(l,h*.11,.9,"sine",.12*e,n,l*.92)),o(0,.9,.2*e,900,2600,n,.3)):i==="listener"?([146,155,220].forEach(l=>s(l,0,1.3,"sawtooth",.16*e,n,l*1.4)),o(0,1,.2*e,500,1500,n,.3,3)):([98,104,147,155].forEach(l=>s(l,0,1.5,"sawtooth",.16*e,n,l*.7)),o(0,1.1,.3*e,300,2400,n,.7))},lose:()=>{for(let l=0;l<6;l++)o(l*.13+a()*.05,.11,.2*e,1800+a()*2600,1200+a()*1800,n,.03,4)},death:()=>{o(0,.7,.5*e,1700,160,n),s(i==="stool"?420:220,0,.8,"sawtooth",.18*e,n,45)},peel:()=>o(0,.3,.5*e,3200,1500,n,.08,2),zap:()=>{for(let l=0;l<4;l++)o(l*.05,.04,.5*e,4200,2400,n,.002,2),s(100,l*.05,.04,"square",.15*e,n)},squeak:()=>{s(1500,0,.09,"sine",.16*e,n,2300),s(2100,.1,.1,"sine",.14*e,n,1600)},alarm:()=>{for(let l=0;l<4;l++)s(2300,l*.11,.07,"sine",.22*e,n,2900)},staple:()=>{o(0,.05,.6*e,2600,900,n),s(420,0,.05,"square",.2*e,n,120)},empty:()=>s(900,0,.03,"square",.06),door:()=>{s(150,0,.5,"sawtooth",.05*e,n,230),o(.32,.08,.4*e,500,200,n)},bash:()=>{s(80,0,.3,"sine",.8*e,n,30),o(0,.16,.7*e,700,150,n),s(210,0,.08,"square",.16*e,n,80)},eat:()=>{for(let l=0;l<3;l++)o(l*.13,.07,.3,1400,600);s(330,.4,.2,"triangle",.08,0,440)},token:()=>{s(1320,0,.12,"triangle",.13),s(1760,.07,.3,"triangle",.12)},vend:()=>{s(100,0,.5,"sawtooth",.08,0,130),o(.45,.16,.6,500,160),s(90,.45,.2,"triangle",.4,0,45)},photo:()=>{o(0,.04,.5,4e3,2500),o(.09,.07,.4,2600,1200),s(1900,.2,.5,"sine",.03,0,3800)},splash:()=>{o(0,.5,.5*e,900,2600,n,.01),o(.1,.7,.25*e,2200,500,n,.05)},bub:()=>s(260+a()*200,0,.12,"sine",.1,0,640),siren:()=>{for(let l=0;l<3;l++)s(392,l*1.1,.55,"sawtooth",.07*e,0,523),s(523,l*1.1+.55,.5,"sawtooth",.07*e,0,392)},off:()=>{s(120,0,.5,"square",.12,0,32),o(0,.08,.5,1800),s(60,.1,2.2,"sine",.5,0,26)},lamps:()=>{for(let l=0;l<5;l++)o(l*.16+a()*.08,.03,.3,5e3,3e3),s(100,l*.16,.1,"square",.05)},gong:()=>[131,196,262,330].forEach((l,h)=>s(l,h*.05,1.8,"triangle",.16)),good:()=>[392,494,587,784].forEach((l,h)=>s(l,h*.1,.35,"triangle",.14)),sting:()=>{[880,932,1244].forEach(l=>s(l,0,.6,"sawtooth",.1,0,l*.9)),o(0,.4,.22,3200,900)},thud:()=>{s(70,0,.4,"sine",.7*e,n,28),o(0,.2,.5*e,500,120,n)},knock:()=>{for(let l=0;l<3;l++)s(140,l*.42,.16,"square",.3*e,n,50),o(l*.42,.12,.5*e,900,200,n)},whisper:()=>{for(let l=0;l<7;l++)o(l*.13+a()*.05,.11,.12*e,1800+a()*2600,1200+a()*1800,n,.03,4)},heart:()=>{s(52,0,.14,"sine",.5*e,0,36),s(47,.17,.16,"sine",.4*e,0,32)},motor:()=>{s(74+a()*6,0,.16,"sawtooth",.13*e,n,62),o(0,.1,.12*e,300,160,n)},drill:()=>{s(210,0,.12,"sawtooth",.12*e,n,190),o(0,.12,.2*e,2200,1800,n,.01,3)},radio:()=>{let l=[523,494,440,392,440,494,523,392,349,392,440,330],h=Math.floor(performance.now()/330)%l.length;s(l[h],0,.3,"triangle",.2*e,n),s(l[h]/2,0,.3,"square",.04*e,n),o(0,.3,.04*e,3e3,2600,n)},lift:()=>{s(48,0,1.4,"sawtooth",.16*e,n,66),o(0,1.3,.1*e,260,380,n,.3)},ding:()=>{s(1046,0,1.2,"sine",.2*e,n),s(784,.3,1.5,"sine",.2*e,n)},portal:()=>{s(300,0,.5,"sine",.2,0,1200),s(450,.05,.5,"sine",.12,0,1700),o(0,.5,.15,600,3800,0,.2)},win:()=>[523,659,784,1047,784,1047,1319].forEach((l,h)=>s(l,h*.16,.7,"triangle",.16)),beep:()=>s(1240,0,.08,"square",.06*e,n),scream:()=>{[610,653,927,1310].forEach((l,h)=>s(l,0,.9,"sawtooth",.13,h%2?.4:-.4,l*.55)),o(0,.9,.6,2600,900,0,.003,.5),s(82,0,1,"sawtooth",.3,0,36)},cast:()=>{o(0,.3,.15,1200,3e3,0,.05)},sub:()=>{s(44,0,3.2,"sine",.7*e,0,29),s(47.5,.1,3,"triangle",.22*e,0,31),o(0,2.6,.12*e,180,420,0,1.4,2)},bell:()=>{for(let l=0;l<16;l++)s(1180,(i||0)*1+l*.045,.06,"sine",.22*e,n),s(1475,(i||0)*1+l*.045+.02,.05,"sine",.16*e,n)},knock1:()=>{s(210+a()*60,0,.06,"triangle",.5*e,n,110),o(0,.05,.4*e,1500,700,n)},huff:()=>{let l=i||0;o(0,.3-l*.08,.1*e,1500,2600,0,.1,1.2),o(.34-l*.1,.36-l*.08,.15*e,1500,620,0,.05,1.1),s(150,.36-l*.1,.22,"sawtooth",.01*e,0,92)},gasp:()=>{o(0,.55,.22*e,900,3200,0,.32,1.6),o(.62,.6,.2*e,1700,480,0,.04,1.1)},hush1:()=>{let l=a()<.5?-.95:.95;for(let h=0;h<9;h++){let u=h*.105+a()*.05;o(u,.09,.1*e,2200+a()*2600,1500+a()*2200,l,.02,3.5),a()<.5&&o(u+.03,.05,.07*e,6200,5e3,l,.01,5)}},rumble:()=>{s(46,0,.55,"sine",.9*e,n,24),s(31,0,.7,"sine",.7*e,n,21),o(.01,.22,.35*e,150,60,n,.006,.8),o(.05,.5,.06*e,3200,2200,n,.08,2)},drip:()=>{s(900+a()*500,0,.05,"sine",.14*e,n,2100),o(0,.03,.08*e,2600,1800,n)},swim:()=>{o(0,.5,.12*e,500,1300,0,.2)},drag:()=>{o(0,.22,.34*e,300+a()*160,190,n,.05,2.5),s(92+a()*30,0,.2,"sawtooth",.05*e,n,70)},latch:()=>{o(0,.03,.5*e,2600,1400,n),s(240,0,.06,"square",.12*e,n,90),o(.07,.04,.35*e,1800,800,n)},page:()=>o(0,.16,.16,2600,4200,0,.04,1)})[t]?.()}};var rl={nv:22183,nt:43782,bones:[["hips",-1,[0,1.88,-.78],[0,2.15,-.45]],["sp1",0,[0,2.15,-.45],[0,2.48,-.05]],["sp2",1,[0,2.48,-.05],[0,2.72,.38]],["chest",2,[0,2.72,.38],[0,2.8,.78]],["nk1",3,[0,2.8,.78],[0,2.78,1.1]],["nk2",4,[0,2.78,1.1],[0,2.66,1.4]],["nk3",5,[0,2.66,1.4],[0,2.5,1.66]],["head",6,[0,2.5,1.66],[0,2.46,1.9]],["jaw",7,[0,2.24,1.74],[0,1.72,1.98]],["a0L",3,[.46,2.78,.42],[.98,1.92,.12]],["a1L",9,[.98,1.92,.12],[1.16,1.08,.55]],["a2L",10,[1.16,1.08,.55],[1.1,.36,.86]],["a3L",11,[1.1,.36,.86],[1.1,.12,1.12]],["f00L",12,[.9943,.12,1.02],[.8576,.25,1.1177]],["f01L",13,[.8576,.25,1.1177],[.7502,.15,1.1945]],["f02L",14,[.7502,.15,1.1945],[.6591,.03,1.2597]],["f10L",12,[1.0591,.12,1.1],[.9772,.25,1.3472]],["f11L",16,[.9772,.25,1.3472],[.9128,.15,1.5414]],["f12L",17,[.9128,.15,1.5414],[.8582,.03,1.7062]],["f20L",12,[1.0896,.12,1.1],[1.0661,.25,1.3931]],["f21L",19,[1.0661,.25,1.3931],[1.0477,.15,1.6233]],["f22L",20,[1.0477,.15,1.6233],[1.032,.03,1.8187]],["f30L",12,[1.122,.12,1.1],[1.1689,.25,1.3732]],["f31L",22,[1.1689,.25,1.3732],[1.2057,.15,1.5879]],["f32L",23,[1.2057,.15,1.5879],[1.237,.03,1.77]],["f40L",12,[1.153,.12,1.1],[1.2455,.25,1.3071]],["f41L",25,[1.2455,.25,1.3071],[1.3182,.15,1.4698]],["f42L",26,[1.3182,.15,1.4698],[1.3798,.03,1.6079]],["l0L",0,[.3,1.8,-.82],[.52,1.1,-.3]],["l1L",28,[.52,1.1,-.3],[.5,.52,-.98]],["l2L",29,[.5,.52,-.98],[.5,.1,-.7]],["l3L",30,[.5,.1,-.7],[.5,.05,-.32]],["a0R",3,[-.46,2.78,.42],[-.98,1.92,.12]],["a1R",32,[-.98,1.92,.12],[-1.16,1.08,.55]],["a2R",33,[-1.16,1.08,.55],[-1.1,.36,.86]],["a3R",34,[-1.1,.36,.86],[-1.1,.12,1.12]],["f00R",35,[-.9943,.12,1.02],[-.8576,.25,1.1177]],["f01R",36,[-.8576,.25,1.1177],[-.7502,.15,1.1945]],["f02R",37,[-.7502,.15,1.1945],[-.6591,.03,1.2597]],["f10R",35,[-1.0591,.12,1.1],[-.9772,.25,1.3472]],["f11R",39,[-.9772,.25,1.3472],[-.9128,.15,1.5414]],["f12R",40,[-.9128,.15,1.5414],[-.8582,.03,1.7062]],["f20R",35,[-1.0896,.12,1.1],[-1.0661,.25,1.3931]],["f21R",42,[-1.0661,.25,1.3931],[-1.0477,.15,1.6233]],["f22R",43,[-1.0477,.15,1.6233],[-1.032,.03,1.8187]],["f30R",35,[-1.122,.12,1.1],[-1.1689,.25,1.3732]],["f31R",45,[-1.1689,.25,1.3732],[-1.2057,.15,1.5879]],["f32R",46,[-1.2057,.15,1.5879],[-1.237,.03,1.77]],["f40R",35,[-1.153,.12,1.1],[-1.2455,.25,1.3071]],["f41R",48,[-1.2455,.25,1.3071],[-1.3182,.15,1.4698]],["f42R",49,[-1.3182,.15,1.4698],[-1.3798,.03,1.6079]],["l0R",0,[-.3,1.8,-.82],[-.52,1.1,-.3]],["l1R",51,[-.52,1.1,-.3],[-.5,.52,-.98]],["l2R",52,[-.5,.52,-.98],[-.5,.1,-.7]],["l3R",53,[-.5,.1,-.7],[-.5,.05,-.32]],["t0",1,[.1,2.66,-.3],[.42,3.28,-.62]],["t1",55,[.42,3.28,-.62],[.62,3.66,.12]],["t2",56,[.62,3.66,.12],[.5,3.4,.92]],["t3",57,[.5,3.4,.92],[.46,3.24,1.16]],["f00T",58,[.3811,3.24,1.16],[.2726,3.2568,1.3043]],["f01T",59,[.2726,3.2568,1.3043],[.1874,3.1591,1.3345]],["f02T",60,[.1874,3.1591,1.3345],[.1151,3.021,1.3187]],["f10T",58,[.4275,3.24,1.16],[.353,3.1756,1.4126]],["f11T",62,[.353,3.1756,1.4126],[.2945,3.0141,1.5279]],["f12T",63,[.2945,3.0141,1.5279],[.2449,2.8218,1.5843]],["f20T",58,[.4545,3.24,1.16],[.4402,3.1489,1.4482]],["f21T",65,[.4402,3.1489,1.4482],[.429,2.9664,1.5915]],["f22T",66,[.429,2.9664,1.5915],[.4195,2.7563,1.6716]],["f30T",58,[.4819,3.24,1.16],[.5353,3.1619,1.4308]],["f31T",68,[.5353,3.1619,1.4308],[.5772,2.9897,1.5603]],["f32T",69,[.5772,2.9897,1.5603],[.6128,2.7884,1.6288]],["f40T",58,[.5078,3.24,1.16],[.6028,3.202,1.3773]],["f41T",71,[.6028,3.202,1.3773],[.6775,3.0613,1.4649]],["f42T",72,[.6775,3.0613,1.4649],[.7408,2.8866,1.4978]],["s0a",2,[.3,2.34,.42],[.4,1.98,.46]],["s0b",74,[.4,1.98,.46],[.41,1.64,.56]],["s1a",2,[-.34,2.3,.3],[-.46,1.94,.34]],["s1b",76,[-.46,1.94,.34],[-.472,1.6,.44]],["s2a",1,[.33,2.1,-.1],[.49,1.74,-.06]],["s2b",78,[.49,1.74,-.06],[.506,1.4,.04]],["s3a",1,[-.28,1.98,-.26],[-.38,1.62,-.22]],["s3b",80,[-.38,1.62,-.22],[-.39,1.28,-.12]],["s4a",2,[.02,2.1,.05],[.02,1.74,.09]],["s4b",82,[.02,1.74,.09],[.02,1.4,.19]],["s5a",0,[-.08,1.8,-.58],[-.03,1.44,-.54]],["s5b",84,[-.03,1.44,-.54],[-.025,1.1,-.44]]]};var rt=(r=0,t=0,e=0)=>new L(r,t,e),Wn=()=>new Ve,Do=()=>new Nt,wi=rl.bones,gu=wi.length,Sn=Object.fromEntries(wi.map((r,t)=>[r[0],t])),Ln=wi.map(r=>rt(...r[2])),Io=wi.map(r=>rt(...r[3])),Me=rt(),tn=rt(),Mi=rt(),eT=rt(),ji=rt(),si=rt(),Lo=rt(),Ft=rt(),bi=rt(),Po=rt(),xu=rt(),ln=rt(),Cr=rt(),xp=rt(0,1,0),Ir=Do(),Is=Do(),yp=Wn(),_p=Wn(),Qy=new cn,ol=(r,t,e,n)=>(si.copy(r).normalize(),ji.crossVectors(si,t),ji.lengthSq()<1e-6&&ji.set(1,0,0).cross(si),ji.normalize(),Lo.crossVectors(ji,si),n.makeBasis(ji,si,Lo).setPosition(e)),Ki=(r,t,e)=>(si.copy(t).normalize(),Lo.copy(r).addScaledVector(si,-r.dot(si)).normalize(),ji.crossVectors(si,Lo),e.setFromRotationMatrix(Ir.makeBasis(ji,si,Lo))),Si=(r,t,e)=>Math.max(t,Math.min(e,r)),yu=r=>(r=Si(r,0,1),r*r*(3-2*r)),Pr=r=>Math.atan2(Math.sin(r),Math.cos(r)),_u=[],No=(r,t,e,n,i,s,o,a,c)=>{let l=t.map(p=>Sn[p+n]),h=Ln[l[0]],u=Io[l[2]],f=ol(Me.subVectors(u,h),i,h,Do()),d=f.clone().invert(),g=h.distanceTo(u),y=[Ln[l[1]],Ln[l[2]]].map(p=>p.clone().applyMatrix4(d)),m=l.map(p=>Ln[p].distanceTo(Io[p]));_u.push({name:r,s:l,end:Sn[e+n],up:wi[l[0]][1],H0:h,wr:Ln[Sn[e+n]],pole:i,contact:s,q0:Ki(o,a,Wn()).invert(),J:y,D0:g,len:m,all:m.reduce((p,_)=>p+_),inv:l.map(p=>ol(Me.subVectors(Io[p],Ln[p]),i,Ln[p],Do()).invert()),fg:c.arm?[0,1,2,3,4].map(p=>{let _=[0,1,2].map(x=>Sn[`f${p}${x}${n}`]),v=rt().subVectors(Io[_[2]],Ln[_[0]]);return{i:_,ax:rt().crossVectors(v,a.clone().normalize()).normalize()}}):null,...c})};No("aL",["a0","a1","a2"],"a3","L",rt(1,0,-.35).normalize(),rt(1.1,0,1.1),rt(0,0,1),rt(0,-1,0),{side:1,g:0,arm:1});No("aR",["a0","a1","a2"],"a3","R",rt(-1,0,-.35).normalize(),rt(-1.1,0,1.1),rt(0,0,1),rt(0,-1,0),{side:-1,g:1,arm:1});No("lL",["l0","l1","l2"],"l3","L",rt(0,0,1),rt(.5,0,-.5),rt(0,0,1),rt(0,-1,0),{side:1,g:1});No("lR",["l0","l1","l2"],"l3","R",rt(0,0,1),rt(-.5,0,-.5),rt(0,0,1),rt(0,-1,0),{side:-1,g:0});No("T",["t0","t1","t2"],"t3","",rt(.3,1,-.2).normalize(),rt(.46,3.12,1.12),rt(0,-.55,.83),rt(0,-.83,-.55),{side:1,g:2,top:1});var t_=[0,1,2,3,4].map(r=>[0,1,2].map(t=>Sn[`f${r}${t}T`]));_u[4].fg=t_.map(r=>({i:r,ax:rt().crossVectors(rt().subVectors(Io[r[2]],Ln[r[0]]),rt(0,-.83,-.55)).normalize()}));var e_=[0,1,2,3,4,5].map(r=>[Sn[`s${r}a`],Sn[`s${r}b`]]),vp=async()=>{let r=await fetch("img/beast.bin"+Rs);if(!r.ok)throw new Error("beast");let t=await r.arrayBuffer(),e=rl.nv,n=new Ie;return n.setAttribute("position",new Ot(new Float32Array(t,0,e*3),3)),n.setAttribute("normal",new Ot(new Int8Array(t,e*12,e*4),4,!0)),n.setAttribute("col",new Ot(new Uint8Array(t,e*16,e*4),4,!0)),n.setAttribute("bi",new Ot(new Uint8Array(t,e*20,e*4),4)),n.setAttribute("bw",new Ot(new Uint8Array(t,e*24,e*4),4,!0)),n.setIndex(new Ot(new Uint32Array(t,e*28,rl.nt*3),1)),n},al=class{constructor(t,e){this.G=t,this.R=t.R,this.u=new Float32Array(gu*12),this.tex=new Oi(this.u,gu*3,1,Ke,nn),this.mat=t.R.beastMat(this.tex),this.mesh=new fe(e,this.mat),this.sh=new fe(e,t.R.beastDepth(this.tex));for(let[n,i]of[[this.mesh,1],[this.sh,2]])n.frustumCulled=!1,n.matrixAutoUpdate=!1,n.layers.set(i),t.R.scene.add(n);this.W=wi.map(()=>Do()),this.L=_u.map(n=>({l:n,p:rt(),q:Wn(),from:rt(),to:rt(),q0:Wn(),qt:Wn(),t:1,hold:0,n:rt(0,1,0),fresh:1,curl:[0,0,0,0,0],ct:[0,0,0,0,0],mode:"walk",tip:rt(),w:0,J:[rt(),rt(),rt(),rt()],pole:rt()})),this.x=0,this.y=0,this.z=0,this.yaw=0,this.t=0,this.act="away",this.cool=1e9,this.vx=this.vz=this.vy=0,this.px=this.pz=0,this.turn=0,this.low=0,this.jaw=0,this.tilt=0,this.lean=0,this.look=1,this.tw=0,this.met=0,this.head=rt(0,-50,0),this.hd=rt(0,0,1),this.dark=[],this.show(0)}show(t){this.on=t,this.mesh.visible=this.sh.visible=!!t,t||(this.R.g.uKW.value=this.kw=0)}put(t,e,n,i){Object.assign(this,{x:t,y:e,z:n,yaw:i,px:t,pz:n,vx:0,vz:0});for(let s of this.L)s.fresh=1,s.mode="walk",s.w=0,s.t=1,s.ct.fill(0),s.curl.fill(0);this.low=0,this.sw=null,this.show(1)}loc(t,e,n,i){let s=Math.sin(this.yaw),o=Math.cos(this.yaw);return i.set(this.x+t*o+n*s,this.y+e,this.z-t*s+n*o)}pose(t){let e=this.G,n=this.W,i=e.eye,s=this.t+=t,o=1/Math.max(t,.004),a=(this.x-this.px)*o,c=(this.z-this.pz)*o,l=Math.min(1,t*7);this.vx+=(a-this.vx)*l,this.vz+=(c-this.vz)*l,this.px=this.x,this.pz=this.z;let h=this.sp=Math.hypot(this.vx,this.vz),u=e.world,f=u.roof(this.x,this.y+1.3,this.z,3.2)+1.3,d=this.forceLow??Si((3.75-f)/1.1,0,1.15);this.low+=(d-this.low)*Math.min(1,t*4),Math.random()<t*(this.act==="hunt"?.9:.35)&&(this.tw=.22,this.d<16&&Math.random()<.6&&e.snd.clip("crack",this.head,.5,.7+Math.random()*.3)),this.tw=Math.max(0,this.tw-t),this.gait(t,h);let g=0,y=0;for(let U of this.L)if(!U.l.top&&U.t<1&&U.mode==="walk"){let O=Math.sin(U.t*Math.PI);g+=O,y+=O*U.l.side}this.sag=(this.sag||0)+(g-(this.sag||0))*Math.min(1,t*9),this.roll=(this.roll||0)+(y-(this.roll||0))*Math.min(1,t*7);let m=this.hunt=(this.hunt||0)+((this.act==="hunt"||this.act==="grab"?1:0)-(this.hunt||0))*Math.min(1,t*3),p=Math.sin(s*(1.5+m*2.4)),_=this.tw>0?Math.sin(s*58)*this.tw*3:0,v=-this.low*.78-this.sag*.055+p*.02-m*.06,x=Si(this.turn,-1.4,1.4),M=(U,O,k,Z)=>{let H=Sn[U],et=wi[H][1];yp.setFromEuler(Qy.set(O,k,Z,"YXZ")),Ir.makeRotationFromQuaternion(yp),Me.copy(Ln[H]),Is.makeTranslation(Me.x,Me.y,Me.z).multiply(Ir).multiply(Ir.makeTranslation(-Me.x,-Me.y,-Me.z)),et<0?n[H].makeRotationY(this.yaw).setPosition(this.x,this.y+v,this.z).multiply(Is):n[H].multiplyMatrices(n[et],Is)},w=this.lean;M("hips",this.low*.12,-x*.12,this.roll*.05),M("sp1",this.low*.1+p*.02,x*.1,-this.roll*.05+w*.12),M("sp2",this.low*.12,x*.14,-this.roll*.06+w*.16+_*.05),M("chest",-.05*m+p*.035,x*.12,-this.roll*.05+w*.18),Me.copy(Ln[Sn.head]).applyMatrix4(n[Sn.chest]),tn.subVectors(this.gaze||i,Me);let T=Si(Pr(Math.atan2(tn.x,tn.z)-this.yaw),-1.75,1.75),R=Si(-Math.atan2(tn.y,Math.hypot(tn.x,tn.z)),-.7,1.1);this.ly=(this.ly||0)+(T*this.look-(this.ly||0))*Math.min(1,t*(this.tw>0?14:3.4)),this.lp=(this.lp||0)+(R*this.look-(this.lp||0))*Math.min(1,t*4);let S=Math.sin(s*.63)*.22*(1-m),b=this.tilt,C=this.nod||0,P=this.ext||0;M("nk1",-this.low*.18+this.lp*.2-P*.35,this.ly*.3,b*.22+w*.15),M("nk2",-this.low*.1+this.lp*.25+Math.sin(s*1.1)*.03+P*.2,this.ly*.3,b*.26+S*.3),M("nk3",this.lp*.25+C*.3,this.ly*.22,b*.26+S*.4),M("head",this.lp*.3+C*.4-.1,this.ly*.22,b*.5+S+_*.5),this.jaw+=((this.jawTo??0)+m*(.12+.1*Math.sin(s*13))-this.jaw)*Math.min(1,t*9),M("jaw",this.jaw-.34+p*.03,_*.2,0),e_.forEach(([U,O],k)=>{let Z=1.3+k*.23,H=.1+Math.min(.5,h*.1)+m*.2,et=Math.sin(s*Z*(1+m*2)+k*1.9);M(wi[U][0],et*H-h*.07,Math.cos(s*Z*.7+k)*.2,Math.sin(s*Z*.8+k*2)*H*.8),M(wi[O][0],-.2+Math.sin(s*Z*1.7+k)*H*1.4,0,et*.2)}),this.head.copy(tn.set(0,2.46,1.86)).applyMatrix4(n[Sn.head]),this.hd.set(0,-.05,1).transformDirection(n[Sn.head]);for(let U of this.L)this.reach(U,t,m);let N=this.u;for(let U=0;U<gu;U++){let O=n[U].elements,k=U*12;for(let Z=0;Z<3;Z++)for(let H=0;H<4;H++)N[k+Z*4+H]=O[H*4+Z]}this.tex.needsUpdate=!0}plant(t,e,n,i,s){let o=this.G.world,a=this.y+1.05;Me.set(this.x,a,this.z),tn.set(e-this.x,0,n-this.z);let c=tn.length();tn.divideScalar(c||1);let l=o.first(Me,tn,c+.12);if(l&&t.l.arm){Cr.copy(l.face.normal),Cr.dot(tn)>0&&Cr.negate(),Cr.y=0,Cr.normalize(),s.copy(Cr);let g=1+Math.random()*1.1;Mi.copy(l.point).addScaledVector(tn,-.3),Mi.y=this.y+g;let y=o.first(Mi,tn,.8);return y?(i.copy(y.point),i.addScaledVector(s,.02),1):(i.copy(l.point),1)}let h=l?Math.max(.2,l.distance-.22)/c:1,u=this.x+(e-this.x)*h,f=this.z+(n-this.z)*h,d=o.ground(u,this.y+1.5,f,3.6);return s.set(0,1,0),i.set(u,d&&Math.abs(d.y-this.y)<1.7?d.y:this.y,f),0}aim(t,e,n,i){return ln.set(Math.sin(this.yaw+t.l.side*(t.l.arm?.18:.1)),0,Math.cos(this.yaw+t.l.side*.15)),n&&(ln.multiplyScalar(.7),ln.y=.75),Ki(ln,Me.copy(e).negate(),i).multiply(t.l.q0)}gait(t,e){let n={thr:.62+e*.13,dur:Si(.42-e*.045,.2,.42),lift:.34+e*.05},i=[0,0,0];for(let s of this.L)s.t<1&&i[s.l.g]++;for(let s of this.L){let o=s.l;if(o.top||s.mode!=="walk")continue;let a=o.contact,c=Si(e*.24,0,1);if(this.loc(a.x*(o.arm?1-this.low*.1:1),0,a.z+(o.arm?.1:-.05),Ft),e>.15&&(Ft.x+=this.vx/e*c,Ft.z+=this.vz/e*c),s.fresh){s.fresh=0;let f=this.plant(s,Ft.x,Ft.z,s.p,s.n);this.aim(s,s.n,f,s.q),s.t=1,s.hold=Math.random()*.2,s.to.copy(s.p);continue}if(s.t<1){s.t+=t/n.dur;let f=Math.min(1,s.t),d=yu(f);s.p.lerpVectors(s.from,s.to,d).addScaledVector(Me.copy(s.n).lerp(xp,.5),Math.sin(f*Math.PI)*n.lift*(o.arm?1.25:1)),s.q.slerpQuaternions(s.q0,s.qt,d),o.arm&&s.ct.fill(Math.sin(f*Math.PI)*.7),f>=1&&(s.p.copy(s.to),s.hold=.04,s.ct.fill(0),this.G.stomp(s.p,o.arm?1:.55,this));continue}s.hold-=t;let l=Math.hypot(s.p.x-Ft.x,s.p.z-Ft.z);if(!(l>n.thr*2||Math.abs(s.p.y-this.y)>2.6)&&(l<n.thr||s.hold>0||i[o.g^1]>0))continue;s.from.copy(s.p),s.q0.copy(s.q);let u=this.plant(s,Ft.x+(Math.random()-.5)*.16,Ft.z+(Math.random()-.5)*.16,s.to,s.n);this.aim(s,s.n,u,s.qt),s.t=0,i[o.g]++}}reach(t,e,n){let i=t.l,s=this.W;if(bi.copy(i.H0).applyMatrix4(s[i.up]),t.mode==="walk"&&i.top){let f=this.t,d=.46+Math.sin(f*.8)*.12-n*.2,g=3.12-this.low*.55+Math.sin(f*1.3)*.08-n*.3,y=1.05+Math.sin(f*.6)*.16+n*(.55+.2*Math.sin(f*5));Ft.set(d,g,y).applyMatrix4(s[Sn.chest]),t.fresh&&(t.p.copy(Ft),t.fresh=0),t.p.lerp(Ft,Math.min(1,e*9)),ln.set(Math.sin(this.yaw+this.ly*.4),-.4-n*.2,Math.cos(this.yaw+this.ly*.4)),Ki(ln,Me.set(-ln.x*.3,-1,-ln.z*.3),_p).multiply(i.q0),t.q.slerp(_p,Math.min(1,e*6));for(let m=0;m<5;m++)t.ct[m]=.25+.25*Math.sin(f*(2+n*5)+m*.9)}t.goal&&(t.p.lerp(t.goal,Math.min(1,e*(t.rate||6))),t.gq&&t.q.slerp(t.gq,Math.min(1,e*(t.rate||6)))),tn.subVectors(i.wr,i.contact).applyQuaternion(t.q),Ft.copy(t.p).add(tn),xu.subVectors(Ft,bi);let o=xu.length(),a=i.all*.985;o>a&&(Ft.copy(bi).addScaledVector(xu,a/o),o=a),t.mode!=="walk"&&t.poleW?Po.copy(t.poleW):(Po.copy(i.pole).transformDirection(s[i.up]),i.arm&&(Po.y+=.15));let c=t.J,l=ol(Mi.subVectors(Ft,bi),Po,bi,Is),h=Math.min(3,Math.sqrt(Math.max(0,i.all*i.all-o*o)/Math.max(.05,i.all*i.all-i.D0*i.D0)));c[0].copy(bi),c[3].copy(Ft);for(let f=0;f<2;f++)c[f+1].set(i.J[f].x*.6,i.J[f].y*o/i.D0,i.J[f].z*h).applyMatrix4(l);for(let f=0;f<7;f++){c[3].copy(Ft);for(let d=2;d>=0;d--)Mi.subVectors(c[d],c[d+1]).normalize(),c[d].copy(c[d+1]).addScaledVector(Mi,i.len[d]);c[0].copy(bi);for(let d=1;d<=3;d++)Mi.subVectors(c[d],c[d-1]).normalize(),c[d].copy(c[d-1]).addScaledVector(Mi,i.len[d-1])}for(let f=0;f<3;f++)s[i.s[f]].multiplyMatrices(ol(Mi.subVectors(c[f+1],c[f]),Po,c[f],Is),i.inv[f]);let u=s[i.end];u.makeRotationFromQuaternion(t.q),Me.copy(i.wr).applyMatrix4(u),u.setPosition(c[3].x-Me.x,c[3].y-Me.y,c[3].z-Me.z),t.tip.copy(i.contact).applyMatrix4(u),i.fg&&i.fg.forEach((f,d)=>{t.curl[d]+=(t.ct[d]-t.curl[d])*Math.min(1,e*(t.crate||11));let g=t.curl[d],y=u;f.i.forEach((m,p)=>{let _=(p===0?.55:p===1?.95:.65)*g;Ir.makeRotationAxis(f.ax,_);let v=Ln[m];s[m].copy(y).multiply(Is.makeTranslation(v.x,v.y,v.z)).multiply(Ir).multiply(Is.makeTranslation(-v.x,-v.y,-v.z)),y=s[m]})})}corner(t,e,n=5,i=16){let s=this.G.world,o=s.nav,a=[],c=o.n,l=2,h=[],u=e.x,f=e.z,d=this.G.p.y;for(let y=0;y<c;y++){if(o.w[y]<3||o.y[y]-d>1.6||d-o.y[y]>1.6)continue;let m=o.x[y]-t.x,p=o.z[y]-t.z,_=Math.hypot(m,p);_<n||_>i||(m*u+p*f)/_<.7||h.push(y)}for(let y=0;y<44&&h.length;y++){let m=Math.floor(Math.random()*h.length);a.push(h[m]),h[m]=h[h.length-1],h.pop()}let g=null;for(let y of a){if(Ft.set(o.x[y],o.y[y]+l,o.z[y]),s.los(t,Ft,0))continue;let m=new Set([y]),p=[y],_=-1;for(let x=0;x<9&&_<0;x++){let M=[];for(let w of p)for(let T=0;T<4;T++){let R=o.l[w*4+T];R<0||m.has(R)||o.w[R]<2||(m.add(R),M.push(R),_<0&&s.los(t,bi.set(o.x[R],o.y[R]+l,o.z[R]),0)&&(_=R))}p=M}if(_<0)continue;let v=this.edge(t,Ft.set(o.x[y],o.y[y]+l,o.z[y]).clone(),bi.set(o.x[_],o.y[_]+l,o.z[_]).clone(),o.y[y]);v&&(!g||v.score>g.score)&&(g=v,g.vis=_)}return g}edge(t,e,n,i){let s=this.G.world,o=rt(t.x,i+2,t.z),a=rt(),c=0,l=1,h=0,u=C=>{a.lerpVectors(e,n,C).sub(o),a.y=0;let P=a.length();a.divideScalar(P);let N=s.first(o,a,P-.1);return N?N.distance:0};if(h=u(0),!h||u(1))return this.why=1,null;for(let C=0;C<9;C++){let P=(c+l)/2,N=u(P);N?(c=P,h=N):l=P}u(c);let f=a.clone(),d=o.clone().addScaledVector(a,h),g=rt(-f.z,0,f.x);g.dot(Ft.subVectors(n,e))<0&&g.negate();for(let C of[.7,1.5,2.3]){a.copy(d).addScaledVector(g,-C).addScaledVector(f,.1).sub(o);let P=a.length();if(a.divideScalar(P),!s.first(o,a,P+1.2))return this.why=2,null}let y=d.clone().addScaledVector(g,.45).addScaledVector(f,.9),m=s.first(y,a.copy(g).negate(),1.3),p=0;if(!m){if(p=1,y.copy(d).addScaledVector(g,.3).addScaledVector(f,1.1),s.first(y,a.copy(g).negate(),1.5))return this.why=3,null;if(y.addScaledVector(g,-1.5),m=s.first(y,a.copy(f).negate(),1.9),!m)return this.why=4,null}let _=m.face.normal.clone();if(_.y=0,_.dot(p?f:g)<0&&_.negate(),_.lengthSq()<.7)return this.why=5,null;_.normalize();let v=rt(-_.z,0,_.x);(p?v.dot(g)<0:v.dot(f)>0)&&v.negate();let x=m.point.clone().addScaledVector(_,.14),M=0;for(;M<1.9&&(Me.copy(x).addScaledVector(v,M),!!s.first(Me,a.copy(_).negate(),.42));M+=.05);if(M>=1.9)return this.why=6,null;let w=x.clone().addScaledVector(v,M-.02).addScaledVector(_,-.14),T=s.nav,R=rt(w.x,i+2.05,w.z),S=[_.clone(),_.clone().add(v).normalize(),_.clone().addScaledVector(v,-1).normalize(),v.clone(),v.clone().negate()],b=[[0,2.7,.4],[.3,2.4,1.95],[-.3,2.4,1.95],[0,1.9,-.8],[1.1,.9,1.1],[-1.1,.9,1.1],[.4,3.4,0],[.55,.1,-.7],[-.55,.1,-.7],[.5,.1,-.2],[-.5,.1,-.2]];for(let C of[-1.5,-1.9,-2.3])for(let P of[1.1,1.5,1.9]){let N=w.clone().addScaledVector(v,C).addScaledVector(_,P),U=s.node(N.x,i,N.z,1,3);if(U<0||Math.hypot(T.x[U]-N.x,T.z[U]-N.z)>.75||Math.abs(T.y[U]-i)>.3)continue;let O=rt(T.x[U],T.y[U],T.z[U]);for(let k of S){let Z=(ft,zt,Qt,he)=>he.set(O.x+k.z*ft+k.x*Qt,O.y+zt,O.z-k.x*ft+k.z*Qt),H=Z(.46,2.78,.42,rt()).distanceTo(R),et=Z(-.46,2.78,.42,rt()).distanceTo(R);if(Math.min(H,et)>2.45||b.some(ft=>s.los(t,Z(ft[0],ft[1],ft[2],Ft),0)))continue;let lt=Math.hypot(w.x-t.x,w.z-t.z);return{ed:w,f:v,nA:_,stand:O,yaw:Math.atan2(k.x,k.z),side:H<et?0:1,y:i,open:g,view:f,turn:p,score:1-Math.abs(lt-7.5)*.1+s.roof(w.x+_.x,i+1,w.z+_.z)*.05+Math.random()*.3}}}return this.why=8,null}begin(t){this.co=t,this.put(t.stand.x,t.stand.y,t.stand.z,t.yaw),this.go("corner"),this.met++,this.look=0,this.jawTo=0,this.hA=this.L[t.side],this.hB=this.L[4];let e=Math.min(this.G.world.roof(t.ed.x+t.nA.x*.6,t.y+1,t.ed.z+t.nA.z*.6)+1,5);for(let[n,i,s]of[[this.hA,Math.min(2.05,e-1.2),0],[this.hB,Math.min(2.95,e-.45),.35]])n.mode="hold",ln.copy(t.f),ln.y=n.l.top?-.12:.16,n.gq=Ki(ln,Me.copy(t.nA).negate(),Wn()).multiply(n.l.q0),n.base=t.ed.clone().setY(t.y+i).addScaledVector(t.nA,.045),n.p.copy(n.base).addScaledVector(t.f,-1.1).addScaledVector(t.nA,.2),n.q.copy(n.gq),n.goal=n.p.clone(),n.rate=5,n.poleW=t.nA.clone().multiplyScalar(.8).addScaledVector(xp,n.l.top?.8:-.5),n.fold=0}cornerTick(t){let e=this.co,n=this.G,i=this.at,s=(p,_,v)=>{i>=_&&!(this.cue||={})[p]&&(this.cue[p]=1,v())},o=(p,_,v,x)=>{let M=yu((i-_)/v);p.goal.copy(p.base).addScaledVector(e.f,-1.1+M*(1.1+x)).addScaledVector(e.nA,(1-M)*.2)},a=(p,_)=>{for(let v=0;v<5;v++){let x=_+[0,.16,.34,.58,.86][v],M=[1,2,3,4,0][v];i>x?(p.fold&1<<v||(p.fold|=1<<v,n.snd.clip("crack",p.p,.8,.9+Math.random()*.5)),p.ct[M]=1.28):p.ct[M]=-.12}},c=this.hA,l=this.hB,h=this.met===1?.5:0;s("a",.05,()=>n.snd.clip("creak",e.ed,.9,.7)),o(c,.5,1.1,-.1),a(c,1.5),s("b",2.7,()=>{n.snd.clip("breath",e.ed,1.2,.62)});let u=2.9+h;if(o(l,u,.8,-.06),a(l,u+.7),i>u+1.8&&i<u+2.6)for(let p=1;p<5;p++){let _=Math.sin((i-u-1.8)*7.8-p*.8);c.ct[p]=_>.3?.9:1.28,_>.3&&!((this.tp||=0)&1<<p)&&(this.tp|=1<<p,n.snd.clip("crack",c.p,.45,1.8))}let f=u+2.5,d=yu((i-f)/2.1);if(i>f){s("c",f,()=>{n.snd.clip("creak",e.ed,1.2,.5),n.snd.play("sub",.9)}),this.look=1,this.tilt=(e.f.x*Math.cos(this.yaw)-e.f.z*Math.sin(this.yaw)>=0,1*d*.5*c.l.side),Ft.copy(e.ed).addScaledVector(e.f,e.turn?-.85:-1.05).addScaledVector(e.nA,e.turn?1.4:1.1),this.x=e.stand.x+(Ft.x-e.stand.x)*d,this.z=e.stand.z+(Ft.z-e.stand.z)*d;let p=Math.atan2(e.f.x,e.f.z),_=Pr(p+Pr(Math.atan2(n.eye.x-Ft.x,n.eye.z-Ft.z)-p)*.22-e.yaw),v=e.yaw+_/2,x=Math.sin(v)*e.nA.x+Math.cos(v)*e.nA.z;this.yaw=e.yaw+(Math.abs(_)>1.7&&x<-.1?_-Math.sign(_)*Math.PI*2:_)*d,this.ext=d*.5}let g=f+2.4;s("d",g,()=>{this.jawTo=.3,this.tw=.4,n.snd.clip("mutter",this.head,1,.8)});let y=Math.hypot(n.eye.x-this.x,n.eye.z-this.z),m=y<3.4+(i>f?1:0)&&i>1.4;if(this.hidT=n.lookAt(e.ed)?0:(this.hidT||0)+t,n.mode==="cover"){i>g+3.4&&this.away(1e9);return}if(m||i>g+1.5){for(let p of[c,l])this.free(p);this.ext=0,this.tilt=0,m||this.met===1||n.p.hide||Math.random()<.55+this.met*.05?this.charge():(this.go("retreat"),this.jawTo=0)}}free(t){if(t.mode="walk",t.goal=null,t.gq=null,t.poleW=null,t.ct.fill(0),!t.l.top){t.from.copy(t.p),t.q0.copy(t.q),this.loc(t.l.contact.x,0,t.l.contact.z,Ft);let e=this.plant(t,Ft.x,Ft.z,t.to,t.n);this.aim(t,t.n,e,t.qt),t.t=0}}charge(){this.go("hunt"),this.jawTo=.35,this.know=0,this.last=rt(this.G.p.x,this.G.p.y,this.G.p.z),this.G.snd.clip("shriek",this.head,1.5,.55),this.G.snd.clip("growl",this.head,1.5,.6),this.G.seen(),this.wait=this.d<5?1.05:.5}go(t){this.act=t,this.at=0,this.cue=null,this.tp=0,this.pt=null,this.gaze=null,this.look=1,this.forceLow=void 0,this.nod=0}away(t){this.go("away"),this.show(0),this.cool=t,this.y=-90,this.head.set(0,-90,0)}watch(){let t=this.G.world,e=t.nav,n=this.G.p,i=this.G.eye,s=this.G.fwd;for(let o=0;o<160;o++){let a=Math.floor(Math.random()*e.n),c=e.x[a]-n.x,l=e.z[a]-n.z,h=Math.hypot(c,l);if(e.w[a]<3||h<15||h>32||Math.abs(e.y[a]-n.y)>6||(c*s.x+l*s.z)/h>.35||!t.los(i,Ft.set(e.x[a],e.y[a]+2.5,e.z[a]),0)||!t.los(i,Ft.set(e.x[a],e.y[a]+1.2,e.z[a]),0))continue;this.put(e.x[a],e.y[a],e.z[a],Math.atan2(-c,-l)),this.go("watch"),this.stare=0,this.tries=0;let u=null,f=9;for(let d of Ar){let g=Math.hypot(d.x-this.x,d.z-this.z);g<f&&d.y>this.y+1&&(f=g,u=d)}return u&&this.dark.length<6&&!this.dark.some(d=>d.l===u)&&(this.dark.push({l:u,t:26,w:.1}),this.G.snd.clip("pop",u,1.2,.8)),1}return 0}hiddenNode(t,e){let n=this.G.world,i=n.nav,s=this.G.p,o=this.G.eye;for(let a=0;a<220;a++){let c=Math.floor(Math.random()*i.n);if(i.w[c]<3)continue;let l=Math.hypot(i.x[c]-s.x,i.z[c]-s.z)+Math.abs(i.y[c]-s.y)*2;if(!(l<t||l>e)&&!(n.los(o,Ft.set(i.x[c],i.y[c]+1.4,i.z[c]),0)||n.los(o,Ft.set(i.x[c],i.y[c]+2.8,i.z[c]),0)))return c}return-1}exit(t){let e=this.G.world.nav,n=[t],i=new Map([[t,-1]]);for(let s=0;s<n.length&&s<3e3;s++){let o=n[s];if(e.w[o]){let a=[];for(let c=o;c>=0;c=i.get(c))a.push(c);return a}for(let a=0;a<4;a++){let c=e.l[o*4+a];c>=0&&!i.has(c)&&(i.set(c,o),n.push(c))}}return null}walk(t,e,n,i,s){let o=this.G.world,a=o.nav;if(this.rp=(this.rp||0)-t,!this.pt||this.rp<=0||Math.hypot(e-this.gx,i-this.gz)>1.5){this.rp=.8,this.gx=e,this.gz=i;let M=o.node(this.x,this.y,this.z,1,8),w=o.node(e,n,i,1,8);this.pt=o.path(M,w,1),this.pi=0}if(!this.pt)return-1;let c=this.pt;for(;this.pi<c.length-1&&Math.hypot(a.x[c[this.pi]]-this.x,a.z[c[this.pi]]-this.z)<(this.tight>0?.3:1.1);)this.pi++;if(Math.hypot(this.x-(this.sx??1e9),this.z-(this.sz??1e9))>.35)this.sx=this.x,this.sz=this.z,this.sl=0;else if((this.sl=(this.sl||0)+t)>.7){this.tight=2.5,this.sl=0,this.pi=0;let M=1e9;for(let w=0;w<Math.min(c.length,12);w++){let T=Math.hypot(a.x[c[w]]-this.x,a.z[c[w]]-this.z);T<M&&(M=T,this.pi=w)}}this.tight=Math.max(0,(this.tight||0)-t);let l=c[c.length-1],h=Math.hypot(a.x[l]-this.x,a.z[l]-this.z);if(this.pi>=c.length-1&&h<.55)return 0;let u=this.tight>0,f=c[Math.min(c.length-1,this.pi+(u?0:1))],d=a.x[f]-this.x,g=a.z[f]-this.z,y=Math.hypot(d,g)||1,m=Math.atan2(d,g),p=Pr(m-this.yaw),_=Si(p*3.2,-2.4,2.4);this.turn+=(_-this.turn)*Math.min(1,t*6),this.yaw+=this.turn*t*(s>3?1.35:1);let v=s*Si(1.15-Math.abs(p)*.75,.08,1)*Math.min(1,.55+.45*Math.sin(this.t*6.2)**2+(s>3?.25:0));if(u){let M=Math.min(y,s*.6*t);this.x+=d/y*M,this.z+=g/y*M}else this.x+=(d/y*.55+Math.sin(this.yaw)*.45)*v*t,this.z+=(g/y*.55+Math.cos(this.yaw)*.45)*v*t;let x=o.node(this.x,this.y,this.z,1,3);if(x>=0){let M=a.x[x]-this.x,w=a.z[x]-this.z,T=Math.hypot(M,w);T>.36&&!u&&(this.x+=M/T*(T-.36),this.z+=w/T*(T-.36)),this.y+=(a.y[x]-this.y)*Math.min(1,t*5)}return Math.max(h,(c.length-this.pi)*.5)}sees(){let t=this.G,e=t.p;if(e.hide||e.under)return 0;let n=this.head,i=n.distanceTo(t.eye);if(i>30||(Ft.subVectors(t.eye,n).normalize(),Ft.dot(this.hd)<(this.act==="hunt"?-.2:.25)&&i>3))return 0;let s=(t.lit*.8+(t.torch?.55:0)+(e.sp>3.4?.3:0)+.18)*(e.duck>.5?.55:1);return i>5+s*24?0:t.world.los(n,t.eye)||t.world.los(n,Ft.set(e.x,e.y+.5,e.z))?1:0}hear(t,e,n,i){if(this.act==="away"){this.cool-=i*.025;return}if(!["roam","search","retreat"].includes(this.act))return;Math.hypot(t-this.x,n-this.z)+Math.abs(e-this.y)*2<i&&(this.go("search"),this.last=rt(t,e,n),this.spots=2,Math.random()<.5&&this.G.snd.clip("growl",this.head,.8,.8))}think(t){let e=this.G,n=e.p,i=e.world,s=i.nav;this.at+=t,this.d=this.on?Math.hypot(this.x-n.x,this.z-n.z)+Math.abs(this.y-n.y)*1.5:99,this.act!=="corner"&&this.act!=="away"&&(this.turn*=Math.exp(-t*2));let o=1+e.done*.04;if(this.act==="away"){if(this.cool-=t,this.cool>0||n.hide||e.mode!=="play")return;if(this.cool=.45,this.tries=(this.tries||0)+1,this.met&&Math.random()<(this.tries>16?.5:.06)&&!n.hide){let l=this.hiddenNode(14,30);if(l>=0){this.put(s.x[l],s.y[l],s.z[l],Math.random()*6),this.go("roam"),this.spots=5,this.tries=0;return}}if(this.met&&Math.random()<.22&&this.watch()||!this.met&&Math.abs(n.x)<3&&n.z>-11.5&&n.z<9)return;let c=this.corner(e.eye,e.fwd,this.met?5:6,this.met?20:19);c&&(this.tries=0,this.begin(c));return}if(this.act==="corner")return this.cornerTick(t);if(this.act==="blind"){let c=this.head,l=Math.cos(this.yaw),h=-Math.sin(this.yaw);this.nod=.9,this.look=.2,this.tilt=Math.sin(this.at*9)*.5;for(let u of[this.L[0],this.L[1]])u.mode="hold",u.goal=rt(c.x+l*u.l.side*.2+Math.sin(this.yaw)*.1,c.y-.1,c.z+h*u.l.side*.2+Math.cos(this.yaw)*.1),u.rate=14,u.gq=Ki(ln.set(-l*u.l.side*.2,1,-h*u.l.side*.2),Me.set(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),u.gq||Wn()).multiply(u.l.q0),u.ct.fill(.8);this.at>this.bl&&(this.free(this.L[0]),this.free(this.L[1]),this.tilt=0,this.jawTo=0,this.kind0==="corner"||Math.random()<.6?this.go("retreat"):(this.go("hunt"),this.last=rt(n.x,n.y,n.z),this.know=0,this.wait=.2,this.jawTo=.35));return}if(this.act==="watch"){let c=e.lookAt(this.head)&&i.los(e.eye,this.head,0);this.gaze=e.eye,this.look=1,this.tilt+=(Math.sin(this.at*.7)*.8-this.tilt)*Math.min(1,t),this.stare=c?(this.stare||0)+t:Math.max(0,(this.stare||0)-t*.3),c&&this.stare>.35&&!(this.cue||={}).s&&(this.cue.s=1,e.snd.clip("breath",this.head,1.6,.5),e.snd.play("sub",.7)),this.d<11||this.stare>2.6||n.sp>4.4&&this.stare>.8?(this.tilt=0,this.stare=0,this.d<11||Math.random()<.5?this.charge():(this.go("retreat"),e.snd.clip("creak",this.head,1.2,.5))):this.at>24&&(this.tilt=0,this.away(8));return}let a=this.sees();if(this.act==="hunt"){if(this.wait>0){this.wait-=t;return}a||n.hide&&this.know>0?(this.lost=0,this.last.set(n.x,n.y,n.z)):(this.lost=(this.lost||0)+t,this.lost<1.6&&!n.hide&&this.last.set(n.x,n.y,n.z)),this.know=a?1.6:Math.max(0,(this.know||0)-(n.hide?0:t)),n.hide&&this.lost>0&&this.know<=0&&(this.lost+=t);let c=i.node(n.x,n.y,n.z,0,4);if(c>=0&&!s.w[c]&&!n.hide&&this.lost<3){let u=this.exit(c);if(u){let f=u[0],d=this.walk(t,s.x[f],s.y[f],s.z[f],4.1*o);if(Math.hypot(s.x[f]-this.x,s.z[f]-this.z)<1.4&&Math.abs(s.y[f]-this.y)<1.5){this.go("reach"),this.ex=u;return}return this.catchable()?this.grab():void 0}}let h=this.walk(t,this.last.x,this.last.y,this.last.z,(this.met===1?3.7:4.25)*o);if(Math.random()<t*.22&&e.snd.clip(Math.random()<.5?"growl":"shriek",this.head,.9,.6),this.catchable())return this.grab();if(n.hide&&this.know>0&&this.d<2.6)return this.grab();(this.lost>4.5||h===-1||h===0&&!a)&&(this.go("search"),this.spots=3,this.jawTo=0),this.at>50&&!a&&this.go("retreat")}else if(this.act==="reach")this.arm(t,a);else if(this.act==="search"){if(a)return this.charge();let c=this.walk(t,this.last.x,this.last.y,this.last.z,2.6*o);if((c===0||c===-1||this.at>14)&&(this.idle=(this.idle||0)+t,this.gaze=this.gz1||=rt(),this.gz1.set(this.x+Math.sin(this.yaw+Math.sin(this.t*.9)*1.4)*5,this.y+1.2+Math.sin(this.t*.7),this.z+Math.cos(this.yaw+Math.sin(this.t*.9)*1.4)*5),n.hide&&this.d<3&&(this.gaze=e.eye,this.nod=.3,this.sn||(this.sn=1,e.snd.clip("breath",this.head,1.5,.7),e.snd.clip("gurgle",this.head,1,.7))),this.idle>(n.hide&&this.d<3?5:2.6))){if(this.idle=0,this.gaze=null,this.nod=0,this.at=0,this.sn=0,--this.spots<=0)return this.go("retreat");let l=n.hide&&Math.random()<.55&&this.d<16?i.node(n.x,n.y,n.z,1,6):-1;for(let h=0;h<60;h++){let u=l>=0?l:Math.floor(Math.random()*s.n);if(s.w[u]>1&&Math.hypot(s.x[u]-this.x,s.z[u]-this.z)<13&&Math.abs(s.y[u]-this.y)<2){this.last.set(s.x[u],s.y[u],s.z[u]);break}}}}else if(this.act==="roam"){if(a)return this.stare=(this.stare||0)+t,this.gaze=null,this.look=1,this.stare>.7?(this.stare=0,this.charge()):void 0;if(this.stare=0,!this.dest||this.leg<=0){if(this.leg=16,this.spots--,this.spots<0)return this.go("retreat");let l=-1;for(let h=0;h<300;h++){let u=Math.floor(Math.random()*s.n),f=Math.hypot(s.x[u]-n.x,s.z[u]-n.z)+Math.abs(s.y[u]-n.y)*2;if(s.w[u]>2&&f>3&&f<17){l=u;break}}if(l<0)return this.go("retreat");this.dest=rt(s.x[l],s.y[l],s.z[l])}this.leg-=t,this.gaze=this.gz1||=rt(),this.gz1.set(this.x+Math.sin(this.yaw+Math.sin(this.t*.5)*.9)*6,this.y+1.4,this.z+Math.cos(this.yaw+Math.sin(this.t*.5)*.9)*6);let c=this.walk(t,this.dest.x,this.dest.y,this.dest.z,1.9);c===-1?this.dest=null:c===0&&(this.leg=Math.min(this.leg,1.8)),Math.random()<t*.12&&e.snd.clip(["breath","mutter","gurgle","creak"][Math.floor(Math.random()*4)],this.head,.9,.75)}else if(this.act==="retreat"){if(a&&this.at>3&&this.d<7)return this.charge();if(!this.dest||this.at<.05){let h=this.hiddenNode(12,40);this.dest=h>=0?rt(s.x[h],s.y[h],s.z[h]):rt(this.x,this.y,this.z)}this.gaze=null,this.look=.4;let c=this.walk(t,this.dest.x,this.dest.y,this.dest.z,3);!(i.los(e.eye,Ft.set(this.x,this.y+1.5,this.z),0)||i.los(e.eye,Ft.set(this.x,this.y+2.9,this.z),0))&&this.at>1.5&&this.d>6||this.at>25?(this.dest=null,this.away(e.power?6:Math.max(9,30-e.done*6+Math.random()*14))):(c===0||c===-1)&&(this.dest=null)}else this.act==="grab"&&this.grabTick(t)}catchable(){let t=this.G,e=t.p;return!e.hide&&Math.abs(e.y-this.y)<2.3&&Math.hypot(this.x+Math.sin(this.yaw)*.7-e.x,this.z+Math.cos(this.yaw)*.7-e.z)<(e.under?1.1:1.75)&&t.world.los(Ft.set(this.x,this.y+1.6,this.z),t.eye)}arm(t,e){let n=this.G,i=n.p,s=n.world,o=s.nav,a=this.ex,c=this.at,l=(p,_)=>rt(o.x[a[Math.min(a.length-1,p)]],o.y[a[Math.min(a.length-1,p)]]+_,o.z[a[Math.min(a.length-1,p)]]);c<t*1.5&&(this.o0=rt(this.x,this.y,this.z),this.dir=l(3,0).sub(l(0,0)).setY(0).normalize(),this.goalY=Math.atan2(this.dir.x,this.dir.z),this.hits=0,this.swp=0,this.h1=this.L[Math.random()<.5?0:1],this.jawTo=.3);let h=l(0,0),u=s.doors.find(p=>p.hp>0&&p.t<.5&&Math.hypot(vi(p).x-h.x,vi(p).z-h.z)<2.6),f=u?1:.45,d=Math.min(1,t*3);this.x+=(h.x-this.dir.x*f-this.x)*d,this.z+=(h.z-this.dir.z*f-this.z)*d,this.yaw+=Pr(this.goalY-this.yaw)*d,this.forceLow=u?.5:1.12;let g=this.h1;if(u){g.mode="hold";let p=c%1.5/1.5,_=vi(u);if(g.goal=rt(_.x,1.45+Math.random()*.02,_.z).addScaledVector(this.dir,p<.55?-1.1:-.08),g.rate=p<.55?6:26,g.gq=Ki(rt(0,1,.01),this.dir,Wn()).multiply(g.l.q0),p>.62&&!this.bang){this.bang=1;let v=s.props.some(x=>!x.fix&&x.kd!=="chair"&&Math.hypot(x.x-_.x,x.z-_.z)<1.3);u.hp-=v?.34:1,u.jolt=1,n.snd.at("bash",_,1.6),n.shake(.5),u.hp<=0&&(u.m.visible=!1,n.snd.clip("breach",_,1.5),n.tip("\u0414\u0432\u0435\u0440\u044C \u0441\u043B\u043E\u043C\u0430\u043D\u0430"),n.shake(1))}p<.3&&(this.bang=0)}else{g.mode!=="hold"&&(g.mode="hold",g.fresh=0),this.swp+=t;let p=Math.min(1,this.swp/1.1);Ft.set(i.x,i.y+.8,i.z);let _=rt().copy(g.l.H0).applyMatrix4(this.W[g.l.up]),v=l(2,1.1),x=Ft.clone().sub(v),M=Math.min(x.length(),2.1+Math.sin(this.swp*1.9)*.5);x.normalize();let w=v.clone().addScaledVector(x,M*p);w.addScaledVector(rt(-this.dir.z,0,this.dir.x),Math.sin(this.swp*2.6)*.55).setY(w.y+Math.sin(this.swp*3.3)*.3),g.goal=w,g.rate=5,g.gq=Ki(x,rt(0,-1,.01),Wn()).multiply(g.l.q0);for(let T=0;T<5;T++)g.ct[T]=.45+.45*Math.sin(this.swp*6+T);if(Math.random()<t*1.6&&n.snd.clip("creak",g.tip,.9,.8+Math.random()*.4),!i.hide&&g.tip.distanceTo(Ft)<.85)return this.pull=g,this.grab(1)}let y=s.node(i.x,i.y,i.z,0,4),m=y>=0&&o.w[y];if(c>(u?14:9)||m||i.hide&&c>5){if(this.free(g),this.forceLow=void 0,this.jawTo=0,m&&e)return this.charge();this.last=rt(i.x,i.y,i.z),this.go(m?"search":"retreat"),this.spots=1}}blind(t){if(this.act!=="blind"){this.kind0=this.act;for(let e of this.L)e.mode==="hold"&&this.free(e);this.ext=0,this.lean=0,this.forceLow=void 0,this.go("blind"),this.bl=t?3.6:2.7,this.jawTo=.5,this.G.snd.clip("shriek",this.head,1.6,.8),this.G.snd.clip("growl",this.head,1.2,.9),this.G.shake(.5)}}grab(t){let e=this.G;this.go("grab"),this.pulled=t,e.mode="dying",e.p.hide=null,this.jawTo=.55,e.snd.clip("shriek",this.head,1.6,.7),e.snd.play("scream",1),e.shake(1.4)}grabTick(t){let e=this.G,n=e.p,i=this.at,s=e.eye;this.look=1,this.ext=Math.min(.8,i*2);let o=Math.atan2(n.x-this.x,n.z-this.z);this.yaw+=Pr(o-this.yaw)*Math.min(1,t*8);let a=Math.hypot(n.x-this.x,n.z-this.z),c=2.25;a>c&&!this.pulled&&(this.x+=Math.sin(o)*Math.min(a-c,t*6),this.z+=Math.cos(o)*Math.min(a-c,t*6)),this.forceLow=.2;for(let l of[this.L[0],this.L[1]])l.mode="hold",l.goal=rt(s.x+Math.cos(o)*l.l.side*.38,s.y-.25+i*.1,s.z-Math.sin(o)*l.l.side*.38),l.rate=16,ln.set(Math.sin(o),.3,Math.cos(o)),l.gq=Ki(ln,rt(-Math.cos(o)*l.l.side,0,Math.sin(o)*l.l.side),Wn()).multiply(l.l.q0),l.ct.fill(i>.3?.9:.1);i>.8&&!(this.cue||={}).c&&(this.cue.c=1,e.snd.clip("crack",s,1.5,.6),e.shake(1)),i>1.5&&e.dead()}lamp(t){return $i(this.G.zs,t.x,t.y-1,t.z)}lights(t){let e=this.R.g,n=this.dark,i=this.G;for(let s of n)s.t-=t,s.w=s.t>0?Math.min(1,s.w+t*14):s.w-t*1.5,s.t<0&&Math.random()<t*9&&(s.w*=.5);if(this.dark=n.filter(s=>s.w>0),this.on&&["hunt","roam","reach"].includes(this.act))for(let s of Ar)Math.hypot(s.x-this.x,s.z-this.z)<4.6&&s.y-this.y>.5&&s.y-this.y<9&&!this.dark.some(o=>o.l===s)&&this.dark.length<6&&Math.random()<t*5&&this.lamp(s)>.4&&(this.dark.push({l:s,t:9+Math.random()*7,w:.1}),i.snd.clip("pop",s,.9,.8+Math.random()*.4));for(let s=0;s<6;s++){let o=this.dark[s];o?e.uDark.value[s].set(o.l.x,o.l.y-1.5,o.l.z,(o.l.zone===1||o.l.zone===4?13:8.5)*o.w):e.uDark.value[s].w=0}if(this.on){if(this.lt=(this.lt||0)-t,this.lt<=0){this.lt=.3;let s=null,o=13;for(let a of Ar){if(this.dark.some(l=>l.l===a)||this.lamp(a)<.4)continue;let c=Math.hypot(a.x-this.x,a.z-this.z)+Math.abs(a.y-this.y-4)*.4;a.y>this.y+1.8&&a.y<this.y+11&&c<o&&Math.hypot(a.x-this.x,a.z-this.z)>.8&&(o=c,s=a)}this.want=s}if(this.kw=this.kw||0,this.want!==this.kl?(this.kw=Math.max(0,this.kw-t*4),this.kw===0&&(this.kl=this.want)):this.kw=Math.min(this.kl?.92:0,this.kw+t*4),e.uKW.value=this.kl?this.kw:0,this.kl){let s=this.R.kcam;s.position.set(this.kl.x,this.kl.y-.1,this.kl.z),s.lookAt(this.x+.01,this.y+1.5,this.z)}}}update(t){if(this.think(t),this.lights(t),!this.on)return;this.pose(t);let e=this.mesh;this.G.world.light(e,t,0,this.x,this.y+.5,this.z),e.matrix.identity(),e.matrixWorld.identity(),this.mat.uniforms.uWet.value=.55;let n=this.G.world;for(let i of n.props)if(!i.fix&&Math.abs(i.y-this.y)<1.5){let s=i.x-this.x,o=i.z-this.z,a=Math.hypot(s,o);if(a<1.35&&this.sp>.5){let c=(this.sp+1.5)/a;i.vx=s*c,i.vz=o*c,i.va=(Math.random()-.5)*5,(!i.kt||this.t-i.kt>1)&&(i.kt=this.t,this.G.snd.at("bash",i,.7))}}}};var hl=(r=0,t=0,e=0)=>new L(r,t,e),Dn=hl(),Mp=hl(),cl=hl(),Uo=[["\u041D\u0430 \u0441\u0442\u0435\u043D\u0435 \u0443 \u0434\u0432\u0435\u0440\u0438","\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0442\u044B \u0443\u0432\u0438\u0434\u0438\u0448\u044C \u0440\u0443\u043A\u0443. \u0415\u0441\u043B\u0438 \u0443\u0432\u0438\u0434\u0435\u043B \u0440\u0443\u043A\u0443, \u0443 \u0442\u0435\u0431\u044F \u0435\u0449\u0451 \u0435\u0441\u0442\u044C \u0432\u0440\u0435\u043C\u044F. \u0415\u0441\u043B\u0438 \u0443\u0432\u0438\u0434\u0435\u043B \u043B\u0438\u0446\u043E, \u0431\u0435\u0433\u0438.",[1.72,1.5,2.06,0]],["\u041F\u043E\u0447\u0435\u0440\u043A \u044D\u043B\u0435\u043A\u0442\u0440\u0438\u043A\u0430","\u0412 \u0434\u0432\u0443\u0445 \u0449\u0438\u0442\u043A\u0430\u0445 \u043F\u0443\u0441\u0442\u043E. \u041F\u0440\u0435\u0434\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u0435\u043B\u0438 \u044F \u0441\u043F\u0440\u044F\u0442\u0430\u043B: \u043E\u0434\u0438\u043D \u043B\u0435\u0436\u0438\u0442 \u0432 \u0431\u043E\u043B\u044C\u0448\u043E\u043C \u0437\u0430\u043B\u0435, \u0432\u0442\u043E\u0440\u043E\u0439 \u0432 \u043A\u043E\u043C\u043D\u0430\u0442\u0430\u0445 \u0443 \u0448\u0430\u0445\u043C\u0430\u0442\u043D\u043E\u0433\u043E \u043A\u043E\u0440\u0438\u0434\u043E\u0440\u0430. \u0412 \u0441\u0442\u043E\u043B\u044B \u0438 \u0448\u043A\u0430\u0444\u044B \u043E\u043D\u043E \u043D\u0435 \u0437\u0430\u0433\u043B\u044F\u0434\u044B\u0432\u0430\u0435\u0442.",[2.6,1.5,-10.07,Math.PI]],["\u041B\u0438\u0441\u0442 \u043F\u043E\u0434 \u0442\u0440\u0443\u0431\u043E\u0439","\u0412\u0441\u043F\u044B\u0448\u043A\u0430 \u0435\u0433\u043E \u0441\u043B\u0435\u043F\u0438\u0442. \u041F\u043B\u0451\u043D\u043A\u0438 \u043C\u0430\u043B\u043E, \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u0441\u043D\u0438\u043C\u0430\u044E \u0442\u043E\u043B\u044C\u043A\u043E \u0442\u043E, \u0447\u0435\u0433\u043E \u0431\u044B\u0442\u044C \u043D\u0435 \u043C\u043E\u0436\u0435\u0442. \u0422\u0430\u043A\u0438\u0445 \u043C\u0435\u0441\u0442 \u043D\u0430 \u044D\u0442\u0430\u0436\u0435 \u0432\u043E\u0441\u0435\u043C\u044C, \u0438 \u0437\u0430 \u043A\u0430\u0436\u0434\u043E\u0435 \u043D\u0430\u0445\u043E\u0434\u0438\u0442\u0441\u044F \u0435\u0449\u0451 \u043A\u0430\u0434\u0440.",[50.92,1.55,-30,-Math.PI/2]],["\u041D\u0430\u043A\u043B\u0430\u0434\u043D\u0430\u044F","\u041C\u0430\u043D\u0435\u043A\u0435\u043D\u044B \u0443\u0447\u0435\u0431\u043D\u044B\u0435, \u043F\u044F\u0442\u044C \u0448\u0442\u0443\u043A. \u041F\u043E\u043A\u0430 \u0441\u043C\u043E\u0442\u0440\u0438\u0448\u044C, \u0441\u0442\u043E\u044F\u0442 \u043D\u0430 \u043C\u0435\u0441\u0442\u0435. \u041A\u043B\u0430\u0434\u043E\u0432\u0449\u0438\u043A \u043C\u043E\u0440\u0433\u043D\u0443\u043B.",[39.2,1.5,16,Math.PI/2]],["\u041F\u0430\u043C\u044F\u0442\u043A\u0430 \u043F\u043B\u043E\u0432\u0446\u0430","\u041F\u043E\u0434 \u0432\u043E\u0434\u0443 \u043E\u043D\u043E \u043D\u0435 \u0441\u043C\u043E\u0442\u0440\u0438\u0442. \u0412\u044B\u0434\u044B\u0445\u0430\u0439, \u043A\u043E\u0433\u0434\u0430 \u0442\u043E\u043F\u043E\u0442 \u0443\u0439\u0434\u0451\u0442 \u043A \u0430\u0440\u043A\u0430\u043C.",[7.08,1.5,12.2,Math.PI/2]],["\u0418\u0437 \u044F\u0449\u0438\u043A\u0430 \u0441\u0442\u043E\u043B\u0430","\u0414\u0432\u0435\u0440\u044C \u0432 \u043C\u0430\u043B\u0435\u043D\u044C\u043A\u0443\u044E \u043A\u043E\u043C\u043D\u0430\u0442\u0443 \u0434\u0435\u0440\u0436\u0438\u0442 \u0442\u0440\u0438 \u0443\u0434\u0430\u0440\u0430. \u0415\u0441\u043B\u0438 \u043F\u0440\u0438\u0434\u0432\u0438\u043D\u0443\u0442\u044C \u043A \u043D\u0435\u0439 \u0441\u0442\u043E\u043B, \u043E\u043D\u0430 \u0434\u0435\u0440\u0436\u0438\u0442 \u0434\u0435\u0432\u044F\u0442\u044C. \u042F \u0441\u0447\u0438\u0442\u0430\u043B \u0441 \u0442\u043E\u0439 \u0441\u0442\u043E\u0440\u043E\u043D\u044B."],["\u0421\u0430\u043B\u0444\u0435\u0442\u043A\u0430 \u0441 \u043D\u043E\u043C\u0435\u0440\u043E\u043C","\u0415\u0441\u043B\u0438 \u0442\u0435\u043B\u0435\u0444\u043E\u043D \u0437\u0432\u043E\u043D\u0438\u0442, \u0431\u0435\u0440\u0438 \u0442\u0440\u0443\u0431\u043A\u0443. \u041F\u043E\u043A\u0430 \u0442\u0430\u043C \u0433\u043E\u0432\u043E\u0440\u044F\u0442, \u043E\u043D\u043E \u0441\u0442\u043E\u0438\u0442 \u0438 \u0441\u043B\u0443\u0448\u0430\u0435\u0442."],["\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0439 \u043A\u0430\u0434\u0440","\u041A\u043E\u0433\u0434\u0430 \u043E\u043D\u043E \u0443\u0436\u0435 \u0434\u0435\u0440\u0436\u0438\u0442 \u0442\u0435\u0431\u044F, \u0432\u0441\u043F\u044B\u0448\u043A\u0430 \u0442\u043E\u0436\u0435 \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442. \u041F\u0440\u043E\u0432\u0435\u0440\u0435\u043D\u043E \u043E\u0434\u0438\u043D \u0440\u0430\u0437."],["\u041F\u0440\u043E \u043A\u043E\u043B\u043E\u043D\u043D\u044B","\u041A\u043E\u043B\u043E\u043D\u043D \u0432 \u0437\u0430\u043B\u0435 \u0431\u043E\u043B\u044C\u0448\u0435, \u0447\u0435\u043C \u043D\u0430 \u0447\u0435\u0440\u0442\u0435\u0436\u0435. \u041B\u0438\u0448\u043D\u044F\u044F \u0434\u044B\u0448\u0438\u0442. \u0415\u0441\u043B\u0438 \u0441\u0432\u0435\u0440\u0445\u0443 \u043A\u0430\u043F\u0430\u0435\u0442 \u0438 \u0442\u0440\u0435\u0449\u0430\u0442 \u043E\u0431\u043E\u0438, \u043E\u0442\u0445\u043E\u0434\u0438 \u0441\u0440\u0430\u0437\u0443: \u0448\u0435\u044F \u0443 \u043D\u0435\u0451 \u0434\u043B\u0438\u043D\u043D\u0430\u044F, \u043D\u043E \u0441\u0435\u043C\u0438 \u0448\u0430\u0433\u043E\u0432 \u0445\u0432\u0430\u0442\u0430\u0435\u0442.",[-2.6,1.5,-10.07,Math.PI]]],vu=[["\u0421\u0442\u0443\u043B\u044C\u044F \u043D\u0430 \u043F\u043E\u0442\u043E\u043B\u043A\u0435",0,9,-25.5],["\u0421\u0442\u043E\u043B\u044B \u0434\u0435\u0440\u0436\u0430\u0442 \u0431\u0430\u043B\u043A\u043E\u043D",16,2.4,-40.4],["\u0414\u0432\u0435\u0440\u044C \u0431\u0435\u0437 \u0441\u0442\u0435\u043D\u044B",49,-6,10],["\u0421\u043E\u0432\u0435\u0442 \u0441\u0442\u0443\u043B\u044C\u0435\u0432",-11,5,-40.6],["\u0428\u043A\u0430\u0444\u0447\u0438\u043A \u043D\u0430 \u0434\u043D\u0435",24,-2,16],["\u0428\u043A\u0430\u0444, \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u0432\u0438\u0441\u0438\u0442",49,6.4,10],["\u0422\u043E\u0442, \u043A\u0442\u043E \u0441\u0442\u043E\u0438\u0442 \u0432 \u0443\u0433\u043B\u0443",-6.7,1.1,3.2],["\u0420\u0443\u043A\u0430 \u0438\u0437-\u0437\u0430 \u0443\u0433\u043B\u0430",0,0,0]],n_=[["\u0410\u043B\u043B\u043E. \u041D\u0435 \u0432\u0435\u0448\u0430\u0439 \u0442\u0440\u0443\u0431\u043A\u0443.","\u041E\u043D\u043E \u0441\u0435\u0439\u0447\u0430\u0441 \u0441\u0442\u043E\u0438\u0442 \u0438 \u0441\u043B\u0443\u0448\u0430\u0435\u0442 \u043D\u0430\u0441 \u043E\u0431\u043E\u0438\u0445.","\u0423\u0445\u043E\u0434\u0438, \u043F\u043E\u043A\u0430 \u044F \u0433\u043E\u0432\u043E\u0440\u044E."],["\u0422\u044B \u0443\u0436\u0435 \u0431\u044B\u043B \u0437\u0434\u0435\u0441\u044C.","\u0422\u044B \u043A\u0430\u0436\u0434\u044B\u0439 \u0440\u0430\u0437 \u0431\u0435\u0440\u0451\u0448\u044C \u044D\u0442\u0443 \u0442\u0440\u0443\u0431\u043A\u0443.","\u0418\u0434\u0438 \u043A \u0449\u0438\u0442\u043A\u0443, \u044F \u043F\u043E\u0434\u0435\u0440\u0436\u0443 \u0435\u0433\u043E."],["\u042D\u0442\u043E \u0443\u043F\u0440\u0430\u0432\u0434\u043E\u043C. \u041A\u0442\u043E \u0440\u0430\u0437\u0440\u0435\u0448\u0438\u043B \u0441\u0432\u0435\u0442?","\u041D\u0435 \u043E\u0442\u0432\u0435\u0447\u0430\u0439. \u0414\u044B\u0448\u0438.","\u0423 \u0442\u0435\u0431\u044F \u043F\u043E\u043B\u043C\u0438\u043D\u0443\u0442\u044B."],["\u041C\u0430\u043C\u0430 \u043F\u0440\u043E\u0441\u0438\u043B\u0430 \u043F\u0435\u0440\u0435\u0434\u0430\u0442\u044C, \u0447\u0442\u043E \u0443\u0436\u0438\u043D \u043E\u0441\u0442\u044B\u043B.","\u041E\u043D\u0430 \u0433\u043E\u0432\u043E\u0440\u0438\u0442 \u044D\u0442\u043E \u0438\u0437 \u0441\u043E\u0441\u0435\u0434\u043D\u0435\u0439 \u043A\u043E\u043C\u043D\u0430\u0442\u044B.","\u041D\u0435 \u0445\u043E\u0434\u0438 \u0432 \u0441\u043E\u0441\u0435\u0434\u043D\u044E\u044E \u043A\u043E\u043C\u043D\u0430\u0442\u0443."]],i_=[[1.9,0,3.1],[-13.2,0,-21],[27.4,0,-28.7],[50.2,0,-14],[41.2,0,3],[45,-7,16.6],[31.6,0,21],[20.6,0,26.4],[-13.6,0,11],[-20,0,-11]],s_=[[44,-7,6,.6],[54.5,-7,15.5,3.9],[3,4.5,-41,3],[37,0,-27.7,3.14],[14,0,24.6,.2]],ll=class{constructor(t){this.G=t,this.L=[],this.pl=hl(),this.fl=0}add(t,e,n,i,s,o={}){let a=this.G.world,c=a.mesh(t,e,n,i,s);return o.rx&&c.rotation.set(o.rx,s,o.rz||0,"YXZ"),this.L.push(c),a.extra.push(c),o.box&&a.props.push({kd:t,x:e,y:n,z:i,a:s,w:o.box[0],d:o.box[1],h:o.box[2],vx:0,vz:0,va:0,fix:1,deco:1,m:c,sh:null}),c}reset(t){let e=this.G,n=e.world;for(let h of this.L)n.R.scene.remove(h),h.material.dispose();this.L=[],n.extra=[],this.film=t?.film??3,this.fuse=t?.fuse||0,this.notes=t?.notes||[],this.odd=t?.odd||{},this.seed=t?.seed??Math.floor(Math.random()*1e6),this.got=t?.got||[];let i=this.seed,s=()=>(i=(i*16807+11)%2147483647)/2147483647;s(),s();let o=n.props.filter(h=>h.kd==="desk"||h.kd==="cabinet");o.forEach((h,u)=>{h.id=u,h.loot=null,h.done=this.got.includes(u)?1:0});let a=h=>{let u=h.filter(f=>!f.loot);return u[Math.floor(s()*u.length)]},c=o.filter(h=>h.x>-19&&h.x<23&&h.z<-10&&h.y<1),l=o.filter(h=>h.x<-6&&h.z>-7&&h.z<17);a(c).loot="fuse",a(l).loot="fuse";for(let h of[5,6,7])a(o).loot="n"+h;for(let h=0;h<6;h++)a(o).loot="film";for(let h=0;h<9;h++)a(o).loot="batt";this.free=i_.map(([h,u,f],d)=>({i:d,x:h,y:u,z:f})).filter(h=>!(t?.free||[]).includes(h.i)),this.freeGot=t?.free||[],n.pan.forEach((h,u)=>{h.need=u>0,h.fused=u===0||h.done||(t?.fused||[])[u]?1:0}),this.paper=[],Uo.forEach((h,u)=>{if(!h[2]||this.notes.includes(u))return;let[f,d,g,y]=h[2],m=this.add("note",f,d,g,y);m.material.uniforms.uGlow.value=.5,this.paper.push({i:u,x:f,y:d,z:g,a:y,m,w:.16,d:.1,h:.34})});for(let h of this.free)h.m=this.add("batt",h.x,h.y+.025,h.z,h.i*1.7,{rx:0,rz:0}),h.m.rotation.set(0,h.i*1.7,Math.PI/2,"YXZ"),h.m.material.uniforms.uGlow.value=3;for(let h=0;h<6;h++)this.add("chair",-2.5+h%3*2.3+h*.2,9.98,-24-Math.floor(h/3)*2.4,h*1.3,{rx:Math.PI});for(let h=0;h<5;h++)this.add("desk",16+Math.sin(h*2.3)*.06,h*.785,-40.4+Math.cos(h*1.7)*.05,.2+h*.11,{box:[.76,.39,.78]});this.add("door",48.5,-7,10,.3,{box:null}),n.props.push({kd:"door",x:48.99,y:-7,z:9.85,a:.3,w:.52,d:.05,h:2.1,vx:0,vz:0,va:0,fix:1,deco:1,m:this.L[this.L.length-1],sh:null});for(let h=0;h<7;h++){let u=h/7*6.283;this.add("chair",-11+Math.sin(u)*1.5,4.5,-40.6+Math.cos(u)*1.5,u,{box:[.24,.24,.98]})}this.add("locker",24,-2.1,16.8,.5,{rx:-Math.PI/2}),this.fly=this.add("cabinet",49,5.4,10,0),this.fly.rotation.z=.3,this.add("man3",-6.55,0,3.6,Math.PI*.28),this.man=s_.map(([h,u,f,d],g)=>({i:g,x:h,y:u,z:f,a:d,hx:h,hy:u,hz:f,k:g%4,m:this.add("man"+g%4,h,u,f,d),t:0,down:0,st:0})),this.ph=[["desk",8.7,-14.2],["desk",57.4,12]].map(([h,u,f])=>{let d=n.props.find(g=>g.kd===h&&!g.deco&&Math.hypot(g.x-u,g.z-f)<1.6);return d&&{q:d,m:this.add("phone",d.x,d.y+.8,d.z,d.a),ring:0}}).filter(Boolean),this.pt=70,this.call=null,this.hug=null,this.fl=0,n.dirty=1}save(){return{film:this.film,fuse:this.fuse,notes:this.notes,odd:this.odd,seed:this.seed,got:this.got,free:this.freeGot,fused:this.G.world.pan.map(t=>t.fused)}}target(t,e,n){let i=null,s=n;for(let o of this.paper){Dn.set(o.x,o.y,o.z).sub(t);let a=Dn.length();a<s&&Dn.divideScalar(a).dot(e)>.96&&(s=a,i={kind:"note",q:o,d:a})}for(let o of this.free){Dn.set(o.x,o.y+.05,o.z).sub(t);let a=Dn.length();a<Math.min(s,2.5)&&Dn.divideScalar(a).dot(e)>.95&&(s=a,i={kind:"batt",q:o,d:a})}for(let o of this.ph)if(o.ring>0){Dn.set(o.m.position.x,o.m.position.y+.1,o.m.position.z).sub(t);let a=Dn.length();if(a<2.6&&Dn.divideScalar(a).dot(e)>.9)return{kind:"phone",q:o,d:a}}return i}read(t){this.notes.includes(t)||this.notes.push(t),this.G.snd.play("page"),this.G.save(),this.G.ui?.note(t)}take(t){let e=this.G;t.done=1,this.got.push(t.id);let n=t.loot;if(!n){e.snd.play("no",.5),e.tip(["\u041F\u0443\u0441\u0442\u043E","\u0422\u043E\u043B\u044C\u043A\u043E \u043F\u044B\u043B\u044C","\u0427\u0443\u0436\u0430\u044F \u0440\u0430\u0441\u0447\u0451\u0441\u043A\u0430. \u041F\u0443\u0441\u0442\u044C \u043B\u0435\u0436\u0438\u0442"][t.id%3]);return}n==="fuse"?(this.fuse++,e.snd.play("token"),e.tip("\u041F\u0440\u0435\u0434\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u0435\u043B\u044C")):n==="batt"?this.charge():n==="film"?(this.film++,e.snd.play("pick"),e.tip("\u041F\u043B\u0451\u043D\u043A\u0430: \u0435\u0449\u0451 \u043E\u0434\u0438\u043D \u043A\u0430\u0434\u0440")):this.read(+n[1]),e.save()}charge(){let t=this.G;t.spare=Math.min(5,(t.spare||0)+1),t.snd.play("pick"),t.tip("\u0411\u0430\u0442\u0430\u0440\u0435\u0439\u043A\u0430")}grabFree(t){this.G.R.scene.remove(t.m),this.free=this.free.filter(e=>e!==t),this.freeGot.push(t.i),this.charge(),this.G.save()}view(t,e,n,i,s=.75){let o=this.G;Dn.set(t,e,n).sub(o.eye);let a=Dn.length();return a<i&&Dn.divideScalar(a).dot(o.dir)>s&&o.world.los(o.eye,Mp.set(t,e,n),0)}flash(){let t=this.G,e=t.g,n=t.p;if(this.cd>0||n.hide||t.fix||t.mode!=="play"&&t.mode!=="dying")return;if(this.film<=0){t.snd.play("empty"),t.tip("\u041F\u043B\u0451\u043D\u043A\u0430 \u043A\u043E\u043D\u0447\u0438\u043B\u0430\u0441\u044C"),this.cd=.5;return}let i=t.killer;if(t.mode==="dying"&&(i?i.at>1.15:e.act!=="grab"||e.at>.95))return;this.film--,this.cd=1.1,this.fl=1,this.pl.copy(t.eye),t.snd.play("photo"),t.noise(7);let s=t.mode==="dying",o=e.act==="corner"&&this.view(e.co.ed.x+e.co.f.x*.2,e.co.y+2.1,e.co.ed.z+e.co.f.z*.2,18,.7),a=0;vu.forEach((c,l)=>{this.odd[l]||(l===7?!(o&&e.at>1.4):!this.view(c[1],c[2],c[3],15,.88))||(this.odd[l]=1,a=1,this.film++,this.snap=l,t.tip(`\u0421\u043D\u044F\u0442\u043E ${Object.keys(this.odd).length} \u0438\u0437 8: ${c[0].toLowerCase()}`),setTimeout(()=>t.snd.play("good",.7),350))});for(let c of this.man)!c.down&&this.view(c.x,c.y+1,c.z,9,.7)&&(c.down=45,c.st=0,t.snd.at("bash",c,1),t.snd.clip("crack",c,1,.7));for(let c of t.mon)(c===i||c.on&&this.view(c.head.x,c.head.y,c.head.z,14,.6))&&c.blind();s?(t.mode="play",t.black=0,t.killer=null,i||e.blind(1),t.tip("\u0412\u044B\u0440\u0432\u0430\u043B\u0441\u044F")):(o||e.on&&e.act!=="away"&&this.view(e.head.x,e.head.y,e.head.z,17,.72))&&e.blind(),a&&t.save()}answer(t){let e=this.G,n=e.g;t.ring=0,this.pt=110+Math.random()*60,this.call={l:n_[(this.cn=(this.cn??Math.floor(Math.random()*4))+1)%4],i:0,t:.4},e.snd.play("latch",.8),n.act==="away"?n.cool+=34:n.act!=="grab"&&n.act!=="corner"&&(n.go("retreat"),n.hush=1)}update(t){let e=this.G,n=e.world,i=e.p,s=this.G.R.g,o=e.mode==="play",a=e.t;this.cd=Math.max(0,(this.cd||0)-t),this.fl=Math.max(0,this.fl-t*3.2);let c=this.fl>.75?1:(this.fl/.75)**2;s.uPL.value[0].set(this.pl.x,this.pl.y+.1,this.pl.z,c>.002?24:0),s.uPC.value[0].set(7*c,7.4*c,8*c),this.fly&&(this.fly.position.y=5.4+Math.sin(a*.5)*.25,this.fly.rotation.set(Math.sin(a*.3)*.2,a*.13,.3,"YXZ"));for(let l of this.ph)l.m.position.set(l.q.x,l.q.y+.775,l.q.z),l.m.rotation.y=l.q.a+.2+(l.ring>0&&Math.sin(a*5)>0?Math.sin(a*90)*.03:0);if(o){if(this.pt-=t,this.pt<=0&&this.ph.length&&e.g.met){let l=this.ph.slice().sort((h,u)=>Math.hypot(h.q.x-i.x,h.q.z-i.z)-Math.hypot(u.q.x-i.x,u.q.z-i.z))[0];Math.hypot(l.q.x-i.x,l.q.z-i.z)<34?(l.ring=16,this.pt=80+Math.random()*70):this.pt=8}for(let l of this.ph)l.ring>0&&(l.ring-=t,l.b=(l.b||0)-t,l.b<=0&&(l.b=3,e.snd.at("bell",l.m.position,1.8),e.snd.at("bell",l.m.position,1.8,.55)));if(this.call){let l=this.call;l.t-=t,l.t<=0&&(l.i>=l.l.length?(this.call=null,e.snd.play("latch",.6)):(e.tip(l.l[l.i++]),e.snd.clip("mutter",null,.5,1.25),l.t=3.6))}if(this.hug)return this.hold(t);if(!(i.hide||e.fix))for(let l of this.man)this.doll(l,t)}}doll(t,e){let n=this.G,i=n.world,s=n.p,o=i.nav;if(t.down>0){t.down-=e,t.fall=Math.min(1,(t.fall||0)+e*2.6),t.m.rotation.set(t.fall*t.fall*1.5,t.a,0,"YXZ"),t.down<=0&&(this.seen(t)?t.down=1:(t.fall=0,this.home(t)));return}let a=Math.hypot(t.x-s.x,t.z-s.z),c=Math.abs(t.y-s.y);if(!n.done||a>19||c>3)return;if(this.seen(t)){t.still=.12;return}if((t.still=(t.still||0)-e)>0||(t.rp=(t.rp||0)-e,(!t.path||t.rp<=0)&&(t.rp=.7,t.path=i.path(i.node(t.x,t.y,t.z,0,4),i.node(s.x,s.y,s.z,0,4),0),t.i=0,t.path&&t.path.length>60&&(t.path=null)),!t.path))return;let l=s.x,h=s.z;for(;t.i<t.path.length-1&&Math.hypot(o.x[t.path[t.i]]-t.x,o.z[t.path[t.i]]-t.z)<.45;)t.i++;a>1.6&&t.i<t.path.length&&(l=o.x[t.path[t.i]],h=o.z[t.path[t.i]]);let u=l-t.x,f=h-t.z,d=Math.hypot(u,f)||1,g=Math.min(d,3.1*e);t.x+=u/d*g,t.z+=f/d*g;let y=i.ground(t.x,t.y+.8,t.z,1.8);if(y&&(t.y=y.y),t.a=Math.atan2(s.x-t.x,s.z-t.z),t.st+=g,t.st>.75&&(t.st=0,n.snd.at("knock1",t,.8),t.k=Math.floor(Math.random()*4),t.m.geometry=i.pg["man"+t.k]),t.m.position.set(t.x,t.y,t.z),t.m.rotation.set(0,t.a,0),t.m.userData.t=0,i.light(t.m,e),a<.95&&c<1){this.hug={m:t,t:0},t.k=1,t.m.geometry=i.pg.man1,n.snd.play("scream",.6),n.shake(.9),n.trip=Math.max(n.trip,.8),n.hold=null,n.noise(40);let m=n.g;m.act==="away"&&(m.cool=Math.min(m.cool,5))}}hold(t){let e=this.hug,n=this.G,i=n.p,s=e.m;e.t+=t,n.keys={};let o=Math.atan2(-(s.x-i.x),-(s.z-i.z)),a=Math.min(1,t*12);i.yaw+=Math.atan2(Math.sin(o-i.yaw),Math.cos(o-i.yaw))*a,i.pitch+=(0-i.pitch)*a,Math.hypot(s.x-i.x,s.z-i.z)>.62&&(s.x+=(i.x-s.x)*a*.3,s.z+=(i.z-s.z)*a*.3),s.m.position.set(s.x+Math.sin(e.t*60)*.012,s.y,s.z),s.m.rotation.set(0,Math.atan2(i.x-s.x,i.z-s.z),Math.sin(e.t*43)*.04),e.t>1.25&&(this.hug=null,n.torch=0,n.bat=Math.max(0,n.bat-.12),n.black=.8,n.snd.play("off",.5),this.home(s),n.tip("\u0424\u043E\u043D\u0430\u0440\u0438\u043A \u043F\u043E\u0433\u0430\u0441. \u041E\u043D\u043E \u044D\u0442\u043E \u0441\u043B\u044B\u0448\u0430\u043B\u043E"))}home(t){let e=this.G.world;Object.assign(t,{x:t.hx,y:t.hy,z:t.hz,path:null,fall:0,down:0}),t.m.position.set(t.x,t.y,t.z),t.m.rotation.set(0,t.a,0),e.light(t.m,0,1)}seen(t){let e=this.G,n=e.R.cam,i=0;for(let s of[.4,1.1,1.65])cl.set(t.x,t.y+s,t.z).project(n),Math.abs(cl.x)<1.12&&Math.abs(cl.y)<1.15&&cl.z<1&&e.world.los(e.eye,Mp.set(t.x,t.y+s,t.z),0)&&i++;return i>0}block(t,e){for(let n of this.man)if(!n.down&&Math.abs(n.y-t.y)<1.5){let i=t.x-n.x,s=t.z-n.z,o=Math.hypot(i,s),a=e+.24;o<a&&o>.01&&(t.x+=i/o*(a-o),t.z+=s/o*(a-o))}}};var Mu={nv:34205,nt:64826,bones:[["root",-1,[0,4.2,-0],[0,8.8,-0]],["n0",0,[0,7.75,.55],[0,7.75,.97]],["n1",1,[0,7.75,.97],[0,7.75,1.39]],["n2",2,[0,7.75,1.39],[0,7.75,1.81]],["n3",3,[0,7.75,1.81],[0,7.75,2.23]],["n4",4,[0,7.75,2.23],[0,7.75,2.65]],["n5",5,[0,7.75,2.65],[0,7.75,3.07]],["n6",6,[0,7.75,3.07],[0,7.75,3.49]],["n7",7,[0,7.75,3.49],[0,7.75,3.91]],["n8",8,[0,7.75,3.91],[0,7.75,4.33]],["n9",9,[0,7.75,4.33],[0,7.75,4.75]],["n10",10,[0,7.75,4.75],[0,7.75,5.17]],["n11",11,[0,7.75,5.17],[0,7.75,5.59]],["n12",12,[0,7.75,5.59],[0,7.75,6.01]],["n13",13,[0,7.75,6.01],[0,7.75,6.43]],["n14",14,[0,7.75,6.43],[0,7.75,6.85]],["n15",15,[0,7.75,6.85],[0,7.75,7.27]],["head",16,[0,7.75,7.27],[0,7.8,7.89]],["jaw",17,[0,7.51,7.43],[0,7.23,7.87]],["g0",18,[0,7.41,7.49],[0,7.41,7.66]],["g1",19,[0,7.41,7.66],[0,7.41,7.83]],["g2",20,[0,7.41,7.83],[0,7.41,8]],["g3",21,[0,7.41,8],[0,7.41,8.17]],["g4",22,[0,7.41,8.17],[0,7.41,8.34]],["p0a0",0,[-.36,4.2,.835],[-.36,5.78,.835]],["p0a1",24,[-.36,5.78,.835],[-.36,7.36,.835]],["p0a2",25,[-.36,7.36,.835],[-.36,8.94,.835]],["p0b0",0,[.36,4.2,.835],[.36,5.78,.835]],["p0b1",27,[.36,5.78,.835],[.36,7.36,.835]],["p0b2",28,[.36,7.36,.835],[.36,8.94,.835]],["p1a0",0,[.835,4.2,.36],[.835,5.78,.36]],["p1a1",30,[.835,5.78,.36],[.835,7.36,.36]],["p1a2",31,[.835,7.36,.36],[.835,8.94,.36]],["p1b0",0,[.835,4.2,-.36],[.835,5.78,-.36]],["p1b1",33,[.835,5.78,-.36],[.835,7.36,-.36]],["p1b2",34,[.835,7.36,-.36],[.835,8.94,-.36]],["p2a0",0,[.36,4.2,-.835],[.36,5.78,-.835]],["p2a1",36,[.36,5.78,-.835],[.36,7.36,-.835]],["p2a2",37,[.36,7.36,-.835],[.36,8.94,-.835]],["p2b0",0,[-.36,4.2,-.835],[-.36,5.78,-.835]],["p2b1",39,[-.36,5.78,-.835],[-.36,7.36,-.835]],["p2b2",40,[-.36,7.36,-.835],[-.36,8.94,-.835]],["p3a0",0,[-.835,4.2,-.36],[-.835,5.78,-.36]],["p3a1",42,[-.835,5.78,-.36],[-.835,7.36,-.36]],["p3a2",43,[-.835,7.36,-.36],[-.835,8.94,-.36]],["p3b0",0,[-.835,4.2,.36],[-.835,5.78,.36]],["p3b1",45,[-.835,5.78,.36],[-.835,7.36,.36]],["p3b2",46,[-.835,7.36,.36],[-.835,8.94,.36]],["h00",17,[.4133,7.9589,7.6134],[.4133,7.4389,7.6134]],["h01",48,[.4133,7.4389,7.6134],[.4133,6.9189,7.6134]],["h02",49,[.4133,6.9189,7.6134],[.4133,6.3989,7.6134]],["h03",50,[.4133,6.3989,7.6134],[.4133,5.8789,7.6134]],["h04",51,[.4133,5.8789,7.6134],[.4133,5.3589,7.6134]],["h05",52,[.4133,5.3589,7.6134],[.4133,4.8389,7.6134]],["h10",17,[.4387,8.0092,7.4624],[.4387,7.4892,7.4624]],["h11",54,[.4387,7.4892,7.4624],[.4387,6.9692,7.4624]],["h12",55,[.4387,6.9692,7.4624],[.4387,6.4492,7.4624]],["h13",56,[.4387,6.4492,7.4624],[.4387,5.9292,7.4624]],["h14",57,[.4387,5.9292,7.4624],[.4387,5.4092,7.4624]],["h15",58,[.4387,5.4092,7.4624],[.4387,4.8892,7.4624]],["h20",17,[.3854,8.0579,7.3162],[.3854,7.5379,7.3162]],["h21",60,[.3854,7.5379,7.3162],[.3854,7.0179,7.3162]],["h22",61,[.3854,7.0179,7.3162],[.3854,6.4979,7.3162]],["h23",62,[.3854,6.4979,7.3162],[.3854,5.9779,7.3162]],["h24",63,[.3854,5.9779,7.3162],[.3854,5.4579,7.3162]],["h25",64,[.3854,5.4579,7.3162],[.3854,4.9379,7.3162]],["h30",17,[.2629,8.0962,7.2013],[.2629,7.5762,7.2013]],["h31",66,[.2629,7.5762,7.2013],[.2629,7.0562,7.2013]],["h32",67,[.2629,7.0562,7.2013],[.2629,6.5362,7.2013]],["h33",68,[.2629,6.5362,7.2013],[.2629,6.0162,7.2013]],["h34",69,[.2629,6.0162,7.2013],[.2629,5.4962,7.2013]],["h35",70,[.2629,5.4962,7.2013],[.2629,4.9762,7.2013]],["h40",17,[.0932,8.1173,7.1382],[.0932,7.5973,7.1382]],["h41",72,[.0932,7.5973,7.1382],[.0932,7.0773,7.1382]],["h42",73,[.0932,7.0773,7.1382],[.0932,6.5573,7.1382]],["h43",74,[.0932,6.5573,7.1382],[.0932,6.0373,7.1382]],["h44",75,[.0932,6.0373,7.1382],[.0932,5.5173,7.1382]],["h45",76,[.0932,5.5173,7.1382],[.0932,4.9973,7.1382]],["h50",17,[-.0932,8.1173,7.1382],[-.0932,7.5973,7.1382]],["h51",78,[-.0932,7.5973,7.1382],[-.0932,7.0773,7.1382]],["h52",79,[-.0932,7.0773,7.1382],[-.0932,6.5573,7.1382]],["h53",80,[-.0932,6.5573,7.1382],[-.0932,6.0373,7.1382]],["h54",81,[-.0932,6.0373,7.1382],[-.0932,5.5173,7.1382]],["h55",82,[-.0932,5.5173,7.1382],[-.0932,4.9973,7.1382]],["h60",17,[-.2629,8.0962,7.2013],[-.2629,7.5762,7.2013]],["h61",84,[-.2629,7.5762,7.2013],[-.2629,7.0562,7.2013]],["h62",85,[-.2629,7.0562,7.2013],[-.2629,6.5362,7.2013]],["h63",86,[-.2629,6.5362,7.2013],[-.2629,6.0162,7.2013]],["h64",87,[-.2629,6.0162,7.2013],[-.2629,5.4962,7.2013]],["h65",88,[-.2629,5.4962,7.2013],[-.2629,4.9762,7.2013]],["h70",17,[-.3854,8.0579,7.3162],[-.3854,7.5379,7.3162]],["h71",90,[-.3854,7.5379,7.3162],[-.3854,7.0179,7.3162]],["h72",91,[-.3854,7.0179,7.3162],[-.3854,6.4979,7.3162]],["h73",92,[-.3854,6.4979,7.3162],[-.3854,5.9779,7.3162]],["h74",93,[-.3854,5.9779,7.3162],[-.3854,5.4579,7.3162]],["h75",94,[-.3854,5.4579,7.3162],[-.3854,4.9379,7.3162]],["h80",17,[-.4387,8.0092,7.4624],[-.4387,7.4892,7.4624]],["h81",96,[-.4387,7.4892,7.4624],[-.4387,6.9692,7.4624]],["h82",97,[-.4387,6.9692,7.4624],[-.4387,6.4492,7.4624]],["h83",98,[-.4387,6.4492,7.4624],[-.4387,5.9292,7.4624]],["h84",99,[-.4387,5.9292,7.4624],[-.4387,5.4092,7.4624]],["h85",100,[-.4387,5.4092,7.4624],[-.4387,4.8892,7.4624]],["h90",17,[-.4133,7.9589,7.6134],[-.4133,7.4389,7.6134]],["h91",102,[-.4133,7.4389,7.6134],[-.4133,6.9189,7.6134]],["h92",103,[-.4133,6.9189,7.6134],[-.4133,6.3989,7.6134]],["h93",104,[-.4133,6.3989,7.6134],[-.4133,5.8789,7.6134]],["h94",105,[-.4133,5.8789,7.6134],[-.4133,5.3589,7.6134]],["h95",106,[-.4133,5.3589,7.6134],[-.4133,4.8389,7.6134]]]};var qt=(r=0,t=0,e=0)=>new L(r,t,e),Qi=()=>new Nt,ml=(r,t,e)=>Math.max(t,Math.min(e,r)),gl=r=>(r=ml(r,0,1),r*r*(3-2*r));var Lr=qt(),bp=qt(),ul=qt(),qe=qt(),Sp=qt(),wp=qt(),o_=new cn,Ti=Qi(),fl=Qi(),a_=new Ve,Ei=(r,t,e,n)=>(ul.copy(r).normalize(),Lr.crossVectors(t,ul),Lr.lengthSq()<1e-6&&Lr.set(1,0,0),Lr.normalize(),bp.crossVectors(ul,Lr),n.makeBasis(Lr,bp,ul).setPosition(e)),Tp=async(r,t)=>{let e=await fetch(`img/${r}.bin${Rs}`);if(!e.ok)throw new Error(r);let n=await e.arrayBuffer(),i=t.nv,s=new Ie,o=(a,c,l,h,u)=>s.setAttribute(a,new Ot(new c(n,i*l,i*h),h,u));return s.setAttribute("position",new Ot(new Float32Array(n,0,i*3),3)),o("normal",Int8Array,12,4,!0),o("col",Uint8Array,16,4,!0),o("bi",Uint8Array,20,4,!1),o("bw",Uint8Array,24,4,!0),s.setIndex(new Ot(new Uint32Array(n,i*28,t.nt*3),1)),s},dl=class{constructor(t,e,n,i=0){let s=this.R=t.R,o=this.B=e.bones,a=this.n=o.length;this.G=t,this.ix=Object.fromEntries(o.map((c,l)=>[c[0],l])),this.A=o.map(c=>qt(...c[2])),this.E=o.map(c=>qt(...c[3])),this.W=o.map(()=>Qi()),this.u=new Float32Array(a*12),this.tex=new Oi(this.u,a*3,1,Ke,nn),this.mat=s.beastMat(this.tex,i),this.mesh=new fe(n,this.mat),this.sh=new fe(n,s.beastDepth(this.tex));for(let[c,l]of[[this.mesh,1],[this.sh,2]])c.frustumCulled=!1,c.matrixAutoUpdate=!1,c.layers.set(l),s.scene.add(c);this.head=qt(0,-50,0),this.show(0)}show(t){this.on=t,this.mesh.visible=this.sh.visible=!!t}set(t,e,n,i){let s=this.B[t][1],o=this.A[t];Ti.makeRotationFromQuaternion(a_.setFromEuler(o_.set(e,n,i,"YXZ"))),fl.makeTranslation(o.x,o.y,o.z).multiply(Ti).multiply(Ti.makeTranslation(-o.x,-o.y,-o.z)),this.W[t].multiplyMatrices(this.W[s],fl)}axis(t,e,n){let i=this.B[t][1],s=this.A[t];Ti.makeRotationAxis(e,n),fl.makeTranslation(s.x,s.y,s.z).multiply(Ti).multiply(Ti.makeTranslation(-s.x,-s.y,-s.z)),this.W[t].multiplyMatrices(this.W[i],fl)}push(){let t=this.u;for(let e=0;e<this.n;e++){let n=this.W[e].elements,i=e*12;for(let s=0;s<3;s++)for(let o=0;o<4;o++)t[i+s*4+o]=n[o*4+s]}this.tex.needsUpdate=!0}glow(t,e,n,i){let s=this.G.world,o=this.lt||={t:0,on:qt(),am:qt()},a=this.mat.uniforms;(o.t-=t)<=0&&(o.t=.15,s.sampleAt(e,n,i,o.on,o.am));let c=Math.min(1,t*5);a.uOn.value.lerp(o.on,c),a.uAmb.value.lerp(o.am,c),a.uZ.value=this.G.zoneOf(e,n,i)}},Fo=class{constructor(t,e,n,i={}){this.S=t,this.ids=e,this.par=n,this.g=i.g??9,this.drag=i.drag??.965,this.stiff=i.stiff??.1,this.rad=i.rad??.02,this.n=e.length+1,this.len=e.map(s=>t.A[s].distanceTo(t.E[s])),this.P=Array.from({length:this.n},()=>qt()),this.Q=Array.from({length:this.n},()=>qt()),this.inv=e.map(s=>Ei(qe.subVectors(t.E[s],t.A[s]),Math.abs(qe.x)>.8*qe.length()?qt(0,1,0):qt(1,0,0),t.A[s],Qi()).invert()),this.ref=Math.abs(t.E[e[0]].x-t.A[e[0]].x)>.8*this.len[0]?qt(0,1,0):qt(1,0,0),this.fresh=1}step(t,e){let{S:n,ids:i,P:s,Q:o,n:a}=this,c=n.W[this.par];qe.copy(n.A[i[0]]).applyMatrix4(c);let l=s[0].distanceToSquared(qe)>4;if(s[0].copy(qe),this.fresh||l){this.fresh=0;for(let f=1;f<a;f++)s[f].copy(n.E[i[f-1]]).applyMatrix4(c),o[f].copy(s[f])}let h=Math.min(t,1/30),u=this.drag**(h*60);for(let f=1;f<a;f++)qe.subVectors(s[f],o[f]).multiplyScalar(u),o[f].copy(s[f]),s[f].add(qe),s[f].y-=this.g*h*h,Sp.copy(n.E[i[f-1]]).applyMatrix4(c),s[f].lerp(Sp,this.stiff/(1+f*f*1.4));for(let f=0;f<4;f++)for(let d=1;d<a;d++){qe.subVectors(s[d],s[d-1]);let g=qe.length()||1e-4,y=(g-this.len[d-1])/g;if(d===1?s[d].addScaledVector(qe,-y):(s[d].addScaledVector(qe,-y*.6),s[d-1].addScaledVector(qe,y*.4)),e)for(let m of e){qe.subVectors(s[d],m.p);let p=qe.length();p<m.r+this.rad&&s[d].addScaledVector(qe,(m.r+this.rad-p)/(p||1))}}wp.copy(this.ref).transformDirection(c);for(let f=0;f<i.length;f++)n.W[i[f]].multiplyMatrices(Ei(qe.subVectors(s[f+1],s[f]),wp,s[f],Ti),this.inv[f])}},c_="out vec3 vP, vN; void main() { vec4 w = instanceMatrix * vec4(position, 1.); vP = w.xyz; mat3 m = mat3(instanceMatrix); vN = normalize(m * (normal / vec3(dot(m[0], m[0]), dot(m[1], m[1]), dot(m[2], m[2])))); gl_Position = projectionMatrix * viewMatrix * w; }",pl=class{constructor(t,e=28){this.G=t,this.n=e,this.l=[],this.t=0;let n=[];for(let i=0;i<=12;i++){let s=i/12;n.push(new At((.16+.84*gl((s-.72)/.2))*Math.sqrt(Math.max(0,1-Math.max(0,(s-.86)/.14)**2))+(i===0?.3:0),-s))}this.m=new to(new so(n.reverse(),7),t.R.dropMat(c_),e),this.m.frustumCulled=!1,this.m.layers.set(1),this.m.count=0,t.R.scene.add(this.m)}update(t,e,n){let i=this.G;if(this.t-=t*n,n>0&&this.t<=0&&this.l.length<this.n){this.t=.35+Math.random()*.8;let o=e[Math.floor(Math.random()*e.length)];this.l.push({s:o,o:qt((Math.random()-.5)*.16,0,(Math.random()-.5)*.06),p:qt().copy(o),h:.04,H:.25+Math.random()*.7,r:.008+Math.random()*.007,v:0,up:1})}let s=0;for(let o of this.l){if(o.up)o.p.copy(o.s).add(o.o),o.h+=t*(.12+o.h*1.1),(o.h>o.H||n<=0)&&(o.up=0);else{o.v+=t*9,o.p.y-=o.v*t,o.h+=(.07-o.h)*Math.min(1,t*5);let a=i.eye,c=o.p.x-a.x,l=o.p.z-a.z,h=o.p.y-o.h;c*c+l*l<.05&&h<a.y+.06&&h>a.y-.5?(o.dead=1,i.lens(),i.snd.play("drip",1.4)):h<i.p.y+.02&&(o.dead=1,i.world.ground(o.p.x,h+.6,o.p.z,.7)?i.snd.at("drip",o.p,.9):o.dead=h<i.p.y-8)}Ti.makeScale(o.r*2.3,o.h,o.r*2.3).setPosition(o.p),this.m.setMatrixAt(s++,Ti)}this.l=this.l.filter(o=>!o.dead),this.m.count=s,this.m.instanceMatrix.needsUpdate=!0}clear(){this.l.length=0,this.m.count=0}};var l_=[[-4,-16.5],[4,-16.5],[-10.8,-16.5],[10.8,-16.5],[-10.8,-25.5],[10.8,-25.5],[18,-16.5],[18,-25.5],[-18,-16.5]],Xe=16,Dr=.42,h_=Xe*Dr,xl=7.75,Dt=qt(),qn=qt(),yl=qt(),bu=qt(),hn=qt(),Ai=qt(0,1,0),Ri=Qi(),Ep=new Ve,hT=new Ve,Ap=()=>Tp("mimic",Mu),_l=class extends dl{constructor(t,e){super(t,Mu,e,1);let n=this.ix;this.nk=Array.from({length:Xe},(i,s)=>n["n"+s]),this.inv=this.nk.map(i=>Ei(Dt.subVectors(this.E[i],this.A[i]),Ai,this.A[i],Qi()).invert()),this.hinv=Ei(qt(0,0,1),Ai,this.A[n.head],Qi()).invert(),this.P=Array.from({length:Xe+1},()=>qt()),this.pet=[0,1,2,3].flatMap(i=>["a","b"].map((s,o)=>{let a=i*Math.PI/2,c=qt(Math.sin(a),0,Math.cos(a));return{k:i,j:o,i:[0,1,2].map(l=>n[`p${i}${s}${l}`]),ax:qt().crossVectors(Ai,c),a0:qt().crossVectors(Ai,c).addScaledVector(c,(o?-1:1)*(i?.12:1.05)).normalize(),n:c,v:0,x:0,d:Math.random()*.3}})),this.hair=Array.from({length:10},(i,s)=>new Fo(this,[0,1,2,3,4,5].map(o=>n[`h${s}${o}`]),n.head,{stiff:.02,drag:.972})),this.tong=new Fo(this,[0,1,2,3,4].map(i=>n["g"+i]),n.jaw,{stiff:.06,g:6,drag:.95}),this.dr=new pl(t),this.src=[qt(),qt(),qt()],this.ball=[{p:qt(),r:.36},{p:qt(),r:.2}],this.hp=qt(),this.hv=qt(),this.hq=new Ve,this.jaw=0,this.say=["\u041A\u043E\u043B\u043E\u043D\u043D\u0430 \u0442\u0435\u0431\u044F \u0441\u044A\u0435\u043B\u0430","\u041E\u0434\u043D\u0430 \u043A\u043E\u043B\u043E\u043D\u043D\u0430 \u0432 \u0437\u0430\u043B\u0435 \u0436\u0438\u0432\u0430\u044F. \u0415\u0441\u043B\u0438 \u0440\u044F\u0434\u043E\u043C \u043A\u0430\u043F\u0430\u0435\u0442 \u0438 \u0442\u0440\u0435\u0449\u0438\u0442, \u043E\u0442\u043E\u0439\u0434\u0438: \u0434\u0430\u043B\u044C\u0448\u0435 \u0441\u0435\u043C\u0438 \u0448\u0430\u0433\u043E\u0432 \u0448\u0435\u044F \u043D\u0435 \u0434\u043E\u0441\u0442\u0430\u0451\u0442, \u0430 \u0432\u0441\u043F\u044B\u0448\u043A\u0430 \u0437\u0430\u0433\u043E\u043D\u044F\u0435\u0442 \u0435\u0451 \u043E\u0431\u0440\u0430\u0442\u043D\u043E."],this.reset()}reset(){this.act="none",this.cool=9,this.at=0,this.out=0,this.op=0,this.menace=0,this.gaze=0,this.c=null,this.last=null,this.dr.clear(),this.show(0)}go(t){this.act=t,this.at=0,this.k=0}settle(t){this.c=t,this.x=t[0],this.z=t[1];let e=this.G;this.q=Math.round(Math.atan2(e.p.x-this.x,e.p.z-this.z)/(Math.PI/2)),this.yaw=this.q*Math.PI/2;let n=e.world,i=this.mat.uniforms;i.uPO.value.set(this.x,0,this.z),i.uPR.value.setFromMatrix4(Ri.makeRotationY(this.yaw)),[[1,0],[-1,0],[0,1],[0,-1]].forEach(([s,o],a)=>[5,8.2].forEach((c,l)=>n.lmAt(Dt.set(this.x+s*1.4,c,this.z+o*1.4),qn.set(-s,0,-o),i.uPOn.value[a*2+l],i.uPAm.value[a*2+l]))),this.out=0,this.op=0,this.jaw=0,this.pet.forEach(s=>{s.x=s.v=0});for(let s of[...this.hair,this.tong])s.fresh=1;this.bs=qt(this.x+Math.sin(this.yaw)*.5,xl,this.z+Math.cos(this.yaw)*.5),this.F=qt(Math.sin(this.yaw),0,Math.cos(this.yaw)),this.hp.copy(this.bs),this.hv.set(0,0,0),this.P.forEach((s,o)=>s.set(this.x,xl-(Xe-o)*Dr,this.z)),this.hq.setFromRotationMatrix(Ei(this.F,Ai,Dt.set(0,0,0),Ri)),this.dr.clear(),this.show(1),this.go("sleep")}dist(){let t=this.G.p;return Math.hypot(t.x-this.x,t.z-this.z)}blind(){if(!this.on||this.out<.15)return!1;let t=this.G;return t.snd.clip("shriek",this.head,1.5,.85),t.snd.clip("crack",this.head,1,.6),this.hv.addScaledVector(Dt.subVectors(this.hp,t.eye).normalize(),9),this.go("back"),this.hurt=1,this.cool=70,!0}update(t){let e=this.G,n=e.p,i=e.g,s=e.mode==="play",o=e.snd;this.at+=t,this.hurt=Math.max(0,(this.hurt||0)-t*.8),this.mat.uniforms.uHurt.value=this.hurt*.35;let a=n.x>-23.5&&n.x<23.2&&n.z>-36&&n.z<-9.8&&n.y<3.5,c=i.on&&["hunt","reach","grab","corner"].includes(i.act);if(this.act==="none"){if(this.menace=this.gaze=0,!s)return;if(this.cool-=t*(a?1:.4),this.cool<=0&&a&&!c){let y=l_.filter(m=>{let p=Math.hypot(m[0]-n.x,m[1]-n.z);return p<5.6||p>17||m===this.last?!1:!e.lookAt(Dt.set(m[0],4,m[1]))||p>11});y.length?this.settle(y[Math.floor(Math.random()*y.length)]):this.cool=1}return}let l=this.dist(),h=0,u=0,f=.06,d=0,g=3;if(this.act==="sleep"){if(this.menace=0,l<10&&s&&Math.random()<t*.35&&o.clip("creak",Dt.set(this.x,6,this.z),.5,.5+Math.random()*.2),l<11&&s&&Math.random()<t*.5&&o.at("drip",Dt.set(this.x,1.5,this.z),1.1),this.k=s&&l<4.7&&n.y<2.5&&!c&&!n.hide&&!e.killer?this.k+t:Math.max(0,this.k-t*.5),this.k>.9&&(this.go("wake"),this.last=this.c,o.clip("crack",Dt.set(this.x,6,this.z),1.3,.6),o.play("sub",.8),i.act==="away"&&(i.cool=Math.max(i.cool,22))),l>24&&this.at>6){this.show(0),this.cool=2,this.go("none");return}}else if(this.act==="wake")u=.12,this.menace=.4,Math.random()<t*5&&(o.clip("crack",Dt.set(this.x,5+Math.random()*3,this.z),.9,.6+Math.random()*.5),e.flick=Math.max(e.flick,.12)),this.at>1.3&&(this.go("grow"),o.at("peel",Dt.set(this.x,6,this.z),2.2),o.clip("creak",Dt.set(this.x,6,this.z),1.6,.55),o.clip("gurgle",Dt.set(this.x,7,this.z),1.4,.7),e.pulse("hit",.35));else if(this.act==="grow")u=1,h=this.at>.5?1:0,g=.42,d=this.out>.3?1:0,f=.25,this.menace=.5+this.out*.3,Math.random()<t*4&&o.clip("crack",this.head,.7,.7+Math.random()*.4),(this.out>.97||this.at>4)&&(this.go("watch"),o.clip("mutter",this.head,1.3,.7),o.clip("breath",this.head,1.3,.7),e.seen());else if(this.act==="watch"){u=1,h=1,d=2.4,f=.32+.14*Math.sin(this.at*3.1),this.menace=1;let y=Math.hypot(this.face.x-n.x,this.face.z-n.z)<1.9;this.k=ml(this.k+t*(y?n.sp>3.6?1.5:.85:-.55),0,9),s&&(this.bt=(this.bt||0)-t)<=0&&(this.bt=1.9,o.clip(Math.random()<.5?"gurgle":"breath",this.head,1.2,.6+Math.random()*.25),Math.random()<.4&&o.play("hush1",1.1)),this.k>3.6&&y&&s&&(this.go("strike"),o.clip("growl",this.head,1.5,1.2)),(l>7.2||n.y>3.2||n.hide)&&this.at>.8&&(this.lo=(this.lo||0)+t)>1.4?(this.go("back"),this.cool=26+Math.random()*20,o.clip("mutter",this.head,.9,.8)):l<7&&(this.lo=0),this.at>22&&(this.go("back"),this.cool=30)}else this.act==="strike"?(u=1,h=1,f=this.at<.38?.5:1.15,d=3,this.menace=1,this.at>.38&&!this.k&&(this.k=1,o.clip("shriek",this.head,1.2,.8)),this.at>.42&&this.face.distanceTo(e.eye)<.75&&s&&(this.go("eat"),e.mode="dying",e.killer=this,n.hide=null,e.hold=null,o.play("scream",1),o.clip("crack",null,1,.8),e.pulse("scare",1.6),this.y0=n.y),this.at>1&&(this.go("watch"),this.k=1.6)):this.act==="eat"?(u=1,h=this.at>.5?.55:1,g=.5,f=.75+.4*Math.sin(this.at*21),d=3,this.menace=1,e.mode==="dying"?(n.y=Math.min(5.2,this.y0+Math.max(0,this.at-.35)**2*2.4),Math.random()<t*9&&(o.clip("crack",null,.9,.6+Math.random()*.4),e.pulse("hit",.8)),this.at>2.3&&e.dead()):this.at>3&&this.go("back")):this.act==="back"&&(h=0,g=.8,u=this.out>.1?1:0,this.menace=this.out*.5,this.at>2.2&&this.out<.01&&this.pet.every(y=>Math.abs(y.x)<.03)&&(this.lo=0,(l>9||!e.lookAt(Dt.set(this.x,5,this.z)))&&(this.show(0),this.go("none"))));if(this.gaze=this.on&&this.out>.5&&e.mode==="play"?1:0,this.out+=ml(h-this.out,-t*g,t*g),this.jaw+=(f-this.jaw)*Math.min(1,t*(this.act==="strike"?16:6)),e.world.R.cam.position.distanceToSquared(Dt.set(this.x,5,this.z))>2500){this.mesh.visible=this.sh.visible=!1;return}this.mesh.visible=this.sh.visible=!0,this.pose(t,u),this.dr.update(t,this.src,d)}pose(t,e){let n=this.G,i=this.W,s=this.ix,o=n.t,a=this.bs,c=this.P,l=n.eye;i[0].makeRotationY(this.yaw).setPosition(this.x,0,this.z);for(let x of this.pet){let M=e*[2.5,1.75,.8,1.75][x.k],w=Math.max(0,this.at-x.d)>0||e<.5?1:0;x.v+=((M-x.x)*26-x.v*5.5)*t*w,x.x+=x.v*t,x.x<0&&(x.x=0,x.v*=-.2);let T=(1+Math.sin(o*1.9+x.k))*.0022,R=x.x+T,S=Math.sin(o*2.3+x.k*2+x.j)*.05*Math.min(1,x.x);this.axis(x.i[0],x.a0,R*(x.k?.3:.46)),this.axis(x.i[1],x.a0,R*.36+S),this.axis(x.i[2],x.ax,R*.34+S*1.8)}let h=this.out*(h_+1.25)-1.25;if(hn.copy(l),this.act==="strike"&&this.at>.38)hn.lerp(this.hp,0);else if(this.act==="eat")hn.copy(n.dir).multiplyScalar(.52).add(l),hn.y+=.02;else{Dt.set(this.x-l.x,0,this.z-l.z);let x=Dt.length()||1;Dt.divideScalar(x);let M=this.act==="strike"?1.5:.62;hn.addScaledVector(Dt,Math.min(M,x-1.2)),hn.y+=this.act==="strike"?1.7:1.02+Math.sin(o*.7)*.1,hn.x+=Math.sin(o*.9)*.16,hn.z+=Math.cos(o*.73)*.16}if(this.out<.97&&this.act!=="eat"){let x=gl((this.out-.35)/.6);hn.lerp(Dt.copy(a).addScaledVector(this.F,.9+this.out*1.6).setY(xl-.1+this.out*.3),1-x)}Dt.set(hn.x-this.x,0,hn.z-this.z);let u=Dt.length(),f=4.75;u>f&&(hn.x=this.x+Dt.x/u*f,hn.z=this.z+Dt.z/u*f);let d=this.act==="strike"&&this.at>.38?160:this.act==="eat"?260:11,g=2*Math.sqrt(d)*.8,y=Math.min(t,.02);for(let x=t;x>1e-5;x-=y){let M=Math.min(x,y);this.hv.addScaledVector(Dt.subVectors(hn,this.hp),d*M).multiplyScalar(Math.exp(-g*M)),this.hp.addScaledVector(this.hv,M)}Dt.subVectors(l,this.hp),this.out<.5&&Dt.lerp(this.F,1-this.out*2);let m=Math.sin(o*.37)*.7+(this.act==="watch"?gl((this.at-1.2)/1.6)*1.5*Math.sin(this.at*.45):0);qn.copy(this.F).multiplyScalar(.9).add(Ai).applyAxisAngle(yl.copy(Dt).normalize(),m),Ei(Dt,qn,yl.set(0,0,0),Ri),Ep.setFromRotationMatrix(Ri),this.out<.17?this.hq.setFromRotationMatrix(Ei(this.F,Ai,yl.set(0,0,0),Ri)):this.hq.slerp(Ep,Math.min(1,t*(this.act==="watch"?4:7))),bu.set(0,0,1).applyQuaternion(this.hq);let p=0,_=[];for(let x=0;x<=Xe;x++){let M=h-(Xe-x)*Dr;M<0&&(c[x].set(this.x,xl+M,this.z).addScaledVector(this.F,.5*Math.max(0,1+M/.5)),p=x+1),_[x]=M}if(p<=Xe){let x=yl.copy(this.hp).addScaledVector(bu,-.62);_[p]<.5&&c[p].copy(a).addScaledVector(this.F,_[p]);for(let M=p;M<Xe;M++){let w=_[M];w<2.6&&(Dt.copy(a).addScaledVector(this.F,w*.8),Dt.y+=Math.min(1.35,w*.62),c[M].lerp(Dt,Math.min(1,t*5)*(1-w/2.6)));let T=M*.8+o*1.6;c[M].x+=Math.sin(T)*t*.22,c[M].z+=Math.cos(T*1.13)*t*.22,M>Xe-4&&c[M].lerp(Dt.copy(x).addScaledVector(bu,-(Xe-M)*Dr*.7).addScaledVector(Ai,(Xe-M)*.12),Math.min(1,t*9)*(.8-(Xe-M)*.2))}for(let M=0;M<14;M++){c[Xe].copy(x);for(let w=Xe-1;w>=p;w--)Dt.subVectors(c[w],c[w+1]).setLength(Dr),c[w].copy(c[w+1]).add(Dt);for(let w=p;w<=Xe;w++){let T=w===p?_[p]:Dr,R=w===p?a:c[w-1];Dt.subVectors(c[w],R),Dt.lengthSq()<1e-8&&Dt.copy(this.F),c[w].copy(R).addScaledVector(Dt.normalize(),T)}}}qn.copy(Ai);for(let x=0;x<Xe;x++)Dt.subVectors(c[x+1],c[x]),Dt.lengthSq()<1e-8&&Dt.copy(this.F),Dt.normalize(),qn.addScaledVector(Dt,-qn.dot(Dt)),qn.lengthSq()<1e-4&&qn.copy(this.F).negate().addScaledVector(Dt,this.F.dot(Dt)),qn.normalize(),i[this.nk[x]].multiplyMatrices(Ei(Dt,qn,c[x],Ri),this.inv[x]),qn.set(Ri.elements[4],Ri.elements[5],Ri.elements[6]);i[s.head].makeRotationFromQuaternion(this.hq).setPosition(c[Xe]).multiply(this.hinv),this.set(s.jaw,this.jaw,Math.sin(o*5)*.05,Math.sin(o*3.3)*.06);let v=i[s.head];if(this.ball[0].p.set(0,7.98,7.62).applyMatrix4(v),this.ball[1].p.set(0,7.72,7.2).applyMatrix4(v),this.head.set(0,7.85,7.85).applyMatrix4(v),this.face=this.head,this.out>.05){for(let x of this.hair)x.step(t,this.ball);this.tong.step(t)}else for(let x of[...this.hair,this.tong])x.fresh=1,x.step(t);this.src[0].copy(this.tong.P[5]),this.src[1].set(.1,7.26,7.88).applyMatrix4(i[s.jaw]),this.src[2].set(-.1,7.26,7.88).applyMatrix4(i[s.jaw]),this.glow(t,this.head.x,Math.min(this.head.y,2),this.head.z),this.push()}};var Ci=(r=0,t=0,e=0)=>new L(r,t,e),wn=(r,t,e)=>Math.max(t,Math.min(e,r)),Nn=Ci(),gT=Ci(),vl=Ci(),u_=Ci(),xT=new Jt,Su="corner-save",f_=[[1,0],[1,0],[2,0],[0,1],[0,1],[1,0],[0,2],[1,0],[0,2],[2,3],[0,3],[2,0]],Ml=class{constructor(t,e){this.R=t,this.snd=e,this.world=new tl,this.eye=Ci(),this.fwd=Ci(0,0,-1),this.dir=Ci(0,0,-1),this.td=Ci(0,0,-1),this.keys={},this.mode="cover",this.opts={sens:1,gain:1.25,lines:720},this.done=0,this.lit=0,this.time=0,this.sh=0,this.trip=0,this.fear=0,this.pow=1,this.flick=0,this.p=this.fresh(),this.zs=new Float32Array(12).fill(1),this.zt=Array.from({length:12},()=>({t:0,on:1})),this.bat=1,this.spare=0,this.box={on:null,push:(n,i,s)=>{this.hold!==n&&(n.vx+=wn(i*9,-1,1),n.vz+=wn(s*9,-1,1))}}}fresh(){return{x:0,y:0,z:6.4,vx:0,vz:0,vy:0,yaw:Math.PI*0,pitch:0,duck:0,stam:1,sp:0,hide:null,under:0,swim:0,step:0,land:0,gnd:1}}async load(t){let e=Ap();await this.world.load(this.R),this.g=new al(this,await t),this.mon=[new _l(this,await e)],this.x=new ll(this),this.x.reset(null),this.R.dust()}saved(){try{let t=JSON.parse(localStorage.getItem(Su));return t&&t.v===2?t:null}catch{return null}}save(){try{localStorage.setItem(Su,JSON.stringify({v:2,done:this.world.pan.map(t=>t.done),at:this.at,time:this.time,deaths:this.deaths,met:this.g.met,bat:this.bat,spare:this.spare,x:this.x.save()}))}catch{}}wipe(){try{localStorage.removeItem(Su)}catch{}}start(t){let e=this.world;if(e.reset(),e.dirty=1,e.lights=[],this.p=this.fresh(),this.time=t?.time||0,this.deaths=t?.deaths||0,this.bat=Math.max(.35,t?.bat??1),this.spare=t?.spare||0,this.at=t?.at??-1,this.done=0,e.pan.forEach((n,i)=>{n.done=t?.done?.[i]||0,n.n=0,this.done+=n.done}),this.x.reset(t?.x),this.at>=0){let n=e.pan[this.at];Object.assign(this.p,{x:n.x+Math.sin(n.a)*1.3,y:n.y,z:n.z+Math.cos(n.a)*1.3,yaw:n.a+Math.PI})}this.power=0,this.pow=1,this.cut=0,this.leave=0,this.fix=null,this.rum=null,this.hold=null,this.torch=1,this.trip=0,this.fear=0,this.sh=0,this.black=1,this.g.met=t?.met||0,this.g.dark=[],this.g.away(this.at<0&&!this.g.met?14:18),this.killer=null;for(let n of this.mon)n.reset();this.R.fx.uLens.value.forEach(n=>n.set(0,0,0,0)),this.first=this.at<0&&!t,this.mode="play",this.done===3&&this.final(1),this.hint=this.first?0:9,this.ht=1.2}zoneOf(t,e,n){return $i(this.R.g.uZP.value,t,e+.5,n)}lens(){this.R.fx.uLens.value[this.li=((this.li||0)+1)%5].set(.2+Math.random()*.6,.55+Math.random()*.4,.035+Math.random()*.05,1)}tip(t){this.ui?.tip(t)}seen(){this.trip=Math.max(this.trip,.75),this.fear=1,this.shake(.7),this.snd.play("sub",1)}pulse(t,e){let n={step:[.05,0],run:[.16,0],stomp:[1,1],hit:[.8,.6],scare:[.9,.4],pant:[.1,0]}[t]||[.4,0];n[0]*e>.015&&this.shake(Math.min(1.5,n[0]*e)),n[1]&&(this.kick=Math.min(1,(this.kick||0)+n[1]*e*.6)),this.onpulse?.(t,e)}zones(t){let e=this.R.g.uZP.value;for(let n=0;n<12;n++){let[i,s]=f_[n],o=this.zt[n],a=s&&this.world.pan[s-1]?.done,c=1;i===0&&(c=a?1:0),i===2&&!a&&(o.t-=t,o.t<=0&&(o.on=o.on?0:1,o.t=o.on?Math.random()<.3?2+Math.random()*7:.05+Math.random()*.3:Math.random()<.25?.8+Math.random()*2.6:.04+Math.random()*.16),c=o.on?.85:.04),a&&o.k!==s&&(o.k=s,o.b=1.4),o.b>0&&(o.b-=t,c=Math.random()<.5?1:.1),this.zs[n]=c,e[n]+=(c-e[n])*Math.min(1,t*26)}}shake(t){this.sh=Math.min(1.6,Math.max(this.sh,t))}stomp(t,e,n){let i=Math.hypot(t.x-this.eye.x,t.y-this.eye.y,t.z-this.eye.z),s=e*(n.act==="hunt"?1.25:.8);this.snd.clip("stomp",t,1.25*s,.72+Math.random()*.12),Math.random()<.5&&this.snd.clip("creak",t,.32*s,.8+Math.random()*.5),this.snd.at("rumble",t,1.5*s),this.pulse("stomp",s*.72/(1+i*i*.014)),i<9&&(this.flick=Math.max(this.flick,.12*s))}lookAt(t){Nn.subVectors(t,this.eye);let e=Nn.length();return Nn.divideScalar(e).dot(this.dir)>.6}noise(t,e=this.p){this.g.hear(e.x,e.y,e.z,t)}target(){if(this.p.hide||this.fix||this.hold||this.x.hug)return null;let t=this.x.target(this.eye,this.dir,2.5);if(t)return t;let e=this.world.pick(this.eye,this.dir,2.5);if(e&&e.kind==="move"&&e.q.loot!==void 0&&!e.q.done&&(e.kind="search"),!e||e.d>1.2)for(let n of this.world.doors){if(n.hp<=0||n.t<.5)continue;let i=n.x-this.p.x,s=n.z-.52-this.p.z,o=Math.hypot(i,s);if(this.p.y<1&&o<1.7&&o>.55&&(i*this.fwd.x+s*this.fwd.z)/o>.86)return{kind:"door",q:n,d:o}}return!e||e.kind==="panel"&&e.q.done?null:e}use(){let t=this.p,e=this.world,n=this.snd;if(this.fix)return this.hit();if(t.hide){let o=t.hide;t.hide=null,Object.assign(t,{x:o.x+Math.sin(o.a)*.85,z:o.z+Math.cos(o.a)*.85,y:o.y}),n.play("latch",.7),this.noise(4);return}if(this.hold){this.hold=null,n.play("thud",.3);return}let i=this.target();if(!i)return;let s=i.q;if(i.kind==="note"){let o=s.m;return this.R.scene.remove(o),this.x.paper=this.x.paper.filter(a=>a!==s),this.x.read(s.i)}if(i.kind==="batt")return this.x.grabFree(s);if(i.kind==="phone")return this.x.answer(s);if(i.kind==="search"){this.rum={q:s,t:0},t.vx=t.vz=0,n.play("drag",.5);return}if(i.kind==="panel"&&!s.fused)if(this.x.fuse>0)this.x.fuse--,s.fused=1,n.play("latch",1.2),this.save();else return n.play("no"),this.tip("\u0413\u043D\u0435\u0437\u0434\u043E \u043F\u0443\u0441\u0442\u043E\u0435. \u041F\u0440\u0435\u0434\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u0435\u043B\u0438 \u043B\u0435\u0436\u0430\u0442 \u0432 \u0441\u0442\u043E\u043B\u0430\u0445 \u0438 \u0448\u043A\u0430\u0444\u0430\u0445");i.kind==="door"?(s.stuck=0,s.open=s.t>.5?0:1,n.at("door",{x:s.x,y:1,z:s.z},1),s.open||setTimeout(()=>n.at("latch",{x:s.x,y:1,z:s.z},.8),480),this.noise(6),setTimeout(()=>{s.stuck&&this.mode==="play"&&this.tip("\u0414\u0432\u0435\u0440\u044C \u0443\u043F\u0438\u0440\u0430\u0435\u0442\u0441\u044F \u0432 \u043C\u0435\u0431\u0435\u043B\u044C")},700)):i.kind==="move"?(this.hold=s,this.hd=wn(Math.hypot(s.x-t.x,s.z-t.z),.8,1.7),n.play("drag",.6)):i.kind==="locker"?(t.hide=s,t.yaw=s.a+Math.PI,t.pitch=0,t.vx=t.vz=0,this.torch0=this.torch,this.torch=0,n.play("latch",.8),this.noise(3)):i.kind==="panel"&&(this.fix={q:s,x:0,s:1,z:.3+Math.random()*.4,w:.17,n:s.n||0},t.vx=t.vz=0,n.play("click",.6))}hit(){let t=this.fix,e=t.q;if(Math.abs(t.x-t.z)<t.w/2+.012){if(t.n++,e.n=t.n,this.snd.play("latch",1),this.snd.play("beep",.8),this.flick=.25,t.n>=4){this.fix=null,e.done=1,this.done++,this.at=this.world.pan.indexOf(e),this.snd.play("lamps"),this.snd.play("gong",.6),setTimeout(()=>this.snd.play("lamps",.8),700),this.shake(.25),this.noise(16),this.save(),this.g.cool=Math.min(this.g.cool,13),this.done===3?this.final():this.tip(["\u0414\u0430\u043B\u044C\u043D\u044F\u044F \u043F\u043E\u043B\u043E\u0432\u0438\u043D\u0430 \u0437\u0430\u043B\u0430 \u0441\u043D\u043E\u0432\u0430 \u0441\u0432\u0435\u0442\u0438\u0442\u0441\u044F","\u0421\u0432\u0435\u0442 \u0432 \u0441\u0432\u043E\u0434\u0447\u0430\u0442\u043E\u043C \u043A\u043E\u0440\u0438\u0434\u043E\u0440\u0435 \u0438 \u043D\u0430 \u0434\u043D\u0435 \u043A\u043E\u043B\u043E\u0434\u0446\u0430","\u0421\u0432\u0435\u0442 \u0443 \u0431\u0430\u0441\u0441\u0435\u0439\u043D\u043E\u0432"][this.at]);return}t.z=.15+Math.random()*.7,t.w=[.17,.15,.13,.11][t.n]}else this.snd.play("zap",1),this.shake(.35),this.flick=.6,this.noise(24),t.n=Math.max(0,t.n-1),e.n=t.n,this.tip("\u0418\u0441\u043A\u0440\u0430. \u042D\u0442\u043E \u0431\u044B\u043B\u043E \u0441\u043B\u044B\u0448\u043D\u043E \u0434\u0430\u043B\u0435\u043A\u043E")}final(t){this.power=1,this.cut=.01,t||(this.snd.play("off",1.3),this.tip("\u041B\u0438\u0444\u0442 \u043F\u043E\u0434 \u0442\u043E\u043A\u043E\u043C. \u0411\u0435\u0433\u0438 \u043A \u043D\u0435\u043C\u0443")),this.g.cool=Math.min(this.g.cool,7)}dead(){this.mode==="dying"&&(this.mode="dead",this.deaths++,this.save(),this.black=1,this.ui?.dead())}move(t){let e=this.p,n=this.world,i=this.keys,s=this.snd,o=Math.sin(e.yaw),a=Math.cos(e.yaw),c=(i.fwd?1:0)-(i.back?1:0),l=(i.right?1:0)-(i.left?1:0),h=Math.hypot(c,l)||1;c/=h,l/=h,this.fix&&((c||l)&&(this.fix=null),c=l=0),this.rum&&((c||l)&&(this.rum=null),c=l=0);let u=e.x>Oe.x0&&e.x<Oe.x1&&e.z>Oe.z0&&e.z<Oe.z1,f=u?Cs-e.y:0;e.swim=u&&f>1.15?1:0;let d=e.duck>.3?n.roof(e.x,e.y+.5,e.z,1.5)+.5:9,g=i.crouch&&!e.swim||d<1.72?1:0;e.duck+=(g-e.duck)*Math.min(1,t*9);let y=i.run&&c>0&&e.duck<.4&&e.stam>0&&!this.hold&&!e.tired;e.stam=wn(e.stam+(y&&(c||l)?-t/7.5:t/(e.sp>.5?12:8)),0,1),e.stam<=0&&(e.tired||s.play("gasp",1.3),e.tired=1),e.stam>.35&&(e.tired=0),e.run=y&&(c||l)?1:0;let m=y?5:e.tired?2.2:2.85;m*=1-e.duck*.52,this.hold&&(m*=this.hold.kd==="cabinet"?.38:.62),e.swim?m=2.1:f>.3&&(m*=.65);let p=(-o*c+a*l)*m,_=(-a*c-o*l)*m,v=Math.min(1,t*(e.gnd?11:e.swim?4:2));if(e.vx+=(p-e.vx)*v,e.vz+=(_-e.vz)*v,e.x+=e.vx*t,e.z+=e.vz*t,e.swim){let T=(i.jump?1:0)-(i.crouch?1:0),R=T>0?1.7:T<0?-1.7:e.y+1.62<Cs-.25?.7:0;e.vy+=(R-e.vy)*Math.min(1,t*3),e.y+=e.vy*t;let S=Cs+.16-1.62;if(e.y>S&&(e.y=S,e.vy=Math.min(0,e.vy)),(c||l)&&Math.random()<t*1.6&&s.play("swim",1),c>0||i.jump){let b=n.ground(e.x-o*.62,1.2,e.z-a*.62,1.6);b&&Math.abs(b.y)<.15&&e.y>Cs-2.1&&(e.up={t:0,x0:e.x,y0:e.y,z0:e.z,x:e.x-o*.75,y:b.y,z:e.z-a*.75})}}if(e.up){let T=e.up;T.t+=t/.62;let R=Math.min(1,T.t);e.x=T.x0+(T.x-T.x0)*R*R,e.z=T.z0+(T.z-T.z0)*R*R,e.y=T.y0+(T.y-T.y0)*Math.min(1,R*1.5),e.vx=e.vz=e.vy=0,R>=1&&(e.up=null,s.play("splash",.4));return}let x=1.74-e.duck*.82,M=.27,w=e.duck>.5?.34:.42;if(e.swim||(i.jump&&e.gnd&&e.duck<.3&&!this.hold&&(e.vy=3.5,e.gnd=0,i.jump=!1,this.noise(4)),e.vy-=t*11.5,e.y+=e.vy*t),n.solid(e,M+.04,x,this.box),this.x.block(e,M),n.capsule(e,M,w+M,x-M),e.swim)e.wet||(s.play("splash",1.2),this.noise(12));else{let T=e.y,R=n.ground(e.x,e.y+Math.min(1,x*.7),e.z,3),S=R?R.y:-99,b=R?.m||"hard";this.box.on&&this.box.on.y+this.box.on.h>S&&e.y>this.box.on.y+this.box.on.h-.32&&(S=this.box.on.y+this.box.on.h,b="wood"),S>-90&&e.y<=S+(e.gnd&&e.vy<=0?.3:.001)?(!e.gnd&&e.vy<-4&&(s.play("step",1.6,0,b),e.land=Math.min(.3,-e.vy*.03),this.noise(9),e.vy<-10&&(this.sh=1)),e.y=S>T+.02?Math.min(S,T+t*5.5):S,e.vy=0,e.gnd=1):e.gnd=0,f>.1&&e.vy<-1&&!e.wet&&(s.play("splash",1),this.noise(10)),e.mat=b,e.y<-14&&Object.assign(e,{x:0,y:0,z:5})}if(e.wet=f>.1?1:0,e.sp=Math.hypot(e.vx,e.vz),e.gnd&&e.sp>.4){e.step+=e.sp*t;let T=y?1.3:e.duck>.5?.8:.82;e.L=T,e.step>T&&(e.step-=T,e.foot=-(e.foot||1),this.pulse(y?"run":"step",1),y&&s.play("rumble",.055),s.play("step",(y?2:e.duck>.5?.35:1)*1.1,e.foot*.12,f>.1?"hard":e.mat),f>.1&&s.play("swim",.8),this.noise(y?15:e.duck>.5?1.5:6))}if(this.hold){let T=this.hold,R=e.x-o*this.hd,S=e.z-a*this.hd,b=R-T.x,C=S-T.z,P=Math.hypot(b,C),N=Math.min(P,t*(T.kd==="cabinet"?1.5:2.6));P>.01&&n.shove(T,b/P*N,C/P*N,0)&&N>t*.3&&(this.dg=(this.dg||0)-t,this.dg<=0&&(this.dg=.16,s.at("drag",T,T.kd==="chair"?.5:1),this.noise(T.kd==="chair"?5:9))),(P>1.5||Math.abs(T.y-e.y)>.8)&&(this.hold=null)}}spin(t){let e=this.hold;e&&(this.world.shove(e,0,0,t),this.snd.play("drag",.5))}update(t){let e=this.p,n=this.world,i=this.R.g,s=this.R.fx,o=this.g,a=this.snd,c=this.mode==="play";if(this.t=(this.t||0)+t,i.uTime.value=this.t%1e3,c){if(this.time+=t,!e.hide)for(let v=t;v>0;v-=1/60)this.move(Math.min(v,1/60));if(this.fix){let v=this.fix,x=(.62+v.n*.13)*v.s;v.x+=x*t,v.x>1&&(v.x=2-v.x,v.s=-1),v.x<0&&(v.x=-v.x,v.s=1)}this.power&&n.lift<1&&!this.leave&&Math.hypot(e.x,e.z+44)<12&&e.y<1&&(n.lift||(a.at("ding",{x:0,y:1.5,z:-44},2.4),a.at("lift",{x:0,y:1.5,z:-44},2)),n.lift=Math.min(1,n.lift+t*.55)),this.power&&e.z<-44.55&&Math.abs(e.x)<1.7&&(this.leave+=t,this.leave>.5&&(n.lift=Math.max(.001,n.lift-t*.8)),this.leave>2.6&&(this.mode="won",this.wipe(),a.play("win",.8),this.ui?.won()))}if(c&&this.rum){let v=this.rum;v.t+=t,Math.random()<t*9&&a.play("drag",.35),v.t>.9&&(this.rum=null,this.noise(5),this.x.take(v.q))}this.zones(t),this.eyes(t),this.x.update(t),n.update(t,this),o.update(t);for(let v of this.mon)v.update(t);for(let v of s.uLens.value)v.z>0&&(v.y-=t*(.03+v.z*.5),v.w-=t*.22,v.w<=0&&(v.z=0));if(this.mode==="dying"){let v=this.killer||o;Nn.subVectors(v.head,this.eye);let x=Math.atan2(-Nn.x,-Nn.z),M=Math.min(1,t*10);e.yaw+=Math.atan2(Math.sin(x-e.yaw),Math.cos(x-e.yaw))*M,e.pitch+=(Math.atan2(Nn.y,Math.hypot(Nn.x,Nn.z))-e.pitch)*M,v.at>(this.killer?1.3:.75)&&(this.black=Math.min(1,(this.black||0)+t*2.2))}n.relight(t,this.eye),n.sampleAt(e.x,e.y+.2,e.z,vl,u_);let l=$i(i.uZP.value,e.x,e.y+1,e.z);this.zone=l;for(let v of i.uDark.value)v.w>.1&&(l*=wn((Math.hypot(v.x-e.x,v.y-e.y-1,v.z-e.z)/v.w-.1)/.9,0,1));this.lit=wn((vl.x+vl.y+vl.z)*l*this.pow*1.4,0,1);let h=o.on&&o.d<26&&this.lookAt(o.head)&&n.los(this.eye,o.head,0),u=this.mon.reduce((v,x)=>Math.max(v,x.menace),0),f=this.mon.reduce((v,x)=>Math.max(v,x.gaze),0),d=Math.max(u*.8,o.on?wn(1-o.d/14,0,1):0);this.trip=wn(this.trip+t*(f?.5:h?.16+d*.25:-.045),0,1);let g=o.on&&["hunt","reach"].includes(o.act)?.55+d*.45:u>.9?1:d*.5;this.fear+=(g-this.fear)*Math.min(1,t*2),this.hb=(this.hb||0)-t*(1+this.fear*1.4),this.fear>.15&&this.hb<=0&&c&&(this.hb=1.05,a.play("heart",this.fear*1.1)),this.flick=Math.max(0,this.flick-t),Math.random()<t*.05&&(this.flick=.1+Math.random()*.3),this.cut>0&&(this.cut+=t);let y=this.cut?this.cut<1.6?Math.random()<.3?.5:0:.2:1;this.pow+=(y*(this.flick>0?.45+Math.random()*.55:1)-this.pow)*Math.min(1,t*22),i.uPow.value=this.pow,i.uTrip.value=this.trip*this.trip,i.uUnder.value=this.eye.y<Cs-.02&&e.x>Oe.x0&&e.x<Oe.x1&&e.z>Oe.z0&&e.z<Oe.z1?1:0,e.under=i.uUnder.value,a.under(e.under);let m=this.lit*.1;i.uFogC.value.set(.016+m*.7,.0145+m*.6,.01+m*.34),s.uTrip2.value=this.trip**3*.55,s.uFear.value=this.fear*.8,this.black=this.mode==="play"?Math.max(0,this.black-t*.9):this.black,s.uFadeK.value=this.mode==="won"?Math.min(1,this.wf=(this.wf||0)+t*.5):this.mode==="cover"?0:this.black||0;let p=Math.hypot(this.eye.x,this.eye.z),_=99;for(let v of Ar){if($i(this.zs,v.x,v.y-1,v.z)<.3)continue;let x=Math.hypot(v.x-this.eye.x,v.y-this.eye.y,v.z-this.eye.z);x<_&&(_=x)}if(a.set("hum",wn(.05-_*.0045,.004,.05)*this.pow),a.set("dark",.03+this.fear*.12),a.set("low",.035+(1-this.lit)*.03),a.set("air",.03),c){this.torch&&!e.hide&&(this.bat=Math.max(0,this.bat-t/165),this.bat<=0&&(this.spare>0?(this.spare--,this.bat=1,this.dead2=.7,a.play("click"),this.tip("\u041F\u043E\u0441\u0442\u0430\u0432\u0438\u043B \u043D\u043E\u0432\u0443\u044E \u0431\u0430\u0442\u0430\u0440\u0435\u0439\u043A\u0443")):(this.torch=0,a.play("click"),this.tip("\u0411\u0430\u0442\u0430\u0440\u0435\u0439\u043A\u0430 \u0441\u0435\u043B\u0430. \u0418\u0449\u0438 \u043D\u043E\u0432\u0443\u044E \u0432 \u0441\u0442\u043E\u043B\u0430\u0445 \u0438 \u0448\u043A\u0430\u0444\u0430\u0445")))),this.dead2=Math.max(0,(this.dead2||0)-t);let x=1-e.stam,M=e.tired?1:wn((x-.25)*1.35,0,1);this.tire=(this.tire||0)+(M-(this.tire||0))*Math.min(1,t*(M>(this.tire||0)?3:.55)),this.ht2=(this.ht2||0)-t,this.tire>.12&&this.ht2<=0&&!e.under&&(this.ht2=1.25-this.tire*.55,a.play("huff",.45+this.tire*1.25,0,this.tire),this.pulse("pant",this.tire*1.6),this.br=1),this.br=Math.max(0,(this.br||0)-t*1.5),this.wh=(this.wh??9)-t*(1+this.trip*2.5+(this.lit<.12?1.2:0)+d*2),this.wh<=0&&(this.wh=7+Math.random()*12,a.play("hush1",.55+this.trip*.8+d*.5))}else this.tire=(this.tire||0)*.98;if(s.uTire.value=(this.tire||0)*(.42+.3*Math.sin((this.br||0)*Math.PI)),c&&Math.random()<t*.045){let v=Math.random()*6.3,x=14+Math.random()*20;a.clip(["creak","stomp","creak","mutter","gurgle"][Math.floor(Math.random()*5)],{x:e.x+Math.cos(v)*x,y:e.y+3,z:e.z+Math.sin(v)*x},.7,.5+Math.random()*.3)}this.hint<5&&c&&(this.ht-=t,this.ht<=0&&(this.tip(["\u0412\u044B\u0431\u0435\u0440\u0438\u0441\u044C \u0438\u0437 \u043A\u043E\u043C\u043D\u0430\u0442\u044B: WASD, \u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C\u0441\u044F \u043C\u044B\u0448\u044C\u044E \u0438\u043B\u0438 \u0442\u0430\u0447\u043F\u0430\u0434\u043E\u043C","\u041D\u0443\u0436\u043D\u043E \u043E\u0436\u0438\u0432\u0438\u0442\u044C \u0442\u0440\u0438 \u0449\u0438\u0442\u043A\u0430. \u041F\u043B\u0430\u043D \u044D\u0442\u0430\u0436\u0430 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442 M","E \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442, \u043E\u0431\u044B\u0441\u043A\u0438\u0432\u0430\u0435\u0442 \u0438 \u0434\u0432\u0438\u0433\u0430\u0435\u0442. \u0412 \u0448\u043A\u0430\u0444\u0447\u0438\u043A \u043C\u043E\u0436\u043D\u043E \u0441\u043F\u0440\u044F\u0442\u0430\u0442\u044C\u0441\u044F","Q \u044D\u0442\u043E \u0432\u0441\u043F\u044B\u0448\u043A\u0430: \u043E\u043D\u0430 \u0441\u043B\u0435\u043F\u0438\u0442 \u0435\u0433\u043E, \u043D\u043E \u043F\u043B\u0451\u043D\u043A\u0438 \u043C\u0430\u043B\u043E","Shift \u0431\u0435\u0436\u0438\u0442, C \u043F\u0440\u0438\u0433\u0438\u0431\u0430\u0435\u0442\u0441\u044F, F \u0433\u0430\u0441\u0438\u0442 \u0444\u043E\u043D\u0430\u0440\u0438\u043A"][this.hint++]),this.ht=9))}eyes(t){let e=this.p,n=this.R,i=n.g,s=n.cam;e.land=Math.max(0,e.land-t*.9);let o=1.62-e.duck*.78,a=Math.min(1,e.sp/3),c=(e.foot>0?0:1)+e.step/(e.L||.82),l=e.gnd?Math.sin(e.step/(e.L||.82)*Math.PI)*a:0,h=e.gnd?Math.sin(c*Math.PI)*a:0;this.rk=(this.rk||0)+((e.run?1:0)-(this.rk||0))*Math.min(1,t*5),this.sy=(this.sy||0)+(h-(this.sy||0))*Math.min(1,t*12),this.kick=Math.max(0,(this.kick||0)-t*2.6);let u=this.rk,f=this.tire||0,d=this.sy;this.bb=(this.bb||0)+(l-(this.bb||0))*Math.min(1,t*14),this.sh=Math.max(0,this.sh-t*1.7*(.4+this.sh));let g=this.sh*this.sh,y=this.t*37,m=f*f*.01,p=Math.sin((this.br||0)*Math.PI)*f;if(e.hide){let R=e.hide,S=Math.atan2(Math.sin(e.yaw-R.a-Math.PI),Math.cos(e.yaw-R.a-Math.PI));e.yaw=R.a+Math.PI+wn(S,-.62,.62),e.pitch=wn(e.pitch,-.4,.35),this.eye.set(R.x+Math.sin(R.a)*.06,R.y+1.615+Math.sin(this.t*1.7)*.006,R.z+Math.cos(R.a)*.06),e.x=R.x,e.z=R.z,e.y=R.y}else this.mode!=="cover"&&this.eye.set(e.x,this.ey=e.y+o-Math.abs(this.bb)*(.032+u*.055)-(this.kick||0)*.05+p*.022-Math.sin(Math.min(1,e.land*4)*Math.PI)*.12,e.z);s.position.copy(this.eye),!e.hide&&this.mode!=="cover"&&(s.position.x+=Math.cos(e.yaw)*d*(.018+u*.05),s.position.z-=Math.sin(e.yaw)*d*(.018+u*.05)),s.position.x+=Math.sin(y*1.1)*g*.05,s.position.y+=Math.sin(y*1.7)*g*.07,s.position.z+=Math.cos(y*.9)*g*.05,s.rotation.set(e.pitch-Math.abs(this.bb)*u*.02+p*.016+Math.sin(y*.61)*m-(this.kick||0)*.018+Math.sin(y*1.3)*g*.035+this.trip**3*Math.sin(this.t*.8)*.03,e.yaw+d*u*.012+Math.cos(y*.47)*m+Math.sin(y)*g*.02,Math.sin(y*.8)*g*.04-d*(.004+u*.022)+Math.sin(this.t*1.9)*f*.016+this.trip**3*Math.sin(this.t*.6)*.09,"YXZ");let _=72+this.fear*5+(e.sp>3.6?4:0);Math.abs(s.fov-_)>.05&&this.mode!=="cover"&&(s.fov+=(_-s.fov)*Math.min(1,t*4),s.updateProjectionMatrix()),this.dir.set(0,0,-1).applyEuler(s.rotation),this.fwd.copy(this.dir).setY(0).normalize(),this.dir2=this.dir2||Ci(),this.dir2.copy(this.dir).addScaledVector(Nn.set(Math.cos(e.yaw),0,-Math.sin(e.yaw)),-d*u*.09).y-=Math.abs(this.bb)*u*.1,this.td.lerp(this.dir2,Math.min(1,t*13)).normalize(),i.uFD.value.copy(this.td),i.uFD.value.y-=.02,Nn.set(Math.cos(e.yaw),0,-Math.sin(e.yaw)),i.uFP.value.copy(s.position).addScaledVector(Nn,.2).addScaledVector(this.td,.05),i.uFP.value.y-=.2;let v=this.g,x=v?.on&&v.d<9&&Math.random()<.1*(1-v.d/9)?.15:1;this.tl=(this.tl||0)+((this.torch&&!e.hide?1:0)-(this.tl||0))*Math.min(1,t*20);let M=this.bat<.22?Math.random()<.1+(.22-this.bat)*1.4?.12:.45+this.bat*2:1,w=this.mon?.reduce((R,S)=>S.on?Math.min(R,S.head.distanceTo(this.eye)):R,9)??9,T=this.tl*2.7*wn(.16+w*.42,0,1)*x*M*(this.dead2>0?0:1);i.uFC.value.set(T,T*.92,T*.76),T<.02&&i.uFC.value.set(0,0,0),Object.assign(this.snd.ear,{x:this.eye.x,y:this.eye.y,z:this.eye.z,yaw:e.yaw+Math.PI})}};var ri=r=>document.getElementById(r),d_={move:{desk:"\u0432\u0437\u044F\u0442\u044C\u0441\u044F \u0437\u0430 \u0441\u0442\u043E\u043B",chair:"\u0432\u0437\u044F\u0442\u044C\u0441\u044F \u0437\u0430 \u0441\u0442\u0443\u043B",cabinet:"\u0432\u0437\u044F\u0442\u044C\u0441\u044F \u0437\u0430 \u0448\u043A\u0430\u0444"}},bl=class{constructor(t){this.G=t,t.ui=this,this.el={q:ri("quest"),p:ri("prompt"),c:ri("cross"),f:ri("fix"),t:ri("tip"),s:ri("stam"),b:ri("slats"),i:ri("items"),panel:ri("panel")}}tip(t){let e=this.el.t;e.textContent=t,e.classList.add("on"),clearTimeout(this.tt),this.tt=setTimeout(()=>e.classList.remove("on"),4600)}text(t,e){t.dataset.s!==e&&(t.dataset.s=e,t.innerHTML=e)}tick(){let t=this.G,e=this.el,n=t.p,i=t.target(),s=t.world,o="";n.hide?o="<b>E</b> \u0432\u044B\u043B\u0435\u0437\u0442\u0438":t.hold?o="<b>E</b> \u043E\u0442\u043F\u0443\u0441\u0442\u0438\u0442\u044C, <b>Q</b> \u0438 <b>R</b> \u043F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u044C":n.up?o="":i&&(o=`<b>E</b> ${i.kind==="door"?i.q.t>.5?"\u0437\u0430\u043A\u0440\u044B\u0442\u044C \u0434\u0432\u0435\u0440\u044C":"\u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0434\u0432\u0435\u0440\u044C":i.kind==="locker"?"\u0441\u043F\u0440\u044F\u0442\u0430\u0442\u044C\u0441\u044F":i.kind==="note"?"\u043F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u044C":i.kind==="batt"?"\u0432\u0437\u044F\u0442\u044C \u0431\u0430\u0442\u0430\u0440\u0435\u0439\u043A\u0443":i.kind==="phone"?"\u0432\u0437\u044F\u0442\u044C \u0442\u0440\u0443\u0431\u043A\u0443":i.kind==="search"?i.q.kd==="desk"?"\u043E\u0431\u044B\u0441\u043A\u0430\u0442\u044C \u0441\u0442\u043E\u043B":"\u043E\u0431\u044B\u0441\u043A\u0430\u0442\u044C \u0448\u043A\u0430\u0444":i.kind==="panel"?i.q.fused||t.x.fuse?"\u0447\u0438\u043D\u0438\u0442\u044C \u0449\u0438\u0442\u043E\u043A":"\u0449\u0438\u0442\u043E\u043A \u0431\u0435\u0437 \u043F\u0440\u0435\u0434\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u0435\u043B\u044F":d_.move[i.q.kd]}`),this.text(e.p,t.fix||t.x.hug?"":t.rum?"\u0420\u043E\u044E\u0441\u044C":o);let a=Math.ceil(t.bat*5);this.text(e.i,`<span class="bt${a<2?" low":""}">\u0444\u043E\u043D\u0430\u0440\u0438\u043A <em>${'<i class="f"></i>'.repeat(a)}${"<i></i>".repeat(5-a)}</em>${t.spare?`<b>+${t.spare}</b>`:""}</span><span>\u0432\u0441\u043F\u044B\u0448\u043A\u0430 <b>${t.x.film}</b></span>${t.x.fuse?`<span>\u043F\u0440\u0435\u0434\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u0435\u043B\u044C <b>${t.x.fuse}</b></span>`:""}`),e.c.classList.toggle("on",!!i),e.c.hidden=!!t.fix||!!n.hide;let c=s.pan.filter(h=>!h.done);this.text(e.q,t.power?"<b>\u041B\u0438\u0444\u0442 \u0432 \u0431\u043E\u043B\u044C\u0448\u043E\u043C \u0437\u0430\u043B\u0435</b><i>\u0434\u043E\u0431\u0435\u0433\u0438 \u0438 \u0441\u0442\u043E\u0439 \u0432 \u043A\u0430\u0431\u0438\u043D\u0435</i>":`<b>\u0429\u0438\u0442\u043A\u0438 ${t.done} \u0438\u0437 3</b><i>${c.map(h=>h.name).join("<br>")}</i>`),e.s.style.opacity=n.stam<.98?1:0,e.s.firstElementChild.style.transform=`scaleX(${n.stam.toFixed(3)})`,e.s.classList.toggle("low",!!n.tired),e.b.classList.toggle("on",!!n.hide);let l=t.fix;if(e.f.hidden=!l,l){let h=e.f.querySelector(".zone").style;h.left=(l.z-l.w/2)*100+"%",h.width=l.w*100+"%",e.f.querySelector(".pin").style.left=l.x*100+"%",[...e.f.querySelectorAll(".dots i")].forEach((u,f)=>u.classList.toggle("on",f<l.n))}}show(t,e=""){let n=this.el.panel;return n.className=e,n.innerHTML=`<div class="sheet">${t}</div>`,n.hidden=!1,n}close(){this.el.panel.hidden=!0,this.el.panel.innerHTML=""}resume(){this.close(),this.G.mode="play",this.G.capture()}pause(){let t=this.G,e=t.opts;if(t.mode!=="play")return;t.mode="panel",t.release();let n=this.show(`<h2>\u041F\u0430\u0443\u0437\u0430</h2><label>\u0427\u0443\u0432\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C<input type="range" data-k="sens" min=".3" max="3" step=".05" value="${e.sens}"></label><label>\u042F\u0440\u043A\u043E\u0441\u0442\u044C<input type="range" data-k="gain" min=".8" max="2.4" step=".05" value="${e.gain}"></label><label>\u0427\u0451\u0442\u043A\u043E\u0441\u0442\u044C<input type="range" data-k="lines" min="360" max="1080" step="60" value="${e.lines}"></label><div class="acts"><button class="big" data-a="go">\u0414\u0430\u043B\u044C\u0448\u0435</button><button class="mid" data-a="snd">${t.snd.on?"\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A":"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A"}</button><button class="mid" data-a="out">\u0412\u044B\u0439\u0442\u0438</button></div>`);n.oninput=i=>{let s=i.target.dataset.k;s&&(e[s]=+i.target.value,t.apply(),t.R.draw())},n.onclick=i=>{let s=i.target.dataset.a;s==="go"&&this.resume(),s==="snd"&&(i.target.textContent=t.snd.toggle()?"\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A":"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A"),s==="out"&&(t.save(),location.reload())}}map(){let t=this.G,e=t.world.nav,n=t.p;t.mode="panel",t.release();let i=this.show('<h2>\u041F\u043B\u0430\u043D \u044D\u0442\u0430\u0436\u0430</h2><canvas id="plan" width="1500" height="900"></canvas><div class="leg"><span><b>\u0436\u0451\u043B\u0442\u044B\u0439 \u0442\u0440\u0435\u0443\u0433\u043E\u043B\u044C\u043D\u0438\u043A</b> \u044D\u0442\u043E \u0442\u044B</span><span><b>\u043A\u0440\u0430\u0441\u043D\u044B\u0435 \u043A\u0432\u0430\u0434\u0440\u0430\u0442\u044B</b> \u0449\u0438\u0442\u043A\u0438 \u0431\u0435\u0437 \u0442\u043E\u043A\u0430</span><span><b>\u0433\u043E\u043B\u0443\u0431\u044B\u043C</b> \u0432\u043E\u0434\u0430</span><span><b>\u0442\u0435\u043C\u043D\u0435\u0435</b> \u043D\u0438\u0436\u043D\u0438\u0435 \u044D\u0442\u0430\u0436\u0438</span></div><div class="acts"><button class="big" data-a="go">\u0417\u0430\u043A\u0440\u044B\u0442\u044C</button></div>');i.onclick=u=>{u.target.dataset.a&&this.resume()};let s=ri("plan").getContext("2d"),o=1500/91,a=u=>(u+27)*o,c=u=>(u+48)*o*1;s.canvas.height=Math.round(80*o);let l=[...Array(e.n).keys()].sort((u,f)=>e.y[u]-e.y[f]);for(let u of l){let f=e.y[u],d=e.x[u]>Oe.x0&&e.x[u]<Oe.x1&&e.z[u]>Oe.z0&&e.z[u]<Oe.z1&&f<-.2;s.fillStyle=d?"#2f5d5a":f<-4?"#4a3a20":f<-.6?"#6d5a30":f>3?"#e2cf98":"#a08a4e",s.fillRect(a(e.x[u]-Gn/2)-.5,c(e.z[u]-Gn/2)-.5,Gn*o+1,Gn*o+1)}s.font="700 30px CO, sans-serif",s.textAlign="center";let h=(u,f,d,g="#1a1205")=>{s.fillStyle=g,s.fillText(u,a(f),c(d))};h("\u0411\u043E\u043B\u044C\u0448\u043E\u0439 \u0437\u0430\u043B",0,-14),h("\u0431\u0430\u043B\u043A\u043E\u043D",14,-39.4),h("\u043A\u043E\u043B\u043E\u0434\u0435\u0446",49,9),h("\u0431\u0430\u0441\u0441\u0435\u0439\u043D\u044B",20,16.6,"#d8ece4"),h("\u043D\u0430\u0441\u043E\u0441\u043D\u0430\u044F",32,29.4,"#e9dfc4"),h("\u043B\u0438\u0444\u0442",5.4,-45.2,"#e9dfc4");for(let u of t.world.pan)s.fillStyle=u.done?"#7fae5a":"#c8402a",s.fillRect(a(u.x)-13,c(u.z)-13,26,26),s.strokeStyle="#0b0906",s.lineWidth=4,s.strokeRect(a(u.x)-13,c(u.z)-13,26,26);s.save(),s.translate(a(n.x),c(n.z)),s.rotate(-n.yaw),s.fillStyle="#ffd84a",s.strokeStyle="#0b0906",s.lineWidth=5,s.beginPath(),s.moveTo(0,-24),s.lineTo(16,18),s.lineTo(0,9),s.lineTo(-16,18),s.closePath(),s.stroke(),s.fill(),s.restore()}note(t){let e=this.G;e.mode="panel",e.release();let n=Uo[t],i=this.show(`<div class="sheetp"><h3>${n[0]}</h3><p>${n[1]}</p></div><div class="acts"><button class="big" data-a="go">\u0414\u0430\u043B\u044C\u0448\u0435</button></div>`,"read");i.onclick=s=>{s.target.dataset.a&&this.resume()}}album(){let t=this.G,e=t.x;t.mode="panel",t.release();let n=this.show(`<h2>\u0410\u043B\u044C\u0431\u043E\u043C</h2><div class="odd">${vu.map((i,s)=>`<figure>${e.odd[s]?`<img alt="" src="${e.odd[s].length>9?e.odd[s]:""}">`:"<div></div>"}<figcaption>${e.odd[s]?i[0]:"\u043D\u0435 \u0441\u043D\u044F\u0442\u043E"}</figcaption></figure>`).join("")}</div>${e.notes.map(i=>`<p class="nt"><b>${Uo[i][0]}.</b> ${Uo[i][1]}</p>`).join("")}<div class="acts"><button class="big" data-a="go">\u0417\u0430\u043A\u0440\u044B\u0442\u044C</button></div>`,"alb");n.onclick=i=>{i.target.dataset.a&&this.resume()}}clock(t){return`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,"0")}`}dead(){let t=this.G;t.release(),setTimeout(()=>{let e=this.show(`<h2>${t.killer?.say?.[0]||"\u041E\u043D\u043E \u0434\u043E\u0442\u044F\u043D\u0443\u043B\u043E\u0441\u044C"}</h2><p>${t.killer?.say?t.killer.say[1]:t.done?"\u041E\u0436\u0438\u0432\u043B\u0451\u043D\u043D\u044B\u0435 \u0449\u0438\u0442\u043A\u0438 \u043E\u0441\u0442\u0430\u043B\u0438\u0441\u044C \u043F\u043E\u0434 \u0442\u043E\u043A\u043E\u043C, \u0442\u044B \u043E\u0447\u043D\u0451\u0448\u044C\u0441\u044F \u0443 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0433\u043E.":"\u041F\u0440\u044F\u0447\u044C\u0441\u044F \u0432 \u0448\u043A\u0430\u0444\u0447\u0438\u043A\u0430\u0445, \u0432 \u043C\u0430\u043B\u0435\u043D\u044C\u043A\u0438\u0445 \u043A\u043E\u043C\u043D\u0430\u0442\u0430\u0445 \u0434\u0435\u0440\u0436\u0438\u0441\u044C \u043F\u043E\u0434\u0430\u043B\u044C\u0448\u0435 \u043E\u0442 \u0434\u0432\u0435\u0440\u0438, \u0430 \u0432 \u0431\u0430\u0441\u0441\u0435\u0439\u043D\u0435 \u043C\u043E\u0436\u043D\u043E \u043D\u044B\u0440\u043D\u0443\u0442\u044C."}</p><div class="acts"><button class="big" data-a="go">\u041E\u0447\u043D\u0443\u0442\u044C\u0441\u044F</button><button class="mid" data-a="out">\u0412\u044B\u0439\u0442\u0438</button></div>`,"dead");e.onclick=n=>{let i=n.target.dataset.a;i==="go"&&(this.close(),t.start(t.saved()),t.capture()),i==="out"&&location.reload()}},500)}won(){let t=this.G;t.release(),setTimeout(()=>{let e=this.show(`<h2>\u041B\u0438\u0444\u0442 \u043F\u043E\u0435\u0445\u0430\u043B</h2><p>\u0422\u044B \u0432\u044B\u0431\u0440\u0430\u043B\u0441\u044F \u0441 \u044D\u0442\u0430\u0436\u0430 \u0437\u0430 ${this.clock(t.time)}. \u041E\u043D\u043E \u0434\u043E\u0442\u044F\u043D\u0443\u043B\u043E\u0441\u044C \u0434\u043E \u0442\u0435\u0431\u044F \u0440\u0430\u0437: ${t.deaths}. \u0421\u0442\u0440\u0430\u043D\u043D\u043E\u0441\u0442\u0435\u0439 \u0441\u043D\u044F\u0442\u043E: ${Object.keys(t.x.odd).length} \u0438\u0437 8.</p><div class="acts"><button class="big" data-a="go">\u0415\u0449\u0451 \u0440\u0430\u0437</button><button class="mid" data-a="out">\u041D\u0430 \u043E\u0431\u043B\u043E\u0436\u043A\u0443</button></div>`,"won");e.onclick=n=>{let i=n.target.dataset.a;i==="go"&&(this.close(),t.wf=0,t.start(null),t.capture()),i==="out"&&location.reload()}},1800)}};var Ls=r=>document.getElementById(r),ts=Ls("cv"),Ip=r=>{document.querySelector(".enter p").textContent=r,Ls("play").textContent="\u041D\u0435 \u0437\u0430\u043F\u0443\u0441\u0442\u0438\u043B\u043E\u0441\u044C"},un;try{un=new nl(ts)}catch(r){throw Ip("\u042D\u0442\u043E\u0442 \u0431\u0440\u0430\u0443\u0437\u0435\u0440 \u043D\u0435 \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442 3D-\u0433\u0440\u0430\u0444\u0438\u043A\u0443. \u041E\u0442\u043A\u0440\u043E\u0439 \u0438\u0433\u0440\u0443 \u0432 \u0441\u0432\u0435\u0436\u0435\u043C Chrome, Edge, Safari \u0438\u043B\u0438 Firefox \u0438 \u0432\u043A\u043B\u044E\u0447\u0438 \u0430\u043F\u043F\u0430\u0440\u0430\u0442\u043D\u043E\u0435 \u0443\u0441\u043A\u043E\u0440\u0435\u043D\u0438\u0435."),r}var Ds=new sl,j=new Ml(un,Ds),Nr=new bl(j);window.game=j;try{Object.assign(j.opts,JSON.parse(localStorage.getItem("corner-opts")||"{}"))}catch{}j.apply=()=>{un.fx.uGain.value=j.opts.gain,un.lines=j.opts.lines,un.size();try{localStorage.setItem("corner-opts",JSON.stringify(j.opts))}catch{}};j.apply();addEventListener("resize",()=>un.size());var Rp=(r,t,e)=>new L(r,t,e),wl=null,p_=()=>{j.p.yaw=-Math.PI/2-.28,j.p.pitch=-.02,j.eye.set(43.1,1.35,-30.2),j.torch=1,un.cam.fov=56,un.cam.updateProjectionMatrix(),wl=j.g.edge(j.eye,Rp(49.4,2,-24.6),Rp(48.2,2,-29.8),0),j.g.met=5,j.g.away(1e9)},m_=async()=>{let r=vp();await Promise.all([un.load().then(()=>j.load(r)),document.fonts.load("900 100px XC","\u0418\u0417").catch(()=>0)]),p_();let t=j.saved(),e=Ls("play");e.disabled=!1,e.textContent=t?"\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C":"\u0418\u0433\u0440\u0430\u0442\u044C",Ls("again").hidden=!t,window.booted=1},Lp=r=>{Ds.wake(),wl=null,document.body.className="play",scrollTo(0,0),Ls("hud").hidden=!1,un.size(),j.start(r),ts.focus({preventScroll:!0}),j.capture()};Ls("play").onclick=()=>Lp(j.saved());Ls("again").onclick=()=>{j.wipe(),Lp(null)};var Ur=()=>document.pointerLockElement===ts,Dp=()=>!document.hidden&&document.hasFocus();j.capture=()=>{if(j.mode==="play"){ts.focus({preventScroll:!0});try{ts.requestPointerLock()?.catch?.(()=>{})}catch{}}};j.release=()=>{j.keys={},Ur()&&document.exitPointerLock()};document.addEventListener("pointerlockchange",()=>{if(Ur()){j.off=!1;return}if(j.keys={},j.mode!=="play"||j.free)return;let r=performance.now()-(j.altAt||-9999)<700;setTimeout(()=>{Ur()||j.mode!=="play"||(Dp()&&!r?Nr.pause():j.off=!0)},90)});document.addEventListener("mousemove",r=>{if(!Ur()&&!j.free||j.mode!=="play"||Math.abs(r.movementX)>500||Math.abs(r.movementY)>500||j.x.hug)return;let t=j.p,e=.0021*j.opts.sens*(j.fix?.25:1);t.yaw-=r.movementX*e,t.pitch=Math.max(-1.5,Math.min(1.5,t.pitch-r.movementY*e))});ts.addEventListener("mousedown",r=>{if(j.mode==="play"){if(!Ur()&&!j.free){j.off=!1,j.capture();return}r.button===0&&j.use(),r.button===2&&j.x.flash()}});ts.addEventListener("contextmenu",r=>r.preventDefault());addEventListener("wheel",r=>{j.mode==="play"&&j.hold&&j.spin(Math.sign(r.deltaY)*.05)},{passive:!0});var Np={KeyW:"fwd",ArrowUp:"fwd",KeyS:"back",ArrowDown:"back",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",Space:"jump",ShiftLeft:"run",ShiftRight:"run",KeyC:"crouch",ControlLeft:"crouch"};addEventListener("keydown",r=>{if(document.body.classList.contains("play")){if(r.key==="Alt"||r.key==="Meta"){j.altAt=performance.now(),r.preventDefault();return}if(!(r.altKey||r.metaKey)){if(j.mode==="dying"){r.code==="KeyQ"&&!r.repeat&&j.x.flash();return}if(j.mode==="play"){if(!Ur()&&!j.free&&(j.off=!1,j.capture()),r.code==="Space"&&j.fix){r.preventDefault(),r.repeat||j.use();return}let t=Np[r.code];if(t){t==="jump"&&r.repeat||(j.keys[t]=!0),r.preventDefault();return}if(r.code==="KeyQ"||r.code==="KeyR"){j.hold?j.spin(r.code==="KeyQ"?.13:-.13):r.code==="KeyQ"&&!r.repeat&&j.x.flash();return}if(r.repeat)return;if(r.code==="KeyE")j.use();else if(r.code==="KeyF"){if(!j.p.hide){if(!j.torch&&j.bat<=0)if(j.spare>0)j.spare--,j.bat=1;else{Ds.play("empty"),j.tip("\u0411\u0430\u0442\u0430\u0440\u0435\u0439\u043A\u0430 \u0441\u0435\u043B\u0430. \u0418\u0449\u0438 \u043D\u043E\u0432\u0443\u044E \u0432 \u0441\u0442\u043E\u043B\u0430\u0445 \u0438 \u0448\u043A\u0430\u0444\u0430\u0445");return}j.torch=j.torch?0:1,Ds.play("click")}}else r.code==="KeyM"||r.code==="Tab"?(r.preventDefault(),Nr.map()):r.code==="KeyJ"?Nr.album():(r.code==="Escape"||r.code==="KeyP")&&Nr.pause()}else j.mode==="panel"&&["KeyM","KeyJ","Tab","Escape","KeyP","KeyE"].includes(r.code)&&(r.preventDefault(),Nr.resume())}}});addEventListener("keyup",r=>{if(r.key==="Alt"||r.key==="Meta"){j.altAt=performance.now(),r.preventDefault();return}let t=Np[r.code];t&&(j.keys[t]=!1)});addEventListener("blur",()=>{j.keys={},Ds.hush(!0)});addEventListener("focus",()=>{Ds.hush(!1),j.off&&j.capture()});document.addEventListener("visibilitychange",()=>Ds.hush(document.hidden));var Cp=0,Sl=0,Pp=0,Up=r=>{requestAnimationFrame(Up);let t=Math.min(.05,(r-Cp)/1e3||0);if(Cp=r,!(!window.booted||j.hand)){if(wl){if(scrollY>innerHeight)return;let e=j.g;e.act==="away"&&(Pp+=t)>1.2&&(Pp=0,e.begin({...wl}))}else{if(j.mode==="panel")return;if(j.mode==="play"&&!j.free&&(j.off||!Dp()))return}if(j.update(t),j.mode==="play"&&Nr.tick(),un.draw(),j.x.snap!=null){let e=document.createElement("canvas");e.width=256,e.height=144,e.getContext("2d").drawImage(ts,0,0,256,144),j.x.odd[j.x.snap]=e.toDataURL("image/jpeg",.72),j.x.snap=null,j.save()}!j.auto&&j.mode==="play"&&(Sl=Sl*.97+t*.03,Sl>.034&&un.lines>420&&j.time>4&&(un.lines-=60,un.size(),Sl=.016))}};requestAnimationFrame(Up);m_().catch(r=>{throw Ip("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0438\u0433\u0440\u0443. \u041E\u0431\u043D\u043E\u0432\u0438 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443."),r});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
