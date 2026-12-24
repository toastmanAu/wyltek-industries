var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t,n)=>()=>{if(n)throw n[0];try{return e&&(t=e(e=0)),t}catch(e){throw n=[e],e}},s=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),c=(e,n)=>{let r=Object.setPrototypeOf({},null);for(var i in e)t(r,i,{get:e[i],enumerable:!0});return n&1||t(r,Symbol.toStringTag,{value:`Module`}),n&2?r:Object.preventExtensions(r)},l=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(let c of r(i))!a.call(e,c)&&c!==o&&(s=n(i,c),t(e,c,{get:s&&s.get&&!s.configurable?s.get:()=>i[c],enumerable:!s||s.enumerable}));return e},ee=(n,r,o)=>(o=n==null?{}:e(i(n)),l(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n)),te=e=>a.call(e,`module.exports`)?e[`module.exports`]:l(t({},`__esModule`,{value:!0}),e),ne=c({DappCommunicationType:()=>k,DappError:()=>d,DappErrorName:()=>u,DappRequestType:()=>O,EventKind:()=>A,GenericError:()=>N,PopupCancelledError:()=>I,PopupNotSupportedError:()=>L,PopupTimeoutError:()=>F,RedirectErrorWithState:()=>R,SESSION_KEY_VER:()=>`00`,SigningAlg:()=>D,TimeoutError:()=>P,append0x:()=>w,appendBuffer:()=>x,appendStyle:()=>q,authCallback:()=>Z,authWithPopup:()=>X,authWithRedirect:()=>nt,base64URLStringToBuffer:()=>_,base64urlToHex:()=>ce,bufferToBase64URLString:()=>v,bufferToHex:()=>b,bufferToUTF8String:()=>S,buildJoyIDAuthURL:()=>Y,buildJoyIDSignMessageURL:()=>Q,buildJoyIDURL:()=>V,createBlockDialog:()=>J,decodeSearch:()=>h,encodeSearch:()=>g,getConfig:()=>M,getRedirectResponse:()=>B,hexToArrayBuffer:()=>y,hexToString:()=>T,hexToUTF8String:()=>oe,initConfig:()=>le,internalConfig:()=>j,isRedirectFromJoyID:()=>ue,isStandaloneBrowser:()=>E,openPopup:()=>U,parseSearchWith:()=>p,remove0x:()=>se,runPopup:()=>W,safeExec:()=>ae,signMessageCallback:()=>it,signMessageWithPopup:()=>$,signMessageWithRedirect:()=>rt,stringifySearchWith:()=>m,utf8StringToBuffer:()=>C}),u=(e=>(e.DecodeError=`Decode Error`,e.InvalidParams=`Invalid Params`,e.UserRejected=`User Rejected`,e.NotAllowed=`Not Allowed`,e))(u||{}),d=class extends Error{constructor(e,t=`Invalid Params`,n=void 0){super(e),this.name=e===`User Rejected`?e:t,this.rawError=n}};function re(e,t){let n,r,i,a=``;for(n in e)if((i=e[n])!==void 0){if(Array.isArray(i))for(r=0;r<i.length;r++)a&&(a+=`&`),a+=`${encodeURIComponent(n)}=${encodeURIComponent(i[r])}`;else a&&(a+=`&`),a+=`${encodeURIComponent(n)}=${encodeURIComponent(i)}`}return(t||``)+a}function f(e){if(!e)return``;let t=decodeURIComponent(e);return t===`false`?!1:t===`true`?!0:t*0==0&&`${+t}`===t?+t:t}function ie(e){let t,n,r={},i=e.split(`&`);for(;t=i.shift();)t=t.split(`=`),n=t.shift(),r[n]===void 0?r[n]=f(t.shift()):r[n]=[].concat(r[n],f(t.shift()));return r}function p(e){return t=>{t.substring(0,1)===`?`&&(t=t.substring(1));let n=ie(t);for(let t in n){let r=n[t];if(typeof r==`string`)try{n[t]=e(r)}catch{}}if(Object.keys(n).length===0)throw new d(`Invalid request`,`Invalid Params`);return n}}function m(e,t){function n(n){if(typeof n==`object`&&n)try{return e(n)}catch{}else if(typeof n==`string`&&typeof t==`function`)try{return t(n),e(n)}catch{}return n}return e=>{(e={...e})&&Object.keys(e).forEach(t=>{let r=e[t];r===void 0||r===void 0?delete e[t]:e[t]=n(r)});let t=re(e).toString();return t?`?${t}`:``}}var h=p(JSON.parse),g=m(JSON.stringify,JSON.parse),ae=e=>{try{return e()}catch{return null}};function _(e){let t=e.replace(/-/g,`+`).replace(/_/g,`/`),n=(4-t.length%4)%4,r=t.padEnd(t.length+n,`=`),i=atob(r),a=new ArrayBuffer(i.length),o=new Uint8Array(a);for(let e=0;e<i.length;e++)o[e]=i.charCodeAt(e);return a}function v(e){let t=new Uint8Array(e),n=``;for(let e=0;e<t.length;e++){let r=t[e];r!=null&&(n+=String.fromCharCode(r))}return btoa(n).replace(/\+/g,`-`).replace(/\//g,`_`).replace(/=/g,``)}function y(e){let t=new Uint8Array(e.length/2);for(let n=0;n<e.length;n+=2)t[n/2]=Number.parseInt(e.substring(n,n+2),16);return t.buffer}function b(e){return[...new Uint8Array(e)].map(e=>e.toString(16).padStart(2,`0`)).join(``)}function x(e,t){let n=new Uint8Array(e.byteLength+t.byteLength);return n.set(new Uint8Array(e),0),n.set(new Uint8Array(t),e.byteLength),n.buffer}function S(e){return new TextDecoder(`utf-8`).decode(e)}function C(e){return new TextEncoder().encode(e)}function oe(e){return S(y(e))}function se(e){return e.startsWith(`0x`)?e.slice(2):e}function w(e){return e.startsWith(`0x`)?e:`0x${e}`}function T(e){let t=``;for(let n=0;n<e.length;n+=2)t+=String.fromCharCode(Number.parseInt(e.substr(n,2),16));return t}function ce(e){return b(_(e))}function E(){return window.matchMedia(`(display-mode: standalone)`).matches||window.navigator.standalone}var D=(e=>(e[e.RS256=-257]=`RS256`,e[e.ES256=-7]=`ES256`,e))(D||{}),O=(e=>(e.Auth=`Auth`,e.SignMessage=`SignMessage`,e.SignEvm=`SignEvm`,e.SignPsbt=`SignPsbt`,e.BatchSignPsbt=`BatchSignPsbt`,e.SignCkbTx=`SignCkbTx`,e.SignCotaNFT=`SignCotaNFT`,e.SignCkbRawTx=`SignCkbRawTx`,e.SignNostrEvent=`SignNostrEvent`,e.EncryptNostrMessage=`EncryptNostrMessage`,e.EvmWeb2Login=`EvmWeb2Login`,e.DecryptNostrMessage=`DecryptNostrMessage`,e.AuthMiniApp=`AuthMiniApp`,e.SignMiniAppMessage=`SignMiniAppMessage`,e.SignMiniAppEvm=`SignMiniAppEvm`,e))(O||{}),k=(e=>(e.Popup=`popup`,e.Redirect=`redirect`,e))(k||{}),A=(e=>(e[e.Metadata=0]=`Metadata`,e[e.Text=1]=`Text`,e[e.RecommendRelay=2]=`RecommendRelay`,e[e.Contacts=3]=`Contacts`,e[e.EncryptedDirectMessage=4]=`EncryptedDirectMessage`,e[e.EventDeletion=5]=`EventDeletion`,e[e.Repost=6]=`Repost`,e[e.Reaction=7]=`Reaction`,e[e.BadgeAward=8]=`BadgeAward`,e[e.ChannelCreation=40]=`ChannelCreation`,e[e.ChannelMetadata=41]=`ChannelMetadata`,e[e.ChannelMessage=42]=`ChannelMessage`,e[e.ChannelHideMessage=43]=`ChannelHideMessage`,e[e.ChannelMuteUser=44]=`ChannelMuteUser`,e[e.Blank=255]=`Blank`,e[e.Report=1984]=`Report`,e[e.ZapRequest=9734]=`ZapRequest`,e[e.Zap=9735]=`Zap`,e[e.RelayList=10002]=`RelayList`,e[e.ClientAuth=22242]=`ClientAuth`,e[e.HttpAuth=27235]=`HttpAuth`,e[e.ProfileBadge=30008]=`ProfileBadge`,e[e.BadgeDefinition=30009]=`BadgeDefinition`,e[e.Article=30023]=`Article`,e))(A||{}),j={joyidAppURL:`https://testnet.joyid.dev`},le=e=>(Object.assign(j,e),j),M=()=>j,N=class e extends Error{constructor(t,n){super(n),this.error=t,this.error_description=n,Object.setPrototypeOf(this,e.prototype)}},P=class e extends N{constructor(){super(`timeout`,`Timeout`),Object.setPrototypeOf(this,e.prototype)}},F=class e extends P{constructor(t){super(),this.popup=t,Object.setPrototypeOf(this,e.prototype)}},I=class e extends N{constructor(t){super(`cancelled`,`Popup closed`),this.popup=t,Object.setPrototypeOf(this,e.prototype)}},L=class extends N{constructor(e){super(`NotSupported`,`Popup window is blocked by browser. see: https://docs.joy.id/guide/best-practice#popup-window-blocked`),this.popup=e,Object.setPrototypeOf(this,I.prototype)}},R=class extends Error{constructor(e,t){super(e),this.message=e,this.state=t,this.state=t}},z=`joyid-redirect`,B=e=>{let t=new URL(e??window.location.href).searchParams.get(`_data_`);if(t==null)throw Error(`No data found`);let n=h(t);if(n.error!=null)throw new R(n.error,n.state);return n.data},V=(e,t,n)=>{let r=e.joyidAppURL??M().joyidAppURL,i=new URL(`${r}`);i.pathname=n;let a=e.redirectURL;if(t===`redirect`){let e=new URL(a);e.searchParams.set(z,`true`),a=e.href}i.searchParams.set(`type`,t);let o=g({...e,redirectURL:a});return i.searchParams.set(`_data_`,o),i.href},ue=e=>{try{return new URL(e??window.location.href).searchParams.has(z)}catch{return!1}},H=3e3,U=(e=``)=>{let t=window.screenX+(window.innerWidth-400)/2,n=window.screenY+(window.innerHeight-600)/2;return window.open(e,`joyid:authorize:popup`,`left=${t},top=${n},width=400,height=600,resizable,scrollbars=yes,status=1`)},W=async e=>new Promise((t,n)=>{E()&&n(new L(e.popup));let r,i,a=setInterval(()=>{e.popup?.closed&&(clearInterval(a),clearTimeout(i),window.removeEventListener(`message`,r,!1),n(new I(e.popup)))},1e3);i=setTimeout(()=>{clearInterval(a),n(new F(e.popup)),window.removeEventListener(`message`,r,!1)},(e.timeoutInSeconds??H)*1e3),r=o=>{let s=e.joyidAppURL??M().joyidAppURL;if(s==null)throw Error(`joyidAppURL is not set in the config`);let c=new URL(s);o.origin===c.origin&&o.data&&o.data?.type===e.type&&(clearTimeout(i),clearInterval(a),window.removeEventListener(`message`,r,!1),e.popup.close(),o.data.error&&n(Error(o.data.error)),t(o.data.data))},window.addEventListener(`message`,r)}),de=`joyid-block-dialog-style`,G=`joyid-block-dialog-approve`,K=`joyid-block-dialog-reject`,et=`
.joyid-block-dialog {
  position: fixed;
  top: 32px;
  left: 50%;
  width: 340px;
  margin-left: -170px;
  background: white;
  color: #333;
  display: flex;
  flex-flow: row nowrap;
  justify-content: space-between;
  align-items: center;
  height: 110px;
  z-index: 100002;
  box-sizing: border-box;
  border: 1px solid #ffffff;
  border-radius: 8px;
  padding: 16px 20px;
}
.joyid-block-dialog-bg {
  width: 100%;
  height: 100%;
  background-color: rgba(0,0,0,0.5);
  position: fixed;
  top: 0;
  left: 0;
  display: none;
  z-index: 100001;
  display: block;
}
.joyid-block-dialog-title {
  font-weight: bold;
  font-size: 14px;
  margin-bottom: 8px;
}
.joyid-block-dialog-tip {
  font-size: 12px;
  color: #777;
}
.joyid-block-dialog-btn {
  width: 90px;
  height: 35px;
  font-size: 12px;
  text-align: center;
  border-radius: 6px;
  cursor: pointer;
}
.joyid-block-dialog-action {
  text-align: right;
}
#${G} {
  border: 1px solid #333;
  color: #333;
  background: #D2FF00;
  margin-bottom: 8px;
}

#${K} {
  background: transparent;
}
`,tt=`
<div class="joyid-block-dialog">
  <div class="joyid-block-dialog-content">
    <div class="joyid-block-dialog-title">
      Request Pop-up
    </div>
    <div class="joyid-block-dialog-tip">
      Click Approve to complete creating or using wallet
    </div>
  </div>
  <div class="joyid-block-dialog-action">
    <button class="joyid-block-dialog-btn" id="${G}">Approve</button>
    <button class="joyid-block-dialog-btn" id="${K}">Reject</button>
  </div>
