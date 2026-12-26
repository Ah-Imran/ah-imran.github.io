(()=>{var Ao="170";var Ll=0,Go=1,Dl=2;var jc=1,Ul=2,un=3,Pn=0,Te=1,Ze=2,Cn=0,vi=1,Wo=2,Xo=3,qo=4,Nl=5,Wn=100,Fl=101,Ol=102,Bl=103,zl=104,kl=200,Vl=201,Hl=202,Gl=203,ea=204,na=205,Wl=206,Xl=207,ql=208,Yl=209,Zl=210,$l=211,Jl=212,Kl=213,Ql=214,ia=0,sa=1,ra=2,bi=3,aa=4,oa=5,ca=6,la=7,tl=0,jl=1,th=2,Rn=0,eh=1,nh=2,ih=3,sh=4,rh=5,ah=6,oh=7;var el=300,wi=301,Ei=302,ha=303,ua=304,fr=306,Ki=1e3,Yn=1001,da=1002,Je=1003,ch=1004;var ms=1005;var tn=1006,yr=1007;var Zn=1008;var mn=1009,nl=1010,il=1011,Qi=1012,Co=1013,$n=1014,dn=1015,hs=1016,Ro=1017,Io=1018,Ti=1020,sl=35902,rl=1021,al=1022,$e=1023,ol=1024,cl=1025,yi=1026,Ai=1027,ll=1028,Po=1029,hl=1030,Lo=1031;var Do=1033,ks=33776,Vs=33777,Hs=33778,Gs=33779,fa=35840,pa=35841,ma=35842,ga=35843,_a=36196,xa=37492,va=37496,ya=37808,Ma=37809,Sa=37810,ba=37811,wa=37812,Ea=37813,Ta=37814,Aa=37815,Ca=37816,Ra=37817,Ia=37818,Pa=37819,La=37820,Da=37821,Ws=36492,Ua=36494,Na=36495,ul=36283,Fa=36284,Oa=36285,Ba=36286;var Xs=2300,za=2301,Mr=2302,Yo=2400,Zo=2401,$o=2402;var lh=3200,hh=3201;var dl=0,uh=1,An="",Pe="srgb",Ui="srgb-linear",pr="linear",re="srgb";var ii=7680;var Jo=519,dh=512,fh=513,ph=514,fl=515,mh=516,gh=517,_h=518,xh=519,Ko=35044;var Qo="300 es",fn=2e3,qs=2001,Ln=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Se=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Sr=Math.PI/180,ka=180/Math.PI;function Ni(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Se[i&255]+Se[i>>8&255]+Se[i>>16&255]+Se[i>>24&255]+"-"+Se[t&255]+Se[t>>8&255]+"-"+Se[t>>16&15|64]+Se[t>>24&255]+"-"+Se[e&63|128]+Se[e>>8&255]+"-"+Se[e>>16&255]+Se[e>>24&255]+Se[n&255]+Se[n>>8&255]+Se[n>>16&255]+Se[n>>24&255]).toLowerCase()}function we(i,t,e){return Math.max(t,Math.min(e,i))}function vh(i,t){return(i%t+t)%t}function br(i,t,e){return(1-e)*i+e*t}function ki(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ie(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ht=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Wt=class i{constructor(t,e,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],p=n[5],g=n[8],x=s[0],m=s[3],f=s[6],T=s[1],b=s[4],M=s[7],O=s[2],R=s[5],C=s[8];return r[0]=a*x+o*T+c*O,r[3]=a*m+o*b+c*R,r[6]=a*f+o*M+c*C,r[1]=l*x+h*T+d*O,r[4]=l*m+h*b+d*R,r[7]=l*f+h*M+d*C,r[2]=u*x+p*T+g*O,r[5]=u*m+p*b+g*R,r[8]=u*f+p*M+g*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=h*a-o*l,u=o*c-h*r,p=l*r-a*c,g=e*d+n*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=d*x,t[1]=(s*l-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=u*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=p*x,t[7]=(n*c-l*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(wr.makeScale(t,e)),this}rotate(t){return this.premultiply(wr.makeRotation(-t)),this}translate(t,e){return this.premultiply(wr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},wr=new Wt;function pl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ji(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function yh(){let i=ji("canvas");return i.style.display="block",i}var jo={};function qi(i){i in jo||(jo[i]=!0,console.warn(i))}function Mh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Sh(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function bh(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Jt={enabled:!0,workingColorSpace:Ui,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===re&&(i.r=pn(i.r),i.g=pn(i.g),i.b=pn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===re&&(i.r=Mi(i.r),i.g=Mi(i.g),i.b=Mi(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===An?pr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function pn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Mi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var tc=[.64,.33,.3,.6,.15,.06],ec=[.2126,.7152,.0722],nc=[.3127,.329],ic=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sc=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Jt.define({[Ui]:{primaries:tc,whitePoint:nc,transfer:pr,toXYZ:ic,fromXYZ:sc,luminanceCoefficients:ec,workingColorSpaceConfig:{unpackColorSpace:Pe},outputColorSpaceConfig:{drawingBufferColorSpace:Pe}},[Pe]:{primaries:tc,whitePoint:nc,transfer:re,toXYZ:ic,fromXYZ:sc,luminanceCoefficients:ec,outputColorSpaceConfig:{drawingBufferColorSpace:Pe}}});var si,Va=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{si===void 0&&(si=ji("canvas")),si.width=t.width,si.height=t.height;let n=si.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=si}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ji("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=pn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(pn(e[n]/255)*255):e[n]=pn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},wh=0,Ys=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wh++}),this.uuid=Ni(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Er(s[a].image)):r.push(Er(s[a]))}else r=Er(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Er(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Va.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Eh=0,Ne=class i extends Ln{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Yn,s=Yn,r=tn,a=Zn,o=$e,c=mn,l=i.DEFAULT_ANISOTROPY,h=An){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Eh++}),this.uuid=Ni(),this.name="",this.source=new Ys(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==el)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ki:t.x=t.x-Math.floor(t.x);break;case Yn:t.x=t.x<0?0:1;break;case da:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ki:t.y=t.y-Math.floor(t.y);break;case Yn:t.y=t.y<0?0:1;break;case da:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ne.DEFAULT_IMAGE=null;Ne.DEFAULT_MAPPING=el;Ne.DEFAULT_ANISOTROPY=1;var ae=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],p=c[5],g=c[9],x=c[2],m=c[6],f=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(l+1)/2,M=(p+1)/2,O=(f+1)/2,R=(h+u)/4,C=(d+x)/4,U=(g+m)/4;return b>M&&b>O?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=R/n,r=C/n):M>O?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=R/s,r=U/s):O<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(O),n=C/r,s=U/r),this.set(n,s,r,e),this}let T=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(T)<.001&&(T=1),this.x=(m-g)/T,this.y=(d-x)/T,this.z=(u-h)/T,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ha=class extends Ln{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ae(0,0,t,e),this.scissorTest=!1,this.viewport=new ae(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ne(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ys(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends Ha{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Zs=class extends Ne{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ga=class extends Ne{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fe=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],p=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=u,t[e+1]=p,t[e+2]=g,t[e+3]=x;return}if(d!==x||c!==u||l!==p||h!==g){let m=1-o,f=c*u+l*p+h*g+d*x,T=f>=0?1:-1,b=1-f*f;if(b>Number.EPSILON){let O=Math.sqrt(b),R=Math.atan2(O,f*T);m=Math.sin(m*R)/O,o=Math.sin(o*R)/O}let M=o*T;if(c=c*m+u*M,l=l*m+p*M,h=h*m+g*M,d=d*m+x*M,m===1-o){let O=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=O,l*=O,h*=O,d*=O}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[a],u=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*d+c*p-l*u,t[e+1]=c*g+h*u+l*d-o*p,t[e+2]=l*g+h*p+o*u-c*d,t[e+3]=h*g-o*d-c*u-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),d=o(r/2),u=c(n/2),p=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=u*h*d+l*p*g,this._y=l*p*d-u*h*g,this._z=l*h*g+u*p*d,this._w=l*h*d-u*p*g;break;case"YXZ":this._x=u*h*d+l*p*g,this._y=l*p*d-u*h*g,this._z=l*h*g-u*p*d,this._w=l*h*d+u*p*g;break;case"ZXY":this._x=u*h*d-l*p*g,this._y=l*p*d+u*h*g,this._z=l*h*g+u*p*d,this._w=l*h*d-u*p*g;break;case"ZYX":this._x=u*h*d-l*p*g,this._y=l*p*d+u*h*g,this._z=l*h*g-u*p*d,this._w=l*h*d+u*p*g;break;case"YZX":this._x=u*h*d+l*p*g,this._y=l*p*d+u*h*g,this._z=l*h*g-u*p*d,this._w=l*h*d-u*p*g;break;case"XZY":this._x=u*h*d-l*p*g,this._y=l*p*d-u*h*g,this._z=l*h*g+u*p*d,this._w=l*h*d+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(we(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),d=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=a*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(rc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(rc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+c*l+a*d-o*h,this.y=n+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Tr.copy(this).projectOnVector(t),this.sub(Tr)}reflect(t){return this.sub(Tr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Tr=new I,rc=new Fe,Jn=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(We.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(We.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=We.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,We):We.fromBufferAttribute(r,a),We.applyMatrix4(t.matrixWorld),this.expandByPoint(We);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),gs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),gs.copy(n.boundingBox)),gs.applyMatrix4(t.matrixWorld),this.union(gs)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,We),We.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Vi),_s.subVectors(this.max,Vi),ri.subVectors(t.a,Vi),ai.subVectors(t.b,Vi),oi.subVectors(t.c,Vi),Mn.subVectors(ai,ri),Sn.subVectors(oi,ai),On.subVectors(ri,oi);let e=[0,-Mn.z,Mn.y,0,-Sn.z,Sn.y,0,-On.z,On.y,Mn.z,0,-Mn.x,Sn.z,0,-Sn.x,On.z,0,-On.x,-Mn.y,Mn.x,0,-Sn.y,Sn.x,0,-On.y,On.x,0];return!Ar(e,ri,ai,oi,_s)||(e=[1,0,0,0,1,0,0,0,1],!Ar(e,ri,ai,oi,_s))?!1:(xs.crossVectors(Mn,Sn),e=[xs.x,xs.y,xs.z],Ar(e,ri,ai,oi,_s))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,We).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(We).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(an[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),an[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),an[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),an[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),an[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),an[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),an[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),an[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(an),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},an=[new I,new I,new I,new I,new I,new I,new I,new I],We=new I,gs=new Jn,ri=new I,ai=new I,oi=new I,Mn=new I,Sn=new I,On=new I,Vi=new I,_s=new I,xs=new I,Bn=new I;function Ar(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Bn.fromArray(i,r);let o=s.x*Math.abs(Bn.x)+s.y*Math.abs(Bn.y)+s.z*Math.abs(Bn.z),c=t.dot(Bn),l=e.dot(Bn),h=n.dot(Bn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Th=new Jn,Hi=new I,Cr=new I,ts=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Th.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hi.subVectors(t,this.center);let e=Hi.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Hi,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Cr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hi.copy(t.center).add(Cr)),this.expandByPoint(Hi.copy(t.center).sub(Cr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},on=new I,Rr=new I,vs=new I,bn=new I,Ir=new I,ys=new I,Pr=new I,$s=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,on)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=on.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(on.copy(this.origin).addScaledVector(this.direction,e),on.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Rr.copy(t).add(e).multiplyScalar(.5),vs.copy(e).sub(t).normalize(),bn.copy(this.origin).sub(Rr);let r=t.distanceTo(e)*.5,a=-this.direction.dot(vs),o=bn.dot(this.direction),c=-bn.dot(vs),l=bn.lengthSq(),h=Math.abs(1-a*a),d,u,p,g;if(h>0)if(d=a*c-o,u=a*o-c,g=r*h,d>=0)if(u>=-g)if(u<=g){let x=1/h;d*=x,u*=x,p=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+u*(u+2*c)+l):u<=g?(d=0,u=Math.min(Math.max(-r,-c),r),p=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Rr).addScaledVector(vs,u),p}intersectSphere(t,e){on.subVectors(t.center,this.origin);let n=on.dot(this.direction),s=on.dot(on)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,on)!==null}intersectTriangle(t,e,n,s,r){Ir.subVectors(e,t),ys.subVectors(n,t),Pr.crossVectors(Ir,ys);let a=this.direction.dot(Pr),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;bn.subVectors(this.origin,t);let c=o*this.direction.dot(ys.crossVectors(bn,ys));if(c<0)return null;let l=o*this.direction.dot(Ir.cross(bn));if(l<0||c+l>a)return null;let h=-o*bn.dot(Pr);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ue=class i{constructor(t,e,n,s,r,a,o,c,l,h,d,u,p,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,d,u,p,g,x,m)}set(t,e,n,s,r,a,o,c,l,h,d,u,p,g,x,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=h,f[10]=d,f[14]=u,f[3]=p,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ci.setFromMatrixColumn(t,0).length(),r=1/ci.setFromMatrixColumn(t,1).length(),a=1/ci.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,p=a*d,g=o*h,x=o*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=p+g*l,e[5]=u-x*l,e[9]=-o*c,e[2]=x-u*l,e[6]=g+p*l,e[10]=a*c}else if(t.order==="YXZ"){let u=c*h,p=c*d,g=l*h,x=l*d;e[0]=u+x*o,e[4]=g*o-p,e[8]=a*l,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=x+u*o,e[10]=a*c}else if(t.order==="ZXY"){let u=c*h,p=c*d,g=l*h,x=l*d;e[0]=u-x*o,e[4]=-a*d,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let u=a*h,p=a*d,g=o*h,x=o*d;e[0]=c*h,e[4]=g*l-p,e[8]=u*l+x,e[1]=c*d,e[5]=x*l+u,e[9]=p*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let u=a*c,p=a*l,g=o*c,x=o*l;e[0]=c*h,e[4]=x-u*d,e[8]=g*d+p,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=p*d+g,e[10]=u-x*d}else if(t.order==="XZY"){let u=a*c,p=a*l,g=o*c,x=o*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+x,e[5]=a*h,e[9]=p*d-g,e[2]=g*d-p,e[6]=o*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ah,t,Ch)}lookAt(t,e,n){let s=this.elements;return De.subVectors(t,e),De.lengthSq()===0&&(De.z=1),De.normalize(),wn.crossVectors(n,De),wn.lengthSq()===0&&(Math.abs(n.z)===1?De.x+=1e-4:De.z+=1e-4,De.normalize(),wn.crossVectors(n,De)),wn.normalize(),Ms.crossVectors(De,wn),s[0]=wn.x,s[4]=Ms.x,s[8]=De.x,s[1]=wn.y,s[5]=Ms.y,s[9]=De.y,s[2]=wn.z,s[6]=Ms.z,s[10]=De.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],p=n[13],g=n[2],x=n[6],m=n[10],f=n[14],T=n[3],b=n[7],M=n[11],O=n[15],R=s[0],C=s[4],U=s[8],w=s[12],v=s[1],A=s[5],Y=s[9],F=s[13],W=s[2],$=s[6],B=s[10],it=s[14],V=s[3],lt=s[7],at=s[11],vt=s[15];return r[0]=a*R+o*v+c*W+l*V,r[4]=a*C+o*A+c*$+l*lt,r[8]=a*U+o*Y+c*B+l*at,r[12]=a*w+o*F+c*it+l*vt,r[1]=h*R+d*v+u*W+p*V,r[5]=h*C+d*A+u*$+p*lt,r[9]=h*U+d*Y+u*B+p*at,r[13]=h*w+d*F+u*it+p*vt,r[2]=g*R+x*v+m*W+f*V,r[6]=g*C+x*A+m*$+f*lt,r[10]=g*U+x*Y+m*B+f*at,r[14]=g*w+x*F+m*it+f*vt,r[3]=T*R+b*v+M*W+O*V,r[7]=T*C+b*A+M*$+O*lt,r[11]=T*U+b*Y+M*B+O*at,r[15]=T*w+b*F+M*it+O*vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],p=t[14],g=t[3],x=t[7],m=t[11],f=t[15];return g*(+r*c*d-s*l*d-r*o*u+n*l*u+s*o*p-n*c*p)+x*(+e*c*p-e*l*u+r*a*u-s*a*p+s*l*h-r*c*h)+m*(+e*l*d-e*o*p-r*a*d+n*a*p+r*o*h-n*l*h)+f*(-s*o*h-e*c*d+e*o*u+s*a*d-n*a*u+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],p=t[11],g=t[12],x=t[13],m=t[14],f=t[15],T=d*m*l-x*u*l+x*c*p-o*m*p-d*c*f+o*u*f,b=g*u*l-h*m*l-g*c*p+a*m*p+h*c*f-a*u*f,M=h*x*l-g*d*l+g*o*p-a*x*p-h*o*f+a*d*f,O=g*d*c-h*x*c-g*o*u+a*x*u+h*o*m-a*d*m,R=e*T+n*b+s*M+r*O;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/R;return t[0]=T*C,t[1]=(x*u*r-d*m*r-x*s*p+n*m*p+d*s*f-n*u*f)*C,t[2]=(o*m*r-x*c*r+x*s*l-n*m*l-o*s*f+n*c*f)*C,t[3]=(d*c*r-o*u*r-d*s*l+n*u*l+o*s*p-n*c*p)*C,t[4]=b*C,t[5]=(h*m*r-g*u*r+g*s*p-e*m*p-h*s*f+e*u*f)*C,t[6]=(g*c*r-a*m*r-g*s*l+e*m*l+a*s*f-e*c*f)*C,t[7]=(a*u*r-h*c*r+h*s*l-e*u*l-a*s*p+e*c*p)*C,t[8]=M*C,t[9]=(g*d*r-h*x*r-g*n*p+e*x*p+h*n*f-e*d*f)*C,t[10]=(a*x*r-g*o*r+g*n*l-e*x*l-a*n*f+e*o*f)*C,t[11]=(h*o*r-a*d*r-h*n*l+e*d*l+a*n*p-e*o*p)*C,t[12]=O*C,t[13]=(h*x*s-g*d*s+g*n*u-e*x*u-h*n*m+e*d*m)*C,t[14]=(g*o*s-a*x*s-g*n*c+e*x*c+a*n*m-e*o*m)*C,t[15]=(a*d*s-h*o*s+h*n*c-e*d*c-a*n*u+e*o*u)*C,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,d=o+o,u=r*l,p=r*h,g=r*d,x=a*h,m=a*d,f=o*d,T=c*l,b=c*h,M=c*d,O=n.x,R=n.y,C=n.z;return s[0]=(1-(x+f))*O,s[1]=(p+M)*O,s[2]=(g-b)*O,s[3]=0,s[4]=(p-M)*R,s[5]=(1-(u+f))*R,s[6]=(m+T)*R,s[7]=0,s[8]=(g+b)*C,s[9]=(m-T)*C,s[10]=(1-(u+x))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ci.set(s[0],s[1],s[2]).length(),a=ci.set(s[4],s[5],s[6]).length(),o=ci.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Xe.copy(this);let l=1/r,h=1/a,d=1/o;return Xe.elements[0]*=l,Xe.elements[1]*=l,Xe.elements[2]*=l,Xe.elements[4]*=h,Xe.elements[5]*=h,Xe.elements[6]*=h,Xe.elements[8]*=d,Xe.elements[9]*=d,Xe.elements[10]*=d,e.setFromRotationMatrix(Xe),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=fn){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),p,g;if(o===fn)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===qs)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=fn){let c=this.elements,l=1/(e-t),h=1/(n-s),d=1/(a-r),u=(e+t)*l,p=(n+s)*h,g,x;if(o===fn)g=(a+r)*d,x=-2*d;else if(o===qs)g=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ci=new I,Xe=new ue,Ah=new I(0,0,0),Ch=new I(1,1,1),wn=new I,Ms=new I,De=new I,ac=new ue,oc=new Fe,nn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(we(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-we(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(we(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-we(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(we(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-we(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ac.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ac,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return oc.setFromEuler(this),this.setFromQuaternion(oc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};nn.DEFAULT_ORDER="XYZ";var es=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Rh=0,cc=new I,li=new Fe,cn=new ue,Ss=new I,Gi=new I,Ih=new I,Ph=new Fe,lc=new I(1,0,0),hc=new I(0,1,0),uc=new I(0,0,1),dc={type:"added"},Lh={type:"removed"},hi={type:"childadded",child:null},Lr={type:"childremoved",child:null},ze=class i extends Ln{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rh++}),this.uuid=Ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new I,e=new nn,n=new Fe,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ue},normalMatrix:{value:new Wt}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new es,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return li.setFromAxisAngle(t,e),this.quaternion.multiply(li),this}rotateOnWorldAxis(t,e){return li.setFromAxisAngle(t,e),this.quaternion.premultiply(li),this}rotateX(t){return this.rotateOnAxis(lc,t)}rotateY(t){return this.rotateOnAxis(hc,t)}rotateZ(t){return this.rotateOnAxis(uc,t)}translateOnAxis(t,e){return cc.copy(t).applyQuaternion(this.quaternion),this.position.add(cc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(lc,t)}translateY(t){return this.translateOnAxis(hc,t)}translateZ(t){return this.translateOnAxis(uc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(cn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ss.copy(t):Ss.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Gi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?cn.lookAt(Gi,Ss,this.up):cn.lookAt(Ss,Gi,this.up),this.quaternion.setFromRotationMatrix(cn),s&&(cn.extractRotation(s.matrixWorld),li.setFromRotationMatrix(cn),this.quaternion.premultiply(li.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(dc),hi.child=t,this.dispatchEvent(hi),hi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Lh),Lr.child=t,this.dispatchEvent(Lr),Lr.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),cn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),cn.multiply(t.parent.matrixWorld)),t.applyMatrix4(cn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(dc),hi.child=t,this.dispatchEvent(hi),hi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gi,t,Ih),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gi,Ph,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};ze.DEFAULT_UP=new I(0,1,0);ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qe=new I,ln=new I,Dr=new I,hn=new I,ui=new I,di=new I,fc=new I,Ur=new I,Nr=new I,Fr=new I,Or=new ae,Br=new ae,zr=new ae,Xn=class i{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),qe.subVectors(t,e),s.cross(qe);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){qe.subVectors(s,e),ln.subVectors(n,e),Dr.subVectors(t,e);let a=qe.dot(qe),o=qe.dot(ln),c=qe.dot(Dr),l=ln.dot(ln),h=ln.dot(Dr),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(l*c-o*h)*u,g=(a*h-o*c)*u;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,hn)===null?!1:hn.x>=0&&hn.y>=0&&hn.x+hn.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,hn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,hn.x),c.addScaledVector(a,hn.y),c.addScaledVector(o,hn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Or.setScalar(0),Br.setScalar(0),zr.setScalar(0),Or.fromBufferAttribute(t,e),Br.fromBufferAttribute(t,n),zr.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Or,r.x),a.addScaledVector(Br,r.y),a.addScaledVector(zr,r.z),a}static isFrontFacing(t,e,n,s){return qe.subVectors(n,e),ln.subVectors(t,e),qe.cross(ln).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qe.subVectors(this.c,this.b),ln.subVectors(this.a,this.b),qe.cross(ln).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ui.subVectors(s,n),di.subVectors(r,n),Ur.subVectors(t,n);let c=ui.dot(Ur),l=di.dot(Ur);if(c<=0&&l<=0)return e.copy(n);Nr.subVectors(t,s);let h=ui.dot(Nr),d=di.dot(Nr);if(h>=0&&d<=h)return e.copy(s);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(ui,a);Fr.subVectors(t,r);let p=ui.dot(Fr),g=di.dot(Fr);if(g>=0&&p<=g)return e.copy(r);let x=p*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(di,o);let m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return fc.subVectors(r,s),o=(d-h)/(d-h+(p-g)),e.copy(s).addScaledVector(fc,o);let f=1/(m+x+u);return a=x*f,o=u*f,e.copy(n).addScaledVector(ui,a).addScaledVector(di,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ml={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},En={h:0,s:0,l:0},bs={h:0,s:0,l:0};function kr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Jt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Jt.workingColorSpace){if(t=vh(t,1),e=we(e,0,1),n=we(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=kr(a,r,t+1/3),this.g=kr(a,r,t),this.b=kr(a,r,t-1/3)}return Jt.toWorkingColorSpace(this,s),this}setStyle(t,e=Pe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pe){let n=ml[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=pn(t.r),this.g=pn(t.g),this.b=pn(t.b),this}copyLinearToSRGB(t){return this.r=Mi(t.r),this.g=Mi(t.g),this.b=Mi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pe){return Jt.fromWorkingColorSpace(be.copy(this),t),Math.round(we(be.r*255,0,255))*65536+Math.round(we(be.g*255,0,255))*256+Math.round(we(be.b*255,0,255))}getHexString(t=Pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.fromWorkingColorSpace(be.copy(this),e);let n=be.r,s=be.g,r=be.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Jt.workingColorSpace){return Jt.fromWorkingColorSpace(be.copy(this),e),t.r=be.r,t.g=be.g,t.b=be.b,t}getStyle(t=Pe){Jt.fromWorkingColorSpace(be.copy(this),t);let e=be.r,n=be.g,s=be.b;return t!==Pe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(En),this.setHSL(En.h+t,En.s+e,En.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(En),t.getHSL(bs);let n=br(En.h,bs.h,e),s=br(En.s,bs.s,e),r=br(En.l,bs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},be=new Kt;Kt.NAMES=ml;var Dh=0,Kn=class extends Ln{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dh++}),this.uuid=Ni(),this.name="",this.blending=vi,this.side=Pn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ea,this.blendDst=na,this.blendEquation=Wn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=bi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ii,this.stencilZFail=ii,this.stencilZPass=ii,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==vi&&(n.blending=this.blending),this.side!==Pn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ea&&(n.blendSrc=this.blendSrc),this.blendDst!==na&&(n.blendDst=this.blendDst),this.blendEquation!==Wn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==bi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ii&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ii&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ii&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},_n=class extends Kn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=tl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var pe=new I,ws=new ht,Ce=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ko,this.updateRanges=[],this.gpuType=dn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ws.fromBufferAttribute(this,e),ws.applyMatrix3(t),this.setXY(e,ws.x,ws.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)pe.fromBufferAttribute(this,e),pe.applyMatrix3(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)pe.fromBufferAttribute(this,e),pe.applyMatrix4(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)pe.fromBufferAttribute(this,e),pe.applyNormalMatrix(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)pe.fromBufferAttribute(this,e),pe.transformDirection(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ki(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ie(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ki(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ki(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ki(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ki(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ie(e,this.array),n=Ie(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ie(e,this.array),n=Ie(n,this.array),s=Ie(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ie(e,this.array),n=Ie(n,this.array),s=Ie(s,this.array),r=Ie(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ko&&(t.usage=this.usage),t}};var Js=class extends Ce{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ks=class extends Ce{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ye=class extends Ce{constructor(t,e,n){super(new Float32Array(t),e,n)}},Uh=0,Be=new ue,Vr=new ze,fi=new I,Ue=new Jn,Wi=new Jn,xe=new I,ke=class i extends Ln{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Uh++}),this.uuid=Ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(pl(t)?Ks:Js)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Wt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Be.makeRotationFromQuaternion(t),this.applyMatrix4(Be),this}rotateX(t){return Be.makeRotationX(t),this.applyMatrix4(Be),this}rotateY(t){return Be.makeRotationY(t),this.applyMatrix4(Be),this}rotateZ(t){return Be.makeRotationZ(t),this.applyMatrix4(Be),this}translate(t,e,n){return Be.makeTranslation(t,e,n),this.applyMatrix4(Be),this}scale(t,e,n){return Be.makeScale(t,e,n),this.applyMatrix4(Be),this}lookAt(t){return Vr.lookAt(t),Vr.updateMatrix(),this.applyMatrix4(Vr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fi).negate(),this.translate(fi.x,fi.y,fi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ye(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ue.setFromBufferAttribute(r),this.morphTargetsRelative?(xe.addVectors(this.boundingBox.min,Ue.min),this.boundingBox.expandByPoint(xe),xe.addVectors(this.boundingBox.max,Ue.max),this.boundingBox.expandByPoint(xe)):(this.boundingBox.expandByPoint(Ue.min),this.boundingBox.expandByPoint(Ue.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ts);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(Ue.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Wi.setFromBufferAttribute(o),this.morphTargetsRelative?(xe.addVectors(Ue.min,Wi.min),Ue.expandByPoint(xe),xe.addVectors(Ue.max,Wi.max),Ue.expandByPoint(xe)):(Ue.expandByPoint(Wi.min),Ue.expandByPoint(Wi.max))}Ue.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)xe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(xe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)xe.fromBufferAttribute(o,l),c&&(fi.fromBufferAttribute(t,l),xe.add(fi)),s=Math.max(s,n.distanceToSquared(xe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ce(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let U=0;U<n.count;U++)o[U]=new I,c[U]=new I;let l=new I,h=new I,d=new I,u=new ht,p=new ht,g=new ht,x=new I,m=new I;function f(U,w,v){l.fromBufferAttribute(n,U),h.fromBufferAttribute(n,w),d.fromBufferAttribute(n,v),u.fromBufferAttribute(r,U),p.fromBufferAttribute(r,w),g.fromBufferAttribute(r,v),h.sub(l),d.sub(l),p.sub(u),g.sub(u);let A=1/(p.x*g.y-g.x*p.y);isFinite(A)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(A),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(A),o[U].add(x),o[w].add(x),o[v].add(x),c[U].add(m),c[w].add(m),c[v].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let U=0,w=T.length;U<w;++U){let v=T[U],A=v.start,Y=v.count;for(let F=A,W=A+Y;F<W;F+=3)f(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let b=new I,M=new I,O=new I,R=new I;function C(U){O.fromBufferAttribute(s,U),R.copy(O);let w=o[U];b.copy(w),b.sub(O.multiplyScalar(O.dot(w))).normalize(),M.crossVectors(R,w);let A=M.dot(c[U])<0?-1:1;a.setXYZW(U,b.x,b.y,b.z,A)}for(let U=0,w=T.length;U<w;++U){let v=T[U],A=v.start,Y=v.count;for(let F=A,W=A+Y;F<W;F+=3)C(t.getX(F+0)),C(t.getX(F+1)),C(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ce(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new I,r=new I,a=new I,o=new I,c=new I,l=new I,h=new I,d=new I;if(t)for(let u=0,p=t.count;u<p;u+=3){let g=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)xe.fromBufferAttribute(t,e),xe.normalize(),t.setXYZ(e,xe.x,xe.y,xe.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h),p=0,g=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?p=c[x]*o.data.stride+o.offset:p=c[x]*h;for(let f=0;f<h;f++)u[g++]=l[p++]}return new Ce(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let u=l[h],p=t(u,n);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let p=l[d];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},pc=new ue,zn=new $s,Es=new ts,mc=new I,Ts=new I,As=new I,Cs=new I,Hr=new I,Rs=new I,gc=new I,Is=new I,jt=class extends ze{constructor(t=new ke,e=new _n){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Rs.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],d=r[c];h!==0&&(Hr.fromBufferAttribute(d,t),a?Rs.addScaledVector(Hr,h):Rs.addScaledVector(Hr.sub(e),h))}e.add(Rs)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Es.copy(n.boundingSphere),Es.applyMatrix4(r),zn.copy(t.ray).recast(t.near),!(Es.containsPoint(zn.origin)===!1&&(zn.intersectSphere(Es,mc)===null||zn.origin.distanceToSquared(mc)>(t.far-t.near)**2))&&(pc.copy(r).invert(),zn.copy(t.ray).applyMatrix4(pc),!(n.boundingBox!==null&&zn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,zn)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let m=u[g],f=a[m.materialIndex],T=Math.max(m.start,p.start),b=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let M=T,O=b;M<O;M+=3){let R=o.getX(M),C=o.getX(M+1),U=o.getX(M+2);s=Ps(this,f,t,n,l,h,d,R,C,U),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let T=o.getX(m),b=o.getX(m+1),M=o.getX(m+2);s=Ps(this,a,t,n,l,h,d,T,b,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let m=u[g],f=a[m.materialIndex],T=Math.max(m.start,p.start),b=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let M=T,O=b;M<O;M+=3){let R=M,C=M+1,U=M+2;s=Ps(this,f,t,n,l,h,d,R,C,U),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let T=m,b=m+1,M=m+2;s=Ps(this,a,t,n,l,h,d,T,b,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Nh(i,t,e,n,s,r,a,o){let c;if(t.side===Te?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Pn,o),c===null)return null;Is.copy(o),Is.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Is);return l<e.near||l>e.far?null:{distance:l,point:Is.clone(),object:i}}function Ps(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,Ts),i.getVertexPosition(c,As),i.getVertexPosition(l,Cs);let h=Nh(i,t,e,n,Ts,As,Cs,gc);if(h){let d=new I;Xn.getBarycoord(gc,Ts,As,Cs,d),s&&(h.uv=Xn.getInterpolatedAttribute(s,o,c,l,d,new ht)),r&&(h.uv1=Xn.getInterpolatedAttribute(r,o,c,l,d,new ht)),a&&(h.normal=Xn.getInterpolatedAttribute(a,o,c,l,d,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new I,materialIndex:0};Xn.getNormal(Ts,As,Cs,u.normal),h.face=u,h.barycoord=d}return h}var xn=class i extends ke{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],u=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ye(l,3)),this.setAttribute("normal",new ye(h,3)),this.setAttribute("uv",new ye(d,2));function g(x,m,f,T,b,M,O,R,C,U,w){let v=M/C,A=O/U,Y=M/2,F=O/2,W=R/2,$=C+1,B=U+1,it=0,V=0,lt=new I;for(let at=0;at<B;at++){let vt=at*A-F;for(let Nt=0;Nt<$;Nt++){let $t=Nt*v-Y;lt[x]=$t*T,lt[m]=vt*b,lt[f]=W,l.push(lt.x,lt.y,lt.z),lt[x]=0,lt[m]=0,lt[f]=R>0?1:-1,h.push(lt.x,lt.y,lt.z),d.push(Nt/C),d.push(1-at/U),it+=1}}for(let at=0;at<U;at++)for(let vt=0;vt<C;vt++){let Nt=u+vt+$*at,$t=u+vt+$*(at+1),q=u+(vt+1)+$*(at+1),st=u+(vt+1)+$*at;c.push(Nt,$t,st),c.push($t,q,st),V+=6}o.addGroup(p,V,w),p+=V,u+=it}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ci(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ae(i){let t={};for(let e=0;e<i.length;e++){let n=Ci(i[e]);for(let s in n)t[s]=n[s]}return t}function Fh(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function gl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}var Oh={clone:Ci,merge:Ae},Bh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,sn=class extends Kn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bh,this.fragmentShader=zh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ci(t.uniforms),this.uniformsGroups=Fh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Qs=class extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=fn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Tn=new I,_c=new ht,xc=new ht,Ee=class extends Qs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ka*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Sr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ka*2*Math.atan(Math.tan(Sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Tn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Tn.x,Tn.y).multiplyScalar(-t/Tn.z),Tn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Tn.x,Tn.y).multiplyScalar(-t/Tn.z)}getViewSize(t,e){return this.getViewBounds(t,_c,xc),e.subVectors(xc,_c)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Sr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},pi=-90,mi=1,Wa=class extends ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ee(pi,mi,t,e);s.layers=this.layers,this.add(s);let r=new Ee(pi,mi,t,e);r.layers=this.layers,this.add(r);let a=new Ee(pi,mi,t,e);a.layers=this.layers,this.add(a);let o=new Ee(pi,mi,t,e);o.layers=this.layers,this.add(o);let c=new Ee(pi,mi,t,e);c.layers=this.layers,this.add(c);let l=new Ee(pi,mi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===qs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,u,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},js=class extends Ne{constructor(t,e,n,s,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:wi,super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Xa=class extends gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new js(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:tn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xn(5,5,5),r=new sn({name:"CubemapFromEquirect",uniforms:Ci(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Te,blending:Cn});r.uniforms.tEquirect.value=e;let a=new jt(s,r),o=e.minFilter;return e.minFilter===Zn&&(e.minFilter=tn),new Wa(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Gr=new I,kh=new I,Vh=new Wt,Ye=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Gr.subVectors(n,e).cross(kh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Gr),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Vh.getNormalMatrix(t),s=this.coplanarPoint(Gr).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},kn=new ts,Ls=new I,ns=class{constructor(t=new Ye,e=new Ye,n=new Ye,s=new Ye,r=new Ye,a=new Ye){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=fn){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],d=s[6],u=s[7],p=s[8],g=s[9],x=s[10],m=s[11],f=s[12],T=s[13],b=s[14],M=s[15];if(n[0].setComponents(c-r,u-l,m-p,M-f).normalize(),n[1].setComponents(c+r,u+l,m+p,M+f).normalize(),n[2].setComponents(c+a,u+h,m+g,M+T).normalize(),n[3].setComponents(c-a,u-h,m-g,M-T).normalize(),n[4].setComponents(c-o,u-d,m-x,M-b).normalize(),e===fn)n[5].setComponents(c+o,u+d,m+x,M+b).normalize();else if(e===qs)n[5].setComponents(o,d,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),kn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),kn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(kn)}intersectsSprite(t){return kn.center.set(0,0,0),kn.radius=.7071067811865476,kn.applyMatrix4(t.matrixWorld),this.intersectsSphere(kn)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ls.x=s.normal.x>0?t.max.x:t.min.x,Ls.y=s.normal.y>0?t.max.y:t.min.y,Ls.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ls)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function _l(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Hh(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,d=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){let h=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,h);else{d.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<d.length;p++){let g=d[u],x=d[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,d[u]=x)}d.length=u+1;for(let p=0,g=d.length;p<g;p++){let x=d[p];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var tr=class i extends ke{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,d=t/o,u=e/c,p=[],g=[],x=[],m=[];for(let f=0;f<h;f++){let T=f*u-a;for(let b=0;b<l;b++){let M=b*d-r;g.push(M,-T,0),x.push(0,0,1),m.push(b/o),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let T=0;T<o;T++){let b=T+l*f,M=T+l*(f+1),O=T+1+l*(f+1),R=T+1+l*f;p.push(b,M,R),p.push(M,O,R)}this.setIndex(p),this.setAttribute("position",new ye(g,3)),this.setAttribute("normal",new ye(x,3)),this.setAttribute("uv",new ye(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Gh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wh=`#ifdef USE_ALPHAHASH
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
#endif`,Xh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$h=`#ifdef USE_AOMAP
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
#endif`,Jh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kh=`#ifdef USE_BATCHING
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
#endif`,Qh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,eu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nu=`#ifdef USE_IRIDESCENCE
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
#endif`,iu=`#ifdef USE_BUMPMAP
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
#endif`,su=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ru=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,au=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ou=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,lu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,hu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,uu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,du=`#define PI 3.141592653589793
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
} // validated`,fu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,pu=`vec3 transformedNormal = objectNormal;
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
#endif`,mu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_u=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vu="gl_FragColor = linearToOutputTexel( gl_FragColor );",yu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mu=`#ifdef USE_ENVMAP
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
#endif`,Su=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,bu=`#ifdef USE_ENVMAP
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
#endif`,wu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Eu=`#ifdef USE_ENVMAP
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
#endif`,Tu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Au=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ru=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Iu=`#ifdef USE_GRADIENTMAP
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
}`,Pu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Du=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Uu=`uniform bool receiveShadow;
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
#endif`,Nu=`#ifdef USE_ENVMAP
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
#endif`,Fu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ou=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ku=`PhysicalMaterial material;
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
#endif`,Vu=`struct PhysicalMaterial {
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
}`,Hu=`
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
#endif`,Gu=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xu=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qu=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yu=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zu=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$u=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ju=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ku=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qu=`#if defined( USE_POINTS_UV )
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
#endif`,ju=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,td=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ed=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,id=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sd=`#ifdef USE_MORPHTARGETS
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
#endif`,rd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ad=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,od=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ld=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ud=`#ifdef USE_NORMALMAP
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
#endif`,dd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,md=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_d=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Md=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,Ed=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Td=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ad=`float getShadowMask() {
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
}`,Cd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rd=`#ifdef USE_SKINNING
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
#endif`,Id=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pd=`#ifdef USE_SKINNING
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
#endif`,Ld=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ud=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Nd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fd=`#ifdef USE_TRANSMISSION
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
#endif`,Od=`#ifdef USE_TRANSMISSION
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
#endif`,Bd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gd=`uniform sampler2D t2D;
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
}`,Wd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,qd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zd=`#include <common>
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
}`,$d=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Jd=`#define DISTANCE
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
}`,Kd=`#define DISTANCE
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
}`,Qd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tf=`uniform float scale;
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
}`,ef=`uniform vec3 diffuse;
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
}`,nf=`#include <common>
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
}`,sf=`uniform vec3 diffuse;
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
}`,rf=`#define LAMBERT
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
}`,af=`#define LAMBERT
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
}`,of=`#define MATCAP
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
}`,cf=`#define MATCAP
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
}`,lf=`#define NORMAL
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
}`,hf=`#define NORMAL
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
}`,uf=`#define PHONG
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
}`,df=`#define PHONG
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
}`,ff=`#define STANDARD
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
}`,pf=`#define STANDARD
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
}`,mf=`#define TOON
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
}`,gf=`#define TOON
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
}`,_f=`uniform float size;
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
}`,xf=`uniform vec3 diffuse;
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
}`,vf=`#include <common>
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
}`,yf=`uniform vec3 color;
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
}`,Mf=`uniform float rotation;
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
}`,Sf=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:Gh,alphahash_pars_fragment:Wh,alphamap_fragment:Xh,alphamap_pars_fragment:qh,alphatest_fragment:Yh,alphatest_pars_fragment:Zh,aomap_fragment:$h,aomap_pars_fragment:Jh,batching_pars_vertex:Kh,batching_vertex:Qh,begin_vertex:jh,beginnormal_vertex:tu,bsdfs:eu,iridescence_fragment:nu,bumpmap_pars_fragment:iu,clipping_planes_fragment:su,clipping_planes_pars_fragment:ru,clipping_planes_pars_vertex:au,clipping_planes_vertex:ou,color_fragment:cu,color_pars_fragment:lu,color_pars_vertex:hu,color_vertex:uu,common:du,cube_uv_reflection_fragment:fu,defaultnormal_vertex:pu,displacementmap_pars_vertex:mu,displacementmap_vertex:gu,emissivemap_fragment:_u,emissivemap_pars_fragment:xu,colorspace_fragment:vu,colorspace_pars_fragment:yu,envmap_fragment:Mu,envmap_common_pars_fragment:Su,envmap_pars_fragment:bu,envmap_pars_vertex:wu,envmap_physical_pars_fragment:Nu,envmap_vertex:Eu,fog_vertex:Tu,fog_pars_vertex:Au,fog_fragment:Cu,fog_pars_fragment:Ru,gradientmap_pars_fragment:Iu,lightmap_pars_fragment:Pu,lights_lambert_fragment:Lu,lights_lambert_pars_fragment:Du,lights_pars_begin:Uu,lights_toon_fragment:Fu,lights_toon_pars_fragment:Ou,lights_phong_fragment:Bu,lights_phong_pars_fragment:zu,lights_physical_fragment:ku,lights_physical_pars_fragment:Vu,lights_fragment_begin:Hu,lights_fragment_maps:Gu,lights_fragment_end:Wu,logdepthbuf_fragment:Xu,logdepthbuf_pars_fragment:qu,logdepthbuf_pars_vertex:Yu,logdepthbuf_vertex:Zu,map_fragment:$u,map_pars_fragment:Ju,map_particle_fragment:Ku,map_particle_pars_fragment:Qu,metalnessmap_fragment:ju,metalnessmap_pars_fragment:td,morphinstance_vertex:ed,morphcolor_vertex:nd,morphnormal_vertex:id,morphtarget_pars_vertex:sd,morphtarget_vertex:rd,normal_fragment_begin:ad,normal_fragment_maps:od,normal_pars_fragment:cd,normal_pars_vertex:ld,normal_vertex:hd,normalmap_pars_fragment:ud,clearcoat_normal_fragment_begin:dd,clearcoat_normal_fragment_maps:fd,clearcoat_pars_fragment:pd,iridescence_pars_fragment:md,opaque_fragment:gd,packing:_d,premultiplied_alpha_fragment:xd,project_vertex:vd,dithering_fragment:yd,dithering_pars_fragment:Md,roughnessmap_fragment:Sd,roughnessmap_pars_fragment:bd,shadowmap_pars_fragment:wd,shadowmap_pars_vertex:Ed,shadowmap_vertex:Td,shadowmask_pars_fragment:Ad,skinbase_vertex:Cd,skinning_pars_vertex:Rd,skinning_vertex:Id,skinnormal_vertex:Pd,specularmap_fragment:Ld,specularmap_pars_fragment:Dd,tonemapping_fragment:Ud,tonemapping_pars_fragment:Nd,transmission_fragment:Fd,transmission_pars_fragment:Od,uv_pars_fragment:Bd,uv_pars_vertex:zd,uv_vertex:kd,worldpos_vertex:Vd,background_vert:Hd,background_frag:Gd,backgroundCube_vert:Wd,backgroundCube_frag:Xd,cube_vert:qd,cube_frag:Yd,depth_vert:Zd,depth_frag:$d,distanceRGBA_vert:Jd,distanceRGBA_frag:Kd,equirect_vert:Qd,equirect_frag:jd,linedashed_vert:tf,linedashed_frag:ef,meshbasic_vert:nf,meshbasic_frag:sf,meshlambert_vert:rf,meshlambert_frag:af,meshmatcap_vert:of,meshmatcap_frag:cf,meshnormal_vert:lf,meshnormal_frag:hf,meshphong_vert:uf,meshphong_frag:df,meshphysical_vert:ff,meshphysical_frag:pf,meshtoon_vert:mf,meshtoon_frag:gf,points_vert:_f,points_frag:xf,shadow_vert:vf,shadow_frag:yf,sprite_vert:Mf,sprite_frag:Sf},pt={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},je={basic:{uniforms:Ae([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:Ae([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:Ae([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:Ae([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:Ae([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:Ae([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:Ae([pt.points,pt.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:Ae([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:Ae([pt.common,pt.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:Ae([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:Ae([pt.sprite,pt.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distanceRGBA:{uniforms:Ae([pt.common,pt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distanceRGBA_vert,fragmentShader:Xt.distanceRGBA_frag},shadow:{uniforms:Ae([pt.lights,pt.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};je.physical={uniforms:Ae([je.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};var Ds={r:0,b:0,g:0},Vn=new nn,bf=new ue;function wf(i,t,e,n,s,r,a){let o=new Kt(0),c=r===!0?0:1,l,h,d=null,u=0,p=null;function g(T){let b=T.isScene===!0?T.background:null;return b&&b.isTexture&&(b=(T.backgroundBlurriness>0?e:t).get(b)),b}function x(T){let b=!1,M=g(T);M===null?f(o,c):M&&M.isColor&&(f(M,1),b=!0);let O=i.xr.getEnvironmentBlendMode();O==="additive"?n.buffers.color.setClear(0,0,0,1,a):O==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(T,b){let M=g(b);M&&(M.isCubeTexture||M.mapping===fr)?(h===void 0&&(h=new jt(new xn(1,1,1),new sn({name:"BackgroundCubeMaterial",uniforms:Ci(je.backgroundCube.uniforms),vertexShader:je.backgroundCube.vertexShader,fragmentShader:je.backgroundCube.fragmentShader,side:Te,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(O,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Vn.copy(b.backgroundRotation),Vn.x*=-1,Vn.y*=-1,Vn.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Vn.y*=-1,Vn.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(bf.makeRotationFromEuler(Vn)),h.material.toneMapped=Jt.getTransfer(M.colorSpace)!==re,(d!==M||u!==M.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,d=M,u=M.version,p=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new jt(new tr(2,2),new sn({name:"BackgroundMaterial",uniforms:Ci(je.background.uniforms),vertexShader:je.background.vertexShader,fragmentShader:je.background.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Jt.getTransfer(M.colorSpace)!==re,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||u!==M.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,d=M,u=M.version,p=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function f(T,b){T.getRGB(Ds,gl(i)),n.buffers.color.setClear(Ds.r,Ds.g,Ds.b,b,a)}return{getClearColor:function(){return o},setClearColor:function(T,b=1){o.set(T),c=b,f(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(T){c=T,f(o,c)},render:x,addToRenderList:m}}function Ef(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(v,A,Y,F,W){let $=!1,B=d(F,Y,A);r!==B&&(r=B,l(r.object)),$=p(v,F,Y,W),$&&g(v,F,Y,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,M(v,A,Y,F),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function c(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function d(v,A,Y){let F=Y.wireframe===!0,W=n[v.id];W===void 0&&(W={},n[v.id]=W);let $=W[A.id];$===void 0&&($={},W[A.id]=$);let B=$[F];return B===void 0&&(B=u(c()),$[F]=B),B}function u(v){let A=[],Y=[],F=[];for(let W=0;W<e;W++)A[W]=0,Y[W]=0,F[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:Y,attributeDivisors:F,object:v,attributes:{},index:null}}function p(v,A,Y,F){let W=r.attributes,$=A.attributes,B=0,it=Y.getAttributes();for(let V in it)if(it[V].location>=0){let at=W[V],vt=$[V];if(vt===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(vt=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(vt=v.instanceColor)),at===void 0||at.attribute!==vt||vt&&at.data!==vt.data)return!0;B++}return r.attributesNum!==B||r.index!==F}function g(v,A,Y,F){let W={},$=A.attributes,B=0,it=Y.getAttributes();for(let V in it)if(it[V].location>=0){let at=$[V];at===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(at=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(at=v.instanceColor));let vt={};vt.attribute=at,at&&at.data&&(vt.data=at.data),W[V]=vt,B++}r.attributes=W,r.attributesNum=B,r.index=F}function x(){let v=r.newAttributes;for(let A=0,Y=v.length;A<Y;A++)v[A]=0}function m(v){f(v,0)}function f(v,A){let Y=r.newAttributes,F=r.enabledAttributes,W=r.attributeDivisors;Y[v]=1,F[v]===0&&(i.enableVertexAttribArray(v),F[v]=1),W[v]!==A&&(i.vertexAttribDivisor(v,A),W[v]=A)}function T(){let v=r.newAttributes,A=r.enabledAttributes;for(let Y=0,F=A.length;Y<F;Y++)A[Y]!==v[Y]&&(i.disableVertexAttribArray(Y),A[Y]=0)}function b(v,A,Y,F,W,$,B){B===!0?i.vertexAttribIPointer(v,A,Y,W,$):i.vertexAttribPointer(v,A,Y,F,W,$)}function M(v,A,Y,F){x();let W=F.attributes,$=Y.getAttributes(),B=A.defaultAttributeValues;for(let it in $){let V=$[it];if(V.location>=0){let lt=W[it];if(lt===void 0&&(it==="instanceMatrix"&&v.instanceMatrix&&(lt=v.instanceMatrix),it==="instanceColor"&&v.instanceColor&&(lt=v.instanceColor)),lt!==void 0){let at=lt.normalized,vt=lt.itemSize,Nt=t.get(lt);if(Nt===void 0)continue;let $t=Nt.buffer,q=Nt.type,st=Nt.bytesPerElement,gt=q===i.INT||q===i.UNSIGNED_INT||lt.gpuType===Co;if(lt.isInterleavedBufferAttribute){let rt=lt.data,It=rt.stride,Ut=lt.offset;if(rt.isInstancedInterleavedBuffer){for(let Pt=0;Pt<V.locationSize;Pt++)f(V.location+Pt,rt.meshPerAttribute);v.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Pt=0;Pt<V.locationSize;Pt++)m(V.location+Pt);i.bindBuffer(i.ARRAY_BUFFER,$t);for(let Pt=0;Pt<V.locationSize;Pt++)b(V.location+Pt,vt/V.locationSize,q,at,It*st,(Ut+vt/V.locationSize*Pt)*st,gt)}else{if(lt.isInstancedBufferAttribute){for(let rt=0;rt<V.locationSize;rt++)f(V.location+rt,lt.meshPerAttribute);v.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let rt=0;rt<V.locationSize;rt++)m(V.location+rt);i.bindBuffer(i.ARRAY_BUFFER,$t);for(let rt=0;rt<V.locationSize;rt++)b(V.location+rt,vt/V.locationSize,q,at,vt*st,vt/V.locationSize*rt*st,gt)}}else if(B!==void 0){let at=B[it];if(at!==void 0)switch(at.length){case 2:i.vertexAttrib2fv(V.location,at);break;case 3:i.vertexAttrib3fv(V.location,at);break;case 4:i.vertexAttrib4fv(V.location,at);break;default:i.vertexAttrib1fv(V.location,at)}}}}T()}function O(){U();for(let v in n){let A=n[v];for(let Y in A){let F=A[Y];for(let W in F)h(F[W].object),delete F[W];delete A[Y]}delete n[v]}}function R(v){if(n[v.id]===void 0)return;let A=n[v.id];for(let Y in A){let F=A[Y];for(let W in F)h(F[W].object),delete F[W];delete A[Y]}delete n[v.id]}function C(v){for(let A in n){let Y=n[A];if(Y[v.id]===void 0)continue;let F=Y[v.id];for(let W in F)h(F[W].object),delete F[W];delete Y[v.id]}}function U(){w(),a=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:w,dispose:O,releaseStatesOfGeometry:R,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:m,disableUnusedAttributes:T}}function Tf(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function o(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let p=0;for(let g=0;g<d;g++)p+=h[g];e.update(p,n,1)}function c(l,h,d,u){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)a(l[g],h[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,d);let g=0;for(let x=0;x<d;x++)g+=h[x]*u[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Af(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==$e&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let U=C===hs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==mn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==dn&&!U)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),O=g>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:T,maxVaryings:b,maxFragmentUniforms:M,vertexTextures:O,maxSamples:R}}function Cf(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Ye,o=new Wt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||n!==0||s;return s=u,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,p){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,f=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let T=r?0:n,b=T*4,M=f.clippingState||null;c.value=M,M=h(g,u,b,p);for(let O=0;O!==b;++O)M[O]=e[O];f.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=T}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,p,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let f=p+x*4,T=u.matrixWorldInverse;o.getNormalMatrix(T),(m===null||m.length<f)&&(m=new Float32Array(f));for(let b=0,M=p;b!==x;++b,M+=4)a.copy(d[b]).applyMatrix4(T,o),a.normal.toArray(m,M),m[M+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Rf(i){let t=new WeakMap;function e(a,o){return o===ha?a.mapping=wi:o===ua&&(a.mapping=Ei),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===ha||o===ua)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Xa(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var qa=class extends Qs{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},_i=4,vc=[.125,.215,.35,.446,.526,.582],qn=20,Wr=new qa,yc=new Kt,Xr=null,qr=0,Yr=0,Zr=!1,Gn=(1+Math.sqrt(5))/2,gi=1/Gn,Mc=[new I(-Gn,gi,0),new I(Gn,gi,0),new I(-gi,0,Gn),new I(gi,0,Gn),new I(0,Gn,-gi),new I(0,Gn,gi),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],Ri=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Xr=this._renderer.getRenderTarget(),qr=this._renderer.getActiveCubeFace(),Yr=this._renderer.getActiveMipmapLevel(),Zr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Xr,qr,Yr),this._renderer.xr.enabled=Zr,t.scissorTest=!1,Us(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===wi||t.mapping===Ei?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Xr=this._renderer.getRenderTarget(),qr=this._renderer.getActiveCubeFace(),Yr=this._renderer.getActiveMipmapLevel(),Zr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:tn,minFilter:tn,generateMipmaps:!1,type:hs,format:$e,colorSpace:Ui,depthBuffer:!1},s=Sc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sc(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=If(r)),this._blurMaterial=Pf(r,t,e)}return s}_compileMaterial(t){let e=new jt(this._lodPlanes[0],t);this._renderer.compile(e,Wr)}_sceneToCubeUV(t,e,n,s){let o=new Ee(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(yc),h.toneMapping=Rn,h.autoClear=!1;let p=new _n({name:"PMREM.Background",side:Te,depthWrite:!1,depthTest:!1}),g=new jt(new xn,p),x=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,x=!0):(p.color.copy(yc),x=!0);for(let f=0;f<6;f++){let T=f%3;T===0?(o.up.set(0,c[f],0),o.lookAt(l[f],0,0)):T===1?(o.up.set(0,0,c[f]),o.lookAt(0,l[f],0)):(o.up.set(0,c[f],0),o.lookAt(0,0,l[f]));let b=this._cubeSize;Us(s,T*b,f>2?b:0,b,b),h.setRenderTarget(s),x&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===wi||t.mapping===Ei;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=wc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bc());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new jt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;Us(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Wr)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Mc[(s-r-1)%Mc.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new jt(this._lodPlanes[s],l),u=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*qn-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):qn;m>qn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${qn}`);let f=[],T=0;for(let C=0;C<qn;++C){let U=C/x,w=Math.exp(-U*U/2);f.push(w),C===0?T+=w:C<m&&(T+=2*w)}for(let C=0;C<f.length;C++)f[C]=f[C]/T;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=f,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:b}=this;u.dTheta.value=g,u.mipInt.value=b-n;let M=this._sizeLods[s],O=3*M*(s>b-_i?s-b+_i:0),R=4*(this._cubeSize-M);Us(e,O,R,3*M,2*M),c.setRenderTarget(e),c.render(d,Wr)}};function If(i){let t=[],e=[],n=[],s=i,r=i-_i+1+vc.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-_i?c=vc[a-i+_i-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,g=6,x=3,m=2,f=1,T=new Float32Array(x*g*p),b=new Float32Array(m*g*p),M=new Float32Array(f*g*p);for(let R=0;R<p;R++){let C=R%3*2/3-1,U=R>2?0:-1,w=[C,U,0,C+2/3,U,0,C+2/3,U+1,0,C,U,0,C+2/3,U+1,0,C,U+1,0];T.set(w,x*g*R),b.set(u,m*g*R);let v=[R,R,R,R,R,R];M.set(v,f*g*R)}let O=new ke;O.setAttribute("position",new Ce(T,x)),O.setAttribute("uv",new Ce(b,m)),O.setAttribute("faceIndex",new Ce(M,f)),t.push(O),s>_i&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Sc(i,t,e){let n=new gn(i,t,e);return n.texture.mapping=fr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Us(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Pf(i,t,e){let n=new Float32Array(qn),s=new I(0,1,0);return new sn({name:"SphericalGaussianBlur",defines:{n:qn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Uo(),fragmentShader:`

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
		`,blending:Cn,depthTest:!1,depthWrite:!1})}function bc(){return new sn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uo(),fragmentShader:`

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
		`,blending:Cn,depthTest:!1,depthWrite:!1})}function wc(){return new sn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Cn,depthTest:!1,depthWrite:!1})}function Uo(){return`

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
	`}function Lf(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===ha||c===ua,h=c===wi||c===Ei;if(l||h){let d=t.get(o),u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new Ri(i)),d=l?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let p=o.image;return l&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Ri(i)),d=l?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Df(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&qi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Uf(i,t,e,n){let s={},r=new WeakMap;function a(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);for(let g in u.morphAttributes){let x=u.morphAttributes[g];for(let m=0,f=x.length;m<f;m++)t.remove(x[m])}u.removeEventListener("dispose",a),delete s[u.id];let p=r.get(u);p&&(t.remove(p),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function c(d){let u=d.attributes;for(let g in u)t.update(u[g],i.ARRAY_BUFFER);let p=d.morphAttributes;for(let g in p){let x=p[g];for(let m=0,f=x.length;m<f;m++)t.update(x[m],i.ARRAY_BUFFER)}}function l(d){let u=[],p=d.index,g=d.attributes.position,x=0;if(p!==null){let T=p.array;x=p.version;for(let b=0,M=T.length;b<M;b+=3){let O=T[b+0],R=T[b+1],C=T[b+2];u.push(O,R,R,C,C,O)}}else if(g!==void 0){let T=g.array;x=g.version;for(let b=0,M=T.length/3-1;b<M;b+=3){let O=b+0,R=b+1,C=b+2;u.push(O,R,R,C,C,O)}}else return;let m=new(pl(u)?Ks:Js)(u,1);m.version=x;let f=r.get(d);f&&t.remove(f),r.set(d,m)}function h(d){let u=r.get(d);if(u){let p=d.index;p!==null&&u.version<p.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:h}}function Nf(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,p){i.drawElements(n,p,r,u*a),e.update(p,n,1)}function l(u,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,u*a,g),e.update(p,n,g))}function h(u,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,n,1)}function d(u,p,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<u.length;f++)l(u[f]/a,p[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,u,0,x,0,g);let f=0;for(let T=0;T<g;T++)f+=p[T]*x[T];e.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Ff(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Of(i,t,e){let n=new WeakMap,s=new ae;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let w=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],b=0;p===!0&&(b=1),g===!0&&(b=2),x===!0&&(b=3);let M=o.attributes.position.count*b,O=1;M>t.maxTextureSize&&(O=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let R=new Float32Array(M*O*4*d),C=new Zs(R,M,O,d);C.type=dn,C.needsUpdate=!0;let U=b*4;for(let v=0;v<d;v++){let A=m[v],Y=f[v],F=T[v],W=M*O*4*v;for(let $=0;$<A.count;$++){let B=$*U;p===!0&&(s.fromBufferAttribute(A,$),R[W+B+0]=s.x,R[W+B+1]=s.y,R[W+B+2]=s.z,R[W+B+3]=0),g===!0&&(s.fromBufferAttribute(Y,$),R[W+B+4]=s.x,R[W+B+5]=s.y,R[W+B+6]=s.z,R[W+B+7]=0),x===!0&&(s.fromBufferAttribute(F,$),R[W+B+8]=s.x,R[W+B+9]=s.y,R[W+B+10]=s.z,R[W+B+11]=F.itemSize===4?s.w:1)}}u={count:d,texture:C,size:new ht(M,O)},n.set(o,u),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Bf(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return d}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var er=class extends Ne{constructor(t,e,n,s,r,a,o,c,l,h=yi){if(h!==yi&&h!==Ai)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===yi&&(n=$n),n===void 0&&h===Ai&&(n=Ti),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Je,this.minFilter=c!==void 0?c:Je,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},xl=new Ne,Ec=new er(1,1),vl=new Zs,yl=new Ga,Ml=new js,Tc=[],Ac=[],Cc=new Float32Array(16),Rc=new Float32Array(9),Ic=new Float32Array(4);function Fi(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Tc[s];if(r===void 0&&(r=new Float32Array(s),Tc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function me(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ge(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function mr(i,t){let e=Ac[t];e===void 0&&(e=new Int32Array(t),Ac[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function zf(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function kf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(me(e,t))return;i.uniform2fv(this.addr,t),ge(e,t)}}function Vf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(me(e,t))return;i.uniform3fv(this.addr,t),ge(e,t)}}function Hf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(me(e,t))return;i.uniform4fv(this.addr,t),ge(e,t)}}function Gf(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(me(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ge(e,t)}else{if(me(e,n))return;Ic.set(n),i.uniformMatrix2fv(this.addr,!1,Ic),ge(e,n)}}function Wf(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(me(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ge(e,t)}else{if(me(e,n))return;Rc.set(n),i.uniformMatrix3fv(this.addr,!1,Rc),ge(e,n)}}function Xf(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(me(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ge(e,t)}else{if(me(e,n))return;Cc.set(n),i.uniformMatrix4fv(this.addr,!1,Cc),ge(e,n)}}function qf(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Yf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(me(e,t))return;i.uniform2iv(this.addr,t),ge(e,t)}}function Zf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(me(e,t))return;i.uniform3iv(this.addr,t),ge(e,t)}}function $f(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(me(e,t))return;i.uniform4iv(this.addr,t),ge(e,t)}}function Jf(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Kf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(me(e,t))return;i.uniform2uiv(this.addr,t),ge(e,t)}}function Qf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(me(e,t))return;i.uniform3uiv(this.addr,t),ge(e,t)}}function jf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(me(e,t))return;i.uniform4uiv(this.addr,t),ge(e,t)}}function tp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ec.compareFunction=fl,r=Ec):r=xl,e.setTexture2D(t||r,s)}function ep(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||yl,s)}function np(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Ml,s)}function ip(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||vl,s)}function sp(i){switch(i){case 5126:return zf;case 35664:return kf;case 35665:return Vf;case 35666:return Hf;case 35674:return Gf;case 35675:return Wf;case 35676:return Xf;case 5124:case 35670:return qf;case 35667:case 35671:return Yf;case 35668:case 35672:return Zf;case 35669:case 35673:return $f;case 5125:return Jf;case 36294:return Kf;case 36295:return Qf;case 36296:return jf;case 35678:case 36198:case 36298:case 36306:case 35682:return tp;case 35679:case 36299:case 36307:return ep;case 35680:case 36300:case 36308:case 36293:return np;case 36289:case 36303:case 36311:case 36292:return ip}}function rp(i,t){i.uniform1fv(this.addr,t)}function ap(i,t){let e=Fi(t,this.size,2);i.uniform2fv(this.addr,e)}function op(i,t){let e=Fi(t,this.size,3);i.uniform3fv(this.addr,e)}function cp(i,t){let e=Fi(t,this.size,4);i.uniform4fv(this.addr,e)}function lp(i,t){let e=Fi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function hp(i,t){let e=Fi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function up(i,t){let e=Fi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function dp(i,t){i.uniform1iv(this.addr,t)}function fp(i,t){i.uniform2iv(this.addr,t)}function pp(i,t){i.uniform3iv(this.addr,t)}function mp(i,t){i.uniform4iv(this.addr,t)}function gp(i,t){i.uniform1uiv(this.addr,t)}function _p(i,t){i.uniform2uiv(this.addr,t)}function xp(i,t){i.uniform3uiv(this.addr,t)}function vp(i,t){i.uniform4uiv(this.addr,t)}function yp(i,t,e){let n=this.cache,s=t.length,r=mr(e,s);me(n,r)||(i.uniform1iv(this.addr,r),ge(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||xl,r[a])}function Mp(i,t,e){let n=this.cache,s=t.length,r=mr(e,s);me(n,r)||(i.uniform1iv(this.addr,r),ge(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||yl,r[a])}function Sp(i,t,e){let n=this.cache,s=t.length,r=mr(e,s);me(n,r)||(i.uniform1iv(this.addr,r),ge(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Ml,r[a])}function bp(i,t,e){let n=this.cache,s=t.length,r=mr(e,s);me(n,r)||(i.uniform1iv(this.addr,r),ge(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||vl,r[a])}function wp(i){switch(i){case 5126:return rp;case 35664:return ap;case 35665:return op;case 35666:return cp;case 35674:return lp;case 35675:return hp;case 35676:return up;case 5124:case 35670:return dp;case 35667:case 35671:return fp;case 35668:case 35672:return pp;case 35669:case 35673:return mp;case 5125:return gp;case 36294:return _p;case 36295:return xp;case 36296:return vp;case 35678:case 36198:case 36298:case 36306:case 35682:return yp;case 35679:case 36299:case 36307:return Mp;case 35680:case 36300:case 36308:case 36293:return Sp;case 36289:case 36303:case 36311:case 36292:return bp}}var Ya=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=sp(e.type)}},Za=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=wp(e.type)}},$a=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},$r=/(\w+)(\])?(\[|\.)?/g;function Pc(i,t){i.seq.push(t),i.map[t.id]=t}function Ep(i,t,e){let n=i.name,s=n.length;for($r.lastIndex=0;;){let r=$r.exec(n),a=$r.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Pc(e,l===void 0?new Ya(o,i,t):new Za(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new $a(o),Pc(e,d)),e=d}}}var Si=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Ep(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Lc(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Tp=37297,Ap=0;function Cp(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Dc=new Wt;function Rp(i){Jt._getMatrix(Dc,Jt.workingColorSpace,i);let t=`mat3( ${Dc.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(i)){case pr:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Uc(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Cp(i.getShaderSource(t),a)}else return s}function Ip(i,t){let e=Rp(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Pp(i,t){let e;switch(t){case eh:e="Linear";break;case nh:e="Reinhard";break;case ih:e="Cineon";break;case sh:e="ACESFilmic";break;case ah:e="AgX";break;case oh:e="Neutral";break;case rh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ns=new I;function Lp(){Jt.getLuminanceCoefficients(Ns);let i=Ns.x.toFixed(4),t=Ns.y.toFixed(4),e=Ns.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yi).join(`
`)}function Up(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Np(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Yi(i){return i!==""}function Nc(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Fc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Fp=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ja(i){return i.replace(Fp,Bp)}var Op=new Map;function Bp(i,t){let e=Xt[t];if(e===void 0){let n=Op.get(t);if(n!==void 0)e=Xt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ja(e)}var zp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Oc(i){return i.replace(zp,kp)}function kp(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Vp(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===jc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ul?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===un&&(t="SHADOWMAP_TYPE_VSM"),t}function Hp(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case wi:case Ei:t="ENVMAP_TYPE_CUBE";break;case fr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Gp(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ei:t="ENVMAP_MODE_REFRACTION";break}return t}function Wp(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case tl:t="ENVMAP_BLENDING_MULTIPLY";break;case jl:t="ENVMAP_BLENDING_MIX";break;case th:t="ENVMAP_BLENDING_ADD";break}return t}function Xp(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function qp(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Vp(e),l=Hp(e),h=Gp(e),d=Wp(e),u=Xp(e),p=Dp(e),g=Up(r),x=s.createProgram(),m,f,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Yi).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Yi).join(`
`),f.length>0&&(f+=`
`)):(m=[Bc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yi).join(`
`),f=[Bc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Rn?"#define TONE_MAPPING":"",e.toneMapping!==Rn?Xt.tonemapping_pars_fragment:"",e.toneMapping!==Rn?Pp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,Ip("linearToOutputTexel",e.outputColorSpace),Lp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Yi).join(`
`)),a=Ja(a),a=Nc(a,e),a=Fc(a,e),o=Ja(o),o=Nc(o,e),o=Fc(o,e),a=Oc(a),o=Oc(o),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===Qo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Qo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let b=T+m+a,M=T+f+o,O=Lc(s,s.VERTEX_SHADER,b),R=Lc(s,s.FRAGMENT_SHADER,M);s.attachShader(x,O),s.attachShader(x,R),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(A){if(i.debug.checkShaderErrors){let Y=s.getProgramInfoLog(x).trim(),F=s.getShaderInfoLog(O).trim(),W=s.getShaderInfoLog(R).trim(),$=!0,B=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,O,R);else{let it=Uc(s,O,"vertex"),V=Uc(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+Y+`
`+it+`
`+V)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(F===""||W==="")&&(B=!1);B&&(A.diagnostics={runnable:$,programLog:Y,vertexShader:{log:F,prefix:m},fragmentShader:{log:W,prefix:f}})}s.deleteShader(O),s.deleteShader(R),U=new Si(s,x),w=Np(s,x)}let U;this.getUniforms=function(){return U===void 0&&C(this),U};let w;this.getAttributes=function(){return w===void 0&&C(this),w};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,Tp)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ap++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=O,this.fragmentShader=R,this}var Yp=0,Ka=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Qa(t),e.set(t,n)),n}},Qa=class{constructor(t){this.id=Yp++,this.code=t,this.usedTimes=0}};function Zp(i,t,e,n,s,r,a){let o=new es,c=new Ka,l=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,v,A,Y,F){let W=Y.fog,$=F.geometry,B=w.isMeshStandardMaterial?Y.environment:null,it=(w.isMeshStandardMaterial?e:t).get(w.envMap||B),V=it&&it.mapping===fr?it.image.height:null,lt=g[w.type];w.precision!==null&&(p=s.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));let at=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,vt=at!==void 0?at.length:0,Nt=0;$.morphAttributes.position!==void 0&&(Nt=1),$.morphAttributes.normal!==void 0&&(Nt=2),$.morphAttributes.color!==void 0&&(Nt=3);let $t,q,st,gt;if(lt){let nt=je[lt];$t=nt.vertexShader,q=nt.fragmentShader}else $t=w.vertexShader,q=w.fragmentShader,c.update(w),st=c.getVertexShaderID(w),gt=c.getFragmentShaderID(w);let rt=i.getRenderTarget(),It=i.state.buffers.depth.getReversed(),Ut=F.isInstancedMesh===!0,Pt=F.isBatchedMesh===!0,kt=!!w.map,Z=!!w.matcap,tt=!!it,E=!!w.aoMap,Tt=!!w.lightMap,j=!!w.bumpMap,yt=!!w.normalMap,ct=!!w.displacementMap,Ft=!!w.emissiveMap,Mt=!!w.metalnessMap,S=!!w.roughnessMap,_=w.anisotropy>0,N=w.clearcoat>0,G=w.dispersion>0,K=w.iridescence>0,X=w.sheen>0,Et=w.transmission>0,dt=_&&!!w.anisotropyMap,_t=N&&!!w.clearcoatMap,qt=N&&!!w.clearcoatNormalMap,et=N&&!!w.clearcoatRoughnessMap,bt=K&&!!w.iridescenceMap,Ot=K&&!!w.iridescenceThicknessMap,Lt=X&&!!w.sheenColorMap,wt=X&&!!w.sheenRoughnessMap,Yt=!!w.specularMap,zt=!!w.specularColorMap,se=!!w.specularIntensityMap,P=Et&&!!w.transmissionMap,ut=Et&&!!w.thicknessMap,H=!!w.gradientMap,J=!!w.alphaMap,mt=w.alphaTest>0,ft=!!w.alphaHash,Ht=!!w.extensions,ee=Rn;w.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(ee=i.toneMapping);let Q={shaderID:lt,shaderType:w.type,shaderName:w.name,vertexShader:$t,fragmentShader:q,defines:w.defines,customVertexShaderID:st,customFragmentShaderID:gt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:Pt,batchingColor:Pt&&F._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&F.instanceColor!==null,instancingMorph:Ut&&F.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:rt===null?i.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:Ui,alphaToCoverage:!!w.alphaToCoverage,map:kt,matcap:Z,envMap:tt,envMapMode:tt&&it.mapping,envMapCubeUVHeight:V,aoMap:E,lightMap:Tt,bumpMap:j,normalMap:yt,displacementMap:u&&ct,emissiveMap:Ft,normalMapObjectSpace:yt&&w.normalMapType===uh,normalMapTangentSpace:yt&&w.normalMapType===dl,metalnessMap:Mt,roughnessMap:S,anisotropy:_,anisotropyMap:dt,clearcoat:N,clearcoatMap:_t,clearcoatNormalMap:qt,clearcoatRoughnessMap:et,dispersion:G,iridescence:K,iridescenceMap:bt,iridescenceThicknessMap:Ot,sheen:X,sheenColorMap:Lt,sheenRoughnessMap:wt,specularMap:Yt,specularColorMap:zt,specularIntensityMap:se,transmission:Et,transmissionMap:P,thicknessMap:ut,gradientMap:H,opaque:w.transparent===!1&&w.blending===vi&&w.alphaToCoverage===!1,alphaMap:J,alphaTest:mt,alphaHash:ft,combine:w.combine,mapUv:kt&&x(w.map.channel),aoMapUv:E&&x(w.aoMap.channel),lightMapUv:Tt&&x(w.lightMap.channel),bumpMapUv:j&&x(w.bumpMap.channel),normalMapUv:yt&&x(w.normalMap.channel),displacementMapUv:ct&&x(w.displacementMap.channel),emissiveMapUv:Ft&&x(w.emissiveMap.channel),metalnessMapUv:Mt&&x(w.metalnessMap.channel),roughnessMapUv:S&&x(w.roughnessMap.channel),anisotropyMapUv:dt&&x(w.anisotropyMap.channel),clearcoatMapUv:_t&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:qt&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:Ot&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:Lt&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:wt&&x(w.sheenRoughnessMap.channel),specularMapUv:Yt&&x(w.specularMap.channel),specularColorMapUv:zt&&x(w.specularColorMap.channel),specularIntensityMapUv:se&&x(w.specularIntensityMap.channel),transmissionMapUv:P&&x(w.transmissionMap.channel),thicknessMapUv:ut&&x(w.thicknessMap.channel),alphaMapUv:J&&x(w.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(yt||_),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!$.attributes.uv&&(kt||J),fog:!!W,useFog:w.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:It,skinning:F.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Nt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:ee,decodeVideoTexture:kt&&w.map.isVideoTexture===!0&&Jt.getTransfer(w.map.colorSpace)===re,decodeVideoTextureEmissive:Ft&&w.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(w.emissiveMap.colorSpace)===re,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ze,flipSided:w.side===Te,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ht&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&w.extensions.multiDraw===!0||Pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Q.vertexUv1s=l.has(1),Q.vertexUv2s=l.has(2),Q.vertexUv3s=l.has(3),l.clear(),Q}function f(w){let v=[];if(w.shaderID?v.push(w.shaderID):(v.push(w.customVertexShaderID),v.push(w.customFragmentShaderID)),w.defines!==void 0)for(let A in w.defines)v.push(A),v.push(w.defines[A]);return w.isRawShaderMaterial===!1&&(T(v,w),b(v,w),v.push(i.outputColorSpace)),v.push(w.customProgramCacheKey),v.join()}function T(w,v){w.push(v.precision),w.push(v.outputColorSpace),w.push(v.envMapMode),w.push(v.envMapCubeUVHeight),w.push(v.mapUv),w.push(v.alphaMapUv),w.push(v.lightMapUv),w.push(v.aoMapUv),w.push(v.bumpMapUv),w.push(v.normalMapUv),w.push(v.displacementMapUv),w.push(v.emissiveMapUv),w.push(v.metalnessMapUv),w.push(v.roughnessMapUv),w.push(v.anisotropyMapUv),w.push(v.clearcoatMapUv),w.push(v.clearcoatNormalMapUv),w.push(v.clearcoatRoughnessMapUv),w.push(v.iridescenceMapUv),w.push(v.iridescenceThicknessMapUv),w.push(v.sheenColorMapUv),w.push(v.sheenRoughnessMapUv),w.push(v.specularMapUv),w.push(v.specularColorMapUv),w.push(v.specularIntensityMapUv),w.push(v.transmissionMapUv),w.push(v.thicknessMapUv),w.push(v.combine),w.push(v.fogExp2),w.push(v.sizeAttenuation),w.push(v.morphTargetsCount),w.push(v.morphAttributeCount),w.push(v.numDirLights),w.push(v.numPointLights),w.push(v.numSpotLights),w.push(v.numSpotLightMaps),w.push(v.numHemiLights),w.push(v.numRectAreaLights),w.push(v.numDirLightShadows),w.push(v.numPointLightShadows),w.push(v.numSpotLightShadows),w.push(v.numSpotLightShadowsWithMaps),w.push(v.numLightProbes),w.push(v.shadowMapType),w.push(v.toneMapping),w.push(v.numClippingPlanes),w.push(v.numClipIntersection),w.push(v.depthPacking)}function b(w,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reverseDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),w.push(o.mask)}function M(w){let v=g[w.type],A;if(v){let Y=je[v];A=Oh.clone(Y.uniforms)}else A=w.uniforms;return A}function O(w,v){let A;for(let Y=0,F=h.length;Y<F;Y++){let W=h[Y];if(W.cacheKey===v){A=W,++A.usedTimes;break}}return A===void 0&&(A=new qp(i,v,w,r),h.push(A)),A}function R(w){if(--w.usedTimes===0){let v=h.indexOf(w);h[v]=h[h.length-1],h.pop(),w.destroy()}}function C(w){c.remove(w)}function U(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:M,acquireProgram:O,releaseProgram:R,releaseShaderCache:C,programs:h,dispose:U}}function $p(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Jp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function zc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function kc(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d,u,p,g,x,m){let f=i[t];return f===void 0?(f={id:d.id,object:d,geometry:u,material:p,groupOrder:g,renderOrder:d.renderOrder,z:x,group:m},i[t]=f):(f.id=d.id,f.object=d,f.geometry=u,f.material=p,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=x,f.group=m),t++,f}function o(d,u,p,g,x,m){let f=a(d,u,p,g,x,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):e.push(f)}function c(d,u,p,g,x,m){let f=a(d,u,p,g,x,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function l(d,u){e.length>1&&e.sort(d||Jp),n.length>1&&n.sort(u||zc),s.length>1&&s.sort(u||zc)}function h(){for(let d=t,u=i.length;d<u;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function Kp(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new kc,i.set(n,[a])):s>=r.length?(a=new kc,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Qp(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Kt};break;case"SpotLight":e={position:new I,direction:new I,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function jp(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var tm=0;function em(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function nm(i){let t=new Qp,e=jp(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);let s=new I,r=new ue,a=new ue;function o(l){let h=0,d=0,u=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let p=0,g=0,x=0,m=0,f=0,T=0,b=0,M=0,O=0,R=0,C=0;l.sort(em);for(let w=0,v=l.length;w<v;w++){let A=l[w],Y=A.color,F=A.intensity,W=A.distance,$=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=Y.r*F,d+=Y.g*F,u+=Y.b*F;else if(A.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(A.sh.coefficients[B],F);C++}else if(A.isDirectionalLight){let B=t.get(A);if(B.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let it=A.shadow,V=e.get(A);V.shadowIntensity=it.intensity,V.shadowBias=it.bias,V.shadowNormalBias=it.normalBias,V.shadowRadius=it.radius,V.shadowMapSize=it.mapSize,n.directionalShadow[p]=V,n.directionalShadowMap[p]=$,n.directionalShadowMatrix[p]=A.shadow.matrix,T++}n.directional[p]=B,p++}else if(A.isSpotLight){let B=t.get(A);B.position.setFromMatrixPosition(A.matrixWorld),B.color.copy(Y).multiplyScalar(F),B.distance=W,B.coneCos=Math.cos(A.angle),B.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),B.decay=A.decay,n.spot[x]=B;let it=A.shadow;if(A.map&&(n.spotLightMap[O]=A.map,O++,it.updateMatrices(A),A.castShadow&&R++),n.spotLightMatrix[x]=it.matrix,A.castShadow){let V=e.get(A);V.shadowIntensity=it.intensity,V.shadowBias=it.bias,V.shadowNormalBias=it.normalBias,V.shadowRadius=it.radius,V.shadowMapSize=it.mapSize,n.spotShadow[x]=V,n.spotShadowMap[x]=$,M++}x++}else if(A.isRectAreaLight){let B=t.get(A);B.color.copy(Y).multiplyScalar(F),B.halfWidth.set(A.width*.5,0,0),B.halfHeight.set(0,A.height*.5,0),n.rectArea[m]=B,m++}else if(A.isPointLight){let B=t.get(A);if(B.color.copy(A.color).multiplyScalar(A.intensity),B.distance=A.distance,B.decay=A.decay,A.castShadow){let it=A.shadow,V=e.get(A);V.shadowIntensity=it.intensity,V.shadowBias=it.bias,V.shadowNormalBias=it.normalBias,V.shadowRadius=it.radius,V.shadowMapSize=it.mapSize,V.shadowCameraNear=it.camera.near,V.shadowCameraFar=it.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=$,n.pointShadowMatrix[g]=A.shadow.matrix,b++}n.point[g]=B,g++}else if(A.isHemisphereLight){let B=t.get(A);B.skyColor.copy(A.color).multiplyScalar(F),B.groundColor.copy(A.groundColor).multiplyScalar(F),n.hemi[f]=B,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pt.LTC_FLOAT_1,n.rectAreaLTC2=pt.LTC_FLOAT_2):(n.rectAreaLTC1=pt.LTC_HALF_1,n.rectAreaLTC2=pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let U=n.hash;(U.directionalLength!==p||U.pointLength!==g||U.spotLength!==x||U.rectAreaLength!==m||U.hemiLength!==f||U.numDirectionalShadows!==T||U.numPointShadows!==b||U.numSpotShadows!==M||U.numSpotMaps!==O||U.numLightProbes!==C)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=M+O-R,n.spotLightMap.length=O,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=C,U.directionalLength=p,U.pointLength=g,U.spotLength=x,U.rectAreaLength=m,U.hemiLength=f,U.numDirectionalShadows=T,U.numPointShadows=b,U.numSpotShadows=M,U.numSpotMaps=O,U.numLightProbes=C,n.version=tm++)}function c(l,h){let d=0,u=0,p=0,g=0,x=0,m=h.matrixWorldInverse;for(let f=0,T=l.length;f<T;f++){let b=l[f];if(b.isDirectionalLight){let M=n.directional[d];M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(b.isSpotLight){let M=n.spot[p];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),p++}else if(b.isRectAreaLight){let M=n.rectArea[g];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){let M=n.point[u];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),u++}else if(b.isHemisphereLight){let M=n.hemi[x];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(m),x++}}}return{setup:o,setupView:c,state:n}}function Vc(i){let t=new nm(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function im(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Vc(i),t.set(s,[o])):r>=a.length?(o=new Vc(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var ja=class extends Kn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=lh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},to=class extends Kn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},sm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rm=`uniform sampler2D shadow_pass;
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
}`;function am(i,t,e){let n=new ns,s=new ht,r=new ht,a=new ae,o=new ja({depthPacking:hh}),c=new to,l={},h=e.maxTextureSize,d={[Pn]:Te,[Te]:Pn,[Ze]:Ze},u=new sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:sm,fragmentShader:rm}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new ke;g.setAttribute("position",new Ce(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new jt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jc;let f=this.type;this.render=function(R,C,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let w=i.getRenderTarget(),v=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),Y=i.state;Y.setBlending(Cn),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let F=f!==un&&this.type===un,W=f===un&&this.type!==un;for(let $=0,B=R.length;$<B;$++){let it=R[$],V=it.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",it,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let lt=V.getFrameExtents();if(s.multiply(lt),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/lt.x),s.x=r.x*lt.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/lt.y),s.y=r.y*lt.y,V.mapSize.y=r.y)),V.map===null||F===!0||W===!0){let vt=this.type!==un?{minFilter:Je,magFilter:Je}:{};V.map!==null&&V.map.dispose(),V.map=new gn(s.x,s.y,vt),V.map.texture.name=it.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let at=V.getViewportCount();for(let vt=0;vt<at;vt++){let Nt=V.getViewport(vt);a.set(r.x*Nt.x,r.y*Nt.y,r.x*Nt.z,r.y*Nt.w),Y.viewport(a),V.updateMatrices(it,vt),n=V.getFrustum(),M(C,U,V.camera,it,this.type)}V.isPointLightShadow!==!0&&this.type===un&&T(V,U),V.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(w,v,A)};function T(R,C){let U=t.update(x);u.defines.VSM_SAMPLES!==R.blurSamples&&(u.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new gn(s.x,s.y)),u.uniforms.shadow_pass.value=R.map.texture,u.uniforms.resolution.value=R.mapSize,u.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(C,null,U,u,x,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(C,null,U,p,x,null)}function b(R,C,U,w){let v=null,A=U.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(A!==void 0)v=A;else if(v=U.isPointLight===!0?c:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let Y=v.uuid,F=C.uuid,W=l[Y];W===void 0&&(W={},l[Y]=W);let $=W[F];$===void 0&&($=v.clone(),W[F]=$,C.addEventListener("dispose",O)),v=$}if(v.visible=C.visible,v.wireframe=C.wireframe,w===un?v.side=C.shadowSide!==null?C.shadowSide:C.side:v.side=C.shadowSide!==null?C.shadowSide:d[C.side],v.alphaMap=C.alphaMap,v.alphaTest=C.alphaTest,v.map=C.map,v.clipShadows=C.clipShadows,v.clippingPlanes=C.clippingPlanes,v.clipIntersection=C.clipIntersection,v.displacementMap=C.displacementMap,v.displacementScale=C.displacementScale,v.displacementBias=C.displacementBias,v.wireframeLinewidth=C.wireframeLinewidth,v.linewidth=C.linewidth,U.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let Y=i.properties.get(v);Y.light=U}return v}function M(R,C,U,w,v){if(R.visible===!1)return;if(R.layers.test(C.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&v===un)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,R.matrixWorld);let F=t.update(R),W=R.material;if(Array.isArray(W)){let $=F.groups;for(let B=0,it=$.length;B<it;B++){let V=$[B],lt=W[V.materialIndex];if(lt&&lt.visible){let at=b(R,lt,w,v);R.onBeforeShadow(i,R,C,U,F,at,V),i.renderBufferDirect(U,null,F,at,R,V),R.onAfterShadow(i,R,C,U,F,at,V)}}}else if(W.visible){let $=b(R,W,w,v);R.onBeforeShadow(i,R,C,U,F,$,null),i.renderBufferDirect(U,null,F,$,R,null),R.onAfterShadow(i,R,C,U,F,$,null)}}let Y=R.children;for(let F=0,W=Y.length;F<W;F++)M(Y[F],C,U,w,v)}function O(R){R.target.removeEventListener("dispose",O);for(let U in l){let w=l[U],v=R.target.uuid;v in w&&(w[v].dispose(),delete w[v])}}}var om={[ia]:sa,[ra]:ca,[aa]:la,[bi]:oa,[sa]:ia,[ca]:ra,[la]:aa,[oa]:bi};function cm(i,t){function e(){let P=!1,ut=new ae,H=null,J=new ae(0,0,0,0);return{setMask:function(mt){H!==mt&&!P&&(i.colorMask(mt,mt,mt,mt),H=mt)},setLocked:function(mt){P=mt},setClear:function(mt,ft,Ht,ee,Q){Q===!0&&(mt*=ee,ft*=ee,Ht*=ee),ut.set(mt,ft,Ht,ee),J.equals(ut)===!1&&(i.clearColor(mt,ft,Ht,ee),J.copy(ut))},reset:function(){P=!1,H=null,J.set(-1,0,0,0)}}}function n(){let P=!1,ut=!1,H=null,J=null,mt=null;return{setReversed:function(ft){if(ut!==ft){let Ht=t.get("EXT_clip_control");ut?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT);let ee=mt;mt=null,this.setClear(ee)}ut=ft},getReversed:function(){return ut},setTest:function(ft){ft?rt(i.DEPTH_TEST):It(i.DEPTH_TEST)},setMask:function(ft){H!==ft&&!P&&(i.depthMask(ft),H=ft)},setFunc:function(ft){if(ut&&(ft=om[ft]),J!==ft){switch(ft){case ia:i.depthFunc(i.NEVER);break;case sa:i.depthFunc(i.ALWAYS);break;case ra:i.depthFunc(i.LESS);break;case bi:i.depthFunc(i.LEQUAL);break;case aa:i.depthFunc(i.EQUAL);break;case oa:i.depthFunc(i.GEQUAL);break;case ca:i.depthFunc(i.GREATER);break;case la:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}J=ft}},setLocked:function(ft){P=ft},setClear:function(ft){mt!==ft&&(ut&&(ft=1-ft),i.clearDepth(ft),mt=ft)},reset:function(){P=!1,H=null,J=null,mt=null,ut=!1}}}function s(){let P=!1,ut=null,H=null,J=null,mt=null,ft=null,Ht=null,ee=null,Q=null;return{setTest:function(nt){P||(nt?rt(i.STENCIL_TEST):It(i.STENCIL_TEST))},setMask:function(nt){ut!==nt&&!P&&(i.stencilMask(nt),ut=nt)},setFunc:function(nt,Bt,St){(H!==nt||J!==Bt||mt!==St)&&(i.stencilFunc(nt,Bt,St),H=nt,J=Bt,mt=St)},setOp:function(nt,Bt,St){(ft!==nt||Ht!==Bt||ee!==St)&&(i.stencilOp(nt,Bt,St),ft=nt,Ht=Bt,ee=St)},setLocked:function(nt){P=nt},setClear:function(nt){Q!==nt&&(i.clearStencil(nt),Q=nt)},reset:function(){P=!1,ut=null,H=null,J=null,mt=null,ft=null,Ht=null,ee=null,Q=null}}}let r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},d={},u=new WeakMap,p=[],g=null,x=!1,m=null,f=null,T=null,b=null,M=null,O=null,R=null,C=new Kt(0,0,0),U=0,w=!1,v=null,A=null,Y=null,F=null,W=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,it=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(V)[1]),B=it>=1):V.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),B=it>=2);let lt=null,at={},vt=i.getParameter(i.SCISSOR_BOX),Nt=i.getParameter(i.VIEWPORT),$t=new ae().fromArray(vt),q=new ae().fromArray(Nt);function st(P,ut,H,J){let mt=new Uint8Array(4),ft=i.createTexture();i.bindTexture(P,ft),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ht=0;Ht<H;Ht++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(ut,0,i.RGBA,1,1,J,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(ut+Ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return ft}let gt={};gt[i.TEXTURE_2D]=st(i.TEXTURE_2D,i.TEXTURE_2D,1),gt[i.TEXTURE_CUBE_MAP]=st(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[i.TEXTURE_2D_ARRAY]=st(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),gt[i.TEXTURE_3D]=st(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),rt(i.DEPTH_TEST),a.setFunc(bi),j(!1),yt(Go),rt(i.CULL_FACE),E(Cn);function rt(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function It(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function Ut(P,ut){return d[P]!==ut?(i.bindFramebuffer(P,ut),d[P]=ut,P===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ut),P===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ut),!0):!1}function Pt(P,ut){let H=p,J=!1;if(P){H=u.get(ut),H===void 0&&(H=[],u.set(ut,H));let mt=P.textures;if(H.length!==mt.length||H[0]!==i.COLOR_ATTACHMENT0){for(let ft=0,Ht=mt.length;ft<Ht;ft++)H[ft]=i.COLOR_ATTACHMENT0+ft;H.length=mt.length,J=!0}}else H[0]!==i.BACK&&(H[0]=i.BACK,J=!0);J&&i.drawBuffers(H)}function kt(P){return g!==P?(i.useProgram(P),g=P,!0):!1}let Z={[Wn]:i.FUNC_ADD,[Fl]:i.FUNC_SUBTRACT,[Ol]:i.FUNC_REVERSE_SUBTRACT};Z[Bl]=i.MIN,Z[zl]=i.MAX;let tt={[kl]:i.ZERO,[Vl]:i.ONE,[Hl]:i.SRC_COLOR,[ea]:i.SRC_ALPHA,[Zl]:i.SRC_ALPHA_SATURATE,[ql]:i.DST_COLOR,[Wl]:i.DST_ALPHA,[Gl]:i.ONE_MINUS_SRC_COLOR,[na]:i.ONE_MINUS_SRC_ALPHA,[Yl]:i.ONE_MINUS_DST_COLOR,[Xl]:i.ONE_MINUS_DST_ALPHA,[$l]:i.CONSTANT_COLOR,[Jl]:i.ONE_MINUS_CONSTANT_COLOR,[Kl]:i.CONSTANT_ALPHA,[Ql]:i.ONE_MINUS_CONSTANT_ALPHA};function E(P,ut,H,J,mt,ft,Ht,ee,Q,nt){if(P===Cn){x===!0&&(It(i.BLEND),x=!1);return}if(x===!1&&(rt(i.BLEND),x=!0),P!==Nl){if(P!==m||nt!==w){if((f!==Wn||M!==Wn)&&(i.blendEquation(i.FUNC_ADD),f=Wn,M=Wn),nt)switch(P){case vi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wo:i.blendFunc(i.ONE,i.ONE);break;case Xo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case qo:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case vi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wo:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Xo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case qo:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}T=null,b=null,O=null,R=null,C.set(0,0,0),U=0,m=P,w=nt}return}mt=mt||ut,ft=ft||H,Ht=Ht||J,(ut!==f||mt!==M)&&(i.blendEquationSeparate(Z[ut],Z[mt]),f=ut,M=mt),(H!==T||J!==b||ft!==O||Ht!==R)&&(i.blendFuncSeparate(tt[H],tt[J],tt[ft],tt[Ht]),T=H,b=J,O=ft,R=Ht),(ee.equals(C)===!1||Q!==U)&&(i.blendColor(ee.r,ee.g,ee.b,Q),C.copy(ee),U=Q),m=P,w=!1}function Tt(P,ut){P.side===Ze?It(i.CULL_FACE):rt(i.CULL_FACE);let H=P.side===Te;ut&&(H=!H),j(H),P.blending===vi&&P.transparent===!1?E(Cn):E(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let J=P.stencilWrite;o.setTest(J),J&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Ft(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?rt(i.SAMPLE_ALPHA_TO_COVERAGE):It(i.SAMPLE_ALPHA_TO_COVERAGE)}function j(P){v!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),v=P)}function yt(P){P!==Ll?(rt(i.CULL_FACE),P!==A&&(P===Go?i.cullFace(i.BACK):P===Dl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):It(i.CULL_FACE),A=P}function ct(P){P!==Y&&(B&&i.lineWidth(P),Y=P)}function Ft(P,ut,H){P?(rt(i.POLYGON_OFFSET_FILL),(F!==ut||W!==H)&&(i.polygonOffset(ut,H),F=ut,W=H)):It(i.POLYGON_OFFSET_FILL)}function Mt(P){P?rt(i.SCISSOR_TEST):It(i.SCISSOR_TEST)}function S(P){P===void 0&&(P=i.TEXTURE0+$-1),lt!==P&&(i.activeTexture(P),lt=P)}function _(P,ut,H){H===void 0&&(lt===null?H=i.TEXTURE0+$-1:H=lt);let J=at[H];J===void 0&&(J={type:void 0,texture:void 0},at[H]=J),(J.type!==P||J.texture!==ut)&&(lt!==H&&(i.activeTexture(H),lt=H),i.bindTexture(P,ut||gt[P]),J.type=P,J.texture=ut)}function N(){let P=at[lt];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function G(){try{i.compressedTexImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function K(){try{i.compressedTexImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function X(){try{i.texSubImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Et(){try{i.texSubImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function dt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function _t(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function qt(){try{i.texStorage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function et(){try{i.texStorage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function bt(){try{i.texImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Ot(){try{i.texImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Lt(P){$t.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),$t.copy(P))}function wt(P){q.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),q.copy(P))}function Yt(P,ut){let H=l.get(ut);H===void 0&&(H=new WeakMap,l.set(ut,H));let J=H.get(P);J===void 0&&(J=i.getUniformBlockIndex(ut,P.name),H.set(P,J))}function zt(P,ut){let J=l.get(ut).get(P);c.get(ut)!==J&&(i.uniformBlockBinding(ut,J,P.__bindingPointIndex),c.set(ut,J))}function se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},lt=null,at={},d={},u=new WeakMap,p=[],g=null,x=!1,m=null,f=null,T=null,b=null,M=null,O=null,R=null,C=new Kt(0,0,0),U=0,w=!1,v=null,A=null,Y=null,F=null,W=null,$t.set(0,0,i.canvas.width,i.canvas.height),q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:rt,disable:It,bindFramebuffer:Ut,drawBuffers:Pt,useProgram:kt,setBlending:E,setMaterial:Tt,setFlipSided:j,setCullFace:yt,setLineWidth:ct,setPolygonOffset:Ft,setScissorTest:Mt,activeTexture:S,bindTexture:_,unbindTexture:N,compressedTexImage2D:G,compressedTexImage3D:K,texImage2D:bt,texImage3D:Ot,updateUBOMapping:Yt,uniformBlockBinding:zt,texStorage2D:qt,texStorage3D:et,texSubImage2D:X,texSubImage3D:Et,compressedTexSubImage2D:dt,compressedTexSubImage3D:_t,scissor:Lt,viewport:wt,reset:se}}function Hc(i,t,e,n){let s=lm(n);switch(e){case rl:return i*t;case ol:return i*t;case cl:return i*t*2;case ll:return i*t/s.components*s.byteLength;case Po:return i*t/s.components*s.byteLength;case hl:return i*t*2/s.components*s.byteLength;case Lo:return i*t*2/s.components*s.byteLength;case al:return i*t*3/s.components*s.byteLength;case $e:return i*t*4/s.components*s.byteLength;case Do:return i*t*4/s.components*s.byteLength;case ks:case Vs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Hs:case Gs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pa:case ga:return Math.max(i,16)*Math.max(t,8)/4;case fa:case ma:return Math.max(i,8)*Math.max(t,8)/2;case _a:case xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case va:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ma:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Sa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ba:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case wa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ea:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ta:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Aa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ca:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ra:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ia:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Pa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case La:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Da:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ws:case Ua:case Na:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ul:case Fa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Oa:case Ba:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function lm(i){switch(i){case mn:case nl:return{byteLength:1,components:1};case Qi:case il:case hs:return{byteLength:2,components:1};case Ro:case Io:return{byteLength:2,components:4};case $n:case Co:case dn:return{byteLength:4,components:1};case sl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function hm(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ht,h=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(S,_){return p?new OffscreenCanvas(S,_):ji("canvas")}function x(S,_,N){let G=1,K=Mt(S);if((K.width>N||K.height>N)&&(G=N/Math.max(K.width,K.height)),G<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let X=Math.floor(G*K.width),Et=Math.floor(G*K.height);d===void 0&&(d=g(X,Et));let dt=_?g(X,Et):d;return dt.width=X,dt.height=Et,dt.getContext("2d").drawImage(S,0,0,X,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+X+"x"+Et+")."),dt}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),S;return S}function m(S){return S.generateMipmaps}function f(S){i.generateMipmap(S)}function T(S){return S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?i.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(S,_,N,G,K=!1){if(S!==null){if(i[S]!==void 0)return i[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let X=_;if(_===i.RED&&(N===i.FLOAT&&(X=i.R32F),N===i.HALF_FLOAT&&(X=i.R16F),N===i.UNSIGNED_BYTE&&(X=i.R8)),_===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(X=i.R8UI),N===i.UNSIGNED_SHORT&&(X=i.R16UI),N===i.UNSIGNED_INT&&(X=i.R32UI),N===i.BYTE&&(X=i.R8I),N===i.SHORT&&(X=i.R16I),N===i.INT&&(X=i.R32I)),_===i.RG&&(N===i.FLOAT&&(X=i.RG32F),N===i.HALF_FLOAT&&(X=i.RG16F),N===i.UNSIGNED_BYTE&&(X=i.RG8)),_===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(X=i.RG8UI),N===i.UNSIGNED_SHORT&&(X=i.RG16UI),N===i.UNSIGNED_INT&&(X=i.RG32UI),N===i.BYTE&&(X=i.RG8I),N===i.SHORT&&(X=i.RG16I),N===i.INT&&(X=i.RG32I)),_===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(X=i.RGB8UI),N===i.UNSIGNED_SHORT&&(X=i.RGB16UI),N===i.UNSIGNED_INT&&(X=i.RGB32UI),N===i.BYTE&&(X=i.RGB8I),N===i.SHORT&&(X=i.RGB16I),N===i.INT&&(X=i.RGB32I)),_===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),N===i.UNSIGNED_INT&&(X=i.RGBA32UI),N===i.BYTE&&(X=i.RGBA8I),N===i.SHORT&&(X=i.RGBA16I),N===i.INT&&(X=i.RGBA32I)),_===i.RGB&&N===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),_===i.RGBA){let Et=K?pr:Jt.getTransfer(G);N===i.FLOAT&&(X=i.RGBA32F),N===i.HALF_FLOAT&&(X=i.RGBA16F),N===i.UNSIGNED_BYTE&&(X=Et===re?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function M(S,_){let N;return S?_===null||_===$n||_===Ti?N=i.DEPTH24_STENCIL8:_===dn?N=i.DEPTH32F_STENCIL8:_===Qi&&(N=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===$n||_===Ti?N=i.DEPTH_COMPONENT24:_===dn?N=i.DEPTH_COMPONENT32F:_===Qi&&(N=i.DEPTH_COMPONENT16),N}function O(S,_){return m(S)===!0||S.isFramebufferTexture&&S.minFilter!==Je&&S.minFilter!==tn?Math.log2(Math.max(_.width,_.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?_.mipmaps.length:1}function R(S){let _=S.target;_.removeEventListener("dispose",R),U(_),_.isVideoTexture&&h.delete(_)}function C(S){let _=S.target;_.removeEventListener("dispose",C),v(_)}function U(S){let _=n.get(S);if(_.__webglInit===void 0)return;let N=S.source,G=u.get(N);if(G){let K=G[_.__cacheKey];K.usedTimes--,K.usedTimes===0&&w(S),Object.keys(G).length===0&&u.delete(N)}n.remove(S)}function w(S){let _=n.get(S);i.deleteTexture(_.__webglTexture);let N=S.source,G=u.get(N);delete G[_.__cacheKey],a.memory.textures--}function v(S){let _=n.get(S);if(S.depthTexture&&(S.depthTexture.dispose(),n.remove(S.depthTexture)),S.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(_.__webglFramebuffer[G]))for(let K=0;K<_.__webglFramebuffer[G].length;K++)i.deleteFramebuffer(_.__webglFramebuffer[G][K]);else i.deleteFramebuffer(_.__webglFramebuffer[G]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[G])}else{if(Array.isArray(_.__webglFramebuffer))for(let G=0;G<_.__webglFramebuffer.length;G++)i.deleteFramebuffer(_.__webglFramebuffer[G]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let G=0;G<_.__webglColorRenderbuffer.length;G++)_.__webglColorRenderbuffer[G]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[G]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let N=S.textures;for(let G=0,K=N.length;G<K;G++){let X=n.get(N[G]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),a.memory.textures--),n.remove(N[G])}n.remove(S)}let A=0;function Y(){A=0}function F(){let S=A;return S>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+s.maxTextures),A+=1,S}function W(S){let _=[];return _.push(S.wrapS),_.push(S.wrapT),_.push(S.wrapR||0),_.push(S.magFilter),_.push(S.minFilter),_.push(S.anisotropy),_.push(S.internalFormat),_.push(S.format),_.push(S.type),_.push(S.generateMipmaps),_.push(S.premultiplyAlpha),_.push(S.flipY),_.push(S.unpackAlignment),_.push(S.colorSpace),_.join()}function $(S,_){let N=n.get(S);if(S.isVideoTexture&&ct(S),S.isRenderTargetTexture===!1&&S.version>0&&N.__version!==S.version){let G=S.image;if(G===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(N,S,_);return}}e.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+_)}function B(S,_){let N=n.get(S);if(S.version>0&&N.__version!==S.version){q(N,S,_);return}e.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+_)}function it(S,_){let N=n.get(S);if(S.version>0&&N.__version!==S.version){q(N,S,_);return}e.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+_)}function V(S,_){let N=n.get(S);if(S.version>0&&N.__version!==S.version){st(N,S,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+_)}let lt={[Ki]:i.REPEAT,[Yn]:i.CLAMP_TO_EDGE,[da]:i.MIRRORED_REPEAT},at={[Je]:i.NEAREST,[ch]:i.NEAREST_MIPMAP_NEAREST,[ms]:i.NEAREST_MIPMAP_LINEAR,[tn]:i.LINEAR,[yr]:i.LINEAR_MIPMAP_NEAREST,[Zn]:i.LINEAR_MIPMAP_LINEAR},vt={[dh]:i.NEVER,[xh]:i.ALWAYS,[fh]:i.LESS,[fl]:i.LEQUAL,[ph]:i.EQUAL,[_h]:i.GEQUAL,[mh]:i.GREATER,[gh]:i.NOTEQUAL};function Nt(S,_){if(_.type===dn&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===tn||_.magFilter===yr||_.magFilter===ms||_.magFilter===Zn||_.minFilter===tn||_.minFilter===yr||_.minFilter===ms||_.minFilter===Zn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(S,i.TEXTURE_WRAP_S,lt[_.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,lt[_.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,lt[_.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,at[_.magFilter]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,at[_.minFilter]),_.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,vt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Je||_.minFilter!==ms&&_.minFilter!==Zn||_.type===dn&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let N=t.get("EXT_texture_filter_anisotropic");i.texParameterf(S,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function $t(S,_){let N=!1;S.__webglInit===void 0&&(S.__webglInit=!0,_.addEventListener("dispose",R));let G=_.source,K=u.get(G);K===void 0&&(K={},u.set(G,K));let X=W(_);if(X!==S.__cacheKey){K[X]===void 0&&(K[X]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,N=!0),K[X].usedTimes++;let Et=K[S.__cacheKey];Et!==void 0&&(K[S.__cacheKey].usedTimes--,Et.usedTimes===0&&w(_)),S.__cacheKey=X,S.__webglTexture=K[X].texture}return N}function q(S,_,N){let G=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(G=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(G=i.TEXTURE_3D);let K=$t(S,_),X=_.source;e.bindTexture(G,S.__webglTexture,i.TEXTURE0+N);let Et=n.get(X);if(X.version!==Et.__version||K===!0){e.activeTexture(i.TEXTURE0+N);let dt=Jt.getPrimaries(Jt.workingColorSpace),_t=_.colorSpace===An?null:Jt.getPrimaries(_.colorSpace),qt=_.colorSpace===An||dt===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let et=x(_.image,!1,s.maxTextureSize);et=Ft(_,et);let bt=r.convert(_.format,_.colorSpace),Ot=r.convert(_.type),Lt=b(_.internalFormat,bt,Ot,_.colorSpace,_.isVideoTexture);Nt(G,_);let wt,Yt=_.mipmaps,zt=_.isVideoTexture!==!0,se=Et.__version===void 0||K===!0,P=X.dataReady,ut=O(_,et);if(_.isDepthTexture)Lt=M(_.format===Ai,_.type),se&&(zt?e.texStorage2D(i.TEXTURE_2D,1,Lt,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,Lt,et.width,et.height,0,bt,Ot,null));else if(_.isDataTexture)if(Yt.length>0){zt&&se&&e.texStorage2D(i.TEXTURE_2D,ut,Lt,Yt[0].width,Yt[0].height);for(let H=0,J=Yt.length;H<J;H++)wt=Yt[H],zt?P&&e.texSubImage2D(i.TEXTURE_2D,H,0,0,wt.width,wt.height,bt,Ot,wt.data):e.texImage2D(i.TEXTURE_2D,H,Lt,wt.width,wt.height,0,bt,Ot,wt.data);_.generateMipmaps=!1}else zt?(se&&e.texStorage2D(i.TEXTURE_2D,ut,Lt,et.width,et.height),P&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,et.width,et.height,bt,Ot,et.data)):e.texImage2D(i.TEXTURE_2D,0,Lt,et.width,et.height,0,bt,Ot,et.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){zt&&se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ut,Lt,Yt[0].width,Yt[0].height,et.depth);for(let H=0,J=Yt.length;H<J;H++)if(wt=Yt[H],_.format!==$e)if(bt!==null)if(zt){if(P)if(_.layerUpdates.size>0){let mt=Hc(wt.width,wt.height,_.format,_.type);for(let ft of _.layerUpdates){let Ht=wt.data.subarray(ft*mt/wt.data.BYTES_PER_ELEMENT,(ft+1)*mt/wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,H,0,0,ft,wt.width,wt.height,1,bt,Ht)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,H,0,0,0,wt.width,wt.height,et.depth,bt,wt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,H,Lt,wt.width,wt.height,et.depth,0,wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else zt?P&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,H,0,0,0,wt.width,wt.height,et.depth,bt,Ot,wt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,H,Lt,wt.width,wt.height,et.depth,0,bt,Ot,wt.data)}else{zt&&se&&e.texStorage2D(i.TEXTURE_2D,ut,Lt,Yt[0].width,Yt[0].height);for(let H=0,J=Yt.length;H<J;H++)wt=Yt[H],_.format!==$e?bt!==null?zt?P&&e.compressedTexSubImage2D(i.TEXTURE_2D,H,0,0,wt.width,wt.height,bt,wt.data):e.compressedTexImage2D(i.TEXTURE_2D,H,Lt,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):zt?P&&e.texSubImage2D(i.TEXTURE_2D,H,0,0,wt.width,wt.height,bt,Ot,wt.data):e.texImage2D(i.TEXTURE_2D,H,Lt,wt.width,wt.height,0,bt,Ot,wt.data)}else if(_.isDataArrayTexture)if(zt){if(se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ut,Lt,et.width,et.height,et.depth),P)if(_.layerUpdates.size>0){let H=Hc(et.width,et.height,_.format,_.type);for(let J of _.layerUpdates){let mt=et.data.subarray(J*H/et.data.BYTES_PER_ELEMENT,(J+1)*H/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,et.width,et.height,1,bt,Ot,mt)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,bt,Ot,et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Lt,et.width,et.height,et.depth,0,bt,Ot,et.data);else if(_.isData3DTexture)zt?(se&&e.texStorage3D(i.TEXTURE_3D,ut,Lt,et.width,et.height,et.depth),P&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,bt,Ot,et.data)):e.texImage3D(i.TEXTURE_3D,0,Lt,et.width,et.height,et.depth,0,bt,Ot,et.data);else if(_.isFramebufferTexture){if(se)if(zt)e.texStorage2D(i.TEXTURE_2D,ut,Lt,et.width,et.height);else{let H=et.width,J=et.height;for(let mt=0;mt<ut;mt++)e.texImage2D(i.TEXTURE_2D,mt,Lt,H,J,0,bt,Ot,null),H>>=1,J>>=1}}else if(Yt.length>0){if(zt&&se){let H=Mt(Yt[0]);e.texStorage2D(i.TEXTURE_2D,ut,Lt,H.width,H.height)}for(let H=0,J=Yt.length;H<J;H++)wt=Yt[H],zt?P&&e.texSubImage2D(i.TEXTURE_2D,H,0,0,bt,Ot,wt):e.texImage2D(i.TEXTURE_2D,H,Lt,bt,Ot,wt);_.generateMipmaps=!1}else if(zt){if(se){let H=Mt(et);e.texStorage2D(i.TEXTURE_2D,ut,Lt,H.width,H.height)}P&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,bt,Ot,et)}else e.texImage2D(i.TEXTURE_2D,0,Lt,bt,Ot,et);m(_)&&f(G),Et.__version=X.version,_.onUpdate&&_.onUpdate(_)}S.__version=_.version}function st(S,_,N){if(_.image.length!==6)return;let G=$t(S,_),K=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+N);let X=n.get(K);if(K.version!==X.__version||G===!0){e.activeTexture(i.TEXTURE0+N);let Et=Jt.getPrimaries(Jt.workingColorSpace),dt=_.colorSpace===An?null:Jt.getPrimaries(_.colorSpace),_t=_.colorSpace===An||Et===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let qt=_.isCompressedTexture||_.image[0].isCompressedTexture,et=_.image[0]&&_.image[0].isDataTexture,bt=[];for(let J=0;J<6;J++)!qt&&!et?bt[J]=x(_.image[J],!0,s.maxCubemapSize):bt[J]=et?_.image[J].image:_.image[J],bt[J]=Ft(_,bt[J]);let Ot=bt[0],Lt=r.convert(_.format,_.colorSpace),wt=r.convert(_.type),Yt=b(_.internalFormat,Lt,wt,_.colorSpace),zt=_.isVideoTexture!==!0,se=X.__version===void 0||G===!0,P=K.dataReady,ut=O(_,Ot);Nt(i.TEXTURE_CUBE_MAP,_);let H;if(qt){zt&&se&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ut,Yt,Ot.width,Ot.height);for(let J=0;J<6;J++){H=bt[J].mipmaps;for(let mt=0;mt<H.length;mt++){let ft=H[mt];_.format!==$e?Lt!==null?zt?P&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,mt,0,0,ft.width,ft.height,Lt,ft.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,mt,Yt,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):zt?P&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,mt,0,0,ft.width,ft.height,Lt,wt,ft.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,mt,Yt,ft.width,ft.height,0,Lt,wt,ft.data)}}}else{if(H=_.mipmaps,zt&&se){H.length>0&&ut++;let J=Mt(bt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ut,Yt,J.width,J.height)}for(let J=0;J<6;J++)if(et){zt?P&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,bt[J].width,bt[J].height,Lt,wt,bt[J].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Yt,bt[J].width,bt[J].height,0,Lt,wt,bt[J].data);for(let mt=0;mt<H.length;mt++){let Ht=H[mt].image[J].image;zt?P&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,mt+1,0,0,Ht.width,Ht.height,Lt,wt,Ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,mt+1,Yt,Ht.width,Ht.height,0,Lt,wt,Ht.data)}}else{zt?P&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Lt,wt,bt[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Yt,Lt,wt,bt[J]);for(let mt=0;mt<H.length;mt++){let ft=H[mt];zt?P&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,mt+1,0,0,Lt,wt,ft.image[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,mt+1,Yt,Lt,wt,ft.image[J])}}}m(_)&&f(i.TEXTURE_CUBE_MAP),X.__version=K.version,_.onUpdate&&_.onUpdate(_)}S.__version=_.version}function gt(S,_,N,G,K,X){let Et=r.convert(N.format,N.colorSpace),dt=r.convert(N.type),_t=b(N.internalFormat,Et,dt,N.colorSpace),qt=n.get(_),et=n.get(N);if(et.__renderTarget=_,!qt.__hasExternalTextures){let bt=Math.max(1,_.width>>X),Ot=Math.max(1,_.height>>X);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,X,_t,bt,Ot,_.depth,0,Et,dt,null):e.texImage2D(K,X,_t,bt,Ot,0,Et,dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,S),yt(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,G,K,et.__webglTexture,0,j(_)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,G,K,et.__webglTexture,X),e.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(S,_,N){if(i.bindRenderbuffer(i.RENDERBUFFER,S),_.depthBuffer){let G=_.depthTexture,K=G&&G.isDepthTexture?G.type:null,X=M(_.stencilBuffer,K),Et=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=j(_);yt(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,dt,X,_.width,_.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,dt,X,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,X,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,S)}else{let G=_.textures;for(let K=0;K<G.length;K++){let X=G[K],Et=r.convert(X.format,X.colorSpace),dt=r.convert(X.type),_t=b(X.internalFormat,Et,dt,X.colorSpace),qt=j(_);N&&yt(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,qt,_t,_.width,_.height):yt(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qt,_t,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,_t,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function It(S,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,S),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let G=n.get(_.depthTexture);G.__renderTarget=_,(!G.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),$(_.depthTexture,0);let K=G.__webglTexture,X=j(_);if(_.depthTexture.format===yi)yt(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0);else if(_.depthTexture.format===Ai)yt(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Ut(S){let _=n.get(S),N=S.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==S.depthTexture){let G=S.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),G){let K=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,G.removeEventListener("dispose",K)};G.addEventListener("dispose",K),_.__depthDisposeCallback=K}_.__boundDepthTexture=G}if(S.depthTexture&&!_.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");It(_.__webglFramebuffer,S)}else if(N){_.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[G]),_.__webglDepthbuffer[G]===void 0)_.__webglDepthbuffer[G]=i.createRenderbuffer(),rt(_.__webglDepthbuffer[G],S,!1);else{let K=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=_.__webglDepthbuffer[G];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,X)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),rt(_.__webglDepthbuffer,S,!1);else{let G=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,G,i.RENDERBUFFER,K)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Pt(S,_,N){let G=n.get(S);_!==void 0&&gt(G.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&Ut(S)}function kt(S){let _=S.texture,N=n.get(S),G=n.get(_);S.addEventListener("dispose",C);let K=S.textures,X=S.isWebGLCubeRenderTarget===!0,Et=K.length>1;if(Et||(G.__webglTexture===void 0&&(G.__webglTexture=i.createTexture()),G.__version=_.version,a.memory.textures++),X){N.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(_.mipmaps&&_.mipmaps.length>0){N.__webglFramebuffer[dt]=[];for(let _t=0;_t<_.mipmaps.length;_t++)N.__webglFramebuffer[dt][_t]=i.createFramebuffer()}else N.__webglFramebuffer[dt]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){N.__webglFramebuffer=[];for(let dt=0;dt<_.mipmaps.length;dt++)N.__webglFramebuffer[dt]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(Et)for(let dt=0,_t=K.length;dt<_t;dt++){let qt=n.get(K[dt]);qt.__webglTexture===void 0&&(qt.__webglTexture=i.createTexture(),a.memory.textures++)}if(S.samples>0&&yt(S)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let dt=0;dt<K.length;dt++){let _t=K[dt];N.__webglColorRenderbuffer[dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[dt]);let qt=r.convert(_t.format,_t.colorSpace),et=r.convert(_t.type),bt=b(_t.internalFormat,qt,et,_t.colorSpace,S.isXRRenderTarget===!0),Ot=j(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot,bt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,N.__webglColorRenderbuffer[dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),rt(N.__webglDepthRenderbuffer,S,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture),Nt(i.TEXTURE_CUBE_MAP,_);for(let dt=0;dt<6;dt++)if(_.mipmaps&&_.mipmaps.length>0)for(let _t=0;_t<_.mipmaps.length;_t++)gt(N.__webglFramebuffer[dt][_t],S,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,_t);else gt(N.__webglFramebuffer[dt],S,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);m(_)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Et){for(let dt=0,_t=K.length;dt<_t;dt++){let qt=K[dt],et=n.get(qt);e.bindTexture(i.TEXTURE_2D,et.__webglTexture),Nt(i.TEXTURE_2D,qt),gt(N.__webglFramebuffer,S,qt,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,0),m(qt)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let dt=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(dt=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,G.__webglTexture),Nt(dt,_),_.mipmaps&&_.mipmaps.length>0)for(let _t=0;_t<_.mipmaps.length;_t++)gt(N.__webglFramebuffer[_t],S,_,i.COLOR_ATTACHMENT0,dt,_t);else gt(N.__webglFramebuffer,S,_,i.COLOR_ATTACHMENT0,dt,0);m(_)&&f(dt),e.unbindTexture()}S.depthBuffer&&Ut(S)}function Z(S){let _=S.textures;for(let N=0,G=_.length;N<G;N++){let K=_[N];if(m(K)){let X=T(S),Et=n.get(K).__webglTexture;e.bindTexture(X,Et),f(X),e.unbindTexture()}}}let tt=[],E=[];function Tt(S){if(S.samples>0){if(yt(S)===!1){let _=S.textures,N=S.width,G=S.height,K=i.COLOR_BUFFER_BIT,X=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=n.get(S),dt=_.length>1;if(dt)for(let _t=0;_t<_.length;_t++)e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let _t=0;_t<_.length;_t++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),dt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Et.__webglColorRenderbuffer[_t]);let qt=n.get(_[_t]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,qt,0)}i.blitFramebuffer(0,0,N,G,0,0,N,G,K,i.NEAREST),c===!0&&(tt.length=0,E.length=0,tt.push(i.COLOR_ATTACHMENT0+_t),S.depthBuffer&&S.resolveDepthBuffer===!1&&(tt.push(X),E.push(X),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,E)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,tt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),dt)for(let _t=0;_t<_.length;_t++){e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,Et.__webglColorRenderbuffer[_t]);let qt=n.get(_[_t]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&c){let _=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function j(S){return Math.min(s.maxSamples,S.samples)}function yt(S){let _=n.get(S);return S.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function ct(S){let _=a.render.frame;h.get(S)!==_&&(h.set(S,_),S.update())}function Ft(S,_){let N=S.colorSpace,G=S.format,K=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||N!==Ui&&N!==An&&(Jt.getTransfer(N)===re?(G!==$e||K!==mn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),_}function Mt(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(l.width=S.naturalWidth||S.width,l.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(l.width=S.displayWidth,l.height=S.displayHeight):(l.width=S.width,l.height=S.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=Y,this.setTexture2D=$,this.setTexture2DArray=B,this.setTexture3D=it,this.setTextureCube=V,this.rebindTextures=Pt,this.setupRenderTarget=kt,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=Tt,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=yt}function um(i,t){function e(n,s=An){let r,a=Jt.getTransfer(s);if(n===mn)return i.UNSIGNED_BYTE;if(n===Ro)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Io)return i.UNSIGNED_SHORT_5_5_5_1;if(n===sl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nl)return i.BYTE;if(n===il)return i.SHORT;if(n===Qi)return i.UNSIGNED_SHORT;if(n===Co)return i.INT;if(n===$n)return i.UNSIGNED_INT;if(n===dn)return i.FLOAT;if(n===hs)return i.HALF_FLOAT;if(n===rl)return i.ALPHA;if(n===al)return i.RGB;if(n===$e)return i.RGBA;if(n===ol)return i.LUMINANCE;if(n===cl)return i.LUMINANCE_ALPHA;if(n===yi)return i.DEPTH_COMPONENT;if(n===Ai)return i.DEPTH_STENCIL;if(n===ll)return i.RED;if(n===Po)return i.RED_INTEGER;if(n===hl)return i.RG;if(n===Lo)return i.RG_INTEGER;if(n===Do)return i.RGBA_INTEGER;if(n===ks||n===Vs||n===Hs||n===Gs)if(a===re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ks)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Vs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Hs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Gs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ks)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Vs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Hs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Gs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fa||n===pa||n===ma||n===ga)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===pa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ma)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ga)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_a||n===xa||n===va)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_a||n===xa)return a===re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===va)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ya||n===Ma||n===Sa||n===ba||n===wa||n===Ea||n===Ta||n===Aa||n===Ca||n===Ra||n===Ia||n===Pa||n===La||n===Da)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ya)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ma)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sa)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ba)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wa)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ea)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ta)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Aa)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ca)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ra)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ia)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Pa)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===La)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Da)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ws||n===Ua||n===Na)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ws)return a===re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ua)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Na)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ul||n===Fa||n===Oa||n===Ba)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ws)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Fa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Oa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ba)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ti?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var eo=class extends Ee{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},en=class extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},dm={type:"move"},Zi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new en,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new en,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new en,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),f=this._getHandJoint(l,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,g=.005;l.inputState.pinching&&u>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(dm)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new en;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},fm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pm=`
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

}`,no=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Ne,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new sn({vertexShader:fm,fragmentShader:pm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new jt(new tr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},io=class extends Ln{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,p=null,g=null,x=new no,m=e.getContextAttributes(),f=null,T=null,b=[],M=[],O=new ht,R=null,C=new Ee;C.viewport=new ae;let U=new Ee;U.viewport=new ae;let w=[C,U],v=new eo,A=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let st=b[q];return st===void 0&&(st=new Zi,b[q]=st),st.getTargetRaySpace()},this.getControllerGrip=function(q){let st=b[q];return st===void 0&&(st=new Zi,b[q]=st),st.getGripSpace()},this.getHand=function(q){let st=b[q];return st===void 0&&(st=new Zi,b[q]=st),st.getHandSpace()};function F(q){let st=M.indexOf(q.inputSource);if(st===-1)return;let gt=b[st];gt!==void 0&&(gt.update(q.inputSource,q.frame,l||a),gt.dispatchEvent({type:q.type,data:q.inputSource}))}function W(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",$);for(let q=0;q<b.length;q++){let st=M[q];st!==null&&(M[q]=null,b[q].disconnect(st))}A=null,Y=null,x.reset(),t.setRenderTarget(f),p=null,u=null,d=null,s=null,T=null,$t.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(O.width,O.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",W),s.addEventListener("inputsourceschange",$),m.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(O),s.renderState.layers===void 0){let st={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,st),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),T=new gn(p.framebufferWidth,p.framebufferHeight,{format:$e,type:mn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let st=null,gt=null,rt=null;m.depth&&(rt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=m.stencil?Ai:yi,gt=m.stencil?Ti:$n);let It={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(It),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),T=new gn(u.textureWidth,u.textureHeight,{format:$e,type:mn,depthTexture:new er(u.textureWidth,u.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),$t.setContext(s),$t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function $(q){for(let st=0;st<q.removed.length;st++){let gt=q.removed[st],rt=M.indexOf(gt);rt>=0&&(M[rt]=null,b[rt].disconnect(gt))}for(let st=0;st<q.added.length;st++){let gt=q.added[st],rt=M.indexOf(gt);if(rt===-1){for(let Ut=0;Ut<b.length;Ut++)if(Ut>=M.length){M.push(gt),rt=Ut;break}else if(M[Ut]===null){M[Ut]=gt,rt=Ut;break}if(rt===-1)break}let It=b[rt];It&&It.connect(gt)}}let B=new I,it=new I;function V(q,st,gt){B.setFromMatrixPosition(st.matrixWorld),it.setFromMatrixPosition(gt.matrixWorld);let rt=B.distanceTo(it),It=st.projectionMatrix.elements,Ut=gt.projectionMatrix.elements,Pt=It[14]/(It[10]-1),kt=It[14]/(It[10]+1),Z=(It[9]+1)/It[5],tt=(It[9]-1)/It[5],E=(It[8]-1)/It[0],Tt=(Ut[8]+1)/Ut[0],j=Pt*E,yt=Pt*Tt,ct=rt/(-E+Tt),Ft=ct*-E;if(st.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Ft),q.translateZ(ct),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),It[10]===-1)q.projectionMatrix.copy(st.projectionMatrix),q.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{let Mt=Pt+ct,S=kt+ct,_=j-Ft,N=yt+(rt-Ft),G=Z*kt/S*Mt,K=tt*kt/S*Mt;q.projectionMatrix.makePerspective(_,N,G,K,Mt,S),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function lt(q,st){st===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(st.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let st=q.near,gt=q.far;x.texture!==null&&(x.depthNear>0&&(st=x.depthNear),x.depthFar>0&&(gt=x.depthFar)),v.near=U.near=C.near=st,v.far=U.far=C.far=gt,(A!==v.near||Y!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),A=v.near,Y=v.far),C.layers.mask=q.layers.mask|2,U.layers.mask=q.layers.mask|4,v.layers.mask=C.layers.mask|U.layers.mask;let rt=q.parent,It=v.cameras;lt(v,rt);for(let Ut=0;Ut<It.length;Ut++)lt(It[Ut],rt);It.length===2?V(v,C,U):v.projectionMatrix.copy(C.projectionMatrix),at(q,v,rt)};function at(q,st,gt){gt===null?q.matrix.copy(st.matrixWorld):(q.matrix.copy(gt.matrixWorld),q.matrix.invert(),q.matrix.multiply(st.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(st.projectionMatrix),q.projectionMatrixInverse.copy(st.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=ka*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(q){c=q,u!==null&&(u.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(v)};let vt=null;function Nt(q,st){if(h=st.getViewerPose(l||a),g=st,h!==null){let gt=h.views;p!==null&&(t.setRenderTargetFramebuffer(T,p.framebuffer),t.setRenderTarget(T));let rt=!1;gt.length!==v.cameras.length&&(v.cameras.length=0,rt=!0);for(let Ut=0;Ut<gt.length;Ut++){let Pt=gt[Ut],kt=null;if(p!==null)kt=p.getViewport(Pt);else{let tt=d.getViewSubImage(u,Pt);kt=tt.viewport,Ut===0&&(t.setRenderTargetTextures(T,tt.colorTexture,u.ignoreDepthValues?void 0:tt.depthStencilTexture),t.setRenderTarget(T))}let Z=w[Ut];Z===void 0&&(Z=new Ee,Z.layers.enable(Ut),Z.viewport=new ae,w[Ut]=Z),Z.matrix.fromArray(Pt.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(Pt.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(kt.x,kt.y,kt.width,kt.height),Ut===0&&(v.matrix.copy(Z.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),rt===!0&&v.cameras.push(Z)}let It=s.enabledFeatures;if(It&&It.includes("depth-sensing")){let Ut=d.getDepthInformation(gt[0]);Ut&&Ut.isValid&&Ut.texture&&x.init(t,Ut,s.renderState)}}for(let gt=0;gt<b.length;gt++){let rt=M[gt],It=b[gt];rt!==null&&It!==void 0&&It.update(rt,st,l||a)}vt&&vt(q,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),g=null}let $t=new _l;$t.setAnimationLoop(Nt),this.setAnimationLoop=function(q){vt=q},this.dispose=function(){}}},Hn=new nn,mm=new ue;function gm(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,gl(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,T,b,M){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),d(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,M)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),x(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?c(m,f,T,b):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Te&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Te&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let T=t.get(f),b=T.envMap,M=T.envMapRotation;b&&(m.envMap.value=b,Hn.copy(M),Hn.x*=-1,Hn.y*=-1,Hn.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Hn.y*=-1,Hn.z*=-1),m.envMapRotation.value.setFromMatrix4(mm.makeRotationFromEuler(Hn)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,T,b){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*T,m.scale.value=b*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,T){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Te&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){let T=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function _m(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(T,b){let M=b.program;n.uniformBlockBinding(T,M)}function l(T,b){let M=s[T.id];M===void 0&&(g(T),M=h(T),s[T.id]=M,T.addEventListener("dispose",m));let O=b.program;n.updateUBOMapping(T,O);let R=t.render.frame;r[T.id]!==R&&(u(T),r[T.id]=R)}function h(T){let b=d();T.__bindingPointIndex=b;let M=i.createBuffer(),O=T.__size,R=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,O,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,M),M}function d(){for(let T=0;T<o;T++)if(a.indexOf(T)===-1)return a.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(T){let b=s[T.id],M=T.uniforms,O=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let R=0,C=M.length;R<C;R++){let U=Array.isArray(M[R])?M[R]:[M[R]];for(let w=0,v=U.length;w<v;w++){let A=U[w];if(p(A,R,w,O)===!0){let Y=A.__offset,F=Array.isArray(A.value)?A.value:[A.value],W=0;for(let $=0;$<F.length;$++){let B=F[$],it=x(B);typeof B=="number"||typeof B=="boolean"?(A.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,Y+W,A.__data)):B.isMatrix3?(A.__data[0]=B.elements[0],A.__data[1]=B.elements[1],A.__data[2]=B.elements[2],A.__data[3]=0,A.__data[4]=B.elements[3],A.__data[5]=B.elements[4],A.__data[6]=B.elements[5],A.__data[7]=0,A.__data[8]=B.elements[6],A.__data[9]=B.elements[7],A.__data[10]=B.elements[8],A.__data[11]=0):(B.toArray(A.__data,W),W+=it.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Y,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(T,b,M,O){let R=T.value,C=b+"_"+M;if(O[C]===void 0)return typeof R=="number"||typeof R=="boolean"?O[C]=R:O[C]=R.clone(),!0;{let U=O[C];if(typeof R=="number"||typeof R=="boolean"){if(U!==R)return O[C]=R,!0}else if(U.equals(R)===!1)return U.copy(R),!0}return!1}function g(T){let b=T.uniforms,M=0,O=16;for(let C=0,U=b.length;C<U;C++){let w=Array.isArray(b[C])?b[C]:[b[C]];for(let v=0,A=w.length;v<A;v++){let Y=w[v],F=Array.isArray(Y.value)?Y.value:[Y.value];for(let W=0,$=F.length;W<$;W++){let B=F[W],it=x(B),V=M%O,lt=V%it.boundary,at=V+lt;M+=lt,at!==0&&O-at<it.storage&&(M+=O-at),Y.__data=new Float32Array(it.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=M,M+=it.storage}}}let R=M%O;return R>0&&(M+=O-R),T.__size=M,T.__cache={},this}function x(T){let b={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(b.boundary=4,b.storage=4):T.isVector2?(b.boundary=8,b.storage=8):T.isVector3||T.isColor?(b.boundary=16,b.storage=12):T.isVector4?(b.boundary=16,b.storage=16):T.isMatrix3?(b.boundary=48,b.storage=48):T.isMatrix4?(b.boundary=64,b.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),b}function m(T){let b=T.target;b.removeEventListener("dispose",m);let M=a.indexOf(b.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function f(){for(let T in s)i.deleteBuffer(s[T]);a=[],s={},r={}}return{bind:c,update:l,dispose:f}}var nr=class{constructor(t={}){let{canvas:e=yh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,f=null,T=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Pe,this.toneMapping=Rn,this.toneMappingExposure=1;let M=this,O=!1,R=0,C=0,U=null,w=-1,v=null,A=new ae,Y=new ae,F=null,W=new Kt(0),$=0,B=e.width,it=e.height,V=1,lt=null,at=null,vt=new ae(0,0,B,it),Nt=new ae(0,0,B,it),$t=!1,q=new ns,st=!1,gt=!1,rt=new ue,It=new ue,Ut=new I,Pt=new ae,kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Z=!1;function tt(){return U===null?V:1}let E=n;function Tt(y,L){return e.getContext(y,L)}try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ao}`),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),E===null){let L="webgl2";if(E=Tt(L,y),E===null)throw Tt(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let j,yt,ct,Ft,Mt,S,_,N,G,K,X,Et,dt,_t,qt,et,bt,Ot,Lt,wt,Yt,zt,se,P;function ut(){j=new Df(E),j.init(),zt=new um(E,j),yt=new Af(E,j,t,zt),ct=new cm(E,j),yt.reverseDepthBuffer&&u&&ct.buffers.depth.setReversed(!0),Ft=new Ff(E),Mt=new $p,S=new hm(E,j,ct,Mt,yt,zt,Ft),_=new Rf(M),N=new Lf(M),G=new Hh(E),se=new Ef(E,G),K=new Uf(E,G,Ft,se),X=new Bf(E,K,G,Ft),Lt=new Of(E,yt,S),et=new Cf(Mt),Et=new Zp(M,_,N,j,yt,se,et),dt=new gm(M,Mt),_t=new Kp,qt=new im(j),Ot=new wf(M,_,N,ct,X,p,c),bt=new am(M,X,yt),P=new _m(E,Ft,yt,ct),wt=new Tf(E,j,Ft),Yt=new Nf(E,j,Ft),Ft.programs=Et.programs,M.capabilities=yt,M.extensions=j,M.properties=Mt,M.renderLists=_t,M.shadowMap=bt,M.state=ct,M.info=Ft}ut();let H=new io(M,E);this.xr=H,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){let y=j.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=j.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(y){y!==void 0&&(V=y,this.setSize(B,it,!1))},this.getSize=function(y){return y.set(B,it)},this.setSize=function(y,L,z=!0){if(H.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=y,it=L,e.width=Math.floor(y*V),e.height=Math.floor(L*V),z===!0&&(e.style.width=y+"px",e.style.height=L+"px"),this.setViewport(0,0,y,L)},this.getDrawingBufferSize=function(y){return y.set(B*V,it*V).floor()},this.setDrawingBufferSize=function(y,L,z){B=y,it=L,V=z,e.width=Math.floor(y*z),e.height=Math.floor(L*z),this.setViewport(0,0,y,L)},this.getCurrentViewport=function(y){return y.copy(A)},this.getViewport=function(y){return y.copy(vt)},this.setViewport=function(y,L,z,k){y.isVector4?vt.set(y.x,y.y,y.z,y.w):vt.set(y,L,z,k),ct.viewport(A.copy(vt).multiplyScalar(V).round())},this.getScissor=function(y){return y.copy(Nt)},this.setScissor=function(y,L,z,k){y.isVector4?Nt.set(y.x,y.y,y.z,y.w):Nt.set(y,L,z,k),ct.scissor(Y.copy(Nt).multiplyScalar(V).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(y){ct.setScissorTest($t=y)},this.setOpaqueSort=function(y){lt=y},this.setTransparentSort=function(y){at=y},this.getClearColor=function(y){return y.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor.apply(Ot,arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha.apply(Ot,arguments)},this.clear=function(y=!0,L=!0,z=!0){let k=0;if(y){let D=!1;if(U!==null){let ot=U.texture.format;D=ot===Do||ot===Lo||ot===Po}if(D){let ot=U.texture.type,xt=ot===mn||ot===$n||ot===Qi||ot===Ti||ot===Ro||ot===Io,At=Ot.getClearColor(),Ct=Ot.getClearAlpha(),Vt=At.r,Gt=At.g,Rt=At.b;xt?(g[0]=Vt,g[1]=Gt,g[2]=Rt,g[3]=Ct,E.clearBufferuiv(E.COLOR,0,g)):(x[0]=Vt,x[1]=Gt,x[2]=Rt,x[3]=Ct,E.clearBufferiv(E.COLOR,0,x))}else k|=E.COLOR_BUFFER_BIT}L&&(k|=E.DEPTH_BUFFER_BIT),z&&(k|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),_t.dispose(),qt.dispose(),Mt.dispose(),_.dispose(),N.dispose(),X.dispose(),se.dispose(),P.dispose(),Et.dispose(),H.dispose(),H.removeEventListener("sessionstart",Zt),H.removeEventListener("sessionend",te),_e.stop()};function J(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),O=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),O=!1;let y=Ft.autoReset,L=bt.enabled,z=bt.autoUpdate,k=bt.needsUpdate,D=bt.type;ut(),Ft.autoReset=y,bt.enabled=L,bt.autoUpdate=z,bt.needsUpdate=k,bt.type=D}function ft(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Ht(y){let L=y.target;L.removeEventListener("dispose",Ht),ee(L)}function ee(y){Q(y),Mt.remove(y)}function Q(y){let L=Mt.get(y).programs;L!==void 0&&(L.forEach(function(z){Et.releaseProgram(z)}),y.isShaderMaterial&&Et.releaseShaderCache(y))}this.renderBufferDirect=function(y,L,z,k,D,ot){L===null&&(L=kt);let xt=D.isMesh&&D.matrixWorld.determinant()<0,At=Rl(y,L,z,k,D);ct.setMaterial(k,xt);let Ct=z.index,Vt=1;if(k.wireframe===!0){if(Ct=K.getWireframeAttribute(z),Ct===void 0)return;Vt=2}let Gt=z.drawRange,Rt=z.attributes.position,Qt=Gt.start*Vt,oe=(Gt.start+Gt.count)*Vt;ot!==null&&(Qt=Math.max(Qt,ot.start*Vt),oe=Math.min(oe,(ot.start+ot.count)*Vt)),Ct!==null?(Qt=Math.max(Qt,0),oe=Math.min(oe,Ct.count)):Rt!=null&&(Qt=Math.max(Qt,0),oe=Math.min(oe,Rt.count));let ce=oe-Qt;if(ce<0||ce===1/0)return;se.setup(D,k,At,z,Ct);let Re,ne=wt;if(Ct!==null&&(Re=G.get(Ct),ne=Yt,ne.setIndex(Re)),D.isMesh)k.wireframe===!0?(ct.setLineWidth(k.wireframeLinewidth*tt()),ne.setMode(E.LINES)):ne.setMode(E.TRIANGLES);else if(D.isLine){let Dt=k.linewidth;Dt===void 0&&(Dt=1),ct.setLineWidth(Dt*tt()),D.isLineSegments?ne.setMode(E.LINES):D.isLineLoop?ne.setMode(E.LINE_LOOP):ne.setMode(E.LINE_STRIP)}else D.isPoints?ne.setMode(E.POINTS):D.isSprite&&ne.setMode(E.TRIANGLES);if(D.isBatchedMesh)if(D._multiDrawInstances!==null)ne.renderMultiDrawInstances(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount,D._multiDrawInstances);else if(j.get("WEBGL_multi_draw"))ne.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else{let Dt=D._multiDrawStarts,rn=D._multiDrawCounts,ie=D._multiDrawCount,Ge=Ct?G.get(Ct).bytesPerElement:1,ni=Mt.get(k).currentProgram.getUniforms();for(let Le=0;Le<ie;Le++)ni.setValue(E,"_gl_DrawID",Le),ne.render(Dt[Le]/Ge,rn[Le])}else if(D.isInstancedMesh)ne.renderInstances(Qt,ce,D.count);else if(z.isInstancedBufferGeometry){let Dt=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,rn=Math.min(z.instanceCount,Dt);ne.renderInstances(Qt,ce,rn)}else ne.render(Qt,ce)};function nt(y,L,z){y.transparent===!0&&y.side===Ze&&y.forceSinglePass===!1?(y.side=Te,y.needsUpdate=!0,ps(y,L,z),y.side=Pn,y.needsUpdate=!0,ps(y,L,z),y.side=Ze):ps(y,L,z)}this.compile=function(y,L,z=null){z===null&&(z=y),f=qt.get(z),f.init(L),b.push(f),z.traverseVisible(function(D){D.isLight&&D.layers.test(L.layers)&&(f.pushLight(D),D.castShadow&&f.pushShadow(D))}),y!==z&&y.traverseVisible(function(D){D.isLight&&D.layers.test(L.layers)&&(f.pushLight(D),D.castShadow&&f.pushShadow(D))}),f.setupLights();let k=new Set;return y.traverse(function(D){if(!(D.isMesh||D.isPoints||D.isLine||D.isSprite))return;let ot=D.material;if(ot)if(Array.isArray(ot))for(let xt=0;xt<ot.length;xt++){let At=ot[xt];nt(At,z,D),k.add(At)}else nt(ot,z,D),k.add(ot)}),b.pop(),f=null,k},this.compileAsync=function(y,L,z=null){let k=this.compile(y,L,z);return new Promise(D=>{function ot(){if(k.forEach(function(xt){Mt.get(xt).currentProgram.isReady()&&k.delete(xt)}),k.size===0){D(y);return}setTimeout(ot,10)}j.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let Bt=null;function St(y){Bt&&Bt(y)}function Zt(){_e.stop()}function te(){_e.start()}let _e=new _l;_e.setAnimationLoop(St),typeof self<"u"&&_e.setContext(self),this.setAnimationLoop=function(y){Bt=y,H.setAnimationLoop(y),y===null?_e.stop():_e.start()},H.addEventListener("sessionstart",Zt),H.addEventListener("sessionend",te),this.render=function(y,L){if(L!==void 0&&L.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),H.enabled===!0&&H.isPresenting===!0&&(H.cameraAutoUpdate===!0&&H.updateCamera(L),L=H.getCamera()),y.isScene===!0&&y.onBeforeRender(M,y,L,U),f=qt.get(y,b.length),f.init(L),b.push(f),It.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),q.setFromProjectionMatrix(It),gt=this.localClippingEnabled,st=et.init(this.clippingPlanes,gt),m=_t.get(y,T.length),m.init(),T.push(m),H.enabled===!0&&H.isPresenting===!0){let ot=M.xr.getDepthSensingMesh();ot!==null&&Me(ot,L,-1/0,M.sortObjects)}Me(y,L,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(lt,at),Z=H.enabled===!1||H.isPresenting===!1||H.hasDepthSensing()===!1,Z&&Ot.addToRenderList(m,y),this.info.render.frame++,st===!0&&et.beginShadows();let z=f.state.shadowsArray;bt.render(z,y,L),st===!0&&et.endShadows(),this.info.autoReset===!0&&this.info.reset();let k=m.opaque,D=m.transmissive;if(f.setupLights(),L.isArrayCamera){let ot=L.cameras;if(D.length>0)for(let xt=0,At=ot.length;xt<At;xt++){let Ct=ot[xt];Bo(k,D,y,Ct)}Z&&Ot.render(y);for(let xt=0,At=ot.length;xt<At;xt++){let Ct=ot[xt];ve(m,y,Ct,Ct.viewport)}}else D.length>0&&Bo(k,D,y,L),Z&&Ot.render(y),ve(m,y,L);U!==null&&(S.updateMultisampleRenderTarget(U),S.updateRenderTargetMipmap(U)),y.isScene===!0&&y.onAfterRender(M,y,L),se.resetDefaultState(),w=-1,v=null,b.pop(),b.length>0?(f=b[b.length-1],st===!0&&et.setGlobalState(M.clippingPlanes,f.state.camera)):f=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function Me(y,L,z,k){if(y.visible===!1)return;if(y.layers.test(L.layers)){if(y.isGroup)z=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(L);else if(y.isLight)f.pushLight(y),y.castShadow&&f.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||q.intersectsSprite(y)){k&&Pt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(It);let xt=X.update(y),At=y.material;At.visible&&m.push(y,xt,At,z,Pt.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||q.intersectsObject(y))){let xt=X.update(y),At=y.material;if(k&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Pt.copy(y.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Pt.copy(xt.boundingSphere.center)),Pt.applyMatrix4(y.matrixWorld).applyMatrix4(It)),Array.isArray(At)){let Ct=xt.groups;for(let Vt=0,Gt=Ct.length;Vt<Gt;Vt++){let Rt=Ct[Vt],Qt=At[Rt.materialIndex];Qt&&Qt.visible&&m.push(y,xt,Qt,z,Pt.z,Rt)}}else At.visible&&m.push(y,xt,At,z,Pt.z,null)}}let ot=y.children;for(let xt=0,At=ot.length;xt<At;xt++)Me(ot[xt],L,z,k)}function ve(y,L,z,k){let D=y.opaque,ot=y.transmissive,xt=y.transparent;f.setupLightsView(z),st===!0&&et.setGlobalState(M.clippingPlanes,z),k&&ct.viewport(A.copy(k)),D.length>0&&fs(D,L,z),ot.length>0&&fs(ot,L,z),xt.length>0&&fs(xt,L,z),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function Bo(y,L,z,k){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[k.id]===void 0&&(f.state.transmissionRenderTarget[k.id]=new gn(1,1,{generateMipmaps:!0,type:j.has("EXT_color_buffer_half_float")||j.has("EXT_color_buffer_float")?hs:mn,minFilter:Zn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Jt.workingColorSpace}));let ot=f.state.transmissionRenderTarget[k.id],xt=k.viewport||A;ot.setSize(xt.z,xt.w);let At=M.getRenderTarget();M.setRenderTarget(ot),M.getClearColor(W),$=M.getClearAlpha(),$<1&&M.setClearColor(16777215,.5),M.clear(),Z&&Ot.render(z);let Ct=M.toneMapping;M.toneMapping=Rn;let Vt=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),f.setupLightsView(k),st===!0&&et.setGlobalState(M.clippingPlanes,k),fs(y,z,k),S.updateMultisampleRenderTarget(ot),S.updateRenderTargetMipmap(ot),j.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let Rt=0,Qt=L.length;Rt<Qt;Rt++){let oe=L[Rt],ce=oe.object,Re=oe.geometry,ne=oe.material,Dt=oe.group;if(ne.side===Ze&&ce.layers.test(k.layers)){let rn=ne.side;ne.side=Te,ne.needsUpdate=!0,zo(ce,z,k,Re,ne,Dt),ne.side=rn,ne.needsUpdate=!0,Gt=!0}}Gt===!0&&(S.updateMultisampleRenderTarget(ot),S.updateRenderTargetMipmap(ot))}M.setRenderTarget(At),M.setClearColor(W,$),Vt!==void 0&&(k.viewport=Vt),M.toneMapping=Ct}function fs(y,L,z){let k=L.isScene===!0?L.overrideMaterial:null;for(let D=0,ot=y.length;D<ot;D++){let xt=y[D],At=xt.object,Ct=xt.geometry,Vt=k===null?xt.material:k,Gt=xt.group;At.layers.test(z.layers)&&zo(At,L,z,Ct,Vt,Gt)}}function zo(y,L,z,k,D,ot){y.onBeforeRender(M,L,z,k,D,ot),y.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),D.onBeforeRender(M,L,z,k,y,ot),D.transparent===!0&&D.side===Ze&&D.forceSinglePass===!1?(D.side=Te,D.needsUpdate=!0,M.renderBufferDirect(z,L,k,D,y,ot),D.side=Pn,D.needsUpdate=!0,M.renderBufferDirect(z,L,k,D,y,ot),D.side=Ze):M.renderBufferDirect(z,L,k,D,y,ot),y.onAfterRender(M,L,z,k,D,ot)}function ps(y,L,z){L.isScene!==!0&&(L=kt);let k=Mt.get(y),D=f.state.lights,ot=f.state.shadowsArray,xt=D.state.version,At=Et.getParameters(y,D.state,ot,L,z),Ct=Et.getProgramCacheKey(At),Vt=k.programs;k.environment=y.isMeshStandardMaterial?L.environment:null,k.fog=L.fog,k.envMap=(y.isMeshStandardMaterial?N:_).get(y.envMap||k.environment),k.envMapRotation=k.environment!==null&&y.envMap===null?L.environmentRotation:y.envMapRotation,Vt===void 0&&(y.addEventListener("dispose",Ht),Vt=new Map,k.programs=Vt);let Gt=Vt.get(Ct);if(Gt!==void 0){if(k.currentProgram===Gt&&k.lightsStateVersion===xt)return Vo(y,At),Gt}else At.uniforms=Et.getUniforms(y),y.onBeforeCompile(At,M),Gt=Et.acquireProgram(At,Ct),Vt.set(Ct,Gt),k.uniforms=At.uniforms;let Rt=k.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Rt.clippingPlanes=et.uniform),Vo(y,At),k.needsLights=Pl(y),k.lightsStateVersion=xt,k.needsLights&&(Rt.ambientLightColor.value=D.state.ambient,Rt.lightProbe.value=D.state.probe,Rt.directionalLights.value=D.state.directional,Rt.directionalLightShadows.value=D.state.directionalShadow,Rt.spotLights.value=D.state.spot,Rt.spotLightShadows.value=D.state.spotShadow,Rt.rectAreaLights.value=D.state.rectArea,Rt.ltc_1.value=D.state.rectAreaLTC1,Rt.ltc_2.value=D.state.rectAreaLTC2,Rt.pointLights.value=D.state.point,Rt.pointLightShadows.value=D.state.pointShadow,Rt.hemisphereLights.value=D.state.hemi,Rt.directionalShadowMap.value=D.state.directionalShadowMap,Rt.directionalShadowMatrix.value=D.state.directionalShadowMatrix,Rt.spotShadowMap.value=D.state.spotShadowMap,Rt.spotLightMatrix.value=D.state.spotLightMatrix,Rt.spotLightMap.value=D.state.spotLightMap,Rt.pointShadowMap.value=D.state.pointShadowMap,Rt.pointShadowMatrix.value=D.state.pointShadowMatrix),k.currentProgram=Gt,k.uniformsList=null,Gt}function ko(y){if(y.uniformsList===null){let L=y.currentProgram.getUniforms();y.uniformsList=Si.seqWithValue(L.seq,y.uniforms)}return y.uniformsList}function Vo(y,L){let z=Mt.get(y);z.outputColorSpace=L.outputColorSpace,z.batching=L.batching,z.batchingColor=L.batchingColor,z.instancing=L.instancing,z.instancingColor=L.instancingColor,z.instancingMorph=L.instancingMorph,z.skinning=L.skinning,z.morphTargets=L.morphTargets,z.morphNormals=L.morphNormals,z.morphColors=L.morphColors,z.morphTargetsCount=L.morphTargetsCount,z.numClippingPlanes=L.numClippingPlanes,z.numIntersection=L.numClipIntersection,z.vertexAlphas=L.vertexAlphas,z.vertexTangents=L.vertexTangents,z.toneMapping=L.toneMapping}function Rl(y,L,z,k,D){L.isScene!==!0&&(L=kt),S.resetTextureUnits();let ot=L.fog,xt=k.isMeshStandardMaterial?L.environment:null,At=U===null?M.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Ui,Ct=(k.isMeshStandardMaterial?N:_).get(k.envMap||xt),Vt=k.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Gt=!!z.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Rt=!!z.morphAttributes.position,Qt=!!z.morphAttributes.normal,oe=!!z.morphAttributes.color,ce=Rn;k.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(ce=M.toneMapping);let Re=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ne=Re!==void 0?Re.length:0,Dt=Mt.get(k),rn=f.state.lights;if(st===!0&&(gt===!0||y!==v)){let Oe=y===v&&k.id===w;et.setState(k,y,Oe)}let ie=!1;k.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==rn.state.version||Dt.outputColorSpace!==At||D.isBatchedMesh&&Dt.batching===!1||!D.isBatchedMesh&&Dt.batching===!0||D.isBatchedMesh&&Dt.batchingColor===!0&&D.colorTexture===null||D.isBatchedMesh&&Dt.batchingColor===!1&&D.colorTexture!==null||D.isInstancedMesh&&Dt.instancing===!1||!D.isInstancedMesh&&Dt.instancing===!0||D.isSkinnedMesh&&Dt.skinning===!1||!D.isSkinnedMesh&&Dt.skinning===!0||D.isInstancedMesh&&Dt.instancingColor===!0&&D.instanceColor===null||D.isInstancedMesh&&Dt.instancingColor===!1&&D.instanceColor!==null||D.isInstancedMesh&&Dt.instancingMorph===!0&&D.morphTexture===null||D.isInstancedMesh&&Dt.instancingMorph===!1&&D.morphTexture!==null||Dt.envMap!==Ct||k.fog===!0&&Dt.fog!==ot||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==et.numPlanes||Dt.numIntersection!==et.numIntersection)||Dt.vertexAlphas!==Vt||Dt.vertexTangents!==Gt||Dt.morphTargets!==Rt||Dt.morphNormals!==Qt||Dt.morphColors!==oe||Dt.toneMapping!==ce||Dt.morphTargetsCount!==ne)&&(ie=!0):(ie=!0,Dt.__version=k.version);let Ge=Dt.currentProgram;ie===!0&&(Ge=ps(k,L,D));let ni=!1,Le=!1,Bi=!1,le=Ge.getUniforms(),Qe=Dt.uniforms;if(ct.useProgram(Ge.program)&&(ni=!0,Le=!0,Bi=!0),k.id!==w&&(w=k.id,Le=!0),ni||v!==y){ct.buffers.depth.getReversed()?(rt.copy(y.projectionMatrix),Sh(rt),bh(rt),le.setValue(E,"projectionMatrix",rt)):le.setValue(E,"projectionMatrix",y.projectionMatrix),le.setValue(E,"viewMatrix",y.matrixWorldInverse);let vn=le.map.cameraPosition;vn!==void 0&&vn.setValue(E,Ut.setFromMatrixPosition(y.matrixWorld)),yt.logarithmicDepthBuffer&&le.setValue(E,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&le.setValue(E,"isOrthographic",y.isOrthographicCamera===!0),v!==y&&(v=y,Le=!0,Bi=!0)}if(D.isSkinnedMesh){le.setOptional(E,D,"bindMatrix"),le.setOptional(E,D,"bindMatrixInverse");let Oe=D.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),le.setValue(E,"boneTexture",Oe.boneTexture,S))}D.isBatchedMesh&&(le.setOptional(E,D,"batchingTexture"),le.setValue(E,"batchingTexture",D._matricesTexture,S),le.setOptional(E,D,"batchingIdTexture"),le.setValue(E,"batchingIdTexture",D._indirectTexture,S),le.setOptional(E,D,"batchingColorTexture"),D._colorsTexture!==null&&le.setValue(E,"batchingColorTexture",D._colorsTexture,S));let zi=z.morphAttributes;if((zi.position!==void 0||zi.normal!==void 0||zi.color!==void 0)&&Lt.update(D,z,Ge),(Le||Dt.receiveShadow!==D.receiveShadow)&&(Dt.receiveShadow=D.receiveShadow,le.setValue(E,"receiveShadow",D.receiveShadow)),k.isMeshGouraudMaterial&&k.envMap!==null&&(Qe.envMap.value=Ct,Qe.flipEnvMap.value=Ct.isCubeTexture&&Ct.isRenderTargetTexture===!1?-1:1),k.isMeshStandardMaterial&&k.envMap===null&&L.environment!==null&&(Qe.envMapIntensity.value=L.environmentIntensity),Le&&(le.setValue(E,"toneMappingExposure",M.toneMappingExposure),Dt.needsLights&&Il(Qe,Bi),ot&&k.fog===!0&&dt.refreshFogUniforms(Qe,ot),dt.refreshMaterialUniforms(Qe,k,V,it,f.state.transmissionRenderTarget[y.id]),Si.upload(E,ko(Dt),Qe,S)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Si.upload(E,ko(Dt),Qe,S),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&le.setValue(E,"center",D.center),le.setValue(E,"modelViewMatrix",D.modelViewMatrix),le.setValue(E,"normalMatrix",D.normalMatrix),le.setValue(E,"modelMatrix",D.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){let Oe=k.uniformsGroups;for(let vn=0,yn=Oe.length;vn<yn;vn++){let Ho=Oe[vn];P.update(Ho,Ge),P.bind(Ho,Ge)}}return Ge}function Il(y,L){y.ambientLightColor.needsUpdate=L,y.lightProbe.needsUpdate=L,y.directionalLights.needsUpdate=L,y.directionalLightShadows.needsUpdate=L,y.pointLights.needsUpdate=L,y.pointLightShadows.needsUpdate=L,y.spotLights.needsUpdate=L,y.spotLightShadows.needsUpdate=L,y.rectAreaLights.needsUpdate=L,y.hemisphereLights.needsUpdate=L}function Pl(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(y,L,z){Mt.get(y.texture).__webglTexture=L,Mt.get(y.depthTexture).__webglTexture=z;let k=Mt.get(y);k.__hasExternalTextures=!0,k.__autoAllocateDepthBuffer=z===void 0,k.__autoAllocateDepthBuffer||j.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),k.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(y,L){let z=Mt.get(y);z.__webglFramebuffer=L,z.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(y,L=0,z=0){U=y,R=L,C=z;let k=!0,D=null,ot=!1,xt=!1;if(y){let Ct=Mt.get(y);if(Ct.__useDefaultFramebuffer!==void 0)ct.bindFramebuffer(E.FRAMEBUFFER,null),k=!1;else if(Ct.__webglFramebuffer===void 0)S.setupRenderTarget(y);else if(Ct.__hasExternalTextures)S.rebindTextures(y,Mt.get(y.texture).__webglTexture,Mt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Rt=y.depthTexture;if(Ct.__boundDepthTexture!==Rt){if(Rt!==null&&Mt.has(Rt)&&(y.width!==Rt.image.width||y.height!==Rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");S.setupDepthRenderbuffer(y)}}let Vt=y.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(xt=!0);let Gt=Mt.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Gt[L])?D=Gt[L][z]:D=Gt[L],ot=!0):y.samples>0&&S.useMultisampledRTT(y)===!1?D=Mt.get(y).__webglMultisampledFramebuffer:Array.isArray(Gt)?D=Gt[z]:D=Gt,A.copy(y.viewport),Y.copy(y.scissor),F=y.scissorTest}else A.copy(vt).multiplyScalar(V).floor(),Y.copy(Nt).multiplyScalar(V).floor(),F=$t;if(ct.bindFramebuffer(E.FRAMEBUFFER,D)&&k&&ct.drawBuffers(y,D),ct.viewport(A),ct.scissor(Y),ct.setScissorTest(F),ot){let Ct=Mt.get(y.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+L,Ct.__webglTexture,z)}else if(xt){let Ct=Mt.get(y.texture),Vt=L||0;E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,Ct.__webglTexture,z||0,Vt)}w=-1},this.readRenderTargetPixels=function(y,L,z,k,D,ot,xt){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Mt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&xt!==void 0&&(At=At[xt]),At){ct.bindFramebuffer(E.FRAMEBUFFER,At);try{let Ct=y.texture,Vt=Ct.format,Gt=Ct.type;if(!yt.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!yt.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=y.width-k&&z>=0&&z<=y.height-D&&E.readPixels(L,z,k,D,zt.convert(Vt),zt.convert(Gt),ot)}finally{let Ct=U!==null?Mt.get(U).__webglFramebuffer:null;ct.bindFramebuffer(E.FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(y,L,z,k,D,ot,xt){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Mt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&xt!==void 0&&(At=At[xt]),At){let Ct=y.texture,Vt=Ct.format,Gt=Ct.type;if(!yt.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!yt.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(L>=0&&L<=y.width-k&&z>=0&&z<=y.height-D){ct.bindFramebuffer(E.FRAMEBUFFER,At);let Rt=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,Rt),E.bufferData(E.PIXEL_PACK_BUFFER,ot.byteLength,E.STREAM_READ),E.readPixels(L,z,k,D,zt.convert(Vt),zt.convert(Gt),0);let Qt=U!==null?Mt.get(U).__webglFramebuffer:null;ct.bindFramebuffer(E.FRAMEBUFFER,Qt);let oe=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await Mh(E,oe,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,Rt),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,ot),E.deleteBuffer(Rt),E.deleteSync(oe),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(y,L=null,z=0){y.isTexture!==!0&&(qi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),L=arguments[0]||null,y=arguments[1]);let k=Math.pow(2,-z),D=Math.floor(y.image.width*k),ot=Math.floor(y.image.height*k),xt=L!==null?L.x:0,At=L!==null?L.y:0;S.setTexture2D(y,0),E.copyTexSubImage2D(E.TEXTURE_2D,z,0,0,xt,At,D,ot),ct.unbindTexture()},this.copyTextureToTexture=function(y,L,z=null,k=null,D=0){y.isTexture!==!0&&(qi("WebGLRenderer: copyTextureToTexture function signature has changed."),k=arguments[0]||null,y=arguments[1],L=arguments[2],D=arguments[3]||0,z=null);let ot,xt,At,Ct,Vt,Gt,Rt,Qt,oe,ce=y.isCompressedTexture?y.mipmaps[D]:y.image;z!==null?(ot=z.max.x-z.min.x,xt=z.max.y-z.min.y,At=z.isBox3?z.max.z-z.min.z:1,Ct=z.min.x,Vt=z.min.y,Gt=z.isBox3?z.min.z:0):(ot=ce.width,xt=ce.height,At=ce.depth||1,Ct=0,Vt=0,Gt=0),k!==null?(Rt=k.x,Qt=k.y,oe=k.z):(Rt=0,Qt=0,oe=0);let Re=zt.convert(L.format),ne=zt.convert(L.type),Dt;L.isData3DTexture?(S.setTexture3D(L,0),Dt=E.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(S.setTexture2DArray(L,0),Dt=E.TEXTURE_2D_ARRAY):(S.setTexture2D(L,0),Dt=E.TEXTURE_2D),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,L.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,L.unpackAlignment);let rn=E.getParameter(E.UNPACK_ROW_LENGTH),ie=E.getParameter(E.UNPACK_IMAGE_HEIGHT),Ge=E.getParameter(E.UNPACK_SKIP_PIXELS),ni=E.getParameter(E.UNPACK_SKIP_ROWS),Le=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,ce.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,ce.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Ct),E.pixelStorei(E.UNPACK_SKIP_ROWS,Vt),E.pixelStorei(E.UNPACK_SKIP_IMAGES,Gt);let Bi=y.isDataArrayTexture||y.isData3DTexture,le=L.isDataArrayTexture||L.isData3DTexture;if(y.isRenderTargetTexture||y.isDepthTexture){let Qe=Mt.get(y),zi=Mt.get(L),Oe=Mt.get(Qe.__renderTarget),vn=Mt.get(zi.__renderTarget);ct.bindFramebuffer(E.READ_FRAMEBUFFER,Oe.__webglFramebuffer),ct.bindFramebuffer(E.DRAW_FRAMEBUFFER,vn.__webglFramebuffer);for(let yn=0;yn<At;yn++)Bi&&E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Mt.get(y).__webglTexture,D,Gt+yn),y.isDepthTexture?(le&&E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Mt.get(L).__webglTexture,D,oe+yn),E.blitFramebuffer(Ct,Vt,ot,xt,Rt,Qt,ot,xt,E.DEPTH_BUFFER_BIT,E.NEAREST)):le?E.copyTexSubImage3D(Dt,D,Rt,Qt,oe+yn,Ct,Vt,ot,xt):E.copyTexSubImage2D(Dt,D,Rt,Qt,oe+yn,Ct,Vt,ot,xt);ct.bindFramebuffer(E.READ_FRAMEBUFFER,null),ct.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else le?y.isDataTexture||y.isData3DTexture?E.texSubImage3D(Dt,D,Rt,Qt,oe,ot,xt,At,Re,ne,ce.data):L.isCompressedArrayTexture?E.compressedTexSubImage3D(Dt,D,Rt,Qt,oe,ot,xt,At,Re,ce.data):E.texSubImage3D(Dt,D,Rt,Qt,oe,ot,xt,At,Re,ne,ce):y.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,D,Rt,Qt,ot,xt,Re,ne,ce.data):y.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,D,Rt,Qt,ce.width,ce.height,Re,ce.data):E.texSubImage2D(E.TEXTURE_2D,D,Rt,Qt,ot,xt,Re,ne,ce);E.pixelStorei(E.UNPACK_ROW_LENGTH,rn),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,ie),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Ge),E.pixelStorei(E.UNPACK_SKIP_ROWS,ni),E.pixelStorei(E.UNPACK_SKIP_IMAGES,Le),D===0&&L.generateMipmaps&&E.generateMipmap(Dt),ct.unbindTexture()},this.copyTextureToTexture3D=function(y,L,z=null,k=null,D=0){return y.isTexture!==!0&&(qi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,k=arguments[1]||null,y=arguments[2],L=arguments[3],D=arguments[4]||0),qi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(y,L,z,k,D)},this.initRenderTarget=function(y){Mt.get(y).__webglFramebuffer===void 0&&S.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?S.setTextureCube(y,0):y.isData3DTexture?S.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?S.setTexture2DArray(y,0):S.setTexture2D(y,0),ct.unbindTexture()},this.resetState=function(){R=0,C=0,U=null,ct.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}};var Ii=class extends ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new nn,this.environmentIntensity=1,this.environmentRotation=new nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Ve=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,p=(a-h)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new ht:new I);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new I,s=[],r=[],a=[],o=new I,c=new ue;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new I)}r[0]=new I,a[0]=new I;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(we(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(we(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},is=class extends Ve{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new ht){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,p=l-this.aY;c=u*h-p*d+this.aX,l=u*d+p*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},so=class extends is{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function No(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,d){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+d)+(c-o)/d;u*=h,p*=h,s(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Fs=new I,Jr=new No,Kr=new No,Qr=new No,ss=class extends Ve{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Fs.subVectors(s[0],s[1]).add(s[0]),l=Fs);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Fs.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Fs),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),p),x=Math.pow(d.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Jr.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,g,x,m),Kr.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,g,x,m),Qr.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Jr.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),Kr.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),Qr.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return n.set(Jr.calc(c),Kr.calc(c),Qr.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Gc(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function xm(i,t){let e=1-i;return e*e*t}function vm(i,t){return 2*(1-i)*i*t}function ym(i,t){return i*i*t}function $i(i,t,e,n){return xm(i,t)+vm(i,e)+ym(i,n)}function Mm(i,t){let e=1-i;return e*e*e*t}function Sm(i,t){let e=1-i;return 3*e*e*i*t}function bm(i,t){return 3*(1-i)*i*i*t}function wm(i,t){return i*i*i*t}function Ji(i,t,e,n,s){return Mm(i,t)+Sm(i,e)+bm(i,n)+wm(i,s)}var ir=class extends Ve{constructor(t=new ht,e=new ht,n=new ht,s=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ht){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ji(t,s.x,r.x,a.x,o.x),Ji(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ro=class extends Ve{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ji(t,s.x,r.x,a.x,o.x),Ji(t,s.y,r.y,a.y,o.y),Ji(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},sr=class extends Ve{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ao=class extends Ve{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},rr=class extends Ve{constructor(t=new ht,e=new ht,n=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ht){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set($i(t,s.x,r.x,a.x),$i(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oo=class extends Ve{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set($i(t,s.x,r.x,a.x),$i(t,s.y,r.y,a.y),$i(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ar=class extends Ve{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Gc(o,c.x,l.x,h.x,d.x),Gc(o,c.y,l.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ht().fromArray(s))}return this}},co=Object.freeze({__proto__:null,ArcCurve:so,CatmullRomCurve3:ss,CubicBezierCurve:ir,CubicBezierCurve3:ro,EllipseCurve:is,LineCurve:sr,LineCurve3:ao,QuadraticBezierCurve:rr,QuadraticBezierCurve3:oo,SplineCurve:ar}),lo=class extends Ve{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new co[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new co[s.type]().fromJSON(s))}return this}},Pi=class extends lo{constructor(t){super(),this.type="Path",this.currentPoint=new ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new sr(this.currentPoint.clone(),new ht(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new rr(this.currentPoint.clone(),new ht(t,e),new ht(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new ir(this.currentPoint.clone(),new ht(t,e),new ht(n,s),new ht(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ar(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let l=new is(t,e,n,s,r,a,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Li=class extends Pi{constructor(t){super(t),this.uuid=Ni(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Pi().fromJSON(s))}return this}},Em={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Sl(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l,h,d,u,p;if(n&&(r=Im(i,t,r,e)),i.length>80*e){o=l=i[0],c=h=i[1];for(let g=e;g<s;g+=e)d=i[g],u=i[g+1],d<o&&(o=d),u<c&&(c=u),d>l&&(l=d),u>h&&(h=u);p=Math.max(l-o,h-c),p=p!==0?32767/p:0}return rs(r,a,e,o,c,p,0),a}};function Sl(i,t,e,n,s){let r,a;if(s===Vm(i,t,e,n)>0)for(r=t;r<e;r+=n)a=Wc(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=Wc(r,i[r],i[r+1],a);return a&&gr(a,a.next)&&(os(a),a=a.next),a}function Qn(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(gr(e,e.next)||de(e.prev,e,e.next)===0)){if(os(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function rs(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Nm(i,n,s,r);let o=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?Am(i,n,s,r):Tm(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),os(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Cm(Qn(i),t,e),rs(i,t,e,n,s,r,2)):a===2&&Rm(i,t,e,n,s,r):rs(Qn(i),t,e,n,s,r,1);break}}}function Tm(i){let t=i.prev,e=i,n=i.next;if(de(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=s<r?s<a?s:a:r<a?r:a,d=o<c?o<l?o:l:c<l?c:l,u=s>r?s>a?s:a:r>a?r:a,p=o>c?o>l?o:l:c>l?c:l,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=p&&xi(s,o,r,c,a,l,g.x,g.y)&&de(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Am(i,t,e,n){let s=i.prev,r=i,a=i.next;if(de(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,d=r.y,u=a.y,p=o<c?o<l?o:l:c<l?c:l,g=h<d?h<u?h:u:d<u?d:u,x=o>c?o>l?o:l:c>l?c:l,m=h>d?h>u?h:u:d>u?d:u,f=ho(p,g,t,e,n),T=ho(x,m,t,e,n),b=i.prevZ,M=i.nextZ;for(;b&&b.z>=f&&M&&M.z<=T;){if(b.x>=p&&b.x<=x&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&xi(o,h,c,d,l,u,b.x,b.y)&&de(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=p&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&xi(o,h,c,d,l,u,M.x,M.y)&&de(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=f;){if(b.x>=p&&b.x<=x&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&xi(o,h,c,d,l,u,b.x,b.y)&&de(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=T;){if(M.x>=p&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&xi(o,h,c,d,l,u,M.x,M.y)&&de(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Cm(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!gr(s,r)&&bl(s,n,n.next,r)&&as(s,r)&&as(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),os(n),os(n.next),n=i=r),n=n.next}while(n!==i);return Qn(n)}function Rm(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Bm(a,o)){let c=wl(a,o);a=Qn(a,a.next),c=Qn(c,c.next),rs(a,t,e,n,s,r,0),rs(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Im(i,t,e,n){let s=[],r,a,o,c,l;for(r=0,a=t.length;r<a;r++)o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=Sl(i,o,c,n,!1),l===l.next&&(l.steiner=!0),s.push(Om(l));for(s.sort(Pm),r=0;r<s.length;r++)e=Lm(s[r],e);return e}function Pm(i,t){return i.x-t.x}function Lm(i,t){let e=Dm(i,t);if(!e)return t;let n=wl(e,i);return Qn(n,n.next),Qn(e,e.next)}function Dm(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let u=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,c=s.x,l=s.y,h=1/0,d;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&xi(a<l?r:n,a,c,l,a<l?n:r,a,e.x,e.y)&&(d=Math.abs(a-e.y)/(r-e.x),as(e,i)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&Um(s,e)))&&(s=e,h=d)),e=e.next;while(e!==o);return s}function Um(i,t){return de(i.prev,i,t.prev)<0&&de(t.next,i,i.next)<0}function Nm(i,t,e,n){let s=i;do s.z===0&&(s.z=ho(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Fm(s)}function Fm(i){let t,e,n,s,r,a,o,c,l=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<l&&(o++,n=n.nextZ,!!n);t++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(a>1);return i}function ho(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Om(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function xi(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Bm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!zm(i,t)&&(as(i,t)&&as(t,i)&&km(i,t)&&(de(i.prev,i,t.prev)||de(i,t.prev,t))||gr(i,t)&&de(i.prev,i,i.next)>0&&de(t.prev,t,t.next)>0)}function de(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function gr(i,t){return i.x===t.x&&i.y===t.y}function bl(i,t,e,n){let s=Bs(de(i,t,e)),r=Bs(de(i,t,n)),a=Bs(de(e,n,i)),o=Bs(de(e,n,t));return!!(s!==r&&a!==o||s===0&&Os(i,e,t)||r===0&&Os(i,n,t)||a===0&&Os(e,i,n)||o===0&&Os(e,t,n))}function Os(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Bs(i){return i>0?1:i<0?-1:0}function zm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&bl(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function as(i,t){return de(i.prev,i,i.next)<0?de(i,t,i.next)>=0&&de(i,i.prev,t)>=0:de(i,t,i.prev)<0||de(i,i.next,t)<0}function km(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function wl(i,t){let e=new uo(i.i,i.x,i.y),n=new uo(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Wc(i,t,e,n){let s=new uo(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function os(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function uo(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Vm(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var In=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Xc(t),qc(n,t);let a=t.length;e.forEach(Xc);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,qc(n,e[c]);let o=Em.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Xc(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function qc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var or=class i extends ke{constructor(t=new Li([new ht(.5,.5),new ht(-.5,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new ye(s,3)),this.setAttribute("uv",new ye(r,2)),this.computeVertexNormals();function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,T=e.UVGenerator!==void 0?e.UVGenerator:Hm,b,M=!1,O,R,C,U;f&&(b=f.getSpacedPoints(h),M=!0,u=!1,O=f.computeFrenetFrames(h,!1),R=new I,C=new I,U=new I),u||(m=0,p=0,g=0,x=0);let w=o.extractPoints(l),v=w.shape,A=w.holes;if(!In.isClockWise(v)){v=v.reverse();for(let Z=0,tt=A.length;Z<tt;Z++){let E=A[Z];In.isClockWise(E)&&(A[Z]=E.reverse())}}let F=In.triangulateShape(v,A),W=v;for(let Z=0,tt=A.length;Z<tt;Z++){let E=A[Z];v=v.concat(E)}function $(Z,tt,E){return tt||console.error("THREE.ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(tt,E)}let B=v.length,it=F.length;function V(Z,tt,E){let Tt,j,yt,ct=Z.x-tt.x,Ft=Z.y-tt.y,Mt=E.x-Z.x,S=E.y-Z.y,_=ct*ct+Ft*Ft,N=ct*S-Ft*Mt;if(Math.abs(N)>Number.EPSILON){let G=Math.sqrt(_),K=Math.sqrt(Mt*Mt+S*S),X=tt.x-Ft/G,Et=tt.y+ct/G,dt=E.x-S/K,_t=E.y+Mt/K,qt=((dt-X)*S-(_t-Et)*Mt)/(ct*S-Ft*Mt);Tt=X+ct*qt-Z.x,j=Et+Ft*qt-Z.y;let et=Tt*Tt+j*j;if(et<=2)return new ht(Tt,j);yt=Math.sqrt(et/2)}else{let G=!1;ct>Number.EPSILON?Mt>Number.EPSILON&&(G=!0):ct<-Number.EPSILON?Mt<-Number.EPSILON&&(G=!0):Math.sign(Ft)===Math.sign(S)&&(G=!0),G?(Tt=-Ft,j=ct,yt=Math.sqrt(_)):(Tt=ct,j=Ft,yt=Math.sqrt(_/2))}return new ht(Tt/yt,j/yt)}let lt=[];for(let Z=0,tt=W.length,E=tt-1,Tt=Z+1;Z<tt;Z++,E++,Tt++)E===tt&&(E=0),Tt===tt&&(Tt=0),lt[Z]=V(W[Z],W[E],W[Tt]);let at=[],vt,Nt=lt.concat();for(let Z=0,tt=A.length;Z<tt;Z++){let E=A[Z];vt=[];for(let Tt=0,j=E.length,yt=j-1,ct=Tt+1;Tt<j;Tt++,yt++,ct++)yt===j&&(yt=0),ct===j&&(ct=0),vt[Tt]=V(E[Tt],E[yt],E[ct]);at.push(vt),Nt=Nt.concat(vt)}for(let Z=0;Z<m;Z++){let tt=Z/m,E=p*Math.cos(tt*Math.PI/2),Tt=g*Math.sin(tt*Math.PI/2)+x;for(let j=0,yt=W.length;j<yt;j++){let ct=$(W[j],lt[j],Tt);rt(ct.x,ct.y,-E)}for(let j=0,yt=A.length;j<yt;j++){let ct=A[j];vt=at[j];for(let Ft=0,Mt=ct.length;Ft<Mt;Ft++){let S=$(ct[Ft],vt[Ft],Tt);rt(S.x,S.y,-E)}}}let $t=g+x;for(let Z=0;Z<B;Z++){let tt=u?$(v[Z],Nt[Z],$t):v[Z];M?(C.copy(O.normals[0]).multiplyScalar(tt.x),R.copy(O.binormals[0]).multiplyScalar(tt.y),U.copy(b[0]).add(C).add(R),rt(U.x,U.y,U.z)):rt(tt.x,tt.y,0)}for(let Z=1;Z<=h;Z++)for(let tt=0;tt<B;tt++){let E=u?$(v[tt],Nt[tt],$t):v[tt];M?(C.copy(O.normals[Z]).multiplyScalar(E.x),R.copy(O.binormals[Z]).multiplyScalar(E.y),U.copy(b[Z]).add(C).add(R),rt(U.x,U.y,U.z)):rt(E.x,E.y,d/h*Z)}for(let Z=m-1;Z>=0;Z--){let tt=Z/m,E=p*Math.cos(tt*Math.PI/2),Tt=g*Math.sin(tt*Math.PI/2)+x;for(let j=0,yt=W.length;j<yt;j++){let ct=$(W[j],lt[j],Tt);rt(ct.x,ct.y,d+E)}for(let j=0,yt=A.length;j<yt;j++){let ct=A[j];vt=at[j];for(let Ft=0,Mt=ct.length;Ft<Mt;Ft++){let S=$(ct[Ft],vt[Ft],Tt);M?rt(S.x,S.y+b[h-1].y,b[h-1].x+E):rt(S.x,S.y,d+E)}}}q(),st();function q(){let Z=s.length/3;if(u){let tt=0,E=B*tt;for(let Tt=0;Tt<it;Tt++){let j=F[Tt];It(j[2]+E,j[1]+E,j[0]+E)}tt=h+m*2,E=B*tt;for(let Tt=0;Tt<it;Tt++){let j=F[Tt];It(j[0]+E,j[1]+E,j[2]+E)}}else{for(let tt=0;tt<it;tt++){let E=F[tt];It(E[2],E[1],E[0])}for(let tt=0;tt<it;tt++){let E=F[tt];It(E[0]+B*h,E[1]+B*h,E[2]+B*h)}}n.addGroup(Z,s.length/3-Z,0)}function st(){let Z=s.length/3,tt=0;gt(W,tt),tt+=W.length;for(let E=0,Tt=A.length;E<Tt;E++){let j=A[E];gt(j,tt),tt+=j.length}n.addGroup(Z,s.length/3-Z,1)}function gt(Z,tt){let E=Z.length;for(;--E>=0;){let Tt=E,j=E-1;j<0&&(j=Z.length-1);for(let yt=0,ct=h+m*2;yt<ct;yt++){let Ft=B*yt,Mt=B*(yt+1),S=tt+Tt+Ft,_=tt+j+Ft,N=tt+j+Mt,G=tt+Tt+Mt;Ut(S,_,N,G)}}}function rt(Z,tt,E){c.push(Z),c.push(tt),c.push(E)}function It(Z,tt,E){Pt(Z),Pt(tt),Pt(E);let Tt=s.length/3,j=T.generateTopUV(n,s,Tt-3,Tt-2,Tt-1);kt(j[0]),kt(j[1]),kt(j[2])}function Ut(Z,tt,E,Tt){Pt(Z),Pt(tt),Pt(Tt),Pt(tt),Pt(E),Pt(Tt);let j=s.length/3,yt=T.generateSideWallUV(n,s,j-6,j-3,j-2,j-1);kt(yt[0]),kt(yt[1]),kt(yt[3]),kt(yt[1]),kt(yt[2]),kt(yt[3])}function Pt(Z){s.push(c[Z*3+0]),s.push(c[Z*3+1]),s.push(c[Z*3+2])}function kt(Z){r.push(Z.x),r.push(Z.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Gm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new co[s.type]().fromJSON(s)),new i(n,t.options)}},Hm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new ht(r,a),new ht(o,c),new ht(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],p=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],f=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new ht(a,1-c),new ht(l,1-d),new ht(u,1-g),new ht(x,1-f)]:[new ht(o,1-c),new ht(h,1-d),new ht(p,1-g),new ht(m,1-f)]}};function Gm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var cr=class i extends ke{constructor(t=new Li([new ht(0,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new ye(s,3)),this.setAttribute("normal",new ye(r,3)),this.setAttribute("uv",new ye(a,2));function l(h){let d=s.length/3,u=h.extractPoints(e),p=u.shape,g=u.holes;In.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,f=g.length;m<f;m++){let T=g[m];In.isClockWise(T)===!0&&(g[m]=T.reverse())}let x=In.triangulateShape(p,g);for(let m=0,f=g.length;m<f;m++){let T=g[m];p=p.concat(T)}for(let m=0,f=p.length;m<f;m++){let T=p[m];s.push(T.x,T.y,0),r.push(0,0,1),a.push(T.x,T.y)}for(let m=0,f=x.length;m<f;m++){let T=x[m],b=T[0]+d,M=T[1]+d,O=T[2]+d;n.push(b,M,O),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Wm(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function Wm(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var cs=class i extends ke{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new I,d=new I,u=new I;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){let x=g/s*r,m=p/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(x),d.y=(t+e*Math.cos(m))*Math.sin(x),d.z=e*Math.sin(m),o.push(d.x,d.y,d.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),u.subVectors(d,h).normalize(),c.push(u.x,u.y,u.z),l.push(g/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){let x=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,f=(s+1)*(p-1)+g,T=(s+1)*p+g;a.push(x,m,T),a.push(m,f,T)}this.setIndex(a),this.setAttribute("position",new ye(o,3)),this.setAttribute("normal",new ye(c,3)),this.setAttribute("uv",new ye(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Dn=class extends Kn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dl,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function zs(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Xm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Di=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},fo=class extends Di{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yo,endingEnd:Yo}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Zo:r=t,o=2*e-n;break;case $o:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Zo:a=t,c=2*n-e;break;case $o:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,f=-u*m+2*u*x-u*g,T=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*g+1,b=(-1-p)*m+(1.5+p)*x+.5*g,M=p*m-p*x;for(let O=0;O!==o;++O)r[O]=f*a[h+O]+T*a[l+O]+b*a[c+O]+M*a[d+O];return r}},po=class extends Di{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*d+a[c+u]*h;return r}},mo=class extends Di{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ke=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=zs(e,this.TimeBufferType),this.values=zs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:zs(t.times,Array),values:zs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new mo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new po(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new fo(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Xs:e=this.InterpolantFactoryMethodDiscrete;break;case za:e=this.InterpolantFactoryMethodLinear;break;case Mr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xs;case this.InterpolantFactoryMethodLinear:return za;case this.InterpolantFactoryMethodSmooth:return Mr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Xm(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Mr,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let d=o*n,u=d-n,p=d+n;for(let g=0;g!==n;++g){let x=e[d+g];if(x!==e[u+g]||x!==e[p+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let p=0;p!==n;++p)e[u+p]=e[d+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ke.prototype.TimeBufferType=Float32Array;Ke.prototype.ValueBufferType=Float32Array;Ke.prototype.DefaultInterpolation=za;var jn=class extends Ke{constructor(t,e,n){super(t,e,n)}};jn.prototype.ValueTypeName="bool";jn.prototype.ValueBufferType=Array;jn.prototype.DefaultInterpolation=Xs;jn.prototype.InterpolantFactoryMethodLinear=void 0;jn.prototype.InterpolantFactoryMethodSmooth=void 0;var go=class extends Ke{};go.prototype.ValueTypeName="color";var _o=class extends Ke{};_o.prototype.ValueTypeName="number";var xo=class extends Di{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)Fe.slerpFlat(r,0,a,l-o,a,l,c);return r}},lr=class extends Ke{InterpolantFactoryMethodLinear(t){return new xo(this.times,this.values,this.getValueSize(),t)}};lr.prototype.ValueTypeName="quaternion";lr.prototype.InterpolantFactoryMethodSmooth=void 0;var ti=class extends Ke{constructor(t,e,n){super(t,e,n)}};ti.prototype.ValueTypeName="string";ti.prototype.ValueBufferType=Array;ti.prototype.DefaultInterpolation=Xs;ti.prototype.InterpolantFactoryMethodLinear=void 0;ti.prototype.InterpolantFactoryMethodSmooth=void 0;var vo=class extends Ke{};vo.prototype.ValueTypeName="vector";var Yc={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},yo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let p=l[d],g=l[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},qm=new yo,ls=class{constructor(t){this.manager=t!==void 0?t:qm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};ls.DEFAULT_MATERIAL_NAME="__DEFAULT";var Mo=class extends ls{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Yc.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;let o=ji("img");function c(){h(),Yc.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(d){h(),s&&s(d),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}};var hr=class extends ls{constructor(t){super(t)}load(t,e,n,s){let r=new Ne,a=new Mo(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},So=class extends ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var jr=new ue,Zc=new I,$c=new I,bo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ns,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Zc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Zc),$c.setFromMatrixPosition(t.target.matrixWorld),e.lookAt($c),e.updateMatrixWorld(),jr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(jr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Jc=new ue,Xi=new I,ta=new I,wo=class extends bo{constructor(){super(new Ee(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ht(4,2),this._viewportCount=6,this._viewports=[new ae(2,1,1,1),new ae(0,1,1,1),new ae(3,1,1,1),new ae(1,1,1,1),new ae(3,0,1,1),new ae(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Xi.setFromMatrixPosition(t.matrixWorld),n.position.copy(Xi),ta.copy(n.position),ta.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ta),n.updateMatrixWorld(),s.makeTranslation(-Xi.x,-Xi.y,-Xi.z),Jc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jc)}},ur=class extends So{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new wo}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}};var Fo="\\[\\]\\.:\\/",Ym=new RegExp("["+Fo+"]","g"),Oo="[^"+Fo+"]",Zm="[^"+Fo.replace("\\.","")+"]",$m=/((?:WC+[\/:])*)/.source.replace("WC",Oo),Jm=/(WCOD+)?/.source.replace("WCOD",Zm),Km=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Oo),Qm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Oo),jm=new RegExp("^"+$m+Jm+Km+Qm+"$"),tg=["material","materials","bones","map"],Eo=class{constructor(t,e,n){let s=n||he.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},he=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ym,"")}static parseTrackName(t){let e=jm.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);tg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};he.Composite=Eo;he.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};he.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};he.prototype.GetterByBindingType=[he.prototype._getValue_direct,he.prototype._getValue_array,he.prototype._getValue_arrayElement,he.prototype._getValue_toArray];he.prototype.SetterByBindingTypeAndVersioning=[[he.prototype._setValue_direct,he.prototype._setValue_direct_setNeedsUpdate,he.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[he.prototype._setValue_array,he.prototype._setValue_array_setNeedsUpdate,he.prototype._setValue_array_setMatrixWorldNeedsUpdate],[he.prototype._setValue_arrayElement,he.prototype._setValue_arrayElement_setNeedsUpdate,he.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[he.prototype._setValue_fromArray,he.prototype._setValue_fromArray_setNeedsUpdate,he.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rg=new Float32Array(1);var Kc=new ue,dr=class{constructor(t,e,n=0,s=1/0){this.ray=new $s(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new es,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Kc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Kc),this}intersectObject(t,e=!0,n=[]){return To(t,this,n,e),n.sort(Qc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)To(t[s],this,n,e);return n.sort(Qc),n}};function Qc(i,t){return i.distance-t.distance}function To(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)To(r[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ao}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ao);var _r=class extends Ii{constructor(){super();let t=new xn;t.deleteAttribute("uv");let e=new Dn({side:Te}),n=new Dn,s=new ur(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new jt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new jt(t,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);let o=new jt(t,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let c=new jt(t,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);let l=new jt(t,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);let h=new jt(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let d=new jt(t,n);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);let u=new jt(t,Oi(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);let p=new jt(t,Oi(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);let g=new jt(t,Oi(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let x=new jt(t,Oi(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);let m=new jt(t,Oi(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let f=new jt(t,Oi(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Oi(i){let t=new _n;return t.color.setScalar(i),t}var us=new I;function He(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;us.copy(t),us[n]=0,us.normalize();let l=.5*a/(a+o),h=1-us.angleTo(i)/c;return Math.sign(us[e])===1?h*l:o/(a+o)+l+l*(1-h)}var xr=class extends xn{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new I,c=new I,l=new I(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,p=h.length/6,g=new I,x=.5/s;for(let m=0,f=0;m<h.length;m+=3,f+=2)switch(o.fromArray(h,m),c.copy(o),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),h[m+0]=l.x*Math.sign(o.x)+c.x*r,h[m+1]=l.y*Math.sign(o.y)+c.y*r,h[m+2]=l.z*Math.sign(o.z)+c.z*r,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/p)){case 0:g.set(1,0,0),u[f+0]=He(g,c,"z","y",r,n),u[f+1]=1-He(g,c,"y","z",r,e);break;case 1:g.set(-1,0,0),u[f+0]=1-He(g,c,"z","y",r,n),u[f+1]=1-He(g,c,"y","z",r,e);break;case 2:g.set(0,1,0),u[f+0]=1-He(g,c,"x","z",r,t),u[f+1]=He(g,c,"z","x",r,n);break;case 3:g.set(0,-1,0),u[f+0]=1-He(g,c,"x","z",r,t),u[f+1]=1-He(g,c,"z","x",r,n);break;case 4:g.set(0,0,1),u[f+0]=1-He(g,c,"x","y",r,t),u[f+1]=1-He(g,c,"y","x",r,e);break;case 5:g.set(0,0,-1),u[f+0]=He(g,c,"x","y",r,t),u[f+1]=1-He(g,c,"y","x",r,e);break}}};var El="data:image/webp;base64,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";var Tl="data:image/webp;base64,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";var Al="data:image/webp;base64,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";var fe=(i=0,t=0,e=0)=>new I(i,t,e),Un=2,Fn=3,ei=.035,sg=.15,ds=fe(0,Fn/2-.13,0),vr=fe(0,.34,0);vr.add(ds);var Nn=7,Cl=26;window.IDCard=function(i,{calm:t=!1}={}){let e;try{e=new nr({antialias:!0,alpha:!0})}catch{return null}let n=e.domElement,s=new Ii,r=new Ee(24,1,.1,100),a=new en;s.add(a),i.append(n);let o=new Ri(e);s.environment=o.fromScene(new _r,.04).texture,o.dispose();let c=(Q,nt)=>{let Bt=new hr().load(Q,()=>{nt?.(),ee()});return Bt.colorSpace=Pe,Bt.anisotropy=8,Bt},l=Q=>{let nt=Un/2-Q,Bt=Fn/2-Q,St=sg-Q,Zt=new Li;Zt.moveTo(-nt+St,-Bt),Zt.lineTo(nt-St,-Bt),Zt.absarc(nt-St,-Bt+St,St,-Math.PI/2,0),Zt.lineTo(nt,Bt-St),Zt.absarc(nt-St,Bt-St,St,0,Math.PI/2),Zt.lineTo(-nt+St,Bt),Zt.absarc(-nt+St,Bt-St,St,Math.PI/2,Math.PI),Zt.lineTo(-nt,-Bt+St),Zt.absarc(-nt+St,-Bt+St,St,Math.PI,Math.PI*1.5);let te=new Pi,_e=.2,Me=.055+Q;return te.absarc(-_e,ds.y,Me,Math.PI/2,Math.PI*1.5),te.absarc(_e,ds.y,Me,-Math.PI/2,Math.PI/2),te.closePath(),Zt.holes.push(te),Zt},h=(Q,nt)=>{let Bt=new cr(l(.004),24),St=Bt.attributes.position,Zt=Bt.attributes.uv;for(let ve=0;ve<St.count;ve++)Zt.setXY(ve,St.getX(ve)/Un+.5,St.getY(ve)/Fn+.5);let te=new _n({map:c(Q)});te.onBeforeCompile=ve=>{ve.vertexShader=ve.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vN;varying vec2 vP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vN=normalize(normalMatrix*vec3(0.,0.,1.));vP=uv;`),ve.fragmentShader=ve.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vN;varying vec2 vP;`).replace("#include <opaque_fragment>",`
        vec3 n=normalize(vN);float turn=clamp(n.z,0.,1.);outgoingLight*=mix(.42,1.,smoothstep(0.,.95,turn));
        float d=vP.x*.75+vP.y-.95-n.x*2.4+n.y*1.6;float band=exp(-d*d*26.)*.75+exp(-(d-.34)*(d-.34)*210.)*.5;
        vec3 foil=.5+.5*cos(6.283*(vec3(0.,.33,.67)+d*1.3+vP.y*.6));
        outgoingLight+=band*mix(vec3(1.),foil,.35)*.2*(1.-turn*.72)*(.35+.65*outgoingLight);
        #include <opaque_fragment>`)};let _e=new jt(Bt,te);_e.position.z=ei/2+.002;let Me=new en;return Me.add(_e),nt&&(Me.rotation.y=Math.PI),Me},d=new or(l(.012),{depth:ei-.016,bevelEnabled:!0,bevelThickness:.008,bevelSize:.012,bevelSegments:3,curveSegments:20});d.translate(0,0,-(ei-.016)/2);let u=new en,p=new jt(d,new Dn({color:16052716,roughness:.35,envMapIntensity:.8}));u.add(p,h(El),h(Tl,!0));let g=new Dn({color:14277342,metalness:1,roughness:.2}),x=new jt(new cs(.125,.017,16,56),g);x.rotation.y=1.15,x.position.set(0,ds.y+.1,0);let m=new jt(new cs(.04,.014,12,32),g);m.position.set(0,ds.y+.25,0);let f=new jt(new xr(.38,.2,.085,5,.028),g);f.position.copy(vr).y+=.02,u.add(x,m,f),a.add(u);let T=60,b=.3,M=new Float32Array((T+1)*6),O=new Float32Array((T+1)*4),R=[];for(let Q=0;Q<T;Q++){let nt=Q*2;R.push(nt,nt+1,nt+2,nt+1,nt+3,nt+2)}let C=new ke;C.setAttribute("position",new Ce(M,3)),C.setAttribute("uv",new Ce(O,2)),C.setIndex(R);let U=c(Al);U.wrapS=Ki;let w=new jt(C,new _n({map:U,side:Ze}));w.frustumCulled=!1,a.add(w);let v=Array.from({length:Nn},()=>fe()),A=v.map(()=>fe()),Y=v.map(()=>fe()),F=fe(),W=fe(),$=fe(),B=new Fe,it=new Fe,V=fe(),lt=fe(12/(Fn*Fn+ei*ei),12/(Un*Un+ei*ei),12/(Un*Un+Fn*Fn)).multiplyScalar(.9),at=fe(),vt=fe(),Nt=fe(),$t=fe(),q=fe(),st=fe(),gt=new Fe,rt=new Fe,It=.5,Ut=0,Pt=0,kt=null,Z=0,tt=1,E=1,Tt=0,j=t?0:1,yt=Q=>(rt.copy(B).invert(),Q.applyQuaternion(rt).multiply(lt).applyQuaternion(B)),ct=Q=>{gt.set(Q.x/2,Q.y/2,Q.z/2,0).multiply(B),B.set(B.x+gt.x,B.y+gt.y,B.z+gt.z,B.w+gt.w).normalize()},Ft=(Q,nt,Bt,St,Zt)=>{at.copy(Q).applyQuaternion(B),vt.copy(at).add(F),Nt.subVectors(nt,vt);let te=Nt.length();if(te<1e-6||Bt&&te<Bt)return;$t.copy(Nt).divideScalar(te),q.crossVectors(at,$t);let _e=q.dot(yt(st.copy(q))),Me=St?3:0,ve=(te-Bt)/(1+_e+Me+Zt);F.addScaledVector($t,ve),st.copy(q).multiplyScalar(ve),ct(yt(st)),St&&St.addScaledVector($t,-ve*Me)},Mt=()=>(at.set(0,0,1).applyQuaternion(B),Math.atan2(at.x,at.z));function S(Q){for(let Zt=1;Zt<Nn;Zt++)A[Zt].copy(v[Zt]),Y[Zt].y-=Cl*Q,Y[Zt].multiplyScalar(1-.9*Q),v[Zt].addScaledVector(Y[Zt],Q);W.copy(F),it.copy(B),$.y-=Cl*Q,$.x+=Math.sin(Z*.9)*.22*Q,$.z+=Math.sin(Z*.63+1)*.3*Q,$.multiplyScalar(1-.42*Q);let nt=Mt();nt+=Math.round((Ut-nt)/(2*Math.PI))*2*Math.PI,Ut=nt,at.set(0,1,0).applyQuaternion(B);let Bt=V.dot(at);V.addScaledVector(at,((Pt-Ut)*24-Bt*3.4)*Q),V.multiplyScalar(1-(kt?2.5:.85)*Q),F.addScaledVector($,Q),ct(q.copy(V).multiplyScalar(Q)),v[0].set(Tt,E/2+.15,0);for(let Zt=0;Zt<3;Zt++){for(let te=1;te<Nn;te++){Nt.subVectors(v[te],v[te-1]);let _e=Nt.length()||1e-6,Me=te===1?1:.5;Nt.multiplyScalar((_e-It)/_e),v[te].addScaledVector(Nt,-Me),te>1&&v[te-1].addScaledVector(Nt,Me)}kt&&Ft(kt.local,kt.to,0,null,.6),Ft(vr,v[Nn-1],0,v[Nn-1],0)}for(let Zt=1;Zt<Nn;Zt++)Y[Zt].subVectors(v[Zt],A[Zt]).divideScalar(Q);$.subVectors(F,W).divideScalar(Q).clampLength(0,40),gt.copy(it).invert().premultiply(B);let St=gt.w<0?-2/Q:2/Q;V.set(gt.x*St,gt.y*St,gt.z*St).clampLength(0,26)}let _=()=>{v.forEach((Q,nt)=>{Q.set(Tt,E/2+.15-nt*It,0),Y[nt].set(0,0,0)}),B.setFromAxisAngle(at.set(0,1,0),Pt),Ut=Pt,F.copy(v[Nn-1]).sub(vr),$.set(0,0,0),V.set(0,0,0)},N=new ss(v,!1,"centripetal"),G=Array.from({length:T+1},()=>fe()),K=fe(),X=fe(),Et=fe(),dt=fe(0,0,1);function _t(){u.position.copy(F),u.quaternion.copy(B),K.set(1,0,0).applyQuaternion(B);let Q=0,nt=Ut;for(let St=0;St<=T;St++)N.getPoint(St/T,G[St]),St&&(Q+=G[St].distanceTo(G[St-1]));let Bt=0;for(let St=0;St<=T;St++){Et.subVectors(G[Math.min(T,St+1)],G[Math.max(0,St-1)]).normalize(),St&&(Bt+=G[St].distanceTo(G[St-1])),X.crossVectors(Et,dt).negate().normalize(),X.x<0&&X.negate(),X.applyQuaternion(gt.setFromAxisAngle(Et,-nt*Math.pow(St/T,1.6)));let Zt=(Bt-Q)/(b*5),te=St*6;at.copy(G[St]).addScaledVector(X,-b/2),vt.copy(G[St]).addScaledVector(X,b/2),M[te]=at.x,M[te+1]=at.y,M[te+2]=at.z,M[te+3]=vt.x,M[te+4]=vt.y,M[te+5]=vt.z,O[St*4]=O[St*4+2]=-Zt,O[St*4+1]=1,O[St*4+3]=0}C.attributes.position.needsUpdate=C.attributes.uv.needsUpdate=!0,a.position.x=j*tt,e.render(s,r)}function qt(){let Q=i.clientWidth,nt=i.clientHeight;if(!Q||!nt)return;e.setPixelRatio(Math.min(devicePixelRatio||1,2)),e.setSize(Q,nt,!1);let Bt=Q<981;E=Math.max(Fn/(Bt?.66:.6),Bt?Un/.62*nt/Q:0),tt=E*Q/nt,r.aspect=Q/nt,r.position.z=E/2/Math.tan(12*Math.PI/180),r.updateProjectionMatrix(),Tt=Bt?0:Math.min(tt*.25,tt/2-Un*.78)-(Q>1200?tt*.022:0),It=(E*(Bt?.235:.175)+.15)/(Nn-1),_(),ee()}let et=new dr,bt=new ht,Ot=new Ye,Lt=null,wt=0,Yt=7,zt=!1,se=Q=>{let nt=n.getBoundingClientRect();bt.set((Q.clientX-nt.left)/nt.width*2-1,1-(Q.clientY-nt.top)/nt.height*2),et.setFromCamera(bt,r)},P=()=>(u.updateMatrixWorld(),et.intersectObject(p,!1)[0]),ut=(Q=1,nt=7)=>{Pt=Math.abs(Pt)<.1?Math.PI*Q:0,t?(_(),_t()):(at.set(0,1,0).applyQuaternion(B),V.addScaledVector(at,Math.sign(Pt-Ut)*nt),ee()),i.dispatchEvent(new CustomEvent("flip",{detail:Pt?"back":"front"}))};n.addEventListener("pointerdown",Q=>{if(Q.button)return;se(Q);let nt=P();nt&&(Lt={x:Q.clientX,y:Q.clientY,t:Q.timeStamp,side:nt.point.x<F.x?-1:1},t||(rt.copy(B).invert(),kt={local:nt.point.clone().sub(F).applyQuaternion(rt),to:nt.point.clone()},Ot.set(fe(0,0,1),-nt.point.z),n.setPointerCapture(Q.pointerId)),n.dataset.hand="grabbing",clearTimeout(wt),i.classList.add("held"),Q.preventDefault(),ee())}),n.addEventListener("pointermove",Q=>{se(Q),Lt&&Math.hypot(Q.clientX-Lt.x,Q.clientY-Lt.y)>7&&(Lt.moved=!0),kt?et.ray.intersectPlane(Ot,kt.to):Q.pointerType==="mouse"&&(n.dataset.hand=P()?"grab":"")});let H=Q=>{if(!Lt)return;let nt=Q.type==="pointerup"&&!Lt.moved&&Q.timeStamp-Lt.t<500,Bt=Lt.side;kt=Lt=null,n.dataset.hand="",wt=setTimeout(()=>i.classList.remove("held"),nt?0:900),zt=!1,Yt=Z+10,nt&&ut(Bt)};["pointerup","pointercancel","lostpointercapture"].forEach(Q=>n.addEventListener(Q,H));let J=!0,mt=0,ft=0;function Ht(Q){mt=0;let nt=Math.min(.034,(Q-ft)/1e3||.016);ft=Q,j&&(j=j<.002?0:j*Math.exp(-nt*5.5)),Z+=nt;let Bt=8;for(let St=0;St<Bt;St++)S(nt/Bt);Number.isFinite(F.x+B.w)||_(),!kt&&Z>Yt&&(ut(1,3),zt=!zt,Yt=Z+(zt?3.6:11)),_t(),ee()}function ee(){if(t){E>1&&_t();return}J&&!mt&&!document.hidden&&(mt=requestAnimationFrame(Ht))}return new IntersectionObserver(([Q])=>{J=Q.isIntersecting,ft=performance.now(),ee()}).observe(i),document.addEventListener("visibilitychange",()=>{ft=performance.now(),ee()}),n.addEventListener("webglcontextlost",Q=>Q.preventDefault()),new ResizeObserver(qt).observe(i),qt(),t||($.x=-7,V.z=-1.2),{flip:()=>{zt=!1,Yt=Z+12,ut(1)},state:()=>({x:F.x,y:F.y,z:F.z,yaw:Ut,want:Pt,vw:tt,vh:E,grab:!!kt,box:(()=>{let Q=F.clone().add(a.position).project(r),nt=n.getBoundingClientRect();return[nt.left+(Q.x+1)/2*nt.width,nt.top+(1-Q.y)/2*nt.height]})()})}};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
