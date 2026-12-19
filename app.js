"use strict";(()=>{var xg=Object.create;var Rc=Object.defineProperty;var Cg=Object.getOwnPropertyDescriptor;var Ag=Object.getOwnPropertyNames;var Ng=Object.getPrototypeOf,Pg=Object.prototype.hasOwnProperty;var wt=(t,e)=>()=>(e||t((e={exports:{}}).exports,e),e.exports);var Og=(t,e,r,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Ag(e))!Pg.call(t,s)&&s!==r&&Rc(t,s,{get:()=>e[s],enumerable:!(n=Cg(e,s))||n.enumerable});return t};var Ur=(t,e,r)=>(r=t!=null?xg(Ng(t)):{},Og(e||!t||!t.__esModule?Rc(r,"default",{value:t,enumerable:!0}):r,t));var $c=wt(j=>{"use strict";var Mn=Symbol.for("react.element"),Ig=Symbol.for("react.portal"),jg=Symbol.for("react.fragment"),Lg=Symbol.for("react.strict_mode"),Ug=Symbol.for("react.profiler"),Dg=Symbol.for("react.provider"),$g=Symbol.for("react.context"),Fg=Symbol.for("react.forward_ref"),Bg=Symbol.for("react.suspense"),Mg=Symbol.for("react.memo"),zg=Symbol.for("react.lazy"),xc=Symbol.iterator;function Wg(t){return t===null||typeof t!="object"?null:(t=xc&&t[xc]||t["@@iterator"],typeof t=="function"?t:null)}var Nc={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Pc=Object.assign,Oc={};function Dr(t,e,r){this.props=t,this.context=e,this.refs=Oc,this.updater=r||Nc}Dr.prototype.isReactComponent={};Dr.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Dr.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function Ic(){}Ic.prototype=Dr.prototype;function va(t,e,r){this.props=t,this.context=e,this.refs=Oc,this.updater=r||Nc}var wa=va.prototype=new Ic;wa.constructor=va;Pc(wa,Dr.prototype);wa.isPureReactComponent=!0;var Cc=Array.isArray,jc=Object.prototype.hasOwnProperty,_a={current:null},Lc={key:!0,ref:!0,__self:!0,__source:!0};function Uc(t,e,r){var n,s={},i=null,o=null;if(e!=null)for(n in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(i=""+e.key),e)jc.call(e,n)&&!Lc.hasOwnProperty(n)&&(s[n]=e[n]);var a=arguments.length-2;if(a===1)s.children=r;else if(1<a){for(var l=Array(a),u=0;u<a;u++)l[u]=arguments[u+2];s.children=l}if(t&&t.defaultProps)for(n in a=t.defaultProps,a)s[n]===void 0&&(s[n]=a[n]);return{$$typeof:Mn,type:t,key:i,ref:o,props:s,_owner:_a.current}}function Hg(t,e){return{$$typeof:Mn,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function ka(t){return typeof t=="object"&&t!==null&&t.$$typeof===Mn}function Vg(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(r){return e[r]})}var Ac=/\/+/g;function ya(t,e){return typeof t=="object"&&t!==null&&t.key!=null?Vg(""+t.key):e.toString(36)}function ci(t,e,r,n,s){var i=typeof t;(i==="undefined"||i==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(i){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case Mn:case Ig:o=!0}}if(o)return o=t,s=s(o),t=n===""?"."+ya(o,0):n,Cc(s)?(r="",t!=null&&(r=t.replace(Ac,"$&/")+"/"),ci(s,e,r,"",function(u){return u})):s!=null&&(ka(s)&&(s=Hg(s,r+(!s.key||o&&o.key===s.key?"":(""+s.key).replace(Ac,"$&/")+"/")+t)),e.push(s)),1;if(o=0,n=n===""?".":n+":",Cc(t))for(var a=0;a<t.length;a++){i=t[a];var l=n+ya(i,a);o+=ci(i,e,r,l,s)}else if(l=Wg(t),typeof l=="function")for(t=l.call(t),a=0;!(i=t.next()).done;)i=i.value,l=n+ya(i,a++),o+=ci(i,e,r,l,s);else if(i==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function ui(t,e,r){if(t==null)return t;var n=[],s=0;return ci(t,n,"","",function(i){return e.call(r,i,s++)}),n}function qg(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(r){(t._status===0||t._status===-1)&&(t._status=1,t._result=r)},function(r){(t._status===0||t._status===-1)&&(t._status=2,t._result=r)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var Se={current:null},di={transition:null},Kg={ReactCurrentDispatcher:Se,ReactCurrentBatchConfig:di,ReactCurrentOwner:_a};function Dc(){throw Error("act(...) is not supported in production builds of React.")}j.Children={map:ui,forEach:function(t,e,r){ui(t,function(){e.apply(this,arguments)},r)},count:function(t){var e=0;return ui(t,function(){e++}),e},toArray:function(t){return ui(t,function(e){return e})||[]},only:function(t){if(!ka(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};j.Component=Dr;j.Fragment=jg;j.Profiler=Ug;j.PureComponent=va;j.StrictMode=Lg;j.Suspense=Bg;j.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Kg;j.act=Dc;j.cloneElement=function(t,e,r){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var n=Pc({},t.props),s=t.key,i=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(i=e.ref,o=_a.current),e.key!==void 0&&(s=""+e.key),t.type&&t.type.defaultProps)var a=t.type.defaultProps;for(l in e)jc.call(e,l)&&!Lc.hasOwnProperty(l)&&(n[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)n.children=r;else if(1<l){a=Array(l);for(var u=0;u<l;u++)a[u]=arguments[u+2];n.children=a}return{$$typeof:Mn,type:t.type,key:s,ref:i,props:n,_owner:o}};j.createContext=function(t){return t={$$typeof:$g,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:Dg,_context:t},t.Consumer=t};j.createElement=Uc;j.createFactory=function(t){var e=Uc.bind(null,t);return e.type=t,e};j.createRef=function(){return{current:null}};j.forwardRef=function(t){return{$$typeof:Fg,render:t}};j.isValidElement=ka;j.lazy=function(t){return{$$typeof:zg,_payload:{_status:-1,_result:t},_init:qg}};j.memo=function(t,e){return{$$typeof:Mg,type:t,compare:e===void 0?null:e}};j.startTransition=function(t){var e=di.transition;di.transition={};try{t()}finally{di.transition=e}};j.unstable_act=Dc;j.useCallback=function(t,e){return Se.current.useCallback(t,e)};j.useContext=function(t){return Se.current.useContext(t)};j.useDebugValue=function(){};j.useDeferredValue=function(t){return Se.current.useDeferredValue(t)};j.useEffect=function(t,e){return Se.current.useEffect(t,e)};j.useId=function(){return Se.current.useId()};j.useImperativeHandle=function(t,e,r){return Se.current.useImperativeHandle(t,e,r)};j.useInsertionEffect=function(t,e){return Se.current.useInsertionEffect(t,e)};j.useLayoutEffect=function(t,e){return Se.current.useLayoutEffect(t,e)};j.useMemo=function(t,e){return Se.current.useMemo(t,e)};j.useReducer=function(t,e,r){return Se.current.useReducer(t,e,r)};j.useRef=function(t){return Se.current.useRef(t)};j.useState=function(t){return Se.current.useState(t)};j.useSyncExternalStore=function(t,e,r){return Se.current.useSyncExternalStore(t,e,r)};j.useTransition=function(){return Se.current.useTransition()};j.version="18.3.1"});var hi=wt((U_,Fc)=>{"use strict";Fc.exports=$c()});var Jc=wt(M=>{"use strict";function Ta(t,e){var r=t.length;t.push(e);e:for(;0<r;){var n=r-1>>>1,s=t[n];if(0<fi(s,e))t[n]=e,t[r]=s,r=n;else break e}}function Ye(t){return t.length===0?null:t[0]}function mi(t){if(t.length===0)return null;var e=t[0],r=t.pop();if(r!==e){t[0]=r;e:for(var n=0,s=t.length,i=s>>>1;n<i;){var o=2*(n+1)-1,a=t[o],l=o+1,u=t[l];if(0>fi(a,r))l<s&&0>fi(u,a)?(t[n]=u,t[l]=r,n=l):(t[n]=a,t[o]=r,n=o);else if(l<s&&0>fi(u,r))t[n]=u,t[l]=r,n=l;else break e}}return e}function fi(t,e){var r=t.sortIndex-e.sortIndex;return r!==0?r:t.id-e.id}typeof performance=="object"&&typeof performance.now=="function"?(Bc=performance,M.unstable_now=function(){return Bc.now()}):(Sa=Date,Mc=Sa.now(),M.unstable_now=function(){return Sa.now()-Mc});var Bc,Sa,Mc,ot=[],Lt=[],Gg=1,ze=null,me=3,gi=!1,lr=!1,Wn=!1,Hc=typeof setTimeout=="function"?setTimeout:null,Vc=typeof clearTimeout=="function"?clearTimeout:null,zc=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function Ra(t){for(var e=Ye(Lt);e!==null;){if(e.callback===null)mi(Lt);else if(e.startTime<=t)mi(Lt),e.sortIndex=e.expirationTime,Ta(ot,e);else break;e=Ye(Lt)}}function xa(t){if(Wn=!1,Ra(t),!lr)if(Ye(ot)!==null)lr=!0,Aa(Ca);else{var e=Ye(Lt);e!==null&&Na(xa,e.startTime-t)}}function Ca(t,e){lr=!1,Wn&&(Wn=!1,Vc(Hn),Hn=-1),gi=!0;var r=me;try{for(Ra(e),ze=Ye(ot);ze!==null&&(!(ze.expirationTime>e)||t&&!Gc());){var n=ze.callback;if(typeof n=="function"){ze.callback=null,me=ze.priorityLevel;var s=n(ze.expirationTime<=e);e=M.unstable_now(),typeof s=="function"?ze.callback=s:ze===Ye(ot)&&mi(ot),Ra(e)}else mi(ot);ze=Ye(ot)}if(ze!==null)var i=!0;else{var o=Ye(Lt);o!==null&&Na(xa,o.startTime-e),i=!1}return i}finally{ze=null,me=r,gi=!1}}var yi=!1,pi=null,Hn=-1,qc=5,Kc=-1;function Gc(){return!(M.unstable_now()-Kc<qc)}function ba(){if(pi!==null){var t=M.unstable_now();Kc=t;var e=!0;try{e=pi(!0,t)}finally{e?zn():(yi=!1,pi=null)}}else yi=!1}var zn;typeof zc=="function"?zn=function(){zc(ba)}:typeof MessageChannel<"u"?(Ea=new MessageChannel,Wc=Ea.port2,Ea.port1.onmessage=ba,zn=function(){Wc.postMessage(null)}):zn=function(){Hc(ba,0)};var Ea,Wc;function Aa(t){pi=t,yi||(yi=!0,zn())}function Na(t,e){Hn=Hc(function(){t(M.unstable_now())},e)}M.unstable_IdlePriority=5;M.unstable_ImmediatePriority=1;M.unstable_LowPriority=4;M.unstable_NormalPriority=3;M.unstable_Profiling=null;M.unstable_UserBlockingPriority=2;M.unstable_cancelCallback=function(t){t.callback=null};M.unstable_continueExecution=function(){lr||gi||(lr=!0,Aa(Ca))};M.unstable_forceFrameRate=function(t){0>t||125<t?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):qc=0<t?Math.floor(1e3/t):5};M.unstable_getCurrentPriorityLevel=function(){return me};M.unstable_getFirstCallbackNode=function(){return Ye(ot)};M.unstable_next=function(t){switch(me){case 1:case 2:case 3:var e=3;break;default:e=me}var r=me;me=e;try{return t()}finally{me=r}};M.unstable_pauseExecution=function(){};M.unstable_requestPaint=function(){};M.unstable_runWithPriority=function(t,e){switch(t){case 1:case 2:case 3:case 4:case 5:break;default:t=3}var r=me;me=t;try{return e()}finally{me=r}};M.unstable_scheduleCallback=function(t,e,r){var n=M.unstable_now();switch(typeof r=="object"&&r!==null?(r=r.delay,r=typeof r=="number"&&0<r?n+r:n):r=n,t){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=r+s,t={id:Gg++,callback:e,priorityLevel:t,startTime:r,expirationTime:s,sortIndex:-1},r>n?(t.sortIndex=r,Ta(Lt,t),Ye(ot)===null&&t===Ye(Lt)&&(Wn?(Vc(Hn),Hn=-1):Wn=!0,Na(xa,r-n))):(t.sortIndex=s,Ta(ot,t),lr||gi||(lr=!0,Aa(Ca))),t};M.unstable_shouldYield=Gc;M.unstable_wrapCallback=function(t){var e=me;return function(){var r=me;me=e;try{return t.apply(this,arguments)}finally{me=r}}}});var Yc=wt(($_,Qc)=>{"use strict";Qc.exports=Jc()});var rp=wt(Fe=>{"use strict";var Jg=hi(),De=Yc();function R(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,r=1;r<arguments.length;r++)e+="&args[]="+encodeURIComponent(arguments[r]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var sh=new Set,hs={};function kr(t,e){sn(t,e),sn(t+"Capture",e)}function sn(t,e){for(hs[t]=e,t=0;t<e.length;t++)sh.add(e[t])}var Tt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Za=Object.prototype.hasOwnProperty,Qg=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Xc={},Zc={};function Yg(t){return Za.call(Zc,t)?!0:Za.call(Xc,t)?!1:Qg.test(t)?Zc[t]=!0:(Xc[t]=!0,!1)}function Xg(t,e,r,n){if(r!==null&&r.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return n?!1:r!==null?!r.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function Zg(t,e,r,n){if(e===null||typeof e>"u"||Xg(t,e,r,n))return!0;if(n)return!1;if(r!==null)switch(r.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Te(t,e,r,n,s,i,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=n,this.attributeNamespace=s,this.mustUseProperty=r,this.propertyName=t,this.type=e,this.sanitizeURL=i,this.removeEmptyString=o}var fe={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){fe[t]=new Te(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];fe[e]=new Te(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){fe[t]=new Te(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){fe[t]=new Te(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){fe[t]=new Te(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){fe[t]=new Te(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){fe[t]=new Te(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){fe[t]=new Te(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){fe[t]=new Te(t,5,!1,t.toLowerCase(),null,!1,!1)});var Vl=/[\-:]([a-z])/g;function ql(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(Vl,ql);fe[e]=new Te(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(Vl,ql);fe[e]=new Te(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(Vl,ql);fe[e]=new Te(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){fe[t]=new Te(t,1,!1,t.toLowerCase(),null,!1,!1)});fe.xlinkHref=new Te("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){fe[t]=new Te(t,1,!1,t.toLowerCase(),null,!0,!0)});function Kl(t,e,r,n){var s=fe.hasOwnProperty(e)?fe[e]:null;(s!==null?s.type!==0:n||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(Zg(e,r,s,n)&&(r=null),n||s===null?Yg(e)&&(r===null?t.removeAttribute(e):t.setAttribute(e,""+r)):s.mustUseProperty?t[s.propertyName]=r===null?s.type===3?!1:"":r:(e=s.attributeName,n=s.attributeNamespace,r===null?t.removeAttribute(e):(s=s.type,r=s===3||s===4&&r===!0?"":""+r,n?t.setAttributeNS(n,e,r):t.setAttribute(e,r))))}var At=Jg.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,vi=Symbol.for("react.element"),Br=Symbol.for("react.portal"),Mr=Symbol.for("react.fragment"),Gl=Symbol.for("react.strict_mode"),el=Symbol.for("react.profiler"),ih=Symbol.for("react.provider"),oh=Symbol.for("react.context"),Jl=Symbol.for("react.forward_ref"),tl=Symbol.for("react.suspense"),rl=Symbol.for("react.suspense_list"),Ql=Symbol.for("react.memo"),Dt=Symbol.for("react.lazy");Symbol.for("react.scope");Symbol.for("react.debug_trace_mode");var ah=Symbol.for("react.offscreen");Symbol.for("react.legacy_hidden");Symbol.for("react.cache");Symbol.for("react.tracing_marker");var ed=Symbol.iterator;function Vn(t){return t===null||typeof t!="object"?null:(t=ed&&t[ed]||t["@@iterator"],typeof t=="function"?t:null)}var Y=Object.assign,Pa;function Zn(t){if(Pa===void 0)try{throw Error()}catch(r){var e=r.stack.trim().match(/\n( *(at )?)/);Pa=e&&e[1]||""}return`
`+Pa+t}var Oa=!1;function Ia(t,e){if(!t||Oa)return"";Oa=!0;var r=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var n=u}Reflect.construct(t,[],e)}else{try{e.call()}catch(u){n=u}t.call(e.prototype)}else{try{throw Error()}catch(u){n=u}t()}}catch(u){if(u&&n&&typeof u.stack=="string"){for(var s=u.stack.split(`
`),i=n.stack.split(`
`),o=s.length-1,a=i.length-1;1<=o&&0<=a&&s[o]!==i[a];)a--;for(;1<=o&&0<=a;o--,a--)if(s[o]!==i[a]){if(o!==1||a!==1)do if(o--,a--,0>a||s[o]!==i[a]){var l=`
`+s[o].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=o&&0<=a);break}}}finally{Oa=!1,Error.prepareStackTrace=r}return(t=t?t.displayName||t.name:"")?Zn(t):""}function ey(t){switch(t.tag){case 5:return Zn(t.type);case 16:return Zn("Lazy");case 13:return Zn("Suspense");case 19:return Zn("SuspenseList");case 0:case 2:case 15:return t=Ia(t.type,!1),t;case 11:return t=Ia(t.type.render,!1),t;case 1:return t=Ia(t.type,!0),t;default:return""}}function nl(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Mr:return"Fragment";case Br:return"Portal";case el:return"Profiler";case Gl:return"StrictMode";case tl:return"Suspense";case rl:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case oh:return(t.displayName||"Context")+".Consumer";case ih:return(t._context.displayName||"Context")+".Provider";case Jl:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Ql:return e=t.displayName||null,e!==null?e:nl(t.type)||"Memo";case Dt:e=t._payload,t=t._init;try{return nl(t(e))}catch{}}return null}function ty(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return nl(e);case 8:return e===Gl?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Yt(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function lh(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function ry(t){var e=lh(t)?"checked":"value",r=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),n=""+t[e];if(!t.hasOwnProperty(e)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var s=r.get,i=r.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return s.call(this)},set:function(o){n=""+o,i.call(this,o)}}),Object.defineProperty(t,e,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(o){n=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function wi(t){t._valueTracker||(t._valueTracker=ry(t))}function uh(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var r=e.getValue(),n="";return t&&(n=lh(t)?t.checked?"true":"false":t.value),t=n,t!==r?(e.setValue(t),!0):!1}function Ki(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function sl(t,e){var r=e.checked;return Y({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:r??t._wrapperState.initialChecked})}function td(t,e){var r=e.defaultValue==null?"":e.defaultValue,n=e.checked!=null?e.checked:e.defaultChecked;r=Yt(e.value!=null?e.value:r),t._wrapperState={initialChecked:n,initialValue:r,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function ch(t,e){e=e.checked,e!=null&&Kl(t,"checked",e,!1)}function il(t,e){ch(t,e);var r=Yt(e.value),n=e.type;if(r!=null)n==="number"?(r===0&&t.value===""||t.value!=r)&&(t.value=""+r):t.value!==""+r&&(t.value=""+r);else if(n==="submit"||n==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?ol(t,e.type,r):e.hasOwnProperty("defaultValue")&&ol(t,e.type,Yt(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function rd(t,e,r){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var n=e.type;if(!(n!=="submit"&&n!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,r||e===t.value||(t.value=e),t.defaultValue=e}r=t.name,r!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,r!==""&&(t.name=r)}function ol(t,e,r){(e!=="number"||Ki(t.ownerDocument)!==t)&&(r==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+r&&(t.defaultValue=""+r))}var es=Array.isArray;function Xr(t,e,r,n){if(t=t.options,e){e={};for(var s=0;s<r.length;s++)e["$"+r[s]]=!0;for(r=0;r<t.length;r++)s=e.hasOwnProperty("$"+t[r].value),t[r].selected!==s&&(t[r].selected=s),s&&n&&(t[r].defaultSelected=!0)}else{for(r=""+Yt(r),e=null,s=0;s<t.length;s++){if(t[s].value===r){t[s].selected=!0,n&&(t[s].defaultSelected=!0);return}e!==null||t[s].disabled||(e=t[s])}e!==null&&(e.selected=!0)}}function al(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(R(91));return Y({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function nd(t,e){var r=e.value;if(r==null){if(r=e.children,e=e.defaultValue,r!=null){if(e!=null)throw Error(R(92));if(es(r)){if(1<r.length)throw Error(R(93));r=r[0]}e=r}e==null&&(e=""),r=e}t._wrapperState={initialValue:Yt(r)}}function dh(t,e){var r=Yt(e.value),n=Yt(e.defaultValue);r!=null&&(r=""+r,r!==t.value&&(t.value=r),e.defaultValue==null&&t.defaultValue!==r&&(t.defaultValue=r)),n!=null&&(t.defaultValue=""+n)}function sd(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function hh(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function ll(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?hh(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var _i,fh=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,r,n,s){MSApp.execUnsafeLocalFunction(function(){return t(e,r,n,s)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(_i=_i||document.createElement("div"),_i.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=_i.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function fs(t,e){if(e){var r=t.firstChild;if(r&&r===t.lastChild&&r.nodeType===3){r.nodeValue=e;return}}t.textContent=e}var ns={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},ny=["Webkit","ms","Moz","O"];Object.keys(ns).forEach(function(t){ny.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),ns[e]=ns[t]})});function ph(t,e,r){return e==null||typeof e=="boolean"||e===""?"":r||typeof e!="number"||e===0||ns.hasOwnProperty(t)&&ns[t]?(""+e).trim():e+"px"}function mh(t,e){t=t.style;for(var r in e)if(e.hasOwnProperty(r)){var n=r.indexOf("--")===0,s=ph(r,e[r],n);r==="float"&&(r="cssFloat"),n?t.setProperty(r,s):t[r]=s}}var sy=Y({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ul(t,e){if(e){if(sy[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(R(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(R(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(R(61))}if(e.style!=null&&typeof e.style!="object")throw Error(R(62))}}function cl(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var dl=null;function Yl(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var hl=null,Zr=null,en=null;function id(t){if(t=Ps(t)){if(typeof hl!="function")throw Error(R(280));var e=t.stateNode;e&&(e=So(e),hl(t.stateNode,t.type,e))}}function gh(t){Zr?en?en.push(t):en=[t]:Zr=t}function yh(){if(Zr){var t=Zr,e=en;if(en=Zr=null,id(t),e)for(t=0;t<e.length;t++)id(e[t])}}function vh(t,e){return t(e)}function wh(){}var ja=!1;function _h(t,e,r){if(ja)return t(e,r);ja=!0;try{return vh(t,e,r)}finally{ja=!1,(Zr!==null||en!==null)&&(wh(),yh())}}function ps(t,e){var r=t.stateNode;if(r===null)return null;var n=So(r);if(n===null)return null;r=n[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(t=t.type,n=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!n;break e;default:t=!1}if(t)return null;if(r&&typeof r!="function")throw Error(R(231,e,typeof r));return r}var fl=!1;if(Tt)try{$r={},Object.defineProperty($r,"passive",{get:function(){fl=!0}}),window.addEventListener("test",$r,$r),window.removeEventListener("test",$r,$r)}catch{fl=!1}var $r;function iy(t,e,r,n,s,i,o,a,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(r,u)}catch(d){this.onError(d)}}var ss=!1,Gi=null,Ji=!1,pl=null,oy={onError:function(t){ss=!0,Gi=t}};function ay(t,e,r,n,s,i,o,a,l){ss=!1,Gi=null,iy.apply(oy,arguments)}function ly(t,e,r,n,s,i,o,a,l){if(ay.apply(this,arguments),ss){if(ss){var u=Gi;ss=!1,Gi=null}else throw Error(R(198));Ji||(Ji=!0,pl=u)}}function Sr(t){var e=t,r=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(r=e.return),t=e.return;while(t)}return e.tag===3?r:null}function kh(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function od(t){if(Sr(t)!==t)throw Error(R(188))}function uy(t){var e=t.alternate;if(!e){if(e=Sr(t),e===null)throw Error(R(188));return e!==t?null:t}for(var r=t,n=e;;){var s=r.return;if(s===null)break;var i=s.alternate;if(i===null){if(n=s.return,n!==null){r=n;continue}break}if(s.child===i.child){for(i=s.child;i;){if(i===r)return od(s),t;if(i===n)return od(s),e;i=i.sibling}throw Error(R(188))}if(r.return!==n.return)r=s,n=i;else{for(var o=!1,a=s.child;a;){if(a===r){o=!0,r=s,n=i;break}if(a===n){o=!0,n=s,r=i;break}a=a.sibling}if(!o){for(a=i.child;a;){if(a===r){o=!0,r=i,n=s;break}if(a===n){o=!0,n=i,r=s;break}a=a.sibling}if(!o)throw Error(R(189))}}if(r.alternate!==n)throw Error(R(190))}if(r.tag!==3)throw Error(R(188));return r.stateNode.current===r?t:e}function Sh(t){return t=uy(t),t!==null?bh(t):null}function bh(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=bh(t);if(e!==null)return e;t=t.sibling}return null}var Eh=De.unstable_scheduleCallback,ad=De.unstable_cancelCallback,cy=De.unstable_shouldYield,dy=De.unstable_requestPaint,re=De.unstable_now,hy=De.unstable_getCurrentPriorityLevel,Xl=De.unstable_ImmediatePriority,Th=De.unstable_UserBlockingPriority,Qi=De.unstable_NormalPriority,fy=De.unstable_LowPriority,Rh=De.unstable_IdlePriority,vo=null,ct=null;function py(t){if(ct&&typeof ct.onCommitFiberRoot=="function")try{ct.onCommitFiberRoot(vo,t,void 0,(t.current.flags&128)===128)}catch{}}var rt=Math.clz32?Math.clz32:yy,my=Math.log,gy=Math.LN2;function yy(t){return t>>>=0,t===0?32:31-(my(t)/gy|0)|0}var ki=64,Si=4194304;function ts(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Yi(t,e){var r=t.pendingLanes;if(r===0)return 0;var n=0,s=t.suspendedLanes,i=t.pingedLanes,o=r&268435455;if(o!==0){var a=o&~s;a!==0?n=ts(a):(i&=o,i!==0&&(n=ts(i)))}else o=r&~s,o!==0?n=ts(o):i!==0&&(n=ts(i));if(n===0)return 0;if(e!==0&&e!==n&&!(e&s)&&(s=n&-n,i=e&-e,s>=i||s===16&&(i&4194240)!==0))return e;if(n&4&&(n|=r&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=n;0<e;)r=31-rt(e),s=1<<r,n|=t[r],e&=~s;return n}function vy(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function wy(t,e){for(var r=t.suspendedLanes,n=t.pingedLanes,s=t.expirationTimes,i=t.pendingLanes;0<i;){var o=31-rt(i),a=1<<o,l=s[o];l===-1?(!(a&r)||a&n)&&(s[o]=vy(a,e)):l<=e&&(t.expiredLanes|=a),i&=~a}}function ml(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function xh(){var t=ki;return ki<<=1,!(ki&4194240)&&(ki=64),t}function La(t){for(var e=[],r=0;31>r;r++)e.push(t);return e}function As(t,e,r){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-rt(e),t[e]=r}function _y(t,e){var r=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var n=t.eventTimes;for(t=t.expirationTimes;0<r;){var s=31-rt(r),i=1<<s;e[s]=0,n[s]=-1,t[s]=-1,r&=~i}}function Zl(t,e){var r=t.entangledLanes|=e;for(t=t.entanglements;r;){var n=31-rt(r),s=1<<n;s&e|t[n]&e&&(t[n]|=e),r&=~s}}var $=0;function Ch(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var Ah,eu,Nh,Ph,Oh,gl=!1,bi=[],Wt=null,Ht=null,Vt=null,ms=new Map,gs=new Map,Ft=[],ky="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function ld(t,e){switch(t){case"focusin":case"focusout":Wt=null;break;case"dragenter":case"dragleave":Ht=null;break;case"mouseover":case"mouseout":Vt=null;break;case"pointerover":case"pointerout":ms.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":gs.delete(e.pointerId)}}function qn(t,e,r,n,s,i){return t===null||t.nativeEvent!==i?(t={blockedOn:e,domEventName:r,eventSystemFlags:n,nativeEvent:i,targetContainers:[s]},e!==null&&(e=Ps(e),e!==null&&eu(e)),t):(t.eventSystemFlags|=n,e=t.targetContainers,s!==null&&e.indexOf(s)===-1&&e.push(s),t)}function Sy(t,e,r,n,s){switch(e){case"focusin":return Wt=qn(Wt,t,e,r,n,s),!0;case"dragenter":return Ht=qn(Ht,t,e,r,n,s),!0;case"mouseover":return Vt=qn(Vt,t,e,r,n,s),!0;case"pointerover":var i=s.pointerId;return ms.set(i,qn(ms.get(i)||null,t,e,r,n,s)),!0;case"gotpointercapture":return i=s.pointerId,gs.set(i,qn(gs.get(i)||null,t,e,r,n,s)),!0}return!1}function Ih(t){var e=dr(t.target);if(e!==null){var r=Sr(e);if(r!==null){if(e=r.tag,e===13){if(e=kh(r),e!==null){t.blockedOn=e,Oh(t.priority,function(){Nh(r)});return}}else if(e===3&&r.stateNode.current.memoizedState.isDehydrated){t.blockedOn=r.tag===3?r.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Di(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var r=yl(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(r===null){r=t.nativeEvent;var n=new r.constructor(r.type,r);dl=n,r.target.dispatchEvent(n),dl=null}else return e=Ps(r),e!==null&&eu(e),t.blockedOn=r,!1;e.shift()}return!0}function ud(t,e,r){Di(t)&&r.delete(e)}function by(){gl=!1,Wt!==null&&Di(Wt)&&(Wt=null),Ht!==null&&Di(Ht)&&(Ht=null),Vt!==null&&Di(Vt)&&(Vt=null),ms.forEach(ud),gs.forEach(ud)}function Kn(t,e){t.blockedOn===e&&(t.blockedOn=null,gl||(gl=!0,De.unstable_scheduleCallback(De.unstable_NormalPriority,by)))}function ys(t){function e(s){return Kn(s,t)}if(0<bi.length){Kn(bi[0],t);for(var r=1;r<bi.length;r++){var n=bi[r];n.blockedOn===t&&(n.blockedOn=null)}}for(Wt!==null&&Kn(Wt,t),Ht!==null&&Kn(Ht,t),Vt!==null&&Kn(Vt,t),ms.forEach(e),gs.forEach(e),r=0;r<Ft.length;r++)n=Ft[r],n.blockedOn===t&&(n.blockedOn=null);for(;0<Ft.length&&(r=Ft[0],r.blockedOn===null);)Ih(r),r.blockedOn===null&&Ft.shift()}var tn=At.ReactCurrentBatchConfig,Xi=!0;function Ey(t,e,r,n){var s=$,i=tn.transition;tn.transition=null;try{$=1,tu(t,e,r,n)}finally{$=s,tn.transition=i}}function Ty(t,e,r,n){var s=$,i=tn.transition;tn.transition=null;try{$=4,tu(t,e,r,n)}finally{$=s,tn.transition=i}}function tu(t,e,r,n){if(Xi){var s=yl(t,e,r,n);if(s===null)za(t,e,n,Zi,r),ld(t,n);else if(Sy(s,t,e,r,n))n.stopPropagation();else if(ld(t,n),e&4&&-1<ky.indexOf(t)){for(;s!==null;){var i=Ps(s);if(i!==null&&Ah(i),i=yl(t,e,r,n),i===null&&za(t,e,n,Zi,r),i===s)break;s=i}s!==null&&n.stopPropagation()}else za(t,e,n,null,r)}}var Zi=null;function yl(t,e,r,n){if(Zi=null,t=Yl(n),t=dr(t),t!==null)if(e=Sr(t),e===null)t=null;else if(r=e.tag,r===13){if(t=kh(e),t!==null)return t;t=null}else if(r===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return Zi=t,null}function jh(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(hy()){case Xl:return 1;case Th:return 4;case Qi:case fy:return 16;case Rh:return 536870912;default:return 16}default:return 16}}var Mt=null,ru=null,$i=null;function Lh(){if($i)return $i;var t,e=ru,r=e.length,n,s="value"in Mt?Mt.value:Mt.textContent,i=s.length;for(t=0;t<r&&e[t]===s[t];t++);var o=r-t;for(n=1;n<=o&&e[r-n]===s[i-n];n++);return $i=s.slice(t,1<n?1-n:void 0)}function Fi(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Ei(){return!0}function cd(){return!1}function $e(t){function e(r,n,s,i,o){this._reactName=r,this._targetInst=s,this.type=n,this.nativeEvent=i,this.target=o,this.currentTarget=null;for(var a in t)t.hasOwnProperty(a)&&(r=t[a],this[a]=r?r(i):i[a]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Ei:cd,this.isPropagationStopped=cd,this}return Y(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var r=this.nativeEvent;r&&(r.preventDefault?r.preventDefault():typeof r.returnValue!="unknown"&&(r.returnValue=!1),this.isDefaultPrevented=Ei)},stopPropagation:function(){var r=this.nativeEvent;r&&(r.stopPropagation?r.stopPropagation():typeof r.cancelBubble!="unknown"&&(r.cancelBubble=!0),this.isPropagationStopped=Ei)},persist:function(){},isPersistent:Ei}),e}var hn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},nu=$e(hn),Ns=Y({},hn,{view:0,detail:0}),Ry=$e(Ns),Ua,Da,Gn,wo=Y({},Ns,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:su,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Gn&&(Gn&&t.type==="mousemove"?(Ua=t.screenX-Gn.screenX,Da=t.screenY-Gn.screenY):Da=Ua=0,Gn=t),Ua)},movementY:function(t){return"movementY"in t?t.movementY:Da}}),dd=$e(wo),xy=Y({},wo,{dataTransfer:0}),Cy=$e(xy),Ay=Y({},Ns,{relatedTarget:0}),$a=$e(Ay),Ny=Y({},hn,{animationName:0,elapsedTime:0,pseudoElement:0}),Py=$e(Ny),Oy=Y({},hn,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Iy=$e(Oy),jy=Y({},hn,{data:0}),hd=$e(jy),Ly={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Uy={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Dy={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function $y(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=Dy[t])?!!e[t]:!1}function su(){return $y}var Fy=Y({},Ns,{key:function(t){if(t.key){var e=Ly[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Fi(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Uy[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:su,charCode:function(t){return t.type==="keypress"?Fi(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Fi(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),By=$e(Fy),My=Y({},wo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),fd=$e(My),zy=Y({},Ns,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:su}),Wy=$e(zy),Hy=Y({},hn,{propertyName:0,elapsedTime:0,pseudoElement:0}),Vy=$e(Hy),qy=Y({},wo,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Ky=$e(qy),Gy=[9,13,27,32],iu=Tt&&"CompositionEvent"in window,is=null;Tt&&"documentMode"in document&&(is=document.documentMode);var Jy=Tt&&"TextEvent"in window&&!is,Uh=Tt&&(!iu||is&&8<is&&11>=is),pd=" ",md=!1;function Dh(t,e){switch(t){case"keyup":return Gy.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function $h(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var zr=!1;function Qy(t,e){switch(t){case"compositionend":return $h(e);case"keypress":return e.which!==32?null:(md=!0,pd);case"textInput":return t=e.data,t===pd&&md?null:t;default:return null}}function Yy(t,e){if(zr)return t==="compositionend"||!iu&&Dh(t,e)?(t=Lh(),$i=ru=Mt=null,zr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Uh&&e.locale!=="ko"?null:e.data;default:return null}}var Xy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function gd(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!Xy[t.type]:e==="textarea"}function Fh(t,e,r,n){gh(n),e=eo(e,"onChange"),0<e.length&&(r=new nu("onChange","change",null,r,n),t.push({event:r,listeners:e}))}var os=null,vs=null;function Zy(t){Qh(t,0)}function _o(t){var e=Vr(t);if(uh(e))return t}function ev(t,e){if(t==="change")return e}var Bh=!1;Tt&&(Tt?(Ri="oninput"in document,Ri||(Fa=document.createElement("div"),Fa.setAttribute("oninput","return;"),Ri=typeof Fa.oninput=="function"),Ti=Ri):Ti=!1,Bh=Ti&&(!document.documentMode||9<document.documentMode));var Ti,Ri,Fa;function yd(){os&&(os.detachEvent("onpropertychange",Mh),vs=os=null)}function Mh(t){if(t.propertyName==="value"&&_o(vs)){var e=[];Fh(e,vs,t,Yl(t)),_h(Zy,e)}}function tv(t,e,r){t==="focusin"?(yd(),os=e,vs=r,os.attachEvent("onpropertychange",Mh)):t==="focusout"&&yd()}function rv(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return _o(vs)}function nv(t,e){if(t==="click")return _o(e)}function sv(t,e){if(t==="input"||t==="change")return _o(e)}function iv(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var st=typeof Object.is=="function"?Object.is:iv;function ws(t,e){if(st(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var r=Object.keys(t),n=Object.keys(e);if(r.length!==n.length)return!1;for(n=0;n<r.length;n++){var s=r[n];if(!Za.call(e,s)||!st(t[s],e[s]))return!1}return!0}function vd(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function wd(t,e){var r=vd(t);t=0;for(var n;r;){if(r.nodeType===3){if(n=t+r.textContent.length,t<=e&&n>=e)return{node:r,offset:e-t};t=n}e:{for(;r;){if(r.nextSibling){r=r.nextSibling;break e}r=r.parentNode}r=void 0}r=vd(r)}}function zh(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?zh(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function Wh(){for(var t=window,e=Ki();e instanceof t.HTMLIFrameElement;){try{var r=typeof e.contentWindow.location.href=="string"}catch{r=!1}if(r)t=e.contentWindow;else break;e=Ki(t.document)}return e}function ou(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function ov(t){var e=Wh(),r=t.focusedElem,n=t.selectionRange;if(e!==r&&r&&r.ownerDocument&&zh(r.ownerDocument.documentElement,r)){if(n!==null&&ou(r)){if(e=n.start,t=n.end,t===void 0&&(t=e),"selectionStart"in r)r.selectionStart=e,r.selectionEnd=Math.min(t,r.value.length);else if(t=(e=r.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var s=r.textContent.length,i=Math.min(n.start,s);n=n.end===void 0?i:Math.min(n.end,s),!t.extend&&i>n&&(s=n,n=i,i=s),s=wd(r,i);var o=wd(r,n);s&&o&&(t.rangeCount!==1||t.anchorNode!==s.node||t.anchorOffset!==s.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(s.node,s.offset),t.removeAllRanges(),i>n?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=r;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof r.focus=="function"&&r.focus(),r=0;r<e.length;r++)t=e[r],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var av=Tt&&"documentMode"in document&&11>=document.documentMode,Wr=null,vl=null,as=null,wl=!1;function _d(t,e,r){var n=r.window===r?r.document:r.nodeType===9?r:r.ownerDocument;wl||Wr==null||Wr!==Ki(n)||(n=Wr,"selectionStart"in n&&ou(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),as&&ws(as,n)||(as=n,n=eo(vl,"onSelect"),0<n.length&&(e=new nu("onSelect","select",null,e,r),t.push({event:e,listeners:n}),e.target=Wr)))}function xi(t,e){var r={};return r[t.toLowerCase()]=e.toLowerCase(),r["Webkit"+t]="webkit"+e,r["Moz"+t]="moz"+e,r}var Hr={animationend:xi("Animation","AnimationEnd"),animationiteration:xi("Animation","AnimationIteration"),animationstart:xi("Animation","AnimationStart"),transitionend:xi("Transition","TransitionEnd")},Ba={},Hh={};Tt&&(Hh=document.createElement("div").style,"AnimationEvent"in window||(delete Hr.animationend.animation,delete Hr.animationiteration.animation,delete Hr.animationstart.animation),"TransitionEvent"in window||delete Hr.transitionend.transition);function ko(t){if(Ba[t])return Ba[t];if(!Hr[t])return t;var e=Hr[t],r;for(r in e)if(e.hasOwnProperty(r)&&r in Hh)return Ba[t]=e[r];return t}var Vh=ko("animationend"),qh=ko("animationiteration"),Kh=ko("animationstart"),Gh=ko("transitionend"),Jh=new Map,kd="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Zt(t,e){Jh.set(t,e),kr(e,[t])}for(Ci=0;Ci<kd.length;Ci++)Ai=kd[Ci],Sd=Ai.toLowerCase(),bd=Ai[0].toUpperCase()+Ai.slice(1),Zt(Sd,"on"+bd);var Ai,Sd,bd,Ci;Zt(Vh,"onAnimationEnd");Zt(qh,"onAnimationIteration");Zt(Kh,"onAnimationStart");Zt("dblclick","onDoubleClick");Zt("focusin","onFocus");Zt("focusout","onBlur");Zt(Gh,"onTransitionEnd");sn("onMouseEnter",["mouseout","mouseover"]);sn("onMouseLeave",["mouseout","mouseover"]);sn("onPointerEnter",["pointerout","pointerover"]);sn("onPointerLeave",["pointerout","pointerover"]);kr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));kr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));kr("onBeforeInput",["compositionend","keypress","textInput","paste"]);kr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));kr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));kr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var rs="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),lv=new Set("cancel close invalid load scroll toggle".split(" ").concat(rs));function Ed(t,e,r){var n=t.type||"unknown-event";t.currentTarget=r,ly(n,e,void 0,t),t.currentTarget=null}function Qh(t,e){e=(e&4)!==0;for(var r=0;r<t.length;r++){var n=t[r],s=n.event;n=n.listeners;e:{var i=void 0;if(e)for(var o=n.length-1;0<=o;o--){var a=n[o],l=a.instance,u=a.currentTarget;if(a=a.listener,l!==i&&s.isPropagationStopped())break e;Ed(s,a,u),i=l}else for(o=0;o<n.length;o++){if(a=n[o],l=a.instance,u=a.currentTarget,a=a.listener,l!==i&&s.isPropagationStopped())break e;Ed(s,a,u),i=l}}}if(Ji)throw t=pl,Ji=!1,pl=null,t}function q(t,e){var r=e[El];r===void 0&&(r=e[El]=new Set);var n=t+"__bubble";r.has(n)||(Yh(e,t,2,!1),r.add(n))}function Ma(t,e,r){var n=0;e&&(n|=4),Yh(r,t,n,e)}var Ni="_reactListening"+Math.random().toString(36).slice(2);function _s(t){if(!t[Ni]){t[Ni]=!0,sh.forEach(function(r){r!=="selectionchange"&&(lv.has(r)||Ma(r,!1,t),Ma(r,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Ni]||(e[Ni]=!0,Ma("selectionchange",!1,e))}}function Yh(t,e,r,n){switch(jh(e)){case 1:var s=Ey;break;case 4:s=Ty;break;default:s=tu}r=s.bind(null,e,r,t),s=void 0,!fl||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(s=!0),n?s!==void 0?t.addEventListener(e,r,{capture:!0,passive:s}):t.addEventListener(e,r,!0):s!==void 0?t.addEventListener(e,r,{passive:s}):t.addEventListener(e,r,!1)}function za(t,e,r,n,s){var i=n;if(!(e&1)&&!(e&2)&&n!==null)e:for(;;){if(n===null)return;var o=n.tag;if(o===3||o===4){var a=n.stateNode.containerInfo;if(a===s||a.nodeType===8&&a.parentNode===s)break;if(o===4)for(o=n.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===s||l.nodeType===8&&l.parentNode===s))return;o=o.return}for(;a!==null;){if(o=dr(a),o===null)return;if(l=o.tag,l===5||l===6){n=i=o;continue e}a=a.parentNode}}n=n.return}_h(function(){var u=i,d=Yl(r),f=[];e:{var h=Jh.get(t);if(h!==void 0){var g=nu,v=t;switch(t){case"keypress":if(Fi(r)===0)break e;case"keydown":case"keyup":g=By;break;case"focusin":v="focus",g=$a;break;case"focusout":v="blur",g=$a;break;case"beforeblur":case"afterblur":g=$a;break;case"click":if(r.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":g=dd;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":g=Cy;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":g=Wy;break;case Vh:case qh:case Kh:g=Py;break;case Gh:g=Vy;break;case"scroll":g=Ry;break;case"wheel":g=Ky;break;case"copy":case"cut":case"paste":g=Iy;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":g=fd}var w=(e&4)!==0,k=!w&&t==="scroll",p=w?h!==null?h+"Capture":null:h;w=[];for(var m=u,y;m!==null;){y=m;var _=y.stateNode;if(y.tag===5&&_!==null&&(y=_,p!==null&&(_=ps(m,p),_!=null&&w.push(ks(m,_,y)))),k)break;m=m.return}0<w.length&&(h=new g(h,v,null,r,d),f.push({event:h,listeners:w}))}}if(!(e&7)){e:{if(h=t==="mouseover"||t==="pointerover",g=t==="mouseout"||t==="pointerout",h&&r!==dl&&(v=r.relatedTarget||r.fromElement)&&(dr(v)||v[Rt]))break e;if((g||h)&&(h=d.window===d?d:(h=d.ownerDocument)?h.defaultView||h.parentWindow:window,g?(v=r.relatedTarget||r.toElement,g=u,v=v?dr(v):null,v!==null&&(k=Sr(v),v!==k||v.tag!==5&&v.tag!==6)&&(v=null)):(g=null,v=u),g!==v)){if(w=dd,_="onMouseLeave",p="onMouseEnter",m="mouse",(t==="pointerout"||t==="pointerover")&&(w=fd,_="onPointerLeave",p="onPointerEnter",m="pointer"),k=g==null?h:Vr(g),y=v==null?h:Vr(v),h=new w(_,m+"leave",g,r,d),h.target=k,h.relatedTarget=y,_=null,dr(d)===u&&(w=new w(p,m+"enter",v,r,d),w.target=y,w.relatedTarget=k,_=w),k=_,g&&v)t:{for(w=g,p=v,m=0,y=w;y;y=Fr(y))m++;for(y=0,_=p;_;_=Fr(_))y++;for(;0<m-y;)w=Fr(w),m--;for(;0<y-m;)p=Fr(p),y--;for(;m--;){if(w===p||p!==null&&w===p.alternate)break t;w=Fr(w),p=Fr(p)}w=null}else w=null;g!==null&&Td(f,h,g,w,!1),v!==null&&k!==null&&Td(f,k,v,w,!0)}}e:{if(h=u?Vr(u):window,g=h.nodeName&&h.nodeName.toLowerCase(),g==="select"||g==="input"&&h.type==="file")var S=ev;else if(gd(h))if(Bh)S=sv;else{S=rv;var T=tv}else(g=h.nodeName)&&g.toLowerCase()==="input"&&(h.type==="checkbox"||h.type==="radio")&&(S=nv);if(S&&(S=S(t,u))){Fh(f,S,r,d);break e}T&&T(t,h,u),t==="focusout"&&(T=h._wrapperState)&&T.controlled&&h.type==="number"&&ol(h,"number",h.value)}switch(T=u?Vr(u):window,t){case"focusin":(gd(T)||T.contentEditable==="true")&&(Wr=T,vl=u,as=null);break;case"focusout":as=vl=Wr=null;break;case"mousedown":wl=!0;break;case"contextmenu":case"mouseup":case"dragend":wl=!1,_d(f,r,d);break;case"selectionchange":if(av)break;case"keydown":case"keyup":_d(f,r,d)}var b;if(iu)e:{switch(t){case"compositionstart":var x="onCompositionStart";break e;case"compositionend":x="onCompositionEnd";break e;case"compositionupdate":x="onCompositionUpdate";break e}x=void 0}else zr?Dh(t,r)&&(x="onCompositionEnd"):t==="keydown"&&r.keyCode===229&&(x="onCompositionStart");x&&(Uh&&r.locale!=="ko"&&(zr||x!=="onCompositionStart"?x==="onCompositionEnd"&&zr&&(b=Lh()):(Mt=d,ru="value"in Mt?Mt.value:Mt.textContent,zr=!0)),T=eo(u,x),0<T.length&&(x=new hd(x,t,null,r,d),f.push({event:x,listeners:T}),b?x.data=b:(b=$h(r),b!==null&&(x.data=b)))),(b=Jy?Qy(t,r):Yy(t,r))&&(u=eo(u,"onBeforeInput"),0<u.length&&(d=new hd("onBeforeInput","beforeinput",null,r,d),f.push({event:d,listeners:u}),d.data=b))}Qh(f,e)})}function ks(t,e,r){return{instance:t,listener:e,currentTarget:r}}function eo(t,e){for(var r=e+"Capture",n=[];t!==null;){var s=t,i=s.stateNode;s.tag===5&&i!==null&&(s=i,i=ps(t,r),i!=null&&n.unshift(ks(t,i,s)),i=ps(t,e),i!=null&&n.push(ks(t,i,s))),t=t.return}return n}function Fr(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Td(t,e,r,n,s){for(var i=e._reactName,o=[];r!==null&&r!==n;){var a=r,l=a.alternate,u=a.stateNode;if(l!==null&&l===n)break;a.tag===5&&u!==null&&(a=u,s?(l=ps(r,i),l!=null&&o.unshift(ks(r,l,a))):s||(l=ps(r,i),l!=null&&o.push(ks(r,l,a)))),r=r.return}o.length!==0&&t.push({event:e,listeners:o})}var uv=/\r\n?/g,cv=/\u0000|\uFFFD/g;function Rd(t){return(typeof t=="string"?t:""+t).replace(uv,`
`).replace(cv,"")}function Pi(t,e,r){if(e=Rd(e),Rd(t)!==e&&r)throw Error(R(425))}function to(){}var _l=null,kl=null;function Sl(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var bl=typeof setTimeout=="function"?setTimeout:void 0,dv=typeof clearTimeout=="function"?clearTimeout:void 0,xd=typeof Promise=="function"?Promise:void 0,hv=typeof queueMicrotask=="function"?queueMicrotask:typeof xd<"u"?function(t){return xd.resolve(null).then(t).catch(fv)}:bl;function fv(t){setTimeout(function(){throw t})}function Wa(t,e){var r=e,n=0;do{var s=r.nextSibling;if(t.removeChild(r),s&&s.nodeType===8)if(r=s.data,r==="/$"){if(n===0){t.removeChild(s),ys(e);return}n--}else r!=="$"&&r!=="$?"&&r!=="$!"||n++;r=s}while(r);ys(e)}function qt(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function Cd(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var r=t.data;if(r==="$"||r==="$!"||r==="$?"){if(e===0)return t;e--}else r==="/$"&&e++}t=t.previousSibling}return null}var fn=Math.random().toString(36).slice(2),ut="__reactFiber$"+fn,Ss="__reactProps$"+fn,Rt="__reactContainer$"+fn,El="__reactEvents$"+fn,pv="__reactListeners$"+fn,mv="__reactHandles$"+fn;function dr(t){var e=t[ut];if(e)return e;for(var r=t.parentNode;r;){if(e=r[Rt]||r[ut]){if(r=e.alternate,e.child!==null||r!==null&&r.child!==null)for(t=Cd(t);t!==null;){if(r=t[ut])return r;t=Cd(t)}return e}t=r,r=t.parentNode}return null}function Ps(t){return t=t[ut]||t[Rt],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Vr(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(R(33))}function So(t){return t[Ss]||null}var Tl=[],qr=-1;function er(t){return{current:t}}function K(t){0>qr||(t.current=Tl[qr],Tl[qr]=null,qr--)}function z(t,e){qr++,Tl[qr]=t.current,t.current=e}var Xt={},we=er(Xt),Ae=er(!1),gr=Xt;function on(t,e){var r=t.type.contextTypes;if(!r)return Xt;var n=t.stateNode;if(n&&n.__reactInternalMemoizedUnmaskedChildContext===e)return n.__reactInternalMemoizedMaskedChildContext;var s={},i;for(i in r)s[i]=e[i];return n&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=s),s}function Ne(t){return t=t.childContextTypes,t!=null}function ro(){K(Ae),K(we)}function Ad(t,e,r){if(we.current!==Xt)throw Error(R(168));z(we,e),z(Ae,r)}function Xh(t,e,r){var n=t.stateNode;if(e=e.childContextTypes,typeof n.getChildContext!="function")return r;n=n.getChildContext();for(var s in n)if(!(s in e))throw Error(R(108,ty(t)||"Unknown",s));return Y({},r,n)}function no(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Xt,gr=we.current,z(we,t),z(Ae,Ae.current),!0}function Nd(t,e,r){var n=t.stateNode;if(!n)throw Error(R(169));r?(t=Xh(t,e,gr),n.__reactInternalMemoizedMergedChildContext=t,K(Ae),K(we),z(we,t)):K(Ae),z(Ae,r)}var kt=null,bo=!1,Ha=!1;function Zh(t){kt===null?kt=[t]:kt.push(t)}function gv(t){bo=!0,Zh(t)}function tr(){if(!Ha&&kt!==null){Ha=!0;var t=0,e=$;try{var r=kt;for($=1;t<r.length;t++){var n=r[t];do n=n(!0);while(n!==null)}kt=null,bo=!1}catch(s){throw kt!==null&&(kt=kt.slice(t+1)),Eh(Xl,tr),s}finally{$=e,Ha=!1}}return null}var Kr=[],Gr=0,so=null,io=0,We=[],He=0,yr=null,St=1,bt="";function ur(t,e){Kr[Gr++]=io,Kr[Gr++]=so,so=t,io=e}function ef(t,e,r){We[He++]=St,We[He++]=bt,We[He++]=yr,yr=t;var n=St;t=bt;var s=32-rt(n)-1;n&=~(1<<s),r+=1;var i=32-rt(e)+s;if(30<i){var o=s-s%5;i=(n&(1<<o)-1).toString(32),n>>=o,s-=o,St=1<<32-rt(e)+s|r<<s|n,bt=i+t}else St=1<<i|r<<s|n,bt=t}function au(t){t.return!==null&&(ur(t,1),ef(t,1,0))}function lu(t){for(;t===so;)so=Kr[--Gr],Kr[Gr]=null,io=Kr[--Gr],Kr[Gr]=null;for(;t===yr;)yr=We[--He],We[He]=null,bt=We[--He],We[He]=null,St=We[--He],We[He]=null}var Ue=null,Le=null,G=!1,tt=null;function tf(t,e){var r=Ve(5,null,null,0);r.elementType="DELETED",r.stateNode=e,r.return=t,e=t.deletions,e===null?(t.deletions=[r],t.flags|=16):e.push(r)}function Pd(t,e){switch(t.tag){case 5:var r=t.type;return e=e.nodeType!==1||r.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,Ue=t,Le=qt(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,Ue=t,Le=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(r=yr!==null?{id:St,overflow:bt}:null,t.memoizedState={dehydrated:e,treeContext:r,retryLane:1073741824},r=Ve(18,null,null,0),r.stateNode=e,r.return=t,t.child=r,Ue=t,Le=null,!0):!1;default:return!1}}function Rl(t){return(t.mode&1)!==0&&(t.flags&128)===0}function xl(t){if(G){var e=Le;if(e){var r=e;if(!Pd(t,e)){if(Rl(t))throw Error(R(418));e=qt(r.nextSibling);var n=Ue;e&&Pd(t,e)?tf(n,r):(t.flags=t.flags&-4097|2,G=!1,Ue=t)}}else{if(Rl(t))throw Error(R(418));t.flags=t.flags&-4097|2,G=!1,Ue=t}}}function Od(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Ue=t}function Oi(t){if(t!==Ue)return!1;if(!G)return Od(t),G=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Sl(t.type,t.memoizedProps)),e&&(e=Le)){if(Rl(t))throw rf(),Error(R(418));for(;e;)tf(t,e),e=qt(e.nextSibling)}if(Od(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(R(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var r=t.data;if(r==="/$"){if(e===0){Le=qt(t.nextSibling);break e}e--}else r!=="$"&&r!=="$!"&&r!=="$?"||e++}t=t.nextSibling}Le=null}}else Le=Ue?qt(t.stateNode.nextSibling):null;return!0}function rf(){for(var t=Le;t;)t=qt(t.nextSibling)}function an(){Le=Ue=null,G=!1}function uu(t){tt===null?tt=[t]:tt.push(t)}var yv=At.ReactCurrentBatchConfig;function Jn(t,e,r){if(t=r.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(r._owner){if(r=r._owner,r){if(r.tag!==1)throw Error(R(309));var n=r.stateNode}if(!n)throw Error(R(147,t));var s=n,i=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===i?e.ref:(e=function(o){var a=s.refs;o===null?delete a[i]:a[i]=o},e._stringRef=i,e)}if(typeof t!="string")throw Error(R(284));if(!r._owner)throw Error(R(290,t))}return t}function Ii(t,e){throw t=Object.prototype.toString.call(e),Error(R(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function Id(t){var e=t._init;return e(t._payload)}function nf(t){function e(p,m){if(t){var y=p.deletions;y===null?(p.deletions=[m],p.flags|=16):y.push(m)}}function r(p,m){if(!t)return null;for(;m!==null;)e(p,m),m=m.sibling;return null}function n(p,m){for(p=new Map;m!==null;)m.key!==null?p.set(m.key,m):p.set(m.index,m),m=m.sibling;return p}function s(p,m){return p=Qt(p,m),p.index=0,p.sibling=null,p}function i(p,m,y){return p.index=y,t?(y=p.alternate,y!==null?(y=y.index,y<m?(p.flags|=2,m):y):(p.flags|=2,m)):(p.flags|=1048576,m)}function o(p){return t&&p.alternate===null&&(p.flags|=2),p}function a(p,m,y,_){return m===null||m.tag!==6?(m=Ya(y,p.mode,_),m.return=p,m):(m=s(m,y),m.return=p,m)}function l(p,m,y,_){var S=y.type;return S===Mr?d(p,m,y.props.children,_,y.key):m!==null&&(m.elementType===S||typeof S=="object"&&S!==null&&S.$$typeof===Dt&&Id(S)===m.type)?(_=s(m,y.props),_.ref=Jn(p,m,y),_.return=p,_):(_=qi(y.type,y.key,y.props,null,p.mode,_),_.ref=Jn(p,m,y),_.return=p,_)}function u(p,m,y,_){return m===null||m.tag!==4||m.stateNode.containerInfo!==y.containerInfo||m.stateNode.implementation!==y.implementation?(m=Xa(y,p.mode,_),m.return=p,m):(m=s(m,y.children||[]),m.return=p,m)}function d(p,m,y,_,S){return m===null||m.tag!==7?(m=mr(y,p.mode,_,S),m.return=p,m):(m=s(m,y),m.return=p,m)}function f(p,m,y){if(typeof m=="string"&&m!==""||typeof m=="number")return m=Ya(""+m,p.mode,y),m.return=p,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case vi:return y=qi(m.type,m.key,m.props,null,p.mode,y),y.ref=Jn(p,null,m),y.return=p,y;case Br:return m=Xa(m,p.mode,y),m.return=p,m;case Dt:var _=m._init;return f(p,_(m._payload),y)}if(es(m)||Vn(m))return m=mr(m,p.mode,y,null),m.return=p,m;Ii(p,m)}return null}function h(p,m,y,_){var S=m!==null?m.key:null;if(typeof y=="string"&&y!==""||typeof y=="number")return S!==null?null:a(p,m,""+y,_);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case vi:return y.key===S?l(p,m,y,_):null;case Br:return y.key===S?u(p,m,y,_):null;case Dt:return S=y._init,h(p,m,S(y._payload),_)}if(es(y)||Vn(y))return S!==null?null:d(p,m,y,_,null);Ii(p,y)}return null}function g(p,m,y,_,S){if(typeof _=="string"&&_!==""||typeof _=="number")return p=p.get(y)||null,a(m,p,""+_,S);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case vi:return p=p.get(_.key===null?y:_.key)||null,l(m,p,_,S);case Br:return p=p.get(_.key===null?y:_.key)||null,u(m,p,_,S);case Dt:var T=_._init;return g(p,m,y,T(_._payload),S)}if(es(_)||Vn(_))return p=p.get(y)||null,d(m,p,_,S,null);Ii(m,_)}return null}function v(p,m,y,_){for(var S=null,T=null,b=m,x=m=0,L=null;b!==null&&x<y.length;x++){b.index>x?(L=b,b=null):L=b.sibling;var I=h(p,b,y[x],_);if(I===null){b===null&&(b=L);break}t&&b&&I.alternate===null&&e(p,b),m=i(I,m,x),T===null?S=I:T.sibling=I,T=I,b=L}if(x===y.length)return r(p,b),G&&ur(p,x),S;if(b===null){for(;x<y.length;x++)b=f(p,y[x],_),b!==null&&(m=i(b,m,x),T===null?S=b:T.sibling=b,T=b);return G&&ur(p,x),S}for(b=n(p,b);x<y.length;x++)L=g(b,p,x,y[x],_),L!==null&&(t&&L.alternate!==null&&b.delete(L.key===null?x:L.key),m=i(L,m,x),T===null?S=L:T.sibling=L,T=L);return t&&b.forEach(function(Ie){return e(p,Ie)}),G&&ur(p,x),S}function w(p,m,y,_){var S=Vn(y);if(typeof S!="function")throw Error(R(150));if(y=S.call(y),y==null)throw Error(R(151));for(var T=S=null,b=m,x=m=0,L=null,I=y.next();b!==null&&!I.done;x++,I=y.next()){b.index>x?(L=b,b=null):L=b.sibling;var Ie=h(p,b,I.value,_);if(Ie===null){b===null&&(b=L);break}t&&b&&Ie.alternate===null&&e(p,b),m=i(Ie,m,x),T===null?S=Ie:T.sibling=Ie,T=Ie,b=L}if(I.done)return r(p,b),G&&ur(p,x),S;if(b===null){for(;!I.done;x++,I=y.next())I=f(p,I.value,_),I!==null&&(m=i(I,m,x),T===null?S=I:T.sibling=I,T=I);return G&&ur(p,x),S}for(b=n(p,b);!I.done;x++,I=y.next())I=g(b,p,x,I.value,_),I!==null&&(t&&I.alternate!==null&&b.delete(I.key===null?x:I.key),m=i(I,m,x),T===null?S=I:T.sibling=I,T=I);return t&&b.forEach(function(ke){return e(p,ke)}),G&&ur(p,x),S}function k(p,m,y,_){if(typeof y=="object"&&y!==null&&y.type===Mr&&y.key===null&&(y=y.props.children),typeof y=="object"&&y!==null){switch(y.$$typeof){case vi:e:{for(var S=y.key,T=m;T!==null;){if(T.key===S){if(S=y.type,S===Mr){if(T.tag===7){r(p,T.sibling),m=s(T,y.props.children),m.return=p,p=m;break e}}else if(T.elementType===S||typeof S=="object"&&S!==null&&S.$$typeof===Dt&&Id(S)===T.type){r(p,T.sibling),m=s(T,y.props),m.ref=Jn(p,T,y),m.return=p,p=m;break e}r(p,T);break}else e(p,T);T=T.sibling}y.type===Mr?(m=mr(y.props.children,p.mode,_,y.key),m.return=p,p=m):(_=qi(y.type,y.key,y.props,null,p.mode,_),_.ref=Jn(p,m,y),_.return=p,p=_)}return o(p);case Br:e:{for(T=y.key;m!==null;){if(m.key===T)if(m.tag===4&&m.stateNode.containerInfo===y.containerInfo&&m.stateNode.implementation===y.implementation){r(p,m.sibling),m=s(m,y.children||[]),m.return=p,p=m;break e}else{r(p,m);break}else e(p,m);m=m.sibling}m=Xa(y,p.mode,_),m.return=p,p=m}return o(p);case Dt:return T=y._init,k(p,m,T(y._payload),_)}if(es(y))return v(p,m,y,_);if(Vn(y))return w(p,m,y,_);Ii(p,y)}return typeof y=="string"&&y!==""||typeof y=="number"?(y=""+y,m!==null&&m.tag===6?(r(p,m.sibling),m=s(m,y),m.return=p,p=m):(r(p,m),m=Ya(y,p.mode,_),m.return=p,p=m),o(p)):r(p,m)}return k}var ln=nf(!0),sf=nf(!1),oo=er(null),ao=null,Jr=null,cu=null;function du(){cu=Jr=ao=null}function hu(t){var e=oo.current;K(oo),t._currentValue=e}function Cl(t,e,r){for(;t!==null;){var n=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,n!==null&&(n.childLanes|=e)):n!==null&&(n.childLanes&e)!==e&&(n.childLanes|=e),t===r)break;t=t.return}}function rn(t,e){ao=t,cu=Jr=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(Ce=!0),t.firstContext=null)}function Ke(t){var e=t._currentValue;if(cu!==t)if(t={context:t,memoizedValue:e,next:null},Jr===null){if(ao===null)throw Error(R(308));Jr=t,ao.dependencies={lanes:0,firstContext:t}}else Jr=Jr.next=t;return e}var hr=null;function fu(t){hr===null?hr=[t]:hr.push(t)}function of(t,e,r,n){var s=e.interleaved;return s===null?(r.next=r,fu(e)):(r.next=s.next,s.next=r),e.interleaved=r,xt(t,n)}function xt(t,e){t.lanes|=e;var r=t.alternate;for(r!==null&&(r.lanes|=e),r=t,t=t.return;t!==null;)t.childLanes|=e,r=t.alternate,r!==null&&(r.childLanes|=e),r=t,t=t.return;return r.tag===3?r.stateNode:null}var $t=!1;function pu(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function af(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Et(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function Kt(t,e,r){var n=t.updateQueue;if(n===null)return null;if(n=n.shared,U&2){var s=n.pending;return s===null?e.next=e:(e.next=s.next,s.next=e),n.pending=e,xt(t,r)}return s=n.interleaved,s===null?(e.next=e,fu(n)):(e.next=s.next,s.next=e),n.interleaved=e,xt(t,r)}function Bi(t,e,r){if(e=e.updateQueue,e!==null&&(e=e.shared,(r&4194240)!==0)){var n=e.lanes;n&=t.pendingLanes,r|=n,e.lanes=r,Zl(t,r)}}function jd(t,e){var r=t.updateQueue,n=t.alternate;if(n!==null&&(n=n.updateQueue,r===n)){var s=null,i=null;if(r=r.firstBaseUpdate,r!==null){do{var o={eventTime:r.eventTime,lane:r.lane,tag:r.tag,payload:r.payload,callback:r.callback,next:null};i===null?s=i=o:i=i.next=o,r=r.next}while(r!==null);i===null?s=i=e:i=i.next=e}else s=i=e;r={baseState:n.baseState,firstBaseUpdate:s,lastBaseUpdate:i,shared:n.shared,effects:n.effects},t.updateQueue=r;return}t=r.lastBaseUpdate,t===null?r.firstBaseUpdate=e:t.next=e,r.lastBaseUpdate=e}function lo(t,e,r,n){var s=t.updateQueue;$t=!1;var i=s.firstBaseUpdate,o=s.lastBaseUpdate,a=s.shared.pending;if(a!==null){s.shared.pending=null;var l=a,u=l.next;l.next=null,o===null?i=u:o.next=u,o=l;var d=t.alternate;d!==null&&(d=d.updateQueue,a=d.lastBaseUpdate,a!==o&&(a===null?d.firstBaseUpdate=u:a.next=u,d.lastBaseUpdate=l))}if(i!==null){var f=s.baseState;o=0,d=u=l=null,a=i;do{var h=a.lane,g=a.eventTime;if((n&h)===h){d!==null&&(d=d.next={eventTime:g,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var v=t,w=a;switch(h=e,g=r,w.tag){case 1:if(v=w.payload,typeof v=="function"){f=v.call(g,f,h);break e}f=v;break e;case 3:v.flags=v.flags&-65537|128;case 0:if(v=w.payload,h=typeof v=="function"?v.call(g,f,h):v,h==null)break e;f=Y({},f,h);break e;case 2:$t=!0}}a.callback!==null&&a.lane!==0&&(t.flags|=64,h=s.effects,h===null?s.effects=[a]:h.push(a))}else g={eventTime:g,lane:h,tag:a.tag,payload:a.payload,callback:a.callback,next:null},d===null?(u=d=g,l=f):d=d.next=g,o|=h;if(a=a.next,a===null){if(a=s.shared.pending,a===null)break;h=a,a=h.next,h.next=null,s.lastBaseUpdate=h,s.shared.pending=null}}while(!0);if(d===null&&(l=f),s.baseState=l,s.firstBaseUpdate=u,s.lastBaseUpdate=d,e=s.shared.interleaved,e!==null){s=e;do o|=s.lane,s=s.next;while(s!==e)}else i===null&&(s.shared.lanes=0);wr|=o,t.lanes=o,t.memoizedState=f}}function Ld(t,e,r){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var n=t[e],s=n.callback;if(s!==null){if(n.callback=null,n=r,typeof s!="function")throw Error(R(191,s));s.call(n)}}}var Os={},dt=er(Os),bs=er(Os),Es=er(Os);function fr(t){if(t===Os)throw Error(R(174));return t}function mu(t,e){switch(z(Es,e),z(bs,t),z(dt,Os),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:ll(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=ll(e,t)}K(dt),z(dt,e)}function un(){K(dt),K(bs),K(Es)}function lf(t){fr(Es.current);var e=fr(dt.current),r=ll(e,t.type);e!==r&&(z(bs,t),z(dt,r))}function gu(t){bs.current===t&&(K(dt),K(bs))}var J=er(0);function uo(t){for(var e=t;e!==null;){if(e.tag===13){var r=e.memoizedState;if(r!==null&&(r=r.dehydrated,r===null||r.data==="$?"||r.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Va=[];function yu(){for(var t=0;t<Va.length;t++)Va[t]._workInProgressVersionPrimary=null;Va.length=0}var Mi=At.ReactCurrentDispatcher,qa=At.ReactCurrentBatchConfig,vr=0,Q=null,se=null,le=null,co=!1,ls=!1,Ts=0,vv=0;function ge(){throw Error(R(321))}function vu(t,e){if(e===null)return!1;for(var r=0;r<e.length&&r<t.length;r++)if(!st(t[r],e[r]))return!1;return!0}function wu(t,e,r,n,s,i){if(vr=i,Q=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Mi.current=t===null||t.memoizedState===null?Sv:bv,t=r(n,s),ls){i=0;do{if(ls=!1,Ts=0,25<=i)throw Error(R(301));i+=1,le=se=null,e.updateQueue=null,Mi.current=Ev,t=r(n,s)}while(ls)}if(Mi.current=ho,e=se!==null&&se.next!==null,vr=0,le=se=Q=null,co=!1,e)throw Error(R(300));return t}function _u(){var t=Ts!==0;return Ts=0,t}function lt(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return le===null?Q.memoizedState=le=t:le=le.next=t,le}function Ge(){if(se===null){var t=Q.alternate;t=t!==null?t.memoizedState:null}else t=se.next;var e=le===null?Q.memoizedState:le.next;if(e!==null)le=e,se=t;else{if(t===null)throw Error(R(310));se=t,t={memoizedState:se.memoizedState,baseState:se.baseState,baseQueue:se.baseQueue,queue:se.queue,next:null},le===null?Q.memoizedState=le=t:le=le.next=t}return le}function Rs(t,e){return typeof e=="function"?e(t):e}function Ka(t){var e=Ge(),r=e.queue;if(r===null)throw Error(R(311));r.lastRenderedReducer=t;var n=se,s=n.baseQueue,i=r.pending;if(i!==null){if(s!==null){var o=s.next;s.next=i.next,i.next=o}n.baseQueue=s=i,r.pending=null}if(s!==null){i=s.next,n=n.baseState;var a=o=null,l=null,u=i;do{var d=u.lane;if((vr&d)===d)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),n=u.hasEagerState?u.eagerState:t(n,u.action);else{var f={lane:d,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(a=l=f,o=n):l=l.next=f,Q.lanes|=d,wr|=d}u=u.next}while(u!==null&&u!==i);l===null?o=n:l.next=a,st(n,e.memoizedState)||(Ce=!0),e.memoizedState=n,e.baseState=o,e.baseQueue=l,r.lastRenderedState=n}if(t=r.interleaved,t!==null){s=t;do i=s.lane,Q.lanes|=i,wr|=i,s=s.next;while(s!==t)}else s===null&&(r.lanes=0);return[e.memoizedState,r.dispatch]}function Ga(t){var e=Ge(),r=e.queue;if(r===null)throw Error(R(311));r.lastRenderedReducer=t;var n=r.dispatch,s=r.pending,i=e.memoizedState;if(s!==null){r.pending=null;var o=s=s.next;do i=t(i,o.action),o=o.next;while(o!==s);st(i,e.memoizedState)||(Ce=!0),e.memoizedState=i,e.baseQueue===null&&(e.baseState=i),r.lastRenderedState=i}return[i,n]}function uf(){}function cf(t,e){var r=Q,n=Ge(),s=e(),i=!st(n.memoizedState,s);if(i&&(n.memoizedState=s,Ce=!0),n=n.queue,ku(ff.bind(null,r,n,t),[t]),n.getSnapshot!==e||i||le!==null&&le.memoizedState.tag&1){if(r.flags|=2048,xs(9,hf.bind(null,r,n,s,e),void 0,null),ue===null)throw Error(R(349));vr&30||df(r,e,s)}return s}function df(t,e,r){t.flags|=16384,t={getSnapshot:e,value:r},e=Q.updateQueue,e===null?(e={lastEffect:null,stores:null},Q.updateQueue=e,e.stores=[t]):(r=e.stores,r===null?e.stores=[t]:r.push(t))}function hf(t,e,r,n){e.value=r,e.getSnapshot=n,pf(e)&&mf(t)}function ff(t,e,r){return r(function(){pf(e)&&mf(t)})}function pf(t){var e=t.getSnapshot;t=t.value;try{var r=e();return!st(t,r)}catch{return!0}}function mf(t){var e=xt(t,1);e!==null&&nt(e,t,1,-1)}function Ud(t){var e=lt();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Rs,lastRenderedState:t},e.queue=t,t=t.dispatch=kv.bind(null,Q,t),[e.memoizedState,t]}function xs(t,e,r,n){return t={tag:t,create:e,destroy:r,deps:n,next:null},e=Q.updateQueue,e===null?(e={lastEffect:null,stores:null},Q.updateQueue=e,e.lastEffect=t.next=t):(r=e.lastEffect,r===null?e.lastEffect=t.next=t:(n=r.next,r.next=t,t.next=n,e.lastEffect=t)),t}function gf(){return Ge().memoizedState}function zi(t,e,r,n){var s=lt();Q.flags|=t,s.memoizedState=xs(1|e,r,void 0,n===void 0?null:n)}function Eo(t,e,r,n){var s=Ge();n=n===void 0?null:n;var i=void 0;if(se!==null){var o=se.memoizedState;if(i=o.destroy,n!==null&&vu(n,o.deps)){s.memoizedState=xs(e,r,i,n);return}}Q.flags|=t,s.memoizedState=xs(1|e,r,i,n)}function Dd(t,e){return zi(8390656,8,t,e)}function ku(t,e){return Eo(2048,8,t,e)}function yf(t,e){return Eo(4,2,t,e)}function vf(t,e){return Eo(4,4,t,e)}function wf(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function _f(t,e,r){return r=r!=null?r.concat([t]):null,Eo(4,4,wf.bind(null,e,t),r)}function Su(){}function kf(t,e){var r=Ge();e=e===void 0?null:e;var n=r.memoizedState;return n!==null&&e!==null&&vu(e,n[1])?n[0]:(r.memoizedState=[t,e],t)}function Sf(t,e){var r=Ge();e=e===void 0?null:e;var n=r.memoizedState;return n!==null&&e!==null&&vu(e,n[1])?n[0]:(t=t(),r.memoizedState=[t,e],t)}function bf(t,e,r){return vr&21?(st(r,e)||(r=xh(),Q.lanes|=r,wr|=r,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,Ce=!0),t.memoizedState=r)}function wv(t,e){var r=$;$=r!==0&&4>r?r:4,t(!0);var n=qa.transition;qa.transition={};try{t(!1),e()}finally{$=r,qa.transition=n}}function Ef(){return Ge().memoizedState}function _v(t,e,r){var n=Jt(t);if(r={lane:n,action:r,hasEagerState:!1,eagerState:null,next:null},Tf(t))Rf(e,r);else if(r=of(t,e,r,n),r!==null){var s=Ee();nt(r,t,n,s),xf(r,e,n)}}function kv(t,e,r){var n=Jt(t),s={lane:n,action:r,hasEagerState:!1,eagerState:null,next:null};if(Tf(t))Rf(e,s);else{var i=t.alternate;if(t.lanes===0&&(i===null||i.lanes===0)&&(i=e.lastRenderedReducer,i!==null))try{var o=e.lastRenderedState,a=i(o,r);if(s.hasEagerState=!0,s.eagerState=a,st(a,o)){var l=e.interleaved;l===null?(s.next=s,fu(e)):(s.next=l.next,l.next=s),e.interleaved=s;return}}catch{}finally{}r=of(t,e,s,n),r!==null&&(s=Ee(),nt(r,t,n,s),xf(r,e,n))}}function Tf(t){var e=t.alternate;return t===Q||e!==null&&e===Q}function Rf(t,e){ls=co=!0;var r=t.pending;r===null?e.next=e:(e.next=r.next,r.next=e),t.pending=e}function xf(t,e,r){if(r&4194240){var n=e.lanes;n&=t.pendingLanes,r|=n,e.lanes=r,Zl(t,r)}}var ho={readContext:Ke,useCallback:ge,useContext:ge,useEffect:ge,useImperativeHandle:ge,useInsertionEffect:ge,useLayoutEffect:ge,useMemo:ge,useReducer:ge,useRef:ge,useState:ge,useDebugValue:ge,useDeferredValue:ge,useTransition:ge,useMutableSource:ge,useSyncExternalStore:ge,useId:ge,unstable_isNewReconciler:!1},Sv={readContext:Ke,useCallback:function(t,e){return lt().memoizedState=[t,e===void 0?null:e],t},useContext:Ke,useEffect:Dd,useImperativeHandle:function(t,e,r){return r=r!=null?r.concat([t]):null,zi(4194308,4,wf.bind(null,e,t),r)},useLayoutEffect:function(t,e){return zi(4194308,4,t,e)},useInsertionEffect:function(t,e){return zi(4,2,t,e)},useMemo:function(t,e){var r=lt();return e=e===void 0?null:e,t=t(),r.memoizedState=[t,e],t},useReducer:function(t,e,r){var n=lt();return e=r!==void 0?r(e):e,n.memoizedState=n.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},n.queue=t,t=t.dispatch=_v.bind(null,Q,t),[n.memoizedState,t]},useRef:function(t){var e=lt();return t={current:t},e.memoizedState=t},useState:Ud,useDebugValue:Su,useDeferredValue:function(t){return lt().memoizedState=t},useTransition:function(){var t=Ud(!1),e=t[0];return t=wv.bind(null,t[1]),lt().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,r){var n=Q,s=lt();if(G){if(r===void 0)throw Error(R(407));r=r()}else{if(r=e(),ue===null)throw Error(R(349));vr&30||df(n,e,r)}s.memoizedState=r;var i={value:r,getSnapshot:e};return s.queue=i,Dd(ff.bind(null,n,i,t),[t]),n.flags|=2048,xs(9,hf.bind(null,n,i,r,e),void 0,null),r},useId:function(){var t=lt(),e=ue.identifierPrefix;if(G){var r=bt,n=St;r=(n&~(1<<32-rt(n)-1)).toString(32)+r,e=":"+e+"R"+r,r=Ts++,0<r&&(e+="H"+r.toString(32)),e+=":"}else r=vv++,e=":"+e+"r"+r.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},bv={readContext:Ke,useCallback:kf,useContext:Ke,useEffect:ku,useImperativeHandle:_f,useInsertionEffect:yf,useLayoutEffect:vf,useMemo:Sf,useReducer:Ka,useRef:gf,useState:function(){return Ka(Rs)},useDebugValue:Su,useDeferredValue:function(t){var e=Ge();return bf(e,se.memoizedState,t)},useTransition:function(){var t=Ka(Rs)[0],e=Ge().memoizedState;return[t,e]},useMutableSource:uf,useSyncExternalStore:cf,useId:Ef,unstable_isNewReconciler:!1},Ev={readContext:Ke,useCallback:kf,useContext:Ke,useEffect:ku,useImperativeHandle:_f,useInsertionEffect:yf,useLayoutEffect:vf,useMemo:Sf,useReducer:Ga,useRef:gf,useState:function(){return Ga(Rs)},useDebugValue:Su,useDeferredValue:function(t){var e=Ge();return se===null?e.memoizedState=t:bf(e,se.memoizedState,t)},useTransition:function(){var t=Ga(Rs)[0],e=Ge().memoizedState;return[t,e]},useMutableSource:uf,useSyncExternalStore:cf,useId:Ef,unstable_isNewReconciler:!1};function Ze(t,e){if(t&&t.defaultProps){e=Y({},e),t=t.defaultProps;for(var r in t)e[r]===void 0&&(e[r]=t[r]);return e}return e}function Al(t,e,r,n){e=t.memoizedState,r=r(n,e),r=r==null?e:Y({},e,r),t.memoizedState=r,t.lanes===0&&(t.updateQueue.baseState=r)}var To={isMounted:function(t){return(t=t._reactInternals)?Sr(t)===t:!1},enqueueSetState:function(t,e,r){t=t._reactInternals;var n=Ee(),s=Jt(t),i=Et(n,s);i.payload=e,r!=null&&(i.callback=r),e=Kt(t,i,s),e!==null&&(nt(e,t,s,n),Bi(e,t,s))},enqueueReplaceState:function(t,e,r){t=t._reactInternals;var n=Ee(),s=Jt(t),i=Et(n,s);i.tag=1,i.payload=e,r!=null&&(i.callback=r),e=Kt(t,i,s),e!==null&&(nt(e,t,s,n),Bi(e,t,s))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var r=Ee(),n=Jt(t),s=Et(r,n);s.tag=2,e!=null&&(s.callback=e),e=Kt(t,s,n),e!==null&&(nt(e,t,n,r),Bi(e,t,n))}};function $d(t,e,r,n,s,i,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(n,i,o):e.prototype&&e.prototype.isPureReactComponent?!ws(r,n)||!ws(s,i):!0}function Cf(t,e,r){var n=!1,s=Xt,i=e.contextType;return typeof i=="object"&&i!==null?i=Ke(i):(s=Ne(e)?gr:we.current,n=e.contextTypes,i=(n=n!=null)?on(t,s):Xt),e=new e(r,i),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=To,t.stateNode=e,e._reactInternals=t,n&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=s,t.__reactInternalMemoizedMaskedChildContext=i),e}function Fd(t,e,r,n){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(r,n),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(r,n),e.state!==t&&To.enqueueReplaceState(e,e.state,null)}function Nl(t,e,r,n){var s=t.stateNode;s.props=r,s.state=t.memoizedState,s.refs={},pu(t);var i=e.contextType;typeof i=="object"&&i!==null?s.context=Ke(i):(i=Ne(e)?gr:we.current,s.context=on(t,i)),s.state=t.memoizedState,i=e.getDerivedStateFromProps,typeof i=="function"&&(Al(t,e,i,r),s.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(e=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),e!==s.state&&To.enqueueReplaceState(s,s.state,null),lo(t,r,s,n),s.state=t.memoizedState),typeof s.componentDidMount=="function"&&(t.flags|=4194308)}function cn(t,e){try{var r="",n=e;do r+=ey(n),n=n.return;while(n);var s=r}catch(i){s=`
Error generating stack: `+i.message+`
`+i.stack}return{value:t,source:e,stack:s,digest:null}}function Ja(t,e,r){return{value:t,source:null,stack:r??null,digest:e??null}}function Pl(t,e){try{console.error(e.value)}catch(r){setTimeout(function(){throw r})}}var Tv=typeof WeakMap=="function"?WeakMap:Map;function Af(t,e,r){r=Et(-1,r),r.tag=3,r.payload={element:null};var n=e.value;return r.callback=function(){po||(po=!0,Ml=n),Pl(t,e)},r}function Nf(t,e,r){r=Et(-1,r),r.tag=3;var n=t.type.getDerivedStateFromError;if(typeof n=="function"){var s=e.value;r.payload=function(){return n(s)},r.callback=function(){Pl(t,e)}}var i=t.stateNode;return i!==null&&typeof i.componentDidCatch=="function"&&(r.callback=function(){Pl(t,e),typeof n!="function"&&(Gt===null?Gt=new Set([this]):Gt.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),r}function Bd(t,e,r){var n=t.pingCache;if(n===null){n=t.pingCache=new Tv;var s=new Set;n.set(e,s)}else s=n.get(e),s===void 0&&(s=new Set,n.set(e,s));s.has(r)||(s.add(r),t=Fv.bind(null,t,e,r),e.then(t,t))}function Md(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function zd(t,e,r,n,s){return t.mode&1?(t.flags|=65536,t.lanes=s,t):(t===e?t.flags|=65536:(t.flags|=128,r.flags|=131072,r.flags&=-52805,r.tag===1&&(r.alternate===null?r.tag=17:(e=Et(-1,1),e.tag=2,Kt(r,e,1))),r.lanes|=1),t)}var Rv=At.ReactCurrentOwner,Ce=!1;function be(t,e,r,n){e.child=t===null?sf(e,null,r,n):ln(e,t.child,r,n)}function Wd(t,e,r,n,s){r=r.render;var i=e.ref;return rn(e,s),n=wu(t,e,r,n,i,s),r=_u(),t!==null&&!Ce?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~s,Ct(t,e,s)):(G&&r&&au(e),e.flags|=1,be(t,e,n,s),e.child)}function Hd(t,e,r,n,s){if(t===null){var i=r.type;return typeof i=="function"&&!Nu(i)&&i.defaultProps===void 0&&r.compare===null&&r.defaultProps===void 0?(e.tag=15,e.type=i,Pf(t,e,i,n,s)):(t=qi(r.type,null,n,e,e.mode,s),t.ref=e.ref,t.return=e,e.child=t)}if(i=t.child,!(t.lanes&s)){var o=i.memoizedProps;if(r=r.compare,r=r!==null?r:ws,r(o,n)&&t.ref===e.ref)return Ct(t,e,s)}return e.flags|=1,t=Qt(i,n),t.ref=e.ref,t.return=e,e.child=t}function Pf(t,e,r,n,s){if(t!==null){var i=t.memoizedProps;if(ws(i,n)&&t.ref===e.ref)if(Ce=!1,e.pendingProps=n=i,(t.lanes&s)!==0)t.flags&131072&&(Ce=!0);else return e.lanes=t.lanes,Ct(t,e,s)}return Ol(t,e,r,n,s)}function Of(t,e,r){var n=e.pendingProps,s=n.children,i=t!==null?t.memoizedState:null;if(n.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},z(Yr,je),je|=r;else{if(!(r&1073741824))return t=i!==null?i.baseLanes|r:r,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,z(Yr,je),je|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},n=i!==null?i.baseLanes:r,z(Yr,je),je|=n}else i!==null?(n=i.baseLanes|r,e.memoizedState=null):n=r,z(Yr,je),je|=n;return be(t,e,s,r),e.child}function If(t,e){var r=e.ref;(t===null&&r!==null||t!==null&&t.ref!==r)&&(e.flags|=512,e.flags|=2097152)}function Ol(t,e,r,n,s){var i=Ne(r)?gr:we.current;return i=on(e,i),rn(e,s),r=wu(t,e,r,n,i,s),n=_u(),t!==null&&!Ce?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~s,Ct(t,e,s)):(G&&n&&au(e),e.flags|=1,be(t,e,r,s),e.child)}function Vd(t,e,r,n,s){if(Ne(r)){var i=!0;no(e)}else i=!1;if(rn(e,s),e.stateNode===null)Wi(t,e),Cf(e,r,n),Nl(e,r,n,s),n=!0;else if(t===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,u=r.contextType;typeof u=="object"&&u!==null?u=Ke(u):(u=Ne(r)?gr:we.current,u=on(e,u));var d=r.getDerivedStateFromProps,f=typeof d=="function"||typeof o.getSnapshotBeforeUpdate=="function";f||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==n||l!==u)&&Fd(e,o,n,u),$t=!1;var h=e.memoizedState;o.state=h,lo(e,n,o,s),l=e.memoizedState,a!==n||h!==l||Ae.current||$t?(typeof d=="function"&&(Al(e,r,d,n),l=e.memoizedState),(a=$t||$d(e,r,a,n,h,l,u))?(f||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=n,e.memoizedState=l),o.props=n,o.state=l,o.context=u,n=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),n=!1)}else{o=e.stateNode,af(t,e),a=e.memoizedProps,u=e.type===e.elementType?a:Ze(e.type,a),o.props=u,f=e.pendingProps,h=o.context,l=r.contextType,typeof l=="object"&&l!==null?l=Ke(l):(l=Ne(r)?gr:we.current,l=on(e,l));var g=r.getDerivedStateFromProps;(d=typeof g=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==f||h!==l)&&Fd(e,o,n,l),$t=!1,h=e.memoizedState,o.state=h,lo(e,n,o,s);var v=e.memoizedState;a!==f||h!==v||Ae.current||$t?(typeof g=="function"&&(Al(e,r,g,n),v=e.memoizedState),(u=$t||$d(e,r,u,n,h,v,l)||!1)?(d||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(n,v,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(n,v,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&h===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&h===t.memoizedState||(e.flags|=1024),e.memoizedProps=n,e.memoizedState=v),o.props=n,o.state=v,o.context=l,n=u):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&h===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&h===t.memoizedState||(e.flags|=1024),n=!1)}return Il(t,e,r,n,i,s)}function Il(t,e,r,n,s,i){If(t,e);var o=(e.flags&128)!==0;if(!n&&!o)return s&&Nd(e,r,!1),Ct(t,e,i);n=e.stateNode,Rv.current=e;var a=o&&typeof r.getDerivedStateFromError!="function"?null:n.render();return e.flags|=1,t!==null&&o?(e.child=ln(e,t.child,null,i),e.child=ln(e,null,a,i)):be(t,e,a,i),e.memoizedState=n.state,s&&Nd(e,r,!0),e.child}function jf(t){var e=t.stateNode;e.pendingContext?Ad(t,e.pendingContext,e.pendingContext!==e.context):e.context&&Ad(t,e.context,!1),mu(t,e.containerInfo)}function qd(t,e,r,n,s){return an(),uu(s),e.flags|=256,be(t,e,r,n),e.child}var jl={dehydrated:null,treeContext:null,retryLane:0};function Ll(t){return{baseLanes:t,cachePool:null,transitions:null}}function Lf(t,e,r){var n=e.pendingProps,s=J.current,i=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=t!==null&&t.memoizedState===null?!1:(s&2)!==0),a?(i=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(s|=1),z(J,s&1),t===null)return xl(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=n.children,t=n.fallback,i?(n=e.mode,i=e.child,o={mode:"hidden",children:o},!(n&1)&&i!==null?(i.childLanes=0,i.pendingProps=o):i=Co(o,n,0,null),t=mr(t,n,r,null),i.return=e,t.return=e,i.sibling=t,e.child=i,e.child.memoizedState=Ll(r),e.memoizedState=jl,t):bu(e,o));if(s=t.memoizedState,s!==null&&(a=s.dehydrated,a!==null))return xv(t,e,o,n,a,s,r);if(i){i=n.fallback,o=e.mode,s=t.child,a=s.sibling;var l={mode:"hidden",children:n.children};return!(o&1)&&e.child!==s?(n=e.child,n.childLanes=0,n.pendingProps=l,e.deletions=null):(n=Qt(s,l),n.subtreeFlags=s.subtreeFlags&14680064),a!==null?i=Qt(a,i):(i=mr(i,o,r,null),i.flags|=2),i.return=e,n.return=e,n.sibling=i,e.child=n,n=i,i=e.child,o=t.child.memoizedState,o=o===null?Ll(r):{baseLanes:o.baseLanes|r,cachePool:null,transitions:o.transitions},i.memoizedState=o,i.childLanes=t.childLanes&~r,e.memoizedState=jl,n}return i=t.child,t=i.sibling,n=Qt(i,{mode:"visible",children:n.children}),!(e.mode&1)&&(n.lanes=r),n.return=e,n.sibling=null,t!==null&&(r=e.deletions,r===null?(e.deletions=[t],e.flags|=16):r.push(t)),e.child=n,e.memoizedState=null,n}function bu(t,e){return e=Co({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function ji(t,e,r,n){return n!==null&&uu(n),ln(e,t.child,null,r),t=bu(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function xv(t,e,r,n,s,i,o){if(r)return e.flags&256?(e.flags&=-257,n=Ja(Error(R(422))),ji(t,e,o,n)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(i=n.fallback,s=e.mode,n=Co({mode:"visible",children:n.children},s,0,null),i=mr(i,s,o,null),i.flags|=2,n.return=e,i.return=e,n.sibling=i,e.child=n,e.mode&1&&ln(e,t.child,null,o),e.child.memoizedState=Ll(o),e.memoizedState=jl,i);if(!(e.mode&1))return ji(t,e,o,null);if(s.data==="$!"){if(n=s.nextSibling&&s.nextSibling.dataset,n)var a=n.dgst;return n=a,i=Error(R(419)),n=Ja(i,n,void 0),ji(t,e,o,n)}if(a=(o&t.childLanes)!==0,Ce||a){if(n=ue,n!==null){switch(o&-o){case 4:s=2;break;case 16:s=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:s=32;break;case 536870912:s=268435456;break;default:s=0}s=s&(n.suspendedLanes|o)?0:s,s!==0&&s!==i.retryLane&&(i.retryLane=s,xt(t,s),nt(n,t,s,-1))}return Au(),n=Ja(Error(R(421))),ji(t,e,o,n)}return s.data==="$?"?(e.flags|=128,e.child=t.child,e=Bv.bind(null,t),s._reactRetry=e,null):(t=i.treeContext,Le=qt(s.nextSibling),Ue=e,G=!0,tt=null,t!==null&&(We[He++]=St,We[He++]=bt,We[He++]=yr,St=t.id,bt=t.overflow,yr=e),e=bu(e,n.children),e.flags|=4096,e)}function Kd(t,e,r){t.lanes|=e;var n=t.alternate;n!==null&&(n.lanes|=e),Cl(t.return,e,r)}function Qa(t,e,r,n,s){var i=t.memoizedState;i===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:n,tail:r,tailMode:s}:(i.isBackwards=e,i.rendering=null,i.renderingStartTime=0,i.last=n,i.tail=r,i.tailMode=s)}function Uf(t,e,r){var n=e.pendingProps,s=n.revealOrder,i=n.tail;if(be(t,e,n.children,r),n=J.current,n&2)n=n&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Kd(t,r,e);else if(t.tag===19)Kd(t,r,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}n&=1}if(z(J,n),!(e.mode&1))e.memoizedState=null;else switch(s){case"forwards":for(r=e.child,s=null;r!==null;)t=r.alternate,t!==null&&uo(t)===null&&(s=r),r=r.sibling;r=s,r===null?(s=e.child,e.child=null):(s=r.sibling,r.sibling=null),Qa(e,!1,s,r,i);break;case"backwards":for(r=null,s=e.child,e.child=null;s!==null;){if(t=s.alternate,t!==null&&uo(t)===null){e.child=s;break}t=s.sibling,s.sibling=r,r=s,s=t}Qa(e,!0,r,null,i);break;case"together":Qa(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Wi(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function Ct(t,e,r){if(t!==null&&(e.dependencies=t.dependencies),wr|=e.lanes,!(r&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(R(153));if(e.child!==null){for(t=e.child,r=Qt(t,t.pendingProps),e.child=r,r.return=e;t.sibling!==null;)t=t.sibling,r=r.sibling=Qt(t,t.pendingProps),r.return=e;r.sibling=null}return e.child}function Cv(t,e,r){switch(e.tag){case 3:jf(e),an();break;case 5:lf(e);break;case 1:Ne(e.type)&&no(e);break;case 4:mu(e,e.stateNode.containerInfo);break;case 10:var n=e.type._context,s=e.memoizedProps.value;z(oo,n._currentValue),n._currentValue=s;break;case 13:if(n=e.memoizedState,n!==null)return n.dehydrated!==null?(z(J,J.current&1),e.flags|=128,null):r&e.child.childLanes?Lf(t,e,r):(z(J,J.current&1),t=Ct(t,e,r),t!==null?t.sibling:null);z(J,J.current&1);break;case 19:if(n=(r&e.childLanes)!==0,t.flags&128){if(n)return Uf(t,e,r);e.flags|=128}if(s=e.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),z(J,J.current),n)break;return null;case 22:case 23:return e.lanes=0,Of(t,e,r)}return Ct(t,e,r)}var Df,Ul,$f,Ff;Df=function(t,e){for(var r=e.child;r!==null;){if(r.tag===5||r.tag===6)t.appendChild(r.stateNode);else if(r.tag!==4&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===e)break;for(;r.sibling===null;){if(r.return===null||r.return===e)return;r=r.return}r.sibling.return=r.return,r=r.sibling}};Ul=function(){};$f=function(t,e,r,n){var s=t.memoizedProps;if(s!==n){t=e.stateNode,fr(dt.current);var i=null;switch(r){case"input":s=sl(t,s),n=sl(t,n),i=[];break;case"select":s=Y({},s,{value:void 0}),n=Y({},n,{value:void 0}),i=[];break;case"textarea":s=al(t,s),n=al(t,n),i=[];break;default:typeof s.onClick!="function"&&typeof n.onClick=="function"&&(t.onclick=to)}ul(r,n);var o;r=null;for(u in s)if(!n.hasOwnProperty(u)&&s.hasOwnProperty(u)&&s[u]!=null)if(u==="style"){var a=s[u];for(o in a)a.hasOwnProperty(o)&&(r||(r={}),r[o]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(hs.hasOwnProperty(u)?i||(i=[]):(i=i||[]).push(u,null));for(u in n){var l=n[u];if(a=s?.[u],n.hasOwnProperty(u)&&l!==a&&(l!=null||a!=null))if(u==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(r||(r={}),r[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(r||(r={}),r[o]=l[o])}else r||(i||(i=[]),i.push(u,r)),r=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(i=i||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(i=i||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(hs.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&q("scroll",t),i||a===l||(i=[])):(i=i||[]).push(u,l))}r&&(i=i||[]).push("style",r);var u=i;(e.updateQueue=u)&&(e.flags|=4)}};Ff=function(t,e,r,n){r!==n&&(e.flags|=4)};function Qn(t,e){if(!G)switch(t.tailMode){case"hidden":e=t.tail;for(var r=null;e!==null;)e.alternate!==null&&(r=e),e=e.sibling;r===null?t.tail=null:r.sibling=null;break;case"collapsed":r=t.tail;for(var n=null;r!==null;)r.alternate!==null&&(n=r),r=r.sibling;n===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:n.sibling=null}}function ye(t){var e=t.alternate!==null&&t.alternate.child===t.child,r=0,n=0;if(e)for(var s=t.child;s!==null;)r|=s.lanes|s.childLanes,n|=s.subtreeFlags&14680064,n|=s.flags&14680064,s.return=t,s=s.sibling;else for(s=t.child;s!==null;)r|=s.lanes|s.childLanes,n|=s.subtreeFlags,n|=s.flags,s.return=t,s=s.sibling;return t.subtreeFlags|=n,t.childLanes=r,e}function Av(t,e,r){var n=e.pendingProps;switch(lu(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ye(e),null;case 1:return Ne(e.type)&&ro(),ye(e),null;case 3:return n=e.stateNode,un(),K(Ae),K(we),yu(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(t===null||t.child===null)&&(Oi(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,tt!==null&&(Hl(tt),tt=null))),Ul(t,e),ye(e),null;case 5:gu(e);var s=fr(Es.current);if(r=e.type,t!==null&&e.stateNode!=null)$f(t,e,r,n,s),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!n){if(e.stateNode===null)throw Error(R(166));return ye(e),null}if(t=fr(dt.current),Oi(e)){n=e.stateNode,r=e.type;var i=e.memoizedProps;switch(n[ut]=e,n[Ss]=i,t=(e.mode&1)!==0,r){case"dialog":q("cancel",n),q("close",n);break;case"iframe":case"object":case"embed":q("load",n);break;case"video":case"audio":for(s=0;s<rs.length;s++)q(rs[s],n);break;case"source":q("error",n);break;case"img":case"image":case"link":q("error",n),q("load",n);break;case"details":q("toggle",n);break;case"input":td(n,i),q("invalid",n);break;case"select":n._wrapperState={wasMultiple:!!i.multiple},q("invalid",n);break;case"textarea":nd(n,i),q("invalid",n)}ul(r,i),s=null;for(var o in i)if(i.hasOwnProperty(o)){var a=i[o];o==="children"?typeof a=="string"?n.textContent!==a&&(i.suppressHydrationWarning!==!0&&Pi(n.textContent,a,t),s=["children",a]):typeof a=="number"&&n.textContent!==""+a&&(i.suppressHydrationWarning!==!0&&Pi(n.textContent,a,t),s=["children",""+a]):hs.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&q("scroll",n)}switch(r){case"input":wi(n),rd(n,i,!0);break;case"textarea":wi(n),sd(n);break;case"select":case"option":break;default:typeof i.onClick=="function"&&(n.onclick=to)}n=s,e.updateQueue=n,n!==null&&(e.flags|=4)}else{o=s.nodeType===9?s:s.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=hh(r)),t==="http://www.w3.org/1999/xhtml"?r==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof n.is=="string"?t=o.createElement(r,{is:n.is}):(t=o.createElement(r),r==="select"&&(o=t,n.multiple?o.multiple=!0:n.size&&(o.size=n.size))):t=o.createElementNS(t,r),t[ut]=e,t[Ss]=n,Df(t,e,!1,!1),e.stateNode=t;e:{switch(o=cl(r,n),r){case"dialog":q("cancel",t),q("close",t),s=n;break;case"iframe":case"object":case"embed":q("load",t),s=n;break;case"video":case"audio":for(s=0;s<rs.length;s++)q(rs[s],t);s=n;break;case"source":q("error",t),s=n;break;case"img":case"image":case"link":q("error",t),q("load",t),s=n;break;case"details":q("toggle",t),s=n;break;case"input":td(t,n),s=sl(t,n),q("invalid",t);break;case"option":s=n;break;case"select":t._wrapperState={wasMultiple:!!n.multiple},s=Y({},n,{value:void 0}),q("invalid",t);break;case"textarea":nd(t,n),s=al(t,n),q("invalid",t);break;default:s=n}ul(r,s),a=s;for(i in a)if(a.hasOwnProperty(i)){var l=a[i];i==="style"?mh(t,l):i==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&fh(t,l)):i==="children"?typeof l=="string"?(r!=="textarea"||l!=="")&&fs(t,l):typeof l=="number"&&fs(t,""+l):i!=="suppressContentEditableWarning"&&i!=="suppressHydrationWarning"&&i!=="autoFocus"&&(hs.hasOwnProperty(i)?l!=null&&i==="onScroll"&&q("scroll",t):l!=null&&Kl(t,i,l,o))}switch(r){case"input":wi(t),rd(t,n,!1);break;case"textarea":wi(t),sd(t);break;case"option":n.value!=null&&t.setAttribute("value",""+Yt(n.value));break;case"select":t.multiple=!!n.multiple,i=n.value,i!=null?Xr(t,!!n.multiple,i,!1):n.defaultValue!=null&&Xr(t,!!n.multiple,n.defaultValue,!0);break;default:typeof s.onClick=="function"&&(t.onclick=to)}switch(r){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}}n&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return ye(e),null;case 6:if(t&&e.stateNode!=null)Ff(t,e,t.memoizedProps,n);else{if(typeof n!="string"&&e.stateNode===null)throw Error(R(166));if(r=fr(Es.current),fr(dt.current),Oi(e)){if(n=e.stateNode,r=e.memoizedProps,n[ut]=e,(i=n.nodeValue!==r)&&(t=Ue,t!==null))switch(t.tag){case 3:Pi(n.nodeValue,r,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&Pi(n.nodeValue,r,(t.mode&1)!==0)}i&&(e.flags|=4)}else n=(r.nodeType===9?r:r.ownerDocument).createTextNode(n),n[ut]=e,e.stateNode=n}return ye(e),null;case 13:if(K(J),n=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(G&&Le!==null&&e.mode&1&&!(e.flags&128))rf(),an(),e.flags|=98560,i=!1;else if(i=Oi(e),n!==null&&n.dehydrated!==null){if(t===null){if(!i)throw Error(R(318));if(i=e.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(R(317));i[ut]=e}else an(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;ye(e),i=!1}else tt!==null&&(Hl(tt),tt=null),i=!0;if(!i)return e.flags&65536?e:null}return e.flags&128?(e.lanes=r,e):(n=n!==null,n!==(t!==null&&t.memoizedState!==null)&&n&&(e.child.flags|=8192,e.mode&1&&(t===null||J.current&1?ie===0&&(ie=3):Au())),e.updateQueue!==null&&(e.flags|=4),ye(e),null);case 4:return un(),Ul(t,e),t===null&&_s(e.stateNode.containerInfo),ye(e),null;case 10:return hu(e.type._context),ye(e),null;case 17:return Ne(e.type)&&ro(),ye(e),null;case 19:if(K(J),i=e.memoizedState,i===null)return ye(e),null;if(n=(e.flags&128)!==0,o=i.rendering,o===null)if(n)Qn(i,!1);else{if(ie!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(o=uo(t),o!==null){for(e.flags|=128,Qn(i,!1),n=o.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),e.subtreeFlags=0,n=r,r=e.child;r!==null;)i=r,t=n,i.flags&=14680066,o=i.alternate,o===null?(i.childLanes=0,i.lanes=t,i.child=null,i.subtreeFlags=0,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=o.childLanes,i.lanes=o.lanes,i.child=o.child,i.subtreeFlags=0,i.deletions=null,i.memoizedProps=o.memoizedProps,i.memoizedState=o.memoizedState,i.updateQueue=o.updateQueue,i.type=o.type,t=o.dependencies,i.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),r=r.sibling;return z(J,J.current&1|2),e.child}t=t.sibling}i.tail!==null&&re()>dn&&(e.flags|=128,n=!0,Qn(i,!1),e.lanes=4194304)}else{if(!n)if(t=uo(o),t!==null){if(e.flags|=128,n=!0,r=t.updateQueue,r!==null&&(e.updateQueue=r,e.flags|=4),Qn(i,!0),i.tail===null&&i.tailMode==="hidden"&&!o.alternate&&!G)return ye(e),null}else 2*re()-i.renderingStartTime>dn&&r!==1073741824&&(e.flags|=128,n=!0,Qn(i,!1),e.lanes=4194304);i.isBackwards?(o.sibling=e.child,e.child=o):(r=i.last,r!==null?r.sibling=o:e.child=o,i.last=o)}return i.tail!==null?(e=i.tail,i.rendering=e,i.tail=e.sibling,i.renderingStartTime=re(),e.sibling=null,r=J.current,z(J,n?r&1|2:r&1),e):(ye(e),null);case 22:case 23:return Cu(),n=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==n&&(e.flags|=8192),n&&e.mode&1?je&1073741824&&(ye(e),e.subtreeFlags&6&&(e.flags|=8192)):ye(e),null;case 24:return null;case 25:return null}throw Error(R(156,e.tag))}function Nv(t,e){switch(lu(e),e.tag){case 1:return Ne(e.type)&&ro(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return un(),K(Ae),K(we),yu(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return gu(e),null;case 13:if(K(J),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(R(340));an()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return K(J),null;case 4:return un(),null;case 10:return hu(e.type._context),null;case 22:case 23:return Cu(),null;case 24:return null;default:return null}}var Li=!1,ve=!1,Pv=typeof WeakSet=="function"?WeakSet:Set,N=null;function Qr(t,e){var r=t.ref;if(r!==null)if(typeof r=="function")try{r(null)}catch(n){ee(t,e,n)}else r.current=null}function Dl(t,e,r){try{r()}catch(n){ee(t,e,n)}}var Gd=!1;function Ov(t,e){if(_l=Xi,t=Wh(),ou(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else e:{r=(r=t.ownerDocument)&&r.defaultView||window;var n=r.getSelection&&r.getSelection();if(n&&n.rangeCount!==0){r=n.anchorNode;var s=n.anchorOffset,i=n.focusNode;n=n.focusOffset;try{r.nodeType,i.nodeType}catch{r=null;break e}var o=0,a=-1,l=-1,u=0,d=0,f=t,h=null;t:for(;;){for(var g;f!==r||s!==0&&f.nodeType!==3||(a=o+s),f!==i||n!==0&&f.nodeType!==3||(l=o+n),f.nodeType===3&&(o+=f.nodeValue.length),(g=f.firstChild)!==null;)h=f,f=g;for(;;){if(f===t)break t;if(h===r&&++u===s&&(a=o),h===i&&++d===n&&(l=o),(g=f.nextSibling)!==null)break;f=h,h=f.parentNode}f=g}r=a===-1||l===-1?null:{start:a,end:l}}else r=null}r=r||{start:0,end:0}}else r=null;for(kl={focusedElem:t,selectionRange:r},Xi=!1,N=e;N!==null;)if(e=N,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,N=t;else for(;N!==null;){e=N;try{var v=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(v!==null){var w=v.memoizedProps,k=v.memoizedState,p=e.stateNode,m=p.getSnapshotBeforeUpdate(e.elementType===e.type?w:Ze(e.type,w),k);p.__reactInternalSnapshotBeforeUpdate=m}break;case 3:var y=e.stateNode.containerInfo;y.nodeType===1?y.textContent="":y.nodeType===9&&y.documentElement&&y.removeChild(y.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(R(163))}}catch(_){ee(e,e.return,_)}if(t=e.sibling,t!==null){t.return=e.return,N=t;break}N=e.return}return v=Gd,Gd=!1,v}function us(t,e,r){var n=e.updateQueue;if(n=n!==null?n.lastEffect:null,n!==null){var s=n=n.next;do{if((s.tag&t)===t){var i=s.destroy;s.destroy=void 0,i!==void 0&&Dl(e,r,i)}s=s.next}while(s!==n)}}function Ro(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var r=e=e.next;do{if((r.tag&t)===t){var n=r.create;r.destroy=n()}r=r.next}while(r!==e)}}function $l(t){var e=t.ref;if(e!==null){var r=t.stateNode;switch(t.tag){case 5:t=r;break;default:t=r}typeof e=="function"?e(t):e.current=t}}function Bf(t){var e=t.alternate;e!==null&&(t.alternate=null,Bf(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[ut],delete e[Ss],delete e[El],delete e[pv],delete e[mv])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function Mf(t){return t.tag===5||t.tag===3||t.tag===4}function Jd(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||Mf(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Fl(t,e,r){var n=t.tag;if(n===5||n===6)t=t.stateNode,e?r.nodeType===8?r.parentNode.insertBefore(t,e):r.insertBefore(t,e):(r.nodeType===8?(e=r.parentNode,e.insertBefore(t,r)):(e=r,e.appendChild(t)),r=r._reactRootContainer,r!=null||e.onclick!==null||(e.onclick=to));else if(n!==4&&(t=t.child,t!==null))for(Fl(t,e,r),t=t.sibling;t!==null;)Fl(t,e,r),t=t.sibling}function Bl(t,e,r){var n=t.tag;if(n===5||n===6)t=t.stateNode,e?r.insertBefore(t,e):r.appendChild(t);else if(n!==4&&(t=t.child,t!==null))for(Bl(t,e,r),t=t.sibling;t!==null;)Bl(t,e,r),t=t.sibling}var de=null,et=!1;function Ut(t,e,r){for(r=r.child;r!==null;)zf(t,e,r),r=r.sibling}function zf(t,e,r){if(ct&&typeof ct.onCommitFiberUnmount=="function")try{ct.onCommitFiberUnmount(vo,r)}catch{}switch(r.tag){case 5:ve||Qr(r,e);case 6:var n=de,s=et;de=null,Ut(t,e,r),de=n,et=s,de!==null&&(et?(t=de,r=r.stateNode,t.nodeType===8?t.parentNode.removeChild(r):t.removeChild(r)):de.removeChild(r.stateNode));break;case 18:de!==null&&(et?(t=de,r=r.stateNode,t.nodeType===8?Wa(t.parentNode,r):t.nodeType===1&&Wa(t,r),ys(t)):Wa(de,r.stateNode));break;case 4:n=de,s=et,de=r.stateNode.containerInfo,et=!0,Ut(t,e,r),de=n,et=s;break;case 0:case 11:case 14:case 15:if(!ve&&(n=r.updateQueue,n!==null&&(n=n.lastEffect,n!==null))){s=n=n.next;do{var i=s,o=i.destroy;i=i.tag,o!==void 0&&(i&2||i&4)&&Dl(r,e,o),s=s.next}while(s!==n)}Ut(t,e,r);break;case 1:if(!ve&&(Qr(r,e),n=r.stateNode,typeof n.componentWillUnmount=="function"))try{n.props=r.memoizedProps,n.state=r.memoizedState,n.componentWillUnmount()}catch(a){ee(r,e,a)}Ut(t,e,r);break;case 21:Ut(t,e,r);break;case 22:r.mode&1?(ve=(n=ve)||r.memoizedState!==null,Ut(t,e,r),ve=n):Ut(t,e,r);break;default:Ut(t,e,r)}}function Qd(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var r=t.stateNode;r===null&&(r=t.stateNode=new Pv),e.forEach(function(n){var s=Mv.bind(null,t,n);r.has(n)||(r.add(n),n.then(s,s))})}}function Xe(t,e){var r=e.deletions;if(r!==null)for(var n=0;n<r.length;n++){var s=r[n];try{var i=t,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:de=a.stateNode,et=!1;break e;case 3:de=a.stateNode.containerInfo,et=!0;break e;case 4:de=a.stateNode.containerInfo,et=!0;break e}a=a.return}if(de===null)throw Error(R(160));zf(i,o,s),de=null,et=!1;var l=s.alternate;l!==null&&(l.return=null),s.return=null}catch(u){ee(s,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)Wf(e,t),e=e.sibling}function Wf(t,e){var r=t.alternate,n=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(Xe(e,t),at(t),n&4){try{us(3,t,t.return),Ro(3,t)}catch(w){ee(t,t.return,w)}try{us(5,t,t.return)}catch(w){ee(t,t.return,w)}}break;case 1:Xe(e,t),at(t),n&512&&r!==null&&Qr(r,r.return);break;case 5:if(Xe(e,t),at(t),n&512&&r!==null&&Qr(r,r.return),t.flags&32){var s=t.stateNode;try{fs(s,"")}catch(w){ee(t,t.return,w)}}if(n&4&&(s=t.stateNode,s!=null)){var i=t.memoizedProps,o=r!==null?r.memoizedProps:i,a=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{a==="input"&&i.type==="radio"&&i.name!=null&&ch(s,i),cl(a,o);var u=cl(a,i);for(o=0;o<l.length;o+=2){var d=l[o],f=l[o+1];d==="style"?mh(s,f):d==="dangerouslySetInnerHTML"?fh(s,f):d==="children"?fs(s,f):Kl(s,d,f,u)}switch(a){case"input":il(s,i);break;case"textarea":dh(s,i);break;case"select":var h=s._wrapperState.wasMultiple;s._wrapperState.wasMultiple=!!i.multiple;var g=i.value;g!=null?Xr(s,!!i.multiple,g,!1):h!==!!i.multiple&&(i.defaultValue!=null?Xr(s,!!i.multiple,i.defaultValue,!0):Xr(s,!!i.multiple,i.multiple?[]:"",!1))}s[Ss]=i}catch(w){ee(t,t.return,w)}}break;case 6:if(Xe(e,t),at(t),n&4){if(t.stateNode===null)throw Error(R(162));s=t.stateNode,i=t.memoizedProps;try{s.nodeValue=i}catch(w){ee(t,t.return,w)}}break;case 3:if(Xe(e,t),at(t),n&4&&r!==null&&r.memoizedState.isDehydrated)try{ys(e.containerInfo)}catch(w){ee(t,t.return,w)}break;case 4:Xe(e,t),at(t);break;case 13:Xe(e,t),at(t),s=t.child,s.flags&8192&&(i=s.memoizedState!==null,s.stateNode.isHidden=i,!i||s.alternate!==null&&s.alternate.memoizedState!==null||(Ru=re())),n&4&&Qd(t);break;case 22:if(d=r!==null&&r.memoizedState!==null,t.mode&1?(ve=(u=ve)||d,Xe(e,t),ve=u):Xe(e,t),at(t),n&8192){if(u=t.memoizedState!==null,(t.stateNode.isHidden=u)&&!d&&t.mode&1)for(N=t,d=t.child;d!==null;){for(f=N=d;N!==null;){switch(h=N,g=h.child,h.tag){case 0:case 11:case 14:case 15:us(4,h,h.return);break;case 1:Qr(h,h.return);var v=h.stateNode;if(typeof v.componentWillUnmount=="function"){n=h,r=h.return;try{e=n,v.props=e.memoizedProps,v.state=e.memoizedState,v.componentWillUnmount()}catch(w){ee(n,r,w)}}break;case 5:Qr(h,h.return);break;case 22:if(h.memoizedState!==null){Xd(f);continue}}g!==null?(g.return=h,N=g):Xd(f)}d=d.sibling}e:for(d=null,f=t;;){if(f.tag===5){if(d===null){d=f;try{s=f.stateNode,u?(i=s.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"):(a=f.stateNode,l=f.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=ph("display",o))}catch(w){ee(t,t.return,w)}}}else if(f.tag===6){if(d===null)try{f.stateNode.nodeValue=u?"":f.memoizedProps}catch(w){ee(t,t.return,w)}}else if((f.tag!==22&&f.tag!==23||f.memoizedState===null||f===t)&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===t)break e;for(;f.sibling===null;){if(f.return===null||f.return===t)break e;d===f&&(d=null),f=f.return}d===f&&(d=null),f.sibling.return=f.return,f=f.sibling}}break;case 19:Xe(e,t),at(t),n&4&&Qd(t);break;case 21:break;default:Xe(e,t),at(t)}}function at(t){var e=t.flags;if(e&2){try{e:{for(var r=t.return;r!==null;){if(Mf(r)){var n=r;break e}r=r.return}throw Error(R(160))}switch(n.tag){case 5:var s=n.stateNode;n.flags&32&&(fs(s,""),n.flags&=-33);var i=Jd(t);Bl(t,i,s);break;case 3:case 4:var o=n.stateNode.containerInfo,a=Jd(t);Fl(t,a,o);break;default:throw Error(R(161))}}catch(l){ee(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function Iv(t,e,r){N=t,Hf(t,e,r)}function Hf(t,e,r){for(var n=(t.mode&1)!==0;N!==null;){var s=N,i=s.child;if(s.tag===22&&n){var o=s.memoizedState!==null||Li;if(!o){var a=s.alternate,l=a!==null&&a.memoizedState!==null||ve;a=Li;var u=ve;if(Li=o,(ve=l)&&!u)for(N=s;N!==null;)o=N,l=o.child,o.tag===22&&o.memoizedState!==null?Zd(s):l!==null?(l.return=o,N=l):Zd(s);for(;i!==null;)N=i,Hf(i,e,r),i=i.sibling;N=s,Li=a,ve=u}Yd(t,e,r)}else s.subtreeFlags&8772&&i!==null?(i.return=s,N=i):Yd(t,e,r)}}function Yd(t){for(;N!==null;){var e=N;if(e.flags&8772){var r=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:ve||Ro(5,e);break;case 1:var n=e.stateNode;if(e.flags&4&&!ve)if(r===null)n.componentDidMount();else{var s=e.elementType===e.type?r.memoizedProps:Ze(e.type,r.memoizedProps);n.componentDidUpdate(s,r.memoizedState,n.__reactInternalSnapshotBeforeUpdate)}var i=e.updateQueue;i!==null&&Ld(e,i,n);break;case 3:var o=e.updateQueue;if(o!==null){if(r=null,e.child!==null)switch(e.child.tag){case 5:r=e.child.stateNode;break;case 1:r=e.child.stateNode}Ld(e,o,r)}break;case 5:var a=e.stateNode;if(r===null&&e.flags&4){r=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&r.focus();break;case"img":l.src&&(r.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var d=u.memoizedState;if(d!==null){var f=d.dehydrated;f!==null&&ys(f)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(R(163))}ve||e.flags&512&&$l(e)}catch(h){ee(e,e.return,h)}}if(e===t){N=null;break}if(r=e.sibling,r!==null){r.return=e.return,N=r;break}N=e.return}}function Xd(t){for(;N!==null;){var e=N;if(e===t){N=null;break}var r=e.sibling;if(r!==null){r.return=e.return,N=r;break}N=e.return}}function Zd(t){for(;N!==null;){var e=N;try{switch(e.tag){case 0:case 11:case 15:var r=e.return;try{Ro(4,e)}catch(l){ee(e,r,l)}break;case 1:var n=e.stateNode;if(typeof n.componentDidMount=="function"){var s=e.return;try{n.componentDidMount()}catch(l){ee(e,s,l)}}var i=e.return;try{$l(e)}catch(l){ee(e,i,l)}break;case 5:var o=e.return;try{$l(e)}catch(l){ee(e,o,l)}}}catch(l){ee(e,e.return,l)}if(e===t){N=null;break}var a=e.sibling;if(a!==null){a.return=e.return,N=a;break}N=e.return}}var jv=Math.ceil,fo=At.ReactCurrentDispatcher,Eu=At.ReactCurrentOwner,qe=At.ReactCurrentBatchConfig,U=0,ue=null,ne=null,he=0,je=0,Yr=er(0),ie=0,Cs=null,wr=0,xo=0,Tu=0,cs=null,xe=null,Ru=0,dn=1/0,_t=null,po=!1,Ml=null,Gt=null,Ui=!1,zt=null,mo=0,ds=0,zl=null,Hi=-1,Vi=0;function Ee(){return U&6?re():Hi!==-1?Hi:Hi=re()}function Jt(t){return t.mode&1?U&2&&he!==0?he&-he:yv.transition!==null?(Vi===0&&(Vi=xh()),Vi):(t=$,t!==0||(t=window.event,t=t===void 0?16:jh(t.type)),t):1}function nt(t,e,r,n){if(50<ds)throw ds=0,zl=null,Error(R(185));As(t,r,n),(!(U&2)||t!==ue)&&(t===ue&&(!(U&2)&&(xo|=r),ie===4&&Bt(t,he)),Pe(t,n),r===1&&U===0&&!(e.mode&1)&&(dn=re()+500,bo&&tr()))}function Pe(t,e){var r=t.callbackNode;wy(t,e);var n=Yi(t,t===ue?he:0);if(n===0)r!==null&&ad(r),t.callbackNode=null,t.callbackPriority=0;else if(e=n&-n,t.callbackPriority!==e){if(r!=null&&ad(r),e===1)t.tag===0?gv(eh.bind(null,t)):Zh(eh.bind(null,t)),hv(function(){!(U&6)&&tr()}),r=null;else{switch(Ch(n)){case 1:r=Xl;break;case 4:r=Th;break;case 16:r=Qi;break;case 536870912:r=Rh;break;default:r=Qi}r=Xf(r,Vf.bind(null,t))}t.callbackPriority=e,t.callbackNode=r}}function Vf(t,e){if(Hi=-1,Vi=0,U&6)throw Error(R(327));var r=t.callbackNode;if(nn()&&t.callbackNode!==r)return null;var n=Yi(t,t===ue?he:0);if(n===0)return null;if(n&30||n&t.expiredLanes||e)e=go(t,n);else{e=n;var s=U;U|=2;var i=Kf();(ue!==t||he!==e)&&(_t=null,dn=re()+500,pr(t,e));do try{Dv();break}catch(a){qf(t,a)}while(!0);du(),fo.current=i,U=s,ne!==null?e=0:(ue=null,he=0,e=ie)}if(e!==0){if(e===2&&(s=ml(t),s!==0&&(n=s,e=Wl(t,s))),e===1)throw r=Cs,pr(t,0),Bt(t,n),Pe(t,re()),r;if(e===6)Bt(t,n);else{if(s=t.current.alternate,!(n&30)&&!Lv(s)&&(e=go(t,n),e===2&&(i=ml(t),i!==0&&(n=i,e=Wl(t,i))),e===1))throw r=Cs,pr(t,0),Bt(t,n),Pe(t,re()),r;switch(t.finishedWork=s,t.finishedLanes=n,e){case 0:case 1:throw Error(R(345));case 2:cr(t,xe,_t);break;case 3:if(Bt(t,n),(n&130023424)===n&&(e=Ru+500-re(),10<e)){if(Yi(t,0)!==0)break;if(s=t.suspendedLanes,(s&n)!==n){Ee(),t.pingedLanes|=t.suspendedLanes&s;break}t.timeoutHandle=bl(cr.bind(null,t,xe,_t),e);break}cr(t,xe,_t);break;case 4:if(Bt(t,n),(n&4194240)===n)break;for(e=t.eventTimes,s=-1;0<n;){var o=31-rt(n);i=1<<o,o=e[o],o>s&&(s=o),n&=~i}if(n=s,n=re()-n,n=(120>n?120:480>n?480:1080>n?1080:1920>n?1920:3e3>n?3e3:4320>n?4320:1960*jv(n/1960))-n,10<n){t.timeoutHandle=bl(cr.bind(null,t,xe,_t),n);break}cr(t,xe,_t);break;case 5:cr(t,xe,_t);break;default:throw Error(R(329))}}}return Pe(t,re()),t.callbackNode===r?Vf.bind(null,t):null}function Wl(t,e){var r=cs;return t.current.memoizedState.isDehydrated&&(pr(t,e).flags|=256),t=go(t,e),t!==2&&(e=xe,xe=r,e!==null&&Hl(e)),t}function Hl(t){xe===null?xe=t:xe.push.apply(xe,t)}function Lv(t){for(var e=t;;){if(e.flags&16384){var r=e.updateQueue;if(r!==null&&(r=r.stores,r!==null))for(var n=0;n<r.length;n++){var s=r[n],i=s.getSnapshot;s=s.value;try{if(!st(i(),s))return!1}catch{return!1}}}if(r=e.child,e.subtreeFlags&16384&&r!==null)r.return=e,e=r;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Bt(t,e){for(e&=~Tu,e&=~xo,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var r=31-rt(e),n=1<<r;t[r]=-1,e&=~n}}function eh(t){if(U&6)throw Error(R(327));nn();var e=Yi(t,0);if(!(e&1))return Pe(t,re()),null;var r=go(t,e);if(t.tag!==0&&r===2){var n=ml(t);n!==0&&(e=n,r=Wl(t,n))}if(r===1)throw r=Cs,pr(t,0),Bt(t,e),Pe(t,re()),r;if(r===6)throw Error(R(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,cr(t,xe,_t),Pe(t,re()),null}function xu(t,e){var r=U;U|=1;try{return t(e)}finally{U=r,U===0&&(dn=re()+500,bo&&tr())}}function _r(t){zt!==null&&zt.tag===0&&!(U&6)&&nn();var e=U;U|=1;var r=qe.transition,n=$;try{if(qe.transition=null,$=1,t)return t()}finally{$=n,qe.transition=r,U=e,!(U&6)&&tr()}}function Cu(){je=Yr.current,K(Yr)}function pr(t,e){t.finishedWork=null,t.finishedLanes=0;var r=t.timeoutHandle;if(r!==-1&&(t.timeoutHandle=-1,dv(r)),ne!==null)for(r=ne.return;r!==null;){var n=r;switch(lu(n),n.tag){case 1:n=n.type.childContextTypes,n!=null&&ro();break;case 3:un(),K(Ae),K(we),yu();break;case 5:gu(n);break;case 4:un();break;case 13:K(J);break;case 19:K(J);break;case 10:hu(n.type._context);break;case 22:case 23:Cu()}r=r.return}if(ue=t,ne=t=Qt(t.current,null),he=je=e,ie=0,Cs=null,Tu=xo=wr=0,xe=cs=null,hr!==null){for(e=0;e<hr.length;e++)if(r=hr[e],n=r.interleaved,n!==null){r.interleaved=null;var s=n.next,i=r.pending;if(i!==null){var o=i.next;i.next=s,n.next=o}r.pending=n}hr=null}return t}function qf(t,e){do{var r=ne;try{if(du(),Mi.current=ho,co){for(var n=Q.memoizedState;n!==null;){var s=n.queue;s!==null&&(s.pending=null),n=n.next}co=!1}if(vr=0,le=se=Q=null,ls=!1,Ts=0,Eu.current=null,r===null||r.return===null){ie=1,Cs=e,ne=null;break}e:{var i=t,o=r.return,a=r,l=e;if(e=he,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,d=a,f=d.tag;if(!(d.mode&1)&&(f===0||f===11||f===15)){var h=d.alternate;h?(d.updateQueue=h.updateQueue,d.memoizedState=h.memoizedState,d.lanes=h.lanes):(d.updateQueue=null,d.memoizedState=null)}var g=Md(o);if(g!==null){g.flags&=-257,zd(g,o,a,i,e),g.mode&1&&Bd(i,u,e),e=g,l=u;var v=e.updateQueue;if(v===null){var w=new Set;w.add(l),e.updateQueue=w}else v.add(l);break e}else{if(!(e&1)){Bd(i,u,e),Au();break e}l=Error(R(426))}}else if(G&&a.mode&1){var k=Md(o);if(k!==null){!(k.flags&65536)&&(k.flags|=256),zd(k,o,a,i,e),uu(cn(l,a));break e}}i=l=cn(l,a),ie!==4&&(ie=2),cs===null?cs=[i]:cs.push(i),i=o;do{switch(i.tag){case 3:i.flags|=65536,e&=-e,i.lanes|=e;var p=Af(i,l,e);jd(i,p);break e;case 1:a=l;var m=i.type,y=i.stateNode;if(!(i.flags&128)&&(typeof m.getDerivedStateFromError=="function"||y!==null&&typeof y.componentDidCatch=="function"&&(Gt===null||!Gt.has(y)))){i.flags|=65536,e&=-e,i.lanes|=e;var _=Nf(i,a,e);jd(i,_);break e}}i=i.return}while(i!==null)}Jf(r)}catch(S){e=S,ne===r&&r!==null&&(ne=r=r.return);continue}break}while(!0)}function Kf(){var t=fo.current;return fo.current=ho,t===null?ho:t}function Au(){(ie===0||ie===3||ie===2)&&(ie=4),ue===null||!(wr&268435455)&&!(xo&268435455)||Bt(ue,he)}function go(t,e){var r=U;U|=2;var n=Kf();(ue!==t||he!==e)&&(_t=null,pr(t,e));do try{Uv();break}catch(s){qf(t,s)}while(!0);if(du(),U=r,fo.current=n,ne!==null)throw Error(R(261));return ue=null,he=0,ie}function Uv(){for(;ne!==null;)Gf(ne)}function Dv(){for(;ne!==null&&!cy();)Gf(ne)}function Gf(t){var e=Yf(t.alternate,t,je);t.memoizedProps=t.pendingProps,e===null?Jf(t):ne=e,Eu.current=null}function Jf(t){var e=t;do{var r=e.alternate;if(t=e.return,e.flags&32768){if(r=Nv(r,e),r!==null){r.flags&=32767,ne=r;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{ie=6,ne=null;return}}else if(r=Av(r,e,je),r!==null){ne=r;return}if(e=e.sibling,e!==null){ne=e;return}ne=e=t}while(e!==null);ie===0&&(ie=5)}function cr(t,e,r){var n=$,s=qe.transition;try{qe.transition=null,$=1,$v(t,e,r,n)}finally{qe.transition=s,$=n}return null}function $v(t,e,r,n){do nn();while(zt!==null);if(U&6)throw Error(R(327));r=t.finishedWork;var s=t.finishedLanes;if(r===null)return null;if(t.finishedWork=null,t.finishedLanes=0,r===t.current)throw Error(R(177));t.callbackNode=null,t.callbackPriority=0;var i=r.lanes|r.childLanes;if(_y(t,i),t===ue&&(ne=ue=null,he=0),!(r.subtreeFlags&2064)&&!(r.flags&2064)||Ui||(Ui=!0,Xf(Qi,function(){return nn(),null})),i=(r.flags&15990)!==0,r.subtreeFlags&15990||i){i=qe.transition,qe.transition=null;var o=$;$=1;var a=U;U|=4,Eu.current=null,Ov(t,r),Wf(r,t),ov(kl),Xi=!!_l,kl=_l=null,t.current=r,Iv(r,t,s),dy(),U=a,$=o,qe.transition=i}else t.current=r;if(Ui&&(Ui=!1,zt=t,mo=s),i=t.pendingLanes,i===0&&(Gt=null),py(r.stateNode,n),Pe(t,re()),e!==null)for(n=t.onRecoverableError,r=0;r<e.length;r++)s=e[r],n(s.value,{componentStack:s.stack,digest:s.digest});if(po)throw po=!1,t=Ml,Ml=null,t;return mo&1&&t.tag!==0&&nn(),i=t.pendingLanes,i&1?t===zl?ds++:(ds=0,zl=t):ds=0,tr(),null}function nn(){if(zt!==null){var t=Ch(mo),e=qe.transition,r=$;try{if(qe.transition=null,$=16>t?16:t,zt===null)var n=!1;else{if(t=zt,zt=null,mo=0,U&6)throw Error(R(331));var s=U;for(U|=4,N=t.current;N!==null;){var i=N,o=i.child;if(N.flags&16){var a=i.deletions;if(a!==null){for(var l=0;l<a.length;l++){var u=a[l];for(N=u;N!==null;){var d=N;switch(d.tag){case 0:case 11:case 15:us(8,d,i)}var f=d.child;if(f!==null)f.return=d,N=f;else for(;N!==null;){d=N;var h=d.sibling,g=d.return;if(Bf(d),d===u){N=null;break}if(h!==null){h.return=g,N=h;break}N=g}}}var v=i.alternate;if(v!==null){var w=v.child;if(w!==null){v.child=null;do{var k=w.sibling;w.sibling=null,w=k}while(w!==null)}}N=i}}if(i.subtreeFlags&2064&&o!==null)o.return=i,N=o;else e:for(;N!==null;){if(i=N,i.flags&2048)switch(i.tag){case 0:case 11:case 15:us(9,i,i.return)}var p=i.sibling;if(p!==null){p.return=i.return,N=p;break e}N=i.return}}var m=t.current;for(N=m;N!==null;){o=N;var y=o.child;if(o.subtreeFlags&2064&&y!==null)y.return=o,N=y;else e:for(o=m;N!==null;){if(a=N,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:Ro(9,a)}}catch(S){ee(a,a.return,S)}if(a===o){N=null;break e}var _=a.sibling;if(_!==null){_.return=a.return,N=_;break e}N=a.return}}if(U=s,tr(),ct&&typeof ct.onPostCommitFiberRoot=="function")try{ct.onPostCommitFiberRoot(vo,t)}catch{}n=!0}return n}finally{$=r,qe.transition=e}}return!1}function th(t,e,r){e=cn(r,e),e=Af(t,e,1),t=Kt(t,e,1),e=Ee(),t!==null&&(As(t,1,e),Pe(t,e))}function ee(t,e,r){if(t.tag===3)th(t,t,r);else for(;e!==null;){if(e.tag===3){th(e,t,r);break}else if(e.tag===1){var n=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(Gt===null||!Gt.has(n))){t=cn(r,t),t=Nf(e,t,1),e=Kt(e,t,1),t=Ee(),e!==null&&(As(e,1,t),Pe(e,t));break}}e=e.return}}function Fv(t,e,r){var n=t.pingCache;n!==null&&n.delete(e),e=Ee(),t.pingedLanes|=t.suspendedLanes&r,ue===t&&(he&r)===r&&(ie===4||ie===3&&(he&130023424)===he&&500>re()-Ru?pr(t,0):Tu|=r),Pe(t,e)}function Qf(t,e){e===0&&(t.mode&1?(e=Si,Si<<=1,!(Si&130023424)&&(Si=4194304)):e=1);var r=Ee();t=xt(t,e),t!==null&&(As(t,e,r),Pe(t,r))}function Bv(t){var e=t.memoizedState,r=0;e!==null&&(r=e.retryLane),Qf(t,r)}function Mv(t,e){var r=0;switch(t.tag){case 13:var n=t.stateNode,s=t.memoizedState;s!==null&&(r=s.retryLane);break;case 19:n=t.stateNode;break;default:throw Error(R(314))}n!==null&&n.delete(e),Qf(t,r)}var Yf;Yf=function(t,e,r){if(t!==null)if(t.memoizedProps!==e.pendingProps||Ae.current)Ce=!0;else{if(!(t.lanes&r)&&!(e.flags&128))return Ce=!1,Cv(t,e,r);Ce=!!(t.flags&131072)}else Ce=!1,G&&e.flags&1048576&&ef(e,io,e.index);switch(e.lanes=0,e.tag){case 2:var n=e.type;Wi(t,e),t=e.pendingProps;var s=on(e,we.current);rn(e,r),s=wu(null,e,n,t,s,r);var i=_u();return e.flags|=1,typeof s=="object"&&s!==null&&typeof s.render=="function"&&s.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Ne(n)?(i=!0,no(e)):i=!1,e.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,pu(e),s.updater=To,e.stateNode=s,s._reactInternals=e,Nl(e,n,t,r),e=Il(null,e,n,!0,i,r)):(e.tag=0,G&&i&&au(e),be(null,e,s,r),e=e.child),e;case 16:n=e.elementType;e:{switch(Wi(t,e),t=e.pendingProps,s=n._init,n=s(n._payload),e.type=n,s=e.tag=Wv(n),t=Ze(n,t),s){case 0:e=Ol(null,e,n,t,r);break e;case 1:e=Vd(null,e,n,t,r);break e;case 11:e=Wd(null,e,n,t,r);break e;case 14:e=Hd(null,e,n,Ze(n.type,t),r);break e}throw Error(R(306,n,""))}return e;case 0:return n=e.type,s=e.pendingProps,s=e.elementType===n?s:Ze(n,s),Ol(t,e,n,s,r);case 1:return n=e.type,s=e.pendingProps,s=e.elementType===n?s:Ze(n,s),Vd(t,e,n,s,r);case 3:e:{if(jf(e),t===null)throw Error(R(387));n=e.pendingProps,i=e.memoizedState,s=i.element,af(t,e),lo(e,n,null,r);var o=e.memoizedState;if(n=o.element,i.isDehydrated)if(i={element:n,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=i,e.memoizedState=i,e.flags&256){s=cn(Error(R(423)),e),e=qd(t,e,n,r,s);break e}else if(n!==s){s=cn(Error(R(424)),e),e=qd(t,e,n,r,s);break e}else for(Le=qt(e.stateNode.containerInfo.firstChild),Ue=e,G=!0,tt=null,r=sf(e,null,n,r),e.child=r;r;)r.flags=r.flags&-3|4096,r=r.sibling;else{if(an(),n===s){e=Ct(t,e,r);break e}be(t,e,n,r)}e=e.child}return e;case 5:return lf(e),t===null&&xl(e),n=e.type,s=e.pendingProps,i=t!==null?t.memoizedProps:null,o=s.children,Sl(n,s)?o=null:i!==null&&Sl(n,i)&&(e.flags|=32),If(t,e),be(t,e,o,r),e.child;case 6:return t===null&&xl(e),null;case 13:return Lf(t,e,r);case 4:return mu(e,e.stateNode.containerInfo),n=e.pendingProps,t===null?e.child=ln(e,null,n,r):be(t,e,n,r),e.child;case 11:return n=e.type,s=e.pendingProps,s=e.elementType===n?s:Ze(n,s),Wd(t,e,n,s,r);case 7:return be(t,e,e.pendingProps,r),e.child;case 8:return be(t,e,e.pendingProps.children,r),e.child;case 12:return be(t,e,e.pendingProps.children,r),e.child;case 10:e:{if(n=e.type._context,s=e.pendingProps,i=e.memoizedProps,o=s.value,z(oo,n._currentValue),n._currentValue=o,i!==null)if(st(i.value,o)){if(i.children===s.children&&!Ae.current){e=Ct(t,e,r);break e}}else for(i=e.child,i!==null&&(i.return=e);i!==null;){var a=i.dependencies;if(a!==null){o=i.child;for(var l=a.firstContext;l!==null;){if(l.context===n){if(i.tag===1){l=Et(-1,r&-r),l.tag=2;var u=i.updateQueue;if(u!==null){u=u.shared;var d=u.pending;d===null?l.next=l:(l.next=d.next,d.next=l),u.pending=l}}i.lanes|=r,l=i.alternate,l!==null&&(l.lanes|=r),Cl(i.return,r,e),a.lanes|=r;break}l=l.next}}else if(i.tag===10)o=i.type===e.type?null:i.child;else if(i.tag===18){if(o=i.return,o===null)throw Error(R(341));o.lanes|=r,a=o.alternate,a!==null&&(a.lanes|=r),Cl(o,r,e),o=i.sibling}else o=i.child;if(o!==null)o.return=i;else for(o=i;o!==null;){if(o===e){o=null;break}if(i=o.sibling,i!==null){i.return=o.return,o=i;break}o=o.return}i=o}be(t,e,s.children,r),e=e.child}return e;case 9:return s=e.type,n=e.pendingProps.children,rn(e,r),s=Ke(s),n=n(s),e.flags|=1,be(t,e,n,r),e.child;case 14:return n=e.type,s=Ze(n,e.pendingProps),s=Ze(n.type,s),Hd(t,e,n,s,r);case 15:return Pf(t,e,e.type,e.pendingProps,r);case 17:return n=e.type,s=e.pendingProps,s=e.elementType===n?s:Ze(n,s),Wi(t,e),e.tag=1,Ne(n)?(t=!0,no(e)):t=!1,rn(e,r),Cf(e,n,s),Nl(e,n,s,r),Il(null,e,n,!0,t,r);case 19:return Uf(t,e,r);case 22:return Of(t,e,r)}throw Error(R(156,e.tag))};function Xf(t,e){return Eh(t,e)}function zv(t,e,r,n){this.tag=t,this.key=r,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ve(t,e,r,n){return new zv(t,e,r,n)}function Nu(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Wv(t){if(typeof t=="function")return Nu(t)?1:0;if(t!=null){if(t=t.$$typeof,t===Jl)return 11;if(t===Ql)return 14}return 2}function Qt(t,e){var r=t.alternate;return r===null?(r=Ve(t.tag,e,t.key,t.mode),r.elementType=t.elementType,r.type=t.type,r.stateNode=t.stateNode,r.alternate=t,t.alternate=r):(r.pendingProps=e,r.type=t.type,r.flags=0,r.subtreeFlags=0,r.deletions=null),r.flags=t.flags&14680064,r.childLanes=t.childLanes,r.lanes=t.lanes,r.child=t.child,r.memoizedProps=t.memoizedProps,r.memoizedState=t.memoizedState,r.updateQueue=t.updateQueue,e=t.dependencies,r.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},r.sibling=t.sibling,r.index=t.index,r.ref=t.ref,r}function qi(t,e,r,n,s,i){var o=2;if(n=t,typeof t=="function")Nu(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case Mr:return mr(r.children,s,i,e);case Gl:o=8,s|=8;break;case el:return t=Ve(12,r,e,s|2),t.elementType=el,t.lanes=i,t;case tl:return t=Ve(13,r,e,s),t.elementType=tl,t.lanes=i,t;case rl:return t=Ve(19,r,e,s),t.elementType=rl,t.lanes=i,t;case ah:return Co(r,s,i,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case ih:o=10;break e;case oh:o=9;break e;case Jl:o=11;break e;case Ql:o=14;break e;case Dt:o=16,n=null;break e}throw Error(R(130,t==null?t:typeof t,""))}return e=Ve(o,r,e,s),e.elementType=t,e.type=n,e.lanes=i,e}function mr(t,e,r,n){return t=Ve(7,t,n,e),t.lanes=r,t}function Co(t,e,r,n){return t=Ve(22,t,n,e),t.elementType=ah,t.lanes=r,t.stateNode={isHidden:!1},t}function Ya(t,e,r){return t=Ve(6,t,null,e),t.lanes=r,t}function Xa(t,e,r){return e=Ve(4,t.children!==null?t.children:[],t.key,e),e.lanes=r,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function Hv(t,e,r,n,s){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=La(0),this.expirationTimes=La(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=La(0),this.identifierPrefix=n,this.onRecoverableError=s,this.mutableSourceEagerHydrationData=null}function Pu(t,e,r,n,s,i,o,a,l){return t=new Hv(t,e,r,a,l),e===1?(e=1,i===!0&&(e|=8)):e=0,i=Ve(3,null,null,e),t.current=i,i.stateNode=t,i.memoizedState={element:n,isDehydrated:r,cache:null,transitions:null,pendingSuspenseBoundaries:null},pu(i),t}function Vv(t,e,r){var n=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Br,key:n==null?null:""+n,children:t,containerInfo:e,implementation:r}}function Zf(t){if(!t)return Xt;t=t._reactInternals;e:{if(Sr(t)!==t||t.tag!==1)throw Error(R(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Ne(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(R(171))}if(t.tag===1){var r=t.type;if(Ne(r))return Xh(t,r,e)}return e}function ep(t,e,r,n,s,i,o,a,l){return t=Pu(r,n,!0,t,s,i,o,a,l),t.context=Zf(null),r=t.current,n=Ee(),s=Jt(r),i=Et(n,s),i.callback=e??null,Kt(r,i,s),t.current.lanes=s,As(t,s,n),Pe(t,n),t}function Ao(t,e,r,n){var s=e.current,i=Ee(),o=Jt(s);return r=Zf(r),e.context===null?e.context=r:e.pendingContext=r,e=Et(i,o),e.payload={element:t},n=n===void 0?null:n,n!==null&&(e.callback=n),t=Kt(s,e,o),t!==null&&(nt(t,s,o,i),Bi(t,s,o)),o}function yo(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function rh(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var r=t.retryLane;t.retryLane=r!==0&&r<e?r:e}}function Ou(t,e){rh(t,e),(t=t.alternate)&&rh(t,e)}function qv(){return null}var tp=typeof reportError=="function"?reportError:function(t){console.error(t)};function Iu(t){this._internalRoot=t}No.prototype.render=Iu.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(R(409));Ao(t,e,null,null)};No.prototype.unmount=Iu.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;_r(function(){Ao(null,t,null,null)}),e[Rt]=null}};function No(t){this._internalRoot=t}No.prototype.unstable_scheduleHydration=function(t){if(t){var e=Ph();t={blockedOn:null,target:t,priority:e};for(var r=0;r<Ft.length&&e!==0&&e<Ft[r].priority;r++);Ft.splice(r,0,t),r===0&&Ih(t)}};function ju(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Po(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function nh(){}function Kv(t,e,r,n,s){if(s){if(typeof n=="function"){var i=n;n=function(){var u=yo(o);i.call(u)}}var o=ep(e,n,t,0,null,!1,!1,"",nh);return t._reactRootContainer=o,t[Rt]=o.current,_s(t.nodeType===8?t.parentNode:t),_r(),o}for(;s=t.lastChild;)t.removeChild(s);if(typeof n=="function"){var a=n;n=function(){var u=yo(l);a.call(u)}}var l=Pu(t,0,!1,null,null,!1,!1,"",nh);return t._reactRootContainer=l,t[Rt]=l.current,_s(t.nodeType===8?t.parentNode:t),_r(function(){Ao(e,l,r,n)}),l}function Oo(t,e,r,n,s){var i=r._reactRootContainer;if(i){var o=i;if(typeof s=="function"){var a=s;s=function(){var l=yo(o);a.call(l)}}Ao(e,o,t,s)}else o=Kv(r,e,t,s,n);return yo(o)}Ah=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var r=ts(e.pendingLanes);r!==0&&(Zl(e,r|1),Pe(e,re()),!(U&6)&&(dn=re()+500,tr()))}break;case 13:_r(function(){var n=xt(t,1);if(n!==null){var s=Ee();nt(n,t,1,s)}}),Ou(t,1)}};eu=function(t){if(t.tag===13){var e=xt(t,134217728);if(e!==null){var r=Ee();nt(e,t,134217728,r)}Ou(t,134217728)}};Nh=function(t){if(t.tag===13){var e=Jt(t),r=xt(t,e);if(r!==null){var n=Ee();nt(r,t,e,n)}Ou(t,e)}};Ph=function(){return $};Oh=function(t,e){var r=$;try{return $=t,e()}finally{$=r}};hl=function(t,e,r){switch(e){case"input":if(il(t,r),e=r.name,r.type==="radio"&&e!=null){for(r=t;r.parentNode;)r=r.parentNode;for(r=r.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<r.length;e++){var n=r[e];if(n!==t&&n.form===t.form){var s=So(n);if(!s)throw Error(R(90));uh(n),il(n,s)}}}break;case"textarea":dh(t,r);break;case"select":e=r.value,e!=null&&Xr(t,!!r.multiple,e,!1)}};vh=xu;wh=_r;var Gv={usingClientEntryPoint:!1,Events:[Ps,Vr,So,gh,yh,xu]},Yn={findFiberByHostInstance:dr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Jv={bundleType:Yn.bundleType,version:Yn.version,rendererPackageName:Yn.rendererPackageName,rendererConfig:Yn.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:At.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=Sh(t),t===null?null:t.stateNode},findFiberByHostInstance:Yn.findFiberByHostInstance||qv,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Xn=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Xn.isDisabled&&Xn.supportsFiber))try{vo=Xn.inject(Jv),ct=Xn}catch{}var Xn;Fe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Gv;Fe.createPortal=function(t,e){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!ju(e))throw Error(R(200));return Vv(t,e,null,r)};Fe.createRoot=function(t,e){if(!ju(t))throw Error(R(299));var r=!1,n="",s=tp;return e!=null&&(e.unstable_strictMode===!0&&(r=!0),e.identifierPrefix!==void 0&&(n=e.identifierPrefix),e.onRecoverableError!==void 0&&(s=e.onRecoverableError)),e=Pu(t,1,!1,null,null,r,!1,n,s),t[Rt]=e.current,_s(t.nodeType===8?t.parentNode:t),new Iu(e)};Fe.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(R(188)):(t=Object.keys(t).join(","),Error(R(268,t)));return t=Sh(e),t=t===null?null:t.stateNode,t};Fe.flushSync=function(t){return _r(t)};Fe.hydrate=function(t,e,r){if(!Po(e))throw Error(R(200));return Oo(null,t,e,!0,r)};Fe.hydrateRoot=function(t,e,r){if(!ju(t))throw Error(R(405));var n=r!=null&&r.hydratedSources||null,s=!1,i="",o=tp;if(r!=null&&(r.unstable_strictMode===!0&&(s=!0),r.identifierPrefix!==void 0&&(i=r.identifierPrefix),r.onRecoverableError!==void 0&&(o=r.onRecoverableError)),e=ep(e,null,t,1,r??null,s,!1,i,o),t[Rt]=e.current,_s(t),n)for(t=0;t<n.length;t++)r=n[t],s=r._getVersion,s=s(r._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[r,s]:e.mutableSourceEagerHydrationData.push(r,s);return new No(e)};Fe.render=function(t,e,r){if(!Po(e))throw Error(R(200));return Oo(null,t,e,!1,r)};Fe.unmountComponentAtNode=function(t){if(!Po(t))throw Error(R(40));return t._reactRootContainer?(_r(function(){Oo(null,null,t,!1,function(){t._reactRootContainer=null,t[Rt]=null})}),!0):!1};Fe.unstable_batchedUpdates=xu;Fe.unstable_renderSubtreeIntoContainer=function(t,e,r,n){if(!Po(r))throw Error(R(200));if(t==null||t._reactInternals===void 0)throw Error(R(38));return Oo(t,e,r,!1,n)};Fe.version="18.3.1-next-f1338f8080-20240426"});var ip=wt((B_,sp)=>{"use strict";function np(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(np)}catch(t){console.error(t)}}np(),sp.exports=rp()});var ap=wt(Lu=>{"use strict";var op=ip();Lu.createRoot=op.createRoot,Lu.hydrateRoot=op.hydrateRoot;var M_});var wg=wt(ca=>{"use strict";var m_=hi(),g_=Symbol.for("react.element"),y_=Symbol.for("react.fragment"),v_=Object.prototype.hasOwnProperty,w_=m_.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,__={key:!0,ref:!0,__self:!0,__source:!0};function vg(t,e,r){var n,s={},i=null,o=null;r!==void 0&&(i=""+r),e.key!==void 0&&(i=""+e.key),e.ref!==void 0&&(o=e.ref);for(n in e)v_.call(e,n)&&!__.hasOwnProperty(n)&&(s[n]=e[n]);if(t&&t.defaultProps)for(n in e=t.defaultProps,e)s[n]===void 0&&(s[n]=e[n]);return{$$typeof:g_,type:t,key:i,ref:o,props:s,_owner:w_.current}}ca.Fragment=y_;ca.jsx=vg;ca.jsxs=vg});var ai=wt((Jb,_g)=>{"use strict";_g.exports=wg()});var bg=Ur(ap());var E=Ur(hi());var Qv=Symbol.for("@supabase/supabase-js.traceContextExtractor");function lp(){return globalThis[Qv]}function br(t,e){var r={};for(var n in t)Object.prototype.hasOwnProperty.call(t,n)&&e.indexOf(n)<0&&(r[n]=t[n]);if(t!=null&&typeof Object.getOwnPropertySymbols=="function")for(var s=0,n=Object.getOwnPropertySymbols(t);s<n.length;s++)e.indexOf(n[s])<0&&Object.prototype.propertyIsEnumerable.call(t,n[s])&&(r[n[s]]=t[n[s]]);return r}function up(t,e,r,n){function s(i){return i instanceof r?i:new r(function(o){o(i)})}return new(r||(r=Promise))(function(i,o){function a(d){try{u(n.next(d))}catch(f){o(f)}}function l(d){try{u(n.throw(d))}catch(f){o(f)}}function u(d){d.done?i(d.value):s(d.value).then(a,l)}u((n=n.apply(t,e||[])).next())})}var cp=t=>t?(...e)=>t(...e):(...e)=>fetch(...e);var pn=class extends Error{constructor(e,r="FunctionsError",n){super(e),this.name=r,this.context=n}toJSON(){return{name:this.name,message:this.message,context:this.context}}},Is=class extends pn{constructor(e){super("Failed to send a request to the Edge Function","FunctionsFetchError",e)}},mn=class extends pn{constructor(e){super("Relay Error invoking the Edge Function","FunctionsRelayError",e)}},gn=class extends pn{constructor(e){super("Edge Function returned a non-2xx status code","FunctionsHttpError",e)}},js;(function(t){t.Any="any",t.ApNortheast1="ap-northeast-1",t.ApNortheast2="ap-northeast-2",t.ApSouth1="ap-south-1",t.ApSoutheast1="ap-southeast-1",t.ApSoutheast2="ap-southeast-2",t.CaCentral1="ca-central-1",t.EuCentral1="eu-central-1",t.EuWest1="eu-west-1",t.EuWest2="eu-west-2",t.EuWest3="eu-west-3",t.SaEast1="sa-east-1",t.UsEast1="us-east-1",t.UsWest1="us-west-1",t.UsWest2="us-west-2"})(js||(js={}));var Ls=class{constructor(e,{headers:r={},customFetch:n,region:s=js.Any}={}){this.url=e,this.headers=r,this.region=s,this.fetch=cp(n)}setAuth(e){this.headers.Authorization=`Bearer ${e}`}invoke(e){return up(this,arguments,void 0,function*(r,n={}){var s,i;let o,a,l;try{let{headers:u,method:d,body:f,signal:h,timeout:g}=n,v={},{region:w}=n;w||(w=this.region);let k=new URL(`${this.url}/${r}`);w&&w!=="any"&&(v["x-region"]=w,k.searchParams.set("forceFunctionRegion",w));let p,m=!!u&&Object.keys(u).some(x=>x.toLowerCase()==="content-type");f&&!m?typeof Blob<"u"&&f instanceof Blob||f instanceof ArrayBuffer?(v["Content-Type"]=f.type||"application/octet-stream",p=f):typeof f=="string"?(v["Content-Type"]="text/plain",p=f):typeof FormData<"u"&&f instanceof FormData?p=f:(v["Content-Type"]="application/json",p=JSON.stringify(f)):f&&typeof f!="string"&&!(typeof Blob<"u"&&f instanceof Blob)&&!(f instanceof ArrayBuffer)&&!(typeof FormData<"u"&&f instanceof FormData)?p=JSON.stringify(f):p=f;let y=h;g&&(a=new AbortController,o=setTimeout(()=>a.abort(),g),h?(y=a.signal,l=()=>a.abort(),h.addEventListener("abort",l)):y=a.signal);let _=yield this.fetch(k.toString(),{method:d||"POST",headers:Object.assign(Object.assign(Object.assign({},v),this.headers),u),body:p,signal:y}).catch(x=>{throw new Is(x)}),S=_.headers.get("x-relay-error");if(S&&S==="true")throw new mn(_);if(!_.ok)throw new gn(_);let T=((s=_.headers.get("Content-Type"))!==null&&s!==void 0?s:"text/plain").split(";")[0].trim().toLowerCase(),b;return T==="application/json"?b=yield _.json():T==="application/octet-stream"||T==="application/pdf"?b=yield _.blob():T==="text/event-stream"?b=_:T==="multipart/form-data"?b=yield _.formData():b=yield _.text(),{data:b,error:null,response:_}}catch(u){return{data:null,error:u,response:u instanceof gn||u instanceof mn?u.context:void 0}}finally{o&&clearTimeout(o),l&&((i=n.signal)===null||i===void 0||i.removeEventListener("abort",l))}})}};var Tr=class extends Error{constructor(t){super(t.message),this.name="PostgrestError",this.details=t.details,this.hint=t.hint,this.code=t.code}toJSON(){return{name:this.name,message:this.message,details:this.details,hint:this.hint,code:this.code}}},gp=3,dp=t=>Math.min(1e3*2**t,3e4),Yv=[520,503],yp=["GET","HEAD","OPTIONS"];function Us(t){"@babel/helpers - typeof";return Us=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},Us(t)}function Xv(t,e){if(Us(t)!="object"||!t)return t;var r=t[Symbol.toPrimitive];if(r!==void 0){var n=r.call(t,e||"default");if(Us(n)!="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(t)}function Zv(t){var e=Xv(t,"string");return Us(e)=="symbol"?e:e+""}function ew(t,e,r){return(e=Zv(e))in t?Object.defineProperty(t,e,{value:r,enumerable:!0,configurable:!0,writable:!0}):t[e]=r,t}function hp(t,e){var r=Object.keys(t);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(t);e&&(n=n.filter(function(s){return Object.getOwnPropertyDescriptor(t,s).enumerable})),r.push.apply(r,n)}return r}function Er(t){for(var e=1;e<arguments.length;e++){var r=arguments[e]!=null?arguments[e]:{};e%2?hp(Object(r),!0).forEach(function(n){ew(t,n,r[n])}):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(r)):hp(Object(r)).forEach(function(n){Object.defineProperty(t,n,Object.getOwnPropertyDescriptor(r,n))})}return t}function fp(t,e){return new Promise(r=>{if(e?.aborted){r();return}let n=setTimeout(()=>{e?.removeEventListener("abort",s),r()},t);function s(){clearTimeout(n),r()}e?.addEventListener("abort",s)})}function tw(t,e,r,n){return!(!n||r>=gp||!yp.includes(t)||!Yv.includes(e))}async function vp(t,e,r,n){let s=0;for(;;){let l=Er({},r.headers);s>0&&(l["X-Retry-Count"]=String(s));let u;try{u=await t(e,{method:r.method,headers:l,body:r.body,signal:r.signal})}catch(d){var i;if(d?.name==="AbortError"||d?.code==="ABORT_ERR"||d?.name==="TimeoutError"&&(!((i=r.signal)===null||i===void 0)&&i.aborted)||!yp.includes(r.method))throw d;if(n&&s<gp){let f=dp(s);s++,await fp(f,r.signal);continue}throw d}if(tw(r.method,u.status,s,n)){var o,a;let d=(o=(a=u.headers)===null||a===void 0?void 0:a.get("Retry-After"))!==null&&o!==void 0?o:null,f=d!==null?Math.max(0,parseInt(d,10)||0)*1e3:dp(s);await u.text(),s++,await fp(f,r.signal);continue}return u}}var rw=class{constructor(t){var e,r,n,s,i;this.shouldThrowOnError=!1,this.retryEnabled=!0,this.method=t.method,this.url=t.url,this.headers=new Headers(t.headers),this.schema=t.schema,this.body=t.body,this.shouldThrowOnError=(e=t.shouldThrowOnError)!==null&&e!==void 0?e:!1,this.signal=t.signal,this.isMaybeSingle=(r=t.isMaybeSingle)!==null&&r!==void 0?r:!1,this.shouldStripNulls=(n=t.shouldStripNulls)!==null&&n!==void 0?n:!1,this.urlLengthLimit=(s=t.urlLengthLimit)!==null&&s!==void 0?s:8e3,this.retryEnabled=(i=t.retry)!==null&&i!==void 0?i:!0,t.fetch?this.fetch=t.fetch:this.fetch=fetch}throwOnError(){return this.shouldThrowOnError=!0,this}stripNulls(){if(this.headers.get("Accept")==="text/csv")throw new Error("stripNulls() cannot be used with csv()");return this.shouldStripNulls=!0,this}setHeader(t,e){return this.headers=new Headers(this.headers),this.headers.set(t,e),this}retry(t){return this.retryEnabled=t,this}then(t,e){var r=this;if(this.schema===void 0||(["GET","HEAD"].includes(this.method)?this.headers.set("Accept-Profile",this.schema):this.headers.set("Content-Profile",this.schema)),this.method!=="GET"&&this.method!=="HEAD"&&this.headers.set("Content-Type","application/json"),this.shouldStripNulls){let o=this.headers.get("Accept");o==="application/vnd.pgrst.object+json"?this.headers.set("Accept","application/vnd.pgrst.object+json;nulls=stripped"):(!o||o==="application/json")&&this.headers.set("Accept","application/vnd.pgrst.array+json;nulls=stripped")}let n=this.fetch,i=(async()=>{let o={};r.headers.forEach((l,u)=>{o[u]=l});let a=await vp(n,r.url.toString(),{method:r.method,headers:o,body:JSON.stringify(r.body,(l,u)=>typeof u=="bigint"?u.toString():u),signal:r.signal},r.retryEnabled);return await r.processResponse(a)})();return this.shouldThrowOnError||(i=i.catch(o=>{var a;let l="",u="",d="",f=o?.cause;if(f){var h,g,v,w;let m=(h=f?.message)!==null&&h!==void 0?h:"",y=(g=f?.code)!==null&&g!==void 0?g:"";l=`${(v=o?.name)!==null&&v!==void 0?v:"FetchError"}: ${o?.message}`,l+=`

Caused by: ${(w=f?.name)!==null&&w!==void 0?w:"Error"}: ${m}`,y&&(l+=` (${y})`),f?.stack&&(l+=`
${f.stack}`)}else{var k;l=(k=o?.stack)!==null&&k!==void 0?k:""}let p=this.url.toString().length;return o?.name==="AbortError"||o?.code==="ABORT_ERR"?(d="",u="Request was aborted (timeout or manual cancellation)",p>this.urlLengthLimit&&(u+=`. Note: Your request URL is ${p} characters, which may exceed server limits. If selecting many fields, consider using views. If filtering with large arrays (e.g., .in('id', [many IDs])), consider using an RPC function to pass values server-side.`)):(f?.name==="HeadersOverflowError"||f?.code==="UND_ERR_HEADERS_OVERFLOW")&&(d="",u="HTTP headers exceeded server limits (typically 16KB)",p>this.urlLengthLimit&&(u+=`. Your request URL is ${p} characters. If selecting many fields, consider using views. If filtering with large arrays (e.g., .in('id', [200+ IDs])), consider using an RPC function instead.`)),{success:!1,error:{message:`${(a=o?.name)!==null&&a!==void 0?a:"FetchError"}: ${o?.message}`,details:l,hint:u,code:d},data:null,count:null,status:0,statusText:""}})),i.then(t,e)}async processResponse(t){var e=this;let r=null,n=null,s=null,i=t.status,o=t.statusText;if(t.ok){var a,l;if(e.method!=="HEAD"){var u;let g=await t.text();if(g!=="")if(e.headers.get("Accept")==="text/csv")n=g;else if(e.headers.get("Accept")&&(!((u=e.headers.get("Accept"))===null||u===void 0)&&u.includes("application/vnd.pgrst.plan+text")))n=g;else try{n=JSON.parse(g)}catch{if(r={message:g},n=null,e.shouldThrowOnError)throw new Tr({message:g,details:"",hint:"",code:""})}}let f=(a=e.headers.get("Prefer"))===null||a===void 0?void 0:a.match(/count=(exact|planned|estimated)/),h=(l=t.headers.get("content-range"))===null||l===void 0?void 0:l.split("/");if(f&&h&&h.length>1&&(s=parseInt(h[1])),e.isMaybeSingle&&Array.isArray(n))if(n.length>1){if(r={code:"PGRST116",details:`Results contain ${n.length} rows, application/vnd.pgrst.object+json requires 1 row`,hint:null,message:"JSON object requested, multiple (or no) rows returned"},n=null,s=null,i=406,o="Not Acceptable",e.shouldThrowOnError){var d;throw new Tr(Er(Er({},r),{},{hint:(d=r.hint)!==null&&d!==void 0?d:""}))}}else n.length===1?n=n[0]:n=null}else{let f=await t.text();try{r=JSON.parse(f),Array.isArray(r)&&t.status===404&&(n=[],r=null,i=200,o="OK")}catch{t.status===404&&f===""?(i=204,o="No Content"):r={message:f}}if(r&&e.shouldThrowOnError)throw new Tr(r)}return{success:r===null,error:r,data:n,count:s,status:i,statusText:o}}returns(){return this}overrideTypes(){return this}},nw=class extends rw{throwOnError(){return super.throwOnError()}select(t){let e=!1,r=(t??"*").split("").map(n=>/\s/.test(n)&&!e?"":(n==='"'&&(e=!e),n)).join("");return this.url.searchParams.set("select",r),this.headers.append("Prefer","return=representation"),this}order(t,{ascending:e=!0,nullsFirst:r,foreignTable:n,referencedTable:s=n}={}){let i=s?`${s}.order`:"order",o=this.url.searchParams.get(i);return this.url.searchParams.set(i,`${o?`${o},`:""}${t}.${e?"asc":"desc"}${r===void 0?"":r?".nullsfirst":".nullslast"}`),this}limit(t,{foreignTable:e,referencedTable:r=e}={}){let n=typeof r>"u"?"limit":`${r}.limit`;return this.url.searchParams.set(n,`${t}`),this}range(t,e,{foreignTable:r,referencedTable:n=r}={}){let s=typeof n>"u"?"offset":`${n}.offset`,i=typeof n>"u"?"limit":`${n}.limit`;return this.url.searchParams.set(s,`${t}`),this.url.searchParams.set(i,`${e-t+1}`),this}abortSignal(t){return this.signal=t,this}single(){return this.headers.set("Accept","application/vnd.pgrst.object+json"),this}maybeSingle(){return this.isMaybeSingle=!0,this}csv(){return this.headers.set("Accept","text/csv"),this}geojson(){return this.headers.set("Accept","application/geo+json"),this}explain({analyze:t=!1,verbose:e=!1,settings:r=!1,buffers:n=!1,wal:s=!1,format:i="text"}={}){var o;let a=[t?"analyze":null,e?"verbose":null,r?"settings":null,n?"buffers":null,s?"wal":null].filter(Boolean).join("|"),l=(o=this.headers.get("Accept"))!==null&&o!==void 0?o:"application/json";return this.headers.set("Accept",`application/vnd.pgrst.plan+${i}; for="${l}"; options=${a};`),i==="json"?this:this}rollback(){return this.headers.append("Prefer","tx=rollback"),this}returns(){return this}maxAffected(t){return this.headers.append("Prefer","handling=strict"),this.headers.append("Prefer",`max-affected=${t}`),this}},pp=new RegExp("[,()]"),yn=class extends nw{throwOnError(){return super.throwOnError()}eq(t,e){return this.url.searchParams.append(t,`eq.${e}`),this}neq(t,e){return this.url.searchParams.append(t,`neq.${e}`),this}gt(t,e){return this.url.searchParams.append(t,`gt.${e}`),this}gte(t,e){return this.url.searchParams.append(t,`gte.${e}`),this}lt(t,e){return this.url.searchParams.append(t,`lt.${e}`),this}lte(t,e){return this.url.searchParams.append(t,`lte.${e}`),this}like(t,e){return this.url.searchParams.append(t,`like.${e}`),this}likeAllOf(t,e){return this.url.searchParams.append(t,`like(all).{${e.join(",")}}`),this}likeAnyOf(t,e){return this.url.searchParams.append(t,`like(any).{${e.join(",")}}`),this}ilike(t,e){return this.url.searchParams.append(t,`ilike.${e}`),this}ilikeAllOf(t,e){return this.url.searchParams.append(t,`ilike(all).{${e.join(",")}}`),this}ilikeAnyOf(t,e){return this.url.searchParams.append(t,`ilike(any).{${e.join(",")}}`),this}regexMatch(t,e){return this.url.searchParams.append(t,`match.${e}`),this}regexIMatch(t,e){return this.url.searchParams.append(t,`imatch.${e}`),this}is(t,e){return this.url.searchParams.append(t,`is.${e}`),this}isDistinct(t,e){return this.url.searchParams.append(t,`isdistinct.${e}`),this}in(t,e){let r=Array.from(new Set(e)).map(n=>typeof n=="string"&&pp.test(n)?`"${n}"`:`${n}`).join(",");return this.url.searchParams.append(t,`in.(${r})`),this}notIn(t,e){let r=Array.from(new Set(e)).map(n=>typeof n=="string"&&pp.test(n)?`"${n}"`:`${n}`).join(",");return this.url.searchParams.append(t,`not.in.(${r})`),this}contains(t,e){return typeof e=="string"?this.url.searchParams.append(t,`cs.${e}`):Array.isArray(e)?this.url.searchParams.append(t,`cs.{${e.join(",")}}`):this.url.searchParams.append(t,`cs.${JSON.stringify(e)}`),this}containedBy(t,e){return typeof e=="string"?this.url.searchParams.append(t,`cd.${e}`):Array.isArray(e)?this.url.searchParams.append(t,`cd.{${e.join(",")}}`):this.url.searchParams.append(t,`cd.${JSON.stringify(e)}`),this}rangeGt(t,e){return this.url.searchParams.append(t,`sr.${e}`),this}rangeGte(t,e){return this.url.searchParams.append(t,`nxl.${e}`),this}rangeLt(t,e){return this.url.searchParams.append(t,`sl.${e}`),this}rangeLte(t,e){return this.url.searchParams.append(t,`nxr.${e}`),this}rangeAdjacent(t,e){return this.url.searchParams.append(t,`adj.${e}`),this}overlaps(t,e){return typeof e=="string"?this.url.searchParams.append(t,`ov.${e}`):this.url.searchParams.append(t,`ov.{${e.join(",")}}`),this}textSearch(t,e,{config:r,type:n}={}){let s="";n==="plain"?s="pl":n==="phrase"?s="ph":n==="websearch"&&(s="w");let i=r===void 0?"":`(${r})`;return this.url.searchParams.append(t,`${s}fts${i}.${e}`),this}match(t){return Object.entries(t).filter(([e,r])=>r!==void 0).forEach(([e,r])=>{this.url.searchParams.append(e,`eq.${r}`)}),this}not(t,e,r){return this.url.searchParams.append(t,`not.${e}.${r}`),this}or(t,{foreignTable:e,referencedTable:r=e}={}){let n=r?`${r}.or`:"or";return this.url.searchParams.append(n,`(${t})`),this}filter(t,e,r){return this.url.searchParams.append(t,`${e}.${r}`),this}},sw=class{constructor(t,{headers:e={},schema:r,fetch:n,urlLengthLimit:s=8e3,retry:i}){this.url=t,this.headers=new Headers(e),this.schema=r,this.fetch=n,this.urlLengthLimit=s,this.retry=i}cloneRequestState(){return{url:new URL(this.url.toString()),headers:new Headers(this.headers)}}select(t,e){let{head:r=!1,count:n}=e??{},s=r?"HEAD":"GET",i=!1,o=(t??"*").split("").map(u=>/\s/.test(u)&&!i?"":(u==='"'&&(i=!i),u)).join(""),{url:a,headers:l}=this.cloneRequestState();return a.searchParams.set("select",o),n&&l.append("Prefer",`count=${n}`),new yn({method:s,url:a,headers:l,schema:this.schema,fetch:this.fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}insert(t,{count:e,defaultToNull:r=!0}={}){var n;let s="POST",{url:i,headers:o}=this.cloneRequestState();if(e&&o.append("Prefer",`count=${e}`),r||o.append("Prefer","missing=default"),Array.isArray(t)){let a=t.reduce((l,u)=>l.concat(Object.keys(u)),[]);if(a.length>0){let l=[...new Set(a)].map(u=>`"${u}"`);i.searchParams.set("columns",l.join(","))}}return new yn({method:s,url:i,headers:o,schema:this.schema,body:t,fetch:(n=this.fetch)!==null&&n!==void 0?n:fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}upsert(t,{onConflict:e,ignoreDuplicates:r=!1,count:n,defaultToNull:s=!0}={}){var i;let o="POST",{url:a,headers:l}=this.cloneRequestState();if(l.append("Prefer",`resolution=${r?"ignore":"merge"}-duplicates`),e!==void 0&&a.searchParams.set("on_conflict",e),n&&l.append("Prefer",`count=${n}`),s||l.append("Prefer","missing=default"),Array.isArray(t)){let u=t.reduce((d,f)=>d.concat(Object.keys(f)),[]);if(u.length>0){let d=[...new Set(u)].map(f=>`"${f}"`);a.searchParams.set("columns",d.join(","))}}return new yn({method:o,url:a,headers:l,schema:this.schema,body:t,fetch:(i=this.fetch)!==null&&i!==void 0?i:fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}update(t,{count:e}={}){var r;let n="PATCH",{url:s,headers:i}=this.cloneRequestState();return e&&i.append("Prefer",`count=${e}`),new yn({method:n,url:s,headers:i,schema:this.schema,body:t,fetch:(r=this.fetch)!==null&&r!==void 0?r:fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}delete({count:t}={}){var e;let r="DELETE",{url:n,headers:s}=this.cloneRequestState();return t&&s.append("Prefer",`count=${t}`),new yn({method:r,url:n,headers:s,schema:this.schema,fetch:(e=this.fetch)!==null&&e!==void 0?e:fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}};function iw(t,e){try{let o=JSON.parse(t);if(o&&typeof o=="object"&&!Array.isArray(o)){var r,n,s,i;return new Tr({message:String((r=o.message)!==null&&r!==void 0?r:t),details:(n=o.details)!==null&&n!==void 0?n:"",hint:(s=o.hint)!==null&&s!==void 0?s:"",code:(i=o.code)!==null&&i!==void 0?i:""})}}catch{}return new Tr({message:t||e,details:"",hint:"",code:""})}function mp(t,e,r){var n;let s=t;return{success:!1,error:new Tr({message:`${(n=s?.name)!==null&&n!==void 0?n:"FetchError"}: ${s?.message}`,details:"",hint:"",code:""}),data:null,count:null,status:e,statusText:r}}function ow(t,e){return e===void 0||e<=0?t:(r,n)=>{let s=new AbortController,i=setTimeout(()=>s.abort(),e),o=n?.signal;if(o){if(o.aborted)return clearTimeout(i),t(r,n);let a=()=>{clearTimeout(i),s.abort()};return o.addEventListener("abort",a,{once:!0}),t(r,Er(Er({},n),{},{signal:s.signal})).finally(()=>{clearTimeout(i),o.removeEventListener("abort",a)})}return t(r,Er(Er({},n),{},{signal:s.signal})).finally(()=>clearTimeout(i))}}var wp=class _p{constructor(e,{headers:r={},schema:n,fetch:s,timeout:i,urlLengthLimit:o=8e3,retry:a,wrapFetch:l}={}){this.url=e,this.headers=new Headers(r),this.schemaName=n,this.urlLengthLimit=o,this.timeout=i,this.wrapFetch=l,this.baseFetch=s??globalThis.fetch,this.fetch=this.baseFetch?this.decorateFetch(this.baseFetch):void 0,this.retry=a}decorateFetch(e){return ow(this.wrapFetch?this.wrapFetch(e):e,this.timeout)}from(e,r){var n,s;if(!e||typeof e!="string"||e.trim()==="")throw new Error("Invalid relation name: relation must be a non-empty string.");return new sw(new URL(`${this.url}/${e}`),{headers:new Headers(this.headers),schema:this.schemaName,fetch:r?.fetch?this.decorateFetch(r.fetch):this.fetch,urlLengthLimit:(n=r?.urlLengthLimit)!==null&&n!==void 0?n:this.urlLengthLimit,retry:(s=r?.retry)!==null&&s!==void 0?s:this.retry})}schema(e){return new _p(this.url,{headers:this.headers,schema:e,fetch:this.baseFetch,timeout:this.timeout,wrapFetch:this.wrapFetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}async getOpenApiSpec(){var e=this,r;let n=new Headers(e.headers);n.set("Accept","application/openapi+json"),e.schemaName&&n.set("Accept-Profile",e.schemaName);let s={};n.forEach((u,d)=>{s[d]=u});let i=(r=e.fetch)!==null&&r!==void 0?r:globalThis.fetch,o;try{var a;o=await vp(i,`${e.url}/`,{method:"GET",headers:s},(a=e.retry)!==null&&a!==void 0?a:!0)}catch(u){return mp(u,0,"")}let l;try{l=await o.text()}catch(u){return mp(u,o.status,o.statusText)}if(o.ok)try{return{success:!0,error:null,data:JSON.parse(l),count:null,status:o.status,statusText:o.statusText}}catch{}return{success:!1,error:iw(l,o.statusText),data:null,count:null,status:o.status,statusText:o.statusText}}rpc(e,r={},{head:n=!1,get:s=!1,count:i}={}){var o;let a,l=new URL(`${this.url}/rpc/${e}`),u,d=g=>g!==null&&typeof g=="object"&&(!Array.isArray(g)||g.some(d)),f=n&&Object.values(r).some(d);f?(a="POST",u=r):n||s?(a=n?"HEAD":"GET",Object.entries(r).filter(([g,v])=>v!==void 0).map(([g,v])=>[g,Array.isArray(v)?`{${v.join(",")}}`:`${v}`]).forEach(([g,v])=>{l.searchParams.append(g,v)})):(a="POST",u=r);let h=new Headers(this.headers);return f?h.set("Prefer",i?`count=${i},return=minimal`:"return=minimal"):i&&h.set("Prefer",`count=${i}`),new yn({method:a,url:l,headers:h,schema:this.schemaName,body:u,fetch:(o=this.fetch)!==null&&o!==void 0?o:fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}};var Uu=class{constructor(){}static detectEnvironment(){var e;if(typeof WebSocket<"u")return{type:"native",wsConstructor:WebSocket};let r=globalThis;if(typeof globalThis<"u"&&typeof r.WebSocket<"u")return{type:"native",wsConstructor:r.WebSocket};let n=typeof global<"u"?global:void 0;if(n&&typeof n.WebSocket<"u")return{type:"native",wsConstructor:n.WebSocket};if(typeof globalThis<"u"&&typeof r.WebSocketPair<"u"&&typeof globalThis.WebSocket>"u")return{type:"cloudflare",error:"Cloudflare Workers detected. WebSocket clients are not supported in Cloudflare Workers.",workaround:"Use Cloudflare Workers WebSocket API for server-side WebSocket handling, or deploy to a different runtime."};if(typeof globalThis<"u"&&r.EdgeRuntime||typeof navigator<"u"&&(!((e=navigator.userAgent)===null||e===void 0)&&e.includes("Vercel-Edge")))return{type:"unsupported",error:"Edge runtime detected (Vercel Edge/Netlify Edge). WebSockets are not supported in edge functions.",workaround:"Use serverless functions or a different deployment target for WebSocket functionality."};let s=globalThis.process;if(s){let i=s.versions;if(i&&i.node)return{type:"unsupported",error:"Node.js detected but native WebSocket not found.",workaround:"Ensure you are running Node.js 22+ or provide a WebSocket implementation via the transport option."}}return{type:"unsupported",error:"Unknown JavaScript runtime without WebSocket support.",workaround:"Ensure you're running in a supported environment (browser, Node.js, Deno) or provide a custom WebSocket implementation."}}static getWebSocketConstructor(){let e=this.detectEnvironment();if(e.wsConstructor)return e.wsConstructor;let r=e.error||"WebSocket not supported in this environment.";throw e.workaround&&(r+=`

Suggested solution: ${e.workaround}`),new Error(r)}static isWebSocketSupported(){try{return this.detectEnvironment().type==="native"}catch{return!1}}},Du=Uu;var kp="2.120.0";var Sp=`realtime-js/${kp}`,Io="1.0.0",$u="2.0.0",bp=$u;var Ep=1e4,Tp=15e3,Rp=1e4;var xp=100;var ht={closed:"closed",errored:"errored",joined:"joined",joining:"joining",leaving:"leaving"},jo={close:"phx_close",error:"phx_error",join:"phx_join",reply:"phx_reply",leave:"phx_leave",access_token:"access_token"};var Ds={connecting:"connecting",open:"open",closing:"closing",closed:"closed"};var Lo=class t{constructor(e){this.HEADER_LENGTH=1,this.USER_BROADCAST_PUSH_META_LENGTH=6,this.KINDS={userBroadcastPush:3,userBroadcast:4},this.BINARY_ENCODING=0,this.JSON_ENCODING=1,this.BROADCAST_EVENT="broadcast",this.allowedMetadataKeys=t.DEFAULT_METADATA_KEYS,this.allowedMetadataKeys=e??t.DEFAULT_METADATA_KEYS}encode(e,r){if(e.event===this.BROADCAST_EVENT&&!(e.payload instanceof ArrayBuffer)&&typeof e.payload.event=="string")return r(this._binaryEncodeUserBroadcastPush(e));let n=[e.join_ref,e.ref,e.topic,e.event,e.payload];return r(JSON.stringify(n))}_binaryEncodeUserBroadcastPush(e){var r;return this._isArrayBuffer((r=e.payload)===null||r===void 0?void 0:r.payload)?this._encodeBinaryUserBroadcastPush(e):this._encodeJsonUserBroadcastPush(e)}_encodeBinaryUserBroadcastPush(e){var r,n;let s=(n=(r=e.payload)===null||r===void 0?void 0:r.payload)!==null&&n!==void 0?n:new ArrayBuffer(0);return this._encodeUserBroadcastPush(e,this.BINARY_ENCODING,s)}_encodeJsonUserBroadcastPush(e){var r,n;let s=(n=(r=e.payload)===null||r===void 0?void 0:r.payload)!==null&&n!==void 0?n:{},o=new TextEncoder().encode(JSON.stringify(s)).buffer;return this._encodeUserBroadcastPush(e,this.JSON_ENCODING,o)}_encodeUserBroadcastPush(e,r,n){var s,i;let o=new TextEncoder,a=o.encode(e.topic),l=o.encode((s=e.ref)!==null&&s!==void 0?s:""),u=o.encode((i=e.join_ref)!==null&&i!==void 0?i:""),d=o.encode(e.payload.event),f=this.allowedMetadataKeys?this._pick(e.payload,this.allowedMetadataKeys):{},h=o.encode(Object.keys(f).length===0?"":JSON.stringify(f));if(u.length>255)throw new Error(`joinRef length ${u.length} exceeds maximum of 255`);if(l.length>255)throw new Error(`ref length ${l.length} exceeds maximum of 255`);if(a.length>255)throw new Error(`topic length ${a.length} exceeds maximum of 255`);if(d.length>255)throw new Error(`userEvent length ${d.length} exceeds maximum of 255`);if(h.length>255)throw new Error(`metadata length ${h.length} exceeds maximum of 255`);let g=this.USER_BROADCAST_PUSH_META_LENGTH+u.length+l.length+a.length+d.length+h.length,v=new ArrayBuffer(this.HEADER_LENGTH+g),w=new DataView(v),k=new Uint8Array(v),p=0;w.setUint8(p++,this.KINDS.userBroadcastPush),w.setUint8(p++,u.length),w.setUint8(p++,l.length),w.setUint8(p++,a.length),w.setUint8(p++,d.length),w.setUint8(p++,h.length),w.setUint8(p++,r),k.set(u,p),p+=u.length,k.set(l,p),p+=l.length,k.set(a,p),p+=a.length,k.set(d,p),p+=d.length,k.set(h,p),p+=h.length;var m=new Uint8Array(v.byteLength+n.byteLength);return m.set(new Uint8Array(v),0),m.set(new Uint8Array(n),v.byteLength),m.buffer}decode(e,r){if(this._isArrayBuffer(e)){let n=this._binaryDecode(e);return r(n)}if(typeof e=="string"){let n=JSON.parse(e),[s,i,o,a,l]=n;return r({join_ref:s,ref:i,topic:o,event:a,payload:l})}return r({})}_binaryDecode(e){let r=new DataView(e),n=r.getUint8(0),s=new TextDecoder;switch(n){case this.KINDS.userBroadcast:return this._decodeUserBroadcast(e,r,s)}}_decodeUserBroadcast(e,r,n){let s=r.getUint8(1),i=r.getUint8(2),o=r.getUint8(3),a=r.getUint8(4),l=this.HEADER_LENGTH+4,u=n.decode(e.slice(l,l+s));l=l+s;let d=n.decode(e.slice(l,l+i));l=l+i;let f=n.decode(e.slice(l,l+o));l=l+o;let h=e.slice(l,e.byteLength),g=a===this.JSON_ENCODING?JSON.parse(n.decode(h)):h,v={type:this.BROADCAST_EVENT,event:d,payload:g};return o>0&&(v.meta=JSON.parse(f)),{join_ref:null,ref:null,topic:u,event:this.BROADCAST_EVENT,payload:v}}_isArrayBuffer(e){var r;return e instanceof ArrayBuffer||((r=e?.constructor)===null||r===void 0?void 0:r.name)==="ArrayBuffer"}_pick(e,r){return!e||typeof e!="object"?{}:Object.fromEntries(Object.entries(e).filter(([n])=>r.includes(n)))}};Lo.DEFAULT_METADATA_KEYS=["persist"];var Cp=Lo;var W;(function(t){t.abstime="abstime",t.bool="bool",t.date="date",t.daterange="daterange",t.float4="float4",t.float8="float8",t.int2="int2",t.int4="int4",t.int4range="int4range",t.int8="int8",t.int8range="int8range",t.json="json",t.jsonb="jsonb",t.money="money",t.numeric="numeric",t.oid="oid",t.reltime="reltime",t.text="text",t.time="time",t.timestamp="timestamp",t.timestamptz="timestamptz",t.timetz="timetz",t.tsrange="tsrange",t.tstzrange="tstzrange"})(W||(W={}));var Bu=(t,e,r={})=>{var n;let s=(n=r.skipTypes)!==null&&n!==void 0?n:[];return e?Object.keys(e).reduce((i,o)=>(i[o]=aw(o,t,e,s),i),{}):{}},aw=(t,e,r,n)=>{let s=e.find(a=>a.name===t),i=s?.type,o=r[t];return i&&!n.includes(i)?Ap(i,o):Fu(o)},Ap=(t,e)=>{if(t.charAt(0)==="_"){let r=t.slice(1,t.length);return dw(e,r)}switch(t){case W.bool:return lw(e);case W.float4:case W.float8:case W.int2:case W.int4:case W.int8:case W.numeric:case W.oid:return uw(e);case W.json:case W.jsonb:return cw(e);case W.timestamp:return hw(e);case W.abstime:case W.date:case W.daterange:case W.int4range:case W.int8range:case W.money:case W.reltime:case W.text:case W.time:case W.timestamptz:case W.timetz:case W.tsrange:case W.tstzrange:return Fu(e);default:return Fu(e)}},Fu=t=>t,lw=t=>{switch(t){case"t":return!0;case"f":return!1;default:return t}},uw=t=>{if(typeof t=="string"){let e=parseFloat(t);if(!Number.isNaN(e))return e}return t},cw=t=>{if(typeof t=="string")try{return JSON.parse(t)}catch{return t}return t},dw=(t,e)=>{if(typeof t!="string")return t;let r=t.length-1,n=t[r];if(t[0]==="{"&&n==="}"){let i,o=t.slice(1,r);try{i=JSON.parse("["+o+"]")}catch{i=o?o.split(","):[]}return i.map(a=>Ap(e,a))}return t},hw=t=>typeof t=="string"?t.replace(" ","T"):t,Uo=t=>{let e=new URL(t);return e.protocol=e.protocol.replace(/^ws/i,"http"),e.pathname=e.pathname.replace(/\/+$/,"").replace(/\/socket\/websocket$/i,"").replace(/\/socket$/i,"").replace(/\/websocket$/i,""),e.pathname===""||e.pathname==="/"?e.pathname="/api/broadcast":e.pathname=e.pathname+"/api/broadcast",e.href};var _n=t=>typeof t=="function"?t:function(){return t},pw=typeof self<"u"?self:null,wn=typeof window<"u"?window:null,ft=pw||wn||globalThis,mw="2.0.0",gw=1e4,yw=1e3,vw=100,pt={connecting:0,open:1,closing:2,closed:3},Oe={closed:"closed",errored:"errored",joined:"joined",joining:"joining",leaving:"leaving"},Nt={close:"phx_close",error:"phx_error",join:"phx_join",reply:"phx_reply",leave:"phx_leave"},Mu={longpoll:"longpoll",websocket:"websocket"},ww={complete:4},zu="base64url.bearer.phx.",Do=class{constructor(t,e,r,n){this.channel=t,this.event=e,this.payload=r||function(){return{}},this.receivedResp=null,this.timeout=n,this.timeoutTimer=null,this.recHooks=[],this.sent=!1,this.ref=void 0}resend(t){this.timeout=t,this.reset(),this.send()}send(){this.hasReceived("timeout")||(this.startTimeout(),this.sent=!0,this.channel.socket.push({topic:this.channel.topic,event:this.event,payload:this.payload(),ref:this.ref,join_ref:this.channel.joinRef()}))}receive(t,e){return this.hasReceived(t)&&e(this.receivedResp.response),this.recHooks.push({status:t,callback:e}),this}reset(){this.cancelRefEvent(),this.ref=null,this.refEvent=null,this.receivedResp=null,this.sent=!1}destroy(){this.cancelRefEvent(),this.cancelTimeout()}matchReceive({status:t,response:e,_ref:r}){this.recHooks.filter(n=>n.status===t).forEach(n=>n.callback(e))}cancelRefEvent(){this.refEvent&&this.channel.off(this.refEvent)}cancelTimeout(){clearTimeout(this.timeoutTimer),this.timeoutTimer=null}startTimeout(){this.timeoutTimer&&this.cancelTimeout(),this.ref=this.channel.socket.makeRef(),this.refEvent=this.channel.replyEventName(this.ref),this.channel.on(this.refEvent,t=>{this.cancelRefEvent(),this.cancelTimeout(),this.receivedResp=t,this.matchReceive(t)}),this.timeoutTimer=setTimeout(()=>{this.trigger("timeout",{})},this.timeout)}hasReceived(t){return this.receivedResp&&this.receivedResp.status===t}trigger(t,e){this.channel.trigger(this.refEvent,{status:t,response:e})}},Np=class{constructor(t,e){this.callback=t,this.timerCalc=e,this.timer=void 0,this.tries=0}reset(){this.tries=0,clearTimeout(this.timer)}scheduleTimeout(){clearTimeout(this.timer),this.timer=setTimeout(()=>{this.tries=this.tries+1,this.callback()},this.timerCalc(this.tries+1))}},_w=class{constructor(t,e,r){this.state=Oe.closed,this.topic=t,this.params=_n(e||{}),this.socket=r,this.bindings=[],this.bindingRef=0,this.timeout=this.socket.timeout,this.joinedOnce=!1,this.joinPush=new Do(this,Nt.join,this.params,this.timeout),this.pushBuffer=[],this.stateChangeRefs=[],this.rejoinTimer=new Np(()=>{this.socket.isConnected()&&this.rejoin()},this.socket.rejoinAfterMs),this.stateChangeRefs.push(this.socket.onError(()=>this.rejoinTimer.reset())),this.stateChangeRefs.push(this.socket.onOpen(()=>{this.rejoinTimer.reset(),this.isErrored()&&this.rejoin()})),this.joinPush.receive("ok",()=>{this.state=Oe.joined,this.rejoinTimer.reset(),this.pushBuffer.forEach(n=>n.send()),this.pushBuffer=[]}),this.joinPush.receive("error",n=>{this.state=Oe.errored,this.socket.hasLogger()&&this.socket.log("channel",`error ${this.topic}`,n),this.socket.isConnected()&&this.rejoinTimer.scheduleTimeout()}),this.onClose(()=>{this.rejoinTimer.reset(),this.socket.hasLogger()&&this.socket.log("channel",`close ${this.topic}`),this.state=Oe.closed,this.socket.remove(this)}),this.onError(n=>{this.socket.hasLogger()&&this.socket.log("channel",`error ${this.topic}`,n),this.isJoining()&&this.joinPush.reset(),this.state=Oe.errored,this.socket.isConnected()&&this.rejoinTimer.scheduleTimeout()}),this.joinPush.receive("timeout",()=>{this.socket.hasLogger()&&this.socket.log("channel",`timeout ${this.topic}`,this.joinPush.timeout),new Do(this,Nt.leave,_n({}),this.timeout).send(),this.state=Oe.errored,this.joinPush.reset(),this.socket.isConnected()&&this.rejoinTimer.scheduleTimeout()}),this.on(Nt.reply,(n,s)=>{this.trigger(this.replyEventName(s),n)})}join(t=this.timeout){if(this.joinedOnce)throw new Error("tried to join multiple times. 'join' can only be called a single time per channel instance");return this.timeout=t,this.joinedOnce=!0,this.rejoin(),this.joinPush}teardown(){this.pushBuffer.forEach(t=>t.destroy()),this.pushBuffer=[],this.rejoinTimer.reset(),this.joinPush.destroy(),this.state=Oe.closed,this.bindings=[]}onClose(t){this.on(Nt.close,t)}onError(t){return this.on(Nt.error,e=>t(e))}on(t,e){let r=this.bindingRef++;return this.bindings.push({event:t,ref:r,callback:e}),r}off(t,e){this.bindings=this.bindings.filter(r=>!(r.event===t&&(typeof e>"u"||e===r.ref)))}canPush(){return this.socket.isConnected()&&this.isJoined()}push(t,e,r=this.timeout){if(e=e||{},!this.joinedOnce)throw new Error(`tried to push '${t}' to '${this.topic}' before joining. Use channel.join() before pushing events`);let n=new Do(this,t,function(){return e},r);return this.canPush()?n.send():(n.startTimeout(),this.pushBuffer.push(n)),n}leave(t=this.timeout){this.rejoinTimer.reset(),this.joinPush.cancelTimeout(),this.state=Oe.leaving;let e=()=>{this.socket.hasLogger()&&this.socket.log("channel",`leave ${this.topic}`),this.trigger(Nt.close,"leave")},r=new Do(this,Nt.leave,_n({}),t);return r.receive("ok",()=>e()).receive("timeout",()=>e()),r.send(),this.canPush()||r.trigger("ok",{}),r}onMessage(t,e,r){return e}filterBindings(t,e,r){return!0}isMember(t,e,r,n){return this.topic!==t?!1:n&&n!==this.joinRef()?(this.socket.hasLogger()&&this.socket.log("channel","dropping outdated message",{topic:t,event:e,payload:r,joinRef:n}),!1):!0}joinRef(){return this.joinPush.ref}rejoin(t=this.timeout){this.isLeaving()||(this.socket.leaveOpenTopic(this.topic),this.state=Oe.joining,this.joinPush.resend(t))}trigger(t,e,r,n){let s=this.onMessage(t,e,r,n);if(e&&!s)throw new Error("channel onMessage callbacks must return the payload, modified or unmodified");let i=this.bindings.filter(o=>o.event===t&&this.filterBindings(o,e,r));for(let o=0;o<i.length;o++)i[o].callback(s,r,n||this.joinRef())}replyEventName(t){return`chan_reply_${t}`}isClosed(){return this.state===Oe.closed}isErrored(){return this.state===Oe.errored}isJoined(){return this.state===Oe.joined}isJoining(){return this.state===Oe.joining}isLeaving(){return this.state===Oe.leaving}},Fo=class{static request(t,e,r,n,s,i,o){if(ft.XDomainRequest){let a=new ft.XDomainRequest;return this.xdomainRequest(a,t,e,n,s,i,o)}else if(ft.XMLHttpRequest){let a=new ft.XMLHttpRequest;return this.xhrRequest(a,t,e,r,n,s,i,o)}else{if(ft.fetch&&ft.AbortController)return this.fetchRequest(t,e,r,n,s,i,o);throw new Error("No suitable XMLHttpRequest implementation found")}}static fetchRequest(t,e,r,n,s,i,o){let a={method:t,headers:r,body:n},l=null;if(s){l=new AbortController;let u=setTimeout(()=>l.abort(),s);a.signal=l.signal}return ft.fetch(e,a).then(u=>u.text()).then(u=>this.parseJSON(u)).then(u=>o&&o(u)).catch(u=>{u.name==="AbortError"&&i?i():o&&o(null)}),l}static xdomainRequest(t,e,r,n,s,i,o){return t.timeout=s,t.open(e,r),t.onload=()=>{let a=this.parseJSON(t.responseText);o&&o(a)},i&&(t.ontimeout=i),t.onprogress=()=>{},t.send(n),t}static xhrRequest(t,e,r,n,s,i,o,a){t.open(e,r,!0),t.timeout=i;for(let[l,u]of Object.entries(n))t.setRequestHeader(l,u);return t.onerror=()=>a&&a(null),t.onreadystatechange=()=>{if(t.readyState===ww.complete&&a){let l=this.parseJSON(t.responseText);a(l)}},o&&(t.ontimeout=o),t.send(s),t}static parseJSON(t){if(!t||t==="")return null;try{return JSON.parse(t)}catch{return console&&console.log("failed to parse JSON response",t),null}}static serialize(t,e){let r=[];for(var n in t){if(!Object.prototype.hasOwnProperty.call(t,n))continue;let s=e?`${e}[${n}]`:n,i=t[n];typeof i=="object"?r.push(this.serialize(i,s)):r.push(encodeURIComponent(s)+"="+encodeURIComponent(i))}return r.join("&")}static appendParams(t,e){if(Object.keys(e).length===0)return t;let r=t.match(/\?/)?"&":"?";return`${t}${r}${this.serialize(e)}`}},kw=t=>{let e="",r=new Uint8Array(t),n=r.byteLength;for(let s=0;s<n;s++)e+=String.fromCharCode(r[s]);return btoa(e)},vn=class{constructor(t,e){e&&e.length===2&&e[1].startsWith(zu)&&(this.authToken=atob(e[1].slice(zu.length))),this.endPoint=null,this.token=null,this.skipHeartbeat=!0,this.reqs=new Set,this.awaitingBatchAck=!1,this.currentBatch=null,this.currentBatchTimer=null,this.batchBuffer=[],this.onopen=function(){},this.onerror=function(){},this.onmessage=function(){},this.onclose=function(){},this.pollEndpoint=this.normalizeEndpoint(t),this.readyState=pt.connecting,setTimeout(()=>this.poll(),0)}normalizeEndpoint(t){return t.replace("ws://","http://").replace("wss://","https://").replace(new RegExp("(.*)/"+Mu.websocket),"$1/"+Mu.longpoll)}endpointURL(){return Fo.appendParams(this.pollEndpoint,{token:this.token})}closeAndRetry(t,e,r){this.close(t,e,r),this.readyState=pt.connecting}ontimeout(){this.onerror("timeout"),this.closeAndRetry(1005,"timeout",!1)}isActive(){return this.readyState===pt.open||this.readyState===pt.connecting}poll(){let t={Accept:"application/json"};this.authToken&&(t["X-Phoenix-AuthToken"]=this.authToken),this.ajax("GET",t,null,()=>this.ontimeout(),e=>{if(e){var{status:r,token:n,messages:s}=e;if(r===410&&this.token!==null){this.onerror(410),this.closeAndRetry(3410,"session_gone",!1);return}this.token=n}else r=0;switch(r){case 200:s.forEach(i=>{setTimeout(()=>this.onmessage({data:i}),0)}),this.poll();break;case 204:this.poll();break;case 410:this.readyState=pt.open,this.onopen({}),this.poll();break;case 403:this.onerror(403),this.close(1008,"forbidden",!1);break;case 0:case 500:this.onerror(500),this.closeAndRetry(1011,"internal server error",500);break;default:throw new Error(`unhandled poll status ${r}`)}})}send(t){typeof t!="string"&&(t=kw(t)),this.currentBatch?this.currentBatch.push(t):this.awaitingBatchAck?this.batchBuffer.push(t):(this.currentBatch=[t],this.currentBatchTimer=setTimeout(()=>{this.batchSend(this.currentBatch),this.currentBatch=null},0))}batchSend(t,e=0){this.awaitingBatchAck=!0;let r=e+vw,n=t.slice(e,r);this.ajax("POST",{"Content-Type":"application/x-ndjson"},n.join(`
`),()=>this.onerror("timeout"),s=>{!s||s.status!==200?(this.awaitingBatchAck=!1,this.onerror(s&&s.status),this.closeAndRetry(1011,"internal server error",!1)):r<t.length?this.batchSend(t,r):this.batchBuffer.length>0?(this.batchSend(this.batchBuffer),this.batchBuffer=[]):this.awaitingBatchAck=!1})}close(t,e,r){for(let s of this.reqs)s.abort();this.readyState=pt.closed;let n=Object.assign({code:1e3,reason:void 0,wasClean:!0},{code:t,reason:e,wasClean:r});this.batchBuffer=[],clearTimeout(this.currentBatchTimer),this.currentBatchTimer=null,typeof CloseEvent<"u"?this.onclose(new CloseEvent("close",n)):this.onclose(n)}ajax(t,e,r,n,s){let i,o=()=>{this.reqs.delete(i),n()};i=Fo.request(t,this.endpointURL(),e,r,this.timeout,o,a=>{this.reqs.delete(i),this.isActive()&&s(a)}),this.reqs.add(i)}},Pp=class $s{constructor(e,r={}){let n=r.events||{state:"presence_state",diff:"presence_diff"};this.state=Object.create(null),this.pendingDiffs=[],this.channel=e,this.joinRef=null,this.caller={onJoin:function(){},onLeave:function(){},onSync:function(){}},this.channel.on(n.state,s=>{let{onJoin:i,onLeave:o,onSync:a}=this.caller;this.joinRef=this.channel.joinRef(),this.state=$s.syncState(this.state,s,i,o),this.pendingDiffs.forEach(l=>{this.state=$s.syncDiff(this.state,l,i,o)}),this.pendingDiffs=[],a()}),this.channel.on(n.diff,s=>{let{onJoin:i,onLeave:o,onSync:a}=this.caller;this.inPendingSyncState()?this.pendingDiffs.push(s):(this.state=$s.syncDiff(this.state,s,i,o),a())})}onJoin(e){this.caller.onJoin=e}onLeave(e){this.caller.onLeave=e}onSync(e){this.caller.onSync=e}list(e){return $s.list(this.state,e)}inPendingSyncState(){return!this.joinRef||this.joinRef!==this.channel.joinRef()}static syncState(e,r,n,s){let i=this.toNullProtoObj(this.clone(e));r=this.toNullProtoObj(r);let o=Object.create(null),a=Object.create(null);return this.map(i,(l,u)=>{r[l]||(a[l]=u)}),this.map(r,(l,u)=>{let d=i[l];if(d){let f=u.metas.map(w=>w.phx_ref),h=d.metas.map(w=>w.phx_ref),g=u.metas.filter(w=>h.indexOf(w.phx_ref)<0),v=d.metas.filter(w=>f.indexOf(w.phx_ref)<0);g.length>0&&(o[l]=u,o[l].metas=g),v.length>0&&(a[l]=this.clone(d),a[l].metas=v)}else o[l]=u}),this.syncDiff(i,{joins:o,leaves:a},n,s)}static syncDiff(e,r,n,s){e=this.toNullProtoObj(e);let{joins:i,leaves:o}=this.clone(r);return n||(n=function(){}),s||(s=function(){}),this.map(i,(a,l)=>{let u=e[a];if(e[a]=this.clone(l),u){let d=e[a].metas.map(h=>h.phx_ref),f=u.metas.filter(h=>d.indexOf(h.phx_ref)<0);e[a].metas.unshift(...f)}n(a,u,l)}),this.map(o,(a,l)=>{let u=e[a];if(!u)return;let d=l.metas.map(f=>f.phx_ref);u.metas=u.metas.filter(f=>d.indexOf(f.phx_ref)<0),s(a,u,l),u.metas.length===0&&delete e[a]}),e}static list(e,r){return r||(r=function(n,s){return s}),this.map(e,(n,s)=>r(n,s))}static map(e,r){return Object.getOwnPropertyNames(e).map(n=>r(n,e[n]))}static toNullProtoObj(e){if(Object.getPrototypeOf(e)===null)return e;let r=Object.create(null);return Object.getOwnPropertyNames(e).forEach(n=>{r[n]=e[n]}),r}static clone(e){return JSON.parse(JSON.stringify(e))}},$o={HEADER_LENGTH:1,META_LENGTH:4,KINDS:{push:0,reply:1,broadcast:2},encode(t,e){if(t.payload.constructor===ArrayBuffer)return e(this.binaryEncode(t));{let r=[t.join_ref,t.ref,t.topic,t.event,t.payload];return e(JSON.stringify(r))}},decode(t,e){if(t.constructor===ArrayBuffer)return e(this.binaryDecode(t));{let[r,n,s,i,o]=JSON.parse(t);return e({join_ref:r,ref:n,topic:s,event:i,payload:o})}},binaryEncode(t){let{join_ref:e,ref:r,event:n,topic:s,payload:i}=t,o=new TextEncoder,a=o.encode(e),l=o.encode(r),u=o.encode(s),d=o.encode(n);this.assertFieldSize(a.byteLength,"join_ref"),this.assertFieldSize(l.byteLength,"ref"),this.assertFieldSize(u.byteLength,"topic"),this.assertFieldSize(d.byteLength,"event");let f=this.META_LENGTH+a.byteLength+l.byteLength+u.byteLength+d.byteLength,h=new ArrayBuffer(this.HEADER_LENGTH+f),g=new Uint8Array(h),v=new DataView(h),w=0;v.setUint8(w++,this.KINDS.push),v.setUint8(w++,a.byteLength),v.setUint8(w++,l.byteLength),v.setUint8(w++,u.byteLength),v.setUint8(w++,d.byteLength),g.set(a,w),w+=a.byteLength,g.set(l,w),w+=l.byteLength,g.set(u,w),w+=u.byteLength,g.set(d,w),w+=d.byteLength;var k=new Uint8Array(h.byteLength+i.byteLength);return k.set(g,0),k.set(new Uint8Array(i),h.byteLength),k.buffer},assertFieldSize(t,e){if(t>255)throw new Error(`unable to convert ${e} to binary: must be less than or equal to 255 bytes, but is ${t} bytes`)},binaryDecode(t){let e=new DataView(t),r=e.getUint8(0),n=new TextDecoder;switch(r){case this.KINDS.push:return this.decodePush(t,e,n);case this.KINDS.reply:return this.decodeReply(t,e,n);case this.KINDS.broadcast:return this.decodeBroadcast(t,e,n)}},decodePush(t,e,r){let n=e.getUint8(1),s=e.getUint8(2),i=e.getUint8(3),o=this.HEADER_LENGTH+this.META_LENGTH-1,a=r.decode(t.slice(o,o+n));o=o+n;let l=r.decode(t.slice(o,o+s));o=o+s;let u=r.decode(t.slice(o,o+i));o=o+i;let d=t.slice(o,t.byteLength);return{join_ref:a,ref:null,topic:l,event:u,payload:d}},decodeReply(t,e,r){let n=e.getUint8(1),s=e.getUint8(2),i=e.getUint8(3),o=e.getUint8(4),a=this.HEADER_LENGTH+this.META_LENGTH,l=r.decode(t.slice(a,a+n));a=a+n;let u=r.decode(t.slice(a,a+s));a=a+s;let d=r.decode(t.slice(a,a+i));a=a+i;let f=r.decode(t.slice(a,a+o));a=a+o;let h=t.slice(a,t.byteLength),g={status:f,response:h};return{join_ref:l,ref:u,topic:d,event:Nt.reply,payload:g}},decodeBroadcast(t,e,r){let n=e.getUint8(1),s=e.getUint8(2),i=this.HEADER_LENGTH+2,o=r.decode(t.slice(i,i+n));i=i+n;let a=r.decode(t.slice(i,i+s));i=i+s;let l=t.slice(i,t.byteLength);return{join_ref:null,ref:null,topic:o,event:a,payload:l}}},Op=class{constructor(t,e={}){this.stateChangeCallbacks={open:[],close:[],error:[],message:[]},this.channels=[],this.sendBuffer=[],this.ref=0,this.fallbackRef=null,this.timeout=e.timeout||gw,this.transport=e.transport||ft.WebSocket||vn,this.conn=void 0,this.primaryPassedHealthCheck=!1,this.longPollFallbackMs=e.longPollFallbackMs,this.fallbackTimer=null;let r=null;try{r=ft&&ft.sessionStorage}catch{}this.sessionStore=e.sessionStorage||r,this.establishedConnections=0,this.defaultEncoder=$o.encode.bind($o),this.defaultDecoder=$o.decode.bind($o),this.closeWasClean=!0,this.disconnecting=!1,this.binaryType=e.binaryType||"arraybuffer",this.connectClock=1,this.pageHidden=!1,this.encode=void 0,this.decode=void 0,this.transport!==vn?(this.encode=e.encode||this.defaultEncoder,this.decode=e.decode||this.defaultDecoder):(this.encode=this.defaultEncoder,this.decode=this.defaultDecoder);let n=null;wn&&wn.addEventListener&&(wn.addEventListener("pagehide",s=>{this.conn&&(this.disconnect(),n=this.connectClock)}),wn.addEventListener("pageshow",s=>{n===this.connectClock&&(n=null,this.connect())}),wn.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"?this.pageHidden=!0:(this.pageHidden=!1,!this.isConnected()&&!this.closeWasClean&&this.teardown(()=>this.connect()))})),this.heartbeatIntervalMs=e.heartbeatIntervalMs||3e4,this.autoSendHeartbeat=e.autoSendHeartbeat??!0,this.heartbeatCallback=e.heartbeatCallback??(()=>{}),this.rejoinAfterMs=s=>e.rejoinAfterMs?e.rejoinAfterMs(s):[1e3,2e3,5e3][s-1]||1e4,this.reconnectAfterMs=s=>e.reconnectAfterMs?e.reconnectAfterMs(s):[10,50,100,150,200,250,500,1e3,2e3][s-1]||5e3,this.logger=e.logger||null,!this.logger&&e.debug&&(this.logger=(s,i,o)=>{console.log(`${s}: ${i}`,o)}),this.longpollerTimeout=e.longpollerTimeout||2e4,this.params=_n(e.params||{}),this.endPoint=`${t}/${Mu.websocket}`,this.vsn=e.vsn||mw,this.heartbeatTimeoutTimer=null,this.heartbeatTimer=null,this.heartbeatSentAt=null,this.pendingHeartbeatRef=null,this.reconnectTimer=new Np(()=>{if(this.pageHidden){this.log("Not reconnecting as page is hidden!"),this.teardown();return}this.teardown(async()=>{e.beforeReconnect&&await e.beforeReconnect(),this.connect()})},this.reconnectAfterMs),this.authToken=e.authToken&&_n(e.authToken)}getLongPollTransport(){return vn}replaceTransport(t){this.connectClock++,this.closeWasClean=!0,clearTimeout(this.fallbackTimer),this.reconnectTimer.reset(),this.conn&&(this.conn.close(),this.conn=null),this.transport=t}protocol(){return location.protocol.match(/^https/)?"wss":"ws"}endPointURL(){let t=Fo.appendParams(Fo.appendParams(this.endPoint,this.params()),{vsn:this.vsn});return t.charAt(0)!=="/"?t:t.charAt(1)==="/"?`${this.protocol()}:${t}`:`${this.protocol()}://${location.host}${t}`}disconnect(t,e,r){this.connectClock++,this.disconnecting=!0,this.closeWasClean=!0,clearTimeout(this.fallbackTimer),this.reconnectTimer.reset(),this.teardown(()=>{this.disconnecting=!1,t&&t()},e,r)}connect(t){t&&(console&&console.log("passing params to connect is deprecated. Instead pass :params to the Socket constructor"),this.params=_n(t)),!(this.conn&&!this.disconnecting)&&(this.longPollFallbackMs&&this.transport!==vn?this.connectWithFallback(vn,this.longPollFallbackMs):this.transportConnect())}log(t,e,r){this.logger&&this.logger(t,e,r)}hasLogger(){return this.logger!==null}onOpen(t){let e=this.makeRef();return this.stateChangeCallbacks.open.push([e,t]),e}onClose(t){let e=this.makeRef();return this.stateChangeCallbacks.close.push([e,t]),e}onError(t){let e=this.makeRef();return this.stateChangeCallbacks.error.push([e,t]),e}onMessage(t){let e=this.makeRef();return this.stateChangeCallbacks.message.push([e,t]),e}onHeartbeat(t){this.heartbeatCallback=t}ping(t){if(!this.isConnected())return!1;let e=this.makeRef(),r=Date.now();this.push({topic:"phoenix",event:"heartbeat",payload:{},ref:e});let n=this.onMessage(s=>{s.ref===e&&(this.off([n]),t(Date.now()-r))});return!0}transportName(t){switch(t){case vn:return"LongPoll";default:return t.name}}transportConnect(){this.connectClock++,this.closeWasClean=!1;let t;this.authToken&&(t=["phoenix",`${zu}${btoa(this.authToken()).replace(/=/g,"")}`]),this.conn=new this.transport(this.endPointURL(),t),this.conn.binaryType=this.binaryType,this.conn.timeout=this.longpollerTimeout,this.conn.onopen=()=>this.onConnOpen(),this.conn.onerror=e=>this.onConnError(e),this.conn.onmessage=e=>this.onConnMessage(e),this.conn.onclose=e=>this.onConnClose(e)}getSession(t){return this.sessionStore&&this.sessionStore.getItem(t)}storeSession(t,e){this.sessionStore&&this.sessionStore.setItem(t,e)}connectWithFallback(t,e=2500){clearTimeout(this.fallbackTimer);let r=!1,n=!0,s,i,o=this.transportName(t),a=l=>{this.log("transport",`falling back to ${o}...`,l),this.off([s,i]),n=!1,this.replaceTransport(t),this.transportConnect()};if(this.getSession(`phx:fallback:${o}`))return a("memorized");this.fallbackTimer=setTimeout(a,e),i=this.onError(l=>{this.log("transport","error",l),n&&!r&&(clearTimeout(this.fallbackTimer),a(l))}),this.fallbackRef&&this.off([this.fallbackRef]),this.fallbackRef=this.onOpen(()=>{if(r=!0,!n){let l=this.transportName(t);return this.primaryPassedHealthCheck||this.storeSession(`phx:fallback:${l}`,"true"),this.log("transport",`established ${l} fallback`)}clearTimeout(this.fallbackTimer),this.fallbackTimer=setTimeout(a,e),this.ping(l=>{this.log("transport","connected to primary after",l),this.primaryPassedHealthCheck=!0,clearTimeout(this.fallbackTimer)})}),this.transportConnect()}clearHeartbeats(){clearTimeout(this.heartbeatTimer),clearTimeout(this.heartbeatTimeoutTimer)}onConnOpen(){this.hasLogger()&&this.log("transport",`connected to ${this.endPointURL()}`),this.closeWasClean=!1,this.disconnecting=!1,this.establishedConnections++,this.flushSendBuffer(),this.reconnectTimer.reset(),this.autoSendHeartbeat&&this.resetHeartbeat(),this.triggerStateCallbacks("open")}heartbeatTimeout(){if(this.pendingHeartbeatRef){this.pendingHeartbeatRef=null,this.heartbeatSentAt=null,this.hasLogger()&&this.log("transport","heartbeat timeout. Attempting to re-establish connection");try{this.heartbeatCallback("timeout")}catch(t){this.log("error","error in heartbeat callback",t)}this.triggerChanError(new Error("heartbeat timeout")),this.closeWasClean=!1,this.teardown(()=>this.reconnectTimer.scheduleTimeout(),yw,"heartbeat timeout")}}resetHeartbeat(){this.conn&&this.conn.skipHeartbeat||(this.pendingHeartbeatRef=null,this.clearHeartbeats(),this.heartbeatTimer=setTimeout(()=>this.sendHeartbeat(),this.heartbeatIntervalMs))}teardown(t,e,r){if(!this.conn)return t&&t();let n=this.conn;this.waitForBufferDone(n,()=>{e?n.close(e,r||""):n.close(),this.waitForSocketClosed(n,()=>{this.conn===n&&(this.conn.onopen=function(){},this.conn.onerror=function(){},this.conn.onmessage=function(){},this.conn.onclose=function(){},this.conn=null),t&&t()})})}waitForBufferDone(t,e,r=1){if(r===5||!t.bufferedAmount){e();return}setTimeout(()=>{this.waitForBufferDone(t,e,r+1)},150*r)}waitForSocketClosed(t,e,r=1){if(r===5||t.readyState===pt.closed){e();return}setTimeout(()=>{this.waitForSocketClosed(t,e,r+1)},150*r)}onConnClose(t){this.conn&&(this.conn.onclose=()=>{}),this.hasLogger()&&this.log("transport","close",t),this.triggerChanError(t),this.clearHeartbeats(),this.closeWasClean||this.reconnectTimer.scheduleTimeout(),this.triggerStateCallbacks("close",t)}onConnError(t){this.hasLogger()&&this.log("transport","error",t);let e=this.transport,r=this.establishedConnections;this.triggerStateCallbacks("error",t,e,r),(e===this.transport||r>0)&&this.triggerChanError(t)}triggerChanError(t){this.channels.forEach(e=>{e.isErrored()||e.isLeaving()||e.isClosed()||e.trigger(Nt.error,t)})}connectionState(){switch(this.conn&&this.conn.readyState){case pt.connecting:return"connecting";case pt.open:return"open";case pt.closing:return"closing";default:return"closed"}}isConnected(){return this.connectionState()==="open"}remove(t){this.off(t.stateChangeRefs),this.channels=this.channels.filter(e=>e!==t)}off(t){for(let e in this.stateChangeCallbacks)this.stateChangeCallbacks[e]=this.stateChangeCallbacks[e].filter(([r])=>t.indexOf(r)===-1)}channel(t,e={}){let r=new _w(t,e,this);return this.channels.push(r),r}push(t){if(this.hasLogger()){let{topic:e,event:r,payload:n,ref:s,join_ref:i}=t;this.log("push",`${e} ${r} (${i}, ${s})`,n)}this.isConnected()?this.encode(t,e=>this.conn.send(e)):this.sendBuffer.push(()=>this.encode(t,e=>this.conn.send(e)))}makeRef(){let t=this.ref+1;return t===this.ref?this.ref=0:this.ref=t,this.ref.toString()}sendHeartbeat(){if(!this.isConnected()){try{this.heartbeatCallback("disconnected")}catch(t){this.log("error","error in heartbeat callback",t)}return}if(this.pendingHeartbeatRef){this.heartbeatTimeout();return}this.pendingHeartbeatRef=this.makeRef(),this.heartbeatSentAt=Date.now(),this.push({topic:"phoenix",event:"heartbeat",payload:{},ref:this.pendingHeartbeatRef});try{this.heartbeatCallback("sent")}catch(t){this.log("error","error in heartbeat callback",t)}this.heartbeatTimeoutTimer=setTimeout(()=>this.heartbeatTimeout(),this.heartbeatIntervalMs)}flushSendBuffer(){this.isConnected()&&this.sendBuffer.length>0&&(this.sendBuffer.forEach(t=>t()),this.sendBuffer=[])}onConnMessage(t){this.decode(t.data,e=>{let{topic:r,event:n,payload:s,ref:i,join_ref:o}=e;if(i&&i===this.pendingHeartbeatRef){let a=this.heartbeatSentAt?Date.now()-this.heartbeatSentAt:void 0;this.clearHeartbeats();try{this.heartbeatCallback(s.status==="ok"?"ok":"error",a)}catch(l){this.log("error","error in heartbeat callback",l)}this.pendingHeartbeatRef=null,this.heartbeatSentAt=null,this.autoSendHeartbeat&&(this.heartbeatTimer=setTimeout(()=>this.sendHeartbeat(),this.heartbeatIntervalMs))}this.hasLogger()&&this.log("receive",`${s.status||""} ${r} ${n} ${i&&"("+i+")"||""}`.trim(),s);for(let a=0;a<this.channels.length;a++){let l=this.channels[a];l.isMember(r,n,s,o)&&l.trigger(n,s,i,o)}this.triggerStateCallbacks("message",e)})}triggerStateCallbacks(t,...e){try{this.stateChangeCallbacks[t].forEach(([r,n])=>{try{n(...e)}catch(s){this.log("error",`error in ${t} callback`,s)}})}catch(r){this.log("error",`error triggering ${t} callbacks`,r)}}leaveOpenTopic(t){let e=this.channels.find(r=>r.topic===t&&(r.isJoined()||r.isJoining()));e&&(this.hasLogger()&&this.log("transport",`leaving duplicate topic "${t}"`),e.leave())}};var Fs=class t{constructor(e,r){let n=bw(r);this.presence=new Pp(e.getChannel(),n),this.presence.onJoin((s,i,o)=>{let a=t.onJoinPayload(s,i,o);e.getChannel().trigger("presence",a)}),this.presence.onLeave((s,i,o)=>{let a=t.onLeavePayload(s,i,o);e.getChannel().trigger("presence",a)}),this.presence.onSync(()=>{e.getChannel().trigger("presence",{event:"sync"})})}get state(){return t.transformState(this.presence.state)}static transformState(e){return e=Sw(e),Object.getOwnPropertyNames(e).reduce((r,n)=>{let s=e[n];return r[n]=Bo(s),r},{})}static onJoinPayload(e,r,n){let s=Ip(r),i=Bo(n);return{event:"join",key:e,currentPresences:s,newPresences:i}}static onLeavePayload(e,r,n){let s=Ip(r),i=Bo(n);return{event:"leave",key:e,currentPresences:s,leftPresences:i}}};function Bo(t){return t.metas.map(e=>{let r=Object.getOwnPropertyDescriptors(e),n=Object.defineProperties({},r);return n.presence_ref=n.phx_ref,delete n.phx_ref,delete n.phx_ref_prev,n})}function Sw(t){return JSON.parse(JSON.stringify(t))}function bw(t){return t?.events&&{events:t.events}}function Ip(t){return t?.metas?Bo(t):[]}var Wu;(function(t){t.SYNC="sync",t.JOIN="join",t.LEAVE="leave"})(Wu||(Wu={}));var kn=class{get state(){return this.presenceAdapter.state}constructor(e,r){this.channel=e,this.presenceAdapter=new Fs(this.channel.channelAdapter,r)}};function jp(t){if(t instanceof Error)return t;if(typeof t=="string")return new Error(t);if(t&&typeof t=="object"){let e=t;if(typeof e.code=="number"){let r=typeof e.reason=="string"&&e.reason?` (${e.reason})`:"";return new Error(`socket closed: ${e.code}${r}`,{cause:t})}return new Error("channel error: transport failure",{cause:t})}return new Error("channel error: connection lost")}var Bs=class{constructor(e,r,n){let s=Ew(n);this.channel=e.getSocket().channel(r,s),this.socket=e}get state(){return this.channel.state}set state(e){this.channel.state=e}get joinedOnce(){return this.channel.joinedOnce}get joinPush(){return this.channel.joinPush}get rejoinTimer(){return this.channel.rejoinTimer}on(e,r){return this.channel.on(e,r)}off(e,r){this.channel.off(e,r)}subscribe(e){return this.channel.join(e)}unsubscribe(e){return this.channel.leave(e)}teardown(){this.channel.teardown()}onClose(e){this.channel.onClose(e)}onError(e){return this.channel.onError(e)}push(e,r,n){let s;try{s=this.channel.push(e,r,n)}catch{throw new Error(`tried to push '${e}' to '${this.channel.topic}' before joining. Use channel.subscribe() before pushing events`)}if(this.channel.pushBuffer.length>xp){let i=this.channel.pushBuffer.shift();i.cancelTimeout(),this.socket.log("channel",`discarded push due to buffer overflow: ${i.event}`,i.payload())}return s}updateJoinPayload(e){let r=this.channel.joinPush.payload();this.channel.joinPush.payload=()=>Object.assign(Object.assign({},r),e)}canPush(){return this.socket.isConnected()&&this.state===ht.joined}isJoined(){return this.state===ht.joined}isJoining(){return this.state===ht.joining}isClosed(){return this.state===ht.closed}isLeaving(){return this.state===ht.leaving}updateFilterBindings(e){this.channel.filterBindings=e}updatePayloadTransform(e){this.channel.onMessage=e}getChannel(){return this.channel}};function Ew(t){return{config:Object.assign({broadcast:{ack:!1,self:!1},presence:{key:"",enabled:!1},private:!1},t.config)}}var Tw=/[,()"\\]/,Rw=t=>Tw.test(t)||t!==t.trim(),xw=t=>`"${t.replace(/\\/g,"\\\\").replace(/"/g,'\\"')}"`,Lp=t=>{let e=t===null?"null":String(t);return Rw(e)?xw(e):e},Cw=t=>t===null?"null":String(t),Aw=(t,e)=>{if(t==="in"){let r=Array.isArray(e)?e:[e];if(r.length===0)throw new Error("Realtime `in` filter requires at least one value.");return`in.(${Array.from(new Set(r)).map(s=>Lp(s)).join(",")})`}return t==="is"?`is.${Cw(e)}`:`${t}.${Lp(e)}`},Sn=class{constructor(){this.filters=[]}add(e,r,n,s=!1){let i=s?"not.":"";return this.filters.push(`${e}=${i}${Aw(r,n)}`),this}eq(e,r){return this.add(e,"eq",r)}neq(e,r){return this.add(e,"neq",r)}gt(e,r){return this.add(e,"gt",r)}gte(e,r){return this.add(e,"gte",r)}lt(e,r){return this.add(e,"lt",r)}lte(e,r){return this.add(e,"lte",r)}in(e,r){return this.add(e,"in",r)}like(e,r){return this.add(e,"like",r)}ilike(e,r){return this.add(e,"ilike",r)}match(e,r){return this.add(e,"match",r)}imatch(e,r){return this.add(e,"imatch",r)}is(e,r){return this.add(e,"is",r)}isDistinct(e,r){return this.add(e,"isdistinct",r)}not(e,r,n){return this.add(e,r,n,!0)}build(){return this.filters.join(",")}toString(){return this.build()}};var Hu;(function(t){t.ALL="*",t.INSERT="INSERT",t.UPDATE="UPDATE",t.DELETE="DELETE"})(Hu||(Hu={}));var rr;(function(t){t.BROADCAST="broadcast",t.PRESENCE="presence",t.POSTGRES_CHANGES="postgres_changes",t.SYSTEM="system"})(rr||(rr={}));var mt;(function(t){t.SUBSCRIBED="SUBSCRIBED",t.TIMED_OUT="TIMED_OUT",t.CLOSED="CLOSED",t.CHANNEL_ERROR="CHANNEL_ERROR"})(mt||(mt={}));var bn=class t{get state(){return this.channelAdapter.state}set state(e){this.channelAdapter.state=e}get joinedOnce(){return this.channelAdapter.joinedOnce}get timeout(){return this.socket.timeout}get joinPush(){return this.channelAdapter.joinPush}get rejoinTimer(){return this.channelAdapter.rejoinTimer}constructor(e,r={config:{}},n){var s,i;if(this.topic=e,this.params=r,this.socket=n,this.bindings={},this.subTopic=e.replace(/^realtime:/i,""),this.params.config=Object.assign({broadcast:{ack:!1,self:!1},presence:{key:"",enabled:!1},private:!1},r.config),this.channelAdapter=new Bs(this.socket.socketAdapter,e,this.params),this.presence=new kn(this),this._onClose(()=>{this.socket._remove(this)}),this._updateFilterTransform(),this.broadcastEndpointURL=Uo(this.socket.socketAdapter.endPointURL()),this.private=this.params.config.private||!1,!this.private&&(!((i=(s=this.params.config)===null||s===void 0?void 0:s.broadcast)===null||i===void 0)&&i.replay))throw new Error(`tried to use replay on public channel '${this.topic}'. It must be a private channel.`)}subscribe(e,r=this.timeout){var n,s,i,o;if(this.socket.isConnected()||this.socket.connect(),this.channelAdapter.isClosed()){let{config:{broadcast:a,presence:l,private:u,postgres_changes_options:d}}=this.params,f=(s=(n=this.bindings.postgres_changes)===null||n===void 0?void 0:n.map(k=>k.filter))!==null&&s!==void 0?s:[],h=!!this.bindings[rr.PRESENCE]&&this.bindings[rr.PRESENCE].length>0||((i=this.params.config.presence)===null||i===void 0?void 0:i.enabled)===!0,g={},v=Object.assign({broadcast:a,presence:Object.assign(Object.assign({},l),{enabled:h}),postgres_changes:f,private:u},d?{postgres_changes_options:d}:{});this.socket.accessTokenValue&&(g.access_token=this.socket.accessTokenValue),this._onError(k=>{e?.(mt.CHANNEL_ERROR,jp(k))}),this._onClose(()=>e?.(mt.CLOSED)),this.updateJoinPayload(Object.assign({config:v},g)),this._updateFilterMessage();let w=d?.wait&&f.length>0?Math.max(r,((o=d.timeout)!==null&&o!==void 0?o:Tp)+Rp):r;this.channelAdapter.subscribe(w).receive("ok",async({postgres_changes:k})=>{if(this.socket._isManualToken()||this.socket.setAuth(),k===void 0){e?.(mt.SUBSCRIBED);return}this._updatePostgresBindings(k,e)}).receive("error",k=>{this.state=ht.errored;let p=Object.values(k).join(", ")||"error";e?.(mt.CHANNEL_ERROR,new Error(p,{cause:k}))}).receive("timeout",()=>{e?.(mt.TIMED_OUT)})}return this}_updatePostgresBindings(e,r){var n;let s=this.bindings.postgres_changes,i=(n=s?.length)!==null&&n!==void 0?n:0,o=[];for(let a=0;a<i;a++){let l=s[a],{filter:{event:u,schema:d,table:f,filter:h}}=l,g=e&&e[a];if(g&&g.event===u&&t.isFilterValueEqual(g.schema,d)&&t.isFilterValueEqual(g.table,f)&&t.isFilterValueEqual(g.filter,h))o.push(Object.assign(Object.assign({},l),{id:g.id}));else{this.unsubscribe(),this.state=ht.errored,r?.(mt.CHANNEL_ERROR,new Error("mismatch between server and client bindings for postgres changes"));return}}this.bindings.postgres_changes=o,this.state!=ht.errored&&r&&r(mt.SUBSCRIBED)}presenceState(){return this.presence.state}async track(e,r={}){return await this.send({type:"presence",event:"track",payload:e},r)}async untrack(e={}){return await this.send({type:"presence",event:"untrack"},e)}on(e,r,n){let s=this.channelAdapter.isJoined()||this.channelAdapter.isJoining(),i=e===rr.PRESENCE||e===rr.POSTGRES_CHANGES;if(s&&i)throw this.socket.log("channel",`cannot add \`${e}\` callbacks for ${this.topic} after \`subscribe()\`.`),new Error(`cannot add \`${e}\` callbacks for ${this.topic} after \`subscribe()\`.`);return this._on(e,r,n)}async httpSend(e,r,n={}){var s;if(r==null)return Promise.reject(new Error("Payload is required for httpSend()"));let i=r instanceof ArrayBuffer||ArrayBuffer.isView(r),o={apikey:this.socket.apiKey?this.socket.apiKey:"","Content-Type":i?"application/octet-stream":"application/json"};this.socket.accessTokenValue&&(o.Authorization=`Bearer ${this.socket.accessTokenValue}`);let a=new URL(this.broadcastEndpointURL);if(a.pathname+=`/${encodeURIComponent(this.subTopic)}/events/${encodeURIComponent(e)}`,this.private&&a.searchParams.set("private","true"),n.persist){if(!this.private)return Promise.reject(new Error("Realtime httpSend() cannot store a message on a public channel."));let f=typeof n.persist=="object"?n.persist.ttl:void 0;f===void 0?a.searchParams.set("persist","true"):a.searchParams.set("persist[ttl]",String(f))}let l={method:"POST",headers:o,body:i?r:JSON.stringify(r)},u=await this._fetchWithTimeout(a.toString(),l,(s=n.timeout)!==null&&s!==void 0?s:this.timeout);if(u.status===202)return{success:!0};if(u.status===404)return Promise.reject(new Error("httpSend() requires Realtime server v2.97.0 or newer; the endpoint returned 404. Update your Supabase CLI to a recent version, or upgrade the Realtime server in your self-hosted setup. See https://github.com/supabase/supabase-js/blob/master/packages/core/realtime-js/migrations/httpsend-server-version.md"));let d=u.statusText;try{let f=await u.json();d=f.error||f.message||d}catch{}return Promise.reject(new Error(d))}async send(e,r={}){var n,s;if(e.type==="broadcast"&&e.persist&&(!this.private||this.socket.vsn===Io)){let i=this.private?"Realtime send() cannot store a message with protocol 1.0.0. Use httpSend() or connect with vsn 2.0.0.":"Realtime send() cannot store a message on a public channel.";return this.socket.hasLogger()?this.socket.log("channel",i):console.error(i),"error"}if(!this.channelAdapter.canPush()&&e.type==="broadcast"){let i="Realtime send() is automatically falling back to REST API. This behavior will be deprecated in the future. Please use httpSend() explicitly for REST delivery.";this.socket.hasLogger()?this.socket.log("channel",i):console.warn(i);let{event:o,payload:a}=e;if(e.persist){let d="Realtime send() fell back to REST and cannot store this message. The batch endpoint does not support persistence. Use httpSend() or send after the channel is connected and subscribed.";return this.socket.hasLogger()?this.socket.log("channel",d):console.error(d),"error"}let l={apikey:this.socket.apiKey?this.socket.apiKey:"","Content-Type":"application/json"};this.socket.accessTokenValue&&(l.Authorization=`Bearer ${this.socket.accessTokenValue}`);let u={method:"POST",headers:l,body:JSON.stringify({messages:[{topic:this.subTopic,event:o,payload:a,private:this.private}]})};try{let d=await this._fetchWithTimeout(this.broadcastEndpointURL,u,(n=r.timeout)!==null&&n!==void 0?n:this.timeout);return await((s=d.body)===null||s===void 0?void 0:s.cancel()),d.ok?"ok":"error"}catch(d){return d instanceof Error&&d.name==="AbortError"?"timed out":"error"}}else return new Promise(i=>{var o,a,l;let u=this.channelAdapter.push(e.type,e,r.timeout||this.timeout);e.type==="broadcast"&&!(!((l=(a=(o=this.params)===null||o===void 0?void 0:o.config)===null||a===void 0?void 0:a.broadcast)===null||l===void 0)&&l.ack)&&i("ok"),u.receive("ok",()=>i("ok")),u.receive("error",d=>i(e.persist&&typeof d?.error=="string"?d.error:"error")),u.receive("timeout",()=>i("timed out"))})}updateJoinPayload(e){this.channelAdapter.updateJoinPayload(e)}async unsubscribe(e=this.timeout){return new Promise(r=>{this.channelAdapter.unsubscribe(e).receive("ok",()=>r("ok")).receive("timeout",()=>r("timed out")).receive("error",()=>r("error"))})}teardown(){this.channelAdapter.teardown()}async _fetchWithTimeout(e,r,n){let s=new AbortController,i=setTimeout(()=>s.abort(),n),o=await this.socket.fetch(e,Object.assign(Object.assign({},r),{signal:s.signal}));return clearTimeout(i),o}_on(e,r,n){var s;let i=e.toLocaleLowerCase(),o=r?.filter;if((o instanceof Sn||typeof o=="object"&&o!==null&&typeof o.build=="function")&&(r=Object.assign(Object.assign({},r),{filter:o.build()})),i===rr.POSTGRES_CHANGES&&((s=this.bindings[i])===null||s===void 0?void 0:s.find(d=>t.isSamePostgresFilter(d.filter,r))))return this.socket.log("error",`duplicate \`postgres_changes\` binding for ${this.topic} ignored`,r),this;let a=this.channelAdapter.on(e,n),l={type:i,filter:r,callback:n,ref:a};return this.bindings[i]?this.bindings[i].push(l):this.bindings[i]=[l],this._updateFilterMessage(),this}_onClose(e){this.channelAdapter.onClose(e)}_onError(e){this.channelAdapter.onError(e)}_updateFilterMessage(){this.channelAdapter.updateFilterBindings((e,r,n)=>{var s,i,o,a,l,u,d;let f=e.event.toLocaleLowerCase();if(this._notThisChannelEvent(f,n))return!1;let h=(s=this.bindings[f])===null||s===void 0?void 0:s.find(g=>g.ref===e.ref);if(!h)return!0;if(["broadcast","presence","postgres_changes"].includes(f))if("id"in h){let g=h.id,v=(i=h.filter)===null||i===void 0?void 0:i.event;return g&&((o=r.ids)===null||o===void 0?void 0:o.includes(g))&&(v==="*"||v?.toLocaleLowerCase()===((a=r.data)===null||a===void 0?void 0:a.type.toLocaleLowerCase()))}else{let g=(u=(l=h?.filter)===null||l===void 0?void 0:l.event)===null||u===void 0?void 0:u.toLocaleLowerCase();return g==="*"||g===((d=r?.event)===null||d===void 0?void 0:d.toLocaleLowerCase())}else return h.type.toLocaleLowerCase()===f})}_notThisChannelEvent(e,r){let{close:n,error:s,leave:i,join:o}=jo;return r&&[n,s,i,o].includes(e)&&r!==this.joinPush.ref}_updateFilterTransform(){this.channelAdapter.updatePayloadTransform((e,r,n)=>{if(typeof r=="object"&&"ids"in r){let s=r.data,{schema:i,table:o,commit_timestamp:a,type:l,errors:u}=s;return Object.assign(Object.assign({},{schema:i,table:o,commit_timestamp:a,eventType:l,new:{},old:{},errors:u}),this._getPayloadRecords(s))}return r})}copyBindings(e){if(this.joinedOnce)throw new Error("cannot copy bindings into joined channel");for(let r in e.bindings)for(let n of e.bindings[r])this._on(n.type,n.filter,n.callback)}static isFilterValueEqual(e,r){return(e??void 0)===(r??void 0)}static isSamePostgresFilter(e,r){var n,s,i,o;let a=(s=(n=e?.select)===null||n===void 0?void 0:n.join())!==null&&s!==void 0?s:void 0,l=(o=(i=r?.select)===null||i===void 0?void 0:i.join())!==null&&o!==void 0?o:void 0;return e?.event===r?.event&&t.isFilterValueEqual(e?.schema,r?.schema)&&t.isFilterValueEqual(e?.table,r?.table)&&t.isFilterValueEqual(e?.filter,r?.filter)&&a===l}_getPayloadRecords(e){let r={new:{},old:{}};return(e.type==="INSERT"||e.type==="UPDATE")&&(r.new=Bu(e.columns,e.record)),(e.type==="UPDATE"||e.type==="DELETE")&&(r.old=Bu(e.columns,e.old_record)),r}};var Ms=class{constructor(e,r){this.socket=new Op(e,r)}get timeout(){return this.socket.timeout}get endPoint(){return this.socket.endPoint}get transport(){return this.socket.transport}get heartbeatIntervalMs(){return this.socket.heartbeatIntervalMs}get heartbeatCallback(){return this.socket.heartbeatCallback}set heartbeatCallback(e){this.socket.heartbeatCallback=e}get heartbeatTimer(){return this.socket.heartbeatTimer}get pendingHeartbeatRef(){return this.socket.pendingHeartbeatRef}get reconnectTimer(){return this.socket.reconnectTimer}get vsn(){return this.socket.vsn}get encode(){return this.socket.encode}get decode(){return this.socket.decode}get reconnectAfterMs(){return this.socket.reconnectAfterMs}get sendBuffer(){return this.socket.sendBuffer}get stateChangeCallbacks(){return this.socket.stateChangeCallbacks}connect(){this.socket.connect()}disconnect(e,r,n,s=1e4){return new Promise(i=>{setTimeout(()=>i("timeout"),s),this.socket.disconnect(()=>{e(),i("ok")},r,n)})}push(e){this.socket.push(e)}log(e,r,n){this.socket.log(e,r,n)}hasLogger(){return this.socket.hasLogger()}makeRef(){return this.socket.makeRef()}onOpen(e){this.socket.onOpen(e)}onClose(e){this.socket.onClose(e)}onError(e){this.socket.onError(e)}onMessage(e){this.socket.onMessage(e)}isConnected(){return this.socket.isConnected()}isConnecting(){return this.socket.connectionState()==Ds.connecting}isDisconnecting(){return this.socket.connectionState()==Ds.closing}connectionState(){return this.socket.connectionState()}endPointURL(){return this.socket.endPointURL()}sendHeartbeat(){this.socket.sendHeartbeat()}getSocket(){return this.socket}};var Up={HEARTBEAT_INTERVAL:25e3,RECONNECT_DELAY:10,HEARTBEAT_TIMEOUT_FALLBACK:100},Pw=[1e3,2e3,5e3,1e4],Ow=1e4;function Iw(){let t=new Map;return{get length(){return t.size},clear(){t.clear()},getItem(e){return t.has(e)?t.get(e):null},key(e){var r;return(r=Array.from(t.keys())[e])!==null&&r!==void 0?r:null},removeItem(e){t.delete(e)},setItem(e,r){t.set(e,String(r))}}}function jw(){try{if(typeof globalThis<"u"&&globalThis.sessionStorage)return globalThis.sessionStorage}catch{}return Iw()}var Lw=`
  addEventListener("message", (e) => {
    if (e.data.event === "start") {
      setInterval(() => postMessage({ event: "keepAlive" }), e.data.interval);
    }
  });`,En=class{get endPoint(){return this.socketAdapter.endPoint}get timeout(){return this.socketAdapter.timeout}get transport(){return this.socketAdapter.transport}get heartbeatCallback(){return this.socketAdapter.heartbeatCallback}get heartbeatIntervalMs(){return this.socketAdapter.heartbeatIntervalMs}get heartbeatTimer(){return this.worker?this._workerHeartbeatTimer:this.socketAdapter.heartbeatTimer}get pendingHeartbeatRef(){return this.worker?this._pendingWorkerHeartbeatRef:this.socketAdapter.pendingHeartbeatRef}get reconnectTimer(){return this.socketAdapter.reconnectTimer}get vsn(){return this.socketAdapter.vsn}get encode(){return this.socketAdapter.encode}get decode(){return this.socketAdapter.decode}get reconnectAfterMs(){return this.socketAdapter.reconnectAfterMs}get sendBuffer(){return this.socketAdapter.sendBuffer}get stateChangeCallbacks(){return this.socketAdapter.stateChangeCallbacks}constructor(e,r){var n;if(this.channels=new Array,this.accessTokenValue=null,this.accessToken=null,this.apiKey=null,this.httpEndpoint="",this.headers={},this.params={},this.ref=0,this.serializer=new Cp,this._manuallySetToken=!1,this._authPromise=null,this._authGeneration=0,this._workerHeartbeatTimer=void 0,this._pendingWorkerHeartbeatRef=null,this._pendingDisconnectTimer=null,this._disconnectOnEmptyChannelsAfterMs=0,this._resolveFetch=i=>i?(...o)=>i(...o):(...o)=>fetch(...o),!(!((n=r?.params)===null||n===void 0)&&n.apikey))throw new Error("API key is required to connect to Realtime");this.apiKey=r.params.apikey;let s=this._initializeOptions(r);this.socketAdapter=new Ms(e,s),this.httpEndpoint=Uo(e),this.fetch=this._resolveFetch(r?.fetch)}connect(){if(!(this.isConnecting()||this.isDisconnecting()||this.isConnected())){this.accessToken&&!this._authPromise&&this._setAuthSafely("connect"),this._setupConnectionHandlers();try{this.socketAdapter.connect()}catch(e){let r=e.message;throw new Error(`WebSocket not available: ${r}`)}this._handleNodeJsRaceCondition()}}endpointURL(){return this.socketAdapter.endPointURL()}async disconnect(e,r){return this._cancelPendingDisconnect(),this.isDisconnecting()?"ok":await this.socketAdapter.disconnect(()=>{clearInterval(this._workerHeartbeatTimer),this._terminateWorker()},e,r)}getChannels(){return this.channels}async removeChannel(e){let r=await e.unsubscribe();return r==="ok"&&e.teardown(),r}async removeAllChannels(){let e=this.channels.map(async n=>{let s=await n.unsubscribe();return n.teardown(),s}),r=await Promise.all(e);return await this.disconnect(),r}log(e,r,n){this.socketAdapter.log(e,r,n)}hasLogger(){return this.socketAdapter.hasLogger()}connectionState(){return this.socketAdapter.connectionState()||Ds.closed}isConnected(){return this.socketAdapter.isConnected()}isConnecting(){return this.socketAdapter.isConnecting()}isDisconnecting(){return this.socketAdapter.isDisconnecting()}channel(e,r={config:{}}){let n=`realtime:${e}`,s=this.getChannels().find(i=>i.topic===n);if(s)return s;{let i=new bn(`realtime:${e}`,r,this);return this._cancelPendingDisconnect(),this.channels.push(i),i}}push(e){this.socketAdapter.push(e)}async setAuth(e=null){let r=++this._authGeneration,n=this._performAuth(e,r);r===this._authGeneration&&(this._authPromise=n);try{await n}finally{this._authPromise===n&&(this._authPromise=null)}}_isManualToken(){return this._manuallySetToken}async sendHeartbeat(){this.socketAdapter.sendHeartbeat()}onHeartbeat(e){this.socketAdapter.heartbeatCallback=this._wrapHeartbeatCallback(e)}_makeRef(){return this.socketAdapter.makeRef()}_remove(e){this.channels=this.channels.filter(r=>r.topic!==e.topic),this.channels.length===0&&(this.log("transport","no channels remaining, scheduling disconnect"),this._schedulePendingDisconnect())}_schedulePendingDisconnect(){if(this._cancelPendingDisconnect(),this._disconnectOnEmptyChannelsAfterMs===0){this.log("transport","disconnecting immediately - no channels"),this.disconnect();return}this._pendingDisconnectTimer=setTimeout(()=>{this._pendingDisconnectTimer=null,this.channels.length===0&&(this.log("transport","deferred disconnect fired - no channels, disconnecting"),this.disconnect())},this._disconnectOnEmptyChannelsAfterMs),this.log("transport",`deferred disconnect scheduled in ${this._disconnectOnEmptyChannelsAfterMs}ms`)}_cancelPendingDisconnect(){this._pendingDisconnectTimer!==null&&(this.log("transport","pending disconnect cancelled - channel activity detected"),clearTimeout(this._pendingDisconnectTimer),this._pendingDisconnectTimer=null)}async _performAuth(e,r){let n,s=!1;if(e)n=e,s=!0;else if(this.accessToken)try{n=await this.accessToken()}catch(i){this.log("error","Error fetching access token from callback",i),n=this.accessTokenValue}else n=this.accessTokenValue;r===this._authGeneration&&(this.accessToken?this._manuallySetToken=!1:s&&(this._manuallySetToken=!0),this.accessTokenValue!=n&&(this.accessTokenValue=n,this.channels.forEach(i=>{let o={access_token:n,version:Sp};i.updateJoinPayload(o),i.joinedOnce&&i.channelAdapter.isJoined()&&i.channelAdapter.push(jo.access_token,{access_token:n})})))}async _waitForAuthIfNeeded(){this._authPromise&&await this._authPromise}_setAuthSafely(e="general"){this._isManualToken()||this.setAuth().catch(r=>{this.log("error",`Error setting auth in ${e}`,r)})}_setupConnectionHandlers(){this.socketAdapter.onOpen(()=>{(this._authPromise||(this.accessToken&&!this.accessTokenValue?this.setAuth():Promise.resolve())).catch(r=>{this.log("error","error waiting for auth on connect",r)}),this.worker&&!this.workerRef&&this._startWorkerHeartbeat()}),this.socketAdapter.onClose(()=>{this.worker&&this.workerRef&&this._terminateWorker()}),this.socketAdapter.onMessage(e=>{e.ref&&e.ref===this._pendingWorkerHeartbeatRef&&(this._pendingWorkerHeartbeatRef=null)})}_handleNodeJsRaceCondition(){this.socketAdapter.isConnected()&&this.socketAdapter.getSocket().onConnOpen()}_wrapHeartbeatCallback(e){return(r,n)=>{r!=="disconnected"&&(r=="sent"&&this._setAuthSafely(),e&&e(r,n))}}_startWorkerHeartbeat(){this.workerUrl?this.log("worker",`starting worker for from ${this.workerUrl}`):this.log("worker","starting default worker");let e=this._workerObjectUrl(this.workerUrl);this.workerRef=new Worker(e),this.workerRef.onerror=r=>{this.log("worker","worker error",r.message),this._terminateWorker(),this.disconnect()},this.workerRef.onmessage=r=>{r.data.event==="keepAlive"&&this.sendHeartbeat()},this.workerRef.postMessage({event:"start",interval:this.heartbeatIntervalMs})}_terminateWorker(){this.workerRef&&(this.log("worker","terminating worker"),this.workerRef.terminate(),this.workerRef=void 0)}_workerObjectUrl(e){let r;if(e)r=e;else{let n=new Blob([Lw],{type:"application/javascript"});r=URL.createObjectURL(n)}return r}_initializeOptions(e){var r,n,s,i,o,a,l,u,d,f,h,g;this.worker=(r=e?.worker)!==null&&r!==void 0?r:!1,this.accessToken=(n=e?.accessToken)!==null&&n!==void 0?n:null;let v={};v.timeout=(s=e?.timeout)!==null&&s!==void 0?s:Ep,v.heartbeatIntervalMs=(i=e?.heartbeatIntervalMs)!==null&&i!==void 0?i:Up.HEARTBEAT_INTERVAL,this._disconnectOnEmptyChannelsAfterMs=(o=e?.disconnectOnEmptyChannelsAfterMs)!==null&&o!==void 0?o:2*((a=e?.heartbeatIntervalMs)!==null&&a!==void 0?a:Up.HEARTBEAT_INTERVAL),v.transport=(l=e?.transport)!==null&&l!==void 0?l:Du.getWebSocketConstructor(),v.params=e?.params,v.logger=e?.logger,v.heartbeatCallback=this._wrapHeartbeatCallback(e?.heartbeatCallback),v.sessionStorage=(u=e?.sessionStorage)!==null&&u!==void 0?u:jw(),v.reconnectAfterMs=(d=e?.reconnectAfterMs)!==null&&d!==void 0?d:m=>Pw[m-1]||Ow;let w,k,p=(f=e?.vsn)!==null&&f!==void 0?f:bp;switch(p){case Io:w=(m,y)=>y(JSON.stringify(m)),k=(m,y)=>y(JSON.parse(m));break;case $u:w=this.serializer.encode.bind(this.serializer),k=this.serializer.decode.bind(this.serializer);break;default:throw new Error(`Unsupported serializer version: ${p}`)}if(v.vsn=p,v.encode=(h=e?.encode)!==null&&h!==void 0?h:w,v.decode=(g=e?.decode)!==null&&g!==void 0?g:k,v.beforeReconnect=this._reconnectAuth.bind(this),(e?.logLevel||e?.log_level)&&(this.logLevel=e.logLevel||e.log_level,v.params=Object.assign(Object.assign({},v.params),{log_level:this.logLevel})),this.worker){if(typeof window<"u"&&!window.Worker)throw new Error("Web Worker is not supported");this.workerUrl=e?.workerUrl,v.autoSendHeartbeat=!this.worker}return v}async _reconnectAuth(){await this._waitForAuthIfNeeded(),this.isConnected()||this.connect()}};var zs=class extends Error{constructor(t,e){super(t),this.name="IcebergError",this.status=e.status,this.icebergType=e.icebergType,this.icebergCode=e.icebergCode,this.details=e.details,this.isCommitStateUnknown=e.icebergType==="CommitStateUnknownException"||[500,502,504].includes(e.status)&&e.icebergType?.includes("CommitState")===!0}isNotFound(){return this.status===404}isConflict(){return this.status===409}isAuthenticationTimeout(){return this.status===419}};function Uw(t,e,r){let n=new URL(e,t);if(r)for(let[s,i]of Object.entries(r))i!==void 0&&n.searchParams.set(s,i);return n.toString()}async function Dw(t){return!t||t.type==="none"?{}:t.type==="bearer"?{Authorization:`Bearer ${t.token}`}:t.type==="header"?{[t.name]:t.value}:t.type==="custom"?await t.getHeaders():{}}function $w(t){let e=t.fetchImpl??globalThis.fetch;return{async request({method:r,path:n,query:s,body:i,headers:o}){let a=Uw(t.baseUrl,n,s),l=await Dw(t.auth),u=await e(a,{method:r,headers:{...i?{"Content-Type":"application/json"}:{},...l,...o},body:i?JSON.stringify(i):void 0}),d=await u.text(),f=(u.headers.get("content-type")||"").includes("application/json"),h=f&&d?JSON.parse(d):d;if(!u.ok){let g=f?h:void 0,v=g?.error;throw new zs(v?.message??`Request failed with status ${u.status}`,{status:u.status,icebergType:v?.type,icebergCode:v?.code,details:g})}return{status:u.status,headers:u.headers,data:h}}}}function Mo(t){return t.join("")}var Fw=class{constructor(t,e=""){this.client=t,this.prefix=e}async listNamespaces(t){let e=t?{parent:Mo(t.namespace)}:void 0;return(await this.client.request({method:"GET",path:`${this.prefix}/namespaces`,query:e})).data.namespaces.map(n=>({namespace:n}))}async createNamespace(t,e){let r={namespace:t.namespace,properties:e?.properties};return(await this.client.request({method:"POST",path:`${this.prefix}/namespaces`,body:r})).data}async dropNamespace(t){await this.client.request({method:"DELETE",path:`${this.prefix}/namespaces/${Mo(t.namespace)}`})}async loadNamespaceMetadata(t){return{properties:(await this.client.request({method:"GET",path:`${this.prefix}/namespaces/${Mo(t.namespace)}`})).data.properties}}async namespaceExists(t){try{return await this.client.request({method:"HEAD",path:`${this.prefix}/namespaces/${Mo(t.namespace)}`}),!0}catch(e){if(e instanceof zs&&e.status===404)return!1;throw e}}async createNamespaceIfNotExists(t,e){try{return await this.createNamespace(t,e)}catch(r){if(r instanceof zs&&r.status===409)return;throw r}}};function Tn(t){return t.join("")}var Bw=class{constructor(t,e="",r){this.client=t,this.prefix=e,this.accessDelegation=r}async listTables(t){return(await this.client.request({method:"GET",path:`${this.prefix}/namespaces/${Tn(t.namespace)}/tables`})).data.identifiers}async createTable(t,e){let r={};return this.accessDelegation&&(r["X-Iceberg-Access-Delegation"]=this.accessDelegation),(await this.client.request({method:"POST",path:`${this.prefix}/namespaces/${Tn(t.namespace)}/tables`,body:e,headers:r})).data.metadata}async updateTable(t,e){let r=await this.client.request({method:"POST",path:`${this.prefix}/namespaces/${Tn(t.namespace)}/tables/${t.name}`,body:e});return{"metadata-location":r.data["metadata-location"],metadata:r.data.metadata}}async dropTable(t,e){await this.client.request({method:"DELETE",path:`${this.prefix}/namespaces/${Tn(t.namespace)}/tables/${t.name}`,query:{purgeRequested:String(e?.purge??!1)}})}async loadTable(t){let e={};return this.accessDelegation&&(e["X-Iceberg-Access-Delegation"]=this.accessDelegation),(await this.client.request({method:"GET",path:`${this.prefix}/namespaces/${Tn(t.namespace)}/tables/${t.name}`,headers:e})).data.metadata}async tableExists(t){let e={};this.accessDelegation&&(e["X-Iceberg-Access-Delegation"]=this.accessDelegation);try{return await this.client.request({method:"HEAD",path:`${this.prefix}/namespaces/${Tn(t.namespace)}/tables/${t.name}`,headers:e}),!0}catch(r){if(r instanceof zs&&r.status===404)return!1;throw r}}async createTableIfNotExists(t,e){try{return await this.createTable(t,e)}catch(r){if(r instanceof zs&&r.status===409)return await this.loadTable({namespace:t.namespace,name:e.name});throw r}}},Dp=class{constructor(t){let e="v1";t.catalogName&&(e+=`/${t.catalogName}`);let r=t.baseUrl.endsWith("/")?t.baseUrl:`${t.baseUrl}/`;this.client=$w({baseUrl:r,auth:t.auth,fetchImpl:t.fetch}),this.accessDelegation=t.accessDelegation?.join(","),this.namespaceOps=new Fw(this.client,e),this.tableOps=new Bw(this.client,e,this.accessDelegation)}async listNamespaces(t){return this.namespaceOps.listNamespaces(t)}async createNamespace(t,e){return this.namespaceOps.createNamespace(t,e)}async dropNamespace(t){await this.namespaceOps.dropNamespace(t)}async loadNamespaceMetadata(t){return this.namespaceOps.loadNamespaceMetadata(t)}async listTables(t){return this.tableOps.listTables(t)}async createTable(t,e){return this.tableOps.createTable(t,e)}async updateTable(t,e){return this.tableOps.updateTable(t,e)}async dropTable(t,e){await this.tableOps.dropTable(t,e)}async loadTable(t){return this.tableOps.loadTable(t)}async namespaceExists(t){return this.namespaceOps.namespaceExists(t)}async tableExists(t){return this.tableOps.tableExists(t)}async createNamespaceIfNotExists(t,e){return this.namespaceOps.createNamespaceIfNotExists(t,e)}async createTableIfNotExists(t,e){return this.tableOps.createTableIfNotExists(t,e)}};function Hs(t){"@babel/helpers - typeof";return Hs=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},Hs(t)}function Mw(t,e){if(Hs(t)!="object"||!t)return t;var r=t[Symbol.toPrimitive];if(r!==void 0){var n=r.call(t,e||"default");if(Hs(n)!="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(t)}function zw(t){var e=Mw(t,"string");return Hs(e)=="symbol"?e:e+""}function Ww(t,e,r){return(e=zw(e))in t?Object.defineProperty(t,e,{value:r,enumerable:!0,configurable:!0,writable:!0}):t[e]=r,t}function $p(t,e){var r=Object.keys(t);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(t);e&&(n=n.filter(function(s){return Object.getOwnPropertyDescriptor(t,s).enumerable})),r.push.apply(r,n)}return r}function P(t){for(var e=1;e<arguments.length;e++){var r=arguments[e]!=null?arguments[e]:{};e%2?$p(Object(r),!0).forEach(function(n){Ww(t,n,r[n])}):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(r)):$p(Object(r)).forEach(function(n){Object.defineProperty(t,n,Object.getOwnPropertyDescriptor(r,n))})}return t}var Vs=class extends Error{constructor(t,e="storage",r,n){super(t),this.__isStorageError=!0,this.namespace=e,this.name=e==="vectors"?"StorageVectorsError":"StorageError",this.status=r,this.statusCode=n}toJSON(){return{name:this.name,message:this.message,status:this.status,statusCode:this.statusCode}}};function Ku(t){return typeof t=="object"&&t!==null&&"__isStorageError"in t}var zo=class extends Vs{constructor(t,e,r,n="storage",s){super(t,n,e,r),this.name=n==="vectors"?"StorageVectorsApiError":"StorageApiError",this.status=e,this.statusCode=r,this.code=s}toJSON(){return P(P({},super.toJSON()),{},{code:this.code})}},Hw=class extends Vs{constructor(t,e,r="storage"){super(t,r),this.name=r==="vectors"?"StorageVectorsUnknownError":"StorageUnknownError",this.originalError=e}};function Wo(t,e,r){let n=P({},t),s=e.toLowerCase();for(let i of Object.keys(n))i.toLowerCase()===s&&delete n[i];return n[s]=r,n}function Vw(t){let e={};for(let[r,n]of Object.entries(t))e[r.toLowerCase()]=n;return e}var qw=t=>t?(...e)=>t(...e):(...e)=>fetch(...e),Kw=t=>{if(typeof t!="object"||t===null)return!1;let e=Object.getPrototypeOf(t);return(e===null||e===Object.prototype||Object.getPrototypeOf(e)===null)&&!(Symbol.toStringTag in t)&&!(Symbol.iterator in t)},qu=t=>{if(Array.isArray(t))return t.map(r=>qu(r));if(typeof t=="function"||t!==Object(t))return t;let e={};return Object.entries(t).forEach(([r,n])=>{let s=r.replace(/([-_][a-z])/gi,i=>i.toUpperCase().replace(/[-_]/g,""));e[s]=qu(n)}),e},Gw=t=>!t||typeof t!="string"||t.length===0||t.length>100||t.trim()!==t||t.includes("/")||t.includes("\\")?!1:/^[\w!.\*'() &$@=;:+,?-]+$/.test(t),Ho=t=>t.split("/").map(encodeURIComponent).join("/"),Fp=t=>{if(typeof t=="object"&&t!==null){let e=t;if(typeof e.msg=="string")return e.msg;if(typeof e.message=="string")return e.message;if(typeof e.error_description=="string")return e.error_description;if(typeof e.error=="string")return e.error;if(typeof e.error=="object"&&e.error!==null){let r=e.error;if(typeof r.message=="string")return r.message}}return JSON.stringify(t)},Jw=async(t,e,r,n)=>{if(t!==null&&typeof t=="object"&&"json"in t&&typeof t.json=="function"){let s=t,i=parseInt(String(s.status),10);Number.isFinite(i)||(i=500),s.json().then(o=>{let a=o?.statusCode||o?.code||i+"";e(new zo(Fp(o),i,a,n,o?.code))}).catch(()=>{let o=i+"";e(new zo(s.statusText||`HTTP ${i} error`,i,o,n))})}else e(new Hw(Fp(t),t,n))},Qw=(t,e,r,n)=>{let s={method:t,headers:e?.headers||{}};if(t==="GET"||t==="HEAD"||!n)return P(P({},s),r);if(Kw(n)){var i;let o=e?.headers||{},a;for(let[l,u]of Object.entries(o))l.toLowerCase()==="content-type"&&(a=u);s.headers=Wo(o,"Content-Type",(i=a)!==null&&i!==void 0?i:"application/json"),s.body=JSON.stringify(n)}else s.body=n;return e?.duplex&&(s.duplex=e.duplex),P(P({},s),r)};async function Ws(t,e,r,n,s,i,o){return new Promise((a,l)=>{t(r,Qw(e,n,s,i)).then(u=>{if(!u.ok)throw u;if(n?.noResolveJson)return u;if(o==="vectors"){let d=u.headers.get("content-type");if(u.headers.get("content-length")==="0"||u.status===204)return{};if(!d||!d.includes("application/json"))return{}}return u.json()}).then(u=>a(u)).catch(u=>Jw(u,l,n,o))})}function zp(t="storage"){return{get:async(e,r,n,s)=>Ws(e,"GET",r,n,s,void 0,t),post:async(e,r,n,s,i)=>Ws(e,"POST",r,s,i,n,t),put:async(e,r,n,s,i)=>Ws(e,"PUT",r,s,i,n,t),head:async(e,r,n,s)=>Ws(e,"HEAD",r,P(P({},n),{},{noResolveJson:!0}),s,void 0,t),remove:async(e,r,n,s,i)=>Ws(e,"DELETE",r,s,i,n,t)}}var Yw=zp("storage"),{get:Rn,post:it,put:Vo,head:tS,remove:xn}=Yw,Be=zp("vectors"),Cn=class{constructor(t,e={},r,n="storage"){this.shouldThrowOnError=!1,this.url=t,this.headers=Vw(e),this.fetch=qw(r),this.namespace=n}throwOnError(){return this.shouldThrowOnError=!0,this}setHeader(t,e){return this.headers=Wo(this.headers,t,e),this}async handleOperation(t){var e=this;try{return{data:await t(),error:null}}catch(r){if(e.shouldThrowOnError)throw r;if(Ku(r))return{data:null,error:r};throw r}}},Wp;Wp=Symbol.toStringTag;var Xw=class{constructor(t,e){this.downloadFn=t,this.shouldThrowOnError=e,this[Wp]="StreamDownloadBuilder",this.promise=null}then(t,e){return this.getPromise().then(t,e)}catch(t){return this.getPromise().catch(t)}finally(t){return this.getPromise().finally(t)}getPromise(){return this.promise||(this.promise=this.execute()),this.promise}async execute(){var t=this;try{return{data:(await t.downloadFn()).body,error:null}}catch(e){if(t.shouldThrowOnError)throw e;if(Ku(e))return{data:null,error:e};throw e}}},Hp;Hp=Symbol.toStringTag;var Zw=class{constructor(t,e){this.downloadFn=t,this.shouldThrowOnError=e,this[Hp]="BlobDownloadBuilder",this.promise=null}asStream(){return new Xw(this.downloadFn,this.shouldThrowOnError)}then(t,e){return this.getPromise().then(t,e)}catch(t){return this.getPromise().catch(t)}finally(t){return this.getPromise().finally(t)}getPromise(){return this.promise||(this.promise=this.execute()),this.promise}async execute(){var t=this;try{return{data:await(await t.downloadFn()).blob(),error:null}}catch(e){if(t.shouldThrowOnError)throw e;if(Ku(e))return{data:null,error:e};throw e}}};function Bp(t,e){let r=new URL(t),n=e.pathname.endsWith("/")?e.pathname:`${e.pathname}/`;if(r.origin!==e.origin||!r.pathname.startsWith(n))throw new Vs("Object path escapes the intended bucket endpoint");return r.href}var Vu={limit:100,offset:0,sortBy:{column:"name",order:"asc"}},e0={cacheControl:"3600",contentType:"text/plain;charset=UTF-8",upsert:!1};function Mp(t){let e=Object.fromEntries(Object.entries(t??{}).filter(([,r])=>r!==void 0));return P(P({},e0),e)}var t0=class extends Cn{constructor(t,e={},r,n){super(t,e,n,"storage"),this.bucketId=r}async uploadOrUpdate(t,e,r,n){var s=this;return s.handleOperation(async()=>{let i,o=Mp(n),a=P(P({},s.headers),t==="POST"&&{"x-upsert":String(o.upsert)}),l=o.metadata;if(typeof Blob<"u"&&r instanceof Blob||typeof FormData<"u"&&r instanceof FormData?i=s.prepareUploadFormData(r,o):(i=r,a["cache-control"]=`max-age=${o.cacheControl}`,a["content-type"]=o.contentType,o.contentEncoding&&(a["content-encoding"]=o.contentEncoding),l&&(a["x-metadata"]=s.toBase64(s.encodeMetadata(l))),(typeof ReadableStream<"u"&&i instanceof ReadableStream||i&&typeof i=="object"&&"pipe"in i&&typeof i.pipe=="function")&&!o.duplex&&(o.duplex="half")),n?.headers)for(let[f,h]of Object.entries(n.headers))a=Wo(a,f,h);let u=s._removeEmptyFolders(e),d=await(t=="PUT"?Vo:it)(s.fetch,s._getRequestUrl("object",u),i,P({headers:a},o?.duplex?{duplex:o.duplex}:{}));return{path:u,id:d.Id,fullPath:d.Key}})}async upload(t,e,r){return this.uploadOrUpdate("POST",t,e,r)}async uploadToSignedUrl(t,e,r,n){var s=this;let i=s._removeEmptyFolders(t);return s.handleOperation(async()=>{let o=new URL(s._getRequestUrl("object/upload/sign",i));o.searchParams.set("token",e);let a,l=Mp(n),u=P(P({},s.headers),{"x-upsert":String(l.upsert)}),d=l.metadata;if(typeof Blob<"u"&&r instanceof Blob||typeof FormData<"u"&&r instanceof FormData?a=s.prepareUploadFormData(r,l):(a=r,u["cache-control"]=`max-age=${l.cacheControl}`,u["content-type"]=l.contentType,l.contentEncoding&&(u["content-encoding"]=l.contentEncoding),d&&(u["x-metadata"]=s.toBase64(s.encodeMetadata(d))),(typeof ReadableStream<"u"&&a instanceof ReadableStream||a&&typeof a=="object"&&"pipe"in a&&typeof a.pipe=="function")&&!l.duplex&&(l.duplex="half")),n?.headers)for(let[f,h]of Object.entries(n.headers))u=Wo(u,f,h);return{path:i,fullPath:(await Vo(s.fetch,o.toString(),a,P({headers:u},l?.duplex?{duplex:l.duplex}:{}))).Key}})}async createSignedUploadUrl(t,e){var r=this;return r.handleOperation(async()=>{let n=P({},r.headers);e?.upsert&&(n["x-upsert"]="true");let s=await it(r.fetch,r._getRequestUrl("object/upload/sign",t),{},{headers:n}),i=new URL(r.url+s.url),o=i.searchParams.get("token");if(!o)throw new Vs("No token returned by API");return{signedUrl:i.toString(),path:t,token:o}})}async update(t,e,r){return this.uploadOrUpdate("PUT",t,e,r)}async move(t,e,r){var n=this;return n.handleOperation(async()=>await it(n.fetch,`${n.url}/object/move`,{bucketId:n.bucketId,sourceKey:t,destinationKey:e,destinationBucket:r?.destinationBucket,sourceVersionId:r?.sourceVersionId},{headers:n.headers}))}async copy(t,e,r){var n=this;return n.handleOperation(async()=>{let s=r;return{path:(await it(n.fetch,`${n.url}/object/copy`,{bucketId:n.bucketId,sourceKey:t,destinationKey:e,destinationBucket:r?.destinationBucket,sourceVersionId:r?.sourceVersionId,copyMetadata:typeof s?.copyMetadata=="boolean"?s.copyMetadata:void 0,metadata:s?.copyMetadata===!1?s.metadata:void 0},{headers:n.headers})).Key}})}async createSignedUrl(t,e,r){var n=this;return n.handleOperation(async()=>{let s=typeof r?.transform=="object"&&r.transform!==null&&Object.keys(r.transform).length>0,i=await it(n.fetch,n._getRequestUrl("object/sign",t),P(P({expiresIn:e},s?{transform:r.transform}:{}),r?.versionId!=null?{versionId:r.versionId}:{}),{headers:n.headers}),o=new URLSearchParams;r?.download&&o.set("download",r.download===!0?"":r.download),r?.cacheNonce!=null&&o.set("cacheNonce",String(r.cacheNonce));let a=o.toString();return{signedUrl:encodeURI(`${n.url}${i.signedURL}${a?`&${a}`:""}`)}})}async createSignedUrls(t,e,r){var n=this;return n.handleOperation(async()=>{let s=await it(n.fetch,`${n.url}/object/sign/${n.bucketId}`,{expiresIn:e,paths:t},{headers:n.headers}),i=new URLSearchParams;r?.download&&i.set("download",r.download===!0?"":r.download),r?.cacheNonce!=null&&i.set("cacheNonce",String(r.cacheNonce));let o=i.toString();return s.map(a=>P(P({},a),{},{signedUrl:a.signedURL?encodeURI(`${n.url}${a.signedURL}${o?`&${o}`:""}`):null}))})}download(t,e,r){let n=typeof e?.transform=="object"&&e.transform!==null&&Object.keys(e.transform).length>0?"render/image/authenticated":"object",s=new URLSearchParams;e?.transform&&this.applyTransformOptsToQuery(s,e.transform),e?.cacheNonce!=null&&s.set("cacheNonce",String(e.cacheNonce)),e?.versionId!=null&&s.set("versionId",String(e.versionId));let i=s.toString(),o=()=>Rn(this.fetch,this._getRequestUrl(n,t,{queryString:i}),{headers:this.headers,noResolveJson:!0},r);return new Zw(o,this.shouldThrowOnError)}async info(t,e){var r=this;let n=new URLSearchParams;e?.versionId!=null&&n.set("versionId",String(e.versionId));let s=n.toString();return r.handleOperation(async()=>qu(await Rn(r.fetch,r._getRequestUrl("object/info",t,{queryString:s}),{headers:r.headers})))}async exists(t){let{error:e}=await this.info(t);if(!e)return{data:!0,error:null};if(e instanceof zo&&(e.code==="NoSuchKey"||e.status===404&&e.code===void 0))return{data:!1,error:e};throw e}getPublicUrl(t,e){let r=this._getFinalPath(t),n=new URLSearchParams;e?.download&&n.set("download",e.download===!0?"":e.download),e?.transform&&this.applyTransformOptsToQuery(n,e.transform),e?.cacheNonce!=null&&n.set("cacheNonce",String(e.cacheNonce)),e?.versionId!=null&&n.set("versionId",String(e.versionId));let s=n.toString(),i=typeof e?.transform=="object"&&e.transform!==null&&Object.keys(e.transform).length>0?"render/image":"object";return{data:{publicUrl:encodeURI(`${this.url}/${i}/public/${r}`)+(s?`?${s}`:"")}}}async remove(t){var e=this;return e.handleOperation(async()=>await xn(e.fetch,`${e.url}/object/${e.bucketId}`,{prefixes:t},{headers:e.headers}))}async purgeCache(t,e,r){var n=this;return n.handleOperation(async()=>{let s=new URLSearchParams;e?.transformations&&s.set("transformations","true");let i=s.toString();return await xn(n.fetch,n._getRequestUrl("cdn",t,{encodePath:!0,queryString:i}),{},{headers:n.headers},r)})}async list(t,e,r){var n=this;return n.handleOperation(async()=>{let s=e?.sortBy?P(P({},Vu.sortBy),e.sortBy):Vu.sortBy,i=P(P(P({},Vu),e),{},{sortBy:s,prefix:t||""});return await it(n.fetch,`${n.url}/object/list/${n.bucketId}`,i,{headers:n.headers},r)})}async listV2(t,e){var r=this;return r.handleOperation(async()=>{let n=P({},t);return await it(r.fetch,`${r.url}/object/list-v2/${r.bucketId}`,n,{headers:r.headers},e)})}prepareUploadFormData(t,e){let r=new FormData,n=[];t instanceof FormData?t.forEach((s,i)=>{typeof s=="string"?r.append(i,s):n.push([i,s])}):n.push(["",t]),r.has("cacheControl")||r.append("cacheControl",e.cacheControl),e.metadata&&!r.has("metadata")&&r.append("metadata",this.encodeMetadata(e.metadata)),e.contentEncoding&&!r.has("contentEncoding")&&r.append("contentEncoding",e.contentEncoding);for(let[s,i]of n)r.append(s,i);return r}encodeMetadata(t){return JSON.stringify(t)}toBase64(t){return typeof Buffer<"u"?Buffer.from(t).toString("base64"):btoa(t)}_getRequestUrl(t,e,{encodePath:r=!1,queryString:n=""}={}){let s=this._getFinalPath(e),i=r?Ho(String(this.bucketId)):this.bucketId,o=`${this.url}/${t}/${r?Ho(s):s}${n?`?${n}`:""}`,a=new URL(`${this.url}/${t}/`),l=Bp(o,a),u=new URL(`${this.url}/${t}/${i}/`);if(u.pathname.startsWith(a.pathname)){let d=u.pathname.slice(a.pathname.length).split("/")[0];d&&(u.pathname=`${a.pathname}${d}/`)}return Bp(l,u)}_getFinalPath(t){return`${this.bucketId}/${t.replace(/^\/+/,"")}`}_removeEmptyFolders(t){return t.replace(/^\/|\/$/g,"").replace(/\/+/g,"/")}applyTransformOptsToQuery(t,e){return e.width&&t.set("width",e.width.toString()),e.height&&t.set("height",e.height.toString()),e.resize&&t.set("resize",e.resize),e.format&&t.set("format",e.format),e.quality&&t.set("quality",e.quality.toString()),t}},r0="2.120.0",qs={"X-Client-Info":`storage-js/${r0}`},n0=class extends Cn{constructor(t,e={},r,n){let s=new URL(t);n?.useNewHostname&&/supabase\.(co|in|red)$/.test(s.hostname)&&!s.hostname.includes("storage.supabase.")&&(s.hostname=s.hostname.replace("supabase.","storage.supabase."));let i=s.href.replace(/\/$/,""),o=P(P({},qs),e);super(i,o,r,"storage")}async listBuckets(t){var e=this;return e.handleOperation(async()=>{let r=e.listBucketOptionsToQueryString(t);return await Rn(e.fetch,`${e.url}/bucket${r}`,{headers:e.headers})})}async getBucket(t){var e=this;return e.handleOperation(async()=>await Rn(e.fetch,`${e.url}/bucket/${t}`,{headers:e.headers}))}async createBucket(t,e={public:!1}){var r=this;return r.handleOperation(async()=>await it(r.fetch,`${r.url}/bucket`,{id:t,name:t,type:e.type,public:e.public,file_size_limit:e.fileSizeLimit,allowed_mime_types:e.allowedMimeTypes,versioning_status:e.versioningStatus},{headers:r.headers}))}async updateBucket(t,e){var r=this;return r.handleOperation(async()=>await Vo(r.fetch,`${r.url}/bucket/${t}`,{id:t,name:t,public:e.public,file_size_limit:e.fileSizeLimit,allowed_mime_types:e.allowedMimeTypes,versioning_status:e.versioningStatus},{headers:r.headers}))}async emptyBucket(t){var e=this;return e.handleOperation(async()=>await it(e.fetch,`${e.url}/bucket/${t}/empty`,{},{headers:e.headers}))}async deleteBucket(t){var e=this;return e.handleOperation(async()=>await xn(e.fetch,`${e.url}/bucket/${t}`,{},{headers:e.headers}))}async getBucketLifecycle(t){var e=this;return e.handleOperation(async()=>await Rn(e.fetch,e.bucketLifecycleUrl(t),{headers:e.headers}))}async updateBucketLifecycle(t,e){var r=this;return r.handleOperation(async()=>await Vo(r.fetch,r.bucketLifecycleUrl(t),e,{headers:r.headers}))}async deleteBucketLifecycle(t){var e=this;return e.handleOperation(async()=>await xn(e.fetch,e.bucketLifecycleUrl(t),{},{headers:e.headers}))}async purgeBucketCache(t,e,r){var n=this;return n.handleOperation(async()=>{let s=new URLSearchParams;e?.transformations&&s.set("transformations","true");let i=s.toString();return await xn(n.fetch,`${n.url}/cdn/${Ho(t)}${i?`?${i}`:""}`,{},{headers:n.headers},r)})}bucketLifecycleUrl(t){return`${this.url}/bucket/${Ho(t)}/lifecycle`}listBucketOptionsToQueryString(t){let e={};return t&&("limit"in t&&(e.limit=String(t.limit)),"offset"in t&&(e.offset=String(t.offset)),t.search&&(e.search=t.search),t.sortColumn&&(e.sortColumn=t.sortColumn),t.sortOrder&&(e.sortOrder=t.sortOrder)),Object.keys(e).length>0?"?"+new URLSearchParams(e).toString():""}},s0=class extends Cn{constructor(t,e={},r){let n=t.replace(/\/$/,""),s=P(P({},qs),e);super(n,s,r,"storage")}async createBucket(t){var e=this;return e.handleOperation(async()=>await it(e.fetch,`${e.url}/bucket`,{name:t},{headers:e.headers}))}async listBuckets(t){var e=this;return e.handleOperation(async()=>{let r=new URLSearchParams;t?.limit!==void 0&&r.set("limit",t.limit.toString()),t?.offset!==void 0&&r.set("offset",t.offset.toString()),t?.sortColumn&&r.set("sortColumn",t.sortColumn),t?.sortOrder&&r.set("sortOrder",t.sortOrder),t?.search&&r.set("search",t.search);let n=r.toString(),s=n?`${e.url}/bucket?${n}`:`${e.url}/bucket`;return await Rn(e.fetch,s,{headers:e.headers})})}async deleteBucket(t){var e=this;return e.handleOperation(async()=>await xn(e.fetch,`${e.url}/bucket/${t}`,{},{headers:e.headers}))}from(t){var e=this;if(!Gw(t))throw new Vs("Invalid bucket name: File, folder, and bucket names must follow AWS object key naming guidelines and should avoid the use of any other characters.");let r=new Dp({baseUrl:this.url,catalogName:t,auth:{type:"custom",getHeaders:async()=>e.headers},fetch:this.fetch}),n=this.shouldThrowOnError;return new Proxy(r,{get(s,i){let o=s[i];return typeof o!="function"?o:async(...a)=>{try{return{data:await o.apply(s,a),error:null}}catch(l){if(n)throw l;return{data:null,error:l}}}}})}},i0=class extends Cn{constructor(t,e={},r){let n=t.replace(/\/$/,""),s=P(P({},qs),{},{"Content-Type":"application/json"},e);super(n,s,r,"vectors")}async createIndex(t){var e=this;return e.handleOperation(async()=>await Be.post(e.fetch,`${e.url}/CreateIndex`,t,{headers:e.headers})||{})}async getIndex(t,e){var r=this;return r.handleOperation(async()=>await Be.post(r.fetch,`${r.url}/GetIndex`,{vectorBucketName:t,indexName:e},{headers:r.headers}))}async listIndexes(t){var e=this;return e.handleOperation(async()=>await Be.post(e.fetch,`${e.url}/ListIndexes`,t,{headers:e.headers}))}async deleteIndex(t,e){var r=this;return r.handleOperation(async()=>await Be.post(r.fetch,`${r.url}/DeleteIndex`,{vectorBucketName:t,indexName:e},{headers:r.headers})||{})}},o0=class extends Cn{constructor(t,e={},r){let n=t.replace(/\/$/,""),s=P(P({},qs),{},{"Content-Type":"application/json"},e);super(n,s,r,"vectors")}async putVectors(t){var e=this;if(t.vectors.length<1||t.vectors.length>500)throw new Error("Vector batch size must be between 1 and 500 items");return e.handleOperation(async()=>await Be.post(e.fetch,`${e.url}/PutVectors`,t,{headers:e.headers})||{})}async getVectors(t){var e=this;return e.handleOperation(async()=>await Be.post(e.fetch,`${e.url}/GetVectors`,t,{headers:e.headers}))}async listVectors(t){var e=this;if(t.segmentCount!==void 0){if(t.segmentCount<1||t.segmentCount>16)throw new Error("segmentCount must be between 1 and 16");if(t.segmentIndex!==void 0&&(t.segmentIndex<0||t.segmentIndex>=t.segmentCount))throw new Error(`segmentIndex must be between 0 and ${t.segmentCount-1}`)}return e.handleOperation(async()=>await Be.post(e.fetch,`${e.url}/ListVectors`,t,{headers:e.headers}))}async queryVectors(t){var e=this;return e.handleOperation(async()=>await Be.post(e.fetch,`${e.url}/QueryVectors`,t,{headers:e.headers}))}async deleteVectors(t){var e=this;if(t.keys.length<1||t.keys.length>500)throw new Error("Keys batch size must be between 1 and 500 items");return e.handleOperation(async()=>await Be.post(e.fetch,`${e.url}/DeleteVectors`,t,{headers:e.headers})||{})}},a0=class extends Cn{constructor(t,e={},r){let n=t.replace(/\/$/,""),s=P(P({},qs),{},{"Content-Type":"application/json"},e);super(n,s,r,"vectors")}async createBucket(t){var e=this;return e.handleOperation(async()=>await Be.post(e.fetch,`${e.url}/CreateVectorBucket`,{vectorBucketName:t},{headers:e.headers})||{})}async getBucket(t){var e=this;return e.handleOperation(async()=>await Be.post(e.fetch,`${e.url}/GetVectorBucket`,{vectorBucketName:t},{headers:e.headers}))}async listBuckets(t={}){var e=this;return e.handleOperation(async()=>await Be.post(e.fetch,`${e.url}/ListVectorBuckets`,t,{headers:e.headers}))}async deleteBucket(t){var e=this;return e.handleOperation(async()=>await Be.post(e.fetch,`${e.url}/DeleteVectorBucket`,{vectorBucketName:t},{headers:e.headers})||{})}},l0=class extends a0{constructor(t,e={}){super(t,e.headers||{},e.fetch)}from(t){return new u0(this.url,this.headers,t,this.fetch)}async createBucket(t){var e=()=>super.createBucket,r=this;return e().call(r,t)}async getBucket(t){var e=()=>super.getBucket,r=this;return e().call(r,t)}async listBuckets(t={}){var e=()=>super.listBuckets,r=this;return e().call(r,t)}async deleteBucket(t){var e=()=>super.deleteBucket,r=this;return e().call(r,t)}},u0=class extends i0{constructor(t,e,r,n){super(t,e,n),this.vectorBucketName=r}async createIndex(t){var e=()=>super.createIndex,r=this;return e().call(r,P(P({},t),{},{vectorBucketName:r.vectorBucketName}))}async listIndexes(t={}){var e=()=>super.listIndexes,r=this;return e().call(r,P(P({},t),{},{vectorBucketName:r.vectorBucketName}))}async getIndex(t){var e=()=>super.getIndex,r=this;return e().call(r,r.vectorBucketName,t)}async deleteIndex(t){var e=()=>super.deleteIndex,r=this;return e().call(r,r.vectorBucketName,t)}index(t){return new c0(this.url,this.headers,this.vectorBucketName,t,this.fetch)}},c0=class extends o0{constructor(t,e,r,n,s){super(t,e,s),this.vectorBucketName=r,this.indexName=n}async putVectors(t){var e=()=>super.putVectors,r=this;return e().call(r,P(P({},t),{},{vectorBucketName:r.vectorBucketName,indexName:r.indexName}))}async getVectors(t){var e=()=>super.getVectors,r=this;return e().call(r,P(P({},t),{},{vectorBucketName:r.vectorBucketName,indexName:r.indexName}))}async listVectors(t={}){var e=()=>super.listVectors,r=this;return e().call(r,P(P({},t),{},{vectorBucketName:r.vectorBucketName,indexName:r.indexName}))}async queryVectors(t){var e=()=>super.queryVectors,r=this;return e().call(r,P(P({},t),{},{vectorBucketName:r.vectorBucketName,indexName:r.indexName}))}async deleteVectors(t){var e=()=>super.deleteVectors,r=this;return e().call(r,P(P({},t),{},{vectorBucketName:r.vectorBucketName,indexName:r.indexName}))}},Vp=class extends n0{constructor(t,e={},r,n){super(t,e,r,n)}from(t){return new t0(this.url,this.headers,t,this.fetch)}get vectors(){return new l0(this.url+"/vector",{headers:this.headers,fetch:this.fetch})}get analytics(){return new s0(this.url+"/iceberg",this.headers,this.fetch)}};var qo="2.120.0";var gt=30*1e3,An=3,Ko=An*gt,qp=2*gt,Kp="http://localhost:9999",Gp="supabase.auth.token";var Jp={"X-Client-Info":`gotrue-js/${qo}`};var Ks="X-Supabase-Api-Version",Gu={"2024-01-01":{timestamp:Date.parse("2024-01-01T00:00:00.0Z"),name:"2024-01-01"}},Qp=/^([a-z0-9_-]{4})*($|[a-z0-9_-]{3}$|[a-z0-9_-]{2}$)$/i,Pt="sb_flow_id",Yp=5,Xp=10*60*1e3;var nr=class extends Error{constructor(e,r,n){super(e),this.__isAuthError=!0,this.name="AuthError",this.status=r,this.code=n}toJSON(){return{name:this.name,message:this.message,status:this.status,code:this.code}}};function C(t){return typeof t=="object"&&t!==null&&"__isAuthError"in t}var Go=class extends nr{constructor(e,r,n){super(e,r,n),this.name="AuthApiError",this.status=r,this.code=n}};function Ju(t){return C(t)&&t.name==="AuthApiError"}var _e=class extends nr{constructor(e,r){super(e),this.name="AuthUnknownError",this.originalError=r}},Je=class extends nr{constructor(e,r,n,s){super(e,n,s),this.name=r,this.status=n}},te=class extends Je{constructor(){super("Auth session missing!","AuthSessionMissingError",400,void 0)}};function Ys(t){return C(t)&&t.name==="AuthSessionMissingError"}var Ot=class extends Je{constructor(){super("Auth session or user missing","AuthInvalidTokenResponseError",500,void 0)}},Rr=class extends Je{constructor(e){super(e,"AuthInvalidCredentialsError",400,void 0)}},xr=class extends Je{constructor(e,r=null){super(e,"AuthImplicitGrantRedirectError",500,void 0),this.details=null,this.details=r}toJSON(){return Object.assign(Object.assign({},super.toJSON()),{details:this.details})}};function Zp(t){return C(t)&&t.name==="AuthImplicitGrantRedirectError"}var Gs=class extends Je{constructor(e,r=null){super(e,"AuthPKCEGrantCodeExchangeError",500,void 0),this.details=null,this.details=r}toJSON(){return Object.assign(Object.assign({},super.toJSON()),{details:this.details})}},Jo=class extends Je{constructor(){super("PKCE code verifier not found in storage. This can happen if the auth flow was initiated in a different browser or device, or if the storage was cleared. For SSR frameworks (Next.js, SvelteKit, etc.), use @supabase/ssr on both the server and client to store the code verifier in cookies.","AuthPKCECodeVerifierMissingError",400,"pkce_code_verifier_not_found")}};var Cr=class extends Je{constructor(e,r){super(e,"AuthRetryableFetchError",r,void 0)}};function Nn(t){return C(t)&&t.name==="AuthRetryableFetchError"}var Js=class extends Je{constructor(e="Refresh result discarded: session state changed mid-flight (e.g., concurrent signOut)"){super(e,"AuthRefreshDiscardedError",409,void 0)}};function Qu(t){return C(t)&&t.name==="AuthRefreshDiscardedError"}var Qs=class extends Je{constructor(e,r,n){super(e,"AuthWeakPasswordError",r,"weak_password"),this.reasons=n}toJSON(){return Object.assign(Object.assign({},super.toJSON()),{reasons:this.reasons})}};var sr=class extends Je{constructor(e){super(e,"AuthInvalidJwtError",400,"invalid_jwt")}};var Qo="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_".split(""),em=` 	
\r=`.split(""),d0=(()=>{let t=new Array(128);for(let e=0;e<t.length;e+=1)t[e]=-1;for(let e=0;e<em.length;e+=1)t[em[e].charCodeAt(0)]=-2;for(let e=0;e<Qo.length;e+=1)t[Qo[e].charCodeAt(0)]=e;return t})();function tm(t,e,r){if(t!==null)for(e.queue=e.queue<<8|t,e.queuedBits+=8;e.queuedBits>=6;){let n=e.queue>>e.queuedBits-6&63;r(Qo[n]),e.queuedBits-=6}else if(e.queuedBits>0)for(e.queue=e.queue<<6-e.queuedBits,e.queuedBits=6;e.queuedBits>=6;){let n=e.queue>>e.queuedBits-6&63;r(Qo[n]),e.queuedBits-=6}}function rm(t,e,r){let n=d0[t];if(n>-1)for(e.queue=e.queue<<6|n,e.queuedBits+=6;e.queuedBits>=8;)r(e.queue>>e.queuedBits-8&255),e.queuedBits-=8;else{if(n===-2)return;throw new Error(`Invalid Base64-URL character "${String.fromCharCode(t)}"`)}}function Yu(t){let e=[],r=o=>{e.push(String.fromCodePoint(o))},n={utf8seq:0,codepoint:0},s={queue:0,queuedBits:0},i=o=>{p0(o,n,r)};for(let o=0;o<t.length;o+=1)rm(t.charCodeAt(o),s,i);return e.join("")}function h0(t,e){if(t<=127){e(t);return}else if(t<=2047){e(192|t>>6),e(128|t&63);return}else if(t<=65535){e(224|t>>12),e(128|t>>6&63),e(128|t&63);return}else if(t<=1114111){e(240|t>>18),e(128|t>>12&63),e(128|t>>6&63),e(128|t&63);return}throw new Error(`Unrecognized Unicode codepoint: ${t.toString(16)}`)}function f0(t,e){for(let r=0;r<t.length;r+=1){let n=t.charCodeAt(r);if(n>55295&&n<=56319){let s=(n-55296)*1024&65535;n=(t.charCodeAt(r+1)-56320&65535|s)+65536,r+=1}h0(n,e)}}function p0(t,e,r){if(e.utf8seq===0){if(t<=127){r(t);return}for(let n=1;n<6;n+=1)if(!(t>>7-n&1)){e.utf8seq=n;break}if(e.utf8seq===2)e.codepoint=t&31;else if(e.utf8seq===3)e.codepoint=t&15;else if(e.utf8seq===4)e.codepoint=t&7;else throw new Error("Invalid UTF-8 sequence");e.utf8seq-=1}else if(e.utf8seq>0){if(t<=127)throw new Error("Invalid UTF-8 sequence");e.codepoint=e.codepoint<<6|t&63,e.utf8seq-=1,e.utf8seq===0&&r(e.codepoint)}}function ir(t){let e=[],r={queue:0,queuedBits:0},n=s=>{e.push(s)};for(let s=0;s<t.length;s+=1)rm(t.charCodeAt(s),r,n);return new Uint8Array(e)}function nm(t){let e=[];return f0(t,r=>e.push(r)),new Uint8Array(e)}function It(t){let e=[],r={queue:0,queuedBits:0},n=s=>{e.push(s)};return t.forEach(s=>tm(s,r,n)),tm(null,r,n),e.join("")}function Yo(t){return Math.round(Date.now()/1e3)+t}function sm(){return Symbol("auth-callback")}var oe=()=>typeof window<"u"&&typeof document<"u",Ar={tested:!1,writable:!1},Xo=()=>{if(!oe())return!1;try{if(typeof globalThis.localStorage!="object")return!1}catch{return!1}if(Ar.tested)return Ar.writable;let t=`lswt-${Math.random()}${Math.random()}`;try{globalThis.localStorage.setItem(t,t),globalThis.localStorage.removeItem(t),Ar.tested=!0,Ar.writable=!0}catch{Ar.tested=!0,Ar.writable=!1}return Ar.writable};function Xu(t){let e={},r=new URL(t);if(r.hash&&r.hash[0]==="#")try{new URLSearchParams(r.hash.substring(1)).forEach((s,i)=>{e[i]=s})}catch{}return r.searchParams.forEach((n,s)=>{e[s]=n}),e}var Zo=t=>t?(...e)=>t(...e):(...e)=>fetch(...e),im=t=>typeof t=="object"&&t!==null&&"status"in t&&"ok"in t&&"json"in t&&typeof t.json=="function",yt=async(t,e,r)=>{await t.setItem(e,JSON.stringify(r))},pe=async(t,e)=>{let r=await t.getItem(e);if(!r)return null;try{return JSON.parse(r)}catch{return null}},Re=async(t,e)=>{await t.removeItem(e)},Xs=class t{constructor(){this.promise=new t.promiseConstructor((e,r)=>{this.resolve=e,this.reject=r})}};Xs.promiseConstructor=Promise;function ei(t){let e=t.split(".");if(e.length!==3)throw new sr("Invalid JWT structure");for(let n=0;n<e.length;n++)if(!Qp.test(e[n]))throw new sr("JWT not in base64url format");return{header:JSON.parse(Yu(e[0])),payload:JSON.parse(Yu(e[1])),signature:ir(e[2]),raw:{header:e[0],payload:e[1]}}}async function om(t){return await new Promise(e=>{setTimeout(()=>e(null),t)})}function am(t,e){return new Promise((n,s)=>{(async()=>{for(let i=0;i<1/0;i++)try{let o=await t(i);if(!e(i,null,o)){n(o);return}}catch(o){if(!e(i,o)){s(o);return}}})()})}function lm(t){return("0"+t.toString(16)).substr(-2)}function m0(){let e=new Uint32Array(56);if(typeof crypto>"u"){let r="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~",n=r.length,s="";for(let i=0;i<56;i++)s+=r.charAt(Math.floor(Math.random()*n));return s}return crypto.getRandomValues(e),Array.from(e,lm).join("")}async function g0(t){let r=new TextEncoder().encode(t),n=await crypto.subtle.digest("SHA-256",r),s=new Uint8Array(n);return Array.from(s).map(i=>String.fromCharCode(i)).join("")}async function y0(t){if(!(typeof crypto<"u"&&typeof crypto.subtle<"u"&&typeof TextEncoder<"u"))return console.warn("WebCrypto API is not supported. Code challenge method will default to use plain instead of sha256."),t;let r=await g0(t);return btoa(r).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}var v0=/^[a-zA-Z0-9_-]{8,64}$/;function ti(t){return typeof t=="string"&&v0.test(t)?t:null}function w0(){if(typeof crypto<"u"&&typeof crypto.getRandomValues=="function"){let e=new Uint8Array(16);return crypto.getRandomValues(e),Array.from(e,lm).join("")}let t="";for(let e=0;e<32;e++)t+=Math.floor(Math.random()*16).toString(16);return t}var Nr=(t,e)=>`${t}-flow-${e}-code-verifier`,Zs=t=>`${t}-flows-code-verifier`;async function Zu(t,e){let r=await pe(t,Zs(e));return Array.isArray(r)?r.filter(n=>ti(n)!==null):[]}async function _0(t,e,r,n,s){await yt(t,Nr(e,r),n);let i=(await Zu(t,e)).filter(o=>o!==r);for(i.push(r);i.length>Yp;){let o=i.shift();await Re(t,Nr(e,o)),s?.(o)}await yt(t,Zs(e),i),await yt(t,`${e}-code-verifier`,n)}async function um(t,e,r){if(r){let s=await pe(t,Nr(e,r));return{verifier:typeof s=="string"?s:null,flowId:r}}let n=await pe(t,`${e}-code-verifier`);return{verifier:typeof n=="string"?n:null,flowId:null}}async function Qe(t,e,r){let n=`${e}-code-verifier`;if(!r){await Re(t,n);return}let s=Nr(e,r),i=await pe(t,s);await Re(t,s);let o=await Zu(t,e),a=o.filter(l=>l!==r);a.length!==o.length&&(a.length>0?await yt(t,Zs(e),a):await Re(t,Zs(e))),i!=null&&i===await pe(t,n)&&await Re(t,n)}async function cm(t,e){let r=await Zu(t,e);for(let n of r)await Re(t,Nr(e,n));await Re(t,Zs(e)),await Re(t,`${e}-code-verifier`)}function dm(t,e){let r=t.indexOf("#"),n=r===-1?t:t.slice(0,r),s=r===-1?"":t.slice(r),i=n.indexOf("?");if(i!==-1){let a=n.slice(0,i),l=n.slice(i+1).split("&").filter(u=>u!==""&&u!==Pt&&!u.startsWith(`${Pt}=`));n=l.length>0?`${a}?${l.join("&")}`:a}let o=n.includes("?")?"&":"?";return`${n}${o}${Pt}=${encodeURIComponent(e)}${s}`}async function hm(t,e,r=!1,n){let s=m0(),i=s;r&&(i+="/recovery");let o=w0();await _0(t,e,o,i,n);let a=await y0(s);return[a,s===a?"plain":"s256",o]}var k0=/^2[0-9]{3}-(0[1-9]|1[0-2])-(0[1-9]|1[0-9]|2[0-9]|3[0-1])$/i;function fm(t){let e=t.headers.get(Ks);if(!e||!e.match(k0))return null;try{return new Date(`${e}T00:00:00.0Z`)}catch{return null}}function pm(t){if(!t)throw new Error("Missing exp claim");let e=Math.floor(Date.now()/1e3);if(t<=e)throw new Error("JWT has expired")}function mm(t){switch(t){case"RS256":return{name:"RSASSA-PKCS1-v1_5",hash:{name:"SHA-256"}};case"ES256":return{name:"ECDSA",namedCurve:"P-256",hash:{name:"SHA-256"}};default:throw new Error("Invalid alg claim")}}var S0=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;function vt(t){if(!S0.test(t))throw new Error("@supabase/auth-js: Expected parameter to be UUID but is not")}function Pn(t){if(!t.recoveryCodes)throw new Error("@supabase/auth-js: the MFA recovery codes API is experimental and disabled by default. Enable it by passing `auth: { experimental: { recoveryCodes: true } }` to createClient (or to the GoTrueClient constructor).")}function ea(){let t={};return new Proxy(t,{get:(e,r)=>{if(r==="__isUserNotAvailableProxy")return!0;if(typeof r=="symbol"){let n=r.toString();if(n==="Symbol(Symbol.toPrimitive)"||n==="Symbol(Symbol.toStringTag)"||n==="Symbol(util.inspect.custom)")return}throw new Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Accessing the "${r}" property of the session object is not supported. Please use getUser() instead.`)},set:(e,r)=>{throw new Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Setting the "${r}" property of the session object is not supported. Please use getUser() to fetch a user object you can manipulate.`)},deleteProperty:(e,r)=>{throw new Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Deleting the "${r}" property of the session object is not supported. Please use getUser() to fetch a user object you can manipulate.`)}})}function gm(t,e){return new Proxy(t,{get:(r,n,s)=>{if(n==="__isInsecureUserWarningProxy")return!0;if(typeof n=="symbol"){let i=n.toString();if(i==="Symbol(Symbol.toPrimitive)"||i==="Symbol(Symbol.toStringTag)"||i==="Symbol(util.inspect.custom)"||i==="Symbol(nodejs.util.inspect.custom)")return Reflect.get(r,n,s)}return!e.value&&typeof n=="string"&&(console.warn("Using the user object as returned from supabase.auth.getSession() or from some supabase.auth.onAuthStateChange() events could be insecure! This value comes directly from the storage medium (usually cookies on the server) and may not be authentic. Use supabase.auth.getUser() instead which authenticates the data by contacting the Supabase Auth server."),e.value=!0),Reflect.get(r,n,s)}})}function ec(t){return JSON.parse(JSON.stringify(t))}var Pr=t=>{if(typeof t=="object"&&t!==null){let e=t;if(typeof e.msg=="string")return e.msg;if(typeof e.message=="string")return e.message;if(typeof e.error_description=="string")return e.error_description;if(typeof e.error=="string")return e.error}return JSON.stringify(t)},ym=[500,501,502,503,504,520,521,522,523,524,525,526,527,528,529,530];async function vm(t){var e;if(!im(t))throw new Cr(Pr(t),0);let r;try{r=await t.json()}catch(i){throw ym.includes(t.status)?new Cr(t.statusText||`HTTP ${t.status}`,t.status):new _e(Pr(i),i)}if(ym.includes(t.status))throw new Cr(Pr(r),t.status);let n,s=fm(t);if(s&&s.getTime()>=Gu["2024-01-01"].timestamp&&typeof r=="object"&&r&&typeof r.code=="string"?n=r.code:typeof r=="object"&&r&&typeof r.error_code=="string"&&(n=r.error_code),n){if(n==="weak_password")throw new Qs(Pr(r),t.status,((e=r.weak_password)===null||e===void 0?void 0:e.reasons)||[]);if(n==="session_not_found")throw new te}else if(typeof r=="object"&&r&&typeof r.weak_password=="object"&&r.weak_password&&Array.isArray(r.weak_password.reasons)&&r.weak_password.reasons.length&&r.weak_password.reasons.reduce((i,o)=>i&&typeof o=="string",!0))throw new Qs(Pr(r),t.status,r.weak_password.reasons);throw new Go(Pr(r),t.status||500,n)}var b0=(t,e,r,n)=>{let s={method:t,headers:e?.headers||{}};return t==="GET"?s:(s.headers=Object.assign({"Content-Type":"application/json;charset=UTF-8"},e?.headers),s.body=JSON.stringify(n),Object.assign(Object.assign({},s),r))};async function A(t,e,r,n){var s;let i=Object.assign({},n?.headers);i[Ks]||(i[Ks]=Gu["2024-01-01"].name),n?.jwt&&(i.Authorization=`Bearer ${n.jwt}`);let o=(s=n?.query)!==null&&s!==void 0?s:{};n?.redirectTo&&(o.redirect_to=n.redirectTo);let a=Object.keys(o).length?"?"+new URLSearchParams(o).toString():"",l=await E0(t,e,r+a,{headers:i,noResolveJson:n?.noResolveJson},{},n?.body);return n?.xform?n?.xform(l):{data:Object.assign({},l),error:null}}async function E0(t,e,r,n,s,i){let o=b0(e,n,s,i),a;try{a=await t(r,Object.assign({},o))}catch(l){throw new Cr(Pr(l),0)}if(a.ok||await vm(a),n?.noResolveJson)return a;try{return await a.json()}catch(l){await vm(l)}}function Me(t){var e;let r=null;T0(t)&&(r=Object.assign({},t),t.expires_at||(r.expires_at=Yo(t.expires_in)));let n=(e=t.user)!==null&&e!==void 0?e:typeof t?.id=="string"?t:null;return{data:{session:r,user:n},error:null}}function tc(t){let e=Me(t);return!e.error&&t.weak_password&&typeof t.weak_password=="object"&&Array.isArray(t.weak_password.reasons)&&t.weak_password.reasons.length&&t.weak_password.message&&typeof t.weak_password.message=="string"&&t.weak_password.reasons.reduce((r,n)=>r&&typeof n=="string",!0)&&(e.data.weak_password=t.weak_password),e}function jt(t){var e;return{data:{user:(e=t.user)!==null&&e!==void 0?e:t},error:null}}function wm(t){return{data:t,error:null}}function _m(t){let{action_link:e,email_otp:r,hashed_token:n,redirect_to:s,verification_type:i}=t,o=br(t,["action_link","email_otp","hashed_token","redirect_to","verification_type"]),a={action_link:e,email_otp:r,hashed_token:n,redirect_to:s,verification_type:i},l=Object.assign({},o);return{data:{properties:a,user:l},error:null}}function rc(t){return t}function T0(t){return!!t.access_token&&!!t.refresh_token&&!!t.expires_in}var ta=["global","local","others"];var Or=class{constructor({url:e="",headers:r={},fetch:n,experimental:s}){this.url=e,this.headers=r,this.fetch=Zo(n),this.experimental=s??{},this.mfa={listFactors:this._listFactors.bind(this),deleteFactor:this._deleteFactor.bind(this)},this.oauth={listClients:this._listOAuthClients.bind(this),createClient:this._createOAuthClient.bind(this),getClient:this._getOAuthClient.bind(this),updateClient:this._updateOAuthClient.bind(this),deleteClient:this._deleteOAuthClient.bind(this),regenerateClientSecret:this._regenerateOAuthClientSecret.bind(this)},this.customProviders={listProviders:this._listCustomProviders.bind(this),createProvider:this._createCustomProvider.bind(this),getProvider:this._getCustomProvider.bind(this),updateProvider:this._updateCustomProvider.bind(this),deleteProvider:this._deleteCustomProvider.bind(this)},this.passkey={listPasskeys:this._adminListPasskeys.bind(this),deletePasskey:this._adminDeletePasskey.bind(this)}}async signOut(e,r=ta[0]){if(ta.indexOf(r)<0)throw new Error(`@supabase/auth-js: Parameter scope must be one of ${ta.join(", ")}`);try{return await A(this.fetch,"POST",`${this.url}/logout?scope=${r}`,{headers:this.headers,jwt:e,noResolveJson:!0}),{data:null,error:null}}catch(n){if(C(n))return{data:null,error:n};throw n}}async inviteUserByEmail(e,r={}){try{return await A(this.fetch,"POST",`${this.url}/invite`,{body:{email:e,data:r.data},headers:this.headers,redirectTo:r.redirectTo,xform:jt})}catch(n){if(C(n))return{data:{user:null},error:n};throw n}}async generateLink(e){try{let{options:r}=e,n=br(e,["options"]),s=Object.assign(Object.assign({},n),r);return"newEmail"in n&&(s.new_email=n?.newEmail,delete s.newEmail),await A(this.fetch,"POST",`${this.url}/admin/generate_link`,{body:s,headers:this.headers,xform:_m,redirectTo:r?.redirectTo})}catch(r){if(C(r))return{data:{properties:null,user:null},error:r};throw r}}async createUser(e){try{return await A(this.fetch,"POST",`${this.url}/admin/users`,{body:e,headers:this.headers,xform:jt})}catch(r){if(C(r))return{data:{user:null},error:r};throw r}}async listUsers(e){var r,n,s,i,o,a,l;try{let u={nextPage:null,lastPage:0,total:0},d=await A(this.fetch,"GET",`${this.url}/admin/users`,{headers:this.headers,noResolveJson:!0,query:{page:(n=(r=e?.page)===null||r===void 0?void 0:r.toString())!==null&&n!==void 0?n:"",per_page:(i=(s=e?.perPage)===null||s===void 0?void 0:s.toString())!==null&&i!==void 0?i:""},xform:rc});if(d.error)throw d.error;let f=await d.json(),h=(o=d.headers.get("x-total-count"))!==null&&o!==void 0?o:0,g=(l=(a=d.headers.get("link"))===null||a===void 0?void 0:a.split(","))!==null&&l!==void 0?l:[];return g.length>0&&(g.forEach(v=>{let w=parseInt(v.split(";")[0].split("=")[1].substring(0,1)),k=JSON.parse(v.split(";")[1].split("=")[1]);u[`${k}Page`]=w}),u.total=parseInt(h)),{data:Object.assign(Object.assign({},f),u),error:null}}catch(u){if(C(u))return{data:{users:[]},error:u};throw u}}async getUserById(e){vt(e);try{return await A(this.fetch,"GET",`${this.url}/admin/users/${e}`,{headers:this.headers,xform:jt})}catch(r){if(C(r))return{data:{user:null},error:r};throw r}}async updateUserById(e,r){vt(e);try{return await A(this.fetch,"PUT",`${this.url}/admin/users/${e}`,{body:r,headers:this.headers,xform:jt})}catch(n){if(C(n))return{data:{user:null},error:n};throw n}}async deleteUser(e,r=!1){vt(e);try{let{data:n,error:s}=await this.getUserById(e);return s?{data:{user:null},error:s}:(await A(this.fetch,"DELETE",`${this.url}/admin/users/${e}`,{headers:this.headers,body:{should_soft_delete:r},noResolveJson:!0}),{data:n,error:null})}catch(n){if(C(n))return{data:{user:null},error:n};throw n}}async _listFactors(e){vt(e.userId);try{let{data:r,error:n}=await A(this.fetch,"GET",`${this.url}/admin/users/${e.userId}/factors`,{headers:this.headers,xform:s=>({data:{factors:s},error:null})});return{data:r,error:n}}catch(r){if(C(r))return{data:null,error:r};throw r}}async _deleteFactor(e){vt(e.userId),vt(e.id);try{return{data:await A(this.fetch,"DELETE",`${this.url}/admin/users/${e.userId}/factors/${e.id}`,{headers:this.headers}),error:null}}catch(r){if(C(r))return{data:null,error:r};throw r}}async _listOAuthClients(e){var r,n,s,i,o,a,l;try{let u={nextPage:null,lastPage:0,total:0},d=await A(this.fetch,"GET",`${this.url}/admin/oauth/clients`,{headers:this.headers,noResolveJson:!0,query:{page:(n=(r=e?.page)===null||r===void 0?void 0:r.toString())!==null&&n!==void 0?n:"",per_page:(i=(s=e?.perPage)===null||s===void 0?void 0:s.toString())!==null&&i!==void 0?i:""},xform:rc});if(d.error)throw d.error;let f=await d.json(),h=(o=d.headers.get("x-total-count"))!==null&&o!==void 0?o:0,g=(l=(a=d.headers.get("link"))===null||a===void 0?void 0:a.split(","))!==null&&l!==void 0?l:[];return g.length>0&&(g.forEach(v=>{let w=parseInt(v.split(";")[0].split("=")[1].substring(0,1)),k=JSON.parse(v.split(";")[1].split("=")[1]);u[`${k}Page`]=w}),u.total=parseInt(h)),{data:Object.assign(Object.assign({},f),u),error:null}}catch(u){if(C(u))return{data:{clients:[]},error:u};throw u}}async _createOAuthClient(e){try{return await A(this.fetch,"POST",`${this.url}/admin/oauth/clients`,{body:e,headers:this.headers,xform:r=>({data:r,error:null})})}catch(r){if(C(r))return{data:null,error:r};throw r}}async _getOAuthClient(e){try{return await A(this.fetch,"GET",`${this.url}/admin/oauth/clients/${e}`,{headers:this.headers,xform:r=>({data:r,error:null})})}catch(r){if(C(r))return{data:null,error:r};throw r}}async _updateOAuthClient(e,r){try{return await A(this.fetch,"PUT",`${this.url}/admin/oauth/clients/${e}`,{body:r,headers:this.headers,xform:n=>({data:n,error:null})})}catch(n){if(C(n))return{data:null,error:n};throw n}}async _deleteOAuthClient(e){try{return await A(this.fetch,"DELETE",`${this.url}/admin/oauth/clients/${e}`,{headers:this.headers,noResolveJson:!0}),{data:null,error:null}}catch(r){if(C(r))return{data:null,error:r};throw r}}async _regenerateOAuthClientSecret(e){try{return await A(this.fetch,"POST",`${this.url}/admin/oauth/clients/${e}/regenerate_secret`,{headers:this.headers,xform:r=>({data:r,error:null})})}catch(r){if(C(r))return{data:null,error:r};throw r}}async _listCustomProviders(e){try{let r={};return e?.type&&(r.type=e.type),await A(this.fetch,"GET",`${this.url}/admin/custom-providers`,{headers:this.headers,query:r,xform:n=>{var s;return{data:{providers:(s=n?.providers)!==null&&s!==void 0?s:[]},error:null}}})}catch(r){if(C(r))return{data:{providers:[]},error:r};throw r}}async _createCustomProvider(e){try{return await A(this.fetch,"POST",`${this.url}/admin/custom-providers`,{body:e,headers:this.headers,xform:r=>({data:r,error:null})})}catch(r){if(C(r))return{data:null,error:r};throw r}}async _getCustomProvider(e){try{return await A(this.fetch,"GET",`${this.url}/admin/custom-providers/${e}`,{headers:this.headers,xform:r=>({data:r,error:null})})}catch(r){if(C(r))return{data:null,error:r};throw r}}async _updateCustomProvider(e,r){try{return await A(this.fetch,"PUT",`${this.url}/admin/custom-providers/${e}`,{body:r,headers:this.headers,xform:n=>({data:n,error:null})})}catch(n){if(C(n))return{data:null,error:n};throw n}}async _deleteCustomProvider(e){try{return await A(this.fetch,"DELETE",`${this.url}/admin/custom-providers/${e}`,{headers:this.headers,noResolveJson:!0}),{data:null,error:null}}catch(r){if(C(r))return{data:null,error:r};throw r}}async _adminListPasskeys(e){vt(e.userId);try{return await A(this.fetch,"GET",`${this.url}/admin/users/${e.userId}/passkeys`,{headers:this.headers,xform:r=>({data:r,error:null})})}catch(r){if(C(r))return{data:null,error:r};throw r}}async _adminDeletePasskey(e){vt(e.userId),vt(e.passkeyId);try{return await A(this.fetch,"DELETE",`${this.url}/admin/users/${e.userId}/passkeys/${e.passkeyId}`,{headers:this.headers,noResolveJson:!0}),{data:null,error:null}}catch(r){if(C(r))return{data:null,error:r};throw r}}};function nc(t={}){return{getItem:e=>t[e]||null,setItem:(e,r)=>{t[e]=r},removeItem:e=>{delete t[e]}}}var R0={debug:!!(globalThis&&Xo()&&globalThis.localStorage&&globalThis.localStorage.getItem("supabase.gotrue-js.locks.debug")==="true")},ra=class extends Error{constructor(e){super(e),this.isAcquireTimeout=!0}};function km(){if(typeof globalThis!="object")try{Object.defineProperty(Object.prototype,"__magic__",{get:function(){return this},configurable:!0}),__magic__.globalThis=__magic__,delete Object.prototype.__magic__}catch{typeof self<"u"&&(self.globalThis=self)}}function sc(t){if(!/^0x[a-fA-F0-9]{40}$/.test(t))throw new Error(`@supabase/auth-js: Address "${t}" is invalid.`);return t.toLowerCase()}function Sm(t){return parseInt(t,16)}function bm(t){let e=new TextEncoder().encode(t);return"0x"+Array.from(e,n=>n.toString(16).padStart(2,"0")).join("")}function Em(t){var e;let{chainId:r,domain:n,expirationTime:s,issuedAt:i=new Date,nonce:o,notBefore:a,requestId:l,resources:u,scheme:d,uri:f,version:h}=t;{if(!Number.isInteger(r))throw new Error(`@supabase/auth-js: Invalid SIWE message field "chainId". Chain ID must be a EIP-155 chain ID. Provided value: ${r}`);if(!n)throw new Error('@supabase/auth-js: Invalid SIWE message field "domain". Domain must be provided.');if(o&&o.length<8)throw new Error(`@supabase/auth-js: Invalid SIWE message field "nonce". Nonce must be at least 8 characters. Provided value: ${o}`);if(!f)throw new Error('@supabase/auth-js: Invalid SIWE message field "uri". URI must be provided.');if(h!=="1")throw new Error(`@supabase/auth-js: Invalid SIWE message field "version". Version must be '1'. Provided value: ${h}`);if(!((e=t.statement)===null||e===void 0)&&e.includes(`
`))throw new Error(`@supabase/auth-js: Invalid SIWE message field "statement". Statement must not include '\\n'. Provided value: ${t.statement}`)}let g=sc(t.address),v=d?`${d}://${n}`:n,w=t.statement?`${t.statement}
`:"",k=`${v} wants you to sign in with your Ethereum account:
${g}

${w}`,p=`URI: ${f}
Version: ${h}
Chain ID: ${r}${o?`
Nonce: ${o}`:""}
Issued At: ${i.toISOString()}`;if(s&&(p+=`
Expiration Time: ${s.toISOString()}`),a&&(p+=`
Not Before: ${a.toISOString()}`),l&&(p+=`
Request ID: ${l}`),u){let m=`
Resources:`;for(let y of u){if(!y||typeof y!="string")throw new Error(`@supabase/auth-js: Invalid SIWE message field "resources". Every resource must be a valid string. Provided value: ${y}`);m+=`
- ${y}`}p+=m}return`${k}
${p}`}var X=class extends Error{constructor({message:e,code:r,cause:n,name:s}){var i;super(e,{cause:n}),this.__isWebAuthnError=!0,this.name=(i=s??(n instanceof Error?n.name:void 0))!==null&&i!==void 0?i:"Unknown Error",this.code=r}toJSON(){return{name:this.name,message:this.message,code:this.code}}},Ir=class extends X{constructor(e,r){super({code:"ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",cause:r,message:e}),this.name="WebAuthnUnknownError",this.originalError=r}};function Tm({error:t,options:e}){var r,n,s;let{publicKey:i}=e;if(!i)throw Error("options was missing required publicKey property");if(t.name==="AbortError"){if(e.signal instanceof AbortSignal)return new X({message:"Registration ceremony was sent an abort signal",code:"ERROR_CEREMONY_ABORTED",cause:t})}else if(t.name==="ConstraintError"){if(((r=i.authenticatorSelection)===null||r===void 0?void 0:r.requireResidentKey)===!0)return new X({message:"Discoverable credentials were required but no available authenticator supported it",code:"ERROR_AUTHENTICATOR_MISSING_DISCOVERABLE_CREDENTIAL_SUPPORT",cause:t});if(e.mediation==="conditional"&&((n=i.authenticatorSelection)===null||n===void 0?void 0:n.userVerification)==="required")return new X({message:"User verification was required during automatic registration but it could not be performed",code:"ERROR_AUTO_REGISTER_USER_VERIFICATION_FAILURE",cause:t});if(((s=i.authenticatorSelection)===null||s===void 0?void 0:s.userVerification)==="required")return new X({message:"User verification was required but no available authenticator supported it",code:"ERROR_AUTHENTICATOR_MISSING_USER_VERIFICATION_SUPPORT",cause:t})}else{if(t.name==="InvalidStateError")return new X({message:"The authenticator was previously registered",code:"ERROR_AUTHENTICATOR_PREVIOUSLY_REGISTERED",cause:t});if(t.name==="NotAllowedError")return new X({message:t.message,code:"ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",cause:t});if(t.name==="NotSupportedError")return i.pubKeyCredParams.filter(a=>a.type==="public-key").length===0?new X({message:'No entry in pubKeyCredParams was of type "public-key"',code:"ERROR_MALFORMED_PUBKEYCREDPARAMS",cause:t}):new X({message:"No available authenticator supported any of the specified pubKeyCredParams algorithms",code:"ERROR_AUTHENTICATOR_NO_SUPPORTED_PUBKEYCREDPARAMS_ALG",cause:t});if(t.name==="SecurityError"){let o=window.location.hostname;if(ic(o)){if(i.rp.id!==o)return new X({message:`The RP ID "${i.rp.id}" is invalid for this domain`,code:"ERROR_INVALID_RP_ID",cause:t})}else return new X({message:`${window.location.hostname} is an invalid domain`,code:"ERROR_INVALID_DOMAIN",cause:t})}else if(t.name==="TypeError"){if(i.user.id.byteLength<1||i.user.id.byteLength>64)return new X({message:"User ID was not between 1 and 64 characters",code:"ERROR_INVALID_USER_ID_LENGTH",cause:t})}else if(t.name==="UnknownError")return new X({message:"The authenticator was unable to process the specified options, or could not create a new credential",code:"ERROR_AUTHENTICATOR_GENERAL_ERROR",cause:t})}return new X({message:"a Non-Webauthn related error has occurred",code:"ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",cause:t})}function Rm({error:t,options:e}){let{publicKey:r}=e;if(!r)throw Error("options was missing required publicKey property");if(t.name==="AbortError"){if(e.signal instanceof AbortSignal)return new X({message:"Authentication ceremony was sent an abort signal",code:"ERROR_CEREMONY_ABORTED",cause:t})}else{if(t.name==="NotAllowedError")return new X({message:t.message,code:"ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",cause:t});if(t.name==="SecurityError"){let n=window.location.hostname;if(ic(n)){if(r.rpId!==n)return new X({message:`The RP ID "${r.rpId}" is invalid for this domain`,code:"ERROR_INVALID_RP_ID",cause:t})}else return new X({message:`${window.location.hostname} is an invalid domain`,code:"ERROR_INVALID_DOMAIN",cause:t})}else if(t.name==="UnknownError")return new X({message:"The authenticator was unable to process the specified options, or could not create a new assertion signature",code:"ERROR_AUTHENTICATOR_GENERAL_ERROR",cause:t})}return new X({message:"a Non-Webauthn related error has occurred",code:"ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",cause:t})}var oc=class{createNewAbortSignal(){if(this.controller){let r=new Error("Cancelling existing WebAuthn API call for new one");r.name="AbortError",this.controller.abort(r)}let e=new AbortController;return this.controller=e,e.signal}cancelCeremony(){if(this.controller){let e=new Error("Manually cancelling existing WebAuthn API call");e.name="AbortError",this.controller.abort(e),this.controller=void 0}}},ia=new oc;function ac(t){if(!t)throw new Error("Credential creation options are required");if(typeof PublicKeyCredential<"u"&&"parseCreationOptionsFromJSON"in PublicKeyCredential&&typeof PublicKeyCredential.parseCreationOptionsFromJSON=="function")return PublicKeyCredential.parseCreationOptionsFromJSON(t);let{challenge:e,user:r,excludeCredentials:n}=t,s=br(t,["challenge","user","excludeCredentials"]),i=ir(e).buffer,o=Object.assign(Object.assign({},r),{id:ir(r.id).buffer}),a=Object.assign(Object.assign({},s),{challenge:i,user:o});if(n&&n.length>0){a.excludeCredentials=new Array(n.length);for(let l=0;l<n.length;l++){let u=n[l];a.excludeCredentials[l]=Object.assign(Object.assign({},u),{id:ir(u.id).buffer,type:u.type||"public-key",transports:u.transports})}}return a}function lc(t){if(!t)throw new Error("Credential request options are required");if(typeof PublicKeyCredential<"u"&&"parseRequestOptionsFromJSON"in PublicKeyCredential&&typeof PublicKeyCredential.parseRequestOptionsFromJSON=="function")return PublicKeyCredential.parseRequestOptionsFromJSON(t);let{challenge:e,allowCredentials:r}=t,n=br(t,["challenge","allowCredentials"]),s=ir(e).buffer,i=Object.assign(Object.assign({},n),{challenge:s});if(r&&r.length>0){i.allowCredentials=new Array(r.length);for(let o=0;o<r.length;o++){let a=r[o];i.allowCredentials[o]=Object.assign(Object.assign({},a),{id:ir(a.id).buffer,type:a.type||"public-key",transports:a.transports})}}return i}function uc(t){var e;if("toJSON"in t&&typeof t.toJSON=="function")return t.toJSON();let r=t;return{id:t.id,rawId:t.id,response:{attestationObject:It(new Uint8Array(t.response.attestationObject)),clientDataJSON:It(new Uint8Array(t.response.clientDataJSON))},type:"public-key",clientExtensionResults:t.getClientExtensionResults(),authenticatorAttachment:(e=r.authenticatorAttachment)!==null&&e!==void 0?e:void 0}}function cc(t){var e;if("toJSON"in t&&typeof t.toJSON=="function")return t.toJSON();let r=t,n=t.getClientExtensionResults(),s=t.response;return{id:t.id,rawId:t.id,response:{authenticatorData:It(new Uint8Array(s.authenticatorData)),clientDataJSON:It(new Uint8Array(s.clientDataJSON)),signature:It(new Uint8Array(s.signature)),userHandle:s.userHandle?It(new Uint8Array(s.userHandle)):void 0},type:"public-key",clientExtensionResults:n,authenticatorAttachment:(e=r.authenticatorAttachment)!==null&&e!==void 0?e:void 0}}function ic(t){return t==="localhost"||/^([a-z0-9]+(-[a-z0-9]+)*\.)+[a-z]{2,}$/i.test(t)}function ri(){var t,e;return!!(oe()&&"PublicKeyCredential"in window&&window.PublicKeyCredential&&"credentials"in navigator&&typeof((t=navigator?.credentials)===null||t===void 0?void 0:t.create)=="function"&&typeof((e=navigator?.credentials)===null||e===void 0?void 0:e.get)=="function")}async function dc(t){try{let e=await navigator.credentials.create(t);return e?e instanceof PublicKeyCredential?{data:e,error:null}:{data:null,error:new Ir("Browser returned unexpected credential type",e)}:{data:null,error:new Ir("Empty credential response",e)}}catch(e){return{data:null,error:Tm({error:e,options:t})}}}async function hc(t){try{let e=await navigator.credentials.get(t);return e?e instanceof PublicKeyCredential?{data:e,error:null}:{data:null,error:new Ir("Browser returned unexpected credential type",e)}:{data:null,error:new Ir("Empty credential response",e)}}catch(e){return{data:null,error:Rm({error:e,options:t})}}}var x0={hints:["security-key"],authenticatorSelection:{authenticatorAttachment:"cross-platform",requireResidentKey:!1,userVerification:"preferred",residentKey:"discouraged"},attestation:"direct"},C0={userVerification:"preferred",hints:["security-key"],attestation:"direct"};function na(...t){let e=s=>s!==null&&typeof s=="object"&&!Array.isArray(s),r=s=>s instanceof ArrayBuffer||ArrayBuffer.isView(s),n={};for(let s of t)if(s)for(let i in s){let o=s[i];if(o!==void 0)if(Array.isArray(o))n[i]=o;else if(r(o))n[i]=o;else if(e(o)){let a=n[i];e(a)?n[i]=na(a,o):n[i]=na(o)}else n[i]=o}return n}function A0(t,e){return na(x0,t,e||{})}function N0(t,e){return na(C0,t,e||{})}var sa=class{constructor(e){this.client=e,this.enroll=this._enroll.bind(this),this.challenge=this._challenge.bind(this),this.verify=this._verify.bind(this),this.authenticate=this._authenticate.bind(this),this.register=this._register.bind(this)}async _enroll(e){return this.client.mfa.enroll(Object.assign(Object.assign({},e),{factorType:"webauthn"}))}async _challenge({factorId:e,webauthn:r,friendlyName:n,signal:s},i){var o;try{let{data:a,error:l}=await this.client.mfa.challenge({factorId:e,webauthn:r});if(!a)return{data:null,error:l};let u=s??ia.createNewAbortSignal();if(a.webauthn.type==="create"){let{user:d}=a.webauthn.credential_options.publicKey;if(!d.name){let f=n;if(f)d.name=`${d.id}:${f}`;else{let g=(await this.client.getUser()).data.user,v=((o=g?.user_metadata)===null||o===void 0?void 0:o.name)||g?.email||g?.id||"User";d.name=`${d.id}:${v}`}}d.displayName||(d.displayName=d.name)}switch(a.webauthn.type){case"create":{let d=A0(a.webauthn.credential_options.publicKey,i?.create),{data:f,error:h}=await dc({publicKey:d,signal:u});return f?{data:{factorId:e,challengeId:a.id,webauthn:{type:a.webauthn.type,credential_response:f}},error:null}:{data:null,error:h}}case"request":{let d=N0(a.webauthn.credential_options.publicKey,i?.request),{data:f,error:h}=await hc(Object.assign(Object.assign({},a.webauthn.credential_options),{publicKey:d,signal:u}));return f?{data:{factorId:e,challengeId:a.id,webauthn:{type:a.webauthn.type,credential_response:f}},error:null}:{data:null,error:h}}}}catch(a){return C(a)?{data:null,error:a}:{data:null,error:new _e("Unexpected error in challenge",a)}}}async _verify({challengeId:e,factorId:r,webauthn:n}){return this.client.mfa.verify({factorId:r,challengeId:e,webauthn:n})}async _authenticate({factorId:e,webauthn:{rpId:r=typeof window<"u"?window.location.hostname:void 0,rpOrigins:n=typeof window<"u"?[window.location.origin]:void 0,signal:s}={}},i){if(!r)return{data:null,error:new nr("rpId is required for WebAuthn authentication")};try{if(!ri())return{data:null,error:new _e("Browser does not support WebAuthn",null)};let{data:o,error:a}=await this.challenge({factorId:e,webauthn:{rpId:r,rpOrigins:n},signal:s},{request:i});if(!o)return{data:null,error:a};let{webauthn:l}=o;return this._verify({factorId:e,challengeId:o.challengeId,webauthn:{type:l.type,rpId:r,rpOrigins:n,credential_response:l.credential_response}})}catch(o){return C(o)?{data:null,error:o}:{data:null,error:new _e("Unexpected error in authenticate",o)}}}async _register({friendlyName:e,webauthn:{rpId:r=typeof window<"u"?window.location.hostname:void 0,rpOrigins:n=typeof window<"u"?[window.location.origin]:void 0,signal:s}={}},i){if(!r)return{data:null,error:new nr("rpId is required for WebAuthn registration")};try{if(!ri())return{data:null,error:new _e("Browser does not support WebAuthn",null)};let{data:o,error:a}=await this._enroll({friendlyName:e});if(!o)return await this.client.mfa.listFactors().then(d=>{var f;return(f=d.data)===null||f===void 0?void 0:f.all.find(h=>h.factor_type==="webauthn"&&h.friendly_name===e&&h.status==="unverified")}).then(d=>d?this.client.mfa.unenroll({factorId:d?.id}):void 0),{data:null,error:a};let{data:l,error:u}=await this._challenge({factorId:o.id,friendlyName:o.friendly_name,webauthn:{rpId:r,rpOrigins:n},signal:s},{create:i});return l?this._verify({factorId:o.id,challengeId:l.challengeId,webauthn:{rpId:r,rpOrigins:n,type:l.webauthn.type,credential_response:l.webauthn.credential_response}}):{data:null,error:u}}catch(o){return C(o)?{data:null,error:o}:{data:null,error:new _e("Unexpected error in register",o)}}}};km();var P0={url:Kp,storageKey:Gp,autoRefreshToken:!0,persistSession:!0,detectSessionInUrl:!0,headers:Jp,flowType:"implicit",debug:!1,hasCustomAuthorizationHeader:!1,throwOnError:!1,lockAcquireTimeout:5e3,skipAutoInitialize:!1,experimental:{}};var On={},xm=!1,oa=class t{get jwks(){var e,r;return(r=(e=On[this.storageKey])===null||e===void 0?void 0:e.jwks)!==null&&r!==void 0?r:{keys:[]}}set jwks(e){On[this.storageKey]=Object.assign(Object.assign({},On[this.storageKey]),{jwks:e})}get jwks_cached_at(){var e,r;return(r=(e=On[this.storageKey])===null||e===void 0?void 0:e.cachedAt)!==null&&r!==void 0?r:Number.MIN_SAFE_INTEGER}set jwks_cached_at(e){On[this.storageKey]=Object.assign(Object.assign({},On[this.storageKey]),{cachedAt:e})}constructor(e){var r,n,s;this.userStorage=null,this.memoryStorage=null,this.stateChangeEmitters=new Map,this.autoRefreshTicker=null,this.autoRefreshTickTimeout=null,this.visibilityChangedCallback=null,this.refreshingDeferred=null,this.lastRefreshFailure=null,this._sessionRemovalEpoch=0,this.initializePromise=null,this._pendingInitNotifications=null,this.detectSessionInUrl=!0,this.hasCustomAuthorizationHeader=!1,this.suppressGetSessionWarning=!1,this.lock=null,this.lockAcquired=!1,this.pendingInLock=[],this.broadcastChannel=null,this.logger=console.log;let i=Object.assign(Object.assign({},P0),e);if(this.storageKey=i.storageKey,this.instanceID=(r=t.nextInstanceID[this.storageKey])!==null&&r!==void 0?r:0,t.nextInstanceID[this.storageKey]=this.instanceID+1,this.logDebugMessages=!!i.debug,typeof i.debug=="function"&&(this.logger=i.debug),this.instanceID>0&&oe()){let o=`${this._logPrefix()} Multiple GoTrueClient instances detected in the same browser context. It is not an error, but this should be avoided as it may produce undefined behavior when used concurrently under the same storage key.`;console.warn(o),this.logDebugMessages&&console.trace(o)}if(this.persistSession=i.persistSession,this.autoRefreshToken=i.autoRefreshToken,this.experimental=(n=i.experimental)!==null&&n!==void 0?n:{},this.admin=new Or({url:i.url,headers:i.headers,fetch:i.fetch,experimental:this.experimental}),this.url=i.url,this.headers=i.headers,this.fetch=Zo(i.fetch),this.detectSessionInUrl=i.detectSessionInUrl,this.flowType=i.flowType,this.hasCustomAuthorizationHeader=i.hasCustomAuthorizationHeader,this.throwOnError=i.throwOnError,this.lockAcquireTimeout=i.lockAcquireTimeout,i.lock!=null&&(this.lock=i.lock,xm||(xm=!0,console.warn(`${this._logPrefix()} The "lock" option is deprecated and will be removed in v3. The client now coordinates session refreshes without a lock, so most apps can drop the option. See https://github.com/supabase/supabase-js/blob/master/packages/core/auth-js/migrations/lockless-coordination.md`))),this.jwks||(this.jwks={keys:[]},this.jwks_cached_at=Number.MIN_SAFE_INTEGER),this.mfa={verify:this._verify.bind(this),enroll:this._enroll.bind(this),unenroll:this._unenroll.bind(this),challenge:this._challenge.bind(this),listFactors:this._listFactors.bind(this),challengeAndVerify:this._challengeAndVerify.bind(this),getAuthenticatorAssuranceLevel:this._getAuthenticatorAssuranceLevel.bind(this),webauthn:new sa(this),recoveryCodes:{getStatus:this._getRecoveryCodesStatus.bind(this),generate:this._generateRecoveryCodes.bind(this),verify:this._verifyRecoveryCode.bind(this),regenerate:this._regenerateRecoveryCodes.bind(this),unenroll:this._unenrollRecoveryCodes.bind(this)}},this.oauth={getAuthorizationDetails:this._getAuthorizationDetails.bind(this),approveAuthorization:this._approveAuthorization.bind(this),denyAuthorization:this._denyAuthorization.bind(this),listGrants:this._listOAuthGrants.bind(this),revokeGrant:this._revokeOAuthGrant.bind(this)},this.passkey={startRegistration:this._startPasskeyRegistration.bind(this),verifyRegistration:this._verifyPasskeyRegistration.bind(this),startAuthentication:this._startPasskeyAuthentication.bind(this),verifyAuthentication:this._verifyPasskeyAuthentication.bind(this),list:this._listPasskeys.bind(this),update:this._updatePasskey.bind(this),delete:this._deletePasskey.bind(this)},this.persistSession?(i.storage?this.storage=i.storage:Xo()?this.storage=globalThis.localStorage:(this.memoryStorage={},this.storage=nc(this.memoryStorage)),i.userStorage&&(this.userStorage=i.userStorage)):(this.memoryStorage={},this.storage=nc(this.memoryStorage)),oe()&&globalThis.BroadcastChannel&&this.persistSession&&this.storageKey){try{this.broadcastChannel=new globalThis.BroadcastChannel(this.storageKey)}catch(o){console.error("Failed to create a new BroadcastChannel, multi-tab state changes will not be available",o)}(s=this.broadcastChannel)===null||s===void 0||s.addEventListener("message",async o=>{this._debug("received broadcast notification from other tab or client",o),(o.data.event==="TOKEN_REFRESHED"||o.data.event==="SIGNED_IN")&&(this.lastRefreshFailure=null);try{await this._notifyAllSubscribers(o.data.event,o.data.session,!1)}catch(a){this._debug("#broadcastChannel","error",a)}})}i.skipAutoInitialize||this.initialize().catch(o=>{this._debug("#initialize()","error",o)})}isThrowOnErrorEnabled(){return this.throwOnError}_returnResult(e){if(this.throwOnError&&e&&e.error)throw e.error;return e}_logPrefix(){return`GoTrueClient@${this.storageKey}:${this.instanceID} (${qo}) ${new Date().toISOString()}`}_debug(...e){return this.logDebugMessages&&this.logger(this._logPrefix(),...e),this}async initialize(){var e;if(this.initializePromise)return await this.initializePromise;this._pendingInitNotifications=[],this.initializePromise=(async()=>this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._initialize()):await this._initialize())();let r=await this.initializePromise,n=(e=this._pendingInitNotifications)!==null&&e!==void 0?e:[];this._pendingInitNotifications=null;for(let s of n)await this._notifyAllSubscribers(s.event,s.session,s.broadcast);return r}async _initialize(){var e;try{let r={},n="none";if(oe()&&(r=Xu(window.location.href),this._isImplicitGrantCallback(r)?n="implicit":await this._isPKCECallback(r)&&(n="pkce")),oe()&&this.detectSessionInUrl&&n!=="none"){let{data:s,error:i}=await this._getSessionFromURL(r,n);if(i){if(this._debug("#_initialize()","error detecting session from URL",i),Zp(i)){let l=(e=i.details)===null||e===void 0?void 0:e.code;if(l==="identity_already_exists"||l==="identity_not_found"||l==="single_identity_not_deletable")return{error:i}}return{error:i}}let{session:o,redirectType:a}=s;return this._debug("#_initialize()","detected session in URL",o,"redirect type",a),await this._saveSession(o),setTimeout(async()=>{a==="recovery"?await this._notifyAllSubscribers("PASSWORD_RECOVERY",o):await this._notifyAllSubscribers("SIGNED_IN",o)},0),{error:null}}return await this._recoverAndRefresh(),{error:null}}catch(r){return C(r)?this._returnResult({error:r}):this._returnResult({error:new _e("Unexpected error during initialization",r)})}finally{await this._handleVisibilityChange(),this._debug("#_initialize()","end")}}async signInAnonymously(e){var r,n,s;try{let i=await A(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,body:{data:(n=(r=e?.options)===null||r===void 0?void 0:r.data)!==null&&n!==void 0?n:{},gotrue_meta_security:{captcha_token:(s=e?.options)===null||s===void 0?void 0:s.captchaToken}},xform:Me}),{data:o,error:a}=i;if(a||!o)return this._returnResult({data:{user:null,session:null},error:a});let l=o.session,u=o.user;return o.session&&(await this._saveSession(o.session),await this._notifyAllSubscribers("SIGNED_IN",l)),this._returnResult({data:{user:u,session:l},error:null})}catch(i){if(C(i))return this._returnResult({data:{user:null,session:null},error:i});throw i}}async signUp(e){var r,n,s;let i=null;try{let o;if("email"in e){let{email:f,password:h,options:g}=e,v=null,w=null;this.flowType==="pkce"&&([v,w,i]=await this._getCodeChallengeAndMethod()),o=await A(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,redirectTo:this._maybeAppendFlowIdToRedirect(g?.emailRedirectTo,i),body:{email:f,password:h,data:(r=g?.data)!==null&&r!==void 0?r:{},gotrue_meta_security:{captcha_token:g?.captchaToken},code_challenge:v,code_challenge_method:w},xform:Me})}else if("phone"in e){let{phone:f,password:h,options:g}=e;o=await A(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,body:{phone:f,password:h,data:(n=g?.data)!==null&&n!==void 0?n:{},channel:(s=g?.channel)!==null&&s!==void 0?s:"sms",gotrue_meta_security:{captcha_token:g?.captchaToken}},xform:Me})}else throw new Rr("You must provide either an email or phone number and a password");let{data:a,error:l}=o;if(l||!a)return await Qe(this.storage,this.storageKey,i),this._returnResult({data:{user:null,session:null},error:l});let u=a.session,d=a.user;return a.session&&(await this._saveSession(a.session),await this._notifyAllSubscribers("SIGNED_IN",u)),this._returnResult({data:{user:d,session:u},error:null})}catch(o){if(await Qe(this.storage,this.storageKey,i),C(o))return this._returnResult({data:{user:null,session:null},error:o});throw o}}async signInWithPassword(e){try{let r;if("email"in e){let{email:i,password:o,options:a}=e;r=await A(this.fetch,"POST",`${this.url}/token?grant_type=password`,{headers:this.headers,body:{email:i,password:o,gotrue_meta_security:{captcha_token:a?.captchaToken}},xform:tc})}else if("phone"in e){let{phone:i,password:o,options:a}=e;r=await A(this.fetch,"POST",`${this.url}/token?grant_type=password`,{headers:this.headers,body:{phone:i,password:o,gotrue_meta_security:{captcha_token:a?.captchaToken}},xform:tc})}else throw new Rr("You must provide either an email or phone number and a password");let{data:n,error:s}=r;if(s)return this._returnResult({data:{user:null,session:null},error:s});if(!n||!n.session||!n.user){let i=new Ot;return this._returnResult({data:{user:null,session:null},error:i})}return n.session&&(await this._saveSession(n.session),await this._notifyAllSubscribers("SIGNED_IN",n.session)),this._returnResult({data:Object.assign({user:n.user,session:n.session},n.weak_password?{weakPassword:n.weak_password}:null),error:s})}catch(r){if(C(r))return this._returnResult({data:{user:null,session:null},error:r});throw r}}async signInWithOAuth(e){var r,n,s,i;return await this._handleProviderSignIn(e.provider,{redirectTo:(r=e.options)===null||r===void 0?void 0:r.redirectTo,scopes:(n=e.options)===null||n===void 0?void 0:n.scopes,queryParams:(s=e.options)===null||s===void 0?void 0:s.queryParams,skipBrowserRedirect:(i=e.options)===null||i===void 0?void 0:i.skipBrowserRedirect})}async exchangeCodeForSession(e,r){return await this.initializePromise,this.lock!=null?this._acquireLock(this.lockAcquireTimeout,async()=>this._exchangeCodeForSession(e,r)):this._exchangeCodeForSession(e,r)}async signInWithWeb3(e){let{chain:r}=e;switch(r){case"ethereum":return await this.signInWithEthereum(e);case"solana":return await this.signInWithSolana(e);default:throw new Error(`@supabase/auth-js: Unsupported chain "${r}"`)}}async signInWithEthereum(e){var r,n,s,i,o,a,l,u,d,f,h;let g,v;if("message"in e)g=e.message,v=e.signature;else{let{chain:w,wallet:k,statement:p,options:m}=e,y;if(oe())if(typeof k=="object")y=k;else{let L=window;if("ethereum"in L&&typeof L.ethereum=="object"&&"request"in L.ethereum&&typeof L.ethereum.request=="function")y=L.ethereum;else throw new Error("@supabase/auth-js: No compatible Ethereum wallet interface on the window object (window.ethereum) detected. Make sure the user already has a wallet installed and connected for this app. Prefer passing the wallet interface object directly to signInWithWeb3({ chain: 'ethereum', wallet: resolvedUserWallet }) instead.")}else{if(typeof k!="object"||!m?.url)throw new Error("@supabase/auth-js: Both wallet and url must be specified in non-browser environments.");y=k}let _=new URL((r=m?.url)!==null&&r!==void 0?r:window.location.href),S=await y.request({method:"eth_requestAccounts"}).then(L=>L).catch(()=>{throw new Error("@supabase/auth-js: Wallet method eth_requestAccounts is missing or invalid")});if(!S||S.length===0)throw new Error("@supabase/auth-js: No accounts available. Please ensure the wallet is connected.");let T=sc(S[0]),b=(n=m?.signInWithEthereum)===null||n===void 0?void 0:n.chainId;if(!b){let L=await y.request({method:"eth_chainId"});b=Sm(L)}let x={domain:_.host,address:T,statement:p,uri:_.href,version:"1",chainId:b,nonce:(s=m?.signInWithEthereum)===null||s===void 0?void 0:s.nonce,issuedAt:(o=(i=m?.signInWithEthereum)===null||i===void 0?void 0:i.issuedAt)!==null&&o!==void 0?o:new Date,expirationTime:(a=m?.signInWithEthereum)===null||a===void 0?void 0:a.expirationTime,notBefore:(l=m?.signInWithEthereum)===null||l===void 0?void 0:l.notBefore,requestId:(u=m?.signInWithEthereum)===null||u===void 0?void 0:u.requestId,resources:(d=m?.signInWithEthereum)===null||d===void 0?void 0:d.resources};g=Em(x),v=await y.request({method:"personal_sign",params:[bm(g),T]})}try{let{data:w,error:k}=await A(this.fetch,"POST",`${this.url}/token?grant_type=web3`,{headers:this.headers,body:Object.assign({chain:"ethereum",message:g,signature:v},!((f=e.options)===null||f===void 0)&&f.captchaToken?{gotrue_meta_security:{captcha_token:(h=e.options)===null||h===void 0?void 0:h.captchaToken}}:null),xform:Me});if(k)throw k;if(!w||!w.session||!w.user){let p=new Ot;return this._returnResult({data:{user:null,session:null},error:p})}return w.session&&(await this._saveSession(w.session),await this._notifyAllSubscribers("SIGNED_IN",w.session)),this._returnResult({data:Object.assign({},w),error:k})}catch(w){if(C(w))return this._returnResult({data:{user:null,session:null},error:w});throw w}}async signInWithSolana(e){var r,n,s,i,o,a,l,u,d,f,h,g;let v,w;if("message"in e)v=e.message,w=e.signature;else{let{chain:k,wallet:p,statement:m,options:y}=e,_;if(oe())if(typeof p=="object")_=p;else{let T=window;if("solana"in T&&typeof T.solana=="object"&&("signIn"in T.solana&&typeof T.solana.signIn=="function"||"signMessage"in T.solana&&typeof T.solana.signMessage=="function"))_=T.solana;else throw new Error("@supabase/auth-js: No compatible Solana wallet interface on the window object (window.solana) detected. Make sure the user already has a wallet installed and connected for this app. Prefer passing the wallet interface object directly to signInWithWeb3({ chain: 'solana', wallet: resolvedUserWallet }) instead.")}else{if(typeof p!="object"||!y?.url)throw new Error("@supabase/auth-js: Both wallet and url must be specified in non-browser environments.");_=p}let S=new URL((r=y?.url)!==null&&r!==void 0?r:window.location.href);if("signIn"in _&&_.signIn){let T=await _.signIn(Object.assign(Object.assign(Object.assign({issuedAt:new Date().toISOString()},y?.signInWithSolana),{version:"1",domain:S.host,uri:S.href}),m?{statement:m}:null)),b;if(Array.isArray(T)&&T[0]&&typeof T[0]=="object")b=T[0];else if(T&&typeof T=="object"&&"signedMessage"in T&&"signature"in T)b=T;else throw new Error("@supabase/auth-js: Wallet method signIn() returned unrecognized value");if("signedMessage"in b&&"signature"in b&&(typeof b.signedMessage=="string"||b.signedMessage instanceof Uint8Array)&&b.signature instanceof Uint8Array)v=typeof b.signedMessage=="string"?b.signedMessage:new TextDecoder().decode(b.signedMessage),w=b.signature;else throw new Error("@supabase/auth-js: Wallet method signIn() API returned object without signedMessage and signature fields")}else{if(!("signMessage"in _)||typeof _.signMessage!="function"||!("publicKey"in _)||typeof _!="object"||!_.publicKey||!("toBase58"in _.publicKey)||typeof _.publicKey.toBase58!="function")throw new Error("@supabase/auth-js: Wallet does not have a compatible signMessage() and publicKey.toBase58() API");v=[`${S.host} wants you to sign in with your Solana account:`,_.publicKey.toBase58(),...m?["",m,""]:[""],"Version: 1",`URI: ${S.href}`,`Issued At: ${(s=(n=y?.signInWithSolana)===null||n===void 0?void 0:n.issuedAt)!==null&&s!==void 0?s:new Date().toISOString()}`,...!((i=y?.signInWithSolana)===null||i===void 0)&&i.notBefore?[`Not Before: ${y.signInWithSolana.notBefore}`]:[],...!((o=y?.signInWithSolana)===null||o===void 0)&&o.expirationTime?[`Expiration Time: ${y.signInWithSolana.expirationTime}`]:[],...!((a=y?.signInWithSolana)===null||a===void 0)&&a.chainId?[`Chain ID: ${y.signInWithSolana.chainId}`]:[],...!((l=y?.signInWithSolana)===null||l===void 0)&&l.nonce?[`Nonce: ${y.signInWithSolana.nonce}`]:[],...!((u=y?.signInWithSolana)===null||u===void 0)&&u.requestId?[`Request ID: ${y.signInWithSolana.requestId}`]:[],...!((f=(d=y?.signInWithSolana)===null||d===void 0?void 0:d.resources)===null||f===void 0)&&f.length?["Resources:",...y.signInWithSolana.resources.map(b=>`- ${b}`)]:[]].join(`
`);let T=await _.signMessage(new TextEncoder().encode(v),"utf8");if(!T||!(T instanceof Uint8Array))throw new Error("@supabase/auth-js: Wallet signMessage() API returned an recognized value");w=T}}try{let{data:k,error:p}=await A(this.fetch,"POST",`${this.url}/token?grant_type=web3`,{headers:this.headers,body:Object.assign({chain:"solana",message:v,signature:It(w)},!((h=e.options)===null||h===void 0)&&h.captchaToken?{gotrue_meta_security:{captcha_token:(g=e.options)===null||g===void 0?void 0:g.captchaToken}}:null),xform:Me});if(p)throw p;if(!k||!k.session||!k.user){let m=new Ot;return this._returnResult({data:{user:null,session:null},error:m})}return k.session&&(await this._saveSession(k.session),await this._notifyAllSubscribers("SIGNED_IN",k.session)),this._returnResult({data:Object.assign({},k),error:p})}catch(k){if(C(k))return this._returnResult({data:{user:null,session:null},error:k});throw k}}async _exchangeCodeForSession(e,r){let n=r?.flowId!=null,s=n?ti(r?.flowId):oe()?ti(Xu(window.location.href)[Pt]):null;n&&!s&&this._debug("#_exchangeCodeForSession()","provided flowId is not a valid flow id",r?.flowId);let{verifier:i,flowId:o}=n&&!s?{verifier:null,flowId:null}:await um(this.storage,this.storageKey,s),[a,l]=(i??"").split("/");try{if(!a&&this.flowType==="pkce")throw new Jo;let{data:u,error:d}=await A(this.fetch,"POST",`${this.url}/token?grant_type=pkce`,{headers:this.headers,body:{auth_code:e,code_verifier:a},xform:Me});if(await Qe(this.storage,this.storageKey,o),d)throw d;if(!u||!u.session||!u.user){let f=new Ot;return this._returnResult({data:{user:null,session:null,redirectType:null},error:f})}return u.session&&(await this._saveSession(u.session),await this._notifyAllSubscribers(l==="recovery"?"PASSWORD_RECOVERY":"SIGNED_IN",u.session)),this._returnResult({data:Object.assign(Object.assign({},u),{redirectType:l??null}),error:d})}catch(u){if(await Qe(this.storage,this.storageKey,o),C(u))return this._returnResult({data:{user:null,session:null,redirectType:null},error:u});throw u}}async signInWithIdToken(e){try{let{options:r,provider:n,token:s,access_token:i,nonce:o}=e,a=await A(this.fetch,"POST",`${this.url}/token?grant_type=id_token`,{headers:this.headers,body:{provider:n,id_token:s,access_token:i,nonce:o,gotrue_meta_security:{captcha_token:r?.captchaToken}},xform:Me}),{data:l,error:u}=a;if(u)return this._returnResult({data:{user:null,session:null},error:u});if(!l||!l.session||!l.user){let d=new Ot;return this._returnResult({data:{user:null,session:null},error:d})}return l.session&&(await this._saveSession(l.session),await this._notifyAllSubscribers("SIGNED_IN",l.session)),this._returnResult({data:l,error:u})}catch(r){if(C(r))return this._returnResult({data:{user:null,session:null},error:r});throw r}}async signInWithOtp(e){var r,n,s,i,o;let a=null;try{if("email"in e){let{email:l,options:u}=e,d=null,f=null;this.flowType==="pkce"&&([d,f,a]=await this._getCodeChallengeAndMethod());let{error:h}=await A(this.fetch,"POST",`${this.url}/otp`,{headers:this.headers,body:{email:l,data:(r=u?.data)!==null&&r!==void 0?r:{},create_user:(n=u?.shouldCreateUser)!==null&&n!==void 0?n:!0,gotrue_meta_security:{captcha_token:u?.captchaToken},code_challenge:d,code_challenge_method:f},redirectTo:this._maybeAppendFlowIdToRedirect(u?.emailRedirectTo,a)});return this._returnResult({data:{user:null,session:null},error:h})}if("phone"in e){let{phone:l,options:u}=e,{data:d,error:f}=await A(this.fetch,"POST",`${this.url}/otp`,{headers:this.headers,body:{phone:l,data:(s=u?.data)!==null&&s!==void 0?s:{},create_user:(i=u?.shouldCreateUser)!==null&&i!==void 0?i:!0,gotrue_meta_security:{captcha_token:u?.captchaToken},channel:(o=u?.channel)!==null&&o!==void 0?o:"sms"}});return this._returnResult({data:{user:null,session:null,messageId:d?.message_id},error:f})}throw new Rr("You must provide either an email or phone number.")}catch(l){if(await Qe(this.storage,this.storageKey,a),C(l))return this._returnResult({data:{user:null,session:null},error:l});throw l}}async verifyOtp(e){var r,n;try{let s,i;"options"in e&&(s=(r=e.options)===null||r===void 0?void 0:r.redirectTo,i=(n=e.options)===null||n===void 0?void 0:n.captchaToken);let{data:o,error:a}=await A(this.fetch,"POST",`${this.url}/verify`,{headers:this.headers,body:Object.assign(Object.assign({},e),{gotrue_meta_security:{captcha_token:i}}),redirectTo:s,xform:Me});if(a)throw a;if(!o)throw new Error("An error occurred on token verification.");let l=o.session,u=o.user;return l?.access_token&&(await this._saveSession(l),await this._notifyAllSubscribers(e.type=="recovery"?"PASSWORD_RECOVERY":"SIGNED_IN",l)),this._returnResult({data:{user:u,session:l},error:null})}catch(s){if(C(s))return this._returnResult({data:{user:null,session:null},error:s});throw s}}async signInWithSSO(e){var r,n,s,i;let o=null;try{let a=null,l=null;this.flowType==="pkce"&&([a,l,o]=await this._getCodeChallengeAndMethod());let u=await A(this.fetch,"POST",`${this.url}/sso`,{body:Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({},"providerId"in e?{provider_id:e.providerId}:null),"domain"in e?{domain:e.domain}:null),{redirect_to:this._maybeAppendFlowIdToRedirect((r=e.options)===null||r===void 0?void 0:r.redirectTo,o)}),!((n=e?.options)===null||n===void 0)&&n.captchaToken?{gotrue_meta_security:{captcha_token:e.options.captchaToken}}:null),{skip_http_redirect:!0,code_challenge:a,code_challenge_method:l}),headers:this.headers,xform:wm});return!((s=u.data)===null||s===void 0)&&s.url&&oe()&&!(!((i=e.options)===null||i===void 0)&&i.skipBrowserRedirect)&&window.location.assign(u.data.url),this._returnResult(u)}catch(a){if(await Qe(this.storage,this.storageKey,o),C(a))return this._returnResult({data:null,error:a});throw a}}async reauthenticate(){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._reauthenticate()):await this._reauthenticate()}async _reauthenticate(){try{return await this._useSession(async e=>{let{data:{session:r},error:n}=e;if(n)throw n;if(!r)throw new te;let{error:s}=await A(this.fetch,"GET",`${this.url}/reauthenticate`,{headers:this.headers,jwt:r.access_token});return this._returnResult({data:{user:null,session:null},error:s})})}catch(e){if(C(e))return this._returnResult({data:{user:null,session:null},error:e});throw e}}async resend(e){let r=null;try{let n=`${this.url}/resend`;if("email"in e){let{email:s,type:i,options:o}=e,a=null,l=null;this.flowType==="pkce"&&([a,l,r]=await this._getCodeChallengeAndMethod());let{error:u}=await A(this.fetch,"POST",n,{headers:this.headers,body:{email:s,type:i,gotrue_meta_security:{captcha_token:o?.captchaToken},code_challenge:a,code_challenge_method:l},redirectTo:this._maybeAppendFlowIdToRedirect(o?.emailRedirectTo,r)});return u&&await Qe(this.storage,this.storageKey,r),this._returnResult({data:{user:null,session:null},error:u})}else if("phone"in e){let{phone:s,type:i,options:o}=e,{data:a,error:l}=await A(this.fetch,"POST",n,{headers:this.headers,body:{phone:s,type:i,gotrue_meta_security:{captcha_token:o?.captchaToken}}});return this._returnResult({data:{user:null,session:null,messageId:a?.message_id},error:l})}throw new Rr("You must provide either an email or phone number and a type")}catch(n){if(await Qe(this.storage,this.storageKey,r),C(n))return this._returnResult({data:{user:null,session:null},error:n});throw n}}async getSession(){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>this._useSession(async e=>e)):await this._useSession(async e=>e)}async _acquireLock(e,r){this._debug("#_acquireLock","begin",e);try{if(this.lockAcquired){let n=this.pendingInLock.length?this.pendingInLock[this.pendingInLock.length-1]:Promise.resolve(),s=(async()=>(await n,await r()))();return this.pendingInLock.push((async()=>{try{await s}catch{}})()),s}return await this.lock(`lock:${this.storageKey}`,e,async()=>{this._debug("#_acquireLock","lock acquired for storage key",this.storageKey);try{this.lockAcquired=!0;let n=r();for(this.pendingInLock.push((async()=>{try{await n}catch{}})()),await n;this.pendingInLock.length;){let s=[...this.pendingInLock];await Promise.all(s),this.pendingInLock.splice(0,s.length)}return await n}finally{this._debug("#_acquireLock","lock released for storage key",this.storageKey),this.lockAcquired=!1}})}finally{this._debug("#_acquireLock","end")}}async _useSession(e){this._debug("#_useSession","begin");try{let r=await this.__loadSession();return await e(r)}finally{this._debug("#_useSession","end")}}async __loadSession(){this._debug("#__loadSession()","begin"),this.lock!=null&&!this.lockAcquired&&this._debug("#__loadSession()","used outside of an acquired lock!",new Error().stack);try{let e=null,r=await pe(this.storage,this.storageKey);if(this._debug("#getSession()","session from storage",r),r!==null&&(this._isValidSession(r)?e=r:(this._debug("#getSession()","session from storage is not valid"),await this._removeSession())),!e)return{data:{session:null},error:null};let n=e.expires_at?e.expires_at*1e3-Date.now()<Ko:!1;if(this._debug("#__loadSession()",`session has${n?"":" not"} expired`,"expires_at",e.expires_at),!n)return{data:{session:await this._hydrateSessionUser(e)},error:null};let{data:s,error:i}=await this._callRefreshToken(e.refresh_token);if(i){let o=await pe(this.storage,this.storageKey);return o&&this._isValidSession(o)&&o.expires_at&&o.expires_at*1e3>Date.now()?this._returnResult({data:{session:await this._hydrateSessionUser(o)},error:null}):this._returnResult({data:{session:null},error:i})}return this._returnResult({data:{session:s},error:null})}finally{this._debug("#__loadSession()","end")}}async _hydrateSessionUser(e){if(this.userStorage){let r=await pe(this.userStorage,this.storageKey+"-user");e.user=r?.user?r.user:ea()}if(this.storage.isServer&&e.user&&!e.user.__isUserNotAvailableProxy){let r={value:this.suppressGetSessionWarning};e.user=gm(e.user,r),r.value&&(this.suppressGetSessionWarning=!0)}return e}async getUser(e){if(e)return await this._getUser(e);await this.initializePromise;let r;return this.lock!=null?r=await this._acquireLock(this.lockAcquireTimeout,async()=>await this._getUser()):r=await this._getUser(),r.data.user&&(this.suppressGetSessionWarning=!0),r}async _getUser(e){try{return e?await A(this.fetch,"GET",`${this.url}/user`,{headers:this.headers,jwt:e,xform:jt}):await this._useSession(async r=>{var n,s,i;let{data:o,error:a}=r;if(a)throw a;return!(!((n=o.session)===null||n===void 0)&&n.access_token)&&!this.hasCustomAuthorizationHeader?{data:{user:null},error:new te}:await A(this.fetch,"GET",`${this.url}/user`,{headers:this.headers,jwt:(i=(s=o.session)===null||s===void 0?void 0:s.access_token)!==null&&i!==void 0?i:void 0,xform:jt})})}catch(r){if(C(r))return Ys(r)&&await this._removeSession(),this._returnResult({data:{user:null},error:r});throw r}}async updateUser(e,r={}){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._updateUser(e,r)):await this._updateUser(e,r)}async _updateUser(e,r={}){let n=null;try{return await this._useSession(async s=>{let{data:i,error:o}=s;if(o)throw o;if(!i.session)throw new te;let a=i.session,l=null,u=null;this.flowType==="pkce"&&e.email!=null&&([l,u,n]=await this._getCodeChallengeAndMethod());let{data:d,error:f}=await A(this.fetch,"PUT",`${this.url}/user`,{headers:this.headers,redirectTo:this._maybeAppendFlowIdToRedirect(r?.emailRedirectTo,n),body:Object.assign(Object.assign({},e),{code_challenge:l,code_challenge_method:u}),jwt:a.access_token,xform:jt});if(f)throw f;return a.user=d.user,await this._saveSession(a),await this._notifyAllSubscribers("USER_UPDATED",a),this._returnResult({data:{user:a.user},error:null})})}catch(s){if(await Qe(this.storage,this.storageKey,n),C(s))return this._returnResult({data:{user:null},error:s});throw s}}async setSession(e){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._setSession(e)):await this._setSession(e)}async _setSession(e){try{if(!e.access_token||!e.refresh_token)throw new te;let r=Date.now()/1e3,n=r,s=!0,i=null,{payload:o}=ei(e.access_token);if(o.exp&&(n=o.exp,s=n<=r),s){let{data:a,error:l}=await this._callRefreshToken(e.refresh_token);if(l)return this._returnResult({data:{user:null,session:null},error:l});if(!a)return{data:{user:null,session:null},error:null};i=a}else{let{data:a,error:l}=await this._getUser(e.access_token);if(l)return this._returnResult({data:{user:null,session:null},error:l});i={access_token:e.access_token,refresh_token:e.refresh_token,user:a.user,token_type:"bearer",expires_in:n-r,expires_at:n},await this._saveSession(i),await this._notifyAllSubscribers("SIGNED_IN",i)}return this._returnResult({data:{user:i.user,session:i},error:null})}catch(r){if(C(r))return this._returnResult({data:{session:null,user:null},error:r});throw r}}async refreshSession(e){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._refreshSession(e)):await this._refreshSession(e)}async _refreshSession(e){try{return await this._useSession(async r=>{var n;if(!e){let{data:o,error:a}=r;if(a)throw a;e=(n=o.session)!==null&&n!==void 0?n:void 0}if(!e?.refresh_token)throw new te;let{data:s,error:i}=await this._callRefreshToken(e.refresh_token);return i?this._returnResult({data:{user:null,session:null},error:i}):s?this._returnResult({data:{user:s.user,session:s},error:null}):this._returnResult({data:{user:null,session:null},error:null})})}catch(r){if(C(r))return this._returnResult({data:{user:null,session:null},error:r});throw r}}async _getSessionFromURL(e,r){var n;try{if(!oe())throw new xr("No browser detected.");if(e.error||e.error_description||e.error_code)throw new xr(e.error_description||"Error in URL with unspecified error_description",{error:e.error||"unspecified_error",code:e.error_code||"unspecified_code"});switch(r){case"implicit":if(this.flowType==="pkce")throw new Gs("Not a valid PKCE flow url.");break;case"pkce":if(this.flowType==="implicit")throw new xr("Not a valid implicit grant flow url.");break;default:}if(r==="pkce"){if(this._debug("#_initialize()","begin","is PKCE flow",!0),!e.code)throw new Gs("No code detected.");let{data:y,error:_}=await this._exchangeCodeForSession(e.code,{flowId:e[Pt]});if(_)throw _;let S=new URL(window.location.href);return S.searchParams.delete("code"),S.searchParams.delete(Pt),window.history.replaceState(window.history.state,"",S.toString()),{data:{session:y.session,redirectType:(n=y.redirectType)!==null&&n!==void 0?n:null},error:null}}let{provider_token:s,provider_refresh_token:i,access_token:o,refresh_token:a,expires_in:l,expires_at:u,token_type:d}=e;if(!o||!l||!a||!d)throw new xr("No session defined in URL");let f=Math.round(Date.now()/1e3),h=parseInt(l),g=f+h;u&&(g=parseInt(u));let v=g-f;v*1e3<=gt&&console.warn(`@supabase/gotrue-js: Session as retrieved from URL expires in ${v}s, should have been closer to ${h}s`);let w=g-h;f-w>=120?console.warn("@supabase/gotrue-js: Session as retrieved from URL was issued over 120s ago, URL could be stale",w,g,f):f-w<0&&console.warn("@supabase/gotrue-js: Session as retrieved from URL was issued in the future? Check the device clock for skew",w,g,f);let{data:k,error:p}=await this._getUser(o);if(p)throw p;let m={provider_token:s,provider_refresh_token:i,access_token:o,expires_in:h,expires_at:g,refresh_token:a,token_type:d,user:k.user};return window.location.hash="",this._debug("#_getSessionFromURL()","clearing window.location.hash"),this._returnResult({data:{session:m,redirectType:e.type},error:null})}catch(s){if(C(s))return this._returnResult({data:{session:null,redirectType:null},error:s});throw s}}_isImplicitGrantCallback(e){return typeof this.detectSessionInUrl=="function"?this.detectSessionInUrl(new URL(window.location.href),e):!!(e.access_token||e.error||e.error_description||e.error_code)}async _isPKCECallback(e){if(!e.code)return!1;let r=ti(e[Pt]);return r&&await pe(this.storage,Nr(this.storageKey,r))?!0:!!await pe(this.storage,`${this.storageKey}-code-verifier`)}async signOut(e={scope:"global"}){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._signOut(e)):await this._signOut(e)}async _signOut({scope:e="global"}={}){return await this._useSession(async r=>{var n;let s=async()=>{await this._removeSession()},{data:i,error:o}=r;if(o&&!Ys(o))return e==="local"&&Nn(o)&&await s(),this._returnResult({error:o});let a=(n=i.session)===null||n===void 0?void 0:n.access_token,l=null,u=d=>{if(l)throw l.thrown;return d};if(e==="local")try{await s()}catch(d){l={thrown:d}}if(a){let{error:d}=await this.admin.signOut(a,e);if(d&&!(Ju(d)&&(d.status===404||d.status===401||d.status===403)||Ys(d)))return u(this._returnResult({error:d}))}return e==="global"&&await s(),u(this._returnResult({error:null}))})}onAuthStateChange(e){let r=sm(),n={id:r,callback:e,unsubscribe:()=>{this._debug("#unsubscribe()","state change callback with id removed",r),this.stateChangeEmitters.delete(r)}};return this._debug("#onAuthStateChange()","registered callback with id",r),this.stateChangeEmitters.set(r,n),(async()=>(await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>{this._emitInitialSession(r)}):await this._emitInitialSession(r)))(),{data:{subscription:n}}}async _emitInitialSession(e){return await this._useSession(async r=>{var n,s;try{let{data:{session:i},error:o}=r;if(o)throw o;await((n=this.stateChangeEmitters.get(e))===null||n===void 0?void 0:n.callback("INITIAL_SESSION",i)),this._debug("INITIAL_SESSION","callback id",e,"session",i)}catch(i){if(await((s=this.stateChangeEmitters.get(e))===null||s===void 0?void 0:s.callback("INITIAL_SESSION",null)),this._debug("INITIAL_SESSION","callback id",e,"error",i),Qu(i))return;Ys(i)||Nn(i)||Ju(i)&&(i.code==="refresh_token_not_found"||i.code==="refresh_token_already_used"||i.code==="session_expired")?console.warn(i):console.error(i)}})}async resetPasswordForEmail(e,r={}){let n=null,s=null,i=null;this.flowType==="pkce"&&([n,s,i]=await this._getCodeChallengeAndMethod(!0));try{return await A(this.fetch,"POST",`${this.url}/recover`,{body:{email:e,code_challenge:n,code_challenge_method:s,gotrue_meta_security:{captcha_token:r.captchaToken}},headers:this.headers,redirectTo:this._maybeAppendFlowIdToRedirect(r.redirectTo,i)})}catch(o){if(await Qe(this.storage,this.storageKey,i),C(o))return this._returnResult({data:null,error:o});throw o}}async getUserIdentities(){var e;try{let{data:r,error:n}=await this.getUser();if(n)throw n;return this._returnResult({data:{identities:(e=r.user.identities)!==null&&e!==void 0?e:[]},error:null})}catch(r){if(C(r))return this._returnResult({data:null,error:r});throw r}}async linkIdentity(e){return"token"in e?this.linkIdentityIdToken(e):this.linkIdentityOAuth(e)}async linkIdentityOAuth(e){var r;let n=null;try{let{data:s,error:i}=await this._useSession(async o=>{var a,l,u,d,f;let{data:h,error:g}=o;if(g)throw g;let{url:v,flowId:w}=await this._getUrlForProvider(`${this.url}/user/identities/authorize`,e.provider,{redirectTo:(a=e.options)===null||a===void 0?void 0:a.redirectTo,scopes:(l=e.options)===null||l===void 0?void 0:l.scopes,queryParams:(u=e.options)===null||u===void 0?void 0:u.queryParams,skipBrowserRedirect:!0});return n=w,await A(this.fetch,"GET",v,{headers:this.headers,jwt:(f=(d=h.session)===null||d===void 0?void 0:d.access_token)!==null&&f!==void 0?f:void 0})});if(i)throw i;return oe()&&!(!((r=e.options)===null||r===void 0)&&r.skipBrowserRedirect)&&window.location.assign(s?.url),this._returnResult({data:{provider:e.provider,url:s?.url,flowId:n},error:null})}catch(s){if(C(s))return this._returnResult({data:{provider:e.provider,url:null,flowId:n},error:s});throw s}}async linkIdentityIdToken(e){return await this._useSession(async r=>{var n;try{let{error:s,data:{session:i}}=r;if(s)throw s;let{options:o,provider:a,token:l,access_token:u,nonce:d}=e,f=await A(this.fetch,"POST",`${this.url}/token?grant_type=id_token`,{headers:this.headers,jwt:(n=i?.access_token)!==null&&n!==void 0?n:void 0,body:{provider:a,id_token:l,access_token:u,nonce:d,link_identity:!0,gotrue_meta_security:{captcha_token:o?.captchaToken}},xform:Me}),{data:h,error:g}=f;return g?this._returnResult({data:{user:null,session:null},error:g}):!h||!h.session||!h.user?this._returnResult({data:{user:null,session:null},error:new Ot}):(h.session&&(await this._saveSession(h.session),await this._notifyAllSubscribers("USER_UPDATED",h.session)),this._returnResult({data:h,error:g}))}catch(s){if(await Qe(this.storage,this.storageKey,null),C(s))return this._returnResult({data:{user:null,session:null},error:s});throw s}})}async unlinkIdentity(e){try{return await this._useSession(async r=>{var n,s;let{data:i,error:o}=r;if(o)throw o;return await A(this.fetch,"DELETE",`${this.url}/user/identities/${e.identity_id}`,{headers:this.headers,jwt:(s=(n=i.session)===null||n===void 0?void 0:n.access_token)!==null&&s!==void 0?s:void 0})})}catch(r){if(C(r))return this._returnResult({data:null,error:r});throw r}}async _refreshAccessToken(e){let r="#_refreshAccessToken()";this._debug(r,"begin");try{let n=Date.now();return await am(async s=>(s>0&&await om(200*Math.pow(2,s-1)),this._debug(r,"refreshing attempt",s),await A(this.fetch,"POST",`${this.url}/token?grant_type=refresh_token`,{body:{refresh_token:e},headers:this.headers,xform:Me})),(s,i)=>{let o=200*Math.pow(2,s);return i&&Nn(i)&&Date.now()+o-n<gt})}catch(n){if(this._debug(r,"error",n),C(n))return this._returnResult({data:{session:null,user:null},error:n});throw n}finally{this._debug(r,"end")}}_isValidSession(e){return typeof e=="object"&&e!==null&&"access_token"in e&&"refresh_token"in e&&"expires_at"in e}async _handleProviderSignIn(e,r){let{url:n,flowId:s}=await this._getUrlForProvider(`${this.url}/authorize`,e,{redirectTo:r.redirectTo,scopes:r.scopes,queryParams:r.queryParams});return this._debug("#_handleProviderSignIn()","provider",e,"options",r,"url",n),oe()&&!r.skipBrowserRedirect&&window.location.assign(n),{data:{provider:e,url:n,flowId:s},error:null}}async _recoverAndRefresh(){var e,r;let n="#_recoverAndRefresh()";this._debug(n,"begin");try{let s=await pe(this.storage,this.storageKey);if(s&&this.userStorage){let o=await pe(this.userStorage,this.storageKey+"-user");!this.storage.isServer&&Object.is(this.storage,this.userStorage)&&!o&&(o={user:s.user},await yt(this.userStorage,this.storageKey+"-user",o)),s.user=(e=o?.user)!==null&&e!==void 0?e:ea()}else if(s&&!s.user&&!s.user){let o=await pe(this.storage,this.storageKey+"-user");o&&o?.user?(s.user=o.user,await Re(this.storage,this.storageKey+"-user"),await yt(this.storage,this.storageKey,s)):s.user=ea()}if(this._debug(n,"session from storage",s),!this._isValidSession(s)){this._debug(n,"session is not valid"),s!==null&&await this._removeSession();return}let i=((r=s.expires_at)!==null&&r!==void 0?r:1/0)*1e3-Date.now()<Ko;if(this._debug(n,`session has${i?"":" not"} expired with margin of ${Ko}s`),i){if(this.autoRefreshToken&&s.refresh_token){let{error:o}=await this._callRefreshToken(s.refresh_token);o&&(Qu(o)?this._debug(n,"refresh discarded by commit guard",o):this._debug(n,"refresh failed",o))}}else if(s.user&&s.user.__isUserNotAvailableProxy===!0)try{let{data:o,error:a}=await this._getUser(s.access_token);!a&&o?.user?(s.user=o.user,await this._saveSession(s),await this._notifyAllSubscribers("SIGNED_IN",s)):this._debug(n,"could not get user data, skipping SIGNED_IN notification")}catch(o){console.error("Error getting user data:",o),this._debug(n,"error getting user data, skipping SIGNED_IN notification",o)}else await this._notifyAllSubscribers("SIGNED_IN",s)}catch(s){this._debug(n,"error",s),Nn(s)?console.warn(s):console.error(s);return}finally{this._debug(n,"end")}}async _callRefreshToken(e){var r,n;if(!e)throw new te;if(this.refreshingDeferred)return this.refreshingDeferred.promise;if(this.lastRefreshFailure&&this.lastRefreshFailure.refreshToken===e&&Date.now()<this.lastRefreshFailure.expiresAt)return this._debug("#_callRefreshToken()","returning cached failure (cooldown active)"),this.lastRefreshFailure.result;let s="#_callRefreshToken()";this._debug(s,"begin");try{this.refreshingDeferred=new Xs,this.refreshingDeferred.promise.then(void 0,()=>{});let i=await pe(this.storage,this.storageKey),{data:o,error:a}=await this._refreshAccessToken(e);if(a)throw a;if(!o.session)throw new te;let l=await pe(this.storage,this.storageKey);if(i!==null&&(l===null||l.refresh_token!==i.refresh_token)){this._debug(s,"commit guard: storage changed since refresh started, discarding rotated tokens",{startedWith:"present",nowHolds:l?"replaced":"cleared"});let h={data:null,error:new Js};return this.refreshingDeferred.resolve(h),h}let d=this._sessionRemovalEpoch;if(await this._saveSession(o.session),this._sessionRemovalEpoch!==d){this._debug(s,"commit guard (post-save): _removeSession ran during _saveSession, undoing write"),await Re(this.storage,this.storageKey),this.userStorage&&await Re(this.userStorage,this.storageKey+"-user");let h={data:null,error:new Js};return this.refreshingDeferred.resolve(h),h}await this._notifyAllSubscribers("TOKEN_REFRESHED",o.session);let f={data:o.session,error:null};return this.lastRefreshFailure=null,this.refreshingDeferred.resolve(f),f}catch(i){if(this._debug(s,"error",i),C(i)){let o={data:null,error:i};if(!Nn(i)){let a=await pe(this.storage,this.storageKey);!!(a?.expires_at&&a.expires_at*1e3>Date.now())?this._debug(s,"proactive refresh failed, access token still valid \u2014 preserving session"):await this._removeSession()}return this.lastRefreshFailure={refreshToken:e,result:o,expiresAt:Date.now()+qp},(r=this.refreshingDeferred)===null||r===void 0||r.resolve(o),o}throw(n=this.refreshingDeferred)===null||n===void 0||n.reject(i),i}finally{this.refreshingDeferred=null,this._debug(s,"end")}}async _notifyAllSubscribers(e,r,n=!0){if(this._pendingInitNotifications!==null&&n){this._pendingInitNotifications.push({event:e,session:r,broadcast:n});return}let s=`#_notifyAllSubscribers(${e})`;this._debug(s,"begin",r,`broadcast = ${n}`);try{this.broadcastChannel&&n&&this.broadcastChannel.postMessage({event:e,session:r});let i=[],o=Array.from(this.stateChangeEmitters.values()).map(async a=>{try{await a.callback(e,r)}catch(l){i.push(l)}});if(await Promise.all(o),i.length>0){for(let a=0;a<i.length;a+=1)console.error(i[a]);throw i[0]}}finally{this._debug(s,"end")}}async _saveSession(e){this._debug("#_saveSession()",e),this.suppressGetSessionWarning=!0;let r=Object.assign({},e),n=r.user&&r.user.__isUserNotAvailableProxy===!0;if(this.userStorage){!n&&r.user&&await yt(this.userStorage,this.storageKey+"-user",{user:r.user});let s=Object.assign({},r);delete s.user;let i=ec(s);await yt(this.storage,this.storageKey,i)}else{let s=ec(r);await yt(this.storage,this.storageKey,s)}}async _removeSession(){this._sessionRemovalEpoch+=1,this._debug("#_removeSession()"),this.lastRefreshFailure=null,this.suppressGetSessionWarning=!1,await Re(this.storage,this.storageKey),await cm(this.storage,this.storageKey),await Re(this.storage,this.storageKey+"-user"),this.userStorage&&await Re(this.userStorage,this.storageKey+"-user"),await this._notifyAllSubscribers("SIGNED_OUT",null)}_removeVisibilityChangedCallback(){this._debug("#_removeVisibilityChangedCallback()");let e=this.visibilityChangedCallback;this.visibilityChangedCallback=null;try{e&&oe()&&window?.removeEventListener&&window.removeEventListener("visibilitychange",e)}catch(r){console.error("removing visibilitychange callback failed",r)}}async _startAutoRefresh(){await this._stopAutoRefresh(),this._debug("#_startAutoRefresh()");let e=setInterval(()=>this._autoRefreshTokenTick(),gt);this.autoRefreshTicker=e,e&&typeof e=="object"&&typeof e.unref=="function"?e.unref():typeof Deno<"u"&&typeof Deno.unrefTimer=="function"&&Deno.unrefTimer(e);let r=setTimeout(async()=>{await this.initializePromise,await this._autoRefreshTokenTick()},0);this.autoRefreshTickTimeout=r,r&&typeof r=="object"&&typeof r.unref=="function"?r.unref():typeof Deno<"u"&&typeof Deno.unrefTimer=="function"&&Deno.unrefTimer(r)}async _stopAutoRefresh(){this._debug("#_stopAutoRefresh()");let e=this.autoRefreshTicker;this.autoRefreshTicker=null,e&&clearInterval(e);let r=this.autoRefreshTickTimeout;this.autoRefreshTickTimeout=null,r&&clearTimeout(r)}async startAutoRefresh(){this._removeVisibilityChangedCallback(),await this._startAutoRefresh()}async stopAutoRefresh(){this._removeVisibilityChangedCallback(),await this._stopAutoRefresh()}async dispose(){var e;this._removeVisibilityChangedCallback(),await this._stopAutoRefresh(),(e=this.broadcastChannel)===null||e===void 0||e.close(),this.broadcastChannel=null,this.stateChangeEmitters.clear()}async _autoRefreshTokenTick(){if(this._debug("#_autoRefreshTokenTick()","begin"),this.lock!=null){try{await this._acquireLock(0,async()=>{try{let e=Date.now();try{return await this._useSession(async r=>{let{data:{session:n}}=r;if(!n||!n.refresh_token||!n.expires_at){this._debug("#_autoRefreshTokenTick()","no session");return}let s=Math.floor((n.expires_at*1e3-e)/gt);this._debug("#_autoRefreshTokenTick()",`access token expires in ${s} ticks, a tick lasts ${gt}ms, refresh threshold is ${An} ticks`),s<=An&&await this._callRefreshToken(n.refresh_token)})}catch(r){console.error("Auto refresh tick failed with error. This is likely a transient error.",r)}}finally{this._debug("#_autoRefreshTokenTick()","end")}})}catch(e){if(e instanceof ra)this._debug("auto refresh token tick lock not available");else throw e}return}if(this.refreshingDeferred!==null){this._debug("#_autoRefreshTokenTick()","refresh already in flight, skipping");return}try{let e=Date.now();try{await this._useSession(async r=>{let{data:{session:n}}=r;if(!n||!n.refresh_token||!n.expires_at){this._debug("#_autoRefreshTokenTick()","no session");return}let s=Math.floor((n.expires_at*1e3-e)/gt);this._debug("#_autoRefreshTokenTick()",`access token expires in ${s} ticks, a tick lasts ${gt}ms, refresh threshold is ${An} ticks`),s<=An&&await this._callRefreshToken(n.refresh_token)})}catch(r){console.error("Auto refresh tick failed with error. This is likely a transient error.",r)}}finally{this._debug("#_autoRefreshTokenTick()","end")}}async _handleVisibilityChange(){if(this._debug("#_handleVisibilityChange()"),!oe()||!window?.addEventListener)return this.autoRefreshToken&&this.startAutoRefresh(),!1;try{this.visibilityChangedCallback=async()=>{try{await this._onVisibilityChanged(!1)}catch(e){this._debug("#visibilityChangedCallback","error",e)}},window?.addEventListener("visibilitychange",this.visibilityChangedCallback),await this._onVisibilityChanged(!0)}catch(e){console.error("_handleVisibilityChange",e)}}async _onVisibilityChanged(e){let r=`#_onVisibilityChanged(${e})`;if(this._debug(r,"visibilityState",document.visibilityState),document.visibilityState==="visible"){if(this.autoRefreshToken&&this._startAutoRefresh(),!e)if(await this.initializePromise,this.lock!=null)await this._acquireLock(this.lockAcquireTimeout,async()=>{if(document.visibilityState!=="visible"){this._debug(r,"acquired the lock to recover the session, but the browser visibilityState is no longer visible, aborting");return}await this._recoverAndRefresh()});else{if(document.visibilityState!=="visible"){this._debug(r,"visibilityState is no longer visible, skipping recovery");return}await this._recoverAndRefresh()}}else document.visibilityState==="hidden"&&this.autoRefreshToken&&this._stopAutoRefresh()}async _getUrlForProvider(e,r,n){let s=n?.redirectTo,i=null,o=null,a=null;this.flowType==="pkce"&&([i,o,a]=await this._getCodeChallengeAndMethod(),s=this._maybeAppendFlowIdToRedirect(s,a));let l=[`provider=${encodeURIComponent(r)}`];if(s&&l.push(`redirect_to=${encodeURIComponent(s)}`),n?.scopes&&l.push(`scopes=${encodeURIComponent(n.scopes)}`),i!=null&&o!=null){let u=new URLSearchParams({code_challenge:`${encodeURIComponent(i)}`,code_challenge_method:`${encodeURIComponent(o)}`});l.push(u.toString())}if(n?.queryParams){let u=new URLSearchParams(n.queryParams);l.push(u.toString())}return n?.skipBrowserRedirect&&l.push(`skip_http_redirect=${n.skipBrowserRedirect}`),{url:`${e}?${l.join("&")}`,flowId:a}}_maybeAppendFlowIdToRedirect(e,r){return!e||!r||!this.experimental.appendPkceFlowIdToRedirects?e??void 0:dm(e,r)}async _getCodeChallengeAndMethod(e=!1){return hm(this.storage,this.storageKey,e,r=>this._debug("#_getCodeChallengeAndMethod()","evicted oldest pending PKCE verifier slot",r))}async _unenroll(e){try{return await this._useSession(async r=>{var n;let{data:s,error:i}=r;return i?this._returnResult({data:null,error:i}):await A(this.fetch,"DELETE",`${this.url}/factors/${e.factorId}`,{headers:this.headers,jwt:(n=s?.session)===null||n===void 0?void 0:n.access_token})})}catch(r){if(C(r))return this._returnResult({data:null,error:r});throw r}}async _enroll(e){try{return await this._useSession(async r=>{var n,s;let{data:i,error:o}=r;if(o)return this._returnResult({data:null,error:o});let a=Object.assign({friendly_name:e.friendlyName,factor_type:e.factorType},e.factorType==="phone"?{phone:e.phone}:e.factorType==="totp"?{issuer:e.issuer}:{}),{data:l,error:u}=await A(this.fetch,"POST",`${this.url}/factors`,{body:a,headers:this.headers,jwt:(n=i?.session)===null||n===void 0?void 0:n.access_token});return u?this._returnResult({data:null,error:u}):(e.factorType==="totp"&&l.type==="totp"&&(!((s=l?.totp)===null||s===void 0)&&s.qr_code)&&(l.totp.qr_code=`data:image/svg+xml;utf-8,${l.totp.qr_code}`),this._returnResult({data:l,error:null}))})}catch(r){if(C(r))return this._returnResult({data:null,error:r});throw r}}async _verify(e){let r=async()=>{try{return await this._useSession(async n=>{var s;let{data:i,error:o}=n;if(o)return this._returnResult({data:null,error:o});let a=Object.assign({challenge_id:e.challengeId},"webauthn"in e?{webauthn:Object.assign(Object.assign({},e.webauthn),{credential_response:e.webauthn.type==="create"?uc(e.webauthn.credential_response):cc(e.webauthn.credential_response)})}:{code:e.code}),{data:l,error:u}=await A(this.fetch,"POST",`${this.url}/factors/${e.factorId}/verify`,{body:a,headers:this.headers,jwt:(s=i?.session)===null||s===void 0?void 0:s.access_token});return u?this._returnResult({data:null,error:u}):(await this._saveSession(Object.assign({expires_at:Math.round(Date.now()/1e3)+l.expires_in},l)),await this._notifyAllSubscribers("MFA_CHALLENGE_VERIFIED",l),this._returnResult({data:l,error:u}))})}catch(n){if(C(n))return this._returnResult({data:null,error:n});throw n}};return this.lock!=null?this._acquireLock(this.lockAcquireTimeout,r):r()}async _challenge(e){let r=async()=>{try{return await this._useSession(async n=>{var s;let{data:i,error:o}=n;if(o)return this._returnResult({data:null,error:o});let a=await A(this.fetch,"POST",`${this.url}/factors/${e.factorId}/challenge`,{body:e,headers:this.headers,jwt:(s=i?.session)===null||s===void 0?void 0:s.access_token});if(a.error)return a;let{data:l}=a;if(l.type!=="webauthn")return{data:l,error:null};switch(l.webauthn.type){case"create":return{data:Object.assign(Object.assign({},l),{webauthn:Object.assign(Object.assign({},l.webauthn),{credential_options:Object.assign(Object.assign({},l.webauthn.credential_options),{publicKey:ac(l.webauthn.credential_options.publicKey)})})}),error:null};case"request":return{data:Object.assign(Object.assign({},l),{webauthn:Object.assign(Object.assign({},l.webauthn),{credential_options:Object.assign(Object.assign({},l.webauthn.credential_options),{publicKey:lc(l.webauthn.credential_options.publicKey)})})}),error:null}}})}catch(n){if(C(n))return this._returnResult({data:null,error:n});throw n}};return this.lock!=null?this._acquireLock(this.lockAcquireTimeout,r):r()}async _challengeAndVerify(e){let{data:r,error:n}=await this._challenge({factorId:e.factorId});return n?this._returnResult({data:null,error:n}):await this._verify({factorId:e.factorId,challengeId:r.id,code:e.code})}async _listFactors(){var e;let{data:{user:r},error:n}=await this.getUser();if(n)return{data:null,error:n};let s={all:[],phone:[],totp:[],webauthn:[],recovery_code:[]};for(let i of(e=r?.factors)!==null&&e!==void 0?e:[])s.all.push(i),i.status==="verified"&&i.factor_type in s&&Array.isArray(s[i.factor_type])&&s[i.factor_type].push(i);return{data:s,error:null}}async _getAuthenticatorAssuranceLevel(e){var r,n,s,i;if(e)try{let{payload:g}=ei(e),v=null;g.aal&&(v=g.aal);let w=v,{data:{user:k},error:p}=await this.getUser(e);if(p)return this._returnResult({data:null,error:p});((n=(r=k?.factors)===null||r===void 0?void 0:r.filter(_=>_.status==="verified"))!==null&&n!==void 0?n:[]).length>0&&(w="aal2");let y=g.amr||[];return{data:{currentLevel:v,nextLevel:w,currentAuthenticationMethods:y},error:null}}catch(g){if(C(g))return this._returnResult({data:null,error:g});throw g}let{data:{session:o},error:a}=await this.getSession();if(a)return this._returnResult({data:null,error:a});if(!o)return{data:{currentLevel:null,nextLevel:null,currentAuthenticationMethods:[]},error:null};let{payload:l}=ei(o.access_token),u=null;l.aal&&(u=l.aal);let d=u;((i=(s=o.user.factors)===null||s===void 0?void 0:s.filter(g=>g.status==="verified"))!==null&&i!==void 0?i:[]).length>0&&(d="aal2");let h=l.amr||[];return{data:{currentLevel:u,nextLevel:d,currentAuthenticationMethods:h},error:null}}async _getRecoveryCodesStatus(){Pn(this.experimental);try{return await this._useSession(async e=>{var r;let{data:n,error:s}=e;if(s)return this._returnResult({data:null,error:s});let{data:i,error:o}=await A(this.fetch,"GET",`${this.url}/factors/recovery-codes`,{headers:this.headers,jwt:(r=n?.session)===null||r===void 0?void 0:r.access_token});return o?this._returnResult({data:null,error:o}):this._returnResult({data:i,error:null})})}catch(e){if(C(e))return this._returnResult({data:null,error:e});throw e}}async _generateRecoveryCodes(e){Pn(this.experimental);try{return await this._useSession(async r=>{var n;let{data:s,error:i}=r;if(i)return this._returnResult({data:null,error:i});let{data:o,error:a}=await A(this.fetch,"POST",`${this.url}/factors/recovery-codes`,{body:e?.friendlyName?{friendly_name:e.friendlyName}:void 0,headers:this.headers,jwt:(n=s?.session)===null||n===void 0?void 0:n.access_token});return a?this._returnResult({data:null,error:a}):this._returnResult({data:o,error:null})})}catch(r){if(C(r))return this._returnResult({data:null,error:r});throw r}}async _verifyRecoveryCode(e){Pn(this.experimental);let r=async()=>{try{return await this._useSession(async n=>{var s;let{data:i,error:o}=n;if(o)return this._returnResult({data:null,error:o});let{data:a,error:l}=await A(this.fetch,"POST",`${this.url}/factors/recovery-codes/verify`,{body:{code:e.code},headers:this.headers,jwt:(s=i?.session)===null||s===void 0?void 0:s.access_token});if(l)return this._returnResult({data:null,error:l});let u=Object.assign({expires_at:Yo(a.expires_in)},a);return await this._saveSession(u),await this._notifyAllSubscribers("MFA_CHALLENGE_VERIFIED",u),this._returnResult({data:a,error:null})})}catch(n){if(C(n))return this._returnResult({data:null,error:n});throw n}};return this.lock!=null?this._acquireLock(this.lockAcquireTimeout,r):r()}async _regenerateRecoveryCodes(){Pn(this.experimental);try{return await this._useSession(async e=>{var r;let{data:n,error:s}=e;if(s)return this._returnResult({data:null,error:s});let{data:i,error:o}=await A(this.fetch,"POST",`${this.url}/factors/recovery-codes/regenerate`,{headers:this.headers,jwt:(r=n?.session)===null||r===void 0?void 0:r.access_token});return o?this._returnResult({data:null,error:o}):this._returnResult({data:i,error:null})})}catch(e){if(C(e))return this._returnResult({data:null,error:e});throw e}}async _unenrollRecoveryCodes(){Pn(this.experimental);try{return await this._useSession(async e=>{var r;let{data:n,error:s}=e;if(s)return this._returnResult({data:null,error:s});let{data:i,error:o}=await A(this.fetch,"DELETE",`${this.url}/factors/recovery-codes`,{headers:this.headers,jwt:(r=n?.session)===null||r===void 0?void 0:r.access_token});return o?this._returnResult({data:null,error:o}):this._returnResult({data:i,error:null})})}catch(e){if(C(e))return this._returnResult({data:null,error:e});throw e}}async _getAuthorizationDetails(e){try{return await this._useSession(async r=>{let{data:{session:n},error:s}=r;return s?this._returnResult({data:null,error:s}):n?await A(this.fetch,"GET",`${this.url}/oauth/authorizations/${e}`,{headers:this.headers,jwt:n.access_token,xform:i=>({data:i,error:null})}):this._returnResult({data:null,error:new te})})}catch(r){if(C(r))return this._returnResult({data:null,error:r});throw r}}async _approveAuthorization(e,r){try{return await this._useSession(async n=>{let{data:{session:s},error:i}=n;if(i)return this._returnResult({data:null,error:i});if(!s)return this._returnResult({data:null,error:new te});let o=await A(this.fetch,"POST",`${this.url}/oauth/authorizations/${e}/consent`,{headers:this.headers,jwt:s.access_token,body:{action:"approve"},xform:a=>({data:a,error:null})});return o.data&&o.data.redirect_url&&oe()&&!r?.skipBrowserRedirect&&window.location.assign(o.data.redirect_url),o})}catch(n){if(C(n))return this._returnResult({data:null,error:n});throw n}}async _denyAuthorization(e,r){try{return await this._useSession(async n=>{let{data:{session:s},error:i}=n;if(i)return this._returnResult({data:null,error:i});if(!s)return this._returnResult({data:null,error:new te});let o=await A(this.fetch,"POST",`${this.url}/oauth/authorizations/${e}/consent`,{headers:this.headers,jwt:s.access_token,body:{action:"deny"},xform:a=>({data:a,error:null})});return o.data&&o.data.redirect_url&&oe()&&!r?.skipBrowserRedirect&&window.location.assign(o.data.redirect_url),o})}catch(n){if(C(n))return this._returnResult({data:null,error:n});throw n}}async _listOAuthGrants(){try{return await this._useSession(async e=>{let{data:{session:r},error:n}=e;return n?this._returnResult({data:null,error:n}):r?await A(this.fetch,"GET",`${this.url}/user/oauth/grants`,{headers:this.headers,jwt:r.access_token,xform:s=>({data:s,error:null})}):this._returnResult({data:null,error:new te})})}catch(e){if(C(e))return this._returnResult({data:null,error:e});throw e}}async _revokeOAuthGrant(e){try{return await this._useSession(async r=>{let{data:{session:n},error:s}=r;return s?this._returnResult({data:null,error:s}):n?(await A(this.fetch,"DELETE",`${this.url}/user/oauth/grants`,{headers:this.headers,jwt:n.access_token,query:{client_id:e.clientId},noResolveJson:!0}),{data:{},error:null}):this._returnResult({data:null,error:new te})})}catch(r){if(C(r))return this._returnResult({data:null,error:r});throw r}}async fetchJwk(e,r={keys:[]}){let n=r.keys.find(a=>a.kid===e);if(n)return n;let s=Date.now();if(n=this.jwks.keys.find(a=>a.kid===e),n&&this.jwks_cached_at+Xp>s)return n;let{data:i,error:o}=await A(this.fetch,"GET",`${this.url}/.well-known/jwks.json`,{headers:this.headers});if(o)throw o;return!i.keys||i.keys.length===0||(this.jwks=i,this.jwks_cached_at=s,n=i.keys.find(a=>a.kid===e),!n)?null:n}async getClaims(e,r={}){try{let n=e;if(!n){let{data:g,error:v}=await this.getSession();if(v||!g.session)return this._returnResult({data:null,error:v});n=g.session.access_token}let{header:s,payload:i,signature:o,raw:{header:a,payload:l}}=ei(n);if(!r?.allowExpired)try{pm(i.exp)}catch(g){throw new sr(g instanceof Error?g.message:"JWT validation failed")}let u=!s.alg||s.alg.startsWith("HS")||!s.kid||!("crypto"in globalThis&&"subtle"in globalThis.crypto)?null:await this.fetchJwk(s.kid,r?.keys?{keys:r.keys}:r?.jwks);if(!u){let{error:g}=await this.getUser(n);if(g)throw g;return{data:{claims:i,header:s,signature:o},error:null}}let d=mm(s.alg),f=await crypto.subtle.importKey("jwk",u,d,!0,["verify"]);if(!await crypto.subtle.verify(d,f,o,nm(`${a}.${l}`)))throw new sr("Invalid JWT signature");return{data:{claims:i,header:s,signature:o},error:null}}catch(n){if(C(n))return this._returnResult({data:null,error:n});throw n}}async signInWithPasskey(e){var r,n,s,i;try{if(!ri())return this._returnResult({data:null,error:new _e("Browser does not support WebAuthn",null)});let{data:o,error:a}=await this._startPasskeyAuthentication({options:{captchaToken:(r=e?.options)===null||r===void 0?void 0:r.captchaToken}});if(a||!o)return this._returnResult({data:null,error:a});let l=lc(o.options),u=(s=(n=e?.options)===null||n===void 0?void 0:n.signal)!==null&&s!==void 0?s:ia.createNewAbortSignal(),{data:d,error:f}=await hc({publicKey:l,signal:u,mediation:(i=e?.options)===null||i===void 0?void 0:i.mediation});if(f||!d)return this._returnResult({data:null,error:f??new _e("WebAuthn ceremony failed",null)});let h=cc(d);return this._verifyPasskeyAuthentication({challengeId:o.challenge_id,credential:h})}catch(o){if(C(o))return this._returnResult({data:null,error:o});throw o}}async registerPasskey(e){var r,n;try{if(!ri())return this._returnResult({data:null,error:new _e("Browser does not support WebAuthn",null)});let{data:s,error:i}=await this._startPasskeyRegistration();if(i||!s)return this._returnResult({data:null,error:i});let o=ac(s.options),a=(n=(r=e?.options)===null||r===void 0?void 0:r.signal)!==null&&n!==void 0?n:ia.createNewAbortSignal(),{data:l,error:u}=await dc({publicKey:o,signal:a});if(u||!l)return this._returnResult({data:null,error:u??new _e("WebAuthn ceremony failed",null)});let d=uc(l);return this._verifyPasskeyRegistration({challengeId:s.challenge_id,credential:d})}catch(s){if(C(s))return this._returnResult({data:null,error:s});throw s}}async _startPasskeyRegistration(){try{return await this._useSession(async e=>{let{data:{session:r},error:n}=e;if(n)return this._returnResult({data:null,error:n});if(!r)return this._returnResult({data:null,error:new te});let{data:s,error:i}=await A(this.fetch,"POST",`${this.url}/passkeys/registration/options`,{headers:this.headers,jwt:r.access_token,body:{}});return i?this._returnResult({data:null,error:i}):this._returnResult({data:s,error:null})})}catch(e){if(C(e))return this._returnResult({data:null,error:e});throw e}}async _verifyPasskeyRegistration(e){try{return await this._useSession(async r=>{let{data:{session:n},error:s}=r;if(s)return this._returnResult({data:null,error:s});if(!n)return this._returnResult({data:null,error:new te});let{data:i,error:o}=await A(this.fetch,"POST",`${this.url}/passkeys/registration/verify`,{headers:this.headers,jwt:n.access_token,body:{challenge_id:e.challengeId,credential:e.credential}});return o?this._returnResult({data:null,error:o}):this._returnResult({data:i,error:null})})}catch(r){if(C(r))return this._returnResult({data:null,error:r});throw r}}async _startPasskeyAuthentication(e){var r;try{let{data:n,error:s}=await A(this.fetch,"POST",`${this.url}/passkeys/authentication/options`,{headers:this.headers,body:{gotrue_meta_security:{captcha_token:(r=e?.options)===null||r===void 0?void 0:r.captchaToken}}});return s?this._returnResult({data:null,error:s}):this._returnResult({data:n,error:null})}catch(n){if(C(n))return this._returnResult({data:null,error:n});throw n}}async _verifyPasskeyAuthentication(e){try{let{data:r,error:n}=await A(this.fetch,"POST",`${this.url}/passkeys/authentication/verify`,{headers:this.headers,body:{challenge_id:e.challengeId,credential:e.credential},xform:Me});return n?this._returnResult({data:null,error:n}):(r.session&&(await this._saveSession(r.session),await this._notifyAllSubscribers("SIGNED_IN",r.session)),this._returnResult({data:r,error:null}))}catch(r){if(C(r))return this._returnResult({data:null,error:r});throw r}}async _listPasskeys(){try{return await this._useSession(async e=>{let{data:{session:r},error:n}=e;if(n)return this._returnResult({data:null,error:n});if(!r)return this._returnResult({data:null,error:new te});let{data:s,error:i}=await A(this.fetch,"GET",`${this.url}/passkeys`,{headers:this.headers,jwt:r.access_token,xform:o=>({data:o,error:null})});return i?this._returnResult({data:null,error:i}):this._returnResult({data:s,error:null})})}catch(e){if(C(e))return this._returnResult({data:null,error:e});throw e}}async _updatePasskey(e){try{return await this._useSession(async r=>{let{data:{session:n},error:s}=r;if(s)return this._returnResult({data:null,error:s});if(!n)return this._returnResult({data:null,error:new te});let{data:i,error:o}=await A(this.fetch,"PATCH",`${this.url}/passkeys/${e.passkeyId}`,{headers:this.headers,jwt:n.access_token,body:{friendly_name:e.friendlyName}});return o?this._returnResult({data:null,error:o}):this._returnResult({data:i,error:null})})}catch(r){if(C(r))return this._returnResult({data:null,error:r});throw r}}async _deletePasskey(e){try{return await this._useSession(async r=>{let{data:{session:n},error:s}=r;if(s)return this._returnResult({data:null,error:s});if(!n)return this._returnResult({data:null,error:new te});let{error:i}=await A(this.fetch,"DELETE",`${this.url}/passkeys/${e.passkeyId}`,{headers:this.headers,jwt:n.access_token,noResolveJson:!0});return i?this._returnResult({data:null,error:i}):this._returnResult({data:null,error:null})})}catch(r){if(C(r))return this._returnResult({data:null,error:r});throw r}}};oa.nextInstanceID={};var fc=oa;var O0=fc,pc=O0;var I0="2.120.0";function ni(t){"@babel/helpers - typeof";return ni=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},ni(t)}function j0(t,e){if(ni(t)!="object"||!t)return t;var r=t[Symbol.toPrimitive];if(r!==void 0){var n=r.call(t,e||"default");if(ni(n)!="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(t)}function L0(t){var e=j0(t,"string");return ni(e)=="symbol"?e:e+""}function U0(t,e,r){return(e=L0(e))in t?Object.defineProperty(t,e,{value:r,enumerable:!0,configurable:!0,writable:!0}):t[e]=r,t}function Cm(t,e){var r=Object.keys(t);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(t);e&&(n=n.filter(function(s){return Object.getOwnPropertyDescriptor(t,s).enumerable})),r.push.apply(r,n)}return r}function H(t){for(var e=1;e<arguments.length;e++){var r=arguments[e]!=null?arguments[e]:{};e%2?Cm(Object(r),!0).forEach(function(n){U0(t,n,r[n])}):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(r)):Cm(Object(r)).forEach(function(n){Object.defineProperty(t,n,Object.getOwnPropertyDescriptor(r,n))})}return t}function In(t){return typeof t=="string"&&t.length>0?t:void 0}function D0(t){return typeof t.EdgeRuntime=="object"&&t.EdgeRuntime!==null?{platform:"edge-runtime",platformVersion:In(t.SUPABASE_VERSION)}:typeof t.Netlify<"u"?{platform:"netlify-edge"}:{}}function $0(t){var e;let r=t==null||(e=t.match(/\bElectron\/([\w.-]+)/))===null||e===void 0?void 0:e[1];return r?{framework:"electron",frameworkVersion:r}:{}}function F0(t=globalThis){var e,r,n,s,i;let o=In((e=t.navigator)===null||e===void 0?void 0:e.userAgent);if(o==="Cloudflare-Workers")return{platform:"cloudflare-workers"};if(typeof t.Deno<"u"){var a;return H(H({},D0(t)),{},{runtime:"deno",runtimeVersion:In((a=t.Deno.version)===null||a===void 0?void 0:a.deno)})}if(typeof t.Bun<"u")return{runtime:"bun",runtimeVersion:In(t.Bun.version)};if(typeof t.EdgeRuntime=="string")return{platform:"vercel-edge-runtime"};if(((r=t.navigator)===null||r===void 0?void 0:r.product)==="ReactNative")return{framework:"react-native"};if(typeof t.document<"u"||typeof t.WorkerGlobalScope<"u")return H({platform:"browser"},$0(o));let l=(n=t.process)===null||n===void 0?void 0:n.versions,u=In(l?.electron);return H({runtime:"node",runtimeVersion:(s=In((i=t.process)===null||i===void 0?void 0:i.version))===null||s===void 0?void 0:s.replace(/^v/,"")},u?{framework:"electron",frameworkVersion:u}:{})}function B0(t){return[["platform",t.platform],["platform-version",t.platformVersion],["runtime",t.runtime],["runtime-version",t.runtimeVersion],["framework",t.framework],["framework-version",t.frameworkVersion]].filter(([,e])=>e).map(([e,r])=>`${e}=${r}`)}var yc="X-Client-Info",M0={[yc]:[`supabase-js/${I0}`,...B0(F0())].join("; ")},z0={headers:M0},W0={schema:"public"},H0={autoRefreshToken:!0,persistSession:!0,detectSessionInUrl:!0,flowType:"implicit"},V0={},q0={enabled:!1,respectSamplingDecision:!0};function K0(t){if(!t||typeof t!="string")return null;let e=t.split("-");if(e.length!==4)return null;let[r,n,s,i]=e;if(r.length!==2||n.length!==32||s.length!==16||i.length!==2)return null;let o=/^[0-9a-f]+$/i;return!o.test(r)||!o.test(n)||!o.test(s)||!o.test(i)||n==="00000000000000000000000000000000"||s==="0000000000000000"?null:{version:r,traceId:n,parentId:s,traceFlags:i,isSampled:(parseInt(i,16)&1)===1}}function G0(t,e){if(!t||!e||e.length===0)return!1;let r;if(t instanceof URL)r=t;else try{r=new URL(t)}catch{return!1}for(let n of e)try{if(typeof n=="string"){if(J0(r.hostname,n))return!0}else if(n instanceof RegExp){if(n.test(r.hostname))return!0}else if(typeof n=="function"&&n(r))return!0}catch{continue}return!1}function J0(t,e){if(e===t)return!0;if(e.startsWith("*.")){let r=e.slice(2);if(t.endsWith(r)&&(t===r||t.endsWith("."+r)))return!0}return!1}function Q0(t){let e=[];try{let r=new URL(t);e.push(r.hostname)}catch{}return e.push("*.supabase.co","*.supabase.in"),e.push("localhost","127.0.0.1","[::1]"),e}var jm=t=>t?(...e)=>t(...e):(...e)=>fetch(...e),Y0=()=>Headers,Lm=t=>t.startsWith("sb_publishable_")||t.startsWith("sb_secret_"),X0="sb_temp_",Am=new Set,Z0=t=>{var e,r;if(!t.startsWith("sb_")||Lm(t)||t.startsWith(X0))return;let n=(e=(r=t.match(/^sb_[a-zA-Z0-9]+_/))===null||r===void 0?void 0:r[0])!==null&&e!==void 0?e:"unknown";Am.has(n)||(Am.add(n),console.warn("@supabase/supabase-js: Unrecognized Supabase API key format. The client will proceed and send this key as-is; if you see authentication errors you may need to upgrade @supabase/supabase-js to a version that recognizes this key type."))},mc=(t,e,r,n,s,i)=>{let o=jm(n),a=Y0(),l=s?.enabled===!0,u=s?.respectSamplingDecision!==!1,d=l?Q0(e):null,f=!(i?.omitApiKeyAsBearer&&Lm(t));return async(h,g)=>{let v=await r(),w=new a(g?.headers);if(w.has("apikey")||w.set("apikey",t),!w.has("Authorization")){let k=v??(f?t:null);k&&w.set("Authorization",`Bearer ${k}`)}if(d){let k=e_(h,d,u);k&&(k.traceparent&&!w.has("traceparent")&&w.set("traceparent",k.traceparent),k.tracestate&&!w.has("tracestate")&&w.set("tracestate",k.tracestate),k.baggage&&!w.has("baggage")&&w.set("baggage",k.baggage))}return o(h,H(H({},g),{},{headers:w}))}},Nm=!1,Pm=!1;function e_(t,e,r){let n=lp();if(!n)return Nm||(Nm=!0,console.warn("@supabase/supabase-js: tracePropagation is enabled but the tracing runtime is not loaded, so trace headers will not be attached. Add `import '@supabase/supabase-js/tracing'` at your application entry point (requires the OpenTelemetry API package to be installed). The CDN/UMD build does not support trace propagation.")),null;if(!G0(typeof t=="string"||t instanceof URL?t:t.url,e))return null;let s=n();if(!s||!s.traceparent){var i;if(!(s==null||(i=s.carrierKeys)===null||i===void 0)&&i.length&&!Pm){Pm=!0;let o=s.carrierKeys.includes("sentry-trace")?" Sentry detected: set `propagateTraceparent: true` in Sentry.init() to emit it.":" Configure your tracing SDK to emit W3C trace context on outgoing requests.";console.warn(`@supabase/supabase-js: tracePropagation is enabled and a tracing SDK is active, but its propagator wrote [${s.carrierKeys.join(", ")}] and no W3C traceparent header, so trace headers will not be attached.`+o)}return null}if(r){let o=K0(s.traceparent);if(o&&!o.isSampled)return{traceparent:s.traceparent}}return s}function Om(t){return typeof t=="boolean"?{enabled:t}:t}function t_(t){return t.endsWith("/")?t:t+"/"}var Im=!1;function r_(t){Im||typeof t!="object"||t===null||!("schema"in t)||t.schema===void 0||(Im=!0,console.warn(`@supabase/supabase-js: The "schema" option must be nested under "db", e.g. createClient(url, key, { db: { schema: 'myschema' } }). A top-level "schema" is ignored and queries go to the default schema.`))}var gc=t=>t.toLowerCase()===yc.toLowerCase(),n_=new Set(["platform","platform-version","platform-architecture","runtime","runtime-version","framework","framework-version","features"]);function s_(t){return t.replace(/[^\x20-\x7e]|[;%]/gu,e=>Array.from(new TextEncoder().encode(e),r=>"%"+r.toString(16).toUpperCase().padStart(2,"0")).join(""))}function i_(t){let e=new Set;for(let r of t.split(";").slice(1)){let n=r.split("=")[0].trim().toLowerCase();n&&e.add(n)}return e}function o_(t,e,r){var n,s;let i=Object.entries(r);if(i.length===0)return t;let o=Object.keys(e??{}).reverse().find(gc),a=Object.keys(t).reverse().find(gc),l=String((n=(s=o!==void 0?e?.[o]:void 0)!==null&&s!==void 0?s:a!==void 0?t[a]:void 0)!==null&&n!==void 0?n:""),u=i_(l);for(let[f,h]of i){if(!/^[A-Za-z0-9_-]+$/.test(f))throw new Error(`Invalid global.clientInfo key "${f}": expected only letters, numbers, underscores or hyphens.`);if(n_.has(f.toLowerCase()))throw new Error(`Invalid global.clientInfo key "${f}": this parameter is reserved by the SDK.`);if(u.has(f.toLowerCase()))throw new Error(`Invalid global.clientInfo key "${f}": the X-Client-Info header already has this parameter.`);if(typeof h!="string"||h.trim()==="")throw new Error(`Invalid global.clientInfo value for "${f}": must be a non-empty string.`);u.add(f.toLowerCase()),l+=`; ${f}=${s_(h.trim())}`}let d={};for(let[f,h]of Object.entries(t))gc(f)||(d[f]=h);return d[yc]=l,d}function a_(t,e){var r,n,s,i,o,a,l;let{db:u,auth:d,realtime:f,global:h}=t,{db:g,auth:v,realtime:w,global:k}=e,p=Om(t.tracePropagation),m=Om(e.tracePropagation),y={db:H(H({},g),u),auth:H(H({},v),d),realtime:H(H({},w),f),storage:{},global:H(H(H({},k),h),{},{headers:o_(H(H({},(r=k?.headers)!==null&&r!==void 0?r:{}),(n=h?.headers)!==null&&n!==void 0?n:{}),h?.headers,(s=h?.clientInfo)!==null&&s!==void 0?s:{})}),tracePropagation:{enabled:(i=(o=p?.enabled)!==null&&o!==void 0?o:m?.enabled)!==null&&i!==void 0?i:!1,respectSamplingDecision:(a=(l=p?.respectSamplingDecision)!==null&&l!==void 0?l:m?.respectSamplingDecision)!==null&&a!==void 0?a:!0},accessToken:async()=>""};return t.accessToken?y.accessToken=t.accessToken:delete y.accessToken,y}function l_(t){let e=t?.trim();if(!e)throw new Error("supabaseUrl is required.");if(!e.match(/^https?:\/\//i))throw new Error("Invalid supabaseUrl: Must be a valid HTTP or HTTPS URL.");try{return new URL(t_(e))}catch{throw Error("Invalid supabaseUrl: Provided URL is malformed.")}}var u_=class extends pc{constructor(t){super(t)}},c_=class{constructor(t,e,r){var n,s;this.supabaseUrl=t,this.supabaseKey=e;let i=l_(t);if(!e)throw new Error("supabaseKey is required.");Z0(e),r_(r),this.realtimeUrl=new URL("realtime/v1",i),this.realtimeUrl.protocol=this.realtimeUrl.protocol.replace("http","ws"),this.authUrl=new URL("auth/v1",i),this.storageUrl=new URL("storage/v1",i),this.functionsUrl=new URL("functions/v1",i);let o=`sb-${i.hostname.split(".")[0]}-auth-token`,a={db:W0,realtime:V0,auth:H(H({},H0),{},{storageKey:o}),global:z0,tracePropagation:q0},l=a_(r??{},a);if(this.settings=l,this.storageKey=(n=l.auth.storageKey)!==null&&n!==void 0?n:"",this.headers=(s=l.global.headers)!==null&&s!==void 0?s:{},l.accessToken)this.accessToken=l.accessToken,this.auth=new Proxy({},{get:(d,f)=>{throw new Error(`@supabase/supabase-js: Supabase Client is configured with the accessToken option, accessing supabase.auth.${String(f)} is not possible`)}});else{var u;this.auth=this._initSupabaseAuthClient((u=l.auth)!==null&&u!==void 0?u:{},this.headers,l.global.fetch)}this.fetch=mc(e,t,this._getSessionToken.bind(this),l.global.fetch,l.tracePropagation),this.functionsFetch=mc(e,t,this._getSessionToken.bind(this),l.global.fetch,l.tracePropagation,{omitApiKeyAsBearer:!0}),this.realtime=this._initRealtimeClient(H({headers:this.headers,accessToken:this._getAccessToken.bind(this),fetch:this.fetch},l.realtime)),this.accessToken&&Promise.resolve(this.accessToken()).then(d=>this.realtime.setAuth(d)).catch(d=>console.warn("Failed to set initial Realtime auth token:",d)),this.rest=new wp(new URL("rest/v1",i).href,{headers:this.headers,schema:l.db.schema,fetch:jm(l.global.fetch),wrapFetch:d=>mc(e,t,this._getSessionToken.bind(this),d,l.tracePropagation),timeout:l.db.timeout,urlLengthLimit:l.db.urlLengthLimit,retry:l.db.retry}),this.storage=new Vp(this.storageUrl.href,this.headers,this.fetch,r?.storage),l.accessToken||this._listenForAuthEvents()}get functions(){return new Ls(this.functionsUrl.href,{headers:this.headers,customFetch:this.functionsFetch})}from(t,e){return this.rest.from(t,e)}schema(t){return this.rest.schema(t)}getOpenApiSpec(){return this.rest.getOpenApiSpec()}rpc(t,e={},r={head:!1,get:!1,count:void 0}){return this.rest.rpc(t,e,r)}channel(t,e={config:{}}){return this.realtime.channel(t,e)}getChannels(){return this.realtime.getChannels()}removeChannel(t){return this.realtime.removeChannel(t)}removeAllChannels(){return this.realtime.removeAllChannels()}async _getSessionToken(){var t=this,e,r;if(t.accessToken)return await t.accessToken();let{data:n}=await t.auth.getSession();return(e=(r=n.session)===null||r===void 0?void 0:r.access_token)!==null&&e!==void 0?e:null}async _getAccessToken(){var t=this,e;return(e=await t._getSessionToken())!==null&&e!==void 0?e:t.supabaseKey}_initSupabaseAuthClient({autoRefreshToken:t,persistSession:e,detectSessionInUrl:r,storage:n,userStorage:s,storageKey:i,flowType:o,lock:a,debug:l,throwOnError:u,experimental:d,lockAcquireTimeout:f,skipAutoInitialize:h},g,v){let w={Authorization:`Bearer ${this.supabaseKey}`,apikey:`${this.supabaseKey}`};return new u_({url:this.authUrl.href,headers:H(H({},w),g),storageKey:i,autoRefreshToken:t,persistSession:e,detectSessionInUrl:r,storage:n,userStorage:s,flowType:o,lock:a,debug:l,throwOnError:u,experimental:d,fetch:v,lockAcquireTimeout:f,skipAutoInitialize:h,hasCustomAuthorizationHeader:Object.keys(this.headers).some(k=>k.toLowerCase()==="authorization")})}_initRealtimeClient(t){return new En(this.realtimeUrl.href,H(H({},t),{},{params:H(H({},{apikey:this.supabaseKey}),t?.params)}))}_listenForAuthEvents(){return this.auth.onAuthStateChange((t,e)=>{this._handleTokenChanged(t,"CLIENT",e?.access_token)})}_handleTokenChanged(t,e,r){(t==="TOKEN_REFRESHED"||t==="SIGNED_IN"||t==="INITIAL_SESSION")&&this.changedAccessToken!==r?(this.changedAccessToken=r,this.realtime.setAuth(r)):t==="SIGNED_OUT"&&(this.realtime.setAuth(),e=="STORAGE"&&this.auth.signOut(),this.changedAccessToken=void 0)}},Um=(t,e,r)=>new c_(t,e,r);

  function d_() {
    if (typeof window < "u" || globalThis.Deno !== void 0) return !1;
    let t = globalThis.process;
    if (!t) return !1;
    let e = t.version;
    if (e == null) return !1;
    let r = e.match(/^v(\d+)\./);
    return r ? parseInt(r[1], 10) <= 20 : !1;
  }
  d_() &&
    console.warn(
      "⚠️  Node.js 20 and below are deprecated and will no longer be supported in future versions of @supabase/supabase-js. Please upgrade to Node.js 22 or later. For more information, visit: https://github.com/orgs/supabase/discussions/45715",
    );
  var vc = "mahammy.supabase.v1";
  function wc() {
    return {
      url: "https://tcxegebyoxpshjosbxow.supabase.co",
      anonKey: "sb_publishable_7b88WmEYH1wFSyFRxcgADQ_qiG7ZUfW",
    };
  }
  function Dm(t) {
    (localStorage.setItem(vc, JSON.stringify(t)), (jn = null));
  }
  function $m() {
    (localStorage.removeItem(vc), (jn = null));
  }
  var jn = null;
  function D() {
    if (jn) return jn;
    let t = wc();
    if (!t) throw new Error("مفيش إعدادات اتصال. افتح صفحة الإعداد الأول.");
    return ((jn = Um(t.url, t.anonKey)), jn);
  }
  function _c(t) {
    return (
      {
        "Invalid login credentials": "الإيميل أو كلمة السر مش مظبوطين.",
        "User already registered": "الإيميل ده متسجل قبل كده. جرّب تدخل بيه.",
        "Email not confirmed":
          "لازم تأكّد الإيميل الأول. بص على صندوق الوارد بتاعك.",
        "Password should be at least 6 characters":
          "كلمة السر 6 حروف على الأقل.",
        "Failed to fetch":
          "مش قادر أوصل للسيرفر. اتأكد من النت ومن إعدادات الاتصال.",
        "Invalid API key": "المفتاح اللي في الإعدادات غلط.",
        "Unable to validate email address: invalid format":
          "الإيميل شكله مش مظبوط. اكتبه زي name@example.com من غير مسافات أو رموز مخفية.",
        "User not found": "الإيميل ده مش متسجل عندنا.",
        "Email rate limit exceeded": "بعتنالك رسايل كتير. استنى شوية وجرّب تاني.",
        "Signups not allowed for this instance":
          "التسجيل مقفول على الموقع ده دلوقتي. كلم صاحب الموقع.",
        "New password should be different from the old password":
          "كلمة السر الجديدة لازم تكون مختلفة عن القديمة.",
        "Signup requires a valid password":
          "كلمة السر مش مقبولة. 6 حروف أو أرقام على الأقل.",
        "Database error saving new user":
          "في مشكلة في حفظ الحساب. كلم صاحب الموقع.",
        "Auth session missing": "الجلسة انتهت. سجّل دخول تاني.",
      }[t] ?? t
    );
  }
  var EMAIL_JUNK = /[\u200B-\u200F\u202A-\u202E\u2060-\u2064\u2066-\u2069\uFEFF\u00A0]/g;
  function cleanEmail(t) {
    return String(t == null ? "" : t)
      .replace(EMAIL_JUNK, "")
      .replace(/\s+/g, "")
      .trim();
  }
  function emailOk(t) {
    return /^[A-Za-z0-9._%+'-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/.test(
      cleanEmail(t),
    );
  }
  function _authMsg(t) {
    var raw = String(t == null ? "" : t).trim();
    if (!raw) return "حصلت مشكلة. جرّب تاني.";
    if (/for security purposes|only request this after/i.test(raw))
      return "استنى شوية قبل ما تحاول تاني.";
    if (/rate limit|too many requests/i.test(raw))
      return "محاولات كتير في وقت قصير. استنى دقيقة وجرّب تاني.";
    if (/invalid format/i.test(raw))
      return "الإيميل شكله مش مظبوط. اكتبه زي name@example.com من غير مسافات أو رموز مخفية.";
    if (/already registered|already been registered/i.test(raw))
      return "الإيميل ده متسجل قبل كده. جرّب تدخل بيه أو استخدم «نسيت كلمة السر».";
    var mapped = _c(raw);
    if (mapped !== raw) return mapped;
    if (/[\u0600-\u06FF]/.test(mapped)) return mapped;
    return "حصلت مشكلة في الحساب. جرّب تاني، ولو كررت، كلم صاحب الموقع.";
  }
  async function Z(t) {
    let { data: e, error: r } = await t;
    if (r) throw new Error(_c(r.message));
    return e;
  }
  async function Fm(t, e, r, n) {
    let { data: s, error: i } = await D().auth.signUp({
      email: t,
      password: e,
      options: { data: { name: r, phone: n } },
    });
    if (i) throw new Error(_authMsg(i.message));
    return !!s.session;
  }
  async function Bm(t, e) {
    let { error: r } = await D().auth.signInWithPassword({
      email: t,
      password: e,
    });
    if (r) throw new Error(_authMsg(r.message));
  }
  async function Mm() {
    await D().auth.signOut();
  }
  async function sendPasswordResetLink(t) {
    let { error: e } = await D().auth.resetPasswordForEmail(String(t).trim(), {
      redirectTo: location.origin + location.pathname,
    });
    if (e) {
      let m = String(e.message || "");
      throw new Error(resetErrMsg(m));
    }
  }
  function resetErrMsg(m) {
    let raw = String(m || "");
    if (/rate limit|too many|429/i.test(raw))
      return "بعتنا لينك قبل كده من شوية. استنى دقيقة وجرّب تاني.";
    if (/for security purposes|only request this after/i.test(raw))
      return "استنى شوية قبل ما تحاول تاني.";
    if (/invalid format|invalid.*email|email.*invalid/i.test(raw))
      return "الإيميل مش مظبوط. اكتبه زي name@example.com.";
    if (/fetch|network|load failed/i.test(raw))
      return "مش قادر أوصل للسيرفر. اتأكد من النت وجرّب تاني.";
    if (/email address not authorized|email_address_not_authorized/i.test(raw))
      return "إرسال الإيميلات مش متفعّل على الموقع لسه. كلم الدعم عشان يفعّلوه — المشكلة مش في حسابك.";
    if (/smtp|sending|error sending/i.test(raw))
      return "الإرسال مش متاح دلوقتي. جرّب تاني بعد شوية، ولو كرر، كلم الدعم.";
    return "مش قادر أبعت اللينك دلوقتي. جرّب تاني بعد شوية.";
  }
  async function zm(t) {
    return (
      (
        await Z(
          D()
            .from("profiles")
            .select("id,name,phone,role,phone_verified,status,status_until,status_reason")
            .eq("id", t)
            .limit(1),
        )
      )[0] ?? null
    );
  }
  async function Ka(t) {
    return Z(
      D()
        .from("tiktok_accounts")
        .select(
          "id,username,following_now,following_baseline,following_checked_at",
        )
        .eq("member_id", t)
        .order("created_at"),
    );
  }
  async function Wm(t) {
    await Z(D().rpc("claim_admin", { p_code: t }));
  }
  async function qm() {
    return Z(
      D()
        .from("task_board2")
        .select("*")
        .eq("status", "open")
        .order("created_at", { ascending: !1 }),
    );
  }
  async function Km(t) {
    var base = "id,task_id,answer,units,reward,status,created_at,tiktok_account_id,tasks(title)";
    try {
      return await Z(
        D()
          .from("submissions")
          .select(base + ",owner_note")
          .eq("member_id", t)
          .order("created_at", { ascending: !1 }),
      );
    } catch (e) {
      return Z(
        D()
          .from("submissions")
          .select(base)
          .eq("member_id", t)
          .order("created_at", { ascending: !1 }),
      );
    }
  }
  async function Gm(t, e) {
    let r = await Z(D().rpc("confirm_task", { p_task_id: t, p_account_id: e })),
      a = Array.isArray(r) ? r[0] : r;
    return a && a.state ? a : { state: "pending", reward: null };
  }
  async function si(t) {
    return (
      (
        await Z(
          D()
            .from("wallets")
            .select("available,pending,escrow,campaign_available")
            .eq("user_id", t)
            .limit(1),
        )
      )[0] ?? { available: 0, pending: 0, escrow: 0, campaign_available: 0 }
    );
  }
  async function Jm(t) {
    return Z(
      D()
        .from("transactions")
        .select("id,kind,amount,note,created_at")
        .eq("user_id", t)
        .order("created_at", { ascending: !1 })
        .limit(40),
    );
  }
  async function Qm(t) {
    var base = "id,amount,method,account,status,created_at";
    try {
      return await Z(
        D()
          .from("withdrawals")
          .select(base + ",owner_note,proof_path")
          .eq("member_id", t)
          .order("created_at", { ascending: !1 }),
      );
    } catch (e) {
      try {
        return await Z(
          D()
            .from("withdrawals")
            .select(base + ",owner_note")
            .eq("member_id", t)
            .order("created_at", { ascending: !1 }),
        );
      } catch (e2) {
        return Z(
          D()
            .from("withdrawals")
            .select(base)
            .eq("member_id", t)
            .order("created_at", { ascending: !1 }),
        );
      }
    }
  }
  async function Ym(t, e, r) {
    return Z(
      D().rpc("request_withdrawal", { p_amount: t, p_method: e, p_account: r }),
    );
  }
  async function myNotifications() {
    return Z(D().rpc("my_notifications", { p_limit: 20 })).catch(function (e) {
      if (isMissingFn(e)) return [];
      throw e;
    });
  }
  async function markNotificationsRead() {
    return Z(D().rpc("mark_notifications_read")).catch(function (e) {
      if (isMissingFn(e)) return 0;
      throw e;
    });
  }
  async function sendBroadcast(title, body) {
    return Z(
      D().rpc("admin_broadcast_notification", {
        p_title: title,
        p_body: body,
      }),
    );
  }
  async function Xm() {
    return Z(D().rpc("my_campaigns"));
  }
  async function Zm(t) {
    return Z(D().rpc("task_submissions", { p_task_id: t }));
  }
  async function eg(t) {
    await Z(
      D().rpc("publish_task", {
        p_title: t.title,
        p_platform: t.platform,
        p_interaction: t.interaction,
        p_quantity: t.quantity,
        p_username: t.username,
        p_brief: t.brief,
        p_steps: t.steps,
        p_proof: t.proof,
      }),
    );
  }
  async function publishLikeTask(t) {
    await Z(
      D().rpc("publish_like_task", {
        p_title: t.title,
        p_platform: t.platform,
        p_quantity: t.quantity,
        p_post_url: t.postUrl,
        p_brief: t.brief,
        p_steps: t.steps,
        p_proof: t.proof,
      }),
    );
  }
  async function verifyLikeStart(taskId, accountId) {
    return Z(
      D().rpc("verify_like_start", {
        p_task_id: taskId,
        p_account_id: accountId || null,
      }),
    )
      .then(function (r) {
        return Array.isArray(r) ? r[0] : r;
      })
      .catch(function (e) {
        if (isMissingFn(e)) return { needsSql: true };
        throw e;
      });
  }
  async function verifyLikeResult(id) {
    return Z(D().rpc("verify_like_result", { p_id: id }))
      .then(function (r) {
        var v = Array.isArray(r) ? r[0] : r;
        return v || { state: "failed", message: "الفحص مش راجع." };
      })
      .catch(function (e) {
        if (isMissingFn(e))
          return { state: "failed", needsSql: true, message: "" };
        throw e;
      });
  }
  async function confirmLikeTask(taskId, accountId) {
    var r = await Z(
      D().rpc("confirm_like_task", {
        p_task_id: taskId,
        p_account_id: accountId || null,
      }),
    );
    var a = Array.isArray(r) ? r[0] : r;
    return a && a.state ? a : { state: "pending", reward: null };
  }
  async function tg(t, e, r) {
    let n = await Z(
      D().rpc("quote_price", {
        p_platform: t,
        p_interaction: e,
        p_quantity: r,
      }),
    );
    return Number(n ?? 0);
  }
  async function rg(t, e, r, n) {
    await Z(
      D().rpc("admin_credit", {
        p_user: t,
        p_amount: e,
        p_bucket: r,
        p_note: n,
      }),
    );
  }
  async function ng(t, e, r, n) {
    await Z(
      D().rpc("admin_debit", {
        p_user: t,
        p_amount: e,
        p_bucket: r,
        p_note: n,
      }),
    );
  }
  async function sg() {
    return Z(D().rpc("admin_submissions")).then(newestFirst);
  }
  async function og() {
    return Z(D().rpc("admin_withdrawals")).then(newestFirst);
  }
  function decideWithdrawalProof(t, e, r, proof) {
    // A paid withdrawal must carry an uploaded proof image. The database
    // must independently validate the Storage object before marking it paid.
    if (e && !String(proof || "").trim()) {
      return Promise.reject(new Error("لازم ترفع صورة إثبات التحويل قبل تأكيد دفع طلب السحب."));
    }
    // Fail closed: never fall back to a legacy decision RPC.
    return Z(
      D().rpc("admin_decide_withdrawal", {
        p_withdrawal_id: t,
        p_approve: !!e,
        p_note: r || null,
        p_proof: proof || null,
      }),
    );
  }
  function decideWithdrawalNote(t, e, r) {
    // The proof-capable admin RPC is required for every withdrawal decision.
    // Missing RPC/signature errors must stop the action, not downgrade it.
    return decideWithdrawalProof(t, e, r, null);
  }
  function reviewSubmissionNote(t, e, r) {
    // Fail closed: legacy review_submission does not carry the review note
    // and may not enforce the current verification workflow.
    return Z(
      D().rpc("admin_review_submission", {
        p_submission_id: t,
        p_approve: !!e,
        p_note: r || null
      })
    );
  }
  function markSubmissionManualReview(t, note) {
    return Z(
      D().rpc("mark_submission_manual_review", {
        p_submission_id: t,
        p_note: note || "الطلب يحتاج مراجعة يدوية قبل اتخاذ قرار"
      })
    );
  }
  async function lg() {
    return (await Z(D().rpc("platform_revenue")))[0] ?? null;
  }
  async function kc() {
    return Z(D().rpc("admin_accounts"));
  }
  function O(t) {
    let e = Number.isFinite(t) ? t : 0;
    return `${(Math.round((e + Number.EPSILON) * 100) / 100)
      .toFixed(2)
      .replace(/\.00$/, "")
      .replace(/(\.\d)0$/, "$1")} ج.م`;
  }
  function Ln(t) {
    let r = t
      .replace(/[٠-٩]/g, (o) => String("٠١٢٣٤٥٦٧٨٩".indexOf(o)))
      .replace(/[^\d.]/g, "");
    if (!r) return 0;
    let n = r.split(".")[0],
      s = r.split(".").slice(1).join(""),
      i = Number(s ? `${n}.${s}` : n);
    return Number.isFinite(i)
      ? Math.round((i + Number.EPSILON) * 100) / 100
      : 0;
  }
  var h_ = [
    "يناير",
    "فبراير",
    "مارس",
    "أبريل",
    "مايو",
    "يونيو",
    "يوليو",
    "أغسطس",
    "سبتمبر",
    "أكتوبر",
    "نوفمبر",
    "ديسمبر",
  ];
  function or(t) {
    let e = new Date(t);
    return Number.isNaN(e.getTime())
      ? ""
      : `${e.getDate()} ${h_[e.getMonth()]}`;
  }
  function Un(t) {
    return t === "admin" ? "صاحب الموقع" : t === "advertiser" ? "معلن" : "عضو";
  }
  function ug(t) {
    return t === "approved"
      ? "اتقبلت"
      : t === "rejected"
        ? "اترفضت"
        : "مستنية التأكيد";
  }
  function cg(t) {
    return t === "paid" ? "اتحوّل" : t === "rejected" ? "اترفض" : "قيد التحويل";
  }
  var Sc = [
    { value: "vodafone", label: "فودافون كاش" },
    { value: "instapay", label: "إنستاباي" },
    { value: "bank", label: "تحويل بنكي" },
  ];
  function aa(t) {
    return Sc.find((e) => e.value === t)?.label ?? t;
  }
  async function dg() {
    let { data: t, error: e } = await D()
      .from("site_settings")
      .select("key, value");
    if (e) throw new Error(e.message);
    let r = {};
    for (let n of t ?? []) r[n.key] = n.value;
    return r;
  }
  async function hg(t) {
    if (t.length === 0) return;
    let { error: e } = await D()
      .from("site_settings")
      .upsert(
        t.map((r) => ({ key: r.key, value: r.value })),
        { onConflict: "key" },
      );
    if (e) throw new Error(e.message);
  }
  var B = {
    name: "تريند",
    tagline: "مهام بفلوس",
    colors: {
      primary: "#38bdf8",
      primaryDeep: "#0ea5e9",
      primarySoft: "rgba(56, 189, 248, 0.12)",
      page: "#fbfdff",
      surface: "#ffffff",
      raised: "#f1f6fa",
      ink: "#16232b",
      inkSoft: "rgba(22, 35, 43, 0.68)",
      inkFaint: "rgba(22, 35, 43, 0.45)",
      hairline: "rgba(22, 35, 43, 0.1)",
      success: "#12a594",
      successSoft: "rgba(18, 165, 148, 0.12)",
      danger: "#e5484d",
      dangerSoft: "rgba(229, 72, 77, 0.12)",
    },
    accents: {
      tiktok: "#00c2cb",
      instagram: "#e1306c",
      facebook: "#1877f2",
      x: "#1f2933",
      youtube: "#ff3b30",
    },
    fonts: {
      display: "'Amiri', 'Noto Naskh Arabic', serif",
      text: "'Cairo', system-ui, -apple-system, 'Segoe UI', sans-serif",
    },
  };
  function fg(t) {
    return t === "تصوير"
      ? "instagram"
      : t === "تقييم"
        ? "youtube"
        : t === "مونتاج"
          ? "tiktok"
          : t === "تفاعل"
            ? "facebook"
            : "x";
  }
  function pg() {
    let t = document.documentElement,
      e = (r, n) => t.style.setProperty(r, n);
    (e("--brand-primary", B.colors.primary),
      e("--brand-primary-deep", B.colors.primaryDeep),
      e("--brand-primary-soft", B.colors.primarySoft),
      e("--ds-page", B.colors.page),
      e("--ds-background-1", B.colors.surface),
      e("--ds-raised", B.colors.raised),
      e("--ds-ink", B.colors.ink),
      e("--ds-ink-2", B.colors.inkSoft),
      e("--ds-ink-3", B.colors.inkFaint),
      e("--ds-hairline", B.colors.hairline),
      e("--ds-teal", B.colors.success),
      e("--ds-red", B.colors.danger),
      e("--ds-success-wash", B.colors.successSoft),
      e("--ds-danger-wash", B.colors.dangerSoft),
      e("--ds-font-display", B.fonts.display),
      e("--ds-font-text", B.fonts.text),
      e("--accent-tiktok", B.accents.tiktok),
      e("--accent-instagram", B.accents.instagram),
      e("--accent-facebook", B.accents.facebook),
      e("--accent-x", B.accents.x),
      e("--accent-youtube", B.accents.youtube),
      (document.title = `${B.name} — ${B.tagline}`));
  }
  var jr = [
      { id: "tiktok", label: "تيك توك", accent: "tiktok" },
      { id: "facebook", label: "فيسبوك", accent: "facebook" },
      { id: "instagram", label: "إنستجرام", accent: "instagram" },
      { id: "x", label: "X", accent: "x" },
    ],
    Lr = [
      { id: "follow", label: "متابعة", plural: "متابعات" },
      { id: "like", label: "لايك", plural: "لايكات" },
    ],
    Dn = { withdrawMin: "50", withdrawFee: "8" },
    ua = (t, e) => `rate_${t}_${e}`,
    bc = jr.flatMap((t) =>
      Lr.map((e) => ({ key: ua(t.id, e.id), platform: t, interaction: e })),
    ),
    mg = (t) => jr.find((e) => e.id === t)?.label ?? t,
    gg = (t) => jr.find((e) => e.id === t)?.accent ?? "x",
    ii = (t) => Lr.find((e) => e.id === t)?.label ?? t,
    Ec = (t) => Lr.find((e) => e.id === t)?.plural ?? t;
  function Zu(t, e) {
    let r = String(e == null ? "" : e)
      .replace(/^@+/, "")
      .trim();
    if (!r) return "";
    let n = encodeURIComponent(r);
    return t === "tiktok"
      ? `https://www.tiktok.com/@${n}`
      : t === "instagram"
        ? `https://www.instagram.com/${n}/`
        : t === "facebook"
          ? `https://www.facebook.com/${n}`
          : t === "x"
            ? `https://x.com/${n}`
            : "";
  }
  function Zcopy2(t) {
    try {
      let e = document.createElement("textarea");
      e.value = t;
      e.setAttribute("readonly", "");
      e.style.position = "fixed";
      e.style.top = "-1000px";
      e.style.opacity = "0";
      document.body.appendChild(e);
      e.select();
      e.setSelectionRange(0, t.length);
      let r = document.execCommand("copy");
      document.body.removeChild(e);
      return !!r;
    } catch (n) {
      return !1;
    }
  }
  function Zcopy(t) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText)
        return navigator.clipboard.writeText(t).then(
          () => !0,
          () => Zcopy2(t),
        );
    } catch (e) {}
    return Promise.resolve(Zcopy2(t));
  }
  function la(t) {
    return Number.isFinite(t)
      ? Math.round((t + Number.EPSILON) * 100) / 100
      : 0;
  }
  function $n(t, e, r) {
    let s = (t[e] ?? "").trim().replace(/[^\d.]/g, "");
    if (!s) return Number(r);
    let i = Number(s);
    return Number.isFinite(i) ? i : Number(r);
  }
  function yg(t, e) {
    let r = la((t * e) / 100);
    return { fee: r, net: la(t - r) };
  }
  var Fn = [
      {
        key: "verify_target",
        label: "حساب التحقق على تيك توك",
        hint: "الأعضاء بيعملوا متابعة للحساب ده عشان يتأكدوا. اكتب الاسم بالظبط من غير @.",
        fallback: "sayed..khaled74",
      },
      {
        key: "tagline",
        label: "السطر اللي تحت الاسم",
        hint: "بيظهر تحت \xABتريند\xBB في أول الموقع.",
        fallback: "مهام بفلوس",
      },
      {
        key: "intro",
        label: "نص البداية قبل الدخول",
        hint: "الفقرة اللي فوق شاشة الدخول / حساب جديد.",
        fallback:
          "موقع مهام صغير: كل حساب ينفّذ مهام ويستلم أرباح، وينشر حملات من رصيد الحملات. الأرباح بس هي اللي بتنسحب.",
        multiline: !0,
      },
            { key: "tab_home", label: "اسم تاب المهام", fallback: "المهام" },
      { key: "tab_campaigns", label: "اسم تاب حملاتي", fallback: "حملاتي" },
      { key: "tab_new", label: "اسم تاب مهمة جديدة", fallback: "مهمة جديدة" },
      { key: "tab_wallet", label: "اسم تاب المحفظة", fallback: "المحفظة" },
      {
        key: "tab_withdraw",
        label: "اسم تاب السحب (للعضو)",
        fallback: "السحب",
      },
      {
        key: "tab_withdraw_admin",
        label: "اسم تاب السحب (لصاحب الموقع)",
        fallback: "سحب رصيدي",
      },
      { key: "tab_review", label: "اسم تاب المراجعة", fallback: "المراجعة" },
      {
        key: "tab_withdrawals",
        label: "اسم تاب طلبات السحب",
        fallback: "طلبات السحب",
      },
      { key: "tab_balances", label: "اسم تاب الأرصدة", fallback: "الأرصدة" },
      { key: "tab_accounts", label: "اسم تاب الحسابات", fallback: "الحسابات" },
    ],
    p_ = {
      ...Object.fromEntries(Fn.map((t) => [t.key, t.fallback])),
      withdraw_min: Dn.withdrawMin,
      withdraw_fee_pct: Dn.withdrawFee,
    };
  function oi(t, e) {
    let r = t[e];
    return typeof r == "string" && r.trim().length > 0 ? r : (p_[e] ?? "");
  }
  var c = Ur(ai());
  function ae({
    children: t,
    onClick: e,
    variant: r = "primary",
    disabled: n,
    type: s = "button",
    compact: i,
  }) {
    return (0, c.jsx)("button", {
      type: s,
      className: `file-button${i ? " is-compact" : ""}`,
      "data-variant": r,
      onClick: e,
      disabled: n,
      children: t,
    });
  }
  function F({ label: t, children: e }) {
    return (0, c.jsxs)("label", {
      className: "mh-field",
      children: [(0, c.jsx)("span", { className: "mh-label", children: t }), e],
    });
  }
  function da({ label: t, options: e, value: r, onChange: n }) {
    return (0, c.jsxs)("div", {
      className: "mh-choice",
      children: [
        (0, c.jsx)("span", { className: "mh-label", children: t }),
        (0, c.jsx)("div", {
          className: "mh-choice-row",
          role: "group",
          "aria-label": t,
          children: e.map((s) =>
            (0, c.jsx)(
              "button",
              {
                type: "button",
                className: "mh-choice-btn",
                "aria-pressed": s.value === r,
                disabled: !!s.disabled,
                "aria-disabled": s.disabled ? "true" : null,
                style: s.disabled ? { opacity: 0.55, cursor: "not-allowed" } : null,
                onClick: () => {
                  if (s.disabled) return;
                  n(s.value);
                },
                children: s.disabled
                  ? (0, c.jsxs)(c.Fragment, {
                      children: [
                        s.label,
                        (0, c.jsx)("span", {
                          className: "tr-chip",
                          style: { marginInlineStart: "6px" },
                          children: SOON_TEXT,
                        }),
                      ],
                    })
                  : s.label,
              },
              s.value,
            ),
          ),
        }),
      ],
    });
  }
  function Bn({ title: t, children: e }) {
    return (0, c.jsxs)("div", {
      className: "mh-callout",
      children: [
        (0, c.jsx)("strong", { children: t }),
        (0, c.jsx)("p", { className: "mh-body", children: e }),
      ],
    });
  }
  function li({ status: t }) {
    return (0, c.jsx)("span", {
      className: `mh-badge mh-badge-${t}`,
      children: ug(t),
    });
  }
  function kg({ status: t }) {
    return (0, c.jsx)("span", {
      className: `mh-badge mh-badge-${t}`,
      children: cg(t),
    });
  }
  function ar() {
    return (0, c.jsx)("p", {
      className: "mh-lead",
      children: "بنجيب البيانات…",
    });
  }
  function ce({ message: t }) {
    return t ? (0, c.jsx)("p", { className: "mh-error", children: t }) : null;
  }
  function k_({ onDone: t }) {
    let [e, r] = E.default.useState(""),
      [n, s] = E.default.useState(""),
      [i, o] = E.default.useState("");
    return (0, c.jsx)(c.Fragment, {
      children: (0, c.jsxs)("div", {
        className: "mh-panel",
        children: [
          (0, c.jsx)("span", { className: "mh-k", children: "إعداد الاتصال" }),
          (0, c.jsx)("p", {
            className: "mh-body",
            children:
              "الموقع ده بيتكلم مع قاعدة البيانات بتاعتك على Supabase. هات الرابط والمفتاح من مشروعك والصقهم هنا مرة واحدة، وبيتحفظوا على الجهاز ده بس.",
          }),
          (0, c.jsx)(F, {
            label: "Project URL",
            children: (0, c.jsx)("input", {
              className: "mh-input",
              dir: "ltr",
              value: e,
              onChange: (l) => r(l.target.value),
              placeholder: "https://xxxx.supabase.co",
            }),
          }),
          (0, c.jsx)(F, {
            label: "anon public key",
            children: (0, c.jsx)("input", {
              className: "mh-input",
              dir: "ltr",
              value: n,
              onChange: (l) => s(l.target.value),
              placeholder: "eyJhbGciOi...",
            }),
          }),
          (0, c.jsx)(ce, { message: i }),
          (0, c.jsx)("div", {
            className: "mh-cta",
            children: (0, c.jsx)(ae, {
              onClick: () => {
                let l = e.trim().replace(/\/+$/, ""),
                  u = n.trim();
                if (!/^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(l)) {
                  o("الرابط لازم يبقى شكله https://xxxx.supabase.co");
                  return;
                }
                if (u.length < 40) {
                  o("المفتاح ده شكله مش كامل. انسخه كله من صفحة API.");
                  return;
                }
                (Dm({ url: l, anonKey: u }), t());
              },
              children: "احفظ وابدأ",
            }),
          }),
          (0, c.jsx)("p", {
            className: "mh-hint",
            children:
              "المفتاح ده مفتاح عام (public) ومش سر. ماتحطش هنا مفتاح service_role أبدًا.",
          }),
        ],
      }),
    });
  }
  function ResetPasswordPanel({ onDone: t }) {
    let [e, r] = E.default.useState(""),
      [n, s] = E.default.useState(""),
      [i, o] = E.default.useState(""),
      [a, l] = E.default.useState(""),
      [u, d] = E.default.useState(!1),
      f = async () => {
        l("");
        if (e.length < 6) return l("كلمة السر 6 حروف أو أرقام على الأقل.");
        if (e !== n) return l("كلمتين السر مش زي بعض.");
        d(!0);
        try {
          let { error: g } = await D().auth.updateUser({ password: e });
          if (g) throw new Error(_authMsg(g.message));
          o("اتغيرت كلمة السر ✓");
          t();
        } catch (g) {
          l(g.message);
        } finally {
          d(!1);
        }
      };
    return (0, c.jsxs)("div", {
      className: "mh-panel",
      children: [
        (0, c.jsx)("span", { className: "mh-k", children: "كلمة سر جديدة" }),
        (0, c.jsx)("p", {
          className: "mh-hint",
          children: "اكتب كلمة السر الجديدة مرتين. 6 حروف أو أرقام على الأقل.",
        }),
        (0, c.jsx)(F, {
          label: "كلمة السر الجديدة",
          children: (0, c.jsx)("input", {
            className: "mh-input",
            dir: "ltr",
            type: "password",
            autoComplete: "new-password",
            value: e,
            onChange: (_) => r(_.target.value),
            placeholder: "••••••",
          }),
        }),
        (0, c.jsx)(F, {
          label: "تأكيد كلمة السر",
          children: (0, c.jsx)("input", {
            className: "mh-input",
            dir: "ltr",
            type: "password",
            autoComplete: "new-password",
            value: n,
            onChange: (_) => s(_.target.value),
            placeholder: "••••••",
          }),
        }),
        (0, c.jsx)(ce, { message: a }),
        i ? (0, c.jsx)("p", { className: "tr-ok", children: i }) : null,
        (0, c.jsx)("div", {
          className: "mh-cta",
          children: (0, c.jsx)(ae, {
            onClick: f,
            disabled: u,
            children: u ? "بنحفظ…" : "احفظ كلمة السر",
          }),
        }),
      ],
    });
  }
  function S_({ onSignedIn: t }) {
    let [e, r] = E.default.useState("in"),
      [n, s] = E.default.useState(""),
      [i, o] = E.default.useState(""),
      [a, l] = E.default.useState(""),
      [u, d] = E.default.useState(""),
      [f, h] = E.default.useState(""),
      [g, v] = E.default.useState(""),
      [w, k] = E.default.useState(!1),
      p = async (_) => {
        (k(!0), h(""), v(""));
        try {
          (await _()) !== !1 && t();
        } catch (S) {
          h(S.message);
        } finally {
          k(!1);
        }
      };
    return (0, c.jsxs)(c.Fragment, {
      children: [
        (0, c.jsxs)("div", {
          className: "mh-auth-switch",
          role: "tablist",
          children: [
            (0, c.jsx)("button", {
              type: "button",
              "aria-pressed": e === "in",
              onClick: () => r("in"),
              children: "دخول",
            }),
            (0, c.jsx)("button", {
              type: "button",
              "aria-pressed": e === "up",
              onClick: () => r("up"),
              children: "حساب جديد",
            }),
          ],
        }),
        e === "in"
          ? (0, c.jsxs)("div", {
              className: "mh-panel",
              children: [
                (0, c.jsx)(F, {
                  label: "الإيميل",
                  children: (0, c.jsx)("input", {
                    className: "mh-input",
                    dir: "ltr",
                    type: "email",
                    autoComplete: "username",
                    value: n,
                    onChange: (_) => s(_.target.value),
                    placeholder: "you@example.com",
                  }),
                }),
                (0, c.jsx)(F, {
                  label: "كلمة السر",
                  children: (0, c.jsx)("input", {
                    className: "mh-input",
                    dir: "ltr",
                    type: "password",
                    autoComplete: "current-password",
                    value: i,
                    onChange: (_) => o(_.target.value),
                    placeholder: "••••••",
                  }),
                }),
                (0, c.jsx)(ce, { message: f }),
                (0, c.jsx)("div", {
                  className: "mh-cta",
                  children: (0, c.jsx)(ae, {
                    onClick: () =>
                      p(async () => {
                        var em = cleanEmail(n);
                        if (!emailOk(em))
                          throw new Error(
                            "الإيميل مش مظبوط. اكتبه زي name@example.com من غير مسافات أو رموز مخفية.",
                          );
                        s(em);
                        await Bm(em, i);
                      }),
                    disabled: w,
                    children: w ? "لحظة…" : "دخول",
                  }),
                }),
                (0, c.jsx)("div", {
                  className: "mh-actions",
                  children: (0, c.jsx)(ae, {
                    variant: "secondary",
                    compact: !0,
                    onClick: () => r("reset"),
                    children: "نسيت كلمة السر؟",
                  }),
                }),
              ],
            })
          : e === "reset"
            ? (0, c.jsxs)("div", {
                className: "mh-panel",
                children: [
                  (0, c.jsx)("p", {
                    className: "mh-hint",
                    children:
                      "اكتب إيميل حسابك، وهنبعتلك عليه لينك تعمل بيه كلمة سر جديدة.",
                  }),
                  (0, c.jsx)(F, {
                    label: "الإيميل",
                    children: (0, c.jsx)("input", {
                      className: "mh-input",
                      dir: "ltr",
                      type: "email",
                      autoComplete: "username",
                      value: n,
                      onChange: (_) => s(_.target.value),
                      placeholder: "you@example.com",
                    }),
                  }),
                  (0, c.jsx)(ce, { message: f }),
                  g ? (0, c.jsx)(Bn, { title: "بعتنالك لينك على الإيميل", children: g }) : null,
                  (0, c.jsx)("div", {
                    className: "mh-cta",
                    children: (0, c.jsx)(ae, {
                      onClick: () =>
                        p(async () => {
                          var em = cleanEmail(n);
                          if (!emailOk(em))
                            throw new Error(
                              "الإيميل مش مظبوط. اكتبه زي name@example.com من غير مسافات أو رموز مخفية.",
                            );
                          s(em);
                          await sendPasswordResetLink(em);
                          v(
                            "بعتنالك لينك على الإيميل. افتحه من نفس الجهاز واكتب كلمة السر الجديدة. لو مالقيتوش، شوف الـSpam واتأكد إن الإيميل ده هو اللي سجلت بيه.",
                          );
                          return !1;
                        }),
                      disabled: w,
                      children: w ? "لحظة…" : "ابعت لينك إعادة التعيين",
                    }),
                  }),
                  (0, c.jsx)("div", {
                    className: "mh-actions",
                    children: (0, c.jsx)(ae, {
                      variant: "secondary",
                      compact: !0,
                      onClick: () => r("in"),
                      children: "رجوع للدخول",
                    }),
                  }),
                ],
              })
            : (0, c.jsxs)("div", {
              className: "mh-panel",
              children: [
                (0, c.jsx)(F, {
                  label: "الاسم",
                  children: (0, c.jsx)("input", {
                    className: "mh-input",
                    value: a,
                    onChange: (_) => l(_.target.value),
                    placeholder: "اسمك",
                  }),
                }),
                (0, c.jsx)(F, {
                  label: "الإيميل",
                  children: (0, c.jsx)("input", {
                    className: "mh-input",
                    dir: "ltr",
                    type: "email",
                    value: n,
                    onChange: (_) => s(_.target.value),
                    placeholder: "you@example.com",
                  }),
                }),
                (0, c.jsx)(F, {
                  label: "رقم الموبايل (اختياري)",
                  children: (0, c.jsx)("input", {
                    className: "mh-input",
                    dir: "ltr",
                    inputMode: "tel",
                    value: u,
                    onChange: (_) => d(_.target.value),
                    placeholder: "01xxxxxxxxx",
                  }),
                }),
                (0, c.jsx)(F, {
                  label: "كلمة السر",
                  children: (0, c.jsx)("input", {
                    className: "mh-input",
                    dir: "ltr",
                    type: "password",
                    value: i,
                    onChange: (_) => o(_.target.value),
                    placeholder: "6 حروف أو أرقام",
                  }),
                }),
                (0, c.jsx)("p", {
                  className: "mh-hint",
                  children:
                    "حساب واحد بس: تنفّذ مهام وتستلم أرباح، وتنشر حملات من رصيد الحملات. الأرباح بس هي اللي بتنسحب.",
                }),
                g
                  ? (0, c.jsx)(Bn, { title: "اتعمل الحساب", children: g })
                  : null,
                (0, c.jsx)(ce, { message: f }),
                (0, c.jsx)("div", {
                  className: "mh-cta",
                  children: (0, c.jsx)(ae, {
                    onClick: () =>
                      p(async () => {
                        if (a.trim().length < 2) throw new Error("اكتب اسمك.");
                        var em = cleanEmail(n);
                        if (!emailOk(em))
                          throw new Error(
                            "الإيميل مش مظبوط. اكتبه زي name@example.com من غير مسافات أو رموز مخفية.",
                          );
                        s(em);
                        if (i.length < 6)
                          throw new Error(
                            "كلمة السر 6 حروف أو أرقام على الأقل.",
                          );
                        if (!(await Fm(em, i, a.trim(), u.trim())))
                          return (
                            v(
                              "بعتنالك رسالة تأكيد على " +
                                em +
                                ". افتحها ودوس على اللينك، وبعدها ارجع هنا ودوس \xABدخول\xBB. لو مالقيتها، شوف الـSpam أو اطلب من صاحب الموقع يأكّد الحساب.",
                            ),
                            !1
                          );
                      }),
                    disabled: w,
                    children: w ? "لحظة…" : "اعمل الحساب",
                  }),
                }),
              ],
            }),
      ],
    });
  }
  function ha({ task: t }) {
    let e = t.platform
        ? `${mg(t.platform)} \xB7 ${ii(t.interaction ?? "")}`
        : t.category,
      r = t.platform ? gg(t.platform) : fg(t.category);
    return (0, c.jsxs)("div", {
      className: "mh-task-top",
      children: [
        (0, c.jsx)("span", {
          className: "mh-chip",
          "data-accent": r,
          children: e,
        }),
        (0, c.jsxs)("span", {
          className: "mh-money",
          children: [
            O(t.reward),
            t.platform
              ? (0, c.jsxs)("span", {
                  className: "mh-meta",
                  children: [" / ", ii(t.interaction ?? "")],
                })
              : null,
          ],
        }),
      ],
    });
  }
  function fa({ task: t }) {
    return t.slots_left <= 0
      ? (0, c.jsx)("span", { className: "mh-meta", children: "اكتملت" })
      : (0, c.jsxs)("span", {
          className: "mh-meta",
          children: ["فاضل ", t.slots_left, " من ", t.slots],
        });
  }

/* كود الإحالة اللي بييجي في اللينك (?ref=XXXX) بنحفظه لحد ما الحساب يتعمل */
try {
  var _ref = String(location.search || "").match(/[?&]ref=([A-Za-z0-9]{4,16})/);
  if (_ref) localStorage.setItem("trend.ref.v1", _ref[1].toUpperCase());
} catch (e) {}

/* ============================================================
   تريند — الشكل الجديد
   قائمة جانبية على اليمين، كل قسم في صفحة لوحده،
   إشعارات على الشمال، وضع ليلي/نهاري، وزرار إعدادات في كل صفحة لصاحب الموقع.
   ============================================================ */

var React = E.default;
var h = React.createElement;
var useState = React.useState;
var useEffect = React.useEffect;
var useCallback = React.useCallback;

/* ---------- الوضع الليلي / النهاري ---------- */
var THEME_KEY = "trend.theme.v1";

function readTheme() {
  try {
    var t = localStorage.getItem(THEME_KEY);
    return t === "light" ? "light" : "dark";
  } catch (e) {
    return "dark";
  }
}

function applyTheme(mode) {
  var root = document.documentElement;
  var dark = mode === "dark";
  var set = function (k, v) {
    root.style.setProperty(k, v);
  };
  root.setAttribute("data-theme", dark ? "dark" : "light");
  set("--ds-page", dark ? "#0B1220" : "#F7F8FA");
  set("--ds-background-1", dark ? "#111A2E" : "#FFFFFF");
  set("--ds-raised", dark ? "#16203a" : "#F1F3F7");
  set("--ds-ink", dark ? "#F2F5FA" : "#101828");
  set("--ds-ink-2", dark ? "#94A3B8" : "#667085");
  set("--ds-ink-3", dark ? "rgba(148,163,184,0.75)" : "#98A2B3");
  set("--ds-hairline", dark ? "#1E2A44" : "#E4E7EC");
  set("--ds-hover", dark ? "rgba(59,130,246,0.10)" : "rgba(16,24,40,0.04)");
  set("--ds-teal", dark ? "#22C55E" : "#12B76A");
  set("--ds-red", dark ? "#F04438" : "#D92D20");
  set("--ds-pending", dark ? "#F59E0B" : "#F79009");
  set("--ds-success-wash", dark ? "rgba(34,197,94,0.14)" : "rgba(18,183,106,0.12)");
  set("--ds-danger-wash", dark ? "rgba(240,68,56,0.14)" : "rgba(217,45,32,0.10)");
  set("--ds-pending-wash", dark ? "rgba(245,158,11,0.14)" : "rgba(247,144,9,0.12)");
  set("--brand-primary", dark ? "#3B82F6" : "#1E88E5");
  set("--brand-primary-deep", dark ? "#60A5FA" : "#1E88E5");
  set("--brand-primary-soft", dark ? "rgba(59,130,246,0.18)" : "rgba(30,136,229,0.10)");
  set("--accent-x", dark ? "#CBD5E1" : "#1f2933");
  try {
    localStorage.setItem(THEME_KEY, dark ? "dark" : "light");
  } catch (e) {}
}

/* ---------- التوجيه: كل قسم صفحة لوحده ---------- */
function readRoute() {
  var raw = String(location.hash || "").replace(/^#\/?/, "");
  var parts = raw.split("/");
  return { page: parts[0] || "home", arg: parts[1] || null };
}

function go(page, arg) {
  var next = "#/" + page + (arg ? "/" + arg : "");
  if (location.hash === next) return;
  location.hash = next;
}

function useRoute() {
  var s = useState(readRoute());
  var route = s[0];
  var set = s[1];
  useEffect(function () {
    var on = function () {
      set(readRoute());
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", on);
    return function () {
      window.removeEventListener("hashchange", on);
    };
  }, []);
  return route;
}

/* ---------- قراءة/كتابة: دوال إضافية ---------- */
function isMissingFn(e) {
  var m = String((e && e.message) || e || "");
  return /PGRST202|PGRST205|42P01|Could not find the function|Could not find the table|does not exist/i.test(m);
}

function accountsOf(memberId) {
  return Z(
    D()
      .from("tiktok_accounts")
      .select("*")
      .eq("member_id", memberId)
      .order("created_at")
  ).then(function (rows) {
    return (rows || []).map(function (r) {
      if (!r.platform) r.platform = "tiktok";
      return r;
    });
  });
}

async function accountAdd(username, platform) {
  try {
    await Z(D().rpc("add_account", { p_username: username, p_platform: platform }));
    return { ok: true };
  } catch (e) {
    if (isMissingFn(e)) {
      if (platform === "tiktok") {
        await Z(D().rpc("add_tiktok_account", { p_username: username }));
        return { ok: true, legacy: true };
      }
      return {
        ok: false,
        needsSql: true,
        message:
          "ربط حسابات إنستجرام وX مش متاح دلوقتي. تيك توك شغال."
      };
    }
    throw e;
  }
}

async function accountRemove(id) {
  try {
    await Z(D().rpc("remove_account", { p_account_id: id }));
    return { ok: true };
  } catch (e) {
    if (isMissingFn(e)) {
      await Z(D().rpc("remove_tiktok_account", { p_account_id: id }));
      return { ok: true, legacy: true };
    }
    throw e;
  }
}

async function transferToCampaign(amount) {
  try {
    await Z(D().rpc("transfer_to_campaign", { p_amount: amount }));
    return { ok: true };
  } catch (e) {
    if (isMissingFn(e)) {
      return {
        ok: false,
        needsSql: true,
        message: "التحويل بين الأرصدة مش متاح دلوقتي. جرّب تاني بعد شوية."
      };
    }
    throw e;
  }
}

/* ---------- snapshot يومي لعدد المتابعات ---------- */
function followingSnapshot(accountId) {
  if (!accountId) return Promise.resolve(null);
  return Z(D().rpc("following_snapshot", { p_account_id: accountId })).catch(function () {
    return null;
  });
}

function followingDailyIncrease() {
  return Z(D().rpc("following_daily_increase"))
    .then(function (r) {
      var v = Array.isArray(r) ? r[0] : r;
      if (!v) return null;
      return {
        days: Number(v.days || 0),
        daily_sum: Number(v.daily_sum || 0),
        net_increase: Number(v.net_increase || 0),
        current_total: Number(v.current_total || 0),
        first_total: Number(v.first_total || 0),
      };
    })
    .catch(function () {
      return null;
    });
}

/* ---------- فحص وقت السحب: زيادة المتابعات مقابل مهام المتابعة المقبولة ---------- */
async function followAudit(memberId) {
  var out = { ok: true, accepted: 0, increase: 0, missing: 0 };
  var accts = await accountsOf(memberId).catch(function () {
    return [];
  });
  var subs = await Km(memberId).catch(function () {
    return [];
  });
  var done = (subs || []).filter(function (x) {
    return x && x.status === "approved";
  });
  if (!done.length) return out;
  var ids = [];
  for (var i = 0; i < done.length; i++) {
    var tid = done[i].task_id;
    if (tid && ids.indexOf(tid) < 0) ids.push(tid);
  }
  var rows = [];
  if (ids.length) {
    try {
      rows = await Z(D().from("tasks").select("id,platform,interaction").in("id", ids));
    } catch (e) {
      rows = [];
    }
  }
  var byId = {};
  (rows || []).forEach(function (r) {
    byId[r.id] = r;
  });
  var accepted = 0;
  done.forEach(function (x) {
    var t = byId[x.task_id] || {};
    var platform = t.platform || "tiktok";
    var interaction = t.interaction || "follow";
    if (platform === "tiktok" && interaction === "follow") {
      accepted += Math.max(1, Number(x.units || 1));
    }
  });
  out.accepted = accepted;
  if (!accepted) return out;
  var daily = await followingDailyIncrease();
  if (daily && daily.days > 0) {
    out.days = daily.days;
    out.daily_sum = daily.daily_sum;
    out.increase = daily.net_increase;
    out.source = "daily";
    out.ok = out.increase >= accepted;
    return out;
  }
  var inc = 0;
  (accts || []).forEach(function (a) {
    if (a.following_now == null || a.following_baseline == null) {
      out.missing += 1;
      return;
    }
    var d = Number(a.following_now) - Number(a.following_baseline);
    if (d > 0) inc += d;
  });
  out.increase = inc;
  out.ok = inc >= accepted;
  return out;
}

async function withdrawalPrecheck() {
  try {
    var r = await Z(D().rpc("withdrawal_precheck"));
    var v = Array.isArray(r) ? r[0] : r;
    var n = Number((v && (v.deducted ?? v.amount)) || 0);
    return { ok: true, deducted: Number.isFinite(n) ? n : 0, note: (v && v.note) || "" };
  } catch (e) {
    if (isMissingFn(e)) return { ok: true, deducted: 0, needsSql: true };
    throw e;
  }
}

async function supportSend(payload) {
  try {
    await Z(
      D()
        .from("support_messages")
        .insert({
          user_id: payload.userId,
          name: payload.name || null,
          phone: payload.phone || null,
          subject: payload.subject || null,
          body: payload.body
        })
    );
    return { ok: true };
  } catch (e) {
    if (isMissingFn(e)) {
      return {
        ok: false,
        needsSql: true,
        message: "الدعم مش متاح دلوقتي. جرّب تاني بعد شوية."
      };
    }
    throw e;
  }
}

async function myMetaAccounts() {
  try {
    return (await Z(D().rpc("my_meta_accounts"))) || [];
  } catch (e) {
    return [];
  }
}

async function myDeductions(memberId) {
  try {
    var rows = await Z(
      D()
        .from("deductions")
        .select("id,amount,reason,created_at")
        .eq("member_id", memberId)
        .order("created_at", { ascending: false })
        .limit(20)
    );
    return (rows || []).map(function (r) {
      return {
        id: "ded-" + r.id,
        amount: -Math.abs(Number(r.amount || 0)),
        note: "خصم: " + (r.reason || "الحساب شال المتابعة"),
        created_at: r.created_at
      };
    });
  } catch (e) {
    return [];
  }
}

async function supportAll() {
  try {
    return (
      (await Z(
        D()
          .from("support_messages")
          .select("id,name,phone,subject,body,status,created_at")
          .order("created_at", { ascending: false })
          .limit(60)
      )) || []
    );
  } catch (e) {
    if (isMissingFn(e)) return [];
    throw e;
  }
}

/* ---------- إشعارات مبنية على بيانات موجودة ---------- */
var SEEN_KEY = "trend.seen.v1";

function readSeen() {
  try {
    return JSON.parse(localStorage.getItem(SEEN_KEY) || "[]") || [];
  } catch (e) {
    return [];
  }
}

function writeSeen(list) {
  try {
    localStorage.setItem(SEEN_KEY, JSON.stringify(list.slice(-200)));
  } catch (e) {}
}

function withNotifications(alerts, notes) {
  var out = (notes || []).map(function (n) {
    return {
      id: "nt-" + n.id,
      tone: "ok",
      title: n.title,
      body: n.body,
      link: n.link || null
    };
  });
  return out.concat(alerts || []);
}

function buildAlerts(profile, withdrawals, topups, adminWithdrawals, adminTopups) {
  var out = [];
  if (profile.role === "admin") {
    if (adminWithdrawals > 0)
      out.push({
        id: "adm-wd-" + adminWithdrawals,
        tone: "wait",
        title: adminWithdrawals + " طلب سحب مستني",
        body: "راجع الطلبات وأكّد التحويل."
      });
    if (adminTopups > 0)
      out.push({
        id: "adm-tp-" + adminTopups,
        tone: "wait",
        title: adminTopups + " طلب شحن رصيد مستني",
        body: "افتح طلبات الشحن، حوّل المبلغ، واضغط اتشحن."
      });
    return out;
  }
  (withdrawals || []).slice(0, 4).forEach(function (w) {
    if (w.status === "paid")
      out.push({
        id: "wd-" + w.id + "-paid",
        tone: "ok",
        title: "مبروك، تم تحويل " + O(w.amount),
        body: w.proof_path
          ? "الفلوس وصلت على " + aa(w.method) + ". دي صورة التحويل:"
          : "الفلوس وصلت على " + aa(w.method) + ". اشتغل أكتر تكسب أكتر.",
        proofPath: w.proof_path || null,
        group: true
      });
    if (w.status === "rejected")
      out.push({
        id: "wd-" + w.id + "-rej",
        tone: "bad",
        title: "اترفض طلب سحب " + O(w.amount),
        body: "اتكلم مع الدعم لو مش واضح السبب."
      });
  });
  (topups || []).slice(0, 4).forEach(function (t) {
    if (t.status === "approved")
      out.push({
        id: "tp-" + t.id + "-ok",
        tone: "ok",
        title: "اتشحن رصيد الحملات: " + O(t.amount),
        body: "الرصيد دخل محفظتك وجاهز لنشر حملة."
      });
    if (t.status === "rejected") {
      var why = String(t.owner_note || t.note || "").trim();
      out.push({
        id: "tp-" + t.id + "-rej",
        tone: "bad",
        title: "طلب شحن " + O(t.amount) + " اترفض",
        body: why ? "السبب: " + why : "اتكلم مع الدعم لو مش واضح السبب."
      });
    }
  });
  return out;
}

/* ---------- عناصر الواجهة ---------- */
function Icon(props) {
  var d = {
    bell:
      "M12 3a6 6 0 0 0-6 6v3.6L4.5 16h15L18 12.6V9a6 6 0 0 0-6-6Zm0 18a2.6 2.6 0 0 0 2.6-2.3H9.4A2.6 2.6 0 0 0 12 21Z",
    sun:
      "M12 4.2a1 1 0 0 1 1-1h0a1 1 0 0 1 0 2h0a1 1 0 0 1-1-1Zm0 15.6a1 1 0 0 1 1 1h0a1 1 0 0 1-2 0h0a1 1 0 0 1 1-1ZM4.2 12a1 1 0 0 1 1-1h0a1 1 0 0 1 0 2h0a1 1 0 0 1-1-1Zm15.6 0a1 1 0 0 1 1-1h0a1 1 0 0 1 0 2h0a1 1 0 0 1-1-1ZM6.3 6.3a1 1 0 0 1 1.4 0 1 1 0 0 1 0 1.4 1 1 0 0 1-1.4 0 1 1 0 0 1 0-1.4Zm10 10a1 1 0 0 1 1.4 0 1 1 0 0 1 0 1.4 1 1 0 0 1-1.4 0 1 1 0 0 1 0-1.4Zm1.4-10a1 1 0 0 1 0 1.4 1 1 0 0 1-1.4 0 1 1 0 0 1 0-1.4 1 1 0 0 1 1.4 0Zm-10 10a1 1 0 0 1 0 1.4 1 1 0 0 1-1.4 0 1 1 0 0 1 0-1.4 1 1 0 0 1 1.4 0ZM12 7.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9Z",
    moon: "M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z",
    gear:
      "M12 8.6a3.4 3.4 0 1 0 0 6.8 3.4 3.4 0 0 0 0-6.8Zm8.2 4.9.1-1.5-.1-1.5 1.7-1.3-1.6-2.8-2 .7a7.6 7.6 0 0 0-2.6-1.5L15.3 3h-3.2l-.4 2.1a7.6 7.6 0 0 0-2.6 1.5l-2-.7L5.5 8.7l1.7 1.3a9 9 0 0 0 0 3l-1.7 1.3 1.6 2.8 2-.7a7.6 7.6 0 0 0 2.6 1.5l.4 2.1h3.2l.4-2.1a7.6 7.6 0 0 0 2.6-1.5l2 .7 1.6-2.8-1.7-1.3Z",
    admin:
      "M4 4h7v7H4V4Zm9 0h7v7h-7V4ZM4 13h7v7H4v-7Zm9 0h7v7h-7v-7Z",
    menu: "M4 7h16v2H4V7Zm0 5h16v2H4v-2Zm0 5h16v2H4v-2Z",
    close: "M6.4 5 12 10.6 17.6 5 19 6.4 13.4 12 19 17.6 17.6 19 12 13.4 6.4 19 5 17.6 10.6 12 5 6.4 6.4 5Z",
    check: "M9.6 16.2 5.4 12l-1.4 1.4 5.6 5.6L20 8.6 18.6 7.2 9.6 16.2Z",
    trash: "M9 3h6l1 2h4v2H4V5h4l1-2Zm-3 6h12l-1 12H7L6 9Z"
  }[props.name];
  return h(
    "svg",
    {
      className: props.className || "tr-icon",
      viewBox: "0 0 24 24",
      "aria-hidden": "true",
      focusable: "false"
    },
    h("path", { d: d, fill: "currentColor" })
  );
}

function NavList(props) {
  var items = navFor(props.role);
  return h(
    "nav",
    { className: "tr-nav", "aria-label": "أقسام الموقع" },
    items.map(function (it) {
      var active = it[0] === props.page;
      return h(
        "button",
        {
          key: it[0],
          type: "button",
          className: "tr-navbtn" + (active ? " is-active" : ""),
          "aria-current": active ? "page" : undefined,
          onClick: function () {
            props.onGo(it[0]);
          }
        },
        h("span", { className: "tr-navdot", "aria-hidden": "true" }),
        it[1],
        it[0] === "admin" && props.pending > 0
          ? h("span", {
              style: {
                marginInlineStart: "auto",
                minWidth: "22px",
                height: "22px",
                padding: "0 7px",
                borderRadius: "999px",
                background: "#e5484d",
                color: "#fff",
                fontSize: "12px",
                fontWeight: "800",
                lineHeight: "22px",
                textAlign: "center"
              },
              children: props.pending > 99 ? "99+" : props.pending
            })
          : null
      );
    })
  );
}

function navFor(role) {
  var items = [
    ["home", "الرئيسية"],
    ["profile", "الملف الشخصي"],
    ["tasks", "المهام"],
    ["accounts", "الحسابات"],
    ["wallet", "المحفظة"],
    ["referrals", "نظام الإحالات"],
    ["campaigns", "الحملات"],
    ["new", "حملة جديدة"],
    ["support", "الدعم"]
  ];
  if (role === "admin") {
    items = items.concat([["admin", "الإدارة"]]);
  }
  return items;
}

/* الصفحات المسموحة: القايمة + صفحات الإدارة الداخلية + الصفحات القانونية */
function allowedPages(role) {
  var pages = navFor(role).map(function (i) {
    return i[0];
  });
  pages.push("privacy");
  pages.push("terms");
  if (role === "admin") {
    pages = pages.concat([
      "topups",
      "review",
      "withdrawals",
      "balances",
      "members",
      "settings",
      "admin_users",
      "admin_campaigns",
      "admin_support",
      "broadcast",
      "verify_accounts"
    ]);
  }
  return pages;
}

function TopBar(props) {
  var t = props.theme;
  return h(
    "header",
    { className: "tr-top" },
    h(
      "div",
      { className: "tr-top-start" },
      h(
        "button",
        {
          type: "button",
          className: "tr-iconbtn tr-burger",
          onClick: props.onMenu,
          "aria-label": "القائمة"
        },
        h(Icon, { name: "menu" })
      ),
      h(
        "button",
        {
          type: "button",
          className: "tr-brand-btn",
          onClick: function () {
            props.onGo("home");
          }
        },
        h("span", { className: "tr-brandmark", "aria-hidden": "true" }),
        h("span", { className: "tr-brandname", children: B.name })
      )
    ),
    h(
      "div",
      { className: "tr-top-end" },
      h(
        "button",
        {
          type: "button",
          className: "tr-iconbtn",
          onClick: props.onTheme,
          "aria-label": t === "dark" ? "الوضع النهاري" : "الوضع الليلي",
          title: t === "dark" ? "الوضع النهاري" : "الوضع الليلي"
        },
        h(Icon, { name: t === "dark" ? "sun" : "moon" })
      ),
      h(
        "button",
        {
          type: "button",
          className: "tr-iconbtn tr-bell" + (props.unread ? " has-new" : ""),
          id: "tr-bell-btn",
          onClick: props.onBell,
          "aria-label": "الإشعارات",
          title: "الإشعارات"
        },
        h(Icon, { name: "bell" }),
        props.unread
          ? h("span", { className: "tr-badge", children: props.unread > 9 ? "9+" : props.unread })
          : null
      ),
      props.role === "admin"
        ? h(
            "button",
            {
              type: "button",
              className: "tr-iconbtn",
              onClick: function () {
                props.onGo("admin");
              },
              "aria-label": "الإدارة",
              title: "الإدارة"
            },
            h(Icon, { name: "admin" }),
            props.pending > 0
              ? h("span", { className: "tr-badge", children: props.pending > 9 ? "9+" : props.pending })
              : null
          )
        : null,
      h(
        "span",
        { className: "tr-me" },
        h("span", {
          className: "tr-me-ava",
          "aria-hidden": "true",
          style: {
            width: "26px",
            height: "26px",
            flex: "none",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "999px",
            background: "var(--brand-primary-soft)",
            color: "var(--ds-ink)",
            fontSize: "12.5px",
            fontWeight: "700",
            lineHeight: "1"
          },
          children: String(props.name || "؟").trim().charAt(0).toUpperCase()
        }),
        h("span", { className: "tr-me-name", children: props.name }),
        h("span", { className: "tr-chip", children: Un(props.role) })
      )
    )
  );
}

function proofUrl(path, bucket) {
  return Z(D().storage.from(bucket || "pay-proofs").createSignedUrl(path, 3600))
    .then(function (r) {
      return (r && (r.signedUrl || (r.data && r.data.signedUrl))) || null;
    })
    .catch(function () {
      return null;
    });
}

function uploadPayProof(withdrawalId, file) {
  var name = String((file && file.name) || "");
  var ext = (name.split(".").pop() || "").toLowerCase();
  if (ext === "jpeg") ext = "jpg";
  if (["jpg", "png", "webp"].indexOf(ext) < 0)
    return Promise.reject(new Error("الصورة لازم تكون jpg أو png أو webp."));
  if (file.size > 5 * 1024 * 1024)
    return Promise.reject(new Error("الصورة أكبر من 5 ميجا — صغّرها وجرّب تاني."));
  var path = withdrawalId + "/" + Date.now() + "." + ext;
  return Z(
    D().storage.from("pay-proofs").upload(path, file, {
      upsert: true,
      contentType: file.type || "image/jpeg"
    })
  ).then(function () {
    return path;
  });
}

var MEMBERS_GROUP_URL = "https://www.facebook.com/share/g/1A9hvPYmqF/";
var OFFICIAL_PAGE_URL = "https://www.facebook.com/share/1RPNVcTccx/";

function JoinGroupLine() {
  return h(
    "div",
    { style: { marginTop: "8px" } },
    h("p", {
      className: "mh-hint",
      style: { margin: 0 },
      children: "فيه مهام جديدة كل يوم — انضم لجروب الأعضاء على فيسبوك:"
    }),
    h("a", {
      href: MEMBERS_GROUP_URL,
      target: "_blank",
      rel: "noopener",
      className: "tr-linkbtn",
      style: { display: "inline-block", marginTop: "4px", whiteSpace: "nowrap" },
      children: "انضم لجروب الأعضاء"
    })
  );
}

function ProofImage(props) {
  var st = useState(null);
  var url = st[0];
  var setUrl = st[1];
  var st2 = useState(false);
  var bad = st2[0];
  var setBad = st2[1];
  useEffect(
    function () {
      var alive = true;
      setBad(false);
      setUrl(null);
      proofUrl(props.path, props.bucket).then(function (u) {
        if (!alive) return;
        if (u) setUrl(u);
        else setBad(true);
      });
      return function () {
        alive = false;
      };
    },
    [props.path, props.bucket]
  );
  if (bad) return null;
  if (!url)
    return h("span", { className: "mh-hint", children: "بنحمّل صورة الإثبات…" });
  return h(
    "div",
    { style: { marginTop: "8px" } },
    h("img", {
      src: url,
      alt: "إثبات التحويل",
      loading: "lazy",
      style: {
        display: "block",
        width: "100%",
        maxWidth: "320px",
        borderRadius: "12px",
        border: "1px solid var(--ds-hairline)"
      }
    }),
    h(
      "a",
      {
        href: url,
        target: "_blank",
        rel: "noopener",
        className: "tr-linkbtn",
        style: { display: "inline-block", marginTop: "6px" },
        children: "افتح الصورة"
      }
    )
  );
}

/* ---------- لينكات جوه نص الإشعار ----------
   النص بيترسم كنص عادي (مفيش HTML بيتنفذ خالص)،
   واللينكات بس اللي بتتحول لزرار قابل للضغط بيفتح في تاب جديد.
   المسموح: http و https و www بس — أي حاجة تانية (javascript: وخلافه) بتفضل نص. */
function notifLinks(raw) {
  var s = String(raw == null ? "" : raw);
  var out = [];
  var re = /(https?:\/\/[^\s<>"']+|www\.[^\s<>"']+)/gi;
  var last = 0;
  var m;
  while ((m = re.exec(s)) !== null) {
    if (m.index > last) out.push({ text: s.slice(last, m.index) });
    var url = m[0];
    var tail = "";
    var t = url.match(/[)\]}.,;:!?"'»،؛]+$/);
    if (t) {
      tail = t[0];
      url = url.slice(0, url.length - tail.length);
    }
    if (url.replace(/^https?:\/\//i, "").replace(/^www\./i, "").length > 2) {
      out.push({ href: /^www\./i.test(url) ? "https://" + url : url, text: url });
    } else {
      out.push({ text: url });
    }
    if (tail) out.push({ text: tail });
    last = m.index + m[0].length;
  }
  if (last < s.length) out.push({ text: s.slice(last) });
  return out;
}

function NotificationText(props) {
  var parts = notifLinks(props.text);
  return h(
    "span",
    { className: props.className },
    parts.map(function (p, i) {
      if (!p.href) return p.text;
      return h("a", {
        key: "lk" + i,
        href: p.href,
        target: "_blank",
        rel: "noopener noreferrer",
        title: p.href,
        style: {
          color: "var(--brand-primary, #38bdf8)",
          textDecoration: "underline",
          overflowWrap: "anywhere",
          wordBreak: "break-word"
        },
        children: p.text
      });
    })
  );
}

function AlertsPanel(props) {
  var alerts = props.alerts || [];
  return h(
    "div",
    { className: "tr-alerts", id: "tr-alerts-panel", role: "dialog", "aria-label": "الإشعارات" },
    h(
      "div",
      { className: "tr-alerts-head" },
      h("strong", { children: "الإشعارات" }),
      h(
        "button",
        { type: "button", className: "tr-linkbtn", onClick: props.onClose },
        "إغلاق"
      )
    ),
    alerts.length === 0
      ? h("p", { className: "mh-hint", children: "مفيش حاجة جديدة دلوقتي." })
      : h(
          "ul",
          { className: "tr-alert-list" },
          alerts.map(function (a) {
            var openable = !!a.link;
            return h(
              "li",
              { key: a.id, className: "tr-alert" + (openable ? " tr-alert-tap" : "") },
              h("span", { className: "tr-alert-dot tr-" + a.tone, "aria-hidden": "true" }),
              h(
                "div",
                {
                  role: openable ? "button" : undefined,
                  tabIndex: openable ? 0 : undefined,
                  style: openable ? { cursor: "pointer" } : undefined,
                  onClick: openable
                    ? function () {
                        if (props.onOpen) props.onOpen(a.link);
                      }
                    : undefined,
                  onKeyDown: openable
                    ? function (ev) {
                        if (ev.key === "Enter" || ev.key === " ") {
                          ev.preventDefault();
                          if (props.onOpen) props.onOpen(a.link);
                        }
                      }
                    : undefined
                },
                h("span", { className: "tr-alert-title", children: a.title }),
                h(NotificationText, { className: "tr-alert-body", text: a.body }),
                a.proofPath ? h(ProofImage, { path: a.proofPath }) : null,
                a.group ? h(JoinGroupLine, {}) : null,
                openable
                  ? h("span", {
                      className: "tr-linkbtn",
                      style: { display: "inline-block", marginTop: "6px" },
                      children: "افتح الرسالة"
                    })
                  : null
              )
            );
          })
        )
  );
}


/* ---------- الفحص وقت التأكيد ---------- */
function verifyStart(taskId, accountId) {
  return Z(D().rpc("verify_start", { p_task_id: taskId, p_account_id: accountId || null }))
    .then(function (r) {
      return Array.isArray(r) ? r[0] : r;
    })
    .catch(function (e) {
      if (isMissingFn(e)) return { needsSql: true };
      throw e;
    });
}

function submitTaskPending(taskId, accountId) {
  return Z(D().rpc("submit_task_pending", { p_task_id: taskId, p_account_id: accountId || null }))
    .then(function (r) { return Array.isArray(r) ? r[0] : r; })
    .catch(function (e) {
      if (isMissingFn(e)) return { needsFn: true };
      throw e;
    });
}

function uploadSubmissionEvidence(taskId, accountId, file) {
  if (!file) return Promise.reject(new Error("ارفع صورة توضح المتابعة قبل إرسال المهمة."));
  if (!/^image\/(jpeg|png|webp)$/.test(String(file.type || "")))
    return Promise.reject(new Error("الصورة لازم تكون JPG أو PNG أو WEBP."));
  if (file.size > 5 * 1024 * 1024)
    return Promise.reject(new Error("الصورة أكبر من 5 ميجا."));
  return D().auth.getUser().then(function (auth) {
    var user = auth && auth.data && auth.data.user;
    if (!user) throw new Error("سجّل الدخول تاني قبل رفع الإثبات.");
    var ext = file.type === "image/png" ? "png" : file.type === "image/webp" ? "webp" : "jpg";
    var path = user.id + "/" + taskId + "/" + Date.now() + "-" +
      Math.random().toString(36).slice(2, 8) + "." + ext;
    return D().storage.from("submission-proofs").upload(path, file, {
      upsert: false,
      contentType: file.type
    }).then(function (up) {
      if (up && up.error) throw up.error;
      return Z(D().rpc("attach_submission_evidence", {
        p_task_id: taskId,
        p_account_id: accountId,
        p_storage_path: path
      }));
    });
  }).catch(function (e) {
    throw new Error((e && e.message) || "رفع صورة الإثبات فشل. جرّب تاني.");
  });
}

function adminVerifyEvidence() {
  return Z(D().rpc("admin_submission_evidence"))
    .then(function (r) { return r || []; })
    .catch(function (e) {
      if (isMissingFn(e)) return [];
      throw e;
    });
}

function adminReviewSubmissionEvidence(id, approve, note) {
  return Z(D().rpc("admin_review_submission_evidence", {
    p_submission_id: id,
    p_approve: !!approve,
    p_note: note || null
  }));
}

function adminVerifyAllAccounts() {
  return Promise.reject(
    new Error("التأكيد الجماعي متوقف لحماية الحسابات. راجع كل حساب بدليل مستقل.")
  );
}

function newestFirst(rows) {
  if (!Array.isArray(rows)) return rows || [];
  return rows.slice().sort(function (a, b) {
    var x = String((a && (a.created_at || a.created)) || "");
    var y = String((b && (b.created_at || b.created)) || "");
    if (x < y) return 1;
    if (x > y) return -1;
    return 0;
  });
}

function verifyEvidenceLine(e) {
  if (!e) return "مفيش قراءة مسجلة لسه — الأرقام بتظهر بعد ما الفحص يخلص.";
  var f = function (x) { return x == null ? "—" : String(x); };
  var d1 = e.target_before != null && e.target_now != null ? e.target_now - e.target_before : null;
  var d2 = e.member_before != null && e.member_now != null ? e.member_now - e.member_before : null;
  return "عدّاد @" + (e.target_username || "—") + ": " + f(e.target_before) + " ← " + f(e.target_now) +
    (d1 != null ? " (فرق " + (d1 > 0 ? "+" : "") + d1 + ")" : "") +
    " · عدّاد حساب العضو @" + (e.member_username || "—") + ": " + f(e.member_before) + " ← " + f(e.member_now) +
    (d2 != null ? " (فرق " + (d2 > 0 ? "+" : "") + d2 + ")" : "") +
    (e.target_read_at ? " · آخر قراءة " + or(e.target_read_at) : "");
}

function verifyResult(id) {
  return Z(D().rpc("verify_result", { p_id: id }))
    .then(function (r) {
      var v = Array.isArray(r) ? r[0] : r;
      return v || { state: "failed", message: "الفحص مش راجع." };
    })
    .catch(function (e) {
      if (isMissingFn(e)) return { state: "failed", needsSql: true, message: "" };
      throw e;
    });
}

function waitVerify(id, onTick) {
  return new Promise(function (resolve, reject) {
    var tries = 0;
    var tick = function () {
      verifyResult(id)
        .then(function (v) {
          tries += 1;
          if (v && v.state === "waiting" && tries < 40) {
            if (onTick) onTick(v);
            setTimeout(tick, 2000);
            return;
          }
          resolve(v);
        })
        .catch(reject);
    };
    setTimeout(tick, 1200);
  });
}

/* ---------- شحن رصيد الحملات ---------- */
function topupRequest(amount, note, payFrom, proofPath) {
  return Z(
    D().rpc("request_topup", {
      p_amount: amount,
      p_note: note || null,
      p_pay_from: payFrom || null,
      p_proof_path: proofPath || null
    })
  )
    .then(function (r) {
      var v = Array.isArray(r) ? r[0] : r;
      return { ok: true, id: typeof v === "string" ? v : null };
    })
    .catch(function (e) {
      if (isMissingFn(e)) {
        return { ok: false, needsSql: true, message: "مش قادر أبعت الطلب دلوقتي. جرّب تاني بعد شوية." };
      }
      throw e;
    });
}

function myTopups() {
  return Z(D().rpc("my_topup_requests"))
    .then(function (r) {
      return r || [];
    })
    .catch(function () {
      return [];
    });
}

function adminTopups() {
  return Z(D().rpc("admin_topups")).then(newestFirst)
    .then(function (r) {
      return r || [];
    })
    .catch(function (e) {
      // لو الدالة نفسها ناقصة، القايمة فاضية. أي خطأ تاني لازم يبان مش يتخفي.
      if (isMissingFn(e)) return [];
      throw e;
    });
}

function topupAttachProof(id, path) {
  return Z(D().rpc("topup_attach_proof", { p_id: id, p_path: path })).then(function () {
    return true;
  });
}

var PROOF_MAX_BYTES = 4718592; /* 4.5 MB — تحت حد الـ bucket (5 ميجا) */
var PROOF_SAFE_TYPES = { "image/jpeg": 1, "image/png": 1, "image/webp": 1 };

function proofErrMsg(e) {
  var raw = String((e && (e.message || e.error_description)) || e || "");
  if (/mime type|invalid_mime_type/i.test(raw))
    return "نوع الملف مش مدعوم. ارفع صورة JPG أو PNG.";
  if (/maximum allowed size|payload too large|entitytoolarge|too large/i.test(raw))
    return "الصورة كبيرة أوي. أقصى حجم مسموح 5 ميجا.";
  if (/row-level security|unauthorized|accessdenied/i.test(raw))
    return "مش قادر أرفع الصورة. اتأكد إنك داخل بحسابك وجرّب تاني.";
  if (/jwt|token has expired|session/i.test(raw))
    return "الجلسة انتهت. سجّل دخول تاني وجرّب.";
  if (/bucket not found/i.test(raw)) return "مكان التخزين مش موجود. كلم الدعم.";
  if (/failed to fetch|network|networkerror/i.test(raw))
    return "مش قادر أوصل للسيرفر. اتأكد من النت وجرّب تاني.";
  if (/[\u0600-\u06FF]/.test(raw)) return raw;
  return "الصورة ما اترفعتش. جرّب تاني أو كلم الدعم.";
}

function prepareProofImage(file) {
  return new Promise(function (resolve, reject) {
    if (!file) {
      reject(new Error("ارفع صورة إثبات التحويل الأول."));
      return;
    }
    var type = String(file.type || "").toLowerCase();
    if (type.indexOf("image/") !== 0) {
      reject(new Error("الملف لازم يكون صورة (JPG أو PNG). ملفات PDF مش مدعومة."));
      return;
    }
    if (PROOF_SAFE_TYPES[type] && file.size <= PROOF_MAX_BYTES) {
      resolve({
        blob: file,
        ext: type === "image/png" ? "png" : type === "image/webp" ? "webp" : "jpg",
        contentType: type,
      });
      return;
    }
    var url = null;
    var finish = function (blob) {
      if (url) URL.revokeObjectURL(url);
      if (!blob) {
        reject(new Error("مش قادر أجهّز الصورة. جرّب صورة تانية."));
        return;
      }
      resolve({ blob: blob, ext: "jpg", contentType: "image/jpeg" });
    };
    var img = new Image();
    img.onerror = function () {
      if (url) URL.revokeObjectURL(url);
      reject(
        new Error(
          "المتصفح مش قادر يقرا الصورة دي (غالبًا HEIC). خد سكرين شوت أو حوّلها JPG وجرّب.",
        ),
      );
    };
    img.onload = function () {
      var w = img.naturalWidth || img.width || 1;
      var h = img.naturalHeight || img.height || 1;
      var scale = Math.min(1, 2200 / Math.max(w, h));
      var quality = 0.9;
      var canvas = document.createElement("canvas");
      var ctx = canvas.getContext("2d");
      var step = function () {
        canvas.width = Math.max(1, Math.round(w * scale));
        canvas.height = Math.max(1, Math.round(h * scale));
        if (ctx) {
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        }
        canvas.toBlob(
          function (blob) {
            if (!blob) return finish(null);
            if (blob.size > PROOF_MAX_BYTES && quality > 0.55) {
              quality -= 0.15;
              return step();
            }
            if (blob.size > PROOF_MAX_BYTES && scale > 0.35) {
              scale *= 0.75;
              quality = 0.85;
              return step();
            }
            finish(blob);
          },
          "image/jpeg",
          quality,
        );
      };
      step();
    };
    url = URL.createObjectURL(file);
    img.src = url;
  });
}

function uploadTopupProof(memberId, requestId, file) {
  return prepareProofImage(file).then(function (out) {
    var path = memberId + "/" + requestId + "." + out.ext;
    return D()
      .storage.from("topup-proofs")
      .upload(path, out.blob, { upsert: true, contentType: out.contentType })
      .then(function (r) {
        if (r && r.error) throw new Error(proofErrMsg(r.error));
        return topupAttachProof(requestId, path);
      });
  });
}

function uploadTopupProofFile(memberId, file) {
  return prepareProofImage(file).then(function (out) {
    var path =
      memberId +
      "/topup-" +
      Date.now() +
      "-" +
      Math.random().toString(36).slice(2, 8) +
      "." +
      out.ext;
    return D()
      .storage.from("topup-proofs")
      .upload(path, out.blob, { upsert: true, contentType: out.contentType })
      .then(function (r) {
        if (r && r.error) throw new Error(proofErrMsg(r.error));
        return path;
      });
  });
}

function topupProofUrl(path) {
  return D()
    .storage.from("topup-proofs")
    .createSignedUrl(path, 3600)
    .then(function (r) {
      if (r && r.error) throw new Error(r.error.message || "مش قادر أفتح الصورة");
      return (r && r.data && r.data.signedUrl) || null;
    });
}

function adminTopupDecide(id, approve, note) {
  return Z(D().rpc("admin_topup_decide", { p_id: id, p_approve: !!approve, p_note: note || null }))
    .then(function () {
      return { ok: true };
    })
    .catch(function (e) {
      if (isMissingFn(e)) {
        return { ok: false, needsSql: true, message: "مش قادر أنفّذ القرار دلوقتي. جرّب تاني بعد شوية." };
      }
      throw e;
    });
}

/* ---------- الحملات: إيقاف / إلغاء ---------- */
function pauseTask(id) {
  return Z(D().rpc("pause_task", { p_task_id: id })).then(function () {
    return { ok: true };
  });
}

function resumeTask(id) {
  return Z(D().rpc("resume_task", { p_task_id: id })).then(function () {
    return { ok: true };
  });
}

function cancelTask(id) {
  return Z(D().rpc("cancel_task", { p_task_id: id })).then(function (r) {
    var v = Array.isArray(r) ? r[0] : r;
    return { ok: true, refund: Number(v || 0) };
  });
}

function setWithdrawalNote(withdrawalId, note) {
  return Z(D().rpc("set_withdrawal_note", {
    p_withdrawal_id: withdrawalId,
    p_note: note || ""
  })).then(function (saved) {
    return saved === true;
  }).catch(function () {
    return false;
  });
}


/* ---------- أرقام العضو ---------- */
function memberStats() {
  return Z(D().rpc("member_stats"))
    .then(function (r) {
      var v = Array.isArray(r) ? r[0] : r;
      return v || { today_confirmed: 0, today_earned: 0, total_earned: 0 };
    })
    .catch(function (e) {
      if (isMissingFn(e)) return null;
      throw e;
    });
}

/* ---------- الإحالات ---------- */
function myReferrals() {
  return Z(D().rpc("my_referrals"))
    .then(function (r) {
      var v = Array.isArray(r) ? r[0] : r;
      return v || null;
    })
    .catch(function (e) {
      if (isMissingFn(e)) return null;
      throw e;
    });
}

function claimReferral(code) {
  return Z(D().rpc("claim_referral", { p_code: String(code || "") }))
    .then(function (r) {
      return !!r;
    })
    .catch(function () {
      return false;
    });
}

function siteBase() {
  var p = location.pathname.replace(/index\.html?$/i, "");
  if (p.charAt(p.length - 1) !== "/") p += "/";
  return location.origin + p;
}

/* ---------- لوحة الإدارة ---------- */
/* ---------- رسالة من الإدارة لعضو واحد ---------- */
function adminMessageMember(id, title, body) {
  return Z(
    D().rpc("admin_message_member", {
      p_member_id: id,
      p_title: title || null,
      p_body: body || null
    })
  )
    .then(function (r) {
      var v = Array.isArray(r) ? r[0] : r;
      if (v && typeof v === "object") v = v.admin_message_member || v.res || null;
      return typeof v === "string" && v.trim() ? v.trim() : "تم إرسال الرسالة ✓";
    })
    .catch(function (e) {
      if (isMissingFn(e)) {
        throw new Error("إرسال الرسائل للإعضاء مش متاح لسه. نفّذ ملف الـSQL الأول.");
      }
      throw e;
    });
}

function adminMembers() {
  return Z(D().rpc("admin_members")).catch(function (e) {
    if (isMissingFn(e)) return null;
    throw e;
  });
}

function profileRowPlain(id) {
  return Z(
    D().from("profiles").select("id,name,phone,role,phone_verified").eq("id", id).limit(1)
  ).then(function (r) {
    return (r && r[0]) || null;
  });
}

function setMemberStatus(id, status, until, reason) {
  return Z(
    D().rpc("admin_set_member_status", {
      p_member_id: id,
      p_status: status,
      p_until: until || null,
      p_reason: reason || null
    })
  );
}

function adminCampaigns() {
  return Z(D().rpc("admin_campaigns")).then(newestFirst).catch(function (e) {
    if (isMissingFn(e)) return null;
    throw e;
  });
}

function adminSupport() {
  return Z(D().rpc("admin_support")).then(newestFirst).catch(function (e) {
    if (isMissingFn(e)) return null;
    throw e;
  });
}

function adminSupportHandle(id, done) {
  return Z(D().rpc("admin_support_handle", { p_id: id, p_done: !!done }))
    .then(function () {
      return true;
    })
    .catch(function (e) {
      if (isMissingFn(e)) throw new Error("تحديث رسالة الدعم مش متاح لسه. نفّذ ملف الـSQL الأول.");
      throw e;
    });
}

function adminSupportReply(id, reply) {
  return Z(D().rpc("admin_support_reply", { p_id: id, p_reply: reply }))
    .then(function () {
      return true;
    })
    .catch(function (e) {
      if (isMissingFn(e)) throw new Error("الرد على الرسائل مش متاح لسه. نفّذ ملف الـSQL الأول.");
      throw e;
    });
}

function mySupport() {
  return Z(D().rpc("my_support"))
    .then(function (r) {
      return Array.isArray(r) ? r : [];
    })
    .catch(function (e) {
      if (isMissingFn(e)) return [];
      throw e;
    });
}

function adminPendingCounts() {
  return Z(D().rpc("admin_pending_counts"))
    .then(function (r) {
      var v = Array.isArray(r) ? r[0] : r;
      return v || null;
    })
    .catch(function (e) {
      if (isMissingFn(e)) return null;
      throw e;
    });
}

function adminMarkSeen(section) {
  return Z(D().rpc("admin_mark_seen", { p_section: section }))
    .then(function () {
      return true;
    })
    .catch(function (e) {
      if (isMissingFn(e)) return false;
      throw e;
    });
}

function adminNewMembers() {
  return Z(D().rpc("admin_new_members")).then(function (v) {
    var out = v;
    if (Array.isArray(out)) out = out[0];
    if (typeof out === "string") {
      try {
        out = JSON.parse(out);
      } catch (e) {
        out = null;
      }
    }
    return out || null;
  });
}

function adminMemberAccounts() {
  return Z(D().rpc("admin_member_accounts")).catch(function (e) {
    if (isMissingFn(e)) return [];
    throw e;
  });
}

/* ---------- تأكيد ملكية الحساب ---------- */
function accountVerifyStart(id) {
  return Z(D().rpc("account_verify_start", { p_account_id: id }))
    .then(function (r) {
      var v = Array.isArray(r) ? r[0] : r;
      return v || { state: "failed", message: "مش راجع." };
    })
    .catch(function (e) {
      if (isMissingFn(e)) return { state: "failed", needsSql: true, message: "" };
      throw e;
    });
}

function verifyTarget() {
  return Z(D().rpc("verify_target_username"))
    .then(function (r) {
      var v = typeof r === "string" ? r : Array.isArray(r) ? r[0] : r;
      return typeof v === "string" && v.trim() ? v.trim() : null;
    })
    .catch(function () {
      return null;
    });
}

function accountVerifyCheck(id) {
  return Z(D().rpc("account_verify_check", { p_account_id: id }))
    .then(function (r) {
      var v = Array.isArray(r) ? r[0] : r;
      return v || { state: "failed", message: "الفحص مش راجع." };
    })
    .catch(function (e) {
      if (isMissingFn(e)) return { state: "failed", needsSql: true, message: "" };
      throw e;
    });
}

function accountVerifyRequestManual(id) {
  return Z(D().rpc("account_verify_request_manual", { p_account_id: id }))
    .then(function (r) {
      var v = typeof r === "string" ? r : Array.isArray(r) ? r[0] : r;
      return typeof v === "string" ? v : "";
    })
    .catch(function (e) {
      if (isMissingFn(e)) return "طلب التأكيد اليدوي مش متاح لسه. كلم صاحب الموقع.";
      throw e;
    });
}

function adminTiktokAccounts() {
  return Z(D().rpc("admin_tiktok_accounts")).catch(function (e) {
    if (isMissingFn(e)) return null;
    throw e;
  });
}

function adminVerifyAccount(id, note) {
  return Z(D().rpc("admin_verify_account", { p_account_id: id, p_note: note || null }))
    .then(function (r) {
      var v = typeof r === "string" ? r : Array.isArray(r) ? r[0] : r;
      return typeof v === "string" && v ? v : "اتأكد ✓";
    })
    .catch(function (e) {
      if (isMissingFn(e)) throw new Error("التأكيد اليدوي مش متاح لسه. نفّذ ملف الـSQL الأول.");
      throw e;
    });
}

function adminUnverifyAccount(id, note) {
  return Z(D().rpc("admin_unverify_account", { p_account_id: id, p_note: note || null }))
    .then(function (r) {
      var v = typeof r === "string" ? r : Array.isArray(r) ? r[0] : r;
      return typeof v === "string" && v ? v : "اتلغى التأكيد";
    })
    .catch(function (e) {
      if (isMissingFn(e)) throw new Error("إلغاء التأكيد مش متاح لسه. نفّذ ملف الـSQL الأول.");
      throw e;
    });
}

/* الأدمن: يرفض طلب تأكيد حساب عضو (العضو مش عامل متابعة مثلًا) */
function adminRejectVerify(id, note) {
  return Z(D().rpc("admin_reject_verify", { p_account_id: id, p_note: note || null }))
    .then(function (r) {
      var v = typeof r === "string" ? r : Array.isArray(r) ? r[0] : r;
      return typeof v === "string" && v ? v : "اترفض الطلب";
    })
    .catch(function (e) {
      if (isMissingFn(e)) throw new Error("رفض طلبات التأكيد مش متاح لسه. نفّذ ملف الـSQL الأول.");
      throw e;
    });
}

/* الأدمن: سجل طلبات التأكيد المرفوضة */
function adminVerifyRejections() {
  return Z(D().rpc("admin_verify_rejections"))
    .then(function (r) {
      return Array.isArray(r) ? r : [];
    })
    .catch(function (e) {
      if (isMissingFn(e)) return [];
      throw e;
    });
}


/* ============================================================
   الصفحات: الرئيسية، المهام، الحسابات، المحفظة، الدعم
   ============================================================ */

var PLATFORMS = jr;

var SOON_TEXT = "ستتوفر الخدمة قريبًا";

function platSoon(id) {
  return id === "facebook" || id === "x";
}

function platLabel(id) {
  return mg(id);
}

function accountProfileUrl(platform, username) {
  var u = String(username == null ? "" : username).replace(/^@+/, "").trim();
  if (!u) return "";
  var safe = encodeURIComponent(u);
  var p = String(platform || "tiktok").toLowerCase();
  if (p === "instagram") return "https://www.instagram.com/" + safe + "/";
  if (p === "facebook") return "https://www.facebook.com/" + safe;
  if (p === "x" || p === "twitter") return "https://x.com/" + safe;
  if (p === "youtube") return "https://www.youtube.com/@" + safe;
  return "https://www.tiktok.com/@" + safe;
}

function Money(props) {
  return h(
    "span",
    { className: "tr-money" + (props.tone ? " tr-money-" + props.tone : "") },
    O(props.value),
    props.caption ? h("small", { children: props.caption }) : null
  );
}

/* ---------- الرئيسية ---------- */
function HomePage(props) {
  var admin = props.profile.role === "admin";
  var secs = [
    {
      t: "فكرة المنصة",
      body: [
        "تريند بتوصل صاحب الحملة بالعضو اللي بينفّذ. صاحب الحملة بيدفع من رصيد الحملات، والعضو بينفّذ المهمة من حسابه وبيلاقي مكافأته في رصيد المهمات.",
        "التأكيد من الموقع نفسه: مفيش سكرين شوت ولا مراجعة يدوية."
      ]
    },
    {
      t: "صاحب الحملة",
      body: [
        "بيختار المنصة (تيك توك / إنستجرام / X)، ونوع التفاعل (متابعة أو لايك)، والعدد اللي محتاجه، واسم الحساب المستهدف.",
        "بيدفع تكلفة الحملة من رصيد الحملات. المبلغ بيتحجز للحملة، وبيتصرف مكافآت للعاملين كل ما المهام تتأكد.",
        "بيتابع كل حملة من صفحة «الحملات»: العدد المطلوب، اللي اتنفّذ، واللي فاضل، من غير ما يبعت لحد رسالة."
      ]
    },
    {
      t: "منفّذ المهام",
      body: [
        "بيربط لحد 5 حسابات من صفحة «الحسابات»، ويختار الحساب اللي هيشتغل بيه من جوه صفحة المهام.",
        "بينفّذ المهمة بإيده من حسابه: يفتح الحساب المستهدف، يعمل المتابعة أو اللايك، وبعدين يضغط «تأكيد».",
        "الرصيد قابل للسحب في أي وقت من «المحفظة»."
      ]
    },
    {
      t: "الموقع ووظائفه",
      body: [],
      list: [
        "الرئيسية — شرح المنصة وأدوار الطرفين.",
        "المهام — مهام تيك توك وإنستجرام وX، متابعات ولايكات، وحساباتك جنبها.",
        "الحسابات — كل حساباتك المربوطة، تضيف حساب أو تشيله.",
        "المحفظة — رصيد الحملات ورصيد المهمات، التحويل بينهم، والسحب.",
        "الحملات — تنشر حملة وتتابع اللي اتنفّذ منها.",
        "الدعم — لو حصلت مشكلة، ابعت رسالة وتوصل لصاحب الموقع.",
        "الإشعارات على الشمال فوق، وجنبها زرار الوضع الليلي والنهاري."
      ]
    }
  ];
  return h(
    "div",
    { className: "tr-page" },
    h(
      "section",
      { className: "tr-hero" },
      h("p", { className: "tr-eyebrow", children: "منصة تفاعل مدفوعة" }),
      h("h1", { className: "tr-h1", children: B.name }),
      h("p", {
        className: "tr-lead",
        children: "انشر حملة تفاعل، أو نفّذ مهمة واستلم مكافأتك في محفظتك."
      }),
      h(
        "div",
        { className: "tr-hero-actions" },
        h(ae, { onClick: function () { props.onGo("tasks"); }, children: "ابدأ مهمة" }),
        h(ae, {
          variant: "secondary",
          onClick: function () { props.onGo("new"); },
          children: "انشر حملة"
        }),
        h(ae, {
          variant: "ghost",
          onClick: function () { props.onGo("wallet"); },
          children: "المحفظة"
        })
      )
    ),
    secs.map(function (s) {
      return h(
        "section",
        { className: "tr-sec", key: s.t },
        h("h2", { className: "tr-h2", children: s.t }),
        s.body.map(function (p, i) {
          return h("p", { className: "tr-p", key: i, children: p });
        }),
        s.list
          ? h(
              "ul",
              { className: "tr-list" },
              s.list.map(function (x, i) {
                return h("li", { key: i, children: x });
              })
            )
          : null
      );
    }),
    admin
      ? h(
          "section",
          { className: "tr-sec tr-sec-owner" },
          h("h2", { className: "tr-h2", children: "أدوات صاحب الموقع" }),
          h("p", {
            className: "tr-p",
            children:
              "المراجعة وطلبات السحب والأرصدة وحسابات الأعضاء كلها في القائمة على اليمين، وزرار الإعدادات ظاهر في كل صفحة فوق."
          })
        )
      : null
  );
}

/* ---------- تنفيذ مهمة مع الفحص الفعلي (مشترك بين الكارت وصفحة المهمة) ---------- */
/* ---------- إعدادات الفحص: 10 ثواني × 18 محاولة = 3 دقايق، + فحص أخير بعد 20 ثانية ---------- */
var VERIFY_EVERY_MS = 10000;
var VERIFY_TRIES = 18;
var VERIFY_LAST_WAIT_MS = 20000;

function verifyTryMsg(n) {
  return "جاري الفحص… (محاولة " + n + " من " + VERIFY_TRIES + ")";
}

function verifyRose(v) {
  if (!v || v.state !== "done") return false;
  var targetRose =
    v.target_before != null && v.target_now != null && v.target_now > v.target_before;
  var memberRose =
    v.member_before == null || v.member_now == null || v.member_now > v.member_before;
  return targetRose && memberRose;
}

function waitVerifyTask(id, onTick, readFn) {
  return new Promise(function (resolve, reject) {
    var tries = 0;
    var tick = function () {
      (readFn || verifyResult)(id)
        .then(function (v) {
          tries += 1;
          if (v && v.state === "waiting" && tries < VERIFY_TRIES) {
            if (onTick) onTick(v, tries);
            setTimeout(tick, VERIFY_EVERY_MS);
            return;
          }
          resolve({ v: v, tries: tries });
        })
        .catch(reject);
    };
    setTimeout(tick, VERIFY_EVERY_MS);
  });
}

function runTaskConfirm(task, accountId, onMsg, onErr, after, evidenceFile) {
  if (task.platform === "tiktok" && task.interaction === "follow") {
    if (!evidenceFile) {
      onErr("ارفع لقطة شاشة من حسابك توضح إنك بتتابع الحساب المطلوب.");
      return Promise.resolve(null);
    }
    onMsg("بنرفع صورة الإثبات وبنسجل التسليم للمراجعة…");
    return submitTaskPending(task.id, accountId).then(function (r) {
      if (!r || r.needsFn) {
        throw new Error("تحديث قاعدة البيانات مطلوب لتفعيل رفع إثبات المتابعة. لم يتم إرسال التسليم.");
      }
      return uploadSubmissionEvidence(task.id, accountId, evidenceFile).then(function () {
        onMsg("تم رفع الإثبات ✓ التسليم بانتظار مراجعة الإدارة، ومفيش مكافأة اتصرفت لسه.");
        if (after) after();
      });
    }).catch(function (e) {
      onMsg("");
      onErr((e && e.message) || "تعذر تسجيل إثبات المتابعة.");
      if (after) after();
      return null;
    });
  }

  var pay = function () {
    return Gm(task.id, accountId || null).then(function (r) {
      onMsg(
        r.state === "paid"
          ? "تم ✓ المكافأة نزلت رصيد المهمات."
          : "المهمة اتسجلت ✓ وهنأكدها في أقرب وقت."
      );
      if (after) after();
    });
  };

  if (task.interaction === "like")
    return runLikeConfirm(task, accountId, onMsg, onErr, after);

  if (task.platform !== "tiktok") return pay();

  return submitTaskPending(task.id, accountId).then(function (r) {
    if (r && !r.needsFn) {
      onMsg((r && r.message) || "المهمة اتسجلت ✓ وهي في المراجعة. مفيش حاجة تعيدها.");
      if (after) after();
      return null;
    }
    return legacyConfirm();
  }).catch(function (e) {
    var m = String((e && e.message) || e || "");
    onMsg("");
    onErr(m || "مش قادر أسجل المهمة دلوقتي. جرّب تاني.");
  });

  function legacyConfirm() {
  followingSnapshot(accountId);
  onMsg("بانتظار التنفيذ… بنسجّل الأرقام الحالية.");
  return verifyStart(task.id, accountId)
    .then(function (id) {
      if (id && id.needsSql) return pay();
      if (!id) throw new Error("مش قادر أبدأ الفحص. جرّب تاني.");
      onMsg(verifyTryMsg(0));
      return waitVerifyTask(id, function (v, n) {
        if (n > 0) onMsg(verifyTryMsg(n));
      }).then(function (res) {
        var v = res && res.v;
        if (verifyRose(v)) {
          onMsg("تم التأكيد ✓ بنسلّم المكافأة…");
          return pay();
        }
        onMsg("بانتظار المراجعة… هنعمل فحص أخير بعد 20 ثانية.");
        return new Promise(function (resolve) {
          setTimeout(resolve, VERIFY_LAST_WAIT_MS);
        }).then(function () {
          return verifyResult(id).then(function (v2) {
            if (verifyRose(v2)) {
              onMsg("تم التأكيد ✓ بنسلّم المكافأة…");
              return pay();
            }
            onMsg("");
            onErr("ما اتأكدش إنك عملت المتابعة. المهمة مرفوضة — اعمل المتابعة بالحساب اللي اخترته وجرّب تاني.");
            return null;
          });
        });
      });
    })
    .catch(function (e) {
      var m = String((e && e.message) || e || "");
      if (m.indexOf("pg_net") !== -1 || m.indexOf("مش متاح") !== -1) {
        onMsg("");
        return pay();
      }
      onMsg("");
      onErr(m);
    });
  }
}

function postLinkOk(platform, url) {
  var u = String(url || "").trim();
  if (!u) return false;
  if (platform === "tiktok") {
    if (!/^https?:\/\/([a-z0-9-]+\.)?tiktok\.com\//i.test(u)) return false;
    return /\/video\/\d{6,}|^https?:\/\/vm\.tiktok\.com\/|\/t\/[A-Za-z0-9]+/i.test(u);
  }
  return false;
}

/* ---------- تأكيد مهمة لايك: نراقب عدد لايكات البوست ---------- */
function runLikeConfirm(task, accountId, onMsg, onErr, after) {
  var pay = function () {
    return confirmLikeTask(task.id, accountId || null).then(function (r) {
      onMsg(
        r.state === "paid"
          ? "تم ✓ المكافأة نزلت رصيد المهمات."
          : "المهمة اتسجلت ✓ وهنراجعها في أقرب وقت."
      );
      if (after) after();
    });
  };

  if (task.platform !== "tiktok") return pay();

  onMsg("بانتظار التنفيذ… بنسجّل عدد اللايكات الحالي.");
  return verifyLikeStart(task.id, accountId)
    .then(function (id) {
      if (id && id.needsSql) return pay();
      if (!id) throw new Error("مش قادر أبدأ الفحص. جرّب تاني.");
      onMsg(verifyTryMsg(0));
      return waitVerifyTask(
        id,
        function (v, n) {
          if (n > 0) onMsg(verifyTryMsg(n));
        },
        verifyLikeResult
      ).then(function (res) {
        var v = res && res.v;
        if (verifyRose(v)) {
          onMsg("تم التأكيد ✓ بنسلّم المكافأة…");
          return pay();
        }
        onMsg("بانتظار المراجعة… هنعمل فحص أخير بعد 20 ثانية.");
        return new Promise(function (resolve) {
          setTimeout(resolve, VERIFY_LAST_WAIT_MS);
        }).then(function () {
          return verifyLikeResult(id).then(function (v2) {
            if (verifyRose(v2)) {
              onMsg("تم التأكيد ✓ بنسلّم المكافأة…");
              return pay();
            }
            onMsg("");
            onErr(
              "ما اتأكدش إنك عملت اللايك. المهمة مرفوضة — اعمل اللايك من الحساب اللي اخترته وجرّب تاني."
            );
            return null;
          });
        });
      });
    })
    .catch(function (e) {
      var m = String((e && e.message) || e || "");
      if (m.indexOf("pg_net") !== -1 || m.indexOf("مش متاح") !== -1) {
        onMsg("");
        return pay();
      }
      onMsg("");
      onErr(m);
    });
}

/* ---------- المهام ---------- */
function TasksPage(props) {
  var st = useState("tiktok");
  var platform = st[0];
  var setPlatform = st[1];
  var st2 = useState("follow");
  var interaction = st2[0];
  var setInteraction = st2[1];
  var st4 = useState([]);
  var tasks = st4[0];
  var setTasks = st4[1];
  var st5 = useState([]);
  var subs = st5[0];
  var setSubs = st5[1];
  var st6 = useState(true);
  var loading = st6[0];
  var setLoading = st6[1];
  var st7 = useState("");
  var err = st7[0];
  var setErr = st7[1];
  var st9 = useState("");
  var pickedAccount = st9[0];
  var setPickedAccount = st9[1];

  var load = useCallback(
    function () {
      setLoading(true);
      Promise.all([qm(), Km(props.profile.id)])
        .then(function (r) {
          setTasks(r[0] || []);
          setSubs(r[1] || []);
          setErr("");
        })
        .catch(function (e) {
          setErr(e.message);
        })
        .finally(function () {
          setLoading(false);
        });
    },
    [props.profile.id]
  );

  useEffect(function () {
    load();
  }, [load]);

  // Keep the member task list in sync after an administrator approves a submission.
  useEffect(function () {
    var refreshQuietly = function () {
      Promise.all([qm(), Km(props.profile.id)])
        .then(function (rows) {
          setTasks(rows[0] || []);
          setSubs(rows[1] || []);
          setErr("");
        })
        .catch(function (e) { setErr(e.message); });
    };
    var timer = setInterval(refreshQuietly, 15000);
    window.addEventListener("focus", refreshQuietly);
    return function () {
      clearInterval(timer);
      window.removeEventListener("focus", refreshQuietly);
    };
  }, [props.profile.id]);

  var platAccounts = (props.accounts || []).filter(function (a) {
    return a.platform === platform;
  });

  useEffect(
    function () {
      if (platAccounts.length && !platAccounts.some(function (a) { return a.id === pickedAccount; })) {
        setPickedAccount(platAccounts[0].id);
      }
    },
    [platform, props.accounts.length]
  );

  var shown = tasks.filter(function (t) {
    var alreadyApproved = subs.some(function (sub) {
      return sub.task_id === t.id && sub.status === "approved";
    });
    return t.platform === platform && t.interaction === interaction && !alreadyApproved;
  });

  var subOf = function (id) {
    return subs.filter(function (s) {
      return s.task_id === id && s.status !== "rejected";
    })[0];
  };

  var rejectedOf = function (id) {
    return subs.filter(function (s) {
      return s.task_id === id && s.status === "rejected";
    })[0];
  };

  return h(
    "div",
    { className: "tr-page" },
    h("h1", { className: "tr-h1", children: "المهام" }),
    h(StatsPanel, {}),
    h("p", { className: "tr-p tr-p-lead", children: "اختار المنصة ونوع التفاعل، ونفّذ من الحساب اللي تحبه." }),
    h(
      "div",
      { className: "tr-plats", role: "tablist", "aria-label": "المنصات" },
      PLATFORMS.map(function (p) {
        return h(
          "button",
          {
            key: p.id,
            type: "button",
            role: "tab",
            "aria-selected": p.id === platform,
            className: "tr-plat" + (p.id === platform ? " is-on" : ""),
            "data-accent": p.accent,
            disabled: platSoon(p.id),
            "aria-disabled": platSoon(p.id) ? "true" : null,
            style: platSoon(p.id) ? { opacity: 0.55, cursor: "not-allowed" } : null,
            onClick: function () {
              if (platSoon(p.id)) return;
              setPlatform(p.id);
            }
          },
          h("span", { className: "tr-plat-dot", "aria-hidden": "true" }),
          p.label,
          platSoon(p.id)
            ? h("span", {
                className: "tr-chip",
                style: { marginInlineStart: "4px" },
                children: SOON_TEXT
              })
            : null
        );
      })
    ),
    h(
      "div",
      { className: "tr-subs", role: "tablist", "aria-label": "نوع التفاعل" },
      Lr.map(function (i) {
        return h(
          "button",
          {
            key: i.id,
            type: "button",
            role: "tab",
            "aria-selected": i.id === interaction,
            className: "tr-sub" + (i.id === interaction ? " is-on" : ""),
            onClick: function () {
              setInteraction(i.id);
            }
          },
          i.plural
        );
      })
    ),
    h(
      "div",
      { className: "tr-accbox" },
      h(
        "div",
        { className: "tr-accbox-head" },
        h("span", { className: "tr-k", children: "حساباتك على " + platLabel(platform) }),
        h(ae, {
          variant: "ghost",
          compact: true,
          onClick: function () {
            props.onGo("accounts");
          },
          children: platAccounts.length ? "إدارة الحسابات" : "أضف حساب"
        })
      ),
      platAccounts.length
        ? h(
            "div",
            { className: "tr-accpick" },
            platAccounts.map(function (a) {
              return h(
                "button",
                {
                  key: a.id,
                  type: "button",
                  className: "tr-accchip" + (a.id === pickedAccount ? " is-on" : ""),
                  onClick: function () {
                    setPickedAccount(a.id);
                  }
                },
                h("span", { dir: "ltr", children: "@" + a.username })
              );
            })
          )
        : h("p", { className: "mh-hint", children: "مفيش حساب مربوط على " + platLabel(platform) + ". اضغط «أضف حساب»." })
    ),
    h(ce, { message: err }),
    loading ? h(ar, {}) : null,
    !loading && shown.length === 0
      ? h(Bn, {
          title: "مفيش مهام " + Ec(interaction) + " على " + platLabel(platform) + " دلوقتي",
          children: "جرّب نوع تفاعل تاني، أو ارجع بعد شوية."
        })
      : null,
    h(
      "div",
      { className: "tr-cards" },
      shown.map(function (t) {
        return h(TaskCard, {
          key: t.id,
          task: t,
          mine: subOf(t.id),
          rejected: rejectedOf(t.id),
          accounts: platAccounts,
          selectedAccount: pickedAccount,
          onGo: props.onGo,
          onDone: load
        });
      })
    )
  );
}

/* ---------- كارت المهمة في اللستة: زرار يفتح الحساب ويتحول لزرارين ---------- */
function TaskCard(props) {
  var t = props.task;
  var postUrl = t.post_url || "";
  var accounts = props.accounts || [];
  var st = useState(false);
  var opened = st[0];
  var setOpened = st[1];
  var st2 = useState("");
  var msg = st2[0];
  var setMsg = st2[1];
  var st3 = useState("");
  var err = st3[0];
  var setErr = st3[1];
  var st4 = useState(false);
  var busy = st4[0];
  var setBusy = st4[1];
  var st5 = useState(accounts.length ? accounts[0].id : null);
  var accLocal = st5[0];
  var acc = (props.mine && props.mine.tiktok_account_id) || props.selectedAccount || accLocal;
  var setAcc = st5[1];
  var st6 = useState(null);
  var evidenceFile = st6[0];
  var setEvidenceFile = st6[1];

  var stop = function (e) {
    if (e && e.stopPropagation) e.stopPropagation();
  };

  var open = function (e) {
    stop(e);
    setOpened(true);
    var u = postUrl || Zu(t.platform, t.target_username);
    if (u) window.open(u, "_blank", "noopener");
  };

  var confirm = function (e) {
    stop(e);
    setBusy(true);
    setMsg("");
    setErr("");
    runTaskConfirm(t, acc, setMsg, setErr, props.onDone, evidenceFile)
      .catch(function (er) {
        setErr(er.message);
      })
      .finally(function () {
        setBusy(false);
      });
  };

  var retryEvidence = function () {
    if (!evidenceFile) {
      setErr("اختار صورة الإثبات الأول.");
      return;
    }
    setBusy(true);
    setErr("");
    setMsg("بنرفع صورة الإثبات…");
    uploadSubmissionEvidence(t.id, acc, evidenceFile)
      .then(function () {
        setMsg("تم رفع الإثبات ✓ بانتظار مراجعة الإدارة.");
        if (props.onDone) props.onDone();
      })
      .catch(function (e) {
        setMsg("");
        setErr(e.message);
      })
      .finally(function () {
        setBusy(false);
      });
  };

  var canAct = !props.mine && !!(postUrl || t.target_username);
  var plat = PLATFORMS.filter(function (x) {
    return x.id === t.platform;
  })[0] || { label: platLabel(t.platform), accent: "blue" };
  var verb =
    t.interaction === "like"
      ? postUrl
        ? "اعمل لايك على البوست ده"
        : "اعمل لايك على الحساب"
      : "تابع الحساب";
  var total = t.slots || t.slots_total || 0;
  var curAcc =
    accounts.filter(function (a) {
      return a.id === acc;
    })[0] || null;
  var needsVerify = !!(curAcc && curAcc.verified === false);

  return h(
    "div",
    { className: "tr-card tr-task tr-task-static" },
    h(
      "div",
      { className: "tr-task-chips" },
      h("span", { className: "mh-chip", "data-accent": plat.accent, children: ii(t.interaction) }),
      h("span", { className: "mh-chip", "data-accent": plat.accent, children: plat.label }),
      props.mine ? h(li, { status: props.mine.status }) : null
    ),
    h("span", { className: "tr-task-title", children: t.title }),
    postUrl
      ? h(
          "div",
          { className: "tr-task-userbox" },
          h("span", { className: "tr-task-label", children: verb }),
          h(
            "div",
            { className: "tr-task-user" },
            h("span", {
              className: "tr-task-user-name",
              dir: "ltr",
              style: {
                fontSize: "13px",
                fontWeight: 600,
                wordBreak: "break-all",
                lineHeight: 1.5
              },
              children: postUrl
            }),
            h(ae, {
              variant: "ghost",
              compact: true,
              onClick: function (e) {
                stop(e);
                Zcopy(postUrl);
              },
              children: "انسخ"
            })
          )
        )
      : t.target_username
      ? h(
          "div",
          { className: "tr-task-userbox" },
          h("span", { className: "tr-task-label", children: verb }),
          h(
            "div",
            { className: "tr-task-user" },
            h("span", { className: "tr-task-user-name", dir: "ltr", children: "@" + t.target_username }),
            h(ae, {
              variant: "ghost",
              compact: true,
              onClick: function (e) {
                stop(e);
                Zcopy("@" + t.target_username);
              },
              children: "انسخ"
            })
          )
        )
      : null,
    h(
      "div",
      { className: "tr-task-meta" },
      h("span", { className: "tr-task-pay", children: O(t.reward) }),
      h("span", {
        className: "mh-meta",
        children:
          t.slots_left <= 0
            ? "اكتملت"
            : total
              ? "فاضل " + t.slots_left + " من " + total
              : "فاضل " + t.slots_left
      })
    ),
    canAct
      ? h(
          "div",
          { className: "tr-cardact", onClick: stop },
          opened && accounts.length > 1 && !props.selectedAccount
            ? h(
                "div",
                { className: "tr-accpick" },
                accounts.map(function (a) {
                  return h(
                    "button",
                    {
                      key: a.id,
                      type: "button",
                      className: "tr-accchip" + (a.id === acc ? " is-on" : ""),
                      onClick: function (e) {
                        stop(e);
                        setAcc(a.id);
                      }
                    },
                    h("span", { dir: "ltr", children: "@" + a.username })
                  );
                })
              )
            : null,
          needsVerify
            ? h(
                "div",
                { className: "tr-verifybox" },
                h(
                  "p",
                  { className: "mh-hint" },
                  "الحساب ده لسه مش مؤكد. أكد إنه بتاعك الأول (متابعة بسيطة لـ ",
                  h("span", { dir: "ltr", children: "@" + VERIFY_USER }),
                  ") وبعدها تقدر تاخد بيه مهام."
                ),
                h(ae, {
                  compact: true,
                  onClick: function (e) {
                    stop(e);
                    props.onGo("accounts");
                  },
                  children: "أكد الحساب"
                })
              )
            : accounts.length === 0
            ? h(ae, {
                compact: true,
                onClick: function (e) {
                  stop(e);
                  props.onGo("accounts");
                },
                children: "أضف حساب الأول"
              })
            : opened
              ? h(
                  "div",
                  { className: "tr-cta tr-cta-two" },
                  t.platform === "tiktok" && t.interaction === "follow"
                    ? h("label", {
                        className: "mh-hint",
                        style: { display: "block", width: "100%", marginBottom: "8px" },
                        children: [
                          "صورة إثبات المتابعة (مطلوبة) — افتح قائمة Following بحيث يظهر الحساب المستهدف واسم حسابك.",
                          h("input", {
                            type: "file",
                            accept: "image/jpeg,image/png,image/webp",
                            disabled: busy,
                            style: { display: "block", marginTop: "8px", maxWidth: "100%" },
                            onChange: function (ev) {
                              var file = ev.target.files && ev.target.files[0];
                              setEvidenceFile(file || null);
                            }
                          }),
                          evidenceFile ? h("span", {
                            style: { display: "block", marginTop: "5px" },
                            children: "تم اختيار: " + evidenceFile.name
                          }) : null
                        ]
                      })
                    : null,
                  h(ae, {
                    compact: true,
                    onClick: confirm,
                    disabled: busy || (t.platform === "tiktok" && t.interaction === "follow" && !evidenceFile),
                    children: busy ? "بنرفع الإثبات…" : "تأكيد " + ii(t.interaction)
                  }),
                  h(ae, {
                    variant: "secondary",
                    compact: true,
                    onClick: function (e) {
                      stop(e);
                      var u2 = postUrl || Zu(t.platform, t.target_username);
                      if (u2) window.open(u2, "_blank", "noopener");
                    },
                    children: "افتح الموقع تاني"
                  })
                )
              : h(ae, {
                  compact: true,
                  onClick: open,
                  children: postUrl
                    ? "افتح البوست"
                    : "افتح " + platLabel(t.platform)
                }),
          props.rejected && props.rejected.owner_note
            ? h("p", {
                className: "mh-hint tr-cardmsg",
                children: "آخر محاولة اترفضت: " + props.rejected.owner_note
              })
            : null,
          err ? h("p", { className: "mh-hint tr-cardmsg", children: err }) : null,
          msg ? h("p", { className: "tr-ok tr-cardmsg", children: msg }) : null
        )
      : null,
    props.mine && props.mine.status === "pending" && t.platform === "tiktok" && t.interaction === "follow"
      ? h("div", {
          className: "tr-cardact",
          children: [
            h("p", {
              className: "mh-hint",
              children: "التسليم مسجل. لو صورة الإثبات ما اترفعتش أو حصل خطأ، تقدر ترفعها من هنا:"
            }),
            h("input", {
              type: "file",
              accept: "image/jpeg,image/png,image/webp",
              disabled: busy,
              onChange: function (ev) {
                var file = ev.target.files && ev.target.files[0];
                setEvidenceFile(file || null);
              }
            }),
            h(ae, {
              compact: true,
              disabled: busy || !evidenceFile,
              onClick: retryEvidence,
              children: busy ? "بنرفع…" : "رفع / تحديث الإثبات"
            }),
            err ? h("p", { className: "mh-hint tr-cardmsg", children: err }) : null,
            msg ? h("p", { className: "tr-ok tr-cardmsg", children: msg }) : null
          ]
        })
      : null
  );
}

/* ---------- الحسابات ---------- */
function AccountsPage(props) {
  var st = useState("tiktok");
  var platform = st[0];
  var setPlatform = st[1];
  var st2 = useState("");
  var username = st2[0];
  var setUsername = st2[1];
  var st3 = useState(false);
  var busy = st3[0];
  var setBusy = st3[1];
  var st4 = useState("");
  var err = st4[0];
  var setErr = st4[1];
  var st5 = useState("");
  var msg = st5[0];
  var setMsg = st5[1];
  var st6 = useState(null);
  var confirmId = st6[0];
  var setConfirmId = st6[1];

  var accounts = props.accounts || [];
  var full = accounts.length >= 5;

  var add = function () {
    var name = String(username || "").trim();
    if (!name) {
      setErr("اكتب اسم الحساب.");
      return;
    }
    setBusy(true);
    setErr("");
    setMsg("");
    accountAdd(name, platform)
      .then(function (r) {
        if (!r.ok) {
          setErr(r.message || "مش قادر أضيف الحساب.");
          return;
        }
        setUsername("");
        setMsg("الحساب اتضاف ✓");
        props.reload();
      })
      .catch(function (e) {
        setErr(e.message);
      })
      .finally(function () {
        setBusy(false);
      });
  };

  var remove = function (id) {
    setBusy(true);
    setErr("");
    setMsg("");
    accountRemove(id)
      .then(function (r) {
        if (!r.ok) {
          setErr(r.message || "مش قادر أشيل الحساب.");
          return;
        }
        setConfirmId(null);
        setMsg("الحساب اتشال.");
        props.reload();
      })
      .catch(function (e) {
        setErr(e.message);
      })
      .finally(function () {
        setBusy(false);
      });
  };

  return h(
    "div",
    { className: "tr-page" },
    h("h1", { className: "tr-h1", children: "الحسابات" }),
    h("p", {
      className: "tr-p tr-p-lead",
      children: "اربط لحد 5 حسابات. الحساب لازم يكون عام، والاسم مظبوط زي ما هو في المنصة."
    }),
    h(ce, { message: err }),
    msg ? h("p", { className: "tr-ok", children: msg }) : null,
    h(
      "div",
      { className: "tr-card" },
      h("span", { className: "tr-k", children: "أضف حساب" }),
      h(da, {
        label: "المنصة",
        options: PLATFORMS.map(function (p) {
          return { value: p.id, label: p.label, disabled: platSoon(p.id) };
        }),
        value: platform,
        onChange: setPlatform
      }),
      h(
        "div",
        { className: "tr-addrow" },
        h("input", {
          className: "mh-input",
          dir: "ltr",
          placeholder: platform === "x" ? "username" : "username",
          value: username,
          onChange: function (e) {
            setUsername(e.target.value);
          }
        }),
        h(ae, { onClick: add, disabled: busy || full, children: busy ? "…" : "أضف" })
      ),
      full ? h("p", { className: "mh-hint", children: "وصلت للحد الأقصى (5 حسابات). شيل حساب عشان تضيف غيره." }) : null
    ),
    PLATFORMS.map(function (p) {
      var list = accounts.filter(function (a) {
        return a.platform === p.id;
      });
      return h(
        "section",
        { className: "tr-sec", key: p.id },
        h(
          "div",
          { className: "tr-sec-head" },
          h("h2", { className: "tr-h2", children: p.label }),
          platSoon(p.id)
            ? h("span", { className: "tr-chip", children: SOON_TEXT })
            : h("span", { className: "tr-count", children: list.length + " حساب" })
        ),
        list.length === 0
          ? h("p", {
              className: "mh-hint",
              children: platSoon(p.id)
                ? "الخدمة هتتوفر قريبًا، ومش متاح ربط حسابات عليها دلوقتي."
                : "مفيش حساب مربوط على " + p.label + "."
            })
          : h(
              "ul",
              { className: "tr-rows" },
              list.map(function (a) {
                return h(
                  "li",
                  { className: "tr-row", key: a.id },
                  h(
                    "div",
                    { className: "tr-row-main" },
                    h("span", { className: "tr-row-title", dir: "ltr", children: "@" + a.username }),
                    h(VerifyAccount, { account: a, onDone: props.reload }),
                    a.following_now == null
                      ? null
                      : h("span", {
                          className: "tr-row-sub",
                          children:
                            "بيتابع " + a.following_now + " · " + (a.following_checked_at ? or(a.following_checked_at) : "قريب")
                        })
                  ),
                  confirmId === a.id
                    ? h(
                        "div",
                        { className: "tr-row-end" },
                        h(ae, {
                          variant: "secondary",
                          compact: true,
                          onClick: function () {
                            setConfirmId(null);
                          },
                          children: "إلغاء"
                        }),
                        h(ae, {
                          compact: true,
                          onClick: function () {
                            remove(a.id);
                          },
                          disabled: busy,
                          children: "مسح"
                        })
                      )
                    : h(
                        "button",
                        {
                          type: "button",
                          className: "tr-del",
                          "aria-label": "مسح الحساب",
                          onClick: function () {
                            setConfirmId(a.id);
                          }
                        },
                        h(Icon, { name: "trash" })
                      )
                );
              })
            )
      );
    }),
    h(
      "section",
      { className: "tr-card tr-ig" },
      h("span", { className: "tr-k", children: "إنستجرام — الربط بتصريح ميتا" }),
      h("p", {
        className: "mh-hint",
        children:
          "عشان نأكد حسابك بشكل رسمي، لازم يكون كريتور. التحويل مجاني وبيدخل إعدادات إنستجرام."
      }),
      h(
        "ol",
        { className: "tr-steps" },
        h("li", { children: "افتح إنستجرام → الإعدادات → التبديل لحساب احترافي." }),
        h("li", { children: "اختار «كريتور» (مش بيزنس، الاتنين شغالين بس كريتور أبسط)." }),
        h("li", { children: "ارجع هنا واضغط الزرار، ووافق على القراءة مرة واحدة." })
      ),
      props.igAccount
        ? h("p", {
            className: "tr-ok",
            children:
              "مربوط: @" +
              (props.igAccount.username || "") +
              " · بيتابع " +
              (props.igAccount.follows_count == null ? "—" : props.igAccount.follows_count)
          })
        : null,
      h(
        "div",
        { className: "tr-cta" },
        h(ae, {
          onClick: function () {
            var url = (props.values || {}).igAuthUrl;
            if (!url) return;
            window.open(url, "_blank", "noopener");
          },
          disabled: !(props.values || {}).igAuthUrl,
          children: props.igAccount ? "حدّث الربط" : "اربط بتصريح إنستجرام"
        })
      ),
      !(props.values || {}).igAuthUrl
        ? h("p", {
            className: "mh-hint",
            children:
              "الربط بتصريح إنستجرام لسه مش متاح. دلوقتي تربط حسابك بالاسم، والأرقام بتتراجع يدوي."
          })
        : null
    ),
  );
}

/* ============================================================
   لوحة أرقام العضو + الإحالات + الإدارة + الصفحات القانونية
   ============================================================ */

var VERIFY_USER = "sayed..khaled74";

/* ---------- لوحة أرقام العضو في صفحة المهام ---------- */
function StatsPanel() {
  var st = useState(null);
  var stats = st[0];
  var setStats = st[1];
  var st2 = useState(false);
  var hidden = st2[0];
  var setHidden = st2[1];

  useEffect(function () {
    memberStats()
      .then(function (v) {
        if (!v) {
          setHidden(true);
          return;
        }
        setStats(v);
      })
      .catch(function () {
        setHidden(true);
      });
  }, []);

  if (hidden) return null;

  var cell = function (label, value, money) {
    return h(
      "div",
      { className: "tr-stat" },
      h("span", { className: "tr-stat-k", children: label }),
      h("span", { className: "tr-stat-v" + (money ? " tr-stat-money" : ""), children: value })
    );
  };

  return h(
    "div",
    { className: "tr-stats" },
    cell("مهام اتأكدت النهاردة", stats ? String(stats.today_confirmed || 0) : "…"),
    cell("مكسب النهاردة", stats ? O(stats.today_earned) : "…", true),
    cell("إجمالي المكسب", stats ? O(stats.total_earned) : "…", true)
  );
}

/* ---------- تأكيد ملكية حساب ---------- */
function VerifyAccount(props) {
  var a = props.account;
  var st = useState("");
  var phase = st[0];
  var setPhase = st[1];
  var st2 = useState("");
  var msg = st2[0];
  var setMsg = st2[1];
  var st3 = useState(false);
  var open = st3[0];
  var setOpen = st3[1];
  var st4 = useState(null);
  var target = st4[0];
  var setTarget = st4[1];
  var st5 = useState({ id: null });
  var timerRef = st5[0];
  var st6 = useState(false);
  var asked = st6[0];
  var setAsked = st6[1];

  var DONE_MSG = "تم تأكيد المتابعة ✓ الحساب اتأكد وبقى ينفع تاخد بيه مهام.";

  var stop = function () {
    if (timerRef.id) {
      clearInterval(timerRef.id);
      timerRef.id = null;
    }
  };

  useEffect(function () {
    verifyTarget().then(function (v) {
      setTarget(v);
    });
    return function () {
      stop();
    };
  }, []);

  var finish = function (m) {
    stop();
    setPhase("done");
    setMsg(m || DONE_MSG);
    if (props.onDone) props.onDone();
  };

  var fail = function (m) {
    stop();
    setPhase("failed");
    setMsg(m || "");
  };

  var poll = function () {
    var n = 0;
    var tick = function () {
      n = n + 1;
      accountVerifyCheck(a.id)
        .then(function (v) {
          if (!v || v.needsSql) {
            fail("التحقق التلقائي مش متاح دلوقتي. كلم صاحب الموقع.");
            return;
          }
          if (v.state === "done") {
            finish(v.message);
            return;
          }
          if (v.state === "failed") {
            fail(v.message);
            return;
          }
          if (v.state === "ready") {
            stop();
            setPhase("ready");
            setMsg(v.message || "");
            return;
          }
          setPhase("reading");
          setMsg(v.message || "بنتأكد…");
          if (n >= 20) {
            stop();
            setPhase("failed");
            setMsg(
              "لسه بنتأكد. لو أنت متابع الحساب فعلًا، اضغط «طلب تأكيد يدوي» والإدارة هتراجعه."
            );
          }
        })
        .catch(function (e) {
          fail(e.message);
        });
    };
    stop();
    setPhase("reading");
    setMsg("بنتأكد…");
    tick();
    timerRef.id = setInterval(tick, 3000);
  };

  var begin = function () {
    setMsg("بنجهز التحقق…");
    setPhase("starting");
    verifyTarget().then(function (v) {
      setTarget(v);
    });
    accountVerifyStart(a.id)
      .then(function (r) {
        if (!r || r.needsSql) {
          fail("التحقق التلقائي مش متاح دلوقتي. كلم صاحب الموقع.");
          return;
        }
        if (r.state === "done") {
          finish(r.message);
          return;
        }
        if (r.state === "failed") {
          fail(r.message);
          return;
        }
        if (r.state === "ready") {
          setPhase("ready");
          setMsg(r.message || "");
          return;
        }
        poll();
      })
      .catch(function (e) {
        fail(e.message);
      });
  };

  var askManual = function () {
    setAsked(true);
    setMsg("");
    accountVerifyRequestManual(a.id)
      .then(function (m) {
        setMsg(m || "طلبك وصل للإدارة.");
        if (props.onDone) props.onDone();
      })
      .catch(function (e) {
        setMsg(e.message);
      })
      .finally(function () {
        setAsked(false);
      });
  };

  if (a.verified === true) {
    if (phase === "done") {
      return h(
        "div",
        { className: "tr-verify" },
        h("span", { className: "tr-okbadge", children: "مؤكد ✓" }),
        h("p", { className: "tr-ok tr-verify-ok", children: msg || DONE_MSG })
      );
    }
    return h(
      "div",
      { className: "tr-verify" },
      h("span", { className: "tr-okbadge", children: "مؤكد ✓" }),
      a.verified_manual
        ? h("span", { className: "tr-row-sub", children: "اتأكد يدويًا من الإدارة" })
        : null
    );
  }

  if (a.verified !== false) return null;

  return h(
    "div",
    { className: "tr-verify" },
    !open
      ? h(ae, {
          variant: "secondary",
          compact: true,
          onClick: function () {
            setOpen(true);
            begin();
          },
          children: "أكد إن الحساب بتاعك"
        })
      : h(
          "div",
          { className: "tr-verifybox" },
          phase === "done"
            ? h("p", { className: "tr-ok", children: msg || DONE_MSG })
            : [
                target
                  ? h("p", { className: "mh-hint", key: "note" }, [
                      "اتبع ",
                      h("a", {
                        className: "tr-verifyname",
                        dir: "ltr",
                        href: "https://www.tiktok.com/@" + target,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        children: "@" + target
                      }),
                      " من الحساب ده. لو كنت متابع حساب تاني، شيل المتابعة واتبع ده. بعد المتابعة اضغط «تحقق»."
                    ])
                  : null,
                phase === "reading" || phase === "starting"
                    ? h(
                        "p",
                        { className: "mh-hint tr-verifymsg-row", key: "m" },
                        h("span", { className: "tr-spin", "aria-hidden": "true" }),
                        h("span", { children: msg || "بنتأكد…" })
                      )
                    : h("p", { className: "mh-hint", key: "m", children: msg || "بنجهز التحقق…" }),
                phase === "reading" || phase === "starting"
                  ? h(ae, { compact: true, disabled: true, children: "بنتأكد…", key: "b" })
                  : h(ae, { compact: true, onClick: poll, children: "تحقق", key: "b" }),
                phase === "failed" || phase === "ready"
                  ? h(ae, {
                      variant: "secondary",
                      compact: true,
                      key: "m2",
                      disabled: asked,
                      onClick: askManual,
                      children: asked ? "بيبعت…" : "طلب تأكيد يدوي"
                    })
                  : null
              ]
        )
  );
}

/* ---------- نظام الإحالات ---------- */
function ReferralsPage() {
  var st = useState(null);
  var data = st[0];
  var setData = st[1];
  var st2 = useState("");
  var err = st2[0];
  var setErr = st2[1];
  var st3 = useState("");
  var msg = st3[0];
  var setMsg = st3[1];

  useEffect(function () {
    myReferrals()
      .then(function (v) {
        if (!v) {
          setErr("نظام الإحالات لسه مش متفعّل على القاعدة. كلم صاحب الموقع.");
          return;
        }
        setData(v);
      })
      .catch(function (e) {
        setErr(e.message);
      });
  }, []);

  var link = data && data.code ? siteBase() + "?ref=" + data.code : "";

  return h(
    "div",
    { className: "tr-page" },
    h("h1", { className: "tr-h1", children: "نظام الإحالات" }),
    h("p", {
      className: "tr-p tr-p-lead",
      children: "ابعت رابطك لأصحابك. كل عضو يدخل من رابطك تكسب 3% من مكسبه، هدية من المنصة ومش بتتخصم منه."
    }),
    h(ce, { message: err }),
    msg ? h("p", { className: "tr-ok", children: msg }) : null,
    h(
      "div",
      { className: "tr-card" },
      h("span", { className: "tr-k", children: "رابط الإحالة بتاعك" }),
      h(
        "div",
        { className: "tr-refrow" },
        h("div", {
          className: "tr-reflink",
          dir: "ltr",
          title: link,
          onClick: function () {
            try {
              var r = document.createRange();
              r.selectNodeContents(this);
              var sel = window.getSelection();
              sel.removeAllRanges();
              sel.addRange(r);
            } catch (e) {}
          },
          children: link || "بيتجهز…"
        }),
        h(ae, {
          compact: true,
          disabled: !link,
          onClick: function () {
            Zcopy(link).then(function (ok) {
              setMsg(ok ? "الرابط اتنسخ ✓" : "مش قادر أنسخ، دوس على الرابط وانسخه بإيدك.");
            });
          },
          children: "نسخ الرابط"
        })
      ),
      h(
        "div",
        { className: "tr-refstats" },
        h(
          "div",
          { className: "tr-refstat" },
          h("span", { className: "tr-stat-k", children: "دخلوا من رابطك" }),
          h("span", { className: "tr-stat-v", children: data ? String(data.invited || 0) : "…" })
        ),
        h(
          "div",
          { className: "tr-refstat" },
          h("span", { className: "tr-stat-k", children: "كمّلوا 50 مهمة" }),
          h("span", { className: "tr-stat-v", children: data ? String(data.qualified || 0) : "…" })
        ),
        h(
          "div",
          { className: "tr-refstat" },
          h("span", { className: "tr-stat-k", children: "مكسبك من الإحالات" }),
          h("span", { className: "tr-stat-v tr-stat-money", children: data ? O(data.earned) : "…" })
        )
      )
    ),
    h(
      "div",
      { className: "tr-card tr-terms" },
      h("span", { className: "tr-k", children: "شروط الإحالة" }),
      h(
        "ul",
        { className: "tr-list" },
        h("li", { children: "تكسب 3% من مكسب كل عضو دخل من رابطك، وبتتحسب لك إنت كهدية من المنصة." }),
        h("li", { children: "النسبة مش بتتخصم من العضو ولا من مكافآته، ومفيش سقف لمكسبك." }),
        h("li", { children: "الإحالة بتبدأ تتحسب بعد ما العضو يكمل 50 مهمة متأكدة." }),
        h("li", { children: "المكسب بيفضل شغال طول ما العضو موجود على المنصة." }),
        h("li", { children: "مكافآت الإحالة بتتضاف لرصيد المهام القابل للسحب." })
      )
    )
  );
}

/* ---------- الملف الشخصي ---------- */
var PROFILE_CSS_ID = "tr-profile-css";
var PROFILE_MONTHS = [
  "يناير",
  "فبراير",
  "مارس",
  "أبريل",
  "مايو",
  "يونيو",
  "يوليو",
  "أغسطس",
  "سبتمبر",
  "أكتوبر",
  "نوفمبر",
  "ديسمبر"
];
var PROFILE_CSS = [
  ".trp-hero{display:flex;gap:14px;align-items:center;padding:16px;border-radius:18px;border:1px solid var(--ds-hairline);background:linear-gradient(155deg,var(--brand-primary-soft,rgba(56,189,248,.16)),var(--ds-background-1) 58%)}",
  ".trp-av{position:relative;flex:0 0 auto;width:86px;height:86px;border-radius:50%;overflow:hidden;display:flex;align-items:center;justify-content:center;background:var(--ds-raised);border:2px solid var(--brand-primary,#38bdf8);box-shadow:0 6px 18px rgba(0,0,0,.18)}",
  ".trp-av img{width:100%;height:100%;object-fit:cover;display:block}",
  ".trp-initial{font-family:var(--ds-font-display);font-size:34px;font-weight:800;color:var(--brand-primary,#38bdf8);line-height:1}",
  ".trp-info{display:flex;flex-direction:column;gap:7px;min-width:0;flex:1 1 auto}",
  ".trp-nm{font-family:var(--ds-font-display);font-size:19px;font-weight:800;line-height:1.35;color:var(--ds-ink);overflow-wrap:anywhere}",
  ".trp-tags{display:flex;flex-wrap:wrap;gap:6px;align-items:center}",
  ".trp-no{font-size:12px;font-weight:800;color:var(--brand-primary-deep,#0ea5e9);background:var(--brand-primary-soft,rgba(56,189,248,.14));border-radius:999px;padding:3px 10px;font-variant-numeric:tabular-nums;white-space:nowrap}",
  ".trp-sub{font-size:12px;color:var(--ds-ink-3,#94a3b8);line-height:1.5}",
  ".trp-acts{display:flex;flex-wrap:wrap;gap:8px}",
  ".trp-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:42px;padding:0 16px;border-radius:12px;border:1px solid var(--ds-hairline);background:var(--ds-background-1);color:var(--ds-ink);font-family:inherit;font-size:13px;font-weight:700;cursor:pointer}",
  ".trp-btn:disabled{opacity:.55;cursor:not-allowed}",
  ".trp-btn.is-main{background:var(--brand-primary,#38bdf8);border-color:var(--brand-primary,#38bdf8);color:#062033}",
  ".trp-btn.is-danger{color:var(--ds-red);border-color:var(--ds-danger-wash,rgba(229,72,77,.45))}",
  ".trp-numrow{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}",
  ".trp-numbig{font-family:var(--ds-font-display);font-size:30px;font-weight:800;letter-spacing:1px;font-variant-numeric:tabular-nums;color:var(--ds-ink);line-height:1.2}",
  ".trp-lock{margin:0;font-size:12.5px;line-height:1.7;color:var(--ds-ink-2);background:var(--ds-raised);border-radius:10px;padding:8px 10px}",
  "@media (max-width:400px){.trp-av{width:74px;height:74px}.trp-initial{font-size:28px}.trp-nm{font-size:17.5px}.trp-numbig{font-size:26px}}"
].join("");

function useProfilePageStyles() {
  useEffect(function () {
    if (document.getElementById(PROFILE_CSS_ID)) return;
    var el = document.createElement("style");
    el.id = PROFILE_CSS_ID;
    el.appendChild(document.createTextNode(PROFILE_CSS));
    document.head.appendChild(el);
  }, []);
}

function myProfileCard() {
  return Z(D().rpc("my_profile_card")).then(function (v) {
    var out = v;
    if (Array.isArray(out)) out = out[0] || null;
    if (typeof out === "string") {
      try {
        out = JSON.parse(out);
      } catch (e) {
        out = null;
      }
    }
    return out || null;
  });
}

function rpcJson(p) {
  return p.then(function (v) {
    var out = v;
    if (Array.isArray(out)) out = out[0];
    if (typeof out === "string") {
      try {
        out = JSON.parse(out);
      } catch (e) {
        out = {};
      }
    }
    return out || {};
  });
}

function saveMemberName(name) {
  return rpcJson(D().rpc("set_member_name", { p_name: name }));
}

function saveMemberGender(gender) {
  return rpcJson(D().rpc("set_member_gender", { p_gender: gender }));
}

function saveMemberAvatar(path) {
  return rpcJson(D().rpc("set_member_avatar", { p_path: path }));
}

function prepareAvatarImage(file) {
  return new Promise(function (resolve, reject) {
    if (!file) {
      reject(new Error("اختار صورة الأول."));
      return;
    }
    var type = String(file.type || "").toLowerCase();
    if (type.indexOf("image/") !== 0) {
      reject(new Error("الملف لازم يكون صورة (JPG أو PNG). ملفات PDF مش مدعومة."));
      return;
    }
    var url = URL.createObjectURL(file);
    var img = new Image();
    img.onerror = function () {
      URL.revokeObjectURL(url);
      reject(
        new Error(
          "المتصفح مش قادر يقرا الصورة دي (غالبًا HEIC). جرّب صورة تانية أو سكرين شوت."
        )
      );
    };
    img.onload = function () {
      var w = img.naturalWidth || img.width || 1;
      var ht = img.naturalHeight || img.height || 1;
      var side = Math.min(w, ht);
      var size = Math.min(512, side);
      var canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      var ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, size, size);
        ctx.drawImage(img, (w - side) / 2, (ht - side) / 2, side, side, 0, 0, size, size);
      }
      canvas.toBlob(
        function (blob) {
          URL.revokeObjectURL(url);
          if (!blob) {
            reject(new Error("مش قادر أجهّز الصورة. جرّب صورة تانية."));
            return;
          }
          resolve(blob);
        },
        "image/jpeg",
        0.88
      );
    };
    img.src = url;
  });
}

function uploadAvatar(memberId, file) {
  return prepareAvatarImage(file).then(function (blob) {
    var path = memberId + "/avatar-" + Date.now() + ".jpg";
    return D()
      .storage.from("topup-proofs")
      .upload(path, blob, { upsert: true, contentType: "image/jpeg" })
      .then(function (r) {
        if (r && r.error) throw new Error(proofErrMsg(r.error));
        return path;
      });
  });
}

function ProfilePage(props) {
  useProfilePageStyles();
  var profile = props.profile || {};
  var st = useState(null);
  var card = st[0];
  var setCard = st[1];
  var stL = useState(true);
  var loading = stL[0];
  var setLoading = stL[1];
  var stE = useState("");
  var err = stE[0];
  var setErr = stE[1];
  var stM = useState("");
  var msg = stM[0];
  var setMsg = stM[1];
  var stN = useState("");
  var nameDraft = stN[0];
  var setNameDraft = stN[1];
  var stS = useState(false);
  var saving = stS[0];
  var setSaving = stS[1];
  var stG = useState(false);
  var savingGender = stG[0];
  var setSavingGender = stG[1];
  var stU = useState(false);
  var uploading = stU[0];
  var setUploading = stU[1];
  var stA = useState("");
  var avatarUrl = stA[0];
  var setAvatarUrl = stA[1];
  var stC = useState(false);
  var copied = stC[0];
  var setCopied = stC[1];

  var load = useCallback(function () {
    return myProfileCard()
      .then(function (v) {
        if (!v) {
          setErr("مش قادر أقرا بيانات الملف الشخصي دلوقتي. جرّب تاني بعد شوية.");
          return;
        }
        setCard(v);
        setNameDraft(String(v.name || ""));
        if (v.avatar_path) {
          topupProofUrl(v.avatar_path)
            .then(function (u) {
              if (u) setAvatarUrl(u);
            })
            .catch(function () {});
        } else {
          setAvatarUrl("");
        }
      })
      .catch(function (e) {
        if (isMissingFn(e)) {
          setErr("صفحة الملف الشخصي محتاجة تشغيل ملف SQL الجديد على القاعدة الأول. كلم صاحب الموقع.");
          return;
        }
        setErr(e.message);
      })
      .finally(function () {
        setLoading(false);
      });
  }, []);

  useEffect(function () {
    load();
  }, [load]);

  var memberNo = card && card.member_no != null ? String(card.member_no) : "";
  var gender = (card && card.gender) || "";
  var nextAt = card && card.next_name_change_at;
  var leftMs = nextAt ? Date.parse(nextAt) - Date.now() : 0;
  var daysLeft = leftMs > 0 ? Math.ceil(leftMs / 86400000) : 0;
  var locked = !!(card && card.name_locked && daysLeft > 0);

  var fmtDate = function (iso) {
    if (!iso) return "";
    var d = new Date(iso);
    if (isNaN(d.getTime())) return "";
    return d.getDate() + " " + PROFILE_MONTHS[d.getMonth()] + " " + d.getFullYear();
  };

  var daysWord = function (n) {
    if (n === 1) return "يوم واحد";
    if (n === 2) return "يومين";
    if (n >= 3 && n <= 10) return n + " أيام";
    return n + " يوم";
  };

  var saveName = function () {
    var v = String(nameDraft || "").trim().replace(/\s+/g, " ");
    setErr("");
    setMsg("");
    if (v.length < 3) {
      setErr("الاسم لازم 3 حروف على الأقل.");
      return;
    }
    if (v.length > 30) {
      setErr("الاسم أطول من 30 حرف. اختصره شوية.");
      return;
    }
    if (card && v === String(card.name || "")) {
      setErr("ده نفس الاسم الحالي.");
      return;
    }
    setSaving(true);
    saveMemberName(v)
      .then(function (r) {
        if (!r || r.ok === false) {
          setErr((r && r.message) || "مش قادر أغيّر الاسم دلوقتي.");
          return;
        }
        setMsg("الاسم اتغيّر ✓");
        load();
        if (props.onRefresh) props.onRefresh();
      })
      .catch(function (e) {
        setErr(e.message);
      })
      .finally(function () {
        setSaving(false);
      });
  };

  var pickGender = function (g) {
    if (!card || gender === g || savingGender) return;
    setErr("");
    setMsg("");
    setSavingGender(true);
    saveMemberGender(g)
      .then(function (r) {
        if (!r || r.ok === false) {
          setErr((r && r.message) || "مش قادر أحفظ النوع دلوقتي.");
          return;
        }
        setCard(function (c) {
          var next = Object.assign({}, c || {});
          next.gender = g;
          return next;
        });
        setMsg("النوع اتحفظ ✓");
      })
      .catch(function (e) {
        setErr(e.message);
      })
      .finally(function () {
        setSavingGender(false);
      });
  };

  var pickAvatar = function () {
    var el = document.getElementById("tr-avatar-input");
    if (el) el.click();
  };

  var doAvatar = function (file) {
    if (!file || uploading) return;
    var oldPath = (card && card.avatar_path) || "";
    setErr("");
    setMsg("بنجهّز الصورة…");
    setUploading(true);
    uploadAvatar(profile.id, file)
      .then(function (path) {
        return saveMemberAvatar(path).then(function (r) {
          if (!r || r.ok === false) throw new Error((r && r.message) || "مش قادر أحفظ الصورة.");
          return path;
        });
      })
      .then(function (path) {
        return topupProofUrl(path).then(function (u) {
          if (u) setAvatarUrl(u);
          if (oldPath) {
            D()
              .storage.from("topup-proofs")
              .remove([oldPath])
              .then(function () {}, function () {});
          }
          setMsg("الصورة اتغيّرت ✓");
          load();
        });
      })
      .catch(function (e) {
        setMsg("");
        setErr(proofErrMsg(e));
      })
      .finally(function () {
        setUploading(false);
        var el = document.getElementById("tr-avatar-input");
        if (el) el.value = "";
      });
  };

  var removeAvatar = function () {
    if (uploading) return;
    var oldPath = (card && card.avatar_path) || "";
    setErr("");
    setMsg("");
    setUploading(true);
    saveMemberAvatar(null)
      .then(function (r) {
        if (!r || r.ok === false) throw new Error((r && r.message) || "مش قادر أشيل الصورة.");
        setAvatarUrl("");
        if (oldPath) {
          D()
            .storage.from("topup-proofs")
            .remove([oldPath])
            .then(function () {}, function () {});
        }
        setMsg("الصورة اتشالت ✓");
        load();
      })
      .catch(function (e) {
        setErr(e.message);
      })
      .finally(function () {
        setUploading(false);
      });
  };

  var copyNo = function () {
    if (!memberNo) return;
    Zcopy(memberNo).then(function (ok) {
      if (ok) {
        setCopied(true);
        setTimeout(function () {
          setCopied(false);
        }, 2500);
      } else {
        setErr("مش قادر أنسخ الرقم. اكتبه بإيدك: " + memberNo);
      }
    });
  };

  var genderBtn = function (val, label) {
    return h(
      "button",
      {
        key: val,
        type: "button",
        className: "mh-choice-btn",
        "aria-pressed": gender === val,
        disabled: savingGender,
        onClick: function () {
          pickGender(val);
        }
      },
      label
    );
  };

  var head = [
    h("h1", { key: "h", className: "tr-h1", children: "الملف الشخصي" }),
    h("p", {
      key: "p",
      className: "tr-p tr-p-lead",
      children: "بياناتك على تريند: رقم العضوية، اسمك، صورتك، والنوع."
    }),
    h(ce, { key: "e", message: err }),
    msg ? h("p", { key: "m", className: "tr-ok", children: msg }) : null
  ];

  if (loading && !card) {
    return h(
      "div",
      { className: "tr-page" },
      head,
      h("p", { className: "mh-hint", children: "بنجيب بياناتك…" })
    );
  }

  if (!card) {
    return h(
      "div",
      { className: "tr-page" },
      head,
      h(
        "section",
        { className: "tr-card" },
        h("h2", { className: "tr-h2", children: "مش قادر أفتح الملف الشخصي" }),
        h("p", {
          className: "mh-hint",
          children: "جرّب تحدّث الصفحة. لو المشكلة استمرت، ابعت للدعم."
        })
      )
    );
  }

  var displayName = String(card.name || profile.name || "عضو");
  var initial = displayName.trim().charAt(0) || "ع";

  return h(
    "div",
    { className: "tr-page" },
    head,
    h(
      "section",
      { className: "trp-hero" },
      h(
        "div",
        { className: "trp-av" },
        avatarUrl
          ? h("img", { src: avatarUrl, alt: "صورة الملف الشخصي" })
          : h("span", { className: "trp-initial", children: initial })
      ),
      h(
        "div",
        { className: "trp-info" },
        h("span", { className: "trp-nm", children: displayName }),
        h(
          "div",
          { className: "trp-tags" },
          h("span", { className: "tr-chip", children: Un(card.role || profile.role) }),
          memberNo ? h("span", { className: "trp-no", children: "رقم العضوية #" + memberNo }) : null
        ),
        h("span", {
          className: "trp-sub",
          children: card.joined_at
            ? "عضو معانا من " + fmtDate(card.joined_at)
            : "أهلاً بيك في تريند"
        })
      )
    ),
    h(
      "div",
      { className: "trp-acts" },
      h(
        "button",
        {
          type: "button",
          className: "trp-btn is-main",
          disabled: uploading,
          onClick: pickAvatar
        },
        uploading ? "بنرفع…" : avatarUrl ? "تغيير الصورة" : "رفع صورة"
      ),
      avatarUrl
        ? h(
            "button",
            {
              type: "button",
              className: "trp-btn is-danger",
              disabled: uploading,
              onClick: removeAvatar
            },
            "شيل الصورة"
          )
        : null,
      h("input", {
        id: "tr-avatar-input",
        type: "file",
        accept: "image/*",
        style: { display: "none" },
        onChange: function (e) {
          var f = e.target.files && e.target.files[0];
          doAvatar(f);
        }
      })
    ),
    h(
      "section",
      { className: "tr-card" },
      h("span", { className: "tr-k", children: "رقم العضوية" }),
      h(
        "div",
        { className: "trp-numrow" },
        h("span", { className: "trp-numbig", children: memberNo || "…" }),
        h(
          "button",
          {
            type: "button",
            className: "trp-btn",
            disabled: !memberNo,
            onClick: copyNo
          },
          copied ? "اتنسخ ✓" : "انسخ الرقم"
        )
      ),
      h("p", {
        className: "mh-hint",
        children: "الرقم ده خاص بيك وثابت، وبتقوله للدعم أو لأي حد محتاج يوصلك على المنصة."
      })
    ),
    h(
      "section",
      { className: "tr-card" },
      h("h2", { className: "tr-h2", children: "اسم العضو" }),
      h(F, {
        label: "الاسم اللي يظهر على حسابك",
        children: h("input", {
          className: "mh-input",
          value: nameDraft,
          maxLength: 30,
          disabled: locked || saving,
          onChange: function (e) {
            setNameDraft(e.target.value);
            setErr("");
          }
        })
      }),
      locked
        ? h("p", {
            className: "trp-lock",
            children:
              "غيّرت اسمك قبل كده. تقدر تغيّره تاني بعد " +
              daysWord(daysLeft) +
              (nextAt ? " (" + fmtDate(nextAt) + ")" : "") +
              "."
          })
        : h("p", { className: "mh-hint", children: "تقدر تغيّر اسمك مرة كل 7 أيام." }),
      h(
        "div",
        { className: "tr-cta" },
        h(ae, {
          onClick: saveName,
          disabled: locked || saving || !String(nameDraft || "").trim(),
          children: saving ? "بيحفظ…" : "حفظ الاسم"
        })
      )
    ),
    h(
      "section",
      { className: "tr-card" },
      h("h2", { className: "tr-h2", children: "النوع" }),
      h("p", { className: "mh-hint", children: "اختار النوع اللي يناسبك." }),
      h(
        "div",
        { className: "mh-choice" },
        h(
          "div",
          { className: "mh-choice-row", role: "group", "aria-label": "النوع" },
          genderBtn("male", "ذكر"),
          genderBtn("female", "أنثى")
        )
      )
    )
  );
}

/* ---------- لوحة الإدارة ---------- */
function ConfirmAsk(props) {
  return h(
    "div",
    { className: "tr-ask", style: { flexBasis: "100%" } },
    h("p", { className: "tr-ask-q", children: props.q }),
    props.detail ? h("p", { className: "mh-hint", children: props.detail }) : null,
    props.reasonLabel
      ? h(
          "div",
          { className: "tr-ask-row" },
          h("label", { className: "tr-ask-lbl", children: props.reasonLabel }),
          h("input", {
            className: "mh-input",
            placeholder: props.reasonPlaceholder || "",
            value: props.reason || "",
            onChange: function (e) {
              props.onReason(e.target.value);
            }
          })
        )
      : null,
    props.reasonError ? h(ce, { message: props.reasonError }) : null,
    h(
      "div",
      { className: "tr-row-end" },
      h(ae, { variant: "secondary", compact: true, onClick: props.onCancel, children: "إلغاء" }),
      h(ae, {
        compact: true,
        disabled: !!props.busy,
        onClick: props.onConfirm,
        children: props.busy ? "…" : props.confirmLabel
      })
    )
  );
}

function BroadcastPage() {
  var st = useState("");
  var title = st[0];
  var setTitle = st[1];
  var st2 = useState("");
  var body = st2[0];
  var setBody = st2[1];
  var st3 = useState(false);
  var busy = st3[0];
  var setBusy = st3[1];
  var st4 = useState("");
  var msg = st4[0];
  var setMsg = st4[1];
  var st5 = useState("");
  var err = st5[0];
  var setErr = st5[1];

  var send = function () {
    setErr("");
    setMsg("");
    if (title.trim().length < 2) {
      setErr("اكتب عنوان للإشعار.");
      return;
    }
    if (body.trim().length < 2) {
      setErr("اكتب نص الإشعار.");
      return;
    }
    setBusy(true);
    sendBroadcast(title.trim(), body.trim())
      .then(function (n) {
        setMsg("الإشعار اتبعت لـ " + (n || 0) + " عضو ✓");
        setTitle("");
        setBody("");
      })
      .catch(function (e) {
        setErr(e.message);
      })
      .finally(function () {
        setBusy(false);
      });
  };

  return h(
    "div",
    { className: "tr-page" },
    h("h1", { className: "tr-h1", children: "إشعار لكل الأعضاء" }),
    h("p", {
      className: "tr-p tr-p-lead",
      children:
        "الإشعار بيوصل جرس الإشعارات عند كل الأعضاء الحاليين مرة واحدة، ويفضل في القايمة. الأعضاء اللي يسجلوا بعد الإرسال مش هيشوفوه."
    }),
    h(ce, { message: err }),
    msg ? h("p", { className: "tr-ok", children: msg }) : null,
    h(
      "div",
      { className: "tr-panel" },
      h(F, {
        label: "عنوان الإشعار",
        children: h("input", {
          className: "mh-input",
          value: title,
          onChange: function (e) {
            setTitle(e.target.value);
          },
          placeholder: "مثلاً: مهام جديدة النهاردة"
        })
      }),
      h(F, {
        label: "نص الإشعار",
        children: h("textarea", {
          className: "mh-input",
          rows: 4,
          style: { minHeight: "96px", resize: "vertical" },
          value: body,
          onChange: function (e) {
            setBody(e.target.value);
          },
          placeholder: "اكتب الرسالة اللي هيشوفها الأعضاء في الجرس."
        })
      }),
      h(
        "div",
        { className: "tr-cta" },
        h(ae, {
          onClick: send,
          disabled: busy,
          children: busy ? "بيبعت…" : "ابعت لكل الأعضاء"
        })
      )
    )
  );
}

/* ---------- وقت الطلب بتوقيت مصر ---------- */
function cairoStamp(iso) {
  if (!iso) return "";
  var d = new Date(iso);
  if (isNaN(d.getTime())) return "";
  try {
    return new Intl.DateTimeFormat("ar-EG-u-nu-latn", {
      timeZone: "Africa/Cairo",
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true
    }).format(d);
  } catch (e) {
    return or(d);
  }
}

function sinceText(iso) {
  var t = Date.parse(iso);
  if (!t || isNaN(t)) return "";
  var mins = Math.floor((Date.now() - t) / 60000);
  if (mins < 0) mins = 0;
  if (mins < 1) return "دلوقتي";
  if (mins < 60) return mins === 1 ? "دقيقة" : mins === 2 ? "دقيقتين" : mins + " دقيقة";
  var hrs = Math.floor(mins / 60);
  if (hrs < 24) return hrs === 1 ? "ساعة" : hrs === 2 ? "ساعتين" : hrs + " ساعات";
  var days = Math.floor(hrs / 24);
  if (days === 1) return "يوم";
  if (days === 2) return "يومين";
  if (days <= 10) return days + " أيام";
  return days + " يوم";
}

function AdminVerifyAccountsPage() {
  var st = useState(null);
  var rows = st[0];
  var setRows = st[1];
  var st2 = useState("");
  var err = st2[0];
  var setErr = st2[1];
  var st3 = useState("");
  var msg = st3[0];
  var setMsg = st3[1];
  var st4 = useState("");
  var busyId = st4[0];
  var setBusyId = st4[1];
  var st5 = useState(null);
  var ask = st5[0];
  var setAsk = st5[1];
  var st6 = useState(null);
  var rejectAsk = st6[0];
  var setRejectAsk = st6[1];
  var st7 = useState("");
  var rejectNote = st7[0];
  var setRejectNote = st7[1];
  var st8 = useState({});
  var rejections = st8[0];
  var setRejections = st8[1];
  var load = function () {
    adminVerifyRejections()
      .then(function (rs) {
        var map = {};
        (rs || []).forEach(function (x) {
          var k = String(x.account_id);
          if (!map[k]) map[k] = x;
        });
        setRejections(map);
      })
      .catch(function () {});
    adminTiktokAccounts()
      .then(function (v) {
        if (!v) {
          setErr("شاشة تأكيد الحسابات مش متاحة. نفّذ ملف الـSQL الأول.");
          setRows([]);
          return;
        }
        setErr("");
        setRows(v);
      })
      .catch(function (e) {
        setErr(e.message);
      });
  };

  useEffect(function () {
    load();
  }, []);

  var confirmOne = function (row) {
    setBusyId(row.id);
    setErr("");
    setMsg("");
    adminVerifyAccount(row.id, "اتأكد يدويًا من لوحة الإدارة")
      .then(function (m) {
        setMsg(m);
        setAsk(null);
        load();
      })
      .catch(function (e) {
        setErr(e.message);
      })
      .finally(function () {
        setBusyId("");
      });
  };

  var openReject = function (row) {
    setAsk(null);
    setErr("");
    setMsg("");
    setRejectNote("");
    setRejectAsk(row.id);
  };

  var rejectOne = function (row) {
    setBusyId(row.id);
    setErr("");
    setMsg("");
    adminRejectVerify(row.id, rejectNote.trim())
      .then(function (m) {
        setMsg(m);
        setRejectAsk(null);
        setRejectNote("");
        load();
      })
      .catch(function (e) {
        setErr(e.message);
      })
      .finally(function () {
        setBusyId("");
      });
  };

  var rejectPanel = function (r) {
    return h(
      "div",
      { className: "tr-ask", id: "tr-reject-panel" },
      h("p", {
        className: "tr-ask-q",
        children:
          "ترفض طلب تأكيد @" +
          r.username +
          "؟ الحساب هيرجع «مش متأكد» والطلب هيخرج من المستنيين، وهيوصل للعضو إشعار بالسبب."
      }),
      h(
        "div",
        { className: "tr-ask-row" },
        h("label", { className: "tr-ask-lbl", children: "سبب الرفض (اختياري)" }),
        h("input", {
          className: "mh-input",
          id: "tr-reject-note",
          value: rejectNote,
          maxLength: 300,
          placeholder: "مثلاً: مش شايفين متابعة للحساب من الحساب ده",
          onChange: function (e) {
            setRejectNote(e.target.value);
          }
        })
      ),
      h("p", {
        className: "mh-hint",
        children:
          "لو سبتها فاضية، العضو هيوصله نص واضح: لازم يتابع الحساب من حسابه هو الأول وبعدها يضغط تحقق تاني."
      }),
      h(
        "div",
        { className: "tr-row-end" },
        h(ae, {
          variant: "secondary",
          compact: true,
          onClick: function () {
            setRejectAsk(null);
            setRejectNote("");
          },
          children: "إلغاء"
        }),
        h(ae, {
          compact: true,
          disabled: busyId === r.id,
          onClick: function () {
            rejectOne(r);
          },
          children: busyId === r.id ? "…" : "أيوه، ارفض"
        })
      )
    );
  };

  var undoOne = function (row) {
    setBusyId(row.id);
    setErr("");
    setMsg("");
    adminUnverifyAccount(row.id, "اتلغى التأكيد من لوحة الإدارة")
      .then(function (m) {
        setMsg(m);
        load();
      })
      .catch(function (e) {
        setErr(e.message);
      })
      .finally(function () {
        setBusyId("");
      });
  };

  var when = function (v) {
    if (!v) return "";
    try {
      return or(v);
    } catch (e) {
      return "";
    }
  };

  var list = (rows || []).slice().sort(function (a, b) {
    var ta = a.verify_requested_at ? Date.parse(a.verify_requested_at) : 0;
    var tb = b.verify_requested_at ? Date.parse(b.verify_requested_at) : 0;
    if (ta !== tb) return tb - ta;
    var ca = a.created_at ? Date.parse(a.created_at) : 0;
    var cb = b.created_at ? Date.parse(b.created_at) : 0;
    return cb - ca;
  });

  var pendingCount = list.filter(function (r) {
    return !!r.verify_requested_at;
  }).length;

  return h(
    "div",
    { className: "tr-page" },
    h("h1", { className: "tr-h1", children: "تأكيد حسابات الأعضاء" }),
    h("p", {
      className: "tr-p tr-p-lead",
      children:
        "لو عضو عامل متابعة للحساب والفحص التلقائي مش شايفها، أكّد الحساب بإيدك من هنا. الحساب بعدها بياخد مهام عادي، وبيتسجل إنه اتأكد يدويًا ومين عمله وامتى. ولو طلب تأكيد وهو مش عامل متابعة، ارفض الطلب — العضو هيوصله إشعار بالسبب، والرفض بيفضل مسجّل هنا."
    }),
    h(ce, { message: err }),
    msg ? h("p", { className: "tr-ok", children: msg }) : null,
    pendingCount > 0
      ? h(
          "div",
          { className: "tr-cta" },
          h(ae, {
            disabled: true,
            children: "التأكيد الجماعي متوقف — راجع كل حساب منفردًا"
          })
        )
      : null,
    rows && rows.length === 0
      ? h("p", { className: "mh-hint", children: "مفيش حسابات مرتبطة لسه." })
      : null,
    h(
      "ul",
      { className: "tr-rows" },
      list.map(function (r) {
        var pending = !!r.verify_requested_at;
        return h(
          "li",
          { className: "tr-row", key: r.id },
          h(
            "div",
            { className: "tr-row-main" },
            h(
              "a",
              {
                className: "tr-row-title",
                dir: "ltr",
                href: accountProfileUrl(r.platform, r.username),
                target: "_blank",
                rel: "noopener noreferrer",
                title: "افتح الحساب على المنصة",
                style: {
                  color: "var(--brand-primary, #38bdf8)",
                  textDecoration: "underline",
                  overflowWrap: "anywhere"
                },
                children: "@" + r.username
              }
            ),
            h("span", {
              className: "tr-row-sub",
              children: [r.member_name, r.member_phone ? " · " + r.member_phone : ""].join("")
            }),
            h("span", {
              className: "tr-row-sub",
              children:
                "بيتابع " +
                (r.following_now == null ? "؟" : r.following_now) +
                " · خط البداية " +
                (r.verify_baseline == null ? "—" : r.verify_baseline) +
                (r.following_checked_at ? " · آخر قراءة " + when(r.following_checked_at) : "")
            }),
            r.verified
              ? h("span", {
                  className: "tr-okbadge",
                  children: r.verified_manual ? "مؤكد يدويًا ✓" : "مؤكد ✓"
                })
              : h("span", {
                  className: "tr-chip",
                  children: pending
                    ? "طلب تأكيد"
                    : rejections[String(r.id)]
                      ? "مرفوض"
                      : "مش مؤكد"
                }),
            pending
              ? h(
                  "span",
                  {
                    className: "tr-row-sub",
                    style: {
                      fontWeight: 700,
                      color: "var(--ds-ink)",
                      background: "var(--brand-primary-soft, rgba(56,189,248,0.14))",
                      borderRadius: "10px",
                      padding: "6px 10px",
                      marginTop: "6px",
                      lineHeight: 1.7
                    }
                  },
                  "طلب تأكيد يدوي: " +
                    cairoStamp(r.verify_requested_at) +
                    (sinceText(r.verify_requested_at)
                      ? " · مستني بقاله " + sinceText(r.verify_requested_at)
                      : "")
                )
              : null,
            r.verify_note ? h("span", { className: "mh-hint", children: r.verify_note }) : null,
            !r.verified && !pending && rejections[String(r.id)]
              ? h("span", {
                  className: "tr-row-sub",
                  children:
                    "آخر طلب تأكيد اترفض: " +
                    cairoStamp(rejections[String(r.id)].rejected_at) +
                    (rejections[String(r.id)].rejected_by_name
                      ? " · بواسطة " + rejections[String(r.id)].rejected_by_name
                      : "")
                })
              : null,
            !r.verified && rejections[String(r.id)] && rejections[String(r.id)].note
              ? h("span", {
                  className: "mh-hint",
                  children: "سبب الرفض: " + rejections[String(r.id)].note
                })
              : null,
            rejectAsk === r.id ? rejectPanel(r) : null
          ),
          h(
            "div",
            { className: "mh-actions" },
            r.verified
              ? h(ae, {
                  variant: "secondary",
                  compact: true,
                  disabled: busyId === r.id,
                  onClick: function () {
                    undoOne(r);
                  },
                  children: busyId === r.id ? "…" : "إلغاء التأكيد"
                })
              : ask === r.id
                ? h(ae, {
                    compact: true,
                    disabled: busyId === r.id,
                    onClick: function () {
                      confirmOne(r);
                    },
                    children: busyId === r.id ? "…" : "أيوه، أكّده"
                  })
                : h(ae, {
                    compact: true,
                    onClick: function () {
                      setAsk(r.id);
                    },
                    children: "أكّد الحساب يدويًا"
                  }),
            ask === r.id && !r.verified
              ? h(ae, {
                  variant: "secondary",
                  compact: true,
                  onClick: function () {
                    setAsk(null);
                  },
                  children: "إلغاء"
                })
              : null,
            !r.verified && pending && rejectAsk !== r.id
              ? h(ae, {
                  variant: "secondary",
                  compact: true,
                  disabled: busyId === r.id,
                  onClick: function () {
                    openReject(r);
                  },
                  children: "رفض الطلب"
                })
              : null
          )
        );
      })
    )
  );
}

function AdminPage(props) {
  var counts = props.counts || null;
  var countKey = {
    topups: "topups",
    withdrawals: "withdrawals",
    review: "submissions",
    admin_support: "support",
    verify_accounts: "verify_accounts"
  };
  var num = function (k) {
    return counts && k ? Number(counts[k] || 0) : 0;
  };
  var usersTotal = counts && counts.users_total != null ? Number(counts.users_total) : null;
  var usersNew = num("users_new");
  var badgeStyle = {
    position: "absolute",
    top: "10px",
    insetInlineEnd: "12px",
    minWidth: "22px",
    height: "22px",
    padding: "0 7px",
    borderRadius: "999px",
    background: "#e5484d",
    color: "#fff",
    fontSize: "12px",
    fontWeight: "800",
    lineHeight: "22px",
    textAlign: "center"
  };
  var cards = [
    ["admin_users", "المستخدمين", "كل الأعضاء وأرصدتهم وعدد مهامهم المتأكدة."],
    ["admin_campaigns", "المهام والحملات", "كل الحملات المنشورة وحالتها وتقدمها."],
    ["balances", "الأرباح والأرصدة", "إيراد المنصة والشحن والخصم."],
    ["withdrawals", "السحوبات", "طلبات السحب والقرار فيها."],
    ["admin_support", "البلاغات والدعم", "رسائل الأعضاء والبلاغات."],
    ["broadcast", "إشعار لكل الأعضاء", "ابعت إشعار يظهر في جرس كل الأعضاء."],
    ["review", "المراجعة", "تأكيد المهام المسلّمة."],
    ["topups", "طلبات الشحن", "طلبات شحن رصيد الحملات."],
    ["members", "حسابات الأعضاء", "حسابات تيك توك المرتبطة بالأعضاء."],
    ["verify_accounts", "تأكيد حسابات الأعضاء", "أكّد حساب عضو بإيدك لو الفحص التلقائي مش شايف المتابعة."],
    ["settings", "الإعدادات", "نصوص الموقع والإعدادات العامة."]
  ];
  return h(
    "div",
    { className: "tr-page" },
    h("h1", { className: "tr-h1", children: "الإدارة" }),
    h("p", { className: "tr-p tr-p-lead", children: "كل حاجة بتخص إدارة المنصة في مكان واحد." }),
    h(
      "div",
      { className: "tr-admin-grid" },
      cards.map(function (c) {
        var n = c[0] === "admin_users" ? usersNew : num(countKey[c[0]]);
        var title = c[1];
        if (c[0] === "admin_users" && usersTotal != null) title = title + " (" + usersTotal + ")";
        return h(
          "button",
          {
            key: c[0],
            type: "button",
            className: "tr-admin-card",
            style: { position: "relative" },
            onClick: function () {
              props.onGo(c[0]);
            }
          },
          n > 0 ? h("span", { style: badgeStyle, children: n > 99 ? "99+" : n }) : null,
          h("span", { className: "tr-admin-title", children: title }),
          h("span", { className: "tr-admin-sub", children: c[2] })
        );
      })
    )
  );
}

function AdminUsersPage(props) {
  var st = useState(null);
  var rows = st[0];
  var setRows = st[1];
  var st2 = useState("");
  var err = st2[0];
  var setErr = st2[1];
  var st3 = useState("");
  var msg = st3[0];
  var setMsg = st3[1];
  var st4 = useState(null);
  var ask = st4[0];
  var setAsk = st4[1];
  var st5 = useState(false);
  var busy = st5[0];
  var setBusy = st5[1];
  var st6 = useState(3);
  var days = st6[0];
  var setDays = st6[1];
  var st7 = useState("");
  var reason = st7[0];
  var setReason = st7[1];
  var st8 = useState({});
  var newIds = st8[0];
  var setNewIds = st8[1];
  var st9 = useState({});
  var accts = st9[0];
  var setAccts = st9[1];
  var st10 = useState(null);
  var composing = st10[0];
  var setComposing = st10[1];
  var st11 = useState("");
  var mTitle = st11[0];
  var setMTitle = st11[1];
  var st12 = useState("");
  var mBody = st12[0];
  var setMBody = st12[1];
  var st13 = useState(false);
  var mBusy = st13[0];
  var setMBusy = st13[1];
  var st14 = useState("");
  var mErr = st14[0];
  var setMErr = st14[1];

  var load = useCallback(function () {
    return adminNewMembers()
      .catch(function () {
        return null;
      })
      .then(function (info) {
        var ids = {};
        if (info && Array.isArray(info.new_ids)) {
          info.new_ids.forEach(function (id) {
            ids[String(id)] = true;
          });
        }
        setNewIds(ids);
        return adminMemberAccounts()
          .catch(function () {
            return [];
          })
          .then(function (accRows) {
            var byMember = {};
            (accRows || []).forEach(function (a) {
              var k = String(a.member_id);
              if (!byMember[k]) byMember[k] = [];
              byMember[k].push(a);
            });
            setAccts(byMember);
          })
          .then(function () {
            return adminMembers();
          })
          .then(function (v) {
          if (!v) {
            setErr("مش قادر أحمّل المستخدمين دلوقتي. جرّب تحديث الصفحة.");
            return;
          }
          setErr("");
          setRows(v);
          return adminMarkSeen("admin_users")
            .then(function () {
              if (props.onSeen) props.onSeen();
            })
            .catch(function () {});
          });
      })
      .catch(function (e) {
        setErr(e.message);
      });
  }, []);

  useEffect(function () {
    load();
  }, []);

  var openCompose = function (m) {
    setErr("");
    setMsg("");
    setMErr("");
    setMTitle("");
    setMBody("");
    setAsk(null);
    setComposing({ id: m.id, name: m.name || m.phone || "العضو" });
  };

  var sendMessage = function () {
    if (!composing) return;
    var body = mBody.trim();
    if (!body) {
      setMErr("اكتب نص الرسالة الأول.");
      return;
    }
    setMErr("");
    setMBusy(true);
    adminMessageMember(composing.id, mTitle.trim(), body)
      .then(function (res) {
        setMsg(String(res || "تم إرسال الرسالة ✓"));
        setComposing(null);
        setMTitle("");
        setMBody("");
      })
      .catch(function (e) {
        setMErr(e.message);
      })
      .finally(function () {
        setMBusy(false);
      });
  };

  var composePanel = function (m) {
    return h(
      "div",
      { className: "tr-ask", id: "tr-msg-panel" },
      h("p", {
        className: "tr-ask-q",
        children:
          "رسالة لـ " + (m.name || m.phone || "العضو") + " — هتوصل في جرس إشعاراته باسم الإدارة."
      }),
      h(
        "div",
        { className: "tr-ask-row" },
        h("label", { className: "tr-ask-lbl", children: "العنوان (اختياري)" }),
        h("input", {
          className: "mh-input",
          id: "tr-msg-title",
          value: mTitle,
          maxLength: 120,
          placeholder: "رسالة من الإدارة",
          onChange: function (e) {
            setMTitle(e.target.value);
          }
        })
      ),
      h(
        "div",
        { className: "tr-ask-row" },
        h("label", { className: "tr-ask-lbl", children: "نص الرسالة" }),
        h("textarea", {
          className: "mh-input",
          id: "tr-msg-body",
          rows: 4,
          style: { minHeight: "92px", resize: "vertical" },
          value: mBody,
          maxLength: 1000,
          placeholder: "اكتب الرسالة اللي العضو هيشوفها في الجرس.",
          onChange: function (e) {
            setMBody(e.target.value);
          }
        })
      ),
      mErr ? h(ce, { message: mErr }) : null,
      h(
        "div",
        { className: "tr-row-end" },
        h(ae, {
          variant: "secondary",
          compact: true,
          onClick: function () {
            setComposing(null);
            setMErr("");
          },
          children: "إلغاء"
        }),
        h(ae, {
          id: "tr-msg-send",
          compact: true,
          disabled: mBusy,
          onClick: sendMessage,
          children: mBusy ? "بيبعت…" : "ابعت"
        })
      )
    );
  };

  var msgBtn = function (m) {
    return h(ae, {
      variant: "secondary",
      compact: true,
      id: "tr-msg-btn-" + m.id,
      onClick: function () {
        openCompose(m);
      },
      children: "رسالة"
    });
  };

  var openAsk = function (m, action) {
    setErr("");
    setMsg("");
    setComposing(null);
    setMErr("");
    setDays(3);
    setReason("");
    setAsk({ id: m.id, action: action, name: m.name || m.phone || "الحساب" });
  };

  var run = function () {
    if (!ask) return;
    setBusy(true);
    var until = null;
    if (ask.action === "suspended") until = new Date(Date.now() + days * 864e5).toISOString();
    setMemberStatus(ask.id, ask.action, until, reason)
      .then(function () {
        setAsk(null);
        setMsg(
          ask.action === "active"
            ? "تم رفع الإيقاف."
            : ask.action === "banned"
              ? "تم حظر الحساب."
              : "تم إيقاف الحساب مؤقتاً."
        );
        return load();
      })
      .catch(function (e) {
        setErr(e.message);
      })
      .finally(function () {
        setBusy(false);
      });
  };

  var stateOf = function (m) {
    if (m.status === "banned") return { label: "محظور", cls: "tr-state-banned" };
    if (m.status === "suspended") {
      var t = m.status_until ? Date.parse(m.status_until) : 0;
      if (t && t <= Date.now()) return { label: "نشط", cls: "tr-state-active" };
      return { label: "موقوف مؤقتاً", cls: "tr-state-suspended" };
    }
    return { label: "نشط", cls: "tr-state-active" };
  };

  var acctLine = function (a) {
    var verified = !!a.verified;
    var pending = !verified && !!a.verify_requested_at;
    var label = verified ? "متأكد ✓" : pending ? "مستني تأكيد" : "مش مؤكد";
    var color = verified ? "#22c55e" : pending ? "#f59e0b" : "var(--ds-ink-3, #94a3b8)";
    return h(
      "div",
      {
        key: a.id,
        style: {
          display: "flex",
          alignItems: "center",
          gap: "8px",
          flexWrap: "wrap",
          padding: "6px 9px",
          borderRadius: "10px",
          background: "var(--ds-raised)",
          border: "1px solid var(--ds-hairline)"
        }
      },
      h("span", {
        className: "tr-chip",
        style: { fontSize: "11px" },
        children: platLabel(a.platform)
      }),
      h("a", {
        href: accountProfileUrl(a.platform, a.username),
        target: "_blank",
        rel: "noopener noreferrer",
        dir: "ltr",
        style: {
          fontSize: "13px",
          fontWeight: 700,
          color: "var(--brand-primary, #38bdf8)",
          textDecoration: "underline",
          overflowWrap: "anywhere"
        },
        children: "@" + String(a.username || "").replace(/^@+/, "")
      }),
      h("span", {
        style: {
          fontSize: "11.5px",
          fontWeight: 700,
          color: color,
          marginInlineStart: "auto",
          whiteSpace: "nowrap"
        },
        children: label
      })
    );
  };

  return h(
    "div",
    { className: "tr-page" },
    h("h1", { className: "tr-h1", children: "المستخدمين" }),
    h("p", {
      className: "tr-p tr-p-lead",
      children: "من هنا توقف حساب مؤقتاً أو تحظره، وترفع الإيقاف عنه."
    }),
    h(ce, { message: err }),
    msg ? h("p", { className: "tr-ok", children: msg }) : null,
    !rows
      ? h(ar, {})
      : rows.length === 0
        ? h(Bn, { title: "مفيش مستخدمين", children: "لسه محدش سجل." })
        : h(
            "ul",
            { className: "tr-rows" },
            rows.map(function (m) {
              var sv = stateOf(m);
              var isAdmin = m.role === "admin";
              var asking = ask && ask.id === m.id;
              return h(
                "li",
                {
                  className: "tr-row tr-row-col" + (asking ? " tr-row-ask" : ""),
                  key: m.id,
                  style: { flexWrap: "wrap" }
                },
                h(
                  "div",
                  { className: "tr-row-main" },
                  h(
                    "div",
                    { className: "tr-row-head" },
                    h("span", {
                      className: "tr-row-title",
                      children: (m.name || "بدون اسم") + (isAdmin ? " · أدمن" : "")
                    }),
                    newIds[String(m.id)]
                      ? h(
                          "span",
                          {
                            style: {
                              fontSize: "11px",
                              fontWeight: 800,
                              color: "#062033",
                              background: "#38bdf8",
                              borderRadius: "999px",
                              padding: "2px 9px",
                              whiteSpace: "nowrap"
                            }
                          },
                          "جديد"
                        )
                      : null,
                    h("span", { className: "tr-state " + sv.cls, children: sv.label })
                  ),
                  h("span", {
                    className: "tr-row-sub",
                    children:
                      (m.phone || "بدون رقم") +
                      " · متاح " + O(m.available) +
                      " · معلّق " + O(m.pending) +
                      " · " + (m.approved || 0) + " مهمة متأكدة"
                  }),
                  m.status === "suspended" && m.status_until
                    ? h("span", {
                        className: "tr-row-sub",
                        children: "لحد " + or(m.status_until) + (m.status_reason ? " · " + m.status_reason : "")
                      })
                    : m.status === "banned" && m.status_reason
                      ? h("span", { className: "tr-row-sub", children: "السبب: " + m.status_reason })
                      : null
                ),
                isAdmin
                  ? h(
                      "div",
                      { className: "tr-row-end" },
                      msgBtn(m),
                      h("span", { className: "tr-row-sub", children: "الأدمن مش بيتوقف من هنا." })
                    )
                  : asking
                    ? h(
                        "div",
                        { className: "tr-ask" },
                        h("p", {
                          className: "tr-ask-q",
                          children:
                            ask.action === "active"
                              ? "ترفع الإيقاف عن " + ask.name + "؟ هيرجع يقدّم مهام ويطلب سحب."
                              : ask.action === "banned"
                                ? "تحظر " + ask.name + "؟ مش هيقدر يقدّم مهام ولا يطلب سحب لحد ما ترفع الحظر."
                                : "توقف " + ask.name + " مؤقتاً؟ هيتقفل عليه التقديم والسحب لحد المدة."
                        }),
                        ask.action === "suspended"
                          ? h(
                              "div",
                              { className: "tr-ask-row" },
                              h("label", { className: "tr-ask-lbl", children: "المدة" }),
                              h(
                                "select",
                                {
                                  className: "mh-input tr-sel",
                                  value: String(days),
                                  onChange: function (e) {
                                    setDays(Number(e.target.value));
                                  }
                                },
                                h("option", { value: "1", children: "يوم واحد" }),
                                h("option", { value: "3", children: "٣ أيام" }),
                                h("option", { value: "7", children: "أسبوع" }),
                                h("option", { value: "30", children: "شهر" })
                              )
                            )
                          : null,
                        ask.action !== "active"
                          ? h(
                              "div",
                              { className: "tr-ask-row" },
                              h("label", { className: "tr-ask-lbl", children: "السبب (اختياري)" }),
                              h("input", {
                                className: "mh-input",
                                placeholder: "مثلاً: مهام مرفوضة متكررة",
                                value: reason,
                                onChange: function (e) {
                                  setReason(e.target.value);
                                }
                              })
                            )
                          : null,
                        h(
                          "div",
                          { className: "tr-row-end" },
                          h(ae, {
                            variant: "secondary",
                            compact: true,
                            onClick: function () {
                              setAsk(null);
                            },
                            children: "إلغاء"
                          }),
                          h(ae, {
                            compact: true,
                            onClick: run,
                            disabled: busy,
                            children: busy ? "…" : "تأكيد"
                          })
                        )
                      )
                    : h(
                        "div",
                        { className: "tr-row-end" },
                        msgBtn(m),
                        m.status === "active"
                          ? h(ae, {
                              variant: "secondary",
                              compact: true,
                              onClick: function () {
                                openAsk(m, "suspended");
                              },
                              children: "إيقاف مؤقت"
                            })
                          : null,
                        m.status === "active"
                          ? h(ae, {
                              variant: "secondary",
                              compact: true,
                              onClick: function () {
                                openAsk(m, "banned");
                              },
                              children: "حظر"
                            })
                          : null,
                        m.status !== "active"
                          ? h(ae, {
                              variant: "secondary",
                              compact: true,
                              onClick: function () {
                                openAsk(m, "active");
                              },
                              children: "رفع الإيقاف"
                            })
                          : null
                      ),
                  composing && composing.id === m.id ? composePanel(m) : null,
                  h(
                    "div",
                    {
                      style: {
                        flex: "1 1 100%",
                        width: "100%",
                        display: "flex",
                        flexDirection: "column",
                        gap: "6px",
                        marginTop: "4px"
                      }
                    },
                    h("span", { className: "tr-k", children: "الحسابات المربوطة" }),
                    (accts[String(m.id)] || []).length
                      ? (accts[String(m.id)] || []).map(acctLine)
                      : h("span", {
                          className: "mh-hint",
                          children: "مفيش حسابات مربوطة بالعضو ده."
                        })
                  )
              );
            })
          )
  );
}

function AdminCampaignsPage() {
  var st = useState(null);
  var rows = st[0];
  var setRows = st[1];
  var st2 = useState("");
  var err = st2[0];
  var setErr = st2[1];

  useEffect(function () {
    adminCampaigns()
      .then(function (v) {
        if (!v) {
          setErr("مش قادر أحمّل الحملات دلوقتي. جرّب تحديث الصفحة.");
          return;
        }
        setRows(v);
      })
      .catch(function (e) {
        setErr(e.message);
      });
  }, []);

  return h(
    "div",
    { className: "tr-page" },
    h("h1", { className: "tr-h1", children: "المهام والحملات" }),
    h("p", { className: "tr-p tr-p-lead", children: "كل الحملات المنشورة، بصاحبها وتقدمها." }),
    h(ce, { message: err }),
    !rows
      ? h(ar, {})
      : rows.length === 0
        ? h(Bn, { title: "مفيش حملات", children: "لسه محدش نشر حملة." })
        : h(
            "ul",
            { className: "tr-rows" },
            rows.map(function (t) {
              return h(
                "li",
                { className: "tr-row tr-row-col", key: t.id },
                h(
                  "div",
                  { className: "tr-row-main" },
                  h("span", { className: "tr-row-title", children: t.title }),
                  h("span", {
                    className: "tr-row-sub",
                    children:
                      (t.platform || "") + " · " + (t.interaction || "") +
                      " · @" + (t.target_username || "—") +
                      " · " + O(t.reward) + " للمهمة"
                  }),
                  h("span", {
                    className: "tr-row-sub",
                    children:
                      "صاحبها " + (t.owner || "—") +
                      " · اتأكد " + (t.done || 0) + " من " + (t.slots || 0) +
                      " · " + (t.status === "open" ? "شغالة" : t.status === "paused" ? "موقوفة" : "مقفولة")
                  })
                )
              );
            })
          )
  );
}

function AdminSupportPage() {
  var st = useState(null);
  var rows = st[0];
  var setRows = st[1];
  var st2 = useState("");
  var err = st2[0];
  var setErr = st2[1];
  var stMsg = useState("");
  var msg = stMsg[0];
  var setMsg = stMsg[1];
  var stBusy = useState("");
  var busyId = stBusy[0];
  var setBusyId = stBusy[1];
  var stDraft = useState({});
  var drafts = stDraft[0];
  var setDrafts = stDraft[1];
  var stRep = useState("");
  var repBusy = stRep[0];
  var setRepBusy = stRep[1];

  var load = useCallback(function () {
    adminSupport()
      .then(function (v) {
        if (!v) {
          setErr("مش قادر أحمّل البلاغات دلوقتي. جرّب تحديث الصفحة.");
          return;
        }
        setRows(v);
      })
      .catch(function (e) {
        setErr(e.message);
      });
  }, []);

  useEffect(function () {
    load();
  }, [load]);

  var setDraft = function (id, value) {
    setDrafts(function (prev) {
      var next = {};
      Object.keys(prev || {}).forEach(function (k) {
        next[k] = prev[k];
      });
      next[id] = value;
      return next;
    });
  };

  var markDone = function (m, done) {
    setBusyId(m.id);
    setErr("");
    setMsg("");
    adminSupportHandle(m.id, done)
      .then(function () {
        setMsg(done ? "الرسالة اتقفلت ✓" : "الرسالة رجعت مستنية.");
        load();
      })
      .catch(function (e) {
        setErr(e.message);
      })
      .finally(function () {
        setBusyId("");
      });
  };

  var sendReply = function (m) {
    var text = String(drafts[m.id] || "").trim();
    setErr("");
    setMsg("");
    if (text.length < 2) {
      setErr("اكتب الرد الأول.");
      return;
    }
    setRepBusy(m.id);
    adminSupportReply(m.id, text)
      .then(function () {
        setDraft(m.id, "");
        setMsg("الرد اتبعت للعضو ✓ والرسالة اتقفلت.");
        load();
      })
      .catch(function (e) {
        setErr(e.message);
      })
      .finally(function () {
        setRepBusy("");
      });
  };

  var replyBox = function (m) {
    return h(
      "div",
      { style: { marginTop: "10px", display: "flex", flexDirection: "column", gap: "8px" } },
      m.admin_reply
        ? h(
            "div",
            {
              style: {
                background: "var(--brand-primary-soft, rgba(30,136,229,0.10))",
                borderInlineStart: "3px solid var(--brand-primary, #1E88E5)",
                borderRadius: "10px",
                padding: "8px 10px"
              }
            },
            h("span", {
              style: { display: "block", fontSize: "12px", color: "var(--ds-ink-3, #64748b)" },
              children: "الرد اللي اتبعت" + (m.replied_at ? " · " + or(m.replied_at) : "")
            }),
            h("p", {
              className: "tr-p",
              style: { margin: "4px 0 0", whiteSpace: "pre-wrap" },
              children: m.admin_reply
            })
          )
        : null,
      h("textarea", {
        className: "mh-input",
        rows: 3,
        placeholder: m.admin_reply ? "تعديل الرد (هيبعت إشعار جديد للعضو)" : "اكتب ردك للعضو…",
        value: drafts[m.id] || "",
        onChange: function (e) {
          setDraft(m.id, e.target.value);
        },
        style: { width: "100%", minHeight: "72px", resize: "vertical", boxSizing: "border-box" }
      }),
      h(
        "div",
        { className: "mh-actions", style: { flexWrap: "wrap" } },
        h(ae, {
          onClick: function () {
            sendReply(m);
          },
          disabled: repBusy === m.id,
          children: repBusy === m.id ? "بيبعت…" : "ابعت الرد"
        })
      )
    );
  };

  return h(
    "div",
    { className: "tr-page" },
    h("h1", { className: "tr-h1", children: "البلاغات والدعم" }),
    rows
      ? h("p", {
          className: "mh-hint",
          children:
            rows.filter(function (m) {
              return !m.handled_at;
            }).length +
            " مستنية من " +
            rows.length
        })
      : null,
    h(ce, { message: err }),
    msg ? h("p", { className: "tr-ok", children: msg }) : null,
    !rows
      ? h(ar, {})
      : rows.length === 0
        ? h(Bn, { title: "مفيش رسائل", children: "محدش بعت حاجة للدعم لسه." })
        : h(
            "ul",
            { className: "tr-rows" },
            rows.map(function (m) {
              return h(
                "li",
                { className: "tr-row tr-row-col", key: m.id },
                h(
                  "div",
                  { className: "tr-row-main" },
                  h("span", { className: "tr-row-title", children: (m.subject || "بدون عنوان") + " · " + (m.name || "عضو") }),
                  h("span", { className: "tr-row-sub", children: (m.phone || "بدون رقم") + " · " + or(m.created_at) }),
                  h("p", { className: "tr-p", style: { whiteSpace: "pre-wrap" }, children: m.body }),
                  replyBox(m),
                  h(
                    "div",
                    { className: "mh-actions", style: { flexWrap: "wrap" } },
                    h("span", {
                      className: "tr-chip",
                      children: m.handled_at ? "اتقفلت " + or(m.handled_at) : "مستنية"
                    }),
                    h(ae, {
                      compact: true,
                      variant: "secondary",
                      disabled: busyId === m.id,
                      onClick: function () {
                        markDone(m, !m.handled_at);
                      },
                      children: busyId === m.id ? "…" : m.handled_at ? "رجّعها مستنية" : "تم"
                    })
                  )
                )
              );
            })
          )
  );
}

/* ---------- الصفحات القانونية ---------- */
function LegalPage(props) {
  return h(
    "div",
    { className: "tr-page" },
    h("h1", { className: "tr-h1", children: props.title }),
    h(
      "div",
      { className: "tr-card tr-terms" },
      props.sections.map(function (sec, i) {
        return h(
          "div",
          { key: i, className: "tr-legal-sec" },
          h("h2", { className: "tr-h2", children: sec[0] }),
          h("p", { className: "tr-p", children: sec[1] })
        );
      })
    )
  );
}

function PrivacyPage() {
  return h(LegalPage, {
    title: "سياسة الخصوصية",
    sections: [
      ["إيه اللي بناخده", "الاسم ورقم الموبايل والإيميل لما تعمل حساب. ده اللي بنعرف بيه حسابك ونتواصل معاك."],
      ["حسابات المنصات اللي بتربطها", "لما تربط حساب تيك توك أو إنستجرام، بنقرا الاسم وعدد المتابعين الظاهر للعامة بس. مش بنشوف رسايلك ولا كلمة السر ولا بنقدر تعمل أي حاجة من حسابك."],
      ["المهام والفلوس", "بنحفظ المهام اللي بتاخدها، وحالة كل مهمة، والتحويلات وطلبات السحب، عشان رصيدك يتحسب صح."],
      ["مين بيشوف بياناتك", "إنت، وصاحب الموقع للإدارة والمراجعة. مفيش بيع أو مشاركة بيانات مع أي طرف تاني."],
      ["مدة الحفظ", "بنحفظ البيانات طول ما حسابك موجود. تقدر تطلب حذف حسابك من صفحة الدعم، وبنشيل بياناتك اللي مالهاش لازمة في المحاسبة."],
      ["ملفات المتصفح", "بنحفظ إعداد الوضع الليلي وجلسة الدخول على جهازك بس."]
    ]
  });
}

function TermsPage() {
  return h(LegalPage, {
    title: "شروط الاستخدام",
    sections: [
      ["إزاي بتتأكد المهمة", "بتعمل التفاعل المطلوب من حسابك، وبعدها تضغط تأكيد. الموقع بيقرا العدد الظاهر للحساب المستهدف ويقارنه بالعدد قبل المهمة. لو زاد، المهمة بتتأكد."],
      ["المكافأة", "بعد التأكيد المكافأة بتتحول لرصيد المهام في محفظتك. لو الرقم مازادش، المهمة مش بتتأكد ومفيش مكافأة."],
      ["الحساب لازم يكون بتاعك", "الحساب اللي بتاخد بيه مهام لازم يتأكد إنه بتاعك بمتابعة حساب التحقق. الحساب غير المؤكد مينفعش ياخد مهام."],
      ["رصيد الحملات", "رصيد الحملات بيتصرف على الحملات بس، ومش بيتسحب. تقدر تحوّل من رصيد المهام لرصيد الحملات، والاتجاه ده بس."],
      ["السحب", "الحد الأدنى للسحب 50 ج.م، ومصاريف التحويل 8% بتتخصم وقت الطلب. الطلبات بتتراجع وبتتحول على الوسيلة اللي اخترتها."],
      ["الإحالات", "تكسب 3% من مكسب كل عضو دخل من رابطك، بعد ما يكمل 50 مهمة متأكدة، ومن غير سقف. النسبة هدية من المنصة ومش بتتخصم من العضو."],
      ["الإشعارات", "بتوصلك إشعارات في الموقع عن التحويلات وطلبات الشحن."],
      ["الاستخدام المسموح", "ممنوع تعمل مهام بحسابات مش بتاعتك، أو تحاول تلتف على التحقق. الحساب بيتوقف في الحالة دي."]
    ]
  });
}


/* ============================================================
   المحفظة، الدعم، وهيكل التطبيق
   ============================================================ */

function WalletPage(props) {
  var st = useState(null);
  var wallet = st[0];
  var setWallet = st[1];
  var st2 = useState([]);
  var txs = st2[0];
  var setTxs = st2[1];
  var st3 = useState([]);
  var wds = st3[0];
  var setWds = st3[1];
  var st4 = useState("");
  var amount = st4[0];
  var setAmount = st4[1];
  var st5 = useState("");
  var moveAmount = st5[0];
  var setMoveAmount = st5[1];
  var st6 = useState("vodafone");
  var method = st6[0];
  var setMethod = st6[1];
  var st7 = useState("");
  var acc = st7[0];
  var setAcc = st7[1];
  var st8 = useState(false);
  var busy = st8[0];
  var setBusy = st8[1];
  var st9 = useState("");
  var err = st9[0];
  var setErr = st9[1];
  var st10 = useState("");
  var msg = st10[0];
  var setMsg = st10[1];
  var stWd = useState("");
  var wdErr = stWd[0];
  var setWdErr = stWd[1];

  var load = useCallback(
    function () {
      Promise.all([si(props.profile.id), Jm(props.profile.id), Qm(props.profile.id)])
        .then(function (r) {
          setWallet(r[0]);
          setTxs(r[1] || []);
          setWds(r[2] || []);
        })
        .catch(function (e) {
          setErr(e.message);
        });
    },
    [props.profile.id]
  );

  useEffect(function () {
    load();
  }, [load]);

  var values = props.values || {};
  var min = Number(values.withdrawMin || Dn.withdrawMin);
  var fee = Number(values.withdrawFee || Dn.withdrawFee);
  var feePct = Number.isFinite(fee) && fee > 0 ? fee : 0;
  var feePctText = String(Math.round(feePct * 100) / 100) + "%";
  var wdAmount = Ln(amount);
  var wd = yg(wdAmount, feePct);
  var wdCalc = !(wdAmount > 0)
    ? "اكتب المبلغ عشان يظهرلك الرسوم والصافي."
    : wdAmount < min
      ? "أقل مبلغ للسحب " + O(min) + ". اكتب مبلغ أكبر عشان يظهرلك الحساب."
      : "الرسوم: " + O(wd.fee) + " · الصافي اللي هيوصلك: " + O(wd.net);
  var campaign = wallet ? Number(wallet.campaign_available || 0) : 0;
  var tasks = wallet ? Number(wallet.available || 0) : 0;
  var pending = wallet ? Number(wallet.pending || 0) : 0;

  var move = function () {
    var v = Ln(moveAmount);
    setErr("");
    setMsg("");
    if (!(v > 0)) {
      setErr("اكتب مبلغ أكبر من صفر.");
      return;
    }
    if (v > tasks) {
      setErr("المبلغ أكبر من رصيد المهمات.");
      return;
    }
    setBusy(true);
    transferToCampaign(v)
      .then(function (r) {
        if (!r.ok) {
          setErr(r.message || "التحويل مش متاح دلوقتي.");
          return;
        }
        setMoveAmount("");
        setMsg("اتحوّل " + O(v) + " لرصيد الحملات ✓");
        load();
      })
      .catch(function (e) {
        setErr(e.message);
      })
      .finally(function () {
        setBusy(false);
      });
  };

  var stNote = useState("");
  var payoutNote = stNote[0];
  var setPayoutNote = stNote[1];
  var stTop = useState("");
  var topAmount = stTop[0];
  var setTopAmount = stTop[1];
  var stTopNote = useState("");
  var topNote = stTopNote[0];
  var setTopNote = stTopNote[1];
  var stPayFrom = useState("");
  var payFrom = stPayFrom[0];
  var setPayFrom = stPayFrom[1];
  var stProofPath = useState("");
  var proofPath = stProofPath[0];
  var setProofPath = stProofPath[1];
  var stProofName = useState("");
  var proofName = stProofName[0];
  var setProofName = stProofName[1];
  var stTopErr = useState("");
  var topErr = stTopErr[0];
  var setTopErr = stTopErr[1];
  var stTopMsg = useState("");
  var topMsg = stTopMsg[0];
  var setTopMsg = stTopMsg[1];
  var stTops = useState([]);
  var myTop = stTops[0];
  var setMyTop = stTops[1];
  var stUp = useState(false);
  var uploading = stUp[0];
  var setUploading = stUp[1];
  var stProof = useState({});
  var proofs = stProof[0];
  var setProofs = stProof[1];
  var stUpFor = useState({ id: null });
  var upFor = stUpFor[0];

  useEffect(function () {
    myTopups().then(setMyTop);
  }, []);

  var askTopup = function () {
    var v = Ln(topAmount);
    var pay = String(payFrom || "").trim();
    setTopErr("");
    setTopMsg("");
    if (!(v > 0)) {
      setTopErr("اكتب المبلغ اللي محتاجه.");
      return;
    }
    if (!proofPath) {
      setTopErr("صورة إثبات التحويل مطلوبة. كتابة رقم التحويل وحده مش كفاية.");
      return;
    }
    setBusy(true);
    topupRequest(v, String(topNote || "").trim(), pay, proofPath)
      .then(function (r) {
        if (!r.ok) {
          setTopErr(r.message || "مش قادر أبعت الطلب.");
          return;
        }
        setTopAmount("");
        setTopNote("");
        setPayFrom("");
        setProofPath("");
        setProofName("");
        setTopMsg("طلب الشحن اتسجل ✓ هنراجعه ونشحنه في أقرب وقت.");
        myTopups().then(setMyTop);
      })
      .catch(function (e) {
        setTopErr(e.message);
      })
      .finally(function () {
        setBusy(false);
      });
  };

  var pickProof = function (requestId) {
    upFor.id = requestId;
    var el = document.getElementById("tr-proof-input");
    if (el) el.click();
  };

  var doUpload = function (file) {
    var id = upFor.id;
    if (!file || !id) return;
    setErr("");
    setMsg("");
    setUploading(true);
    setMsg("بنجهّز الصورة…");
    uploadTopupProof(profile.id, id, file)
      .then(function () {
        setMsg("صورة التحويل اترفعت ✓");
        myTopups().then(setMyTop);
      })
      .catch(function (e) {
        setErr(proofErrMsg(e));
      })
      .finally(function () {
        setUploading(false);
        var el = document.getElementById("tr-proof-input");
        if (el) el.value = "";
      });
  };

  var pickDraftProof = function () {
    var el = document.getElementById("tr-proof-draft");
    if (el) el.click();
  };

  var doDraftUpload = function (file) {
    if (!file) return;
    setErr("");
    setMsg("");
    setUploading(true);
    setMsg("بنجهّز الصورة…");
    uploadTopupProofFile(props.profile.id, file)
      .then(function (path) {
        setProofPath(path);
        setProofName(String(file.name || "صورة التحويل"));
        setTopErr("");
        setTopMsg("الصورة اترفعت ✓");
      })
      .catch(function (e) {
        setErr(proofErrMsg(e));
      })
      .finally(function () {
        setUploading(false);
        var el = document.getElementById("tr-proof-draft");
        if (el) el.value = "";
      });
  };

  var withdraw = function () {
    var v = Ln(amount);
    setWdErr("");
    setMsg("");
    var fail = function (m) {
      setWdErr(m);
      setTimeout(function () {
        var el = document.getElementById("wd-err");
        if (el && el.scrollIntoView) {
          el.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }, 30);
    };
    if (!(v > 0)) {
      fail("اكتب مبلغ السحب.");
      return;
    }
    if (v < min) {
      fail("أقل مبلغ للسحب " + O(min) + ".");
      return;
    }
    if (v > tasks) {
      fail("المبلغ أكبر من رصيد المهمات.");
      return;
    }
    if (!String(acc || "").trim()) {
      fail("اكتب رقم المحفظة أو الحساب اللي هيوصله التحويل.");
      return;
    }
    setBusy(true);
    // No automatic follower-count check or wallet deduction at withdrawal time.
    // Every withdrawal remains pending for an administrator's manual review.
    var pn = String(payoutNote || "").trim();
    var reviewNote = "مراجعة إدارية مطلوبة: مراجعة تنفيذ المتابعات يدويًا قبل اعتماد السحب.";
    var combinedNote = pn ? reviewNote + " ملاحظة العضو: " + pn : reviewNote;
    Ym(v, method, String(acc).trim())
      .then(function (withdrawalId) {
        return setWithdrawalNote(withdrawalId, combinedNote);
      })
      .then(function (noteSaved) {
        setAmount("");
        setPayoutNote("");
        setMsg(noteSaved
          ? "طلب السحب اتسجل ✓ وهيتحول للإدارة للمراجعة اليدوية قبل الاعتماد."
          : "طلب السحب اتسجل ✓ وهو معلّق لمراجعة الإدارة. ملاحظة العضو لم تُحفظ، لكن الطلب نفسه محفوظ.");
        load();
      })
      .catch(function (e) {
        fail(e.message);
      })
      .finally(function () {
        setBusy(false);
      });
  };

  return h(
    "div",
    { className: "tr-page" },
    h("h1", { className: "tr-h1", children: "المحفظة" }),
    h("p", {
      className: "tr-p tr-p-lead",
      children: "رصيد الحملات للإنفاق على نشر المهام، ورصيد المهمات قابل للسحب."
    }),
    h(
      "div",
      { className: "tr-bals" },
      h(
        "div",
        { className: "tr-bal" },
        h("span", { className: "tr-k", children: "رصيد الحملات" }),
        h(Money, { value: campaign, tone: "blue" }),
        h("span", { className: "tr-bal-note", children: "بيتصرف على نشر المهام" })
      ),
      h(
        "div",
        { className: "tr-bal" },
        h("span", { className: "tr-k", children: "رصيد المهمات" }),
        h(Money, { value: tasks, tone: "green" }),
        h("span", { className: "tr-bal-note", children: "قابل للسحب" }),
        pending > 0
          ? h("span", { className: "tr-bal-note tr-wait", children: "معلّق " + O(pending) + " لحد التأكيد" })
          : null
      )
    ),
    h(ce, { message: err }),
    msg ? h("p", { className: "tr-ok", children: msg }) : null,
    h(
      "section",
      { className: "tr-card" },
      h("h2", { className: "tr-h2", children: "حوّل لرصيد الحملات" }),
      h("p", {
        className: "mh-hint",
        children: "التحويل من رصيد المهمات لرصيد الحملات بس. العكس ممنوع."
      }),
      h(
        "div",
        { className: "tr-addrow" },
        h("input", {
          className: "mh-input",
          inputMode: "decimal",
          placeholder: "المبلغ",
          value: moveAmount,
          onChange: function (e) {
            setMoveAmount(e.target.value);
          }
        }),
        h(ae, { onClick: move, disabled: busy, children: "حوّل" })
      )
    ),
    h(
      "section",
      { className: "tr-card" },
      h("h2", { className: "tr-h2", children: "اشحن رصيد الحملات" }),
      h("p", {
        className: "mh-hint",
        children:
          "اكتب المبلغ اللي محتاجه الأول، حوّله على أي رقم من الأرقام اللي تحت، وبعدها ابعت الطلب. لازم إثبات دفع: صورة التحويل أو الرقم اللي حوّلت منه — واحد منهم على الأقل."
      }),
      h(
        "div",
        { className: "tr-topinfo" },
        h("span", { className: "tr-paylabel", children: "المبلغ اللي محتاجه" }),
        h(
          "div",
          { className: "tr-addrow" },
          h("input", {
            className: "mh-input",
            inputMode: "decimal",
            placeholder: "المبلغ",
            value: topAmount,
            onChange: function (e) {
              setTopAmount(e.target.value);
              setTopErr("");
              setTopMsg("");
            }
          })
        )
      ),
      h(
        "div",
        { className: "tr-topinfo" },
        h(
          "div",
          { className: "tr-payrow" },
          h("span", { className: "tr-paylabel", children: "إنستا باي / أورانج موني" }),
          h("span", { className: "tr-paynum", dir: "ltr", children: values.topup_instapay || "—" }),
          h(ae, {
            compact: true,
            variant: "secondary",
            disabled: !values.topup_instapay,
            onClick: function () {
              Zcopy(values.topup_instapay).then(function (ok) {
                setTopMsg(ok ? "الرقم اتنسخ ✓" : "مش قادر أنسخ، دوس على الرقم وانسخه بإيدك.");
              });
            },
            children: "نسخ"
          })
        ),
        h(
          "div",
          { className: "tr-payrow" },
          h("span", { className: "tr-paylabel", children: "فودافون كاش" }),
          h("span", { className: "tr-paynum", dir: "ltr", children: values.topup_vodafone || "—" }),
          h(ae, {
            compact: true,
            variant: "secondary",
            disabled: !values.topup_vodafone,
            onClick: function () {
              Zcopy(values.topup_vodafone).then(function (ok) {
                setTopMsg(ok ? "الرقم اتنسخ ✓" : "مش قادر أنسخ، دوس على الرقم وانسخه بإيدك.");
              });
            },
            children: "نسخ"
          })
        )
      ),
      h(
        "div",
        { className: "tr-topinfo" },
        h("span", { className: "tr-paylabel", children: "إثبات الدفع (مطلوب)" }),
        h(
          "div",
          { className: "tr-payrow" },
          h(ae, {
            compact: true,
            variant: "secondary",
            disabled: uploading,
            onClick: function () {
              pickDraftProof();
            },
            children: uploading ? "بنرفع…" : proofPath ? "غيّر الصورة" : "ارفع صورة التحويل"
          }),
          proofPath
            ? h("span", {
                className: "tr-row-sub",
                children: "الصورة اترفعت ✓" + (proofName ? " (" + proofName + ")" : "")
              })
            : null,
          proofPath
            ? h(ae, {
                compact: true,
                variant: "secondary",
                onClick: function () {
                  setProofPath("");
                  setProofName("");
                  setMsg("");
                },
                children: "شيل الصورة"
              })
            : null
        ),
        h("span", { className: "tr-paylabel", children: "رقم التحويل (معلومة إضافية)" }),
        h("textarea", {
          className: "mh-input",
          rows: 2,
          placeholder: "مثال: 01012345678",
          value: payFrom,
          onChange: function (e) {
            setPayFrom(e.target.value);
            setTopErr("");
            setTopMsg("");
          }
        }),
        h("p", {
          className: "mh-hint",
          children: "لازم ترفع صورة إثبات التحويل؛ رقم المحوّل وحده مش كفاية لاعتماد الشحن."
        })
      ),
      h(ce, { message: topErr }),
      topMsg ? h("p", { className: "tr-ok", children: topMsg }) : null,
      h(
        "div",
        { className: "tr-cta" },
        h(ae, {
          onClick: askTopup,
          disabled: busy || uploading,
          children: busy ? "بيبعت…" : "ابعت طلب الشحن"
        })
      ),
      h("input", {
        id: "tr-proof-input",
        type: "file",
        accept: "image/*",
        style: { display: "none" },
        onChange: function (e) {
          doUpload(e.target.files && e.target.files[0]);
        }
      }),
      h("input", {
        id: "tr-proof-draft",
        type: "file",
        accept: "image/*",
        style: { display: "none" },
        onChange: function (e) {
          doDraftUpload(e.target.files && e.target.files[0]);
        }
      }),
      myTop.length === 0
        ? null
        : h(
            "ul",
            { className: "tr-rows" },
            myTop.map(function (t) {
              return h(
                "li",
                { className: "tr-row", key: t.id },
                h(
                  "div",
                  { className: "tr-row-main" },
                  h("span", { className: "tr-row-title", children: O(t.amount) }),
                  h("span", { className: "tr-row-sub", children: or(t.created_at) + (t.owner_note ? " · " + t.owner_note : "") }),
                  t.pay_from
                    ? h("span", { className: "tr-row-sub", children: "الرقم اللي حوّلت منه: " + t.pay_from })
                    : null
                ),
                t.status === "pending" && !t.proof_path
                  ? h(ae, {
                      compact: true,
                      variant: "secondary",
                      disabled: uploading,
                      onClick: function () {
                        pickProof(t.id);
                      },
                      children: "ارفع الصورة"
                    })
                  : null,
                t.proof_path
                  ? h("span", { className: "tr-row-sub", children: "صورة التحويل مرفوعة ✓" })
                  : null,
                h(kg, {
                  status: t.status === "approved" ? "paid" : t.status === "rejected" ? "rejected" : "pending"
                })
              );
            })
          )
    ),
    h(
      "section",
      { className: "tr-card" },
      h("h2", { className: "tr-h2", children: "اسحب من رصيد المهمات" }),
      h("p", {
        className: "mh-hint",
        children: "أقل مبلغ " + O(min) + " · رسوم التحويل " + feePctText + "."
      }),
      h(
        "div",
        { className: "tr-two" },
        h(F, {
          label: "المبلغ",
          children: [
            h("input", {
              className: "mh-input",
              inputMode: "decimal",
              value: amount,
              onChange: function (e) {
                setAmount(e.target.value);
                setWdErr("");
              }
            }),
            h("p", { className: "mh-hint", children: wdCalc }),
            h("div", { id: "wd-err" }, h(ce, { message: wdErr }))
          ]
        }),
        h(F, {
          label: "طريقة الاستلام",
          children: h(da, {
            label: "",
            options: Sc,
            value: method,
            onChange: setMethod
          })
        })
      ),
      h(F, {
        label: "رقم المحفظة أو الحساب",
        children: h("input", {
          className: "mh-input",
          dir: "ltr",
          value: acc,
          onChange: function (e) {
            setAcc(e.target.value);
          }
        })
      }),
      h(F, {
        label: "ملاحظات (طريقة الاستلام) · اختياري",
        children: h("input", {
          className: "mh-input",
          placeholder: "إنستاباي / فودافون كاش / أورنج كاش / محفظة",
          value: payoutNote,
          onChange: function (e) {
            setPayoutNote(e.target.value);
          }
        })
      }),
      h(
        "div",
        { className: "tr-cta" },
        h(ae, { onClick: withdraw, disabled: busy, children: busy ? "بيتحقق…" : "اطلب سحب" })
      )
    ),
    h(
      "section",
      { className: "tr-sec" },
      h("h2", { className: "tr-h2", children: "طلبات السحب" }),
      wds.length === 0
        ? h("p", { className: "mh-hint", children: "مفيش طلبات سحب." })
        : h(
            "ul",
            { className: "tr-rows" },
            wds.map(function (w) {
              return h(
                "li",
                { className: "tr-row", key: w.id },
                h(
                  "div",
                  { className: "tr-row-main" },
                  h("span", { className: "tr-row-title", children: O(w.amount) + " · " + aa(w.method) }),
                  h("span", { className: "tr-row-sub", children: or(w.created_at) }),
                  w.owner_note
                    ? h("span", {
                        className: "tr-row-sub",
                        children: (w.status === "rejected" ? "سبب الرفض: " : "ملاحظة: ") + w.owner_note
                      })
                    : null,
                  w.status === "paid" && w.proof_path
                    ? h(ProofImage, { path: w.proof_path })
                    : null,
                  w.status === "paid" ? h(JoinGroupLine, {}) : null
                ),
                h(kg, { status: w.status })
              );
            })
          )
    ),
    h(
      "section",
      { className: "tr-sec" },
      h("h2", { className: "tr-h2", children: "الحركة" }),
      txs.length === 0
        ? h("p", { className: "mh-hint", children: "مفيش حركة لسه." })
        : h(
            "ul",
            { className: "tr-rows" },
            txs.map(function (t) {
              var negative = Number(t.amount) < 0;
              return h(
                "li",
                { className: "tr-row", key: t.id },
                h(
                  "div",
                  { className: "tr-row-main" },
                  h("span", { className: "tr-row-title", children: t.note || t.kind }),
                  h("span", { className: "tr-row-sub", children: or(t.created_at) })
                ),
                h("span", {
                  className: "tr-amount" + (negative ? " is-out" : ""),
                  children: O(Math.abs(Number(t.amount)))
                })
              );
            })
          )
    )
  );
}

function SupportPage(props) {
  var st = useState("");
  var subject = st[0];
  var setSubject = st[1];
  var st2 = useState("");
  var body = st2[0];
  var setBody = st2[1];
  var st4 = useState(false);
  var busy = st4[0];
  var setBusy = st4[1];
  var st5 = useState("");
  var err = st5[0];
  var setErr = st5[1];
  var st6 = useState("");
  var msg = st6[0];
  var setMsg = st6[1];
  var st7 = useState([]);
  var list = st7[0];
  var setList = st7[1];
  var stMine = useState([]);
  var mine = stMine[0];
  var setMine = stMine[1];
  var admin = props.profile.role === "admin";

  var loadList = useCallback(function () {
    if (!admin) return;
    supportAll()
      .then(setList)
      .catch(function () {});
  }, [admin]);

  var loadMine = useCallback(function () {
    mySupport()
      .then(function (v) {
        setMine(v || []);
      })
      .catch(function () {
        setMine([]);
      });
  }, []);

  useEffect(function () {
    loadMine();
    loadList();
  }, [loadMine, loadList]);

  useEffect(function () {
    if (!props.focusId || !mine.length) return;
    var jump = function () {
      var el = document.getElementById("sup-" + props.focusId);
      if (el && el.scrollIntoView) el.scrollIntoView({ block: "center" });
    };
    jump();
    var timer = setTimeout(jump, 350);
    return function () {
      clearTimeout(timer);
    };
  }, [props.focusId, mine]);

  var send = function () {
    setErr("");
    setMsg("");
    if (String(body || "").trim().length < 5) {
      setErr("اكتب المشكلة بالتفصيل شوية.");
      return;
    }
    setBusy(true);
    supportSend({
      userId: props.profile.id,
      name: props.profile.name,
      subject: subject,
      body: body
    })
      .then(function (r) {
        if (!r.ok) {
          setErr(r.message || "مش قادر أبعت الرسالة.");
          return;
        }
        setSubject("");
        setBody("");
        setMsg("وصلتنا رسالتك ✓ هنرد عليك في أقرب وقت.");
        loadMine();
        loadList();
      })
      .catch(function (e) {
        setErr(e.message);
      })
      .finally(function () {
        setBusy(false);
      });
  };

  var threadItem = function (m) {
    var focused = props.focusId && String(props.focusId) === String(m.id);
    return h(
      "li",
      {
        key: m.id,
        id: "sup-" + m.id,
        className: "tr-row tr-row-col",
        style: focused
          ? {
              borderColor: "var(--brand-primary, #1E88E5)",
              boxShadow: "0 0 0 2px var(--brand-primary-soft, rgba(30,136,229,0.18))"
            }
          : undefined
      },
      h(
        "div",
        { className: "tr-row-main" },
        h("span", { className: "tr-row-title", children: m.subject || "رسالة دعم" }),
        h("span", { className: "tr-row-sub", children: "بعتها " + or(m.created_at) }),
        h("p", {
          className: "tr-p",
          style: { marginTop: "6px", whiteSpace: "pre-wrap" },
          children: m.body
        }),
        m.admin_reply
          ? h(
              "div",
              {
                style: {
                  marginTop: "10px",
                  background: "var(--brand-primary-soft, rgba(30,136,229,0.10))",
                  borderInlineStart: "3px solid var(--brand-primary, #1E88E5)",
                  borderRadius: "10px",
                  padding: "8px 10px"
                }
              },
              h("span", {
                style: { display: "block", fontSize: "12px", color: "var(--ds-ink-3, #64748b)" },
                children: "رد الإدارة" + (m.replied_at ? " · " + or(m.replied_at) : "")
              }),
              h("p", {
                className: "tr-p",
                style: { margin: "4px 0 0", whiteSpace: "pre-wrap" },
                children: m.admin_reply
              })
            )
          : h("span", {
              className: "tr-chip",
              style: { alignSelf: "flex-start", marginTop: "8px" },
              children: m.handled_at ? "اتقفلت" : "مستنية الرد"
            })
      )
    );
  };

  return h(
    "div",
    { className: "tr-page" },
    h("h1", { className: "tr-h1", children: "الدعم" }),
    h("p", {
      className: "tr-p tr-p-lead",
      children: "لو حصلت مشكلة في مهمة أو سحب أو حساب، اكتبها هنا وتوصل لصاحب الموقع."
    }),
    h(ce, { message: err }),
    msg ? h("p", { className: "tr-ok", children: msg }) : null,
    h(
      "section",
      { className: "tr-card" },
      h(F, {
        label: "الموضوع (اختياري)",
        children: h("input", {
          className: "mh-input",
          value: subject,
          onChange: function (e) {
            setSubject(e.target.value);
          }
        })
      }),
      h(F, {
        label: "المشكلة",
        children: h("textarea", {
          className: "mh-input",
          value: body,
          onChange: function (e) {
            setBody(e.target.value);
          }
        })
      }),
      h(
        "div",
        { className: "tr-cta" },
        h(ae, { onClick: send, disabled: busy, children: busy ? "بيبعت…" : "ابعت الرسالة" })
      )
    ),
    mine.length
      ? h(
          "section",
          { className: "tr-sec" },
          h(
            "div",
            { className: "tr-sec-head" },
            h("h2", { className: "tr-h2", children: "رسايلي وردود الإدارة" }),
            h("span", { className: "tr-count", children: mine.length + " رسالة" })
          ),
          h(
            "ul",
            { className: "tr-rows" },
            mine.map(function (m) {
              return threadItem(m);
            })
          )
        )
      : null,
    admin
      ? h(
          "section",
          { className: "tr-sec" },
          h(
            "div",
            { className: "tr-sec-head" },
            h("h2", { className: "tr-h2", children: "رسايل الأعضاء" }),
            h("span", { className: "tr-count", children: list.length + " رسالة" })
          ),
          list.length === 0
            ? h("p", { className: "mh-hint", children: "مفيش رسايل دعم لسه." })
            : h(
                "ul",
                { className: "tr-rows" },
                list.map(function (m) {
                  return h(
                    "li",
                    { className: "tr-row tr-row-col", key: m.id },
                    h(
                      "div",
                      { className: "tr-row-main" },
                      h("span", { className: "tr-row-title", children: m.subject || "بدون موضوع" }),
                      h("span", { className: "tr-row-sub", children: (m.name || "عضو") + " · " + or(m.created_at) }),
                      h("p", { className: "tr-row-body", children: m.body })
                    )
                  );
                })
              )
        )
      : null
  );
}

function ClaimPanel(props) {
  var st = useState("");
  var code = st[0];
  var setCode = st[1];
  var st2 = useState("");
  var msg = st2[0];
  var setMsg = st2[1];
  return h(
    "section",
    { className: "tr-card tr-claim" },
    h("span", { className: "tr-k", children: "كود تهيئة صاحب الموقع" }),
    h("p", {
      className: "mh-hint",
      children: "لو ده أول مرة، اكتب كود التهيئة اللي معاك وخلّي حسابك صاحب الموقع."
    }),
    h(
      "div",
      { className: "tr-addrow" },
      h("input", {
        className: "mh-input",
        dir: "ltr",
        value: code,
        onChange: function (e) {
          setCode(e.target.value);
        },
        placeholder: "الكود"
      }),
      h(ae, {
        variant: "secondary",
        onClick: function () {
          Wm(code.trim())
            .then(function () {
              setMsg("بقيت صاحب الموقع ✓");
              props.onDone();
            })
            .catch(function (e) {
              setMsg(e.message);
            });
        },
        children: "خلّيني صاحب الموقع"
      })
    ),
    msg ? h("p", { className: "mh-hint", children: msg }) : null
  );
}

/* ---------- التطبيق ---------- */
var RECOVERY_HINT = (function () {
  try {
    var raw = String(location.hash || "") + String(location.search || "");
    return raw.indexOf("type=recovery") > -1;
  } catch (e) {
    return false;
  }
})();

function App() {
  var st2 = useState(null);
  var session = st2[0];
  var setSession = st2[1];
  var st3 = useState(false);
  var ready = st3[0];
  var setReady = st3[1];
  var st4 = useState(null);
  var profile = st4[0];
  var setProfile = st4[1];
  var st5 = useState(true);
  var adminExists = st5[0];
  var setAdminExists = st5[1];
  var st6 = useState({});
  var values = st6[0];
  var setValues = st6[1];
  var st7 = useState("");
  var err = st7[0];
  var setErr = st7[1];
  var st8 = useState([]);
  var accounts = st8[0];
  var setAccounts = st8[1];
  var stIg = useState(null);
  var igAccount = stIg[0];
  var setIgAccount = stIg[1];
  var st9 = useState(null);
  var alerts = st9[0];
  var setAlerts = st9[1];
  var stNotif = useState(0);
  var notifUnread = stNotif[0];
  var setNotifUnread = stNotif[1];
  var stPend = useState(null);
  var pend = stPend[0];
  var setPend = stPend[1];
  var st10 = useState(false);
  var bellOpen = st10[0];
  var setBellOpen = st10[1];
  var st11 = useState(false);
  var drawer = st11[0];
  var setDrawer = st11[1];
  var st12 = useState(readTheme());
  var theme = st12[0];
  var setTheme = st12[1];
  var st13 = useState(readSeen());
  var seen = st13[0];
  var setSeen = st13[1];
  var stRec = useState(RECOVERY_HINT);
  var recovery = stRec[0];
  var setRecovery = stRec[1];
  var route = useRoute();

  useEffect(function () {
    applyTheme(theme);
  }, [theme]);

  useEffect(
    function () {
      if (!bellOpen) return;
      var timer = setTimeout(function () {
        setBellOpen(false);
      }, 8000);
      var onDoc = function (e) {
        var panel = document.getElementById("tr-alerts-panel");
        var bell = document.getElementById("tr-bell-btn");
        if (panel && panel.contains(e.target)) return;
        if (bell && bell.contains(e.target)) return;
        setBellOpen(false);
      };
      document.addEventListener("mousedown", onDoc, true);
      return function () {
        clearTimeout(timer);
        document.removeEventListener("mousedown", onDoc, true);
      };
    },
    [bellOpen]
  );

  var loadProfile = useCallback(async function () {
    var s = (await D().auth.getSession()).data.session;
    setSession(s);
    if (!s) {
      setProfile(null);
      return;
    }
    var ex = await (async function () {
      try {
        return !!(await D().rpc("admin_exists")).data;
      } catch (e) {
        return true;
      }
    })();
    setAdminExists(ex);
    var p = null;
    try {
      p = await zm(s.user.id);
    } catch (e) {
      p = await profileRowPlain(s.user.id);
    }
    setProfile(p);
  }, []);

  var loadAccounts = useCallback(
    function () {
      if (!profile) return;
      accountsOf(profile.id)
        .then(setAccounts)
        .catch(function () {
          setAccounts([]);
        });
    },
    [profile && profile.id]
  );

  var loadAlerts = useCallback(
    function () {
      if (!profile) return;
      if (profile.role === "admin") {
        Promise.all([
          og().catch(function () { return []; }),
          adminTopups().catch(function () { return []; })
        ])
          .then(function (r) {
            var wd = (r[0] || []).filter(function (w) { return w.status !== "paid" && w.status !== "rejected"; }).length;
            var tp = (r[1] || []).length;
            setAlerts(buildAlerts(profile, [], [], wd, tp));
            setNotifUnread(0);
          })
          .catch(function () {
            setAlerts([]);
          });
        return;
      }
      Promise.all([
        Qm(profile.id).catch(function () {
          return [];
        }),
        myTopups().catch(function () {
          return [];
        }),
        myNotifications().catch(function () {
          return [];
        })
      ])
        .then(function (r) {
          setAlerts(withNotifications(buildAlerts(profile, r[0], r[1], 0, 0), r[2]));
          setNotifUnread(
            (r[2] || []).filter(function (n) {
              return !n.read_at;
            }).length
          );
        })
        .catch(function () {
          setAlerts([]);
        });
    },
    [profile && profile.id, profile && profile.role]
  );

  var loadPending = useCallback(
    function () {
      if (!profile || profile.role !== "admin") {
        setPend(null);
        return;
      }
      adminPendingCounts()
        .then(function (v) {
          setPend(v);
        })
        .catch(function () {});
    },
    [profile && profile.id, profile && profile.role]
  );

  useEffect(
    function () {
      loadPending();
      if (!profile || profile.role !== "admin") return;
      var timer = setInterval(loadPending, 90000);
      var onFocus = function () {
        loadPending();
      };
      window.addEventListener("focus", onFocus);
      return function () {
        clearInterval(timer);
        window.removeEventListener("focus", onFocus);
      };
    },
    [loadPending, route.page]
  );

  useEffect(
    function () {
      if (!profile || profile.role !== "admin") return;
      if (route.page !== "admin_users") return;
      loadPending();
    },
    [route.page, loadPending, profile && profile.role]
  );

  useEffect(function () {
    loadProfile()
      .catch(function (e) {
        setErr(e.message);
      })
      .finally(function () {
        setReady(true);
      });
    var sub = D().auth.onAuthStateChange(function (evt) {
      if (evt === "PASSWORD_RECOVERY") setRecovery(true);
      loadProfile().catch(function () {});
    }).data;
    return function () {
      if (sub && sub.subscription) sub.subscription.unsubscribe();
    };
  }, [loadProfile]);

  useEffect(function () {
    dg()
      .then(setValues)
      .catch(function () {
        setValues({});
      });
  }, []);

  useEffect(function () {
    if (!profile || !profile.id) return;
    var code = "";
    try {
      code = localStorage.getItem("trend.ref.v1") || "";
    } catch (e) {}
    if (!code) return;
    claimReferral(code).then(function (ok) {
      if (!ok) return;
      try {
        localStorage.removeItem("trend.ref.v1");
      } catch (e) {}
    });
  }, [profile && profile.id]);

  useEffect(function () {
    loadAccounts();
  }, [loadAccounts]);

  useEffect(function () {
    loadAlerts();
  }, [loadAlerts]);

  if (!ready) {
    return h("div", { className: "tr-auth" }, h(ar, {}));
  }

  if (recovery) {
    return h(
      "div",
      { className: "tr-auth" },
      h(
        "header",
        { className: "tr-auth-head" },
        h("span", { className: "tr-brandmark", "aria-hidden": "true" }),
        h("h1", { className: "tr-brandname", children: B.name }),
        h("p", { className: "tr-fact", children: "اختار كلمة سر جديدة لحسابك." })
      ),
      h(ResetPasswordPanel, {
        onDone: function () {
          setRecovery(false);
          loadProfile().catch(function () {});
        }
      })
    );
  }

  if (!profile && session) {
    return h(
      "div",
      { className: "tr-auth" },
      h(
        "header",
        { className: "tr-auth-head" },
        h("span", { className: "tr-brandmark", "aria-hidden": "true" }),
        h("h1", { className: "tr-brandname", children: B.name })
      ),
      h(Bn, {
        title: "الحساب موجود لكن مفيش بروفايل",
        children: "لو المشكلة استمرت، شغّل ملف السكيما تاني."
      }),
      h(
        "button",
        {
          type: "button",
          className: "tr-signout",
          onClick: signOut
        },
        "خروج"
      )
    );
  }

  if (!profile) {
    return h(
      "div",
      { className: "tr-auth" },
      h(
        "header",
        { className: "tr-auth-head" },
        h("span", { className: "tr-brandmark", "aria-hidden": "true" }),
        h("h1", { className: "tr-brandname", children: B.name }),
        h("p", { className: "tr-fact", children: oi(values, "tagline") })
      ),
      h(S_, {
        onSignedIn: function () {
          setReady(false);
          loadProfile()
            .catch(function () {})
            .finally(function () {
              setReady(true);
            });
        }
      }),
      h(ce, { message: err })
    );
  }

  var stState = profile.status || "active";
  var blocked = null;
  if (stState === "banned") blocked = { kind: "banned" };
  else if (stState === "suspended") {
    var untilMs = profile.status_until ? Date.parse(profile.status_until) : 0;
    if (!untilMs || untilMs > Date.now()) blocked = { kind: "suspended", until: profile.status_until };
  }

  if (blocked) {
    return h(
      "div",
      { className: "tr-auth" },
      h(
        "header",
        { className: "tr-auth-head" },
        h("span", { className: "tr-brandmark", "aria-hidden": "true" }),
        h("h1", { className: "tr-brandname", children: B.name })
      ),
      h(
        "div",
        { className: "tr-blocked" },
        h("h2", {
          className: "tr-h2",
          children: blocked.kind === "banned" ? "الحساب محظور" : "الحساب موقوف مؤقتاً"
        }),
        h("p", {
          className: "mh-hint",
          children:
            blocked.kind === "banned"
              ? "الحساب ده محظور. لو في حاجة مش مفهومة، كلّم صاحب الموقع."
              : "الحساب ده موقوف لحد " + or(blocked.until) + ". بعد التاريخ ده هيرجع يشتغل لوحده."
        }),
        profile.status_reason
          ? h("p", { className: "mh-hint", children: "السبب: " + profile.status_reason })
          : null
      ),
      h(
        "div",
        { className: "tr-blocked-foot" },
        h("button", { type: "button", className: "tr-signout", onClick: signOut }, "خروج")
      )
    );
  }

  var page = route.page === "task" ? "tasks" : route.page;
  var allowed = allowedPages(profile.role);
  if (allowed.indexOf(page) === -1) page = "home";

  var body = null;
  if (page === "home")
    body = h(HomePage, { profile: profile, onGo: go, values: values });
  else if (page === "tasks")
    body = h(TasksPage, {
      profile: profile,
      accounts: accounts,
      onGo: go,
      values: values,
    });
  else if (page === "accounts")
    body = h(AccountsPage, {
      profile: profile,
      accounts: accounts,
      reload: loadAccounts,
      values: values,
      igAccount: igAccount
    });
  else if (page === "profile")
    body = h(ProfilePage, {
      profile: profile,
      onRefresh: function () {
        loadProfile().catch(function () {});
      }
    });
  else if (page === "wallet")
    body = h(WalletPage, { profile: profile, values: values });
  else if (page === "referrals") body = h(ReferralsPage, {});
  else if (page === "admin") body = h(AdminPage, { onGo: go, counts: pend });
  else if (page === "admin_users")
    body = h(AdminUsersPage, {
      onSeen: function () {
        loadPending();
      }
    });
  else if (page === "admin_campaigns") body = h(AdminCampaignsPage, {});
  else if (page === "admin_support") body = h(AdminSupportPage, {});
  else if (page === "privacy") body = h(PrivacyPage, {});
  else if (page === "terms") body = h(TermsPage, {});
  else if (page === "support")
    body = h(SupportPage, { profile: profile, focusId: route.arg });
  else if (page === "campaigns") body = h(R_, { profile: profile });
  else if (page === "new")
    body = h(x_, {
      profile: profile,
      onDone: function () {
        go("campaigns");
      }
    });
  else if (page === "review") body = h(N_, {});
  else if (page === "withdrawals") body = h(P_, {});
  else if (page === "balances") body = h(BalancesPage2, {});
  else if (page === "topups") body = h(TopupsPage, {});
  else if (page === "members") body = h(O_, {});
  else if (page === "broadcast") body = h(BroadcastPage, {});
  else if (page === "verify_accounts") body = h(AdminVerifyAccountsPage, {});
  else if (page === "settings")
    body = h(
      "div",
      { className: "tr-page" },
      h("h1", { className: "tr-h1", children: "الإعدادات" }),
      h(A_, { values: values, onSaved: setValues })
    );

  var signOut = function () {
    Mm().then(function () {
      setProfile(null);
      setSession(null);
      setAccounts([]);
      go("home");
    });
  };

  var unread =
    (notifUnread || 0) +
    (alerts || []).filter(function (a) {
      return String(a.id).indexOf("nt-") !== 0 && seen.indexOf(a.id) === -1;
    }).length;

  var pendTotal = 0;
  if (pend) {
    pendTotal =
      Number(pend.topups || 0) +
      Number(pend.withdrawals || 0) +
      Number(pend.submissions || 0) +
      Number(pend.support || 0) +
      Number(pend.verify_accounts || 0) +
      Number(pend.users_new || 0);
  }

  var openBell = function () {
    setBellOpen(true);
    var ids = (alerts || []).map(function (a) {
      return a.id;
    });
    var uniq = seen.slice();
    ids.forEach(function (id) {
      if (uniq.indexOf(id) === -1) uniq.push(id);
    });
    writeSeen(uniq);
    setSeen(uniq);
    if (notifUnread > 0) {
      setNotifUnread(0);
      markNotificationsRead().catch(function () {});
    }
  };

  return h(
    "div",
    { className: "tr-shell" },
    h(TopBar, {
      theme: theme,
      unread: unread,
      pending: pendTotal,
      role: profile.role,
      name: profile.name,
      onGo: go,
      onMenu: function () {
        setDrawer(!drawer);
      },
      onTheme: function () {
        setTheme(theme === "dark" ? "light" : "dark");
      },
      onBell: openBell
    }),
    bellOpen
      ? h(AlertsPanel, {
          alerts: alerts || [],
          onClose: function () {
            setBellOpen(false);
          },
          onOpen: function (link) {
            setBellOpen(false);
            var parts = String(link || "").split("/");
            if (!parts[0]) return;
            go(parts[0], parts[1] || null);
          }
        })
      : null,
    h(
      "div",
      { className: "tr-body" + (drawer ? " drawer-open" : "") },
      h(
        "aside",
        { className: "tr-side" },
        h(NavList, {
          role: profile.role,
          page: page,
          pending: pendTotal,
          onGo: function (p) {
            setDrawer(false);
            go(p);
          }
        }),
        h(
          "div",
          { className: "tr-side-foot" },
          h("span", { className: "tr-side-me", children: profile.name }),
          h("span", { className: "tr-chip", children: Un(profile.role) }),
          h(
            "button",
            { type: "button", className: "tr-signout", onClick: signOut },
            "خروج"
          )
        )
      ),
      h(
        "main",
        { className: "tr-main" },
        !adminExists
          ? h(ClaimPanel, {
              onDone: function () {
                loadProfile().catch(function () {});
              }
            })
          : null,
        body,
        h(
          "footer",
          {
            className: "tr-foot",
            style: { flexDirection: "column", alignItems: "center", gap: "12px" }
          },
          h(
            "div",
            {
              style: {
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                flexWrap: "wrap"
              }
            },
            h(
              "button",
              {
                type: "button",
                className: "tr-linkbtn",
                onClick: function () {
                  go("privacy");
                }
              },
              "سياسة الخصوصية"
            ),
            h("span", { className: "tr-foot-dot", "aria-hidden": "true", children: "·" }),
            h(
              "button",
              {
                type: "button",
                className: "tr-linkbtn",
                onClick: function () {
                  go("terms");
                }
              },
              "شروط الاستخدام"
            )
          ),
          h(
            "div",
            {
              style: {
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "6px"
              }
            },
            h("span", {
              style: { color: "var(--ds-ink-3, #94a3b8)", fontSize: "12px" },
              children: "تواصل معنا"
            }),
            h("a", {
              href: OFFICIAL_PAGE_URL,
              target: "_blank",
              rel: "noopener",
              className: "tr-linkbtn",
              style: { whiteSpace: "nowrap" },
              children: "الصفحة الرسمية"
            }),
            h("a", {
              href: MEMBERS_GROUP_URL,
              target: "_blank",
              rel: "noopener",
              className: "tr-linkbtn",
              style: { whiteSpace: "nowrap" },
              children: "جروب الأعضاء"
            })
          )
        )
      )
    ),
    drawer
      ? h("button", {
          type: "button",
          className: "tr-scrim",
          "aria-label": "إغلاق القائمة",
          onClick: function () {
            setDrawer(false);
          }
        })
      : null
  );
}

/* ---------- طلبات شحن الرصيد (صاحب الموقع) ---------- */
function TopupsPage(props) {
  var st = useState([]);
  var list = st[0];
  var setList = st[1];
  var st2 = useState("");
  var err = st2[0];
  var setErr = st2[1];
  var st3 = useState("");
  var msg = st3[0];
  var setMsg = st3[1];
  var st4 = useState(false);
  var busy = st4[0];
  var setBusy = st4[1];

  var st5 = useState({});
  var proofs = st5[0];
  var setProofs = st5[1];
  var stAsk = useState(null);
  var ask = stAsk[0];
  var setAsk = stAsk[1];
  var stReason = useState("");
  var reason = stReason[0];
  var setReason = stReason[1];
  var stRErr = useState("");
  var rErr = stRErr[0];
  var setRErr = stRErr[1];

  var load = useCallback(function () {
    adminTopups()
      .then(setList)
      .catch(function (e) {
        setErr(e.message);
      });
  }, []);

  useEffect(function () {
    load();
  }, [load]);

  useEffect(function () {
    (list || []).forEach(function (t) {
      if (!t.proof_path) return;
      topupProofUrl(t.proof_path)
        .then(function (u) {
          if (!u) return;
          setProofs(function (p) {
            var n = Object.assign({}, p);
            n[t.id] = u;
            return n;
          });
        })
        .catch(function () {});
    });
  }, [list]);

  var decide = function (id, approve, why) {
    if (approve) {
      var request = (list || []).find(function (x) { return String(x.id) === String(id); });
      // Require reviewable payment evidence before crediting the member.
      if (!request || !proofs[id]) {
        setRErr("مينفعش نشحن الرصيد قبل رفع صورة إثبات التحويل وظهورها للمراجعة.");
        return;
      }
    }
    if (!approve && String(why || "").trim().length < 3) {
      setRErr("اكتب سبب الرفض — العضو هيشوفه في محفظته.");
      return;
    }
    setBusy(true);
    setErr("");
    setMsg("");
    adminTopupDecide(id, approve, approve ? "" : String(why).trim())
      .then(function (r) {
        if (!r.ok) {
          setErr(r.message || "مش قادر أقرر الطلب.");
          return;
        }
        setMsg(approve ? "اتشحن ✓ والرصيد دخل للمحفظة." : "اترفض الطلب.");
        setAsk(null);
        setReason("");
        setRErr("");
        load();
      })
      .catch(function (e) {
        setErr(e.message);
      })
      .finally(function () {
        setBusy(false);
      });
  };

  return h(
    "div",
    { className: "tr-page" },
    h("h1", { className: "tr-h1", children: "طلبات شحن الرصيد" }),
    h("p", {
      className: "tr-p tr-p-lead",
      children: "كل طلب لازم ييجي معاه إثبات دفع: صورة تحويل أو الرقم اللي حوّلت منه. راجع الإثبات، وبعدها اضغط «اتشحن» عشان الرصيد يدخل."
    }),
    h(ce, { message: err }),
    msg ? h("p", { className: "tr-ok", children: msg }) : null,
    list.length === 0
      ? h("p", { className: "mh-hint", children: "مفيش طلبات مستنية." })
      : h(
          "ul",
          { className: "tr-rows" },
          list.map(function (t) {
            return h(
              "li",
              {
                className: "tr-row tr-row-col",
                key: t.id,
                style: ask && ask.id === t.id ? { flexWrap: "wrap" } : null
              },
              h(
                "div",
                { className: "tr-row-main" },
                h("span", { className: "tr-row-title", children: (t.member_name || "عضو") + " · " + O(t.amount) }),
                h("span", {
                  className: "tr-row-sub",
                  children: or(t.created_at) + (t.note ? " · " + t.note : "")
                }),
                t.pay_from
                  ? h("span", { className: "tr-row-sub", children: "الرقم اللي حوّلت منه: " + t.pay_from })
                  : null,
                t.proof_path
                  ? proofs[t.id]
                    ? h("a", {
                        className: "tr-proof-link",
                        href: proofs[t.id],
                        target: "_blank",
                        rel: "noopener noreferrer",
                        children: h("img", { className: "tr-proof", src: proofs[t.id], alt: "صورة التحويل" })
                      })
                    : h("span", { className: "tr-row-sub", children: "بنجهز صورة التحويل…" })
                  : t.pay_from
                    ? null
                    : h("span", { className: "tr-row-sub", children: "ناقص: مفيش صورة ولا رقم تحويل" })
              ),
              ask && ask.id === t.id
                ? h(ConfirmAsk, {
                    q: ask.approve
                      ? "تأكيد شحن " + O(t.amount) + " لـ " + (t.member_name || "عضو") + "؟"
                      : "رفض طلب شحن " + O(t.amount) + " لـ " + (t.member_name || "عضو") + "؟",
                    detail: ask.approve
                      ? "الرصيد هيدخل محفظة العضو على طول. متأكد إن التحويل وصل؟"
                      : "الطلب هيتقفل، والعضو هيشوف سبب الرفض.",
                    reasonLabel: ask.approve ? null : "سبب الرفض (إجباري)",
                    reasonPlaceholder: "مثلاً: التحويل مش واصل",
                    reason: reason,
                    onReason: setReason,
                    reasonError: rErr,
                    busy: busy,
                    confirmLabel: ask.approve ? "أيوه، اشحن" : "ارفض الطلب",
                    onCancel: function () {
                      setAsk(null);
                      setReason("");
                      setRErr("");
                    },
                    onConfirm: function () {
                      decide(t.id, ask.approve, reason);
                    }
                  })
                : h(
                "div",
                { className: "tr-row-end" },
                h(ae, {
                  compact: true,
                  disabled: busy,
                  onClick: function () {
                    setReason("");
                    setRErr("");
                    setAsk({ id: t.id, approve: true });
                  },
                  children: "اتشحن"
                }),
                h(ae, {
                  variant: "secondary",
                  compact: true,
                  disabled: busy,
                  onClick: function () {
                    setReason("");
                    setRErr("");
                    setAsk({ id: t.id, approve: false });
                  },
                  children: "ارفض"
                })
              )
            );
          })
        )
  );
}

/* ---------- الأرصدة (صاحب الموقع) — باليوزر ---------- */
function BalancesPage2(props) {
  var st = useState([]);
  var all = st[0];
  var setAll = st[1];
  var stQ = useState("");
  var q = stQ[0];
  var setQ = stQ[1];
  var stSel = useState("");
  var sel = stSel[0];
  var setSel = stSel[1];
  var stAmt = useState("");
  var amt = stAmt[0];
  var setAmt = stAmt[1];
  var stBucket = useState("campaign");
  var bucket = stBucket[0];
  var setBucket = stBucket[1];
  var stNote = useState("");
  var note = stNote[0];
  var setNote = stNote[1];
  var stErr = useState("");
  var err = stErr[0];
  var setErr = stErr[1];
  var stMsg = useState("");
  var msg = stMsg[0];
  var setMsg = stMsg[1];
  var stBusy = useState(false);
  var busy = stBusy[0];
  var setBusy = stBusy[1];
  var stAsk = useState(null);
  var ask = stAsk[0];
  var setAsk = stAsk[1];

  var load = useCallback(function () {
    kc()
      .then(function (r) {
        setAll(r || []);
      })
      .catch(function (e) {
        setErr(e.message);
      });
  }, []);

  useEffect(function () {
    load();
  }, [load]);

  var term = String(q || "").trim().toLowerCase().replace(/^@/, "");
  var matches = term
    ? all
        .filter(function (a) {
          var n = String(a.name || "").toLowerCase();
          var u = String(a.username || "").toLowerCase();
          return n.indexOf(term) !== -1 || u.indexOf(term) !== -1;
        })
        .slice(0, 8)
    : [];
  var chosen = all.filter(function (a) {
    return a.id === sel;
  })[0];

  var apply = function (sign, confirmed) {
    var v = Ln(amt);
    setErr("");
    setMsg("");
    if (!sel) {
      setErr("اكتب يوزر العضو واختاره من النتيجة.");
      return;
    }
    if (!(v > 0)) {
      setErr("اكتب المبلغ بالأرقام.");
      return;
    }
    if (String(note).trim().length < 3) {
      setErr("اكتب ملاحظة (مرجع التحصيل) — مطلوبة في كل حركة.");
      return;
    }
    if (!confirmed) {
      setAsk(sign);
      return;
    }
    setAsk(null);
    setBusy(true);
    var fn = sign > 0 ? rg : ng;
    fn(sel, v, bucket, String(note).trim())
      .then(function () {
        setMsg(sign > 0 ? "اتزود الرصيد ✓" : "اتخصم من الرصيد ✓");
        setAmt("");
        setNote("");
        load();
      })
      .catch(function (e) {
        setErr(e.message);
      })
      .finally(function () {
        setBusy(false);
      });
  };

  return h(
    "div",
    { className: "tr-page" },
    h("h1", { className: "tr-h1", children: "الأرصدة" }),
    h("p", {
      className: "tr-p tr-p-lead",
      children: "اكتب يوزر العضو، اختاره، وحدد المبلغ والرصيد اللي هيزود أو يتخصم. كل حركة بتتسجل باسمك ومعاها ملاحظتك."
    }),
    h(ce, { message: err }),
    msg ? h("p", { className: "tr-ok", children: msg }) : null,
    h(
      "section",
      { className: "tr-card" },
      h(F, {
        label: "يوزر العضو",
        children: h("input", {
          className: "mh-input",
          placeholder: "اكتب اسم العضو أو اليوزر",
          value: q,
          onChange: function (e) {
            setQ(e.target.value);
            setSel("");
          }
        })
      }),
      term && matches.length === 0
        ? h("p", { className: "mh-hint", children: "مفيش عضو بالاسم ده." })
        : null,
      matches.length
        ? h(
            "div",
            { className: "tr-accpick" },
            matches.map(function (a) {
              return h(
                "button",
                {
                  key: a.id,
                  type: "button",
                  className: "tr-accchip" + (a.id === sel ? " is-on" : ""),
                  "aria-pressed": a.id === sel,
                  onClick: function () {
                    setSel(a.id);
                  }
                },
                h("span", { children: a.name })
              );
            })
          )
        : null,
      chosen
        ? h("p", {
            className: "mh-hint",
            children:
              "المختار: " + chosen.name + " · حملات " + O(chosen.campaign_available ?? 0) + " · أرباح " + O(chosen.available)
          })
        : null,
      h(
        "div",
        { className: "tr-two" },
        h(F, {
          label: "المبلغ",
          children: h("input", {
            className: "mh-input",
            inputMode: "decimal",
            value: amt,
            onChange: function (e) {
              setAmt(e.target.value);
            }
          })
        }),
        h(F, {
          label: "الرصيد",
          children: h(da, {
            label: "",
            options: [
              { value: "campaign", label: "رصيد الحملات" },
              { value: "available", label: "رصيد المهمات (أرباح)" }
            ],
            value: bucket,
            onChange: setBucket
          })
        })
      ),
      h(F, {
        label: "ملاحظة (مرجع التحصيل)",
        children: h("input", {
          className: "mh-input",
          value: note,
          onChange: function (e) {
            setNote(e.target.value);
          }
        })
      }),
      ask
        ? h(ConfirmAsk, {
            q:
              (ask > 0 ? "تزود " : "تخصم ") +
              O(Ln(amt)) +
              (ask > 0 ? " لـ " : " من ") +
              (chosen ? chosen.name : "العضو") +
              "؟",
            detail:
              "الرصيد: " +
              (bucket === "campaign" ? "رصيد الحملات" : "رصيد المهمات (أرباح)") +
              " · الملاحظة: " +
              String(note).trim(),
            reason: null,
            busy: busy,
            confirmLabel: ask > 0 ? "أيوه، زود" : "أيوه، اخصم",
            onCancel: function () {
              setAsk(null);
            },
            onConfirm: function () {
              apply(ask, true);
            }
          })
        : h(
        "div",
        { className: "tr-cta tr-cta-two" },
        h(ae, { onClick: function () { apply(1); }, disabled: busy, children: "زود الرصيد" }),
        h(ae, {
          variant: "secondary",
          onClick: function () {
            apply(-1);
          },
          disabled: busy,
          children: "اخصم"
        })
      )
    )
  );
}

/* ---------- أزرار الحملة: إيقاف / إلغاء ---------- */
function CampaignControls(props) {
  var t = props.task;
  var st = useState(t.status);
  var status = st[0];
  var setStatus = st[1];
  var st2 = useState(false);
  var busy = st2[0];
  var setBusy = st2[1];
  var st3 = useState("");
  var note = st3[0];
  var setNote = st3[1];
  var st4 = useState(false);
  var asking = st4[0];
  var setAsking = st4[1];

  var stop = function (e) {
    if (e && e.stopPropagation) e.stopPropagation();
  };

  var pause = function (e) {
    stop(e);
    setBusy(true);
    setNote("");
    pauseTask(t.id)
      .then(function () {
        setStatus("paused");
        setNote("اتوقفت مؤقتًا — مش هتظهر للأعضاء لحد ما ترجعها.");
      })
      .catch(function (er) {
        setNote(er.message);
      })
      .finally(function () {
        setBusy(false);
      });
  };

  var resume = function (e) {
    stop(e);
    setBusy(true);
    setNote("");
    resumeTask(t.id)
      .then(function () {
        setStatus("open");
        setNote("رجعت شغالة ✓");
      })
      .catch(function (er) {
        setNote(er.message);
      })
      .finally(function () {
        setBusy(false);
      });
  };

  var cancel = function (e) {
    stop(e);
    setBusy(true);
    setNote("");
    cancelTask(t.id)
      .then(function (r) {
        setStatus("closed");
        setAsking(false);
        setNote("اتلغت الحملة ✓ ورجع " + O(r.refund) + " لرصيد الحملات.");
      })
      .catch(function (er) {
        setNote(er.message);
      })
      .finally(function () {
        setBusy(false);
      });
  };

  if (status === "closed")
    return h("p", { className: "mh-hint", children: note || "الحملة دي مقفولة." });

  return h(
    "div",
    { className: "tr-cta tr-cta-two tr-campctl" },
    asking
      ? h(
          "div",
          { className: "tr-cta tr-cta-two", onClick: stop },
          h(ae, { compact: true, disabled: busy, onClick: cancel, children: busy ? "بيتلغي…" : "أيوه الغيها" }),
          h(ae, {
            variant: "secondary",
            compact: true,
            disabled: busy,
            onClick: function (e) {
              stop(e);
              setAsking(false);
            },
            children: "رجوع"
          })
        )
      : h(
          "div",
          { className: "tr-cta tr-cta-two", onClick: stop },
          status === "paused"
            ? h(ae, { compact: true, disabled: busy, onClick: resume, children: "رجّع الحملة" })
            : h(ae, { compact: true, disabled: busy, onClick: pause, children: "إيقاف مؤقت" }),
          h(ae, {
            variant: "secondary",
            compact: true,
            disabled: busy,
            onClick: function (e) {
              stop(e);
              setAsking(true);
            },
            children: "إلغاء الحملة"
          })
        ),
    note ? h("p", { className: "mh-hint", children: note }) : null
  );
}


  function R_({ profile: t }) {
    let [e, r] = E.default.useState([]),
      [n, s] = E.default.useState(null),
      [i, o] = E.default.useState(null),
      [a, l] = E.default.useState([]),
      [u, d] = E.default.useState(""),
      [f, h] = E.default.useState(!0),
      g = E.default.useCallback(async () => {
        try {
          let [k, p, pp] = await Promise.all([
            Xm(),
            si(t.id),
            Z(D().from("my_campaign_posts").select("*")).catch(() => []),
          ]);
          let posts = {};
          (pp || []).forEach((q) => {
            posts[q.id] = q;
          });
          r((k || []).map((q) => Object.assign({}, q, posts[q.id] || {})));
          s(p);
        } catch (k) {
          d(k.message);
        } finally {
          h(!1);
        }
      }, [t.id]);
    E.default.useEffect(() => {
      g();
    }, [g]);
    let v = async (k) => {
      (o(k), l([]));
      try {
        l(await Zm(k));
      } catch (p) {
        d(p.message);
      }
    };
    if (f) return (0, c.jsx)(ar, {});
    let w = i ? e.find((k) => k.id === i) : void 0;
    return w
      ? (0, c.jsxs)(c.Fragment, {
          children: [
            (0, c.jsx)("button", {
              type: "button",
              className: "mh-back",
              onClick: () => o(null),
              children: "رجوع لحملاتي",
            }),
            (0, c.jsx)(ha, { task: w }),
            (0, c.jsx)("h2", { className: "mh-title", children: w.title }),
            (0, c.jsxs)("p", {
              className: "mh-meta",
              children: [
                (0, c.jsx)(fa, { task: w }),
                " \xB7 ",
                a.length,
                " تسليم وصل",
              ],
            }),
            (0, c.jsx)("p", { className: "mh-body", children: w.brief }),
            t.role === "admin" && w.price_total != null
              ? (0, c.jsxs)("div", {
                  className: "mh-panel",
                  children: [
                    (0, c.jsx)("span", {
                      className: "mh-k",
                      children: "حساب السعر",
                    }),
                    (0, c.jsxs)("p", {
                      className: "mh-hint",
                      children: [
                        "سعر الألف ",
                        O(w.rate_per_1000 ?? 0),
                        " لكل 1000 ",
                        ii(w.interaction ?? ""),
                        " \xB7 الكمية ",
                        w.slots,
                      ],
                    }),
                    (0, c.jsxs)("p", {
                      className: "mh-hint",
                      children: [
                        "دفعت ",
                        O(w.price_total),
                        " \xB7 نسبة الموقع ",
                        O(w.fee_total ?? 0),
                        " (",
                        w.margin_pct ?? 0,
                        "%) \xB7 للعاملين ",
                        O(w.pool_total ?? 0),
                      ],
                    }),
                  ],
                })
              : null,
            (0, c.jsxs)("div", {
              className: "mh-panel",
              children: [
                (0, c.jsx)("span", {
                  className: "mh-k",
                  children: "المطلوب من العضو",
                }),
                (0, c.jsx)("p", { className: "mh-body", children: w.proof }),
              ],
            }),
            w.post_url
              ? (0, c.jsxs)("div", {
                  className: "mh-panel",
                  children: [
                    (0, c.jsx)("span", {
                      className: "mh-k",
                      children: "لينك البوست",
                    }),
                    (0, c.jsx)("p", {
                      className: "mh-answer",
                      dir: "ltr",
                      style: { textAlign: "left", wordBreak: "break-all" },
                      children: w.post_url,
                    }),
                    (0, c.jsxs)("p", {
                      className: "mh-hint",
                      children: [
                        "عدد اللايكات دلوقتي: ",
                        w.likes_now ?? "—",
                        " · بدأ من: ",
                        w.likes_baseline ?? "—",
                      ],
                    }),
                  ],
                })
              : null,
            w.target_username
              ? (0, c.jsxs)("div", {
                  className: "mh-panel",
                  children: [
                    (0, c.jsx)("span", {
                      className: "mh-k",
                      children: "الحساب المستهدف",
                    }),
                    (0, c.jsxs)("p", {
                      className: "mh-answer",
                      dir: "ltr",
                      style: { textAlign: "left" },
                      children: ["@", w.target_username],
                    }),
                  ],
                })
              : null,
            ,
            (0, c.jsxs)("div", {
              className: "mh-head",
              children: [
                (0, c.jsx)("h2", {
                  className: "mh-h2",
                  children: "التسليمات اللي وصلت",
                }),
                (0, c.jsx)("span", {
                  className: "mh-count",
                  children: a.length,
                }),
              ],
            }),
            (0, c.jsx)(ce, { message: u }),
            a.length
              ? a.map((k) =>
                  (0, c.jsxs)(
                    "div",
                    {
                      className: "mh-panel",
                      children: [
                        (0, c.jsxs)("div", {
                          className: "mh-task-top",
                          children: [
                            (0, c.jsx)("span", {
                              className: "mh-row-title",
                              children: k.member_name,
                            }),
                            (0, c.jsx)(li, { status: k.status }),
                          ],
                        }),
                        (0, c.jsxs)("span", {
                          className: "mh-meta",
                          children: [
                            or(k.created_at),
                            " \xB7 ",
                            k.units,
                            " وحدة \xB7 ",
                            O(k.reward),
                          ],
                        }),
                        (0, c.jsx)("p", {
                          className: "mh-answer",
                          children: k.answer,
                        }),
                      ],
                    },
                    k.id,
                  ),
                )
              : (0, c.jsx)("p", {
                  className: "mh-lead",
                  children: "لسه محدش بعت تسليم.",
                }),
          ],
        })
      : (0, c.jsxs)(c.Fragment, {
          children: [
            (0, c.jsxs)("div", {
              className: "mh-head",
              children: [
                (0, c.jsx)("h2", { className: "mh-h2", children: "حملاتي" }),
                (0, c.jsx)("span", {
                  className: "mh-count",
                  children: e.length + " حملة",
                }),
              ],
            }),
            (0, c.jsxs)("p", {
              className: "mh-lead",
              children: [
                "رصيد الحملات ",
                O(n?.campaign_available ?? 0),
                " \xB7 محجوز في حملات شغالة ",
                O(n?.escrow ?? 0),
                ".",
              ],
            }),
            (0, c.jsx)(ce, { message: u }),
            e.length === 0
              ? (0, c.jsx)("p", {
                  className: "mh-lead",
                  children: "لسه منشرتش حملات. ابدأ من \xABحملة جديدة\xBB.",
                })
              : null,
            (0, c.jsx)("div", {
              className: "mh-list",
              children: e.map((k) =>
                (0, c.jsxs)(
                  "div",
                  {
                    className: "mh-task mh-task-static",
                    onClick: () => void v(k.id),
                    children: [
                      (0, c.jsx)(ha, { task: k }),
                      (0, c.jsx)("span", {
                        className: "mh-task-title",
                        children: k.title,
                      }),
                      (0, c.jsxs)("div", {
                        className: "mh-task-bottom",
                        children: [
                          (0, c.jsx)(fa, { task: k }),
                          (0, c.jsxs)("span", {
                            className: "mh-meta",
                            children: [
                              k.taken,
                              " وحدة \xB7 ",
                              k.submissions_count ?? 0,
                              " تسليم",
                            ],
                          }),
                        ],
                      }),
                      (0, c.jsx)(CampaignControls, { task: k }),
                    ],
                  },
                  k.id,
                ),
              ),
            }),
          ],
        });
  }
  function x_({ profile: t, onDone: e }) {
    let [r, n] = E.default.useState(""),
      [s, i] = E.default.useState(""),
      [o, a] = E.default.useState(""),
      [l, u] = E.default.useState(""),
      [d, f] = E.default.useState(jr[0].id),
      [h, g] = E.default.useState(Lr[0].id),
      [v, w] = E.default.useState("500"),
      [Zk, Zks] = E.default.useState(""),
      [purl, setPurl] = E.default.useState(""),
      [k, p] = E.default.useState(null),
      [m, y] = E.default.useState(null),
      [_, S] = E.default.useState(""),
      [T, b] = E.default.useState(""),
      [x, L] = E.default.useState(null),
      [I, Ie] = E.default.useState(!1),
      keBad =
        String(v).trim() !== "" &&
        (/[-\u2212]/.test(String(v)) || Math.floor(Ln(v)) < 1),
      ke = String(v).trim() === "" ? 0 : keBad ? 1 : Math.floor(Ln(v)),
      isLike = h === "like",
      pa = ii(h),
      ma = E.default.useCallback(() => {
        si(t.id)
          .then(p)
          .catch((V) => b(V.message));
      }, [t.id]);
    (E.default.useEffect(() => {
      ma();
    }, [ma]),
      E.default.useEffect(() => {
        if (!ke) {
          (y(null), S(""));
          return;
        }
        let V = !0,
          Rg = setTimeout(() => {
            tg(d, h, ke)
              .then((ga) => {
                V && (y(ga), S(""));
              })
              .catch((ga) => {
                V && (y(null), S(ga.message));
              });
          }, 250);
        return () => {
          ((V = !1), clearTimeout(Rg));
        };
      }, [d, h, ke]));
    let Tc = k && m != null ? m <= k.campaign_available : !0,
      Tg = async () => {
        if (r.trim().length < 5) return b("اكتب عنوان واضح للمهمة.");
        if (!ke || ke < 1) return b("اكتب الكمية المطلوبة (رقم من 1 وأكبر).");
        if (isLike && d !== "tiktok")
          return b("حملات اللايك متاحة لتيك توك بس دلوقتي.");
        if (isLike) {
          if (!purl.trim()) return b("حط لينك البوست المطلوب عليه اللايك.");
          if (!postLinkOk(d, purl.trim()))
            return b(
              "ده مش لينك فيديو تيك توك. لازم يكون فيه /video/ — مش لينك بروفايل.",
            );
        } else if (!Zk.trim() || Zk.trim().length < 2)
          return b(
            "اكتب اسم المستخدم المستهدف — الحساب اللي الأعضاء هيتفاعلوا معاه.",
          );
        if (m == null) return b(_ || "لسه بنحسب السعر، استنى لحظة وجرّب تاني.");
        if (!Tc) return b("رصيد الحملات مش كافي للسعر ده.");
        (Ie(!0), b(""));
        try {
          (await (isLike
            ? publishLikeTask({
                title: r.trim(),
                platform: d,
                quantity: ke,
                postUrl: purl.trim(),
                brief: "",
                steps: [],
                proof: "",
              })
            : eg({
                title: r.trim(),
                platform: d,
                interaction: h,
                quantity: ke,
                username: Zk.trim(),
                brief: "",
                steps: [],
                proof: "",
              })),
            L({ qty: ke, total: m }),
            Zks(""),
            setPurl(""),
            n(""),
            i(""),
            a(""),
            u(""),
            ma());
        } catch (V) {
          b(V.message);
        } finally {
          Ie(!1);
        }
      };
    return (0, c.jsxs)(c.Fragment, {
      children: [
        (0, c.jsxs)("p", {
          className: "mh-lead",
          children: [
            "رصيد الحملات ",
            O(k?.campaign_available ?? 0),
            ". السعر بيتحسب في السيرفر وبيتخصم من رصيد الحملات وقت النشر بس.",
          ],
        }),
        x
          ? (0, c.jsxs)(Bn, {
              title: "الحملة اتنشرت",
              children: [
                "اتنشرت ",
                x.qty,
                " ",
                pa,
                "، واتخصم ",
                O(x.total),
                " من رصيد الحملات.",
              ],
            })
          : null,
        (0, c.jsxs)("div", {
          className: "mh-panel",
          children: [
            (0, c.jsx)(da, {
              label: "المنصة",
              options: jr.map((V) => ({
                value: V.id,
                label: V.label,
                disabled: platSoon(V.id),
              })),
              value: d,
              onChange: (V) => {
                f(V);
                if (V === "instagram" && h === "like") g("follow");
              },
            }),
            (0, c.jsx)(da, {
              label: "نوع التفاعل",
              options: Lr.filter(
                (V) => d !== "instagram" || V.id !== "like",
              ).map((V) => ({ value: V.id, label: V.label })),
              value: h,
              onChange: g,
            }),
            isLike
              ? (0, c.jsxs)(c.Fragment, {
                  children: [
                    (0, c.jsx)(F, {
                      label: "لينك البوست المطلوب عليه اللايك",
                      children: (0, c.jsx)("input", {
                        className: "mh-input",
                        dir: "ltr",
                        autoComplete: "off",
                        autoCapitalize: "none",
                        spellCheck: !1,
                        value: purl,
                        onChange: (V) => setPurl(V.target.value),
                        placeholder: "https://www.tiktok.com/@user/video/...",
                      }),
                    }),
                    (0, c.jsx)("p", {
                      className: "mh-hint",
                      children:
                        "انسخ لينك البوست نفسه من التطبيق: Share ← Copy link. الفحص بيقارن عدد لايكات البوست قبل وبعد المهمة.",
                    }),
                  ],
                })
              : (0, c.jsxs)(c.Fragment, {
                  children: [
                    (0, c.jsx)(F, {
                      label: "اسم المستخدم المستهدف",
                      children: (0, c.jsx)("input", {
                        className: "mh-input",
                        dir: "ltr",
                        autoComplete: "off",
                        autoCapitalize: "none",
                        spellCheck: !1,
                        value: Zk,
                        onChange: (V) => Zks(V.target.value.replace(/^@+/, "")),
                        placeholder: "username",
                      }),
                    }),
                    (0, c.jsx)("p", {
                      className: "mh-hint",
                      children:
                        "اكتب اسم الحساب اللي الأعضاء هيتابعوه — من غير علامة الأت في الأول.",
                    }),
                  ],
                }),
            (0, c.jsx)(F, {
              label: `العدد المطلوب (${Ec(h)})`,
              children: (0, c.jsxs)(c.Fragment, {
                children: [
                  (0, c.jsx)("input", {
                    className: "mh-input",
                    inputMode: "numeric",
                    value: v,
                    onChange: (V) => w(V.target.value),
                    onBlur: () => {
                      if (
                        String(v).trim() !== "" &&
                        (/[-\u2212]/.test(String(v)) || Math.floor(Ln(v)) < 1)
                      ) {
                        w("1");
                      }
                    },
                    placeholder: "500",
                  }),
                  keBad
                    ? (0, c.jsx)("p", {
                        className: "mh-hint",
                        children: "أقل عدد مسموح 1.",
                      })
                    : null,
                ],
              }),
            }),
            (0, c.jsxs)("div", {
              className: "mh-panel mh-quote",
              children: [
                (0, c.jsx)("span", { className: "mh-k", children: "السعر" }),
                (0, c.jsx)("p", {
                  className: "mh-body",
                  children: keBad
                    ? "اكتب عدد صحيح من 1 وأكبر عشان يظهر السعر."
                    : m != null
                      ? `هتدفع ${O(m)} من رصيد الحملات`
                      : "بنحسب السعر…",
                }),
                _
                  ? (0, c.jsx)("p", { className: "mh-hint", children: _ })
                  : null,
                !keBad && !Tc && m != null
                  ? (0, c.jsxs)("p", {
                      className: "mh-hint",
                      children: [
                        "رصيد الحملات مش كافي — محتاج ",
                        O(m),
                        " وعندك",
                        " ",
                        O(k?.campaign_available ?? 0),
                        ".",
                      ],
                    })
                  : null,
              ],
            }),
            (0, c.jsx)(F, {
              label: "عنوان الحملة",
              children: (0, c.jsx)("input", {
                className: "mh-input",
                value: r,
                onChange: (V) => n(V.target.value),
                placeholder: "مثال: متابعات لحسابي الجديد",
              }),
            }),
            (0, c.jsx)(ce, { message: T }),
            (0, c.jsx)("div", {
              className: "mh-cta",
              children: (0, c.jsx)(ae, {
                onClick: Tg,
                disabled: I,
                children: I ? "بينشر…" : "انشر الحملة",
              }),
            }),
            (0, c.jsx)("div", {
              className: "mh-actions",
              children: (0, c.jsx)(ae, {
                variant: "secondary",
                compact: !0,
                onClick: e,
                children: "رجوع لحملاتي",
              }),
            }),
          ],
        }),
      ],
    });
  }
  function C_() {
    let [t, e] = E.default.useState([]),
      [r, n] = E.default.useState(null),
      [s, i] = E.default.useState(""),
      [o, a] = E.default.useState("campaign"),
      [l, u] = E.default.useState("100"),
      [d, f] = E.default.useState(""),
      [h, g] = E.default.useState(""),
      [v, w] = E.default.useState(""),
      [k, p] = E.default.useState(!1),
      m = E.default.useCallback(async () => {
        try {
          let S = await kc();
          (e(S),
            i((T) => T || (S[0]?.id ?? "")),
            lg()
              .then(n)
              .catch(() => n(null)));
        } catch (S) {
          g(S.message);
        }
      }, []);
    E.default.useEffect(() => {
      m();
    }, [m]);
    let y = async (S) => {
        let T = Ln(l);
        if (!s) return g("اختار الحساب الأول.");
        if (!T) return g("اكتب المبلغ بالأرقام.");
        if (d.trim().length < 3)
          return g("اكتب ملاحظة (مرجع التحصيل) — مطلوبة في كل حركة.");
        (p(!0), g(""), w(""));
        try {
          (S ? await rg(s, T, o, d.trim()) : await ng(s, T, o, d.trim()),
            w(
              S
                ? "تمت الإضافة، والحركة اتسجلت باسمك."
                : "تم الخصم، والحركة اتسجلت باسمك.",
            ),
            f(""),
            await m());
        } catch (b) {
          g(b.message);
        } finally {
          p(!1);
        }
      },
      _ = t.find((S) => S.id === s);
    return (0, c.jsxs)(c.Fragment, {
      children: [
        (0, c.jsx)("p", {
          className: "mh-lead",
          children:
            "تزوّد رصيد حملات أو أرباح لأي حساب، أو تخصم منه. كل حركة بتتسجل باسمك ومعاها ملاحظتك.",
        }),
        r
          ? (0, c.jsxs)("p", {
              className: "mh-hint",
              children: [
                "أرباح الموقع: هوامش الحملات ",
                O(r.campaign_fees),
                " \xB7 عمولات السحب المحوّلة",
                " ",
                O(r.withdrawal_fees),
                " \xB7 الإجمالي ",
                O(r.total),
              ],
            })
          : null,
        (0, c.jsxs)("div", {
          className: "mh-panel",
          children: [
            (0, c.jsx)(F, {
              label: "الحساب",
              children: (0, c.jsx)("select", {
                className: "mh-input",
                value: s,
                onChange: (S) => i(S.target.value),
                children: t.map((S) =>
                  (0, c.jsxs)(
                    "option",
                    {
                      value: S.id,
                      children: [
                        S.name,
                        " \xB7 ",
                        Un(S.role),
                        " \xB7 حملات ",
                        O(S.campaign_available ?? 0),
                        " \xB7 أرباح ",
                        O(S.available),
                      ],
                    },
                    S.id,
                  ),
                ),
              }),
            }),
            (0, c.jsx)(da, {
              label: "الرصيد",
              options: [
                { value: "campaign", label: "رصيد الحملات" },
                { value: "earnings", label: "الأرباح" },
              ],
              value: o,
              onChange: (S) => a(S),
            }),
            (0, c.jsxs)("div", {
              className: "mh-two",
              children: [
                (0, c.jsx)(F, {
                  label: "المبلغ (ج.م)",
                  children: (0, c.jsx)("input", {
                    className: "mh-input",
                    inputMode: "decimal",
                    value: l,
                    onChange: (S) => u(S.target.value),
                  }),
                }),
                (0, c.jsx)(F, {
                  label: "ملاحظة / مرجع التحصيل",
                  children: (0, c.jsx)("input", {
                    className: "mh-input",
                    value: d,
                    onChange: (S) => f(S.target.value),
                    placeholder: "مثال: كاش 200 من واتساب",
                  }),
                }),
              ],
            }),
            _
              ? (0, c.jsxs)("p", {
                  className: "mh-hint",
                  children: [
                    _.name,
                    ": حملات ",
                    O(_.campaign_available ?? 0),
                    " \xB7 أرباح ",
                    O(_.available),
                    " \xB7 معلّق",
                    " ",
                    O(_.pending),
                    " \xB7 محجوز ",
                    O(_.escrow),
                  ],
                })
              : null,
            (0, c.jsx)(ce, { message: h }),
            v ? (0, c.jsx)("p", { className: "mh-hint", children: v }) : null,
            (0, c.jsxs)("div", {
              className: "mh-actions",
              children: [
                (0, c.jsx)(ae, {
                  onClick: () => void y(!0),
                  disabled: k,
                  children: k ? "لحظة…" : "زوّد الرصيد",
                }),
                (0, c.jsx)(ae, {
                  variant: "secondary",
                  onClick: () => void y(!1),
                  disabled: k,
                  children: "اخصم",
                }),
              ],
            }),
          ],
        }),
      ],
    });
  }
  function A_({ values: t, onSaved: e }) {
    let r = E.default.useMemo(
        () => [
          ...bc.map((v) => v.key),
          "margin_pct",
          "withdraw_min",
          "withdraw_fee_pct",
        ],
        [],
      ),
      [n, s] = E.default.useState(() => {
        let v = {};
        for (let w of Fn) v[w.key] = oi(t, w.key);
        for (let w of r) v[w] = oi(t, w);
        return v;
      }),
      [i, o] = E.default.useState(!1),
      [a, l] = E.default.useState(""),
      [u, d] = E.default.useState(""),
      f = (v, w) => {
        (s((k) => ({ ...k, [v]: w })), d(""));
      },
      h = () => {
        let v = {};
        for (let w of Fn) v[w.key] = w.fallback;
        for (let w of r) v[w] = oi({}, w);
        (s(v), d(""), l(""));
      },
      g = async () => {
        (o(!0), l(""), d(""));
        try {
          let v = [
            ...Fn.map((p) => ({ key: p.key, value: (n[p.key] ?? "").trim() })),
            ...r.map((p) => ({ key: p, value: (n[p] ?? "").trim() })),
          ];
          for (let p of bc) {
            if ((n[p.key] ?? "").trim() === "") continue;
            if (!($n(n, p.key, "0") > 0))
              throw new Error(
                `سعر ${p.platform.label} — ${p.interaction.label} لازم يكون أكبر من صفر.`,
              );
          }
          if (!($n(n, "withdraw_min", "0") > 0))
            throw new Error("أقل مبلغ للسحب لازم يكون أكبر من صفر.");
          for (let p of ["margin_pct", "withdraw_fee_pct"]) {
            let m = $n(n, p, "0");
            if (m < 0 || m >= 100)
              throw new Error("النسبة لازم تكون من 0 لأقل من 100.");
          }
          await hg(v);
          let k = {};
          for (let p of v) k[p.key] = p.value;
          (e(k),
            d(
              "اتحفظ. التغيير ظاهر لكل الزوار على طول، وأي خانة تسيبها فاضية بترجع للقيمة الأصلية.",
            ));
        } catch (v) {
          l(v.message);
        } finally {
          o(!1);
        }
      };
    return (0, c.jsxs)(c.Fragment, {
      children: [
        (0, c.jsx)("p", {
          className: "mh-lead",
          children:
            "عدّل النصوص والأسعار اللي الزوار بيشوفوها. أي خانة تسيبها فاضية بترجع للقيمة الأصلية، والحفظ بيسري على الكل على طول.",
        }),
        (0, c.jsxs)("div", {
          className: "mh-panel",
          children: [
            (0, c.jsx)("span", { className: "mh-k", children: "النصوص" }),
            Fn.map((v) =>
              (0, c.jsxs)(
                F,
                {
                  label: v.label,
                  children: [
                    v.multiline
                      ? (0, c.jsx)("textarea", {
                          className: "mh-input",
                          rows: 3,
                          value: n[v.key] ?? "",
                          onChange: (w) => f(v.key, w.target.value),
                        })
                      : (0, c.jsx)("input", {
                          className: "mh-input",
                          value: n[v.key] ?? "",
                          onChange: (w) => f(v.key, w.target.value),
                        }),
                    v.hint
                      ? (0, c.jsx)("span", {
                          className: "mh-hint",
                          children: v.hint,
                        })
                      : null,
                  ],
                },
                v.key,
              ),
            ),
          ],
        }),
        (0, c.jsxs)("div", {
          className: "mh-panel",
          children: [
            (0, c.jsx)("span", {
              className: "mh-k",
              children: "أسعار التفاعلات (ج.م لكل 1000)",
            }),
            (0, c.jsx)("p", {
              className: "mh-hint",
              children:
                "السعر ده اللي بيتحسب منه سعر أي حملة جديدة. تعديله مابيغيّرش أسعار الحملات المنشورة.",
            }),
            jr.map((v) =>
              (0, c.jsx)(
                "div",
                {
                  className: "mh-two",
                  children: Lr.map((w) =>
                    (0, c.jsx)(
                      F,
                      {
                        label: `${v.label} — ${w.label}`,
                        children: (0, c.jsx)("input", {
                          className: "mh-input",
                          inputMode: "decimal",
                          value: n[ua(v.id, w.id)] ?? "",
                          onChange: (k) => f(ua(v.id, w.id), k.target.value),
                        }),
                      },
                      w.id,
                    ),
                  ),
                },
                v.id,
              ),
            ),
            (0, c.jsx)(F, {
              label: "نسبة الموقع من كل حملة (%)",
              children: (0, c.jsx)("input", {
                className: "mh-input",
                inputMode: "decimal",
                value: n.margin_pct ?? "",
                onChange: (v) => f("margin_pct", v.target.value),
              }),
            }),
            (0, c.jsx)("span", {
              className: "mh-hint",
              children:
                "مثال: 100 ج.م لكل 1000 ونسبة 20% → 20 ج.م للموقع و80 ج.م للعاملين.",
            }),
          ],
        }),
        (0, c.jsxs)("div", {
          className: "mh-panel",
          children: [
            (0, c.jsx)("span", { className: "mh-k", children: "السحب" }),
            (0, c.jsxs)("div", {
              className: "mh-two",
              children: [
                (0, c.jsx)(F, {
                  label: "أقل مبلغ للسحب (ج.م)",
                  children: (0, c.jsx)("input", {
                    className: "mh-input",
                    inputMode: "decimal",
                    value: n.withdraw_min ?? "",
                    onChange: (v) => f("withdraw_min", v.target.value),
                  }),
                }),
                (0, c.jsx)(F, {
                  label: "عمولة السحب (%)",
                  children: (0, c.jsx)("input", {
                    className: "mh-input",
                    inputMode: "decimal",
                    value: n.withdraw_fee_pct ?? "",
                    onChange: (v) => f("withdraw_fee_pct", v.target.value),
                  }),
                }),
              ],
            }),
            (0, c.jsx)("span", {
              className: "mh-hint",
              children:
                "العمولة بتتحسب على المبلغ المطلوب، والصافي هو اللي بيتحوّل للعضو. الحد الأدنى بيتقاس على المبلغ المطلوب قبل العمولة.",
            }),
          ],
        }),
        (0, c.jsxs)("div", {
          className: "mh-panel",
          children: [
            (0, c.jsx)(ce, { message: a }),
            u ? (0, c.jsx)("p", { className: "mh-hint", children: u }) : null,
            (0, c.jsxs)("div", {
              className: "mh-actions",
              children: [
                (0, c.jsx)(ae, {
                  onClick: () => void g(),
                  disabled: i,
                  children: i ? "بنحفظ…" : "حفظ التغييرات",
                }),
                (0, c.jsx)(ae, {
                  variant: "secondary",
                  onClick: h,
                  disabled: i,
                  children: "رجّع النصوص الأصلية",
                }),
              ],
            }),
          ],
        }),
      ],
    });
  }
  function N_() {
    let [t, e] = E.default.useState([]),
      [r, n] = E.default.useState(""),
      [s, i] = E.default.useState(!0),
      [o, a] = E.default.useState(""),
      [ask, setAsk] = E.default.useState(null),
      [reason, setReason] = E.default.useState(""),
      [rErr, setRErr] = E.default.useState(""),
      [evMap, setEvMap] = E.default.useState({}),
      [evNotes, setEvNotes] = E.default.useState({}),
      l = E.default.useCallback(async () => {
        try {
          (e(await sg()), n(""));
          adminVerifyEvidence()
            .then(function (rows2) {
              var mm = {};
              (rows2 || []).forEach(function (x) {
                mm[String(x.submission_id)] = x;
              });
              setEvMap(mm);
            })
            .catch(function () {});
        } catch (h) {
          n(h.message);
        } finally {
          i(!1);
        }
      }, []);
    E.default.useEffect(() => {
      l();
    }, [l]);
    let u = async (h, g, note) => {
      // Final decisions are made manually by an authenticated admin.
      // The database RPC records the review and performs the single settlement atomically.
      var cleanNote = String(note || "").trim();
      if (!g && cleanNote.length < 3) {
        setRErr("اكتب سبب الرفض — العضو هيشوفه في صفحة المهام (3 حروف على الأقل).");
        return;
      }
      a(h);
      try {
        (await reviewSubmissionNote(h, g, cleanNote || null), await l(), setAsk(null), setReason(""), setRErr(""));
      } catch (v) {
        n(v.message);
      } finally {
        a("");
      }
    };
    let sendToManualReview = async (id) => {
      a(id);
      n("");
      try {
        await markSubmissionManualReview(
          id,
          "تم تحويل التسليم للمراجعة اليدوية؛ لم يتم قبول الطلب أو رفضه أو صرف المكافأة."
        );
        await l();
      } catch (err) {
        n(err.message);
      } finally {
        a("");
      }
    };
    let rejectEvidence = async (id) => {
      let note = String(evNotes[String(id)] || "").trim();
      if (note.length < 3) {
        n("اكتب سبب رفض صورة الإثبات (3 أحرف على الأقل).");
        return;
      }
      a(id);
      n("");
      try {
        await adminReviewSubmissionEvidence(id, false, note);
        setEvNotes((prev) => ({ ...prev, [String(id)]: "" }));
        await l();
      } catch (err) {
        n(err.message);
      } finally {
        a("");
      }
    };
    if (s) return (0, c.jsx)(ar, {});
    let d = t.filter((h) => h.status === "pending"),
      f = t.filter((h) => h.status !== "pending");
    return (0, c.jsxs)(c.Fragment, {
      children: [
        (0, c.jsxs)("div", {
          className: "mh-head",
          children: [
            (0, c.jsx)("h2", {
              className: "mh-h2",
              children: "مستنية المراجعة",
            }),
            (0, c.jsx)("span", { className: "mh-count", children: d.length }),
          ],
        }),
        (0, c.jsx)(ce, { message: r }),
        d.length === 0
          ? (0, c.jsx)("p", {
              className: "mh-lead",
              children: "مفيش تسليمات مستنية.",
            })
          : null,
        d.map((h) =>
          (0, c.jsxs)(
            "div",
            {
              className: "mh-panel",
              children: [
                (0, c.jsxs)("div", {
                  className: "mh-task-top",
                  children: [
                    (0, c.jsx)("span", {
                      className: "mh-row-title",
                      children: h.task_title,
                    }),
                    (0, c.jsx)("span", {
                      className: "mh-money",
                      children: O(h.reward),
                    }),
                  ],
                }),
                (0, c.jsxs)("span", {
                  className: "mh-meta",
                  children: [
                    h.member_name,
                    " \xB7 ",
                    h.units,
                    " وحدة \xB7 ",
                    or(h.created_at),
                  ],
                }),
                (0, c.jsx)("p", { className: "mh-answer", children: h.answer }),
                (0, c.jsx)("p", {
                  className: "mh-hint",
                  children: verifyEvidenceLine(evMap[String(h.id)]),
                }),
                evMap[String(h.id)] && evMap[String(h.id)].evidence && evMap[String(h.id)].evidence.storage_path
                  ? (0, c.jsxs)("div", {
                      className: "mh-panel",
                      children: [
                        (0, c.jsx)("p", {
                          className: "mh-hint",
                          children: "إثبات المتابعة المرفوع من العضو:"
                        }),
                        (0, c.jsx)(ProofImage, {
                          path: evMap[String(h.id)].evidence.storage_path,
                          bucket: "submission-proofs"
                        }),
                        evMap[String(h.id)].verification_status !== "verified"
                          ? (0, c.jsxs)(c.Fragment, {
                              children: [
                                (0, c.jsx)("textarea", {
                                  className: "mh-input",
                                  rows: 2,
                                  value: evNotes[String(h.id)] || "",
                                  placeholder: "سبب رفض صورة الإثبات (مطلوب عند الرفض)",
                                  onChange: (event) => setEvNotes((prev) => ({
                                    ...prev,
                                    [String(h.id)]: event.target.value
                                  }))
                                }),
                                (0, c.jsxs)("div", {
                                  className: "mh-actions",
                                  children: [
                                    (0, c.jsx)(ae, {
                                      compact: true,
                                      disabled: o === h.id,
                                      onClick: async () => {
                                        a(h.id);
                                        n("");
                                        try {
                                          await adminReviewSubmissionEvidence(h.id, true, "تمت مراجعة صورة إثبات المتابعة وقبولها.");
                                          await l();
                                        } catch (err) {
                                          n(err.message);
                                        } finally {
                                          a("");
                                        }
                                      },
                                      children: o === h.id ? "جاري اعتماد الدليل…" : "اعتماد الدليل"
                                    }),
                                    (0, c.jsx)(ae, {
                                      compact: true,
                                      variant: "secondary",
                                      disabled: o === h.id || String(evNotes[String(h.id)] || "").trim().length < 3,
                                      onClick: () => rejectEvidence(h.id),
                                      children: o === h.id ? "جاري تسجيل المراجعة…" : "رفض الدليل مع السبب"
                                    })
                                  ]
                                })
                              ]
                            })
                          : (0, c.jsx)("p", {
                              className: "mh-hint",
                              children: "تم اعتماد الدليل ✓ ويمكن الآن قبول التسليم."
                            })
                      ]
                    })
                  : null,
                ask && ask.id === h.id
                  ? (0, c.jsx)(ConfirmAsk, {
                      q: ask.approve
                        ? "قبول تسليم " + (h.member_name || "العضو") + " واستلام " + O(h.reward) + "؟"
                        : "رفض تسليم " + (h.member_name || "العضو") + "؟",
                      detail:
                        (h.task_title || "") +
                        " · " +
                        (h.units || 0) +
                        " وحدة · " +
                        O(h.reward),
                      reasonLabel: ask.approve ? "ملاحظة القبول (اختياري)" : "سبب الرفض (إجباري)",
                      reasonPlaceholder: ask.approve
                        ? "يمكنك كتابة ملاحظة إضافية أو تركها فارغة"
                        : "مثلاً: التفاعل مش ظاهر على الحساب",
                      reason: reason,
                      onReason: setReason,
                      reasonError: rErr,
                      busy: o === h.id,
                      confirmLabel: ask.approve ? "أيوه، اقبل" : "ارفض التسليم",
                      onCancel: () => {
                        (setAsk(null), setReason(""), setRErr(""));
                      },
                      onConfirm: () => void u(h.id, ask.approve, reason),
                    })
                  : (0, c.jsxs)("div", {
                  className: "mh-actions",
                  children: [
                    (0, c.jsx)(ae, {
                      onClick: () => {
                        (setReason(""), setRErr(""), setAsk({ id: h.id, approve: !0 }));
                      },
                      disabled: o === h.id,
                      children: "اقبل بعد المراجعة اليدوية",
                    }),
                    (0, c.jsx)(ae, {
                      variant: "secondary",
                      onClick: () => {
                        (setReason(""), setRErr(""), setAsk({ id: h.id, approve: !1 }));
                      },
                      disabled: o === h.id,
                      children: "ارفض",
                    }),
                    (0, c.jsx)(ae, {
                      variant: "secondary",
                      onClick: () => void sendToManualReview(h.id),
                      disabled: o === h.id,
                      children: o === h.id ? "جاري التنفيذ…" : "مراجعة يدوية",
                    }),
                  ],
                }),
              ],
            },
            h.id,
          ),
        ),
        (0, c.jsx)("div", {
          className: "mh-head",
          children: (0, c.jsx)("h2", {
            className: "mh-h2",
            children: "تمت المراجعة",
          }),
        }),
        f.length
          ? (0, c.jsx)("ul", {
              className: "mh-rows",
              children: f.map((h) =>
                (0, c.jsxs)(
                  "li",
                  {
                    className: "mh-row",
                    children: [
                      (0, c.jsxs)("div", {
                        className: "mh-row-main",
                        children: [
                          (0, c.jsx)("span", {
                            className: "mh-row-title",
                            children: h.task_title,
                          }),
                          (0, c.jsxs)("span", {
                            className: "mh-meta",
                            children: [
                              h.member_name,
                              " \xB7 ",
                              or(h.created_at),
                            ],
                          }),
                        ],
                      }),
                      (0, c.jsxs)("div", {
                        className: "mh-row-end",
                        children: [
                          (0, c.jsx)("span", {
                            className: "mh-money",
                            children: O(h.reward),
                          }),
                          (0, c.jsx)(li, { status: h.status }),
                        ],
                      }),
                    ],
                  },
                  h.id,
                ),
              ),
            })
          : (0, c.jsx)("p", {
              className: "mh-lead",
              children: "لسه مفيش حاجة اتراجعت.",
            }),
      ],
    });
  }
  function P_() {
    let [t, e] = E.default.useState([]),
      [r, n] = E.default.useState(""),
      [s, i] = E.default.useState(!0),
      [o, a] = E.default.useState(""),
      [ask, setAsk] = E.default.useState(null),
      [reason, setReason] = E.default.useState(""),
      [rErr, setRErr] = E.default.useState(""),
      [proofPath, setProofPath] = E.default.useState(null),
      [proofFor, setProofFor] = E.default.useState(null),
      [proofBusy, setProofBusy] = E.default.useState(!1),
      [proofErr, setProofErr] = E.default.useState(""),
      proofForId = (id) => (proofFor === id ? proofPath : null),
      l = E.default.useCallback(async () => {
        try {
          (e(await og()), n(""));
        } catch (h) {
          n(h.message);
        } finally {
          i(!1);
        }
      }, []);
    E.default.useEffect(() => {
      l();
    }, [l]);
    let u = async (h, g, note, proof) => {
      if (!g && String(note || "").trim().length < 3) {
        setRErr("اكتب سبب الرفض — العضو هيشوفه في محفظته.");
        return;
      }
      a(h);
      try {
        (await decideWithdrawalProof(h, g, note, proof),
          await l(),
          setAsk(null),
          setReason(""),
          setRErr(""),
          setProofPath(null),
          setProofFor(null),
          setProofErr(""));
      } catch (v) {
        n(v.message);
      } finally {
        a("");
      }
    };
    if (s) return (0, c.jsx)(ar, {});
    let d = t.filter((h) => h.status === "pending"),
      f = t.filter((h) => h.status !== "pending");
    return (0, c.jsxs)(c.Fragment, {
      children: [
        (0, c.jsxs)("div", {
          className: "mh-head",
          children: [
            (0, c.jsx)("h2", { className: "mh-h2", children: "طلبات مستنية" }),
            (0, c.jsx)("span", { className: "mh-count", children: d.length }),
          ],
        }),
        (0, c.jsx)(ce, { message: r }),
        d.length === 0
          ? (0, c.jsx)("p", {
              className: "mh-lead",
              children: "مفيش طلبات سحب مستنية.",
            })
          : null,
        d.map((h) =>
          (0, c.jsxs)(
            "div",
            {
              className: "mh-panel",
              children: [
                (0, c.jsxs)("div", {
                  className: "mh-task-top",
                  children: [
                    (0, c.jsxs)("span", {
                      className: "mh-row-title",
                      children: ["هيتحوّل ", O(h.net ?? h.amount - h.fee)],
                    }),
                    (0, c.jsx)("span", {
                      className: "mh-meta",
                      children: or(h.created_at),
                    }),
                  ],
                }),
                (0, c.jsxs)("span", {
                  className: "mh-meta",
                  children: [
                    h.member_name,
                    " \xB7 ",
                    aa(h.method),
                    " \xB7 ",
                    h.account,
                  ],
                }),
                (0, c.jsxs)("span", {
                  className: "mh-meta",
                  children: [
                    "طلب ",
                    O(h.amount),
                    " \xB7 عمولة السحب ",
                    O(h.fee),
                  ],
                }),
                (0, c.jsx)("div", {
                  className: "mh-panel",
                  style: { marginTop: "10px", borderStyle: "dashed" },
                  children: [
                    (0, c.jsx)("strong", {
                      children: "مطلوب مراجعة إدارية يدوية",
                    }),
                    (0, c.jsx)("p", {
                      className: "mh-hint",
                      children:
                        h.note ||
                        "راجع تنفيذ المهام والحسابات يدويًا قبل اعتماد السحب. لا يوجد فحص أو خصم تلقائي.",
                    }),
                  ],
                }),
                ask && ask.id === h.id
                  ? (0, c.jsxs)(c.Fragment, {
                      children: [
                        ask.approve
                          ? (0, c.jsxs)("div", {
                              className: "mh-panel",
                              children: [
                                (0, c.jsx)("span", {
                                  className: "mh-k",
                                  children: "صورة إثبات التحويل",
                                }),
                                (0, c.jsx)("p", {
                                  className: "mh-hint",
                                  children:
                                    "ارفع سكرين شوت التحويل — العضو هيشوفها مع رسالة تأكيد الدفع في الإشعارات وفي صفحة السحب. من غير صورة الرسالة بتوصل من غير إثبات.",
                                }),
                                (0, c.jsxs)("label", {
                                  className: "tr-linkbtn",
                                  style: {
                                    display: "inline-flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    gap: "6px",
                                    padding: "10px 16px",
                                    marginTop: "4px",
                                    borderRadius: "10px",
                                    border: "1px dashed var(--ds-hairline)",
                                    cursor: "pointer",
                                  },
                                  children: [
                                    (0, c.jsx)("span", {
                                      children: proofBusy
                                        ? "بنرفع الصورة…"
                                        : proofForId(h.id)
                                          ? "غيّر الصورة"
                                          : "ارفع صورة الإثبات",
                                    }),
                                    (0, c.jsx)("input", {
                                      type: "file",
                                      accept: "image/*",
                                      disabled: proofBusy,
                                      style: { display: "none" },
                                      onChange: (ev) => {
                                        var f = ev.target.files && ev.target.files[0];
                                        if (!f) return;
                                        setProofBusy(!0);
                                        setProofErr("");
                                        setProofPath(null);
                                        setProofFor(null);
                                        uploadPayProof(h.id, f)
                                          .then((pp) => {
                                            setProofPath(pp);
                                            setProofFor(h.id);
                                          })
                                          .catch((er) => setProofErr(er.message))
                                          .finally(() => setProofBusy(!1));
                                      },
                                    }),
                                  ],
                                }),
                                proofBusy
                                  ? (0, c.jsx)("p", {
                                      className: "mh-hint",
                                      children: "بنرفع الصورة…",
                                    })
                                  : null,
                                !proofBusy && proofForId(h.id)
                                  ? (0, c.jsx)("p", {
                                      className: "mh-hint",
                                      children: "الصورة جاهزة ✓ هتتبعت للعضو مع التأكيد.",
                                    })
                                  : null,
                                proofErr
                                  ? (0, c.jsx)("p", {
                                      className: "mh-hint",
                                      style: { color: "var(--ds-red)" },
                                      children: proofErr,
                                    })
                                  : null,
                              ],
                            })
                          : null,
                        (0, c.jsx)(ConfirmAsk, {
                      q: ask.approve
                        ? "تأكيد تحويل " + O(h.net ?? h.amount - h.fee) + " لـ " + (h.member_name || "العضو") + "؟"
                        : "رفض طلب سحب " + O(h.amount) + " لـ " + (h.member_name || "العضو") + "؟",
                      detail:
                        (ask.approve ? "هيتحوّل " : "الطلب هيتقفل وفلوسه تفضل في رصيده ") +
                        aa(h.method) +
                        " · " +
                        (h.account || "بدون رقم") +
                        " · طلب " +
                        O(h.amount) +
                        " وعمولة " +
                        O(h.fee),
                      reasonLabel: ask.approve ? null : "سبب الرفض (إجباري)",
                      reasonPlaceholder: "مثلاً: رقم المحفظة غلط",
                      reason: reason,
                      onReason: setReason,
                      reasonError: rErr,
                      busy: o === h.id,
                      confirmLabel: ask.approve ? "أيوه، حوّل" : "ارفض الطلب",
                      onCancel: () => {
                        (setAsk(null),
                          setReason(""),
                          setRErr(""),
                          setProofPath(null),
                          setProofFor(null),
                          setProofErr(""));
                      },
                      onConfirm: () =>
                        void u(h.id, ask.approve, reason, proofForId(h.id)),
                        }),
                      ],
                    })
                  : (0, c.jsxs)("div", {
                  className: "mh-actions",
                  children: [
                    (0, c.jsx)(ae, {
                      onClick: () => {
                        (setReason(""), setRErr(""), setAsk({ id: h.id, approve: !0 }));
                      },
                      disabled: o === h.id,
                      children: "تم التحويل",
                    }),
                    (0, c.jsx)(ae, {
                      variant: "secondary",
                      onClick: () => {
                        (setReason(""), setRErr(""), setAsk({ id: h.id, approve: !1 }));
                      },
                      disabled: o === h.id,
                      children: "ارفض",
                    }),
                  ],
                }),
              ],
            },
            h.id,
          ),
        ),
        (0, c.jsx)("div", {
          className: "mh-head",
          children: (0, c.jsx)("h2", {
            className: "mh-h2",
            children: "الطلبات اللي اتحسمت",
          }),
        }),
        f.length
          ? (0, c.jsx)("ul", {
              className: "mh-rows",
              children: f.map((h) =>
                (0, c.jsxs)(
                  "li",
                  {
                    className: "mh-row",
                    children: [
                      (0, c.jsxs)("div", {
                        className: "mh-row-main",
                        children: [
                          (0, c.jsxs)("span", {
                            className: "mh-row-title",
                            children: [O(h.amount), " \xB7 ", aa(h.method)],
                          }),
                          (0, c.jsxs)("span", {
                            className: "mh-meta",
                            children: [
                              "عمولة ",
                              O(h.fee),
                              " \xB7 اتحوّل ",
                              O(h.net ?? h.amount - h.fee),
                              " \xB7 ",
                              h.member_name,
                              " \xB7",
                              " ",
                              or(h.created_at),
                            ],
                          }),
                        ],
                      }),
                      (0, c.jsx)(kg, { status: h.status }),
                    ],
                  },
                  h.id,
                ),
              ),
            })
          : (0, c.jsx)("p", {
              className: "mh-lead",
              children: "لسه مفيش طلبات اتحسمت.",
            }),
      ],
    });
  }
  function O_() {
    let [t, e] = E.default.useState([]),
      [r, n] = E.default.useState("");
    return (
      E.default.useEffect(() => {
        kc()
          .then(e)
          .catch((s) => n(s.message));
      }, []),
      (0, c.jsxs)(c.Fragment, {
        children: [
          (0, c.jsx)("p", {
            className: "mh-lead",
            children: "كل الحسابات وأرصدتها. كل واحد برصيده لوحده.",
          }),
          (0, c.jsx)(ce, { message: r }),
          (0, c.jsx)("ul", {
            className: "mh-rows",
            children: t.map((s) =>
              (0, c.jsxs)(
                "li",
                {
                  className: "mh-row",
                  children: [
                    (0, c.jsxs)("div", {
                      className: "mh-row-main",
                      children: [
                        (0, c.jsxs)("span", {
                          className: "mh-row-title",
                          children: [s.name, " \xB7 ", Un(s.role)],
                        }),
                      ],
                    }),
                    (0, c.jsxs)("div", {
                      className: "mh-row-end",
                      children: [
                        (0, c.jsxs)("span", {
                          className: "mh-money",
                          children: ["أرباح ", O(s.available)],
                        }),
                        (0, c.jsxs)("span", {
                          className: "mh-meta",
                          children: ["حملات ", O(s.campaign_available ?? 0)],
                        }),
                        (0, c.jsxs)("span", {
                          className: "mh-meta",
                          children: [
                            s.tasks_count,
                            " مهام \xB7 معلّق ",
                            O(s.pending),
                          ],
                        }),
                      ],
                    }),
                  ],
                },
                s.id,
              ),
            ),
          }),
        ],
      })
    );
  }

pg();
(0, bg.createRoot)(document.getElementById("root")).render((0, c.jsx)(App, {}));

})();


/*! Bundled license information:

react/cjs/react.production.min.js:
  (**
   * @license React
   * react.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.min.js:
  (**
   * @license React
   * scheduler.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.min.js:
  (**
   * @license React
   * react-dom.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.min.js:
  (**
   * @license React
   * react-jsx-runtime.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
