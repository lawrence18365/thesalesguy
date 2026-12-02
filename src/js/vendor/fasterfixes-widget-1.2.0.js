/* @fasterfixes/widget 1.2.0, MIT, https://github.com/manucoffin/faster-fixes (npm dist/widget.iife.js, self-hosted so the CSP keeps script-src to self) */
(function(){let e=[`bottom-right`,`bottom-left`,`top-right`,`top-left`,`middle-right`,`middle-left`],t={new:`#ef4444`,in_progress:`#f59e0b`,resolved:`#22c55e`,closed:`#6b7280`},n={submitButton:`Submit`,cancelButton:`Cancel`,textareaPlaceholder:`Describe the issue...`,successMessage:`Feedback sent`,closeButton:`Close`,retryButton:`Retry`,errorMessage:`Something went wrong`,deleteConfirm:`Delete this feedback?`,deleteButton:`Delete`,editButton:`Edit`,saveButton:`Save`,showResolved:`Show resolved`,hideResolved:`Hide resolved`,feedbackListTitle:`Feedback`,emptyList:`No feedback on this page`,startFeedback:`Start feedback`,exitFeedbackMode:`Exit feedback mode`,showFeedbackList:`Show feedback list`,hideFeedbackList:`Hide feedback list`,showMarkers:`Show markers`,hideMarkers:`Hide markers`,brandingLink:`Powered by FasterFixes`,pinAriaLabel:e=>`Feedback: ${e}`},r=`ff_reviewer_token`,i=`ff_token`,a=[`token`,`accesstoken`,`refreshtoken`,`idtoken`,`key`,`apikey`,`secret`,`clientsecret`,`password`,`passwd`,`pwd`,`auth`,`authorization`,`bearer`,`session`,`sessionid`,`sid`,`signature`,`sig`,`email`,`jwt`];var o=class{apiKey;apiOrigin;constructor(e){this.apiKey=e.apiKey,this.apiOrigin=(e.apiOrigin??`https://www.faster-fixes.com`).replace(/\/$/,``)}headers(e){let t={"X-API-Key":this.apiKey};return e&&(t[`X-Reviewer-Token`]=e),t}async request(e,t){let n=await fetch(`${this.apiOrigin}${e}`,t);if(!n.ok){let e=await n.json().catch(()=>null);throw s(n.status,e)}if(n.status!==204)return n.json()}async getConfig(){return this.request(`/api/v1/widget/config`,{method:`GET`,headers:this.headers()})}async getFeedback(e,t){let n=t?`?${new URLSearchParams({url:t}).toString()}`:``;return this.request(`/api/v1/feedback${n}`,{method:`GET`,headers:this.headers(e)})}async createFeedback(e,t,n){let r=new FormData;return r.append(`data`,JSON.stringify(e)),n&&r.append(`screenshot`,n,`screenshot.png`),this.request(`/api/v1/feedback`,{method:`POST`,headers:this.headers(t),body:r})}async updateFeedback(e,t,n){return this.request(`/api/v1/feedback/${e}`,{method:`PUT`,headers:{...this.headers(n),"Content-Type":`application/json`},body:JSON.stringify(t)})}async deleteFeedback(e,t){return this.request(`/api/v1/feedback/${e}`,{method:`DELETE`,headers:this.headers(t)})}async attachScreenshot(e,t,n){let r=new FormData;r.append(`screenshot`,t,`screenshot.png`),await this.request(`/api/v1/feedback/${e}/screenshot`,{method:`PUT`,headers:this.headers(n),body:r})}};function s(e,t){return typeof t!=`object`||!t?new c(e,`Request failed`):new c(e,`error`in t&&typeof t.error==`string`?t.error:`Request failed`,`details`in t?t.details:void 0)}var c=class extends Error{constructor(e,t,n){super(t),this.status=e,this.details=n,this.name=`ApiError`}};function l(e){return e.toLowerCase().replace(/[_-]/g,``)}let u=new Set(a.map(l));function d(e){return u.has(l(e))}function f(e){try{let t=typeof window<`u`?window.location.href:void 0,n=new URL(e,t),r=[...n.searchParams.keys()],i=!1;for(let e of r)d(e)&&(n.searchParams.set(e,`[redacted]`),i=!0);return i?n.toString():e}catch{return e}}let p=[`log`,`info`,`warn`,`error`,`debug`];function m(e){let t=e.maxEntries??50,n=e.maxMessageBytes??2048,r=null;try{r=new URL(e.apiOrigin).host}catch{r=null}let i=[],a=[];function o(e){i.push(e),i.length>t&&i.shift()}function s(e,n,r,i){try{a.push({method:e,url:f(n),status:r,duration:Date.now()-i,timestamp:i}),a.length>t&&a.shift()}catch{}}function c(e){if(!r)return!1;try{return new URL(e,window.location.href).host===r}catch{return!1}}let l=!1,u=console,d=new Map,m=null,g=null,_=null,v=new WeakMap;function y(){if(!(l||typeof window>`u`)){l=!0;for(let e of p){let t=u[e];typeof t==`function`&&(d.set(e,t),u[e]=(...r)=>{try{o({level:e,message:h(r,n),timestamp:Date.now()})}catch{}t.apply(console,r)})}if(typeof window.fetch==`function`){m=window.fetch;let e=m;window.fetch=function(...t){let[n,r]=t,i=Date.now(),a=(r?.method??(n instanceof Request?n.method:`GET`)).toUpperCase(),o=n instanceof Request?n.url:String(n),l=e.apply(window,t);return c(o)||l.then(e=>s(a,o,e.status,i),()=>s(a,o,0,i)),l}}if(typeof XMLHttpRequest<`u`){g=XMLHttpRequest.prototype.open,_=XMLHttpRequest.prototype.send;let e=g,t=_;XMLHttpRequest.prototype.open=function(t,n,...r){return v.set(this,{method:String(t).toUpperCase(),url:String(n)}),e.apply(this,[t,n,...r])},XMLHttpRequest.prototype.send=function(...e){let n=v.get(this);if(n&&!c(n.url)){let e=Date.now();this.addEventListener(`loadend`,()=>{s(n.method,n.url,this.status,e)})}return t.apply(this,e)}}}}function b(){if(l){l=!1;for(let[e,t]of d)u[e]=t;d.clear(),m&&=(window.fetch=m,null),g&&=(XMLHttpRequest.prototype.open=g,null),_&&=(XMLHttpRequest.prototype.send=_,null)}}function x(){return{console:i.slice(),network:a.slice()}}return{start:y,stop:b,snapshot:x}}function h(e,t){let n=e.map(g).join(` `);return n.length<=t?n:`${n.slice(0,t)}… [truncated]`}function g(e){if(typeof e==`string`)return e;if(e===null)return`null`;if(e===void 0)return`undefined`;if(e instanceof Error)return`${e.name}: ${e.message}`;if(typeof e==`function`)return`[Function]`;if(typeof e!=`object`)return String(e);try{let t=new WeakSet;return JSON.stringify(e,(e,n)=>{if(typeof n==`bigint`)return n.toString();if(typeof n==`function`)return`[Function]`;if(typeof n==`object`&&n){if(t.has(n))return`[Circular]`;if(t.add(n),typeof Node<`u`&&n instanceof Node)return`[${n.nodeName}]`}return n})??`[Unserializable]`}catch{return`[Unserializable]`}}function _(){if(typeof window>`u`)return null;let e=new URL(window.location.href),t=e.searchParams.get(i);return t?(localStorage.setItem(r,t),e.searchParams.delete(i),window.history.replaceState({},``,e.toString()),t):localStorage.getItem(r)}function v(e){try{return document.querySelectorAll(e).length===1}catch{return!1}}function y(e){return!!(e.startsWith(`_`)||/[_-][a-z0-9]{5,}$/i.test(e)||e.startsWith(`[`)||e.includes(`:[`))}function b(e){return e.includes(`:`)}function x(e){if(!(e instanceof HTMLElement))return!0;let t=e.getBoundingClientRect();if(t.width===0&&t.height===0)return!1;let n=window.getComputedStyle(e);return n.display!==`none`&&n.visibility!==`hidden`}function S(e){let t=[],n=e;for(;n&&n!==document.documentElement;){let e=n.tagName.toLowerCase();if(n.id&&!b(n.id)){t.unshift(`#${CSS.escape(n.id)}`);break}let r=n.parentElement;if(r){let t=n.tagName,i=Array.from(r.children).filter(e=>e.tagName===t);if(i.length>1){let t=i.indexOf(n)+1;e+=`:nth-of-type(${t})`}}t.unshift(e),n=r}return t.join(` > `)}function C(e){let t={},n=e.getAttribute(`data-testid`);if(n){let e=`[data-testid="${CSS.escape(n)}"]`;v(e)&&(t.dataTestId=e)}if(e.id&&!b(e.id)){let n=`#${CSS.escape(e.id)}`;v(n)&&(t.id=n)}let r=e.getAttribute(`name`);if(r&&/^(input|textarea|select)$/i.test(e.tagName)){let n=e.tagName.toLowerCase(),i=e.getAttribute(`type`),a=`${n}[name="${CSS.escape(r)}"]${i?`[type="${CSS.escape(i)}"]`:``}`;v(a)&&(t.name=a)}let i=e.getAttribute(`placeholder`);if(i&&/^(input|textarea)$/i.test(e.tagName)){let n=`${e.tagName.toLowerCase()}[placeholder="${CSS.escape(i)}"]`;v(n)&&(t.placeholder=n)}let a=e.getAttribute(`aria-label`);if(a){let n=`${e.tagName.toLowerCase()}[aria-label="${CSS.escape(a)}"]`;v(n)&&(t.ariaLabel=n)}let o=Array.from(e.classList).filter(e=>!y(e));if(o.length>0){let n=`${e.tagName.toLowerCase()}${o.map(e=>`.${CSS.escape(e)}`).join(``)}`;v(n)&&(t.stableClasses=n)}return t.nthOfType=S(e),{best:t.dataTestId??t.id??t.name??t.placeholder??t.ariaLabel??t.stableClasses??t.nthOfType,strategies:t}}function w(e,t){let n=null;function r(e){try{let t=Array.from(document.querySelectorAll(e));return t.length===0?null:(t.find(x)??null)||(n??=t[0]??null,null)}catch{return null}}if(e){let t=r(e);if(t)return t}if(!t)return n;let i=[t.dataTestId,t.id,t.name,t.placeholder,t.ariaLabel,t.stableClasses,t.nthOfType];for(let t of i){if(!t||t===e)continue;let n=r(t);if(n)return n}return n}function T(e){let t=e.tagName.toLowerCase(),n=e.getAttribute(`aria-label`)??e.placeholder??e.getAttribute(`alt`)??e.getAttribute(`title`)??e.textContent.trim().slice(0,50),r=e.getAttribute(`type`),i=e.getAttribute(`role`),a=t;return r&&t===`input`&&(a+=`[type="${r}"]`),i&&(a+=`[role="${i}"]`),n&&(a+=` "${n}"`),a}function E(e,t=200){let n=[],r=e.previousElementSibling?.textContent.trim();r&&n.push(r);let i=e.textContent.trim();i&&n.push(i);let a=e.nextElementSibling?.textContent.trim();a&&n.push(a);let o=n.join(` | `);return o.length>t?`${o.slice(0,t)}...`:o}function D(e){let t=Object.keys(e).find(e=>e.startsWith(`__reactFiber$`));return t?Reflect.get(e,t)??null:null}function O(e){if(typeof e!=`function`&&(typeof e!=`object`||!e))return null;let t=e;return t.displayName??t.name??t.render?.displayName??t.render?.name??null}function k(e){try{let t=D(e);if(!t)return null;let n=[],r=0;for(;t&&r<30;){let e=O(t.type);e&&!e.startsWith(`_`)&&n.unshift(`<${e}>`),t=t.return??null,r++}return n.length>0?n.join(` `):null}catch{return null}}function A(e){let t=e.fileName??``;if(!t)return null;let n=t.replace(/^webpack-internal:\/\/\//,``).replace(/^\(rsc\)\//,``).replace(/^\.\//,``);return e.lineNumber?`${n}:${e.lineNumber}`:n}function j(e){try{let t=D(e);if(!t)return null;let n=0;for(;t&&n<10;){let e=t._debugSource?A(t._debugSource):null;if(e)return e;t=t.return??null,n++}return null}catch{return null}}function M(e,t){return{elementDescription:T(e),reactComponentPath:k(e),sourceFile:j(e),nearbyText:E(e),selectors:t}}function N(){if(typeof window>`u`)return{browserName:`Unknown`,browserVersion:`0`,os:`Unknown`,viewportWidth:0,viewportHeight:0};let e=navigator.userAgent,t=P(e);return{browserName:t,browserVersion:ee(e,t),os:F(e),viewportWidth:window.innerWidth,viewportHeight:window.innerHeight}}function P(e){return e.includes(`Firefox`)?`Firefox`:e.includes(`Edg/`)?`Edge`:e.includes(`Chrome`)&&!e.includes(`Edg/`)?`Chrome`:e.includes(`Safari`)&&!e.includes(`Chrome`)?`Safari`:e.includes(`Opera`)||e.includes(`OPR`)?`Opera`:`Unknown`}function ee(e,t){let n={Firefox:/Firefox\/([\d.]+)/,Edge:/Edg\/([\d.]+)/,Chrome:/Chrome\/([\d.]+)/,Safari:/Version\/([\d.]+)/,Opera:/(?:Opera|OPR)\/([\d.]+)/}[t];return n?e.match(n)?.[1]??`0`:`0`}function F(e){return e.includes(`Windows`)?`Windows`:e.includes(`Mac OS`)?`macOS`:e.includes(`Linux`)?`Linux`:e.includes(`Android`)?`Android`:e.includes(`iPhone`)||e.includes(`iPad`)?`iOS`:`Unknown`}let I=[`isVisible`,`feedbackItems`,`showPins`];function L(e,t){return I.every(n=>Object.is(e[n],t[n]))}function te(){let e=new Set;return{subscribe(t){return e.add(t),()=>{e.delete(t)}},notify(){[...e].forEach(e=>e())},clear(){e.clear()}}}function ne(e){let t=e,n=te();return{get current(){return t},set(e){let r={...t,...e};L(t,r)||(t=r,n.notify())},subscribe:n.subscribe,clear:n.clear}}function R(){return{show:()=>void 0,hide:()=>void 0,isVisible:!1,startAnnotation:()=>void 0,feedbackItems:[],togglePins:()=>void 0,showPins:!0,subscribe:()=>()=>void 0,destroy:()=>void 0}}let re=[];function ie(){let e=null,t=!0,n=!1,r=!0,i=!1,a=null,o=te(),s=()=>({isVisible:c.isVisible,feedbackItems:c.feedbackItems,showPins:c.showPins}),c={show(){i||(t=!0,e?.show())},hide(){i||(t=!1,n=!1,e?.hide())},startAnnotation(){i||(t=!0,e?e.startAnnotation():n=!0)},get isVisible(){return e?.isVisible??!1},get feedbackItems(){return e?.feedbackItems??re},togglePins(){i||(e?e.togglePins():(r=!r,o.notify()))},get showPins(){return e?.showPins??r},subscribe:o.subscribe,destroy(){i||(i=!0,o.clear(),a?.(),a=null,e?.destroy(),e=null)}};return{widget:c,attach(c){if(i||e){c.destroy();return}let l=s();e=c,t||c.hide(),n&&c.startAnnotation(),c.showPins!==r&&c.togglePins(),a=c.subscribe(o.notify),L(l,s())||o.notify()},get destroyed(){return i}}}function ae(e){return e.target instanceof Element&&e.target.closest(`[data-ff-widget]`)!==null}function oe(e){e.preventDefault(),e.stopPropagation(),e.stopImmediatePropagation()}function se(e,t,{onSelect:n,onCancel:r}){let i=null,a=``;function o(){t.hidden=!0}function s(e){if(ae(e)||!(e.target instanceof Element)){o();return}let n=e.target.getBoundingClientRect();Object.assign(t.style,{top:`${n.top}px`,left:`${n.left}px`,width:`${n.width}px`,height:`${n.height}px`}),t.hidden=!1}function c(e){ae(e)||!(e.target instanceof Element)||(oe(e),n(e.target,{x:e.clientX,y:e.clientY}))}function l(e){ae(e)||oe(e)}function u(e){e.key===`Escape`&&r()}return{start(){if(i)return;i=new AbortController;let t={capture:!0,signal:i.signal},n=e.defaultView??window;e.addEventListener(`mousemove`,s,t),n.addEventListener(`click`,c,t),n.addEventListener(`mousedown`,l,t),n.addEventListener(`pointerdown`,l,t),e.addEventListener(`keydown`,u,t),a=e.body.style.cursor,e.body.style.cursor=`crosshair`},stop(){i&&(i.abort(),i=null,e.body.style.cursor=a,o())}}}let ce=Math.min,z=Math.max,le=Math.round,ue=Math.floor,B=e=>({x:e,y:e}),de={left:`right`,right:`left`,bottom:`top`,top:`bottom`};function fe(e,t,n){return z(e,ce(t,n))}function pe(e,t){return typeof e==`function`?e(t):e}function V(e){return e.split(`-`)[0]}function me(e){return e.split(`-`)[1]}function he(e){return e===`x`?`y`:`x`}function ge(e){return e===`y`?`height`:`width`}function H(e){let t=e[0];return t===`t`||t===`b`?`y`:`x`}function _e(e){return he(H(e))}function ve(e,t,n){n===void 0&&(n=!1);let r=me(e),i=_e(e),a=ge(i),o=i===`x`?r===(n?`end`:`start`)?`right`:`left`:r===`start`?`bottom`:`top`;return t.reference[a]>t.floating[a]&&(o=De(o)),[o,De(o)]}function ye(e){let t=De(e);return[be(e),t,be(t)]}function be(e){return e.includes(`start`)?e.replace(`start`,`end`):e.replace(`end`,`start`)}let xe=[`left`,`right`],Se=[`right`,`left`],Ce=[`top`,`bottom`],we=[`bottom`,`top`];function Te(e,t,n){switch(e){case`top`:case`bottom`:return n?t?Se:xe:t?xe:Se;case`left`:case`right`:return t?Ce:we;default:return[]}}function Ee(e,t,n,r){let i=me(e),a=Te(V(e),n===`start`,r);return i&&(a=a.map(e=>e+`-`+i),t&&(a=a.concat(a.map(be)))),a}function De(e){let t=V(e);return de[t]+e.slice(t.length)}function Oe(e){return{top:0,right:0,bottom:0,left:0,...e}}function ke(e){return typeof e==`number`?{top:e,right:e,bottom:e,left:e}:Oe(e)}function Ae(e){let{x:t,y:n,width:r,height:i}=e;return{width:r,height:i,top:n,left:t,right:t+r,bottom:n+i,x:t,y:n}}function je(e,t,n){let{reference:r,floating:i}=e,a=H(t),o=_e(t),s=ge(o),c=V(t),l=a===`y`,u=r.x+r.width/2-i.width/2,d=r.y+r.height/2-i.height/2,f=r[s]/2-i[s]/2,p;switch(c){case`top`:p={x:u,y:r.y-i.height};break;case`bottom`:p={x:u,y:r.y+r.height};break;case`right`:p={x:r.x+r.width,y:d};break;case`left`:p={x:r.x-i.width,y:d};break;default:p={x:r.x,y:r.y}}switch(me(t)){case`start`:p[o]-=f*(n&&l?-1:1);break;case`end`:p[o]+=f*(n&&l?-1:1);break}return p}async function Me(e,t){t===void 0&&(t={});let{x:n,y:r,platform:i,rects:a,elements:o,strategy:s}=e,{boundary:c=`clippingAncestors`,rootBoundary:l=`viewport`,elementContext:u=`floating`,altBoundary:d=!1,padding:f=0}=pe(t,e),p=ke(f),m=o[d?u===`floating`?`reference`:`floating`:u],h=Ae(await i.getClippingRect({element:await(i.isElement==null?void 0:i.isElement(m))??!0?m:m.contextElement||await(i.getDocumentElement==null?void 0:i.getDocumentElement(o.floating)),boundary:c,rootBoundary:l,strategy:s})),g=u===`floating`?{x:n,y:r,width:a.floating.width,height:a.floating.height}:a.reference,_=await(i.getOffsetParent==null?void 0:i.getOffsetParent(o.floating)),v=await(i.isElement==null?void 0:i.isElement(_))&&await(i.getScale==null?void 0:i.getScale(_))||{x:1,y:1},y=Ae(i.convertOffsetParentRelativeRectToViewportRelativeRect?await i.convertOffsetParentRelativeRectToViewportRelativeRect({elements:o,rect:g,offsetParent:_,strategy:s}):g);return{top:(h.top-y.top+p.top)/v.y,bottom:(y.bottom-h.bottom+p.bottom)/v.y,left:(h.left-y.left+p.left)/v.x,right:(y.right-h.right+p.right)/v.x}}let Ne=async(e,t,n)=>{let{placement:r=`bottom`,strategy:i=`absolute`,middleware:a=[],platform:o}=n,s=o.detectOverflow?o:{...o,detectOverflow:Me},c=await(o.isRTL==null?void 0:o.isRTL(t)),l=await o.getElementRects({reference:e,floating:t,strategy:i}),{x:u,y:d}=je(l,r,c),f=r,p=0,m={};for(let n=0;n<a.length;n++){let h=a[n];if(!h)continue;let{name:g,fn:_}=h,{x:v,y,data:b,reset:x}=await _({x:u,y:d,initialPlacement:r,placement:f,strategy:i,middlewareData:m,rects:l,platform:s,elements:{reference:e,floating:t}});u=v??u,d=y??d,m[g]={...m[g],...b},x&&p<50&&(p++,typeof x==`object`&&(x.placement&&(f=x.placement),x.rects&&(l=x.rects===!0?await o.getElementRects({reference:e,floating:t,strategy:i}):x.rects),{x:u,y:d}=je(l,f,c)),n=-1)}return{x:u,y:d,placement:f,strategy:i,middlewareData:m}},Pe=function(e){return e===void 0&&(e={}),{name:`flip`,options:e,async fn(t){var n;let{placement:r,middlewareData:i,rects:a,initialPlacement:o,platform:s,elements:c}=t,{mainAxis:l=!0,crossAxis:u=!0,fallbackPlacements:d,fallbackStrategy:f=`bestFit`,fallbackAxisSideDirection:p=`none`,flipAlignment:m=!0,...h}=pe(e,t);if((n=i.arrow)!=null&&n.alignmentOffset)return{};let g=V(r),_=H(o),v=V(o)===o,y=await(s.isRTL==null?void 0:s.isRTL(c.floating)),b=d||(v||!m?[De(o)]:ye(o)),x=p!==`none`;!d&&x&&b.push(...Ee(o,m,p,y));let S=[o,...b],C=await s.detectOverflow(t,h),w=[],T=i.flip?.overflows||[];if(l&&w.push(C[g]),u){let e=ve(r,a,y);w.push(C[e[0]],C[e[1]])}if(T=[...T,{placement:r,overflows:w}],!w.every(e=>e<=0)){let e=(i.flip?.index||0)+1,t=S[e];if(t&&(!(u===`alignment`&&_!==H(t))||T.every(e=>H(e.placement)===_?e.overflows[0]>0:!0)))return{data:{index:e,overflows:T},reset:{placement:t}};let n=T.filter(e=>e.overflows[0]<=0).sort((e,t)=>e.overflows[1]-t.overflows[1])[0]?.placement;if(!n)switch(f){case`bestFit`:{let e=T.filter(e=>{if(x){let t=H(e.placement);return t===_||t===`y`}return!0}).map(e=>[e.placement,e.overflows.filter(e=>e>0).reduce((e,t)=>e+t,0)]).sort((e,t)=>e[1]-t[1])[0]?.[0];e&&(n=e);break}case`initialPlacement`:n=o;break}if(r!==n)return{reset:{placement:n}}}return{}}}},Fe=new Set([`left`,`top`]);async function Ie(e,t){let{placement:n,platform:r,elements:i}=e,a=await(r.isRTL==null?void 0:r.isRTL(i.floating)),o=V(n),s=me(n),c=H(n)===`y`,l=Fe.has(o)?-1:1,u=a&&c?-1:1,d=pe(t,e),{mainAxis:f,crossAxis:p,alignmentAxis:m}=typeof d==`number`?{mainAxis:d,crossAxis:0,alignmentAxis:null}:{mainAxis:d.mainAxis||0,crossAxis:d.crossAxis||0,alignmentAxis:d.alignmentAxis};return s&&typeof m==`number`&&(p=s===`end`?m*-1:m),c?{x:p*u,y:f*l}:{x:f*l,y:p*u}}let Le=function(e){return e===void 0&&(e=0),{name:`offset`,options:e,async fn(t){var n;let{x:r,y:i,placement:a,middlewareData:o}=t,s=await Ie(t,e);return a===o.offset?.placement&&(n=o.arrow)!=null&&n.alignmentOffset?{}:{x:r+s.x,y:i+s.y,data:{...s,placement:a}}}}},Re=function(e){return e===void 0&&(e={}),{name:`shift`,options:e,async fn(t){let{x:n,y:r,placement:i,platform:a}=t,{mainAxis:o=!0,crossAxis:s=!1,limiter:c={fn:e=>{let{x:t,y:n}=e;return{x:t,y:n}}},...l}=pe(e,t),u={x:n,y:r},d=await a.detectOverflow(t,l),f=H(V(i)),p=he(f),m=u[p],h=u[f];if(o){let e=p===`y`?`top`:`left`,t=p===`y`?`bottom`:`right`,n=m+d[e],r=m-d[t];m=fe(n,m,r)}if(s){let e=f===`y`?`top`:`left`,t=f===`y`?`bottom`:`right`,n=h+d[e],r=h-d[t];h=fe(n,h,r)}let g=c.fn({...t,[p]:m,[f]:h});return{...g,data:{x:g.x-n,y:g.y-r,enabled:{[p]:o,[f]:s}}}}}};function ze(){return typeof window<`u`}function Be(e){return Ve(e)?(e.nodeName||``).toLowerCase():`#document`}function U(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function W(e){return((Ve(e)?e.ownerDocument:e.document)||window.document)?.documentElement}function Ve(e){return ze()?e instanceof Node||e instanceof U(e).Node:!1}function G(e){return ze()?e instanceof Element||e instanceof U(e).Element:!1}function K(e){return ze()?e instanceof HTMLElement||e instanceof U(e).HTMLElement:!1}function He(e){return!ze()||typeof ShadowRoot>`u`?!1:e instanceof ShadowRoot||e instanceof U(e).ShadowRoot}function Ue(e){let{overflow:t,overflowX:n,overflowY:r,display:i}=J(e);return/auto|scroll|overlay|hidden|clip/.test(t+r+n)&&i!==`inline`&&i!==`contents`}function We(e){return/^(table|td|th)$/.test(Be(e))}function Ge(e){try{if(e.matches(`:popover-open`))return!0}catch{}try{return e.matches(`:modal`)}catch{return!1}}let Ke=/transform|translate|scale|rotate|perspective|filter/,qe=/paint|layout|strict|content/,q=e=>!!e&&e!==`none`,Je;function Ye(e){let t=G(e)?J(e):e;return q(t.transform)||q(t.translate)||q(t.scale)||q(t.rotate)||q(t.perspective)||!Ze()&&(q(t.backdropFilter)||q(t.filter))||Ke.test(t.willChange||``)||qe.test(t.contain||``)}function Xe(e){let t=Y(e);for(;K(t)&&!Qe(t);){if(Ye(t))return t;if(Ge(t))return null;t=Y(t)}return null}function Ze(){return Je??=typeof CSS<`u`&&CSS.supports&&CSS.supports(`-webkit-backdrop-filter`,`none`),Je}function Qe(e){return/^(html|body|#document)$/.test(Be(e))}function J(e){return U(e).getComputedStyle(e)}function $e(e){return G(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function Y(e){if(Be(e)===`html`)return e;let t=e.assignedSlot||e.parentNode||He(e)&&e.host||W(e);return He(t)?t.host:t}function et(e){let t=Y(e);return Qe(t)?e.ownerDocument?e.ownerDocument.body:e.body:K(t)&&Ue(t)?t:et(t)}function tt(e,t,n){t===void 0&&(t=[]),n===void 0&&(n=!0);let r=et(e),i=r===e.ownerDocument?.body,a=U(r);if(i){let e=nt(a);return t.concat(a,a.visualViewport||[],Ue(r)?r:[],e&&n?tt(e):[])}else return t.concat(r,tt(r,[],n))}function nt(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}function rt(e){let t=J(e),n=parseFloat(t.width)||0,r=parseFloat(t.height)||0,i=K(e),a=i?e.offsetWidth:n,o=i?e.offsetHeight:r,s=le(n)!==a||le(r)!==o;return s&&(n=a,r=o),{width:n,height:r,$:s}}function it(e){return G(e)?e:e.contextElement}function at(e){let t=it(e);if(!K(t))return B(1);let n=t.getBoundingClientRect(),{width:r,height:i,$:a}=rt(t),o=(a?le(n.width):n.width)/r,s=(a?le(n.height):n.height)/i;return(!o||!Number.isFinite(o))&&(o=1),(!s||!Number.isFinite(s))&&(s=1),{x:o,y:s}}let ot=B(0);function st(e){let t=U(e);return!Ze()||!t.visualViewport?ot:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function ct(e,t,n){return t===void 0&&(t=!1),!n||t&&n!==U(e)?!1:t}function lt(e,t,n,r){t===void 0&&(t=!1),n===void 0&&(n=!1);let i=e.getBoundingClientRect(),a=it(e),o=B(1);t&&(r?G(r)&&(o=at(r)):o=at(e));let s=ct(a,n,r)?st(a):B(0),c=(i.left+s.x)/o.x,l=(i.top+s.y)/o.y,u=i.width/o.x,d=i.height/o.y;if(a){let e=U(a),t=r&&G(r)?U(r):r,n=e,i=nt(n);for(;i&&r&&t!==n;){let e=at(i),t=i.getBoundingClientRect(),r=J(i),a=t.left+(i.clientLeft+parseFloat(r.paddingLeft))*e.x,o=t.top+(i.clientTop+parseFloat(r.paddingTop))*e.y;c*=e.x,l*=e.y,u*=e.x,d*=e.y,c+=a,l+=o,n=U(i),i=nt(n)}}return Ae({width:u,height:d,x:c,y:l})}function ut(e,t){let n=$e(e).scrollLeft;return t?t.left+n:lt(W(e)).left+n}function dt(e,t){let n=e.getBoundingClientRect();return{x:n.left+t.scrollLeft-ut(e,n),y:n.top+t.scrollTop}}function ft(e){let{elements:t,rect:n,offsetParent:r,strategy:i}=e,a=i===`fixed`,o=W(r),s=t?Ge(t.floating):!1;if(r===o||s&&a)return n;let c={scrollLeft:0,scrollTop:0},l=B(1),u=B(0),d=K(r);if((d||!d&&!a)&&((Be(r)!==`body`||Ue(o))&&(c=$e(r)),d)){let e=lt(r);l=at(r),u.x=e.x+r.clientLeft,u.y=e.y+r.clientTop}let f=o&&!d&&!a?dt(o,c):B(0);return{width:n.width*l.x,height:n.height*l.y,x:n.x*l.x-c.scrollLeft*l.x+u.x+f.x,y:n.y*l.y-c.scrollTop*l.y+u.y+f.y}}function pt(e){return Array.from(e.getClientRects())}function mt(e){let t=W(e),n=$e(e),r=e.ownerDocument.body,i=z(t.scrollWidth,t.clientWidth,r.scrollWidth,r.clientWidth),a=z(t.scrollHeight,t.clientHeight,r.scrollHeight,r.clientHeight),o=-n.scrollLeft+ut(e),s=-n.scrollTop;return J(r).direction===`rtl`&&(o+=z(t.clientWidth,r.clientWidth)-i),{width:i,height:a,x:o,y:s}}function ht(e,t){let n=U(e),r=W(e),i=n.visualViewport,a=r.clientWidth,o=r.clientHeight,s=0,c=0;if(i){a=i.width,o=i.height;let e=Ze();(!e||e&&t===`fixed`)&&(s=i.offsetLeft,c=i.offsetTop)}let l=ut(r);if(l<=0){let e=r.ownerDocument,t=e.body,n=getComputedStyle(t),i=e.compatMode===`CSS1Compat`&&parseFloat(n.marginLeft)+parseFloat(n.marginRight)||0,o=Math.abs(r.clientWidth-t.clientWidth-i);o<=25&&(a-=o)}else l<=25&&(a+=l);return{width:a,height:o,x:s,y:c}}function gt(e,t){let n=lt(e,!0,t===`fixed`),r=n.top+e.clientTop,i=n.left+e.clientLeft,a=K(e)?at(e):B(1);return{width:e.clientWidth*a.x,height:e.clientHeight*a.y,x:i*a.x,y:r*a.y}}function _t(e,t,n){let r;if(t===`viewport`)r=ht(e,n);else if(t===`document`)r=mt(W(e));else if(G(t))r=gt(t,n);else{let n=st(e);r={x:t.x-n.x,y:t.y-n.y,width:t.width,height:t.height}}return Ae(r)}function vt(e,t){let n=Y(e);return n===t||!G(n)||Qe(n)?!1:J(n).position===`fixed`||vt(n,t)}function yt(e,t){let n=t.get(e);if(n)return n;let r=tt(e,[],!1).filter(e=>G(e)&&Be(e)!==`body`),i=null,a=J(e).position===`fixed`,o=a?Y(e):e;for(;G(o)&&!Qe(o);){let t=J(o),n=Ye(o);!n&&t.position===`fixed`&&(i=null),(a?!n&&!i:!n&&t.position===`static`&&i&&(i.position===`absolute`||i.position===`fixed`)||Ue(o)&&!n&&vt(e,o))?r=r.filter(e=>e!==o):i=t,o=Y(o)}return t.set(e,r),r}function bt(e){let{element:t,boundary:n,rootBoundary:r,strategy:i}=e,a=[...n===`clippingAncestors`?Ge(t)?[]:yt(t,this._c):[].concat(n),r],o=_t(t,a[0],i),s=o.top,c=o.right,l=o.bottom,u=o.left;for(let e=1;e<a.length;e++){let n=_t(t,a[e],i);s=z(n.top,s),c=ce(n.right,c),l=ce(n.bottom,l),u=z(n.left,u)}return{width:c-u,height:l-s,x:u,y:s}}function xt(e){let{width:t,height:n}=rt(e);return{width:t,height:n}}function St(e,t,n){let r=K(t),i=W(t),a=n===`fixed`,o=lt(e,!0,a,t),s={scrollLeft:0,scrollTop:0},c=B(0);function l(){c.x=ut(i)}if(r||!r&&!a)if((Be(t)!==`body`||Ue(i))&&(s=$e(t)),r){let e=lt(t,!0,a,t);c.x=e.x+t.clientLeft,c.y=e.y+t.clientTop}else i&&l();a&&!r&&i&&l();let u=i&&!r&&!a?dt(i,s):B(0);return{x:o.left+s.scrollLeft-c.x-u.x,y:o.top+s.scrollTop-c.y-u.y,width:o.width,height:o.height}}function Ct(e){return J(e).position===`static`}function wt(e,t){if(!K(e)||J(e).position===`fixed`)return null;if(t)return t(e);let n=e.offsetParent;return W(e)===n&&(n=n.ownerDocument.body),n}function Tt(e,t){let n=U(e);if(Ge(e))return n;if(!K(e)){let t=Y(e);for(;t&&!Qe(t);){if(G(t)&&!Ct(t))return t;t=Y(t)}return n}let r=wt(e,t);for(;r&&We(r)&&Ct(r);)r=wt(r,t);return r&&Qe(r)&&Ct(r)&&!Ye(r)?n:r||Xe(e)||n}let Et=async function(e){let t=this.getOffsetParent||Tt,n=this.getDimensions,r=await n(e.floating);return{reference:St(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:r.width,height:r.height}}};function Dt(e){return J(e).direction===`rtl`}let Ot={convertOffsetParentRelativeRectToViewportRelativeRect:ft,getDocumentElement:W,getClippingRect:bt,getOffsetParent:Tt,getElementRects:Et,getClientRects:pt,getDimensions:xt,getScale:at,isElement:G,isRTL:Dt};function kt(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function At(e,t){let n=null,r,i=W(e);function a(){var e;clearTimeout(r),(e=n)==null||e.disconnect(),n=null}function o(s,c){s===void 0&&(s=!1),c===void 0&&(c=1),a();let l=e.getBoundingClientRect(),{left:u,top:d,width:f,height:p}=l;if(s||t(),!f||!p)return;let m=ue(d),h=ue(i.clientWidth-(u+f)),g=ue(i.clientHeight-(d+p)),_=ue(u),v={rootMargin:-m+`px `+-h+`px `+-g+`px `+-_+`px`,threshold:z(0,ce(1,c))||1},y=!0;function b(t){let n=t[0].intersectionRatio;if(n!==c){if(!y)return o();n?o(!1,n):r=setTimeout(()=>{o(!1,1e-7)},1e3)}n===1&&!kt(l,e.getBoundingClientRect())&&o(),y=!1}try{n=new IntersectionObserver(b,{...v,root:i.ownerDocument})}catch{n=new IntersectionObserver(b,v)}n.observe(e)}return o(!0),a}function jt(e,t,n,r){r===void 0&&(r={});let{ancestorScroll:i=!0,ancestorResize:a=!0,elementResize:o=typeof ResizeObserver==`function`,layoutShift:s=typeof IntersectionObserver==`function`,animationFrame:c=!1}=r,l=it(e),u=i||a?[...l?tt(l):[],...t?tt(t):[]]:[];u.forEach(e=>{i&&e.addEventListener(`scroll`,n,{passive:!0}),a&&e.addEventListener(`resize`,n)});let d=l&&s?At(l,n):null,f=-1,p=null;o&&(p=new ResizeObserver(e=>{let[r]=e;r&&r.target===l&&p&&t&&(p.unobserve(t),cancelAnimationFrame(f),f=requestAnimationFrame(()=>{var e;(e=p)==null||e.observe(t)})),n()}),l&&!c&&p.observe(l),t&&p.observe(t));let m,h=c?lt(e):null;c&&g();function g(){let t=lt(e);h&&!kt(h,t)&&n(),h=t,m=requestAnimationFrame(g)}return n(),()=>{var e;u.forEach(e=>{i&&e.removeEventListener(`scroll`,n),a&&e.removeEventListener(`resize`,n)}),d?.(),(e=p)==null||e.disconnect(),p=null,c&&cancelAnimationFrame(m)}}let Mt=Le,Nt=Re,Pt=Pe,Ft=(e,t,n)=>{let r=new Map,i={platform:Ot,...n},a={...i.platform,_c:r};return Ne(e,t,{...i,platform:a})};function It(e,t){return jt(e,t,()=>{Ft(e,t,{strategy:`fixed`,placement:`bottom`,middleware:[Mt(12),Pt(),Nt({padding:8,crossAxis:!0})]}).then(({x:e,y:n})=>{t.style.left=`${e}px`,t.style.top=`${n}px`})})}function X(e,t,n){let r=e.createElement(`button`);return r.type=`button`,r.className=`action action-${n}`,r.textContent=t,r}function Lt(e,t,n,{onSubmit:r,onClose:i}){let a=e.createElement(`div`);a.className=`popover`,a.setAttribute(`part`,`popover`);let o=e.createElement(`div`),s=e.createElement(`textarea`);s.className=`textarea`,s.setAttribute(`part`,`textarea`),s.placeholder=n.textareaPlaceholder,s.setAttribute(`aria-label`,n.textareaPlaceholder);let c=e.createElement(`div`);c.className=`actions`;let l=X(e,n.cancelButton,`secondary`),u=X(e,n.submitButton,`primary`);c.append(l,u),o.append(s,c);let d=e.createElement(`div`);d.setAttribute(`role`,`alert`);let f=e.createElement(`p`);f.className=`error-message`;let p=e.createElement(`div`);p.className=`actions actions-start`;let m=X(e,n.retryButton,`primary`),h=X(e,n.cancelButton,`secondary`);p.append(m,h),d.append(f,p),a.append(o,d);let g=null,_=null,v=!1,y=!1;function b(){let e=s.value.trim()===``;s.disabled=v,l.disabled=v,u.disabled=v||e,u.setAttribute(`aria-busy`,String(v))}function x(e){o.hidden=e!==null,d.hidden=e===null,f.textContent=e??``}function S(){g?.(),g=null,_!==null&&clearTimeout(_),_=null,a.remove(),a.classList.remove(`fading`),y=!1,v=!1}function C(){y&&(S(),i())}async function w(){let e=s.value.trim();if(!(!e||v)){v=!0,x(null),b();try{await r(e)}catch(e){if(!y)return;v=!1,b(),x(e instanceof Error?e.message:n.errorMessage),m.focus();return}y&&(g?.(),g=null,a.classList.add(`fading`),_=setTimeout(C,200))}}return s.addEventListener(`input`,b),l.addEventListener(`click`,C),h.addEventListener(`click`,C),u.addEventListener(`click`,()=>void w()),m.addEventListener(`click`,()=>void w()),a.addEventListener(`keydown`,e=>{e.key===`Escape`&&C()}),{open(e){S(),y=!0,s.value=``,x(null),b(),t.appendChild(a),g=It(e,a),s.focus()},close:S}}function Rt(e,t,n){return Math.min(Math.max(e,t),n)}function zt(e,t){return e.width<=0||e.height<=0?null:{x:Rt((t.x-e.left)/e.width,0,1),y:Rt((t.y-e.top)/e.height,0,1)}}function Bt(e){let t=e.ownerDocument.defaultView;return t&&e instanceof t.HTMLElement?t.getComputedStyle(e).position:`static`}function Vt(e,t=Bt){let n=e.ownerDocument.documentElement;for(let r=e;r&&r!==n;r=r.parentElement){let e=t(r);if(e===`fixed`||e===`sticky`)return e}return`normal`}function Ht(e,t,n){return{mode:e===`normal`?`document`:`viewport`,targetKind:e,documentPoint:{x:t.x+n.x,y:t.y+n.y},viewportPoint:t}}function Ut(e){return e&&typeof e==`object`?e:null}function Wt(e){if(!e||typeof e!=`object`)return;let t=e;return typeof t.x==`number`&&typeof t.y==`number`?{x:t.x,y:t.y}:void 0}function Gt(e){return e===`normal`||e===`fixed`||e===`sticky`?e:void 0}function Kt(e){let t=Ut(e)?.pinAnchor,n=Wt(t);return n?{x:Rt(n.x,0,1),y:Rt(n.y,0,1)}:null}function qt(e){let t=Ut(e)?.pinPlacement;if(!t||typeof t!=`object`)return null;let n=t,r=n.mode;return r!==`document`&&r!==`viewport`?null:{mode:r,documentPoint:Wt(n.documentPoint),viewportPoint:Wt(n.viewportPoint),targetKind:Gt(n.targetKind)}}function Jt(e,t){return e+280>t&&e>t/2?`left`:`right`}function Yt(e,{rect:t,readTargetKind:n},r){if(t.width===0&&t.height===0)return null;let i=Kt(e),a=qt(e),o=a?.targetKind??n(),s=a?.mode??(o===`normal`?`document`:`viewport`),c=i?t.left+t.width*i.x:t.left+t.width,l=i?t.top+t.height*i.y:t.top,u=Rt(c,14/2,r.width-14/2),d=Jt(u,r.width),f=l;return!i&&f+24/2>r.height&&(f=t.top+t.height-24/2),s===`viewport`&&(f=Rt(f,24/2,r.height-24/2)),s===`document`?{mode:s,top:f+r.scrollY,left:u+r.scrollX,side:d}:{mode:s,top:f,left:u,side:d}}function Xt(e,t,n){if(t)return Yt(e.metadata,t,n);if(Ut(e.metadata)?.selectors||e.clickX==null||e.clickY==null)return null;let r=qt(e.metadata);return r?.mode===`document`&&r.documentPoint?{mode:`document`,top:r.documentPoint.y,left:r.documentPoint.x,side:Jt(r.documentPoint.x-n.scrollX,n.width)}:{mode:`viewport`,top:e.clickY,left:e.clickX,side:Jt(e.clickX,n.width)}}let Zt=[100,300,600,1200,2500];function Qt(e){return t[e]??t.new}function $t(e){let t=[...e].sort((e,t)=>e.createdAt.localeCompare(t.createdAt));return new Map(t.map((e,t)=>[e.id,t+1]))}function en(e){let t=e.metadata?.selectors;return!e.selector&&!t?null:w(e.selector,t)}function tn(e,t){if(!t){e.hidden=!0;return}let n=t.getBoundingClientRect();Object.assign(e.style,{top:`${n.top}px`,left:`${n.left}px`,width:`${n.width}px`,height:`${n.height}px`}),e.hidden=!1}function nn(e,t,n,r,i){let a=e.createElement(`div`);a.className=`pins`,t.appendChild(a);let o=[],s=null,c=[],l=null;function u(){let e={width:window.innerWidth,height:window.innerHeight,scrollX:window.scrollX,scrollY:window.scrollY};for(let{item:t,element:n}of o){let r=en(t),i=Xt(t,r&&{rect:r.getBoundingClientRect(),readTargetKind:()=>Vt(r)},e);n.hidden=i===null,i&&(n.dataset.ffPinMode=i.mode,n.dataset.ffPinSide=i.side,n.style.position=i.mode===`document`?`absolute`:`fixed`,n.style.top=`${i.top}px`,n.style.left=`${i.left}px`)}}function d(){c.forEach(clearTimeout),c=[],l!==null&&window.cancelAnimationFrame(l),l=null}function f(e){return o.find(({element:t})=>t===e)?.item??null}function p(){tn(r,s?en(s):null)}function m(){let t=e.createElement(`button`);t.type=`button`,t.className=`pin`,t.setAttribute(`part`,`pin`);let n=e.createElement(`span`);n.className=`pin-dot`;let a=e.createElement(`span`);a.className=`pin-label`;let o=e.createElement(`span`);o.className=`pin-number`;let s=e.createElement(`span`);return s.className=`pin-excerpt`,a.append(o,s),t.append(n,a),t.addEventListener(`mouseenter`,()=>{let e=f(t);e&&tn(r,en(e))}),t.addEventListener(`mouseleave`,p),t.addEventListener(`click`,()=>{let e=f(t);e&&i(e,t)}),t}function h(e,t,r=0){e.dataset.ffPinId=t.id,e.style.setProperty(`--ff-pin-color`,Qt(t.status));let[i,a]=e.querySelectorAll(`.pin-number, .pin-excerpt`);return i&&(i.textContent=`#${r}`),a&&(a.textContent=t.comment),e.setAttribute(`aria-label`,n.pinAriaLabel(t.comment.slice(0,50))),e.classList.toggle(`pin-active`,t.id===s?.id),e}let g=new AbortController;window.addEventListener(`resize`,u,{passive:!0,signal:g.signal}),window.addEventListener(`load`,u,{signal:g.signal}),window.addEventListener(`scroll`,()=>{s&&p()},{passive:!0,signal:g.signal});let _=new MutationObserver(u);return _.observe(e.body,{childList:!0}),{render(e){d();let t=new Map(o.map(({item:e,element:t})=>[e.id,t])),n=$t(e);o=e.map(e=>({item:e,element:h(t.get(e.id)??m(),e,n.get(e.id))})),a.replaceChildren(...o.map(({element:e})=>e)),p(),u(),l=window.requestAnimationFrame(u),c=Zt.map(e=>setTimeout(u,e))},pinOf(e){return o.find(({item:t})=>t.id===e)?.element??null},setShown(e){a.hidden=!e,e||tn(r,null)},setActive(e){s=e;for(let t of o)t.element.classList.toggle(`pin-active`,t.item.id===e?.id);p()},destroy(){d(),g.abort(),_.disconnect(),a.remove()}}}function rn(e,t){return t?e:e.filter(e=>e.status!==`resolved`&&e.status!==`closed`)}function an(e){try{let{pathname:t,search:n}=new URL(e);return`${t}${n}`}catch{return e}}function on(e,{labels:t,position:n,branding:r},{onSelect:i}){let a=e.createElement(`div`);a.className=`list`,a.setAttribute(`part`,`list`),a.setAttribute(`role`,`region`),a.setAttribute(`aria-label`,t.feedbackListTitle),a.dataset.from=n.includes(`right`)?`right`:`left`,a.hidden=!0;let o=e.createElement(`div`);o.className=`list-header`;let s=e.createElement(`span`);s.className=`list-title`,s.textContent=t.feedbackListTitle;let c=e.createElement(`button`);c.type=`button`,c.className=`list-toggle`,o.append(s,c);let l=e.createElement(`ul`);l.className=`list-rows`;let u=e.createElement(`p`);if(u.className=`list-empty`,u.textContent=t.emptyList,a.append(o,l,u),r){let n=e.createElement(`div`);n.className=`list-footer`;let r=e.createElement(`a`);r.href=`https://faster-fixes.com?ref=widget`,r.target=`_blank`,r.rel=`noopener noreferrer`,r.textContent=t.brandingLink,n.appendChild(r),a.appendChild(n)}let d=[],f=!1,p=!1,m=null;function h(t){let n=e.createElement(`li`),r=e.createElement(`button`);r.type=`button`,r.className=`list-item`,r.setAttribute(`part`,`list-item`),r.dataset.ffFeedbackId=t.id;let a=e.createElement(`span`);a.className=`status-dot`,a.style.backgroundColor=Qt(t.status),a.dataset.status=t.status;let o=e.createElement(`span`);o.className=`list-item-text`;let s=e.createElement(`span`);s.className=`list-item-comment`,s.textContent=t.comment;let c=e.createElement(`span`);return c.className=`list-item-page`,c.textContent=an(t.pageUrl),o.append(s,c),r.append(a,o),r.addEventListener(`click`,()=>i(t)),n.appendChild(r),n}function g(){c.textContent=f?t.hideResolved:t.showResolved,c.setAttribute(`aria-pressed`,String(f));let e=rn(d,f);l.replaceChildren(...e.map(h)),l.hidden=e.length===0,u.hidden=e.length>0}function _(){m!==null&&clearTimeout(m),m=null}function v(){_(),p=!1,a.hidden=!0,a.classList.remove(`closing`)}return c.addEventListener(`click`,()=>{f=!f,g()}),g(),{element:a,setOpen(e){e!==p&&(_(),p=e,a.classList.toggle(`closing`,!e),e?a.hidden=!1:m=setTimeout(v,150))},close:v,get isOpen(){return p},render(e){d=e,g()}}}function sn({comment:e,element:t,click:n,diagnosticTrail:r}){let i=C(t),a={...M(t,i.strategies)},o=zt(t.getBoundingClientRect(),n);return o&&(a.pinAnchor=o,a.pinPlacement=Ht(Vt(t),n,{x:window.scrollX,y:window.scrollY})),{comment:e,pageUrl:window.location.href,selector:i.best,clickX:n.x,clickY:n.y,metadata:a,diagnosticTrail:r,...N()}}function cn(e){e.hasAttribute(`inert`)&&e.removeAttribute(`inert`),e.getAttribute(`aria-hidden`)===`true`&&e.removeAttribute(`aria-hidden`)}function ln(e,t){let n=e.ownerDocument.defaultView??window,r=new AbortController,{signal:i}=r,a=t=>{t.target instanceof Node&&e.contains(t.target)&&t.stopPropagation()};for(let e of[`focusin`,`pointerdown`,`mousedown`])n.addEventListener(e,a,{capture:!0,signal:i});n.addEventListener(`focusout`,t=>{let{relatedTarget:n}=t;n instanceof Node&&e.contains(n)&&t.stopPropagation()},{capture:!0,signal:i});let o=!1;t.addEventListener(`focusout`,e=>{if(o)return;let{target:r,relatedTarget:i}=e;!(r instanceof HTMLElement)||!r.matches(`textarea, input, [contenteditable]`)||i instanceof Node&&t.contains(i)||(o=!0,n.requestAnimationFrame(()=>{o=!1,r.isConnected&&r.offsetParent!==null&&r.focus()}))},{signal:i});let s=new MutationObserver(()=>cn(e));return s.observe(e,{attributes:!0,attributeFilter:[`inert`,`aria-hidden`]}),cn(e),()=>{r.abort(),s.disconnect()}}let un=`ff_pending_feedback`;function dn(e){return e.startsWith(`https://`)||e.startsWith(`http://`)}function fn(e,t){try{e().setItem(un,t)}catch{}}function pn(e){try{let t=e(),n=t.getItem(un);return n!==null&&t.removeItem(un),n}catch{return null}}function mn(){let e=new URL(window.location.href);e.searchParams.has(`ff_token`)&&(e.searchParams.delete(i),window.history.replaceState(window.history.state,``,e.toString()))}function hn(e){mn();let t=window.location.href;function n(){mn();let n=window.location.href;n!==t&&(t=n,e(n))}window.addEventListener(`popstate`,n);let r=setInterval(n,500);return()=>{window.removeEventListener(`popstate`,n),clearInterval(r)}}let gn=`http://www.w3.org/2000/svg`,_n={message:[[`path`,{d:`M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z`}]],eye:[[`path`,{d:`M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z`}],[`circle`,{cx:`12`,cy:`12`,r:`3`}]],eyeOff:[[`path`,{d:`M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94`}],[`path`,{d:`M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19`}],[`line`,{x1:`1`,y1:`1`,x2:`23`,y2:`23`}],[`path`,{d:`M14.12 14.12a3 3 0 1 1-4.24-4.24`}]],list:[[`line`,{x1:`8`,y1:`6`,x2:`21`,y2:`6`}],[`line`,{x1:`8`,y1:`12`,x2:`21`,y2:`12`}],[`line`,{x1:`8`,y1:`18`,x2:`21`,y2:`18`}],[`line`,{x1:`3`,y1:`6`,x2:`3.01`,y2:`6`}],[`line`,{x1:`3`,y1:`12`,x2:`3.01`,y2:`12`}],[`line`,{x1:`3`,y1:`18`,x2:`3.01`,y2:`18`}]],close:[[`line`,{x1:`18`,y1:`6`,x2:`6`,y2:`18`}],[`line`,{x1:`6`,y1:`6`,x2:`18`,y2:`18`}]]};function vn(e,t,n,{filled:r=!1}={}){let i=e.createElementNS(gn,`svg`);for(let[e,t]of Object.entries({width:String(n),height:String(n),viewBox:`0 0 24 24`,fill:r?`currentColor`:`none`,stroke:r?`none`:`currentColor`,"stroke-width":`2`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"aria-hidden":`true`}))i.setAttribute(e,t);for(let[n,r]of _n[t]){let t=e.createElementNS(gn,n);for(let[e,n]of Object.entries(r))t.setAttribute(e,n);i.appendChild(t)}return i}function yn(e,t,n,{onSave:r,onDelete:i,onClose:a}){let o=e.createElement(`div`);o.className=`popover`,o.setAttribute(`part`,`popover`),o.dataset.ffPinPopover=``;let s=e.createElement(`div`);s.className=`popover-header`;let c=e.createElement(`span`);c.className=`status-dot`;let l=e.createElement(`span`);l.className=`reviewer`;let u=e.createElement(`button`);u.type=`button`,u.className=`icon-action`,u.setAttribute(`aria-label`,n.closeButton),u.appendChild(vn(e,`close`,14));let d=e.createElement(`div`);d.className=`popover-meta`,d.append(c,l),s.append(d,u);let f=e.createElement(`p`);f.className=`error-message`,f.setAttribute(`role`,`alert`);let p=e.createElement(`div`),m=e.createElement(`p`);m.className=`comment`;let h=e.createElement(`div`);h.className=`actions actions-start`;let g=X(e,n.editButton,`secondary`),_=X(e,n.deleteButton,`secondary`);_.classList.add(`action-destructive`),h.append(g,_),p.append(m,h);let v=e.createElement(`div`),y=e.createElement(`textarea`);y.className=`textarea`,y.setAttribute(`part`,`textarea`),y.setAttribute(`aria-label`,n.textareaPlaceholder);let b=e.createElement(`div`);b.className=`actions`;let x=X(e,n.cancelButton,`secondary`),S=X(e,n.saveButton,`primary`);b.append(x,S),v.append(y,b);let C=e.createElement(`div`),w=e.createElement(`p`);w.className=`comment`,w.textContent=n.deleteConfirm;let T=e.createElement(`div`);T.className=`actions actions-start`;let E=X(e,n.cancelButton,`secondary`),D=X(e,n.deleteButton,`danger`);T.append(E,D),C.append(w,T),o.append(s,f,p,v,C);let O=null,k=null,A=`view`,j=!1,M=!1,N=null,P=null,ee=null,F=null;function I(){O&&(c.style.backgroundColor=Qt(O.status),c.dataset.status=O.status,l.textContent=O.reviewer.name,m.textContent=O.comment,p.hidden=A!==`view`,v.hidden=A!==`edit`,C.hidden=A!==`confirm-delete`,f.hidden=N===null,f.textContent=N??``,y.disabled=j,x.disabled=j,S.disabled=j||y.value.trim()===``,S.setAttribute(`aria-busy`,String(j&&A===`edit`)),E.disabled=j,D.disabled=j,D.setAttribute(`aria-busy`,String(j&&A===`confirm-delete`)))}function L(e){A=e,N=null,I()}function te(){k&&(P=It(k,o))}function ne(){P?.(),P=null}function R(){ne(),F?.abort(),F=null,ee!==null&&clearTimeout(ee),ee=null,o.classList.remove(`fading`),o.remove(),O=null,k=null,j=!1,M=!1,N=null}function re(){!O||M||(ne(),F?.abort(),F=null,M=!0,o.classList.add(`fading`),ee=setTimeout(R,200),a())}async function ie(e){let t=O;if(!(!t||j)){j=!0,N=null,I();try{await e(t)}catch(e){if(O!==t)return;j=!1,N=e instanceof Error?e.message:n.errorMessage,I(),P||te();return}O===t&&(j=!1,re())}}function oe(){let e=y.value.trim();e&&ie(t=>r(t,e))}function se(){ne(),ie(i)}return u.addEventListener(`click`,re),g.addEventListener(`click`,()=>{y.value=O?.comment??``,L(`edit`),y.focus()}),_.addEventListener(`click`,()=>{L(`confirm-delete`),E.focus()}),x.addEventListener(`click`,()=>{L(`view`),g.focus()}),E.addEventListener(`click`,()=>{L(`view`),_.focus()}),S.addEventListener(`click`,oe),D.addEventListener(`click`,se),y.addEventListener(`input`,I),o.addEventListener(`keydown`,e=>{if(e.key!==`Escape`||j)return;let t=k;re(),t?.focus()}),{open(n,r){R(),O=n,k=r,L(`view`),t.appendChild(o),te(),F=new AbortController,e.addEventListener(`mousedown`,e=>{!ae(e)&&!j&&re()},{capture:!0,signal:F.signal}),g.focus()},dismiss:re,sync(e){if(!O||j||M)return;let t=O,n=e.find(e=>e.id===t.id);if(!n){R(),a();return}O=n,I()},close:R,get itemId(){return M?null:O?.id??null}}}let Z=`20px`,bn={"bottom-right":{bottom:Z,right:Z},"bottom-left":{bottom:Z,left:Z},"top-right":{top:Z,right:Z},"top-left":{top:Z,left:Z},"middle-right":{top:`50%`,right:Z,transform:`translateY(-50%)`},"middle-left":{top:`50%`,left:Z,transform:`translateY(-50%)`}};function xn(e){return{...bn[e]}}function Sn(e,t){return e[13]=1,e[14]=t>>8,e[15]=t&255,e[16]=t>>8,e[17]=t&255,e}let Cn;function wn(){let e=new Int32Array(256);for(let t=0;t<256;t++){let n=t;for(let e=0;e<8;e++)n=n&1?3988292384^n>>>1:n>>>1;e[t]=n}return e}function Tn(e){let t=-1;Cn||=wn();for(let n=0;n<e.length;n++)t=Cn[(t^e[n])&255]^t>>>8;return t^-1}function En(e){let t=e.length-1;for(let n=t;n>=4;n--)if(e[n-4]===9&&e[n-3]===112&&e[n-2]===72&&e[n-1]===89&&e[n]===115)return n-3;return 0}function Dn(e,t,n=!1){let r=new Uint8Array(13);t*=39.3701,r[0]=112,r[1]=72,r[2]=89,r[3]=115,r[4]=t>>>24,r[5]=t>>>16,r[6]=t>>>8,r[7]=t&255,r[8]=r[4],r[9]=r[5],r[10]=r[6],r[11]=r[7],r[12]=1;let i=Tn(r),a=new Uint8Array(4);if(a[0]=i>>>24,a[1]=i>>>16,a[2]=i>>>8,a[3]=i&255,n){let t=En(e);return e.set(r,t),e.set(a,t+13),e}else{let t=new Uint8Array(4);t[0]=0,t[1]=0,t[2]=0,t[3]=9;let n=new Uint8Array(54);return n.set(e,0),n.set(t,33),n.set(r,37),n.set(a,50),n}}let On=`[modern-screenshot]`,Q=typeof window<`u`,kn=Q&&`Worker`in window,An=Q&&`atob`in window;Q&&`btoa`in window;let jn=Q?window.navigator?.userAgent:``,Mn=jn.includes(`Chrome`),Nn=jn.includes(`AppleWebKit`)&&!Mn,Pn=jn.includes(`Firefox`),Fn=e=>e&&`__CONTEXT__`in e,In=e=>e.constructor.name===`CSSFontFaceRule`,Ln=e=>e.constructor.name===`CSSImportRule`,Rn=e=>e.constructor.name===`CSSLayerBlockRule`,$=e=>e.nodeType===1,zn=e=>typeof e.className==`object`,Bn=e=>e.tagName===`image`,Vn=e=>e.tagName===`use`,Hn=e=>$(e)&&e.style!==void 0&&!zn(e),Un=e=>e.nodeType===8,Wn=e=>e.nodeType===3,Gn=e=>e.tagName===`IMG`,Kn=e=>e.tagName===`VIDEO`,qn=e=>e.tagName===`CANVAS`,Jn=e=>e.tagName===`TEXTAREA`,Yn=e=>e.tagName===`INPUT`,Xn=e=>e.tagName===`STYLE`,Zn=e=>e.tagName===`SCRIPT`,Qn=e=>e.tagName===`SELECT`,$n=e=>e.tagName===`SLOT`,er=e=>e.tagName===`IFRAME`,tr=(...e)=>console.warn(On,...e);function nr(e){let t=e?.createElement?.(`canvas`);return t&&(t.height=t.width=1),!!t&&`toDataURL`in t&&!!t.toDataURL(`image/webp`).includes(`image/webp`)}let rr=e=>e.startsWith(`data:`);function ir(e,t){if(e.match(/^[a-z]+:\/\//i))return e;if(Q&&e.match(/^\/\//))return window.location.protocol+e;if(e.match(/^[a-z]+:/i)||!Q)return e;let n=ar().implementation.createHTMLDocument(),r=n.createElement(`base`),i=n.createElement(`a`);return n.head.appendChild(r),n.body.appendChild(i),t&&(r.href=t),i.href=e,i.href}function ar(e){return(e&&$(e)?e?.ownerDocument:e)??window.document}let or=`http://www.w3.org/2000/svg`;function sr(e,t,n){let r=ar(n).createElementNS(or,`svg`);return r.setAttributeNS(null,`width`,e.toString()),r.setAttributeNS(null,`height`,t.toString()),r.setAttributeNS(null,`viewBox`,`0 0 ${e} ${t}`),r}function cr(e,t){let n=new XMLSerializer().serializeToString(e);return t&&(n=n.replace(/[\u0000-\u0008\v\f\u000E-\u001F\uD800-\uDFFF\uFFFE\uFFFF]/gu,``)),`data:image/svg+xml;charset=utf-8,${encodeURIComponent(n)}`}async function lr(e,t=`image/png`,n=1){try{return await new Promise((r,i)=>{e.toBlob(e=>{e?r(e):i(Error(`Blob is null`))},t,n)})}catch(r){if(An)return ur(e.toDataURL(t,n));throw r}}function ur(e){let[t,n]=e.split(`,`),r=t.match(/data:(.+);/)?.[1]??void 0,i=window.atob(n),a=i.length,o=new Uint8Array(a);for(let e=0;e<a;e+=1)o[e]=i.charCodeAt(e);return new Blob([o],{type:r})}function dr(e,t){return new Promise((n,r)=>{let i=new FileReader;i.onload=()=>n(i.result),i.onerror=()=>r(i.error),i.onabort=()=>r(Error(`Failed read blob to ${t}`)),t===`dataUrl`?i.readAsDataURL(e):t===`arrayBuffer`&&i.readAsArrayBuffer(e)})}let fr=e=>dr(e,`dataUrl`),pr=e=>dr(e,`arrayBuffer`);function mr(e,t){let n=ar(t).createElement(`img`);return n.decoding=`sync`,n.loading=`eager`,n.src=e,n}function hr(e,t){return new Promise(n=>{let{timeout:r,ownerDocument:i,onError:a,onWarn:o}=t??{},s=typeof e==`string`?mr(e,ar(i)):e,c=null,l=null;function u(){n(s),c&&clearTimeout(c),l?.()}if(r&&(c=setTimeout(u,r)),Kn(s)){let e=s.currentSrc||s.src;if(!e)return s.poster?hr(s.poster,t).then(n):u();if(s.readyState>=2)return u();let r=u,i=t=>{o?.(`Failed video load`,e,t),a?.(t),u()};l=()=>{s.removeEventListener(`loadeddata`,r),s.removeEventListener(`error`,i)},s.addEventListener(`loadeddata`,r,{once:!0}),s.addEventListener(`error`,i,{once:!0})}else{let e=Bn(s)?s.href.baseVal:s.currentSrc||s.src;if(!e)return u();let t=async()=>{if(Gn(s)&&`decode`in s)try{await s.decode()}catch(t){o?.(`Failed to decode image, trying to render anyway`,s.dataset.originalSrc||e,t)}u()},n=t=>{o?.(`Failed image load`,s.dataset.originalSrc||e,t),u()};if(Gn(s)&&s.complete)return t();l=()=>{s.removeEventListener(`load`,t),s.removeEventListener(`error`,n)},s.addEventListener(`load`,t,{once:!0}),s.addEventListener(`error`,n,{once:!0})}})}async function gr(e,t){Hn(e)&&(Gn(e)||Kn(e)?await hr(e,t):await Promise.all([`img`,`video`].flatMap(n=>Array.from(e.querySelectorAll(n)).map(e=>hr(e,t)))))}let _r=function(){let e=0,t=()=>`0000${(Math.random()*36**4<<0).toString(36)}`.slice(-4);return()=>(e+=1,`u${t()}${e}`)}();function vr(e){return e?.split(`,`).map(e=>e.trim().replace(/"|'/g,``).toLowerCase()).filter(Boolean)}let yr=0;function br(e){let t=`${On}[#${yr}]`;return yr++,{time:n=>e&&console.time(`${t} ${n}`),timeEnd:n=>e&&console.timeEnd(`${t} ${n}`),warn:(...t)=>e&&tr(...t)}}function xr(e){return{cache:e?`no-cache`:`force-cache`}}async function Sr(e,t){return Fn(e)?e:Cr(e,{...t,autoDestruct:!0})}async function Cr(e,t){let{scale:n=1,workerUrl:r,workerNumber:i=1}=t||{},a=!!t?.debug,o=t?.features??!0,s=e.ownerDocument??(Q?window.document:void 0),c=e.ownerDocument?.defaultView??(Q?window:void 0),l=new Map,u={width:0,height:0,quality:1,type:`image/png`,scale:n,backgroundColor:null,style:null,filter:null,maximumCanvasSize:0,timeout:3e4,progress:null,debug:a,fetch:{requestInit:xr(t?.fetch?.bypassingCache),placeholderImage:`data:image/png;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7`,bypassingCache:!1,...t?.fetch},fetchFn:null,font:{},drawImageInterval:100,workerUrl:null,workerNumber:i,onCloneEachNode:null,onCloneNode:null,onEmbedNode:null,onCreateForeignObjectSvg:null,includeStyleProperties:null,autoDestruct:!1,...t,__CONTEXT__:!0,log:br(a),node:e,ownerDocument:s,ownerWindow:c,dpi:n===1?null:96*n,svgStyleElement:wr(s),svgDefsElement:s?.createElementNS(or,`defs`),svgStyles:new Map,defaultComputedStyles:new Map,workers:[...Array.from({length:kn&&r&&i?i:0})].map(()=>{try{let e=new Worker(r);return e.onmessage=async e=>{let{url:t,result:n}=e.data;n?l.get(t)?.resolve?.(n):l.get(t)?.reject?.(Error(`Error receiving message from worker: ${t}`))},e.onmessageerror=e=>{let{url:t}=e.data;l.get(t)?.reject?.(Error(`Error receiving message from worker: ${t}`))},e}catch(e){return u.log.warn(`Failed to new Worker`,e),null}}).filter(Boolean),fontFamilies:new Map,fontCssTexts:new Map,acceptOfImage:`${[nr(s)&&`image/webp`,`image/svg+xml`,`image/*`,`*/*`].filter(Boolean).join(`,`)};q=0.8`,requests:l,drawImageCount:0,tasks:[],features:o,isEnable:e=>e===`restoreScrollPosition`?typeof o==`boolean`?!1:o[e]??!1:typeof o==`boolean`?o:o[e]??!0,shadowRoots:[]};u.log.time(`wait until load`),await gr(e,{timeout:u.timeout,onWarn:u.log.warn}),u.log.timeEnd(`wait until load`);let{width:d,height:f}=Tr(e,u);return u.width=d,u.height=f,u}function wr(e){if(!e)return;let t=e.createElement(`style`),n=t.ownerDocument.createTextNode(`
.______background-clip--text {
  background-clip: text;
  -webkit-background-clip: text;
}
`);return t.appendChild(n),t}function Tr(e,t){let{width:n,height:r}=t;if($(e)&&(!n||!r)){let t=e.getBoundingClientRect();n=n||t.width||Number(e.getAttribute(`width`))||0,r=r||t.height||Number(e.getAttribute(`height`))||0}return{width:n,height:r}}async function Er(e,t){let{log:n,timeout:r,drawImageCount:i,drawImageInterval:a}=t;n.time(`image to canvas`);let o=await hr(e,{timeout:r,onWarn:t.log.warn}),{canvas:s,context2d:c}=Dr(e.ownerDocument,t),l=()=>{try{c?.drawImage(o,0,0,s.width,s.height)}catch(e){t.log.warn(`Failed to drawImage`,e)}};if(l(),t.isEnable(`fixSvgXmlDecode`))for(let e=0;e<i;e++)await new Promise(t=>{setTimeout(()=>{c?.clearRect(0,0,s.width,s.height),l(),t()},e+a)});return t.drawImageCount=0,n.timeEnd(`image to canvas`),s}function Dr(e,t){let{width:n,height:r,scale:i,backgroundColor:a,maximumCanvasSize:o}=t,s=e.createElement(`canvas`);s.width=Math.floor(n*i),s.height=Math.floor(r*i),s.style.width=`${n}px`,s.style.height=`${r}px`,o&&(s.width>o||s.height>o)&&(s.width>o&&s.height>o?s.width>s.height?(s.height*=o/s.width,s.width=o):(s.width*=o/s.height,s.height=o):s.width>o?(s.height*=o/s.width,s.width=o):(s.width*=o/s.height,s.height=o));let c=s.getContext(`2d`);return c&&a&&(c.fillStyle=a,c.fillRect(0,0,s.width,s.height)),{canvas:s,context2d:c}}function Or(e,t){if(e.ownerDocument)try{let t=e.toDataURL();if(t!==`data:,`)return mr(t,e.ownerDocument)}catch(e){t.log.warn(`Failed to clone canvas`,e)}let n=e.cloneNode(!1),r=e.getContext(`2d`),i=n.getContext(`2d`);try{return r&&i&&i.putImageData(r.getImageData(0,0,e.width,e.height),0,0),n}catch(e){t.log.warn(`Failed to clone canvas`,e)}return n}function kr(e,t){try{if(e?.contentDocument?.body)return Yr(e.contentDocument.body,t)}catch(e){t.log.warn(`Failed to clone iframe`,e)}return e.cloneNode(!1)}function Ar(e){let t=e.cloneNode(!1);return e.currentSrc&&e.currentSrc!==e.src&&(t.src=e.currentSrc,t.srcset=``),t.loading===`lazy`&&(t.loading=`eager`),t}async function jr(e,t){if(e.ownerDocument&&!e.currentSrc&&e.poster)return mr(e.poster,e.ownerDocument);let n=e.cloneNode(!1);n.crossOrigin=`anonymous`,e.currentSrc&&e.currentSrc!==e.src&&(n.src=e.currentSrc);let r=n.ownerDocument;if(r){let i=!0;if(await hr(n,{onError:()=>i=!1,onWarn:t.log.warn}),!i)return e.poster?mr(e.poster,e.ownerDocument):n;n.currentTime=e.currentTime,await new Promise(e=>{n.addEventListener(`seeked`,e,{once:!0})});let a=r.createElement(`canvas`);a.width=e.offsetWidth,a.height=e.offsetHeight;try{let e=a.getContext(`2d`);e&&e.drawImage(n,0,0,a.width,a.height)}catch(r){return t.log.warn(`Failed to clone video`,r),e.poster?mr(e.poster,e.ownerDocument):n}return Or(a,t)}return n}function Mr(e,t){return qn(e)?Or(e,t):er(e)?kr(e,t):Gn(e)?Ar(e):Kn(e)?jr(e,t):e.cloneNode(!1)}function Nr(e){let t=e.sandbox;if(!t){let{ownerDocument:n}=e;try{n&&(t=n.createElement(`iframe`),t.id=`__SANDBOX__${_r()}`,t.width=`0`,t.height=`0`,t.style.visibility=`hidden`,t.style.position=`fixed`,n.body.appendChild(t),t.srcdoc=`<!DOCTYPE html><meta charset="UTF-8"><title></title><body>`,e.sandbox=t)}catch(t){e.log.warn(`Failed to getSandBox`,t)}}return t}let Pr=[`width`,`height`,`-webkit-text-fill-color`],Fr=[`stroke`,`fill`];function Ir(e,t,n){let{defaultComputedStyles:r}=n,i=e.nodeName.toLowerCase(),a=zn(e)&&i!==`svg`,o=a?Fr.map(t=>[t,e.getAttribute(t)]).filter(([,e])=>e!==null):[],s=[a&&`svg`,i,o.map((e,t)=>`${e}=${t}`).join(`,`),t].filter(Boolean).join(`:`);if(r.has(s))return r.get(s);let c=Nr(n)?.contentWindow;if(!c)return new Map;let l=c?.document,u,d;a?(u=l.createElementNS(or,`svg`),d=u.ownerDocument.createElementNS(u.namespaceURI,i),o.forEach(([e,t])=>{d.setAttributeNS(null,e,t)}),u.appendChild(d)):u=d=l.createElement(i),d.textContent=` `,l.body.appendChild(u);let f=c.getComputedStyle(d,t),p=new Map;for(let e=f.length,t=0;t<e;t++){let e=f.item(t);Pr.includes(e)||p.set(e,f.getPropertyValue(e))}return l.body.removeChild(u),r.set(s,p),p}function Lr(e,t,n){let r=new Map,i=[],a=new Map;if(n)for(let e of n)o(e);else for(let t=e.length,n=0;n<t;n++)o(e.item(n));for(let e=i.length,t=0;t<e;t++)a.get(i[t])?.forEach((e,t)=>r.set(t,e));function o(n){let o=e.getPropertyValue(n),s=e.getPropertyPriority(n),c=n.lastIndexOf(`-`),l=c>-1?n.substring(0,c):void 0;if(l){let e=a.get(l);e||(e=new Map,a.set(l,e)),e.set(n,[o,s])}t.get(n)===o&&!s||(l?i.push(l):r.set(n,[o,s]))}return r}function Rr(e,t,n,r){let{ownerWindow:i,includeStyleProperties:a,currentParentNodeStyle:o}=r,s=t.style,c=i.getComputedStyle(e),l=Ir(e,null,r);o?.forEach((e,t)=>{l.delete(t)});let u=Lr(c,l,a);u.delete(`transition-property`),u.delete(`all`),u.delete(`d`),u.delete(`content`),n&&(u.delete(`margin-top`),u.delete(`margin-right`),u.delete(`margin-bottom`),u.delete(`margin-left`),u.delete(`margin-block-start`),u.delete(`margin-block-end`),u.delete(`margin-inline-start`),u.delete(`margin-inline-end`),u.set(`box-sizing`,[`border-box`,``])),u.get(`background-clip`)?.[0]===`text`&&t.classList.add(`______background-clip--text`),Mn&&(u.has(`font-kerning`)||u.set(`font-kerning`,[`normal`,``]),(u.get(`overflow-x`)?.[0]===`hidden`||u.get(`overflow-y`)?.[0]===`hidden`)&&u.get(`text-overflow`)?.[0]===`ellipsis`&&e.scrollWidth===e.clientWidth&&u.set(`text-overflow`,[`clip`,``]));for(let e=s.length,t=0;t<e;t++)s.removeProperty(s.item(t));return u.forEach(([e,t],n)=>{s.setProperty(n,e,t)}),u}function zr(e,t){(Jn(e)||Yn(e)||Qn(e))&&t.setAttribute(`value`,e.value)}let Br=[`::before`,`::after`],Vr=[`::-webkit-scrollbar`,`::-webkit-scrollbar-button`,`::-webkit-scrollbar-thumb`,`::-webkit-scrollbar-track`,`::-webkit-scrollbar-track-piece`,`::-webkit-scrollbar-corner`,`::-webkit-resizer`];function Hr(e,t,n,r,i){let{ownerWindow:a,svgStyleElement:o,svgStyles:s,currentNodeStyle:c}=r;if(!o||!a)return;function l(n){let o=a.getComputedStyle(e,n),l=o.getPropertyValue(`content`);if(!l||l===`none`)return;i?.(l),l=l.replace(/(')|(")|(counter\(.+\))/g,``);let u=[_r()],d=Ir(e,n,r);c?.forEach((e,t)=>{d.delete(t)});let f=Lr(o,d,r.includeStyleProperties);f.delete(`content`),f.delete(`-webkit-locale`),f.get(`background-clip`)?.[0]===`text`&&t.classList.add(`______background-clip--text`);let p=[`content: '${l}';`];if(f.forEach(([e,t],n)=>{p.push(`${n}: ${e}${t?` !important`:``};`)}),p.length===1)return;try{t.className=[t.className,...u].join(` `)}catch(e){r.log.warn(`Failed to copyPseudoClass`,e);return}let m=p.join(`
  `),h=s.get(m);h||(h=[],s.set(m,h)),h.push(`.${u[0]}${n}`)}Br.forEach(l),n&&Vr.forEach(l)}let Ur=new Set([`symbol`]);async function Wr(e,t,n,r,i){if($(n)&&(Xn(n)||Zn(n))||r.filter&&!r.filter(n))return;Ur.has(t.nodeName)||Ur.has(n.nodeName)?r.currentParentNodeStyle=void 0:r.currentParentNodeStyle=r.currentNodeStyle;let a=await Yr(n,r,!1,i);r.isEnable(`restoreScrollPosition`)&&Kr(e,a),t.appendChild(a)}async function Gr(e,t,n,r){let i=e.firstChild;$(e)&&e.shadowRoot&&(i=e.shadowRoot?.firstChild,n.shadowRoots.push(e.shadowRoot));for(let a=i;a;a=a.nextSibling)if(!Un(a))if($(a)&&$n(a)&&typeof a.assignedNodes==`function`){let i=a.assignedNodes();for(let a=0;a<i.length;a++)await Wr(e,t,i[a],n,r)}else await Wr(e,t,a,n,r)}function Kr(e,t){if(!Hn(e)||!Hn(t))return;let{scrollTop:n,scrollLeft:r}=e;if(!n&&!r)return;let{transform:i}=t.style,a=new DOMMatrix(i),{a:o,b:s,c,d:l}=a;a.a=1,a.b=0,a.c=0,a.d=1,a.translateSelf(-r,-n),a.a=o,a.b=s,a.c=c,a.d=l,t.style.transform=a.toString()}function qr(e,t){let{backgroundColor:n,width:r,height:i,style:a}=t,o=e.style;if(n&&o.setProperty(`background-color`,n,`important`),r&&o.setProperty(`width`,`${r}px`,`important`),i&&o.setProperty(`height`,`${i}px`,`important`),a)for(let e in a)o[e]=a[e]}let Jr=/^[\w-:]+$/;async function Yr(e,t,n=!1,r){let{ownerDocument:i,ownerWindow:a,fontFamilies:o,onCloneEachNode:s}=t;if(i&&Wn(e))return r&&/\S/.test(e.data)&&r(e.data),i.createTextNode(e.data);if(i&&a&&$(e)&&(Hn(e)||zn(e))){let r=await Mr(e,t);if(t.isEnable(`removeAbnormalAttributes`)){let e=r.getAttributeNames();for(let t=e.length,n=0;n<t;n++){let t=e[n];Jr.test(t)||r.removeAttribute(t)}}let i=t.currentNodeStyle=Rr(e,r,n,t);n&&qr(r,t);let a=!1;if(t.isEnable(`copyScrollbar`)){let t=[i.get(`overflow-x`)?.[0],i.get(`overflow-y`)?.[0]];a=t.includes(`scroll`)||(t.includes(`auto`)||t.includes(`overlay`))&&(e.scrollHeight>e.clientHeight||e.scrollWidth>e.clientWidth)}let c=i.get(`text-transform`)?.[0],l=vr(i.get(`font-family`)?.[0]),u=l?e=>{c===`uppercase`?e=e.toUpperCase():c===`lowercase`?e=e.toLowerCase():c===`capitalize`&&(e=e[0].toUpperCase()+e.substring(1)),l.forEach(t=>{let n=o.get(t);n||o.set(t,n=new Set),e.split(``).forEach(e=>n.add(e))})}:void 0;return Hr(e,r,a,t,u),zr(e,r),Kn(e)||await Gr(e,r,t,u),await s?.(r),r}let c=e.cloneNode(!1);return await Gr(e,c,t),await s?.(c),c}function Xr(e){if(e.ownerDocument=void 0,e.ownerWindow=void 0,e.svgStyleElement=void 0,e.svgDefsElement=void 0,e.svgStyles.clear(),e.defaultComputedStyles.clear(),e.sandbox){try{e.sandbox.remove()}catch(t){e.log.warn(`Failed to destroyContext`,t)}e.sandbox=void 0}e.workers=[],e.fontFamilies.clear(),e.fontCssTexts.clear(),e.requests.clear(),e.tasks=[],e.shadowRoots=[]}function Zr(e){let{url:t,timeout:n,responseType:r,...i}=e,a=new AbortController,o=n?setTimeout(()=>a.abort(),n):void 0;return fetch(t,{signal:a.signal,...i}).then(e=>{if(!e.ok)throw Error(`Failed fetch, not 2xx response`,{cause:e});switch(r){case`arrayBuffer`:return e.arrayBuffer();case`dataUrl`:return e.blob().then(fr);default:return e.text()}}).finally(()=>clearTimeout(o))}function Qr(e,t){let{url:n,requestType:r=`text`,responseType:i=`text`,imageDom:a}=t,o=n,{timeout:s,acceptOfImage:c,requests:l,fetchFn:u,fetch:{requestInit:d,bypassingCache:f,placeholderImage:p},font:m,workers:h,fontFamilies:g}=e;r===`image`&&(Nn||Pn)&&e.drawImageCount++;let _=l.get(n);if(!_){f&&f instanceof RegExp&&f.test(o)&&(o+=(/\?/.test(o)?`&`:`?`)+new Date().getTime());let t=r.startsWith(`font`)&&m&&m.minify,v=new Set;t&&r.split(`;`)[1].split(`,`).forEach(e=>{g.has(e)&&g.get(e).forEach(e=>v.add(e))});let y=t&&v.size,b={url:o,timeout:s,responseType:y?`arrayBuffer`:i,headers:r===`image`?{accept:c}:void 0,...d};_={type:r,resolve:void 0,reject:void 0,response:null},_.response=(async()=>{if(u&&r===`image`){let e=await u(n);if(e)return e}return!Nn&&n.startsWith(`http`)&&h.length?new Promise((e,t)=>{h[l.size&h.length-1].postMessage({rawUrl:n,...b}),_.resolve=e,_.reject=t}):Zr(b)})().catch(t=>{if(l.delete(n),r===`image`&&p)return e.log.warn(`Failed to fetch image base64, trying to use placeholder image`,o),typeof p==`string`?p:p(a);throw t}),l.set(n,_)}return _.response}async function $r(e,t,n,r){if(!ei(e))return e;for(let[i,a]of ni(e,t))try{let t=await Qr(n,{url:a,requestType:r?`image`:`text`,responseType:`dataUrl`});e=e.replace(ri(i),`$1${t}$3`)}catch(e){n.log.warn(`Failed to fetch css data url`,i,e)}return e}function ei(e){return/url\((['"]?)([^'"]+?)\1\)/.test(e)}let ti=/url\((['"]?)([^'"]+?)\1\)/g;function ni(e,t){let n=[];return e.replace(ti,(e,r,i)=>(n.push([i,ir(i,t)]),e)),n.filter(([e])=>!rr(e))}function ri(e){let t=e.replace(/([.*+?^${}()|\[\]\/\\])/g,`\\$1`);return RegExp(`(url\\(['"]?)(${t})(['"]?\\))`,`g`)}let ii=[`background-image`,`border-image-source`,`-webkit-border-image`,`-webkit-mask-image`,`list-style-image`];function ai(e,t){return ii.map(n=>{let r=e.getPropertyValue(n);return!r||r===`none`?null:((Nn||Pn)&&t.drawImageCount++,$r(r,null,t,!0).then(t=>{!t||r===t||e.setProperty(n,t,e.getPropertyPriority(n))}))}).filter(Boolean)}function oi(e,t){if(Gn(e)){let n=e.currentSrc||e.src;if(!rr(n))return[Qr(t,{url:n,imageDom:e,requestType:`image`,responseType:`dataUrl`}).then(t=>{t&&(e.srcset=``,e.dataset.originalSrc=n,e.src=t||``)})];(Nn||Pn)&&t.drawImageCount++}else if(zn(e)&&!rr(e.href.baseVal)){let n=e.href.baseVal;return[Qr(t,{url:n,imageDom:e,requestType:`image`,responseType:`dataUrl`}).then(t=>{t&&(e.dataset.originalSrc=n,e.href.baseVal=t||``)})]}return[]}function si(e,t){let{ownerDocument:n,svgDefsElement:r}=t,i=e.getAttribute(`href`)??e.getAttribute(`xlink:href`);if(!i)return[];let[a,o]=i.split(`#`);if(o){let i=`#${o}`,s=t.shadowRoots.reduce((e,t)=>e??t.querySelector(`svg ${i}`),n?.querySelector(`svg ${i}`));if(a&&e.setAttribute(`href`,i),r?.querySelector(i))return[];if(s)return r?.appendChild(s.cloneNode(!0)),[];if(a)return[Qr(t,{url:a,responseType:`text`}).then(e=>{r?.insertAdjacentHTML(`beforeend`,e)})]}return[]}function ci(e,t){let{tasks:n}=t;$(e)&&((Gn(e)||Bn(e))&&n.push(...oi(e,t)),Vn(e)&&n.push(...si(e,t))),Hn(e)&&n.push(...ai(e.style,t)),e.childNodes.forEach(e=>{ci(e,t)})}async function li(e,t){let{ownerDocument:n,svgStyleElement:r,fontFamilies:i,fontCssTexts:a,tasks:o,font:s}=t;if(!(!n||!r||!i.size))if(s&&s.cssText){let e=hi(s.cssText,t);r.appendChild(n.createTextNode(`${e}
`))}else{let e=Array.from(n.styleSheets).filter(e=>{try{return`cssRules`in e&&!!e.cssRules.length}catch(n){return t.log.warn(`Error while reading CSS rules from ${e.href}`,n),!1}});await Promise.all(e.flatMap(e=>Array.from(e.cssRules).map(async(n,r)=>{if(Ln(n)){let i=r+1,a=n.href,o=``;try{o=await Qr(t,{url:a,requestType:`text`,responseType:`text`})}catch(e){t.log.warn(`Error fetch remote css import from ${a}`,e)}let s=o.replace(ti,(e,t,n)=>e.replace(n,ir(n,a)));for(let n of fi(s))try{e.insertRule(n,n.startsWith(`@import`)?i+=1:e.cssRules.length)}catch(e){t.log.warn(`Error inserting rule from remote css import`,{rule:n,error:e})}}})));let s=[];e.forEach(e=>{gi(e.cssRules,s)}),s.filter(e=>In(e)&&ei(e.style.getPropertyValue(`src`))&&vr(e.style.getPropertyValue(`font-family`))?.some(e=>i.has(e))).forEach(e=>{let i=e,s=a.get(i.cssText);s?r.appendChild(n.createTextNode(`${s}
`)):o.push($r(i.cssText,i.parentStyleSheet?i.parentStyleSheet.href:null,t).then(e=>{e=hi(e,t),a.set(i.cssText,e),r.appendChild(n.createTextNode(`${e}
`))}))})}}let ui=/(\/\*[\s\S]*?\*\/)/g,di=/((@.*?keyframes [\s\S]*?){([\s\S]*?}\s*?)})/gi;function fi(e){if(e==null)return[];let t=[],n=e.replace(ui,``);for(;;){let e=di.exec(n);if(!e)break;t.push(e[0])}n=n.replace(di,``);let r=/@import[\s\S]*?url\([^)]*\)[\s\S]*?;/gi,i=RegExp(`((\\s*?(?:\\/\\*[\\s\\S]*?\\*\\/)?\\s*?@media[\\s\\S]*?){([\\s\\S]*?)}\\s*?})|(([\\s\\S]*?){([\\s\\S]*?)})`,`gi`);for(;;){let e=r.exec(n);if(e)i.lastIndex=r.lastIndex;else if(e=i.exec(n),e)r.lastIndex=i.lastIndex;else break;t.push(e[0])}return t}let pi=/url\([^)]+\)\s*format\((["']?)([^"']+)\1\)/g,mi=/src:\s*(?:url\([^)]+\)\s*format\([^)]+\)[,;]\s*)+/g;function hi(e,t){let{font:n}=t,r=n?n?.preferredFormat:void 0;return r?e.replace(mi,e=>{for(;;){let[t,,n]=pi.exec(e)||[];if(!n)return``;if(n===r)return`src: ${t};`}}):e}function gi(e,t=[]){for(let n of Array.from(e))Rn(n)?t.push(...gi(n.cssRules)):`cssRules`in n?gi(n.cssRules,t):t.push(n);return t}async function _i(e,t){let n=await Sr(e,t);if($(n.node)&&zn(n.node))return n.node;let{ownerDocument:r,log:i,tasks:a,svgStyleElement:o,svgDefsElement:s,svgStyles:c,font:l,progress:u,autoDestruct:d,onCloneNode:f,onEmbedNode:p,onCreateForeignObjectSvg:m}=n;i.time(`clone node`);let h=await Yr(n.node,n,!0);if(o&&r){let e=``;c.forEach((t,n)=>{e+=`${t.join(`,
`)} {
  ${n}
}
`}),o.appendChild(r.createTextNode(e))}i.timeEnd(`clone node`),await f?.(h),l!==!1&&$(h)&&(i.time(`embed web font`),await li(h,n),i.timeEnd(`embed web font`)),i.time(`embed node`),ci(h,n);let g=a.length,_=0,v=async()=>{for(;;){let e=a.pop();if(!e)break;try{await e}catch(e){n.log.warn(`Failed to run task`,e)}u?.(++_,g)}};u?.(_,g),await Promise.all([...Array.from({length:4})].map(v)),i.timeEnd(`embed node`),await p?.(h);let y=vi(h,n);return s&&y.insertBefore(s,y.children[0]),o&&y.insertBefore(o,y.children[0]),d&&Xr(n),await m?.(y),y}function vi(e,t){let{width:n,height:r}=t,i=sr(n,r,e.ownerDocument),a=i.ownerDocument.createElementNS(i.namespaceURI,`foreignObject`);return a.setAttributeNS(null,`x`,`0%`),a.setAttributeNS(null,`y`,`0%`),a.setAttributeNS(null,`width`,`100%`),a.setAttributeNS(null,`height`,`100%`),a.append(e),i.appendChild(a),i}async function yi(e,t){let n=await Sr(e,t),r=await _i(n),i=cr(r,n.isEnable(`removeControlCharacter`));return n.autoDestruct||(n.svgStyleElement=wr(n.ownerDocument),n.svgDefsElement=n.ownerDocument?.createElementNS(or,`defs`),n.svgStyles.clear()),await Er(mr(i,r.ownerDocument),n)}async function bi(e,t){let n=await Sr(e,t),{log:r,type:i,quality:a,dpi:o}=n,s=await yi(n);r.time(`canvas to blob`);let c=await lr(s,i,a);if([`image/png`,`image/jpeg`].includes(i)&&o){let e=await pr(c.slice(0,33)),t=new Uint8Array(e);return i===`image/png`?t=Dn(t,o):i===`image/jpeg`&&(t=Sn(t,o)),r.timeEnd(`canvas to blob`),new Blob([t,c.slice(33)],{type:i})}return r.timeEnd(`canvas to blob`),c}function xi(e){return e instanceof HTMLImageElement||e instanceof HTMLVideoElement||e instanceof HTMLPictureElement}function Si(e,t,n){if(e instanceof HTMLElement)for(let r of e.querySelectorAll(`[style]`))r.style.position===`fixed`&&(r.style.transform=`translate(${t}px, ${n}px) ${r.style.transform}`.trim())}function Ci(e={}){let{scrollX:t,scrollY:n}=window;return bi(document.body,{width:window.innerWidth,height:window.innerHeight,scale:window.devicePixelRatio||1,style:{transform:`translate(${-t}px, ${-n}px)`},features:{restoreScrollPosition:!0},onCloneNode:e=>Si(e,t,n),filter:t=>t instanceof Element?!(t.hasAttribute(`data-ff-widget`)||e.lightweight&&xi(t)):!0}).catch(e=>(console.warn(`[faster-fixes] screenshot capture failed:`,e),null))}async function wi(e,t,n=3e3){let r,i=e?await Promise.race([e.catch(()=>null),new Promise(e=>{r=setTimeout(()=>e(null),n)})]):null;return clearTimeout(r),i||t({lightweight:!0}).catch(()=>null)}let Ti=`
  :host {
    all: initial;
    display: contents;
    ${Object.entries({"--ff-accent":`#02527E`,"--ff-background":`#1c1c1c`,"--ff-foreground":`#e4e4e7`,"--ff-radius":`8px`,"--ff-font-family":`-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`,"--ff-z-index":`2147483647`}).map(([e,t])=>`${e}: ${t};`).join(`
    `)}
  }

  *, *::before, *::after {
    box-sizing: border-box;
  }

  .stack {
    position: fixed;
    z-index: var(--ff-z-index);
    display: flex;
    gap: 8px;
    font-family: var(--ff-font-family);
    color: var(--ff-foreground);
    pointer-events: auto;
  }

  .toolbar {
    position: relative;
    display: flex;
    width: 40px;
    height: 40px;
    border-radius: 20px;
    background-color: var(--ff-accent);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
    animation: ff-button-pop 0.22s cubic-bezier(0.22, 1, 0.36, 1);
    transition:
      height 0.28s cubic-bezier(0.22, 1, 0.36, 1),
      border-radius 0.22s ease,
      transform 0.16s ease;
  }

  .toolbar[data-state="expanded"] {
    height: 112px;
    border-radius: 24px;
  }

  .toolbar[data-state="collapsed"]:hover {
    transform: scale(1.05);
  }

  /* A class that sets display would otherwise beat the UA rule for hidden. */
  [hidden] {
    display: none !important;
  }

  .button {
    all: initial;
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    color: #fff;
    cursor: pointer;
    transition:
      opacity 150ms ease,
      transform 180ms cubic-bezier(0.22, 1, 0.36, 1);
  }

  .button[data-visible="false"] {
    opacity: 0;
    pointer-events: none;
    transform: scale(0.72);
  }

  .button:focus-visible {
    outline: 2px solid var(--ff-accent);
    outline-offset: 2px;
  }

  .button svg,
  .control svg {
    display: block;
  }

  .controls {
    position: absolute;
    inset: 4px;
    display: flex;
    flex-direction: column;
    gap: 4px;
    transition:
      opacity 150ms ease,
      transform 180ms cubic-bezier(0.22, 1, 0.36, 1),
      filter 220ms ease;
  }

  .controls[data-visible="false"] {
    opacity: 0;
    pointer-events: none;
    filter: blur(6px);
    transform: scale(0.72) translateY(6px);
  }

  .control {
    all: initial;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background-color: rgba(255, 255, 255, 0.15);
    color: #fff;
    cursor: pointer;
    transition: background-color 0.15s ease;
  }

  .control:hover {
    background-color: rgba(255, 255, 255, 0.3);
  }

  .control-pressed {
    background-color: rgba(0, 0, 0, 0.25);
  }

  .control:focus-visible {
    outline: 2px solid #fff;
    outline-offset: 1px;
  }

  .overlay {
    position: fixed;
    z-index: calc(var(--ff-z-index) - 2);
    border: 2px solid var(--ff-accent);
    border-radius: 4px;
    background-color: color-mix(in srgb, var(--ff-accent) 10%, transparent);
    pointer-events: none;
    transition: all 0.1s ease;
  }

  .highlight {
    position: fixed;
    z-index: calc(var(--ff-z-index) - 2);
    border: 2px solid var(--ff-accent);
    border-radius: 4px;
    background-color: color-mix(in srgb, var(--ff-accent) 10%, transparent);
    pointer-events: none;
  }

  /* Positioned at the anchor: the translate puts the dot's centre on it. */
  .pin {
    all: initial;
    position: absolute;
    z-index: calc(var(--ff-z-index) - 1);
    display: flex;
    align-items: center;
    gap: 6px;
    box-sizing: border-box;
    height: 24px;
    border-radius: 999px;
    font-family: var(--ff-font-family);
    font-size: 12px;
    font-weight: 600;
    line-height: 1;
    color: var(--ff-foreground);
    cursor: pointer;
    pointer-events: auto;
    transform: translate(-${14/2}px, -50%);
  }

  .pin[data-ff-pin-side="left"] {
    flex-direction: row-reverse;
    transform: translate(calc(-100% + ${14/2}px), -50%);
  }

  .pin:focus-visible {
    outline: 2px solid var(--ff-accent);
    outline-offset: 2px;
  }

  .pin-dot {
    position: relative;
    flex: none;
    width: 14px;
    height: 14px;
    border: 2px solid #fff;
    border-radius: 50%;
    background-color: var(--ff-pin-color);
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.4);
  }

  .pin-dot::after {
    content: "";
    position: absolute;
    inset: -2px;
    border: 2px solid var(--ff-pin-color);
    border-radius: 50%;
    animation: ff-pin-pulse 1.8s cubic-bezier(0, 0, 0.2, 1) infinite;
  }

  .pin-label {
    display: flex;
    align-items: center;
    height: 24px;
    padding: 0 8px;
    border: 1px solid color-mix(in srgb, var(--ff-pin-color) 60%, transparent);
    border-radius: 999px;
    background-color: var(--ff-background);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.35);
    white-space: nowrap;
  }

  .pin-number {
    color: var(--ff-pin-color);
    font-variant-numeric: tabular-nums;
  }

  .pin-excerpt {
    max-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    font-weight: 400;
    opacity: 0;
    transition: max-width 0.2s ease, margin-left 0.2s ease, opacity 0.2s ease;
  }

  .pin:hover .pin-excerpt,
  .pin:focus-visible .pin-excerpt,
  .pin-active .pin-excerpt {
    max-width: 240px;
    margin-left: 6px;
    opacity: 1;
  }

  .pin-active .pin-label {
    border-color: var(--ff-pin-color);
  }

  @keyframes ff-pin-pulse {
    75%, 100% { transform: scale(2.4); opacity: 0; }
  }

  .popover {
    position: fixed;
    top: 0;
    left: 0;
    z-index: var(--ff-z-index);
    width: 320px;
    padding: 16px;
    border-radius: var(--ff-radius);
    background-color: var(--ff-background);
    color: var(--ff-foreground);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.4);
    font: 14px/1.4 var(--ff-font-family);
    pointer-events: auto;
  }

  .popover.fading {
    animation: ff-popover-fadeout 200ms ease-in forwards;
  }

  .popover-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 10px;
  }

  .popover-meta {
    display: flex;
    align-items: center;
    gap: 6px;
    min-width: 0;
  }

  .status-dot {
    flex: none;
    width: 8px;
    height: 8px;
    border-radius: 50%;
  }

  .reviewer {
    overflow: hidden;
    color: #71717a;
    font-size: 12px;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .icon-action {
    all: initial;
    display: flex;
    padding: 4px;
    border-radius: calc(var(--ff-radius) - 2px);
    color: #a1a1aa;
    cursor: pointer;
  }

  .icon-action:hover {
    color: var(--ff-foreground);
  }

  .icon-action:focus-visible {
    outline: 2px solid var(--ff-accent);
    outline-offset: 2px;
  }

  .comment {
    margin: 0 0 10px;
    overflow-wrap: anywhere;
    white-space: pre-wrap;
  }

  .textarea {
    all: initial;
    display: block;
    box-sizing: border-box;
    width: 100%;
    min-height: 80px;
    padding: 8px;
    border: 1px solid #3f3f46;
    border-radius: calc(var(--ff-radius) - 2px);
    background-color: #27272a;
    color: var(--ff-foreground);
    font: 14px/1.4 var(--ff-font-family);
    resize: vertical;
    white-space: pre-wrap;
  }

  .textarea:focus {
    border-color: var(--ff-accent);
  }

  .textarea::placeholder {
    color: #71717a;
  }

  .actions {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 8px;
  }

  .actions-start {
    justify-content: flex-start;
  }

  .action {
    all: initial;
    padding: 6px 14px;
    border-radius: calc(var(--ff-radius) - 2px);
    font: 500 13px/1.4 var(--ff-font-family);
    cursor: pointer;
    transition: opacity 0.15s ease;
  }

  .action:focus-visible {
    outline: 2px solid var(--ff-accent);
    outline-offset: 2px;
  }

  .action:disabled {
    opacity: 0.6;
    cursor: default;
  }

  .action-primary {
    background-color: var(--ff-accent);
    color: #fff;
  }

  .action-secondary {
    background-color: transparent;
    color: #a1a1aa;
  }

  .action-danger {
    background-color: #dc2626;
    color: #fff;
  }

  .action-destructive {
    color: #dc2626;
  }

  .error-message {
    margin: 0 0 8px;
    color: #dc2626;
    font-size: 13px;
  }

  .list {
    display: flex;
    flex-direction: column;
    width: 320px;
    max-height: 320px;
    overflow: hidden;
    border-radius: var(--ff-radius);
    background-color: var(--ff-background);
    color: var(--ff-foreground);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.4);
    font: 13px/1.4 var(--ff-font-family);
    animation: 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
  }

  .list[data-from="right"] {
    animation-name: ff-list-slide-left;
  }

  .list[data-from="left"] {
    animation-name: ff-list-slide-right;
  }

  .list.closing {
    animation: 150ms ease-in forwards;
  }

  .list.closing[data-from="right"] {
    animation-name: ff-list-exit-left;
  }

  .list.closing[data-from="left"] {
    animation-name: ff-list-exit-right;
  }

  .list-header {
    display: flex;
    flex: none;
    align-items: center;
    justify-content: space-between;
    padding: 10px 14px;
    border-bottom: 1px solid #3f3f46;
  }

  .list-title {
    font-weight: 600;
  }

  .list-toggle {
    all: initial;
    padding: 2px 8px;
    border-radius: calc(var(--ff-radius) - 2px);
    color: inherit;
    font: 11px/1.4 var(--ff-font-family);
    text-decoration: underline;
    cursor: pointer;
  }

  .list-toggle:focus-visible,
  .list-footer a:focus-visible {
    outline: 2px solid var(--ff-accent);
    outline-offset: 2px;
  }

  .list-rows {
    flex: 1 1 auto;
    margin: 0;
    padding: 0;
    overflow-y: auto;
    list-style: none;
  }

  .list-item {
    all: initial;
    display: flex;
    align-items: center;
    gap: 8px;
    width: 100%;
    padding: 10px 14px;
    border-bottom: 1px solid #3f3f46;
    box-sizing: border-box;
    color: var(--ff-foreground);
    font: 13px/1.4 var(--ff-font-family);
    cursor: pointer;
    transition: background-color 0.1s ease;
  }

  .list-item:hover {
    background-color: rgba(255, 255, 255, 0.05);
  }

  .list-item:focus-visible {
    outline: 2px solid var(--ff-accent);
    outline-offset: -2px;
  }

  .list-item-text {
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
  }

  .list-item-comment,
  .list-item-page {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .list-item-page {
    color: #71717a;
    font-size: 11px;
  }

  .list-empty {
    margin: 0;
    padding: 20px 14px;
    color: #71717a;
    text-align: center;
  }

  .list-footer {
    flex: none;
    padding: 6px 14px;
    border-top: 1px solid #3f3f46;
    font-size: 10px;
    text-align: center;
  }

  .list-footer a {
    color: #71717a;
    text-decoration: none;
  }

  .tooltip {
    position: absolute;
    top: 50%;
    width: max-content;
    max-width: 180px;
    padding: 6px 8px;
    border-radius: calc(var(--ff-radius) - 2px);
    background: var(--ff-background);
    color: var(--ff-foreground);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.28);
    font: 500 12px/1.2 var(--ff-font-family);
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    transition:
      opacity 130ms ease,
      transform 130ms ease,
      visibility 130ms ease;
    transition-delay: 650ms;
  }

  .tooltip[data-side="left"] {
    right: calc(100% + 10px);
    transform: translate(4px, -50%) scale(0.96);
  }

  .tooltip[data-side="right"] {
    left: calc(100% + 10px);
    transform: translate(-4px, -50%) scale(0.96);
  }

  .button:hover .tooltip,
  .button:focus-visible .tooltip,
  .control:hover .tooltip,
  .control:focus-visible .tooltip {
    opacity: 1;
    visibility: visible;
    transform: translate(0, -50%) scale(1);
  }

  @keyframes ff-button-pop {
    from { transform: scale(0.6); opacity: 0; }
    to { transform: scale(1); opacity: 1; }
  }

  @keyframes ff-list-slide-left {
    from { transform: translateX(12px); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
  }

  @keyframes ff-list-slide-right {
    from { transform: translateX(-12px); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
  }

  @keyframes ff-list-exit-left {
    from { transform: translateX(0); opacity: 1; }
    to { transform: translateX(12px); opacity: 0; }
  }

  @keyframes ff-list-exit-right {
    from { transform: translateX(0); opacity: 1; }
    to { transform: translateX(-12px); opacity: 0; }
  }

  @keyframes ff-popover-fadeout {
    from { transform: translateY(0); opacity: 1; }
    to { transform: translateY(8px); opacity: 0; }
  }

  @media (prefers-reduced-motion: reduce) {
    .toolbar,
    .button,
    .controls,
    .list-item,
    .overlay,
    .pin-excerpt,
    .popover.fading,
    .tooltip {
      animation: none;
      transition-duration: 1ms;
    }

    /* Without its animation the pulse ring would sit still around the dot. */
    .pin-dot::after {
      display: none;
    }

    /* The list's exit animation is timed, so it is shortened rather than removed. */
    .list,
    .list.closing {
      animation-duration: 1ms;
    }
  }
`;function Ei(e){return/[;{}]/.test(e)?``:`:host { --ff-accent: ${e}; }`}function Di(e){return e.includes(`right`)?`left`:`right`}function Oi(e,t,n){let r=e.createElement(`span`);return r.className=`tooltip`,r.dataset.side=n,r.setAttribute(`aria-hidden`,`true`),r.textContent=t,r}function ki(e,t,n,r,i){let a=e.createElement(`button`);a.type=`button`,a.className=`control`,a.addEventListener(`click`,i);let o=Oi(e,t,r);a.append(vn(e,n,16),o);function s(t,n){a.setAttribute(`aria-label`,t),o.textContent=t,a.firstChild?.replaceWith(vn(e,n,16))}return a.setAttribute(`aria-label`,t),{control:a,setContent:s}}function Ai(e,{labels:t,position:n},{onStart:r,onExit:i,onTogglePins:a,onToggleList:o}){let s=Di(n),c=e.createElement(`div`);c.className=`toolbar`,c.setAttribute(`part`,`button`);let l=e.createElement(`button`);l.type=`button`,l.className=`button`,l.setAttribute(`aria-label`,t.startFeedback),l.appendChild(vn(e,`message`,18)),l.appendChild(Oi(e,t.startFeedback,s)),l.addEventListener(`click`,r);let u=e.createElement(`div`);u.className=`controls`;let d=ki(e,t.exitFeedbackMode,`close`,s,i),f=ki(e,t.hideMarkers,`eye`,s,a),p=ki(e,t.showFeedbackList,`list`,s,o);u.append(...n.includes(`top`)?[d.control,p.control,f.control]:[p.control,f.control,d.control]),c.append(l,u);function m(e){c.dataset.state=e?`expanded`:`collapsed`;for(let[t,n]of[[l,!e],[u,e]])t.dataset.visible=String(n),t.inert=!n,t.setAttribute(`aria-hidden`,String(!n))}return m(!1),{element:c,setActive(e){let t=c.getRootNode(),n=t instanceof ShadowRoot&&c.contains(t.activeElement);m(e),n&&(e?d.control:l).focus()},setPinsShown(e){f.setContent(e?t.hideMarkers:t.showMarkers,e?`eye`:`eyeOff`),f.control.classList.toggle(`control-pressed`,!e)},setListShown(e){p.setContent(e?t.hideFeedbackList:t.showFeedbackList,`list`),p.control.setAttribute(`aria-expanded`,String(e)),p.control.classList.toggle(`control-pressed`,e)}}}let ji=()=>window.sessionStorage;function Mi(e,t){return e.pageUrl===t&&e.status!==`resolved`&&e.status!==`closed`}function Ni(e){return e.includes(`bottom`)?`flex-end`:e.includes(`top`)?`flex-start`:`center`}function Pi(e,t){Object.assign(e.style,xn(t)),e.style.flexDirection=t.includes(`right`)?`row-reverse`:`row`,e.style.alignItems=Ni(t)}function Fi({options:e,client:t,reviewerToken:n,branding:r}){let i=document.createElement(`div`);i.setAttribute(`data-ff-widget`,``);let a=i.attachShadow({mode:`open`}),o=new CSSStyleSheet;o.replaceSync(Ti);let s=new CSSStyleSheet;s.replaceSync(Ei(e.color)),a.adoptedStyleSheets=[o,s];let c=ln(i,a),l=null;e.captureDiagnostics&&(l=m({apiOrigin:e.apiOrigin}),l.start());let u=`idle`,d=null;function f(e){u=e,e!==`idle`&&x(),N.setActive(e!==`idle`),e===`idle`&&M(!1),e===`annotating`?k.start():k.stop(),e!==`selected`&&(d=null,A.close())}let p=document.createElement(`div`);p.className=`overlay`,p.setAttribute(`part`,`overlay`),p.hidden=!0;let h=document.createElement(`div`);h.className=`highlight`,h.hidden=!0,a.appendChild(h);let g=nn(document,a,e.labels,h,(e,t)=>{if(y.itemId===e.id){y.dismiss();return}u===`selected`&&f(`annotating`),b(e,t)}),_=ne({isVisible:!0,feedbackItems:[],showPins:!0});function v(e){let t=e.filter(e=>Mi(e,window.location.href));g.render(t),y.sync(t),j.render(e),_.set({feedbackItems:e})}let y=yn(document,a,e.labels,{async onSave(e,r){await t.updateFeedback(e.id,{comment:r},n),!F&&(v(_.current.feedbackItems.map(t=>t.id===e.id?{...t,comment:r}:t)),w())},async onDelete(e){await t.deleteFeedback(e.id,n),!F&&(v(_.current.feedbackItems.filter(({id:t})=>t!==e.id)),w())},onClose:()=>g.setActive(null)});function b(e,t){y.open(e,t),g.setActive(e)}function x(){y.close(),g.setActive(null)}let S=!1,C=[];async function w(){try{let{feedback:e}=await t.getFeedback(n);if(F)return;v(e),S||(S=!0,T())}catch{}}function T(){let e=pn(ji),t=_.current.feedbackItems.find(({id:t})=>t===e);t&&C.push(setTimeout(()=>{D(t),C.push(setTimeout(()=>E(t),200))},100))}function E(e){en(e)?.scrollIntoView({behavior:`smooth`,block:`center`})}function D(e){let t=_.current.showPins?g.pinOf(e.id):null;if(t){b(e,t);return}y.close(),g.setActive(e)}async function O(e,r){let i=await wi(r,Ci);if(i)try{await t.attachScreenshot(e,i,n),F||w()}catch(e){console.warn(`[faster-fixes] screenshot upload failed:`,e)}}let k=se(document,p,{onSelect(e,t){f(`selected`),d={element:e,click:t,screenshot:Ci()},A.open(e)},onCancel:()=>f(`idle`)}),A=Lt(document,a,e.labels,{async onSubmit(e){if(!d)return;let{screenshot:r}=d,i=await t.createFeedback(sn({comment:e,element:d.element,click:d.click,diagnosticTrail:l?.snapshot()}),n);O(i.id,r),!F&&(v([..._.current.feedbackItems,i]),w())},onClose(){u===`selected`&&f(`idle`)}}),j=on(document,{labels:e.labels,position:e.position,branding:r},{onSelect(e){if(e.pageUrl!==window.location.href){if(!dn(e.pageUrl))return;fn(ji,e.id),window.location.href=e.pageUrl;return}u===`selected`&&f(`annotating`),E(e),D(e)}});function M(e){j.setOpen(e),N.setListShown(e)}let N=Ai(document,e,{onStart:()=>f(`annotating`),onExit:()=>f(`idle`),onTogglePins:I,onToggleList:()=>M(!j.isOpen)});N.setListShown(!1);let P=document.createElement(`div`);P.className=`stack`,Pi(P,e.position),P.append(N.element,j.element),a.append(p,P);let ee=hn(()=>{x(),v(_.current.feedbackItems)}),F=!1;document.body.appendChild(i),w();function I(){let e=!_.current.showPins;e||x(),g.setShown(e),N.setPinsShown(e),_.set({showPins:e})}function L(){F||_.current.isVisible||(document.body.appendChild(i),_.set({isVisible:!0}))}return{show:L,hide(){F||!_.current.isVisible||(f(`idle`),x(),j.close(),i.remove(),_.set({isVisible:!1}))},get isVisible(){return _.current.isVisible},startAnnotation(){F||(L(),f(`annotating`))},get feedbackItems(){return _.current.feedbackItems},togglePins(){F||I()},get showPins(){return _.current.showPins},subscribe:_.subscribe,destroy(){F||(F=!0,_.clear(),_.set({isVisible:!1}),f(`idle`),x(),j.close(),l?.stop(),l=null,ee(),C.forEach(clearTimeout),g.destroy(),c(),i.remove())}}}function Ii(){try{return process.env.NODE_ENV!==`production`}catch{return!1}}function Li(e={}){let t={...n};for(let r of Object.keys(n)){let i=e[r];typeof i==typeof n[r]&&Object.assign(t,{[r]:i})}return t}function Ri(t){return e.some(e=>e===t)}function zi(e){let{projectId:t}=e;if(typeof t!=`string`||t.trim()===``)return{option:`projectId`,message:"`projectId` must be a non-empty string."}}function Bi(t){let{position:n,labels:r}=t;if(n!==void 0&&!Ri(n))return{option:`position`,message:`\`position\` must be one of ${e.join(`, `)}. Received ${JSON.stringify(n)}.`};if(r!==void 0&&(typeof r!=`object`||!r||Array.isArray(r)))return{option:`labels`,message:"`labels` must be an object."}}function Vi(e){return typeof e==`object`&&e?e:{}}function Hi(e){Ii()&&console.error(`[faster-fixes] Invalid option ${e.message}`)}function Ui(e){return{apiOrigin:e.apiOrigin??`https://www.faster-fixes.com`,color:e.color??`#02527E`,position:e.position??`bottom-right`,labels:Li(e.labels),captureDiagnostics:e.captureDiagnostics??!0}}function Wi(e){let t=Vi(e),n=zi(t)??Bi(t);if(n)return Hi(n),{valid:!1,...n};let r=t;return{valid:!0,options:{projectId:r.projectId,...Ui(r)}}}function Gi(e){let t=Vi(e),n=Bi(t);return n?(Hi(n),{valid:!1,...n}):{valid:!0,options:Ui(t)}}function Ki(e,t){return!!e&&t?.enabled===!0}function qi(e){let{client:t,reviewerToken:n,config:r}=e,i=Gi(e);return!i.valid||typeof document>`u`||!Ki(n,r)?R():Fi({options:i.options,client:t,reviewerToken:n,branding:r.branding})}function Ji(e){let t=e.getAttribute(`data-project-id`);if(t===null)return null;let n={projectId:t},r=e.getAttribute(`data-api-origin`);r!==null&&(n.apiOrigin=r);let i=e.getAttribute(`data-color`);i!==null&&(n.color=i);let a=e.getAttribute(`data-position`);a!==null&&(n.position=a);let o=e.getAttribute(`data-capture-diagnostics`);return o!==null&&(n.captureDiagnostics=o.trim()!==`false`),n}function Yi(e){return e.currentScript||(Array.from(e.getElementsByTagName(`script`)).find(e=>e.getAttribute(`src`)?.split(/[?#]/)[0]?.endsWith(`widget.iife.js`))??null)}function Xi(e){return e.readyState===`loading`?new Promise(t=>{e.addEventListener(`DOMContentLoaded`,()=>t(),{once:!0})}):Promise.resolve()}let Zi=null;function Qi(e){let t=Wi(e);if(!t.valid)return R();let n=_();if(!n)return R();let{projectId:r,...i}=t.options,a=new o({apiKey:r,apiOrigin:i.apiOrigin}),s=ie();return Promise.all([a.getConfig(),Xi(document)]).then(([e])=>{s.destroyed||s.attach(qi({...i,client:a,reviewerToken:n,config:e}))}).catch(()=>{}),s.widget}function $i(e){return Zi?.destroy(),Zi=Qi(e),Zi}let ea=window,ta=ea.FasterFixes,na={init(e){return na.instance?.destroy(),ta?.instance?.destroy(),na.instance=$i(e),na.instance}};ea.FasterFixes=na;let ra=Yi(document),ia=ra?Ji(ra):null;ia&&na.init(ia)})();