</div>
`,q=()=>{if(document.getElementById(de)!=null)return;let e=document.createElement(`style`);e.appendChild(document.createTextNode(et)),(document.head??document.getElementsByTagName(`head`)[0]).appendChild(e)},J=async e=>{q();let t=document.createElement(`div`);t.innerHTML=tt,document.body.appendChild(t);let n=document.createElement(`div`);n.className=`joyid-block-dialog-bg`,document.body.appendChild(n);let r=document.getElementById(G),i=document.getElementById(K),a=()=>{document.body.removeChild(t),document.body.removeChild(n)};return new Promise((t,n)=>{r?.addEventListener(`click`,async()=>{try{let n=await e();a(),t(n)}catch(e){a(),n(e)}}),i?.addEventListener(`click`,()=>{a(),n(Error(`User Rejected`))})})},Y=(e,t)=>V(e,t,`/auth`),nt=e=>{window.location.assign(Y(e,`redirect`))},X=async(e,t)=>(t??={}).popup==null&&(t.popup=U(``),t.popup==null)?J(async()=>X(e,t)):(t.popup.location.href=Y(e,`popup`),W({...e,...t,type:`Auth`})),Z=e=>B(e),Q=(e,t)=>V(e,t,`/sign-message`),rt=e=>{window.location.assign(Q(e,`redirect`))},$=async(e,t)=>(t??={}).popup==null&&(t.popup=U(``),t.popup==null)?J(async()=>$(e,t)):(t.popup.location.href=Q(e,`popup`),W({...e,...t,type:`SignMessage`})),it=e=>B(e);export{ee as S,C as _,D as a,c as b,v as c,J as d,ne as f,U as g,E as h,F as i,b as l,T as m,I as n,x as o,y as p,L as r,_ as s,O as t,V as u,s as v,te as x,o as y};