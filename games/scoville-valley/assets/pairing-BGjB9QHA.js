const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./with-resolvers-B2kNOhsU.js","./dist-YaUWIts0.js","./src-CXPyiHWH.js","./src-OGfhqFMJ.js","./barrel-3180c79b-CDoDzJoj.js","./src-CfKQ3xzi.js","./src-CHOmbuTZ.js","./abstract-message-stream-BM5NahSE.js","./src-CegAqMG4.js","./src-DcAkVDIg.js","./abstract-stream-CwSi3Rha.js","./repeating-task-C5aU0Lwy.js","./src-CCYatEwz.js","./debounce-Ce5Xs4fQ.js","./src-D61hBFXh.js","./envelope-B536ELIn.js","./src-XocI7VYX.js","./tracked-map-CD8zgyTq.js","./src-CX1vUYIB.js","./abstract-multiaddr-connection-0sRePFv4.js","./src-D7yrZubQ.js","./src-BMCAAVoe.js","./webrtc.browser-ppLVUOpi.js","./src-BEBj0kwS.js","./src-CNGF4ZRP.js"])))=>i.map(i=>d[i]);
import{S as e,b as t}from"./dist-YaUWIts0.js";import{_ as n,a as r,c as i,d as a,f as o,g as s,h as c,i as l,l as u,m as d,n as f,o as p,p as m,r as h,s as g,u as ee,v as te}from"./wallet-BzRoV5O9.js";import{B as ne,I as re,_ as ie,a as ae,n as oe,r as se,s as _,z as ce}from"./barrel-3180c79b-CDoDzJoj.js";import{t as v}from"./index-DII__epL.js";var le=class extends Error{static name=`AbortError`;constructor(e=`The operation was aborted`){super(e),this.name=`AbortError`}},ue=class extends Error{static name=`UnexpectedPeerError`;constructor(e=`Unexpected Peer`){super(e),this.name=`UnexpectedPeerError`}},de=class extends Error{static name=`InvalidCryptoExchangeError`;constructor(e=`Invalid crypto exchange`){super(e),this.name=`InvalidCryptoExchangeError`}},fe=class extends Error{static name=`InvalidParametersError`;constructor(e=`Invalid parameters`){super(e),this.name=`InvalidParametersError`}},pe=class extends Error{static name=`InvalidPublicKeyError`;constructor(e=`Invalid public key`){super(e),this.name=`InvalidPublicKeyError`}},me=class extends Error{static name=`InvalidPrivateKeyError`;constructor(e=`Invalid private key`){super(e),this.name=`InvalidPrivateKeyError`}},he=class extends Error{static name=`ConnectionClosedError`;constructor(e=`The connection is closed`){super(e),this.name=`ConnectionClosedError`}},ge=class extends Error{static name=`ConnectionFailedError`;constructor(e=`Connection failed`){super(e),this.name=`ConnectionFailedError`}},_e=class extends Error{static name=`MuxerClosedError`;constructor(e=`The muxer is closed`){super(e),this.name=`MuxerClosedError`}},et=class extends Error{static name=`StreamResetError`;constructor(e=`The stream has been reset`){super(e),this.name=`StreamResetError`}},tt=class extends Error{static name=`StreamStateError`;constructor(e=`The stream is in an invalid state`){super(e),this.name=`StreamStateError`}},nt=class extends Error{static name=`StreamBufferError`;constructor(e=`The stream buffer was full`){super(e),this.name=`StreamBufferError`}},rt=class extends Error{static name=`NotFoundError`;constructor(e=`Not found`){super(e),this.name=`NotFoundError`}},it=class extends Error{static name=`InvalidPeerIdError`;constructor(e=`Invalid PeerID`){super(e),this.name=`InvalidPeerIdError`}},at=class extends Error{static name=`InvalidMultiaddrError`;constructor(e=`Invalid multiaddr`){super(e),this.name=`InvalidMultiaddrError`}},ot=class extends Error{static name=`InvalidCIDError`;constructor(e=`Invalid CID`){super(e),this.name=`InvalidCIDError`}},st=class extends Error{static name=`InvalidMultihashError`;constructor(e=`Invalid Multihash`){super(e),this.name=`InvalidMultihashError`}},ct=class extends Error{static name=`UnsupportedProtocolError`;constructor(e=`Unsupported protocol error`){super(e),this.name=`UnsupportedProtocolError`}},lt=class extends Error{static name=`InvalidMessageError`;constructor(e=`Invalid message`){super(e),this.name=`InvalidMessageError`}},ut=class extends Error{static name=`TimeoutError`;constructor(e=`Timed out`){super(e),this.name=`TimeoutError`}},dt=class extends Error{static name=`NotStartedError`;constructor(e=`Not started`){super(e),this.name=`NotStartedError`}},ft=class extends Error{static name=`DialError`;constructor(e=`Dial error`){super(e),this.name=`DialError`}},pt=class extends Error{static name=`ListenError`;constructor(e=`Listen error`){super(e),this.name=`ListenError`}},mt=class extends Error{static name=`LimitedConnectionError`;constructor(e=`Limited connection`){super(e),this.name=`LimitedConnectionError`}},ht=class extends Error{static name=`TooManyInboundProtocolStreamsError`;constructor(e=`Too many inbound protocol streams`){super(e),this.name=`TooManyInboundProtocolStreamsError`}},gt=class extends Error{static name=`TooManyOutboundProtocolStreamsError`;constructor(e=`Too many outbound protocol streams`){super(e),this.name=`TooManyOutboundProtocolStreamsError`}},_t=class extends Error{static name=`UnsupportedKeyTypeError`;constructor(e=`Unsupported key type`){super(e),this.name=`UnsupportedKeyTypeError`}};function en(e,t){if(e===t)return!0;if(e.byteLength!==t.byteLength)return!1;for(let n=0;n<e.byteLength;n++)if(e[n]!==t[n])return!1;return!0}function y(e){if(e instanceof Uint8Array&&e.constructor.name===`Uint8Array`)return b(e);if(e instanceof ArrayBuffer)return new Uint8Array(e);if(ArrayBuffer.isView(e))return b(new Uint8Array(e.buffer,e.byteOffset,e.byteLength));throw Error(`Unknown type, must be binary type`)}function tn(e){let t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t}var nn=4096;function rn(e){let t=e.length;if(t<=nn)return String.fromCharCode.apply(String,e);let n=``,r=0;for(;r<t;)n+=String.fromCharCode.apply(String,e.subarray(r,r+=nn));return n}function b(e){return function(e){return e?.buffer instanceof ArrayBuffer}(e)?e:e.slice()}var an=function(e,t,n){if(e.length>=255)throw TypeError(`Alphabet too long`);for(var r=new Uint8Array(256),i=0;i<r.length;i++)r[i]=255;for(var a=0;a<e.length;a++){var o=e.charAt(a),s=o.charCodeAt(0);if(r[s]!==255)throw TypeError(o+` is ambiguous`);if(r[s]=a,n){var c=o.toLowerCase().charCodeAt(0),l=o.toUpperCase().charCodeAt(0);c!==s&&(r[c]=a),l!==s&&(r[l]=a)}}var u=e.length,d=e.charAt(0),f=Math.log(u)/Math.log(256),p=Math.log(256)/Math.log(u);function m(e){if(typeof e!=`string`)throw TypeError(`Expected String`);if(e.length===0)return new Uint8Array;var t=0;if(e[t]!==` `){for(var n=0,i=0;e[t]===d;)n++,t++;for(var a=(e.length-t)*f+1>>>0,o=new Uint8Array(a);e[t];){var s=e.charCodeAt(t);if(s>255)return;var c=r[s];if(c===255)return;for(var l=0,p=a-1;(c!==0||l<i)&&p!==-1;p--,l++)c+=u*o[p]>>>0,o[p]=c%256>>>0,c=c/256>>>0;if(c!==0)throw Error(`Non-zero carry`);i=l,t++}if(e[t]!==` `){for(var m=a-i;m!==a&&o[m]===0;)m++;for(var h=new Uint8Array(n+(a-m)),g=n;m!==a;)h[g++]=o[m++];return h}}}return{encode:function(t){if(t instanceof Uint8Array||(ArrayBuffer.isView(t)?t=new Uint8Array(t.buffer,t.byteOffset,t.byteLength):Array.isArray(t)&&(t=Uint8Array.from(t))),!(t instanceof Uint8Array))throw TypeError(`Expected Uint8Array`);if(t.length===0)return``;for(var n=0,r=0,i=0,a=t.length;i!==a&&t[i]===0;)i++,n++;for(var o=(a-i)*p+1>>>0,s=new Uint8Array(o);i!==a;){for(var c=t[i],l=0,f=o-1;(c!==0||l<r)&&f!==-1;f--,l++)c+=256*s[f]>>>0,s[f]=c%u>>>0,c=c/u>>>0;if(c!==0)throw Error(`Non-zero carry`);r=l,i++}for(var m=o-r;m!==o&&s[m]===0;)m++;for(var h=d.repeat(n);m<o;++m)h+=e.charAt(s[m]);return h},decodeUnsafe:m,decode:function(e){var n=m(e);if(n)return n;throw Error(`Non-${t} character`)}}},on=class{name;prefix;baseEncode;constructor(e,t,n){this.name=e,this.prefix=t,this.baseEncode=n}encode(e){if(e instanceof Uint8Array)return`${this.prefix}${this.baseEncode(e)}`;throw Error(`Unknown type, must be binary type`)}},sn=class{name;prefix;baseDecode;prefixCodePoint;constructor(e,t,n){this.name=e,this.prefix=t;let r=t.codePointAt(0);if(r===void 0)throw Error(`Invalid prefix character`);this.prefixCodePoint=r,this.baseDecode=n}decode(e){if(typeof e==`string`){if(e.codePointAt(0)!==this.prefixCodePoint)throw Error(`Unable to decode multibase string ${JSON.stringify(e)}, ${this.name} decoder only supports inputs prefixed with ${this.prefix}`);return this.baseDecode(e.slice(this.prefix.length))}throw Error(`Can only multibase decode strings`)}or(e){return ln(this,e)}},cn=class{decoders;constructor(e){this.decoders=e}or(e){return ln(this,e)}decode(e){let t=e[0],n=this.decoders[t];if(n!=null)return n.decode(e);throw RangeError(`Unable to decode multibase string ${JSON.stringify(e)}, only inputs prefixed with ${Object.keys(this.decoders)} are supported`)}};function ln(e,t){return new cn({...e.decoders??{[e.prefix]:e},...t.decoders??{[t.prefix]:t}})}var un=class{name;prefix;baseEncode;baseDecode;encoder;decoder;constructor(e,t,n,r){this.name=e,this.prefix=t,this.baseEncode=n,this.baseDecode=r,this.encoder=new on(e,t,n),this.decoder=new sn(e,t,r)}encode(e){return this.encoder.encode(e)}decode(e){return this.decoder.decode(e)}};function x({name:e,prefix:t,encode:n,decode:r}){return new un(e,t,n,r)}function S({name:e,prefix:t,alphabet:n,caseInsensitive:r=!1}){let{encode:i,decode:a}=an(n,e,r);return x({prefix:t,name:e,encode:i,decode:e=>y(a(e))})}function dn(e,t,n,r){let i=e.length;for(;e[i-1]===`=`;)--i;let a=new Uint8Array(i*n/8|0),o=0,s=0,c=0;for(let l=0;l<i;++l){let i=t[e[l]];if(i===void 0)throw SyntaxError(`Non-${r} character`);s=s<<n|i,(o+=n)>=8&&(o-=8,a[c++]=255&s>>o)}if(o>=n||255&s<<8-o)throw SyntaxError(`Unexpected end of data`);return a}function fn(e,t,n){let r=t[t.length-1]===`=`,i=(1<<n)-1,a=``,o=0,s=0;for(let r=0;r<e.length;++r)for(s=s<<8|e[r],o+=8;o>n;)o-=n,a+=t[i&s>>o];if(o!==0&&(a+=t[i&s<<n-o]),r)for(;a.length*n&7;)a+=`=`;return a}function pn(e,t){let n={};for(let r=0;r<e.length;++r)if(e[r]!==`=`&&(n[e[r]]=r,t)){let t=e[r].toLowerCase(),i=e[r].toUpperCase();t!==e[r]&&(n[t]=r),i!==e[r]&&(n[i]=r)}return n}function C({name:e,prefix:t,bitsPerChar:n,alphabet:r,caseInsensitive:i=!1}){let a=pn(r,i);return x({prefix:t,name:e,encode(e){return fn(e,r,n)},decode(t){return dn(t,a,n,e)}})}var mn=t({base58btc:()=>w,base58flickr:()=>hn}),w=S({name:`base58btc`,prefix:`z`,alphabet:`123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz`}),hn=S({name:`base58flickr`,prefix:`Z`,alphabet:`123456789abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ`}),gn=t({base32:()=>T,base32hex:()=>nr,base32hexpad:()=>ir,base32hexpadupper:()=>ar,base32hexupper:()=>rr,base32pad:()=>er,base32padupper:()=>tr,base32upper:()=>_n,base32z:()=>or}),T=C({prefix:`b`,name:`base32`,alphabet:`abcdefghijklmnopqrstuvwxyz234567`,bitsPerChar:5,caseInsensitive:!0}),_n=C({prefix:`B`,name:`base32upper`,alphabet:`ABCDEFGHIJKLMNOPQRSTUVWXYZ234567`,bitsPerChar:5,caseInsensitive:!0}),er=C({prefix:`c`,name:`base32pad`,alphabet:`abcdefghijklmnopqrstuvwxyz234567=`,bitsPerChar:5,caseInsensitive:!0}),tr=C({prefix:`C`,name:`base32padupper`,alphabet:`ABCDEFGHIJKLMNOPQRSTUVWXYZ234567=`,bitsPerChar:5,caseInsensitive:!0}),nr=C({prefix:`v`,name:`base32hex`,alphabet:`0123456789abcdefghijklmnopqrstuv`,bitsPerChar:5,caseInsensitive:!0}),rr=C({prefix:`V`,name:`base32hexupper`,alphabet:`0123456789ABCDEFGHIJKLMNOPQRSTUV`,bitsPerChar:5,caseInsensitive:!0}),ir=C({prefix:`t`,name:`base32hexpad`,alphabet:`0123456789abcdefghijklmnopqrstuv=`,bitsPerChar:5,caseInsensitive:!0}),ar=C({prefix:`T`,name:`base32hexpadupper`,alphabet:`0123456789ABCDEFGHIJKLMNOPQRSTUV=`,bitsPerChar:5,caseInsensitive:!0}),or=C({prefix:`h`,name:`base32z`,alphabet:`ybndrfg8ejkmcpqxot1uwisza345h769`,bitsPerChar:5}),sr=t({base36:()=>cr,base36upper:()=>lr}),cr=S({prefix:`k`,name:`base36`,alphabet:`0123456789abcdefghijklmnopqrstuvwxyz`,caseInsensitive:!0}),lr=S({prefix:`K`,name:`base36upper`,alphabet:`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ`,caseInsensitive:!0}),ur=mr,dr=128,fr=-128,pr=2**31;function mr(e,t,n){t||=[],n||=0;for(var r=n;e>=pr;)t[n++]=e&255|dr,e/=128;for(;e&fr;)t[n++]=e&255|dr,e>>>=7;return t[n]=e|0,mr.bytes=n-r+1,t}var hr=ei,gr=128,_r=127;function ei(e,t){var n=0,t=t||0,r=0,i=t,a,o=e.length;do{if(i>=o)throw ei.bytes=0,RangeError(`Could not decode varint`);a=e[i++],n+=r<28?(a&_r)<<r:(a&_r)*2**r,r+=7}while(a>=gr);return ei.bytes=i-t,n}var ti=128,ni=2**14,ri=2**21,ii=2**28,ai=2**35,oi=2**42,si=2**49,ci=2**56,li=2**63,ui={encode:ur,decode:hr,encodingLength:function(e){return e<ti?1:e<ni?2:e<ri?3:e<ii?4:e<ai?5:e<oi?6:e<si?7:e<ci?8:e<li?9:10}};function di(e,t=0){let n=ui.decode(e,t),r=ui.decode.bytes;if(r>9)throw RangeError(`Invalid varint: too long`);if(r>1&&e[t+r-1]===0)throw RangeError(`Invalid varint: not minimally encoded`);return[n,r]}function E(e,t,n=0){return ui.encode(e,t,n),t}function fi(e){return ui.encodingLength(e)}function pi(e,t){let n=t.byteLength,r=fi(e),i=r+fi(n),a=new Uint8Array(i+n);return E(e,a,0),E(n,a,r),a.set(t,i),new gi(e,n,t,a)}function mi(e){let t=y(e),[n,r]=di(t),[i,a]=di(t.subarray(r)),o=t.subarray(r+a);if(o.byteLength!==i)throw Error(`Incorrect length`);return new gi(n,i,o,t)}function hi(e,t){if(e===t)return!0;{let n=t;return e.code===n.code&&e.size===n.size&&n.bytes instanceof Uint8Array&&en(e.bytes,n.bytes)}}var gi=class{code;size;digest;bytes;constructor(e,t,n,r){this.code=e,this.size=t,this.digest=b(n),this.bytes=b(r)}};function _i(e,t){let{bytes:n,version:r}=e;return r===0?ia(n,ta(e),t??w.encoder):aa(n,ta(e),t??T.encoder)}var ea=new WeakMap;function ta(e){let t=ea.get(e);if(t==null){let t=new Map;return ea.set(e,t),t}return t}var na=class e{code;version;multihash;bytes;"/";constructor(e,t,n,r){this.code=t,this.version=e,this.multihash=n,this.bytes=b(r),this[`/`]=this.bytes}get asCID(){return this}get byteOffset(){return this.bytes.byteOffset}get byteLength(){return this.bytes.byteLength}toV0(){switch(this.version){case 0:return this;case 1:{let{code:t,multihash:n}=this;if(t!==D)throw Error(`Cannot convert a non dag-pb CID to CIDv0`);if(n.code!==oa)throw Error(`Cannot convert non sha2-256 multihash CID to CIDv0`);return e.createV0(n)}default:throw Error(`Can not convert CID version ${this.version} to version 0. This is a bug please report`)}}toV1(){switch(this.version){case 0:{let{code:t,digest:n}=this.multihash,r=pi(t,n);return e.createV1(this.code,r)}case 1:return this;default:throw Error(`Can not convert CID version ${this.version} to version 1. This is a bug please report`)}}equals(t){return e.equals(this,t)}static equals(e,t){let n=t;return n!=null&&e.code===n.code&&e.version===n.version&&hi(e.multihash,n.multihash)}toString(e){return _i(this,e)}toJSON(){return{"/":_i(this)}}link(){return this}[Symbol.toStringTag]=`CID`;[Symbol.for(`nodejs.util.inspect.custom`)](){return`CID(${this.toString()})`}static asCID(t){if(t==null)return null;let n=t;if(n instanceof e)return n;if(n[`/`]!=null&&n[`/`]===n.bytes||n.asCID===n){let{version:t,code:r,multihash:i,bytes:a}=n;return new e(t,r,i,a??sa(t,r,i.bytes))}if(n[ca]===!0){let{version:t,multihash:r,code:i}=n,a=mi(r);return e.create(t,i,a)}return null}static create(t,n,r){if(typeof n!=`number`)throw Error(`String codecs are no longer supported`);if(!(r.bytes instanceof Uint8Array))throw Error(`Invalid digest`);switch(t){case 0:if(n!==D)throw Error(`Version 0 CID must use dag-pb (code: ${D}) block encoding`);return new e(t,n,r,r.bytes);case 1:{let i=sa(t,n,r.bytes);return new e(t,n,r,i)}default:throw Error(`Invalid version`)}}static createV0(t){return e.create(0,D,t)}static createV1(t,n){return e.create(1,t,n)}static decode(t){let[n,r]=e.decodeFirst(t);if(r.length!==0)throw Error(`Incorrect length`);return n}static decodeFirst(t){let n=e.inspectBytes(t),r=n.size-n.multihashSize,i=y(t.subarray(r,r+n.multihashSize));if(i.byteLength!==n.multihashSize)throw Error(`Incorrect length`);let a=i.subarray(n.multihashSize-n.digestSize),o=new gi(n.multihashCode,n.digestSize,a,i);return[n.version===0?e.createV0(o):e.createV1(n.codec,o),t.subarray(n.size)]}static inspectBytes(e){let t=0,n=()=>{let[n,r]=di(e.subarray(t));return t+=r,n},r=n(),i=D;if(r===18)t=r=0;else if(r===1)i=n();else if(r===0)throw RangeError(`Invalid CID version, v0 is always implicit`);else throw RangeError(`Invalid CID version ${r}`);let a=t,o=n(),s=n(),c=t+s,l=c-a;return{version:r,codec:i,multihashCode:o,digestSize:s,multihashSize:l,size:c}}static parse(t,n){let[r,i]=ra(t,n),a=e.decode(i);if(a.version===0&&t[0]!==`Q`)throw Error(`Version 0 CID string must not include multibase prefix`);return ta(a).set(r,t),a}};function ra(e,t){switch(e[0]){case`Q`:{let n=t??w;return[w.prefix,n.decode(`${w.prefix}${e}`)]}case w.prefix:{let n=t??w;return[w.prefix,n.decode(e)]}case T.prefix:{let n=t??T;return[T.prefix,n.decode(e)]}case cr.prefix:{let n=t??cr;return[cr.prefix,n.decode(e)]}default:if(t==null)throw Error(`To parse non base32, base36 or base58btc encoded CID multibase decoder must be provided`);return[e[0],t.decode(e)]}}function ia(e,t,n){let{prefix:r}=n;if(r!==w.prefix)throw Error(`Cannot string encode V0 in ${n.name} encoding`);let i=t.get(r);if(i==null){let i=n.encode(e).slice(1);return t.set(r,i),i}return i}function aa(e,t,n){let{prefix:r}=n,i=t.get(r);if(i==null){let i=n.encode(e);return t.set(r,i),i}return i}var D=112,oa=18;function sa(e,t,n){let r=fi(e),i=r+fi(t),a=new Uint8Array(i+n.byteLength);return E(e,a,0),E(t,a,r),a.set(n,i),a}var ca=Symbol.for(`@ipld/js-cid/CID`),la=t({identity:()=>fa}),ua=0,da=y,fa={code:ua,name:`identity`,encode:da,digest:function(e,t){if(t?.truncate!=null&&t.truncate!==e.byteLength){if(t.truncate<0||t.truncate>e.byteLength)throw Error(`Invalid truncate option, must be less than or equal to ${e.byteLength}`);e=e.subarray(0,t.truncate)}return pi(ua,da(e))}},pa=t({base10:()=>ma}),ma=S({prefix:`9`,name:`base10`,alphabet:`0123456789`}),ha=t({base16:()=>ga,base16upper:()=>_a}),ga=C({prefix:`f`,name:`base16`,alphabet:`0123456789abcdef`,bitsPerChar:4,caseInsensitive:!0}),_a=C({prefix:`F`,name:`base16upper`,alphabet:`0123456789ABCDEF`,bitsPerChar:4,caseInsensitive:!0}),eo=t({base2:()=>to}),to=C({prefix:`0`,name:`base2`,alphabet:`01`,bitsPerChar:1}),no=t({base256emoji:()=>oo}),ro=Array.from(`🚀🪐☄🛰🌌🌑🌒🌓🌔🌕🌖🌗🌘🌍🌏🌎🐉☀💻🖥💾💿😂❤😍🤣😊🙏💕😭😘👍😅👏😁🔥🥰💔💖💙😢🤔😆🙄💪😉☺👌🤗💜😔😎😇🌹🤦🎉💞✌✨🤷😱😌🌸🙌😋💗💚😏💛🙂💓🤩😄😀🖤😃💯🙈👇🎶😒🤭❣😜💋👀😪😑💥🙋😞😩😡🤪👊🥳😥🤤👉💃😳✋😚😝😴🌟😬🙃🍀🌷😻😓⭐✅🥺🌈😈🤘💦✔😣🏃💐☹🎊💘😠☝😕🌺🎂🌻😐🖕💝🙊😹🗣💫💀👑🎵🤞😛🔴😤🌼😫⚽🤙☕🏆🤫👈😮🙆🍻🍃🐶💁😲🌿🧡🎁⚡🌞🎈❌✊👋😰🤨😶🤝🚶💰🍓💢🤟🙁🚨💨🤬✈🎀🍺🤓😙💟🌱😖👶🥴▶➡❓💎💸⬇😨🌚🦋😷🕺⚠🙅😟😵👎🤲🤠🤧📌🔵💅🧐🐾🍒😗🤑🌊🤯🐷☎💧😯💆👆🎤🙇🍑❄🌴💣🐸💌📍🥀🤢👅💡💩👐📸👻🤐🤮🎼🥵🚩🍎🍊👼💍📣🥂`),io=ro.reduce((e,t,n)=>(e[n]=t,e),[]),ao=ro.reduce((e,t,n)=>{let r=t.codePointAt(0);if(r==null)throw Error(`Invalid character: ${t}`);return e[r]=n,e},[]),oo=x({prefix:`🚀`,name:`base256emoji`,encode:function(e){return e.reduce((e,t)=>e+=io[t],``)},decode:function(e){let t=[];for(let n of e){let e=n.codePointAt(0);if(e==null)throw Error(`Invalid character: ${n}`);let r=ao[e];if(r==null)throw Error(`Non-base256emoji character: ${n}`);t.push(r)}return new Uint8Array(t)}}),so=t({base64:()=>co,base64pad:()=>lo,base64url:()=>uo,base64urlpad:()=>fo}),co=C({prefix:`m`,name:`base64`,alphabet:`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/`,bitsPerChar:6}),lo=C({prefix:`M`,name:`base64pad`,alphabet:`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=`,bitsPerChar:6}),uo=C({prefix:`u`,name:`base64url`,alphabet:`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_`,bitsPerChar:6}),fo=C({prefix:`U`,name:`base64urlpad`,alphabet:`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_=`,bitsPerChar:6}),po=t({base8:()=>mo}),mo=C({prefix:`7`,name:`base8`,alphabet:`01234567`,bitsPerChar:3}),ho=t({identity:()=>go}),go=x({prefix:`\0`,name:`identity`,encode:e=>rn(y(e)),decode:e=>y(tn(e))});new TextEncoder,new TextDecoder;var _o=20;function es({name:e,code:t,encode:n,minDigestLength:r,maxDigestLength:i}){return new ts(e,t,n,r,i)}var ts=class{name;code;encode;minDigestLength;maxDigestLength;constructor(e,t,n,r,i){this.name=e,this.code=t,this.encode=n,this.minDigestLength=r??_o,this.maxDigestLength=i}digest(e,t){if(t?.truncate!=null){if(t.truncate<this.minDigestLength)throw Error(`Invalid truncate option, must be greater than or equal to ${this.minDigestLength}`);if(this.maxDigestLength!=null&&t.truncate>this.maxDigestLength)throw Error(`Invalid truncate option, must be less than or equal to ${this.maxDigestLength}`)}if(e instanceof Uint8Array){let n=this.encode(e);return n instanceof Uint8Array?ns(n,this.code,t?.truncate):n.then(e=>ns(e,this.code,t?.truncate))}throw Error(`Unknown type, must be binary type`)}};function ns(e,t,n){if(n!=null&&n!==e.byteLength){if(n>e.byteLength)throw Error(`Invalid truncate option, must be less than or equal to ${e.byteLength}`);e=e.subarray(0,n)}return pi(t,e)}var rs=t({sha256:()=>as,sha512:()=>os});function is(e){return async t=>new Uint8Array(await crypto.subtle.digest(e,t))}var as=es({name:`sha2-256`,code:18,encode:is(`SHA-256`)}),os=es({name:`sha2-512`,code:19,encode:is(`SHA-512`)}),O={...ho,...eo,...po,...pa,...ha,...gn,...sr,...mn,...so,...no};({...rs,...la});function ss(e=0){return new Uint8Array(e)}var cs=128,ls=2**14,us=2**21,ds=2**28,fs=2**35,ps=2**42,ms=2**49,k=128,A=127;function j(e){if(e<cs)return 1;if(e<ls)return 2;if(e<us)return 3;if(e<ds)return 4;if(e<fs)return 5;if(e<ps)return 6;if(e<ms)return 7;if(e>2**53-1)throw RangeError(`Could not encode varint`);return 8}function M(e,t,n=0){switch(j(e)){case 8:t[n++]=e&255|k,e/=128;case 7:t[n++]=e&255|k,e/=128;case 6:t[n++]=e&255|k,e/=128;case 5:t[n++]=e&255|k,e/=128;case 4:t[n++]=e&255|k,e>>>=7;case 3:t[n++]=e&255|k,e>>>=7;case 2:t[n++]=e&255|k,e>>>=7;case 1:t[n++]=e&255,e>>>=7;break;default:throw Error(`unreachable`)}return t}function hs(e,t,n=0){switch(j(e)){case 8:t.set(n++,e&255|k),e/=128;case 7:t.set(n++,e&255|k),e/=128;case 6:t.set(n++,e&255|k),e/=128;case 5:t.set(n++,e&255|k),e/=128;case 4:t.set(n++,e&255|k),e>>>=7;case 3:t.set(n++,e&255|k),e>>>=7;case 2:t.set(n++,e&255|k),e>>>=7;case 1:t.set(n++,e&255),e>>>=7;break;default:throw Error(`unreachable`)}return t}function gs(e,t){let n=e[t],r=0;if(r+=n&A,n<k||(n=e[t+1],r+=(n&A)<<7,n<k)||(n=e[t+2],r+=(n&A)<<14,n<k)||(n=e[t+3],r+=(n&A)<<21,n<k)||(n=e[t+4],r+=(n&A)*ds,n<k)||(n=e[t+5],r+=(n&A)*fs,n<k)||(n=e[t+6],r+=(n&A)*ps,n<k)||(n=e[t+7],r+=(n&A)*ms,n<k))return r;throw RangeError(`Could not decode varint`)}function _s(e,t){let n=e.get(t),r=0;if(r+=n&A,n<k||(n=e.get(t+1),r+=(n&A)<<7,n<k)||(n=e.get(t+2),r+=(n&A)<<14,n<k)||(n=e.get(t+3),r+=(n&A)<<21,n<k)||(n=e.get(t+4),r+=(n&A)*ds,n<k)||(n=e.get(t+5),r+=(n&A)*fs,n<k)||(n=e.get(t+6),r+=(n&A)*ps,n<k)||(n=e.get(t+7),r+=(n&A)*ms,n<k))return r;throw RangeError(`Could not decode varint`)}function ec(e,t,n=0){return(t??=ss(j(e)))instanceof Uint8Array?M(e,t,n):hs(e,t,n)}function N(e,t=0){return e instanceof Uint8Array?gs(e,t):_s(e,t)}function P(e=0){return new Uint8Array(e)}function F(e=0){return new Uint8Array(e)}function tc(e){if(function(e){return e?.buffer instanceof ArrayBuffer}(e))return e;let t=e.slice();return new Uint8Array(t.buffer,0,t.byteLength)}function nc(e,t){t??=e.reduce((e,t)=>e+t.length,0);let n=F(t),r=0;for(let t of e)n.set(t,r),r+=t.length;return tc(n)}function rc(e,t){if(e===t)return!0;if(e.byteLength!==t.byteLength)return!1;for(let n=0;n<e.byteLength;n++)if(e[n]!==t[n])return!1;return!0}var ic=Symbol.for(`@achingbrain/uint8arraylist`);function ac(e,t){if(t==null||t<0)throw RangeError(`index is out of bounds`);let n=0;for(let r of e){let e=n+r.byteLength;if(t<e)return{buf:r,index:t-n};n=e}throw RangeError(`index is out of bounds`)}function I(e){return!!e?.[ic]}var L=class e{bufs;length;[ic]=!0;constructor(...e){this.bufs=[],this.length=0,e.length>0&&this.appendAll(e)}*[Symbol.iterator](){yield*this.bufs}get byteLength(){return this.length}append(...e){this.appendAll(e)}appendAll(e){let t=0;for(let n of e)if(n instanceof Uint8Array)t+=n.byteLength,this.bufs.push(n);else if(I(n)){t+=n.byteLength;for(let e of n.bufs)this.bufs.push(e)}else throw Error(`Could not append value, must be an Uint8Array or a Uint8ArrayList`);this.length+=t}prepend(...e){this.prependAll(e)}prependAll(e){let t=0;for(let n of e.reverse())if(n instanceof Uint8Array)t+=n.byteLength,this.bufs.unshift(n);else if(I(n))t+=n.byteLength,this.bufs.unshift(...n.bufs);else throw Error(`Could not prepend value, must be an Uint8Array or a Uint8ArrayList`);this.length+=t}get(e){let t=ac(this.bufs,e);return t.buf[t.index]}set(e,t){let n=ac(this.bufs,e);n.buf[n.index]=t}write(e,t=0){if(e instanceof Uint8Array)for(let n=0;n<e.length;n++)this.set(t+n,e[n]);else if(I(e))for(let n=0;n<e.length;n++)this.set(t+n,e.get(n));else throw Error(`Could not write value, must be an Uint8Array or a Uint8ArrayList`)}consume(e){if(e=Math.trunc(e),!(Number.isNaN(e)||e<=0)){if(e===this.byteLength)this.bufs=[],this.length=0;else for(;this.bufs.length>0;)if(e>=this.bufs[0].byteLength)e-=this.bufs[0].byteLength,this.length-=this.bufs[0].byteLength,this.bufs.shift();else{this.bufs[0]=this.bufs[0].subarray(e),this.length-=e;break}}}slice(e,t){let{bufs:n,length:r}=this._subList(e,t);return nc(n,r)}subarray(e,t){let{bufs:n,length:r}=this._subList(e,t);return n.length===1?n[0]:nc(n,r)}sublist(t,n){let{bufs:r,length:i}=this._subList(t,n),a=new e;return a.length=i,a.bufs=r,a}_subList(e,t){if(e??=0,t??=this.length,e<0&&(e=this.length+e),t<0&&(t=this.length+t),e<0||t>this.length)throw RangeError(`index is out of bounds`);if(e===t)return{bufs:[],length:0};if(e===0&&t===this.length)return{bufs:[...this.bufs],length:this.length};let n=[],r=0;for(let i=0;i<this.bufs.length;i++){let a=this.bufs[i],o=r,s=o+a.byteLength;if(r=s,e>=s)continue;let c=e>=o&&e<s,l=t>o&&t<=s;if(c&&l){if(e===o&&t===s){n.push(a);break}let r=e-o;n.push(a.subarray(r,r+(t-e)));break}if(c){if(e===0){n.push(a);continue}n.push(a.subarray(e-o))}else{if(l){if(t===s){n.push(a);break}n.push(a.subarray(0,t-o));break}n.push(a)}}return{bufs:n,length:t-e}}indexOf(e,t=0){if(!I(e)&&!(e instanceof Uint8Array))throw TypeError(`The "value" argument must be a Uint8ArrayList or Uint8Array`);let n=e instanceof Uint8Array?e:e.subarray();if(t=Number(t??0),isNaN(t)&&(t=0),t<0&&(t=this.length+t),t<0&&(t=0),e.length===0)return t>this.length?this.length:t;let r=n.byteLength;if(r===0)throw TypeError(`search must be at least 1 byte long`);let i=new Int32Array(256);for(let e=0;e<256;e++)i[e]=-1;for(let e=0;e<r;e++)i[n[e]]=e;let a=i,o=this.byteLength-n.byteLength,s=n.byteLength-1,c;for(let e=t;e<=o;e+=c){c=0;for(let t=s;t>=0;t--){let r=this.get(e+t);if(n[t]!==r){c=Math.max(1,t-a[r]);break}}if(c===0)return e}return-1}getInt8(e){let t=this.subarray(e,e+1);return new DataView(t.buffer,t.byteOffset,t.byteLength).getInt8(0)}setInt8(e,t){let n=F(1);new DataView(n.buffer,n.byteOffset,n.byteLength).setInt8(0,t),this.write(n,e)}getInt16(e,t){let n=this.subarray(e,e+2);return new DataView(n.buffer,n.byteOffset,n.byteLength).getInt16(0,t)}setInt16(e,t,n){let r=P(2);new DataView(r.buffer,r.byteOffset,r.byteLength).setInt16(0,t,n),this.write(r,e)}getInt32(e,t){let n=this.subarray(e,e+4);return new DataView(n.buffer,n.byteOffset,n.byteLength).getInt32(0,t)}setInt32(e,t,n){let r=P(4);new DataView(r.buffer,r.byteOffset,r.byteLength).setInt32(0,t,n),this.write(r,e)}getBigInt64(e,t){let n=this.subarray(e,e+8);return new DataView(n.buffer,n.byteOffset,n.byteLength).getBigInt64(0,t)}setBigInt64(e,t,n){let r=P(8);new DataView(r.buffer,r.byteOffset,r.byteLength).setBigInt64(0,t,n),this.write(r,e)}getUint8(e){let t=this.subarray(e,e+1);return new DataView(t.buffer,t.byteOffset,t.byteLength).getUint8(0)}setUint8(e,t){let n=F(1);new DataView(n.buffer,n.byteOffset,n.byteLength).setUint8(0,t),this.write(n,e)}getUint16(e,t){let n=this.subarray(e,e+2);return new DataView(n.buffer,n.byteOffset,n.byteLength).getUint16(0,t)}setUint16(e,t,n){let r=P(2);new DataView(r.buffer,r.byteOffset,r.byteLength).setUint16(0,t,n),this.write(r,e)}getUint32(e,t){let n=this.subarray(e,e+4);return new DataView(n.buffer,n.byteOffset,n.byteLength).getUint32(0,t)}setUint32(e,t,n){let r=P(4);new DataView(r.buffer,r.byteOffset,r.byteLength).setUint32(0,t,n),this.write(r,e)}getBigUint64(e,t){let n=this.subarray(e,e+8);return new DataView(n.buffer,n.byteOffset,n.byteLength).getBigUint64(0,t)}setBigUint64(e,t,n){let r=P(8);new DataView(r.buffer,r.byteOffset,r.byteLength).setBigUint64(0,t,n),this.write(r,e)}getFloat32(e,t){let n=this.subarray(e,e+4);return new DataView(n.buffer,n.byteOffset,n.byteLength).getFloat32(0,t)}setFloat32(e,t,n){let r=P(4);new DataView(r.buffer,r.byteOffset,r.byteLength).setFloat32(0,t,n),this.write(r,e)}getFloat64(e,t){let n=this.subarray(e,e+8);return new DataView(n.buffer,n.byteOffset,n.byteLength).getFloat64(0,t)}setFloat64(e,t,n){let r=P(8);new DataView(r.buffer,r.byteOffset,r.byteLength).setFloat64(0,t,n),this.write(r,e)}equals(t){if(t==null||!(t instanceof e)||t.bufs.length!==this.bufs.length)return!1;for(let e=0;e<this.bufs.length;e++)if(!rc(this.bufs[e],t.bufs[e]))return!1;return!0}static fromUint8Arrays(t,n){let r=new e;return r.bufs=t,n??=t.reduce((e,t)=>e+t.byteLength,0),r.length=n,r}},oc=class{index=0;input=``;new(e){return this.index=0,this.input=e,this}readAtomically(e){let t=this.index,n=e();return n===void 0&&(this.index=t),n}parseWith(e){let t=e();if(this.index===this.input.length)return t}peekChar(){if(!(this.index>=this.input.length))return this.input[this.index]}readChar(){if(!(this.index>=this.input.length))return this.input[this.index++]}readGivenChar(e){return this.readAtomically(()=>{let t=this.readChar();if(t===e)return t})}readSeparator(e,t,n){return this.readAtomically(()=>{if(!(t>0&&this.readGivenChar(e)===void 0))return n()})}readNumber(e,t,n,r){return this.readAtomically(()=>{let i=0,a=0,o=this.peekChar();if(o===void 0)return;let s=o===`0`,c=2**(8*r)-1;for(;;){let n=this.readAtomically(()=>{let t=this.readChar();if(t===void 0)return;let n=Number.parseInt(t,e);if(!Number.isNaN(n))return n});if(n===void 0)break;if(i*=e,(i+=n)>c||(a+=1,t!==void 0&&a>t))return}if(a!==0&&!(!n&&s&&a>1))return i})}readIPv4Addr(){return this.readAtomically(()=>{let e=new Uint8Array(4);for(let t=0;t<e.length;t++){let n=this.readSeparator(`.`,t,()=>this.readNumber(10,3,!1,1));if(n===void 0)return;e[t]=n}return e})}readIPv6Addr(){let e=e=>{for(let t=0;t<e.length/2;t++){let n=t*2;if(t<e.length-3){let r=this.readSeparator(`:`,t,()=>this.readIPv4Addr());if(r!==void 0)return e[n]=r[0],e[n+1]=r[1],e[n+2]=r[2],e[n+3]=r[3],[n+4,!0]}let r=this.readSeparator(`:`,t,()=>this.readNumber(16,4,!0,2));if(r===void 0)return[n,!1];e[n]=r>>8,e[n+1]=r&255}return[e.length,!1]};return this.readAtomically(()=>{let t=new Uint8Array(16),[n,r]=e(t);if(n===16)return t;if(r||this.readGivenChar(`:`)===void 0||this.readGivenChar(`:`)===void 0)return;let i=new Uint8Array(14),a=16-(n+2),[o]=e(i.subarray(0,a));return t.set(i.subarray(0,o),16-o),t})}readIPAddr(){return this.readIPv4Addr()??this.readIPv6Addr()}},sc=45,cc=15,R=new oc;function lc(e){if(!(e.length>cc))return R.new(e).parseWith(()=>R.readIPv4Addr())}function uc(e){if(e.includes(`%`)&&(e=e.split(`%`)[0]),!(e.length>sc))return R.new(e).parseWith(()=>R.readIPv6Addr())}function dc(e,t=!1){if(e.includes(`%`)&&(e=e.split(`%`)[0]),e.length>sc)return;let n=R.new(e).parseWith(()=>R.readIPAddr());if(n)return t&&n.length===4?Uint8Array.from([0,0,0,0,0,0,0,0,0,0,255,255,n[0],n[1],n[2],n[3]]):n}function fc(e){return!!lc(e)}function pc(e){return!!uc(e)}function mc(e,t){if(e===t)return!0;if(e.byteLength!==t.byteLength)return!1;for(let n=0;n<e.byteLength;n++)if(e[n]!==t[n])return!1;return!0}function hc(e){return e.buffer instanceof ArrayBuffer?e:e.slice()}function gc(e=0){return new Uint8Array(e)}function _c(e){if(function(e){return e?.buffer instanceof ArrayBuffer}(e))return e;let t=e.slice();return new Uint8Array(t.buffer,0,t.byteLength)}function el(e,t){t??=e.reduce((e,t)=>e+t.length,0);let n=gc(t),r=0;for(let t of e)n.set(t,r),r+=t.length;return _c(n)}function tl(e,t,n,r){return{name:e,prefix:t,encoder:{name:e,prefix:t,encode:n},decoder:{decode:r}}}var nl=tl(`utf8`,`u`,e=>`u`+new TextDecoder(`utf8`).decode(e),e=>new TextEncoder().encode(e.substring(1))),rl=tl(`ascii`,`a`,e=>{let t=`a`;for(let n=0;n<e.length;n++)t+=String.fromCharCode(e[n]);return t},e=>{e=e.substring(1);let t=gc(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t}),il={utf8:nl,"utf-8":nl,hex:O.base16,latin1:rl,ascii:rl,binary:rl,...O};function al(e,t=`utf8`){let n=il[t];if(n==null)throw Error(`Unsupported encoding "${t}"`);return n.decoder.decode(`${n.prefix}${e}`)}function z(e,t=`utf8`){let n=il[t];if(n==null)throw Error(`Unsupported encoding "${t}"`);return n.encoder.encode(e).substring(1)}var B=class extends Error{static name=`InvalidMultiaddrError`;name=`InvalidMultiaddrError`},V=class extends Error{static name=`ValidationError`;name=`ValidationError`},ol=class extends Error{static name=`InvalidParametersError`;name=`InvalidParametersError`},sl=class extends Error{static name=`UnknownProtocolError`;name=`UnknownProtocolError`};function cl(e){return t=>z(t,e)}function ll(e){return t=>al(t,e)}function H(e){return new DataView(e.buffer).getUint16(e.byteOffset).toString()}function U(e){let t=new ArrayBuffer(2);return new DataView(t).setUint16(0,typeof e==`string`?parseInt(e):e),new Uint8Array(t)}function ul(e){let t=e.subarray(0,e.length-2),n=e.subarray(e.length-2);return`${z(t,`base32`)}:${H(n)}`}var dl=function(e){e=e.toString().trim();let t=new Uint8Array(4);return e.split(/\./g).forEach((e,n)=>{let r=parseInt(e,10);if(isNaN(r)||r<0||r>255)throw new B(`Invalid byte value in IP address`);t[n]=r}),t},fl=function(e){let t=0;e=e.toString().trim();let n=e.split(`:`,8),r=0;for(;r<n.length;r++){let e=fc(n[r]),t;e&&(t=dl(n[r]),n[r]=z(t.subarray(0,2),`base16`)),t!=null&&++r<8&&n.splice(r,0,z(t.subarray(2,4),`base16`))}if(n[0]===``)for(;n.length<8;)n.unshift(`0`);else if(n[n.length-1]===``)for(;n.length<8;)n.push(`0`);else if(n.length<8){for(r=0;r<n.length&&n[r]!==``;r++);let e=[r,1];for(r=9-n.length;r>0;r--)e.push(`0`);n.splice.apply(n,e)}let i=new Uint8Array(t+16);for(r=0;r<n.length;r++){n[r]===``&&(n[r]=`0`);let e=parseInt(n[r],16);if(isNaN(e)||e<0||e>65535)throw new B(`Invalid byte value in IP address`);i[t++]=e>>8&255,i[t++]=e&255}return i},pl=function(e){if(e.byteLength!==4)throw new B(`IPv4 address was incorrect length`);let t=[];for(let n=0;n<e.byteLength;n++)t.push(e[n]);return t.join(`.`)},ml=function(e){if(e.byteLength!==16)throw new B(`IPv6 address was incorrect length`);let t=[];for(let n=0;n<e.byteLength;n+=2){let r=e[n],i=e[n+1],a=`${r.toString(16).padStart(2,`0`)}${i.toString(16).padStart(2,`0`)}`;t.push(a)}let n=t.join(`:`);try{let e=new URL(`http://[${n}]`);return e.hostname.substring(1,e.hostname.length-1)}catch{throw new B(`Invalid IPv6 address "${n}"`)}},hl=Object.values(O).map(e=>e.decoder),gl=(function(){let e=hl[0].or(hl[1]);return hl.slice(2).forEach(t=>e=e.or(t)),e})(),_l=function(...e){return t=>{for(let n of e)n(t)}}(function(e){if(parseInt(e).toString()!==e)throw new V(`Value must be an integer`)},function(e){if(e<0)throw new V(`Value must be a positive integer, or zero`)},function(e){return t=>{if(t>e)throw new V(`Value must be smaller than or equal to ${e}`)}}(65535)),W=new class{protocolsByCode=new Map;protocolsByName=new Map;getProtocol(e){let t;if((t=typeof e==`string`?this.protocolsByName.get(e):this.protocolsByCode.get(e))==null)throw new sl(`Protocol ${e} was unknown`);return t}addProtocol(e){this.protocolsByCode.set(e.code,e),this.protocolsByName.set(e.name,e),e.aliases?.forEach(t=>{this.protocolsByName.set(t,e)})}removeProtocol(e){let t=this.protocolsByCode.get(e);t!=null&&(this.protocolsByCode.delete(t.code),this.protocolsByName.delete(t.name),t.aliases?.forEach(e=>{this.protocolsByName.delete(e)}))}};[{code:4,name:`ip4`,size:32,valueToBytes:dl,bytesToValue:pl,validate:e=>{if(!fc(e))throw new V(`Invalid IPv4 address "${e}"`)}},{code:6,name:`tcp`,size:16,valueToBytes:U,bytesToValue:H,validate:_l},{code:273,name:`udp`,size:16,valueToBytes:U,bytesToValue:H,validate:_l},{code:33,name:`dccp`,size:16,valueToBytes:U,bytesToValue:H,validate:_l},{code:41,name:`ip6`,size:128,valueToBytes:fl,bytesToValue:ml,stringToValue:function(e){try{let t=new URL(`http://[${e}]`);return t.hostname.substring(1,t.hostname.length-1)}catch{throw new B(`Invalid IPv6 address "${e}"`)}},validate:e=>{if(!pc(e))throw new V(`Invalid IPv6 address "${e}"`)}},{code:42,name:`ip6zone`,size:-1},{code:43,name:`ipcidr`,size:8,bytesToValue:cl(`base10`),valueToBytes:ll(`base10`)},{code:53,name:`dns`,size:-1},{code:54,name:`dns4`,size:-1},{code:55,name:`dns6`,size:-1},{code:56,name:`dnsaddr`,size:-1},{code:132,name:`sctp`,size:16,valueToBytes:U,bytesToValue:H,validate:_l},{code:301,name:`udt`},{code:302,name:`utp`},{code:400,name:`unix`,size:-1,stringToValue:e=>decodeURIComponent(e),valueToString:e=>encodeURIComponent(e)},{code:421,name:`p2p`,aliases:[`ipfs`],size:-1,bytesToValue:cl(`base58btc`),valueToBytes:e=>e.startsWith(`Q`)||e.startsWith(`1`)?ll(`base58btc`)(e):na.parse(e).multihash.bytes},{code:444,name:`onion`,size:96,bytesToValue:ul,valueToBytes:function(e){let t=e.split(`:`);if(t.length!==2)throw Error(`failed to parse onion addr: ["'${t.join(`", "`)}'"]' does not contain a port number`);if(t[0].length!==16)throw Error(`failed to parse onion addr: ${t[0]} not a Tor onion address.`);let n=al(t[0],`base32`),r=parseInt(t[1],10);if(r<1||r>65536)throw Error(`Port number is not in range(1, 65536)`);let i=U(r);return el([n,i],n.length+i.length)}},{code:445,name:`onion3`,size:296,bytesToValue:ul,valueToBytes:function(e){let t=e.split(`:`);if(t.length!==2)throw Error(`failed to parse onion addr: ["'${t.join(`", "`)}'"]' does not contain a port number`);if(t[0].length!==56)throw Error(`failed to parse onion addr: ${t[0]} not a Tor onion3 address.`);let n=T.decode(`b${t[0]}`),r=parseInt(t[1],10);if(r<1||r>65536)throw Error(`Port number is not in range(1, 65536)`);let i=U(r);return el([n,i],n.length+i.length)}},{code:446,name:`garlic64`,size:-1},{code:447,name:`garlic32`,size:-1},{code:448,name:`tls`},{code:449,name:`sni`,size:-1},{code:454,name:`noise`},{code:460,name:`quic`},{code:461,name:`quic-v1`},{code:465,name:`webtransport`},{code:466,name:`certhash`,size:-1,bytesToValue:function(e){return t=>e.encoder.encode(t)}(uo),valueToBytes:function(e){return gl.decode(e)}},{code:480,name:`http`},{code:481,name:`http-path`,size:-1,stringToValue:e=>`/${decodeURIComponent(e)}`,valueToString:e=>encodeURIComponent(e.substring(1))},{code:443,name:`https`},{code:477,name:`ws`},{code:478,name:`wss`},{code:479,name:`p2p-websocket-star`},{code:277,name:`p2p-stardust`},{code:275,name:`p2p-webrtc-star`},{code:276,name:`p2p-webrtc-direct`},{code:280,name:`webrtc-direct`},{code:281,name:`webrtc`},{code:290,name:`p2p-circuit`},{code:777,name:`memory`,size:-1}].forEach(e=>{W.addProtocol(e)});function eu(e){let t=[],n=0;for(;n<e.length;){let r=N(e,n),i=W.getProtocol(r),a=j(r),o=iu(i,e,n+a),s=0;o>0&&i.size===-1&&(s=j(o));let c=a+s+o,l={code:r,name:i.name,bytes:hc(e.subarray(n,n+c))};if(o>0){let t=n+a+s,r=e.subarray(t,t+o);l.value=i.bytesToValue?.(r)??z(r)}t.push(l),n+=c}return t}function tu(e){let t=0,n=[];for(let r of e){if(r.bytes==null){let e=W.getProtocol(r.code),t=j(r.code),n,i=0,a=0;r.value!=null&&(n=e.valueToBytes?.(r.value)??al(r.value),i=n.byteLength,e.size===-1&&(a=j(i)));let o=new Uint8Array(t+a+i),s=0;M(r.code,o,s),s+=t,n!=null&&(e.size===-1&&(M(i,o,s),s+=a),o.set(n,s)),r.bytes=o}n.push(r.bytes),t+=r.bytes.byteLength}return el(n,t)}function nu(e){if(e.charAt(0)!==`/`)throw new B(`String multiaddr must start with "/"`);let t=[],n=`protocol`,r=``,i=``;for(let a=1;a<e.length;a++){let o=e.charAt(a);o!==`/`&&(n===`protocol`?i+=e.charAt(a):r+=e.charAt(a));let s=a===e.length-1;if(o===`/`||s){let e=W.getProtocol(i);if(n===`protocol`){if(e.size==null||e.size===0){t.push({code:e.code,name:e.name}),i=r=``,n=`protocol`;continue}if(s)throw new B(`Component ${i} was missing value`);n=`value`}else if(n===`value`){let a={code:e.code,name:e.name};if(e.size!=null&&e.size!==0){if(r===``)throw new B(`Component ${i} was missing value`);a.value=e.stringToValue?.(r)??r}t.push(a),i=r=``,n=`protocol`}}}if(i!==``&&r!==``)throw new B(`Incomplete multiaddr`);return t}function ru(e){return`/${e.flatMap(e=>{if(e.value==null)return e.name;let t=W.getProtocol(e.code);if(t==null)throw new B(`Unknown protocol code ${e.code}`);return[e.name,t.valueToString?.(e.value)??e.value]}).join(`/`)}`}function iu(e,t,n){return e.size==null||e.size===0?0:e.size>0?e.size/8:N(t,n)}var au=Symbol.for(`nodejs.util.inspect.custom`),ou=Symbol.for(`@multiformats/multiaddr`);function su(e){if(e??=`/`,uu(e))return e.getComponents();if(e instanceof Uint8Array)return eu(e);if(typeof e==`string`)return(e=e.replace(/\/(\/)+/,`/`).replace(/(\/)+$/,``))===``&&(e=`/`),nu(e);if(Array.isArray(e))return e;throw new B(`Must be a string, Uint8Array, Component[], or another Multiaddr`)}var cu=class e{[ou]=!0;#e;#t;#n;constructor(e=`/`,t={}){this.#e=su(e),t.validate!==!1&&lu(this)}get bytes(){return this.#n??=tu(this.#e),this.#n}toString(){return this.#t??=ru(this.#e),this.#t}toJSON(){return this.toString()}getComponents(){return[...this.#e.map(e=>({...e}))]}encapsulate(t){let n=new e(t);return new e([...this.#e,...n.getComponents()],{validate:!1})}decapsulate(t){let n=t.toString(),r=this.toString(),i=r.lastIndexOf(n);if(i<0)throw new ol(`Address ${this.toString()} does not contain subaddress: ${n}`);return new e(r.slice(0,i),{validate:!1})}decapsulateCode(t){let n;for(let e=this.#e.length-1;e>-1;e--)if(this.#e[e].code===t){n=e;break}return new e(this.#e.slice(0,n),{validate:!1})}equals(e){return mc(this.bytes,e.bytes)}[au](){return`Multiaddr(${this.toString()})`}};function lu(e){e.getComponents().forEach(e=>{let t=W.getProtocol(e.code);e.value!=null&&t.validate?.(e.value)})}function uu(e){return!!e?.[ou]}function du(e){return new cu(e)}function G(){let e={};return e.promise=new Promise((t,n)=>{e.resolve=t,e.reject=n}),e}var fu=class{buffer;mask;top;btm;next;constructor(e){if(!(e>0)||e-1&e)throw Error(`Max size for a FixedFIFO should be a power of two`);this.buffer=Array(e),this.mask=e-1,this.top=0,this.btm=0,this.next=null}push(e){return this.buffer[this.top]===void 0&&(this.buffer[this.top]=e,this.top=this.top+1&this.mask,!0)}shift(){let e=this.buffer[this.btm];if(e!==void 0)return this.buffer[this.btm]=void 0,this.btm=this.btm+1&this.mask,e}isEmpty(){return this.buffer[this.btm]===void 0}},pu=class{size;hwm;head;tail;constructor(e={}){this.hwm=e.splitLimit??16,this.head=new fu(this.hwm),this.tail=this.head,this.size=0}calculateSize(e){return e?.byteLength==null?1:e.byteLength}push(e){if(e?.value!=null&&(this.size+=this.calculateSize(e.value)),!this.head.push(e)){let t=this.head;this.head=t.next=new fu(2*this.head.buffer.length),this.head.push(e)}}shift(){let e=this.tail.shift();if(e===void 0&&this.tail.next!=null){let t=this.tail.next;this.tail.next=null,this.tail=t,e=this.tail.shift()}return e?.value!=null&&(this.size-=this.calculateSize(e.value)),e}isEmpty(){return this.head.isEmpty()}},mu=class extends Error{type;code;constructor(e,t){super(e??`The operation was aborted`),this.type=`aborted`,this.code=t??`ABORT_ERR`}};function hu(e={}){return gu(e=>{let t=e.shift();if(t==null)return{done:!0};if(t.error!=null)throw t.error;return{done:t.done===!0,value:t.value}},e)}function gu(e,t){t??={};let n=t.onEnd,r=new pu,i,a,o,s=G(),c=async()=>{try{return r.isEmpty()?o?{done:!0}:await new Promise((t,n)=>{a=o=>{a=null,r.push(o);try{t(e(r))}catch(e){n(e)}return i}}):e(r)}finally{r.isEmpty()&&queueMicrotask(()=>{s.resolve(),s=G()})}},l=e=>a==null?(r.push(e),i):a(e),u=e=>(r=new pu,a==null?(r.push({error:e}),i):a({error:e})),d=e=>{if(o)return i;if(t?.objectMode!==!0&&e?.byteLength==null)throw Error(`objectMode was not true but tried to push non-Uint8Array value`);return l({done:!1,value:e})},f=e=>o?i:(o=!0,e==null?l({done:!0}):u(e)),p=()=>(r=new pu,f(),{done:!0}),m=e=>(f(e),{done:!0});if(i={[Symbol.asyncIterator](){return this},next:c,return:p,throw:m,push:d,end:f,get readableLength(){return r.size},onEmpty:async e=>{let t=e?.signal;if(t?.throwIfAborted(),r.isEmpty())return;let n,i;t!=null&&(n=new Promise((e,n)=>{i=()=>{n(new mu)},t.addEventListener(`abort`,i)}));try{await Promise.race([s.promise,n])}finally{i!=null&&t!=null&&t?.removeEventListener(`abort`,i)}}},n==null)return i;let h=i;return i={[Symbol.asyncIterator](){return this},next(){return h.next()},throw(e){return h.throw(e),n!=null&&(n(e),n=void 0),{done:!0}},return(){return h.return(),n!=null&&(n(),n=void 0),{done:!0}},push:d,end(e){return h.end(e),n!=null&&(n(e),n=void 0),i},get readableLength(){return h.readableLength},onEmpty:e=>h.onEmpty(e)}}var _u=class e extends Error{name=`TimeoutError`;constructor(t,n){super(t,n),Error.captureStackTrace?.(this,e)}},ed=e=>`reason`in e?e.reason:new DOMException(`This operation was aborted.`,`AbortError`),td=2**31-1,nd=(e,t)=>{if(typeof e!=`number`||Math.sign(e)!==1)return TypeError(`Expected \`milliseconds\` to be a positive number, got \`${e}\``);if(typeof t?.setTimeout!=`function`||typeof t?.clearTimeout!=`function`)return TypeError("Expected `customTimers` to have a `setTimeout` and a `clearTimeout` function")};function rd(e,t){let{milliseconds:n,fallback:r,message:i,customTimers:a={setTimeout,clearTimeout},signal:o}=t,s,c,l=()=>{try{e.cancel?.()}catch{}},u=new Promise((t,u)=>{let d=()=>{u(ed(o)),l()},f=nd(n,a);try{f?u(f):o?.aborted?d():o&&(c=d,o.addEventListener(`abort`,c,{once:!0}))}finally{e.then(t,u)}if(f||o?.aborted||n>td)return;let p=r||i===!1||i instanceof Error?void 0:new _u(i??`Promise timed out after ${n} milliseconds`);s=a.setTimeout.call(void 0,()=>{if(r)try{t(r())}catch(e){u(e)}else i===!1?t():u(i instanceof Error?i:p);l()},n)}).finally(()=>{try{u.clear()}catch{}try{c&&o.removeEventListener(`abort`,c)}catch{}});return u.clear=()=>{s!==void 0&&(a.clearTimeout.call(void 0,s),s=void 0)},u}var id=e=>typeof e==`function`?{filter:e}:{...e},ad=e=>e===1/0||Number.isSafeInteger(e)&&e>=0,od=[[`addEventListener`,`removeEventListener`],[`on`,`off`],[`addListener`,`removeListener`]],sd=e=>{for(let[t,n]of od){let r=e?.[t],i=e?.[n];if(typeof r==`function`&&typeof i==`function`)return{addListener:r.bind(e),removeListener:i.bind(e)}}throw TypeError(`Emitter is not compatible`)},cd=e=>{let t=new Map;for(let[n,r]of e)for(let e of Array.isArray(n)?n:[n])t.has(e)||t.set(e,r);return t},ld=({addListener:e,removeListener:t,handlers:n,signal:r,abortHandler:i,isDone:a})=>{r?.addEventListener(`abort`,i,{once:!0});for(let[r,i]of n)if(e(r,i),a()){t(r,i);return}},ud=({removeListener:e,handlers:t,signal:n,abortHandler:r})=>{for(let[n,r]of t)e(n,r);n?.removeEventListener(`abort`,r)},dd=(e,t,n)=>{let r=Promise.resolve();return(i,a)=>{r=r.then(async()=>{if(t())return;let r;try{r=!e||await e(i)}catch(e){t()||n(e);return}t()||a(r)})}};function fd(e,t,n){let r=()=>{},i=!1,a,o=new Promise((o,s)=>{n=id(n);let{filter:c}=n;if(!ad(n.count))throw TypeError("The `count` option should be at least 0 or more");if(typeof n.timeout==`number`&&!(n.timeout>0))throw TypeError(`Expected the \`timeout\` option to be a positive number, got \`${n.timeout}\``);n.signal?.throwIfAborted();let{addListener:l,removeListener:u}=sd(e);if(n.count===0){o([]);return}let d=[],f=e=>{r(),s(e)},p=dd(c,()=>i,f),m=e=>{d.push(e),n.count===d.length&&(r(),o(d))},h={addListener:l,removeListener:u,handlers:cd([[t,(...e)=>{if(i)return;let t=n.multiArgs?e:e[0];c?p(t,e=>{e&&m(t)}):m(t)}],[n.rejectionEvents??[`error`],(...e)=>{f(n.rejectionMultiArgs?e:e[0])}]]),signal:n.signal,abortHandler:()=>{f(n.signal.reason)},isDone:()=>i};r=()=>{i=!0,clearTimeout(a),ud(h)},ld(h),!i&&n.resolveImmediately&&(Number.isFinite(n.timeout)&&n.timeout<=2**31-1&&(a=setTimeout(r,n.timeout)),o(d))});if(o.cancel=r,typeof n.timeout==`number`&&n.timeout>0&&!n.resolveImmediately){let e=rd(o,{milliseconds:n.timeout});return e.cancel=()=>{r(),e.clear()},e}return o}function pd(e,t,n){let r=fd(e,t,{...id(n),count:1,resolveImmediately:!1}),i=r.then(e=>e[0]);return i.cancel=r.cancel,i}var md=class extends Error{remainingPoints;msBeforeNext;consumedPoints;isFirstInDuration;constructor(e=`Rate limit exceeded`,t){super(e),this.name=`RateLimitError`,this.remainingPoints=t.remainingPoints,this.msBeforeNext=t.msBeforeNext,this.consumedPoints=t.consumedPoints,this.isFirstInDuration=t.isFirstInDuration}},hd=class extends Error{static name=`QueueFullError`;constructor(e=`The queue was full`){super(e),this.name=`QueueFullError`}},gd=class extends Error{static name=`UnexpectedEOFError`;name=`UnexpectedEOFError`},_d=class extends Error{static name=`MaxEarlyStreamsError`;name=`MaxEarlyStreamsError`},ef=class extends Error{static name=`StreamClosedError`;name=`StreamClosedError`};function tf(e){return e.reason}function nf(e,t,n){if(t==null||e==null)return e;let r=n?.translateError??tf;if(t.aborted)return e.catch(()=>{}),Promise.reject(r(t));let i;return Promise.race([e,new Promise((e,n)=>{i=()=>{n(r(t))},t.addEventListener(`abort`,i)})]).finally(()=>{i!=null&&t.removeEventListener(`abort`,i)})}var rf=class{readNext;haveNext;ended;nextResult;error;constructor(){this.ended=!1,this.readNext=G(),this.haveNext=G()}[Symbol.asyncIterator](){return this}async next(){if(this.nextResult??await this.haveNext.promise,this.nextResult==null)throw Error(`HaveNext promise resolved but nextResult was undefined`);let e=this.nextResult;return this.nextResult=void 0,this.readNext.resolve(),this.readNext=G(),e}async throw(e){return this.ended=!0,this.error=e,e!=null&&(this.haveNext.promise.catch(()=>{}),this.haveNext.reject(e)),{done:!0,value:void 0}}async return(){let e={done:!0,value:void 0};return this.ended=!0,this.nextResult=e,this.haveNext.resolve(),e}async push(e,t){await this._push(e,t)}async end(e,t){e==null?await this._push(void 0,t):await this.throw(e)}async _push(e,t){if(e!=null&&this.ended)throw this.error??Error(`Cannot push value onto an ended pushable`);for(;this.nextResult!=null;)await this.readNext.promise;e==null?(this.ended=!0,this.nextResult={done:!0,value:void 0}):this.nextResult={done:!1,value:e},this.haveNext.resolve(),this.haveNext=G(),await nf(this.readNext.promise,t?.signal,t)}};function af(e){return e[Symbol.asyncIterator]!=null}async function of(e,t,n){try{await Promise.all(e.map(async e=>{for(;;){let{value:r,done:i}=await e.next();if(i===!0)break;await t.push(r,{signal:n}),n.throwIfAborted()}})),await t.end(void 0,{signal:n})}catch(e){await t.end(e,{signal:n}).catch(()=>{})}}async function*sf(e){let t=new AbortController,n=new rf,r=e.map(e=>af(e)?e[Symbol.asyncIterator]():e[Symbol.iterator]());of(r,n,t.signal).catch(()=>{});try{yield*n}finally{t.abort();for(let e of r)try{Promise.resolve(e.return?.()).catch(()=>{})}catch{}}}function*cf(e){for(let t of e)yield*t}function lf(...e){let t=[];for(let n of e)af(n)||t.push(n);return t.length===e.length?cf(t):sf(e)}function uf(e,...t){if(e==null)throw Error(`Empty pipeline`);if(mf(e)){let t=e;e=()=>t.source}else if(pf(e)||ff(e)){let t=e;e=()=>t}let n=[e,...t];if(n.length>1&&mf(n[n.length-1])&&(n[n.length-1]=n[n.length-1].sink),n.length>2)for(let e=1;e<n.length-1;e++)mf(n[e])&&(n[e]=hf(n[e]));return df(...n)}var df=(...e)=>{let t;for(;e.length>0;)t=e.shift()(t);return t},ff=e=>e?.[Symbol.asyncIterator]!=null,pf=e=>e?.[Symbol.iterator]!=null,mf=e=>e!=null&&e.sink!=null&&e.source!=null,hf=e=>t=>{let n=e.sink(t);if(n?.then!=null){let t=hu({objectMode:!0});n.then(()=>{t.end()},e=>{t.end(e)});let r,i=e.source;if(ff(i))r=async function*(){yield*i,t.end()};else if(pf(i))r=function*(){yield*i,t.end()};else throw Error(`Unknown duplex source type - must be Iterable or AsyncIterable`);return lf(t,r())}return e.source},gf=4194304,_f=class extends Error{static name=`UnwrappedError`;name=`UnwrappedError`},ep=class extends Error{name=`InvalidMessageLengthError`;code=`ERR_INVALID_MSG_LENGTH`},tp=class extends Error{name=`InvalidDataLengthError`;code=`ERR_MSG_DATA_TOO_LONG`},np=class extends Error{name=`InvalidDataLengthLengthError`;code=`ERR_MSG_LENGTH_TOO_LONG`};function rp(e){return function(e){return typeof e?.closeRead==`function`}(e)?e.remoteWriteStatus!==`writable`&&e.readBufferLength===0:function(e){return typeof e?.close==`function`}(e)?e.status!==`open`:!1}function ip(e,t){let n=t?.maxBufferSize??gf,r=new L,i,a=!1,o;if(e?.addEventListener==null||e?.removeEventListener==null||e?.send==null||e?.push==null||e?.log==null)throw new fe(`Argument should be a Stream or a Multiaddr`);let s=t=>{if(!a&&o==null){if(r.append(t.data),r.byteLength>n){let t=r.byteLength;r.consume(t);let a=new nt(`Read buffer overflow - ${t} > ${n}`);o=a,i?.reject(a),queueMicrotask(()=>{e.abort(a)})}else i?.resolve()}};e.addEventListener(`message`,s);let c=e=>{e.error==null?i?.resolve():i?.reject(e.error)};e.addEventListener(`close`,c);let l=()=>{i?.resolve()};e.addEventListener(`remoteCloseWrite`,l);let u={readBuffer:r,async read(t){if(a===!0)throw new _f(`Stream was unwrapped`);if(o!=null)throw o;if(rp(e)){if(r.byteLength===0&&t?.bytes==null)return null;if(t?.bytes!=null&&r.byteLength<t.bytes)throw e.log.error(`closed after reading %d/%d bytes`,r.byteLength,t.bytes),new gd(`Unexpected EOF - stream closed after reading ${r.byteLength}/${t.bytes} bytes`)}let n=t?.bytes??1;for(i=Promise.withResolvers();;){if(r.byteLength>=n){i.resolve();break}if(await nf(i.promise,t?.signal),rp(e)){if(r.byteLength===0&&t?.bytes==null)return null;break}i=Promise.withResolvers()}let s=t?.bytes??r.byteLength;if(r.byteLength<s){if(rp(e))throw e.log.error(`closed while reading %d/%d bytes`,r.byteLength,s),new gd(`Unexpected EOF - stream closed while reading ${r.byteLength}/${s} bytes`);return u.read(t)}let c=r.sublist(0,s);return r.consume(s),c},async write(t,n){if(a===!0)throw new _f(`Stream was unwrapped`);e.send(t)||await pd(e,`drain`,{signal:n?.signal,rejectionEvents:[`close`]})},unwrap(){return a||(a=!0,e.removeEventListener(`message`,s),e.removeEventListener(`close`,c),e.removeEventListener(`remoteCloseWrite`,l),r.byteLength>0&&(e.log(`stream unwrapped with %d unread bytes`,r.byteLength),e.unshift(r),r.consume(r.byteLength))),e}};return u}function K(e,t={}){let n=ip(e,t);t.maxDataLength!=null&&t.maxLengthLength==null&&(t.maxLengthLength=j(t.maxDataLength));let r=t?.lengthDecoder??N,i=t?.lengthEncoder??ec;return{async read(i){let a=-1,o=new L;for(;;){let e=await n.read({...i,bytes:1});if(e==null)break;o.append(e);try{a=r(o)}catch(e){if(e instanceof RangeError)continue;throw e}if(a<0)throw new ep(`Invalid message length`);if(t?.maxLengthLength!=null&&o.byteLength>t.maxLengthLength)throw new np(`Message length length too long - ${o.byteLength} > ${t.maxLengthLength}`);if(a>-1)break}if(t?.maxDataLength!=null&&a>t.maxDataLength)throw new tp(`Message length too long - ${a} > ${t.maxDataLength}`);let s=await n.read({...i,bytes:a});if(s==null)throw e.log.error(`tried to read %d bytes but the stream closed`,a),new gd(`Unexpected EOF - tried to read ${a} bytes but the stream closed`);if(s.byteLength!==a)throw e.log.error(`read %d/%d bytes before the stream closed`,s.byteLength,a),new gd(`Unexpected EOF - read ${s.byteLength}/${a} bytes before the stream closed`);return s},async write(e,t){await n.write(new L(i(e.byteLength),e),t)},async writeV(e,t){let r=new L(...e.flatMap(e=>[i(e.byteLength),e]));await n.write(r,t)},unwrap(){return n.unwrap()}}}function ap(e,t){let n=K(e,t),r={read:async(e,t)=>{let r=await n.read(t);return e.decode(r,t)},write:async(e,t,r)=>{await n.write(t.encode(e),r)},writeV:async(e,t,r)=>{await n.writeV(e.map(e=>t.encode(e)),r)},pb:e=>({read:async t=>r.read(e,t),write:async(t,n)=>r.write(t,e,n),writeV:async(t,n)=>r.writeV(t,e,n),unwrap:()=>r}),unwrap:()=>n.unwrap()};return r}function op(e){let t=hu(),n,r=e=>{t.push(e.data)},i=()=>{t.end(),e.removeEventListener(`message`,r),e.removeEventListener(`close`,a),e.removeEventListener(`remoteCloseWrite`,i)},a=o=>{t.end(o.error),o.error!=null&&n?.reject(o.error),e.removeEventListener(`message`,r),e.removeEventListener(`close`,a),e.removeEventListener(`remoteCloseWrite`,i)};return e.addEventListener(`message`,r),e.addEventListener(`close`,a,{once:!0}),e.addEventListener(`remoteCloseWrite`,i,{once:!0}),{source:t,async sink(t){let r=async function*(){yield*t}();for(;;){n=Promise.withResolvers();let{done:t,value:i}=await Promise.race([r.next(),n.promise]);if(e.writeStatus===`closing`||e.writeStatus===`closed`||(i!=null&&(e.send(i)||await Promise.race([pd(e,`drain`,{rejectionEvents:[`close`]})])),t===!0))break}await e.close()}}}function sp(...e){return uf(...e.map(e=>function(e){return e?.addEventListener!=null}(e)?op(e):e))}function q(e=0){return new Uint8Array(e)}function cp(e=0){return new Uint8Array(e)}function lp(e){if(function(e){return e?.buffer instanceof ArrayBuffer}(e))return e;let t=e.slice();return new Uint8Array(t.buffer,0,t.byteLength)}function up(e,t){t??=e.reduce((e,t)=>e+t.length,0);let n=cp(t),r=0;for(let t of e)n.set(t,r),r+=t.length;return lp(n)}function dp(e,t){if(e===t)return!0;if(e.byteLength!==t.byteLength)return!1;for(let n=0;n<e.byteLength;n++)if(e[n]!==t[n])return!1;return!0}var fp=Symbol.for(`@achingbrain/uint8arraylist`);function pp(e,t){if(t==null||t<0)throw RangeError(`index is out of bounds`);let n=0;for(let r of e){let e=n+r.byteLength;if(t<e)return{buf:r,index:t-n};n=e}throw RangeError(`index is out of bounds`)}function mp(e){return!!e?.[fp]}var hp=class e{bufs;length;[fp]=!0;constructor(...e){this.bufs=[],this.length=0,e.length>0&&this.appendAll(e)}*[Symbol.iterator](){yield*this.bufs}get byteLength(){return this.length}append(...e){this.appendAll(e)}appendAll(e){let t=0;for(let n of e)if(n instanceof Uint8Array)t+=n.byteLength,this.bufs.push(n);else if(mp(n)){t+=n.byteLength;for(let e of n.bufs)this.bufs.push(e)}else throw Error(`Could not append value, must be an Uint8Array or a Uint8ArrayList`);this.length+=t}prepend(...e){this.prependAll(e)}prependAll(e){let t=0;for(let n of e.reverse())if(n instanceof Uint8Array)t+=n.byteLength,this.bufs.unshift(n);else if(mp(n))t+=n.byteLength,this.bufs.unshift(...n.bufs);else throw Error(`Could not prepend value, must be an Uint8Array or a Uint8ArrayList`);this.length+=t}get(e){let t=pp(this.bufs,e);return t.buf[t.index]}set(e,t){let n=pp(this.bufs,e);n.buf[n.index]=t}write(e,t=0){if(e instanceof Uint8Array)for(let n=0;n<e.length;n++)this.set(t+n,e[n]);else if(mp(e))for(let n=0;n<e.length;n++)this.set(t+n,e.get(n));else throw Error(`Could not write value, must be an Uint8Array or a Uint8ArrayList`)}consume(e){if(e=Math.trunc(e),!(Number.isNaN(e)||e<=0)){if(e===this.byteLength)this.bufs=[],this.length=0;else for(;this.bufs.length>0;)if(e>=this.bufs[0].byteLength)e-=this.bufs[0].byteLength,this.length-=this.bufs[0].byteLength,this.bufs.shift();else{this.bufs[0]=this.bufs[0].subarray(e),this.length-=e;break}}}slice(e,t){let{bufs:n,length:r}=this._subList(e,t);return up(n,r)}subarray(e,t){let{bufs:n,length:r}=this._subList(e,t);return n.length===1?n[0]:up(n,r)}sublist(t,n){let{bufs:r,length:i}=this._subList(t,n),a=new e;return a.length=i,a.bufs=r,a}_subList(e,t){if(e??=0,t??=this.length,e<0&&(e=this.length+e),t<0&&(t=this.length+t),e<0||t>this.length)throw RangeError(`index is out of bounds`);if(e===t)return{bufs:[],length:0};if(e===0&&t===this.length)return{bufs:[...this.bufs],length:this.length};let n=[],r=0;for(let i=0;i<this.bufs.length;i++){let a=this.bufs[i],o=r,s=o+a.byteLength;if(r=s,e>=s)continue;let c=e>=o&&e<s,l=t>o&&t<=s;if(c&&l){if(e===o&&t===s){n.push(a);break}let r=e-o;n.push(a.subarray(r,r+(t-e)));break}if(c){if(e===0){n.push(a);continue}n.push(a.subarray(e-o))}else{if(l){if(t===s){n.push(a);break}n.push(a.subarray(0,t-o));break}n.push(a)}}return{bufs:n,length:t-e}}indexOf(e,t=0){if(!mp(e)&&!(e instanceof Uint8Array))throw TypeError(`The "value" argument must be a Uint8ArrayList or Uint8Array`);let n=e instanceof Uint8Array?e:e.subarray();if(t=Number(t??0),isNaN(t)&&(t=0),t<0&&(t=this.length+t),t<0&&(t=0),e.length===0)return t>this.length?this.length:t;let r=n.byteLength;if(r===0)throw TypeError(`search must be at least 1 byte long`);let i=new Int32Array(256);for(let e=0;e<256;e++)i[e]=-1;for(let e=0;e<r;e++)i[n[e]]=e;let a=i,o=this.byteLength-n.byteLength,s=n.byteLength-1,c;for(let e=t;e<=o;e+=c){c=0;for(let t=s;t>=0;t--){let r=this.get(e+t);if(n[t]!==r){c=Math.max(1,t-a[r]);break}}if(c===0)return e}return-1}getInt8(e){let t=this.subarray(e,e+1);return new DataView(t.buffer,t.byteOffset,t.byteLength).getInt8(0)}setInt8(e,t){let n=cp(1);new DataView(n.buffer,n.byteOffset,n.byteLength).setInt8(0,t),this.write(n,e)}getInt16(e,t){let n=this.subarray(e,e+2);return new DataView(n.buffer,n.byteOffset,n.byteLength).getInt16(0,t)}setInt16(e,t,n){let r=q(2);new DataView(r.buffer,r.byteOffset,r.byteLength).setInt16(0,t,n),this.write(r,e)}getInt32(e,t){let n=this.subarray(e,e+4);return new DataView(n.buffer,n.byteOffset,n.byteLength).getInt32(0,t)}setInt32(e,t,n){let r=q(4);new DataView(r.buffer,r.byteOffset,r.byteLength).setInt32(0,t,n),this.write(r,e)}getBigInt64(e,t){let n=this.subarray(e,e+8);return new DataView(n.buffer,n.byteOffset,n.byteLength).getBigInt64(0,t)}setBigInt64(e,t,n){let r=q(8);new DataView(r.buffer,r.byteOffset,r.byteLength).setBigInt64(0,t,n),this.write(r,e)}getUint8(e){let t=this.subarray(e,e+1);return new DataView(t.buffer,t.byteOffset,t.byteLength).getUint8(0)}setUint8(e,t){let n=cp(1);new DataView(n.buffer,n.byteOffset,n.byteLength).setUint8(0,t),this.write(n,e)}getUint16(e,t){let n=this.subarray(e,e+2);return new DataView(n.buffer,n.byteOffset,n.byteLength).getUint16(0,t)}setUint16(e,t,n){let r=q(2);new DataView(r.buffer,r.byteOffset,r.byteLength).setUint16(0,t,n),this.write(r,e)}getUint32(e,t){let n=this.subarray(e,e+4);return new DataView(n.buffer,n.byteOffset,n.byteLength).getUint32(0,t)}setUint32(e,t,n){let r=q(4);new DataView(r.buffer,r.byteOffset,r.byteLength).setUint32(0,t,n),this.write(r,e)}getBigUint64(e,t){let n=this.subarray(e,e+8);return new DataView(n.buffer,n.byteOffset,n.byteLength).getBigUint64(0,t)}setBigUint64(e,t,n){let r=q(8);new DataView(r.buffer,r.byteOffset,r.byteLength).setBigUint64(0,t,n),this.write(r,e)}getFloat32(e,t){let n=this.subarray(e,e+4);return new DataView(n.buffer,n.byteOffset,n.byteLength).getFloat32(0,t)}setFloat32(e,t,n){let r=q(4);new DataView(r.buffer,r.byteOffset,r.byteLength).setFloat32(0,t,n),this.write(r,e)}getFloat64(e,t){let n=this.subarray(e,e+8);return new DataView(n.buffer,n.byteOffset,n.byteLength).getFloat64(0,t)}setFloat64(e,t,n){let r=q(8);new DataView(r.buffer,r.byteOffset,r.byteLength).setFloat64(0,t,n),this.write(r,e)}equals(t){if(t==null||!(t instanceof e)||t.bufs.length!==this.bufs.length)return!1;for(let e=0;e<this.bufs.length;e++)if(!dp(this.bufs[e],t.bufs[e]))return!1;return!0}static fromUint8Arrays(t,n){let r=new e;return r.bufs=t,n??=t.reduce((e,t)=>e+t.byteLength,0),r.length=n,r}},gp=class extends Error{name=`InvalidMessageLengthError`;code=`ERR_INVALID_MSG_LENGTH`},_p=class extends Error{name=`InvalidDataLengthError`;code=`ERR_MSG_DATA_TOO_LONG`},em=class extends Error{name=`InvalidDataLengthLengthError`;code=`ERR_MSG_LENGTH_TOO_LONG`},tm=class extends Error{name=`UnexpectedEOFError`;code=`ERR_UNEXPECTED_EOF`};function nm(e){return e[Symbol.asyncIterator]!=null}function rm(e,t){if(e.byteLength>t)throw new _p(`Message length too long`)}var im=e=>{let t=j(e),n=cp(t);return ec(e,n),im.bytes=t,n};im.bytes=0;function am(e,t){t??={};let n=t.lengthEncoder??im,r=t?.maxDataLength??4194304;function*i(e){rm(e,r);let t=n(e.byteLength);t instanceof Uint8Array?yield t:yield*t,e instanceof Uint8Array?yield e:yield*e}return nm(e)?(async function*(){for await(let t of e)yield*i(t)})():(function*(){for(let t of e)yield*i(t)})()}am.single=(e,t)=>{t??={};let n=t.lengthEncoder??im;return rm(e,t?.maxDataLength??4194304),new hp(n(e.byteLength),e)};var J;{let e=J||={};e[e.LENGTH=0]=`LENGTH`,e[e.DATA=1]=`DATA`}var om=e=>{let t=N(e);return om.bytes=j(t),t};om.bytes=0;function Y(e,t){let n=new hp,r=J.LENGTH,i=-1,a=t?.lengthDecoder??om,o=t?.maxLengthLength??8,s=t?.maxDataLength??4194304;function*c(){for(;n.byteLength>0;){if(r===J.LENGTH)try{if((i=a(n))<0)throw new gp(`Invalid message length`);if(i>s)throw new _p(`Message length too long`);let e=a.bytes;n.consume(e),t?.onLength!=null&&t.onLength(i),r=J.DATA}catch(e){if(e instanceof RangeError){if(n.byteLength>o)throw new em(`Message length length too long`);break}throw e}if(r===J.DATA){if(n.byteLength<i)break;let e=n.sublist(0,i);n.consume(i),t?.onData!=null&&t.onData(e),yield e,r=J.LENGTH}}}return nm(e)?(async function*(){for await(let t of e)n.append(t),yield*c();if(n.byteLength>0)throw new tm(`Unexpected end of input`)})():(function*(){for(let t of e)n.append(t),yield*c();if(n.byteLength>0)throw new tm(`Unexpected end of input`)})()}Y.fromReader=(e,t)=>{let n=1,r=async function*(){for(;;)try{let{done:t,value:r}=await e.next(n);if(t===!0)return;r!=null&&(yield r)}catch(e){if(e.code===`ERR_UNDER_READ`)return{done:!0,value:null};throw e}finally{n=1}}(),i=e=>{n=e};return Y(r,{...t??{},onLength:i})};var sm=n`<svg
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.8"
  stroke-linecap="round"
  stroke-linejoin="round"
  aria-hidden="true"
>
  <path d="M3 7V5a2 2 0 0 1 2-2h2"></path>
  <path d="M17 3h2a2 2 0 0 1 2 2v2"></path>
  <path d="M21 17v2a2 2 0 0 1-2 2h-2"></path>
  <path d="M7 21H5a2 2 0 0 1-2-2v-2"></path>
  <path d="M7 12h10"></path>
</svg>`,cm=Object.defineProperty,lm=(e,t)=>{let n=Object.setPrototypeOf({},null);for(var r in e)cm(n,r,{get:e[r],enumerable:!0});return t&1||cm(n,Symbol.toStringTag,{value:`Module`}),t&2?n:Object.preventExtensions(n)};async function um(e,t,n){let r=(await e.peerStore.get(t)).addresses.flatMap(({multiaddr:e})=>{let n=function(e,t){let n=e.getComponents().at(-1);return n?.name===`p2p`?n.value===t.toString()?e:void 0:e.encapsulate(`/p2p/${t.toString()}`)}(e,t);return n?[n]:[]});if(r.length!==0)return n?e.dial(r,{signal:n}):e.dial(r)}var dm=class{constructor(e,t){this.components=e,this.config=t,this.errorListeners=new Set;let n=t.maxMessageLength??1048576;if(!Number.isSafeInteger(n)||n<=0)throw Error(`Maximum JSON-RPC message length must be a positive integer`);this.maxMessageLength=n;let r=t.timeout??3e4;if(!Number.isSafeInteger(r)||r<=0)throw Error(`JSON-RPC request timeout must be a positive integer`);this.timeout=r}onError(e){return this.errorListeners.add(e),()=>this.errorListeners.delete(e)}async start(){await this.components.registrar.handle(this.config.protocol,this.handleProtocol.bind(this),{runOnLimitedConnection:!0})}async stop(){await this.components.registrar.unhandle(this.config.protocol)}async handleProtocol(e,t){let n=!1,r=new AbortController,i=AbortSignal.timeout(this.timeout),a=e=>{n=!0;let t=Error(e.error?.message??`JSON-RPC stream closed`);t.name=`AbortError`,r.abort(t)},o=()=>{n=!0;let t=hm(i,`JSON-RPC request timed out`);r.abort(t),e.abort(t)};e.addEventListener(`close`,a,{once:!0}),i.addEventListener(`abort`,o,{once:!0}),e.status!==`open`&&a({});try{let i=K(e,{maxDataLength:this.maxMessageLength}),o=pm(_.bytesTo((await i.read({signal:r.signal})).subarray(),`utf8`)),s;try{r.signal.throwIfAborted(),s={jsonrpc:`2.0`,id:o.id,result:await Promise.race([Promise.resolve(this.handleRequest({connection:t,peerId:t.remotePeer,payload:o,signal:r.signal})),_.abortSignalToPromise(r.signal)])}}catch(e){n||=gm(e);let t=fm(e);s={jsonrpc:`2.0`,id:o.id,error:{code:t.code,message:t.message,data:t.data}}}await i.write(_.bytesFrom(JSON.stringify(s),`utf8`),{signal:r.signal}),e.removeEventListener(`close`,a),await e.close({signal:r.signal})}catch(t){if(n)return;this.handleError(t,e)}finally{e.removeEventListener(`close`,a),i.removeEventListener(`abort`,o)}}handleError(e,t){let n=mm(e);return t?.abort(n),this.errorListeners.forEach(e=>e(n)),n}};function fm(e){return e instanceof oe?e:new oe({code:-32603,message:mm(e).message})}function pm(e){let t=JSON.parse(e);if(t?.jsonrpc!==`2.0`||typeof t.id!=`number`&&typeof t.id!=`string`||typeof t.method!=`string`)throw Error(`Invalid JSON-RPC request`);return t}function mm(e){return e instanceof Error?e:Error(`JSON-RPC request failed`)}function hm(e,t){return e.reason instanceof Error?e.reason:Error(t)}function gm(e){return e instanceof Error&&(e.name===`AbortError`||e.name===`TimeoutError`)}function _m(e,t){return n=>new class extends dm{handleRequest(e){return t.call(this,e)}}(n,e)}var eh=class{constructor(e,t,n){this.node=e,this.peerId=t,this.config=n;let r=n.maxMessageLength??1048576;if(!Number.isSafeInteger(r)||r<=0)throw Error(`Maximum JSON-RPC message length must be a positive integer`);this.maxMessageLength=r;let i=n.timeout??3e4;if(!Number.isSafeInteger(i)||i<=0)throw Error(`JSON-RPC request timeout must be a positive integer`);this.timeout=i}async request(e,t){let n=AbortSignal.timeout(t?.timeout??this.timeout),r=[this.config.signal,t?.signal,n].filter(e=>e!==void 0),i=_.abortSignalAny(r),a,o;try{a=await this.openStream(i);let t=K(a,{maxDataLength:this.maxMessageLength});await t.write(_.bytesFrom(JSON.stringify(e),`utf8`),{signal:i}),await a.close({signal:i}),o=JSON.parse(_.bytesTo((await t.read({signal:i})).subarray(),`utf8`)),await a.closeRead({signal:i}),i.throwIfAborted()}catch(e){let t=nh(e);throw a?.abort(t),t}return this.config.onResponse?.(o),o}async openStream(e){um(this.node,this.peerId).catch(()=>{});for(let t of this.connections())try{return await t.newStream(this.config.protocol,{runOnLimitedConnection:!0,signal:e})}catch{e.throwIfAborted()}return this.node.dialProtocol(this.peerId,this.config.protocol,{runOnLimitedConnection:!0,signal:e})}connections(){return this.node.getConnections(this.peerId).filter(({status:e})=>e===`open`).sort(th)}};function th(e,t){return e.direct===t.direct?e.rtt===void 0?t.rtt===void 0?0:1:t.rtt===void 0?-1:e.rtt-t.rtt:e.direct?-1:1}function nh(e){return e instanceof Error?e:Error(`JSON-RPC request failed`)}var rh=16384,ih=[`addresses`,`role`,`secret`],X=class extends Error{constructor(e,t){super(e,t),this.name=`PairingEndpointError`}},ah=class extends X{constructor(e,t){super(`Expected a ${e} pairing endpoint, received ${t?`role "${t}"`:`an endpoint without a role`}`),this.expectedRole=e,this.actualRole=t,this.name=`PairingEndpointRoleError`}};async function oh(e,t,n,r){if(t.length===0)throw Error(`Pairing endpoint requires at least one address`);if(t.length>16)throw Error(`Pairing endpoint supports at most 16 addresses`);let i=function(e){return _.bytesConcat(...am(e.map(e=>e.bytes)))}(t);if(i.byteLength>rh)throw Error(`Pairing endpoint address data is too large`);let a=await uh(i,new CompressionStream(`deflate`)),o=_.bytesTo(a,`base64url`),s=new URL(e),{params:c,route:l}=ch(s);return ih.forEach(e=>{c.delete(e)}),r&&c.set(`role`,r),c.set(`addresses`,o),c.set(`secret`,n),s.hash=`${l}?${c.toString()}`,s.toString()}async function sh(e,t){let n;try{n=new URL(e.trim())}catch(e){throw new X(`Pairing endpoint is not a valid URL`,{cause:e})}let{params:r}=ch(n);if(t){let e=r.get(`role`)?.trim()||void 0;if(e!==t)throw new ah(t,e)}let i=r.get(`addresses`)?.trim(),a=r.get(`secret`)?.trim();if(!i||!a)throw new X(`Pairing endpoint is incomplete`);return{addresses:await lh(i),secret:a}}function ch(e){let t=e.hash.slice(1),n=t.indexOf(`?`);return n===-1?{params:new URLSearchParams,route:t}:{params:new URLSearchParams(t.slice(n+1)),route:t.slice(0,n)}}async function lh(e){try{let t=await uh(_.bytesFrom(e,`base64url`),new DecompressionStream(`deflate`),rh),n=[];for(let e of Y([t],{maxDataLength:rh})){if(n.length>=16)throw Error(`Too many addresses`);n.push(du(e.subarray()))}if(n.length===0)throw Error(`Missing addresses`);return n}catch(e){throw new X(`Pairing endpoint contains invalid compressed addresses`,{cause:e})}}async function uh(e,t,n){let r=n===void 0?t.readable:t.readable.pipeThrough(dh(n)),i=new Response(r).arrayBuffer().then(e=>({buffer:e,ok:!0}),e=>({error:e,ok:!1})),a=t.writable.getWriter();try{await a.write(Uint8Array.from(e)),await a.close()}catch(e){let t=await i;throw t.ok?e:t.error}let o=await i;if(!o.ok)throw o.error;return new Uint8Array(o.buffer)}function dh(e){let t=0;return new TransformStream({transform(n,r){if(n.byteLength>e-t)throw Error(`Decompressed address data is too large`);t+=n.byteLength,r.enqueue(n)}})}var fh=1024,ph=class{constructor(e,t){if(this.components=e,this.config=t,this.currentSecret=rg(),this.errorListeners=new Set,this.pairedListeners=new Set,this.unpairedListeners=new Set,this.secretChangedListeners=new Set,this.pairingTimeouts=new Map,t.pairedPeerTimeoutMs<=0)throw Error(`Paired peer timeout must be greater than zero`)}get secret(){return this.currentSecret}onError(e){return this.errorListeners.add(e),()=>this.errorListeners.delete(e)}onPaired(e){return this.pairedListeners.add(e),()=>this.pairedListeners.delete(e)}onUnpaired(e){return this.unpairedListeners.add(e),()=>this.unpairedListeners.delete(e)}onSecretChanged(e){return this.secretChangedListeners.add(e),()=>this.secretChangedListeners.delete(e)}async start(){await this.components.registrar.handle(this.config.protocol,this.handleProtocol.bind(this),{runOnLimitedConnection:!0})}async stop(){await this.components.registrar.unhandle(this.config.protocol),this.pairingTimeouts.forEach(e=>clearTimeout(e)),this.pairingTimeouts.clear()}isPaired(e){return this.pairingTimeouts.has(e.toString())}refresh(e){let t=e.toString(),n=this.pairingTimeouts.get(t);n!==void 0&&(clearTimeout(n),this.pairingTimeouts.set(t,this.createPeerTimeout(e)))}async pair(e,t={}){let n,r;try{let i=await this.openStream(e.addresses,t);if(n=i.stream,!i.connection)throw Error(`Could not determine remote peer`);this.addPairedPeer(i.connection.remotePeer)&&(r=i.connection.remotePeer);let a=await hh(n,gh(e.secret,this.config.name),t);if(t.signal?.throwIfAborted(),n=void 0,!a.ok)throw Error(a.error);return r&&(this.rotateSecret(),this.notifyPairedPeer(r,a.name)),i.connection.remotePeer}catch(e){throw r&&this.removePairedPeer(r,!1),this.handleError(e,n)}}async unpair(e){if(!this.removePairedPeer(e))return;let t={signal:AbortSignal.timeout(1e4)},n;try{let r=await this.openStream(e,t);n=r.stream;let i=await hh(r.stream,{type:`unpair`},t);if(n=void 0,!i.ok)throw Error(i.error)}catch(e){this.handleError(e,n)}}async handleProtocol(e,t){let n;try{let r=K(e,{maxDataLength:fh}),i=tg((await r.read()).subarray());if(i.type===`unpair`){this.removePairedPeer(t.remotePeer),await eg(r,e,{ok:!0});return}if(i.secret!==this.secret||!this.canPair(t.remotePeer)){await eg(r,e,{ok:!1,error:`Pairing rejected`});return}this.rotateSecret(),this.addPairedPeer(t.remotePeer)&&(n=t.remotePeer),await eg(r,e,{ok:!0,name:this.config.name}),n&&this.notifyPairedPeer(n,i.name)}catch(t){n&&this.removePairedPeer(n,!1),this.handleError(t,e)}}addPairedPeer(e){let t=e.toString(),n=this.pairingTimeouts.get(t);return n!==void 0&&clearTimeout(n),this.pairingTimeouts.set(t,this.createPeerTimeout(e)),n===void 0}notifyPairedPeer(e,t){this.pairedListeners.forEach(n=>n(e,t))}rotateSecret(){this.currentSecret=rg(),this.secretChangedListeners.forEach(e=>e(this.currentSecret))}removePairedPeer(e,t=!0){let n=e.toString(),r=this.pairingTimeouts.get(n);return r!==void 0&&(clearTimeout(r),this.pairingTimeouts.delete(n),t&&this.unpairedListeners.forEach(t=>t(e)),!0)}createPeerTimeout(e){return setTimeout(()=>{this.components.connectionManager.getConnections(e).some(({status:e})=>e===`open`)?this.pairingTimeouts.set(e.toString(),this.createPeerTimeout(e)):this.removePairedPeer(e)},this.config.pairedPeerTimeoutMs)}async openStream(e,t){let n;return{stream:await this.components.connectionManager.openStream(e,this.config.protocol,{runOnLimitedConnection:!0,signal:t.signal,onProgress(e){e.type===`connection:opened-stream`&&(n=e.detail.connection)}}),connection:n}}handleError(e,t){let n=ig(e,`Pairing operation failed`);return t?.abort(n),this.errorListeners.forEach(e=>e(n)),n}};function mh(e,t){return n=>new class extends ph{canPair(e){return t.call(this,e)}}(n,e)}async function hh(e,t,n){let r=K(e,{maxDataLength:fh});await r.write(_.bytesFrom(JSON.stringify(t),`utf8`),{signal:n.signal}),await e.close(n);let i=ng((await r.read(n)).subarray());return await e.closeRead(n),i}function gh(e,t){let n={type:`pair`,secret:e,name:t};if(_h(n)||delete n.name,!_h(n))throw Error(`Pairing request is too large`);return n}function _h(e){return _.bytesFrom(JSON.stringify(e),`utf8`).byteLength<=fh}async function eg(e,t,n){await e.write(_.bytesFrom(JSON.stringify(n),`utf8`)),await t.close()}function tg(e){let t=JSON.parse(_.bytesTo(e,`utf8`));if(t.type===`pair`&&typeof t.secret==`string`&&t.secret)return{type:`pair`,secret:t.secret,name:typeof t.name==`string`?t.name:void 0};if(t.type===`unpair`)return{type:`unpair`};throw Error(`Invalid pairing request`)}function ng(e){let t=JSON.parse(_.bytesTo(e,`utf8`));if(t.ok===!0)return{ok:!0,name:typeof t.name==`string`?t.name:void 0};if(t.ok===!1&&typeof t.error==`string`)return{ok:!1,error:t.error};throw Error(`Invalid pairing response`)}function rg(){return _.bytesTo(crypto.getRandomValues(new Uint8Array(16)),`base64url`)}function ig(e,t){return e instanceof Error?e:Error(t)}var ag=[5e3,1e4,2e4],og=class{constructor(e,t,n={}){if(this.node=e,this.options=n,this.controller=new AbortController,this.handleConnectionClose=e=>{e.detail.id===this.connection?.id&&(this.connection=void 0,this.options.onConnectionChange?.(),this.connect().catch(()=>{}))},t.length===0)throw Error(`At least one relay address is required`);this.addresses=t.map(e=>du(e.trim())),e.addEventListener(`connection:close`,this.handleConnectionClose,{signal:this.controller.signal})}connect(){if(this.controller.signal.throwIfAborted(),this.connection?.status===`open`)return Promise.resolve(this.connection);if(this.connecting)return this.connecting;this.connection=void 0;let e=_.retry(ag,async({resolve:e})=>e(await this.dialRelay()),{repeat:3e4,signal:this.controller.signal}).finally(()=>{this.connecting===e&&(this.connecting=void 0),!this.controller.signal.aborted&&!this.connection&&this.connect().catch(()=>{})});return this.connecting=e,e}async stop(){if(this.controller.signal.aborted)return;this.controller.abort();let e=this.connection;this.connection=void 0,this.options.onConnectionChange?.(),await e?.close()}async dialRelay(){let e=this.selectedAddress?[this.selectedAddress]:this.addresses,t;for(let n of e){await _.waitForAvailability(this.controller.signal);let e;try{if(e=await this.node.dial(n,{signal:_.abortSignalAny([this.controller.signal,AbortSignal.timeout(1e4)])}),this.controller.signal.throwIfAborted(),this.connection=e,e.status!==`open`)throw this.connection=void 0,Error(`Relay connection closed while dialing`);return this.selectedAddress=n,this.options.onConnectionChange?.(e),e}catch(n){t=n,await e?.close()}}throw t}},Z=lm({JsonRpcService:()=>dm,JsonRpcTransportLibp2p:()=>eh,PairingEndpointError:()=>X,PairingEndpointRoleError:()=>ah,PairingService:()=>ph,RelayConnectionController:()=>og,decodePairingEndpoint:()=>sh,dialKnownAddresses:()=>um,encodePairingEndpoint:()=>oh,jsonRpcService:()=>_m,pairingService:()=>mh});async function sg(){typeof Reflect.get(Promise,`withResolvers`)!=`function`&&await v(()=>import(`./with-resolvers-B2kNOhsU.js`).then(t=>e(t.default,1)),__vite__mapDeps([0,1]),import.meta.url)}var cg=`/nervos-ckb/khie/json-rpc/0.0.1`,lg=`https://app.ckbccc.com/#khie`,ug=`khie-wallet://app/connect`,dg=`/nervos-ckb/khie/pairing/0.0.1`,fg=18e5;async function pg(e,t,n){t.throwIfAborted(),await sg(),t.throwIfAborted();let[{noise:r},{yamux:i},{circuitRelayTransport:a},{identify:o,identifyPush:s},{webRTC:c},{webSockets:l},{createLibp2p:u}]=await Promise.all([v(()=>import(`./src-CXPyiHWH.js`),__vite__mapDeps([2,1,3,4,5,6,7,8]),import.meta.url),v(()=>import(`./src-DcAkVDIg.js`),__vite__mapDeps([9,5,10,8,7,11,12,13,6]),import.meta.url),v(()=>import(`./src-D61hBFXh.js`),__vite__mapDeps([14,3,4,1,15,16,8,5,17,13,12,18,19,7]),import.meta.url),v(()=>import(`./src-D7yrZubQ.js`),__vite__mapDeps([20,5,15,3,4,1,21,13,16]),import.meta.url),v(()=>import(`./webrtc.browser-ppLVUOpi.js`),__vite__mapDeps([22,5,3,4,1,16,10,8,7,19,18]),import.meta.url),v(()=>import(`./src-BEBj0kwS.js`),__vite__mapDeps([23,5,16,18,19,7,8,11,12,13]),import.meta.url),v(()=>import(`./src-CNGF4ZRP.js`),__vite__mapDeps([24,1,3,4,17,8,5,13,15,21,16,18,12]),import.meta.url)]);return t.throwIfAborted(),u({addresses:{listen:[`/p2p-circuit`,`/webrtc`]},peerStore:{maxAddressAge:1/0},transports:[l(),c(),a()],connectionEncrypters:[r()],streamMuxers:[i()],services:{identify:o(),identifyPush:s(),pairing:Z.pairingService({name:n,protocol:dg,pairedPeerTimeoutMs:fg},e)}})}async function mg(e,t,n){let r;try{return r=await pg(e,t,n),t.throwIfAborted(),new ne(r,e=>e.stop())}catch(e){throw await r?.stop(),e}}var hg=1e4,gg=[5e3,1e4,2e4],_g=3e4,e_=4,t_=class{constructor(e,t){this.node=e,this.peerId=t,this.listenersController=new AbortController,this.stopped=!1;let n={signal:this.listenersController.signal};e.addEventListener(`peer:disconnect`,this.handlePeerDisconnect.bind(this),n),typeof document<`u`&&document.addEventListener(`visibilitychange`,this.handleVisibilityChange.bind(this),n),this.handlePeerDisconnect()}stop(){this.stopped||(this.stopped=!0,this.cancelReconnect(),this.listenersController.abort())}handleVisibilityChange(){document.visibilityState===`visible`&&this.restartReconnect()}handlePeerDisconnect(e){(e===void 0||e.detail.equals(this.peerId))&&(this.node.services.pairing.refresh(this.peerId),this.restartReconnect())}restartReconnect(){this.cancelReconnect(),this.startReconnect()}startReconnect(){if(this.stopped||this.reconnectController)return;let e=new AbortController;this.reconnectController=e,this.reconnect(e).finally(()=>{this.reconnectController===e&&(this.reconnectController=void 0)})}cancelReconnect(){this.reconnectController?.abort(),this.reconnectController=void 0}async reconnect(e){try{await re(gg,async({index:t,resolve:n})=>{if(await ie(e.signal),this.hasRequiredConnection(t))return n(void 0);try{await Z.dialKnownAddresses(this.node,this.peerId,ce([e.signal,AbortSignal.timeout(hg)]))}catch(e){if(this.hasRequiredConnection(t))return n(void 0);throw e}if(this.hasRequiredConnection(t))return n(void 0);throw Error(`Dial did not establish a connection`)},{repeat:_g,signal:e.signal})}catch{}}hasRequiredConnection(e){return this.node.getConnections(this.peerId).some(({direct:t,status:n})=>n===`open`&&(e>=e_||t))}},n_={appEndpoint:``,canPair:!1,ownEndpoint:``,phase:`idle`,relayState:`idle`};function r_(e){for(let t of e.nodeSubscriptions.splice(0))t()}async function i_(e){r_(e),e.connectionController?.stop();try{e.pendingSigner&&await e.pendingSigner.cleanup()}finally{try{await e.relayController?.stop()}finally{await e.nodeOwner?.dispose()}}}var a_=class{constructor(e){this.currentState=n_,this.hasStarted=!1,this.client=e.client,this.name=e.name,this.onConnected=e.onConnected,this.onStateChange=e.onStateChange}get state(){return this.currentState}update(e){this.closing||(this.currentState={...this.currentState,...e},this.onStateChange())}beginOperation(e={}){this.update({...e,error:void 0,errorKind:void 0})}updateError(e,t={}){this.update({...t,error:e,errorKind:o_(e)?`incompatible-peer`:void 0})}async start(e){if(this.hasStarted||this.closing)return;this.hasStarted=!0;let t={abortController:new AbortController,nodeSubscriptions:[]};this.resources=t;let n=t.abortController.signal;try{t.nodeOwner=await mg(()=>!n.aborted&&!t.selectedPeer,n,this.name),n.throwIfAborted();let r=t.nodeOwner.value;this.update({canPair:!0}),this.observeNode(t,r),await this.connectRelay(e)}catch(e){this.updateError(e),await this.close()}}close(){if(this.closing)return this.closing;let e=this.resources;return this.resources=void 0,e?.abortController.abort(),this.closing=e?i_(e):Promise.resolve(),this.closing}observeNode(e,t){let n=0,r=()=>{let e=++n,r=t.getMultiaddrs();if(r.length===0){this.update({appEndpoint:``,ownEndpoint:``});return}let i=t.services.pairing.secret;Promise.all([Z.encodePairingEndpoint(lg,r,i,`connector`),Z.encodePairingEndpoint(ug,r,i,`connector`)]).then(([t,r])=>{e===n&&this.update({appEndpoint:r,ownEndpoint:t})}).catch(t=>{e===n&&this.updateError(t)})};t.addEventListener(`self:peer:update`,r),e.nodeSubscriptions.push(()=>t.removeEventListener(`self:peer:update`,r),t.services.pairing.onSecretChanged(r),t.services.pairing.onError(e=>{this.updateError(e)}),t.services.pairing.onPaired(e=>{this.acceptPeer(e)})),r()}async connectRelay(e){let t=this.resources,n=t?.nodeOwner?.value;if(!n||!e||t.selectedPeer)return;let r=e.trim(),i=t.abortController.signal,a=t.relayController;this.beginOperation({relayState:`connecting`});let o;try{o=new Z.RelayConnectionController(n,[r],{onConnectionChange:e=>{t.relayController===o&&this.update({relayState:e?`connected`:`connecting`})}}),t.relayController=o,await a?.stop(),await o.connect()}catch(e){if(o&&t.relayController!==o||i.aborted)return;this.updateError(e,{relayState:`failed`})}}async pair(e){let t=this.resources,n=t?.nodeOwner?.value;if(!n||!e||this.currentState.phase!==`idle`)return!1;this.beginOperation({phase:`pairing`});let r=t.abortController.signal;try{let t=await Z.decodePairingEndpoint(e,`provider`);return await n.services.pairing.pair(t,{signal:r}),!0}catch(e){return this.updateError(e),!1}finally{t.selectedPeer||this.update({phase:`idle`})}}async acceptPeer(e){let t=this.resources,n=t?.nodeOwner?.value;if(!t||!n||t.selectedPeer)return;let r=t.abortController.signal;t.selectedPeer=e,this.beginOperation({phase:`pairing`});let i=new Z.JsonRpcTransportLibp2p(n,e,{protocol:cg,signal:r,onResponse:()=>n.services.pairing.refresh(e)}),a;try{t.connectionController=new t_(n,e),a=await se.new(this.client,{transport:i}),r.throwIfAborted()}catch(r){t.connectionController?.stop(),t.connectionController=void 0,t.selectedPeer=void 0,this.updateError(r,{phase:`idle`}),await n.services.pairing.unpair(e);return}t.pendingSigner={cleanup:this.createPairingCleanup(n,e,a),signer:a},await this.connectSigner()}createPairingCleanup(e,t,n){let r=()=>{};return r=e.services.pairing.onUnpaired(e=>{e.equals(t)&&(this.resources?.pendingSigner?.signer===n&&this.updateError(new l(`peer-unpaired`,`The wallet unpaired. Go back and pair again.`),{signer:void 0}),n.replace(),this.close())}),async()=>{r(),await e.services.pairing.unpair(t)}}retrySigner(){return this.connectSigner()}async connectSigner(){let e=this.resources,t=e?.pendingSigner,n=e?.nodeOwner,r=e?.selectedPeer;if(!e||!t||!n||!r)return;let{cleanup:i,signer:a}=t;this.beginOperation({phase:`connecting`,signer:a});let o=e.abortController.signal;try{if(await a.connect(),!await a.isConnected())throw new l(`signer-not-connected`,`Khie signer did not connect`);o.throwIfAborted(),r_(e);let t=e.abortController,r=e.relayController,s=n.map(e=>e),c=e.connectionController,u=new ne(s.value,async()=>{t.abort(),c?.stop();try{await i()}finally{try{await r?.stop()}finally{await s.dispose()}}}),d=new ne(a,e=>e.disconnect()).map(e=>{let t=h(e);return{wallet:t,signerInfo:new ae(t.name,e)}});a.onReplaced(()=>{d.dispose().catch(()=>{}),u.dispose().catch(()=>{})}),e.pendingSigner=void 0,this.resources=void 0;try{this.onConnected(d)}catch(e){throw await d.dispose(),e}}catch(e){this.updateError(e)}}};function o_(e){return e instanceof Z.PairingEndpointError||e instanceof Error&&e.name===`UnsupportedProtocolError`}var s_=t({KhiePairing:()=>$}),Q=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},$=class extends s{constructor(){super(...arguments),this.i18n=new g,this.isAdvancedSettingsOpen=!1,this.khieEndpoint=``,this.isScanning=!1,this.hasAttemptedToOpenApp=!1,this.qrScanned=e=>{this.khieEndpoint=e.value.trim(),this.isScanning=!1,this.pair()},this.scannerError=e=>{this.localError={cause:new l(`scan-failed`,`Unable to scan pairing code: ${p(e.error)}`,{cause:e.error})},this.isScanning=!1},this.setLocalError=e=>{this.localError={cause:e.error}}}get relayAddress(){return this.relayAddressOverride??this.defaultRelayAddress??`/dns4/relay.ckbccc.com/tcp/443/wss`}connectedCallback(){super.connectedCallback(),this.localError=void 0,this.relayAddressOverride=void 0,this.hasAttemptedToOpenApp=!1,this.session=new a_({name:this.appName,client:this.client,onConnected:e=>{this.dispatchEvent(new i(()=>{if(e.isValid)try{this.dispatchEvent(new u(e))}finally{e.dispose().catch(()=>{})}}))},onStateChange:()=>{this.session.state.phase!==`idle`&&(this.localError=void 0,this.hasAttemptedToOpenApp=!1),this.requestUpdate()}}),this.session.start(this.relayAddress.trim())}disconnectedCallback(){super.disconnectedCallback(),this.session.close()}close(){this.isScanning=!1,this.session.close()}cancelScan(){return this.isScanning?(this.isScanning=!1,!0):!1}async pair(){let e=this.khieEndpoint.trim();e&&(this.localError=void 0,await this.session.pair(e)&&(this.khieEndpoint=``))}startScanner(){this.isScanning=!0,this.localError=void 0}connectRelay(){this.session.connectRelay(this.relayAddress.trim())}render(){let{appEndpoint:e,canPair:t,error:i,errorKind:s,ownEndpoint:c,phase:l,relayState:u,signer:d}=this.session.state,p=(e,t)=>this.i18n.t(e,t),[m,h=``]=p(`khieHelp`).split(`{link}`),g=this.localError!==void 0||i!==void 0?r(this.localError?this.localError.cause:i,this.i18n):void 0;return l===`pairing`||l===`connecting`?n`<ccc-connecting
        .name=${d?.name??`Khie`}
        .icon=${f(d?.icon)}
        .error=${g}
        .hint=${p(d?`khieApproveInWallet`:`khieEstablishingConnection`)}
        .i18n=${this.i18n}
        .onRetry=${d?()=>{this.session.retrySigner()}:void 0}
      ></ccc-connecting>`:this.isScanning?n`<ccc-qr-scanner
        @qr-scanned=${this.qrScanned}
        @error=${this.scannerError}
      ></ccc-qr-scanner>`:n`
      <div class="pairing-layout">
        <section class="field pairing-side own-side">
          <label>${p(`khieLetWalletScan`)}</label>
          <div class="endpoint-pair">
            <ccc-qr-code
              class="qr-code"
              .value=${c}
              alt=${p(`khiePairingCode`)}
              @error=${this.setLocalError}
            ></ccc-qr-code>
            ${u===`failed`?n`<ccc-button-pill @click=${()=>this.connectRelay()}>
                    ${ee} ${p(`tryAgain`)}
                  </ccc-button-pill>`:c?n`<div class="endpoint-details">
                      <div class="endpoint-actions">
                        <ccc-copy-button
                          .value=${c}
                          .copyLabel=${p(`copy`)}
                          .copiedLabel=${p(`copied`)}
                          class="endpoint-copy"
                          aria-label=${p(`khieCopyPairingCode`)}
                          @error=${this.setLocalError}
                        >
                          <span>${p(`khieCopyPairingCode`)}</span>
                        </ccc-copy-button>
                        ${e?n`<a
                                class="open-app-pill"
                                href=${e}
                                @click=${()=>{this.hasAttemptedToOpenApp=!0}}
                                >${p(`khieOpenWallet`)}</a
                              >`:void 0}
                      </div>
                      ${this.hasAttemptedToOpenApp&&e?n`<span class="open-app-status" role="status"
                              >${p(`khieOpenWalletHint`)}</span
                            >`:void 0}
                    </div>`:n`<span class="endpoint-pending"
                      >${p(`khieConnectingRelay`)}</span
                    >`}
          </div>
        </section>

        <div class="divider" aria-hidden="true">
          <span>${p(`or`)}</span>
        </div>

        <section class="field pairing-side remote-side">
          <label>${p(`khieScanWalletCode`)}</label>
          <div class="remote-actions">
            <ccc-button @click=${()=>this.startScanner()}>
              ${sm} ${p(`khieScanWalletCode`)}
            </ccc-button>
            <div class="endpoint-control">
              <ccc-input
                class="endpoint-input"
                .value=${this.khieEndpoint}
                aria-label=${p(`khieWalletPairingCode`)}
                placeholder=${p(`khiePastePairingCode`)}
                spellcheck="false"
                @input=${e=>{this.khieEndpoint=e.currentTarget.value}}
                @keydown=${e=>{e.key===`Enter`&&this.pair()}}
              ></ccc-input>
              <button
                class="endpoint-submit"
                aria-label=${p(`connect`)}
                title=${p(`connect`)}
                ?disabled=${!t||!this.khieEndpoint.trim()}
                @click=${()=>this.pair()}
              >
                ${o}
              </button>
            </div>
            <p class="khie-help">
              ${m}<a
                href=${c||`https://app.ckbccc.com/#khie`}
                target="_blank"
                rel="noopener noreferrer"
                >${p(`khieHelpLink`)}</a
              >${h}
            </p>
          </div>

          <button
            class="text-button advanced-toggle"
            aria-expanded=${this.isAdvancedSettingsOpen}
            aria-controls="khie-advanced-settings"
            @click=${()=>{this.isAdvancedSettingsOpen=!this.isAdvancedSettingsOpen}}
          >
            <span>${p(`advancedSettings`)}</span>
            <span class="settings-chevron">${a}</span>
          </button>
        </section>

        ${this.isAdvancedSettingsOpen?n`<section
                class="field advanced-settings"
                id="khie-advanced-settings"
              >
                <label>${p(`khieRelayMultiaddr`)}</label>
                <div class="relay-control">
                  <ccc-input
                    class="relay-input"
                    .value=${this.relayAddress}
                    aria-label=${p(`khieRelayMultiaddr`)}
                    placeholder="/dns4/relay.example/tcp/443/wss"
                    spellcheck="false"
                    @input=${e=>{this.relayAddressOverride=e.currentTarget.value}}
                  ></ccc-input>
                  <button
                    ?disabled=${!t||!this.relayAddress.trim()||u===`connecting`}
                    @click=${()=>this.connectRelay()}
                  >
                    ${p(u===`connecting`?`connecting`:u===`connected`?`reconnect`:`khieConnectRelay`)}
                  </button>
                </div>
              </section>`:void 0}
      </div>
      ${g&&!this.localError&&s===`incompatible-peer`?n`<div class="compatibility-help" role="alert">
              <strong>${p(`khieIncompatiblePairingCode`)}</strong>
              <span>
                ${p(`khieIncompatiblePairingCodeHint`)}
                ${this.khieEndpoint?n`<a
                        href=${this.khieEndpoint}
                        target="_blank"
                        rel="noopener noreferrer"
                        >${p(`khieLearnMore`)}</a
                      >`:void 0}
              </span>
            </div>`:void 0}
      ${g&&(this.localError||s!==`incompatible-peer`)?n`<span class="error">${g}</span>`:void 0}
    `}static{this.styles=te`
    :host {
      display: flex;
      width: min(44rem, calc(100vw - 4rem));
      flex-direction: column;
      gap: 1rem;
    }

    .pairing-layout {
      display: grid;
      min-width: 0;
      grid-template-columns: minmax(0, 1fr) 2.25rem minmax(0, 1fr);
      gap: 1rem;
    }

    .field {
      display: flex;
      min-width: 0;
      flex-direction: column;
      gap: 0.5rem;
    }

    label {
      font-size: 0.85rem;
      font-weight: 600;
    }

    .pairing-side {
      min-height: 17.5rem;
    }

    .own-side {
      grid-row: 1;
      grid-column: 1;
    }

    .remote-side {
      display: grid;
      grid-row: 1;
      grid-column: 3;
      grid-template-rows: auto minmax(0, 1fr) auto;
    }

    button {
      box-sizing: border-box;
      padding: 0.65rem 0.85rem;
      border: 1px solid var(--divider);
      border-radius: 0.4rem;
      color: var(--btn-color, inherit);
      background: var(--btn-primary);
      font: inherit;
      cursor: pointer;
    }

    button:hover:not(:disabled) {
      color: var(--btn-color-hover, var(--btn-color, inherit));
      background: var(--btn-primary-hover);
    }

    button:disabled {
      cursor: not-allowed;
      opacity: 0.55;
    }

    .endpoint-input {
      min-width: 0;
      height: 2.7rem;
    }

    .endpoint-pair {
      display: grid;
      min-width: 0;
      justify-items: center;
      gap: 0.75rem;
    }

    .qr-code {
      width: min(13rem, 100%);
    }

    .endpoint-details {
      display: grid;
      width: 100%;
      min-width: 0;
      gap: 0.25rem;
    }

    .endpoint-actions {
      display: flex;
      flex-wrap: wrap;
      width: 100%;
      min-width: 0;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
    }

    .open-app-pill {
      display: inline-flex;
      align-items: center;
      padding: 0.25rem 1rem;
      border-radius: 9999px;
      color: var(--btn-color, inherit);
      background: var(--btn-secondary);
      font-size: 0.72rem;
      text-decoration: none;
      transition:
        background 0.15s ease-in-out,
        color 0.15s ease-in-out;
      white-space: nowrap;
    }

    .open-app-pill:hover {
      color: var(--btn-color-hover, var(--btn-color, inherit));
      background: var(--btn-secondary-hover);
    }

    .open-app-status {
      color: var(--tip-color);
      font-size: 0.72rem;
      text-align: center;
    }

    .endpoint-pending {
      box-sizing: border-box;
      width: 100%;
      min-height: 2.7rem;
    }

    .endpoint-copy {
      box-sizing: border-box;
      display: flex;
      width: fit-content;
      max-width: 100%;
      min-width: 0;
      align-items: center;
      gap: 0.7rem;
      color: var(--btn-color, inherit);
      cursor: pointer;
      text-align: left;
      transition: color 0.15s ease-in-out;
    }

    .endpoint-copy:hover {
      color: var(--btn-color-hover, var(--btn-color, inherit));
    }

    .endpoint-copy span {
      overflow: hidden;
      font-family: monospace;
      font-size: 0.72rem;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .endpoint-pending {
      display: flex;
      padding: 0.65rem 0.85rem;
      align-items: center;
      justify-content: center;
      color: var(--tip-color);
      font-size: 0.8rem;
    }

    .khie-help {
      margin: 0.25rem 0 0;
      color: var(--tip-color);
      font-size: 0.72rem;
      line-height: 1.4;
    }

    .khie-help a {
      color: inherit;
      text-underline-offset: 0.15em;
      transition: color 0.15s ease-in-out;
    }

    .khie-help a:hover {
      color: var(--btn-color-hover, var(--btn-color, inherit));
    }

    .divider {
      position: relative;
      display: grid;
      grid-row: 1;
      grid-column: 2;
      color: var(--tip-color);
      font-size: 0.7rem;
      place-items: center;
      text-transform: uppercase;
    }

    .divider::before {
      position: absolute;
      top: 0;
      bottom: 0;
      left: 50%;
      width: 1px;
      background: var(--divider);
      content: "";
    }

    .divider span {
      z-index: 1;
      padding: 0.5rem 0.25rem;
      background: var(--background);
    }

    .remote-actions {
      display: grid;
      align-content: center;
      gap: 0.5rem;
    }

    .endpoint-control,
    .relay-control {
      display: grid;
      min-width: 0;
      grid-template-columns: minmax(0, 1fr) auto;
    }

    .endpoint-control {
      overflow: hidden;
      border: 1px solid var(--divider);
      border-radius: 0.4rem;
    }

    .endpoint-control:focus-within {
      border-color: var(--tip-color-hover, var(--tip-color));
    }

    .endpoint-input::part(input) {
      height: 100%;
      padding: 0.65rem;
      border: 0;
      border-radius: 0;
    }

    .endpoint-submit {
      display: grid;
      width: 2.7rem;
      height: 2.7rem;
      padding: 0;
      border: 0;
      border-radius: 0;
      color: var(--btn-color-hover, var(--btn-color, inherit));
      background: transparent;
      place-items: center;
    }

    .endpoint-submit:hover:not(:disabled) {
      background: transparent;
    }

    .endpoint-submit:disabled {
      color: var(--divider);
      opacity: 1;
    }

    .endpoint-submit svg {
      width: 1.3rem;
      height: 1.3rem;
    }

    .text-button {
      padding: 0;
      border: 0;
      color: var(--tip-color);
      background: transparent;
      font-size: 0.72rem;
    }

    .text-button:hover:not(:disabled) {
      color: var(--tip-color-hover, var(--tip-color));
      background: transparent;
    }

    .advanced-toggle {
      display: flex;
      align-items: center;
      justify-self: end;
      gap: 0.3rem;
    }

    .settings-chevron {
      display: grid;
      transform: rotate(-90deg);
      transition: transform 0.15s ease-in-out;
      --left-stroke-width: 2.5;
    }

    .settings-chevron svg {
      width: 0.65rem;
      height: 0.65rem;
    }

    .advanced-toggle[aria-expanded="true"] .settings-chevron {
      transform: rotate(90deg);
    }

    .advanced-settings {
      grid-row: 2;
      grid-column: 1 / -1;
      animation: advanced-settings-enter 0.2s ease-out both;
    }

    .relay-control {
      gap: 0.5rem;
    }

    .relay-input {
      min-width: 0;
      height: 100%;
    }

    .relay-input::part(input) {
      height: 100%;
      padding: 0.65rem;
      border-color: var(--divider);
      border-radius: 0.4rem;
    }

    .relay-control button {
      white-space: nowrap;
    }

    @keyframes advanced-settings-enter {
      from {
        opacity: 0;
        transform: translateY(-0.35rem);
      }
    }

    .error {
      display: block;
      color: var(--tip-color);
      font-size: 0.8rem;
      text-align: center;
    }

    .compatibility-help {
      display: grid;
      padding: 0.8rem 0.9rem;
      border: 1px solid var(--divider);
      border-radius: 0.4rem;
      gap: 0.3rem;
    }

    .compatibility-help strong {
      font-size: 0.85rem;
    }

    .compatibility-help span {
      color: var(--tip-color);
      font-size: 0.78rem;
      line-height: 1.45;
    }

    .compatibility-help a {
      color: inherit;
      text-decoration: underline;
      text-underline-offset: 0.15em;
    }

    @media (max-width: 40rem) {
      :host {
        width: min(28rem, calc(100vw - 4rem));
      }

      .qr-code {
        /* I hate Apple */
        width: min(22rem, calc(100% - 1.5rem));
        height: min(22rem, calc(100vw - 5.5rem));
      }

      .pairing-layout {
        grid-template-columns: minmax(0, 1fr);
      }

      .divider {
        height: 1.25rem;
        grid-row: 2;
        grid-column: 1;
      }

      .divider::before {
        top: 50%;
        right: 0;
        bottom: auto;
        left: 0;
        width: auto;
        height: 1px;
      }

      .divider span {
        padding: 0.25rem 0.5rem;
      }

      .remote-side {
        min-height: 11rem;
        grid-row: 3;
        grid-column: 1;
      }

      .advanced-settings {
        grid-row: 4;
      }
    }
  `}};Q([d({attribute:!1})],$.prototype,`appName`,void 0),Q([d({attribute:!1})],$.prototype,`client`,void 0),Q([d({attribute:!1})],$.prototype,`defaultRelayAddress`,void 0),Q([d({attribute:!1})],$.prototype,`i18n`,void 0),Q([m()],$.prototype,`relayAddressOverride`,void 0),Q([m()],$.prototype,`isAdvancedSettingsOpen`,void 0),Q([m()],$.prototype,`khieEndpoint`,void 0),Q([m()],$.prototype,`isScanning`,void 0),Q([m()],$.prototype,`hasAttemptedToOpenApp`,void 0),Q([m()],$.prototype,`localError`,void 0),$=Q([c(`ccc-khie-pairing`)],$);export{it as $,gs as A,mi as B,lc as C,P as D,rc as E,as as F,ge as G,w as H,co as I,de as J,ft as K,$ as KhiePairing,fa as L,M,j as N,F as O,O as P,fe as Q,na as R,dc as S,L as T,le as U,T as V,he as W,at as X,lt as Y,st as Z,G as _,ip as a,rt as at,fc as b,sp as c,et as ct,_d as d,ht as dt,me as et,hd as f,gt as ft,hu as g,pd as h,ct as ht,ep as i,_e as it,ec as j,N as k,lf as l,tt as lt,ef as m,_t as mt,Y as n,mt as nt,K as o,dt as ot,md as p,ue as pt,ot as q,am as r,pt as rt,ap as s,nt as st,s_ as t,pe as tt,nf as u,ut,uu as v,uc as w,pc as x,du as y,pi as z};